import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from '../../services/quiz';
import { LEVEL_INFO } from '../../data/questions.data';
import { DifficultyLevel } from '../../models/quiz.model';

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
              Age (7 to 14 Years) <span class="text-rose-500">*</span>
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
            <mat-icon>rocket_launch</mat-icon>
            <span>LET'S START THE QUIZ</span>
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

  readonly availableAges = [7, 8, 9, 10, 11, 12, 13, 14];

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
    'Other'
  ];

  readonly registerForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    age: new FormControl<number | ''>('', [Validators.required, Validators.min(7), Validators.max(14)]),
    studentClass: new FormControl('', [Validators.required])
  });

  readonly formError = signal<string | null>(null);
  readonly detectedLevel = signal<DifficultyLevel | null>(null);
  readonly detectedLevelInfo = signal<{ name: string; ageRange: string; description: string; badgeColor: string } | null>(null);

  ngOnInit(): void {
    // If student was already registered, prefill without clearing
    const existing = this.quizService.student();
    if (existing) {
      this.registerForm.patchValue({
        fullName: existing.fullName,
        age: existing.age,
        studentClass: existing.studentClass
      });
      this.onAgeChange();
    }
  }

  isFieldInvalid(field: 'fullName' | 'age' | 'studentClass'): boolean {
    const ctrl = this.registerForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onAgeChange(): void {
    const ageVal = Number(this.registerForm.get('age')?.value);
    if (ageVal >= 7 && ageVal <= 14) {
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
        this.formError.set('Please select your age between 7 and 14 years.');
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

    if (age < 7 || age > 14) {
      this.formError.set('This competition is specially designed for students aged 7 to 14.');
      return;
    }

    this.quizService.registerStudent(name, age, sClass);
  }
}
