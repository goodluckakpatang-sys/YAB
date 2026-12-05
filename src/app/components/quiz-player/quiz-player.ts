import { ChangeDetectionStrategy, Component, ElementRef, ViewChild, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';
import { BrowserPreview, parseHtmlPreview } from '../../utils/html-preview';

@Component({
  selector: 'app-quiz-player',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      
      <!-- TOP STATUS BAR: Student name, quiz & track info, question tally & progress -->
      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
        
        <div class="flex flex-wrap items-center justify-between gap-3">
          
          <!-- Student Greeting & Track -->
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-sm">
              {{ studentFirstName().charAt(0) }}
            </div>
            <div>
              <div class="text-sm font-extrabold text-slate-900 font-heading flex items-center gap-2">
                <span>Coder: {{ studentFirstName() }}</span>
                @if (quizService.isPracticeMode()) {
                  <span class="text-xs font-bold text-amber-700">· Mastery Practice</span>
                }
              </div>
              <div class="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-1.5">
                <span class="font-bold text-indigo-700">{{ quizService.quizDetails().shortTitle }}</span>
                <span>·</span>
                <span>{{ quizService.levelDetails().name }}</span>
                <span>·</span>
                <span>{{ quizService.student()?.studentClass }}</span>
              </div>
            </div>
          </div>

          <!-- Question counter & mastery count -->
          <div class="flex items-center gap-3">
            @if (quizService.selectedQuizId() === 'quiz2' || quizService.selectedQuizId() === 'quiz3' || quizService.selectedQuizId() === 'quiz4' || quizService.selectedQuizId() === 'quiz5' || quizService.selectedQuizId() === 'quiz6' || quizService.selectedQuizId() === 'quiz7') {
              <div class="hidden sm:flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <mat-icon class="text-base">workspace_premium</mat-icon>
                <span class="tabular-nums">Mastered: {{ quizService.masteredCount() }}/{{ quizService.totalQuestionsCount() }}</span>
              </div>
            }
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">
                Question
              </span>
              <span class="px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-extrabold text-sm font-mono tabular-nums">
                {{ quizService.currentIndex() + 1 }} / {{ quizService.totalQuestionsCount() }}
              </span>
            </div>
          </div>

        </div>

        <!-- Progress Bar -->
        <div class="space-y-1.5">
          <div class="flex justify-between text-[11px] font-semibold text-slate-500">
            <span>Overall Progress</span>
            <span class="tabular-nums">{{ quizService.answeredQuestionsCount() }} of {{ quizService.totalQuestionsCount() }} Completed ({{ quizService.progressPercentage() }}%)</span>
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
          @for (q of quizService.questions(); track q.id) {
            <button
              type="button"
              (click)="jumpTo($index)"
              class="w-7 h-7 rounded-lg text-xs font-bold transition-all flex items-center justify-center cursor-pointer tabular-nums"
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
          
          <!-- Curriculum Topic Header (clean inline metadata) -->
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
            <div class="flex items-center gap-2 text-amber-700 font-bold">
              <mat-icon class="text-base">school</mat-icon>
              <span>{{ question.curriculumTopic }}</span>
            </div>
            @if (question.questionType === 'code-write') {
              <span class="text-indigo-700 font-bold flex items-center gap-1">
                <mat-icon class="text-sm">terminal</mat-icon> Interactive Code Studio
              </span>
            } @else if (question.questionType === 'code-fill') {
              <span class="text-purple-700 font-bold flex items-center gap-1">
                <mat-icon class="text-sm">extension</mat-icon> Code Builder
              </span>
            }
          </div>

          <!-- Scenario prompt if present -->
          @if (question.scenario) {
            <div class="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-amber-950 text-xs sm:text-sm flex items-start gap-2.5">
              <mat-icon class="text-amber-600 text-base shrink-0 mt-0.5">lightbulb</mat-icon>
              <div>
                <span class="font-bold">Coding Mission: </span>
                <span>{{ question.scenario }}</span>
              </div>
            </div>
          }

          <!-- Question Text -->
          <h2 class="text-lg sm:text-2xl font-extrabold text-slate-900 font-heading leading-snug">
            {{ question.text }}
          </h2>

          <!-- MODE 1: CODE-WRITE (Interactive Editor + Live Mini Browser Preview) -->
          @if (question.questionType === 'code-write' && question.codeWrite) {
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
              
              <!-- Code Editor Column -->
              <div class="lg:col-span-7 space-y-3">
                <div class="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-inner">
                  
                  <!-- Editor Titlebar (supports dual index.html + styles.css tabs for External CSS) -->
                  <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-950 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                    @if (question.codeWrite.supportsExternalCss) {
                      <div class="flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block mr-1"></span>
                        <button
                          type="button"
                          (click)="activeCodeTab.set('html')"
                          class="px-2.5 py-1 rounded-lg font-mono font-bold text-[11px] transition-colors cursor-pointer flex items-center gap-1"
                          [class.bg-amber-400]="activeCodeTab() === 'html'"
                          [class.text-slate-950]="activeCodeTab() === 'html'"
                          [class.bg-slate-800]="activeCodeTab() !== 'html'"
                          [class.text-slate-300]="activeCodeTab() !== 'html'"
                        >
                          <mat-icon class="text-xs">code</mat-icon>
                          <span>index.html</span>
                        </button>
                        <button
                          type="button"
                          (click)="activeCodeTab.set('css')"
                          class="px-2.5 py-1 rounded-lg font-mono font-bold text-[11px] transition-colors cursor-pointer flex items-center gap-1"
                          [class.bg-cyan-400]="activeCodeTab() === 'css'"
                          [class.text-slate-950]="activeCodeTab() === 'css'"
                          [class.bg-slate-800]="activeCodeTab() !== 'css'"
                          [class.text-slate-300]="activeCodeTab() !== 'css'"
                        >
                          <mat-icon class="text-xs">style</mat-icon>
                          <span>styles.css</span>
                        </button>
                      </div>
                    } @else {
                      <span class="flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                        <span class="ml-2 text-slate-200 font-semibold">{{ editorFileName() }}</span>
                      </span>
                    }
                    <div class="flex items-center gap-2">
                      <button
                        type="button"
                        (click)="toggleHint()"
                        class="text-amber-300 hover:text-amber-200 font-sans font-bold text-[11px] cursor-pointer px-2 py-0.5 rounded hover:bg-slate-800"
                      >
                        {{ showHint() ? 'Hide Hint' : 'Need a Hint?' }}
                      </button>
                      <button
                        type="button"
                        (click)="resetStarterCode()"
                        class="text-slate-400 hover:text-white font-sans font-semibold text-[11px] cursor-pointer px-2 py-0.5 rounded hover:bg-slate-800"
                      >
                        Reset
                      </button>
                    </div>
                  </div>

                  <!-- Textarea Editor -->
                  @if (question.codeWrite.supportsExternalCss && activeCodeTab() === 'css') {
                    <textarea
                      #codeEditor
                      rows="9"
                      [value]="currentCssValue()"
                      (input)="onCssInput($event)"
                      placeholder="Write pure CSS rules here (e.g., body { background-color: powderblue; }) — no HTML tags!"
                      spellcheck="false"
                      autocapitalize="off"
                      autocomplete="off"
                      class="w-full p-4 bg-slate-900 text-cyan-300 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y placeholder:text-slate-600"
                    ></textarea>
                  } @else {
                    <textarea
                      #codeEditor
                      rows="9"
                      [value]="currentCodeValue()"
                      (input)="onCodeInput($event)"
                      placeholder="Write your HTML code here..."
                      spellcheck="false"
                      autocapitalize="off"
                      autocomplete="off"
                      class="w-full p-4 bg-slate-900 text-amber-300 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y placeholder:text-slate-600"
                    ></textarea>
                  }

                  <!-- Quick-Tap Tag / CSS Toolbar (kid & mobile friendly) -->
                  <div class="px-3 py-2.5 bg-slate-950/80 border-t border-slate-800 space-y-1.5">
                    @if (question.codeWrite.supportsExternalCss && activeCodeTab() === 'css') {
                      <div class="text-[10px] font-semibold text-cyan-300 uppercase tracking-wider">
                        Tap to insert CSS rules into styles.css (no HTML tags):
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        @for (cssBlock of (question.codeWrite.helperCssTags || []); track $index) {
                          <button
                            type="button"
                            (click)="insertTagIntoEditor(cssBlock)"
                            class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-cyan-600 text-cyan-100 font-mono text-xs font-semibold border border-slate-700 hover:border-cyan-400 transition-colors cursor-pointer"
                          >
                            {{ cssBlock }}
                          </button>
                        }
                      </div>
                    } @else {
                      <div class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                        Tap to insert HTML blocks:
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        @for (tag of question.codeWrite.helperTags; track $index) {
                          <button
                            type="button"
                            (click)="insertTagIntoEditor(tag)"
                            class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-100 font-mono text-xs font-semibold border border-slate-700 hover:border-indigo-500 transition-colors cursor-pointer"
                          >
                            {{ tag }}
                          </button>
                        }
                      </div>
                    }
                  </div>

                </div>

                <!-- Hint drawer -->
                @if (showHint()) {
                  <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-950 text-xs space-y-1.5">
                    <div class="font-bold flex items-center gap-1.5">
                      <mat-icon class="text-sm text-indigo-600">help</mat-icon>
                      <span>Friendly Coding Hint:</span>
                    </div>
                    <pre class="font-mono text-xs whitespace-pre-wrap text-indigo-900">{{ question.codeWrite.hint }}</pre>
                  </div>
                }

                <!-- Check & Run Code Button -->
                <button
                  type="button"
                  (click)="onRunCodeCheck()"
                  class="w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <mat-icon class="text-lg">play_arrow</mat-icon>
                  <span>Run &amp; Check My HTML Code</span>
                </button>
              </div>

              <!-- Live Mini Browser Preview Column -->
              <div class="lg:col-span-5 flex flex-col">
                <div class="rounded-2xl border-2 border-slate-200 bg-white overflow-hidden shadow-sm flex-1 flex flex-col min-h-[240px]">
                  
                  <!-- Mini Browser Chrome -->
                  <div class="px-3 py-2 bg-slate-100 border-b border-slate-200 flex items-center gap-2">
                    <mat-icon class="text-sm text-slate-500">public</mat-icon>
                    <div class="flex-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-mono text-slate-500 truncate">
                      {{ editorFileName() }} · Live Preview
                    </div>
                    @if (codeWritePreview().htmlLang) {
                      <span class="px-2 py-0.5 rounded-md bg-violet-100 border border-violet-200 text-[10px] font-mono font-bold text-violet-800 shrink-0">
                        lang="{{ codeWritePreview().htmlLang }}"
                      </span>
                    }
                  </div>

                  @if (question.codeWrite.supportsExternalCss || codeWritePreview().stylesheetHref || codeWritePreview().hasInternalStyleBlock) {
                    <div
                      class="px-3 py-1.5 border-b text-[11px] font-mono flex items-center gap-1.5"
                      [class.bg-cyan-50]="codeWritePreview().isExternalCssApplied"
                      [class.border-cyan-200]="codeWritePreview().isExternalCssApplied"
                      [class.text-cyan-900]="codeWritePreview().isExternalCssApplied"
                      [class.bg-indigo-50]="!codeWritePreview().isExternalCssApplied && codeWritePreview().hasInternalStyleBlock"
                      [class.border-indigo-200]="!codeWritePreview().isExternalCssApplied && codeWritePreview().hasInternalStyleBlock"
                      [class.text-indigo-900]="!codeWritePreview().isExternalCssApplied && codeWritePreview().hasInternalStyleBlock"
                      [class.bg-amber-50]="!codeWritePreview().isExternalCssApplied && !codeWritePreview().hasInternalStyleBlock"
                      [class.border-amber-200]="!codeWritePreview().isExternalCssApplied && !codeWritePreview().hasInternalStyleBlock"
                      [class.text-amber-900]="!codeWritePreview().isExternalCssApplied && !codeWritePreview().hasInternalStyleBlock"
                    >
                      <mat-icon class="text-sm shrink-0">
                        {{ codeWritePreview().isExternalCssApplied ? 'link' : (codeWritePreview().hasInternalStyleBlock ? 'style' : 'link_off') }}
                      </mat-icon>
                      @if (codeWritePreview().isExternalCssApplied) {
                        <span class="truncate">Linked: {{ codeWritePreview().stylesheetHref }}</span>
                      } @else if (codeWritePreview().hasInternalStyleBlock) {
                        <span class="truncate">Internal &lt;style&gt; active in &lt;head&gt;</span>
                      } @else if (codeWritePreview().stylesheetHref) {
                        <span class="truncate">Link found ({{ codeWritePreview().stylesheetHref }}) — write CSS rules in styles.css</span>
                      } @else {
                        <span class="truncate">Not linked yet: add &lt;link rel="stylesheet" href="styles.css"&gt;</span>
                      }
                    </div>
                  }

                  <!-- Rendered Output -->
                  <div
                    class="p-5 flex-1 space-y-3 transition-colors overflow-x-auto"
                    [style.background-color]="codeWritePreview().bodyStyle.backgroundColor || '#ffffff'"
                    [style.color]="codeWritePreview().bodyStyle.color || null"
                    [style.font-family]="codeWritePreview().bodyStyle.fontFamily || null"
                    [style.font-size]="codeWritePreview().bodyStyle.fontSize || null"
                    [style.text-align]="codeWritePreview().bodyStyle.textAlign || null"
                  >
                    @if (codeWritePreview().hasOutput) {
                      @for (h of codeWritePreview().h1Items; track $index) {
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
                      @for (p of codeWritePreview().pItems; track $index) {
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
                      @for (lnk of codeWritePreview().links; track $index) {
                        <div class="space-y-1">
                          <button
                            type="button"
                            (click)="previewClickedUrl.set(lnk.href || '(missing href)')"
                            [attr.title]="lnk.title || null"
                            class="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-blue-600 hover:text-blue-800 underline underline-offset-2 cursor-pointer text-left"
                          >
                            <span>{{ lnk.text || '(empty link text)' }}</span>
                            <mat-icon class="text-sm">open_in_new</mat-icon>
                          </button>
                          <div class="text-[11px] font-mono text-slate-500 truncate">
                            href: {{ lnk.href || 'not set yet' }}
                          </div>
                        </div>
                      }
                      @if (previewClickedUrl()) {
                        <div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs flex items-center justify-between gap-2">
                          <span class="truncate font-mono">Link preview destination: {{ previewClickedUrl() }}</span>
                          <button
                            type="button"
                            (click)="previewClickedUrl.set(null)"
                            class="text-sky-700 font-bold hover:text-sky-950 shrink-0 cursor-pointer"
                          >
                            OK
                          </button>
                        </div>
                      }
                      @for (img of codeWritePreview().images; track $index) {
                        <div class="space-y-1.5">
                          <div
                            class="rounded-xl border-2 overflow-hidden flex flex-col items-center justify-center p-2 text-center shadow-xs transition-all"
                            [class.border-rose-300]="img.isBrokenDemo"
                            [class.bg-rose-50]="img.isBrokenDemo"
                            [class.border-indigo-200]="!img.isBrokenDemo"
                            [class.bg-gradient-to-br]="!img.isBrokenDemo"
                            [class.from-indigo-50]="!img.isBrokenDemo"
                            [class.via-sky-50]="!img.isBrokenDemo"
                            [class.to-amber-50]="!img.isBrokenDemo"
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
                              <mat-icon class="text-3xl text-rose-500">broken_image</mat-icon>
                              <div class="text-[11px] font-mono font-bold text-rose-800 break-all px-1 mt-1">
                                {{ img.src }} (not found)
                              </div>
                              @if (img.alt) {
                                <div class="text-xs font-semibold text-slate-800 bg-white/80 px-2 py-0.5 rounded mt-1">
                                  {{ img.alt }}
                                </div>
                              }
                            } @else {
                              <mat-icon class="text-3xl text-indigo-500">image</mat-icon>
                              <div class="text-[11px] font-mono font-bold text-indigo-950 break-all px-1 mt-1">
                                {{ img.src || 'no src yet' }}
                              </div>
                              @if (img.alt) {
                                <div class="text-[10px] text-slate-600 line-clamp-2 px-1">
                                  alt: "{{ img.alt }}"
                                </div>
                              }
                            }
                          </div>
                          <div class="text-[11px] font-mono text-slate-500">
                            @if (img.width && img.height) {
                              <span>Size: {{ img.width }} × {{ img.height }}px</span>
                            } @else {
                              <span>Size: auto</span>
                            }
                            @if (img.alt) {
                              <span> · alt="{{ img.alt }}"</span>
                            }
                          </div>
                        </div>
                      }
                    } @else {
                      <div class="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-2 py-8">
                        <mat-icon class="text-3xl text-slate-300">web</mat-icon>
                        <p class="text-xs max-w-[240px] leading-relaxed">
                          Your webpage preview will appear here as you write &lt;h1&gt;, &lt;p&gt;, &lt;img&gt;, &lt;a&gt;, or style attributes!
                        </p>
                      </div>
                    }
                  </div>

                </div>
              </div>

            </div>

            <!-- Coaching Feedback for Code-Write -->
            @if (currentCodeFeedback(); as fb) {
              <div
                class="p-5 rounded-2xl border transition-all space-y-2"
                [class.bg-emerald-50]="fb.passed"
                [class.border-emerald-200]="fb.passed"
                [class.text-emerald-950]="fb.passed"
                [class.bg-amber-50]="!fb.passed"
                [class.border-amber-200]="!fb.passed"
                [class.text-amber-950]="!fb.passed"
              >
                <div class="flex items-center gap-2 font-bold font-heading text-sm sm:text-base">
                  @if (fb.passed) {
                    <mat-icon class="text-emerald-600">verified</mat-icon>
                    <span>Mastered! {{ fb.message }}</span>
                  } @else {
                    <mat-icon class="text-amber-600">build</mat-icon>
                    <span>Keep Practicing — You're Close!</span>
                  }
                </div>
                @if (fb.passed) {
                  <p class="text-xs sm:text-sm leading-relaxed">{{ question.explanation }}</p>
                } @else {
                  <p class="text-xs sm:text-sm leading-relaxed font-medium">{{ fb.message }}</p>
                  <p class="text-xs text-amber-800">Fix your code in the editor above and click <strong>Run &amp; Check My HTML Code</strong> again to earn mastery!</p>
                }
              </div>
            }
          }

          <!-- MODE 2: CODE-FILL (Fill in the blank inside real HTML code) -->
          @if (question.questionType === 'code-fill') {
            <div class="rounded-2xl bg-slate-900 text-slate-100 p-4 sm:p-5 border border-slate-800 shadow-inner overflow-x-auto space-y-2">
              <div class="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                <span class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                  <span class="ml-2">{{ editorFileName() }}</span>
                </span>
                <span>Fill the Missing Tag</span>
              </div>
              <pre class="font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap"><code class="text-slate-300">{{ question.codeFillBefore }}</code><span class="inline-block px-2.5 py-0.5 rounded-lg font-bold border transition-all" [class.bg-amber-400]="currentSelectedIndex() !== -1" [class.text-slate-950]="currentSelectedIndex() !== -1" [class.border-amber-300]="currentSelectedIndex() !== -1" [class.bg-indigo-950]="currentSelectedIndex() === -1" [class.text-amber-300]="currentSelectedIndex() === -1" [class.border-amber-400]="currentSelectedIndex() === -1" [class.border-dashed]="currentSelectedIndex() === -1">{{ currentSelectedIndex() !== -1 ? question.options[currentSelectedIndex()] : '  [ ??? ]  ' }}</span><code class="text-slate-300">{{ question.codeFillAfter }}</code></pre>
            </div>
          }

          <!-- Standard Code Snippet Display if present (multiple-choice) -->
          @if (question.questionType !== 'code-fill' && question.questionType !== 'code-write' && question.codeSnippet) {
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

          <!-- Answer Selection Options (for multiple-choice and code-fill) -->
          @if (question.questionType !== 'code-write') {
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
                    [class.font-mono]="question.questionType === 'code-fill'"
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
                  class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer"
                >
                  Check Answer
                </button>
              </div>
            }
          }

        </div>
      }

      <!-- Incomplete warning banner if student clicks finish early -->
      @if (incompleteWarning()) {
        <div class="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <mat-icon class="text-rose-600 shrink-0">warning</mat-icon>
            <span>{{ incompleteWarning() }}</span>
          </div>
          <button
            type="button"
            (click)="incompleteWarning.set(null)"
            class="text-xs font-bold text-rose-700 hover:text-rose-900 px-2 py-1 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      }

      <!-- BOTTOM NAVIGATION CONTROLS -->
      <div class="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <!-- Previous Question Button -->
        <button
          type="button"
          (click)="onPrevClick()"
          [disabled]="quizService.currentIndex() === 0"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm border transition-all cursor-pointer"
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
            <span class="tabular-nums">{{ quizService.totalQuestionsCount() - quizService.answeredQuestionsCount() }} question(s) left to complete</span>
          } @else {
            <span class="text-emerald-700 font-bold flex items-center gap-1 justify-center">
              <mat-icon class="text-xs">task_alt</mat-icon> All questions completed! Ready to finish.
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
                Great job, {{ studentFirstName() }}! You have completed all {{ quizService.totalQuestionsCount() }} questions in {{ quizService.quizDetails().shortTitle }}.
                Ready to view your score and earn your certificate?
              </p>
            </div>

            <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-1 text-xs">
              <div class="flex justify-between text-indigo-900">
                <span class="font-medium">Challenge:</span>
                <span class="font-bold">{{ quizService.quizDetails().title }}</span>
              </div>
              <div class="flex justify-between text-indigo-900">
                <span class="font-medium">Total Questions:</span>
                <span class="font-bold tabular-nums">{{ quizService.totalQuestionsCount() }}</span>
              </div>
              <div class="flex justify-between text-indigo-900">
                <span class="font-medium">Completed:</span>
                <span class="font-bold tabular-nums">{{ quizService.answeredQuestionsCount() }}</span>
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
                class="w-full sm:w-1/2 py-3 px-4 rounded-2xl font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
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

  @ViewChild('codeEditor') codeEditorRef?: ElementRef<HTMLTextAreaElement>;

  readonly showHint = signal<boolean>(false);
  readonly incompleteWarning = signal<string | null>(null);
  readonly previewClickedUrl = signal<string | null>(null);
  readonly activeCodeTab = signal<'html' | 'css'>('html');

  readonly editorFileName = computed(() => {
    if (this.quizService.currentQuestion()?.codeWrite?.supportsExternalCss) {
      return 'index.html';
    }
    const id = this.quizService.selectedQuizId();
    if (id === 'quiz7') return 'html_styles_css.html';
    if (id === 'quiz6') return 'html_attributes.html';
    if (id === 'quiz5') return 'html_styles.html';
    if (id === 'quiz4') return 'html_links.html';
    if (id === 'quiz3') return 'html_images.html';
    return 'myfirstpage.html';
  });

  readonly studentFirstName = computed(() => {
    const fullName = this.quizService.student()?.fullName || 'Champion';
    return fullName.trim().split(/\s+/)[0];
  });

  readonly currentSelectedIndex = computed(() => {
    const idx = this.quizService.currentIndex();
    return this.quizService.userAnswers()[idx] ?? -1;
  });

  readonly currentCodeValue = computed(() => {
    const idx = this.quizService.currentIndex();
    return this.quizService.userCodeAnswers()[idx] ?? '';
  });

  readonly currentCssValue = computed(() => {
    const idx = this.quizService.currentIndex();
    return this.quizService.userCssAnswers()[idx] ?? '';
  });

  readonly currentCodeFeedback = computed(() => {
    const idx = this.quizService.currentIndex();
    return this.quizService.codeFeedback()[idx] ?? null;
  });

  readonly codeWritePreview = computed<BrowserPreview>(() => {
    return parseHtmlPreview(this.currentCodeValue(), this.currentCssValue());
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
    const q = this.quizService.questions()[questionIndex];
    if (!q) return false;
    if (q.questionType === 'code-write') {
      return !!this.quizService.codeMastered()[questionIndex] || !!this.quizService.questionSubmitted()[questionIndex];
    }
    return this.quizService.userAnswers()[questionIndex] !== undefined;
  }

  isOptionSelected(optionIndex: number): boolean {
    return this.currentSelectedIndex() === optionIndex;
  }

  getOptionLetter(index: number): string {
    return ['A', 'B', 'C', 'D'][index] || '';
  }

  onSelectAnswer(optionIndex: number): void {
    this.incompleteWarning.set(null);
    this.quizService.selectOption(optionIndex);
  }

  onCodeInput(event: Event): void {
    this.incompleteWarning.set(null);
    this.previewClickedUrl.set(null);
    const target = event.target as HTMLTextAreaElement;
    this.quizService.updateCodeAnswer(target.value);
  }

  onCssInput(event: Event): void {
    this.incompleteWarning.set(null);
    this.previewClickedUrl.set(null);
    const target = event.target as HTMLTextAreaElement;
    this.quizService.updateCssAnswer(target.value);
  }

  insertTagIntoEditor(tag: string): void {
    this.incompleteWarning.set(null);
    this.previewClickedUrl.set(null);
    const q = this.quizService.currentQuestion();
    const editingCss = !!q?.codeWrite?.supportsExternalCss && this.activeCodeTab() === 'css';
    const textarea = this.codeEditorRef?.nativeElement;
    const current = editingCss ? this.currentCssValue() : this.currentCodeValue();
    const isNewLineTag =
      editingCss ||
      tag.startsWith('<!') ||
      tag.startsWith('<html') ||
      tag.startsWith('<head') ||
      tag.startsWith('<style') ||
      tag.startsWith('<link') ||
      tag.startsWith('<body') ||
      tag.startsWith('<h1') ||
      tag.startsWith('<p') ||
      tag === '<img' ||
      tag === '<a' ||
      tag === '</style>' ||
      tag === '</head>' ||
      tag === '</body>' ||
      tag === '</html>';
    const isAttribute =
      !editingCss &&
      (tag.startsWith('src=') ||
        tag.startsWith('alt=') ||
        tag.startsWith('width=') ||
        tag.startsWith('height=') ||
        tag.startsWith('href=') ||
        tag.startsWith('rel=') ||
        tag.startsWith('style=') ||
        tag.startsWith('lang=') ||
        tag.startsWith('title='));

    const applyUpdate = (nextVal: string) => {
      if (editingCss) {
        this.quizService.updateCssAnswer(nextVal);
      } else {
        this.quizService.updateCodeAnswer(nextVal);
      }
    };

    if (textarea) {
      const start = textarea.selectionStart ?? current.length;
      const end = textarea.selectionEnd ?? current.length;
      const before = current.slice(0, start);
      const after = current.slice(end);
      let prefix = '';
      if (isAttribute && before.length > 0 && !before.endsWith(' ') && !before.endsWith('\n') && !before.endsWith('<')) {
        prefix = ' ';
      } else if (before.length > 0 && !before.endsWith('\n') && isNewLineTag && (editingCss || before.trim().endsWith('>'))) {
        prefix = '\n';
      }
      const updated = `${before}${prefix}${tag}${after}`;
      applyUpdate(updated);

      setTimeout(() => {
        textarea.focus();
        const cursorPos = start + prefix.length + tag.length;
        textarea.setSelectionRange(cursorPos, cursorPos);
      }, 0);
    } else {
      let prefix = '';
      if (isAttribute && current.length > 0 && !current.endsWith(' ')) {
        prefix = ' ';
      } else if (current.length > 0 && isNewLineTag) {
        prefix = '\n';
      }
      const updated = `${current}${prefix}${tag}`;
      applyUpdate(updated);
    }
  }

  resetStarterCode(): void {
    const q = this.quizService.currentQuestion();
    if (!q?.codeWrite) return;
    if (q.codeWrite.supportsExternalCss && this.activeCodeTab() === 'css') {
      this.quizService.updateCssAnswer(q.codeWrite.starterCss ?? '');
    } else {
      this.quizService.updateCodeAnswer(q.codeWrite.starterCode);
    }
  }

  toggleHint(): void {
    this.showHint.update((v) => !v);
  }

  onRunCodeCheck(): void {
    this.incompleteWarning.set(null);
    this.quizService.checkCodeAnswer();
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

  jumpTo(index: number): void {
    this.showHint.set(false);
    this.incompleteWarning.set(null);
    this.activeCodeTab.set('html');
    this.quizService.goToQuestion(index);
  }

  onPrevClick(): void {
    this.showHint.set(false);
    this.incompleteWarning.set(null);
    this.activeCodeTab.set('html');
    this.quizService.previousQuestion();
  }

  onNextClick(): void {
    const q = this.quizService.currentQuestion();
    if (q?.questionType === 'code-write' && !this.quizService.questionSubmitted()[this.quizService.currentIndex()]) {
      // Auto-check code if they typed something before moving on
      if (this.currentCodeValue().trim().length > 0 || this.currentCssValue().trim().length > 0) {
        this.quizService.checkCodeAnswer();
      }
    }
    this.showHint.set(false);
    this.incompleteWarning.set(null);
    this.activeCodeTab.set('html');
    this.quizService.nextQuestion();
  }

  onFinishClick(): void {
    // Auto-evaluate current code-write if typed and not yet checked
    const q = this.quizService.currentQuestion();
    const curIdx = this.quizService.currentIndex();
    if (q?.questionType === 'code-write' && !this.quizService.questionSubmitted()[curIdx] && this.currentCodeValue().trim().length > 0) {
      this.quizService.checkCodeAnswer();
    }

    if (!this.quizService.isAllAnswered()) {
      const remaining = this.quizService.totalQuestionsCount() - this.quizService.answeredQuestionsCount();
      this.incompleteWarning.set(`Please complete all ${this.quizService.totalQuestionsCount()} questions before finishing! You still have ${remaining} question(s) left.`);
      return;
    }
    this.quizService.requestSubmitConfirmation();
  }
}
