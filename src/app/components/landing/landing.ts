import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';

@Component({
  selector: 'app-landing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="space-y-16 py-6 md:py-12">
      
      <!-- HERO SECTION -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <!-- Left Column: Copy & Actions -->
          <div class="lg:col-span-7 space-y-6">
            
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs sm:text-sm font-semibold">
              <span class="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>Young App Builders · Page Solutions Ltd</span>
            </div>

            <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 font-heading leading-tight text-balance">
              Are You Ready to Become an 
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500">
                HTML Champion?
              </span>
            </h1>

            <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Let's find out how much you know about websites and HTML. Answer the fun questions, earn points, and unlock your personalized champion award certificate!
            </p>

            <!-- Quick highlights -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div class="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-center">
                <div class="text-xl font-extrabold text-indigo-700 font-heading">7–14</div>
                <div class="text-xs font-medium text-slate-600">Ages Welcome</div>
              </div>
              <div class="p-3 rounded-2xl bg-amber-50/70 border border-amber-100 text-center">
                <div class="text-xl font-extrabold text-amber-700 font-heading">3 Tiers</div>
                <div class="text-xs font-medium text-slate-600">Age Matched</div>
              </div>
              <div class="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100 text-center">
                <div class="text-xl font-extrabold text-emerald-700 font-heading">10 Qs</div>
                <div class="text-xs font-medium text-slate-600">No Stress Timer</div>
              </div>
              <div class="p-3 rounded-2xl bg-rose-50/70 border border-rose-100 text-center">
                <div class="text-xl font-extrabold text-rose-700 font-heading">PNG</div>
                <div class="text-xs font-medium text-slate-600">Digital Award</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-wrap items-center gap-4 pt-2">
              <button
                (click)="quizService.setPage('register')"
                class="inline-flex items-center justify-center gap-3 px-8 py-4 text-base sm:text-lg font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 hover:opacity-95 rounded-2xl shadow-lg shadow-indigo-300 transition-all transform active:scale-98"
              >
                <mat-icon class="text-2xl">play_circle_filled</mat-icon>
                <span>START MY QUIZ</span>
              </button>

              <button
                (click)="quizService.setPage('curriculum')"
                class="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-2xl transition-all"
              >
                <mat-icon class="text-indigo-600">menu_book</mat-icon>
                <span>View Curriculum</span>
              </button>
            </div>

            <div class="flex items-center gap-3 text-xs text-slate-500 pt-1">
              <span class="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <mat-icon class="text-sm">verified</mat-icon> 100% Free Competition
              </span>
              <span>·</span>
              <span>Nigerian Curriculum Aligned</span>
              <span>·</span>
              <span>Instant Certificate</span>
            </div>

          </div>

          <!-- Right Column: Visual Illustration -->
          <div class="lg:col-span-5 relative">
            <div class="relative mx-auto max-w-lg lg:max-w-none">
              
              <!-- Subtle decorative gradient backdrop -->
              <div class="absolute -inset-4 bg-gradient-to-tr from-indigo-200 via-amber-200 to-rose-200 rounded-3xl blur-2xl opacity-60"></div>

              <!-- Main image card -->
              <div class="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-slate-900 group">
                <img
                  src="/images/hero_kids_coding.jpg"
                  alt="Young Nigerian children happily learning HTML code"
                  class="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
                
                <!-- Floating celebration tag -->
                <div class="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 border border-white/40 shadow-lg flex items-center justify-between">
                  <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-white">
                      <mat-icon class="text-xl">emoji_events</mat-icon>
                    </div>
                    <div>
                      <div class="text-xs font-bold text-slate-900">HTML Champions Challenge</div>
                      <div class="text-[11px] text-slate-500">Learn. Think. Code. Win!</div>
                    </div>
                  </div>
                  <button 
                    (click)="quizService.setPage('register')"
                    class="text-xs font-bold text-indigo-600 hover:text-indigo-700 px-2 py-1"
                  >
                    Join In &rarr;
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      <!-- 5-STEP JOURNEY SECTION -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-to-b from-slate-50 to-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
          
          <div class="text-center max-w-2xl mx-auto space-y-2">
            <div class="text-xs font-bold uppercase tracking-wider text-indigo-600">Simple & Fun Process</div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              How the HTML Champions Challenge Works
            </h2>
            <p class="text-sm text-slate-600">
              Five exciting steps from typing your name to holding your official digital achievement award!
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            <!-- Step 1 -->
            <div class="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-3 relative hover:border-indigo-200 transition-colors">
              <div class="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center font-heading text-lg">
                1
              </div>
              <h3 class="font-bold text-slate-900 text-sm">Enter Your Details</h3>
              <p class="text-xs text-slate-500 leading-relaxed">
                Provide your name, age, and school class so your quiz matches your skill level.
              </p>
            </div>

            <!-- Step 2 -->
            <div class="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-3 relative hover:border-amber-200 transition-colors">
              <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 font-bold flex items-center justify-center font-heading text-lg">
                2
              </div>
              <h3 class="font-bold text-slate-900 text-sm">Answer Quiz Questions</h3>
              <p class="text-xs text-slate-500 leading-relaxed">
                Take your time with 10 friendly questions on HTML tags, browsers, and code.
              </p>
            </div>

            <!-- Step 3 -->
            <div class="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-3 relative hover:border-purple-200 transition-colors">
              <div class="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 font-bold flex items-center justify-center font-heading text-lg">
                3
              </div>
              <h3 class="font-bold text-slate-900 text-sm">See Your Score</h3>
              <p class="text-xs text-slate-500 leading-relaxed">
                Instant grading with feedback and explanations for every concept.
              </p>
            </div>

            <!-- Step 4 -->
            <div class="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-3 relative hover:border-emerald-200 transition-colors">
              <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center font-heading text-lg">
                4
              </div>
              <h3 class="font-bold text-slate-900 text-sm">Earn Your Award</h3>
              <p class="text-xs text-slate-500 leading-relaxed">
                Unlock Gold, Silver, Bronze, or Star in Training badge status.
              </p>
            </div>

            <!-- Step 5 -->
            <div class="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-3 relative hover:border-rose-200 transition-colors">
              <div class="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 font-bold flex items-center justify-center font-heading text-lg">
                5
              </div>
              <h3 class="font-bold text-slate-900 text-sm">Download & Share</h3>
              <p class="text-xs text-slate-500 leading-relaxed">
                Download your high-res certificate PNG and share it to your WhatsApp group!
              </p>
            </div>

          </div>

        </div>
      </section>

      <!-- 3 AGE CATEGORIES SHOWCASE -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div class="text-center max-w-2xl mx-auto space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-600">Designed for Every Young Mind</div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Automatic Age-Based Challenge Levels
          </h2>
          <p class="text-sm text-slate-600">
            Our quiz adjusts vocabulary and question complexity so 7-year-olds feel encouraged and 14-year-olds stay challenged.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <!-- Level 1 -->
          <div class="rounded-3xl p-6 bg-gradient-to-b from-emerald-50/50 to-white border-2 border-emerald-100 hover:border-emerald-300 transition-all space-y-4">
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                Ages 7–9
              </span>
              <span class="text-xs font-semibold text-slate-400">Level 1</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 font-heading">Little Coders</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Simple English, short questions, and 3 friendly choices. Focuses on what a website is, web browsers, HTML tags, headings, and paragraphs.
            </p>
            <div class="pt-2 border-t border-emerald-100 text-xs text-slate-500 space-y-1">
              <div>✔ Primary 1 to Primary 4</div>
              <div>✔ Visual code recognition</div>
              <div>✔ Confidence building</div>
            </div>
          </div>

          <!-- Level 2 -->
          <div class="rounded-3xl p-6 bg-gradient-to-b from-blue-50/50 to-white border-2 border-blue-100 hover:border-blue-300 transition-all space-y-4">
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                Ages 10–11
              </span>
              <span class="text-xs font-semibold text-slate-400">Level 2</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 font-heading">Junior Web Creators</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Moderately challenging questions exploring elements, opening vs closing tags, headings H1 to H6, hyperlinks, images, and attributes.
            </p>
            <div class="pt-2 border-t border-blue-100 text-xs text-slate-500 space-y-1">
              <div>✔ Primary 5 to Primary 6</div>
              <div>✔ 4 answer choices</div>
              <div>✔ Practical webpage concepts</div>
            </div>
          </div>

          <!-- Level 3 -->
          <div class="rounded-3xl p-6 bg-gradient-to-b from-purple-50/50 to-white border-2 border-purple-100 hover:border-purple-300 transition-all space-y-4">
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">
                Ages 12–14
              </span>
              <span class="text-xs font-semibold text-slate-400">Level 3</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 font-heading">Young Web Developers</h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Practical code analysis! Identifying coding bugs, mastering document structure (&lt;!DOCTYPE html&gt;, &lt;head&gt;, &lt;body&gt;), href/src/alt attributes, and saving HTML files.
            </p>
            <div class="pt-2 border-t border-purple-100 text-xs text-slate-500 space-y-1">
              <div>✔ JSS 1 to JSS 3</div>
              <div>✔ Real code debugging</div>
              <div>✔ Real-world scenarios (e.g. Nigerian food site)</div>
            </div>
          </div>

        </div>

      </section>

      <!-- BOTTOM CALL TO ACTION BANNER -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white p-8 sm:p-12 text-center space-y-6 shadow-xl relative overflow-hidden">
          
          <div class="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 class="text-2xl sm:text-4xl font-extrabold font-heading text-balance">
              Join Hundreds of Young Nigerians Building the Future with Code!
            </h2>
            <p class="text-indigo-200 text-sm sm:text-base leading-relaxed">
              Organized by Page Solutions Ltd under the Young App Builders tech initiative. Complete your quiz today and claim your HTML Champion Certificate.
            </p>
            <div class="pt-2">
              <button
                (click)="quizService.setPage('register')"
                class="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-2xl shadow-lg transition-transform active:scale-95"
              >
                <mat-icon>school</mat-icon>
                <span>LET'S START THE QUIZ</span>
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  `
})
export class LandingComponent {
  readonly quizService = inject(QuizService);
}
