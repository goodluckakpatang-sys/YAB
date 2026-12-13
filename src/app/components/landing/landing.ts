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
                <div class="text-xl font-extrabold text-indigo-700 font-heading">7–17</div>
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
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button
                (click)="quizService.startQuizRegistration('quiz1')"
                class="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 hover:opacity-95 rounded-2xl shadow-lg shadow-indigo-300 transition-all transform active:scale-98 cursor-pointer"
              >
                <mat-icon class="text-xl">play_circle_filled</mat-icon>
                <span>START QUIZ 1</span>
              </button>

              <button
                (click)="quizService.startQuizRegistration('quiz2')"
                class="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-2xl shadow-lg shadow-amber-200 transition-all transform active:scale-98 cursor-pointer"
              >
                <mat-icon class="text-xl">terminal</mat-icon>
                <span>QUIZ 2: WRITE CODE</span>
              </button>

              <button
                (click)="quizService.startQuizRegistration('quiz3')"
                class="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-2xl shadow-lg shadow-emerald-200 transition-all transform active:scale-98 cursor-pointer"
              >
                <mat-icon class="text-xl">image</mat-icon>
                <span>QUIZ 3: HTML IMAGES</span>
              </button>

              <button
                (click)="quizService.startQuizRegistration('quiz4')"
                class="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-2xl shadow-lg shadow-sky-200 transition-all transform active:scale-98 cursor-pointer"
              >
                <mat-icon class="text-xl">link</mat-icon>
                <span>QUIZ 4: HTML LINKS</span>
              </button>

              <button
                (click)="quizService.startQuizRegistration('quiz5')"
                class="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-2xl shadow-lg shadow-rose-200 transition-all transform active:scale-98 cursor-pointer"
              >
                <mat-icon class="text-xl">palette</mat-icon>
                <span>QUIZ 5: HTML STYLES</span>
              </button>

              <button
                (click)="quizService.startQuizRegistration('quiz6')"
                class="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-bold text-white bg-violet-600 hover:bg-violet-700 rounded-2xl shadow-lg shadow-violet-200 transition-all transform active:scale-98 cursor-pointer"
              >
                <mat-icon class="text-xl">tune</mat-icon>
                <span>QUIZ 6: HTML ATTRIBUTES</span>
              </button>

              <button
                (click)="quizService.startQuizRegistration('quiz7')"
                class="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-bold text-white bg-cyan-600 hover:bg-cyan-700 rounded-2xl shadow-lg shadow-cyan-200 transition-all transform active:scale-98 cursor-pointer"
              >
                <mat-icon class="text-xl">style</mat-icon>
                <span>QUIZ 7: HTML STYLES - CSS</span>
              </button>

              <button
                (click)="quizService.openProject1()"
                class="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-base font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-2xl shadow-lg shadow-slate-300 transition-all cursor-pointer"
              >
                <mat-icon class="text-amber-400">web</mat-icon>
                <span>PROJECT 1: PORTFOLIO</span>
              </button>

              <button
                (click)="quizService.openCareersExplorer('careers')"
                class="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-base font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-2xl shadow-lg shadow-emerald-200 transition-all cursor-pointer"
              >
                <mat-icon class="text-amber-300">explore</mat-icon>
                <span>CAREERS &amp; PH SOLUTIONS</span>
              </button>

              <button
                (click)="quizService.openTypingStudio('quiz1')"
                class="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-base font-bold text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-2xl transition-all cursor-pointer"
              >
                <mat-icon class="text-amber-700">keyboard</mat-icon>
                <span>Typing Mastery Lab</span>
              </button>

              <button
                (click)="quizService.openTeachingStudio('quiz1')"
                class="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-base font-bold text-indigo-950 bg-indigo-100 hover:bg-indigo-200 border border-indigo-300 rounded-2xl transition-all cursor-pointer"
              >
                <mat-icon class="text-indigo-700">school</mat-icon>
                <span>TEACHING STUDIO</span>
              </button>

              <button
                (click)="quizService.setPage('curriculum')"
                class="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-base font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-2xl transition-all cursor-pointer"
              >
                <mat-icon class="text-indigo-600">menu_book</mat-icon>
                <span>Curriculum</span>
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
                    class="text-xs font-bold text-indigo-600 hover:text-indigo-700 px-2 py-1 cursor-pointer"
                  >
                    Join In &rarr;
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      <!-- CHOOSE YOUR QUIZ TRACK: QUIZ 1 - QUIZ 7 -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div class="text-center max-w-2xl mx-auto space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-indigo-600">Seven Interactive Challenges</div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Choose Your HTML Adventure
          </h2>
          <p class="text-sm text-slate-600">
            Every topic features both a graded Quiz Challenge and a 4-level Code Typing Mastery category—practice typing until you master every tag!
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- QUIZ 1 CARD -->
          <div class="bg-white rounded-3xl p-6 sm:p-7 border-2 border-indigo-100 hover:border-indigo-300 shadow-sm transition-all flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span class="font-bold text-indigo-700 uppercase tracking-wider">Quiz 1 · Foundations</span>
                <span>10 Questions</span>
              </div>
              <h3 class="text-xl font-extrabold text-slate-900 font-heading">
                Introduction to Websites &amp; HTML
              </h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                Explore what websites and browsers are, discover opening and closing tags, and master headings, paragraphs, hyperlinks, and images.
              </p>
              <div class="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                <div class="flex items-center gap-1.5"><mat-icon class="text-indigo-600 text-base">check_circle</mat-icon> Web browsers</div>
                <div class="flex items-center gap-1.5"><mat-icon class="text-indigo-600 text-base">check_circle</mat-icon> HTML tags</div>
                <div class="flex items-center gap-1.5"><mat-icon class="text-indigo-600 text-base">check_circle</mat-icon> Explanations</div>
                <div class="flex items-center gap-1.5"><mat-icon class="text-indigo-600 text-base">check_circle</mat-icon> PNG Certificate</div>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <button
                (click)="quizService.startQuizRegistration('quiz1')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">quiz</mat-icon>
                <span>Start Quiz 1</span>
              </button>
              <button
                (click)="quizService.openTeachingStudio('quiz1')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-indigo-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">school</mat-icon>
                <span>Warm-Up Lesson</span>
              </button>
              <button
                (click)="quizService.openTypingStudio('quiz1')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">keyboard</mat-icon>
                <span>Typing Mastery</span>
              </button>
            </div>
          </div>

          <!-- QUIZ 2 CARD -->
          <div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-7 border-2 border-amber-400/50 shadow-xl flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-amber-300">
                <span class="font-bold uppercase tracking-wider">Quiz 2 · Code Mastery</span>
                <span>Live Preview</span>
              </div>
              <h3 class="text-xl font-extrabold text-white font-heading">
                Writing Your First HTML Code
              </h3>
              <p class="text-sm text-indigo-100 leading-relaxed">
                Practice writing your first real HTML5 document step by step with instant coaching and a Live Browser Preview!
              </p>

              <!-- Code preview of what they will master -->
              <div class="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 font-mono text-xs text-amber-300 leading-relaxed overflow-x-auto">
                <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;

&lt;h1&gt;My First Heading&lt;/h1&gt;
&lt;p&gt;My first paragraph.&lt;/p&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <button
                (click)="quizService.startQuizRegistration('quiz2')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">code</mat-icon>
                <span>Start Quiz 2</span>
              </button>
              <button
                (click)="quizService.openTeachingStudio('quiz2')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-indigo-600/80 hover:bg-indigo-600 border border-indigo-400/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">school</mat-icon>
                <span>Warm-Up Lesson</span>
              </button>
              <button
                (click)="quizService.openTypingStudio('quiz2')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-amber-200 bg-white/10 hover:bg-white/20 border border-amber-300/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">keyboard</mat-icon>
                <span>Typing Mastery</span>
              </button>
            </div>
          </div>

          <!-- QUIZ 3 CARD -->
          <div class="bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-900 text-white rounded-3xl p-6 sm:p-7 border-2 border-emerald-400/50 shadow-xl flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-emerald-300">
                <span class="font-bold uppercase tracking-wider">Quiz 3 · HTML Images</span>
                <span>&lt;img&gt; Studio</span>
              </div>
              <h3 class="text-xl font-extrabold text-white font-heading">
                HTML Images &amp; Attributes
              </h3>
              <p class="text-sm text-emerald-100 leading-relaxed">
                Master the &lt;img&gt; tag and its 4 essential attributes—src, alt, width, and height—with live dimension previews!
              </p>

              <!-- Example HTML Image snippet -->
              <div class="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto">
                <pre><code>&lt;img
  src="w3schools.jpg"
  alt="W3Schools.com"
  width="104"
  height="142"&gt;</code></pre>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <button
                (click)="quizService.startQuizRegistration('quiz3')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-sm text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-lg shadow-emerald-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">image</mat-icon>
                <span>Start Quiz 3: Images</span>
              </button>
              <button
                (click)="quizService.openTeachingStudio('quiz3')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-emerald-700/80 hover:bg-emerald-700 border border-emerald-400/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">school</mat-icon>
                <span>Warm-Up Lesson</span>
              </button>
              <button
                (click)="quizService.openTypingStudio('quiz3')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-emerald-200 bg-white/10 hover:bg-white/20 border border-emerald-300/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">keyboard</mat-icon>
                <span>Typing Mastery</span>
              </button>
            </div>
          </div>

          <!-- QUIZ 4 CARD -->
          <div class="bg-gradient-to-br from-sky-950 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-7 border-2 border-sky-400/50 shadow-xl flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-sky-300">
                <span class="font-bold uppercase tracking-wider">Quiz 4 · HTML Links</span>
                <span>&lt;a&gt; Studio</span>
              </div>
              <h3 class="text-xl font-extrabold text-white font-heading">
                HTML Links &amp; Hyperlinks
              </h3>
              <p class="text-sm text-sky-100 leading-relaxed">
                Practice creating clickable hyperlinks with the &lt;a&gt; tag, href attribute, and descriptive link text!
              </p>

              <!-- Example HTML Link snippet -->
              <div class="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 font-mono text-xs text-sky-300 leading-relaxed overflow-x-auto">
                <pre><code>&lt;a href="https://www.w3schools.com"&gt;
  This is a link
&lt;/a&gt;</code></pre>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <button
                (click)="quizService.startQuizRegistration('quiz4')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-sm text-slate-950 bg-sky-400 hover:bg-sky-300 shadow-lg shadow-sky-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">link</mat-icon>
                <span>Start Quiz 4: Links</span>
              </button>
              <button
                (click)="quizService.openTeachingStudio('quiz4')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-sky-700/80 hover:bg-sky-700 border border-sky-400/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">school</mat-icon>
                <span>Warm-Up Lesson</span>
              </button>
              <button
                (click)="quizService.openTypingStudio('quiz4')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-sky-200 bg-white/10 hover:bg-white/20 border border-sky-300/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">keyboard</mat-icon>
                <span>Typing Mastery</span>
              </button>
            </div>
          </div>

          <!-- QUIZ 5 CARD -->
          <div class="bg-gradient-to-br from-rose-950 via-purple-950 to-slate-900 text-white rounded-3xl p-6 sm:p-7 border-2 border-rose-400/50 shadow-xl flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-rose-300">
                <span class="font-bold uppercase tracking-wider">Quiz 5 · HTML Styles</span>
                <span>CSS Style Studio</span>
              </div>
              <h3 class="text-xl font-extrabold text-white font-heading">
                HTML Styles &amp; CSS Properties
              </h3>
              <p class="text-sm text-rose-100 leading-relaxed">
                Bring webpages to life with <span class="font-mono text-rose-300">style="property:value;"</span>—colors, fonts, sizes, and alignment!
              </p>

              <div class="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 font-mono text-xs text-rose-300 leading-relaxed overflow-x-auto">
                <pre><code>&lt;body style="background-color:powderblue;"&gt;
  &lt;h1 style="color:blue;text-align:center;"&gt;
    Styled Heading
  &lt;/h1&gt;
&lt;/body&gt;</code></pre>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <button
                (click)="quizService.startQuizRegistration('quiz5')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-sm text-slate-950 bg-rose-400 hover:bg-rose-300 shadow-lg shadow-rose-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">palette</mat-icon>
                <span>Start Quiz 5: Styles</span>
              </button>
              <button
                (click)="quizService.openTeachingStudio('quiz5')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-rose-700/80 hover:bg-rose-700 border border-rose-400/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">school</mat-icon>
                <span>Warm-Up Lesson</span>
              </button>
              <button
                (click)="quizService.openTypingStudio('quiz5')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-rose-200 bg-white/10 hover:bg-white/20 border border-rose-300/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">keyboard</mat-icon>
                <span>Typing Mastery</span>
              </button>
            </div>
          </div>

          <!-- QUIZ 6 CARD -->
          <div class="bg-gradient-to-br from-violet-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-7 border-2 border-violet-400/50 shadow-xl flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-violet-300">
                <span class="font-bold uppercase tracking-wider">Quiz 6 · HTML Attributes</span>
                <span>name="value"</span>
              </div>
              <h3 class="text-xl font-extrabold text-white font-heading">
                HTML Attributes &amp; Element Info
              </h3>
              <p class="text-sm text-violet-100 leading-relaxed">
                Master <span class="font-mono text-violet-300">href</span>, <span class="font-mono text-violet-300">src</span> (absolute &amp; relative URLs), <span class="font-mono text-violet-300">width</span>, <span class="font-mono text-violet-300">height</span>, <span class="font-mono text-violet-300">alt</span>, <span class="font-mono text-violet-300">lang</span>, <span class="font-mono text-violet-300">title</span> tooltips, and quotes!
              </p>

              <div class="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 font-mono text-xs text-violet-300 leading-relaxed overflow-x-auto">
                <pre><code>&lt;html lang="en-US"&gt;
  &lt;p title="I'm a tooltip"&gt;Hover me!&lt;/p&gt;
  &lt;img src="img_girl.jpg" alt="Girl with a jacket"&gt;
&lt;/html&gt;</code></pre>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <button
                (click)="quizService.startQuizRegistration('quiz6')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-sm text-slate-950 bg-violet-400 hover:bg-violet-300 shadow-lg shadow-violet-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">tune</mat-icon>
                <span>Start Quiz 6: Attributes</span>
              </button>
              <button
                (click)="quizService.openTeachingStudio('quiz6')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-violet-700/80 hover:bg-violet-700 border border-violet-400/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">school</mat-icon>
                <span>Warm-Up Lesson</span>
              </button>
              <button
                (click)="quizService.openTypingStudio('quiz6')"
                class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-violet-200 bg-white/10 hover:bg-white/20 border border-violet-300/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon class="text-lg">keyboard</mat-icon>
                <span>Typing Mastery</span>
              </button>
            </div>
          </div>

          <!-- QUIZ 7 CARD -->
          <div class="md:col-span-2 bg-gradient-to-br from-cyan-950 via-teal-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border-2 border-cyan-400/50 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div class="lg:col-span-6 space-y-4">
              <div class="flex items-center justify-between text-xs font-semibold text-cyan-300">
                <span class="font-bold uppercase tracking-wider">Quiz 7 · HTML Styles - CSS</span>
                <span>Dual-Tab CSS Studio</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white font-heading">
                HTML Styles – CSS (Inline, Internal, External &amp; Box Model)
              </h3>
              <p class="text-sm text-cyan-100 leading-relaxed">
                Master Cascading Style Sheets across all 3 methods—Inline <span class="font-mono text-cyan-300">style=""</span>, Internal <span class="font-mono text-cyan-300">&lt;style&gt;</span>, and External <span class="font-mono text-cyan-300">styles.css</span> via <span class="font-mono text-cyan-300">&lt;link&gt;</span>—plus colors, fonts, sizes, <span class="font-mono text-cyan-300">border</span>, <span class="font-mono text-cyan-300">padding</span>, and <span class="font-mono text-cyan-300">margin</span>!
              </p>
              <div class="flex flex-col sm:flex-row flex-wrap gap-2.5 pt-1">
                <button
                  (click)="quizService.startQuizRegistration('quiz7')"
                  class="flex-1 py-3.5 px-4 rounded-2xl font-extrabold text-sm text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <mat-icon class="text-lg">style</mat-icon>
                  <span>Start Quiz 7: CSS</span>
                </button>
                <button
                  (click)="quizService.openTeachingStudio('quiz7')"
                  class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-cyan-700/80 hover:bg-cyan-700 border border-cyan-400/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <mat-icon class="text-lg">school</mat-icon>
                  <span>Warm-Up Lesson</span>
                </button>
                <button
                  (click)="quizService.openTypingStudio('quiz7')"
                  class="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm text-cyan-200 bg-white/10 hover:bg-white/20 border border-cyan-300/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <mat-icon class="text-lg">keyboard</mat-icon>
                  <span>Typing Mastery</span>
                </button>
              </div>
            </div>

            <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 font-mono text-xs text-amber-300 leading-relaxed overflow-x-auto">
                <div class="text-[10px] text-slate-400 mb-2 border-b border-slate-800 pb-1">index.html</div>
                <pre><code>&lt;head&gt;
  &lt;link rel="stylesheet"
    href="styles.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Heading&lt;/h1&gt;
  &lt;p&gt;Paragraph&lt;/p&gt;
&lt;/body&gt;</code></pre>
              </div>
              <div class="rounded-2xl bg-slate-950/90 border border-cyan-800/60 p-4 font-mono text-xs text-cyan-300 leading-relaxed overflow-x-auto">
                <div class="text-[10px] text-cyan-400 mb-2 border-b border-slate-800 pb-1">styles.css</div>
                <pre><code>body &#123;
  background-color: powderblue;
&#125;
p &#123;
  color: red;
  border: 2px solid blue;
  padding: 30px;
  margin: 50px;
&#125;</code></pre>
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- PROJECT 1 SPOTLIGHT: PERSONAL PORTFOLIO WEBSITE -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-indigo-800/70 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 space-y-5">
            <div class="text-xs font-bold text-amber-300 flex items-center gap-2">
              <span>Hands-On Capstone</span>
              <span>·</span>
              <span>Project 1</span>
              <span>·</span>
              <span>5 Guided Typing Steps</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white leading-tight">
              Build Project 1: Your Personal Portfolio Website
            </h2>
            <p class="text-sm text-indigo-100 leading-relaxed">
              Put everything from Quizzes 1–6 together! Type a real, well-styled Personal Portfolio Website step by step with our live <strong>Concept Coach</strong> explaining every tag and style attribute as you type, compare 3 Nigerian student portfolio samples, and download your finished <span class="font-mono text-amber-300">my_portfolio.html</span> webpage.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-200">
              <div class="flex items-center gap-2">
                <mat-icon class="text-base text-emerald-400">psychology</mat-icon>
                <span>Live Concept Coach while typing</span>
              </div>
              <div class="flex items-center gap-2">
                <mat-icon class="text-base text-amber-400">palette</mat-icon>
                <span>Real styled header, cards &amp; footer</span>
              </div>
              <div class="flex items-center gap-2">
                <mat-icon class="text-base text-sky-400">auto_awesome_mosaic</mat-icon>
                <span>3 Student Portfolio Samples</span>
              </div>
              <div class="flex items-center gap-2">
                <mat-icon class="text-base text-rose-400">download</mat-icon>
                <span>Personalize &amp; export .html file</span>
              </div>
            </div>
            <div class="pt-1 flex flex-wrap gap-3">
              <button
                type="button"
                (click)="quizService.openProject1()"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/20 transition-all cursor-pointer"
              >
                <mat-icon class="text-lg">web</mat-icon>
                <span>Start Project 1: Portfolio</span>
              </button>
            </div>
          </div>

          <div class="lg:col-span-6 space-y-4">
            <div class="rounded-2xl overflow-hidden border-2 border-indigo-400/30 shadow-lg bg-slate-950">
              <img
                src="/images/portfolio_project_showcase.jpg"
                alt="Student coding desk showing a Personal Portfolio Website layout"
                class="w-full h-56 sm:h-64 object-cover"
                referrerpolicy="no-referrer"
              />
            </div>
            <div class="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto">
              <pre><code>&lt;header style="background-color:#1e1b4b;color:white;text-align:center;padding:24px;"&gt;
  &lt;h1&gt;Amara Okonkwo&lt;/h1&gt;
  &lt;p style="color:#fde68a;"&gt;Young App Builder in Lagos&lt;/p&gt;
&lt;/header&gt;</code></pre>
            </div>
          </div>
        </div>
      </section>

      <!-- CAREERS IN CODING & PORT HARCOURT PROBLEM-SOLVER SPOTLIGHT -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-emerald-800/70 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 space-y-5">
            <div class="text-xs font-bold text-emerald-300 flex flex-wrap items-center gap-2">
              <span>Real-World Impact</span>
              <span>·</span>
              <span>6 Coding Careers</span>
              <span>·</span>
              <span>Port Harcourt &amp; Nigeria Challenges</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white leading-tight">
              Code Careers &amp; Solving Real Port Harcourt Problems
            </h2>
            <p class="text-sm text-emerald-100 leading-relaxed">
              See how young web builders turn HTML skills into exciting careers and helpful neighborhood websites—from rainy-season flood alerts in Rumuokoro and Mile 1 Market food boards to NEPA/solar study planners and clean-air school clubs across Rivers State and Nigeria.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-emerald-50">
              <div class="flex items-center gap-2">
                <mat-icon class="text-base text-amber-300">work_outline</mat-icon>
                <span>6 real tech careers explained simply</span>
              </div>
              <div class="flex items-center gap-2">
                <mat-icon class="text-base text-emerald-300">flood</mat-icon>
                <span>6 Port Harcourt &amp; Nigeria problem boards</span>
              </div>
              <div class="flex items-center gap-2">
                <mat-icon class="text-base text-sky-300">keyboard</mat-icon>
                <span>Type &amp; preview real community HTML fixes</span>
              </div>
              <div class="flex items-center gap-2">
                <mat-icon class="text-base text-rose-300">edit_location_alt</mat-icon>
                <span>Customize for your own neighborhood</span>
              </div>
            </div>
            <div class="pt-1 flex flex-wrap gap-3">
              <button
                type="button"
                (click)="quizService.openCareersExplorer('careers')"
                class="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl font-extrabold text-sm text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-lg shadow-emerald-400/20 transition-all cursor-pointer"
              >
                <mat-icon class="text-lg">work</mat-icon>
                <span>Explore 6 Coding Careers</span>
              </button>
              <button
                type="button"
                (click)="quizService.openCareersExplorer('problems')"
                class="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl font-extrabold text-sm text-white bg-white/10 hover:bg-white/20 border border-emerald-400/40 transition-all cursor-pointer"
              >
                <mat-icon class="text-lg text-amber-300">public</mat-icon>
                <span>Solve Port Harcourt Problems</span>
              </button>
            </div>
          </div>

          <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div class="rounded-2xl bg-white/10 border border-emerald-700/60 p-4 space-y-1.5">
              <div class="flex items-center gap-2 text-amber-300 text-xs font-bold">
                <mat-icon class="text-base">water_drop</mat-icon>
                <span>Rumuokoro &amp; Ada George</span>
              </div>
              <div class="font-bold text-sm text-white">Rainy-Season Flood &amp; Drain Watch</div>
              <p class="text-xs text-emerald-100/80">Publish safe school-walk routes and blocked gutter reports with clean HTML links.</p>
            </div>

            <div class="rounded-2xl bg-white/10 border border-emerald-700/60 p-4 space-y-1.5">
              <div class="flex items-center gap-2 text-amber-300 text-xs font-bold">
                <mat-icon class="text-base">bolt</mat-icon>
                <span>Elekahia, Rumuola &amp; Nigeria</span>
              </div>
              <div class="font-bold text-sm text-white">NEPA / Solar Study Timetable</div>
              <p class="text-xs text-emerald-100/80">Plan homework and device charging blocks around power hours using styled cards.</p>
            </div>

            <div class="rounded-2xl bg-white/10 border border-emerald-700/60 p-4 space-y-1.5">
              <div class="flex items-center gap-2 text-amber-300 text-xs font-bold">
                <mat-icon class="text-base">directions_bus</mat-icon>
                <span>Choba, Garrison &amp; GRA</span>
              </div>
              <div class="font-bold text-sm text-white">WakaSafe PH Bus &amp; Kekeh Guide</div>
              <p class="text-xs text-emerald-100/80">Help students find trusted daytime fares, park landmarks, and emergency contacts.</p>
            </div>

            <div class="rounded-2xl bg-white/10 border border-emerald-700/60 p-4 space-y-1.5">
              <div class="flex items-center gap-2 text-amber-300 text-xs font-bold">
                <mat-icon class="text-base">eco</mat-icon>
                <span>Mile 1, D-Line &amp; Rivers Schools</span>
              </div>
              <div class="font-bold text-sm text-white">Market Board, Soot Watch &amp; BookSwap</div>
              <p class="text-xs text-emerald-100/80">Build real community pages for fresh food prices, clean air alerts, and textbook sharing.</p>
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
                Ages 7–10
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
                Ages 11–13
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
                Ages 14–17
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
