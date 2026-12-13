import { Injectable, signal, computed, inject, PLATFORM_ID, effect } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SupabaseAuthService } from './supabase-auth.service';
import { QuizAttemptRecord } from '../models/auth.model';
import {
  StudentInfo,
  Question,
  DifficultyLevel,
  QuizId,
  QuizCategoryMode,
  TypingMasteryLevel,
  QuizResult,
  AchievementLevel,
  LeaderboardEntry,
  PageView,
  QuizAnswer,
  CustomNeighborhoodProblem
} from '../models/quiz.model';
import { TYPING_DRILLS_BY_QUIZ } from '../data/typing-drills.data';
import { PROJECT1_PORTFOLIO_STEPS } from '../data/project1-portfolio.data';
import { CODING_CAREERS, LOCAL_WEB_PROBLEMS } from '../data/careers-problems.data';
import { TEACHING_QUIZ_ORDER } from '../data/teaching-sessions.data';
import {
  LEVEL_1_QUESTIONS,
  LEVEL_2_QUESTIONS,
  LEVEL_3_QUESTIONS,
  QUIZ2_LEVEL_1_QUESTIONS,
  QUIZ2_LEVEL_2_QUESTIONS,
  QUIZ2_LEVEL_3_QUESTIONS,
  QUIZ3_LEVEL_1_QUESTIONS,
  QUIZ3_LEVEL_2_QUESTIONS,
  QUIZ3_LEVEL_3_QUESTIONS,
  QUIZ4_LEVEL_1_QUESTIONS,
  QUIZ4_LEVEL_2_QUESTIONS,
  QUIZ4_LEVEL_3_QUESTIONS,
  QUIZ5_LEVEL_1_QUESTIONS,
  QUIZ5_LEVEL_2_QUESTIONS,
  QUIZ5_LEVEL_3_QUESTIONS,
  QUIZ6_LEVEL_1_QUESTIONS,
  QUIZ6_LEVEL_2_QUESTIONS,
  QUIZ6_LEVEL_3_QUESTIONS,
  QUIZ7_LEVEL_1_QUESTIONS,
  QUIZ7_LEVEL_2_QUESTIONS,
  QUIZ7_LEVEL_3_QUESTIONS,
  LEVEL_INFO,
  QUIZ_CATALOG
} from '../data/questions.data';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  private readonly authService = inject(SupabaseAuthService);
  private readonly platformId = inject(PLATFORM_ID);

  // Cloud-synced quiz history for the signed-in student
  readonly myQuizAttempts = signal<QuizAttemptRecord[]>([]);
  readonly progressLoading = signal<boolean>(false);

  // App navigation state
  readonly currentPage = signal<PageView>('landing');

  // Selected Quiz Module ('quiz1' - 'quiz5') & Category Mode ('quiz' | 'typing')
  readonly selectedQuizId = signal<QuizId>('quiz1');
  readonly selectedCategoryMode = signal<QuizCategoryMode>('quiz');

  // Student details
  readonly student = signal<StudentInfo | null>(null);

  // Current difficulty level
  readonly activeLevel = signal<DifficultyLevel>('level1');

  // Active question set
  readonly questions = signal<Question[]>(LEVEL_1_QUESTIONS);

  // Quiz navigation index
  readonly currentIndex = signal<number>(0);

  // Selected answers for multiple-choice & code-fill: map of question index to chosen option index
  readonly userAnswers = signal<Record<number, number>>({});

  // Typed HTML answers for code-write: map of question index to raw HTML string
  readonly userCodeAnswers = signal<Record<number, string>>({});

  // Typed external CSS answers (styles.css) for dual-tab Quiz 7 challenges
  readonly userCssAnswers = signal<Record<number, string>>({});

  // Mastery status for code-write questions
  readonly codeMastered = signal<Record<number, boolean>>({});

  // Coaching feedback messages for code-write questions
  readonly codeFeedback = signal<Record<number, { passed: boolean; message: string }>>({});

  // Practice mode flag (when practicing missed questions)
  readonly isPracticeMode = signal<boolean>(false);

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
  readonly selectedLeaderboardQuizFilter = signal<string>('all');

  // Coding Typing Mastery progress (per drill ID)
  readonly typingMasteredDrills = signal<Record<string, boolean>>({});
  readonly typingBestStats = signal<Record<string, { wpm: number; accuracy: number }>>({});

  // Project 1: Personal Portfolio Website progress (per step ID)
  readonly project1CompletedSteps = signal<Record<string, boolean>>({});
  readonly project1BestStats = signal<Record<string, { wpm: number; accuracy: number; understood: boolean }>>({});

  // Careers & Local Port Harcourt Problem-Solver progress
  readonly careersInitialTab = signal<'careers' | 'problems'>('careers');
  readonly exploredCareers = signal<Record<string, boolean>>({});
  readonly solvedProblems = signal<Record<string, { wpm: number; accuracy: number; understood: boolean }>>({});
  readonly customProblemDraft = signal<CustomNeighborhoodProblem>({
    neighborhood: 'Choba, Port Harcourt',
    problemTitle: 'After-School Coding & Homework Alert Board',
    whoItHelps: 'Primary & JSS pupils and parents in Choba',
    tipLine: 'Share clean weekly homework dates and safe pickup times on one fast webpage.',
    themeId: 'indigo'
  });

  // Teaching Studio state & progress (per `${quizId}_${level}` pack)
  readonly teachingQuizId = signal<QuizId>('quiz1');
  readonly teachingLevel = signal<DifficultyLevel>('level1');
  readonly teachingCompletedPacks = signal<Record<string, boolean>>({});

  private readonly typingStorageKey = 'yab_typing_mastery_v1';
  private readonly project1StorageKey = 'yab_project1_portfolio_v1';
  private readonly careersStorageKey = 'yab_careers_solutions_v1';
  private readonly teachingStorageKey = 'yab_teaching_studio_v1';

  // Computed values
  readonly quizDetails = computed(() => {
    return QUIZ_CATALOG[this.selectedQuizId()];
  });

  readonly currentQuestion = computed<Question | undefined>(() => {
    const list = this.questions();
    const idx = this.currentIndex();
    return list[idx];
  });

  readonly totalQuestionsCount = computed<number>(() => {
    return this.questions().length;
  });

  readonly answeredQuestionsCount = computed<number>(() => {
    const list = this.questions();
    const mcMap = this.userAnswers();
    const codeSubmitted = this.questionSubmitted();
    const masteredMap = this.codeMastered();
    let count = 0;
    list.forEach((q, idx) => {
      if (q.questionType === 'code-write') {
        if (masteredMap[idx] || codeSubmitted[idx]) {
          count++;
        }
      } else if (mcMap[idx] !== undefined) {
        count++;
      }
    });
    return count;
  });

  readonly masteredCount = computed<number>(() => {
    const list = this.questions();
    const mcMap = this.userAnswers();
    const masteredMap = this.codeMastered();
    let count = 0;
    list.forEach((q, idx) => {
      if (q.questionType === 'code-write') {
        if (masteredMap[idx]) count++;
      } else if (mcMap[idx] === q.correctIndex) {
        count++;
      }
    });
    return count;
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
    if (isPlatformBrowser(this.platformId)) {
      effect(() => {
        const prof = this.authService.profile();
        if (prof) {
          const age = prof.age ?? 10;
          const level = prof.level ?? this.getDifficultyForAge(age);
          const selectedQuiz = this.selectedQuizId();
          this.activeLevel.set(level);
          this.student.set({
            fullName: prof.full_name,
            age,
            studentClass: prof.student_class || (prof.role === 'admin' ? 'YAB Admin' : 'Primary 4'),
            level,
            levelName: LEVEL_INFO[level].name,
            quizId: selectedQuiz,
            quizTitle: QUIZ_CATALOG[selectedQuiz].title
          });
          void this.syncProgressFromCloud();
          this.fetchLeaderboard();
        } else if (this.authService.authReady()) {
          this.resetLocalProgressState();
          const page = this.currentPage();
          if (page !== 'landing' && page !== 'login') {
            this.currentPage.set('landing');
          }
        }
      });
    }
  }

  private resetLocalProgressState(): void {
    this.student.set(null);
    this.myQuizAttempts.set([]);
    this.typingMasteredDrills.set({});
    this.typingBestStats.set({});
    this.project1CompletedSteps.set({});
    this.project1BestStats.set({});
    this.exploredCareers.set({});
    this.solvedProblems.set({});
    this.teachingCompletedPacks.set({});
    this.leaderboard.set([]);
  }

  async syncProgressFromCloud(): Promise<void> {
    if (!this.authService.isAuthenticated()) return;
    this.progressLoading.set(true);
    try {
      const [attempts, activities] = await Promise.all([
        this.authService.fetchMyQuizAttempts(),
        this.authService.fetchMyActivityProgress()
      ]);

      this.myQuizAttempts.set(attempts);

      const typingMastered: Record<string, boolean> = {};
      const typingStats: Record<string, { wpm: number; accuracy: number }> = {};
      const p1Completed: Record<string, boolean> = {};
      const p1Stats: Record<string, { wpm: number; accuracy: number; understood: boolean }> = {};
      const careers: Record<string, boolean> = {};
      const problems: Record<string, { wpm: number; accuracy: number; understood: boolean }> = {};
      const teaching: Record<string, boolean> = {};

      for (const row of activities) {
        if (row.activity_type === 'typing_drill') {
          if (row.completed) typingMastered[row.item_key] = true;
          typingStats[row.item_key] = {
            wpm: row.best_wpm ?? 0,
            accuracy: row.best_accuracy ?? 0
          };
        } else if (row.activity_type === 'project1_step') {
          if (row.completed) p1Completed[row.item_key] = true;
          p1Stats[row.item_key] = {
            wpm: row.best_wpm ?? 0,
            accuracy: row.best_accuracy ?? 0,
            understood: row.understood
          };
        } else if (row.activity_type === 'career_explored') {
          if (row.completed) careers[row.item_key] = true;
        } else if (row.activity_type === 'problem_solved') {
          problems[row.item_key] = {
            wpm: row.best_wpm ?? 0,
            accuracy: row.best_accuracy ?? 0,
            understood: row.understood
          };
        } else if (row.activity_type === 'teaching_pack') {
          if (row.completed) teaching[row.item_key] = true;
        } else if (row.activity_type === 'custom_problem_draft' && row.metadata) {
          const meta = row.metadata as unknown as CustomNeighborhoodProblem;
          if (meta.neighborhood && meta.problemTitle) {
            this.customProblemDraft.set(meta);
          }
        }
      }

      this.typingMasteredDrills.set(typingMastered);
      this.typingBestStats.set(typingStats);
      this.project1CompletedSteps.set(p1Completed);
      this.project1BestStats.set(p1Stats);
      this.exploredCareers.set(careers);
      this.solvedProblems.set(problems);
      this.teachingCompletedPacks.set(teaching);
    } finally {
      this.progressLoading.set(false);
    }
  }

  private loadTypingMasteryFromStorage(): void {
    try {
      const raw = window.localStorage.getItem(this.typingStorageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        mastered?: Record<string, boolean>;
        stats?: Record<string, { wpm: number; accuracy: number }>;
      };
      if (parsed.mastered && typeof parsed.mastered === 'object') {
        this.typingMasteredDrills.set(parsed.mastered);
      }
      if (parsed.stats && typeof parsed.stats === 'object') {
        this.typingBestStats.set(parsed.stats);
      }
    } catch {
      // ignore storage errors
    }
  }

  private saveTypingMasteryToStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      window.localStorage.setItem(
        this.typingStorageKey,
        JSON.stringify({
          mastered: this.typingMasteredDrills(),
          stats: this.typingBestStats()
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }

  private loadProject1FromStorage(): void {
    try {
      const raw = window.localStorage.getItem(this.project1StorageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        completed?: Record<string, boolean>;
        stats?: Record<string, { wpm: number; accuracy: number; understood: boolean }>;
      };
      if (parsed.completed && typeof parsed.completed === 'object') {
        this.project1CompletedSteps.set(parsed.completed);
      }
      if (parsed.stats && typeof parsed.stats === 'object') {
        this.project1BestStats.set(parsed.stats);
      }
    } catch {
      // ignore storage errors
    }
  }

  private saveProject1ToStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      window.localStorage.setItem(
        this.project1StorageKey,
        JSON.stringify({
          completed: this.project1CompletedSteps(),
          stats: this.project1BestStats()
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }

  private loadCareersFromStorage(): void {
    try {
      const raw = window.localStorage.getItem(this.careersStorageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        exploredCareers?: Record<string, boolean>;
        solvedProblems?: Record<string, { wpm: number; accuracy: number; understood: boolean }>;
        customDraft?: CustomNeighborhoodProblem;
      };
      if (parsed.exploredCareers && typeof parsed.exploredCareers === 'object') {
        this.exploredCareers.set(parsed.exploredCareers);
      }
      if (parsed.solvedProblems && typeof parsed.solvedProblems === 'object') {
        this.solvedProblems.set(parsed.solvedProblems);
      }
      if (parsed.customDraft && typeof parsed.customDraft === 'object') {
        this.customProblemDraft.set(parsed.customDraft);
      }
    } catch {
      // ignore storage errors
    }
  }

  private saveCareersToStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      window.localStorage.setItem(
        this.careersStorageKey,
        JSON.stringify({
          exploredCareers: this.exploredCareers(),
          solvedProblems: this.solvedProblems(),
          customDraft: this.customProblemDraft()
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }

  private loadTeachingFromStorage(): void {
    try {
      const raw = window.localStorage.getItem(this.teachingStorageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        completedPacks?: Record<string, boolean>;
      };
      if (parsed.completedPacks && typeof parsed.completedPacks === 'object') {
        this.teachingCompletedPacks.set(parsed.completedPacks);
      }
    } catch {
      // ignore storage errors
    }
  }

  private saveTeachingToStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      window.localStorage.setItem(
        this.teachingStorageKey,
        JSON.stringify({
          completedPacks: this.teachingCompletedPacks()
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }

  // Navigation (gates protected activities behind Supabase sign-in)
  setPage(page: PageView): void {
    const publicPages: PageView[] = ['landing', 'login'];
    if (!publicPages.includes(page) && !this.authService.isAuthenticated()) {
      this.authService.pendingPage.set(page);
      this.currentPage.set('login');
      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (page === 'admin' && !this.authService.isAdmin()) {
      this.currentPage.set('progress');
      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    this.currentPage.set(page);
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  selectQuiz(quizId: QuizId): void {
    this.selectedQuizId.set(quizId);
  }

  selectCategoryMode(mode: QuizCategoryMode): void {
    this.selectedCategoryMode.set(mode);
  }

  startQuizRegistration(quizId: QuizId, mode: QuizCategoryMode = 'quiz'): void {
    this.selectedQuizId.set(quizId);
    this.selectedCategoryMode.set(mode);
    this.setPage('register');
  }

  openTypingStudio(quizId: QuizId): void {
    this.selectedQuizId.set(quizId);
    this.selectedCategoryMode.set('typing');
    const existing = this.student();
    if (existing) {
      this.student.set({
        ...existing,
        quizId,
        quizTitle: QUIZ_CATALOG[quizId].title
      });
    }
    this.setPage('typing');
  }

  recordTypingAttempt(drillId: string, wpm: number, accuracy: number, mastered: boolean): void {
    const prevStats = this.typingBestStats();
    const existing = prevStats[drillId];
    const nextStats = {
      ...prevStats,
      [drillId]: {
        wpm: existing ? Math.max(existing.wpm, wpm) : wpm,
        accuracy: existing ? Math.max(existing.accuracy, accuracy) : accuracy
      }
    };
    this.typingBestStats.set(nextStats);

    if (mastered) {
      const prevMastered = this.typingMasteredDrills();
      if (!prevMastered[drillId]) {
        this.typingMasteredDrills.set({
          ...prevMastered,
          [drillId]: true
        });
      }
    }
    this.saveTypingMasteryToStorage();
    const updatedStat = nextStats[drillId];
    void this.authService.upsertActivityProgress('typing_drill', drillId, {
      completed: !!this.typingMasteredDrills()[drillId],
      bestWpm: updatedStat.wpm,
      bestAccuracy: updatedStat.accuracy
    });
  }

  isTypingTierMastered(quizId: QuizId, level: TypingMasteryLevel): boolean {
    const drills = TYPING_DRILLS_BY_QUIZ[quizId].filter((d) => d.level === level);
    if (drills.length === 0) return false;
    const masteredMap = this.typingMasteredDrills();
    return drills.every((d) => !!masteredMap[d.id]);
  }

  getTopicTypingProgress(quizId: QuizId): { mastered: number; total: number; highestTier: number } {
    const drills = TYPING_DRILLS_BY_QUIZ[quizId];
    const masteredMap = this.typingMasteredDrills();
    const mastered = drills.filter((d) => !!masteredMap[d.id]).length;
    let highestTier = 0;
    for (const lvl of [1, 2, 3, 4] as TypingMasteryLevel[]) {
      if (this.isTypingTierMastered(quizId, lvl)) {
        highestTier = lvl;
      }
    }
    return { mastered, total: drills.length, highestTier };
  }

  openProject1(): void {
    this.setPage('project1');
  }

  readonly project1Progress = computed(() => {
    const completedMap = this.project1CompletedSteps();
    const total = PROJECT1_PORTFOLIO_STEPS.length;
    const completed = PROJECT1_PORTFOLIO_STEPS.filter((s) => !!completedMap[s.id]).length;
    return {
      completed,
      total,
      allDone: completed === total
    };
  });

  recordProject1Step(stepId: string, wpm: number, accuracy: number, understood: boolean, mastered: boolean): void {
    const prevStats = this.project1BestStats();
    const existing = prevStats[stepId];
    this.project1BestStats.set({
      ...prevStats,
      [stepId]: {
        wpm: existing ? Math.max(existing.wpm, wpm) : wpm,
        accuracy: existing ? Math.max(existing.accuracy, accuracy) : accuracy,
        understood: (existing?.understood ?? false) || understood
      }
    });

    if (mastered) {
      const prevCompleted = this.project1CompletedSteps();
      if (!prevCompleted[stepId]) {
        this.project1CompletedSteps.set({
          ...prevCompleted,
          [stepId]: true
        });
      }
    }
    this.saveProject1ToStorage();
    const updated = this.project1BestStats()[stepId];
    void this.authService.upsertActivityProgress('project1_step', stepId, {
      completed: !!this.project1CompletedSteps()[stepId],
      bestWpm: updated?.wpm ?? wpm,
      bestAccuracy: updated?.accuracy ?? accuracy,
      understood: updated?.understood ?? understood
    });
  }

  openCareersExplorer(tab: 'careers' | 'problems' = 'careers'): void {
    this.careersInitialTab.set(tab);
    this.setPage('careers');
  }

  readonly careersExplorerProgress = computed(() => {
    const careerMap = this.exploredCareers();
    const solvedMap = this.solvedProblems();
    const careersDone = CODING_CAREERS.filter((c) => !!careerMap[c.id]).length;
    const problemsDone = LOCAL_WEB_PROBLEMS.filter((p) => !!solvedMap[p.id]).length;
    return {
      careersDone,
      careersTotal: CODING_CAREERS.length,
      problemsDone,
      problemsTotal: LOCAL_WEB_PROBLEMS.length
    };
  });

  markCareerExplored(careerId: string): void {
    const prev = this.exploredCareers();
    if (!prev[careerId]) {
      this.exploredCareers.set({ ...prev, [careerId]: true });
      this.saveCareersToStorage();
      void this.authService.upsertActivityProgress('career_explored', careerId, {
        completed: true
      });
    }
  }

  recordProblemSolved(problemId: string, wpm: number, accuracy: number, understood: boolean): void {
    const prev = this.solvedProblems();
    const existing = prev[problemId];
    const nextStat = {
      wpm: existing ? Math.max(existing.wpm, wpm) : wpm,
      accuracy: existing ? Math.max(existing.accuracy, accuracy) : accuracy,
      understood: (existing?.understood ?? false) || understood
    };
    this.solvedProblems.set({
      ...prev,
      [problemId]: nextStat
    });
    this.saveCareersToStorage();
    void this.authService.upsertActivityProgress('problem_solved', problemId, {
      completed: true,
      bestWpm: nextStat.wpm,
      bestAccuracy: nextStat.accuracy,
      understood: nextStat.understood
    });
  }

  saveCustomProblemDraft(draft: CustomNeighborhoodProblem): void {
    this.customProblemDraft.set(draft);
    this.saveCareersToStorage();
    void this.authService.upsertActivityProgress('custom_problem_draft', 'draft', {
      completed: true,
      metadata: draft as unknown as Record<string, unknown>
    });
  }

  readonly teachingProgress = computed(() => {
    const completed = this.teachingCompletedPacks();
    const levels: DifficultyLevel[] = ['level1', 'level2', 'level3'];
    let totalExplored = 0;
    for (const qId of TEACHING_QUIZ_ORDER) {
      for (const lvl of levels) {
        if (completed[`${qId}_${lvl}`]) {
          totalExplored++;
        }
      }
    }
    const activeQuiz = this.teachingQuizId();
    const currentQuizExploredCount = levels.filter((lvl) => !!completed[`${activeQuiz}_${lvl}`]).length;
    return {
      totalExplored,
      totalPacks: TEACHING_QUIZ_ORDER.length * levels.length,
      currentQuizExploredCount
    };
  });

  openTeachingStudio(quizId?: QuizId, level?: DifficultyLevel): void {
    const targetQuiz = quizId ?? this.selectedQuizId();
    const targetLevel = level ?? this.student()?.level ?? this.activeLevel();
    this.teachingQuizId.set(targetQuiz);
    this.teachingLevel.set(targetLevel);
    this.selectedQuizId.set(targetQuiz);
    this.setPage('teaching');
  }

  setTeachingQuiz(quizId: QuizId): void {
    this.teachingQuizId.set(quizId);
    this.selectedQuizId.set(quizId);
  }

  setTeachingLevel(level: DifficultyLevel): void {
    this.teachingLevel.set(level);
  }

  isTeachingPackCompleted(quizId: QuizId, level: DifficultyLevel): boolean {
    return !!this.teachingCompletedPacks()[`${quizId}_${level}`];
  }

  markTeachingPackCompleted(quizId: QuizId, level: DifficultyLevel): void {
    const key = `${quizId}_${level}`;
    const prev = this.teachingCompletedPacks();
    if (!prev[key]) {
      this.teachingCompletedPacks.set({ ...prev, [key]: true });
      this.saveTeachingToStorage();
      void this.authService.upsertActivityProgress('teaching_pack', key, {
        completed: true,
        metadata: { quizId, level }
      });
    }
  }

  launchQuizFromTeaching(quizId: QuizId, level: DifficultyLevel, mode: QuizCategoryMode = 'quiz'): void {
    this.selectedQuizId.set(quizId);
    this.selectedCategoryMode.set(mode);
    this.activeLevel.set(level);

    const existing = this.student();
    if (existing) {
      const updatedAge =
        existing.level === level
          ? existing.age
          : level === 'level1'
            ? 9
            : level === 'level2'
              ? 12
              : 15;

      this.student.set({
        ...existing,
        age: updatedAge,
        level,
        levelName: LEVEL_INFO[level].name,
        quizId,
        quizTitle: QUIZ_CATALOG[quizId].title
      });

      if (mode === 'typing') {
        this.setPage('typing');
        return;
      }

      const bank = this.getQuestionBank(quizId, level);
      this.initializeSession(bank, false);
      return;
    }

    this.startQuizRegistration(quizId, mode);
  }

  // Determine difficulty level by age (Ages 7–17)
  getDifficultyForAge(age: number): DifficultyLevel {
    if (age <= 10) return 'level1';
    if (age <= 13) return 'level2';
    return 'level3';
  }

  private getQuestionBank(quizId: QuizId, level: DifficultyLevel): Question[] {
    if (quizId === 'quiz2') {
      if (level === 'level1') return [...QUIZ2_LEVEL_1_QUESTIONS];
      if (level === 'level2') return [...QUIZ2_LEVEL_2_QUESTIONS];
      return [...QUIZ2_LEVEL_3_QUESTIONS];
    }
    if (quizId === 'quiz3') {
      if (level === 'level1') return [...QUIZ3_LEVEL_1_QUESTIONS];
      if (level === 'level2') return [...QUIZ3_LEVEL_2_QUESTIONS];
      return [...QUIZ3_LEVEL_3_QUESTIONS];
    }
    if (quizId === 'quiz4') {
      if (level === 'level1') return [...QUIZ4_LEVEL_1_QUESTIONS];
      if (level === 'level2') return [...QUIZ4_LEVEL_2_QUESTIONS];
      return [...QUIZ4_LEVEL_3_QUESTIONS];
    }
    if (quizId === 'quiz5') {
      if (level === 'level1') return [...QUIZ5_LEVEL_1_QUESTIONS];
      if (level === 'level2') return [...QUIZ5_LEVEL_2_QUESTIONS];
      return [...QUIZ5_LEVEL_3_QUESTIONS];
    }
    if (quizId === 'quiz6') {
      if (level === 'level1') return [...QUIZ6_LEVEL_1_QUESTIONS];
      if (level === 'level2') return [...QUIZ6_LEVEL_2_QUESTIONS];
      return [...QUIZ6_LEVEL_3_QUESTIONS];
    }
    if (quizId === 'quiz7') {
      if (level === 'level1') return [...QUIZ7_LEVEL_1_QUESTIONS];
      if (level === 'level2') return [...QUIZ7_LEVEL_2_QUESTIONS];
      return [...QUIZ7_LEVEL_3_QUESTIONS];
    }
    if (level === 'level1') return [...LEVEL_1_QUESTIONS];
    if (level === 'level2') return [...LEVEL_2_QUESTIONS];
    return [...LEVEL_3_QUESTIONS];
  }

  private initializeSession(bank: Question[], practiceMode = false): void {
    this.questions.set(bank);
    this.currentIndex.set(0);
    this.userAnswers.set({});
    this.questionSubmitted.set({});
    this.codeMastered.set({});
    this.codeFeedback.set({});
    this.isPracticeMode.set(practiceMode);

    // Pre-populate starter code (and starter CSS for dual-tab CSS questions)
    const starterMap: Record<number, string> = {};
    const starterCssMap: Record<number, string> = {};
    bank.forEach((q, idx) => {
      if (q.questionType === 'code-write' && q.codeWrite) {
        starterMap[idx] = q.codeWrite.starterCode;
        if (q.codeWrite.supportsExternalCss) {
          starterCssMap[idx] = q.codeWrite.starterCss ?? '';
        }
      }
    });
    this.userCodeAnswers.set(starterMap);
    this.userCssAnswers.set(starterCssMap);

    this.quizResult.set(null);
    this.showSubmitModal.set(false);
    this.setPage('quiz');
  }

  // Register student and initialize quiz or typing practice
  registerStudent(
    fullName: string,
    age: number,
    studentClass: string,
    quizId?: QuizId,
    categoryMode?: QuizCategoryMode
  ): void {
    const chosenQuiz = quizId || this.selectedQuizId();
    const chosenMode = categoryMode || this.selectedCategoryMode();
    this.selectedQuizId.set(chosenQuiz);
    this.selectedCategoryMode.set(chosenMode);

    const level = this.getDifficultyForAge(age);
    const info: StudentInfo = {
      fullName: fullName.trim(),
      age,
      studentClass,
      level,
      levelName: LEVEL_INFO[level].name,
      quizId: chosenQuiz,
      quizTitle: QUIZ_CATALOG[chosenQuiz].title
    };

    this.student.set(info);
    this.activeLevel.set(level);

    if (chosenMode === 'typing') {
      this.setPage('typing');
      return;
    }

    const bank = this.getQuestionBank(chosenQuiz, level);
    this.initializeSession(bank, false);
  }

  // Answer selection for multiple-choice & code-fill
  selectOption(optionIndex: number): void {
    const idx = this.currentIndex();
    const current = { ...this.userAnswers() };
    current[idx] = optionIndex;
    this.userAnswers.set(current);
  }

  // Update typed code for code-write questions
  updateCodeAnswer(code: string): void {
    const idx = this.currentIndex();
    const current = { ...this.userCodeAnswers() };
    current[idx] = code;
    this.userCodeAnswers.set(current);

    if (this.codeMastered()[idx]) {
      const mastered = { ...this.codeMastered() };
      mastered[idx] = false;
      this.codeMastered.set(mastered);
    }
  }

  // Update typed external styles.css code for dual-tab questions
  updateCssAnswer(css: string): void {
    const idx = this.currentIndex();
    const current = { ...this.userCssAnswers() };
    current[idx] = css;
    this.userCssAnswers.set(current);

    if (this.codeMastered()[idx]) {
      const mastered = { ...this.codeMastered() };
      mastered[idx] = false;
      this.codeMastered.set(mastered);
    }
  }

  // Validate code-write submission and provide friendly mastery coaching
  checkCodeAnswer(): { passed: boolean; message: string } {
    const idx = this.currentIndex();
    const question = this.currentQuestion();
    if (!question || !question.codeWrite) {
      return { passed: false, message: 'No code validation rule found.' };
    }

    const rawCode = this.userCodeAnswers()[idx] ?? '';
    const rawCss = this.userCssAnswers()[idx] ?? '';
    const evaluation = this.validateCodeString(question, rawCode, rawCss);

    const feedbackMap = { ...this.codeFeedback() };
    feedbackMap[idx] = evaluation;
    this.codeFeedback.set(feedbackMap);

    const masteredMap = { ...this.codeMastered() };
    masteredMap[idx] = evaluation.passed;
    this.codeMastered.set(masteredMap);

    const submittedMap = { ...this.questionSubmitted() };
    submittedMap[idx] = true;
    this.questionSubmitted.set(submittedMap);

    return evaluation;
  }

  validateCodeString(question: Question, rawCode: string, rawCss = ''): { passed: boolean; message: string } {
    const rule = question.codeWrite;
    if (!rule) return { passed: false, message: 'No validation rule configured.' };

    const withoutComments = rawCode.replace(/<!--[\s\S]*?-->/g, ' ');
    const cleaned = withoutComments.replace(/\s+/g, ' ').trim();
    const normalized = cleaned.replace(/'/g, '"').toLowerCase();
    const normalizedCss = normalized.replace(/\s*:\s*/g, ':').replace(/\s*;\s*/g, ';');

    if (!cleaned) {
      return {
        passed: false,
        message: 'Your editor is still empty! Type or tap the HTML buttons below to write your code.'
      };
    }

    // Check forbidden tokens (common beginner mistakes)
    if (rule.forbiddenTokens && rule.forbiddenTokens.length > 0) {
      for (const bad of rule.forbiddenTokens) {
        const badLower = bad.toLowerCase();
        if (normalized.includes(badLower) || normalizedCss.includes(badLower)) {
          if (badLower === '</img>' || badLower === '</image>') {
            return {
              passed: false,
              message: `Remember: <img> is an empty tag! Please remove ${bad} from your code.`
            };
          }
          if (badLower === '<image') {
            return {
              passed: false,
              message: 'Use <img (short for image) instead of <image!'
            };
          }
          if (badLower === 'source=') {
            return {
              passed: false,
              message: 'Use src= (not source=) to specify the image file name!'
            };
          }
          if (badLower === '<link' || badLower === '</link>' || badLower === '<anchor' || badLower === '</anchor>') {
            return {
              passed: false,
              message: `Use <a> and </a> (not ${bad}) to create clickable HTML hyperlinks!`
            };
          }
          if (badLower === 'url=') {
            return {
              passed: false,
              message: 'Use href="..." (not url=...) for the destination web address!'
            };
          }
          if (badLower === 'src=' && rule.requiredTokens.includes('<a')) {
            return {
              passed: false,
              message: 'HTML links use href="..." (not src=...) for the link address!'
            };
          }
          if (badLower === 'text-color' || badLower === 'text-color:') {
            return {
              passed: false,
              message: 'CSS uses color: (not text-color:) to set the text colour!'
            };
          }
          if (badLower === '=blue') {
            return {
              passed: false,
              message: 'Use a colon (:) inside CSS styles—write style="color:blue;" instead of equals (=)!'
            };
          }
          if (badLower === 'font:') {
            return {
              passed: false,
              message: 'Use font-family: (not font:) to pick the font name like verdana or courier!'
            };
          }
          if (badLower === 'align:') {
            return {
              passed: false,
              message: 'Use text-align: (not align:) to center or align text!'
            };
          }
          if (badLower === 'href=https') {
            return {
              passed: false,
              message: 'Always wrap your attribute value in quotes: write href="https://..."!'
            };
          }
          if (badLower === 'title=description') {
            return {
              passed: false,
              message: 'Put quotes around multi-word attribute values: title="Description of W3Schools"!'
            };
          }
          if (badLower === 'https://') {
            return {
              passed: false,
              message: 'Use a relative URL (no https:// domain) such as src="/images/img_girl.jpg"!'
            };
          }
          return {
            passed: false,
            message: `Remove or fix "${bad}" in your HTML code before running again.`
          };
        }
      }
    }

    // Check required tokens (forgiving of extra spaces around : or ; in CSS declarations)
    for (const token of rule.requiredTokens) {
      const target = token.toLowerCase();
      const targetCss = target.replace(/\s*:\s*/g, ':').replace(/\s*;\s*/g, ';');
      if (!normalized.includes(target) && !normalizedCss.includes(targetCss)) {
        if (target === 'style="') {
          return {
            passed: false,
            message: 'Add the style="..." attribute inside your opening HTML tag!'
          };
        }
        if (target === 'title="') {
          return {
            passed: false,
            message: 'Add the title="..." attribute inside your opening tag to create a hover tooltip!'
          };
        }
        if (target.startsWith('lang=')) {
          return {
            passed: false,
            message: `Include ${token} inside your <html> start tag to declare the page language!`
          };
        }
        if (target.startsWith('background-color:')) {
          return {
            passed: false,
            message: `Include ${token}; inside your style="..." attribute to set the background colour!`
          };
        }
        if (target.startsWith('color:')) {
          return {
            passed: false,
            message: `Include ${token}; inside your style="..." attribute to set the text colour!`
          };
        }
        if (target.startsWith('font-family:')) {
          return {
            passed: false,
            message: `Include ${token}; inside your style="..." attribute to choose the font!`
          };
        }
        if (target.startsWith('font-size:')) {
          return {
            passed: false,
            message: `Include ${token}; inside your style="..." attribute to change the text size!`
          };
        }
        if (target.startsWith('text-align:')) {
          return {
            passed: false,
            message: `Include ${token}; inside your style="..." attribute to align the text!`
          };
        }
        if (target === '<a') {
          return {
            passed: false,
            message: 'Start your hyperlink with the <a tag!'
          };
        }
        if (target.startsWith('href=')) {
          return {
            passed: false,
            message: `Include ${token} inside the <a> tag so the browser knows where the link should go!`
          };
        }
        if (target === '</a>') {
          return {
            passed: false,
            message: 'Don\'t forget to close your hyperlink with </a> after the clickable text!'
          };
        }
        if (target === '<img') {
          return {
            passed: false,
            message: 'Start your image element with the <img tag!'
          };
        }
        if (target.startsWith('src=')) {
          return {
            passed: false,
            message: `Make sure you include ${token} so the browser knows which image file to load!`
          };
        }
        if (target.startsWith('alt=')) {
          return {
            passed: false,
            message: `Don't forget ${token === 'alt="' ? 'alt="..."' : token} to provide alternative text for the image!`
          };
        }
        if (target.startsWith('width=')) {
          return {
            passed: false,
            message: `Add ${token} inside the <img> tag to set the image width!`
          };
        }
        if (target.startsWith('height=')) {
          return {
            passed: false,
            message: `Add ${token} inside the <img> tag to set the image height!`
          };
        }
        if (target.startsWith('</')) {
          return {
            passed: false,
            message: `Almost there! Don't forget the closing tag ${token} (make sure it has the forward slash /).`
          };
        }
        if (target.startsWith('<!doctype')) {
          return {
            passed: false,
            message: 'Start your webpage with <!DOCTYPE html> on the very first line!'
          };
        }
        if (target.startsWith('<')) {
          return {
            passed: false,
            message: `Your code is missing the ${token} tag. Try adding ${token} in the right place!`
          };
        }
        return {
          passed: false,
          message: `Check your text or attribute inside the tags—make sure it includes ${token}!`
        };
      }
    }

    // Ensure custom alt="..." has non-empty descriptive text
    if (rule.requiredTokens.includes('alt="')) {
      const altMatch = /alt="([^"]*)"/i.exec(cleaned.replace(/'/g, '"'));
      if (!altMatch || !altMatch[1].trim()) {
        return {
          passed: false,
          message: 'Write descriptive alternative text inside alt="..." (for example: alt="Gold Champion Trophy")!'
        };
      }
    }

    // Check ordered sequence (nesting / document structure order)
    if (rule.orderedTokens && rule.orderedTokens.length > 0) {
      let lastPos = -1;
      for (const token of rule.orderedTokens) {
        const target = token.toLowerCase().replace(/\s*:\s*/g, ':').replace(/\s*;\s*/g, ';');
        const foundPos = normalizedCss.indexOf(target, lastPos + 1);
        if (foundPos === -1) {
          if (target === '</html>' || target === '</body>') {
            return {
              passed: false,
              message: 'Check the order at the bottom: </body> must close BEFORE </html>!'
            };
          }
          if (target === '>' && normalizedCss.includes('<img')) {
            return {
              passed: false,
              message: 'Make sure your <img> tag ends with a closing > angle bracket after all attributes!'
            };
          }
          return {
            passed: false,
            message: `Check the order of your tags—${token} appears out of sequence.`
          };
        }
        lastPos = foundPos;
      }
    }

    // Ensure <h1>, <p>, and <a> actually contain text between their opening and closing tags
    if (rule.requiredTokens.includes('</h1>')) {
      const h1Match = /<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(cleaned);
      if (!h1Match || !h1Match[1].trim()) {
        return {
          passed: false,
          message: 'Put some heading text inside <h1>...</h1> (for example: <h1>This is a heading</h1>)!'
        };
      }
    }

    if (rule.requiredTokens.includes('</p>')) {
      const pMatch = /<p\b[^>]*>([\s\S]*?)<\/p>/i.exec(cleaned);
      if (!pMatch || !pMatch[1].trim()) {
        return {
          passed: false,
          message: 'Write a sentence inside <p>...</p> (for example: <p>This is a paragraph.</p>)!'
        };
      }
    }

    if (rule.requiredTokens.includes('</a>')) {
      const aMatch = /<a\b[^>]*>([\s\S]*?)<\/a>/i.exec(cleaned);
      if (!aMatch || !aMatch[1].trim()) {
        return {
          passed: false,
          message: 'Put clickable link text inside <a>...</a> (for example: <a href="https://www.w3schools.com">This is a link</a>)!'
        };
      }
    }

    // Validate external styles.css tab if configured on this challenge
    if (rule.supportsExternalCss || (rule.requiredCssTokens && rule.requiredCssTokens.length > 0)) {
      const cssClean = rawCss.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\s+/g, ' ').trim();
      const cssNorm = cssClean
        .replace(/'/g, '"')
        .toLowerCase()
        .replace(/\s*\{\s*/g, '{')
        .replace(/\s*\}\s*/g, '}')
        .replace(/\s*:\s*/g, ':')
        .replace(/\s*;\s*/g, ';');

      if (!cssClean) {
        return {
          passed: false,
          message: 'Switch to the styles.css tab and write your CSS rules there!'
        };
      }

      if (rule.forbiddenCssTokens && rule.forbiddenCssTokens.length > 0) {
        for (const badCss of rule.forbiddenCssTokens) {
          if (cssNorm.includes(badCss.toLowerCase())) {
            if (badCss.startsWith('<')) {
              return {
                passed: false,
                message: `External .css files must NOT contain any HTML tags! Remove ${badCss} from styles.css.`
              };
            }
            return {
              passed: false,
              message: `Please fix or remove "${badCss}" inside your styles.css tab.`
            };
          }
        }
      }

      if (rule.requiredCssTokens && rule.requiredCssTokens.length > 0) {
        for (const reqCss of rule.requiredCssTokens) {
          const target = reqCss
            .toLowerCase()
            .replace(/\s*\{\s*/g, '{')
            .replace(/\s*\}\s*/g, '}')
            .replace(/\s*:\s*/g, ':')
            .replace(/\s*;\s*/g, ';');
          if (!cssNorm.includes(target)) {
            return {
              passed: false,
              message: `Check your styles.css tab—make sure it includes ${reqCss}!`
            };
          }
        }
      }
    }

    return {
      passed: true,
      message: 'Awesome HTML & CSS coding! Your styles and structure are spot-on!'
    };
  }

  // Mark answer verified to show instant feedback / explanation
  verifyCurrentAnswer(): void {
    const idx = this.currentIndex();
    const q = this.currentQuestion();
    if (q?.questionType === 'code-write') {
      this.checkCodeAnswer();
      return;
    }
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
    const codeAnswersMap = this.userCodeAnswers();

    let correct = 0;
    const recordedAnswers: QuizAnswer[] = [];

    questionsList.forEach((q, idx) => {
      const qType = q.questionType || 'multiple-choice';
      if (qType === 'code-write') {
        const rawCode = codeAnswersMap[idx] ?? '';
        const rawCss = this.userCssAnswers()[idx] ?? '';
        const evalResult = this.validateCodeString(q, rawCode, rawCss);
        const isCorrect = evalResult.passed;
        if (isCorrect) {
          correct++;
        }
        recordedAnswers.push({
          questionId: q.id,
          questionType: qType,
          questionText: q.text,
          options: [],
          selectedIndex: -1,
          correctIndex: 0,
          submittedCode: rawCode,
          expectedCode: q.codeWrite?.expectedCode || '',
          submittedCss: q.codeWrite?.supportsExternalCss ? rawCss : undefined,
          expectedCss: q.codeWrite?.expectedCss,
          isCorrect,
          explanation: q.explanation,
          topic: q.curriculumTopic
        });
      } else {
        const selected = answersMap[idx] ?? -1;
        const isCorrect = selected === q.correctIndex;
        if (isCorrect) {
          correct++;
        }
        recordedAnswers.push({
          questionId: q.id,
          questionType: qType,
          questionText: q.text,
          options: q.options,
          selectedIndex: selected,
          correctIndex: q.correctIndex,
          isCorrect,
          explanation: q.explanation,
          topic: q.curriculumTopic
        });
      }
    });

    const total = questionsList.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    let achievement: AchievementLevel = 'HTML Star in Training';
    if (percentage >= 90) {
      achievement = 'Gold HTML Champion';
    } else if (percentage >= 75) {
      achievement = 'Silver HTML Champion';
    } else if (percentage >= 50) {
      achievement = 'Bronze HTML Champion';
    }

    const prefix =
      student.quizId === 'quiz7'
        ? 'YAB-CSS'
        : student.quizId === 'quiz6'
          ? 'YAB-ATTR'
          : student.quizId === 'quiz5'
            ? 'YAB-STYLE'
            : student.quizId === 'quiz4'
              ? 'YAB-LINK'
              : student.quizId === 'quiz3'
                ? 'YAB-IMG'
                : student.quizId === 'quiz2'
                  ? 'YAB-HTML2'
                  : 'YAB-HTML';
    const uniqueId = `${prefix}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const dateOptions: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateFormatted = new Date().toLocaleDateString('en-NG', dateOptions);

    const result: QuizResult = {
      student,
      quizId: student.quizId,
      quizTitle: student.quizTitle,
      totalQuestions: total,
      correctCount: correct,
      incorrectCount: total - correct,
      percentage,
      achievement,
      certificateId: uniqueId,
      dateCompleted: dateFormatted,
      answers: recordedAnswers
    };

    const wasPracticeMode = this.isPracticeMode();
    this.quizResult.set(result);
    this.showSubmitModal.set(false);
    this.setPage('results');

    // Only post full quiz runs (not partial practice subsets) to leaderboard
    if (!wasPracticeMode) {
      this.saveResultToLeaderboard(result);
    }
  }

  // Practice only missed questions until mastery!
  practiceMissedQuestions(): void {
    const result = this.quizResult();
    if (!result) return;
    const missedIds = new Set(result.answers.filter((a) => !a.isCorrect).map((a) => a.questionId));
    if (missedIds.size === 0) {
      this.restartQuiz();
      return;
    }

    const fullBank = this.getQuestionBank(result.quizId, result.student.level);
    const missedBank = fullBank.filter((q) => missedIds.has(q.id));
    if (missedBank.length > 0) {
      this.initializeSession(missedBank, true);
    } else {
      this.restartQuiz();
    }
  }

  // Leaderboard API operations (backed by Supabase)
  fetchLeaderboard(level = this.selectedLeaderboardFilter(), quizId = this.selectedLeaderboardQuizFilter()): void {
    this.selectedLeaderboardFilter.set(level);
    this.selectedLeaderboardQuizFilter.set(quizId);
    if (!this.authService.isAuthenticated()) {
      this.leaderboard.set([]);
      this.leaderboardLoading.set(false);
      return;
    }

    this.leaderboardLoading.set(true);
    void this.authService.fetchLeaderboard(level, quizId).then((entries) => {
      this.leaderboard.set(entries);
      this.leaderboardLoading.set(false);
    }).catch(() => {
      this.leaderboardLoading.set(false);
    });
  }

  saveResultToLeaderboard(result: QuizResult): void {
    if (!this.authService.isAuthenticated()) return;
    void this.authService.saveQuizAttempt(result).then(() => {
      void this.syncProgressFromCloud();
      this.fetchLeaderboard(this.selectedLeaderboardFilter(), this.selectedLeaderboardQuizFilter());
    }).catch((err) => {
      console.warn('Could not save quiz attempt to Supabase', err);
    });
  }

  restartQuiz(): void {
    const student = this.student();
    if (student) {
      this.registerStudent(student.fullName, student.age, student.studentClass, student.quizId);
    } else {
      this.setPage('register');
    }
  }

  switchToQuiz2(): void {
    const student = this.student();
    if (student) {
      this.registerStudent(student.fullName, student.age, student.studentClass, 'quiz2');
    } else {
      this.startQuizRegistration('quiz2');
    }
  }

  switchToQuiz3(): void {
    const student = this.student();
    if (student) {
      this.registerStudent(student.fullName, student.age, student.studentClass, 'quiz3');
    } else {
      this.startQuizRegistration('quiz3');
    }
  }

  switchToQuiz4(): void {
    const student = this.student();
    if (student) {
      this.registerStudent(student.fullName, student.age, student.studentClass, 'quiz4');
    } else {
      this.startQuizRegistration('quiz4');
    }
  }

  switchToQuiz5(): void {
    const student = this.student();
    if (student) {
      this.registerStudent(student.fullName, student.age, student.studentClass, 'quiz5');
    } else {
      this.startQuizRegistration('quiz5');
    }
  }

  switchToQuiz6(): void {
    const student = this.student();
    if (student) {
      this.registerStudent(student.fullName, student.age, student.studentClass, 'quiz6');
    } else {
      this.startQuizRegistration('quiz6');
    }
  }

  switchToQuiz7(): void {
    const student = this.student();
    if (student) {
      this.registerStudent(student.fullName, student.age, student.studentClass, 'quiz7');
    } else {
      this.startQuizRegistration('quiz7');
    }
  }
}
