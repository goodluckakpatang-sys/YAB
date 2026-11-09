import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';
import { CURRICULUM_TOPICS } from '../../data/questions.data';

@Component({
  selector: 'app-curriculum',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 py-8 sm:py-12 space-y-10">
      
      <!-- HEADER -->
      <div class="text-center max-w-3xl mx-auto space-y-3">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold">
          <mat-icon class="text-base text-indigo-600">menu_book</mat-icon>
          <span>Curriculum Guide & Revision Notes</span>
        </div>

        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight">
          Introduction to Websites and HTML
        </h1>

        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Everything Nigerian children learn in the Young App Builders programme. Use this quick reference guide to study key concepts before your challenge!
        </p>
      </div>

      <!-- CODE EXAMPLE SPOTLIGHT CARDS -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div class="p-5 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-2">
          <div class="text-xs font-bold text-amber-400 font-mono">01. Headings</div>
          <pre class="text-xs font-mono text-slate-300"><code>&lt;h1&gt;Welcome!&lt;/h1&gt;
&lt;h2&gt;Subheading&lt;/h2&gt;</code></pre>
          <p class="text-[11px] text-slate-400">Headings range from h1 (largest) down to h6 (smallest).</p>
        </div>

        <div class="p-5 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-2">
          <div class="text-xs font-bold text-emerald-400 font-mono">02. Paragraphs</div>
          <pre class="text-xs font-mono text-slate-300"><code>&lt;p&gt;I am learning
HTML in Abuja.&lt;/p&gt;</code></pre>
          <p class="text-[11px] text-slate-400">Paragraphs wrap standard sentences and story text.</p>
        </div>

        <div class="p-5 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-2">
          <div class="text-xs font-bold text-blue-400 font-mono">03. Links (HREF)</div>
          <pre class="text-xs font-mono text-slate-300"><code>&lt;a href="page.html"&gt;
  Click Here
&lt;/a&gt;</code></pre>
          <p class="text-[11px] text-slate-400">The href attribute specifies destination web address.</p>
        </div>

        <div class="p-5 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-2">
          <div class="text-xs font-bold text-purple-400 font-mono">04. Images (SRC & ALT)</div>
          <pre class="text-xs font-mono text-slate-300"><code>&lt;img src="food.jpg"
  alt="Jollof Rice"&gt;</code></pre>
          <p class="text-[11px] text-slate-400">Self-closing tag with source file and accessible alt text.</p>
        </div>

      </div>

      <!-- 25 SPECIFIC CURRICULUM TOPICS GRID -->
      <div class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
              Complete 25 Learning Areas
            </h2>
            <p class="text-xs text-slate-500">
              The full syllabus evaluated in the Young App Builders HTML Champions Challenge
            </p>
          </div>

          <button
            type="button"
            (click)="quizService.setPage('register')"
            class="px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all cursor-pointer whitespace-nowrap"
          >
            Start Quiz Now &rarr;
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          @for (item of topics; track item.id) {
            <div class="p-4 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-indigo-300 transition-all space-y-2">
              <div class="flex items-center gap-2">
                <span class="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-800 font-bold font-mono text-xs flex items-center justify-center shrink-0">
                  {{ item.id < 10 ? '0' + item.id : item.id }}
                </span>
                <h3 class="font-bold text-slate-900 text-sm font-heading">
                  {{ item.title }}
                </h3>
              </div>
              <p class="text-xs text-slate-600 leading-relaxed pl-9">
                {{ item.summary }}
              </p>
            </div>
          }
        </div>

      </div>

      <!-- CALL TO ACTION -->
      <div class="rounded-3xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 p-8 text-center space-y-4 shadow-md">
        <h3 class="text-2xl font-extrabold text-slate-950 font-heading">
          Ready to Test Your HTML Skills?
        </h3>
        <p class="text-xs sm:text-sm text-slate-800 max-w-xl mx-auto">
          Take the challenge now, earn your Gold, Silver, or Bronze award, and download your personalized Young App Builders certificate!
        </p>
        <div>
          <button
            type="button"
            (click)="quizService.setPage('register')"
            class="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-extrabold text-sm text-white bg-slate-950 hover:bg-slate-900 shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <mat-icon class="text-amber-400">rocket_launch</mat-icon>
            <span>START MY QUIZ</span>
          </button>
        </div>
      </div>

    </div>
  `
})
export class CurriculumComponent {
  readonly quizService = inject(QuizService);
  readonly topics = CURRICULUM_TOPICS;
}
