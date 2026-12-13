import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';
import { TEACHING_QUIZ_ORDER, TEACHING_SESSIONS } from '../../data/teaching-sessions.data';
import {
  AgeTeachingPack,
  DifficultyLevel,
  Question,
  QuizId,
  TeachingQuestionExplorerItem,
  TeachingSessionSpec
} from '../../models/quiz.model';
import { BrowserPreview, parseHtmlPreview } from '../../utils/html-preview';

type TeachingStage = 1 | 2 | 3 | 4;

@Component({
  selector: 'app-teaching-studio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">

      <!-- TOP STUDIO HEADER & PROGRESS -->
      <section class="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 sm:p-7 space-y-5">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 tabular-nums">
              <span class="font-bold text-indigo-700 uppercase tracking-wider">Interactive Teaching Studio</span>
              <span>·</span>
              <span>{{ currentPack().ageRange }} ({{ currentPack().levelTitle }})</span>
              <span>·</span>
              <span>{{ currentPack().durationLabel }}</span>
              <span>·</span>
              <span class="text-emerald-700 font-bold">
                {{ quizService.teachingProgress().totalExplored }}/{{ quizService.teachingProgress().totalPacks }} Lessons Explored
              </span>
            </div>

            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
                <mat-icon class="text-2xl">{{ currentSession().icon }}</mat-icon>
              </div>
              <div>
                <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading tracking-tight">
                  {{ currentSession().shortTitle }}: {{ currentSession().quizTitle }}
                </h1>
                <p class="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {{ currentSession().heroTagline }}
                </p>
              </div>
            </div>
          </div>

          <!-- Age-Tier Segmented Control -->
          <div class="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Adapt Lesson Explanation For Age Group
            </span>
            <div class="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
              @for (tier of ageTiers; track tier.level) {
                <button
                  type="button"
                  (click)="selectLevel(tier.level)"
                  class="px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
                  [class.bg-slate-900]="activeLevel() === tier.level"
                  [class.text-white]="activeLevel() === tier.level"
                  [class.shadow-sm]="activeLevel() === tier.level"
                  [class.text-slate-600]="activeLevel() !== tier.level"
                  [class.hover:text-slate-900]="activeLevel() !== tier.level"
                >
                  <span>{{ tier.ageRange }}</span>
                  <span class="hidden sm:inline font-medium opacity-80">· {{ tier.shortName }}</span>
                </button>
              }
            </div>
          </div>
        </div>

        <!-- Quiz 1-7 Module Tabs -->
        <div class="pt-4 border-t border-slate-100">
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            @for (qId of quizOrder; track qId) {
              <button
                type="button"
                (click)="selectQuiz(qId)"
                class="p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1"
                [class.border-indigo-600]="activeQuizId() === qId"
                [class.bg-indigo-50/80]="activeQuizId() === qId"
                [class.border-slate-200]="activeQuizId() !== qId"
                [class.bg-white]="activeQuizId() !== qId"
                [class.hover:border-slate-300]="activeQuizId() !== qId"
              >
                <div class="flex items-center justify-between gap-1">
                  <span
                    class="text-[11px] font-extrabold uppercase tracking-wider"
                    [class.text-indigo-700]="activeQuizId() === qId"
                    [class.text-slate-500]="activeQuizId() !== qId"
                  >
                    {{ sessions[qId].shortTitle.split(':')[0] }}
                  </span>
                  @if (quizService.isTeachingPackCompleted(qId, activeLevel())) {
                    <mat-icon class="text-emerald-600 text-base">check_circle</mat-icon>
                  } @else {
                    <mat-icon
                      class="text-base"
                      [class.text-indigo-600]="activeQuizId() === qId"
                      [class.text-slate-400]="activeQuizId() !== qId"
                    >
                      {{ sessions[qId].icon }}
                    </mat-icon>
                  }
                </div>
                <div class="text-xs font-bold text-slate-900 truncate">
                  {{ sessions[qId].shortTitle.split(':')[1]?.trim() || sessions[qId].quizTitle }}
                </div>
              </button>
            }
          </div>
        </div>

        <!-- 4-Stage Learning Stepper -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-2">
          @for (st of stageDefinitions; track st.step) {
            <button
              type="button"
              (click)="setStage(st.step)"
              class="px-3.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5"
              [class.bg-slate-900]="activeStage() === st.step"
              [class.border-slate-900]="activeStage() === st.step"
              [class.text-white]="activeStage() === st.step"
              [class.bg-slate-50]="activeStage() !== st.step"
              [class.border-slate-200]="activeStage() !== st.step"
              [class.text-slate-700]="activeStage() !== st.step"
              [class.hover:bg-slate-100]="activeStage() !== st.step"
            >
              <span
                class="w-7 h-7 rounded-xl text-xs font-extrabold font-mono flex items-center justify-center shrink-0 tabular-nums"
                [class.bg-amber-400]="activeStage() === st.step"
                [class.text-slate-950]="activeStage() === st.step"
                [class.bg-white]="activeStage() !== st.step"
                [class.text-slate-700]="activeStage() !== st.step"
                [class.border]="activeStage() !== st.step"
                [class.border-slate-200]="activeStage() !== st.step"
              >
                {{ st.step }}
              </span>
              <div class="min-w-0">
                <div class="text-xs font-bold truncate">{{ st.label }}</div>
                <div
                  class="text-[11px] truncate"
                  [class.text-slate-300]="activeStage() === st.step"
                  [class.text-slate-500]="activeStage() !== st.step"
                >
                  {{ st.sub }}
                </div>
              </div>
            </button>
          }
        </div>
      </section>

      <!-- STAGE 1: STORY ANALOGIES -->
      @if (activeStage() === 1) {
        <section class="space-y-6">
          <div class="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-indigo-800/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1.5">
              <div class="text-xs font-bold uppercase tracking-wider text-amber-300">
                Stage 1 · Mission Goal for {{ currentPack().levelTitle }} ({{ currentPack().ageRange }})
              </div>
              <h2 class="text-xl sm:text-2xl font-extrabold font-heading text-white">
                Understand the Big Idea First
              </h2>
              <p class="text-sm text-indigo-100 leading-relaxed max-w-3xl">
                {{ currentPack().learningGoal }}
              </p>
            </div>
            <button
              type="button"
              (click)="setStage(2)"
              class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-extrabold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-md transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-lg">science</mat-icon>
              <span>Try Live HTML Tinker Box</span>
              <mat-icon class="text-lg">arrow_forward</mat-icon>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @for (card of currentPack().storyAnalogies; track card.id; let idx = $index) {
              <article class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div class="space-y-4">
                  <div class="flex items-center justify-between text-xs font-bold text-slate-500 tabular-nums">
                    <span class="text-indigo-700 uppercase tracking-wider">Story Analogy 0{{ idx + 1 }}</span>
                    <span>{{ currentPack().ageRange }}</span>
                  </div>

                  <h3 class="text-xl font-extrabold text-slate-900 font-heading">
                    {{ card.title }}
                  </h3>

                  <p class="text-sm text-slate-700 leading-relaxed">
                    {{ card.everydayComparison }}
                  </p>

                  <div class="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 space-y-1">
                    <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                      <mat-icon class="text-sm">lightbulb</mat-icon>
                      <span>Key HTML Rule</span>
                    </div>
                    <p class="text-xs sm:text-sm font-semibold text-indigo-950 leading-relaxed">
                      {{ card.htmlRule }}
                    </p>
                  </div>

                  <div class="rounded-2xl bg-slate-950 border border-slate-800 p-4 overflow-x-auto">
                    <div class="text-[11px] font-mono text-slate-400 mb-2">Example Code</div>
                    <pre class="font-mono text-xs sm:text-sm text-amber-300 leading-relaxed whitespace-pre-wrap"><code>{{ card.miniExample }}</code></pre>
                  </div>
                </div>

                <div class="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
                  <mat-icon class="text-amber-600 text-base shrink-0 mt-0.5">warning_amber</mat-icon>
                  <div>
                    <span class="font-bold">Quiz Trap Watch: </span>
                    <span>{{ card.pitfallAlert }}</span>
                  </div>
                </div>
              </article>
            }
          </div>

          <div class="flex justify-end">
            <button
              type="button"
              (click)="setStage(2)"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Next: Experiment in Live Tinker Box</span>
              <mat-icon class="text-lg">arrow_forward</mat-icon>
            </button>
          </div>
        </section>
      }

      <!-- STAGE 2: LIVE HTML TINKER BOX -->
      @if (activeStage() === 2) {
        <section class="space-y-5">
          <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-5">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div class="space-y-1">
                <div class="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Stage 2 · Interactive Tinker Box
                </div>
                <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
                  Edit the HTML &amp; Watch the Browser React Instantly
                </h2>
                <p class="text-xs sm:text-sm text-slate-600">
                  {{ currentPack().tinkerLab.introText }}
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  (click)="toggleBreakIt()"
                  class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap"
                  [class.bg-emerald-600]="breakItActive()"
                  [class.hover:bg-emerald-700]="breakItActive()"
                  [class.text-white]="breakItActive()"
                  [class.bg-rose-600]="!breakItActive()"
                  [class.hover:bg-rose-700]="!breakItActive()"
                  [class.text-white]="!breakItActive()"
                >
                  <mat-icon class="text-base">{{ breakItActive() ? 'healing' : 'bug_report' }}</mat-icon>
                  <span>{{ breakItActive() ? currentPack().tinkerLab.breakIt.restoreLabel : currentPack().tinkerLab.breakIt.buttonLabel }}</span>
                </button>

                <button
                  type="button"
                  (click)="resetTinkerCode()"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all cursor-pointer whitespace-nowrap"
                >
                  <mat-icon class="text-base">restart_alt</mat-icon>
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <!-- Two-Zone Simulation Split: Controls + Code (Left) & Live Browser Stage (Right) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

              <!-- Left Zone: Presets, Break-It Diagnostic, Code Editor -->
              <div class="lg:col-span-6 space-y-4">
                <div class="space-y-2">
                  <div class="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    1-Click Experiments
                  </div>
                  <div class="flex flex-wrap gap-2">
                    @for (preset of currentPack().tinkerLab.presets; track preset.id) {
                      <button
                        type="button"
                        (click)="applyTinkerPreset(preset.id)"
                        class="px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap"
                        [class.bg-indigo-600]="activePresetId() === preset.id && !breakItActive()"
                        [class.text-white]="activePresetId() === preset.id && !breakItActive()"
                        [class.border-indigo-600]="activePresetId() === preset.id && !breakItActive()"
                        [class.bg-slate-50]="activePresetId() !== preset.id || breakItActive()"
                        [class.text-slate-700]="activePresetId() !== preset.id || breakItActive()"
                        [class.border-slate-200]="activePresetId() !== preset.id || breakItActive()"
                        [class.hover:bg-slate-100]="activePresetId() !== preset.id || breakItActive()"
                      >
                        {{ preset.label }}
                      </button>
                    }
                  </div>
                </div>

                @if (breakItActive()) {
                  <div class="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 space-y-1.5">
                    <div class="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-700">
                      <mat-icon class="text-base">bug_report</mat-icon>
                      <span>Bug Triggered: {{ currentPack().tinkerLab.breakIt.bugName }}</span>
                    </div>
                    <p class="text-xs sm:text-sm leading-relaxed">
                      {{ currentPack().tinkerLab.breakIt.whatBrokeExplanation }}
                    </p>
                  </div>
                } @else if (activePresetInsight()) {
                  <div class="p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 text-indigo-950 text-xs sm:text-sm flex items-start gap-2">
                    <mat-icon class="text-indigo-600 text-base shrink-0 mt-0.5">tips_and_updates</mat-icon>
                    <span>{{ activePresetInsight() }}</span>
                  </div>
                }

                <!-- Live Editable HTML (+ Dual CSS Tab when supported) Code Box -->
                <div class="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-md">
                  <div class="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    @if (currentPack().tinkerLab.supportsDualCssTabs) {
                      <div class="flex items-center gap-1.5">
                        <button
                          type="button"
                          (click)="activeTinkerTab.set('html')"
                          class="px-2.5 py-1 rounded-lg font-mono font-bold text-xs transition-colors cursor-pointer flex items-center gap-1"
                          [class.bg-amber-400]="activeTinkerTab() === 'html'"
                          [class.text-slate-950]="activeTinkerTab() === 'html'"
                          [class.bg-slate-800]="activeTinkerTab() !== 'html'"
                          [class.text-slate-300]="activeTinkerTab() !== 'html'"
                        >
                          <mat-icon class="text-xs">code</mat-icon>
                          <span>index.html</span>
                        </button>
                        <button
                          type="button"
                          (click)="activeTinkerTab.set('css')"
                          class="px-2.5 py-1 rounded-lg font-mono font-bold text-xs transition-colors cursor-pointer flex items-center gap-1"
                          [class.bg-cyan-400]="activeTinkerTab() === 'css'"
                          [class.text-slate-950]="activeTinkerTab() === 'css'"
                          [class.bg-slate-800]="activeTinkerTab() !== 'css'"
                          [class.text-slate-300]="activeTinkerTab() !== 'css'"
                        >
                          <mat-icon class="text-xs">style</mat-icon>
                          <span>styles.css</span>
                        </button>
                      </div>
                      <span class="text-[11px] font-medium text-slate-400">
                        {{ activeTinkerTab() === 'css' ? 'Pure CSS only (no HTML tags)' : 'Link styles.css inside the head section' }}
                      </span>
                    } @else {
                      <span class="font-mono font-bold text-amber-300">tinker_lab.html</span>
                      <span>Edit code directly below</span>
                    }
                  </div>
                  @if (currentPack().tinkerLab.supportsDualCssTabs && activeTinkerTab() === 'css') {
                    <textarea
                      rows="10"
                      [value]="tinkerCss()"
                      (input)="onTinkerCssInput($event)"
                      aria-label="Live External CSS Tinker Editor"
                      spellcheck="false"
                      class="w-full p-4 bg-slate-950 text-cyan-300 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
                    ></textarea>
                  } @else {
                    <textarea
                      rows="10"
                      [value]="tinkerCode()"
                      (input)="onTinkerInput($event)"
                      aria-label="Live HTML Tinker Editor"
                      spellcheck="false"
                      class="w-full p-4 bg-slate-950 text-emerald-300 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
                    ></textarea>
                  }
                </div>
              </div>

              <!-- Right Zone: Live Browser Output Stage -->
              <div class="lg:col-span-6 space-y-3">
                <div class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                  <span>Live Browser Preview</span>
                  @if (tinkerPreview().htmlLang) {
                    <span class="font-mono text-indigo-700 font-bold">
                      html lang="{{ tinkerPreview().htmlLang }}"
                    </span>
                  }
                </div>

                <div class="rounded-2xl border border-slate-300 bg-white shadow-sm overflow-hidden">
                  <!-- Fake Browser Top Bar -->
                  <div class="px-3.5 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-1.5 shrink-0">
                      <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                      <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                      <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    </div>
                    <div class="flex-1 px-3 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-mono text-slate-600 truncate">
                      youngappbuilders.ng/preview/lesson.html
                    </div>
                    @if (tinkerPreview().htmlLang) {
                      <span class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 text-[10px] font-mono font-bold shrink-0">
                        {{ tinkerPreview().htmlLang }}
                      </span>
                    }
                  </div>

                  @if (currentPack().tinkerLab.supportsDualCssTabs) {
                    <div
                      class="px-3.5 py-1.5 border-b text-[11px] font-mono flex items-center gap-1.5"
                      [class.bg-cyan-50]="tinkerPreview().isExternalCssApplied"
                      [class.border-cyan-200]="tinkerPreview().isExternalCssApplied"
                      [class.text-cyan-900]="tinkerPreview().isExternalCssApplied"
                      [class.bg-amber-50]="!tinkerPreview().isExternalCssApplied"
                      [class.border-amber-200]="!tinkerPreview().isExternalCssApplied"
                      [class.text-amber-900]="!tinkerPreview().isExternalCssApplied"
                    >
                      <mat-icon class="text-sm shrink-0">{{ tinkerPreview().isExternalCssApplied ? 'link' : 'link_off' }}</mat-icon>
                      @if (tinkerPreview().isExternalCssApplied) {
                        <span class="truncate">External CSS Linked: {{ tinkerPreview().stylesheetHref }}</span>
                      } @else if (tinkerPreview().stylesheetHref) {
                        <span class="truncate">Link "{{ tinkerPreview().stylesheetHref }}" found — use .css + rules in styles.css</span>
                      } @else {
                        <span class="truncate">Stylesheet unlinked — add &lt;link rel="stylesheet" href="styles.css"&gt; in &lt;head&gt;</span>
                      }
                    </div>
                  }

                  <!-- Rendered Browser Canvas -->
                  <div
                    class="p-6 min-h-[290px] transition-colors space-y-4 overflow-x-auto"
                    [style.backgroundColor]="tinkerPreview().bodyStyle.backgroundColor || '#ffffff'"
                    [style.color]="tinkerPreview().bodyStyle.color || '#0f172a'"
                    [style.fontFamily]="tinkerPreview().bodyStyle.fontFamily || null"
                    [style.textAlign]="tinkerPreview().bodyStyle.textAlign || null"
                  >
                    @if (!tinkerPreview().hasOutput) {
                      <div class="h-48 flex flex-col items-center justify-center text-center text-slate-400 space-y-2">
                        <mat-icon class="text-3xl">web_asset_off</mat-icon>
                        <p class="text-xs max-w-xs">
                          Nothing visible to render yet—try adding an &lt;h1&gt;, &lt;p&gt;, &lt;a&gt;, or &lt;img&gt; tag on the left!
                        </p>
                      </div>
                    } @else {
                      @for (h of tinkerPreview().h1Items; track $index) {
                        <h1
                          class="text-2xl sm:text-3xl font-extrabold leading-tight max-w-full box-border"
                          [attr.title]="h.title || null"
                          [style.color]="h.style.color || null"
                          [style.backgroundColor]="h.style.backgroundColor || null"
                          [style.fontFamily]="h.style.fontFamily || null"
                          [style.fontSize]="h.style.fontSize || null"
                          [style.textAlign]="h.style.textAlign || null"
                          [style.border]="h.style.border || null"
                          [style.padding]="h.style.padding || null"
                          [style.margin]="h.style.margin || null"
                        >
                          {{ h.text }}
                        </h1>
                      }

                      @for (h2 of tinkerPreview().h2Items; track $index) {
                        <h2
                          class="text-lg sm:text-xl font-bold leading-snug max-w-full box-border"
                          [attr.title]="h2.title || null"
                          [style.color]="h2.style.color || null"
                          [style.backgroundColor]="h2.style.backgroundColor || null"
                          [style.fontFamily]="h2.style.fontFamily || null"
                          [style.fontSize]="h2.style.fontSize || null"
                          [style.textAlign]="h2.style.textAlign || null"
                          [style.border]="h2.style.border || null"
                          [style.padding]="h2.style.padding || null"
                          [style.margin]="h2.style.margin || null"
                        >
                          {{ h2.text }}
                        </h2>
                      }

                      @for (p of tinkerPreview().pItems; track $index) {
                        <p
                          class="text-sm sm:text-base leading-relaxed max-w-full box-border"
                          [attr.title]="p.title || null"
                          [style.color]="p.style.color || null"
                          [style.backgroundColor]="p.style.backgroundColor || null"
                          [style.fontFamily]="p.style.fontFamily || null"
                          [style.fontSize]="p.style.fontSize || null"
                          [style.textAlign]="p.style.textAlign || null"
                          [style.border]="p.style.border || null"
                          [style.padding]="p.style.padding || null"
                          [style.margin]="p.style.margin || null"
                        >
                          {{ p.text }}
                          @if (p.title) {
                            <span class="ml-2 inline-flex items-center gap-1 text-[11px] font-mono text-indigo-700 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded">
                              tooltip: "{{ p.title }}"
                            </span>
                          }
                        </p>
                      }

                      @for (lnk of tinkerPreview().links; track $index) {
                        <div class="pt-1">
                          <span
                            [attr.title]="lnk.title || lnk.href"
                            class="inline-flex items-center gap-1.5 underline font-semibold text-sm cursor-pointer"
                            [class.text-blue-700]="!!lnk.href"
                            [class.text-rose-700]="!lnk.href"
                          >
                            <mat-icon class="text-base">link</mat-icon>
                            <span>{{ lnk.text || '(Empty link text!)' }}</span>
                          </span>
                          <div class="text-[11px] font-mono text-slate-500 mt-0.5">
                            Destination href: {{ lnk.href ? lnk.href : '(Missing href attribute!)' }}
                          </div>
                        </div>
                      }

                      @for (img of tinkerPreview().images; track $index) {
                        <div class="pt-1 space-y-1.5">
                          @if (img.isBrokenDemo) {
                            <div
                              class="rounded-xl border-2 border-dashed border-rose-300 bg-rose-50/80 p-4 flex items-center gap-3 text-rose-900"
                              [style.width.px]="img.displayWidth"
                              [style.minHeight.px]="img.displayHeight"
                            >
                              <mat-icon class="text-rose-600 text-2xl shrink-0">broken_image</mat-icon>
                              <div class="text-xs">
                                <div class="font-bold">Image Missing ({{ img.src || 'no src' }})</div>
                                <div>alt="{{ img.alt || 'No alt text provided!' }}"</div>
                              </div>
                            </div>
                          } @else if (img.resolvedLocalSrc) {
                            <img
                              [src]="img.resolvedLocalSrc"
                              [alt]="img.alt"
                              [style.width.px]="img.displayWidth"
                              [style.height.px]="img.displayHeight"
                              class="rounded-xl object-cover border border-slate-200 shadow-sm"
                              referrerpolicy="no-referrer"
                            />
                          } @else {
                            <div
                              class="rounded-xl border border-emerald-300 bg-emerald-50/80 p-3 flex flex-col items-center justify-center text-center text-emerald-950 space-y-1"
                              [style.width.px]="img.displayWidth"
                              [style.minHeight.px]="img.displayHeight"
                            >
                              <mat-icon class="text-emerald-700 text-2xl">image</mat-icon>
                              <div class="text-[11px] font-mono font-bold break-all">
                                {{ img.src || '(Missing src!)' }}
                              </div>
                              <div class="text-[11px] text-emerald-800">
                                alt: "{{ img.alt || '(No alt text)' }}"
                              </div>
                            </div>
                          }
                          <div class="text-[11px] font-mono text-slate-500">
                            src="{{ img.src || 'none' }}" · alt="{{ img.alt || 'none' }}"
                            @if (img.width && img.height) {
                              <span> · {{ img.width }}×{{ img.height }}px</span>
                            }
                          </div>
                        </div>
                      }
                    }
                  </div>
                </div>
              </div>

            </div>

            <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                (click)="setStage(1)"
                class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer whitespace-nowrap"
              >
                <mat-icon class="text-base">arrow_back</mat-icon>
                <span>Back to Analogies</span>
              </button>

              <button
                type="button"
                (click)="setStage(3)"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Next: Question Explorer Warm-Ups</span>
                <mat-icon class="text-lg">arrow_forward</mat-icon>
              </button>
            </div>
          </div>
        </section>
      }

      <!-- STAGE 3: UNGRADED QUESTION EXPLORER -->
      @if (activeStage() === 3) {
        <section class="space-y-6">
          <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-1">
              <div class="text-xs font-bold uppercase tracking-wider text-indigo-700 tabular-nums">
                Stage 3 · Ungraded Question Explorer · {{ exploredCount() }}/{{ currentPack().questionExplorers.length }} Checked
              </div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
                Preview Real Quiz Question Styles Without Stress
              </h2>
              <p class="text-xs sm:text-sm text-slate-600">
                Try these 3 practice warm-ups—mistakes here are free! Discover why each winning answer works and what quiz traps to dodge.
              </p>
            </div>

            <button
              type="button"
              (click)="completePackAndAdvance()"
              class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Ready to Launch</span>
              <mat-icon class="text-lg">arrow_forward</mat-icon>
            </button>
          </div>

          <div class="space-y-5">
            @for (item of currentPack().questionExplorers; track item.id; let qIdx = $index) {
              <article class="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 tabular-nums">
                  <div class="flex items-center gap-2">
                    <span class="text-indigo-700 uppercase tracking-wider">Warm-Up {{ qIdx + 1 }} of {{ currentPack().questionExplorers.length }}</span>
                    <span>·</span>
                    <span>{{ item.formatLabel }}</span>
                  </div>
                  @if (isExplorerAnswered(item)) {
                    <span class="text-emerald-700 inline-flex items-center gap-1">
                      <mat-icon class="text-base">check_circle</mat-icon>
                      <span>Explored</span>
                    </span>
                  }
                </div>

                <h3 class="text-base sm:text-lg font-extrabold text-slate-900 font-heading leading-snug">
                  {{ item.prompt }}
                </h3>

                @if (item.codeContext) {
                  <div class="rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs sm:text-sm text-amber-300 overflow-x-auto">
                    <pre class="whitespace-pre-wrap"><code>{{ item.codeContext }}</code></pre>
                  </div>
                }

                @if (item.questionType === 'code-fill') {
                  <div class="rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs sm:text-sm text-slate-100 flex flex-wrap items-center gap-2">
                    <span class="text-amber-300">{{ item.codeFillBefore }}</span>
                    <span class="px-2.5 py-1 rounded-lg bg-indigo-900/90 border border-indigo-400/50 text-amber-200 font-bold">
                      {{ getSelectedOptionText(item) || '______' }}
                    </span>
                    <span class="text-amber-300">{{ item.codeFillAfter }}</span>
                  </div>
                }

                @if (item.questionType !== 'code-write') {
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    @for (opt of item.options; track $index; let optIdx = $index) {
                      <button
                        type="button"
                        (click)="selectExplorerOption(item, optIdx)"
                        class="p-3.5 rounded-2xl border-2 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between gap-2"
                        [class.border-emerald-600]="explorerChoice()[item.id] !== undefined && optIdx === item.correctIndex"
                        [class.bg-emerald-50]="explorerChoice()[item.id] !== undefined && optIdx === item.correctIndex"
                        [class.text-emerald-950]="explorerChoice()[item.id] !== undefined && optIdx === item.correctIndex"
                        [class.border-rose-500]="explorerChoice()[item.id] === optIdx && optIdx !== item.correctIndex"
                        [class.bg-rose-50]="explorerChoice()[item.id] === optIdx && optIdx !== item.correctIndex"
                        [class.text-rose-950]="explorerChoice()[item.id] === optIdx && optIdx !== item.correctIndex"
                        [class.border-slate-200]="explorerChoice()[item.id] === undefined || (explorerChoice()[item.id] !== optIdx && optIdx !== item.correctIndex)"
                        [class.bg-white]="explorerChoice()[item.id] === undefined || (explorerChoice()[item.id] !== optIdx && optIdx !== item.correctIndex)"
                        [class.hover:border-indigo-300]="explorerChoice()[item.id] === undefined"
                      >
                        <span class="font-mono break-all">{{ opt }}</span>
                        @if (explorerChoice()[item.id] !== undefined && optIdx === item.correctIndex) {
                          <mat-icon class="text-emerald-600 text-lg shrink-0">check_circle</mat-icon>
                        } @else if (explorerChoice()[item.id] === optIdx && optIdx !== item.correctIndex) {
                          <mat-icon class="text-rose-600 text-lg shrink-0">cancel</mat-icon>
                        }
                      </button>
                    }
                  </div>
                } @else if (item.codeWrite) {
                  <!-- Code-Write Practice Coach -->
                  <div class="space-y-3">
                    <div class="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-start gap-2">
                      <mat-icon class="text-indigo-600 text-base shrink-0 mt-0.5">lightbulb</mat-icon>
                      <span><strong>Coach Hint:</strong> {{ item.codeWrite.hint }}</span>
                    </div>

                    @if (item.codeWrite.helperTags.length > 0) {
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Quick Tag Helpers:</span>
                        @for (tag of item.codeWrite.helperTags; track tag) {
                          <button
                            type="button"
                            (click)="insertExplorerHelper(item.id, tag)"
                            class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-800 hover:text-indigo-900 border border-slate-200 font-mono text-xs font-semibold transition-colors cursor-pointer"
                          >
                            {{ tag }}
                          </button>
                        }
                      </div>
                    }

                    <div class="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
                      <textarea
                        rows="4"
                        [value]="getExplorerCode(item)"
                        (input)="onExplorerCodeInput(item.id, $event)"
                        aria-label="Warm-up HTML code answer"
                        spellcheck="false"
                        class="w-full p-4 bg-slate-950 text-amber-300 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
                      ></textarea>
                    </div>

                    <div class="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        (click)="testExplorerCode(item)"
                        class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all cursor-pointer whitespace-nowrap"
                      >
                        <mat-icon class="text-base">play_arrow</mat-icon>
                        <span>Test My Answer</span>
                      </button>
                      <button
                        type="button"
                        (click)="revealExplorerSolution(item)"
                        class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all cursor-pointer whitespace-nowrap"
                      >
                        <mat-icon class="text-base">visibility</mat-icon>
                        <span>Load Example Solution</span>
                      </button>
                    </div>
                  </div>
                }

                <!-- Feedback Reveal for Both Multiple Choice/Fill and Code-Write -->
                @if (getExplorerEvaluation(item); as feedback) {
                  <div
                    class="p-4 rounded-2xl border space-y-2"
                    [class.bg-emerald-50/70]="feedback.passed"
                    [class.border-emerald-200]="feedback.passed"
                    [class.bg-amber-50/80]="!feedback.passed"
                    [class.border-amber-200]="!feedback.passed"
                  >
                    <div
                      class="text-xs sm:text-sm font-extrabold flex items-center gap-1.5"
                      [class.text-emerald-900]="feedback.passed"
                      [class.text-amber-950]="!feedback.passed"
                    >
                      <mat-icon class="text-base">{{ feedback.passed ? 'verified' : 'info' }}</mat-icon>
                      <span>{{ feedback.headline }}</span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <strong>Why This Answer Wins:</strong> {{ item.whyItWins }}
                    </p>
                    <p class="text-xs text-slate-700 leading-relaxed">
                      <strong>Trap to Avoid:</strong> {{ item.trapToAvoid }}
                    </p>
                  </div>
                }
              </article>
            }
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              (click)="setStage(2)"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-all cursor-pointer whitespace-nowrap"
            >
              <mat-icon class="text-base">arrow_back</mat-icon>
              <span>Back to Tinker Box</span>
            </button>

            <button
              type="button"
              (click)="completePackAndAdvance()"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Finish Warm-Up &amp; Launch Quiz</span>
              <mat-icon class="text-lg">rocket_launch</mat-icon>
            </button>
          </div>
        </section>
      }

      <!-- STAGE 4: READINESS & PRE-QUIZ LAUNCH -->
      @if (activeStage() === 4) {
        <section class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-indigo-800/80 shadow-xl space-y-8">
          <div class="max-w-3xl space-y-3">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
              <mat-icon class="text-base">emoji_events</mat-icon>
              <span>Stage 4 · Ready for Challenge</span>
              <span>·</span>
              <span>{{ currentPack().ageRange }} Track</span>
            </div>
            <h2 class="text-2xl sm:text-4xl font-extrabold font-heading text-white leading-tight">
              You Are Ready for {{ currentSession().shortTitle }}!
            </h2>
            <p class="text-sm sm:text-base text-indigo-100 leading-relaxed">
              You explored the story analogies, tested live HTML inside the Tinker Box, and practiced real {{ currentPack().levelTitle }} questions for <strong>{{ currentSession().quizTitle }}</strong>. Choose your next step below:
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
              <div class="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <mat-icon class="text-base">auto_stories</mat-icon>
                <span>Story Analogies</span>
              </div>
              <div class="text-sm font-bold text-white">{{ currentPack().storyAnalogies.length }} Concept Guides</div>
              <p class="text-xs text-indigo-200">Explained simply for {{ currentPack().ageRange }}.</p>
            </div>

            <div class="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
              <div class="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <mat-icon class="text-base">code</mat-icon>
                <span>Live Tinker Lab</span>
              </div>
              <div class="text-sm font-bold text-white">{{ currentPack().tinkerLab.presets.length }} Experiments + Bug Lab</div>
              <p class="text-xs text-indigo-200">Practiced real tags &amp; saw how mistakes break pages.</p>
            </div>

            <div class="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
              <div class="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                <mat-icon class="text-base">quiz</mat-icon>
                <span>Question Explorer</span>
              </div>
              <div class="text-sm font-bold text-white tabular-nums">{{ exploredCount() }}/{{ currentPack().questionExplorers.length }} Checked</div>
              <p class="text-xs text-indigo-200">Built confidence before starting the certificate quiz.</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              (click)="launchQuiz('quiz')"
              class="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-extrabold text-sm sm:text-base text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-lg transition-all cursor-pointer whitespace-nowrap"
            >
              <mat-icon class="text-xl">rocket_launch</mat-icon>
              <span>Start {{ currentSession().shortTitle }} Now</span>
            </button>

            <button
              type="button"
              (click)="launchQuiz('typing')"
              class="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-500 shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              <mat-icon class="text-lg">keyboard</mat-icon>
              <span>Practice Typing Mastery</span>
            </button>

            <button
              type="button"
              (click)="goToNextQuizLesson()"
              class="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl font-bold text-sm text-indigo-100 bg-white/10 hover:bg-white/20 border border-white/20 transition-all cursor-pointer whitespace-nowrap"
            >
              <mat-icon class="text-lg">skip_next</mat-icon>
              <span>Next Lesson: {{ nextSessionTitle() }}</span>
            </button>
          </div>
        </section>
      }

    </div>
  `
})
export class TeachingStudioComponent implements OnInit {
  readonly quizService = inject(QuizService);
  readonly sessions = TEACHING_SESSIONS;
  readonly quizOrder = TEACHING_QUIZ_ORDER;

  readonly ageTiers: { level: DifficultyLevel; ageRange: string; shortName: string }[] = [
    { level: 'level1', ageRange: 'Ages 7–10', shortName: 'Little Coders' },
    { level: 'level2', ageRange: 'Ages 11–13', shortName: 'Junior Creators' },
    { level: 'level3', ageRange: 'Ages 14–17', shortName: 'Young Developers' }
  ];

  readonly stageDefinitions: { step: TeachingStage; label: string; sub: string }[] = [
    { step: 1, label: 'Story Analogies', sub: 'Big ideas simply' },
    { step: 2, label: 'Live Tinker Box', sub: 'Break & fix HTML' },
    { step: 3, label: 'Question Explorer', sub: '3 free warm-ups' },
    { step: 4, label: 'Ready to Launch', sub: 'Start quiz or typing' }
  ];

  readonly activeStage = signal<TeachingStage>(1);
  readonly tinkerCode = signal<string>('');
  readonly tinkerCss = signal<string>('');
  readonly activeTinkerTab = signal<'html' | 'css'>('html');
  readonly activePresetId = signal<string | null>(null);
  readonly breakItActive = signal<boolean>(false);

  // Question explorer state keyed by item.id
  readonly explorerChoice = signal<Record<string, number>>({});
  readonly explorerCodeMap = signal<Record<string, string>>({});
  readonly explorerCodeEval = signal<Record<string, { passed: boolean; message: string }>>({});

  readonly activeQuizId = computed<QuizId>(() => this.quizService.teachingQuizId());
  readonly activeLevel = computed<DifficultyLevel>(() => this.quizService.teachingLevel());

  readonly currentSession = computed<TeachingSessionSpec>(() => {
    return this.sessions[this.activeQuizId()];
  });

  readonly currentPack = computed<AgeTeachingPack>(() => {
    return this.currentSession().agePacks[this.activeLevel()];
  });

  readonly tinkerPreview = computed<BrowserPreview>(() => {
    return parseHtmlPreview(this.tinkerCode(), this.tinkerCss());
  });

  readonly activePresetInsight = computed<string | null>(() => {
    const id = this.activePresetId();
    if (!id) return null;
    const found = this.currentPack().tinkerLab.presets.find((p) => p.id === id);
    return found ? found.insight : null;
  });

  readonly exploredCount = computed<number>(() => {
    const pack = this.currentPack();
    return pack.questionExplorers.filter((item) => this.isExplorerAnswered(item)).length;
  });

  readonly nextQuizId = computed<QuizId>(() => {
    const idx = this.quizOrder.indexOf(this.activeQuizId());
    return this.quizOrder[(idx + 1) % this.quizOrder.length];
  });

  readonly nextSessionTitle = computed<string>(() => {
    return this.sessions[this.nextQuizId()].shortTitle;
  });

  ngOnInit(): void {
    this.syncPackState();
  }

  selectQuiz(quizId: QuizId): void {
    this.quizService.setTeachingQuiz(quizId);
    this.activeStage.set(1);
    this.syncPackState();
  }

  selectLevel(level: DifficultyLevel): void {
    this.quizService.setTeachingLevel(level);
    this.syncPackState();
  }

  setStage(stage: TeachingStage): void {
    this.activeStage.set(stage);
  }

  private syncPackState(): void {
    const pack = this.currentPack();
    this.tinkerCode.set(pack.tinkerLab.starterHtml);
    this.tinkerCss.set(pack.tinkerLab.starterCss ?? '');
    this.activeTinkerTab.set('html');
    this.activePresetId.set(null);
    this.breakItActive.set(false);

    const codeInit: Record<string, string> = {};
    for (const item of pack.questionExplorers) {
      if (item.questionType === 'code-write' && item.codeWrite) {
        codeInit[item.id] = item.codeWrite.starterCode;
      }
    }
    this.explorerCodeMap.set({ ...codeInit, ...this.explorerCodeMap() });
  }

  applyTinkerPreset(presetId: string): void {
    const pack = this.currentPack();
    const found = pack.tinkerLab.presets.find((p) => p.id === presetId);
    if (!found) return;
    this.breakItActive.set(false);
    this.activePresetId.set(presetId);
    this.tinkerCode.set(found.code);
    this.tinkerCss.set(found.cssCode ?? pack.tinkerLab.starterCss ?? '');
  }

  toggleBreakIt(): void {
    const pack = this.currentPack();
    if (this.breakItActive()) {
      this.breakItActive.set(false);
      const preset = pack.tinkerLab.presets.find((p) => p.id === this.activePresetId());
      this.tinkerCode.set(preset ? preset.code : pack.tinkerLab.starterHtml);
      this.tinkerCss.set(preset?.cssCode ?? pack.tinkerLab.starterCss ?? '');
    } else {
      this.breakItActive.set(true);
      this.tinkerCode.set(pack.tinkerLab.breakIt.brokenCode);
      if (pack.tinkerLab.breakIt.brokenCss !== undefined) {
        this.tinkerCss.set(pack.tinkerLab.breakIt.brokenCss);
      }
    }
  }

  resetTinkerCode(): void {
    const pack = this.currentPack();
    this.breakItActive.set(false);
    this.activePresetId.set(null);
    this.activeTinkerTab.set('html');
    this.tinkerCode.set(pack.tinkerLab.starterHtml);
    this.tinkerCss.set(pack.tinkerLab.starterCss ?? '');
  }

  onTinkerInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement | null;
    if (target) {
      this.tinkerCode.set(target.value);
    }
  }

  onTinkerCssInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement | null;
    if (target) {
      this.tinkerCss.set(target.value);
    }
  }

  selectExplorerOption(item: TeachingQuestionExplorerItem, optIndex: number): void {
    this.explorerChoice.update((prev) => ({ ...prev, [item.id]: optIndex }));
    this.checkPackCompletion();
  }

  getSelectedOptionText(item: TeachingQuestionExplorerItem): string | null {
    const chosen = this.explorerChoice()[item.id];
    if (chosen === undefined) return null;
    return item.options[chosen] ?? null;
  }

  getExplorerCode(item: TeachingQuestionExplorerItem): string {
    return this.explorerCodeMap()[item.id] ?? item.codeWrite?.starterCode ?? '';
  }

  onExplorerCodeInput(itemId: string, event: Event): void {
    const target = event.target as HTMLTextAreaElement | null;
    if (!target) return;
    this.explorerCodeMap.update((prev) => ({ ...prev, [itemId]: target.value }));
  }

  insertExplorerHelper(itemId: string, tag: string): void {
    const current = this.explorerCodeMap()[itemId] ?? '';
    const next = current.trim() ? `${current}\n${tag}` : tag;
    this.explorerCodeMap.update((prev) => ({ ...prev, [itemId]: next }));
  }

  testExplorerCode(item: TeachingQuestionExplorerItem): void {
    if (!item.codeWrite) return;
    const rawCode = this.getExplorerCode(item);
    const dummyQuestion: Question = {
      id: 0,
      curriculumTopic: item.formatLabel,
      questionType: 'code-write',
      text: item.prompt,
      options: [],
      correctIndex: 0,
      explanation: item.whyItWins,
      codeWrite: item.codeWrite
    };
    const result = this.quizService.validateCodeString(dummyQuestion, rawCode);
    this.explorerCodeEval.update((prev) => ({ ...prev, [item.id]: result }));
    this.checkPackCompletion();
  }

  revealExplorerSolution(item: TeachingQuestionExplorerItem): void {
    if (!item.codeWrite) return;
    this.explorerCodeMap.update((prev) => ({ ...prev, [item.id]: item.codeWrite!.expectedCode }));
    this.testExplorerCode(item);
  }

  isExplorerAnswered(item: TeachingQuestionExplorerItem): boolean {
    if (item.questionType === 'code-write') {
      return !!this.explorerCodeEval()[item.id];
    }
    return this.explorerChoice()[item.id] !== undefined;
  }

  getExplorerEvaluation(item: TeachingQuestionExplorerItem): { passed: boolean; headline: string } | null {
    if (item.questionType === 'code-write') {
      const ev = this.explorerCodeEval()[item.id];
      if (!ev) return null;
      return {
        passed: ev.passed,
        headline: ev.passed ? 'Spot On! ' + ev.message : 'Not Quite Yet — ' + ev.message
      };
    }

    const chosen = this.explorerChoice()[item.id];
    if (chosen === undefined) return null;
    const isCorrect = chosen === item.correctIndex;
    return {
      passed: isCorrect,
      headline: isCorrect
        ? 'Great Instinct! That is the winning quiz answer.'
        : 'Good try! Compare the highlighted green answer below so you catch it in the quiz.'
    };
  }

  private checkPackCompletion(): void {
    const pack = this.currentPack();
    const allChecked = pack.questionExplorers.every((item) => this.isExplorerAnswered(item));
    if (allChecked) {
      this.quizService.markTeachingPackCompleted(this.activeQuizId(), this.activeLevel());
    }
  }

  completePackAndAdvance(): void {
    this.quizService.markTeachingPackCompleted(this.activeQuizId(), this.activeLevel());
    this.activeStage.set(4);
  }

  launchQuiz(mode: 'quiz' | 'typing'): void {
    this.quizService.markTeachingPackCompleted(this.activeQuizId(), this.activeLevel());
    this.quizService.launchQuizFromTeaching(this.activeQuizId(), this.activeLevel(), mode);
  }

  goToNextQuizLesson(): void {
    this.selectQuiz(this.nextQuizId());
  }
}
