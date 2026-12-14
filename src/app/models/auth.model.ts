import { DifficultyLevel, QuizAnswer, QuizId } from './quiz.model';

export type UserRole = 'admin' | 'student';

export type ActivityProgressType =
  | 'typing_drill'
  | 'project1_step'
  | 'career_explored'
  | 'problem_solved'
  | 'teaching_pack'
  | 'custom_problem_draft';

export interface Instructor {
  id: string;
  full_name: string;
  cohort_label: string | null;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  username: string;
  full_name: string;
  role: UserRole;
  age: number | null;
  student_class: string | null;
  level: DifficultyLevel | null;
  city: string | null;
  instructor_id: string | null;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface QuizAttemptRecord {
  id: string;
  user_id: string;
  quiz_id: QuizId;
  quiz_title: string;
  level: DifficultyLevel;
  level_name: string;
  score: number;
  total_questions: number;
  percentage: number;
  achievement: string;
  certificate_id: string;
  answers: QuizAnswer[];
  completed_at: string;
}

export interface ActivityProgressRecord {
  id: string;
  user_id: string;
  activity_type: ActivityProgressType;
  item_key: string;
  completed: boolean;
  best_wpm: number | null;
  best_accuracy: number | null;
  understood: boolean;
  metadata: Record<string, unknown>;
  updated_at: string;
}

export interface CreateAccountPayload {
  role: UserRole;
  username: string;
  fullName: string;
  password: string;
  age?: number | null;
  studentClass?: string | null;
  city?: string | null;
  instructorId?: string | null;
}

export interface UpdateAccountPayload {
  userId: string;
  fullName?: string;
  age?: number | null;
  studentClass?: string | null;
  city?: string | null;
  instructorId?: string | null;
  isActive?: boolean;
}

export type MeetingDay = 'friday' | 'saturday';
export type MeetingTargetLevel = 'all' | DifficultyLevel;

export interface LiveMeeting {
  id: string;
  title: string;
  day_of_week: MeetingDay;
  meeting_url: string;
  schedule_time: string | null;
  start_time: string; // HH:MM (24-hour)
  duration_minutes: number;
  description: string | null;
  target_level: MeetingTargetLevel;
  instructor_id: string | null;
  is_live: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateLiveMeetingPayload {
  title: string;
  day_of_week: MeetingDay;
  meeting_url: string;
  schedule_time?: string | null;
  start_time: string;
  duration_minutes?: number;
  description?: string | null;
  target_level: MeetingTargetLevel;
  instructor_id?: string | null;
  is_live: boolean;
}

export interface LiveMeetingPopupAlert {
  meeting: LiveMeeting;
  minutesUntilStart: number; // >0 means starts in X min; <=0 means live now
  statusLabel: string;
  isStarted: boolean;
}

export interface ResearchLabProgressRecord {
  id: string;
  user_id: string;
  project_id: string;
  completed_steps: number[];
  memory_mastered: boolean;
  project_completed: boolean;
  best_wpm: number;
  best_accuracy: number;
  research_note: string | null;
  custom_html: string | null;
  updated_at: string;
}

export interface ResearchLabUnlockRecord {
  id: string;
  user_id: string;
  project_id: string;
  unlock_at: string;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectUnlockState {
  unlocked: boolean;
  unlockAt: string | null;
  countdownLabel: string | null;
  reason: 'admin' | 'default-open' | 'unlocked-by-schedule' | 'scheduled-future' | 'unscheduled-locked';
}

