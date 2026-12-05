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
import { QUIZ_CATALOG } from '../../data/questions.data';
import { TYPING_DRILLS_BY_QUIZ, TYPING_MASTERY_TIERS } from '../../data/typing-drills.data';
import { QuizId, TypingDrill, TypingMasteryLevel } from '../../models/quiz.model';
import { BrowserPreview, parseHtmlPreview } from '../../utils/html-preview';

interface CharGuideToken {
  char: string;
  isNewline: boolean;
  state: 'correct' | 'wrong' | 'current' | 'pending';
}

interface DrillCompletionState {
  wpm: number;
  accuracy: number;
  mastered: boolean;
  requiredAccuracy: number;
}

@Component({
  selector: 'app-typing-practice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 py-6 sm:py-10 space-y-6">

      <!-- TOP HEADER & TOPIC SWITCHER -->
      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="text-xs font-bold text-indigo-700 flex flex-wrap items-center gap-1.5">
              <span>Code Typing Mastery</span>
              <span>·</span>
              <span>{{ activeQuizMeta().shortTitle }}</span>
              @if (quizService.student(); as stu) {
                <span>·</span>
                <span class="text-slate-600">Coder: {{ stu.fullName }}</span>
              }
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading tracking-tight">
              Practice Coding Until Mastery
            </h1>
            <p class="text-xs sm:text-sm text-slate-600">
              Type real HTML code accurately across 4 mastery levels—from Apprentice Coder to Coding Grandmaster.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              (click)="quizService.openProject1()"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-base">web</mat-icon>
              <span>Project 1: Portfolio</span>
            </button>
            <button
              type="button"
              (click)="takeTopicQuiz()"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-base">quiz</mat-icon>
              <span>Take {{ activeQuizMeta().shortTitle }} Quiz</span>
            </button>
          </div>
        </div>

        <!-- Quiz Topic Segmented Tabs -->
        <div class="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200/80 overflow-x-auto">
          @for (topic of topicList; track topic.id) {
            @let prog = quizService.getTopicTypingProgress(topic.id);
            <button
              type="button"
              (click)="switchTopic(topic.id)"
              class="px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
              [class.bg-white]="quizService.selectedQuizId() === topic.id"
              [class.text-indigo-950]="quizService.selectedQuizId() === topic.id"
              [class.shadow-sm]="quizService.selectedQuizId() === topic.id"
              [class.text-slate-600]="quizService.selectedQuizId() !== topic.id"
            >
              <span>{{ topic.shortTitle }}</span>
              <span class="text-[11px] font-mono tabular-nums text-emerald-700">
                {{ prog.mastered }}/{{ prog.total }}
              </span>
            </button>
          }
        </div>
      </div>

      <!-- 4 CODING MASTERY LEVEL CARDS / SELECTOR -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        @for (tier of tiers; track tier.level) {
          @let tierMastered = quizService.isTypingTierMastered(quizService.selectedQuizId(), tier.level);
          @let tierStats = getTierProgress(tier.level);
          <button
            type="button"
            (click)="selectTier(tier.level)"
            class="p-4 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1.5"
            [class.border-indigo-600]="selectedTier() === tier.level"
            [class.bg-indigo-50/70]="selectedTier() === tier.level"
            [class.shadow-sm]="selectedTier() === tier.level"
            [class.border-emerald-300]="selectedTier() !== tier.level && tierMastered"
            [class.bg-emerald-50/40]="selectedTier() !== tier.level && tierMastered"
            [class.border-slate-200]="selectedTier() !== tier.level && !tierMastered"
            [class.bg-white]="selectedTier() !== tier.level && !tierMastered"
          >
            <div class="flex items-center justify-between gap-2 text-xs font-bold">
              <span
                [class.text-indigo-700]="selectedTier() === tier.level"
                [class.text-emerald-700]="selectedTier() !== tier.level && tierMastered"
                [class.text-slate-500]="selectedTier() !== tier.level && !tierMastered"
              >
                {{ tier.badgeTitle }}
              </span>
              @if (tierMastered) {
                <mat-icon class="text-base text-emerald-600">verified</mat-icon>
              } @else {
                <span class="font-mono text-[11px] text-slate-500 tabular-nums">{{ tierStats.done }}/{{ tierStats.total }}</span>
              }
            </div>
            <div class="text-sm font-extrabold text-slate-900 font-heading">
              {{ tier.title }}
            </div>
            <div class="text-[11px] text-slate-500 tabular-nums">
              Goal: {{ tier.minAccuracy }}%+ accuracy
            </div>
          </button>
        }
      </div>

      <!-- TWO-ZONE SANDBOX STAGE -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        <!-- LEFT ZONE: TYPING STUDIO -->
        <div class="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-md space-y-5">

          <!-- Drill selector tabs within the active Mastery Level -->
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div class="flex flex-wrap items-center gap-2">
              @for (drill of currentTierDrills(); track drill.id; let i = $index) {
                @let mastered = isDrillMastered(drill.id);
                <button
                  type="button"
                  (click)="selectDrill(i)"
                  class="px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 border"
                  [class.bg-slate-900]="selectedDrillIndex() === i"
                  [class.text-white]="selectedDrillIndex() === i"
                  [class.border-slate-900]="selectedDrillIndex() === i"
                  [class.bg-slate-50]="selectedDrillIndex() !== i"
                  [class.text-slate-700]="selectedDrillIndex() !== i"
                  [class.border-slate-200]="selectedDrillIndex() !== i"
                >
                  @if (mastered) {
                    <mat-icon class="text-sm text-emerald-500">check_circle</mat-icon>
                  } @else {
                    <mat-icon class="text-sm">keyboard</mat-icon>
                  }
                  <span>Drill {{ i + 1 }}: {{ drill.title }}</span>
                </button>
              }
            </div>

            <button
              type="button"
              (click)="resetCurrentDrill()"
              class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-sm">refresh</mat-icon>
              <span>Reset</span>
            </button>
          </div>

          @if (currentDrill(); as drill) {
            <!-- Instruction & best personal record -->
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <p class="text-slate-700 font-medium">{{ drill.instruction }}</p>
              @if (currentDrillBest(); as best) {
                <span class="text-xs font-mono font-bold text-emerald-700 tabular-nums">
                  Best: {{ best.wpm }} WPM · {{ best.accuracy }}%
                </span>
              }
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
                  {{ streakCount() }}
                </div>
                <div class="text-[11px] font-semibold text-slate-500">Streak</div>
              </div>
            </div>

            <!-- Character-by-Character Target Code Guide -->
            <div class="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-inner">
              <div class="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                <span>Target HTML Code (Follow Green · Fix Red)</span>
                <span class="tabular-nums">{{ matchedPrefixCount() }} / {{ drill.code.length }} chars</span>
              </div>
              <label
                for="typingArea"
                class="block p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed cursor-text select-none overflow-x-auto"
              >
                <pre class="whitespace-pre-wrap break-words font-mono">@for (tok of charGuideTokens(); track $index) {@if (tok.isNewline) {<span [class.bg-amber-400]="tok.state === 'current'" [class.text-slate-950]="tok.state === 'current'" [class.bg-rose-500/40]="tok.state === 'wrong'" [class.text-rose-200]="tok.state === 'wrong'" [class.text-emerald-400]="tok.state === 'correct'" [class.text-slate-500]="tok.state === 'pending'" class="px-0.5 rounded-xs">{{ tok.state === 'current' || tok.state === 'wrong' ? '↵' : '↵' }}</span>
} @else {<span [class.text-emerald-400]="tok.state === 'correct'" [class.bg-rose-500/35]="tok.state === 'wrong'" [class.text-rose-200]="tok.state === 'wrong'" [class.underline]="tok.state === 'wrong'" [class.bg-amber-400]="tok.state === 'current'" [class.text-slate-950]="tok.state === 'current'" [class.font-bold]="tok.state === 'current'" [class.rounded-xs]="tok.state === 'current'" [class.text-slate-400]="tok.state === 'pending'">{{ tok.char }}</span>}}</pre>
              </label>
            </div>

            <!-- Real Typing Box (Desktop & Mobile Keyboard Compatible) -->
            <div class="space-y-2.5">
              <div class="flex items-center justify-between text-xs font-bold text-slate-700">
                <label for="typingArea" class="flex items-center gap-1.5">
                  <mat-icon class="text-base text-indigo-600">keyboard</mat-icon>
                  <span>Type the HTML Code Below:</span>
                </label>
                @if (hasMismatch()) {
                  <span class="text-rose-700 font-semibold flex items-center gap-1">
                    <mat-icon class="text-sm">error_outline</mat-icon>
                    <span>Check highlighted character in red!</span>
                  </span>
                }
              </div>

              <textarea
                #typingBox
                id="typingArea"
                rows="6"
                [value]="typedCode()"
                (input)="onTypingInput($event)"
                (keydown)="onTypingKeyDown($event)"
                placeholder="Start typing the exact HTML code shown above..."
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

              <!-- Quick Coding Symbol Keys for Tablets & Phones -->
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

            <!-- Completion / Mastery Result Banner -->
            @if (completionState(); as result) {
              <div
                class="p-5 rounded-2xl border space-y-3"
                [class.bg-emerald-50]="result.mastered"
                [class.border-emerald-200]="result.mastered"
                [class.text-emerald-950]="result.mastered"
                [class.bg-amber-50]="!result.mastered"
                [class.border-amber-200]="!result.mastered"
                [class.text-amber-950]="!result.mastered"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2 font-extrabold font-heading text-base">
                    @if (result.mastered) {
                      <mat-icon class="text-emerald-600">workspace_premium</mat-icon>
                      <span>Mastery Unlocked! ({{ activeTierMeta().badgeTitle }})</span>
                    } @else {
                      <mat-icon class="text-amber-600">replay</mat-icon>
                      <span>Drill Complete — Try Once More for Mastery!</span>
                    }
                  </div>
                  <div class="text-xs font-mono font-bold tabular-nums">
                    {{ result.wpm }} WPM · {{ result.accuracy }}% Accuracy
                  </div>
                </div>

                @if (result.mastered) {
                  <p class="text-xs sm:text-sm leading-relaxed">
                    Awesome typing! You typed the entire code accurately at <strong>{{ result.accuracy }}%</strong> (goal: {{ result.requiredAccuracy }}%+).
                  </p>
                } @else {
                  <p class="text-xs sm:text-sm leading-relaxed">
                    You finished the drill at <strong>{{ result.accuracy }}%</strong> accuracy. Reach <strong>{{ result.requiredAccuracy }}%+</strong> to earn mastery on this level!
                  </p>
                }

                <div class="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    (click)="resetCurrentDrill()"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <mat-icon class="text-sm">replay</mat-icon>
                    <span>{{ result.mastered ? 'Practice Again' : 'Retry for Mastery' }}</span>
                  </button>

                  @if (hasNextDrill()) {
                    <button
                      type="button"
                      (click)="goToNextDrillOrTier()"
                      class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors cursor-pointer"
                    >
                      <span>{{ nextActionLabel() }}</span>
                      <mat-icon class="text-sm">arrow_forward</mat-icon>
                    </button>
                  } @else {
                    <button
                      type="button"
                      (click)="takeTopicQuiz()"
                      class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-sm transition-colors cursor-pointer"
                    >
                      <mat-icon class="text-sm">emoji_events</mat-icon>
                      <span>Ready! Take {{ activeQuizMeta().shortTitle }} Quiz</span>
                    </button>
                  }
                </div>
              </div>
            }
          }

        </div>

        <!-- RIGHT ZONE: LIVE MINI BROWSER PREVIEW & MASTERY LADDER -->
        <div class="lg:col-span-5 space-y-5">

          <!-- Live Mini Browser Preview -->
          <div class="rounded-3xl border-2 border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col min-h-[260px]">
            <div class="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center gap-2">
              <mat-icon class="text-sm text-slate-500">public</mat-icon>
              <div class="flex-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-mono text-slate-500 truncate">
                typing_lab.html · Live Output
              </div>
              @if (livePreview().htmlLang) {
                <span class="px-2 py-0.5 rounded-md bg-violet-100 border border-violet-200 text-[10px] font-mono font-bold text-violet-800 shrink-0">
                  lang="{{ livePreview().htmlLang }}"
                </span>
              }
            </div>

            <div
              class="p-5 flex-1 space-y-3 transition-colors"
              [style.background-color]="livePreview().bodyStyle.backgroundColor || '#ffffff'"
              [style.color]="livePreview().bodyStyle.color || null"
              [style.font-family]="livePreview().bodyStyle.fontFamily || null"
              [style.font-size]="livePreview().bodyStyle.fontSize || null"
              [style.text-align]="livePreview().bodyStyle.textAlign || null"
            >
              @if (livePreview().hasOutput) {
                @for (h of livePreview().h1Items; track $index) {
                  <h1
                    class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading leading-tight break-words transition-all max-w-full box-border"
                    [attr.title]="h.title || null"
                    [style.background-color]="h.style.backgroundColor || null"
                    [style.color]="h.style.color || null"
                    [style.font-family]="h.style.fontFamily || null"
                    [style.font-size]="h.style.fontSize || null"
                    [style.text-align]="h.style.textAlign || null"
                    [style.border]="h.style.border || null"
                    [style.padding]="h.style.padding || null"
                    [style.margin]="h.style.margin || null"
                  >
                    {{ h.text }}
                  </h1>
                }
                @for (h2 of livePreview().h2Items; track $index) {
                  <h2
                    class="text-lg sm:text-xl font-bold text-slate-800 font-heading leading-snug break-words max-w-full box-border"
                    [attr.title]="h2.title || null"
                    [style.background-color]="h2.style.backgroundColor || null"
                    [style.color]="h2.style.color || null"
                    [style.font-family]="h2.style.fontFamily || null"
                    [style.font-size]="h2.style.fontSize || null"
                    [style.text-align]="h2.style.textAlign || null"
                    [style.border]="h2.style.border || null"
                    [style.padding]="h2.style.padding || null"
                    [style.margin]="h2.style.margin || null"
                  >
                    {{ h2.text }}
                  </h2>
                }
                @for (p of livePreview().pItems; track $index) {
                  <div class="space-y-1">
                    <p
                      class="text-sm sm:text-base text-slate-700 leading-relaxed break-words transition-all max-w-full box-border"
                      [attr.title]="p.title || null"
                      [style.background-color]="p.style.backgroundColor || null"
                      [style.color]="p.style.color || null"
                      [style.font-family]="p.style.fontFamily || null"
                      [style.font-size]="p.style.fontSize || null"
                      [style.text-align]="p.style.textAlign || null"
                      [style.border]="p.style.border || null"
                      [style.padding]="p.style.padding || null"
                      [style.margin]="p.style.margin || null"
                    >
                      {{ p.text }}
                    </p>
                    @if (p.title) {
                      <div class="inline-flex items-center gap-1 text-[11px] font-mono text-violet-700 bg-violet-50 border border-violet-200 px-2 py-0.5 rounded-md">
                        <mat-icon class="text-xs">tooltip</mat-icon>
                        <span>Hover tooltip: "{{ p.title }}"</span>
                      </div>
                    }
                  </div>
                }
                @for (lnk of livePreview().links; track $index) {
                  <div
                    class="text-sm font-medium text-blue-600 underline underline-offset-2"
                    [attr.title]="lnk.title || null"
                  >
                    {{ lnk.text || lnk.href }}
                  </div>
                }
                @for (img of livePreview().images; track $index) {
                  <div
                    class="rounded-xl border-2 overflow-hidden flex flex-col items-center justify-center p-2 text-center"
                    [class.border-rose-300]="img.isBrokenDemo"
                    [class.bg-rose-50]="img.isBrokenDemo"
                    [class.border-indigo-200]="!img.isBrokenDemo"
                    [class.bg-indigo-50]="!img.isBrokenDemo"
                    [style.width.px]="img.displayWidth"
                    [style.height.px]="img.displayHeight"
                  >
                    @if (img.resolvedLocalSrc) {
                      <img
                        [src]="img.resolvedLocalSrc"
                        [alt]="img.alt || img.src"
                        class="w-full h-full object-cover rounded-lg"
                        referrerpolicy="no-referrer"
                      />
                    } @else if (img.isBrokenDemo) {
                      <mat-icon class="text-2xl text-rose-500">broken_image</mat-icon>
                      <div class="text-[11px] font-mono font-bold text-rose-800 break-all px-1">
                        {{ img.src }} (not found)
                      </div>
                      @if (img.alt) {
                        <div class="text-xs font-semibold text-slate-800 bg-white/80 px-2 py-0.5 rounded mt-1">
                          {{ img.alt }}
                        </div>
                      }
                    } @else {
                      <mat-icon class="text-2xl text-indigo-500">image</mat-icon>
                      <div class="text-[11px] font-mono font-bold text-indigo-950 break-all px-1">
                        {{ img.src || 'image' }}
                      </div>
                    }
                  </div>
                }
              } @else {
                <div class="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-2 py-10">
                  <mat-icon class="text-3xl text-slate-300">web</mat-icon>
                  <p class="text-xs max-w-[230px] leading-relaxed">
                    Start typing the HTML code on the left and watch your webpage come alive here!
                  </p>
                </div>
              }
            </div>
          </div>

          <!-- Topic Mastery Progress Card -->
          <div class="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-4">
            @let topicProg = quizService.getTopicTypingProgress(quizService.selectedQuizId());
            <div class="flex items-center justify-between">
              <div>
                <div class="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Topic Mastery Ladder
                </div>
                <h3 class="text-base font-extrabold text-slate-900 font-heading">
                  {{ activeQuizMeta().shortTitle }}
                </h3>
              </div>
              <div class="text-right">
                <div class="text-lg font-extrabold font-mono text-emerald-700 tabular-nums">
                  {{ topicProg.mastered }}/{{ topicProg.total }}
                </div>
                <div class="text-[11px] text-slate-500">Drills Mastered</div>
              </div>
            </div>

            <div class="space-y-2">
              @for (tier of tiers; track tier.level) {
                @let mastered = quizService.isTypingTierMastered(quizService.selectedQuizId(), tier.level);
                <div
                  class="flex items-center justify-between p-3 rounded-2xl border text-xs"
                  [class.bg-emerald-50]="mastered"
                  [class.border-emerald-200]="mastered"
                  [class.text-emerald-950]="mastered"
                  [class.bg-slate-50]="!mastered"
                  [class.border-slate-200]="!mastered"
                  [class.text-slate-700]="!mastered"
                >
                  <div class="flex items-center gap-2 font-bold">
                    <mat-icon class="text-base" [class.text-emerald-600]="mastered" [class.text-slate-400]="!mastered">
                      {{ mastered ? 'verified' : 'radio_button_unchecked' }}
                    </mat-icon>
                    <span>{{ tier.title }}</span>
                  </div>
                  <span class="font-semibold">
                    {{ mastered ? 'Mastered' : tier.minAccuracy + '%+ goal' }}
                  </span>
                </div>
              }
            </div>
          </div>

        </div>

      </div>

    </div>
  `
})
export class TypingPracticeComponent implements OnDestroy {
  readonly quizService = inject(QuizService);
  private platformId = inject(PLATFORM_ID);

  @ViewChild('typingBox') typingBoxRef?: ElementRef<HTMLTextAreaElement>;

  readonly tiers = TYPING_MASTERY_TIERS;
  readonly topicList = Object.values(QUIZ_CATALOG);
  readonly quickSymbols = [
    { label: '<', value: '<' },
    { label: '>', value: '>' },
    { label: '/', value: '/' },
    { label: '"', value: '"' },
    { label: '=', value: '=' },
    { label: ':', value: ':' },
    { label: ';', value: ';' },
    { label: 'Enter', value: '\n' }
  ];

  readonly selectedTier = signal<TypingMasteryLevel>(1);
  readonly selectedDrillIndex = signal<number>(0);
  readonly typedCode = signal<string>('');
  readonly totalKeystrokes = signal<number>(0);
  readonly errorKeystrokes = signal<number>(0);
  readonly startTimestamp = signal<number | null>(null);
  readonly elapsedSeconds = signal<number>(0);
  readonly completionState = signal<DrillCompletionState | null>(null);

  private timerHandle: ReturnType<typeof setInterval> | null = null;

  readonly activeQuizMeta = computed(() => QUIZ_CATALOG[this.quizService.selectedQuizId()]);

  readonly activeTierMeta = computed(() => {
    return this.tiers.find((t) => t.level === this.selectedTier()) ?? this.tiers[0];
  });

  readonly currentTierDrills = computed<TypingDrill[]>(() => {
    const qId = this.quizService.selectedQuizId();
    const lvl = this.selectedTier();
    return TYPING_DRILLS_BY_QUIZ[qId].filter((d) => d.level === lvl);
  });

  readonly currentDrill = computed<TypingDrill | undefined>(() => {
    const list = this.currentTierDrills();
    return list[this.selectedDrillIndex()] ?? list[0];
  });

  readonly currentDrillBest = computed(() => {
    const drill = this.currentDrill();
    if (!drill) return null;
    return this.quizService.typingBestStats()[drill.id] ?? null;
  });

  readonly matchedPrefixCount = computed<number>(() => {
    const target = this.currentDrill()?.code ?? '';
    const typed = this.typedCode();
    let count = 0;
    const limit = Math.min(target.length, typed.length);
    while (count < limit && target[count] === typed[count]) {
      count++;
    }
    return count;
  });

  readonly hasMismatch = computed<boolean>(() => {
    const typed = this.typedCode();
    return typed.length > this.matchedPrefixCount();
  });

  readonly streakCount = computed<number>(() => this.matchedPrefixCount());

  readonly completionPercent = computed<number>(() => {
    const target = this.currentDrill()?.code ?? '';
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
    const correctChars = this.matchedPrefixCount();
    if (secs < 1 || correctChars < 2) return 0;
    const minutes = secs / 60;
    return Math.round((correctChars / 5) / minutes);
  });

  readonly charGuideTokens = computed<CharGuideToken[]>(() => {
    const target = this.currentDrill()?.code ?? '';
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

  readonly livePreview = computed<BrowserPreview>(() => {
    return parseHtmlPreview(this.typedCode());
  });

  readonly hasNextDrill = computed<boolean>(() => {
    const hasAnotherInTier = this.selectedDrillIndex() < this.currentTierDrills().length - 1;
    const hasNextTier = this.selectedTier() < 4;
    return hasAnotherInTier || hasNextTier;
  });

  readonly nextActionLabel = computed<string>(() => {
    if (this.selectedDrillIndex() < this.currentTierDrills().length - 1) {
      return 'Next Drill';
    }
    const nextLvl = (this.selectedTier() + 1) as TypingMasteryLevel;
    return `Advance to Level ${nextLvl}`;
  });

  ngOnDestroy(): void {
    this.stopTimer();
  }

  switchTopic(quizId: QuizId): void {
    this.quizService.openTypingStudio(quizId);
    this.selectedTier.set(1);
    this.selectedDrillIndex.set(0);
    this.resetCurrentDrill();
  }

  selectTier(level: TypingMasteryLevel): void {
    this.selectedTier.set(level);
    this.selectedDrillIndex.set(0);
    this.resetCurrentDrill();
  }

  selectDrill(index: number): void {
    this.selectedDrillIndex.set(index);
    this.resetCurrentDrill();
  }

  isDrillMastered(drillId: string): boolean {
    return !!this.quizService.typingMasteredDrills()[drillId];
  }

  getTierProgress(level: TypingMasteryLevel): { done: number; total: number } {
    const qId = this.quizService.selectedQuizId();
    const drills = TYPING_DRILLS_BY_QUIZ[qId].filter((d) => d.level === level);
    const masteredMap = this.quizService.typingMasteredDrills();
    const done = drills.filter((d) => !!masteredMap[d.id]).length;
    return { done, total: drills.length };
  }

  focusTypingBox(): void {
    this.typingBoxRef?.nativeElement.focus();
  }

  resetCurrentDrill(): void {
    this.stopTimer();
    this.typedCode.set('');
    this.totalKeystrokes.set(0);
    this.errorKeystrokes.set(0);
    this.startTimestamp.set(null);
    this.elapsedSeconds.set(0);
    this.completionState.set(null);
  }

  onTypingKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      event.preventDefault();
      this.insertSymbol('  ');
    }
  }

  insertSymbol(sym: string): void {
    const textarea = this.typingBoxRef?.nativeElement;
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
    const normalizedInput = target.value.replace(/\r\n/g, '\n');
    this.applyTypedValue(normalizedInput);
  }

  private applyTypedValue(nextValue: string): void {
    const drill = this.currentDrill();
    if (!drill || this.completionState()) return;

    const prevValue = this.typedCode();
    if (nextValue.length > 0 && this.startTimestamp() === null) {
      this.startTimer();
    }

    if (nextValue.length > prevValue.length) {
      const addedCount = nextValue.length - prevValue.length;
      let newErrors = 0;
      for (let i = prevValue.length; i < nextValue.length; i++) {
        if (i >= drill.code.length || nextValue[i] !== drill.code[i]) {
          newErrors++;
        }
      }
      this.totalKeystrokes.update((n) => n + addedCount);
      this.errorKeystrokes.update((e) => e + newErrors);
    }

    this.typedCode.set(nextValue);

    if (nextValue === drill.code) {
      this.handleDrillCompleted(drill);
    }
  }

  private handleDrillCompleted(drill: TypingDrill): void {
    this.stopTimer();
    const start = this.startTimestamp();
    const exactSeconds = start ? Math.max(1, (Date.now() - start) / 1000) : 1;
    this.elapsedSeconds.set(Math.round(exactSeconds));

    const wpm = Math.max(1, Math.round((drill.code.length / 5) / (exactSeconds / 60)));
    const accuracy = this.liveAccuracy();
    const requiredAccuracy = this.activeTierMeta().minAccuracy;
    const mastered = accuracy >= requiredAccuracy;

    this.completionState.set({
      wpm,
      accuracy,
      mastered,
      requiredAccuracy
    });

    this.quizService.recordTypingAttempt(drill.id, wpm, accuracy, mastered);

    if (mastered && isPlatformBrowser(this.platformId)) {
      try {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.65 }
        });
      } catch {
        // ignore confetti failures in headless browsers
      }
    }
  }

  goToNextDrillOrTier(): void {
    if (this.selectedDrillIndex() < this.currentTierDrills().length - 1) {
      this.selectedDrillIndex.update((i) => i + 1);
      this.resetCurrentDrill();
      return;
    }
    if (this.selectedTier() < 4) {
      const nextTier = (this.selectedTier() + 1) as TypingMasteryLevel;
      this.selectedTier.set(nextTier);
      this.selectedDrillIndex.set(0);
      this.resetCurrentDrill();
    }
  }

  takeTopicQuiz(): void {
    const qId = this.quizService.selectedQuizId();
    const stu = this.quizService.student();
    if (stu) {
      this.quizService.registerStudent(stu.fullName, stu.age, stu.studentClass, qId, 'quiz');
    } else {
      this.quizService.startQuizRegistration(qId, 'quiz');
    }
  }

  private startTimer(): void {
    const now = Date.now();
    this.startTimestamp.set(now);
    this.elapsedSeconds.set(0);
    if (isPlatformBrowser(this.platformId)) {
      this.stopTimer();
      this.timerHandle = setInterval(() => {
        const started = this.startTimestamp();
        if (started !== null) {
          this.elapsedSeconds.set(Math.floor((Date.now() - started) / 1000));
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
