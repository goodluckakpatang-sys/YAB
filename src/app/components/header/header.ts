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
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-6">
        
        <!-- Zone 1: Brand Wordmark -->
        <button 
          (click)="navigate('landing')"
          class="flex items-center gap-2.5 text-left text-slate-900 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 group focus:outline-none cursor-pointer"
        >
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-amber-500 flex items-center justify-center text-white shadow-sm shadow-indigo-200">
            <mat-icon class="text-xl">code</mat-icon>
          </div>
          <div>
            <div class="font-bold text-base sm:text-lg tracking-tight font-heading leading-tight text-slate-900">
              Young App Builders
            </div>
            <div class="text-[11px] font-medium text-amber-600 hidden sm:block leading-none">
              HTML Champions Challenge
            </div>
          </div>
        </button>

        <!-- Zone 2: Navigation Links -->
        <nav class="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-600">
          @if (authService.isAuthenticated()) {
            <button
              (click)="navigate('progress')"
              [class.text-indigo-600]="quizService.currentPage() === 'progress'"
              class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer inline-flex items-center gap-1"
            >
              <mat-icon class="text-base">insights</mat-icon>
              <span>My Progress</span>
            </button>
            <button
              (click)="navigate('live-class')"
              [class.text-emerald-700]="quizService.currentPage() === 'live-class' || authService.hasLiveMeetingNow()"
              class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer inline-flex items-center gap-1.5"
            >
              @if (authService.hasLiveMeetingNow()) {
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              } @else {
                <mat-icon class="text-base">videocam</mat-icon>
              }
              <span>Live Class</span>
            </button>
          }
          <button 
            (click)="openLessons()"
            [class.text-indigo-600]="quizService.currentPage() === 'teaching'"
            class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Lessons
          </button>
          <button 
            (click)="openProject1()"
            [class.text-indigo-600]="quizService.currentPage() === 'project1'"
            class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Project 1
          </button>
          <button 
            (click)="navigate('research-lab')"
            [class.text-indigo-600]="quizService.currentPage() === 'research-lab'"
            class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer inline-flex items-center gap-1"
          >
            <mat-icon class="text-base text-violet-600">science</mat-icon>
            <span>Research Lab</span>
          </button>
          <button 
            (click)="openTypingLab()"
            [class.text-indigo-600]="quizService.currentPage() === 'typing'"
            class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Typing Lab
          </button>
          <button 
            (click)="openCareers()"
            [class.text-indigo-600]="quizService.currentPage() === 'careers'"
            class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Careers
          </button>
          <button 
            (click)="navigate('leaderboard')"
            [class.text-indigo-600]="quizService.currentPage() === 'leaderboard'"
            class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Leaderboard
          </button>
          @if (authService.isAdmin()) {
            <button
              (click)="navigate('admin')"
              [class.text-indigo-600]="quizService.currentPage() === 'admin'"
              class="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer inline-flex items-center gap-1 text-amber-700"
            >
              <mat-icon class="text-base">admin_panel_settings</mat-icon>
              <span>Admin</span>
            </button>
          }
        </nav>

        <!-- Zone 3: Auth & Primary Action -->
        <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
          @if (!authService.isAuthenticated()) {
            <button
              (click)="navigate('login')"
              class="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 rounded-xl shadow-sm shadow-indigo-300 transition-all active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <mat-icon class="text-base">login</mat-icon>
              <span>Sign In</span>
            </button>
          } @else {
            @if (authService.hasLiveMeetingNow()) {
              <button
                (click)="navigate('live-class')"
                class="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-extrabold text-white bg-emerald-600 rounded-xl cursor-pointer"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                <span>LIVE</span>
              </button>
            }
            @if (authService.isAdmin()) {
              <button
                (click)="navigate('admin')"
                class="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl cursor-pointer"
              >
                <mat-icon class="text-sm">admin_panel_settings</mat-icon>
                <span>Admin</span>
              </button>
            } @else {
              <button
                (click)="navigate('progress')"
                class="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-xl cursor-pointer"
              >
                <mat-icon class="text-sm">insights</mat-icon>
                <span>Progress</span>
              </button>
            }

            @if (quizService.currentPage() === 'quiz') {
              <span class="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/60 rounded-lg px-2.5 py-1.5 hidden sm:inline-flex items-center gap-1">
                <mat-icon class="text-sm">timer</mat-icon> Challenge in Progress
              </span>
            } @else {
              <button
                (click)="navigate('register')"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 rounded-xl shadow-sm shadow-indigo-300 transition-all active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <mat-icon class="text-base">rocket_launch</mat-icon>
                <span class="hidden sm:inline">Start Quiz</span>
              </button>
            }

            <button
              (click)="signOut()"
              title="Sign Out"
              class="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-bold text-slate-600 hover:text-rose-700 bg-slate-100 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
            >
              <mat-icon class="text-base">logout</mat-icon>
              <span class="hidden xl:inline">{{ authService.profile()?.username }}</span>
            </button>
          }
        </div>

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
