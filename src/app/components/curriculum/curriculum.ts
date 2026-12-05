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

      <!-- QUIZ 2 STUDY SPOTLIGHT: WRITING YOUR FIRST HTML CODE -->
      <div class="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-indigo-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 space-y-4">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-300">
            Quiz 2 Study Guide · Practice Unto Mastery
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Your Very First HTML Webpage
          </h2>
          <p class="text-xs sm:text-sm text-indigo-100 leading-relaxed">
            Every webpage follows this classic 7-part blueprint. Study each line carefully, then jump into <strong>Quiz 2</strong> to write and preview it live!
          </p>
          <ul class="text-xs text-slate-300 space-y-1.5">
            <li><span class="font-mono text-amber-300">&lt;!DOCTYPE html&gt;</span> — Tells the browser this is modern HTML5</li>
            <li><span class="font-mono text-amber-300">&lt;html&gt;...&lt;/html&gt;</span> — Wraps the entire webpage container</li>
            <li><span class="font-mono text-amber-300">&lt;body&gt;...&lt;/body&gt;</span> — Holds everything visible on the screen</li>
            <li><span class="font-mono text-amber-300">&lt;h1&gt;...&lt;/h1&gt;</span> &amp; <span class="font-mono text-amber-300">&lt;p&gt;...&lt;/p&gt;</span> — Your heading and paragraph!</li>
          </ul>
          <div class="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              (click)="quizService.startQuizRegistration('quiz2')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">terminal</mat-icon>
              <span>Practice This in Quiz 2 &rarr;</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTeachingStudio('quiz2')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-indigo-600/80 hover:bg-indigo-600 border border-indigo-400/40 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">school</mat-icon>
              <span>Interactive Lesson</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTypingStudio('quiz2')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-amber-200 bg-white/10 hover:bg-white/20 border border-amber-300/30 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">keyboard</mat-icon>
              <span>Typing Mastery</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="rounded-2xl bg-slate-950 border border-slate-800 p-5 font-mono text-xs sm:text-sm text-amber-300 leading-relaxed overflow-x-auto">
            <div class="text-[11px] text-slate-500 pb-2 mb-3 border-b border-slate-800">index.html · Starter Blueprint</div>
            <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;

&lt;h1&gt;My First Heading&lt;/h1&gt;
&lt;p&gt;My first paragraph.&lt;/p&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
          </div>
        </div>
      </div>

      <!-- QUIZ 3 STUDY SPOTLIGHT: HTML IMAGES -->
      <div class="bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 space-y-4">
          <div class="text-xs font-bold uppercase tracking-wider text-emerald-300">
            Quiz 3 Study Guide · HTML Images Mastery
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Adding Pictures with &lt;img&gt;
          </h2>
          <p class="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            HTML images are defined with the empty <span class="font-mono text-emerald-300">&lt;img&gt;</span> tag (no closing tag!). Four attributes tell the browser what to display and how big it should be:
          </p>
          <ul class="text-xs text-slate-300 space-y-1.5">
            <li><span class="font-mono text-emerald-300">src="w3schools.jpg"</span> — Source file path of the picture</li>
            <li><span class="font-mono text-emerald-300">alt="W3Schools.com"</span> — Alternative text for accessibility &amp; fallback</li>
            <li><span class="font-mono text-emerald-300">width="104"</span> — Sets the image width in pixels</li>
            <li><span class="font-mono text-emerald-300">height="142"</span> — Sets the image height in pixels</li>
          </ul>
          <div class="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              (click)="quizService.startQuizRegistration('quiz3')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">image</mat-icon>
              <span>Practice This in Quiz 3 &rarr;</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTeachingStudio('quiz3')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-emerald-700/80 hover:bg-emerald-700 border border-emerald-400/40 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">school</mat-icon>
              <span>Interactive Lesson</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTypingStudio('quiz3')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-emerald-200 bg-white/10 hover:bg-white/20 border border-emerald-300/30 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">keyboard</mat-icon>
              <span>Typing Mastery</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="rounded-2xl bg-slate-950 border border-slate-800 p-5 font-mono text-xs sm:text-sm text-emerald-300 leading-relaxed overflow-x-auto">
            <div class="text-[11px] text-slate-500 pb-2 mb-3 border-b border-slate-800">html_images.html · &lt;img&gt; Example</div>
            <pre><code>&lt;img
  src="w3schools.jpg"
  alt="W3Schools.com"
  width="104"
  height="142"&gt;</code></pre>
          </div>
        </div>
      </div>

      <!-- QUIZ 4 STUDY SPOTLIGHT: HTML LINKS -->
      <div class="bg-gradient-to-br from-sky-950 via-slate-900 to-blue-950 text-white rounded-3xl p-6 sm:p-8 border border-sky-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 space-y-4">
          <div class="text-xs font-bold uppercase tracking-wider text-sky-300">
            Quiz 4 Study Guide · HTML Links Mastery
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Connecting Pages with &lt;a&gt;
          </h2>
          <p class="text-xs sm:text-sm text-sky-100 leading-relaxed">
            HTML links are defined with the <span class="font-mono text-sky-300">&lt;a&gt;</span> (anchor) tag! Everything between <span class="font-mono text-sky-300">&lt;a&gt;</span> and <span class="font-mono text-sky-300">&lt;/a&gt;</span> becomes clickable:
          </p>
          <ul class="text-xs text-slate-300 space-y-1.5">
            <li><span class="font-mono text-sky-300">&lt;a&gt;...&lt;/a&gt;</span> — Anchor element wrapping the clickable link</li>
            <li><span class="font-mono text-sky-300">href="https://www.w3schools.com"</span> — Destination web address (URL)</li>
            <li><span class="font-mono text-sky-300">This is a link</span> — Visible text visitors see and click</li>
          </ul>
          <div class="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              (click)="quizService.startQuizRegistration('quiz4')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-slate-950 bg-sky-400 hover:bg-sky-300 shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">link</mat-icon>
              <span>Practice This in Quiz 4 &rarr;</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTeachingStudio('quiz4')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-sky-700/80 hover:bg-sky-700 border border-sky-400/40 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">school</mat-icon>
              <span>Interactive Lesson</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTypingStudio('quiz4')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-sky-200 bg-white/10 hover:bg-white/20 border border-sky-300/30 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">keyboard</mat-icon>
              <span>Typing Mastery</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="rounded-2xl bg-slate-950 border border-slate-800 p-5 font-mono text-xs sm:text-sm text-sky-300 leading-relaxed overflow-x-auto">
            <div class="text-[11px] text-slate-500 pb-2 mb-3 border-b border-slate-800">html_links.html · &lt;a&gt; Example</div>
            <pre><code>&lt;a href="https://www.w3schools.com"&gt;
  This is a link
&lt;/a&gt;</code></pre>
          </div>
        </div>
      </div>

      <!-- QUIZ 5 STUDY SPOTLIGHT: HTML STYLES -->
      <div class="bg-gradient-to-br from-rose-950 via-slate-900 to-purple-950 text-white rounded-3xl p-6 sm:p-8 border border-rose-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 space-y-4">
          <div class="text-xs font-bold uppercase tracking-wider text-rose-300">
            Quiz 5 Study Guide · HTML Styles Mastery
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Styling Elements with style="property:value;"
          </h2>
          <p class="text-xs sm:text-sm text-rose-100 leading-relaxed">
            The HTML <span class="font-mono text-rose-300">style</span> attribute adds colors, fonts, text sizes, and alignment using a CSS property and value:
          </p>
          <ul class="text-xs text-slate-300 space-y-1.5">
            <li><span class="font-mono text-rose-300">background-color:powderblue;</span> — Background color for &lt;body&gt;, &lt;h1&gt;, or &lt;p&gt;</li>
            <li><span class="font-mono text-rose-300">color:blue;</span> / <span class="font-mono text-rose-300">color:red;</span> — Text color for an element</li>
            <li><span class="font-mono text-rose-300">font-family:verdana;</span> / <span class="font-mono text-rose-300">courier;</span> — Font typeface</li>
            <li><span class="font-mono text-rose-300">font-size:300%;</span> / <span class="font-mono text-rose-300">160%;</span> — Text size</li>
            <li><span class="font-mono text-rose-300">text-align:center;</span> — Horizontal text alignment</li>
          </ul>
          <div class="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              (click)="quizService.startQuizRegistration('quiz5')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-slate-950 bg-rose-400 hover:bg-rose-300 shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">palette</mat-icon>
              <span>Practice This in Quiz 5 &rarr;</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTeachingStudio('quiz5')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-rose-700/80 hover:bg-rose-700 border border-rose-400/40 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">school</mat-icon>
              <span>Interactive Lesson</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTypingStudio('quiz5')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-rose-200 bg-white/10 hover:bg-white/20 border border-rose-300/30 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">keyboard</mat-icon>
              <span>Typing Mastery</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="rounded-2xl bg-slate-950 border border-slate-800 p-5 font-mono text-xs sm:text-sm text-rose-300 leading-relaxed overflow-x-auto">
            <div class="text-[11px] text-slate-500 pb-2 mb-3 border-b border-slate-800">html_styles.html · Style Examples</div>
            <pre><code>&lt;body style="background-color:powderblue;"&gt;

&lt;h1 style="color:blue;font-family:verdana;font-size:300%;text-align:center;"&gt;
  This is a heading
&lt;/h1&gt;

&lt;p style="color:red;font-family:courier;font-size:160%;text-align:center;"&gt;
  This is a paragraph.
&lt;/p&gt;

&lt;/body&gt;</code></pre>
          </div>
        </div>
      </div>

      <!-- QUIZ 6 STUDY SPOTLIGHT: HTML ATTRIBUTES -->
      <div class="bg-gradient-to-br from-violet-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-violet-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 space-y-4">
          <div class="text-xs font-bold uppercase tracking-wider text-violet-300">
            Quiz 6 Study Guide · HTML Attributes Mastery
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Attributes Provide Extra Info in Start Tags
          </h2>
          <p class="text-xs sm:text-sm text-violet-100 leading-relaxed">
            All HTML elements can have attributes written as <span class="font-mono text-violet-300">name="value"</span> pairs in the start tag:
          </p>
          <ul class="text-xs text-slate-300 space-y-1.5">
            <li><span class="font-mono text-violet-300">href</span> &amp; <span class="font-mono text-violet-300">src</span> — Link URLs &amp; image paths (prefer relative URLs!)</li>
            <li><span class="font-mono text-violet-300">width</span>, <span class="font-mono text-violet-300">height</span> &amp; <span class="font-mono text-violet-300">alt</span> — Image pixel dimensions &amp; fallback text</li>
            <li><span class="font-mono text-violet-300">style</span> &amp; <span class="font-mono text-violet-300">lang="en-US"</span> — Inline CSS styling &amp; page language/country</li>
            <li><span class="font-mono text-violet-300">title="I'm a tooltip"</span> — Extra hover tooltip info</li>
            <li>Always use <strong>lowercase</strong> names and <strong>quote</strong> values (double or single quotes)!</li>
          </ul>
          <div class="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              (click)="quizService.startQuizRegistration('quiz6')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-slate-950 bg-violet-400 hover:bg-violet-300 shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">tune</mat-icon>
              <span>Practice This in Quiz 6 &rarr;</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTeachingStudio('quiz6')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-violet-700/80 hover:bg-violet-700 border border-violet-400/40 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">school</mat-icon>
              <span>Interactive Lesson</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTypingStudio('quiz6')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-violet-200 bg-white/10 hover:bg-white/20 border border-violet-300/30 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">keyboard</mat-icon>
              <span>Typing Mastery</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="rounded-2xl bg-slate-950 border border-slate-800 p-5 font-mono text-xs sm:text-sm text-violet-300 leading-relaxed overflow-x-auto">
            <div class="text-[11px] text-slate-500 pb-2 mb-3 border-b border-slate-800">html_attributes.html · Attribute Examples</div>
            <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en-US"&gt;
&lt;body&gt;
  &lt;a href="https://www.w3schools.com"&gt;Visit W3Schools&lt;/a&gt;
  &lt;img src="img_girl.jpg" alt="Girl with a jacket" width="500" height="600"&gt;
  &lt;p style="color:red;"&gt;This is a red paragraph.&lt;/p&gt;
  &lt;p title="I'm a tooltip"&gt;This is a paragraph.&lt;/p&gt;
  &lt;p title='John "ShotGun" Nelson'&gt;Quotes inside quotes!&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
          </div>
        </div>
      </div>

      <!-- QUIZ 7 STUDY SPOTLIGHT: HTML STYLES - CSS -->
      <div class="bg-gradient-to-br from-cyan-950 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 border border-cyan-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 space-y-4">
          <div class="text-xs font-bold uppercase tracking-wider text-cyan-300">
            Quiz 7 Study Guide · HTML Styles - CSS
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Cascading Style Sheets: Inline, Internal, External &amp; Box Model
          </h2>
          <p class="text-xs sm:text-sm text-cyan-100 leading-relaxed">
            <strong>CSS (Cascading Style Sheets)</strong> formats webpage layout—parent styles on <span class="font-mono text-cyan-300">body</span> cascade to child elements unless overridden! Add CSS in 3 ways:
          </p>
          <ul class="text-xs text-slate-300 space-y-1.5">
            <li><span class="font-mono text-cyan-300">style="..."</span> — Inline CSS on one single HTML element</li>
            <li><span class="font-mono text-cyan-300">&lt;style&gt;...&lt;/style&gt;</span> inside <span class="font-mono text-cyan-300">&lt;head&gt;</span> — Internal CSS for one HTML page</li>
            <li><span class="font-mono text-cyan-300">&lt;link rel="stylesheet" href="styles.css"&gt;</span> — External CSS file (pure CSS only, zero HTML tags!)</li>
            <li><span class="font-mono text-cyan-300">border</span>, <span class="font-mono text-cyan-300">padding</span> (inside border) &amp; <span class="font-mono text-cyan-300">margin</span> (outside border)</li>
            <li>Paths: full URL (<span class="font-mono text-cyan-300">https://...</span>), root folder (<span class="font-mono text-cyan-300">/html/styles.css</span>), or same folder (<span class="font-mono text-cyan-300">styles.css</span>)</li>
          </ul>
          <div class="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              (click)="quizService.startQuizRegistration('quiz7')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">style</mat-icon>
              <span>Practice This in Quiz 7 &rarr;</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTeachingStudio('quiz7')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-cyan-700/80 hover:bg-cyan-700 border border-cyan-400/40 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">school</mat-icon>
              <span>Interactive Lesson</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTypingStudio('quiz7')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-cyan-200 bg-white/10 hover:bg-white/20 border border-cyan-300/30 transition-all cursor-pointer"
            >
              <mat-icon class="text-lg">keyboard</mat-icon>
              <span>Typing Mastery</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-6 space-y-3">
          <div class="rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-amber-300 leading-relaxed overflow-x-auto">
            <div class="text-[11px] text-slate-400 pb-2 mb-2 border-b border-slate-800">index.html · Link External CSS inside &lt;head&gt;</div>
            <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;link rel="stylesheet" href="styles.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;This is a heading&lt;/h1&gt;
  &lt;p&gt;This is a paragraph.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
          </div>
          <div class="rounded-2xl bg-slate-950 border border-cyan-800/70 p-4 font-mono text-xs text-cyan-300 leading-relaxed overflow-x-auto">
            <div class="text-[11px] text-cyan-400 pb-2 mb-2 border-b border-slate-800">styles.css · Pure CSS (No HTML tags!)</div>
            <pre><code>body &#123; background-color: powderblue; &#125;
h1 &#123; color: blue; font-family: verdana; font-size: 300%; &#125;
p &#123;
  color: red; font-family: courier; font-size: 160%;
  border: 2px solid powderblue; padding: 30px; margin: 50px;
&#125;</code></pre>
          </div>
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

          <div class="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              (click)="quizService.openTeachingStudio('quiz1')"
              class="px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm text-amber-950 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <mat-icon class="text-base">school</mat-icon>
              <span>Teaching Studio (Lessons)</span>
            </button>
            <button
              type="button"
              (click)="quizService.openTypingStudio('quiz1')"
              class="px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <mat-icon class="text-base">keyboard</mat-icon>
              <span>Quiz 1 Typing Mastery</span>
            </button>
            <button
              type="button"
              (click)="quizService.setPage('register')"
              class="px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all cursor-pointer whitespace-nowrap"
            >
              Start Quiz Now &rarr;
            </button>
          </div>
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
