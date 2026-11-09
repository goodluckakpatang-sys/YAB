export type DifficultyLevel = 'level1' | 'level2' | 'level3';

export type AchievementLevel = 
  | 'Gold HTML Champion'
  | 'Silver HTML Champion'
  | 'Bronze HTML Champion'
  | 'HTML Star in Training';

export interface StudentInfo {
  fullName: string;
  age: number;
  studentClass: string;
  level: DifficultyLevel;
  levelName: string;
}

export interface Question {
  id: number;
  curriculumTopic: string;
  text: string;
  codeSnippet?: string;
  scenario?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAnswer {
  questionId: number;
  questionText: string;
  options: string[];
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
  topic: string;
}

export interface QuizResult {
  student: StudentInfo;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  percentage: number;
  achievement: AchievementLevel;
  certificateId: string;
  dateCompleted: string;
  answers: QuizAnswer[];
}

export interface LeaderboardEntry {
  id: string;
  displayName: string;
  age: number;
  studentClass: string;
  level: DifficultyLevel;
  levelName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  achievement: AchievementLevel;
  certificateId: string;
  timestamp: string;
  city?: string;
}

export type PageView = 'landing' | 'register' | 'quiz' | 'results' | 'leaderboard' | 'curriculum';
