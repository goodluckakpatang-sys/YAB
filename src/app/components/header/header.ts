import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';
import { PageView } from '../../models/quiz.model';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        
        <!-- Zone 1: Single text element wordmark -->
        <button 
          (click)="navigate('landing')"
          class="flex items-center gap-2.5 text-left text-slate-900 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 group focus:outline-none"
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

        <!-- Zone 2: 5 clean single-line nav links -->
        <nav class="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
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
        </nav>

        <!-- Zone 3: 1 primary action button -->
        <div class="flex items-center gap-2 sm:gap-3 shrink-0">
          @if (quizService.currentPage() === 'quiz') {
            <span class="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/60 rounded-lg px-2.5 py-1.5 hidden sm:inline-flex items-center gap-1">
              <mat-icon class="text-sm">timer</mat-icon> Challenge in Progress
            </span>
          } @else {
            <button
              (click)="navigate('register')"
              class="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 rounded-xl shadow-sm shadow-indigo-300 transition-all active:scale-95 whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-base">rocket_launch</mat-icon>
              <span>Start Quiz</span>
            </button>
          }
        </div>

      </div>
    </header>
  `
})
export class HeaderComponent {
  readonly quizService = inject(QuizService);

  navigate(page: PageView): void {
    if (this.quizService.currentPage() === 'quiz') {
      const confirmLeave = window.confirm('You have an active quiz session. Do you want to pause or exit? Your answers are saved.');
      if (!confirmLeave) return;
    }
    this.quizService.setPage(page);
  }

  openTypingLab(): void {
    if (this.quizService.currentPage() === 'quiz') {
      const confirmLeave = window.confirm('You have an active quiz session. Do you want to pause or exit? Your answers are saved.');
      if (!confirmLeave) return;
    }
    this.quizService.openTypingStudio(this.quizService.selectedQuizId());
  }

  openProject1(): void {
    if (this.quizService.currentPage() === 'quiz') {
      const confirmLeave = window.confirm('You have an active quiz session. Do you want to pause or exit? Your answers are saved.');
      if (!confirmLeave) return;
    }
    this.quizService.openProject1();
  }

  openCareers(): void {
    if (this.quizService.currentPage() === 'quiz') {
      const confirmLeave = window.confirm('You have an active quiz session. Do you want to pause or exit? Your answers are saved.');
      if (!confirmLeave) return;
    }
    this.quizService.openCareersExplorer('careers');
  }

  openLessons(): void {
    if (this.quizService.currentPage() === 'quiz') {
      const confirmLeave = window.confirm('You have an active quiz session. Do you want to pause or exit? Your answers are saved.');
      if (!confirmLeave) return;
    }
    this.quizService.openTeachingStudio(this.quizService.selectedQuizId());
  }
}
