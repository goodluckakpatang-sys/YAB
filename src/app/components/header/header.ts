import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { PageView } from '../../models/quiz.model';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
      <!-- Top Bar: Brand + Auth Actions -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
        <!-- Brand Wordmark -->
        <button
          type="button"
          (click)="navigate('landing')"
          class="flex items-center gap-2.5 text-left text-slate-900 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 group focus:outline-none cursor-pointer"
        >
          <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-amber-500 flex items-center justify-center text-white shadow-sm shadow-indigo-200">
            <mat-icon class="text-xl">code</mat-icon>
          </div>
          <div>
            <div class="font-bold text-sm sm:text-lg tracking-tight font-heading leading-tight text-slate-900">
              Young App Builders
            </div>
            <div class="text-[11px] font-medium text-amber-600 hidden sm:block leading-none">
              HTML Champions Challenge
            </div>
          </div>
        </button>

        <!-- Auth & Primary Action -->
        <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
          @if (!authService.isAuthenticated()) {
            <button
              type="button"
              (click)="navigate('login')"
              class="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 rounded-xl shadow-sm shadow-indigo-300 transition-all active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <mat-icon class="text-base">login</mat-icon>
              <span>Sign In</span>
            </button>
          } @else {
            @if (quizService.currentPage() === 'quiz') {
              <span class="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/60 rounded-lg px-2.5 py-1.5 inline-flex items-center gap-1">
                <mat-icon class="text-sm">timer</mat-icon>
                <span class="hidden sm:inline">Challenge in Progress</span>
              </span>
            } @else {
              <button
                type="button"
                (click)="navigate('register')"
                class="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 rounded-xl shadow-sm shadow-indigo-300 transition-all active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <mat-icon class="text-base">rocket_launch</mat-icon>
                <span>Start Quiz</span>
              </button>
            }

            <button
              type="button"
              (click)="signOut()"
              title="Sign Out"
              class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-bold text-slate-600 hover:text-rose-700 bg-slate-100 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
            >
              <mat-icon class="text-base">logout</mat-icon>
              <span class="hidden sm:inline">{{ authService.profile()?.username }}</span>
            </button>
          }
        </div>
      </div>

      <!-- Always-Visible Navigation List (Displayed on ALL Screen Sizes) -->
      <div class="border-t border-slate-100 bg-slate-50/90">
        <nav
          aria-label="Primary Navigation"
          class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center gap-1.5 sm:gap-2 overflow-x-auto text-xs sm:text-sm font-semibold text-slate-600"
        >
          @if (authService.isAuthenticated()) {
            <button
              type="button"
              (click)="navigate('progress')"
              [class.bg-indigo-600]="quizService.currentPage() === 'progress'"
              [class.text-white]="quizService.currentPage() === 'progress'"
              [class.shadow-xs]="quizService.currentPage() === 'progress'"
              [class.hover:bg-white]="quizService.currentPage() !== 'progress'"
              class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
            >
              <mat-icon class="text-base">insights</mat-icon>
              <span>My Progress</span>
            </button>

            <button
              type="button"
              (click)="navigate('live-class')"
              [class.bg-emerald-600]="quizService.currentPage() === 'live-class'"
              [class.text-white]="quizService.currentPage() === 'live-class'"
              [class.bg-emerald-50]="quizService.currentPage() !== 'live-class' && authService.hasLiveMeetingNow()"
              [class.text-emerald-800]="quizService.currentPage() !== 'live-class' && authService.hasLiveMeetingNow()"
              [class.border]="quizService.currentPage() !== 'live-class' && authService.hasLiveMeetingNow()"
              [class.border-emerald-200]="quizService.currentPage() !== 'live-class' && authService.hasLiveMeetingNow()"
              [class.hover:bg-white]="quizService.currentPage() !== 'live-class' && !authService.hasLiveMeetingNow()"
              class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
            >
              @if (authService.hasLiveMeetingNow()) {
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" [class.bg-white]="quizService.currentPage() === 'live-class'"></span>
              } @else {
                <mat-icon class="text-base">videocam</mat-icon>
              }
              <span>Live Class</span>
            </button>
          }

          <button
            type="button"
            (click)="openLessons()"
            [class.bg-indigo-600]="quizService.currentPage() === 'teaching'"
            [class.text-white]="quizService.currentPage() === 'teaching'"
            [class.hover:bg-white]="quizService.currentPage() !== 'teaching'"
            class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
          >
            <mat-icon class="text-base">school</mat-icon>
            <span>Lessons</span>
          </button>

          <button
            type="button"
            (click)="openProject1()"
            [class.bg-indigo-600]="quizService.currentPage() === 'project1'"
            [class.text-white]="quizService.currentPage() === 'project1'"
            [class.hover:bg-white]="quizService.currentPage() !== 'project1'"
            class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
          >
            <mat-icon class="text-base">web</mat-icon>
            <span>Project 1</span>
          </button>

          <button
            type="button"
            (click)="navigate('research-lab')"
            [class.bg-violet-600]="quizService.currentPage() === 'research-lab'"
            [class.text-white]="quizService.currentPage() === 'research-lab'"
            [class.hover:bg-white]="quizService.currentPage() !== 'research-lab'"
            class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
          >
            <mat-icon class="text-base" [class.text-violet-600]="quizService.currentPage() !== 'research-lab'">science</mat-icon>
            <span>Research Lab</span>
          </button>

          <button
            type="button"
            (click)="openTypingLab()"
            [class.bg-indigo-600]="quizService.currentPage() === 'typing'"
            [class.text-white]="quizService.currentPage() === 'typing'"
            [class.hover:bg-white]="quizService.currentPage() !== 'typing'"
            class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
          >
            <mat-icon class="text-base">keyboard</mat-icon>
            <span>Typing Lab</span>
          </button>

          <button
            type="button"
            (click)="openCareers()"
            [class.bg-indigo-600]="quizService.currentPage() === 'careers'"
            [class.text-white]="quizService.currentPage() === 'careers'"
            [class.hover:bg-white]="quizService.currentPage() !== 'careers'"
            class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
          >
            <mat-icon class="text-base">explore</mat-icon>
            <span>Careers</span>
          </button>

          <button
            type="button"
            (click)="navigate('leaderboard')"
            [class.bg-indigo-600]="quizService.currentPage() === 'leaderboard'"
            [class.text-white]="quizService.currentPage() === 'leaderboard'"
            [class.hover:bg-white]="quizService.currentPage() !== 'leaderboard'"
            class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
          >
            <mat-icon class="text-base">emoji_events</mat-icon>
            <span>Leaderboard</span>
          </button>

          @if (authService.isAdmin()) {
            <button
              type="button"
              (click)="navigate('admin')"
              [class.bg-amber-600]="quizService.currentPage() === 'admin'"
              [class.text-white]="quizService.currentPage() === 'admin'"
              [class.text-amber-800]="quizService.currentPage() !== 'admin'"
              [class.bg-amber-50]="quizService.currentPage() !== 'admin'"
              [class.hover:bg-amber-100]="quizService.currentPage() !== 'admin'"
              class="px-3 py-1.5 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 font-bold"
            >
              <mat-icon class="text-base">admin_panel_settings</mat-icon>
              <span>Admin</span>
            </button>
          }
        </nav>
      </div>
    </header>
  `
})
export class HeaderComponent {
  readonly quizService = inject(QuizService);
  readonly authService = inject(SupabaseAuthService);

  private confirmActiveQuizLeave(): boolean {
    if (this.quizService.currentPage() === 'quiz') {
      return window.confirm('You have an active quiz session. Do you want to pause or exit? Your answers are saved.');
    }
    return true;
  }

  navigate(page: PageView): void {
    if (!this.confirmActiveQuizLeave()) return;
    this.quizService.setPage(page);
  }

  openTypingLab(): void {
    if (!this.confirmActiveQuizLeave()) return;
    this.quizService.openTypingStudio(this.quizService.selectedQuizId());
  }

  openProject1(): void {
    if (!this.confirmActiveQuizLeave()) return;
    this.quizService.openProject1();
  }

  openCareers(): void {
    if (!this.confirmActiveQuizLeave()) return;
    this.quizService.openCareersExplorer('careers');
  }

  openLessons(): void {
    if (!this.confirmActiveQuizLeave()) return;
    this.quizService.openTeachingStudio(this.quizService.selectedQuizId());
  }

  async signOut(): Promise<void> {
    if (!this.confirmActiveQuizLeave()) return;
    await this.authService.signOut();
    this.quizService.setPage('landing');
  }
}
