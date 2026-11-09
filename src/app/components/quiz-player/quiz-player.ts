import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';

@Component({
  selector: 'app-quiz-player',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      
      <!-- TOP STATUS BAR: Student name, track badge, question tally & progress -->
      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
        
        <div class="flex flex-wrap items-center justify-between gap-3">
          
          <!-- Student Greeting & Track -->
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-sm">
              {{ studentFirstName().charAt(0) }}
            </div>
            <div>
              <div class="text-sm font-extrabold text-slate-900 font-heading">
                Coder: {{ studentFirstName() }}
              </div>
              <div class="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                <span>{{ quizService.levelDetails().name }}</span>
                <span>·</span>
                <span>{{ quizService.student()?.studentClass }}</span>
              </div>
            </div>
          </div>

          <!-- Question counter -->
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-500">
              Question
            </span>
            <span class="px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-extrabold text-sm font-mono">
              {{ quizService.currentIndex() + 1 }} / {{ quizService.totalQuestionsCount() }}
            </span>
          </div>

        </div>

        <!-- Progress Bar -->
        <div class="space-y-1.5">
          <div class="flex justify-between text-[11px] font-semibold text-slate-500">
            <span>Overall Progress</span>
            <span>{{ quizService.answeredQuestionsCount() }} of {{ quizService.totalQuestionsCount() }} Answered ({{ quizService.progressPercentage() }}%)</span>
          </div>
          <div class="w-full h-3 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200">
            <div
              class="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 transition-all duration-300"
              [style.width.%]="quizService.progressPercentage()"
            ></div>
          </div>
        </div>

        <!-- Quick Question Navigator Dots -->
        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          @for (q of quizService.questions(); track $index) {
            <button
              (click)="quizService.goToQuestion($index)"
              class="w-7 h-7 rounded-lg text-xs font-bold transition-all flex items-center justify-center"
              [class.bg-indigo-600]="quizService.currentIndex() === $index"
              [class.text-white]="quizService.currentIndex() === $index"
              [class.ring-2]="quizService.currentIndex() === $index"
              [class.ring-indigo-300]="quizService.currentIndex() === $index"
              [class.bg-emerald-100]="quizService.currentIndex() !== $index && isQuestionAnswered($index)"
              [class.text-emerald-800]="quizService.currentIndex() !== $index && isQuestionAnswered($index)"
              [class.bg-slate-100]="quizService.currentIndex() !== $index && !isQuestionAnswered($index)"
              [class.text-slate-600]="quizService.currentIndex() !== $index && !isQuestionAnswered($index)"
              [title]="'Jump to Question ' + ($index + 1)"
            >
              {{ $index + 1 }}
            </button>
          }
        </div>

      </div>

      <!-- MAIN QUESTION CARD -->
      @if (quizService.currentQuestion(); as question) {
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-6">
          
          <!-- Curriculum Topic Banner -->
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 flex items-center gap-1">
              <mat-icon class="text-xs">school</mat-icon>
              <span>Topic: {{ question.curriculumTopic }}</span>
            </span>
          </div>

          <!-- Scenario prompt if present -->
          @if (question.scenario) {
            <div class="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-amber-950 text-xs sm:text-sm flex items-start gap-2.5">
              <mat-icon class="text-amber-600 text-base shrink-0 mt-0.5">lightbulb</mat-icon>
              <div>
                <span class="font-bold">Challenge Scenario: </span>
                <span>{{ question.scenario }}</span>
              </div>
            </div>
          }

          <!-- Question Text -->
          <h2 class="text-lg sm:text-2xl font-extrabold text-slate-900 font-heading leading-snug">
            {{ question.text }}
          </h2>

          <!-- Code Snippet Display if present -->
          @if (question.codeSnippet) {
            <div class="rounded-2xl bg-slate-900 text-slate-100 p-4 border border-slate-800 shadow-inner overflow-x-auto">
              <div class="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                <span class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                  <span class="ml-2">index.html snippet</span>
                </span>
                <span>HTML5</span>
              </div>
              <pre class="font-mono text-xs sm:text-sm text-amber-300 leading-relaxed"><code>{{ question.codeSnippet }}</code></pre>
            </div>
          }

          <!-- Answer Selection Options -->
          <div class="space-y-3 pt-2">
            @for (opt of question.options; track $index) {
              <button
                type="button"
                (click)="onSelectAnswer($index)"
                class="w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-start gap-3 sm:gap-4 group cursor-pointer"
                [class.border-indigo-600]="isOptionSelected($index)"
                [class.bg-indigo-50/80]="isOptionSelected($index)"
                [class.shadow-md]="isOptionSelected($index)"
                [class.border-slate-200]="!isOptionSelected($index)"
                [class.bg-white]="!isOptionSelected($index)"
                [class.hover:border-indigo-300]="!isOptionSelected($index)"
                [class.hover:bg-slate-50]="!isOptionSelected($index)"
              >
                <!-- Option Letter Tag A, B, C, D -->
                <div
                  class="w-8 h-8 rounded-xl font-bold font-heading text-sm flex items-center justify-center shrink-0 transition-colors"
                  [class.bg-indigo-600]="isOptionSelected($index)"
                  [class.text-white]="isOptionSelected($index)"
                  [class.bg-slate-100]="!isOptionSelected($index)"
                  [class.text-slate-600]="!isOptionSelected($index)"
                  [class.group-hover:bg-indigo-100]="!isOptionSelected($index)"
                  [class.group-hover:text-indigo-800]="!isOptionSelected($index)"
                >
                  {{ getOptionLetter($index) }}
                </div>

                <!-- Option Text -->
                <div class="flex-1 text-sm sm:text-base font-semibold leading-relaxed"
                  [class.text-indigo-950]="isOptionSelected($index)"
                  [class.text-slate-800]="!isOptionSelected($index)"
                >
                  {{ opt }}
                </div>

                <!-- Check icon when selected -->
                @if (isOptionSelected($index)) {
                  <mat-icon class="text-indigo-600 shrink-0 text-xl">check_circle</mat-icon>
                }
              </button>
            }
          </div>

          <!-- Instant Concept Verification & Feedback Banner -->
          @if (isCurrentVerified()) {
            <div 
              class="p-5 rounded-2xl border transition-all space-y-2"
              [class.bg-emerald-50]="isCurrentCorrect()"
              [class.border-emerald-200]="isCurrentCorrect()"
              [class.text-emerald-950]="isCurrentCorrect()"
              [class.bg-amber-50]="!isCurrentCorrect()"
              [class.border-amber-200]="!isCurrentCorrect()"
              [class.text-amber-950]="!isCurrentCorrect()"
            >
              <div class="flex items-center gap-2 font-bold font-heading text-sm sm:text-base">
                @if (isCurrentCorrect()) {
                  <mat-icon class="text-emerald-600">sentiment_very_satisfied</mat-icon>
                  <span>{{ getPraiseMessage() }}</span>
                } @else {
                  <mat-icon class="text-amber-600">tips_and_updates</mat-icon>
                  <span>Good try! Let's learn something new:</span>
                }
              </div>
              <p class="text-xs sm:text-sm leading-relaxed">
                {{ question.explanation }}
              </p>
            </div>
          } @else if (currentSelectedIndex() !== -1) {
            <!-- Check answer helper button -->
            <div class="flex items-center justify-between p-3 rounded-2xl bg-indigo-50/50 border border-indigo-100">
              <span class="text-xs text-indigo-800 font-medium flex items-center gap-1.5">
                <mat-icon class="text-sm">thumb_up</mat-icon> Option selected! Check feedback or proceed to next.
              </span>
              <button
                type="button"
                (click)="quizService.verifyCurrentAnswer()"
                class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors"
              >
                Check Answer
              </button>
            </div>
          }

        </div>
      }

      <!-- BOTTOM NAVIGATION CONTROLS -->
      <div class="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <!-- Previous Question Button -->
        <button
          type="button"
          (click)="quizService.previousQuestion()"
          [disabled]="quizService.currentIndex() === 0"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm border transition-all"
          [class.opacity-40]="quizService.currentIndex() === 0"
          [class.cursor-not-allowed]="quizService.currentIndex() === 0"
          [class.border-slate-300]="quizService.currentIndex() > 0"
          [class.text-slate-700]="quizService.currentIndex() > 0"
          [class.hover:bg-slate-50]="quizService.currentIndex() > 0"
        >
          <mat-icon class="text-base">arrow_back</mat-icon>
          <span>Previous</span>
        </button>

        <div class="text-xs font-semibold text-slate-500 text-center">
          @if (!quizService.isAllAnswered()) {
            <span>{{ quizService.totalQuestionsCount() - quizService.answeredQuestionsCount() }} question(s) left to answer</span>
          } @else {
            <span class="text-emerald-700 font-bold flex items-center gap-1 justify-center">
              <mat-icon class="text-xs">task_alt</mat-icon> All questions answered! Ready to finish.
            </span>
          }
        </div>

        <!-- Next Question or Finish Button -->
        @if (quizService.currentIndex() < quizService.totalQuestionsCount() - 1) {
          <button
            type="button"
            (click)="onNextClick()"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all cursor-pointer"
          >
            <span>Next Question</span>
            <mat-icon class="text-base">arrow_forward</mat-icon>
          </button>
        } @else {
          <button
            type="button"
            (click)="onFinishClick()"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-slate-900 bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-200 transition-all cursor-pointer transform active:scale-95"
          >
            <mat-icon>emoji_events</mat-icon>
            <span>FINISH MY CHALLENGE!</span>
          </button>
        }

      </div>

      <!-- CONFIRMATION MODAL -->
      @if (quizService.showSubmitModal()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div class="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            
            <div class="text-center space-y-3">
              <div class="w-16 h-16 rounded-3xl bg-amber-100 text-amber-600 mx-auto flex items-center justify-center shadow-inner">
                <mat-icon class="text-3xl">celebration</mat-icon>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
                Ready to Submit Your Answers?
              </h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Great job, {{ studentFirstName() }}! You have completed all {{ quizService.totalQuestionsCount() }} questions.
                Are you ready to calculate your score and generate your official Young App Builders certificate?
              </p>
            </div>

            <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-1 text-xs">
              <div class="flex justify-between text-indigo-900">
                <span class="font-medium">Total Questions:</span>
                <span class="font-bold">{{ quizService.totalQuestionsCount() }}</span>
              </div>
              <div class="flex justify-between text-indigo-900">
                <span class="font-medium">Answered:</span>
                <span class="font-bold">{{ quizService.answeredQuestionsCount() }}</span>
              </div>
              <div class="flex justify-between text-indigo-900">
                <span class="font-medium">Category:</span>
                <span class="font-bold">{{ quizService.levelDetails().name }}</span>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                (click)="quizService.cancelSubmitConfirmation()"
                class="w-full sm:w-1/2 py-3 px-4 rounded-2xl font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Review Answers
              </button>

              <button
                type="button"
                (click)="quizService.finalizeQuiz()"
                class="w-full sm:w-1/2 py-3 px-4 rounded-2xl font-extrabold text-sm text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 hover:opacity-95 shadow-md shadow-indigo-300 transition-all cursor-pointer"
              >
                Yes, Submit Now!
              </button>
            </div>

          </div>
        </div>
      }

    </div>
  `
})
export class QuizPlayerComponent {
  readonly quizService = inject(QuizService);

  readonly studentFirstName = computed(() => {
    const fullName = this.quizService.student()?.fullName || 'Champion';
    return fullName.trim().split(/\s+/)[0];
  });

  readonly currentSelectedIndex = computed(() => {
    const idx = this.quizService.currentIndex();
    return this.quizService.userAnswers()[idx] ?? -1;
  });

  readonly isCurrentVerified = computed(() => {
    const idx = this.quizService.currentIndex();
    return !!this.quizService.questionSubmitted()[idx];
  });

  readonly isCurrentCorrect = computed(() => {
    const q = this.quizService.currentQuestion();
    if (!q) return false;
    return this.currentSelectedIndex() === q.correctIndex;
  });

  isQuestionAnswered(questionIndex: number): boolean {
    return this.quizService.userAnswers()[questionIndex] !== undefined;
  }

  isOptionSelected(optionIndex: number): boolean {
    return this.currentSelectedIndex() === optionIndex;
  }

  getOptionLetter(index: number): string {
    return ['A', 'B', 'C', 'D'][index] || '';
  }

  onSelectAnswer(optionIndex: number): void {
    this.quizService.selectOption(optionIndex);
  }

  getPraiseMessage(): string {
    const praises = [
      "Amazing! You're getting it!",
      "Excellent thinking!",
      "You're doing great. Keep going!",
      "Superstar move! Spot on!",
      "Brilliant answer, coder!"
    ];
    const idx = this.quizService.currentIndex();
    return praises[idx % praises.length];
  }

  onNextClick(): void {
    // If answer selected but not verified, verify it first or move forward
    this.quizService.nextQuestion();
  }

  onFinishClick(): void {
    if (!this.quizService.isAllAnswered()) {
      alert(`Please answer all ${this.quizService.totalQuestionsCount()} questions before finishing! You have ${this.quizService.totalQuestionsCount() - this.quizService.answeredQuestionsCount()} unanswered.`);
      return;
    }
    this.quizService.requestSubmitConfirmation();
  }
}
