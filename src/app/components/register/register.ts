import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { LEVEL_INFO, QUIZ_CATALOG } from '../../data/questions.data';
import { DifficultyLevel, QuizCategoryMode, QuizId } from '../../models/quiz.model';

@Component({
  selector: 'app-register',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule],
  template: `
    <div class="max-w-xl mx-auto px-4 py-8 sm:py-12">
      
      <div class="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
        
        <!-- Top decorative banner -->
        <div class="bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 p-6 sm:p-8 text-white relative">
          <div class="flex items-center gap-3 mb-2">
            <div class="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <mat-icon class="text-2xl">badge</mat-icon>
            </div>
            <span class="text-xs font-bold uppercase tracking-wider text-amber-200">
              Student Registration
            </span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            First, Let's Get to Know You!
          </h2>
          <p class="text-xs sm:text-sm text-indigo-100 mt-1">
            Great! Let's get you ready for your coding challenge.
          </p>
        </div>

        <!-- Registration Form -->
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="p-6 sm:p-8 space-y-6">
          
          <!-- Validation alert if attempted submit with errors -->
          @if (formError()) {
            <div class="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-3 animate-shake">
              <mat-icon class="text-rose-600 text-lg shrink-0 mt-0.5">error_outline</mat-icon>
              <div>
                <div class="font-bold">Please check your details:</div>
                <div>{{ formError() }}</div>
              </div>
            </div>
          }

          <!-- Quiz Selection -->
          <div class="space-y-2">
            <div class="block text-sm font-bold text-slate-800">
              Choose Your Quiz Challenge <span class="text-rose-500">*</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                (click)="chooseQuiz('quiz1')"
                class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-indigo-600]="selectedQuiz() === 'quiz1'"
                [class.bg-indigo-50]="selectedQuiz() === 'quiz1'"
                [class.border-slate-200]="selectedQuiz() !== 'quiz1'"
                [class.bg-white]="selectedQuiz() !== 'quiz1'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-indigo-700 uppercase">Quiz 1</span>
                  @if (selectedQuiz() === 'quiz1') {
                    <mat-icon class="text-indigo-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-sm font-bold text-slate-900 font-heading">HTML Foundations</div>
                <div class="text-[11px] text-slate-500">Concepts &amp; browsers</div>
              </button>

              <button
                type="button"
                (click)="chooseQuiz('quiz2')"
                class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-amber-500]="selectedQuiz() === 'quiz2'"
                [class.bg-amber-50]="selectedQuiz() === 'quiz2'"
                [class.border-slate-200]="selectedQuiz() !== 'quiz2'"
                [class.bg-white]="selectedQuiz() !== 'quiz2'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-amber-700 uppercase">Quiz 2</span>
                  @if (selectedQuiz() === 'quiz2') {
                    <mat-icon class="text-amber-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-sm font-bold text-slate-900 font-heading">Write First HTML</div>
                <div class="text-[11px] text-slate-500">Page skeleton &amp; preview</div>
              </button>

              <button
                type="button"
                (click)="chooseQuiz('quiz3')"
                class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-emerald-600]="selectedQuiz() === 'quiz3'"
                [class.bg-emerald-50]="selectedQuiz() === 'quiz3'"
                [class.border-slate-200]="selectedQuiz() !== 'quiz3'"
                [class.bg-white]="selectedQuiz() !== 'quiz3'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-emerald-700 uppercase">Quiz 3</span>
                  @if (selectedQuiz() === 'quiz3') {
                    <mat-icon class="text-emerald-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-sm font-bold text-slate-900 font-heading">HTML Images</div>
                <div class="text-[11px] text-slate-500">&lt;img&gt;, src, alt &amp; size</div>
              </button>

              <button
                type="button"
                (click)="chooseQuiz('quiz4')"
                class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-sky-600]="selectedQuiz() === 'quiz4'"
                [class.bg-sky-50]="selectedQuiz() === 'quiz4'"
                [class.border-slate-200]="selectedQuiz() !== 'quiz4'"
                [class.bg-white]="selectedQuiz() !== 'quiz4'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-sky-700 uppercase">Quiz 4</span>
                  @if (selectedQuiz() === 'quiz4') {
                    <mat-icon class="text-sky-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-sm font-bold text-slate-900 font-heading">HTML Links</div>
                <div class="text-[11px] text-slate-500">&lt;a&gt;, href &amp; link text</div>
              </button>

              <button
                type="button"
                (click)="chooseQuiz('quiz5')"
                class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-rose-600]="selectedQuiz() === 'quiz5'"
                [class.bg-rose-50]="selectedQuiz() === 'quiz5'"
                [class.border-slate-200]="selectedQuiz() !== 'quiz5'"
                [class.bg-white]="selectedQuiz() !== 'quiz5'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-rose-700 uppercase">Quiz 5</span>
                  @if (selectedQuiz() === 'quiz5') {
                    <mat-icon class="text-rose-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-sm font-bold text-slate-900 font-heading">HTML Styles</div>
                <div class="text-[11px] text-slate-500">style="property:value;" · colors &amp; fonts</div>
              </button>

              <button
                type="button"
                (click)="chooseQuiz('quiz6')"
                class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-violet-600]="selectedQuiz() === 'quiz6'"
                [class.bg-violet-50]="selectedQuiz() === 'quiz6'"
                [class.border-slate-200]="selectedQuiz() !== 'quiz6'"
                [class.bg-white]="selectedQuiz() !== 'quiz6'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-violet-700 uppercase">Quiz 6</span>
                  @if (selectedQuiz() === 'quiz6') {
                    <mat-icon class="text-violet-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-sm font-bold text-slate-900 font-heading">HTML Attributes</div>
                <div class="text-[11px] text-slate-500">href, src, alt, lang, title &amp; quotes</div>
              </button>

              <button
                type="button"
                (click)="chooseQuiz('quiz7')"
                class="sm:col-span-2 p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-cyan-600]="selectedQuiz() === 'quiz7'"
                [class.bg-cyan-50]="selectedQuiz() === 'quiz7'"
                [class.border-slate-200]="selectedQuiz() !== 'quiz7'"
                [class.bg-white]="selectedQuiz() !== 'quiz7'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-cyan-700 uppercase">Quiz 7</span>
                  @if (selectedQuiz() === 'quiz7') {
                    <mat-icon class="text-cyan-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-sm font-bold text-slate-900 font-heading">HTML Styles – CSS</div>
                <div class="text-[11px] text-slate-500">Inline, Internal &lt;style&gt;, External &lt;link&gt; styles.css, border, padding &amp; margin</div>
              </button>
            </div>

            <!-- Pre-Quiz Warm-Up Hook -->
            <div class="mt-3 p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-start gap-2.5 text-xs text-indigo-950">
                <mat-icon class="text-indigo-600 text-lg shrink-0 mt-0.5">school</mat-icon>
                <div>
                  <div class="font-bold">Want a 5-min Pre-Quiz Warm-Up first?</div>
                  <div class="text-indigo-800/90">
                    Learn {{ quizCatalog[selectedQuiz()].shortTitle }} with story analogies &amp; live HTML before taking the quiz.
                  </div>
                </div>
              </div>
              <button
                type="button"
                (click)="launchTeachingWarmup()"
                class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <mat-icon class="text-sm">play_lesson</mat-icon>
                <span>Open Lesson</span>
              </button>
            </div>
          </div>

          <!-- Category Mode Selection (Quiz vs Coding Typing Mastery) -->
          <div class="space-y-2">
            <div class="block text-sm font-bold text-slate-800">
              Choose Practice Category <span class="text-rose-500">*</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                (click)="chooseCategory('quiz')"
                class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-indigo-600]="selectedCategory() === 'quiz'"
                [class.bg-indigo-50]="selectedCategory() === 'quiz'"
                [class.border-slate-200]="selectedCategory() !== 'quiz'"
                [class.bg-white]="selectedCategory() !== 'quiz'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-indigo-700 uppercase inline-flex items-center gap-1">
                    <mat-icon class="text-sm">quiz</mat-icon>
                    <span>Quiz Challenge</span>
                  </span>
                  @if (selectedCategory() === 'quiz') {
                    <mat-icon class="text-indigo-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-[11px] text-slate-600">
                  Answer questions, build code &amp; earn your certificate
                </div>
              </button>

              <button
                type="button"
                (click)="chooseCategory('typing')"
                class="p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-1"
                [class.border-amber-500]="selectedCategory() === 'typing'"
                [class.bg-amber-50]="selectedCategory() === 'typing'"
                [class.border-slate-200]="selectedCategory() !== 'typing'"
                [class.bg-white]="selectedCategory() !== 'typing'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-amber-800 uppercase inline-flex items-center gap-1">
                    <mat-icon class="text-sm">keyboard</mat-icon>
                    <span>Typing Mastery</span>
                  </span>
                  @if (selectedCategory() === 'typing') {
                    <mat-icon class="text-amber-600 text-base">check_circle</mat-icon>
                  }
                </div>
                <div class="text-[11px] text-slate-600">
                  Type real HTML code across 4 coding mastery levels
                </div>
              </button>
            </div>
          </div>

          <!-- A. Student Name -->
          <div class="space-y-2">
            <label for="fullName" class="block text-sm font-bold text-slate-800">
              Student's Full Name <span class="text-rose-500">*</span>
            </label>
            <div class="relative">
              <input
                id="fullName"
                type="text"
                formControlName="fullName"
                placeholder="Enter your full name"
                class="w-full px-4 py-3.5 pl-11 rounded-2xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-slate-900 text-sm font-medium transition-all"
                [class.border-rose-400]="isFieldInvalid('fullName')"
              />
              <mat-icon class="absolute left-3.5 top-3.5 text-slate-400 text-xl pointer-events-none">
                person
              </mat-icon>
            </div>
            <p class="text-[11px] text-slate-500">
              This name will be proudly printed on your official HTML Champion Certificate!
            </p>
          </div>

          <!-- B. Age Dropdown -->
          <div class="space-y-2">
            <label for="age" class="block text-sm font-bold text-slate-800">
              Age (7 to 17 Years) <span class="text-rose-500">*</span>
            </label>
            <div class="relative">
              <select
                id="age"
                formControlName="age"
                (change)="onAgeChange()"
                class="w-full px-4 py-3.5 pl-11 rounded-2xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-slate-900 text-sm font-medium bg-white appearance-none cursor-pointer transition-all"
                [class.border-rose-400]="isFieldInvalid('age')"
              >
                <option value="" disabled selected>Select your age</option>
                @for (a of availableAges; track a) {
                  <option [value]="a">{{ a }} Years Old</option>
                }
              </select>
              <mat-icon class="absolute left-3.5 top-3.5 text-slate-400 text-xl pointer-events-none">
                cake
              </mat-icon>
              <mat-icon class="absolute right-3.5 top-3.5 text-slate-400 text-xl pointer-events-none">
                expand_more
              </mat-icon>
            </div>
          </div>

          <!-- C. Class Dropdown -->
          <div class="space-y-2">
            <label for="studentClass" class="block text-sm font-bold text-slate-800">
              Class <span class="text-rose-500">*</span>
            </label>
            <div class="relative">
              <select
                id="studentClass"
                formControlName="studentClass"
                class="w-full px-4 py-3.5 pl-11 rounded-2xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-slate-900 text-sm font-medium bg-white appearance-none cursor-pointer transition-all"
                [class.border-rose-400]="isFieldInvalid('studentClass')"
              >
                <option value="" disabled selected>Select your school class</option>
                @for (cls of availableClasses; track cls) {
                  <option [value]="cls">{{ cls }}</option>
                }
              </select>
              <mat-icon class="absolute left-3.5 top-3.5 text-slate-400 text-xl pointer-events-none">
                school
              </mat-icon>
              <mat-icon class="absolute right-3.5 top-3.5 text-slate-400 text-xl pointer-events-none">
                expand_more
              </mat-icon>
            </div>
          </div>

          <!-- Dynamic Difficulty Level Preview -->
          @if (detectedLevel()) {
            <div class="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 space-y-2">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <mat-icon class="text-indigo-600 text-lg">auto_awesome</mat-icon>
                  <span class="text-xs font-bold text-indigo-900">Assigned Challenge Track</span>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-200 text-indigo-800">
                  {{ detectedLevelInfo()?.ageRange }}
                </span>
              </div>
              <div class="text-sm font-extrabold text-indigo-950 font-heading">
                {{ detectedLevelInfo()?.name }}
              </div>
              <p class="text-xs text-indigo-800/80 leading-relaxed">
                {{ detectedLevelInfo()?.description }}
              </p>
            </div>
          }

          <!-- Privacy guarantee notice -->
          <div class="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-500 text-xs">
            <mat-icon class="text-slate-400 text-base shrink-0 mt-0.5">security</mat-icon>
            <div>
              <span>Privacy Safe: We only use your name to print your award certificate. We never ask for phone numbers, addresses, or private data.</span>
            </div>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="w-full py-4 px-6 text-base sm:text-lg font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 hover:opacity-95 rounded-2xl shadow-lg shadow-indigo-300 transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
          >
            <mat-icon>{{ selectedCategory() === 'typing' ? 'keyboard' : 'rocket_launch' }}</mat-icon>
            <span>{{ selectedCategory() === 'typing' ? "LET'S START TYPING MASTERY" : "LET'S START THE QUIZ" }}</span>
          </button>

          <!-- Back to home -->
          <div class="text-center pt-2">
            <button
              type="button"
              (click)="quizService.setPage('landing')"
              class="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              &larr; Return to Welcome Screen
            </button>
          </div>

        </form>

      </div>

    </div>
  `
})
export class RegisterComponent implements OnInit {
  readonly quizService = inject(QuizService);
  readonly authService = inject(SupabaseAuthService);

  readonly availableAges = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

  readonly availableClasses = [
    'Primary 1',
    'Primary 2',
    'Primary 3',
    'Primary 4',
    'Primary 5',
    'Primary 6',
    'JSS 1',
    'JSS 2',
    'JSS 3',
    'SS 1',
    'SS 2',
    'SS 3',
    'Other'
  ];

  readonly registerForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    age: new FormControl<number | ''>('', [Validators.required, Validators.min(7), Validators.max(17)]),
    studentClass: new FormControl('', [Validators.required])
  });

  readonly formError = signal<string | null>(null);
  readonly detectedLevel = signal<DifficultyLevel | null>(null);
  readonly detectedLevelInfo = signal<{ name: string; ageRange: string; description: string; badgeColor: string } | null>(null);
  readonly selectedQuiz = signal<QuizId>('quiz1');
  readonly selectedCategory = signal<QuizCategoryMode>('quiz');
  readonly quizCatalog = QUIZ_CATALOG;

  ngOnInit(): void {
    this.selectedQuiz.set(this.quizService.selectedQuizId());
    this.selectedCategory.set(this.quizService.selectedCategoryMode());

    // Prefill from authenticated profile or existing student state
    const prof = this.authService.profile();
    const existing = this.quizService.student();
    if (prof) {
      this.registerForm.patchValue({
        fullName: prof.full_name,
        age: prof.age ?? existing?.age ?? 10,
        studentClass: prof.student_class ?? existing?.studentClass ?? 'Primary 4'
      });
      this.onAgeChange();
    } else if (existing) {
      this.registerForm.patchValue({
        fullName: existing.fullName,
        age: existing.age,
        studentClass: existing.studentClass
      });
      this.onAgeChange();
    }
  }

  chooseQuiz(quizId: QuizId): void {
    this.selectedQuiz.set(quizId);
    this.quizService.selectQuiz(quizId);
  }

  chooseCategory(mode: QuizCategoryMode): void {
    this.selectedCategory.set(mode);
    this.quizService.selectCategoryMode(mode);
  }

  launchTeachingWarmup(): void {
    const level = this.detectedLevel() ?? this.quizService.activeLevel();
    this.quizService.openTeachingStudio(this.selectedQuiz(), level);
  }

  isFieldInvalid(field: 'fullName' | 'age' | 'studentClass'): boolean {
    const ctrl = this.registerForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onAgeChange(): void {
    const ageVal = Number(this.registerForm.get('age')?.value);
    if (ageVal >= 7 && ageVal <= 17) {
      const level = this.quizService.getDifficultyForAge(ageVal);
      this.detectedLevel.set(level);
      this.detectedLevelInfo.set(LEVEL_INFO[level]);
    } else {
      this.detectedLevel.set(null);
      this.detectedLevelInfo.set(null);
    }
  }

  onSubmit(): void {
    this.formError.set(null);

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      const nameVal = this.registerForm.get('fullName')?.value;
      const ageVal = this.registerForm.get('age')?.value;
      const classVal = this.registerForm.get('studentClass')?.value;

      if (!nameVal) {
        this.formError.set('Please enter your full name for your certificate.');
      } else if (!ageVal) {
        this.formError.set('Please select your age between 7 and 17 years.');
      } else if (!classVal) {
        this.formError.set('Please choose your school class.');
      } else {
        this.formError.set('Please complete all three fields correctly.');
      }
      return;
    }

    const name = this.registerForm.get('fullName')?.value?.trim() || '';
    const age = Number(this.registerForm.get('age')?.value);
    const sClass = this.registerForm.get('studentClass')?.value || '';

    if (age < 7 || age > 17) {
      this.formError.set('This competition is specially designed for students aged 7 to 17.');
      return;
    }

    this.quizService.registerStudent(name, age, sClass, this.selectedQuiz(), this.selectedCategory());
  }
}
