import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Session, SupabaseClient, User, createClient } from '@supabase/supabase-js';
import {
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
  usernameToAuthEmail,
} from '../config/supabase.config';
import {
  ActivityProgressRecord,
  ActivityProgressType,
  CreateAccountPayload,
  CreateLiveMeetingPayload,
  Instructor,
  LiveMeeting,
  LiveMeetingPopupAlert,
  ProjectUnlockState,
  QuizAttemptRecord,
  ResearchLabProgressRecord,
  ResearchLabUnlockRecord,
  UpdateAccountPayload,
  UserProfile,
} from '../models/auth.model';
import { LeaderboardEntry, PageView, QuizResult } from '../models/quiz.model';

function sanitizeForPrivacy(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) return parts[0] || 'Student';
  const first = parts[0];
  const lastInitial = parts[parts.length - 1].charAt(0).toUpperCase();
  return `${first} ${lastInitial}.`;
}

@Injectable({
  providedIn: 'root',
})
export class SupabaseAuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private client: SupabaseClient | null = null;

  readonly session = signal<Session | null>(null);
  readonly user = signal<User | null>(null);
  readonly profile = signal<UserProfile | null>(null);
  readonly authReady = signal<boolean>(false);
  readonly authLoading = signal<boolean>(false);
  readonly pendingPage = signal<PageView | null>(null);
  readonly instructors = signal<Instructor[]>([]);
  readonly liveMeetings = signal<LiveMeeting[]>([]);
  readonly liveMeetingsLoading = signal<boolean>(false);
  readonly myResearchLabProgress = signal<ResearchLabProgressRecord[]>([]);
  readonly myResearchLabUnlocks = signal<ResearchLabUnlockRecord[]>([]);
  readonly nowTick = signal<number>(Date.now());
  readonly dismissedPopupKeys = signal<Record<string, boolean>>({});

  readonly isAuthenticated = computed(() => !!this.profile() && !!this.session());
  readonly isAdmin = computed(() => this.profile()?.role === 'admin');
  readonly isStudent = computed(() => this.profile()?.role === 'student');

  readonly assignedInstructor = computed<Instructor | null>(() => {
    const instId = this.profile()?.instructor_id;
    if (!instId) return null;
    return this.instructors().find((i) => i.id === instId) ?? null;
  });

  readonly visibleMeetingsForUser = computed<LiveMeeting[]>(() => {
    const prof = this.profile();
    return this.liveMeetings().filter((m) => {
      if (!prof || prof.role === 'admin') return true;
      const matchesLevel = m.target_level === 'all' || m.target_level === prof.level;
      if (!matchesLevel) return false;
      // Route student strictly to their assigned instructor's link (or general All-Students link where instructor_id is null)
      if (m.instructor_id === null) return true;
      return !!prof.instructor_id && m.instructor_id === prof.instructor_id;
    });
  });

  readonly activeLiveMeetings = computed(() =>
    this.visibleMeetingsForUser().filter((m) => m.is_live),
  );

  readonly hasLiveMeetingNow = computed(() => this.activeLiveMeetings().length > 0);

  /**
   * Computes meetings currently inside their Friday/Saturday 1-hour-before-start popup window
   * (from 60 minutes before start_time until start_time + duration_minutes).
   */
  readonly activePopupAlerts = computed<LiveMeetingPopupAlert[]>(() => {
    if (!this.isAuthenticated()) return [];
    const now = new Date(this.nowTick());
    const dayIdx = now.getDay(); // 5 = Friday, 6 = Saturday
    const dismissed = this.dismissedPopupKeys();
    const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    const alerts: LiveMeetingPopupAlert[] = [];

    for (const m of this.activeLiveMeetings()) {
      const expectedDay = m.day_of_week === 'friday' ? 5 : 6;
      if (dayIdx !== expectedDay) continue;

      const dismissKey = `${m.id}_${todayKey}`;
      if (dismissed[dismissKey]) continue;

      const [hhRaw, mmRaw] = (m.start_time || '16:00').split(':');
      const hh = Number(hhRaw);
      const mm = Number(mmRaw);
      if (Number.isNaN(hh) || Number.isNaN(mm)) continue;

      const startDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        hh,
        mm,
        0,
        0,
      );
      const durationMs = (m.duration_minutes || 120) * 60 * 1000;
      const popupStartMs = startDate.getTime() - 60 * 60 * 1000; // 1 hour before
      const endMs = startDate.getTime() + durationMs;
      const nowMs = now.getTime();

      if (nowMs >= popupStartMs && nowMs <= endMs) {
        const diffMin = Math.ceil((startDate.getTime() - nowMs) / 60000);
        const isStarted = diffMin <= 0;
        const statusLabel = isStarted
          ? 'LIVE NOW — Class is in session!'
          : diffMin === 60
            ? 'Starts in 1 hour'
            : diffMin === 1
              ? 'Starts in 1 minute!'
              : `Starts in ${diffMin} minutes`;

        alerts.push({
          meeting: m,
          minutesUntilStart: diffMin,
          statusLabel,
          isStarted,
        });
      }
    }

    return alerts;
  });

  private liveMeetingsSubscribed = false;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false,
        },
      });
      void this.initAuth();
      // Refresh clock every 30s so 1-hour-before Friday/Saturday meeting popups appear automatically
      window.setInterval(() => {
        this.nowTick.set(Date.now());
      }, 30_000);
    } else {
      this.authReady.set(true);
    }
  }

  private async initAuth(): Promise<void> {
    if (!this.client) return;
    try {
      const { data } = await this.client.auth.getSession();
      this.session.set(data.session);
      this.user.set(data.session?.user ?? null);
      if (data.session?.user) {
        await this.loadProfile(data.session.user.id);
      }

      this.client.auth.onAuthStateChange((_event, nextSession) => {
        this.session.set(nextSession);
        this.user.set(nextSession?.user ?? null);
        if (nextSession?.user) {
          void this.loadProfile(nextSession.user.id);
        } else {
          this.profile.set(null);
        }
      });
    } finally {
      this.authReady.set(true);
    }
  }

  private async loadProfile(userId: string): Promise<UserProfile | null> {
    if (!this.client) return null;
    const { data, error } = await this.client
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error || !data) {
      this.profile.set(null);
      return null;
    }

    const prof = data as UserProfile;
    if (!prof.is_active) {
      await this.client.auth.signOut();
      this.session.set(null);
      this.user.set(null);
      this.profile.set(null);
      return null;
    }

    this.profile.set(prof);
    void this.fetchInstructors();
    void this.fetchLiveMeetings();
    void this.fetchMyResearchLabProgress();
    void this.fetchMyResearchLabUnlocks();
    this.subscribeToLiveMeetings();
    return prof;
  }

  async signIn(usernameOrEmail: string, password: string): Promise<{ profile?: UserProfile; error?: string }> {
    if (!this.client) return { error: 'Authentication is only available in the browser.' };
    this.authLoading.set(true);
    try {
      const email = usernameToAuthEmail(usernameOrEmail);
      const { data, error } = await this.client.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.user || !data.session) {
        return { error: 'Invalid username or password. Please check with your YAB instructor.' };
      }

      this.session.set(data.session);
      this.user.set(data.user);

      const prof = await this.loadProfile(data.user.id);
      if (!prof) {
        return { error: 'Your account is currently inactive or missing a profile. Please contact your admin.' };
      }

      return { profile: prof };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Unable to sign in right now.' };
    } finally {
      this.authLoading.set(false);
    }
  }

  async signOut(): Promise<void> {
    if (!this.client) return;
    await this.client.auth.signOut();
    this.session.set(null);
    this.user.set(null);
    this.profile.set(null);
    this.pendingPage.set(null);
    this.instructors.set([]);
    this.liveMeetings.set([]);
    this.myResearchLabProgress.set([]);
    this.myResearchLabUnlocks.set([]);
  }

  // ---- Research Lab Cloud Sync ----

  async fetchMyResearchLabProgress(): Promise<ResearchLabProgressRecord[]> {
    const uid = this.profile()?.id;
    if (!this.client || !uid) return [];
    const { data, error } = await this.client
      .from('research_lab_progress')
      .select('*')
      .eq('user_id', uid)
      .order('updated_at', { ascending: false });
    if (error || !data) return [];
    const rows = data as ResearchLabProgressRecord[];
    this.myResearchLabProgress.set(rows);
    return rows;
  }

  async upsertResearchLabProgress(
    projectId: string,
    payload: {
      completedSteps: number[];
      memoryMastered: boolean;
      projectCompleted: boolean;
      bestWpm: number;
      bestAccuracy: number;
      researchNote?: string | null;
      customHtml?: string | null;
    },
  ): Promise<{ error?: string }> {
    const uid = this.profile()?.id;
    if (!this.client || !uid) return { error: 'Sign in required.' };

    const { error } = await this.client.from('research_lab_progress').upsert(
      {
        user_id: uid,
        project_id: projectId,
        completed_steps: payload.completedSteps,
        memory_mastered: payload.memoryMastered,
        project_completed: payload.projectCompleted,
        best_wpm: payload.bestWpm,
        best_accuracy: payload.bestAccuracy,
        research_note: payload.researchNote ?? null,
        custom_html: payload.customHtml ?? null,
      },
      { onConflict: 'user_id,project_id' },
    );

    if (error) return { error: error.message };
    await this.fetchMyResearchLabProgress();
    return {};
  }

  async adminFetchAllResearchLabProgress(): Promise<ResearchLabProgressRecord[]> {
    if (!this.client || !this.isAdmin()) return [];
    const { data, error } = await this.client
      .from('research_lab_progress')
      .select('*')
      .order('updated_at', { ascending: false });
    if (error || !data) return [];
    return data as ResearchLabProgressRecord[];
  }

  // ---- Per-Student Research Lab Unlock Scheduling ----

  async fetchMyResearchLabUnlocks(): Promise<ResearchLabUnlockRecord[]> {
    const uid = this.profile()?.id;
    if (!this.client || !uid) return [];
    const { data, error } = await this.client
      .from('research_lab_unlocks')
      .select('*')
      .eq('user_id', uid)
      .order('unlock_at', { ascending: true });
    if (error || !data) return [];
    const rows = data as ResearchLabUnlockRecord[];
    this.myResearchLabUnlocks.set(rows);
    return rows;
  }

  getProjectUnlockState(projectId: string, projectOrder: number): ProjectUnlockState {
    if (this.isAdmin()) {
      return { unlocked: true, unlockAt: null, countdownLabel: null, reason: 'admin' };
    }

    const nowMs = this.nowTick();
    const record = this.myResearchLabUnlocks().find((u) => u.project_id === projectId);

    if (!record) {
      // Project #1 is open by default unless admin schedules a future date; #2-#10 stay locked until scheduled
      if (projectOrder === 1) {
        return { unlocked: true, unlockAt: null, countdownLabel: null, reason: 'default-open' };
      }
      return { unlocked: false, unlockAt: null, countdownLabel: null, reason: 'unscheduled-locked' };
    }

    const unlockDate = new Date(record.unlock_at);
    if (Number.isNaN(unlockDate.getTime())) {
      return {
        unlocked: true,
        unlockAt: record.unlock_at,
        countdownLabel: null,
        reason: 'unlocked-by-schedule',
      };
    }

    const nowDate = new Date(nowMs);
    const todayStart = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate()).getTime();
    const unlockDayStart = new Date(
      unlockDate.getFullYear(),
      unlockDate.getMonth(),
      unlockDate.getDate(),
    ).getTime();

    if (todayStart >= unlockDayStart) {
      return {
        unlocked: true,
        unlockAt: record.unlock_at,
        countdownLabel: null,
        reason: 'unlocked-by-schedule',
      };
    }

    const daysAway = Math.round((unlockDayStart - todayStart) / (24 * 60 * 60 * 1000));
    const countdownLabel = daysAway <= 1 ? 'Unlocks tomorrow' : `Unlocks in ${daysAway} days`;

    return {
      unlocked: false,
      unlockAt: record.unlock_at,
      countdownLabel,
      reason: 'scheduled-future',
    };
  }

  async adminFetchAllResearchLabUnlocks(): Promise<ResearchLabUnlockRecord[]> {
    if (!this.client || !this.isAdmin()) return [];
    const { data, error } = await this.client
      .from('research_lab_unlocks')
      .select('*')
      .order('unlock_at', { ascending: true });
    if (error || !data) return [];
    return data as ResearchLabUnlockRecord[];
  }

  async adminSetProjectUnlock(
    userId: string,
    projectId: string,
    unlockAtIso: string,
  ): Promise<{ error?: string }> {
    const adminId = this.profile()?.id;
    if (!this.client || !adminId || !this.isAdmin()) {
      return { error: 'Admin access required.' };
    }
    const { error } = await this.client.from('research_lab_unlocks').upsert(
      {
        user_id: userId,
        project_id: projectId,
        unlock_at: unlockAtIso,
        created_by: adminId,
      },
      { onConflict: 'user_id,project_id' },
    );
    if (error) return { error: error.message };
    return {};
  }

  async adminRemoveProjectUnlock(userId: string, projectId: string): Promise<{ error?: string }> {
    if (!this.client || !this.isAdmin()) {
      return { error: 'Admin access required.' };
    }
    const { error } = await this.client
      .from('research_lab_unlocks')
      .delete()
      .eq('user_id', userId)
      .eq('project_id', projectId);
    if (error) return { error: error.message };
    return {};
  }

  async adminBulkSetProjectUnlocks(
    userId: string,
    schedules: { projectId: string; unlockAtIso: string }[],
  ): Promise<{ error?: string }> {
    const adminId = this.profile()?.id;
    if (!this.client || !adminId || !this.isAdmin()) {
      return { error: 'Admin access required.' };
    }
    const rows = schedules.map((s) => ({
      user_id: userId,
      project_id: s.projectId,
      unlock_at: s.unlockAtIso,
      created_by: adminId,
    }));
    const { error } = await this.client
      .from('research_lab_unlocks')
      .upsert(rows, { onConflict: 'user_id,project_id' });
    if (error) return { error: error.message };
    return {};
  }

  async adminBulkSetProjectUnlockForStudents(
    projectId: string,
    userIds: string[],
    unlockAtIso: string,
  ): Promise<{ error?: string }> {
    const adminId = this.profile()?.id;
    if (!this.client || !adminId || !this.isAdmin()) {
      return { error: 'Admin access required.' };
    }
    if (userIds.length === 0) return {};

    const rows = userIds.map((uid) => ({
      user_id: uid,
      project_id: projectId,
      unlock_at: unlockAtIso,
      created_by: adminId,
    }));
    const { error } = await this.client
      .from('research_lab_unlocks')
      .upsert(rows, { onConflict: 'user_id,project_id' });
    if (error) return { error: error.message };
    return {};
  }

  async adminBulkRemoveProjectUnlockForStudents(
    projectId: string,
    userIds: string[],
  ): Promise<{ error?: string }> {
    if (!this.client || !this.isAdmin()) {
      return { error: 'Admin access required.' };
    }
    if (userIds.length === 0) return {};

    const { error } = await this.client
      .from('research_lab_unlocks')
      .delete()
      .eq('project_id', projectId)
      .in('user_id', userIds);
    if (error) return { error: error.message };
    return {};
  }

  // ---- Instructors Management ----

  getInstructorById(instructorId: string | null | undefined): Instructor | null {
    if (!instructorId) return null;
    return this.instructors().find((i) => i.id === instructorId) ?? null;
  }

  async fetchInstructors(): Promise<Instructor[]> {
    if (!this.client || !this.session()) return [];
    const { data, error } = await this.client
      .from('instructors')
      .select('*')
      .order('full_name', { ascending: true });
    if (error || !data) return [];
    const list = data as Instructor[];
    this.instructors.set(list);
    return list;
  }

  async adminCreateInstructor(
    fullName: string,
    cohortLabel?: string | null,
  ): Promise<{ instructor?: Instructor; error?: string }> {
    const prof = this.profile();
    if (!this.client || !prof || prof.role !== 'admin') {
      return { error: 'Admin access required.' };
    }
    const cleanName = fullName.trim();
    if (cleanName.length < 2) {
      return { error: 'Instructor name must be at least 2 characters.' };
    }

    const { data, error } = await this.client
      .from('instructors')
      .insert({
        full_name: cleanName,
        cohort_label: cohortLabel?.trim() || null,
        is_active: true,
        created_by: prof.id,
      })
      .select('*')
      .single();

    if (error || !data) {
      return { error: error?.message ?? 'Could not create instructor.' };
    }

    await this.fetchInstructors();
    return { instructor: data as Instructor };
  }

  async adminDeleteInstructor(instructorId: string): Promise<{ error?: string }> {
    if (!this.client || !this.isAdmin()) {
      return { error: 'Admin access required.' };
    }
    const { error } = await this.client.from('instructors').delete().eq('id', instructorId);
    if (error) return { error: error.message };
    await this.fetchInstructors();
    await this.fetchLiveMeetings();
    return {};
  }

  // ---- Live Meetings (Fridays & Saturdays) ----

  private subscribeToLiveMeetings(): void {
    if (!this.client || this.liveMeetingsSubscribed) return;
    this.liveMeetingsSubscribed = true;
    this.client
      .channel('public:live_meetings')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'live_meetings' },
        () => {
          if (this.isAuthenticated()) {
            void this.fetchLiveMeetings();
          }
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'research_lab_unlocks' },
        () => {
          if (this.isAuthenticated()) {
            void this.fetchMyResearchLabUnlocks();
          }
        },
      )
      .subscribe();
  }

  async fetchLiveMeetings(): Promise<LiveMeeting[]> {
    if (!this.client || !this.session()) return [];
    this.liveMeetingsLoading.set(true);
    try {
      const { data, error } = await this.client
        .from('live_meetings')
        .select('*')
        .order('is_live', { ascending: false })
        .order('updated_at', { ascending: false });

      if (error || !data) return [];
      const meetings = data as LiveMeeting[];
      this.liveMeetings.set(meetings);
      return meetings;
    } finally {
      this.liveMeetingsLoading.set(false);
    }
  }

  dismissMeetingPopup(meetingId: string): void {
    const now = new Date();
    const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    const key = `${meetingId}_${todayKey}`;
    this.dismissedPopupKeys.set({ ...this.dismissedPopupKeys(), [key]: true });
  }

  async adminCreateLiveMeeting(
    payload: CreateLiveMeetingPayload,
  ): Promise<{ meeting?: LiveMeeting; error?: string }> {
    const prof = this.profile();
    if (!this.client || !prof || prof.role !== 'admin') {
      return { error: 'Admin access required.' };
    }

    const url = payload.meeting_url.trim();
    if (!/^https?:\/\//i.test(url)) {
      return { error: 'Meeting link must start with https:// or http://' };
    }

    const { data, error } = await this.client
      .from('live_meetings')
      .insert({
        title: payload.title.trim(),
        day_of_week: payload.day_of_week,
        meeting_url: url,
        schedule_time: payload.schedule_time?.trim() || null,
        start_time: payload.start_time || '16:00',
        duration_minutes: payload.duration_minutes ?? 120,
        description: payload.description?.trim() || null,
        target_level: payload.target_level,
        instructor_id: payload.instructor_id ?? null,
        is_live: payload.is_live,
        created_by: prof.id,
      })
      .select('*')
      .single();

    if (error || !data) {
      return { error: error?.message ?? 'Could not save live meeting.' };
    }

    await this.fetchLiveMeetings();
    return { meeting: data as LiveMeeting };
  }

  async adminUpdateLiveMeeting(
    id: string,
    updates: Partial<CreateLiveMeetingPayload>,
  ): Promise<{ error?: string }> {
    if (!this.client || !this.isAdmin()) {
      return { error: 'Admin access required.' };
    }

    if (updates.meeting_url !== undefined && !/^https?:\/\//i.test(updates.meeting_url.trim())) {
      return { error: 'Meeting link must start with https:// or http://' };
    }

    const { error } = await this.client
      .from('live_meetings')
      .update({
        ...(updates.title !== undefined ? { title: updates.title.trim() } : {}),
        ...(updates.day_of_week !== undefined ? { day_of_week: updates.day_of_week } : {}),
        ...(updates.meeting_url !== undefined ? { meeting_url: updates.meeting_url.trim() } : {}),
        ...(updates.schedule_time !== undefined ? { schedule_time: updates.schedule_time?.trim() || null } : {}),
        ...(updates.start_time !== undefined ? { start_time: updates.start_time } : {}),
        ...(updates.duration_minutes !== undefined ? { duration_minutes: updates.duration_minutes } : {}),
        ...(updates.description !== undefined ? { description: updates.description?.trim() || null } : {}),
        ...(updates.target_level !== undefined ? { target_level: updates.target_level } : {}),
        ...(updates.instructor_id !== undefined ? { instructor_id: updates.instructor_id } : {}),
        ...(updates.is_live !== undefined ? { is_live: updates.is_live } : {}),
      })
      .eq('id', id);

    if (error) return { error: error.message };
    await this.fetchLiveMeetings();
    return {};
  }

  async adminDeleteLiveMeeting(id: string): Promise<{ error?: string }> {
    if (!this.client || !this.isAdmin()) {
      return { error: 'Admin access required.' };
    }

    const { error } = await this.client.from('live_meetings').delete().eq('id', id);
    if (error) return { error: error.message };
    await this.fetchLiveMeetings();
    return {};
  }

  // ---- Student & Own Progress Methods ----

  async fetchMyQuizAttempts(): Promise<QuizAttemptRecord[]> {
    const uid = this.profile()?.id;
    if (!this.client || !uid) return [];
    const { data, error } = await this.client
      .from('quiz_attempts')
      .select('*')
      .eq('user_id', uid)
      .order('completed_at', { ascending: false });

    if (error || !data) return [];
    return data as QuizAttemptRecord[];
  }

  async fetchMyActivityProgress(): Promise<ActivityProgressRecord[]> {
    const uid = this.profile()?.id;
    if (!this.client || !uid) return [];
    const { data, error } = await this.client
      .from('student_activity_progress')
      .select('*')
      .eq('user_id', uid);

    if (error || !data) return [];
    return data as ActivityProgressRecord[];
  }

  async saveQuizAttempt(result: QuizResult): Promise<void> {
    const prof = this.profile();
    if (!this.client || !prof) return;

    await this.client.from('quiz_attempts').insert({
      user_id: prof.id,
      quiz_id: result.quizId,
      quiz_title: result.quizTitle,
      level: result.student.level,
      level_name: result.student.levelName,
      score: result.correctCount,
      total_questions: result.totalQuestions,
      percentage: result.percentage,
      achievement: result.achievement,
      certificate_id: result.certificateId,
      answers: result.answers,
    });

    await this.client.from('leaderboard_entries').insert({
      user_id: prof.id,
      display_name: sanitizeForPrivacy(result.student.fullName),
      age: result.student.age,
      student_class: result.student.studentClass,
      level: result.student.level,
      level_name: result.student.levelName,
      quiz_id: result.quizId,
      quiz_title: result.quizTitle,
      score: result.correctCount,
      total_questions: result.totalQuestions,
      percentage: result.percentage,
      achievement: result.achievement,
      certificate_id: result.certificateId,
      city: prof.city,
    });
  }

  async upsertActivityProgress(
    activityType: ActivityProgressType,
    itemKey: string,
    payload: {
      completed?: boolean;
      bestWpm?: number | null;
      bestAccuracy?: number | null;
      understood?: boolean;
      metadata?: Record<string, unknown>;
    },
  ): Promise<void> {
    const prof = this.profile();
    if (!this.client || !prof) return;

    await this.client.from('student_activity_progress').upsert(
      {
        user_id: prof.id,
        activity_type: activityType,
        item_key: itemKey,
        completed: payload.completed ?? false,
        best_wpm: payload.bestWpm ?? null,
        best_accuracy: payload.bestAccuracy ?? null,
        understood: payload.understood ?? false,
        metadata: payload.metadata ?? {},
      },
      { onConflict: 'user_id,activity_type,item_key' },
    );
  }

  async fetchLeaderboard(level: string, quizId: string): Promise<LeaderboardEntry[]> {
    if (!this.client || !this.session()) return [];
    let query = this.client
      .from('leaderboard_entries')
      .select('*')
      .order('percentage', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(100);

    if (level && level !== 'all') {
      query = query.eq('level', level);
    }
    if (quizId && quizId !== 'all') {
      query = query.eq('quiz_id', quizId);
    }

    const { data, error } = await query;
    if (error || !data) return [];

    return data.map((row) => ({
      id: row.id as string,
      displayName: row.display_name as string,
      age: Number(row.age),
      studentClass: row.student_class as string,
      level: row.level as LeaderboardEntry['level'],
      levelName: row.level_name as string,
      quizId: row.quiz_id as LeaderboardEntry['quizId'],
      quizTitle: row.quiz_title as string,
      score: Number(row.score),
      totalQuestions: Number(row.total_questions),
      percentage: Number(row.percentage),
      achievement: row.achievement as LeaderboardEntry['achievement'],
      certificateId: row.certificate_id as string,
      timestamp: row.created_at as string,
      city: (row.city as string | null) ?? undefined,
    }));
  }

  // ---- Admin Methods (via Edge Function + RLS-protected Admin queries) ----

  private async invokeAdminFunction<T>(body: Record<string, unknown>): Promise<{ data?: T; error?: string }> {
    const token = this.session()?.access_token;
    if (!token) {
      return { error: 'Your session expired. Please sign in again.' };
    }

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const json = (await response.json()) as { error?: string } & T;
      if (!response.ok || json.error) {
        return { error: json.error ?? `Request failed (${response.status})` };
      }
      return { data: json };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Network error calling admin service.' };
    }
  }

  async adminCreateUser(payload: CreateAccountPayload): Promise<{ profile?: UserProfile; error?: string }> {
    const res = await this.invokeAdminFunction<{ success: boolean; profile: UserProfile }>({
      action: 'create_user',
      ...payload,
    });
    if (res.error) return { error: res.error };
    return { profile: res.data?.profile };
  }

  async adminUpdateUser(payload: UpdateAccountPayload): Promise<{ profile?: UserProfile; error?: string }> {
    const res = await this.invokeAdminFunction<{ success: boolean; profile: UserProfile }>({
      action: 'update_user',
      ...payload,
    });
    if (res.error) return { error: res.error };
    return { profile: res.data?.profile };
  }

  async adminResetPassword(userId: string, newPassword: string): Promise<{ error?: string }> {
    const res = await this.invokeAdminFunction<{ success: boolean }>({
      action: 'reset_password',
      userId,
      newPassword,
    });
    return { error: res.error };
  }

  async adminDeleteUser(userId: string): Promise<{ error?: string }> {
    const res = await this.invokeAdminFunction<{ success: boolean }>({
      action: 'delete_user',
      userId,
    });
    return { error: res.error };
  }

  async adminFetchAllProfiles(): Promise<UserProfile[]> {
    if (!this.client || !this.isAdmin()) return [];
    const { data, error } = await this.client
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return data as UserProfile[];
  }

  async adminFetchAllQuizAttempts(): Promise<QuizAttemptRecord[]> {
    if (!this.client || !this.isAdmin()) return [];
    const { data, error } = await this.client
      .from('quiz_attempts')
      .select('*')
      .order('completed_at', { ascending: false });
    if (error || !data) return [];
    return data as QuizAttemptRecord[];
  }

  async adminFetchAllActivityProgress(): Promise<ActivityProgressRecord[]> {
    if (!this.client || !this.isAdmin()) return [];
    const { data, error } = await this.client
      .from('student_activity_progress')
      .select('*')
      .order('updated_at', { ascending: false });
    if (error || !data) return [];
    return data as ActivityProgressRecord[];
  }
}
