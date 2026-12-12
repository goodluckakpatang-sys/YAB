import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { QuizService } from '../../services/quiz';

@Component({
  selector: 'app-live-meeting-popup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    @if (currentAlert(); as alert) {
      <div
        class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="live-popup-title"
      >
        <div class="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-2 border-emerald-400">
          <!-- Top Vibrant Header -->
          <div class="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 p-6 text-white relative">
            <button
              type="button"
              (click)="dismiss(alert.meeting.id)"
              class="absolute right-4 top-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer transition-colors"
              aria-label="Close popup"
            >
              <mat-icon class="text-lg">close</mat-icon>
            </button>

            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-extrabold uppercase tracking-wider mb-3">
              <span class="w-2 h-2 rounded-full bg-amber-300 animate-pulse"></span>
              <span>{{ alert.statusLabel }}</span>
            </div>

            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <mat-icon class="text-3xl">videocam</mat-icon>
              </div>
              <div>
                <div class="text-xs font-bold text-emerald-100 uppercase tracking-wide capitalize">
                  {{ alert.meeting.day_of_week }} Live Class
                  @if (alert.meeting.schedule_time) {
                    · {{ alert.meeting.schedule_time }}
                  }
                </div>
                <h2 id="live-popup-title" class="text-xl font-extrabold font-heading leading-tight">
                  {{ alert.meeting.title }}
                </h2>
                @if (authService.getInstructorById(alert.meeting.instructor_id); as inst) {
                  <div class="text-xs font-semibold text-amber-200 mt-0.5">
                    With {{ inst.full_name }}{{ inst.cohort_label ? ' (' + inst.cohort_label + ')' : '' }}
                  </div>
                }
              </div>
            </div>
          </div>

          <!-- Body -->
          <div class="p-6 space-y-5">
            @if (alert.meeting.description) {
              <p class="text-sm text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
                {{ alert.meeting.description }}
              </p>
            } @else {
              <p class="text-sm text-slate-600 leading-relaxed">
                Your Young App Builders live coding session is {{ alert.isStarted ? 'happening right now' : 'starting soon' }}! Get ready and click below to join your instructor and classmates.
              </p>
            }

            <div class="flex flex-col gap-2.5">
              <a
                [href]="alert.meeting.meeting_url"
                target="_blank"
                rel="noopener noreferrer"
                (click)="dismiss(alert.meeting.id)"
                class="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm sm:text-base font-extrabold shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <mat-icon class="text-xl">video_call</mat-icon>
                <span>Join Live Meeting Now</span>
                <mat-icon class="text-base">open_in_new</mat-icon>
              </a>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="openLiveRoom(alert.meeting.id)"
                  class="flex-1 py-2.5 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold cursor-pointer transition-colors"
                >
                  Open Live Room
                </button>
                <button
                  type="button"
                  (click)="dismiss(alert.meeting.id)"
                  class="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer transition-colors"
                >
                  Dismiss for Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class LiveMeetingPopupComponent {
  readonly authService = inject(SupabaseAuthService);
  readonly quizService = inject(QuizService);

  readonly currentAlert = computed(() => {
    const alerts = this.authService.activePopupAlerts();
    return alerts.length > 0 ? alerts[0] : null;
  });

  dismiss(meetingId: string): void {
    this.authService.dismissMeetingPopup(meetingId);
  }

  openLiveRoom(meetingId: string): void {
    this.authService.dismissMeetingPopup(meetingId);
    this.quizService.setPage('live-class');
  }
}
