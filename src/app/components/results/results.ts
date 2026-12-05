import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
  PLATFORM_ID
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import confetti from 'canvas-confetti';
import { QuizService } from '../../services/quiz';
import { CertificateService } from '../../services/certificate';
import { QuizResult } from '../../models/quiz.model';

@Component({
  selector: 'app-results',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    @if (quizService.quizResult(); as result) {
      <div class="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-10">
        
        <!-- CELEBRATION HERO BANNER -->
        <div class="bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden border border-indigo-700/50">
          
          <!-- Decorative background glow -->
          <div class="absolute -right-16 -top-16 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl pointer-events-none"></div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            
            <!-- Left: Trophy & Badge -->
            <div class="md:col-span-5 text-center space-y-4">
              <div class="relative inline-block mx-auto">
                <img
                  src="/images/champion_trophy_gold.jpg"
                  alt="Golden Champion Trophy"
                  class="w-48 sm:w-56 h-auto mx-auto rounded-3xl shadow-2xl border-4 border-amber-300/60 transform hover:rotate-1 transition-transform"
                  referrerpolicy="no-referrer"
                />
                
                <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm font-heading shadow-md">
                  {{ result.achievement }}
                </div>
              </div>
            </div>

            <!-- Right: Congratulations & Scores -->
            <div class="md:col-span-7 space-y-4 text-center md:text-left">
              
              <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-sm">
                <mat-icon class="text-sm">verified</mat-icon>
                <span>Challenge Completed · {{ result.dateCompleted }}</span>
              </div>

              <h1 class="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight text-white leading-tight">
                CONGRATULATIONS, {{ studentFirstName().toUpperCase() }}!
              </h1>

              <p class="text-sm sm:text-base text-indigo-100 leading-relaxed">
                {{ getCelebrationMessage(result.achievement) }}
              </p>

              <!-- Metrics strip -->
              <div class="grid grid-cols-3 gap-3 pt-2">
                <div class="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
                  <div class="text-2xl sm:text-3xl font-extrabold font-mono text-amber-300">
                    {{ result.percentage }}%
                  </div>
                  <div class="text-[11px] font-medium text-indigo-200">Total Score</div>
                </div>

                <div class="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
                  <div class="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-300">
                    {{ result.correctCount }}/{{ result.totalQuestions }}
                  </div>
                  <div class="text-[11px] font-medium text-indigo-200">Correct Answers</div>
                </div>

                <div class="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
                  <div class="text-xs sm:text-sm font-bold text-indigo-100 truncate mt-1">
                    {{ result.student.levelName }}
                  </div>
                  <div class="text-[11px] font-medium text-indigo-200 mt-1">Age Group</div>
                </div>
              </div>

              <!-- Top Primary Action: Download -->
              <div class="pt-3 flex flex-wrap gap-3 justify-center md:justify-start">
                <button
                  type="button"
                  (click)="downloadCertificate()"
                  class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-400/30 transition-all active:scale-95 cursor-pointer"
                >
                  <mat-icon>download</mat-icon>
                  <span>DOWNLOAD MY CERTIFICATE</span>
                </button>

                <button
                  type="button"
                  (click)="shareWin()"
                  class="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl font-bold text-sm text-white bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 transition-all cursor-pointer"
                >
                  <mat-icon>share</mat-icon>
                  <span>SHARE MY WIN</span>
                </button>

                <button
                  type="button"
                  (click)="emailCertificate()"
                  class="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl font-bold text-sm text-white bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 transition-all cursor-pointer"
                >
                  <mat-icon>email</mat-icon>
                  <span>EMAIL MY CERTIFICATE</span>
                </button>
              </div>

            </div>

          </div>

        </div>

        <!-- CERTIFICATE PREVIEW SECTION -->
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
          
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div class="text-xs font-bold uppercase tracking-wider text-amber-600">
                Official Credential Generated
              </div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
                Your Young App Builders Certificate
              </h2>
              <p class="text-xs text-slate-500 mt-0.5">
                Digital Certificate ID: <span class="font-mono font-bold text-slate-800">{{ result.certificateId }}</span>
              </p>
            </div>

            <button
              type="button"
              (click)="downloadCertificate()"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all cursor-pointer whitespace-nowrap"
            >
              <mat-icon class="text-base">file_download</mat-icon>
              <span>Download High-Res PNG</span>
            </button>
          </div>

          <!-- Certificate Canvas Container -->
          <div class="rounded-2xl border-2 border-slate-200 overflow-hidden bg-slate-50 shadow-inner p-2 sm:p-4 text-center">
            <canvas #certCanvas class="max-w-full h-auto mx-auto shadow-md rounded-xl block"></canvas>
          </div>

          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 pt-2">
            <div class="flex items-center gap-2">
              <mat-icon class="text-emerald-600 text-base">verified_user</mat-icon>
              <span>Awarded by Page Solutions Ltd · Verified for school portfolio and WhatsApp sharing</span>
            </div>
            <div class="font-medium">
              Resolution: 2400 x 1700 (High-DPI 300dpi ready)
            </div>
          </div>

        </div>

        <!-- ACTION CARDS FOR SHARING & LEADERBOARD -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- Share to Learning Group card -->
          <div class="p-6 rounded-3xl bg-emerald-50/70 border border-emerald-200/80 space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
                <mat-icon>groups</mat-icon>
              </div>
              <div>
                <h3 class="font-bold text-emerald-950 font-heading text-base">Young App Builders Group</h3>
                <p class="text-xs text-emerald-700">Share your win with mentors & classmates</p>
              </div>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              Show your parents, teachers, and classmates your coding achievement! Download your certificate and post it in your Young App Builders WhatsApp group.
            </p>
            <button
              type="button"
              (click)="shareWin()"
              class="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <mat-icon class="text-base">share</mat-icon>
              <span>Share to Learning Group</span>
            </button>
          </div>

          <!-- Email Certificate card -->
          <div class="p-6 rounded-3xl bg-indigo-50/70 border border-indigo-200/80 space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center">
                <mat-icon>mail</mat-icon>
              </div>
              <div>
                <h3 class="font-bold text-indigo-950 font-heading text-base">Submit to Page Solutions</h3>
                <p class="text-xs text-indigo-700">Official competition submission</p>
              </div>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              Send your official results directly to the Young App Builders team at <span class="font-bold text-indigo-900">techskill.inclusion&#64;gmail.com</span> for recognition in the cohort record!
            </p>
            <button
              type="button"
              (click)="emailCertificate()"
              class="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <mat-icon class="text-base">send</mat-icon>
              <span>Email My Certificate</span>
            </button>
          </div>

        </div>

        <!-- QUESTION-BY-QUESTION REVIEW & CONCEPTS TO REVISE -->
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          
          <div class="space-y-1">
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
              Question-by-Question Review
            </h2>
            <p class="text-xs sm:text-sm text-slate-500">
              Review what you answered and study the key HTML concepts you encountered during the quiz.
            </p>
          </div>

          <div class="space-y-4">
            @for (ans of result.answers; track ans.questionId) {
              <div 
                class="p-5 rounded-2xl border transition-all space-y-3"
                [class.bg-emerald-50/40]="ans.isCorrect"
                [class.border-emerald-200]="ans.isCorrect"
                [class.bg-rose-50/30]="!ans.isCorrect"
                [class.border-rose-200]="!ans.isCorrect"
              >
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-2">
                    <span 
                      class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                      [class.bg-emerald-600]="ans.isCorrect"
                      [class.bg-rose-500]="!ans.isCorrect"
                    >
                      @if (ans.isCorrect) {
                        ✓
                      } @else {
                        ✗
                      }
                    </span>
                    <span class="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      {{ ans.topic }}
                    </span>
                  </div>

                  <span 
                    class="text-xs font-bold px-2.5 py-0.5 rounded-full"
                    [class.bg-emerald-100]="ans.isCorrect"
                    [class.text-emerald-800]="ans.isCorrect"
                    [class.bg-rose-100]="!ans.isCorrect"
                    [class.text-rose-800]="!ans.isCorrect"
                  >
                    {{ ans.isCorrect ? 'Correct (+1)' : 'Needs Revision' }}
                  </span>
                </div>

                <div class="font-bold text-slate-900 text-sm sm:text-base">
                  {{ ans.questionText }}
                </div>

                <div class="text-xs space-y-2 pt-1">
                  @if (ans.questionType === 'code-write') {
                    <div class="space-y-2">
                      <div>
                        <div class="font-bold text-slate-700 mb-1">Your HTML Code:</div>
                        <pre class="p-3 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap"><code>{{ ans.submittedCode || '(No code written)' }}</code></pre>
                      </div>
                      @if (ans.submittedCss !== undefined) {
                        <div>
                          <div class="font-bold text-cyan-800 mb-1">Your styles.css Code:</div>
                          <pre class="p-3 rounded-xl bg-slate-900 text-cyan-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap"><code>{{ ans.submittedCss || '(No CSS written)' }}</code></pre>
                        </div>
                      }
                      @if (!ans.isCorrect && ans.expectedCode) {
                        <div>
                          <div class="font-bold text-emerald-800 mb-1">Example HTML Solution:</div>
                          <pre class="p-3 rounded-xl bg-emerald-950 text-emerald-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap"><code>{{ ans.expectedCode }}</code></pre>
                        </div>
                      }
                      @if (!ans.isCorrect && ans.expectedCss) {
                        <div>
                          <div class="font-bold text-emerald-800 mb-1">Example styles.css Solution:</div>
                          <pre class="p-3 rounded-xl bg-emerald-950 text-cyan-200 font-mono text-xs overflow-x-auto whitespace-pre-wrap"><code>{{ ans.expectedCss }}</code></pre>
                        </div>
                      }
                    </div>
                  } @else {
                    <div class="text-slate-600">
                      <span class="font-bold">Your Answer: </span>
                      <span [class.text-emerald-700]="ans.isCorrect" [class.text-rose-700]="!ans.isCorrect">
                        {{ ans.selectedIndex >= 0 ? ans.options[ans.selectedIndex] : 'No answer selected' }}
                      </span>
                    </div>

                    @if (!ans.isCorrect) {
                      <div class="text-emerald-800 font-semibold">
                        <span class="font-bold">Correct Answer: </span>
                        <span>{{ ans.options[ans.correctIndex] }}</span>
                      </div>
                    }
                  }

                  <div class="p-3 rounded-xl bg-white border border-slate-200/80 text-slate-600 mt-2">
                    <span class="font-bold text-slate-800">Concept Note: </span>
                    <span>{{ ans.explanation }}</span>
                  </div>
                </div>

              </div>
            }
          </div>

        </div>

        <!-- FOOTER ACTIONS -->
        <div class="flex flex-wrap items-center justify-between gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-200">
          <div class="flex flex-wrap items-center gap-3">
            <button
              type="button"
              (click)="quizService.restartQuiz()"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 shadow-sm transition-all cursor-pointer"
            >
              <mat-icon class="text-base">replay</mat-icon>
              <span>Retake Full Quiz</span>
            </button>

            @if (result.incorrectCount > 0) {
              <button
                type="button"
                (click)="quizService.practiceMissedQuestions()"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-amber-950 bg-amber-400 hover:bg-amber-300 shadow-sm transition-all cursor-pointer"
              >
                <mat-icon class="text-base">fitness_center</mat-icon>
                <span>Practice Missed ({{ result.incorrectCount }}) Until Mastery</span>
              </button>
            }

            @if (result.quizId === 'quiz1') {
              <button
                type="button"
                (click)="quizService.switchToQuiz2()"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all cursor-pointer"
              >
                <mat-icon class="text-base">terminal</mat-icon>
                <span>Next: Try Quiz 2 (Write HTML)</span>
              </button>
            }

            @if (result.quizId === 'quiz2') {
              <button
                type="button"
                (click)="quizService.switchToQuiz3()"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-all cursor-pointer"
              >
                <mat-icon class="text-base">image</mat-icon>
                <span>Next: Try Quiz 3 (HTML Images)</span>
              </button>
            }

            @if (result.quizId === 'quiz3') {
              <button
                type="button"
                (click)="quizService.switchToQuiz4()"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-sky-600 hover:bg-sky-700 shadow-sm transition-all cursor-pointer"
              >
                <mat-icon class="text-base">link</mat-icon>
                <span>Next: Try Quiz 4 (HTML Links)</span>
              </button>
            }

            @if (result.quizId === 'quiz4') {
              <button
                type="button"
                (click)="quizService.switchToQuiz5()"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-all cursor-pointer"
              >
                <mat-icon class="text-base">palette</mat-icon>
                <span>Next: Try Quiz 5 (HTML Styles)</span>
              </button>
            }

            @if (result.quizId === 'quiz5') {
              <button
                type="button"
                (click)="quizService.switchToQuiz6()"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-violet-600 hover:bg-violet-700 shadow-sm transition-all cursor-pointer"
              >
                <mat-icon class="text-base">tune</mat-icon>
                <span>Next: Try Quiz 6 (HTML Attributes)</span>
              </button>
            }

            @if (result.quizId !== 'quiz7') {
              <button
                type="button"
                (click)="quizService.switchToQuiz7()"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-cyan-600 hover:bg-cyan-700 shadow-sm transition-all cursor-pointer"
              >
                <mat-icon class="text-base">style</mat-icon>
                <span>Next: Try Quiz 7 (HTML Styles - CSS)</span>
              </button>
            }

            <button
              type="button"
              (click)="quizService.openTypingStudio(result.quizId)"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-indigo-900 bg-indigo-100 hover:bg-indigo-200 border border-indigo-200 shadow-sm transition-all cursor-pointer"
            >
              <mat-icon class="text-base">keyboard</mat-icon>
              <span>Practice Coding Typing Mastery</span>
            </button>

            <button
              type="button"
              (click)="quizService.openProject1()"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-sm transition-all cursor-pointer"
            >
              <mat-icon class="text-base">web</mat-icon>
              <span>Build Project 1: Portfolio Website</span>
            </button>

            <button
              type="button"
              (click)="quizService.openTeachingStudio(result.quizId, result.student.level)"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-indigo-950 bg-indigo-100 hover:bg-indigo-200 border border-indigo-300 shadow-sm transition-all cursor-pointer"
            >
              <mat-icon class="text-base">school</mat-icon>
              <span>Review Topic in Teaching Studio</span>
            </button>

            <button
              type="button"
              (click)="quizService.openCareersExplorer('careers')"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm text-white bg-emerald-700 hover:bg-emerald-800 shadow-sm transition-all cursor-pointer"
            >
              <mat-icon class="text-base">explore</mat-icon>
              <span>Explore Coding Careers &amp; PH Problems</span>
            </button>
          </div>

          <button
            type="button"
            (click)="quizService.setPage('leaderboard')"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-all cursor-pointer"
          >
            <mat-icon class="text-base">leaderboard</mat-icon>
            <span>View Competition Leaderboard</span>
          </button>
        </div>

      </div>

      <!-- EMAIL GUIDE MODAL -->
      @if (showEmailModal()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            
            <div class="flex items-center justify-between pb-3 border-b border-slate-100">
              <div class="flex items-center gap-2.5">
                <div class="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <mat-icon>mail</mat-icon>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 font-heading text-lg">Email My Certificate</h3>
                  <p class="text-xs text-slate-500">To: techskill.inclusion&#64;gmail.com</p>
                </div>
              </div>
              <button 
                (click)="showEmailModal.set(false)"
                class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500"
              >
                ✕
              </button>
            </div>

            <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-2">
              <div class="font-bold flex items-center gap-1.5 text-sm">
                <mat-icon class="text-amber-600 text-base">info</mat-icon>
                <span>Important Step Before Emailing:</span>
              </div>
              <p>
                Since normal email programs cannot automatically attach files from websites, please follow these 2 simple steps:
              </p>
              <ol class="list-decimal pl-4 space-y-1 font-medium">
                <li>Click <strong>"Download Certificate First"</strong> below to save your certificate PNG to your device.</li>
                <li>Click <strong>"Open Email App"</strong> to launch your email client with all your details pre-filled, then attach your downloaded certificate image!</li>
              </ol>
            </div>

            <!-- Pre-filled message preview -->
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 space-y-1">
              <div class="text-[11px] text-slate-400 font-sans font-bold">PRE-FILLED EMAIL PREVIEW</div>
              <div class="font-bold text-slate-900">Subject: Young App Builders HTML Challenge – {{ result.student.fullName }}</div>
              <div class="text-slate-600 pt-1 text-[11px] whitespace-pre-line leading-relaxed">
Hello Young App Builders Team,

I have successfully completed the {{ result.quizTitle }} Challenge.

Here are my results:
Name: {{ result.student.fullName }}
Age: {{ result.student.age }}
Class: {{ result.student.studentClass }}
Score: {{ result.correctCount }} / {{ result.totalQuestions }}
Percentage: {{ result.percentage }}%
Achievement: {{ result.achievement }}

I am excited about learning technology and building websites!
Please find my certificate attached.
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                (click)="downloadCertificate()"
                class="w-full sm:w-1/2 py-3 px-4 rounded-2xl font-bold text-xs text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-colors flex items-center justify-center gap-1.5"
              >
                <mat-icon class="text-sm">download</mat-icon>
                <span>1. Download File</span>
              </button>

              <button
                type="button"
                (click)="launchMailClient(result)"
                class="w-full sm:w-1/2 py-3 px-4 rounded-2xl font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <mat-icon class="text-sm">open_in_new</mat-icon>
                <span>2. Open Email App</span>
              </button>
            </div>

          </div>
        </div>
      }

      <!-- SHARE WHATSAPP MODAL -->
      @if (showShareModal()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div class="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            
            <div class="flex items-center justify-between pb-3 border-b border-slate-100">
              <div class="flex items-center gap-2.5">
                <div class="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <mat-icon>share</mat-icon>
                </div>
                <div>
                  <h3 class="font-bold text-slate-900 font-heading text-lg">Share Your HTML Win!</h3>
                  <p class="text-xs text-slate-500">Young App Builders Community</p>
                </div>
              </div>
              <button 
                (click)="showShareModal.set(false)"
                class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500"
              >
                ✕
              </button>
            </div>

            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Celebrate your coding milestone with your learning group or on WhatsApp!
            </p>

            <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-2">
              <div class="font-bold">How to share on WhatsApp:</div>
              <ol class="list-decimal pl-4 space-y-1 font-medium">
                <li>Download your high-resolution certificate.</li>
                <li>Open WhatsApp and choose the <strong>Young App Builders</strong> learning group or family chat.</li>
                <li>Select the certificate photo from your gallery and send!</li>
              </ol>
            </div>

            <div class="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                (click)="downloadCertificate()"
                class="w-full py-3 px-4 rounded-2xl font-bold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <mat-icon>download</mat-icon>
                <span>Download Certificate PNG</span>
              </button>

              <button
                type="button"
                (click)="showShareModal.set(false)"
                class="w-full py-2.5 px-4 rounded-2xl font-semibold text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      }

    }
  `
})
export class ResultsComponent implements OnInit {
  readonly quizService = inject(QuizService);
  readonly certificateService = inject(CertificateService);
  private platformId = inject(PLATFORM_ID);

  @ViewChild('certCanvas') certCanvasRef?: ElementRef<HTMLCanvasElement>;

  readonly showEmailModal = signal<boolean>(false);
  readonly showShareModal = signal<boolean>(false);

  readonly studentFirstName = computed(() => {
    const fullName = this.quizService.student()?.fullName || 'Champion';
    return fullName.trim().split(/\s+/)[0];
  });

  ngOnInit(): void {
    const result = this.quizService.quizResult();
    if (result && isPlatformBrowser(this.platformId)) {
      // Fire celebratory confetti for good performance!
      if (result.percentage >= 50) {
        this.triggerCelebrationConfetti();
      }

      // Render certificate on canvas after view init
      setTimeout(() => {
        this.renderCertificateCanvas();
      }, 100);
    }
  }

  renderCertificateCanvas(): void {
    const result = this.quizService.quizResult();
    const canvas = this.certCanvasRef?.nativeElement;
    if (result && canvas) {
      this.certificateService.renderCertificate(canvas, result.student, result);
    }
  }

  triggerCelebrationConfetti(): void {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 300);
    } catch {
      // safe fallback if confetti canvas not available
    }
  }

  getCelebrationMessage(achievement: string): string {
    if (achievement.includes('Gold')) {
      return 'Outstanding! You are an HTML superstar. You have earned the Gold HTML Champion award!';
    }
    if (achievement.includes('Silver')) {
      return 'Fantastic work! You are becoming a brilliant web creator. You have earned the Silver HTML Champion award!';
    }
    if (achievement.includes('Bronze')) {
      return 'Well done! You have made great progress. Keep practising and you will become an HTML expert!';
    }
    return 'Great effort! Every great developer starts somewhere. Review what you have learned and try again!';
  }

  downloadCertificate(): void {
    const result = this.quizService.quizResult();
    const canvas = this.certCanvasRef?.nativeElement;
    if (result && canvas) {
      const cleanName = result.student.fullName.replace(/[^a-zA-Z0-9]/g, '_');
      const filename = `Young_App_Builders_Certificate_${cleanName}.png`;
      this.certificateService.downloadCanvasAsPng(canvas, filename);
    }
  }

  shareWin(): void {
    const result = this.quizService.quizResult();
    if (!result) return;

    if (navigator.share) {
      navigator.share({
        title: 'Young App Builders HTML Champion',
        text: `I just completed the Young App Builders HTML Challenge with a score of ${result.percentage}% and earned the ${result.achievement} award! 🚀`,
        url: window.location.href
      }).catch(() => {
        this.showShareModal.set(true);
      });
    } else {
      this.showShareModal.set(true);
    }
  }

  emailCertificate(): void {
    this.showEmailModal.set(true);
  }

  launchMailClient(result: QuizResult): void {
    const recipient = 'techskill.inclusion@gmail.com';
    const subject = encodeURIComponent(`Young App Builders HTML Challenge – ${result.student.fullName}`);
    const body = encodeURIComponent(
`Hello Young App Builders Team,

I have successfully completed the ${result.quizTitle} Challenge.

Here are my results:

Name: ${result.student.fullName}
Age: ${result.student.age}
Class: ${result.student.studentClass}
Score: ${result.correctCount} / ${result.totalQuestions}
Percentage: ${result.percentage}%
Achievement: ${result.achievement}

I am excited about learning technology and building websites!

Please find my certificate attached.

Thank you,
${result.student.fullName}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    this.showEmailModal.set(false);
  }
}
