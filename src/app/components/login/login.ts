import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { QuizService } from '../../services/quiz';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule],
  template: `
    <div class="max-w-md mx-auto px-4 py-10 sm:py-16">
      <div class="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
        <!-- Header Banner -->
        <div class="bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 p-7 text-white">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <mat-icon class="text-2xl">lock_open</mat-icon>
            </div>
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-amber-200">
                Young App Builders Portal
              </div>
              <h1 class="text-2xl font-extrabold font-heading leading-tight">
                Sign In to Continue
              </h1>
            </div>
          </div>
          <p class="text-xs sm:text-sm text-indigo-100 leading-relaxed">
            Enter your username and password to access lessons, quizzes, coding labs, and track your progress.
          </p>
        </div>

        <!-- Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="p-6 sm:p-8 space-y-5">
          @if (errorMessage()) {
            <div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5">
              <mat-icon class="text-rose-600 text-lg shrink-0 mt-0.5">error_outline</mat-icon>
              <span>{{ errorMessage() }}</span>
            </div>
          }

          <div class="space-y-1.5">
            <label for="username" class="block text-sm font-bold text-slate-800">
              Username
            </label>
            <div class="relative">
              <input
                id="username"
                type="text"
                formControlName="username"
                autocomplete="username"
                placeholder="e.g. amina.b or admin"
                class="w-full px-4 py-3.5 pl-11 rounded-2xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-slate-900 text-sm font-medium transition-all"
              />
              <mat-icon class="absolute left-3.5 top-3.5 text-slate-400 text-xl pointer-events-none">
                person
              </mat-icon>
            </div>
          </div>

          <div class="space-y-1.5">
            <label for="password" class="block text-sm font-bold text-slate-800">
              Password
            </label>
            <div class="relative">
              <input
                id="password"
                [type]="showPassword() ? 'text' : 'password'"
                formControlName="password"
                autocomplete="current-password"
                placeholder="Enter your password"
                class="w-full px-4 py-3.5 pl-11 pr-11 rounded-2xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-slate-900 text-sm font-medium transition-all"
              />
              <mat-icon class="absolute left-3.5 top-3.5 text-slate-400 text-xl pointer-events-none">
                vpn_key
              </mat-icon>
              <button
                type="button"
                (click)="showPassword.set(!showPassword())"
                class="absolute right-3 top-3 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
              >
                <mat-icon class="text-xl">{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
            </div>
          </div>

          <button
            type="submit"
            [disabled]="authService.authLoading()"
            class="w-full py-3.5 px-6 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 hover:opacity-95 disabled:opacity-60 rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <mat-icon>{{ authService.authLoading() ? 'hourglass_top' : 'login' }}</mat-icon>
            <span>{{ authService.authLoading() ? 'Signing In...' : 'Sign In' }}</span>
          </button>

          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
            <div class="font-bold text-slate-800 flex items-center gap-1.5">
              <mat-icon class="text-indigo-600 text-base">info</mat-icon>
              <span>Need an account?</span>
            </div>
            <p class="leading-relaxed">
              Student accounts and passwords are created by your Young App Builders admin or instructor so your progress stays safely saved to your profile.
            </p>
          </div>

          <div class="text-center pt-1">
            <button
              type="button"
              (click)="quizService.setPage('landing')"
              class="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              &larr; Back to Home
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class LoginComponent {
  readonly authService = inject(SupabaseAuthService);
  readonly quizService = inject(QuizService);

  readonly showPassword = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly loginForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  async onSubmit(): Promise<void> {
    this.errorMessage.set(null);
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorMessage.set('Please enter both your username and password.');
      return;
    }

    const username = this.loginForm.value.username?.trim() ?? '';
    const password = this.loginForm.value.password ?? '';

    const result = await this.authService.signIn(username, password);
    if (result.error || !result.profile) {
      this.errorMessage.set(result.error ?? 'Sign in failed.');
      return;
    }

    const pending = this.authService.pendingPage();
    this.authService.pendingPage.set(null);

    if (pending && pending !== 'login') {
      if (pending === 'admin' && result.profile.role !== 'admin') {
        this.quizService.setPage('progress');
      } else {
        this.quizService.setPage(pending);
      }
      return;
    }

    this.quizService.setPage(result.profile.role === 'admin' ? 'admin' : 'progress');
  }
}
