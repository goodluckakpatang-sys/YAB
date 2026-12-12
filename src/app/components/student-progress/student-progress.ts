import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { QuizService } from '../../services/quiz';
import { LEVEL_INFO, QUIZ_CATALOG } from '../../data/questions.data';
import { TYPING_DRILLS_BY_QUIZ } from '../../data/typing-drills.data';
import { QuizId } from '../../models/quiz.model';

const QUIZ_IDS: QuizId[] = ['quiz1', 'quiz2', 'quiz3', 'quiz4', 'quiz5', 'quiz6', 'quiz7'];

@Component({
  selector: 'app-student-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, DatePipe],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <!-- Personalized Student Hero Card -->
      <section class="rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 p-6 sm:p-8 text-white shadow-xl">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-bold">
              <mat-icon class="text-sm text-amber-200">verified_user</mat-icon>
              <span>&#64;{{ authService.profile()?.username }}</span>
              @if (authService.profile()?.student_class) {
                <span>· {{ authService.profile()?.student_class }}</span>
              }
              @if (authService.profile()?.age) {
                <span>· Age {{ authService.profile()?.age }}</span>
              }
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold font-heading">
              Welcome back, {{ authService.profile()?.full_name }}!
            </h1>
            <p class="text-sm text-indigo-100 max-w-2xl">
              Track every quiz, lesson, typing drill, portfolio step, and problem-solving challenge you complete in Young App Builders.
            </p>
            @if (trackInfo(); as track) {
              <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-100 pt-1">
                <mat-icon class="text-base">auto_awesome</mat-icon>
                <span>Assigned Track: {{ track.name }} ({{ track.ageRange }})</span>
              </div>
            }
            @if (authService.assignedInstructor(); as inst) {
              <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-white ml-0 sm:ml-2 mt-1">
                <mat-icon class="text-sm text-emerald-200">co_present</mat-icon>
                <span>Instructor: {{ inst.full_name }}{{ inst.cohort_label ? ' · ' + inst.cohort_label : '' }}</span>
              </div>
            }
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <div class="bg-white/15 backdrop-blur rounded-2xl px-5 py-3.5 text-center min-w-[130px]">
              <div class="text-3xl font-extrabold font-heading">{{ overallCompletionPct() }}%</div>
              <div class="text-[11px] font-semibold text-indigo-100 uppercase tracking-wide">Overall Progress</div>
            </div>
            <button
              type="button"
              (click)="quizService.syncProgressFromCloud()"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 text-xs font-extrabold shadow-sm cursor-pointer transition-colors"
            >
              <mat-icon class="text-base">refresh</mat-icon>
              <span>{{ quizService.progressLoading() ? 'Syncing...' : 'Refresh' }}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Live Friday & Saturday Meeting Room Banner -->
      @if (authService.activeLiveMeetings().length > 0) {
        <section class="rounded-3xl border-2 border-emerald-400 bg-gradient-to-r from-emerald-50 via-white to-teal-50 p-5 sm:p-6 shadow-md space-y-3">
          @for (meeting of authService.activeLiveMeetings(); track meeting.id) {
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold uppercase">
                    <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    LIVE NOW
                  </span>
                  <span class="text-xs font-bold text-emerald-800 capitalize">{{ meeting.day_of_week }} Live Class</span>
                  @if (meeting.schedule_time) {
                    <span class="text-xs text-slate-600">· {{ meeting.schedule_time }}</span>
                  }
                </div>
                <h2 class="text-lg font-extrabold text-slate-900 font-heading">{{ meeting.title }}</h2>
                @if (authService.getInstructorById(meeting.instructor_id); as inst) {
                  <div class="text-xs font-bold text-indigo-700 inline-flex items-center gap-1">
                    <mat-icon class="text-sm">co_present</mat-icon>
                    <span>With {{ inst.full_name }}{{ inst.cohort_label ? ' (' + inst.cohort_label + ')' : '' }}</span>
                  </div>
                }
                @if (meeting.description) {
                  <p class="text-xs text-slate-600">{{ meeting.description }}</p>
                }
              </div>
              <a
                [href]="meeting.meeting_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-md shadow-emerald-200 transition-all active:scale-95 whitespace-nowrap shrink-0"
              >
                <mat-icon class="text-lg">video_call</mat-icon>
                <span>Join Live Meeting</span>
                <mat-icon class="text-base">open_in_new</mat-icon>
              </a>
            </div>
          }
        </section>
      } @else {
        <section class="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <mat-icon>videocam</mat-icon>
            </div>
            <div>
              <div class="text-sm font-extrabold text-slate-900 font-heading">Friday &amp; Saturday Live Meetings</div>
              <div class="text-xs text-slate-500">When your instructor goes live, your Join button will appear right here automatically.</div>
            </div>
          </div>
          <button
            type="button"
            (click)="quizService.setPage('live-class')"
            class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            Open Live Room
          </button>
        </section>
      }

      <!-- 6 Activity Area Summary Cards -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <!-- 1. Quizzes -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
          <div class="space-y-1.5">
            <div class="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <mat-icon>quiz</mat-icon>
            </div>
            <div class="text-xs font-bold text-slate-500 uppercase">Quizzes Passed</div>
            <div class="text-2xl font-extrabold text-slate-900 font-heading">
              {{ uniqueQuizzesCompleted() }} / 7
            </div>
            <div class="text-xs text-slate-500">
              Avg score: <span class="font-bold text-indigo-700">{{ averageQuizScore() }}%</span>
            </div>
          </div>
          <button
            type="button"
            (click)="quizService.setPage('register')"
            class="w-full py-2 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold cursor-pointer transition-colors"
          >
            Take a Quiz
          </button>
        </div>

        <!-- 2. Lessons -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
          <div class="space-y-1.5">
            <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <mat-icon>school</mat-icon>
            </div>
            <div class="text-xs font-bold text-slate-500 uppercase">Lessons Explored</div>
            <div class="text-2xl font-extrabold text-slate-900 font-heading">
              {{ quizService.teachingProgress().totalExplored }} / {{ quizService.teachingProgress().totalPacks }}
            </div>
            <div class="text-xs text-slate-500">Teaching Studio packs</div>
          </div>
          <button
            type="button"
            (click)="quizService.openTeachingStudio()"
            class="w-full py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold cursor-pointer transition-colors"
          >
            Open Lessons
          </button>
        </div>

        <!-- 3. Typing Lab -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
          <div class="space-y-1.5">
            <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <mat-icon>keyboard</mat-icon>
            </div>
            <div class="text-xs font-bold text-slate-500 uppercase">Typing Mastery</div>
            <div class="text-2xl font-extrabold text-slate-900 font-heading">
              {{ typingSummary().mastered }} / {{ typingSummary().total }}
            </div>
            <div class="text-xs text-slate-500">
              Best speed: <span class="font-bold text-emerald-700">{{ typingSummary().bestWpm }} WPM</span>
            </div>
          </div>
          <button
            type="button"
            (click)="quizService.openTypingStudio(quizService.selectedQuizId())"
            class="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold cursor-pointer transition-colors"
          >
            Practice Typing
          </button>
        </div>

        <!-- 4. Project 1 -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
          <div class="space-y-1.5">
            <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <mat-icon>web</mat-icon>
            </div>
            <div class="text-xs font-bold text-slate-500 uppercase">Project 1 Portfolio</div>
            <div class="text-2xl font-extrabold text-slate-900 font-heading">
              {{ quizService.project1Progress().completed }} / {{ quizService.project1Progress().total }}
            </div>
            <div class="text-xs text-slate-500">Portfolio build steps</div>
          </div>
          <button
            type="button"
            (click)="quizService.openProject1()"
            class="w-full py-2 px-3 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold cursor-pointer transition-colors"
          >
            Continue Project
          </button>
        </div>

        <!-- 5. Careers & PH Solutions -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
          <div class="space-y-1.5">
            <div class="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <mat-icon>explore</mat-icon>
            </div>
            <div class="text-xs font-bold text-slate-500 uppercase">Careers &amp; Solutions</div>
            <div class="text-2xl font-extrabold text-slate-900 font-heading">
              {{ quizService.careersExplorerProgress().careersDone + quizService.careersExplorerProgress().problemsDone }}
              /
              {{ quizService.careersExplorerProgress().careersTotal + quizService.careersExplorerProgress().problemsTotal }}
            </div>
            <div class="text-xs text-slate-500">
              {{ quizService.careersExplorerProgress().careersDone }} careers · {{ quizService.careersExplorerProgress().problemsDone }} problems
            </div>
          </div>
          <button
            type="button"
            (click)="quizService.openCareersExplorer('careers')"
            class="w-full py-2 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold cursor-pointer transition-colors"
          >
            Explore Careers
          </button>
        </div>

        <!-- 6. Research Lab -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
          <div class="space-y-1.5">
            <div class="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <mat-icon>science</mat-icon>
            </div>
            <div class="text-xs font-bold text-slate-500 uppercase">Research Lab</div>
            <div class="text-2xl font-extrabold text-slate-900 font-heading">
              {{ researchLabSummary().completed }} / 10
            </div>
            <div class="text-xs text-slate-500">
              <span class="font-bold text-amber-600">{{ researchLabSummary().memoryStars }} ★</span> memory stars
            </div>
          </div>
          <button
            type="button"
            (click)="quizService.setPage('research-lab')"
            class="w-full py-2 px-3 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold cursor-pointer transition-colors"
          >
            Open Research Lab
          </button>
        </div>
      </section>

      <!-- Per-Module Quiz Mastery Grid -->
      <section class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between gap-4">
          <div>
            <h2 class="text-lg font-extrabold text-slate-900 font-heading">HTML &amp; CSS Modules (Quiz 1 – Quiz 7)</h2>
            <p class="text-xs text-slate-500">Your best score and typing mastery across every coding topic.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          @for (mod of moduleCards(); track mod.quizId) {
            <div class="rounded-2xl border border-slate-200 p-4 hover:border-indigo-300 transition-colors space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">{{ mod.badgeText }}</span>
                  <h3 class="text-sm font-bold text-slate-900 font-heading">{{ mod.shortTitle }}</h3>
                </div>
                @if (mod.bestPercentage !== null) {
                  <span
                    class="px-2.5 py-1 rounded-full text-xs font-extrabold"
                    [class.bg-emerald-100]="mod.bestPercentage >= 75"
                    [class.text-emerald-800]="mod.bestPercentage >= 75"
                    [class.bg-amber-100]="mod.bestPercentage < 75"
                    [class.text-amber-800]="mod.bestPercentage < 75"
                  >
                    {{ mod.bestPercentage }}%
                  </span>
                } @else {
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-500">
                    Not Started
                  </span>
                }
              </div>

              <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-indigo-600 to-amber-500 transition-all"
                  [style.width.%]="mod.bestPercentage ?? 0"
                ></div>
              </div>

              <div class="flex items-center justify-between text-[11px] text-slate-500">
                <span>Attempts: <strong class="text-slate-700">{{ mod.attemptsCount }}</strong></span>
                <span>Typing: <strong class="text-slate-700">{{ mod.typingMastered }}/{{ mod.typingTotal }}</strong></span>
              </div>

              <div class="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  (click)="quizService.openTeachingStudio(mod.quizId)"
                  class="flex-1 py-1.5 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer transition-colors"
                >
                  Lesson
                </button>
                <button
                  type="button"
                  (click)="quizService.startQuizRegistration(mod.quizId, 'quiz')"
                  class="flex-1 py-1.5 px-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  {{ mod.attemptsCount > 0 ? 'Retake Quiz' : 'Start Quiz' }}
                </button>
              </div>
            </div>
          }
        </div>
      </section>

      <!-- Recent Quiz Attempts & Certificates -->
      <section class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div>
          <h2 class="text-lg font-extrabold text-slate-900 font-heading">My Quiz History &amp; Certificates</h2>
          <p class="text-xs text-slate-500">Every completed quiz attempt is automatically saved to your account.</p>
        </div>

        @if (quizService.myQuizAttempts().length === 0) {
          <div class="rounded-2xl border border-dashed border-slate-300 p-8 text-center space-y-3">
            <mat-icon class="text-4xl text-slate-300">emoji_events</mat-icon>
            <div class="text-sm font-bold text-slate-700">No quiz attempts yet!</div>
            <p class="text-xs text-slate-500 max-w-md mx-auto">
              Start your first HTML challenge to earn your first champion badge and certificate.
            </p>
            <button
              type="button"
              (click)="quizService.setPage('register')"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              <mat-icon class="text-base">rocket_launch</mat-icon>
              <span>Start First Quiz</span>
            </button>
          </div>
        } @else {
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="border-b border-slate-200 text-slate-500 text-xs uppercase">
                  <th class="py-3 pr-4 font-bold">Quiz</th>
                  <th class="py-3 pr-4 font-bold">Score</th>
                  <th class="py-3 pr-4 font-bold">Achievement</th>
                  <th class="py-3 pr-4 font-bold">Certificate ID</th>
                  <th class="py-3 font-bold">Date</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                @for (attempt of quizService.myQuizAttempts(); track attempt.id) {
                  <tr class="hover:bg-slate-50/70">
                    <td class="py-3 pr-4">
                      <div class="font-bold text-slate-900">{{ attempt.quiz_title }}</div>
                      <div class="text-[11px] text-slate-500">{{ attempt.level_name }}</div>
                    </td>
                    <td class="py-3 pr-4 whitespace-nowrap">
                      <span class="font-extrabold text-indigo-700">{{ attempt.percentage }}%</span>
                      <span class="text-slate-500 text-xs ml-1">({{ attempt.score }}/{{ attempt.total_questions }})</span>
                    </td>
                    <td class="py-3 pr-4">
                      <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                        <mat-icon class="text-xs">workspace_premium</mat-icon>
                        {{ attempt.achievement }}
                      </span>
                    </td>
                    <td class="py-3 pr-4 font-mono text-xs text-slate-600">{{ attempt.certificate_id }}</td>
                    <td class="py-3 text-slate-500 whitespace-nowrap">{{ attempt.completed_at | date:'mediumDate' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </section>
    </div>
  `,
})
export class StudentProgressComponent {
  readonly authService = inject(SupabaseAuthService);
  readonly quizService = inject(QuizService);

  readonly trackInfo = computed(() => {
    const level = this.authService.profile()?.level;
    return level ? LEVEL_INFO[level] : null;
  });

  readonly uniqueQuizzesCompleted = computed(() => {
    const set = new Set(this.quizService.myQuizAttempts().map((a) => a.quiz_id));
    return set.size;
  });

  readonly averageQuizScore = computed(() => {
    const attempts = this.quizService.myQuizAttempts();
    if (attempts.length === 0) return 0;
    const sum = attempts.reduce((acc, a) => acc + a.percentage, 0);
    return Math.round(sum / attempts.length);
  });

  readonly typingSummary = computed(() => {
    let total = 0;
    let mastered = 0;
    const masteredMap = this.quizService.typingMasteredDrills();
    const statsMap = this.quizService.typingBestStats();

    for (const qId of QUIZ_IDS) {
      const drills = TYPING_DRILLS_BY_QUIZ[qId] ?? [];
      total += drills.length;
      for (const d of drills) {
        if (masteredMap[d.id]) mastered++;
      }
    }

    let bestWpm = 0;
    for (const stat of Object.values(statsMap)) {
      if (stat.wpm > bestWpm) bestWpm = stat.wpm;
    }

    return { mastered, total, bestWpm };
  });

  readonly researchLabSummary = computed(() => {
    const rows = this.authService.myResearchLabProgress();
    return {
      completed: rows.filter((r) => r.project_completed).length,
      memoryStars: rows.filter((r) => r.memory_mastered).length,
    };
  });

  readonly overallCompletionPct = computed(() => {
    const quizzesPct = this.uniqueQuizzesCompleted() / 7;
    const teaching = this.quizService.teachingProgress();
    const teachingPct = teaching.totalPacks > 0 ? teaching.totalExplored / teaching.totalPacks : 0;
    const typing = this.typingSummary();
    const typingPct = typing.total > 0 ? typing.mastered / typing.total : 0;
    const p1 = this.quizService.project1Progress();
    const p1Pct = p1.total > 0 ? p1.completed / p1.total : 0;
    const careers = this.quizService.careersExplorerProgress();
    const careersTotal = careers.careersTotal + careers.problemsTotal;
    const careersPct = careersTotal > 0 ? (careers.careersDone + careers.problemsDone) / careersTotal : 0;

    return Math.round(((quizzesPct + teachingPct + typingPct + p1Pct + careersPct) / 5) * 100);
  });

  readonly moduleCards = computed(() => {
    const attempts = this.quizService.myQuizAttempts();
    return QUIZ_IDS.map((quizId) => {
      const meta = QUIZ_CATALOG[quizId];
      const modAttempts = attempts.filter((a) => a.quiz_id === quizId);
      const bestPercentage =
        modAttempts.length > 0 ? Math.max(...modAttempts.map((a) => a.percentage)) : null;
      const typing = this.quizService.getTopicTypingProgress(quizId);
      return {
        quizId,
        badgeText: meta.badgeText,
        shortTitle: meta.shortTitle,
        attemptsCount: modAttempts.length,
        bestPercentage,
        typingMastered: typing.mastered,
        typingTotal: typing.total,
      };
    });
  });
}
