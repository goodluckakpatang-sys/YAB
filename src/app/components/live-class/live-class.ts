import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { QuizService } from '../../services/quiz';
import { LiveMeeting } from '../../models/auth.model';

@Component({
  selector: 'app-live-class',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <!-- Hero Banner -->
      <section class="rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 p-6 sm:p-8 text-white shadow-xl">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-bold">
              <mat-icon class="text-sm text-amber-200">videocam</mat-icon>
              <span>Friday &amp; Saturday Live Coding Room</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold font-heading">
              Join Your Live YAB Class
            </h1>
            <p class="text-xs sm:text-sm text-emerald-50 max-w-2xl">
              Every Friday and Saturday, your instructor goes live here! Once the session is live, click the green Join button below to jump straight into your instructor's meeting.
            </p>
            @if (authService.assignedInstructor(); as inst) {
              <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold text-white">
                <mat-icon class="text-sm text-amber-200">co_present</mat-icon>
                <span>Your Instructor: {{ inst.full_name }}{{ inst.cohort_label ? ' · ' + inst.cohort_label : '' }}</span>
              </div>
            } @else if (authService.isStudent()) {
              <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/25 border border-amber-200/40 text-xs font-bold text-amber-100">
                <mat-icon class="text-sm">info</mat-icon>
                <span>Instructor not assigned yet — ask your YAB admin to assign your instructor so your class link appears here.</span>
              </div>
            }
          </div>

          <button
            type="button"
            (click)="authService.fetchLiveMeetings()"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 text-xs font-extrabold shadow-sm cursor-pointer self-start shrink-0"
          >
            <mat-icon class="text-base">refresh</mat-icon>
            <span>{{ authService.liveMeetingsLoading() ? 'Checking...' : 'Check Live Status' }}</span>
          </button>
        </div>
      </section>

      <!-- Active LIVE Meetings -->
      @if (authService.activeLiveMeetings().length > 0) {
        <section class="space-y-4">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <h2 class="text-lg font-extrabold text-slate-900 font-heading">Live Right Now!</h2>
          </div>

          <div class="grid grid-cols-1 gap-4">
            @for (meeting of authService.activeLiveMeetings(); track meeting.id) {
              <div class="rounded-3xl border-2 border-emerald-400 bg-white p-6 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div class="space-y-2">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase">
                      <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      LIVE NOW
                    </span>
                    <span class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold capitalize">
                      {{ meeting.day_of_week }} Session
                    </span>
                    @if (meeting.schedule_time) {
                      <span class="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                        <mat-icon class="text-sm text-slate-400">schedule</mat-icon>
                        {{ meeting.schedule_time }}
                      </span>
                    }
                  </div>
                  <h3 class="text-xl font-extrabold text-slate-900 font-heading">{{ meeting.title }}</h3>
                  @if (authService.getInstructorById(meeting.instructor_id); as inst) {
                    <div class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                      <mat-icon class="text-sm">co_present</mat-icon>
                      <span>Instructor: {{ inst.full_name }}{{ inst.cohort_label ? ' · ' + inst.cohort_label : '' }}</span>
                    </div>
                  }
                  @if (meeting.description) {
                    <p class="text-sm text-slate-600">{{ meeting.description }}</p>
                  }
                </div>

                <a
                  [href]="meeting.meeting_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm sm:text-base font-extrabold shadow-lg shadow-emerald-200 transition-all active:scale-95 whitespace-nowrap shrink-0"
                >
                  <mat-icon class="text-xl">video_call</mat-icon>
                  <span>Join Live Meeting</span>
                  <mat-icon class="text-base">open_in_new</mat-icon>
                </a>
              </div>
            }
          </div>
        </section>
      } @else {
        <!-- No Meeting Live Yet -->
        <section class="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center shadow-sm space-y-4">
          <div class="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <mat-icon class="text-4xl">event_available</mat-icon>
          </div>
          <h2 class="text-xl font-extrabold text-slate-900 font-heading">
            No Live Class Running Right Now
          </h2>
          <p class="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Our live coding sessions hold every <strong>Friday</strong> and <strong>Saturday</strong>. As soon as your instructor goes live, the green <strong>Join Live Meeting</strong> button will appear right here automatically!
          </p>
          <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              (click)="quizService.setPage('progress')"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              <mat-icon class="text-base">insights</mat-icon>
              <span>View My Progress</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTeachingStudio()"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
            >
              <mat-icon class="text-base">school</mat-icon>
              <span>Practice Lessons While Waiting</span>
            </button>
          </div>
        </section>
      }

      <!-- Friday & Saturday Weekly Schedule Cards -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold uppercase">Fridays</span>
            @if (fridayMeeting(); as fm) {
              <span class="text-xs font-bold" [class.text-emerald-600]="fm.is_live" [class.text-slate-400]="!fm.is_live">
                {{ fm.is_live ? '● Live Now' : 'Scheduled' }}
              </span>
            }
          </div>
          <h3 class="text-base font-extrabold text-slate-900 font-heading">
            {{ fridayMeeting()?.title || 'Friday Live Coding Club' }}
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            {{ fridayMeeting()?.description || 'Interactive HTML & CSS walkthroughs, Q&A with mentors, and weekly coding warm-ups.' }}
          </p>
          @if (fridayMeeting()?.schedule_time) {
            <div class="text-xs font-bold text-indigo-700 flex items-center gap-1">
              <mat-icon class="text-sm">schedule</mat-icon>
              <span>{{ fridayMeeting()?.schedule_time }}</span>
            </div>
          }
        </div>

        <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-extrabold uppercase">Saturdays</span>
            @if (saturdayMeeting(); as sm) {
              <span class="text-xs font-bold" [class.text-emerald-600]="sm.is_live" [class.text-slate-400]="!sm.is_live">
                {{ sm.is_live ? '● Live Now' : 'Scheduled' }}
              </span>
            }
          </div>
          <h3 class="text-base font-extrabold text-slate-900 font-heading">
            {{ saturdayMeeting()?.title || 'Saturday HTML Champions Lab' }}
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed">
            {{ saturdayMeeting()?.description || 'Hands-on project building, live code reviews, and team challenges with young builders!' }}
          </p>
          @if (saturdayMeeting()?.schedule_time) {
            <div class="text-xs font-bold text-amber-800 flex items-center gap-1">
              <mat-icon class="text-sm">schedule</mat-icon>
              <span>{{ saturdayMeeting()?.schedule_time }}</span>
            </div>
          }
        </div>
      </section>
    </div>
  `,
})
export class LiveClassComponent implements OnInit {
  readonly authService = inject(SupabaseAuthService);
  readonly quizService = inject(QuizService);

  readonly visibleMeetings = computed<LiveMeeting[]>(() =>
    this.authService.visibleMeetingsForUser(),
  );

  readonly fridayMeeting = computed(() =>
    this.visibleMeetings().find((m) => m.day_of_week === 'friday') ?? null,
  );

  readonly saturdayMeeting = computed(() =>
    this.visibleMeetings().find((m) => m.day_of_week === 'saturday') ?? null,
  );

  ngOnInit(): void {
    void this.authService.fetchInstructors();
    void this.authService.fetchLiveMeetings();
  }
}
