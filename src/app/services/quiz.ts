import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  StudentInfo,
  Question,
  DifficultyLevel,
  QuizResult,
  AchievementLevel,
  LeaderboardEntry,
  PageView,
  QuizAnswer
} from '../models/quiz.model';
import {
  LEVEL_1_QUESTIONS,
  LEVEL_2_QUESTIONS,
  LEVEL_3_QUESTIONS,
  LEVEL_INFO
} from '../data/questions.data';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  private http = inject(HttpClient);

  // App navigation state
  readonly currentPage = signal<PageView>('landing');

  // Student details
  readonly student = signal<StudentInfo | null>(null);

  // Current difficulty level
  readonly activeLevel = signal<DifficultyLevel>('level1');

  // Active question set
  readonly questions = signal<Question[]>(LEVEL_1_QUESTIONS);

  // Quiz navigation index
  readonly currentIndex = signal<number>(0);

  // Selected answers: map of question index to chosen option index
  readonly userAnswers = signal<Record<number, number>>({});

  // Feedback display flag for each question (so student can see explanation)
  readonly questionSubmitted = signal<Record<number, boolean>>({});

  // Quiz completion result
  readonly quizResult = signal<QuizResult | null>(null);

  // Confirmation modal state
  readonly showSubmitModal = signal<boolean>(false);

  // Leaderboard data
  readonly leaderboard = signal<LeaderboardEntry[]>([]);
  readonly leaderboardLoading = signal<boolean>(false);
  readonly selectedLeaderboardFilter = signal<string>('all');

  // Computed values
  readonly currentQuestion = computed<Question | undefined>(() => {
    const list = this.questions();
    const idx = this.currentIndex();
    return list[idx];
  });

  readonly totalQuestionsCount = computed<number>(() => {
    return this.questions().length;
  });

  readonly answeredQuestionsCount = computed<number>(() => {
    return Object.keys(this.userAnswers()).length;
  });

  readonly isAllAnswered = computed<boolean>(() => {
    return this.answeredQuestionsCount() === this.totalQuestionsCount();
  });

  readonly progressPercentage = computed<number>(() => {
    const total = this.totalQuestionsCount();
    if (total === 0) return 0;
    const answered = this.answeredQuestionsCount();
    return Math.round((answered / total) * 100);
  });

  readonly levelDetails = computed(() => {
    return LEVEL_INFO[this.activeLevel()];
  });

  constructor() {
    this.fetchLeaderboard();
  }

  // Navigation
  setPage(page: PageView): void {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Determine difficulty level by age
  getDifficultyForAge(age: number): DifficultyLevel {
    if (age <= 9) return 'level1';
    if (age <= 11) return 'level2';
    return 'level3';
  }

  // Register student and initialize quiz
  registerStudent(fullName: string, age: number, studentClass: string): void {
    const level = this.getDifficultyForAge(age);
    const info: StudentInfo = {
      fullName: fullName.trim(),
      age,
      studentClass,
      level,
      levelName: LEVEL_INFO[level].name
    };

    this.student.set(info);
    this.activeLevel.set(level);

    // Load appropriate question bank
    let bank: Question[] = [];
    if (level === 'level1') {
      bank = [...LEVEL_1_QUESTIONS];
    } else if (level === 'level2') {
      bank = [...LEVEL_2_QUESTIONS];
    } else {
      bank = [...LEVEL_3_QUESTIONS];
    }

    this.questions.set(bank);
    this.currentIndex.set(0);
    this.userAnswers.set({});
    this.questionSubmitted.set({});
    this.quizResult.set(null);
    this.showSubmitModal.set(false);

    this.setPage('quiz');
  }

  // Answer selection
  selectOption(optionIndex: number): void {
    const idx = this.currentIndex();
    const current = { ...this.userAnswers() };
    current[idx] = optionIndex;
    this.userAnswers.set(current);
  }

  // Mark answer verified to show instant feedback / explanation
  verifyCurrentAnswer(): void {
    const idx = this.currentIndex();
    const current = { ...this.questionSubmitted() };
    current[idx] = true;
    this.questionSubmitted.set(current);
  }

  // Stepping between questions
  goToQuestion(index: number): void {
    if (index >= 0 && index < this.totalQuestionsCount()) {
      this.currentIndex.set(index);
    }
  }

  nextQuestion(): void {
    if (this.currentIndex() < this.totalQuestionsCount() - 1) {
      this.currentIndex.update((i) => i + 1);
    }
  }

  previousQuestion(): void {
    if (this.currentIndex() > 0) {
      this.currentIndex.update((i) => i - 1);
    }
  }

  // Prompt submit confirmation
  requestSubmitConfirmation(): void {
    this.showSubmitModal.set(true);
  }

  cancelSubmitConfirmation(): void {
    this.showSubmitModal.set(false);
  }

  // Calculate final score and complete quiz
  finalizeQuiz(): void {
    const student = this.student();
    if (!student) return;

    const questionsList = this.questions();
    const answersMap = this.userAnswers();

    let correct = 0;
    const recordedAnswers: QuizAnswer[] = [];

    questionsList.forEach((q, idx) => {
      const selected = answersMap[idx] ?? -1;
      const isCorrect = selected === q.correctIndex;
      if (isCorrect) {
        correct++;
      }
      recordedAnswers.push({
        questionId: q.id,
        questionText: q.text,
        options: q.options,
        selectedIndex: selected,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
        topic: q.curriculumTopic
      });
    });

    const total = questionsList.length;
    const percentage = Math.round((correct / total) * 100);

    let achievement: AchievementLevel = 'HTML Star in Training';
    if (percentage >= 90) {
      achievement = 'Gold HTML Champion';
    } else if (percentage >= 75) {
      achievement = 'Silver HTML Champion';
    } else if (percentage >= 50) {
      achievement = 'Bronze HTML Champion';
    }

    const uniqueId = `YAB-HTML-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const dateOptions: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateFormatted = new Date().toLocaleDateString('en-NG', dateOptions);

    const result: QuizResult = {
      student,
      totalQuestions: total,
      correctCount: correct,
      incorrectCount: total - correct,
      percentage,
      achievement,
      certificateId: uniqueId,
      dateCompleted: dateFormatted,
      answers: recordedAnswers
    };

    this.quizResult.set(result);
    this.showSubmitModal.set(false);
    this.setPage('results');

    // Post to backend leaderboard
    this.saveResultToLeaderboard(result);
  }

  // Leaderboard API operations
  fetchLeaderboard(level = 'all'): void {
    this.leaderboardLoading.set(true);
    this.selectedLeaderboardFilter.set(level);

    const url = level === 'all' ? '/api/leaderboard' : `/api/leaderboard?level=${encodeURIComponent(level)}`;
    this.http.get<{ success: boolean; entries: LeaderboardEntry[] }>(url).subscribe({
      next: (res) => {
        if (res && res.entries) {
          this.leaderboard.set(res.entries);
        }
        this.leaderboardLoading.set(false);
      },
      error: () => {
        this.leaderboardLoading.set(false);
      }
    });
  }

  saveResultToLeaderboard(result: QuizResult): void {
    const payload = {
      name: result.student.fullName,
      age: result.student.age,
      studentClass: result.student.studentClass,
      level: result.student.level,
      levelName: result.student.levelName,
      score: result.correctCount,
      totalQuestions: result.totalQuestions,
      percentage: result.percentage,
      achievement: result.achievement,
      certificateId: result.certificateId
    };

    this.http.post<{ success: boolean; entry: LeaderboardEntry; rank: number }>('/api/leaderboard', payload).subscribe({
      next: (res) => {
        if (res && res.entry) {
          this.fetchLeaderboard(this.selectedLeaderboardFilter());
        }
      },
      error: (err) => {
        console.warn('Could not save to leaderboard backend', err);
      }
    });
  }

  restartQuiz(): void {
    const student = this.student();
    if (student) {
      this.registerStudent(student.fullName, student.age, student.studentClass);
    } else {
      this.setPage('register');
    }
  }
}
