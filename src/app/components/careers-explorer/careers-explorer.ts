import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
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
import { CODING_CAREERS, LOCAL_WEB_PROBLEMS } from '../../data/careers-problems.data';
import {
  CareerInterestCategory,
  CodingCareerTrack,
  CustomNeighborhoodProblem,
  LocalWebProblem
} from '../../models/quiz.model';
import { PortfolioDocumentPreview, parsePortfolioDocument } from '../../utils/html-preview';
import { PortfolioNodeViewComponent } from '../project-portfolio/portfolio-node-view';

interface CharGuideToken {
  char: string;
  isNewline: boolean;
  state: 'correct' | 'wrong' | 'current' | 'pending';
}

interface TypingCompletionState {
  wpm: number;
  accuracy: number;
  mastered: boolean;
}

type ExplorerTab = 'careers' | 'problems';
type CareerFilter = 'all' | CareerInterestCategory;
type BuilderSubMode = 'blueprint' | 'typing';
type AgeTrackMode = 'junior' | 'full';

@Component({
  selector: 'app-careers-explorer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, PortfolioNodeViewComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">

      <!-- TOP STUDIO HEADER -->
      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="text-xs font-bold text-indigo-700 flex flex-wrap items-center gap-1.5">
              <span>Future Builders Studio</span>
              <span>·</span>
              <span>Careers &amp; Local Solutions</span>
              <span>·</span>
              <span class="tabular-nums text-emerald-700">
                Careers: {{ quizService.careersExplorerProgress().careersDone }}/{{ quizService.careersExplorerProgress().careersTotal }}
              </span>
              <span>·</span>
              <span class="tabular-nums text-amber-700">
                PH &amp; NG Solutions: {{ quizService.careersExplorerProgress().problemsDone }}/{{ quizService.careersExplorerProgress().problemsTotal }}
              </span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading tracking-tight">
              Careers in Coding &amp; Port Harcourt Problem-Solver
            </h1>
            <p class="text-xs sm:text-sm text-slate-600 max-w-3xl">
              Discover exciting careers you can grow into with web coding, then tackle real, everyday challenges in <strong>Port Harcourt</strong> and across <strong>Nigeria</strong> by building and typing working HTML webpages!
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              (click)="quizService.openProject1()"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="text-base text-amber-700">web</mat-icon>
              <span>Project 1: Portfolio</span>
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

        <!-- Primary Explorer Mode Switch -->
        <div class="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200/80">
          <button
            type="button"
            (click)="activeTab.set('careers')"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            [class.bg-white]="activeTab() === 'careers'"
            [class.text-indigo-950]="activeTab() === 'careers'"
            [class.shadow-sm]="activeTab() === 'careers'"
            [class.text-slate-600]="activeTab() !== 'careers'"
          >
            <mat-icon class="text-base">work</mat-icon>
            <span>1. Careers in Coding (6 Paths)</span>
          </button>
          <button
            type="button"
            (click)="activeTab.set('problems')"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            [class.bg-white]="activeTab() === 'problems'"
            [class.text-indigo-950]="activeTab() === 'problems'"
            [class.shadow-sm]="activeTab() === 'problems'"
            [class.text-slate-600]="activeTab() !== 'problems'"
          >
            <mat-icon class="text-base">location_on</mat-icon>
            <span>2. Port Harcourt &amp; Nigeria Problem-to-HTML Studio</span>
          </button>
        </div>
      </div>

      <!-- ===================================================================== -->
      <!-- TAB 1: CAREERS IN CODING                                              -->
      <!-- ===================================================================== -->
      @if (activeTab() === 'careers') {
        <div class="space-y-6">

          <!-- Interest Filter Bar -->
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <button
                type="button"
                (click)="setCareerFilter('all')"
                class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                [class.bg-indigo-600]="careerFilter() === 'all'"
                [class.text-white]="careerFilter() === 'all'"
                [class.text-slate-600]="careerFilter() !== 'all'"
              >
                All Tracks (6)
              </button>
              <button
                type="button"
                (click)="setCareerFilter('design')"
                class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                [class.bg-indigo-600]="careerFilter() === 'design'"
                [class.text-white]="careerFilter() === 'design'"
                [class.text-slate-600]="careerFilter() !== 'design'"
              >
                Design &amp; Visuals
              </button>
              <button
                type="button"
                (click)="setCareerFilter('community')"
                class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                [class.bg-indigo-600]="careerFilter() === 'community'"
                [class.text-white]="careerFilter() === 'community'"
                [class.text-slate-600]="careerFilter() !== 'community'"
              >
                Community Builder
              </button>
              <button
                type="button"
                (click)="setCareerFilter('engineering')"
                class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                [class.bg-indigo-600]="careerFilter() === 'engineering'"
                [class.text-white]="careerFilter() === 'engineering'"
                [class.text-slate-600]="careerFilter() !== 'engineering'"
              >
                Logic &amp; Engineering
              </button>
            </div>

            <button
              type="button"
              (click)="activeTab.set('problems')"
              class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
            >
              <span>Ready to solve a Port Harcourt problem?</span>
              <mat-icon class="text-base">arrow_forward</mat-icon>
            </button>
          </div>

          <!-- 6 Career Cards Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            @for (career of filteredCareers(); track career.id) {
              @let isSelected = selectedCareer().id === career.id;
              @let explored = isCareerExplored(career.id);
              <button
                type="button"
                (click)="selectCareer(career)"
                class="p-5 rounded-3xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between space-y-3"
                [class.border-indigo-600]="isSelected"
                [class.bg-indigo-50/60]="isSelected"
                [class.shadow-sm]="isSelected"
                [class.border-slate-200]="!isSelected"
                [class.bg-white]="!isSelected"
              >
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between text-xs font-bold">
                    <span class="inline-flex items-center gap-1.5 text-indigo-700">
                      <mat-icon class="text-base">{{ career.icon }}</mat-icon>
                      <span>{{ career.categoryLabel }}</span>
                    </span>
                    @if (explored) {
                      <span class="inline-flex items-center gap-1 text-emerald-700">
                        <mat-icon class="text-sm">verified</mat-icon>
                        <span>Explored</span>
                      </span>
                    }
                  </div>
                  <h2 class="text-lg font-extrabold text-slate-900 font-heading">
                    {{ career.title }}
                  </h2>
                  <p class="text-xs text-slate-600 leading-relaxed">
                    {{ career.tagline }}
                  </p>
                </div>

                <div class="pt-2 border-t border-slate-100 text-xs font-bold text-indigo-700 flex items-center justify-between">
                  <span>Inspect Career Details</span>
                  <mat-icon class="text-sm">arrow_forward</mat-icon>
                </div>
              </button>
            }
          </div>

          <!-- Selected Career Deep-Dive Panel -->
          @if (selectedCareer(); as career) {
            <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div class="lg:col-span-7 space-y-5">
                <div class="space-y-1.5">
                  <div class="text-xs font-bold text-indigo-700 flex items-center gap-1.5">
                    <mat-icon class="text-base">{{ career.icon }}</mat-icon>
                    <span>{{ career.categoryLabel }} · Coding Career Spotlight</span>
                  </div>
                  <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
                    {{ career.title }}
                  </h3>
                  <p class="text-sm text-slate-600 leading-relaxed">
                    {{ career.tagline }}
                  </p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <div class="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <mat-icon class="text-base text-indigo-600">construction</mat-icon>
                      <span>What You Actually Build</span>
                    </div>
                    <p class="text-xs text-slate-600 leading-relaxed">{{ career.whatYouBuild }}</p>
                  </div>

                  <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <div class="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <mat-icon class="text-base text-amber-600">schedule</mat-icon>
                      <span>A Day in the Life</span>
                    </div>
                    <p class="text-xs text-slate-600 leading-relaxed">{{ career.dayInLife }}</p>
                  </div>
                </div>

                <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                  <div class="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                    <mat-icon class="text-base text-emerald-600">check_circle</mat-icon>
                    <span>Skills You Already Practiced Here</span>
                  </div>
                  <p class="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                    {{ career.skillsAlreadyLearned }}
                  </p>
                  <div class="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      (click)="quizService.startQuizRegistration(career.practiceQuizId)"
                      class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors cursor-pointer"
                    >
                      <mat-icon class="text-sm">play_arrow</mat-icon>
                      <span>{{ career.practiceLabel }}</span>
                    </button>
                    <button
                      type="button"
                      (click)="activeTab.set('problems')"
                      class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-indigo-900 bg-white border border-indigo-200 hover:bg-indigo-50 transition-colors cursor-pointer"
                    >
                      <mat-icon class="text-sm">location_on</mat-icon>
                      <span>Apply This to Port Harcourt Problems</span>
                    </button>
                  </div>
                </div>

                <div class="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                  <span class="font-bold text-slate-700">Tools You Grow Into Next:</span>
                  @for (tool of career.toolsBeyondHtml; track tool; let last = $last) {
                    <span>{{ tool }}</span>
                    @if (!last) {
                      <span aria-hidden="true">·</span>
                    }
                  }
                </div>
              </div>

              <!-- Right Column: Career Mini-Prompt & Real Code Preview -->
              <div class="lg:col-span-5 space-y-4">
                <div class="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
                  <div class="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                    <mat-icon class="text-base text-amber-600">psychology</mat-icon>
                    <span>Try a Career Mini-Prompt</span>
                  </div>
                  <p class="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                    {{ career.miniChallengePrompt }}
                  </p>
                  <button
                    type="button"
                    (click)="showCareerHint.set(!showCareerHint())"
                    class="inline-flex items-center gap-1 text-xs font-bold text-amber-900 hover:underline cursor-pointer"
                  >
                    <mat-icon class="text-sm">{{ showCareerHint() ? 'visibility_off' : 'lightbulb' }}</mat-icon>
                    <span>{{ showCareerHint() ? 'Hide Answer Clue' : 'Show Answer Clue' }}</span>
                  </button>
                  @if (showCareerHint()) {
                    <p class="text-xs text-amber-950 bg-white/80 p-3 rounded-xl border border-amber-200 leading-relaxed">
                      {{ career.miniChallengeHint }}
                    </p>
                  }
                </div>

                <div class="rounded-2xl bg-slate-950 border border-slate-800 p-4 overflow-x-auto">
                  <div class="text-[11px] font-mono text-slate-400 pb-2 mb-2 border-b border-slate-800">
                    Real HTML Sample for {{ career.title }}
                  </div>
                  <pre class="font-mono text-xs text-emerald-300 leading-relaxed"><code>{{ career.sampleSnippet }}</code></pre>
                </div>

                <!-- Live Mini Preview of the Career Snippet -->
                <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div class="text-[11px] font-mono text-slate-500">Live Browser Output</div>
                  <app-portfolio-node-view [nodes]="careerSnippetPreview().nodes" />
                </div>
              </div>
            </div>
          }
        </div>
      }

      <!-- ===================================================================== -->
      <!-- TAB 2: PORT HARCOURT & NIGERIA PROBLEM-TO-HTML STUDIO                 -->
      <!-- ===================================================================== -->
      @if (activeTab() === 'problems') {
        <div class="space-y-6">

          <!-- Problem Picker Strip (6 Port Harcourt / Nigeria Issues + Custom Builder) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            @for (prob of problems; track prob.id) {
              @let selected = !isCustomMode() && selectedProblem().id === prob.id;
              @let solved = isProblemSolved(prob.id);
              <button
                type="button"
                (click)="selectProblem(prob)"
                class="p-4 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1.5"
                [class.border-indigo-600]="selected"
                [class.bg-indigo-50/70]="selected"
                [class.shadow-sm]="selected"
                [class.border-emerald-300]="!selected && solved"
                [class.bg-emerald-50/40]="!selected && solved"
                [class.border-slate-200]="!selected && !solved"
                [class.bg-white]="!selected && !solved"
              >
                <div class="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span class="inline-flex items-center gap-1 text-indigo-700 truncate">
                    <mat-icon class="text-sm shrink-0">{{ prob.icon }}</mat-icon>
                    <span class="truncate">{{ prob.locationFocus }}</span>
                  </span>
                  @if (solved) {
                    <mat-icon class="text-sm text-emerald-600 shrink-0">verified</mat-icon>
                  }
                </div>
                <div class="text-xs sm:text-sm font-extrabold text-slate-900 font-heading leading-snug">
                  {{ prob.title }}
                </div>
              </button>
            }

            <!-- 7th Card: Write Your Own Neighborhood Problem -->
            <button
              type="button"
              (click)="openCustomProblemMode()"
              class="p-4 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1.5"
              [class.border-amber-500]="isCustomMode()"
              [class.bg-amber-50]="isCustomMode()"
              [class.shadow-sm]="isCustomMode()"
              [class.border-dashed]="!isCustomMode()"
              [class.border-slate-300]="!isCustomMode()"
              [class.bg-white]="!isCustomMode()"
            >
              <div class="flex items-center gap-1 text-[11px] font-bold text-amber-800">
                <mat-icon class="text-sm">add_circle_outline</mat-icon>
                <span>Your Street Idea</span>
              </div>
              <div class="text-xs sm:text-sm font-extrabold text-slate-900 font-heading leading-snug">
                Write Your Own Neighborhood Problem
              </div>
            </button>
          </div>

          <!-- CUSTOM NEIGHBORHOOD PROBLEM BUILDER -->
          @if (isCustomMode()) {
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div class="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-4">
                <div class="space-y-1">
                  <div class="text-xs font-bold text-amber-800">Community Innovator Remix</div>
                  <h2 class="text-xl font-extrabold text-slate-900 font-heading">
                    Design a Solution for Your Neighborhood
                  </h2>
                  <p class="text-xs text-slate-600">
                    Spot an everyday challenge around your street, school, or estate in Port Harcourt or anywhere in Nigeria and generate a working HTML5 solution page!
                  </p>
                </div>

                <div class="space-y-3">
                  <div>
                    <label for="customArea" class="block text-xs font-bold text-slate-700 mb-1">Neighborhood / City</label>
                    <input
                      id="customArea"
                      type="text"
                      [value]="customDraft().neighborhood"
                      (input)="updateCustomField('neighborhood', $event)"
                      placeholder="e.g., Choba, Port Harcourt"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label for="customTitle" class="block text-xs font-bold text-slate-700 mb-1">Webpage Solution Title (&lt;h1&gt;)</label>
                    <input
                      id="customTitle"
                      type="text"
                      [value]="customDraft().problemTitle"
                      (input)="updateCustomField('problemTitle', $event)"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label for="customWho" class="block text-xs font-bold text-slate-700 mb-1">Who Does This Help? (&lt;p&gt;)</label>
                    <input
                      id="customWho"
                      type="text"
                      [value]="customDraft().whoItHelps"
                      (input)="updateCustomField('whoItHelps', $event)"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label for="customTip" class="block text-xs font-bold text-slate-700 mb-1">How Your Webpage Helps (&lt;p&gt;)</label>
                    <textarea
                      id="customTip"
                      rows="3"
                      [value]="customDraft().tipLine"
                      (input)="updateCustomField('tipLine', $event)"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                    ></textarea>
                  </div>

                  <div class="space-y-1.5">
                    <div class="text-xs font-bold text-slate-700">Header Color Theme</div>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      @for (theme of customThemes; track theme.id) {
                        <button
                          type="button"
                          (click)="updateCustomTheme(theme.id)"
                          class="px-3 py-2 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer"
                          [class.border-slate-900]="customDraft().themeId === theme.id"
                          [class.bg-slate-900]="customDraft().themeId === theme.id"
                          [class.text-white]="customDraft().themeId === theme.id"
                          [class.border-slate-200]="customDraft().themeId !== theme.id"
                          [class.bg-white]="customDraft().themeId !== theme.id"
                          [class.text-slate-700]="customDraft().themeId !== theme.id"
                        >
                          {{ theme.label }}
                        </button>
                      }
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  (click)="downloadHtml(customHtmlCode(), 'my_neighborhood_solution.html')"
                  class="w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <mat-icon class="text-lg">download</mat-icon>
                  <span>Download my_neighborhood_solution.html</span>
                </button>
              </div>

              <div class="lg:col-span-7 space-y-5">
                <div class="rounded-3xl border-2 border-slate-200 bg-white overflow-hidden shadow-md">
                  <div class="px-4 py-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <mat-icon class="text-sm text-slate-500">public</mat-icon>
                      <span class="text-xs font-mono text-slate-600">my_neighborhood_solution.html · Live Preview</span>
                    </div>
                    <span class="text-[11px] font-semibold text-emerald-700">Saved Automatically</span>
                  </div>
                  <div
                    class="p-5"
                    [style.background-color]="customPreview().bodyStyle.backgroundColor || '#f8fafc'"
                    [style.font-family]="customPreview().bodyStyle.fontFamily || null"
                  >
                    <app-portfolio-node-view [nodes]="customPreview().nodes" />
                  </div>
                </div>

                <div class="rounded-3xl bg-slate-950 border border-slate-800 p-4 sm:p-5 overflow-x-auto max-h-[300px]">
                  <div class="text-[11px] font-mono text-slate-400 pb-2 mb-2 border-b border-slate-800">
                    Generated HTML5 Solution Code
                  </div>
                  <pre class="font-mono text-xs text-amber-200 leading-relaxed"><code>{{ customHtmlCode() }}</code></pre>
                </div>
              </div>
            </div>
          }

          <!-- SELECTED LOCAL PROBLEM: TWO-ZONE PROBLEM-TO-HTML BUILDER -->
          @if (!isCustomMode() && selectedProblem(); as prob) {
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

              <!-- LEFT ZONE (60%): PROBLEM STORY, BLUEPRINT PLANNER & GUIDED TYPING -->
              <div class="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-md space-y-5">

                <!-- Problem Context Banner -->
                <div class="space-y-3 pb-4 border-b border-slate-100">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-bold text-indigo-700 inline-flex items-center gap-1.5">
                      <mat-icon class="text-base">{{ prob.icon }}</mat-icon>
                      <span>{{ prob.locationFocus }}</span>
                    </span>
                    <div class="inline-flex items-center gap-1 p-1 bg-amber-50 rounded-xl border border-amber-200">
                      <button
                        type="button"
                        (click)="setAgeMode('junior')"
                        class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                        [class.bg-amber-400]="ageMode() === 'junior'"
                        [class.text-slate-950]="ageMode() === 'junior'"
                        [class.text-amber-900]="ageMode() !== 'junior'"
                      >
                        Ages 7–10 · Simple Tags
                      </button>
                      <button
                        type="button"
                        (click)="setAgeMode('full')"
                        class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                        [class.bg-slate-900]="ageMode() === 'full'"
                        [class.text-white]="ageMode() === 'full'"
                        [class.text-amber-900]="ageMode() !== 'full'"
                      >
                        Ages 11–17 · Full Styles
                      </button>
                    </div>
                  </div>

                  <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
                    {{ prob.title }}
                  </h2>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div class="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                      <div class="font-bold text-amber-900">The Relatable Problem</div>
                      <p class="text-slate-700 leading-relaxed">{{ prob.relatableStory }}</p>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                      <div class="font-bold text-emerald-900">How Web Development Solves It</div>
                      <p class="text-slate-700 leading-relaxed">{{ prob.webSolutionSummary }}</p>
                      <div class="text-[11px] font-semibold text-emerald-800 pt-0.5">
                        Helps: {{ prob.whoItHelps }}
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Neighborhood Name Customizer & Sub-Mode Toggle -->
                <div class="flex flex-wrap items-end justify-between gap-3">
                  <div class="flex-1 min-w-[200px]">
                    <label for="problemAreaInput" class="block text-xs font-bold text-slate-700 mb-1">
                      Customize Area / School Name in Your Webpage:
                    </label>
                    <input
                      id="problemAreaInput"
                      type="text"
                      [value]="neighborhoodInput()"
                      (input)="onNeighborhoodChange($event)"
                      class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div class="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      (click)="setBuilderMode('blueprint')"
                      class="px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1"
                      [class.bg-white]="builderSubMode() === 'blueprint'"
                      [class.text-indigo-950]="builderSubMode() === 'blueprint'"
                      [class.shadow-xs]="builderSubMode() === 'blueprint'"
                      [class.text-slate-600]="builderSubMode() !== 'blueprint'"
                    >
                      <mat-icon class="text-sm">widgets</mat-icon>
                      <span>1. Assemble Blueprint</span>
                    </button>
                    <button
                      type="button"
                      (click)="setBuilderMode('typing')"
                      class="px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1"
                      [class.bg-indigo-600]="builderSubMode() === 'typing'"
                      [class.text-white]="builderSubMode() === 'typing'"
                      [class.shadow-xs]="builderSubMode() === 'typing'"
                      [class.text-slate-600]="builderSubMode() !== 'typing'"
                    >
                      <mat-icon class="text-sm">keyboard</mat-icon>
                      <span>2. Type This Solution</span>
                    </button>
                  </div>
                </div>

                <!-- Solution Modules Picker -->
                <div class="space-y-2">
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-bold text-slate-800">Toggle Solution Blocks to Include in Your Webpage:</span>
                    <span class="text-slate-500 font-mono tabular-nums">{{ activeModuleIds().length }}/{{ prob.modules.length }} active</span>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    @for (mod of prob.modules; track mod.id) {
                      @let isOn = isModuleEnabled(mod.id);
                      <button
                        type="button"
                        (click)="toggleModule(mod.id)"
                        class="p-3 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                        [class.border-indigo-600]="isOn"
                        [class.bg-indigo-50/70]="isOn"
                        [class.border-slate-200]="!isOn"
                        [class.bg-slate-50]="!isOn"
                      >
                        <div class="flex items-center justify-between gap-1">
                          <span class="text-[11px] font-mono font-bold text-indigo-700 truncate">{{ mod.tagSummary }}</span>
                          <mat-icon class="text-base shrink-0" [class.text-indigo-600]="isOn" [class.text-slate-400]="!isOn">
                            {{ isOn ? 'check_box' : 'check_box_outline_blank' }}
                          </mat-icon>
                        </div>
                        <div class="text-xs font-extrabold text-slate-900">{{ mod.label }}</div>
                        <p class="text-[11px] text-slate-600 leading-snug">{{ mod.description }}</p>
                      </button>
                    }
                  </div>
                </div>

                <!-- SUB-MODE A: INSPECT ASSEMBLED HTML BLUEPRINT -->
                @if (builderSubMode() === 'blueprint') {
                  <div class="space-y-3">
                    <div class="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
                      <div class="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span class="font-mono text-amber-300">Assembled Starter HTML5 Solution</span>
                        <div class="flex items-center gap-2">
                          <button
                            type="button"
                            (click)="setBuilderMode('typing')"
                            class="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer"
                          >
                            <mat-icon class="text-sm">keyboard</mat-icon>
                            <span>Practice Typing This Code</span>
                          </button>
                        </div>
                      </div>
                      <pre class="p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto max-h-[360px]"><code>{{ assembledProblemHtml() }}</code></pre>
                    </div>
                  </div>
                }

                <!-- SUB-MODE B: GUIDED TYPING COACH FOR THIS PORT HARCOURT SOLUTION -->
                @if (builderSubMode() === 'typing') {
                  <div class="space-y-4">
                    <!-- Live Metrics Strip -->
                    <div class="grid grid-cols-4 gap-2.5 text-center">
                      <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                        <div class="text-base font-extrabold font-mono text-indigo-700 tabular-nums">{{ completionPercent() }}%</div>
                        <div class="text-[11px] font-semibold text-slate-500">Progress</div>
                      </div>
                      <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                        <div class="text-base font-extrabold font-mono text-emerald-700 tabular-nums">{{ liveAccuracy() }}%</div>
                        <div class="text-[11px] font-semibold text-slate-500">Accuracy</div>
                      </div>
                      <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                        <div class="text-base font-extrabold font-mono text-amber-700 tabular-nums">{{ liveWpm() }}</div>
                        <div class="text-[11px] font-semibold text-slate-500">WPM Speed</div>
                      </div>
                      <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                        <div class="text-base font-extrabold font-mono text-purple-700 tabular-nums">{{ matchedPrefixCount() }}</div>
                        <div class="text-[11px] font-semibold text-slate-500">Char Streak</div>
                      </div>
                    </div>

                    <!-- Character-by-Character Guide -->
                    <div class="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
                      <div class="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                        <span>Type Your Port Harcourt Solution (Green = Correct · Red = Fix)</span>
                        <button
                          type="button"
                          (click)="resetTyping()"
                          class="text-amber-300 hover:underline cursor-pointer font-sans font-bold"
                        >
                          Reset Typing
                        </button>
                      </div>
                      <label
                        for="problemTypingBox"
                        class="block p-4 font-mono text-xs leading-relaxed cursor-text select-none overflow-x-auto max-h-[260px]"
                      >
                        <pre class="whitespace-pre-wrap break-words font-mono">@for (tok of charGuideTokens(); track $index) {@if (tok.isNewline) {<span [class.bg-amber-400]="tok.state === 'current'" [class.text-slate-950]="tok.state === 'current'" [class.bg-rose-500/40]="tok.state === 'wrong'" [class.text-rose-200]="tok.state === 'wrong'" [class.text-emerald-400]="tok.state === 'correct'" [class.text-slate-500]="tok.state === 'pending'" class="px-0.5 rounded-xs">↵</span>
} @else {<span [class.text-emerald-400]="tok.state === 'correct'" [class.bg-rose-500/35]="tok.state === 'wrong'" [class.text-rose-200]="tok.state === 'wrong'" [class.underline]="tok.state === 'wrong'" [class.bg-amber-400]="tok.state === 'current'" [class.text-slate-950]="tok.state === 'current'" [class.font-bold]="tok.state === 'current'" [class.rounded-xs]="tok.state === 'current'" [class.text-slate-400]="tok.state === 'pending'">{{ tok.char }}</span>}}</pre>
                      </label>
                    </div>

                    <textarea
                      #problemBox
                      id="problemTypingBox"
                      rows="7"
                      [value]="typedCode()"
                      (input)="onTypingInput($event)"
                      (keydown)="onTypingKeyDown($event)"
                      placeholder="Start typing your Port Harcourt HTML solution above..."
                      spellcheck="false"
                      autocapitalize="off"
                      autocomplete="off"
                      autocorrect="off"
                      class="w-full p-4 rounded-2xl bg-slate-900 text-amber-200 font-mono text-xs sm:text-sm leading-relaxed border-2 focus:outline-none resize-y placeholder:text-slate-500 transition-colors"
                      [class.border-rose-500]="hasMismatch()"
                      [class.border-emerald-500]="completionState()?.mastered"
                      [class.border-slate-700]="!hasMismatch() && !completionState()?.mastered"
                    ></textarea>

                    <!-- Quick Symbol Keys -->
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="text-[11px] font-semibold text-slate-500 mr-1">Quick Keys:</span>
                      @for (sym of quickSymbols; track sym.label) {
                        <button
                          type="button"
                          (click)="insertSymbol(sym.value)"
                          class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-800 font-mono text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                        >
                          {{ sym.label }}
                        </button>
                      }
                    </div>

                    <!-- Completion + Understanding Check -->
                    @if (completionState(); as res) {
                      <div class="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <div class="flex items-center gap-2 font-extrabold text-emerald-950 font-heading text-base">
                            <mat-icon class="text-emerald-600">workspace_premium</mat-icon>
                            <span>Solution Built &amp; Typed!</span>
                          </div>
                          <span class="text-xs font-mono font-bold text-emerald-800 tabular-nums">
                            {{ res.wpm }} WPM · {{ res.accuracy }}% Accuracy
                          </span>
                        </div>

                        <div class="p-4 rounded-xl bg-white border border-emerald-200 space-y-2.5">
                          <div class="text-xs font-bold uppercase tracking-wider text-indigo-700">
                            Why This Tag Works
                          </div>
                          <p class="text-sm font-bold text-slate-900">{{ prob.understandingCheck.question }}</p>
                          <div class="space-y-1.5">
                            @for (opt of prob.understandingCheck.options; track $index) {
                              <button
                                type="button"
                                (click)="answerProblemCheck($index)"
                                class="w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2"
                                [class.bg-emerald-50]="selectedCheckIndex() === $index && $index === prob.understandingCheck.correctIndex"
                                [class.border-emerald-400]="selectedCheckIndex() === $index && $index === prob.understandingCheck.correctIndex"
                                [class.bg-rose-50]="selectedCheckIndex() === $index && $index !== prob.understandingCheck.correctIndex"
                                [class.border-rose-300]="selectedCheckIndex() === $index && $index !== prob.understandingCheck.correctIndex"
                                [class.bg-slate-50]="selectedCheckIndex() !== $index"
                                [class.border-slate-200]="selectedCheckIndex() !== $index"
                              >
                                <mat-icon class="text-base shrink-0">
                                  @if (selectedCheckIndex() === $index && $index === prob.understandingCheck.correctIndex) {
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
                            <p class="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                              <strong>{{ selectedCheckIndex() === prob.understandingCheck.correctIndex ? 'Exactly right!' : 'Look closely:' }}</strong>
                              {{ prob.understandingCheck.explanation }}
                            </p>
                          }
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>

              <!-- RIGHT ZONE (40%): LIVE RENDERED LOCAL SOLUTION PREVIEW + DOWNLOAD -->
              <div class="lg:col-span-5 space-y-4">
                <div class="rounded-3xl border-2 border-slate-200 bg-white overflow-hidden shadow-md flex flex-col min-h-[420px]">
                  <div class="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                      <mat-icon class="text-sm text-slate-500 shrink-0">public</mat-icon>
                      <span class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-mono text-slate-600 truncate">
                        {{ prob.id }}.html
                      </span>
                      @if (activeProblemPreview().htmlLang) {
                        <span class="px-2 py-0.5 rounded-md bg-violet-100 text-[10px] font-mono font-bold text-violet-800 shrink-0">
                          lang="{{ activeProblemPreview().htmlLang }}"
                        </span>
                      }
                    </div>
                    <span class="text-[11px] font-semibold text-indigo-700 shrink-0">
                      {{ builderSubMode() === 'typing' ? 'Live Typing View' : 'Blueprint View' }}
                    </span>
                  </div>

                  <div
                    class="p-4 sm:p-5 flex-1 overflow-y-auto max-h-[580px]"
                    [style.background-color]="activeProblemPreview().bodyStyle.backgroundColor || '#f8fafc'"
                    [style.font-family]="activeProblemPreview().bodyStyle.fontFamily || null"
                  >
                    @if (activeProblemPreview().hasOutput) {
                      <app-portfolio-node-view
                        [nodes]="activeProblemPreview().nodes"
                        (linkClicked)="previewLinkNotice.set($event)"
                      />
                    } @else {
                      <div class="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-2 py-16">
                        <mat-icon class="text-4xl text-slate-300">web</mat-icon>
                        <p class="text-xs max-w-[230px] leading-relaxed">
                          Start typing the Port Harcourt solution on the left and watch your live webpage build itself here!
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

                <!-- Download Solution Button -->
                <button
                  type="button"
                  (click)="downloadHtml(assembledProblemHtml(), prob.id + '.html')"
                  class="w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <mat-icon class="text-lg">download</mat-icon>
                  <span>Download {{ prob.id }}.html</span>
                </button>
              </div>

            </div>
          }
        </div>
      }

    </div>
  `
})
export class CareersExplorerComponent implements OnInit, OnDestroy {
  readonly quizService = inject(QuizService);
  private platformId = inject(PLATFORM_ID);

  @ViewChild('problemBox') problemBoxRef?: ElementRef<HTMLTextAreaElement>;

  readonly careers = CODING_CAREERS;
  readonly problems = LOCAL_WEB_PROBLEMS;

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

  readonly customThemes = [
    { id: 'indigo', label: 'Indigo', bg: '#1e1b4b', soft: '#eef2ff', accent: '#fde68a', page: '#f8fafc' },
    { id: 'emerald', label: 'Emerald', bg: '#064e3b', soft: '#ecfdf5', accent: '#a7f3d0', page: '#f0fdf4' },
    { id: 'sky', label: 'Sky Blue', bg: '#0369a1', soft: '#e0f2fe', accent: '#bae6fd', page: '#f0f9ff' },
    { id: 'amber', label: 'Amber', bg: '#78350f', soft: '#fffbeb', accent: '#fde68a', page: '#fffbeb' }
  ];

  readonly activeTab = signal<ExplorerTab>('careers');
  readonly careerFilter = signal<CareerFilter>('all');
  readonly selectedCareerId = signal<string>(CODING_CAREERS[0].id);
  readonly showCareerHint = signal<boolean>(false);

  readonly isCustomMode = signal<boolean>(false);
  readonly selectedProblemId = signal<string>(LOCAL_WEB_PROBLEMS[0].id);
  readonly neighborhoodInput = signal<string>(LOCAL_WEB_PROBLEMS[0].defaultNeighborhood);
  readonly activeModuleIds = signal<string[]>(LOCAL_WEB_PROBLEMS[0].modules.map((m) => m.id));
  readonly builderSubMode = signal<BuilderSubMode>('blueprint');
  readonly ageMode = signal<AgeTrackMode>(
    (this.quizService.student()?.age ?? 11) <= 9 ? 'junior' : 'full'
  );
  readonly previewLinkNotice = signal<string | null>(null);

  // Guided typing state for Tab 2
  readonly typedCode = signal<string>('');
  readonly totalKeystrokes = signal<number>(0);
  readonly errorKeystrokes = signal<number>(0);
  readonly startTimestamp = signal<number | null>(null);
  readonly elapsedSeconds = signal<number>(0);
  readonly completionState = signal<TypingCompletionState | null>(null);
  readonly selectedCheckIndex = signal<number | null>(null);

  private timerHandle: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.activeTab.set(this.quizService.careersInitialTab());
    this.quizService.markCareerExplored(this.selectedCareerId());
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  readonly filteredCareers = computed<CodingCareerTrack[]>(() => {
    const f = this.careerFilter();
    if (f === 'all') return this.careers;
    return this.careers.filter((c) => c.category === f);
  });

  readonly selectedCareer = computed<CodingCareerTrack>(() => {
    return this.careers.find((c) => c.id === this.selectedCareerId()) ?? this.careers[0];
  });

  readonly careerSnippetPreview = computed<PortfolioDocumentPreview>(() => {
    return parsePortfolioDocument(this.selectedCareer().sampleSnippet);
  });

  readonly selectedProblem = computed<LocalWebProblem>(() => {
    return this.problems.find((p) => p.id === this.selectedProblemId()) ?? this.problems[0];
  });

  readonly assembledProblemHtml = computed<string>(() => {
    const prob = this.selectedProblem();
    const area = this.escapeHtmlText(this.neighborhoodInput().trim() || prob.defaultNeighborhood);
    const isJunior = this.ageMode() === 'junior';
    const header = (isJunior ? prob.baseHeaderJuniorHtml : prob.baseHeaderHtml).replace(/__AREA__/g, area);

    const enabled = new Set(this.activeModuleIds());
    const moduleBlocks = prob.modules
      .filter((m) => enabled.has(m.id))
      .map((m) => (isJunior ? m.juniorHtmlBlock : m.htmlBlock).replace(/__AREA__/g, area));

    return [header, ...moduleBlocks, '</body>', '</html>'].join('\n');
  });

  readonly activeProblemPreview = computed<PortfolioDocumentPreview>(() => {
    const raw = this.builderSubMode() === 'typing' ? this.typedCode() : this.assembledProblemHtml();
    return parsePortfolioDocument(raw);
  });

  readonly customDraft = computed<CustomNeighborhoodProblem>(() => {
    return this.quizService.customProblemDraft();
  });

  readonly customHtmlCode = computed<string>(() => {
    const d = this.customDraft();
    const theme = this.customThemes.find((t) => t.id === d.themeId) ?? this.customThemes[0];
    const safeArea = this.escapeHtmlText(d.neighborhood.trim() || 'Port Harcourt');
    const safeTitle = this.escapeHtmlText(d.problemTitle.trim() || 'Community Helper Page');
    const safeWho = this.escapeHtmlText(d.whoItHelps.trim() || 'Neighbors & students');
    const safeTip = this.escapeHtmlText(d.tipLine.trim() || 'Clear information builds stronger communities.');

    return `<!DOCTYPE html>
<html lang="en-NG">
<body style="background-color:${theme.page};font-family:verdana;padding:16px;">
<header style="background-color:${theme.bg};color:white;text-align:center;padding:20px;border-radius:16px;">
  <h1>${safeTitle}</h1>
  <p style="color:${theme.accent};">Built for ${safeArea}</p>
</header>
<section style="background-color:white;padding:18px;border-radius:14px;margin:14px 0;border:1px solid #e2e8f0;">
  <h2 style="color:${theme.bg};">Who This Helps</h2>
  <p style="color:#334155;">${safeWho}</p>
</section>
<div style="background-color:${theme.soft};padding:16px;border-radius:14px;margin:14px 0;">
  <h3 style="color:${theme.bg};">Our Action Plan</h3>
  <p style="color:#1e293b;">${safeTip}</p>
</div>
<footer style="background-color:#0f172a;color:#e2e8f0;text-align:center;padding:14px;border-radius:14px;">
  <p>Created by a Young App Builder in ${safeArea}</p>
</footer>
</body>
</html>`;
  });

  readonly customPreview = computed<PortfolioDocumentPreview>(() => {
    return parsePortfolioDocument(this.customHtmlCode());
  });

  readonly matchedPrefixCount = computed<number>(() => {
    const target = this.assembledProblemHtml();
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
    const target = this.assembledProblemHtml();
    if (!target.length) return 0;
    return Math.round((this.matchedPrefixCount() / target.length) * 100);
  });

  readonly liveAccuracy = computed<number>(() => {
    const total = this.totalKeystrokes();
    if (total === 0) return 100;
    const errors = this.errorKeystrokes();
    return Math.max(0, Math.min(100, Math.round(((total - errors) / total) * 100)));
  });

  readonly liveWpm = computed<number>(() => {
    const secs = this.elapsedSeconds();
    const chars = this.matchedPrefixCount();
    if (secs < 1 || chars < 2) return 0;
    return Math.round((chars / 5) / (secs / 60));
  });

  readonly charGuideTokens = computed<CharGuideToken[]>(() => {
    const target = this.assembledProblemHtml();
    const typed = this.typedCode();
    const prefix = this.matchedPrefixCount();
    const tokens: CharGuideToken[] = [];
    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      let state: CharGuideToken['state'] = 'pending';
      if (i < prefix) state = 'correct';
      else if (i === prefix && typed.length > prefix) state = 'wrong';
      else if (i === prefix) state = 'current';
      tokens.push({ char: ch, isNewline: ch === '\n', state });
    }
    return tokens;
  });

  isCareerExplored(careerId: string): boolean {
    return !!this.quizService.exploredCareers()[careerId];
  }

  isProblemSolved(problemId: string): boolean {
    return !!this.quizService.solvedProblems()[problemId];
  }

  setCareerFilter(filter: CareerFilter): void {
    this.careerFilter.set(filter);
    const list = this.filteredCareers();
    if (list.length > 0 && !list.some((c) => c.id === this.selectedCareerId())) {
      this.selectCareer(list[0]);
    }
  }

  selectCareer(career: CodingCareerTrack): void {
    this.selectedCareerId.set(career.id);
    this.showCareerHint.set(false);
    this.quizService.markCareerExplored(career.id);
  }

  selectProblem(prob: LocalWebProblem): void {
    this.isCustomMode.set(false);
    this.selectedProblemId.set(prob.id);
    this.neighborhoodInput.set(prob.defaultNeighborhood);
    this.activeModuleIds.set(prob.modules.map((m) => m.id));
    this.previewLinkNotice.set(null);
    this.resetTyping();
  }

  openCustomProblemMode(): void {
    this.isCustomMode.set(true);
    this.previewLinkNotice.set(null);
    this.stopTimer();
  }

  setAgeMode(mode: AgeTrackMode): void {
    if (this.ageMode() === mode) return;
    this.ageMode.set(mode);
    this.resetTyping();
  }

  setBuilderMode(mode: BuilderSubMode): void {
    this.builderSubMode.set(mode);
    if (mode === 'typing') {
      this.resetTyping();
    } else {
      this.stopTimer();
    }
  }

  onNeighborhoodChange(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.neighborhoodInput.set(val);
    this.resetTyping();
  }

  isModuleEnabled(modId: string): boolean {
    return this.activeModuleIds().includes(modId);
  }

  toggleModule(modId: string): void {
    const current = this.activeModuleIds();
    if (current.includes(modId)) {
      if (current.length <= 1) return; // keep at least 1 module active
      this.activeModuleIds.set(current.filter((id) => id !== modId));
    } else {
      this.activeModuleIds.set([...current, modId]);
    }
    this.resetTyping();
  }

  updateCustomField(field: 'neighborhood' | 'problemTitle' | 'whoItHelps' | 'tipLine', event: Event): void {
    const val = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.quizService.saveCustomProblemDraft({
      ...this.customDraft(),
      [field]: val
    });
  }

  updateCustomTheme(themeId: string): void {
    this.quizService.saveCustomProblemDraft({
      ...this.customDraft(),
      themeId
    });
  }

  resetTyping(): void {
    this.stopTimer();
    this.typedCode.set('');
    this.totalKeystrokes.set(0);
    this.errorKeystrokes.set(0);
    this.startTimestamp.set(null);
    this.elapsedSeconds.set(0);
    this.completionState.set(null);
    this.selectedCheckIndex.set(null);
  }

  onTypingKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      event.preventDefault();
      this.insertSymbol('  ');
    }
  }

  insertSymbol(sym: string): void {
    const textarea = this.problemBoxRef?.nativeElement;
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
    this.applyTypedValue(target.value.replace(/\r\n/g, '\n'));
  }

  private applyTypedValue(nextValue: string): void {
    if (this.completionState()) return;
    const targetCode = this.assembledProblemHtml();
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
      this.handleTypingCompleted(targetCode.length);
    }
  }

  private handleTypingCompleted(charLength: number): void {
    this.stopTimer();
    const start = this.startTimestamp();
    const exactSeconds = start ? Math.max(1, (Date.now() - start) / 1000) : 1;
    this.elapsedSeconds.set(Math.round(exactSeconds));

    const wpm = Math.max(1, Math.round((charLength / 5) / (exactSeconds / 60)));
    const accuracy = this.liveAccuracy();
    this.completionState.set({ wpm, accuracy, mastered: true });

    this.quizService.recordProblemSolved(this.selectedProblem().id, wpm, accuracy, false);

    if (isPlatformBrowser(this.platformId)) {
      try {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.65 }
        });
      } catch {
        // ignore confetti error in headless environment
      }
    }
  }

  answerProblemCheck(idx: number): void {
    this.selectedCheckIndex.set(idx);
    const prob = this.selectedProblem();
    const comp = this.completionState();
    const understood = idx === prob.understandingCheck.correctIndex;
    if (comp) {
      this.quizService.recordProblemSolved(prob.id, comp.wpm, comp.accuracy, understood);
    }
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
