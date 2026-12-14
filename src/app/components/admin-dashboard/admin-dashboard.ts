import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import {
  ActivityProgressRecord,
  Instructor,
  LiveMeeting,
  MeetingDay,
  MeetingTargetLevel,
  QuizAttemptRecord,
  ResearchLabProgressRecord,
  ResearchLabUnlockRecord,
  UserProfile,
  UserRole,
} from '../../models/auth.model';
import { RESEARCH_LAB_PROJECTS } from '../../data/research-lab.data';

interface StudentRowSummary {
  profile: UserProfile;
  attempts: QuizAttemptRecord[];
  researchProjects: ResearchLabProgressRecord[];
  uniqueQuizzes: number;
  avgScore: number;
  typingMastered: number;
  project1Done: number;
  lessonsDone: number;
  careersAndProblems: number;
  researchCompleted: number;
}

@Component({
  selector: 'app-admin-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule, DatePipe],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <!-- Top Admin Header -->
      <section class="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="space-y-2">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold">
            <mat-icon class="text-sm">admin_panel_settings</mat-icon>
            <span>YAB Admin Portal · &#64;{{ authService.profile()?.username }}</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold font-heading">
            Student Accounts &amp; Progress Monitor
          </h1>
          <p class="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Create student accounts with passwords, manage admin accounts, and monitor every child's quiz scores, lessons, typing mastery, and projects in real time.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <button
            type="button"
            (click)="openSchedulerTab()"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-extrabold shadow-sm cursor-pointer transition-colors"
          >
            <mat-icon class="text-base">lock_clock</mat-icon>
            <span>Project Unlock Schedule</span>
          </button>
          <button
            type="button"
            (click)="loadAllData()"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer transition-colors"
          >
            <mat-icon class="text-base">refresh</mat-icon>
            <span>{{ loading() ? 'Refreshing...' : 'Refresh Data' }}</span>
          </button>
        </div>
      </section>

      <!-- KPI Summary Strip -->
      <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div class="text-xs font-bold text-slate-500 uppercase">Total Students</div>
          <div class="text-3xl font-extrabold text-slate-900 font-heading mt-1">{{ studentSummaries().length }}</div>
          <div class="text-xs text-emerald-600 font-semibold mt-1">{{ activeStudentsCount() }} active</div>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div class="text-xs font-bold text-slate-500 uppercase">Total Quiz Attempts</div>
          <div class="text-3xl font-extrabold text-indigo-700 font-heading mt-1">{{ allAttempts().length }}</div>
          <div class="text-xs text-slate-500 mt-1">Across all 7 HTML/CSS quizzes</div>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div class="text-xs font-bold text-slate-500 uppercase">Cohort Avg Score</div>
          <div class="text-3xl font-extrabold text-amber-600 font-heading mt-1">{{ cohortAverageScore() }}%</div>
          <div class="text-xs text-slate-500 mt-1">From completed quizzes</div>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div class="text-xs font-bold text-slate-500 uppercase">Admin Accounts</div>
          <div class="text-3xl font-extrabold text-slate-900 font-heading mt-1">{{ adminProfiles().length }}</div>
          <div class="text-xs text-slate-500 mt-1">Authorized YAB instructors</div>
        </div>
      </section>

      <!-- Instructors Manager -->
      <section class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div class="border-b border-slate-100 pb-4">
          <h2 class="text-lg font-extrabold text-slate-900 font-heading flex items-center gap-2">
            <mat-icon class="text-indigo-600">co_present</mat-icon>
            <span>Instructors &amp; Cohorts</span>
          </h2>
          <p class="text-xs text-slate-500">
            Add your instructors (e.g. November Cohort vs New Cohort). Assign each student to an instructor and attach each Friday/Saturday meeting link to that instructor so every child joins the right class automatically.
          </p>
        </div>

        @if (instructorMessage()) {
          <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-semibold flex items-center justify-between">
            <span>{{ instructorMessage() }}</span>
            <button type="button" (click)="instructorMessage.set(null)" class="text-indigo-600 cursor-pointer">
              <mat-icon class="text-base">close</mat-icon>
            </button>
          </div>
        }

        <form [formGroup]="instructorForm" (ngSubmit)="onAddInstructor()" class="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div class="space-y-1">
            <label for="inst-name" class="block text-xs font-bold text-slate-700">Instructor Name *</label>
            <input
              id="inst-name"
              type="text"
              formControlName="fullName"
              placeholder="e.g. Instructor Goodluck"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm"
            />
          </div>
          <div class="space-y-1">
            <label for="inst-cohort" class="block text-xs font-bold text-slate-700">Cohort Label (Optional)</label>
            <input
              id="inst-cohort"
              type="text"
              formControlName="cohortLabel"
              placeholder="e.g. November Cohort"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm"
            />
          </div>
          <button
            type="submit"
            [disabled]="instructorSaving()"
            class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            <mat-icon class="text-base">add_circle</mat-icon>
            <span>{{ instructorSaving() ? 'Adding...' : 'Add Instructor' }}</span>
          </button>
        </form>

        @if (authService.instructors().length > 0) {
          <div class="flex flex-wrap gap-2.5 pt-1">
            @for (inst of authService.instructors(); track inst.id) {
              <div class="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <mat-icon class="text-indigo-600 text-base">person</mat-icon>
                <span class="font-bold text-slate-900">{{ inst.full_name }}</span>
                @if (inst.cohort_label) {
                  <span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-[11px]">{{ inst.cohort_label }}</span>
                }
                <button
                  type="button"
                  (click)="deleteInstructor(inst)"
                  class="text-slate-400 hover:text-rose-600 cursor-pointer ml-1"
                  title="Remove instructor"
                >
                  <mat-icon class="text-sm align-middle">close</mat-icon>
                </button>
              </div>
            }
          </div>
        } @else {
          <p class="text-xs text-slate-400 italic">No instructors added yet. Add your two instructors above to route students to separate meeting links.</p>
        }
      </section>

      <!-- Friday & Saturday Live Meetings Manager -->
      <section class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 class="text-lg font-extrabold text-slate-900 font-heading flex items-center gap-2">
              <mat-icon class="text-emerald-600">videocam</mat-icon>
              <span>Friday &amp; Saturday Live Meetings</span>
            </h2>
            <p class="text-xs text-slate-500">
              Paste your Google Meet, Zoom, or Teams link and set the Start Time. A live popup automatically appears to signed-in students <strong>1 hour before the meeting</strong> every Friday &amp; Saturday.
            </p>
          </div>
          @if (authService.hasLiveMeetingNow()) {
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold self-start">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{{ authService.activeLiveMeetings().length }} Meeting Live Now</span>
            </span>
          }
        </div>

        @if (meetingError()) {
          <div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-2">
            <mat-icon class="text-rose-600 text-lg shrink-0">error_outline</mat-icon>
            <span>{{ meetingError() }}</span>
          </div>
        }

        @if (meetingSuccess()) {
          <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 font-semibold">
              <mat-icon class="text-emerald-600 text-lg">check_circle</mat-icon>
              <span>{{ meetingSuccess() }}</span>
            </div>
            <button type="button" (click)="meetingSuccess.set(null)" class="text-emerald-700 cursor-pointer">
              <mat-icon class="text-base">close</mat-icon>
            </button>
          </div>
        }

        <form [formGroup]="meetingForm" (ngSubmit)="onCreateMeeting()" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div class="space-y-1">
            <label for="m-day" class="block text-xs font-bold text-slate-700">Meeting Day *</label>
            <select
              id="m-day"
              formControlName="dayOfWeek"
              (change)="onMeetingDayChange()"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 text-sm"
            >
              <option value="friday">Friday</option>
              <option value="saturday">Saturday</option>
            </select>
          </div>

          <div class="space-y-1">
            <label for="m-title" class="block text-xs font-bold text-slate-700">Session Title *</label>
            <input
              id="m-title"
              type="text"
              formControlName="title"
              placeholder="e.g. Saturday HTML Champions Live Class"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 text-sm"
            />
          </div>

          <div class="space-y-1">
            <label for="m-time" class="block text-xs font-bold text-slate-700">Start Time * (Popup triggers 1 hr before)</label>
            <div class="flex gap-2">
              <input
                id="m-time"
                type="time"
                formControlName="startTime"
                class="flex-1 px-3 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 text-sm"
              />
              <select
                formControlName="durationMinutes"
                aria-label="Meeting duration"
                class="px-2.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-emerald-600 text-xs font-semibold"
              >
                <option [value]="60">1 hr</option>
                <option [value]="90">1.5 hrs</option>
                <option [value]="120">2 hrs</option>
                <option [value]="180">3 hrs</option>
              </select>
            </div>
          </div>

          <div class="space-y-1 md:col-span-2">
            <label for="m-url" class="block text-xs font-bold text-slate-700">Meeting Link (Google Meet / Zoom / Teams) *</label>
            <input
              id="m-url"
              type="url"
              formControlName="meetingUrl"
              placeholder="https://meet.google.com/abc-defg-hij"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 text-sm font-mono"
            />
          </div>

          <div class="space-y-1">
            <label for="m-instructor" class="block text-xs font-bold text-slate-700">Assigned Instructor (Meeting Route)</label>
            <select
              id="m-instructor"
              formControlName="instructorId"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 text-sm"
            >
              <option value="">All Students (Joint Session)</option>
              @for (inst of authService.instructors(); track inst.id) {
                <option [value]="inst.id">
                  {{ inst.full_name }}{{ inst.cohort_label ? ' (' + inst.cohort_label + ')' : '' }}
                </option>
              }
            </select>
          </div>

          <div class="space-y-1">
            <label for="m-level" class="block text-xs font-bold text-slate-700">Age Track</label>
            <select
              id="m-level"
              formControlName="targetLevel"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 text-sm"
            >
              <option value="all">All Ages (7–17)</option>
              <option value="level1">Little Coders (Ages 7–10)</option>
              <option value="level2">Junior Web Creators (Ages 11–13)</option>
              <option value="level3">Young Web Developers (Ages 14–17)</option>
            </select>
          </div>

          <div class="space-y-1">
            <label for="m-desc" class="block text-xs font-bold text-slate-700">Class Note (Optional)</label>
            <input
              id="m-desc"
              type="text"
              formControlName="description"
              placeholder="e.g. Quiz 3 Images live build"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 text-sm"
            />
          </div>

          <div class="md:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-4 pt-1">
            <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                formControlName="isLive"
                class="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span>Go Live Immediately (students can click Join right away)</span>
            </label>

            <button
              type="submit"
              [disabled]="meetingSaving()"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-bold shadow-sm cursor-pointer transition-colors"
            >
              <mat-icon class="text-base">{{ meetingSaving() ? 'hourglass_top' : 'sensors' }}</mat-icon>
              <span>{{ meetingSaving() ? 'Saving...' : 'Publish Meeting Link' }}</span>
            </button>
          </div>
        </form>

        <!-- Existing Posted Meetings List -->
        @if (authService.liveMeetings().length > 0) {
          <div class="space-y-3 pt-2 border-t border-slate-100">
            <div class="text-xs font-bold text-slate-500 uppercase tracking-wider">Posted Friday &amp; Saturday Meetings</div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              @for (m of authService.liveMeetings(); track m.id) {
                <div
                  class="rounded-2xl border p-4 flex flex-col justify-between gap-3"
                  [class.border-emerald-300]="m.is_live"
                  [class.bg-emerald-50/40]="m.is_live"
                  [class.border-slate-200]="!m.is_live"
                  [class.bg-slate-50/60]="!m.is_live"
                >
                  <div class="space-y-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                        [class.bg-emerald-100]="m.is_live"
                        [class.text-emerald-800]="m.is_live"
                        [class.bg-slate-200]="!m.is_live"
                        [class.text-slate-600]="!m.is_live"
                      >
                        @if (m.is_live) {
                          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span>LIVE NOW</span>
                        } @else {
                          <span>OFFLINE</span>
                        }
                        · {{ m.day_of_week }}
                      </span>
                      @if (m.schedule_time) {
                        <span class="text-xs font-semibold text-slate-500">{{ m.schedule_time }}</span>
                      }
                    </div>
                    <div class="font-bold text-slate-900 text-sm">{{ m.title }}</div>
                    <div class="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                      <mat-icon class="text-xs">co_present</mat-icon>
                      <span>{{ getInstructorLabel(m.instructor_id) }}</span>
                    </div>
                    @if (m.description) {
                      <p class="text-xs text-slate-600">{{ m.description }}</p>
                    }
                    <a
                      [href]="m.meeting_url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="block text-xs font-mono text-indigo-600 hover:underline truncate"
                    >
                      {{ m.meeting_url }}
                    </a>
                  </div>

                  <div class="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      (click)="toggleMeetingLive(m)"
                      class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                      [class.bg-amber-100]="m.is_live"
                      [class.text-amber-900]="m.is_live"
                      [class.hover:bg-amber-200]="m.is_live"
                      [class.bg-emerald-600]="!m.is_live"
                      [class.text-white]="!m.is_live"
                      [class.hover:bg-emerald-700]="!m.is_live"
                    >
                      {{ m.is_live ? 'End / Hide Live' : 'Go Live Now' }}
                    </button>
                    <button
                      type="button"
                      (click)="deleteMeeting(m)"
                      class="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                      title="Delete meeting"
                    >
                      <mat-icon class="text-sm align-middle">delete</mat-icon>
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        }
      </section>

      <!-- Create Account Card -->
      <section class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 class="text-lg font-extrabold text-slate-900 font-heading flex items-center gap-2">
              <mat-icon class="text-indigo-600">person_add</mat-icon>
              <span>Create New Account</span>
            </h2>
            <p class="text-xs text-slate-500">
              Create a login and password for a student or add another YAB admin.
            </p>
          </div>

          <div class="inline-flex rounded-xl bg-slate-100 p-1 self-start">
            <button
              type="button"
              (click)="setCreateRole('student')"
              class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              [class.bg-white]="createRole() === 'student'"
              [class.text-indigo-700]="createRole() === 'student'"
              [class.shadow-sm]="createRole() === 'student'"
              [class.text-slate-600]="createRole() !== 'student'"
            >
              Student Account
            </button>
            <button
              type="button"
              (click)="setCreateRole('admin')"
              class="px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              [class.bg-white]="createRole() === 'admin'"
              [class.text-indigo-700]="createRole() === 'admin'"
              [class.shadow-sm]="createRole() === 'admin'"
              [class.text-slate-600]="createRole() !== 'admin'"
            >
              Admin Account
            </button>
          </div>
        </div>

        @if (createError()) {
          <div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-2">
            <mat-icon class="text-rose-600 text-lg shrink-0">error_outline</mat-icon>
            <span>{{ createError() }}</span>
          </div>
        }

        @if (createdCredentials(); as creds) {
          <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-1">
              <div class="text-sm font-extrabold flex items-center gap-1.5 text-emerald-800">
                <mat-icon class="text-emerald-600 text-lg">check_circle</mat-icon>
                <span>{{ creds.role === 'admin' ? 'Admin' : 'Student' }} Account Created for {{ creds.fullName }}!</span>
              </div>
              <div class="text-xs text-emerald-900">
                Username: <code class="px-1.5 py-0.5 rounded bg-white border border-emerald-200 font-bold">{{ creds.username }}</code>
                &nbsp;·&nbsp;
                Password: <code class="px-1.5 py-0.5 rounded bg-white border border-emerald-200 font-bold">{{ creds.password }}</code>
              </div>
            </div>
            <button
              type="button"
              (click)="copyCredentials(creds.username, creds.password)"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shrink-0"
            >
              <mat-icon class="text-sm">content_copy</mat-icon>
              <span>{{ copiedFlag() ? 'Copied!' : 'Copy Login Details' }}</span>
            </button>
          </div>
        }

        <form [formGroup]="createForm" (ngSubmit)="onCreateAccount()" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div class="space-y-1">
            <label for="c-fullname" class="block text-xs font-bold text-slate-700">Full Name *</label>
            <input
              id="c-fullname"
              type="text"
              formControlName="fullName"
              (blur)="suggestUsernameIfEmpty()"
              placeholder="e.g. Amina Bello"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm"
            />
          </div>

          <div class="space-y-1">
            <label for="c-username" class="block text-xs font-bold text-slate-700">Username *</label>
            <input
              id="c-username"
              type="text"
              formControlName="username"
              placeholder="e.g. amina.bello"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm"
            />
            <p class="text-[11px] text-slate-400">Lowercase letters, numbers, dots, hyphens (min 3 chars)</p>
          </div>

          <div class="space-y-1">
            <label for="c-password" class="block text-xs font-bold text-slate-700">Password *</label>
            <div class="flex gap-2">
              <input
                id="c-password"
                type="text"
                formControlName="password"
                placeholder="Min 6 characters"
                class="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm font-mono"
              />
              <button
                type="button"
                (click)="generatePassword()"
                class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer whitespace-nowrap"
                title="Generate kid-friendly password"
              >
                Generate
              </button>
            </div>
          </div>

          @if (createRole() === 'student') {
            <div class="space-y-1">
              <label for="c-age" class="block text-xs font-bold text-slate-700">Age (7–17) *</label>
              <select
                id="c-age"
                formControlName="age"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm"
              >
                <option value="">Select age</option>
                @for (a of availableAges; track a) {
                  <option [value]="a">{{ a }} Years Old</option>
                }
              </select>
            </div>

            <div class="space-y-1">
              <label for="c-class" class="block text-xs font-bold text-slate-700">Class *</label>
              <select
                id="c-class"
                formControlName="studentClass"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm"
              >
                <option value="">Select class</option>
                @for (cls of availableClasses; track cls) {
                  <option [value]="cls">{{ cls }}</option>
                }
              </select>
            </div>

            <div class="space-y-1">
              <label for="c-city" class="block text-xs font-bold text-slate-700">City (Optional)</label>
              <input
                id="c-city"
                type="text"
                formControlName="city"
                placeholder="e.g. Port Harcourt"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm"
              />
            </div>

            <div class="space-y-1 md:col-span-2 lg:col-span-3">
              <label for="c-instructor" class="block text-xs font-bold text-slate-700">Assigned Instructor (For Live Meetings)</label>
              <select
                id="c-instructor"
                formControlName="instructorId"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-sm"
              >
                <option value="">Unassigned (can assign later)</option>
                @for (inst of authService.instructors(); track inst.id) {
                  <option [value]="inst.id">
                    {{ inst.full_name }}{{ inst.cohort_label ? ' (' + inst.cohort_label + ')' : '' }}
                  </option>
                }
              </select>
            </div>
          }

          <div class="md:col-span-2 lg:col-span-3 pt-2">
            <button
              type="submit"
              [disabled]="submitting()"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-bold shadow-sm cursor-pointer transition-colors"
            >
              <mat-icon class="text-base">{{ submitting() ? 'hourglass_top' : 'person_add' }}</mat-icon>
              <span>{{ submitting() ? 'Creating Account...' : (createRole() === 'admin' ? 'Create Admin Account' : 'Create Student Account') }}</span>
            </button>
          </div>
        </form>
      </section>

      <!-- Tabs: Students Directory vs Admins -->
      <section class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="inline-flex rounded-xl bg-slate-100 p-1 self-start">
            <button
              type="button"
              (click)="activeTab.set('students')"
              class="px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all"
              [class.bg-white]="activeTab() === 'students'"
              [class.text-indigo-700]="activeTab() === 'students'"
              [class.shadow-sm]="activeTab() === 'students'"
              [class.text-slate-600]="activeTab() !== 'students'"
            >
              Students ({{ studentSummaries().length }})
            </button>
            <button
              type="button"
              (click)="openSchedulerTab()"
              class="px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all inline-flex items-center gap-1"
              [class.bg-white]="activeTab() === 'unlocks'"
              [class.text-violet-700]="activeTab() === 'unlocks'"
              [class.shadow-sm]="activeTab() === 'unlocks'"
              [class.text-slate-600]="activeTab() !== 'unlocks'"
            >
              <mat-icon class="text-sm">lock_clock</mat-icon>
              <span>Project Unlock Schedule</span>
            </button>
            <button
              type="button"
              (click)="activeTab.set('admins')"
              class="px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all"
              [class.bg-white]="activeTab() === 'admins'"
              [class.text-indigo-700]="activeTab() === 'admins'"
              [class.shadow-sm]="activeTab() === 'admins'"
              [class.text-slate-600]="activeTab() !== 'admins'"
            >
              Admins ({{ adminProfiles().length }})
            </button>
          </div>

          <div class="relative w-full sm:w-72">
            <input
              type="text"
              [value]="searchQuery()"
              (input)="searchQuery.set($any($event.target).value)"
              placeholder="Search name, username, class..."
              class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
            <mat-icon class="absolute left-2.5 top-2 text-slate-400 text-lg pointer-events-none">search</mat-icon>
          </div>
        </div>

        @if (actionMessage()) {
          <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-semibold flex items-center justify-between">
            <span>{{ actionMessage() }}</span>
            <button type="button" (click)="actionMessage.set(null)" class="text-indigo-600 hover:text-indigo-900 cursor-pointer">
              <mat-icon class="text-base">close</mat-icon>
            </button>
          </div>
        }

        @if (activeTab() === 'students') {
          @if (filteredStudents().length === 0) {
            <div class="text-center py-10 text-slate-500 text-sm">
              No student accounts found yet. Use the form above to create your first student account!
            </div>
          } @else {
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr class="border-b border-slate-200 text-slate-500 text-[11px] uppercase">
                    <th class="py-3 pr-3 font-bold">Student</th>
                    <th class="py-3 pr-3 font-bold">Instructor</th>
                    <th class="py-3 pr-3 font-bold">Class / Age</th>
                    <th class="py-3 pr-3 font-bold">Quizzes</th>
                    <th class="py-3 pr-3 font-bold">Avg Score</th>
                    <th class="py-3 pr-3 font-bold">Activities</th>
                    <th class="py-3 pr-3 font-bold">Status</th>
                    <th class="py-3 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  @for (row of filteredStudents(); track row.profile.id) {
                    <tr class="hover:bg-slate-50/70">
                      <td class="py-3 pr-3">
                        <div class="font-bold text-slate-900">{{ row.profile.full_name }}</div>
                        <div class="text-[11px] font-mono text-indigo-600">&#64;{{ row.profile.username }}</div>
                      </td>
                      <td class="py-3 pr-3">
                        <select
                          [value]="row.profile.instructor_id || ''"
                          (change)="assignStudentInstructor(row.profile, $any($event.target).value)"
                          aria-label="Assign instructor"
                          class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 focus:border-indigo-600 max-w-[180px]"
                        >
                          <option value="">Unassigned</option>
                          @for (inst of authService.instructors(); track inst.id) {
                            <option [value]="inst.id" [selected]="inst.id === row.profile.instructor_id">
                              {{ inst.full_name }}{{ inst.cohort_label ? ' (' + inst.cohort_label + ')' : '' }}
                            </option>
                          }
                        </select>
                      </td>
                      <td class="py-3 pr-3 text-slate-600 whitespace-nowrap">
                        {{ row.profile.student_class || '—' }} · {{ row.profile.age ? row.profile.age + ' yrs' : '—' }}
                      </td>
                      <td class="py-3 pr-3 whitespace-nowrap">
                        <span class="font-bold text-slate-900">{{ row.uniqueQuizzes }}/7</span>
                        <span class="text-[11px] text-slate-400 ml-1">({{ row.attempts.length }} runs)</span>
                      </td>
                      <td class="py-3 pr-3 whitespace-nowrap">
                        <span class="font-extrabold text-indigo-700">{{ row.avgScore }}%</span>
                      </td>
                      <td class="py-3 pr-3 text-[11px] text-slate-600 whitespace-nowrap">
                        Lessons: <strong>{{ row.lessonsDone }}</strong> · Typing: <strong>{{ row.typingMastered }}</strong> · Lab: <strong>{{ row.researchCompleted }}/10</strong>
                      </td>
                      <td class="py-3 pr-3 whitespace-nowrap">
                        <span
                          class="px-2 py-0.5 rounded-full text-[11px] font-bold"
                          [class.bg-emerald-100]="row.profile.is_active"
                          [class.text-emerald-800]="row.profile.is_active"
                          [class.bg-slate-200]="!row.profile.is_active"
                          [class.text-slate-600]="!row.profile.is_active"
                        >
                          {{ row.profile.is_active ? 'Active' : 'Inactive' }}
                        </span>
                      </td>
                      <td class="py-3 text-right whitespace-nowrap space-x-1">
                        <button
                          type="button"
                          (click)="openSchedulerForStudent(row.profile.id)"
                          class="px-2.5 py-1 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold cursor-pointer"
                        >
                          Schedule
                        </button>
                        <button
                          type="button"
                          (click)="selectedStudentId.set(row.profile.id)"
                          class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold cursor-pointer"
                        >
                          Progress
                        </button>
                        <button
                          type="button"
                          (click)="openPasswordReset(row.profile)"
                          class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold cursor-pointer"
                        >
                          Password
                        </button>
                        <button
                          type="button"
                          (click)="toggleActive(row.profile)"
                          class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          {{ row.profile.is_active ? 'Disable' : 'Enable' }}
                        </button>
                        <button
                          type="button"
                          (click)="deleteAccount(row.profile)"
                          class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                          title="Delete account"
                        >
                          <mat-icon class="text-sm align-middle">delete</mat-icon>
                        </button>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        } @else if (activeTab() === 'unlocks') {
          <div id="admin-unlock-scheduler" class="space-y-5">
            @if (studentSummaries().length === 0) {
              <div class="text-center py-10 text-slate-500 text-sm">
                Create a student account first, then pick Research Lab project unlock days here!
              </div>
            } @else {
              <!-- Mode Toggle: By Project (Bulk) vs By Student (Individual) -->
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="inline-flex rounded-xl bg-violet-100/80 p-1">
                  <button
                    type="button"
                    (click)="schedulerMode.set('by-project')"
                    class="px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer transition-all"
                    [class.bg-violet-600]="schedulerMode() === 'by-project'"
                    [class.text-white]="schedulerMode() === 'by-project'"
                    [class.text-violet-900]="schedulerMode() !== 'by-project'"
                  >
                    By Project (Pick Day &amp; Students)
                  </button>
                  <button
                    type="button"
                    (click)="schedulerMode.set('by-student')"
                    class="px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer transition-all"
                    [class.bg-violet-600]="schedulerMode() === 'by-student'"
                    [class.text-white]="schedulerMode() === 'by-student'"
                    [class.text-violet-900]="schedulerMode() !== 'by-student'"
                  >
                    By Student (All 10 Projects)
                  </button>
                </div>
                <span class="text-xs text-slate-500">
                  Date-only scheduling — projects unlock automatically at the start of the chosen day.
                </span>
              </div>

              @if (unlockMessage()) {
                <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center justify-between">
                  <span>{{ unlockMessage() }}</span>
                  <button type="button" (click)="unlockMessage.set(null)" class="text-emerald-700 cursor-pointer">
                    <mat-icon class="text-base">close</mat-icon>
                  </button>
                </div>
              }

              @if (schedulerMode() === 'by-project') {
                <!-- MODE A: BY PROJECT (FAST BULK ASSIGN) -->
                <div class="p-5 rounded-2xl bg-violet-50/70 border border-violet-200/80 space-y-4">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-1">
                      <label for="bulk-project" class="block text-xs font-extrabold uppercase tracking-wider text-violet-800">
                        1. Choose Project
                      </label>
                      <select
                        id="bulk-project"
                        [value]="bulkProjectId()"
                        (change)="bulkProjectId.set($any($event.target).value)"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-violet-300 bg-white text-sm font-bold text-slate-900"
                      >
                        @for (proj of researchLabProjects; track proj.id) {
                          <option [value]="proj.id" [selected]="proj.id === bulkProjectId()">
                            #{{ proj.order }} {{ proj.title }}
                          </option>
                        }
                      </select>
                    </div>

                    <div class="space-y-1">
                      <label for="bulk-date" class="block text-xs font-extrabold uppercase tracking-wider text-violet-800">
                        2. Pick Unlock Day (No Time Needed)
                      </label>
                      <div class="flex flex-wrap items-center gap-2">
                        <input
                          id="bulk-date"
                          type="date"
                          [value]="bulkUnlockDate()"
                          (input)="bulkUnlockDate.set($any($event.target).value)"
                          class="flex-1 min-w-[160px] px-3.5 py-2.5 rounded-xl border border-violet-300 bg-white text-sm font-bold text-slate-900"
                        />
                        <button
                          type="button"
                          (click)="bulkUnlockDate.set(getQuickDateValue('today'))"
                          class="px-2.5 py-2 rounded-xl bg-white hover:bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold cursor-pointer"
                        >
                          Today
                        </button>
                        <button
                          type="button"
                          (click)="bulkUnlockDate.set(getQuickDateValue('friday'))"
                          class="px-2.5 py-2 rounded-xl bg-white hover:bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold cursor-pointer"
                        >
                          Next Fri
                        </button>
                        <button
                          type="button"
                          (click)="bulkUnlockDate.set(getQuickDateValue('saturday'))"
                          class="px-2.5 py-2 rounded-xl bg-white hover:bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold cursor-pointer"
                        >
                          Next Sat
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Step 3: Select Students -->
                  <div class="space-y-3 pt-2 border-t border-violet-200/70">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div class="text-xs font-extrabold uppercase tracking-wider text-violet-800">
                        3. Select Students Who Can Access This Project ({{ bulkSelectedCount() }} selected)
                      </div>
                      <div class="flex flex-wrap items-center gap-2">
                        <select
                          [value]="bulkInstructorFilter()"
                          (change)="bulkInstructorFilter.set($any($event.target).value)"
                          aria-label="Filter students by instructor"
                          class="px-2.5 py-1.5 rounded-lg border border-violet-200 bg-white text-xs font-semibold text-slate-700"
                        >
                          <option value="all">All Instructors</option>
                          @for (inst of authService.instructors(); track inst.id) {
                            <option [value]="inst.id">
                              {{ inst.full_name }}{{ inst.cohort_label ? ' (' + inst.cohort_label + ')' : '' }}
                            </option>
                          }
                        </select>
                        <button
                          type="button"
                          (click)="selectAllBulkStudents()"
                          class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold cursor-pointer"
                        >
                          Select All Shown
                        </button>
                        <button
                          type="button"
                          (click)="clearBulkStudents()"
                          class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1">
                      @for (s of bulkFilteredStudents(); track s.profile.id) {
                        @let rec = getStudentUnlockRecord(s.profile.id, bulkProjectId());
                        @let checked = isBulkStudentSelected(s.profile.id);
                        <label
                          class="flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-all"
                          [class.bg-white]="!checked"
                          [class.border-slate-200]="!checked"
                          [class.bg-violet-100/70]="checked"
                          [class.border-violet-400]="checked"
                        >
                          <input
                            type="checkbox"
                            [checked]="checked"
                            (change)="toggleBulkStudent(s.profile.id)"
                            class="mt-0.5 w-4 h-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                          />
                          <div class="min-w-0 flex-1">
                            <div class="text-xs font-extrabold text-slate-900 truncate">{{ s.profile.full_name }}</div>
                            <div class="text-[11px] text-slate-500 truncate">
                              &#64;{{ s.profile.username }} · {{ s.profile.student_class || 'Student' }}
                            </div>
                            <div class="text-[11px] font-semibold mt-0.5"
                              [class.text-emerald-700]="!!rec"
                              [class.text-slate-400]="!rec"
                            >
                              @if (rec) {
                                Unlocks: {{ rec.unlock_at | date:'EEE, MMM d, y' }}
                              } @else {
                                Not scheduled yet
                              }
                            </div>
                          </div>
                        </label>
                      }
                    </div>

                    <div class="flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        (click)="applyBulkProjectUnlock()"
                        [disabled]="unlockSaving() || bulkSelectedCount() === 0 || !bulkUnlockDate()"
                        class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-sm"
                      >
                        <mat-icon class="text-base">event_available</mat-icon>
                        <span>Set Unlock Day for Selected ({{ bulkSelectedCount() }})</span>
                      </button>
                      @if (bulkProjectOrder() > 1) {
                        <button
                          type="button"
                          (click)="lockBulkProjectForSelected()"
                          [disabled]="unlockSaving() || bulkSelectedCount() === 0"
                          class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 disabled:opacity-50 text-slate-800 text-xs font-bold cursor-pointer"
                        >
                          <mat-icon class="text-base">lock</mat-icon>
                          <span>Lock for Selected ({{ bulkSelectedCount() }})</span>
                        </button>
                      }
                    </div>
                  </div>
                </div>
              } @else {
                <!-- MODE B: BY STUDENT (ALL 10 PROJECTS, AUTO-SAVES ON DATE PICK) -->
                <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 p-4 rounded-2xl bg-violet-50/70 border border-violet-200/80">
                  <div class="space-y-1 flex-1 max-w-md">
                    <label for="sched-student" class="block text-xs font-extrabold uppercase tracking-wider text-violet-800">
                      Select Student to Schedule
                    </label>
                    <select
                      id="sched-student"
                      [value]="schedulerStudentId()"
                      (change)="schedulerStudentId.set($any($event.target).value)"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-violet-300 bg-white text-sm font-bold text-slate-900 focus:border-violet-600"
                    >
                      @for (s of studentSummaries(); track s.profile.id) {
                        <option [value]="s.profile.id" [selected]="s.profile.id === schedulerStudentId()">
                          {{ s.profile.full_name }} (&#64;{{ s.profile.username }} · {{ s.profile.student_class || 'Student' }})
                        </option>
                      }
                    </select>
                  </div>

                  @if (schedulerStudentProfile(); as targetStudent) {
                    <div class="flex flex-wrap items-center gap-2">
                      <div class="space-y-1">
                        <label for="weekly-start-top" class="block text-[11px] font-bold text-violet-800">Weekly Start Day</label>
                        <input
                          id="weekly-start-top"
                          type="date"
                          [value]="weeklyStartDate()"
                          (input)="weeklyStartDate.set($any($event.target).value)"
                          class="px-3 py-2 rounded-xl border border-violet-300 bg-white text-xs font-bold text-slate-800"
                        />
                      </div>
                      <button
                        type="button"
                        (click)="autoScheduleWeekly(targetStudent)"
                        [disabled]="unlockSaving() || !weeklyStartDate()"
                        class="mt-5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                      >
                        Auto-Space Weekly (1–10)
                      </button>
                    </div>
                  }
                </div>

                @if (schedulerStudentProfile(); as targetStudent) {
                  <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    @for (proj of researchLabProjects; track proj.id) {
                      @let unlockRec = getStudentUnlockRecord(targetStudent.id, proj.id);
                      @let status = getAdminProjectUnlockStatus(proj.order, unlockRec);
                      <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col gap-2.5">
                        <div class="flex items-start justify-between gap-2">
                          <div>
                            <div class="text-sm font-extrabold text-slate-900">#{{ proj.order }} {{ proj.title }}</div>
                            <div class="text-xs text-slate-500">
                              @if (unlockRec) {
                                Unlocks: <strong>{{ unlockRec.unlock_at | date:'EEE, MMM d, y' }}</strong>
                              } @else if (proj.order === 1) {
                                Open by default (Project #1)
                              } @else {
                                Locked until you pick a day
                              }
                            </div>
                          </div>
                          <span
                            class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase shrink-0"
                            [class.bg-emerald-100]="status === 'unlocked'"
                            [class.text-emerald-800]="status === 'unlocked'"
                            [class.bg-amber-100]="status === 'scheduled'"
                            [class.text-amber-900]="status === 'scheduled'"
                            [class.bg-slate-200]="status === 'locked'"
                            [class.text-slate-600]="status === 'locked'"
                          >
                            {{ status === 'unlocked' ? 'Unlocked' : (status === 'scheduled' ? 'Scheduled' : 'Locked') }}
                          </span>
                        </div>

                        <div class="flex flex-wrap items-center gap-1.5">
                          <input
                            type="date"
                            [value]="getDraftDate(targetStudent.id, proj.id, unlockRec)"
                            (change)="onStudentDatePicked(targetStudent, proj.id, $any($event.target).value)"
                            class="flex-1 min-w-[155px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800"
                          />
                          <button
                            type="button"
                            (click)="unlockProjectNow(targetStudent, proj.id)"
                            [disabled]="unlockSaving()"
                            class="px-2.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                          >
                            Today
                          </button>
                          <button
                            type="button"
                            (click)="onStudentDatePicked(targetStudent, proj.id, getQuickDateValue('friday'))"
                            [disabled]="unlockSaving()"
                            class="px-2.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold cursor-pointer"
                          >
                            Next Fri
                          </button>
                          <button
                            type="button"
                            (click)="onStudentDatePicked(targetStudent, proj.id, getQuickDateValue('saturday'))"
                            [disabled]="unlockSaving()"
                            class="px-2.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold cursor-pointer"
                          >
                            Next Sat
                          </button>
                          @if (unlockRec && proj.order > 1) {
                            <button
                              type="button"
                              (click)="lockProject(targetStudent, proj.id)"
                              [disabled]="unlockSaving()"
                              class="px-2.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                            >
                              Lock
                            </button>
                          }
                        </div>
                      </div>
                    }
                  </div>
                }
              }
            }
          </div>
        } @else {
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="border-b border-slate-200 text-slate-500 text-[11px] uppercase">
                  <th class="py-3 pr-3 font-bold">Admin Name</th>
                  <th class="py-3 pr-3 font-bold">Username</th>
                  <th class="py-3 pr-3 font-bold">Status</th>
                  <th class="py-3 pr-3 font-bold">Created</th>
                  <th class="py-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                @for (admin of filteredAdmins(); track admin.id) {
                  <tr>
                    <td class="py-3 pr-3 font-bold text-slate-900">{{ admin.full_name }}</td>
                    <td class="py-3 pr-3 font-mono text-indigo-600">&#64;{{ admin.username }}</td>
                    <td class="py-3 pr-3">
                      <span
                        class="px-2 py-0.5 rounded-full text-[11px] font-bold"
                        [class.bg-emerald-100]="admin.is_active"
                        [class.text-emerald-800]="admin.is_active"
                        [class.bg-slate-200]="!admin.is_active"
                        [class.text-slate-600]="!admin.is_active"
                      >
                        {{ admin.is_active ? 'Active' : 'Inactive' }}
                      </span>
                    </td>
                    <td class="py-3 pr-3 text-slate-500">{{ admin.created_at | date:'mediumDate' }}</td>
                    <td class="py-3 text-right space-x-1">
                      <button
                        type="button"
                        (click)="openPasswordReset(admin)"
                        class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold cursor-pointer"
                      >
                        Reset Password
                      </button>
                      @if (admin.id !== authService.profile()?.id) {
                        <button
                          type="button"
                          (click)="toggleActive(admin)"
                          class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          {{ admin.is_active ? 'Disable' : 'Enable' }}
                        </button>
                        <button
                          type="button"
                          (click)="deleteAccount(admin)"
                          class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                        >
                          <mat-icon class="text-sm align-middle">delete</mat-icon>
                        </button>
                      }
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </section>

      <!-- Selected Student Progress Drill-Down -->
      @if (selectedStudentSummary(); as detail) {
        <section class="bg-white rounded-3xl border-2 border-indigo-200 p-6 shadow-md space-y-5">
          <div class="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Student Progress Inspector</span>
              <h3 class="text-xl font-extrabold text-slate-900 font-heading">
                {{ detail.profile.full_name }}
                <span class="text-sm font-mono text-indigo-600 font-semibold ml-1">&#64;{{ detail.profile.username }}</span>
              </h3>
              <p class="text-xs text-slate-500">
                {{ detail.profile.student_class || 'Class N/A' }} · Age {{ detail.profile.age ?? 'N/A' }} · {{ detail.profile.city || 'Nigeria' }}
              </p>
            </div>
            <button
              type="button"
              (click)="selectedStudentId.set(null)"
              class="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
            >
              <mat-icon>close</mat-icon>
            </button>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-6 gap-3">
            <div class="rounded-2xl bg-indigo-50 p-3.5">
              <div class="text-[11px] font-bold text-indigo-700 uppercase">Quizzes</div>
              <div class="text-xl font-extrabold text-indigo-950">{{ detail.uniqueQuizzes }} / 7</div>
            </div>
            <div class="rounded-2xl bg-amber-50 p-3.5">
              <div class="text-[11px] font-bold text-amber-800 uppercase">Avg Score</div>
              <div class="text-xl font-extrabold text-amber-950">{{ detail.avgScore }}%</div>
            </div>
            <div class="rounded-2xl bg-emerald-50 p-3.5">
              <div class="text-[11px] font-bold text-emerald-800 uppercase">Typing Drills</div>
              <div class="text-xl font-extrabold text-emerald-950">{{ detail.typingMastered }}</div>
            </div>
            <div class="rounded-2xl bg-purple-50 p-3.5">
              <div class="text-[11px] font-bold text-purple-800 uppercase">Portfolio Steps</div>
              <div class="text-xl font-extrabold text-purple-950">{{ detail.project1Done }}</div>
            </div>
            <div class="rounded-2xl bg-violet-50 p-3.5">
              <div class="text-[11px] font-bold text-violet-800 uppercase">Research Lab</div>
              <div class="text-xl font-extrabold text-violet-950">{{ detail.researchCompleted }} / 10</div>
            </div>
            <div class="rounded-2xl bg-sky-50 p-3.5">
              <div class="text-[11px] font-bold text-sky-800 uppercase">Lessons &amp; Careers</div>
              <div class="text-xl font-extrabold text-sky-950">{{ detail.lessonsDone + detail.careersAndProblems }}</div>
            </div>
          </div>

          <!-- Per-Student Research Lab Unlock Scheduler -->
          <div class="space-y-4 pt-3 border-t border-slate-100">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                  <mat-icon class="text-base">lock_clock</mat-icon>
                  <span>Research Lab Unlock Schedule for {{ detail.profile.full_name }}</span>
                </h4>
                <p class="text-xs text-slate-500">
                  Choose the exact day &amp; time this student can unlock each project so they pace their learning cleanly.
                </p>
              </div>

              <!-- 1-Click Auto-Space Weekly Helper -->
              <div class="flex flex-wrap items-center gap-2 bg-indigo-50/70 border border-indigo-200/70 rounded-xl p-2">
                <input
                  type="date"
                  [value]="weeklyStartDate()"
                  (input)="weeklyStartDate.set($any($event.target).value)"
                  aria-label="Weekly schedule start day"
                  class="px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-white text-xs font-bold text-slate-700"
                />
                <button
                  type="button"
                  (click)="autoScheduleWeekly(detail.profile)"
                  [disabled]="unlockSaving() || !weeklyStartDate()"
                  class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  Auto-Space Weekly (1–10)
                </button>
              </div>
            </div>

            @if (unlockMessage()) {
              <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center justify-between">
                <span>{{ unlockMessage() }}</span>
                <button type="button" (click)="unlockMessage.set(null)" class="text-emerald-700 cursor-pointer">
                  <mat-icon class="text-base">close</mat-icon>
                </button>
              </div>
            }

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
              @for (proj of researchLabProjects; track proj.id) {
                @let unlockRec = getStudentUnlockRecord(detail.profile.id, proj.id);
                @let status = getAdminProjectUnlockStatus(proj.order, unlockRec);
                <div class="rounded-2xl border border-slate-200 bg-slate-50/60 p-3 flex flex-col gap-2">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <div class="text-xs font-extrabold text-slate-900">#{{ proj.order }} {{ proj.title }}</div>
                      <div class="text-[11px] text-slate-500">
                        @if (unlockRec) {
                          Unlocks: <strong>{{ unlockRec.unlock_at | date:'EEE, MMM d, y' }}</strong>
                        } @else if (proj.order === 1) {
                          Open by default (Project #1)
                        } @else {
                          Locked until you pick a day
                        }
                      </div>
                    </div>
                    <span
                      class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase shrink-0"
                      [class.bg-emerald-100]="status === 'unlocked'"
                      [class.text-emerald-800]="status === 'unlocked'"
                      [class.bg-amber-100]="status === 'scheduled'"
                      [class.text-amber-900]="status === 'scheduled'"
                      [class.bg-slate-200]="status === 'locked'"
                      [class.text-slate-600]="status === 'locked'"
                    >
                      {{ status === 'unlocked' ? 'Unlocked' : (status === 'scheduled' ? 'Scheduled' : 'Locked') }}
                    </span>
                  </div>

                  <div class="flex flex-wrap items-center gap-1.5">
                    <input
                      type="date"
                      [value]="getDraftDate(detail.profile.id, proj.id, unlockRec)"
                      (change)="onStudentDatePicked(detail.profile, proj.id, $any($event.target).value)"
                      [attr.aria-label]="'Unlock day for ' + proj.title"
                      class="flex-1 min-w-[145px] px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800"
                    />
                    <button
                      type="button"
                      (click)="unlockProjectNow(detail.profile, proj.id)"
                      [disabled]="unlockSaving()"
                      class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-[11px] font-bold cursor-pointer"
                    >
                      Today
                    </button>
                    @if (unlockRec && proj.order > 1) {
                      <button
                        type="button"
                        (click)="lockProject(detail.profile, proj.id)"
                        [disabled]="unlockSaving()"
                        class="px-2 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                        title="Remove unlock schedule (re-lock)"
                      >
                        Lock
                      </button>
                    }
                  </div>
                </div>
              }
            </div>
          </div>

          @if (detail.researchProjects.length > 0) {
            <div class="space-y-2.5 pt-2 border-t border-slate-100">
              <h4 class="text-xs font-extrabold uppercase tracking-wider text-violet-700">Saved Research Lab Websites</h4>
              <div class="flex flex-wrap gap-2">
                @for (rp of detail.researchProjects; track rp.id) {
                  <button
                    type="button"
                    (click)="previewResearchProject.set(rp)"
                    class="px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 transition-all"
                    [class.border-violet-500]="previewResearchProject()?.id === rp.id"
                    [class.bg-violet-50]="previewResearchProject()?.id === rp.id"
                    [class.text-violet-900]="previewResearchProject()?.id === rp.id"
                    [class.border-slate-200]="previewResearchProject()?.id !== rp.id"
                    [class.bg-white]="previewResearchProject()?.id !== rp.id"
                    [class.text-slate-700]="previewResearchProject()?.id !== rp.id"
                  >
                    <mat-icon class="text-sm text-violet-600">web</mat-icon>
                    <span>{{ getResearchProjectTitle(rp.project_id) }}</span>
                    @if (rp.memory_mastered) {
                      <span class="text-amber-600">★</span>
                    }
                  </button>
                }
              </div>

              @if (previewResearchProject(); as preview) {
                <div class="rounded-2xl border border-violet-200 overflow-hidden bg-slate-50">
                  <div class="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between text-xs">
                    <span class="font-bold">
                      Preview: {{ getResearchProjectTitle(preview.project_id) }}
                      @if (preview.research_note) {
                        <span class="text-slate-300 font-normal"> · Note: "{{ preview.research_note }}"</span>
                      }
                    </span>
                    <button type="button" (click)="previewResearchProject.set(null)" class="text-slate-300 hover:text-white cursor-pointer">
                      Close Preview
                    </button>
                  </div>
                  <iframe
                    title="Student Saved Research Lab Solution"
                    sandbox=""
                    [attr.srcdoc]="safeHtml(preview.custom_html || '<p style=padding:16px>No custom HTML saved yet.</p>')"
                    class="w-full h-[380px] bg-white border-0"
                  ></iframe>
                </div>
              }
            </div>
          }

          @if (detail.attempts.length === 0) {
            <p class="text-xs text-slate-500 italic">This student has not completed any quizzes yet.</p>
          } @else {
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="border-b border-slate-200 text-slate-500 uppercase">
                    <th class="py-2 pr-3 font-bold">Quiz</th>
                    <th class="py-2 pr-3 font-bold">Score</th>
                    <th class="py-2 pr-3 font-bold">Achievement</th>
                    <th class="py-2 pr-3 font-bold">Certificate ID</th>
                    <th class="py-2 font-bold">Completed</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  @for (a of detail.attempts; track a.id) {
                    <tr>
                      <td class="py-2.5 pr-3 font-bold text-slate-800">{{ a.quiz_title }}</td>
                      <td class="py-2.5 pr-3 font-extrabold text-indigo-700">{{ a.percentage }}% ({{ a.score }}/{{ a.total_questions }})</td>
                      <td class="py-2.5 pr-3 text-amber-800 font-semibold">{{ a.achievement }}</td>
                      <td class="py-2.5 pr-3 font-mono text-slate-600">{{ a.certificate_id }}</td>
                      <td class="py-2.5 text-slate-500">{{ a.completed_at | date:'medium' }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </section>
      }

      <!-- Reset Password Modal -->
      @if (resetTarget(); as target) {
        <div class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-extrabold text-slate-900 font-heading">Reset Password</h3>
              <button type="button" (click)="resetTarget.set(null)" class="text-slate-400 hover:text-slate-700 cursor-pointer">
                <mat-icon>close</mat-icon>
              </button>
            </div>
            <p class="text-xs text-slate-600">
              Set a new password for <strong>{{ target.full_name }}</strong> (&#64;{{ target.username }}).
            </p>
            <input
              type="text"
              [value]="resetPasswordValue()"
              (input)="resetPasswordValue.set($any($event.target).value)"
              placeholder="Enter new password (min 6 chars)"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
            <div class="flex justify-end gap-2 pt-2">
              <button
                type="button"
                (click)="resetTarget.set(null)"
                class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                (click)="confirmPasswordReset()"
                [disabled]="resetPasswordValue().length < 6 || submitting()"
                class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AdminDashboardComponent implements OnInit {
  readonly authService = inject(SupabaseAuthService);
  private readonly sanitizer = inject(DomSanitizer);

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
    'Other',
  ];

  readonly loading = signal(false);
  readonly submitting = signal(false);
  readonly createRole = signal<UserRole>('student');
  readonly activeTab = signal<'students' | 'unlocks' | 'admins'>('students');
  readonly schedulerStudentId = signal<string>('');
  readonly searchQuery = signal('');
  readonly createError = signal<string | null>(null);
  readonly actionMessage = signal<string | null>(null);
  readonly copiedFlag = signal(false);
  readonly createdCredentials = signal<{ fullName: string; username: string; password: string; role: UserRole } | null>(null);

  readonly allProfiles = signal<UserProfile[]>([]);
  readonly allAttempts = signal<QuizAttemptRecord[]>([]);
  readonly allActivities = signal<ActivityProgressRecord[]>([]);
  readonly allResearchProgress = signal<ResearchLabProgressRecord[]>([]);
  readonly allResearchUnlocks = signal<ResearchLabUnlockRecord[]>([]);
  readonly selectedStudentId = signal<string | null>(null);
  readonly previewResearchProject = signal<ResearchLabProgressRecord | null>(null);

  readonly researchLabProjects = RESEARCH_LAB_PROJECTS;
  readonly schedulerMode = signal<'by-project' | 'by-student'>('by-project');
  readonly bulkProjectId = signal<string>(RESEARCH_LAB_PROJECTS[1]?.id ?? RESEARCH_LAB_PROJECTS[0].id);
  readonly bulkUnlockDate = signal<string>(this.getQuickDateValue('today'));
  readonly bulkInstructorFilter = signal<string>('all');
  readonly bulkSelectedStudentIds = signal<Record<string, boolean>>({});
  readonly unlockSaving = signal(false);
  readonly unlockMessage = signal<string | null>(null);
  readonly unlockDraftInputs = signal<Record<string, string>>({});
  readonly weeklyStartDate = signal<string>(this.getQuickDateValue('today'));

  readonly resetTarget = signal<UserProfile | null>(null);
  readonly resetPasswordValue = signal('');

  readonly meetingSaving = signal(false);
  readonly meetingError = signal<string | null>(null);
  readonly meetingSuccess = signal<string | null>(null);

  readonly instructorSaving = signal(false);
  readonly instructorMessage = signal<string | null>(null);

  readonly instructorForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    cohortLabel: new FormControl(''),
  });

  readonly meetingForm = new FormGroup({
    dayOfWeek: new FormControl<MeetingDay>('friday', [Validators.required]),
    title: new FormControl('Friday Live Coding Class', [Validators.required, Validators.minLength(3)]),
    startTime: new FormControl('16:00', [Validators.required]),
    durationMinutes: new FormControl<number>(120, [Validators.required]),
    meetingUrl: new FormControl('', [Validators.required]),
    instructorId: new FormControl<string>(''),
    targetLevel: new FormControl<MeetingTargetLevel>('all', [Validators.required]),
    description: new FormControl(''),
    isLive: new FormControl<boolean>(true),
  });

  readonly createForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    age: new FormControl<number | ''>(''),
    studentClass: new FormControl(''),
    city: new FormControl(''),
    instructorId: new FormControl(''),
  });

  readonly adminProfiles = computed(() =>
    this.allProfiles().filter((p) => p.role === 'admin'),
  );

  readonly studentSummaries = computed<StudentRowSummary[]>(() => {
    const students = this.allProfiles().filter((p) => p.role === 'student');
    const attempts = this.allAttempts();
    const activities = this.allActivities();
    const research = this.allResearchProgress();

    return students.map((profile) => {
      const studentAttempts = attempts.filter((a) => a.user_id === profile.id);
      const studentResearch = research.filter((r) => r.user_id === profile.id);
      const researchCompleted = studentResearch.filter((r) => r.project_completed).length;
      const uniqueQuizzes = new Set(studentAttempts.map((a) => a.quiz_id)).size;
      const avgScore =
        studentAttempts.length > 0
          ? Math.round(studentAttempts.reduce((sum, a) => sum + a.percentage, 0) / studentAttempts.length)
          : 0;
      const studentActivities = activities.filter((a) => a.user_id === profile.id);
      const typingMastered = studentActivities.filter((a) => a.activity_type === 'typing_drill' && a.completed).length;
      const project1Done = studentActivities.filter((a) => a.activity_type === 'project1_step' && a.completed).length;
      const lessonsDone = studentActivities.filter((a) => a.activity_type === 'teaching_pack' && a.completed).length;
      const careersAndProblems = studentActivities.filter(
        (a) => (a.activity_type === 'career_explored' || a.activity_type === 'problem_solved') && a.completed,
      ).length;

      return {
        profile,
        attempts: studentAttempts,
        researchProjects: studentResearch,
        uniqueQuizzes,
        avgScore,
        typingMastered,
        project1Done,
        lessonsDone,
        careersAndProblems,
        researchCompleted,
      };
    });
  });

  readonly activeStudentsCount = computed(
    () => this.studentSummaries().filter((s) => s.profile.is_active).length,
  );

  readonly cohortAverageScore = computed(() => {
    const attempts = this.allAttempts();
    if (attempts.length === 0) return 0;
    return Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length);
  });

  readonly filteredStudents = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return this.studentSummaries();
    return this.studentSummaries().filter(
      (s) =>
        s.profile.full_name.toLowerCase().includes(q) ||
        s.profile.username.toLowerCase().includes(q) ||
        (s.profile.student_class ?? '').toLowerCase().includes(q),
    );
  });

  readonly filteredAdmins = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return this.adminProfiles();
    return this.adminProfiles().filter(
      (a) =>
        a.full_name.toLowerCase().includes(q) ||
        a.username.toLowerCase().includes(q),
    );
  });

  readonly selectedStudentSummary = computed(() => {
    const id = this.selectedStudentId();
    if (!id) return null;
    return this.studentSummaries().find((s) => s.profile.id === id) ?? null;
  });

  readonly schedulerStudentProfile = computed<UserProfile | null>(() => {
    const list = this.studentSummaries();
    if (list.length === 0) return null;
    const chosenId = this.schedulerStudentId();
    return list.find((s) => s.profile.id === chosenId)?.profile ?? list[0].profile;
  });

  readonly bulkProjectOrder = computed(() => {
    const found = this.researchLabProjects.find((p) => p.id === this.bulkProjectId());
    return found?.order ?? 2;
  });

  readonly bulkFilteredStudents = computed(() => {
    const filter = this.bulkInstructorFilter();
    const list = this.studentSummaries();
    if (filter === 'all') return list;
    return list.filter((s) => s.profile.instructor_id === filter);
  });

  readonly bulkSelectedCount = computed(() => {
    const map = this.bulkSelectedStudentIds();
    return Object.values(map).filter(Boolean).length;
  });

  ngOnInit(): void {
    void this.loadAllData();
  }

  openSchedulerTab(): void {
    const list = this.studentSummaries();
    if (!this.schedulerStudentId() && list.length > 0) {
      this.schedulerStudentId.set(list[0].profile.id);
    }
    this.activeTab.set('unlocks');
    setTimeout(() => {
      document.getElementById('admin-unlock-scheduler')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  openSchedulerForStudent(studentId: string): void {
    this.schedulerStudentId.set(studentId);
    this.schedulerMode.set('by-student');
    this.activeTab.set('unlocks');
    setTimeout(() => {
      document.getElementById('admin-unlock-scheduler')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  async loadAllData(): Promise<void> {
    this.loading.set(true);
    try {
      const [profiles, attempts, activities, research, unlocks] = await Promise.all([
        this.authService.adminFetchAllProfiles(),
        this.authService.adminFetchAllQuizAttempts(),
        this.authService.adminFetchAllActivityProgress(),
        this.authService.adminFetchAllResearchLabProgress(),
        this.authService.adminFetchAllResearchLabUnlocks(),
        this.authService.fetchInstructors(),
        this.authService.fetchLiveMeetings(),
      ]);
      this.allProfiles.set(profiles);
      this.allAttempts.set(attempts);
      this.allActivities.set(activities);
      this.allResearchProgress.set(research);
      this.allResearchUnlocks.set(unlocks);
    } finally {
      this.loading.set(false);
    }
  }

  setCreateRole(role: UserRole): void {
    this.createRole.set(role);
    this.createError.set(null);
  }

  suggestUsernameIfEmpty(): void {
    const current = this.createForm.value.username?.trim();
    const fullName = this.createForm.value.fullName?.trim();
    if (!current && fullName) {
      const suggested = fullName
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .trim()
        .replace(/\s+/g, '.')
        .slice(0, 24);
      if (suggested.length >= 3) {
        this.createForm.patchValue({ username: suggested });
      }
    }
  }

  generatePassword(): void {
    const words = ['Code', 'Star', 'Hero', 'Web', 'Html', 'Build', 'Smart', 'Tech'];
    const word = words[Math.floor(Math.random() * words.length)];
    const digits = Math.floor(1000 + Math.random() * 9000);
    this.createForm.patchValue({ password: `${word}${digits}` });
  }

  async onCreateAccount(): Promise<void> {
    this.createError.set(null);
    this.createdCredentials.set(null);

    const role = this.createRole();
    const fullName = this.createForm.value.fullName?.trim() ?? '';
    const username = this.createForm.value.username?.trim().toLowerCase() ?? '';
    const password = this.createForm.value.password ?? '';
    const ageVal = this.createForm.value.age ? Number(this.createForm.value.age) : null;
    const studentClass = this.createForm.value.studentClass?.trim() || null;
    const city = this.createForm.value.city?.trim() || null;
    const instructorId = this.createForm.value.instructorId?.trim() || null;

    if (fullName.length < 2 || username.length < 3 || password.length < 6) {
      this.createError.set('Please fill in Full Name (min 2 chars), Username (min 3 chars), and Password (min 6 chars).');
      return;
    }

    if (role === 'student' && (!ageVal || !studentClass)) {
      this.createError.set('Please select the student age (7–17) and school class.');
      return;
    }

    this.submitting.set(true);
    try {
      const res = await this.authService.adminCreateUser({
        role,
        fullName,
        username,
        password,
        age: role === 'student' ? ageVal : null,
        studentClass: role === 'student' ? studentClass : null,
        city: role === 'student' ? city : null,
        instructorId: role === 'student' ? instructorId : null,
      });

      if (res.error) {
        this.createError.set(res.error);
        return;
      }

      this.createdCredentials.set({ fullName, username, password, role });
      this.copiedFlag.set(false);
      this.createForm.reset({
        fullName: '',
        username: '',
        password: '',
        age: '',
        studentClass: '',
        city: '',
        instructorId: '',
      });
      await this.loadAllData();
    } finally {
      this.submitting.set(false);
    }
  }

  copyCredentials(username: string, password: string): void {
    const text = `YAB Login Details\nUsername: ${username}\nPassword: ${password}`;
    void navigator.clipboard?.writeText(text).then(() => {
      this.copiedFlag.set(true);
      setTimeout(() => this.copiedFlag.set(false), 2500);
    });
  }

  openPasswordReset(profile: UserProfile): void {
    this.resetTarget.set(profile);
    this.resetPasswordValue.set('');
  }

  async confirmPasswordReset(): Promise<void> {
    const target = this.resetTarget();
    const newPassword = this.resetPasswordValue();
    if (!target || newPassword.length < 6) return;

    this.submitting.set(true);
    try {
      const res = await this.authService.adminResetPassword(target.id, newPassword);
      if (res.error) {
        this.actionMessage.set(`Password reset failed: ${res.error}`);
      } else {
        this.actionMessage.set(`Password updated for @${target.username}. New password: ${newPassword}`);
        this.resetTarget.set(null);
        this.resetPasswordValue.set('');
      }
    } finally {
      this.submitting.set(false);
    }
  }

  async toggleActive(profile: UserProfile): Promise<void> {
    const nextState = !profile.is_active;
    const res = await this.authService.adminUpdateUser({
      userId: profile.id,
      isActive: nextState,
    });
    if (res.error) {
      this.actionMessage.set(`Could not update status: ${res.error}`);
      return;
    }
    this.actionMessage.set(
      `Account @${profile.username} is now ${nextState ? 'active' : 'disabled'}.`,
    );
    await this.loadAllData();
  }

  async deleteAccount(profile: UserProfile): Promise<void> {
    const confirmed = window.confirm(
      `Permanently delete @${profile.username} (${profile.full_name}) and all of their saved progress?`,
    );
    if (!confirmed) return;

    const res = await this.authService.adminDeleteUser(profile.id);
    if (res.error) {
      this.actionMessage.set(`Delete failed: ${res.error}`);
      return;
    }
    if (this.selectedStudentId() === profile.id) {
      this.selectedStudentId.set(null);
    }
    this.actionMessage.set(`Deleted account @${profile.username}.`);
    await this.loadAllData();
  }

  onMeetingDayChange(): void {
    const day = this.meetingForm.value.dayOfWeek;
    const currentTitle = this.meetingForm.value.title?.trim() ?? '';
    if (!currentTitle || currentTitle === 'Friday Live Coding Class' || currentTitle === 'Saturday Live Coding Class') {
      this.meetingForm.patchValue({
        title: day === 'saturday' ? 'Saturday Live Coding Class' : 'Friday Live Coding Class',
      });
    }
  }

  private formatStartTimeLabel(hhmm: string): string {
    const [hStr, mStr] = hhmm.split(':');
    const h = Number(hStr);
    const m = Number(mStr);
    if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
  }

  async onCreateMeeting(): Promise<void> {
    this.meetingError.set(null);
    this.meetingSuccess.set(null);

    const title = this.meetingForm.value.title?.trim() ?? '';
    const meetingUrl = this.meetingForm.value.meetingUrl?.trim() ?? '';
    const dayOfWeek = (this.meetingForm.value.dayOfWeek ?? 'friday') as MeetingDay;
    const targetLevel = (this.meetingForm.value.targetLevel ?? 'all') as MeetingTargetLevel;
    const instructorId = this.meetingForm.value.instructorId?.trim() || null;
    const startTime = this.meetingForm.value.startTime?.trim() || '16:00';
    const durationMinutes = Number(this.meetingForm.value.durationMinutes) || 120;
    const scheduleTime = this.formatStartTimeLabel(startTime);
    const description = this.meetingForm.value.description?.trim() || null;
    const isLive = !!this.meetingForm.value.isLive;

    if (title.length < 3) {
      this.meetingError.set('Please enter a meeting title (at least 3 characters).');
      return;
    }
    if (!/^https?:\/\//i.test(meetingUrl)) {
      this.meetingError.set('Please paste a valid meeting link starting with https:// (e.g. https://meet.google.com/...).');
      return;
    }

    this.meetingSaving.set(true);
    try {
      const res = await this.authService.adminCreateLiveMeeting({
        title,
        day_of_week: dayOfWeek,
        meeting_url: meetingUrl,
        schedule_time: scheduleTime,
        start_time: startTime,
        duration_minutes: durationMinutes,
        description,
        target_level: targetLevel,
        instructor_id: instructorId,
        is_live: isLive,
      });

      if (res.error) {
        this.meetingError.set(res.error);
        return;
      }

      this.meetingSuccess.set(
        isLive
          ? `"${title}" published (${scheduleTime})! A popup will automatically appear to signed-in students 1 hour before start time every ${dayOfWeek}.`
          : `"${title}" saved! Toggle "Go Live Now" whenever you want students to receive the 1-hour popup.`,
      );
      this.meetingForm.patchValue({ meetingUrl: '', description: '' });
    } finally {
      this.meetingSaving.set(false);
    }
  }

  async toggleMeetingLive(meeting: LiveMeeting): Promise<void> {
    this.meetingError.set(null);
    const nextLive = !meeting.is_live;
    const res = await this.authService.adminUpdateLiveMeeting(meeting.id, { is_live: nextLive });
    if (res.error) {
      this.meetingError.set(res.error);
      return;
    }
    this.meetingSuccess.set(
      nextLive
        ? `"${meeting.title}" is now LIVE for students!`
        : `"${meeting.title}" has been ended and hidden from the live banner.`,
    );
  }

  async deleteMeeting(meeting: LiveMeeting): Promise<void> {
    const confirmed = window.confirm(`Remove "${meeting.title}"?`);
    if (!confirmed) return;
    const res = await this.authService.adminDeleteLiveMeeting(meeting.id);
    if (res.error) {
      this.meetingError.set(res.error);
    }
  }

  getInstructorLabel(instructorId: string | null): string {
    if (!instructorId) return 'All Students (Joint Class)';
    const inst = this.authService.getInstructorById(instructorId);
    if (!inst) return 'Assigned Instructor';
    return inst.cohort_label ? `${inst.full_name} · ${inst.cohort_label}` : inst.full_name;
  }

  async onAddInstructor(): Promise<void> {
    this.instructorMessage.set(null);
    const fullName = this.instructorForm.value.fullName?.trim() ?? '';
    const cohortLabel = this.instructorForm.value.cohortLabel?.trim() || null;
    if (fullName.length < 2) {
      this.instructorMessage.set('Please enter an instructor name (at least 2 characters).');
      return;
    }

    this.instructorSaving.set(true);
    try {
      const res = await this.authService.adminCreateInstructor(fullName, cohortLabel);
      if (res.error) {
        this.instructorMessage.set(`Could not add instructor: ${res.error}`);
        return;
      }
      this.instructorForm.reset({ fullName: '', cohortLabel: '' });
      this.instructorMessage.set(`Added instructor "${fullName}"!`);
    } finally {
      this.instructorSaving.set(false);
    }
  }

  async deleteInstructor(inst: Instructor): Promise<void> {
    const confirmed = window.confirm(
      `Remove instructor "${inst.full_name}"? Students assigned to them will become unassigned.`,
    );
    if (!confirmed) return;
    const res = await this.authService.adminDeleteInstructor(inst.id);
    if (res.error) {
      this.instructorMessage.set(`Delete failed: ${res.error}`);
      return;
    }
    this.instructorMessage.set(`Removed instructor "${inst.full_name}".`);
    await this.loadAllData();
  }

  async assignStudentInstructor(profile: UserProfile, instructorId: string): Promise<void> {
    const nextId = instructorId.trim() || null;
    const res = await this.authService.adminUpdateUser({
      userId: profile.id,
      instructorId: nextId,
    });
    if (res.error) {
      this.actionMessage.set(`Could not assign instructor: ${res.error}`);
      return;
    }
    const label = nextId ? this.getInstructorLabel(nextId) : 'Unassigned';
    this.actionMessage.set(`Updated ${profile.full_name}'s instructor to ${label}.`);
    await this.loadAllData();
  }

  getResearchProjectTitle(projectId: string): string {
    const found = RESEARCH_LAB_PROJECTS.find((p) => p.id === projectId);
    return found ? `#${found.order} ${found.title}` : projectId;
  }

  safeHtml(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  private toDateInputValue(iso: string): string {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  private dateInputToLocalMidnightIso(yyyyMmDd: string): string | null {
    const parts = yyyyMmDd.split('-').map(Number);
    if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
    const d = new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0, 0);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }

  getQuickDateValue(preset: 'today' | 'friday' | 'saturday'): string {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    if (preset === 'friday' || preset === 'saturday') {
      const targetDay = preset === 'friday' ? 5 : 6;
      let diff = (targetDay - d.getDay() + 7) % 7;
      if (diff === 0) diff = 7;
      d.setDate(d.getDate() + diff);
    }
    return this.toDateInputValue(d.toISOString());
  }

  getStudentUnlockRecord(userId: string, projectId: string): ResearchLabUnlockRecord | null {
    return (
      this.allResearchUnlocks().find((u) => u.user_id === userId && u.project_id === projectId) ??
      null
    );
  }

  getAdminProjectUnlockStatus(
    projectOrder: number,
    record: ResearchLabUnlockRecord | null,
  ): 'unlocked' | 'scheduled' | 'locked' {
    if (!record) {
      return projectOrder === 1 ? 'unlocked' : 'locked';
    }
    const unlockDate = new Date(record.unlock_at);
    if (Number.isNaN(unlockDate.getTime())) return 'unlocked';
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const unlockDayStart = new Date(
      unlockDate.getFullYear(),
      unlockDate.getMonth(),
      unlockDate.getDate(),
    ).getTime();
    return todayStart >= unlockDayStart ? 'unlocked' : 'scheduled';
  }

  getDraftDate(
    userId: string,
    projectId: string,
    record: ResearchLabUnlockRecord | null,
  ): string {
    const key = `${userId}_${projectId}`;
    const drafts = this.unlockDraftInputs();
    if (drafts[key] !== undefined) return drafts[key];
    return record ? this.toDateInputValue(record.unlock_at) : '';
  }

  private setDraftDate(userId: string, projectId: string, value: string): void {
    const key = `${userId}_${projectId}`;
    this.unlockDraftInputs.set({ ...this.unlockDraftInputs(), [key]: value });
  }

  async onStudentDatePicked(profile: UserProfile, projectId: string, dateVal: string): Promise<void> {
    this.unlockMessage.set(null);
    this.setDraftDate(profile.id, projectId, dateVal);
    if (!dateVal) return;

    const iso = this.dateInputToLocalMidnightIso(dateVal);
    if (!iso) return;

    this.unlockSaving.set(true);
    try {
      const res = await this.authService.adminSetProjectUnlock(profile.id, projectId, iso);
      if (res.error) {
        this.unlockMessage.set(`Could not save unlock day: ${res.error}`);
        return;
      }
      this.unlockMessage.set(
        `Saved! ${this.getResearchProjectTitle(projectId)} unlocks on ${dateVal} for ${profile.full_name}.`,
      );
      this.allResearchUnlocks.set(await this.authService.adminFetchAllResearchLabUnlocks());
    } finally {
      this.unlockSaving.set(false);
    }
  }

  async unlockProjectNow(profile: UserProfile, projectId: string): Promise<void> {
    const todayStr = this.getQuickDateValue('today');
    await this.onStudentDatePicked(profile, projectId, todayStr);
  }

  async lockProject(profile: UserProfile, projectId: string): Promise<void> {
    this.unlockMessage.set(null);
    this.unlockSaving.set(true);
    try {
      const res = await this.authService.adminRemoveProjectUnlock(profile.id, projectId);
      if (res.error) {
        this.unlockMessage.set(`Could not lock: ${res.error}`);
        return;
      }
      this.setDraftDate(profile.id, projectId, '');
      this.unlockMessage.set(
        `Locked ${this.getResearchProjectTitle(projectId)} for ${profile.full_name}.`,
      );
      this.allResearchUnlocks.set(await this.authService.adminFetchAllResearchLabUnlocks());
    } finally {
      this.unlockSaving.set(false);
    }
  }

  async autoScheduleWeekly(profile: UserProfile): Promise<void> {
    this.unlockMessage.set(null);
    const rawStart = this.weeklyStartDate();
    const startIso = this.dateInputToLocalMidnightIso(rawStart);
    if (!startIso) return;
    const startDate = new Date(startIso);

    this.unlockSaving.set(true);
    try {
      const schedules = this.researchLabProjects.map((proj, index) => {
        const dt = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + index * 7);
        return { projectId: proj.id, unlockAtIso: dt.toISOString() };
      });
      const res = await this.authService.adminBulkSetProjectUnlocks(profile.id, schedules);
      if (res.error) {
        this.unlockMessage.set(`Weekly schedule failed: ${res.error}`);
        return;
      }
      const nextDrafts = { ...this.unlockDraftInputs() };
      for (const s of schedules) {
        nextDrafts[`${profile.id}_${s.projectId}`] = this.toDateInputValue(s.unlockAtIso);
      }
      this.unlockDraftInputs.set(nextDrafts);
      this.unlockMessage.set(
        `Scheduled Projects 1–10 weekly for ${profile.full_name} starting ${rawStart}!`,
      );
      this.allResearchUnlocks.set(await this.authService.adminFetchAllResearchLabUnlocks());
    } finally {
      this.unlockSaving.set(false);
    }
  }

  isBulkStudentSelected(userId: string): boolean {
    return !!this.bulkSelectedStudentIds()[userId];
  }

  toggleBulkStudent(userId: string): void {
    const current = { ...this.bulkSelectedStudentIds() };
    current[userId] = !current[userId];
    this.bulkSelectedStudentIds.set(current);
  }

  selectAllBulkStudents(): void {
    const next = { ...this.bulkSelectedStudentIds() };
    for (const s of this.bulkFilteredStudents()) {
      next[s.profile.id] = true;
    }
    this.bulkSelectedStudentIds.set(next);
  }

  clearBulkStudents(): void {
    this.bulkSelectedStudentIds.set({});
  }

  async applyBulkProjectUnlock(): Promise<void> {
    this.unlockMessage.set(null);
    const projectId = this.bulkProjectId();
    const dateVal = this.bulkUnlockDate();
    const iso = this.dateInputToLocalMidnightIso(dateVal);
    const userIds = Object.entries(this.bulkSelectedStudentIds())
      .filter(([, selected]) => selected)
      .map(([uid]) => uid);

    if (!iso || userIds.length === 0) return;

    this.unlockSaving.set(true);
    try {
      const res = await this.authService.adminBulkSetProjectUnlockForStudents(projectId, userIds, iso);
      if (res.error) {
        this.unlockMessage.set(`Bulk schedule failed: ${res.error}`);
        return;
      }
      this.unlockMessage.set(
        `Set ${this.getResearchProjectTitle(projectId)} to unlock on ${dateVal} for ${userIds.length} student(s)!`,
      );
      this.allResearchUnlocks.set(await this.authService.adminFetchAllResearchLabUnlocks());
    } finally {
      this.unlockSaving.set(false);
    }
  }

  async lockBulkProjectForSelected(): Promise<void> {
    this.unlockMessage.set(null);
    const projectId = this.bulkProjectId();
    const userIds = Object.entries(this.bulkSelectedStudentIds())
      .filter(([, selected]) => selected)
      .map(([uid]) => uid);
    if (userIds.length === 0) return;

    this.unlockSaving.set(true);
    try {
      const res = await this.authService.adminBulkRemoveProjectUnlockForStudents(projectId, userIds);
      if (res.error) {
        this.unlockMessage.set(`Could not lock: ${res.error}`);
        return;
      }
      this.unlockMessage.set(
        `Locked ${this.getResearchProjectTitle(projectId)} for ${userIds.length} student(s).`,
      );
      this.allResearchUnlocks.set(await this.authService.adminFetchAllResearchLabUnlocks());
    } finally {
      this.unlockSaving.set(false);
    }
  }
}
