import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';

@Component({
  selector: 'app-leaderboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-10">
      
      <!-- HEADER BANNER -->
      <div class="text-center max-w-2xl mx-auto space-y-3">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
          <mat-icon class="text-base text-amber-600">emoji_events</mat-icon>
          <span>Young App Builders · Hall of Fame</span>
        </div>

        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight">
          HTML Champions Leaderboard
        </h1>

        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Celebrating top young web creators and coders across Nigeria who completed the HTML Champions Challenge.
        </p>
      </div>

      <!-- FILTER TABS (Quiz Module + Age Track) -->
      <div class="space-y-3 flex flex-col items-center">
        <!-- Quiz Filter -->
        <div class="inline-flex p-1.5 bg-indigo-50 rounded-2xl border border-indigo-200/80 max-w-full overflow-x-auto">
          <button
            type="button"
            (click)="quizService.fetchLeaderboard(quizService.selectedLeaderboardFilter(), 'all')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            [class.bg-white]="quizService.selectedLeaderboardQuizFilter() === 'all'"
            [class.text-indigo-950]="quizService.selectedLeaderboardQuizFilter() === 'all'"
            [class.shadow-sm]="quizService.selectedLeaderboardQuizFilter() === 'all'"
            [class.text-indigo-700]="quizService.selectedLeaderboardQuizFilter() !== 'all'"
          >
            <mat-icon class="text-sm">apps</mat-icon>
            <span>All Quizzes</span>
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard(quizService.selectedLeaderboardFilter(), 'quiz1')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            [class.bg-white]="quizService.selectedLeaderboardQuizFilter() === 'quiz1'"
            [class.text-indigo-950]="quizService.selectedLeaderboardQuizFilter() === 'quiz1'"
            [class.shadow-sm]="quizService.selectedLeaderboardQuizFilter() === 'quiz1'"
            [class.text-indigo-700]="quizService.selectedLeaderboardQuizFilter() !== 'quiz1'"
          >
            <mat-icon class="text-sm">menu_book</mat-icon>
            <span>Quiz 1: HTML Foundations</span>
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard(quizService.selectedLeaderboardFilter(), 'quiz2')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            [class.bg-white]="quizService.selectedLeaderboardQuizFilter() === 'quiz2'"
            [class.text-purple-950]="quizService.selectedLeaderboardQuizFilter() === 'quiz2'"
            [class.shadow-sm]="quizService.selectedLeaderboardQuizFilter() === 'quiz2'"
            [class.text-indigo-700]="quizService.selectedLeaderboardQuizFilter() !== 'quiz2'"
          >
            <mat-icon class="text-sm">terminal</mat-icon>
            <span>Quiz 2: First HTML Code</span>
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard(quizService.selectedLeaderboardFilter(), 'quiz3')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            [class.bg-white]="quizService.selectedLeaderboardQuizFilter() === 'quiz3'"
            [class.text-emerald-950]="quizService.selectedLeaderboardQuizFilter() === 'quiz3'"
            [class.shadow-sm]="quizService.selectedLeaderboardQuizFilter() === 'quiz3'"
            [class.text-indigo-700]="quizService.selectedLeaderboardQuizFilter() !== 'quiz3'"
          >
            <mat-icon class="text-sm">image</mat-icon>
            <span>Quiz 3: HTML Images</span>
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard(quizService.selectedLeaderboardFilter(), 'quiz4')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            [class.bg-white]="quizService.selectedLeaderboardQuizFilter() === 'quiz4'"
            [class.text-sky-950]="quizService.selectedLeaderboardQuizFilter() === 'quiz4'"
            [class.shadow-sm]="quizService.selectedLeaderboardQuizFilter() === 'quiz4'"
            [class.text-indigo-700]="quizService.selectedLeaderboardQuizFilter() !== 'quiz4'"
          >
            <mat-icon class="text-sm">link</mat-icon>
            <span>Quiz 4: HTML Links</span>
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard(quizService.selectedLeaderboardFilter(), 'quiz5')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            [class.bg-white]="quizService.selectedLeaderboardQuizFilter() === 'quiz5'"
            [class.text-rose-950]="quizService.selectedLeaderboardQuizFilter() === 'quiz5'"
            [class.shadow-sm]="quizService.selectedLeaderboardQuizFilter() === 'quiz5'"
            [class.text-indigo-700]="quizService.selectedLeaderboardQuizFilter() !== 'quiz5'"
          >
            <mat-icon class="text-sm">palette</mat-icon>
            <span>Quiz 5: HTML Styles</span>
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard(quizService.selectedLeaderboardFilter(), 'quiz6')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            [class.bg-white]="quizService.selectedLeaderboardQuizFilter() === 'quiz6'"
            [class.text-violet-950]="quizService.selectedLeaderboardQuizFilter() === 'quiz6'"
            [class.shadow-sm]="quizService.selectedLeaderboardQuizFilter() === 'quiz6'"
            [class.text-indigo-700]="quizService.selectedLeaderboardQuizFilter() !== 'quiz6'"
          >
            <mat-icon class="text-sm">tune</mat-icon>
            <span>Quiz 6: HTML Attributes</span>
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard(quizService.selectedLeaderboardFilter(), 'quiz7')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            [class.bg-white]="quizService.selectedLeaderboardQuizFilter() === 'quiz7'"
            [class.text-cyan-950]="quizService.selectedLeaderboardQuizFilter() === 'quiz7'"
            [class.shadow-sm]="quizService.selectedLeaderboardQuizFilter() === 'quiz7'"
            [class.text-indigo-700]="quizService.selectedLeaderboardQuizFilter() !== 'quiz7'"
          >
            <mat-icon class="text-sm">style</mat-icon>
            <span>Quiz 7: HTML Styles - CSS</span>
          </button>
        </div>

        <!-- Age Track Filter -->
        <div class="inline-flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200/80 max-w-full overflow-x-auto">
          <button
            type="button"
            (click)="quizService.fetchLeaderboard('all')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer"
            [class.bg-white]="quizService.selectedLeaderboardFilter() === 'all'"
            [class.text-slate-900]="quizService.selectedLeaderboardFilter() === 'all'"
            [class.shadow-sm]="quizService.selectedLeaderboardFilter() === 'all'"
            [class.text-slate-600]="quizService.selectedLeaderboardFilter() !== 'all'"
          >
            All Tracks
          </button>
          
          <button
            type="button"
            (click)="quizService.fetchLeaderboard('level1')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer"
            [class.bg-white]="quizService.selectedLeaderboardFilter() === 'level1'"
            [class.text-slate-900]="quizService.selectedLeaderboardFilter() === 'level1'"
            [class.shadow-sm]="quizService.selectedLeaderboardFilter() === 'level1'"
            [class.text-slate-600]="quizService.selectedLeaderboardFilter() !== 'level1'"
          >
            Little Coders (7–10)
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard('level2')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer"
            [class.bg-white]="quizService.selectedLeaderboardFilter() === 'level2'"
            [class.text-slate-900]="quizService.selectedLeaderboardFilter() === 'level2'"
            [class.shadow-sm]="quizService.selectedLeaderboardFilter() === 'level2'"
            [class.text-slate-600]="quizService.selectedLeaderboardFilter() !== 'level2'"
          >
            Junior Creators (11–13)
          </button>

          <button
            type="button"
            (click)="quizService.fetchLeaderboard('level3')"
            class="px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer"
            [class.bg-white]="quizService.selectedLeaderboardFilter() === 'level3'"
            [class.text-slate-900]="quizService.selectedLeaderboardFilter() === 'level3'"
            [class.shadow-sm]="quizService.selectedLeaderboardFilter() === 'level3'"
            [class.text-slate-600]="quizService.selectedLeaderboardFilter() !== 'level3'"
          >
            Young Developers (14–17)
          </button>
        </div>
      </div>

      <!-- TOP 3 PODIUM DISPLAY -->
      @if (topThree().length >= 3) {
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 items-end max-w-3xl mx-auto">
          
          <!-- 2nd Place (Silver) -->
          @if (topThree()[1]; as second) {
            <div class="bg-gradient-to-t from-slate-100 to-white rounded-3xl p-5 border-2 border-slate-300 text-center space-y-3 shadow-md order-2 sm:order-1 sm:h-64 flex flex-col justify-end">
              <div class="w-12 h-12 rounded-2xl bg-slate-200 text-slate-700 font-extrabold text-xl font-heading mx-auto flex items-center justify-center border-2 border-slate-300 shadow-sm">
                🥈 2
              </div>
              <div>
                <div class="font-extrabold text-slate-900 text-base font-heading">
                  {{ second.displayName }}
                </div>
                <div class="text-xs text-slate-500 font-medium">
                  {{ second.studentClass }} · Age {{ second.age }}
                </div>
                <div class="text-[11px] font-semibold text-indigo-700 mt-0.5">
                  {{ second.quizTitle || 'Quiz 1: HTML Foundations' }}
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-white border border-slate-200/80">
                <div class="text-lg font-mono font-extrabold text-slate-800">
                  {{ second.percentage }}%
                </div>
                <div class="text-[10px] font-semibold text-slate-400 uppercase">
                  {{ second.achievement }}
                </div>
              </div>
            </div>
          }

          <!-- 1st Place (Gold) -->
          @if (topThree()[0]; as first) {
            <div class="bg-gradient-to-t from-amber-50 to-white rounded-3xl p-6 border-2 border-amber-300 text-center space-y-3 shadow-xl order-1 sm:order-2 sm:h-76 flex flex-col justify-end relative">
              <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-amber-400 text-slate-950 font-bold text-[11px] font-heading shadow">
                CHAMPION
              </div>
              <div class="w-16 h-16 rounded-3xl bg-amber-400 text-slate-950 font-extrabold text-3xl font-heading mx-auto flex items-center justify-center border-4 border-white shadow-lg">
                👑 1
              </div>
              <div>
                <div class="font-extrabold text-slate-900 text-lg font-heading">
                  {{ first.displayName }}
                </div>
                <div class="text-xs text-slate-500 font-medium">
                  {{ first.studentClass }} · Age {{ first.age }}
                </div>
                <div class="text-[11px] font-semibold text-indigo-700 mt-0.5">
                  {{ first.quizTitle || 'Quiz 1: HTML Foundations' }}
                </div>
              </div>
              <div class="p-3 rounded-2xl bg-amber-100/60 border border-amber-200">
                <div class="text-2xl font-mono font-extrabold text-amber-900">
                  {{ first.percentage }}%
                </div>
                <div class="text-[11px] font-bold text-amber-800 uppercase tracking-wide">
                  {{ first.achievement }}
                </div>
              </div>
            </div>
          }

          <!-- 3rd Place (Bronze) -->
          @if (topThree()[2]; as third) {
            <div class="bg-gradient-to-t from-amber-50/40 to-white rounded-3xl p-5 border-2 border-amber-200 text-center space-y-3 shadow-md order-3 sm:h-60 flex flex-col justify-end">
              <div class="w-12 h-12 rounded-2xl bg-amber-200 text-amber-900 font-extrabold text-xl font-heading mx-auto flex items-center justify-center border-2 border-amber-300 shadow-sm">
                🥉 3
              </div>
              <div>
                <div class="font-extrabold text-slate-900 text-base font-heading">
                  {{ third.displayName }}
                </div>
                <div class="text-xs text-slate-500 font-medium">
                  {{ third.studentClass }} · Age {{ third.age }}
                </div>
                <div class="text-[11px] font-semibold text-indigo-700 mt-0.5">
                  {{ third.quizTitle || 'Quiz 1: HTML Foundations' }}
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-white border border-slate-200/80">
                <div class="text-lg font-mono font-extrabold text-slate-800">
                  {{ third.percentage }}%
                </div>
                <div class="text-[10px] font-semibold text-slate-400 uppercase">
                  {{ third.achievement }}
                </div>
              </div>
            </div>
          }

        </div>
      }

      <!-- FULL LEADERBOARD TABLE CARD -->
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        
        <div class="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 font-heading">
              Cohort Rankings
            </h2>
            <p class="text-xs text-slate-500">
              Showing students by score and recent competition submissions
            </p>
          </div>

          <button
            type="button"
            (click)="quizService.setPage('register')"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <mat-icon class="text-sm">add</mat-icon>
            <span>Take Quiz & Join Board</span>
          </button>
        </div>

        @if (quizService.leaderboardLoading()) {
          <div class="p-12 text-center text-slate-400 text-sm">
            <mat-icon class="animate-spin text-2xl text-indigo-600">sync</mat-icon>
            <div class="mt-2 font-medium">Loading competition results...</div>
          </div>
        } @else if (quizService.leaderboard().length === 0) {
          <div class="p-12 text-center text-slate-500 text-sm space-y-2">
            <mat-icon class="text-3xl text-slate-300">hourglass_empty</mat-icon>
            <div class="font-bold">No entries in this track yet!</div>
            <p class="text-xs text-slate-400">Be the first young coder to complete this quiz category!</p>
          </div>
        } @else {
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th class="py-3 px-4 sm:px-6">Rank</th>
                  <th class="py-3 px-4 sm:px-6">Student</th>
                  <th class="py-3 px-4 sm:px-6">Track / Class</th>
                  <th class="py-3 px-4 sm:px-6 text-center">Score</th>
                  <th class="py-3 px-4 sm:px-6">Achievement</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-sm">
                @for (entry of quizService.leaderboard(); track entry.id; let idx = $index) {
                  <tr class="hover:bg-slate-50/70 transition-colors">
                    
                    <!-- Rank -->
                    <td class="py-4 px-4 sm:px-6 font-mono font-bold text-slate-900">
                      @if (idx === 0) {
                        <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-extrabold text-xs">
                          🥇 1
                        </span>
                      } @else if (idx === 1) {
                        <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-200 text-slate-800 font-extrabold text-xs">
                          🥈 2
                        </span>
                      } @else if (idx === 2) {
                        <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-100/70 text-amber-800 font-extrabold text-xs">
                          🥉 3
                        </span>
                      } @else {
                        <span class="text-slate-400 pl-2">#{{ idx + 1 }}</span>
                      }
                    </td>

                    <!-- Student Name -->
                    <td class="py-4 px-4 sm:px-6">
                      <div class="font-bold text-slate-900">
                        {{ entry.displayName }}
                      </div>
                      <div class="text-[11px] text-slate-400">
                        Age {{ entry.age }} Years
                      </div>
                    </td>

                    <!-- Track / Class -->
                    <td class="py-4 px-4 sm:px-6 text-xs text-slate-600">
                      <div class="font-semibold text-slate-800">{{ entry.levelName }} · {{ entry.studentClass }}</div>
                      <div class="text-[11px] font-medium mt-0.5"
                        [class.text-cyan-700]="entry.quizId === 'quiz7'"
                        [class.text-violet-700]="entry.quizId === 'quiz6'"
                        [class.text-rose-700]="entry.quizId === 'quiz5'"
                        [class.text-sky-700]="entry.quizId === 'quiz4'"
                        [class.text-emerald-700]="entry.quizId === 'quiz3'"
                        [class.text-purple-700]="entry.quizId === 'quiz2'"
                        [class.text-indigo-700]="entry.quizId !== 'quiz2' && entry.quizId !== 'quiz3' && entry.quizId !== 'quiz4' && entry.quizId !== 'quiz5' && entry.quizId !== 'quiz6' && entry.quizId !== 'quiz7'"
                      >
                        {{ entry.quizTitle || 'Quiz 1: HTML Foundations' }}
                      </div>
                    </td>

                    <!-- Score -->
                    <td class="py-4 px-4 sm:px-6 text-center">
                      <span class="font-mono font-extrabold text-slate-900 text-base">
                        {{ entry.percentage }}%
                      </span>
                      <div class="text-[11px] text-slate-400">
                        ({{ entry.score }}/{{ entry.totalQuestions }})
                      </div>
                    </td>

                    <!-- Achievement badge -->
                    <td class="py-4 px-4 sm:px-6">
                      <span 
                        class="px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1"
                        [class.bg-amber-100]="entry.achievement.includes('Gold')"
                        [class.text-amber-900]="entry.achievement.includes('Gold')"
                        [class.bg-slate-200]="entry.achievement.includes('Silver')"
                        [class.text-slate-800]="entry.achievement.includes('Silver')"
                        [class.bg-amber-50]="entry.achievement.includes('Bronze')"
                        [class.text-amber-800]="entry.achievement.includes('Bronze')"
                        [class.bg-indigo-50]="entry.achievement.includes('Star')"
                        [class.text-indigo-800]="entry.achievement.includes('Star')"
                      >
                        <mat-icon class="text-xs">military_tech</mat-icon>
                        <span>{{ entry.achievement }}</span>
                      </span>
                    </td>

                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        <!-- Privacy & Protection Footnote -->
        <div class="p-4 bg-slate-50 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
          <span class="flex items-center gap-1.5">
            <mat-icon class="text-sm text-emerald-600">lock</mat-icon>
            <span>Child Privacy Protected: Only approved first names and last initials are displayed.</span>
          </span>
          <span class="text-[11px]">Young App Builders &copy; Page Solutions Ltd</span>
        </div>

      </div>

    </div>
  `
})
export class LeaderboardComponent {
  readonly quizService = inject(QuizService);

  readonly topThree = computed(() => {
    return this.quizService.leaderboard().slice(0, 3);
  });
}
