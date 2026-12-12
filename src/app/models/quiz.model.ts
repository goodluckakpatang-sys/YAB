export type DifficultyLevel = 'level1' | 'level2' | 'level3';

export type QuizId = 'quiz1' | 'quiz2' | 'quiz3' | 'quiz4' | 'quiz5' | 'quiz6' | 'quiz7';

export type QuizCategoryMode = 'quiz' | 'typing';

export type TypingMasteryLevel = 1 | 2 | 3 | 4;

export interface TypingMasteryTierMeta {
  level: TypingMasteryLevel;
  title: string;
  badgeTitle: string;
  minAccuracy: number;
  description: string;
}

export interface TypingDrill {
  id: string;
  quizId: QuizId;
  level: TypingMasteryLevel;
  title: string;
  instruction: string;
  code: string;
}

export type QuestionType = 'multiple-choice' | 'code-fill' | 'code-write';

export type AchievementLevel =
  | 'Gold HTML Champion'
  | 'Silver HTML Champion'
  | 'Bronze HTML Champion'
  | 'HTML Star in Training';

export interface QuizMeta {
  id: QuizId;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  badgeText: string;
}

export interface StudentInfo {
  fullName: string;
  age: number;
  studentClass: string;
  level: DifficultyLevel;
  levelName: string;
  quizId: QuizId;
  quizTitle: string;
}

export interface CodeValidationRule {
  requiredTokens: string[];
  orderedTokens?: string[];
  forbiddenTokens?: string[];
  hint: string;
  starterCode: string;
  expectedCode: string;
  helperTags: string[];
  supportsExternalCss?: boolean;
  starterCss?: string;
  expectedCss?: string;
  helperCssTags?: string[];
  requiredCssTokens?: string[];
  forbiddenCssTokens?: string[];
}

export interface Question {
  id: number;
  curriculumTopic: string;
  questionType?: QuestionType;
  text: string;
  codeSnippet?: string;
  scenario?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  codeFillBefore?: string;
  codeFillAfter?: string;
  codeWrite?: CodeValidationRule;
}

export interface QuizAnswer {
  questionId: number;
  questionType: QuestionType;
  questionText: string;
  options: string[];
  selectedIndex: number;
  correctIndex: number;
  submittedCode?: string;
  expectedCode?: string;
  submittedCss?: string;
  expectedCss?: string;
  isCorrect: boolean;
  explanation: string;
  topic: string;
}

export interface QuizResult {
  student: StudentInfo;
  quizId: QuizId;
  quizTitle: string;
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
  quizId?: QuizId;
  quizTitle?: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  achievement: AchievementLevel;
  certificateId: string;
  timestamp: string;
  city?: string;
}

export type PageView = 'landing' | 'login' | 'register' | 'quiz' | 'typing' | 'project1' | 'research-lab' | 'careers' | 'teaching' | 'results' | 'leaderboard' | 'curriculum' | 'progress' | 'live-class' | 'admin';

export type CareerInterestCategory = 'design' | 'community' | 'engineering';

export interface CodingCareerTrack {
  id: string;
  title: string;
  category: CareerInterestCategory;
  categoryLabel: string;
  icon: string;
  tagline: string;
  whatYouBuild: string;
  dayInLife: string;
  toolsBeyondHtml: string[];
  skillsAlreadyLearned: string;
  practiceQuizId: QuizId;
  practiceLabel: string;
  miniChallengePrompt: string;
  miniChallengeHint: string;
  sampleSnippet: string;
}

export interface ProblemSolutionModule {
  id: string;
  label: string;
  tagSummary: string;
  description: string;
  htmlBlock: string;
  juniorHtmlBlock: string;
}

export interface LocalWebProblem {
  id: string;
  title: string;
  locationFocus: string;
  icon: string;
  relatableStory: string;
  whoItHelps: string;
  webSolutionSummary: string;
  defaultNeighborhood: string;
  baseHeaderHtml: string;
  baseHeaderJuniorHtml: string;
  modules: ProblemSolutionModule[];
  understandingCheck: PortfolioUnderstandingCheck;
}

export interface CustomNeighborhoodProblem {
  neighborhood: string;
  problemTitle: string;
  whoItHelps: string;
  tipLine: string;
  themeId: string;
}

export type PortfolioExperimentType =
  | 'no-header-bg'
  | 'broken-img'
  | 'no-ul'
  | 'no-card-box'
  | 'no-link-href';

export interface PortfolioTagCard {
  tagName: string;
  targetKind: string;
  pairingType: 'pair' | 'empty';
  analogyTitle: string;
  analogyText: string;
}

export interface PortfolioBreakExperiment {
  type: PortfolioExperimentType;
  buttonLabel: string;
  restoreLabel: string;
  explanation: string;
}

export interface PortfolioConceptCue {
  tokenMatch: string;
  label: string;
  explanation: string;
  highlightKind?: string;
}

export interface PortfolioUnderstandingCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PortfolioStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  goalSummary: string;
  minAccuracy: number;
  code: string;
  juniorCode: string;
  newTags: PortfolioTagCard[];
  experiment: PortfolioBreakExperiment;
  conceptCues: PortfolioConceptCue[];
  understandingCheck: PortfolioUnderstandingCheck;
}

export interface PortfolioSamplePreset {
  id: string;
  studentName: string;
  city: string;
  roleTitle: string;
  accentLabel: string;
  summary: string;
  htmlCode: string;
}

export interface TeachingStoryAnalogy {
  id: string;
  title: string;
  everydayComparison: string;
  htmlRule: string;
  miniExample: string;
  pitfallAlert: string;
}

export interface TeachingTinkerPreset {
  id: string;
  label: string;
  insight: string;
  code: string;
  cssCode?: string;
}

export interface TeachingBreakItDemo {
  buttonLabel: string;
  restoreLabel: string;
  bugName: string;
  brokenCode: string;
  brokenCss?: string;
  whatBrokeExplanation: string;
}

export interface TeachingTinkerLab {
  introText: string;
  starterHtml: string;
  supportsDualCssTabs?: boolean;
  starterCss?: string;
  presets: TeachingTinkerPreset[];
  breakIt: TeachingBreakItDemo;
}

export interface TeachingQuestionExplorerItem {
  id: string;
  formatLabel: string;
  questionType: QuestionType;
  prompt: string;
  codeContext?: string;
  codeFillBefore?: string;
  codeFillAfter?: string;
  options: string[];
  correctIndex: number;
  whyItWins: string;
  trapToAvoid: string;
  codeWrite?: CodeValidationRule;
}

export interface AgeTeachingPack {
  level: DifficultyLevel;
  levelTitle: string;
  ageRange: string;
  durationLabel: string;
  learningGoal: string;
  storyAnalogies: TeachingStoryAnalogy[];
  tinkerLab: TeachingTinkerLab;
  questionExplorers: TeachingQuestionExplorerItem[];
}

export interface TeachingSessionSpec {
  quizId: QuizId;
  quizTitle: string;
  shortTitle: string;
  accentTheme: 'indigo' | 'amber' | 'emerald' | 'sky' | 'rose' | 'violet' | 'cyan';
  icon: string;
  heroTagline: string;
  agePacks: Record<DifficultyLevel, AgeTeachingPack>;
}




