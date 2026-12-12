import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { QuizService } from './services/quiz';
import { HeaderComponent } from './components/header/header';
import { LandingComponent } from './components/landing/landing';
import { RegisterComponent } from './components/register/register';
import { QuizPlayerComponent } from './components/quiz-player/quiz-player';
import { ResultsComponent } from './components/results/results';
import { LeaderboardComponent } from './components/leaderboard/leaderboard';
import { CurriculumComponent } from './components/curriculum/curriculum';
import { TypingPracticeComponent } from './components/typing-practice/typing-practice';
import { ProjectPortfolioComponent } from './components/project-portfolio/project-portfolio';
import { CareersExplorerComponent } from './components/careers-explorer/careers-explorer';
import { TeachingStudioComponent } from './components/teaching-studio/teaching-studio';
import { LoginComponent } from './components/login/login';
import { StudentProgressComponent } from './components/student-progress/student-progress';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { LiveClassComponent } from './components/live-class/live-class';
import { LiveMeetingPopupComponent } from './components/live-meeting-popup/live-meeting-popup';
import { ResearchLabComponent } from './components/research-lab/research-lab';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatIconModule,
    HeaderComponent,
    LandingComponent,
    RegisterComponent,
    QuizPlayerComponent,
    ResultsComponent,
    LeaderboardComponent,
    CurriculumComponent,
    TypingPracticeComponent,
    ProjectPortfolioComponent,
    CareersExplorerComponent,
    TeachingStudioComponent,
    LoginComponent,
    StudentProgressComponent,
    AdminDashboardComponent,
    LiveClassComponent,
    LiveMeetingPopupComponent,
    ResearchLabComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly quizService = inject(QuizService);
}
