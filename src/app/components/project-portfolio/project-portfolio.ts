import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  computed,
  inject,
  signal
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import confetti from 'canvas-confetti';
import { QuizService } from '../../services/quiz';
import { PROJECT1_PORTFOLIO_STEPS, PROJECT1_SAMPLES } from '../../data/project1-portfolio.data';
import {
  PortfolioConceptCue,
  PortfolioExperimentType,
  PortfolioSamplePreset,
  PortfolioStep
} from '../../models/quiz.model';
import { PortfolioDocumentPreview, parsePortfolioDocument } from '../../utils/html-preview';
import { PortfolioNodeViewComponent } from './portfolio-node-view';

interface CharGuideToken {
  char: string;
  isNewline: boolean;
  state: 'correct' | 'wrong' | 'current' | 'pending';
}

interface StepCompletionState {
  wpm: number;
  accuracy: number;
  mastered: boolean;
  requiredAccuracy: number;
}

type StudioTab = 'build' | 'samples' | 'remix';
type AgeTrackMode = 'junior' | 'full';

@Component({
  selector: 'app-project-portfolio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, PortfolioNodeViewComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">

      <!-- TOP PROJECT HEADER -->
      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="text-xs font-bold text-indigo-700 flex flex-wrap items-center gap-1.5">
              <span>Project 1</span>
              <span>·</span>
              <span>Personal Portfolio Website</span>
              <span>·</span>
              <span class="tabular-nums text-emerald-700">{{ quizService.project1Progress().completed }}/{{ quizService.project1Progress().total }} Steps Completed</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading tracking-tight">
              Build Your Own Styled Portfolio Website
            </h1>
            <p class="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Learn what every HTML tag means with kid-friendly analogies, watch the Live X-Ray highlight your boxes as you type, test Break &amp; Fix experiments, and download your finished webpage!
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              (click)="quizService.openCareersExplorer('problems')"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-emerald-900 bg-emerald-100 hover:bg-emerald-200 border border-emerald-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-base text-emerald-700">explore</mat-icon>
              <span>Careers &amp; PH Problems</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTypingStudio('quiz6')"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-base">keyboard</mat-icon>
              <span>Skill Drills</span>
            </button>
            <button
              type="button"
              (click)="quizService.setPage('register')"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-base">quiz</mat-icon>
              <span>Take a Quiz</span>
            </button>
          </div>
        </div>

        <!-- Mode Switcher & Age Pacing Controls -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200/80">
            <button
              type="button"
              (click)="activeTab.set('build')"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              [class.bg-white]="activeTab() === 'build'"
              [class.text-indigo-950]="activeTab() === 'build'"
              [class.shadow-sm]="activeTab() === 'build'"
              [class.text-slate-600]="activeTab() !== 'build'"
            >
              <mat-icon class="text-base">code</mat-icon>
              <span>1. Guided Code Typing (5 Steps)</span>
            </button>
            <button
              type="button"
              (click)="activeTab.set('samples')"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              [class.bg-white]="activeTab() === 'samples'"
              [class.text-indigo-950]="activeTab() === 'samples'"
              [class.shadow-sm]="activeTab() === 'samples'"
              [class.text-slate-600]="activeTab() !== 'samples'"
            >
              <mat-icon class="text-base">auto_awesome_mosaic</mat-icon>
              <span>2. Sample Portfolios (3 Themes)</span>
            </button>
            <button
              type="button"
              (click)="activeTab.set('remix')"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              [class.bg-white]="activeTab() === 'remix'"
              [class.text-indigo-950]="activeTab() === 'remix'"
              [class.shadow-sm]="activeTab() === 'remix'"
              [class.text-slate-600]="activeTab() !== 'remix'"
            >
              <mat-icon class="text-base">download</mat-icon>
              <span>3. Personalize &amp; Download</span>
            </button>
          </div>

          @if (activeTab() === 'build') {
            <div class="inline-flex items-center gap-1 p-1 bg-amber-50 rounded-xl border border-amber-200">
              <button
                type="button"
                (click)="setAgeMode('junior')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                [class.bg-amber-400]="ageMode() === 'junior'"
                [class.text-slate-950]="ageMode() === 'junior'"
                [class.shadow-xs]="ageMode() === 'junior'"
                [class.text-amber-900]="ageMode() !== 'junior'"
              >
                Ages 7–10 · Tag Focus
              </button>
              <button
                type="button"
                (click)="setAgeMode('full')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                [class.bg-slate-900]="ageMode() === 'full'"
                [class.text-white]="ageMode() === 'full'"
                [class.shadow-xs]="ageMode() === 'full'"
                [class.text-amber-900]="ageMode() !== 'full'"
              >
                Ages 11–17 · Full HTML + Styles
              </button>
            </div>
          }
        </div>
      </div>

      <!-- TAB 1: GUIDED CODE TYPING & REAL UNDERSTANDING -->
      @if (activeTab() === 'build') {
        <!-- 5-Step Progress Rail -->
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          @for (step of steps; track step.id; let idx = $index) {
            @let done = isStepMastered(step.id);
            <button
              type="button"
              (click)="selectStep(idx)"
              class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
              [class.border-indigo-600]="selectedStepIndex() === idx"
              [class.bg-indigo-50/70]="selectedStepIndex() === idx"
              [class.shadow-sm]="selectedStepIndex() === idx"
              [class.border-emerald-300]="selectedStepIndex() !== idx && done"
              [class.bg-emerald-50/40]="selectedStepIndex() !== idx && done"
              [class.border-slate-200]="selectedStepIndex() !== idx && !done"
              [class.bg-white]="selectedStepIndex() !== idx && !done"
            >
              <div class="flex items-center justify-between text-[11px] font-bold">
                <span
                  [class.text-indigo-700]="selectedStepIndex() === idx"
                  [class.text-emerald-700]="selectedStepIndex() !== idx && done"
                  [class.text-slate-500]="selectedStepIndex() !== idx && !done"
                >
                  Step {{ step.stepNumber }}
                </span>
                @if (done) {
                  <mat-icon class="text-sm text-emerald-600">verified</mat-icon>
                } @else {
                  <span class="font-mono text-slate-400">{{ step.minAccuracy }}%+</span>
                }
              </div>
              <div class="text-xs sm:text-sm font-extrabold text-slate-900 font-heading truncate">
                {{ step.title }}
              </div>
            </button>
          }
        </div>

        @if (currentStep(); as step) {
          <!-- MEET TODAY'S TAGS: REAL-WORLD ANALOGY WARMUP -->
          <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2 text-sm font-extrabold text-slate-900 font-heading">
                <mat-icon class="text-amber-500">lightbulb</mat-icon>
                <span>Meet Today's Tags Before You Type (Step {{ step.stepNumber }})</span>
              </div>
              <span class="text-xs text-slate-500">
                Click any tag card to highlight where it goes in the Live Preview!
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              @for (tagCard of step.newTags; track tagCard.tagName) {
                @let selectedCard = manualHighlightTag() === tagCard.targetKind || activeHighlightKind() === tagCard.targetKind;
                <button
                  type="button"
                  (click)="toggleManualHighlight(tagCard.targetKind)"
                  class="p-4 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1.5"
                  [class.border-amber-400]="selectedCard"
                  [class.bg-amber-50/70]="selectedCard"
                  [class.border-slate-200]="!selectedCard"
                  [class.bg-slate-50/70]="!selectedCard"
                >
                  <div class="flex items-center justify-between gap-2">
                    <code class="font-mono text-xs sm:text-sm font-extrabold text-indigo-800">
                      {{ tagCard.tagName }}
                    </code>
                    <span class="text-[11px] font-semibold" [class.text-emerald-700]="tagCard.pairingType === 'pair'" [class.text-amber-800]="tagCard.pairingType === 'empty'">
                      {{ tagCard.pairingType === 'pair' ? 'Pair (&lt;tag&gt;...&lt;/tag&gt;)' : 'Empty Tag (No closing)' }}
                    </span>
                  </div>
                  <div class="text-xs font-bold text-slate-900">
                    {{ tagCard.analogyTitle }}
                  </div>
                  <p class="text-xs text-slate-600 leading-relaxed">
                    {{ tagCard.analogyText }}
                  </p>
                </button>
              }
            </div>
          </div>

          <!-- TWO-ZONE SANDBOX STAGE -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            <!-- LEFT ZONE: TYPING & UNDERSTANDING COACH -->
            <div class="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-md space-y-5">
              <!-- Step Title & Reset -->
              <div class="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div class="space-y-1">
                  <div class="text-xs font-bold text-indigo-700">
                    Step {{ step.stepNumber }} of {{ steps.length }} · {{ ageMode() === 'junior' ? 'Little Coders Tag Focus' : 'Full HTML + Styles' }}
                  </div>
                  <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 font-heading">
                    {{ step.title }}
                  </h2>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {{ step.goalSummary }}
                  </p>
                </div>

                <button
                  type="button"
                  (click)="resetStep()"
                  class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                >
                  <mat-icon class="text-sm">refresh</mat-icon>
                  <span>Reset</span>
                </button>
              </div>

              <!-- LIVE CONCEPT COACH: UPDATES AS YOU TYPE -->
              @if (activeConceptCue(); as cue) {
                <div class="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-indigo-900">
                    <span class="inline-flex items-center gap-1.5">
                      <mat-icon class="text-base text-indigo-600">psychology</mat-icon>
                      <span>What You Are Typing Now:</span>
                      <code class="font-mono px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-800">{{ cue.label }}</code>
                    </span>
                    <span class="text-[11px] text-indigo-600 font-semibold">Live Concept Coach</span>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {{ cue.explanation }}
                  </p>
                </div>
              }

              <!-- Interactive Concept Breakdown Tabs (Tap any tag to inspect + X-Ray highlight it) -->
              <div class="space-y-1.5">
                <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Tap Any Code Part to Inspect &amp; X-Ray Highlight:
                </div>
                <div class="flex flex-wrap gap-1.5">
                  @for (cue of step.conceptCues; track cue.label) {
                    <button
                      type="button"
                      (click)="selectConceptCue(cue)"
                      class="px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border transition-colors cursor-pointer"
                      [class.bg-indigo-600]="activeConceptCue()?.label === cue.label"
                      [class.text-white]="activeConceptCue()?.label === cue.label"
                      [class.border-indigo-600]="activeConceptCue()?.label === cue.label"
                      [class.bg-slate-50]="activeConceptCue()?.label !== cue.label"
                      [class.text-slate-700]="activeConceptCue()?.label !== cue.label"
                      [class.border-slate-200]="activeConceptCue()?.label !== cue.label"
                    >
                      {{ cue.label }}
                    </button>
                  }
                </div>
              </div>

              <!-- Live Typing Metrics Strip -->
              <div class="grid grid-cols-4 gap-2.5 text-center">
                <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div class="text-base sm:text-lg font-extrabold font-mono text-indigo-700 tabular-nums">
                    {{ completionPercent() }}%
                  </div>
                  <div class="text-[11px] font-semibold text-slate-500">Progress</div>
                </div>
                <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div class="text-base sm:text-lg font-extrabold font-mono text-emerald-700 tabular-nums">
                    {{ liveAccuracy() }}%
                  </div>
                  <div class="text-[11px] font-semibold text-slate-500">Accuracy</div>
                </div>
                <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div class="text-base sm:text-lg font-extrabold font-mono text-amber-700 tabular-nums">
                    {{ liveWpm() }}
                  </div>
                  <div class="text-[11px] font-semibold text-slate-500">WPM Speed</div>
                </div>
                <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div class="text-base sm:text-lg font-extrabold font-mono text-purple-700 tabular-nums">
                    {{ matchedPrefixCount() }}
                  </div>
                  <div class="text-[11px] font-semibold text-slate-500">Char Streak</div>
                </div>
              </div>

              <!-- Target Code Character Guide -->
              <div class="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-inner">
                <div class="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                  <span>Portfolio Code Guide (Green = Correct · Red = Check)</span>
                  <span class="tabular-nums">{{ matchedPrefixCount() }} / {{ activeTargetCode().length }} chars</span>
                </div>
                <label
                  for="portfolioTypingBox"
                  class="block p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed cursor-text select-none overflow-x-auto"
                >
                  <pre class="whitespace-pre-wrap break-words font-mono">@for (tok of charGuideTokens(); track $index) {@if (tok.isNewline) {<span [class.bg-amber-400]="tok.state === 'current'" [class.text-slate-950]="tok.state === 'current'" [class.bg-rose-500/40]="tok.state === 'wrong'" [class.text-rose-200]="tok.state === 'wrong'" [class.text-emerald-400]="tok.state === 'correct'" [class.text-slate-500]="tok.state === 'pending'" class="px-0.5 rounded-xs">↵</span>
} @else {<span [class.text-emerald-400]="tok.state === 'correct'" [class.bg-rose-500/35]="tok.state === 'wrong'" [class.text-rose-200]="tok.state === 'wrong'" [class.underline]="tok.state === 'wrong'" [class.bg-amber-400]="tok.state === 'current'" [class.text-slate-950]="tok.state === 'current'" [class.font-bold]="tok.state === 'current'" [class.rounded-xs]="tok.state === 'current'" [class.text-slate-400]="tok.state === 'pending'">{{ tok.char }}</span>}}</pre>
                </label>
              </div>

              <!-- Typing Box -->
              <div class="space-y-2.5">
                <div class="flex items-center justify-between text-xs font-bold text-slate-700">
                  <label for="portfolioTypingBox" class="flex items-center gap-1.5">
                    <mat-icon class="text-base text-indigo-600">keyboard</mat-icon>
                    <span>Type Step {{ step.stepNumber }} Code Here:</span>
                  </label>
                  @if (hasMismatch()) {
                    <span class="text-rose-700 font-semibold flex items-center gap-1">
                      <mat-icon class="text-sm">error_outline</mat-icon>
                      <span>Fix the red character above!</span>
                    </span>
                  }
                </div>

                <textarea
                  #portfolioBox
                  id="portfolioTypingBox"
                  rows="7"
                  [value]="typedCode()"
                  (input)="onTypingInput($event)"
                  (keydown)="onTypingKeyDown($event)"
                  placeholder="Type the exact portfolio HTML code shown above..."
                  spellcheck="false"
                  autocapitalize="off"
                  autocomplete="off"
                  autocorrect="off"
                  class="w-full p-4 rounded-2xl bg-slate-900 text-amber-200 font-mono text-xs sm:text-sm leading-relaxed border-2 focus:outline-none resize-y placeholder:text-slate-500 transition-colors"
                  [class.border-rose-500]="hasMismatch()"
                  [class.border-emerald-500]="completionState()?.mastered"
                  [class.border-slate-700]="!hasMismatch() && !completionState()?.mastered"
                  [class.focus:border-indigo-500]="!hasMismatch() && !completionState()?.mastered"
                ></textarea>

                <!-- Quick Coding Symbol Keys -->
                <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span class="text-[11px] font-semibold text-slate-500 mr-1">Quick Keys:</span>
                  @for (sym of quickSymbols; track sym.label) {
                    <button
                      type="button"
                      (click)="insertSymbol(sym.value)"
                      class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-800 hover:text-indigo-900 font-mono text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                    >
                      {{ sym.label }}
                    </button>
                  }
                </div>
              </div>

              <!-- COMPLETION + UNDERSTANDING CHECK -->
              @if (completionState(); as result) {
                <div
                  class="p-5 rounded-2xl border space-y-4"
                  [class.bg-emerald-50]="result.mastered"
                  [class.border-emerald-200]="result.mastered"
                  [class.bg-amber-50]="!result.mastered"
                  [class.border-amber-200]="!result.mastered"
                >
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 font-extrabold font-heading text-base text-slate-900">
                      <mat-icon [class.text-emerald-600]="result.mastered" [class.text-amber-600]="!result.mastered">
                        {{ result.mastered ? 'workspace_premium' : 'replay' }}
                      </mat-icon>
                      <span>
                        {{ result.mastered ? 'Step ' + step.stepNumber + ' Typed Cleanly!' : 'Section Complete — Aim for ' + result.requiredAccuracy + '%+ Accuracy' }}
                      </span>
                    </div>
                    <span class="text-xs font-mono font-bold text-slate-700 tabular-nums">
                      {{ result.wpm }} WPM · {{ result.accuracy }}% Accuracy
                    </span>
                  </div>

                  <!-- Quick Understanding Check -->
                  <div class="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
                    <div class="text-xs font-bold uppercase tracking-wider text-indigo-700">
                      Quick Understanding Check
                    </div>
                    <p class="text-sm font-bold text-slate-900">
                      {{ step.understandingCheck.question }}
                    </p>
                    <div class="space-y-2">
                      @for (opt of step.understandingCheck.options; track $index) {
                        <button
                          type="button"
                          (click)="answerUnderstandingCheck($index)"
                          class="w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2"
                          [class.bg-emerald-50]="selectedCheckIndex() === $index && $index === step.understandingCheck.correctIndex"
                          [class.border-emerald-400]="selectedCheckIndex() === $index && $index === step.understandingCheck.correctIndex"
                          [class.text-emerald-950]="selectedCheckIndex() === $index && $index === step.understandingCheck.correctIndex"
                          [class.bg-rose-50]="selectedCheckIndex() === $index && $index !== step.understandingCheck.correctIndex"
                          [class.border-rose-300]="selectedCheckIndex() === $index && $index !== step.understandingCheck.correctIndex"
                          [class.text-rose-950]="selectedCheckIndex() === $index && $index !== step.understandingCheck.correctIndex"
                          [class.bg-slate-50]="selectedCheckIndex() !== $index"
                          [class.border-slate-200]="selectedCheckIndex() !== $index"
                          [class.text-slate-800]="selectedCheckIndex() !== $index"
                        >
                          <mat-icon class="text-base shrink-0">
                            @if (selectedCheckIndex() === $index && $index === step.understandingCheck.correctIndex) {
                              check_circle
                            } @else if (selectedCheckIndex() === $index) {
                              cancel
                            } @else {
                              radio_button_unchecked
                            }
                          </mat-icon>
                          <span>{{ opt }}</span>
                        </button>
                      }
                    </div>

                    @if (selectedCheckIndex() !== null) {
                      <div
                        class="text-xs p-3 rounded-xl border leading-relaxed"
                        [class.bg-emerald-50]="isCheckCorrect()"
                        [class.border-emerald-200]="isCheckCorrect()"
                        [class.text-emerald-900]="isCheckCorrect()"
                        [class.bg-amber-50]="!isCheckCorrect()"
                        [class.border-amber-200]="!isCheckCorrect()"
                        [class.text-amber-950]="!isCheckCorrect()"
                      >
                        <strong>{{ isCheckCorrect() ? 'Spot on!' : 'Almost — look closer:' }}</strong>
                        {{ step.understandingCheck.explanation }}
                      </div>
                    }
                  </div>

                  <div class="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      (click)="resetStep()"
                      class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <mat-icon class="text-sm">replay</mat-icon>
                      <span>Type Again</span>
                    </button>

                    @if (selectedStepIndex() < steps.length - 1) {
                      <button
                        type="button"
                        (click)="goToNextStep()"
                        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors cursor-pointer"
                      >
                        <span>Continue to Step {{ step.stepNumber + 1 }}</span>
                        <mat-icon class="text-sm">arrow_forward</mat-icon>
                      </button>
                    } @else {
                      <button
                        type="button"
                        (click)="activeTab.set('remix')"
                        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-sm transition-colors cursor-pointer"
                      >
                        <mat-icon class="text-sm">download</mat-icon>
                        <span>Personalize &amp; Download My Portfolio!</span>
                      </button>
                    }
                  </div>
                </div>
              }
            </div>

            <!-- RIGHT ZONE: LIVE STYLED PORTFOLIO PREVIEW + BREAK & FIX EXPERIMENT -->
            <div class="lg:col-span-5 space-y-5">
              <div class="rounded-3xl border-2 border-slate-200 bg-white overflow-hidden shadow-md flex flex-col min-h-[420px]">
                <!-- Mini Browser Top Bar -->
                <div class="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <mat-icon class="text-sm text-slate-500 shrink-0">public</mat-icon>
                    <div class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-mono text-slate-600 truncate">
                      my_portfolio.html
                    </div>
                    @if (activePortfolioPreview().htmlLang) {
                      <span class="px-2 py-0.5 rounded-md bg-violet-100 text-[10px] font-mono font-bold text-violet-800 shrink-0">
                        lang="{{ activePortfolioPreview().htmlLang }}"
                      </span>
                    }
                  </div>

                  <!-- Toggle Preview Scope -->
                  <div class="flex items-center gap-1 bg-slate-200/80 p-0.5 rounded-lg shrink-0">
                    <button
                      type="button"
                      (click)="previewScope.set('full')"
                      class="px-2 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer"
                      [class.bg-white]="previewScope() === 'full'"
                      [class.text-slate-900]="previewScope() === 'full'"
                      [class.text-slate-600]="previewScope() !== 'full'"
                    >
                      Full Page
                    </button>
                    <button
                      type="button"
                      (click)="previewScope.set('step')"
                      class="px-2 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer"
                      [class.bg-white]="previewScope() === 'step'"
                      [class.text-slate-900]="previewScope() === 'step'"
                      [class.text-slate-600]="previewScope() !== 'step'"
                    >
                      This Step
                    </button>
                  </div>
                </div>

                <!-- Code-to-Preview X-Ray Status Strip -->
                @if (activeHighlightKind(); as hKind) {
                  <div class="px-4 py-1.5 bg-amber-50 border-b border-amber-200 text-[11px] font-bold text-amber-900 flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5">
                      <mat-icon class="text-sm text-amber-600">center_focus_strong</mat-icon>
                      <span>X-Ray Highlighting: <code class="font-mono">&lt;{{ hKind }}&gt;</code></span>
                    </span>
                    @if (manualHighlightTag()) {
                      <button
                        type="button"
                        (click)="manualHighlightTag.set(null)"
                        class="text-amber-800 hover:underline cursor-pointer"
                      >
                        Clear
                      </button>
                    }
                  </div>
                }

                <!-- Rendered Portfolio Canvas -->
                <div
                  class="p-4 sm:p-5 flex-1 transition-colors overflow-y-auto max-h-[540px]"
                  [style.background-color]="activePortfolioPreview().bodyStyle.backgroundColor || '#f8fafc'"
                  [style.color]="activePortfolioPreview().bodyStyle.color || null"
                  [style.font-family]="activePortfolioPreview().bodyStyle.fontFamily || null"
                >
                  @if (activePortfolioPreview().hasOutput) {
                    <app-portfolio-node-view
                      [nodes]="activePortfolioPreview().nodes"
                      [highlightTag]="activeHighlightKind()"
                      (linkClicked)="previewLinkNotice.set($event)"
                    />
                  } @else {
                    <div class="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-2 py-14">
                      <mat-icon class="text-4xl text-slate-300">web</mat-icon>
                      <p class="text-xs max-w-[240px] leading-relaxed">
                        Start typing Step {{ step.stepNumber }} on the left to watch your styled Personal Portfolio Website appear live here!
                      </p>
                    </div>
                  }
                </div>

                @if (previewLinkNotice()) {
                  <div class="px-4 py-2.5 bg-sky-50 border-t border-sky-200 text-xs text-sky-900 flex items-center justify-between gap-2">
                    <span class="font-mono truncate">Link destination: {{ previewLinkNotice() }}</span>
                    <button
                      type="button"
                      (click)="previewLinkNotice.set(null)"
                      class="font-bold text-sky-700 hover:text-sky-950 cursor-pointer shrink-0"
                    >
                      OK
                    </button>
                  </div>
                }
              </div>

              <!-- WHAT HAPPENS IF...? BREAK & FIX MINI EXPERIMENT -->
              <div class="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700">
                    <mat-icon class="text-base">science</mat-icon>
                    <span>What Happens If...? Experiment</span>
                  </div>
                  <span class="text-[11px] font-semibold" [class.text-rose-700]="experimentActive()" [class.text-emerald-700]="!experimentActive()">
                    {{ experimentActive() ? 'Bug Active' : 'Healthy Code' }}
                  </span>
                </div>

                <p class="text-xs text-slate-600 leading-relaxed">
                  Test why Step {{ step.stepNumber }}'s HTML tags matter! Click below to temporarily break one rule in the preview above and see what changes.
                </p>

                <button
                  type="button"
                  (click)="experimentActive.set(!experimentActive())"
                  class="w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border"
                  [class.bg-rose-600]="!experimentActive()"
                  [class.hover:bg-rose-700]="!experimentActive()"
                  [class.text-white]="!experimentActive()"
                  [class.border-rose-600]="!experimentActive()"
                  [class.bg-emerald-50]="experimentActive()"
                  [class.hover:bg-emerald-100]="experimentActive()"
                  [class.text-emerald-900]="experimentActive()"
                  [class.border-emerald-300]="experimentActive()"
                >
                  <mat-icon class="text-base">{{ experimentActive() ? 'build' : 'bug_report' }}</mat-icon>
                  <span>{{ experimentActive() ? step.experiment.restoreLabel : step.experiment.buttonLabel }}</span>
                </button>

                @if (experimentActive()) {
                  <div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-950 leading-relaxed">
                    <strong>Look at the preview above!</strong> {{ step.experiment.explanation }}
                  </div>
                }
              </div>
            </div>

          </div>
        }
      }

      <!-- TAB 2: EXPLORE 3 STYLED SAMPLE PORTFOLIOS -->
      @if (activeTab() === 'samples') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            @for (sample of samples; track sample.id) {
              <button
                type="button"
                (click)="selectedSampleId.set(sample.id)"
                class="p-5 rounded-3xl border-2 text-left transition-all cursor-pointer space-y-2"
                [class.border-indigo-600]="selectedSampleId() === sample.id"
                [class.bg-indigo-50/60]="selectedSampleId() === sample.id"
                [class.shadow-sm]="selectedSampleId() === sample.id"
                [class.border-slate-200]="selectedSampleId() !== sample.id"
                [class.bg-white]="selectedSampleId() !== sample.id"
              >
                <div class="text-xs font-bold text-indigo-700">
                  {{ sample.accentLabel }} · {{ sample.city }}
                </div>
                <div class="text-lg font-extrabold text-slate-900 font-heading">
                  {{ sample.studentName }}
                </div>
                <div class="text-xs text-slate-600 leading-relaxed">
                  {{ sample.summary }}
                </div>
              </button>
            }
          </div>

          @if (activeSample(); as sample) {
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div class="lg:col-span-6 rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden shadow-lg">
                <div class="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                  <span class="text-xs font-mono text-amber-300">{{ sample.studentName }}'s HTML Source</span>
                  <button
                    type="button"
                    (click)="downloadHtml(sample.htmlCode, sample.id + '.html')"
                    class="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white cursor-pointer"
                  >
                    <mat-icon class="text-sm">download</mat-icon>
                    <span>Download HTML</span>
                  </button>
                </div>
                <pre class="p-4 sm:p-5 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto max-h-[540px]"><code>{{ sample.htmlCode }}</code></pre>
              </div>

              <div class="lg:col-span-6 rounded-3xl border-2 border-slate-200 bg-white overflow-hidden shadow-md">
                <div class="px-4 py-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <mat-icon class="text-sm text-slate-500">public</mat-icon>
                    <span class="text-xs font-mono text-slate-600">Rendered Output · {{ sample.studentName }}</span>
                  </div>
                  @if (samplePreview().htmlLang) {
                    <span class="px-2 py-0.5 rounded-md bg-violet-100 text-[10px] font-mono font-bold text-violet-800">
                      lang="{{ samplePreview().htmlLang }}"
                    </span>
                  }
                </div>
                <div
                  class="p-5"
                  [style.background-color]="samplePreview().bodyStyle.backgroundColor || '#f8fafc'"
                  [style.font-family]="samplePreview().bodyStyle.fontFamily || null"
                >
                  <app-portfolio-node-view
                    [nodes]="samplePreview().nodes"
                    (linkClicked)="previewLinkNotice.set($event)"
                  />
                </div>
              </div>
            </div>
          }
        </div>
      }

      <!-- TAB 3: PERSONALIZE & DOWNLOAD YOUR OWN PORTFOLIO -->
      @if (activeTab() === 'remix') {
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          <!-- Left Form Controls -->
          <div class="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-md space-y-4">
            <div class="space-y-1">
              <div class="text-xs font-bold text-indigo-700">Make It Yours</div>
              <h2 class="text-xl font-extrabold text-slate-900 font-heading">
                Customize &amp; Download Your Portfolio
              </h2>
              <p class="text-xs text-slate-600">
                Change the values below and watch how HTML tags and style attributes update in real time!
              </p>
            </div>

            <div class="space-y-3">
              <div>
                <label for="remixName" class="block text-xs font-bold text-slate-700 mb-1">Your Full Name (&lt;h1&gt;)</label>
                <input
                  id="remixName"
                  type="text"
                  [value]="remixName()"
                  (input)="onRemixInput('name', $event)"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label for="remixCity" class="block text-xs font-bold text-slate-700 mb-1">Your City &amp; Coder Title (&lt;p&gt;)</label>
                <input
                  id="remixCity"
                  type="text"
                  [value]="remixRole()"
                  (input)="onRemixInput('role', $event)"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label for="remixBio" class="block text-xs font-bold text-slate-700 mb-1">About Me Paragraph (&lt;p&gt;)</label>
                <textarea
                  id="remixBio"
                  rows="3"
                  [value]="remixBio()"
                  (input)="onRemixInput('bio', $event)"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <div>
                <label for="remixProject" class="block text-xs font-bold text-slate-700 mb-1">My Favorite Project (&lt;h3&gt;)</label>
                <input
                  id="remixProject"
                  type="text"
                  [value]="remixProject()"
                  (input)="onRemixInput('project', $event)"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div class="space-y-1.5">
                <div class="text-xs font-bold text-slate-700">Header Color Theme (background-color)</div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  @for (theme of remixThemes; track theme.id) {
                    <button
                      type="button"
                      (click)="remixThemeId.set(theme.id)"
                      class="px-3 py-2 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer"
                      [class.border-slate-900]="remixThemeId() === theme.id"
                      [class.bg-slate-900]="remixThemeId() === theme.id"
                      [class.text-white]="remixThemeId() === theme.id"
                      [class.border-slate-200]="remixThemeId() !== theme.id"
                      [class.bg-white]="remixThemeId() !== theme.id"
                      [class.text-slate-700]="remixThemeId() !== theme.id"
                    >
                      {{ theme.label }}
                    </button>
                  }
                </div>
              </div>
            </div>

            <button
              type="button"
              (click)="downloadHtml(remixHtmlCode(), 'my_portfolio.html')"
              class="w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <mat-icon class="text-lg">download</mat-icon>
              <span>Download my_portfolio.html</span>
            </button>
          </div>

          <!-- Right Live Preview + Generated Code -->
          <div class="lg:col-span-7 space-y-5">
            <div class="rounded-3xl border-2 border-slate-200 bg-white overflow-hidden shadow-md">
              <div class="px-4 py-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <mat-icon class="text-sm text-slate-500">public</mat-icon>
                  <span class="text-xs font-mono text-slate-600">my_portfolio.html · Live Preview</span>
                </div>
                <span class="text-[11px] font-semibold text-emerald-700">Ready to Download</span>
              </div>
              <div
                class="p-5"
                [style.background-color]="remixPreview().bodyStyle.backgroundColor || '#f8fafc'"
                [style.font-family]="remixPreview().bodyStyle.fontFamily || null"
              >
                <app-portfolio-node-view
                  [nodes]="remixPreview().nodes"
                  (linkClicked)="previewLinkNotice.set($event)"
                />
              </div>
            </div>

            <div class="rounded-3xl bg-slate-950 border border-slate-800 p-4 sm:p-5 overflow-x-auto max-h-[300px]">
              <div class="text-[11px] font-mono text-slate-400 pb-2 mb-2 border-b border-slate-800">
                Generated HTML5 Code
              </div>
              <pre class="font-mono text-xs text-amber-200 leading-relaxed"><code>{{ remixHtmlCode() }}</code></pre>
            </div>
          </div>

        </div>
      }

    </div>
  `
})
export class ProjectPortfolioComponent implements OnDestroy {
  readonly quizService = inject(QuizService);
  private platformId = inject(PLATFORM_ID);

  @ViewChild('portfolioBox') portfolioBoxRef?: ElementRef<HTMLTextAreaElement>;

  readonly steps: PortfolioStep[] = PROJECT1_PORTFOLIO_STEPS;
  readonly samples: PortfolioSamplePreset[] = PROJECT1_SAMPLES;

  readonly quickSymbols = [
    { label: '<', value: '<' },
    { label: '>', value: '>' },
    { label: '/', value: '/' },
    { label: '"', value: '"' },
    { label: '=', value: '=' },
    { label: ':', value: ':' },
    { label: ';', value: ';' },
    { label: '#', value: '#' },
    { label: 'Enter', value: '\n' }
  ];

  readonly remixThemes = [
    { id: 'indigo', label: 'Indigo', bg: '#1e1b4b', soft: '#eef2ff', accent: '#fde68a', page: '#f8fafc' },
    { id: 'emerald', label: 'Emerald', bg: '#064e3b', soft: '#ecfdf5', accent: '#a7f3d0', page: '#f0fdf4' },
    { id: 'amber', label: 'Amber', bg: '#78350f', soft: '#fffbeb', accent: '#fde68a', page: '#fffbeb' },
    { id: 'rose', label: 'Rose', bg: '#881337', soft: '#fff1f2', accent: '#fecdd3', page: '#fff1f2' }
  ];

  readonly activeTab = signal<StudioTab>('build');
  readonly ageMode = signal<AgeTrackMode>(
    (this.quizService.student()?.age ?? 11) <= 9 ? 'junior' : 'full'
  );
  readonly selectedStepIndex = signal<number>(0);
  readonly previewScope = signal<'full' | 'step'>('full');
  readonly previewLinkNotice = signal<string | null>(null);
  readonly pinnedCueLabel = signal<string | null>(null);
  readonly manualHighlightTag = signal<string | null>(null);
  readonly experimentActive = signal<boolean>(false);

  readonly typedCode = signal<string>('');
  readonly totalKeystrokes = signal<number>(0);
  readonly errorKeystrokes = signal<number>(0);
  readonly startTimestamp = signal<number | null>(null);
  readonly elapsedSeconds = signal<number>(0);
  readonly completionState = signal<StepCompletionState | null>(null);
  readonly selectedCheckIndex = signal<number | null>(null);

  readonly selectedSampleId = signal<string>(PROJECT1_SAMPLES[0].id);

  // Personalize & Download signals
  readonly remixName = signal<string>(this.quizService.student()?.fullName || 'Chidi Okafor');
  readonly remixRole = signal<string>('Young App Builder in Abuja');
  readonly remixBio = signal<string>('I am learning HTML5 and CSS style attributes to build awesome websites for my school and community!');
  readonly remixProject = signal<string>('Nigerian Heritage Guide');
  readonly remixThemeId = signal<string>('indigo');

  private timerHandle: ReturnType<typeof setInterval> | null = null;

  readonly currentStep = computed<PortfolioStep>(() => {
    return this.steps[this.selectedStepIndex()] ?? this.steps[0];
  });

  readonly activeTargetCode = computed<string>(() => {
    const step = this.currentStep();
    return this.ageMode() === 'junior' ? step.juniorCode : step.code;
  });

  readonly matchedPrefixCount = computed<number>(() => {
    const target = this.activeTargetCode();
    const typed = this.typedCode();
    let count = 0;
    const limit = Math.min(target.length, typed.length);
    while (count < limit && target[count] === typed[count]) {
      count++;
    }
    return count;
  });

  readonly hasMismatch = computed<boolean>(() => {
    return this.typedCode().length > this.matchedPrefixCount();
  });

  readonly completionPercent = computed<number>(() => {
    const target = this.activeTargetCode();
    if (!target.length) return 0;
    return Math.round((this.matchedPrefixCount() / target.length) * 100);
  });

  readonly liveAccuracy = computed<number>(() => {
    const total = this.totalKeystrokes();
    if (total === 0) return 100;
    const errors = this.errorKeystrokes();
    const acc = Math.round(((total - errors) / total) * 100);
    return Math.max(0, Math.min(100, acc));
  });

  readonly liveWpm = computed<number>(() => {
    const secs = this.elapsedSeconds();
    const chars = this.matchedPrefixCount();
    if (secs < 1 || chars < 2) return 0;
    return Math.round((chars / 5) / (secs / 60));
  });

  readonly charGuideTokens = computed<CharGuideToken[]>(() => {
    const target = this.activeTargetCode();
    const typed = this.typedCode();
    const prefix = this.matchedPrefixCount();
    const tokens: CharGuideToken[] = [];

    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      let state: CharGuideToken['state'] = 'pending';
      if (i < prefix) {
        state = 'correct';
      } else if (i === prefix && typed.length > prefix) {
        state = 'wrong';
      } else if (i === prefix) {
        state = 'current';
      }
      tokens.push({
        char: ch,
        isNewline: ch === '\n',
        state
      });
    }
    return tokens;
  });

  readonly activeConceptCue = computed<PortfolioConceptCue | null>(() => {
    const step = this.currentStep();
    const pinned = this.pinnedCueLabel();
    if (pinned) {
      const found = step.conceptCues.find((c) => c.label === pinned);
      if (found) return found;
    }

    const target = this.activeTargetCode();
    const prefix = this.matchedPrefixCount();
    let bestCue: PortfolioConceptCue | null = step.conceptCues[0] ?? null;
    let bestIdx = -1;

    for (const cue of step.conceptCues) {
      const pos = target.indexOf(cue.tokenMatch);
      if (pos !== -1 && pos <= prefix && pos >= bestIdx) {
        bestIdx = pos;
        bestCue = cue;
      }
    }
    return bestCue;
  });

  readonly activeHighlightKind = computed<string | null>(() => {
    const manual = this.manualHighlightTag();
    if (manual) return manual === 'html' ? null : manual;
    return this.activeConceptCue()?.highlightKind ?? null;
  });

  readonly activePortfolioPreview = computed<PortfolioDocumentPreview>(() => {
    const idx = this.selectedStepIndex();
    const step = this.currentStep();
    const mode = this.ageMode();

    // If experiment is active, demonstrate the bug cleanly using either typed code or step code
    const currentChunk = this.experimentActive()
      ? (this.typedCode().trim().length > 10 ? this.typedCode() : (mode === 'junior' ? step.juniorCode : step.code))
      : this.typedCode();

    let rawHtml = currentChunk;
    if (this.previewScope() === 'full') {
      const previousStepsCode = this.steps
        .slice(0, idx)
        .map((s) => (mode === 'junior' ? s.juniorCode : s.code))
        .join('\n');
      rawHtml = previousStepsCode ? `${previousStepsCode}\n${currentChunk}` : currentChunk;
    }

    if (this.experimentActive()) {
      rawHtml = this.applyExperimentBug(rawHtml, step.experiment.type);
    }

    return parsePortfolioDocument(rawHtml);
  });

  readonly activeSample = computed<PortfolioSamplePreset>(() => {
    return this.samples.find((s) => s.id === this.selectedSampleId()) ?? this.samples[0];
  });

  readonly samplePreview = computed<PortfolioDocumentPreview>(() => {
    return parsePortfolioDocument(this.activeSample().htmlCode);
  });

  readonly isCheckCorrect = computed<boolean>(() => {
    const sel = this.selectedCheckIndex();
    if (sel === null) return false;
    return sel === this.currentStep().understandingCheck.correctIndex;
  });

  readonly remixHtmlCode = computed<string>(() => {
    const theme = this.remixThemes.find((t) => t.id === this.remixThemeId()) ?? this.remixThemes[0];
    const safeName = this.escapeHtmlText(this.remixName().trim() || 'Young App Builder');
    const safeRole = this.escapeHtmlText(this.remixRole().trim() || 'HTML Coder');
    const safeBio = this.escapeHtmlText(this.remixBio().trim() || 'Learning HTML5 step by step.');
    const safeProject = this.escapeHtmlText(this.remixProject().trim() || 'My First Website');

    return `<!DOCTYPE html>
<html lang="en">
<body style="background-color:${theme.page};font-family:verdana;margin:0;padding:16px;">
<header style="background-color:${theme.bg};color:white;text-align:center;padding:24px;border-radius:16px;">
  <h1>${safeName}</h1>
  <p style="color:${theme.accent};">${safeRole}</p>
</header>
<section style="background-color:white;padding:20px;border-radius:16px;margin:16px 0;border:1px solid #e2e8f0;">
  <img src="portfolio_avatar.jpg" alt="${safeName} coding portfolio" width="120" height="120" style="border-radius:16px;">
  <h2 style="color:${theme.bg};">About Me</h2>
  <p style="color:#334155;">${safeBio}</p>
</section>
<section style="background-color:${theme.soft};padding:20px;border-radius:16px;margin:16px 0;">
  <h2 style="color:${theme.bg};">Featured Project</h2>
  <div style="background-color:white;padding:14px;border-radius:12px;">
    <h3 style="color:${theme.bg};">${safeProject}</h3>
    <p style="color:#334155;">Built with clean HTML5 tags, image alt text, and CSS style attributes.</p>
    <a href="#contact" title="Say hello to ${safeName}" style="color:${theme.bg};">Contact Me</a>
  </div>
</section>
<footer id="contact" style="background-color:#0f172a;color:#e2e8f0;text-align:center;padding:18px;border-radius:16px;">
  <p>Created by ${safeName} · Young App Builders</p>
</footer>
</body>
</html>`;
  });

  readonly remixPreview = computed<PortfolioDocumentPreview>(() => {
    return parsePortfolioDocument(this.remixHtmlCode());
  });

  ngOnDestroy(): void {
    this.stopTimer();
  }

  isStepMastered(stepId: string): boolean {
    return !!this.quizService.project1CompletedSteps()[stepId];
  }

  setAgeMode(mode: AgeTrackMode): void {
    if (this.ageMode() === mode) return;
    this.ageMode.set(mode);
    this.resetStep();
  }

  toggleManualHighlight(targetKind: string): void {
    this.manualHighlightTag.set(
      this.manualHighlightTag() === targetKind ? null : targetKind
    );
  }

  selectConceptCue(cue: PortfolioConceptCue): void {
    this.pinnedCueLabel.set(this.pinnedCueLabel() === cue.label ? null : cue.label);
    if (cue.highlightKind) {
      this.manualHighlightTag.set(cue.highlightKind);
    }
  }

  selectStep(index: number): void {
    this.selectedStepIndex.set(index);
    this.resetStep();
  }

  resetStep(): void {
    this.stopTimer();
    this.typedCode.set('');
    this.totalKeystrokes.set(0);
    this.errorKeystrokes.set(0);
    this.startTimestamp.set(null);
    this.elapsedSeconds.set(0);
    this.completionState.set(null);
    this.selectedCheckIndex.set(null);
    this.pinnedCueLabel.set(null);
    this.manualHighlightTag.set(null);
    this.experimentActive.set(false);
    this.previewLinkNotice.set(null);
  }

  onTypingKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      event.preventDefault();
      this.insertSymbol('  ');
    }
  }

  insertSymbol(sym: string): void {
    const textarea = this.portfolioBoxRef?.nativeElement;
    const current = this.typedCode();
    if (textarea) {
      const start = textarea.selectionStart ?? current.length;
      const end = textarea.selectionEnd ?? current.length;
      const nextValue = `${current.slice(0, start)}${sym}${current.slice(end)}`;
      this.applyTypedValue(nextValue);
      setTimeout(() => {
        textarea.focus();
        const cursor = start + sym.length;
        textarea.setSelectionRange(cursor, cursor);
      }, 0);
    } else {
      this.applyTypedValue(`${current}${sym}`);
    }
  }

  onTypingInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    const normalized = target.value.replace(/\r\n/g, '\n');
    this.applyTypedValue(normalized);
  }

  private applyTypedValue(nextValue: string): void {
    const step = this.currentStep();
    const targetCode = this.activeTargetCode();
    if (this.completionState()) return;

    const prevValue = this.typedCode();
    if (nextValue.length > 0 && this.startTimestamp() === null) {
      this.startTimer();
    }

    if (nextValue.length > prevValue.length) {
      const addedCount = nextValue.length - prevValue.length;
      let newErrors = 0;
      for (let i = prevValue.length; i < nextValue.length; i++) {
        if (i >= targetCode.length || nextValue[i] !== targetCode[i]) {
          newErrors++;
        }
      }
      this.totalKeystrokes.update((n) => n + addedCount);
      this.errorKeystrokes.update((e) => e + newErrors);
    }

    this.typedCode.set(nextValue);

    if (nextValue === targetCode) {
      this.handleStepCompleted(step, targetCode.length);
    }
  }

  private handleStepCompleted(step: PortfolioStep, charLength: number): void {
    this.stopTimer();
    const start = this.startTimestamp();
    const exactSeconds = start ? Math.max(1, (Date.now() - start) / 1000) : 1;
    this.elapsedSeconds.set(Math.round(exactSeconds));

    const wpm = Math.max(1, Math.round((charLength / 5) / (exactSeconds / 60)));
    const accuracy = this.liveAccuracy();
    const mastered = accuracy >= step.minAccuracy;

    this.completionState.set({
      wpm,
      accuracy,
      mastered,
      requiredAccuracy: step.minAccuracy
    });

    this.quizService.recordProject1Step(step.id, wpm, accuracy, false, mastered);

    if (mastered && isPlatformBrowser(this.platformId)) {
      try {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.65 }
        });
      } catch {
        // ignore headless confetti error
      }
    }
  }

  answerUnderstandingCheck(optionIdx: number): void {
    this.selectedCheckIndex.set(optionIdx);
    const step = this.currentStep();
    const comp = this.completionState();
    const understood = optionIdx === step.understandingCheck.correctIndex;
    if (comp) {
      this.quizService.recordProject1Step(step.id, comp.wpm, comp.accuracy, understood, comp.mastered);
    }
  }

  goToNextStep(): void {
    if (this.selectedStepIndex() < this.steps.length - 1) {
      this.selectedStepIndex.update((i) => i + 1);
      this.resetStep();
    }
  }

  onRemixInput(field: 'name' | 'role' | 'bio' | 'project', event: Event): void {
    const val = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    if (field === 'name') this.remixName.set(val);
    else if (field === 'role') this.remixRole.set(val);
    else if (field === 'bio') this.remixBio.set(val);
    else if (field === 'project') this.remixProject.set(val);
  }

  downloadHtml(htmlContent: string, filename: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  private applyExperimentBug(html: string, type: PortfolioExperimentType): string {
    if (type === 'no-header-bg') {
      return html.replace(/background-color:#1e1b4b;?/gi, '');
    }
    if (type === 'broken-img') {
      return html.replace(/portfolio_avatar\.jpg/gi, 'typo_avatar.jpg');
    }
    if (type === 'no-ul') {
      return html.replace(/<ul\b[^>]*>([\s\S]*?)<\/ul>/gi, (_m, inner: string) => {
        const flat = inner.replace(/<\/?li\b[^>]*>/gi, ' ').replace(/\s+/g, ' ').trim();
        return `<p style="color:#64748b;">${flat}</p>`;
      });
    }
    if (type === 'no-link-href') {
      return html.replace(/\bhref="[^"]*"/gi, '');
    }
    if (type === 'no-card-box') {
      return html.replace(/padding:(16|20)px;?/gi, 'padding:0px;');
    }
    return html;
  }

  private escapeHtmlText(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  private startTimer(): void {
    this.startTimestamp.set(Date.now());
    if (isPlatformBrowser(this.platformId)) {
      this.stopTimer();
      this.timerHandle = setInterval(() => {
        const start = this.startTimestamp();
        if (start) {
          this.elapsedSeconds.set(Math.max(1, Math.floor((Date.now() - start) / 1000)));
        }
      }, 500);
    }
  }

  private stopTimer(): void {
    if (this.timerHandle !== null) {
      clearInterval(this.timerHandle);
      this.timerHandle = null;
    }
  }
}
