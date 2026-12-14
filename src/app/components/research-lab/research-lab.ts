import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { ResearchLabProgressRecord } from '../../models/auth.model';
import {
  RESEARCH_LAB_PROJECTS,
  ResearchLabProject,
  ResearchLabStep,
  getCombinedProjectHtml,
} from '../../data/research-lab.data';

type LabMode = 'guided' | 'memory' | 'customize';

interface CharFeedback {
  char: string;
  state: 'correct' | 'wrong' | 'pending' | 'cursor';
}

@Component({
  selector: 'app-research-lab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, DatePipe],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      @if (!activeProject()) {
        <!-- ROADMAP VIEW -->
        <section class="rounded-3xl bg-gradient-to-r from-indigo-700 via-violet-600 to-teal-600 p-6 sm:p-8 text-white shadow-xl">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="space-y-2 max-w-2xl">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-bold">
                <mat-icon class="text-sm text-amber-300">science</mat-icon>
                <span>YAB Research &amp; Solution Lab · 10 Progressive Projects</span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold font-heading">
                Discover Problems Around You &amp; Code Live Solutions
              </h1>
              <p class="text-xs sm:text-sm text-indigo-100 leading-relaxed">
                Pick a real-world problem below, type the HTML &amp; CSS step-by-step while watching your website come alive, test your memory without peeking, and customize it to make it yours!
              </p>
            </div>

            <div class="grid grid-cols-3 gap-3 shrink-0">
              <div class="bg-white/15 backdrop-blur rounded-2xl px-4 py-3 text-center">
                <div class="text-2xl font-extrabold font-heading">{{ completedProjectsCount() }}/10</div>
                <div class="text-[11px] font-semibold text-indigo-100">Built</div>
              </div>
              <div class="bg-white/15 backdrop-blur rounded-2xl px-4 py-3 text-center">
                <div class="text-2xl font-extrabold font-heading text-amber-300">{{ memoryStarsCount() }}/10</div>
                <div class="text-[11px] font-semibold text-indigo-100">Memory Stars</div>
              </div>
              <div class="bg-white/15 backdrop-blur rounded-2xl px-4 py-3 text-center">
                <div class="text-2xl font-extrabold font-heading">{{ totalStepsCompleted() }}/30</div>
                <div class="text-[11px] font-semibold text-indigo-100">Steps Typed</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Category Filters -->
        <div class="flex flex-wrap items-center gap-2">
          @for (cat of categories; track cat) {
            <button
              type="button"
              (click)="selectedCategory.set(cat)"
              class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all"
              [class.bg-indigo-600]="selectedCategory() === cat"
              [class.text-white]="selectedCategory() === cat"
              [class.shadow-sm]="selectedCategory() === cat"
              [class.bg-white]="selectedCategory() !== cat"
              [class.text-slate-600]="selectedCategory() !== cat"
              [class.border]="selectedCategory() !== cat"
              [class.border-slate-200]="selectedCategory() !== cat"
            >
              {{ cat }}
            </button>
          }
        </div>

        <!-- 10 Progressive Project Cards -->
        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          @for (proj of filteredProjects(); track proj.id) {
            @let prog = getProjectProgress(proj.id);
            @let doneSteps = prog?.completed_steps?.length ?? 0;
            @let unlockState = authService.getProjectUnlockState(proj.id, proj.order);
            <div
              class="bg-white rounded-3xl border p-6 shadow-sm transition-all flex flex-col justify-between gap-4"
              [class.border-slate-200]="unlockState.unlocked"
              [class.hover:border-indigo-300]="unlockState.unlocked"
              [class.hover:shadow-md]="unlockState.unlocked"
              [class.border-slate-200/80]="!unlockState.unlocked"
              [class.opacity-85]="!unlockState.unlocked"
            >
              <div class="space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-2.5">
                    <div
                      class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                      [class.bg-indigo-50]="unlockState.unlocked"
                      [class.text-indigo-600]="unlockState.unlocked"
                      [class.bg-slate-100]="!unlockState.unlocked"
                      [class.text-slate-400]="!unlockState.unlocked"
                    >
                      <mat-icon>{{ unlockState.unlocked ? proj.icon : 'lock' }}</mat-icon>
                    </div>
                    <div>
                      <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
                        Project {{ proj.order }} · {{ proj.category }}
                      </div>
                      <span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {{ proj.difficultyLabel }}
                      </span>
                    </div>
                  </div>
                  <div class="flex items-center gap-1">
                    @if (!unlockState.unlocked) {
                      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                        <mat-icon class="text-xs">lock_clock</mat-icon>
                        <span>{{ unlockState.countdownLabel || 'Locked' }}</span>
                      </span>
                    } @else {
                      @if (prog?.memory_mastered) {
                        <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold" title="Memory Recall Star earned!">
                          <mat-icon class="text-xs">star</mat-icon>
                          <span>Mem</span>
                        </span>
                      }
                      @if (prog?.project_completed) {
                        <mat-icon class="text-emerald-600 text-xl" title="Project Completed">check_circle</mat-icon>
                      }
                    }
                  </div>
                </div>

                <div>
                  <h2 class="text-base font-extrabold text-slate-900 font-heading leading-snug">{{ proj.title }}</h2>
                  <p class="text-xs text-slate-600 mt-1 leading-relaxed">{{ proj.problemStory }}</p>
                </div>

                <!-- Tags Memorized -->
                <div class="flex flex-wrap gap-1.5">
                  @for (tag of proj.tagsMastered; track tag) {
                    <code class="px-2 py-0.5 rounded-md bg-slate-100 text-indigo-700 text-[11px] font-mono font-semibold">{{ tag }}</code>
                  }
                </div>
              </div>

              <div class="space-y-3 pt-2 border-t border-slate-100">
                @if (unlockState.unlocked) {
                  <div class="space-y-1">
                    <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
                      <span>Build Progress</span>
                      <span class="text-indigo-700">{{ doneSteps }} / {{ proj.steps.length }} steps</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        class="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 transition-all"
                        [style.width.%]="(doneSteps / proj.steps.length) * 100"
                      ></div>
                    </div>
                  </div>

                  <button
                    type="button"
                    (click)="openProject(proj)"
                    class="w-full py-2.5 px-4 rounded-xl text-xs font-extrabold cursor-pointer transition-colors flex items-center justify-center gap-1.5 text-white"
                    [class.bg-emerald-600]="prog?.project_completed"
                    [class.hover:bg-emerald-700]="prog?.project_completed"
                    [class.bg-indigo-600]="!prog?.project_completed"
                    [class.hover:bg-indigo-700]="!prog?.project_completed"
                  >
                    <mat-icon class="text-base">{{ prog?.project_completed ? 'auto_fix_high' : 'keyboard' }}</mat-icon>
                    <span>{{ prog?.project_completed ? 'Customize & Review Solution' : (doneSteps > 0 ? 'Continue Building' : 'Start Building') }}</span>
                  </button>
                } @else {
                  <div class="rounded-xl bg-amber-50/80 border border-amber-200/80 p-3 text-xs text-amber-950 space-y-0.5">
                    @if (unlockState.unlockAt) {
                      <div class="font-extrabold flex items-center gap-1 text-amber-900">
                        <mat-icon class="text-sm">schedule</mat-icon>
                        <span>Unlocks {{ unlockState.unlockAt | date:'EEE, MMM d · h:mm a' }}</span>
                      </div>
                      <div class="text-[11px] text-amber-800">{{ unlockState.countdownLabel }} — focus on your unlocked project first!</div>
                    } @else {
                      <div class="font-bold text-slate-700">Waiting for Instructor Schedule</div>
                      <div class="text-[11px] text-slate-500">Your instructor will set your unlock day &amp; time for this project.</div>
                    }
                  </div>
                  <button
                    type="button"
                    disabled
                    class="w-full py-2.5 px-4 rounded-xl text-xs font-extrabold bg-slate-200 text-slate-500 cursor-not-allowed flex items-center justify-center gap-1.5"
                  >
                    <mat-icon class="text-base">lock</mat-icon>
                    <span>{{ unlockState.countdownLabel || 'Locked Until Scheduled' }}</span>
                  </button>
                }
              </div>
            </div>
          }
        </section>
      } @else {
        <!-- INTERACTIVE TYPING-TO-LIVE-PREVIEW STUDIO -->
        @let proj = activeProject()!;
        <div class="space-y-6">
          <!-- Top Studio Bar -->
          <div class="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <button
                type="button"
                (click)="closeProject()"
                class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer inline-flex items-center gap-1 shrink-0"
              >
                <mat-icon class="text-base">arrow_back</mat-icon>
                <span>All 10 Projects</span>
              </button>
              <div>
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
                  Project {{ proj.order }} · {{ proj.category }} · {{ proj.difficultyLabel }}
                </div>
                <h1 class="text-xl font-extrabold text-slate-900 font-heading">{{ proj.title }}</h1>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <!-- Junior vs Standard Toggle -->
              <div class="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  (click)="setJuniorMode(true)"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all"
                  [class.bg-white]="juniorMode()"
                  [class.text-indigo-700]="juniorMode()"
                  [class.shadow-sm]="juniorMode()"
                  [class.text-slate-600]="!juniorMode()"
                >
                  Junior (7–10)
                </button>
                <button
                  type="button"
                  (click)="setJuniorMode(false)"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all"
                  [class.bg-white]="!juniorMode()"
                  [class.text-indigo-700]="!juniorMode()"
                  [class.shadow-sm]="!juniorMode()"
                  [class.text-slate-600]="juniorMode()"
                >
                  Standard (11–17)
                </button>
              </div>

              <!-- Studio Mode Switcher -->
              <div class="inline-flex rounded-xl bg-indigo-50 p-1 border border-indigo-200/70">
                <button
                  type="button"
                  (click)="switchMode('guided')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all"
                  [class.bg-indigo-600]="labMode() === 'guided'"
                  [class.text-white]="labMode() === 'guided'"
                  [class.text-indigo-800]="labMode() !== 'guided'"
                >
                  1. Guided Typing
                </button>
                <button
                  type="button"
                  (click)="switchMode('memory')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all"
                  [class.bg-amber-500]="labMode() === 'memory'"
                  [class.text-white]="labMode() === 'memory'"
                  [class.text-indigo-800]="labMode() !== 'memory'"
                >
                  2. Memory Test
                </button>
                <button
                  type="button"
                  (click)="switchMode('customize')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all"
                  [class.bg-emerald-600]="labMode() === 'customize'"
                  [class.text-white]="labMode() === 'customize'"
                  [class.text-indigo-800]="labMode() !== 'customize'"
                >
                  3. Customize &amp; Save
                </button>
              </div>
            </div>
          </div>

          <!-- Stage 1: Research Prompt Strip -->
          <div class="bg-indigo-50/70 border border-indigo-200/80 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1 flex-1">
              <div class="text-xs font-extrabold text-indigo-900 flex items-center gap-1.5">
                <mat-icon class="text-base text-indigo-600">travel_explore</mat-icon>
                <span>Research Prompt: {{ proj.researchPrompt }}</span>
              </div>
              <div class="flex gap-2">
                <input
                  type="text"
                  [value]="researchNote()"
                  (input)="researchNote.set($any($event.target).value)"
                  placeholder="Write your 1-sentence observation from home, school, or your street..."
                  class="flex-1 px-3 py-2 rounded-xl border border-indigo-200 bg-white text-xs text-slate-800 focus:border-indigo-500"
                />
                <button
                  type="button"
                  (click)="saveResearchNote()"
                  class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  Save Note
                </button>
              </div>
            </div>
            <button
              type="button"
              (click)="showTargetPreview.set(!showTargetPreview())"
              class="px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-100 text-xs font-bold cursor-pointer whitespace-nowrap self-start md:self-center"
            >
              {{ showTargetPreview() ? 'Show My Live Build' : 'Peek Finished Goal' }}
            </button>
          </div>

          @if (statusBanner()) {
            <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-bold flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <mat-icon class="text-emerald-600">celebration</mat-icon>
                <span>{{ statusBanner() }}</span>
              </div>
              <button type="button" (click)="statusBanner.set(null)" class="text-emerald-700 cursor-pointer">
                <mat-icon class="text-base">close</mat-icon>
              </button>
            </div>
          }

          <!-- Split-Screen: Left Code Typer / Right Real-Time Live Preview -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <!-- LEFT PANEL -->
            <div class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              @if (labMode() === 'guided') {
                <!-- Step Selector Tabs -->
                <div class="flex flex-wrap items-center gap-2">
                  @for (s of proj.steps; track s.stepNumber) {
                    @let isDone = isStepCompleted(s.stepNumber);
                    <button
                      type="button"
                      (click)="selectStep(s.stepNumber)"
                      class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1 transition-all"
                      [class.bg-indigo-600]="activeStepNumber() === s.stepNumber"
                      [class.text-white]="activeStepNumber() === s.stepNumber"
                      [class.bg-emerald-50]="activeStepNumber() !== s.stepNumber && isDone"
                      [class.text-emerald-800]="activeStepNumber() !== s.stepNumber && isDone"
                      [class.bg-slate-100]="activeStepNumber() !== s.stepNumber && !isDone"
                      [class.text-slate-600]="activeStepNumber() !== s.stepNumber && !isDone"
                    >
                      @if (isDone) {
                        <mat-icon class="text-sm">check_circle</mat-icon>
                      }
                      <span>Step {{ s.stepNumber }}</span>
                    </button>
                  }
                </div>

                @if (activeStep(); as step) {
                  <div class="space-y-1">
                    <h2 class="text-base font-extrabold text-slate-900 font-heading">
                      Step {{ step.stepNumber }}: {{ step.title }}
                    </h2>
                    <p class="text-xs text-slate-600">{{ step.instruction }}</p>
                  </div>

                  <!-- Live WPM & Accuracy -->
                  <div class="flex flex-wrap items-center gap-3 text-xs">
                    <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-extrabold">
                      Speed: {{ currentWpm() }} WPM
                    </span>
                    <span class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-extrabold">
                      Accuracy: {{ currentAccuracy() }}%
                    </span>
                    <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-bold">
                      Progress: {{ typedCode().length }} / {{ targetStepCode().length }} chars
                    </span>
                  </div>

                  <!-- Guided Character Overlay -->
                  <div class="rounded-2xl bg-slate-900 p-4 font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-all select-none border border-slate-700 overflow-x-auto">
                    @for (item of charFeedbackList(); track $index) {
                      <span
                        [class.text-emerald-400]="item.state === 'correct'"
                        [class.bg-rose-500]="item.state === 'wrong'"
                        [class.text-white]="item.state === 'wrong'"
                        [class.bg-amber-400]="item.state === 'cursor'"
                        [class.text-slate-900]="item.state === 'cursor'"
                        [class.text-slate-400]="item.state === 'pending'"
                      >{{ item.char }}</span>
                    }
                  </div>

                  <!-- Typing Textarea -->
                  <textarea
                    rows="7"
                    [value]="typedCode()"
                    (input)="onGuidedType($any($event.target).value)"
                    spellcheck="false"
                    placeholder="Start typing the exact HTML & CSS shown above — watch the live website build on the right!"
                    class="w-full rounded-2xl border-2 border-indigo-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 p-4 font-mono text-xs sm:text-sm text-slate-900 bg-slate-50"
                  ></textarea>

                  <!-- Helpful Tip -->
                  <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
                    <mat-icon class="text-amber-600 text-base shrink-0 mt-0.5">lightbulb</mat-icon>
                    <span><strong>Code Tip:</strong> {{ step.tip }}</span>
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      (click)="resetStepTyping()"
                      class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Clear &amp; Retry
                    </button>
                    <button
                      type="button"
                      (click)="completeCurrentStep()"
                      [disabled]="!canCompleteStep()"
                      class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs sm:text-sm font-extrabold cursor-pointer transition-colors"
                    >
                      <mat-icon class="text-base">check_circle</mat-icon>
                      <span>{{ activeStepNumber() < proj.steps.length ? 'Save Step & Next →' : 'Complete Project!' }}</span>
                    </button>
                  </div>
                }
              } @else if (labMode() === 'memory') {
                <!-- MEMORY RECALL MODE (NO PEEK!) -->
                @if (activeStep(); as step) {
                  <div class="space-y-2">
                    <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">
                      <mat-icon class="text-sm">psychology</mat-icon>
                      <span>No-Peek Memory Recall Challenge · Step {{ step.stepNumber }}</span>
                    </div>
                    <h2 class="text-base font-extrabold text-slate-900 font-heading">{{ step.memoryGoal }}</h2>
                    <p class="text-xs text-slate-600">
                      Type the HTML/CSS from memory without looking at the ghost code! Pass to earn a Gold Memory Star for this project.
                    </p>
                  </div>

                  <div class="flex flex-wrap gap-1.5">
                    @for (s of proj.steps; track s.stepNumber) {
                      <button
                        type="button"
                        (click)="selectStep(s.stepNumber)"
                        class="px-3 py-1 rounded-lg text-xs font-bold cursor-pointer"
                        [class.bg-amber-500]="activeStepNumber() === s.stepNumber"
                        [class.text-white]="activeStepNumber() === s.stepNumber"
                        [class.bg-slate-100]="activeStepNumber() !== s.stepNumber"
                        [class.text-slate-600]="activeStepNumber() !== s.stepNumber"
                      >
                        Step {{ s.stepNumber }} Challenge
                      </button>
                    }
                  </div>

                  <textarea
                    rows="8"
                    [value]="memoryCode()"
                    (input)="memoryCode.set($any($event.target).value)"
                    spellcheck="false"
                    placeholder="Write your code from memory here..."
                    class="w-full rounded-2xl border-2 border-amber-300 focus:border-amber-500 p-4 font-mono text-xs sm:text-sm text-slate-900 bg-amber-50/30"
                  ></textarea>

                  @if (memoryFeedback(); as fb) {
                    <div
                      class="p-3 rounded-xl text-xs font-bold flex items-center gap-2"
                      [class.bg-emerald-50]="fb.passed"
                      [class.text-emerald-800]="fb.passed"
                      [class.border]="true"
                      [class.border-emerald-200]="fb.passed"
                      [class.bg-rose-50]="!fb.passed"
                      [class.text-rose-800]="!fb.passed"
                      [class.border-rose-200]="!fb.passed"
                    >
                      <mat-icon class="text-base">{{ fb.passed ? 'star' : 'tips_and_updates' }}</mat-icon>
                      <span>{{ fb.message }}</span>
                    </div>
                  }

                  <button
                    type="button"
                    (click)="checkMemoryRecall()"
                    class="w-full py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-extrabold cursor-pointer flex items-center justify-center gap-2"
                  >
                    <mat-icon>star</mat-icon>
                    <span>Check My Memory</span>
                  </button>
                }
              } @else {
                <!-- CUSTOMIZE & SAVE MY SOLUTION -->
                <div class="space-y-1">
                  <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                    <mat-icon class="text-sm">auto_fix_high</mat-icon>
                    <span>Customize Your Live Solution</span>
                  </div>
                  <h2 class="text-base font-extrabold text-slate-900 font-heading">Make This Webpage 100% Yours!</h2>
                  <p class="text-xs text-slate-600">
                    Change the headings, colors, school name, or items below and click <strong>Save My Website</strong> so your instructor can showcase it in class!
                  </p>
                </div>

                <textarea
                  rows="13"
                  [value]="customHtml()"
                  (input)="customHtml.set($any($event.target).value)"
                  spellcheck="false"
                  class="w-full rounded-2xl border-2 border-emerald-200 focus:border-emerald-600 p-4 font-mono text-xs text-slate-900 bg-slate-50"
                ></textarea>

                <div class="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    (click)="resetCustomHtml()"
                    class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Reset Template
                  </button>
                  <button
                    type="button"
                    (click)="saveCustomSolution()"
                    [disabled]="saving()"
                    class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    <mat-icon class="text-base">cloud_upload</mat-icon>
                    <span>{{ saving() ? 'Saving...' : 'Save My Website' }}</span>
                  </button>
                </div>
              }
            </div>

            <!-- RIGHT PANEL: REAL-TIME LIVE BROWSER PREVIEW -->
            <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden sticky top-20">
              <div class="bg-slate-900 px-4 py-3 flex items-center justify-between gap-2 text-white">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  <span class="text-xs font-mono text-slate-300 ml-2">
                    {{ showTargetPreview() ? 'goal-preview.html (Finished Example)' : 'my-live-solution.html' }}
                  </span>
                </div>
                <span class="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold uppercase">
                  Live Preview
                </span>
              </div>
              <iframe
                title="Live HTML Solution Preview"
                sandbox=""
                [attr.srcdoc]="livePreviewHtml()"
                class="w-full h-[520px] bg-white border-0"
              ></iframe>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ResearchLabComponent implements OnInit {
  readonly authService = inject(SupabaseAuthService);
  private readonly sanitizer = inject(DomSanitizer);

  ngOnInit(): void {
    void this.authService.fetchMyResearchLabUnlocks();
  }

  readonly projects = RESEARCH_LAB_PROJECTS;
  readonly categories: ('All' | ResearchLabProject['category'])[] = [
    'All',
    'School',
    'Home',
    'Community',
    'Culture',
    'Capstone',
  ];

  readonly selectedCategory = signal<'All' | ResearchLabProject['category']>('All');
  readonly activeProject = signal<ResearchLabProject | null>(null);
  readonly activeStepNumber = signal<number>(1);
  readonly juniorMode = signal<boolean>(false);
  readonly labMode = signal<LabMode>('guided');
  readonly showTargetPreview = signal<boolean>(false);

  readonly typedCode = signal<string>('');
  readonly typingStartedAt = signal<number | null>(null);
  readonly memoryCode = signal<string>('');
  readonly memoryFeedback = signal<{ passed: boolean; message: string } | null>(null);
  readonly customHtml = signal<string>('');
  readonly researchNote = signal<string>('');
  readonly statusBanner = signal<string | null>(null);
  readonly saving = signal<boolean>(false);

  readonly filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return this.projects;
    return this.projects.filter((p) => p.category === cat);
  });

  readonly completedProjectsCount = computed(
    () => this.authService.myResearchLabProgress().filter((p) => p.project_completed).length,
  );

  readonly memoryStarsCount = computed(
    () => this.authService.myResearchLabProgress().filter((p) => p.memory_mastered).length,
  );

  readonly totalStepsCompleted = computed(() =>
    this.authService
      .myResearchLabProgress()
      .reduce((sum, p) => sum + (Array.isArray(p.completed_steps) ? p.completed_steps.length : 0), 0),
  );

  readonly activeStep = computed<ResearchLabStep | null>(() => {
    const proj = this.activeProject();
    if (!proj) return null;
    return proj.steps.find((s) => s.stepNumber === this.activeStepNumber()) ?? proj.steps[0] ?? null;
  });

  readonly targetStepCode = computed<string>(() => {
    const step = this.activeStep();
    if (!step) return '';
    return this.juniorMode() ? step.juniorCode : step.standardCode;
  });

  readonly charFeedbackList = computed<CharFeedback[]>(() => {
    const target = this.targetStepCode();
    const typed = this.typedCode();
    const list: CharFeedback[] = [];
    for (let i = 0; i < target.length; i++) {
      if (i < typed.length) {
        list.push({
          char: target[i],
          state: typed[i] === target[i] ? 'correct' : 'wrong',
        });
      } else if (i === typed.length) {
        list.push({ char: target[i], state: 'cursor' });
      } else {
        list.push({ char: target[i], state: 'pending' });
      }
    }
    return list;
  });

  readonly currentAccuracy = computed<number>(() => {
    const target = this.targetStepCode();
    const typed = this.typedCode();
    if (typed.length === 0) return 100;
    let matches = 0;
    const len = Math.min(typed.length, target.length);
    for (let i = 0; i < len; i++) {
      if (typed[i] === target[i]) matches++;
    }
    return Math.round((matches / typed.length) * 100);
  });

  readonly currentWpm = computed<number>(() => {
    const start = this.typingStartedAt();
    const typed = this.typedCode();
    if (!start || typed.length < 5) return 0;
    const minutes = Math.max((Date.now() - start) / 60000, 0.05);
    return Math.round(typed.length / 5 / minutes);
  });

  readonly canCompleteStep = computed<boolean>(() => {
    const target = this.targetStepCode();
    const typed = this.typedCode();
    if (!target) return false;
    return typed.length >= Math.floor(target.length * 0.85) && this.currentAccuracy() >= 80;
  });

  readonly livePreviewHtml = computed<SafeHtml>(() => {
    const proj = this.activeProject();
    if (!proj) return '';

    let rawHtml = '';
    if (this.showTargetPreview()) {
      rawHtml = getCombinedProjectHtml(proj, this.juniorMode());
    } else if (this.labMode() === 'customize') {
      rawHtml = this.customHtml();
    } else if (this.labMode() === 'memory') {
      const priorSteps = proj.steps
        .filter((s) => s.stepNumber < this.activeStepNumber())
        .map((s) => (this.juniorMode() ? s.juniorCode : s.standardCode))
        .join('\n');
      rawHtml = `${priorSteps}\n${this.memoryCode()}`;
    } else {
      const priorSteps = proj.steps
        .filter((s) => s.stepNumber < this.activeStepNumber())
        .map((s) => (this.juniorMode() ? s.juniorCode : s.standardCode))
        .join('\n');
      rawHtml = `${priorSteps}\n${this.typedCode()}`;
    }

    return this.sanitizer.bypassSecurityTrustHtml(rawHtml);
  });

  getProjectProgress(projectId: string): ResearchLabProgressRecord | null {
    return this.authService.myResearchLabProgress().find((p) => p.project_id === projectId) ?? null;
  }

  isStepCompleted(stepNumber: number): boolean {
    const proj = this.activeProject();
    if (!proj) return false;
    const prog = this.getProjectProgress(proj.id);
    return !!prog?.completed_steps?.includes(stepNumber);
  }

  openProject(project: ResearchLabProject): void {
    if (!this.authService.getProjectUnlockState(project.id, project.order).unlocked) {
      return;
    }
    const age = this.authService.profile()?.age;
    this.juniorMode.set(age !== null && age !== undefined && age <= 10);
    this.activeProject.set(project);
    this.showTargetPreview.set(false);
    this.statusBanner.set(null);
    this.memoryFeedback.set(null);

    const prog = this.getProjectProgress(project.id);
    this.researchNote.set(prog?.research_note ?? '');
    this.customHtml.set(prog?.custom_html || getCombinedProjectHtml(project, this.juniorMode()));

    if (prog?.project_completed) {
      this.labMode.set('customize');
      this.activeStepNumber.set(1);
    } else {
      this.labMode.set('guided');
      const nextIncomplete =
        project.steps.find((s) => !prog?.completed_steps?.includes(s.stepNumber))?.stepNumber ?? 1;
      this.activeStepNumber.set(nextIncomplete);
    }
    this.resetStepTyping();
  }

  closeProject(): void {
    this.activeProject.set(null);
    this.statusBanner.set(null);
  }

  setJuniorMode(isJunior: boolean): void {
    this.juniorMode.set(isJunior);
    this.resetStepTyping();
  }

  switchMode(mode: LabMode): void {
    this.labMode.set(mode);
    this.showTargetPreview.set(false);
    this.memoryFeedback.set(null);
    const proj = this.activeProject();
    if (mode === 'customize' && proj && !this.customHtml().trim()) {
      this.customHtml.set(getCombinedProjectHtml(proj, this.juniorMode()));
    }
  }

  selectStep(stepNumber: number): void {
    this.activeStepNumber.set(stepNumber);
    this.memoryCode.set('');
    this.memoryFeedback.set(null);
    this.resetStepTyping();
  }

  resetStepTyping(): void {
    this.typedCode.set('');
    this.typingStartedAt.set(null);
  }

  onGuidedType(value: string): void {
    if (!this.typingStartedAt() && value.length > 0) {
      this.typingStartedAt.set(Date.now());
    }
    this.typedCode.set(value);
  }

  async completeCurrentStep(): Promise<void> {
    const proj = this.activeProject();
    if (!proj || !this.canCompleteStep()) return;

    const existing = this.getProjectProgress(proj.id);
    const stepNum = this.activeStepNumber();
    const nextSteps = Array.from(new Set([...(existing?.completed_steps ?? []), stepNum])).sort(
      (a, b) => a - b,
    );
    const allDone = nextSteps.length >= proj.steps.length;
    const bestWpm = Math.max(existing?.best_wpm ?? 0, this.currentWpm());
    const bestAccuracy = Math.max(existing?.best_accuracy ?? 0, this.currentAccuracy());

    await this.authService.upsertResearchLabProgress(proj.id, {
      completedSteps: nextSteps,
      memoryMastered: existing?.memory_mastered ?? false,
      projectCompleted: allDone || (existing?.project_completed ?? false),
      bestWpm,
      bestAccuracy,
      researchNote: this.researchNote().trim() || existing?.research_note || null,
      customHtml: existing?.custom_html || getCombinedProjectHtml(proj, this.juniorMode()),
    });

    if (stepNum < proj.steps.length) {
      this.statusBanner.set(`Step ${stepNum} mastered at ${this.currentAccuracy()}% accuracy! Moving to Step ${stepNum + 1}.`);
      this.selectStep(stepNum + 1);
    } else {
      this.statusBanner.set(`Awesome job! You built "${proj.title}"! Try Memory Test or Customize your website!`);
      this.customHtml.set(existing?.custom_html || getCombinedProjectHtml(proj, this.juniorMode()));
      this.labMode.set('customize');
    }
  }

  async checkMemoryRecall(): Promise<void> {
    const proj = this.activeProject();
    const step = this.activeStep();
    if (!proj || !step) return;

    const normalized = this.memoryCode().replace(/\s+/g, ' ').replace(/'/g, '"').toLowerCase();
    const missing = step.memoryRequiredTokens.filter((tok) => !normalized.includes(tok.toLowerCase()));

    if (missing.length > 0) {
      this.memoryFeedback.set({
        passed: false,
        message: `Almost there! Your code is still missing: ${missing.join(', ')}`,
      });
      return;
    }

    this.memoryFeedback.set({
      passed: true,
      message: 'GOLD MEMORY STAR EARNED! You wrote real HTML/CSS from memory!',
    });

    const existing = this.getProjectProgress(proj.id);
    await this.authService.upsertResearchLabProgress(proj.id, {
      completedSteps: existing?.completed_steps ?? [],
      memoryMastered: true,
      projectCompleted: existing?.project_completed ?? false,
      bestWpm: existing?.best_wpm ?? 0,
      bestAccuracy: existing?.best_accuracy ?? 0,
      researchNote: this.researchNote().trim() || existing?.research_note || null,
      customHtml: existing?.custom_html ?? null,
    });
  }

  async saveResearchNote(): Promise<void> {
    const proj = this.activeProject();
    if (!proj) return;
    const existing = this.getProjectProgress(proj.id);
    await this.authService.upsertResearchLabProgress(proj.id, {
      completedSteps: existing?.completed_steps ?? [],
      memoryMastered: existing?.memory_mastered ?? false,
      projectCompleted: existing?.project_completed ?? false,
      bestWpm: existing?.best_wpm ?? 0,
      bestAccuracy: existing?.best_accuracy ?? 0,
      researchNote: this.researchNote().trim() || null,
      customHtml: existing?.custom_html ?? null,
    });
    this.statusBanner.set('Your research observation has been saved!');
  }

  resetCustomHtml(): void {
    const proj = this.activeProject();
    if (!proj) return;
    this.customHtml.set(getCombinedProjectHtml(proj, this.juniorMode()));
  }

  async saveCustomSolution(): Promise<void> {
    const proj = this.activeProject();
    if (!proj) return;
    this.saving.set(true);
    try {
      const existing = this.getProjectProgress(proj.id);
      const res = await this.authService.upsertResearchLabProgress(proj.id, {
        completedSteps: existing?.completed_steps ?? [1, 2, 3],
        memoryMastered: existing?.memory_mastered ?? false,
        projectCompleted: true,
        bestWpm: existing?.best_wpm ?? 0,
        bestAccuracy: existing?.best_accuracy ?? 100,
        researchNote: this.researchNote().trim() || existing?.research_note || null,
        customHtml: this.customHtml(),
      });
      if (!res.error) {
        this.statusBanner.set('Your custom solution webpage is saved to the cloud! Your instructor can now preview it in Admin Portal.');
      }
    } finally {
      this.saving.set(false);
    }
  }
}
