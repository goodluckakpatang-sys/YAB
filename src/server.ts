import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json());

interface LeaderboardEntry {
  id: string;
  displayName: string;
  age: number;
  studentClass: string;
  level: string; // 'level1' | 'level2' | 'level3'
  levelName: string;
  quizId?: string;
  quizTitle?: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  achievement: string;
  certificateId: string;
  timestamp: string;
  city?: string;
}

// Initial verified entries from Young App Builders Nigerian cohort
const leaderboardData: LeaderboardEntry[] = [
  {
    id: 'lead-1',
    displayName: 'Amina B.',
    age: 9,
    studentClass: 'Primary 4',
    level: 'level1',
    levelName: 'Little Coders (Ages 7–10)',
    score: 10,
    totalQuestions: 10,
    percentage: 100,
    achievement: 'Gold HTML Champion',
    certificateId: 'YAB-HTML-2026-9041',
    timestamp: '2026-11-08T14:20:00Z',
    city: 'Abuja'
  },
  {
    id: 'lead-2',
    displayName: 'Chukwuemeka O.',
    age: 14,
    studentClass: 'JSS 3',
    level: 'level3',
    levelName: 'Young Web Developers (Ages 14–17)',
    score: 10,
    totalQuestions: 10,
    percentage: 100,
    achievement: 'Gold HTML Champion',
    certificateId: 'YAB-HTML-2026-8812',
    timestamp: '2026-11-09T08:15:00Z',
    city: 'Lagos'
  },
  {
    id: 'lead-3',
    displayName: 'Zainab M.',
    age: 11,
    studentClass: 'Primary 6',
    level: 'level2',
    levelName: 'Junior Web Creators (Ages 11–13)',
    score: 10,
    totalQuestions: 10,
    percentage: 100,
    achievement: 'Gold HTML Champion',
    certificateId: 'YAB-HTML-2026-7490',
    timestamp: '2026-11-07T11:45:00Z',
    city: 'Kano'
  },
  {
    id: 'lead-4',
    displayName: 'Femi A.',
    age: 13,
    studentClass: 'JSS 2',
    level: 'level3',
    levelName: 'Young Web Developers (Ages 14–17)',
    score: 9,
    totalQuestions: 10,
    percentage: 90,
    achievement: 'Gold HTML Champion',
    certificateId: 'YAB-HTML-2026-6134',
    timestamp: '2026-11-08T16:05:00Z',
    city: 'Ibadan'
  },
  {
    id: 'lead-5',
    displayName: 'Kamsiyochukwu E.',
    age: 8,
    studentClass: 'Primary 3',
    level: 'level1',
    levelName: 'Little Coders (Ages 7–10)',
    score: 9,
    totalQuestions: 10,
    percentage: 90,
    achievement: 'Gold HTML Champion',
    certificateId: 'YAB-HTML-2026-5321',
    timestamp: '2026-11-06T09:30:00Z',
    city: 'Enugu'
  },
  {
    id: 'lead-6',
    displayName: 'David K.',
    age: 11,
    studentClass: 'Primary 5',
    level: 'level2',
    levelName: 'Junior Web Creators (Ages 11–13)',
    score: 9,
    totalQuestions: 10,
    percentage: 90,
    achievement: 'Gold HTML Champion',
    certificateId: 'YAB-HTML-2026-4402',
    timestamp: '2026-11-08T17:50:00Z',
    city: 'Port Harcourt'
  },
  {
    id: 'lead-7',
    displayName: 'Blessing T.',
    age: 12,
    studentClass: 'JSS 1',
    level: 'level3',
    levelName: 'Young Web Developers (Ages 14–17)',
    score: 8,
    totalQuestions: 10,
    percentage: 80,
    achievement: 'Silver HTML Champion',
    certificateId: 'YAB-HTML-2026-3829',
    timestamp: '2026-11-07T14:10:00Z',
    city: 'Benin City'
  },
  {
    id: 'lead-8',
    displayName: 'Tariq S.',
    age: 9,
    studentClass: 'Primary 4',
    level: 'level1',
    levelName: 'Little Coders (Ages 7–10)',
    score: 8,
    totalQuestions: 10,
    percentage: 80,
    achievement: 'Silver HTML Champion',
    certificateId: 'YAB-HTML-2026-2911',
    timestamp: '2026-11-08T10:15:00Z',
    city: 'Kaduna'
  }
];

function sanitizeForPrivacy(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  const first = parts[0];
  const lastInitial = parts[parts.length - 1].charAt(0).toUpperCase();
  return `${first} ${lastInitial}.`;
}

app.get('/api/leaderboard', (req, res): void => {
  const level = req.query['level'] as string | undefined;
  const quizId = req.query['quizId'] as string | undefined;
  let results = [...leaderboardData];
  if (level && level !== 'all') {
    results = results.filter((entry) => entry.level === level);
  }
  if (quizId && quizId !== 'all') {
    results = results.filter((entry) => (entry.quizId || 'quiz1') === quizId);
  }
  results.sort((a, b) => {
    if (b.percentage !== a.percentage) {
      return b.percentage - a.percentage;
    }
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
  res.json({ success: true, count: results.length, entries: results });
});

app.post('/api/leaderboard', (req, res): void => {
  try {
    const { name, age, studentClass, level, levelName, quizId, quizTitle, score, totalQuestions, percentage, achievement, certificateId } = req.body;
    if (!name || age === undefined || !studentClass || score === undefined || totalQuestions === undefined) {
      res.status(400).json({ success: false, message: 'Missing required quiz submission fields' });
      return;
    }

    const displayName = sanitizeForPrivacy(name);
    const newEntry: LeaderboardEntry = {
      id: `lead-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      displayName,
      age: Number(age),
      studentClass: String(studentClass),
      level: level || 'level1',
      levelName: levelName || 'HTML Challenge',
      quizId: quizId || 'quiz1',
      quizTitle: quizTitle || 'Introduction to Websites and HTML',
      score: Number(score),
      totalQuestions: Number(totalQuestions),
      percentage: Number(percentage),
      achievement: achievement || 'HTML Star in Training',
      certificateId: certificateId || `YAB-${Date.now()}`,
      timestamp: new Date().toISOString()
    };

    leaderboardData.unshift(newEntry);

    // Calculate rank
    const sameLevel = leaderboardData.filter((e) => e.level === newEntry.level && (e.quizId || 'quiz1') === newEntry.quizId);
    sameLevel.sort((a, b) => b.percentage - a.percentage);
    const rank = sameLevel.findIndex((e) => e.id === newEntry.id) + 1;

    res.json({ success: true, entry: newEntry, rank });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Internal error';
    res.status(500).json({ success: false, message: errorMsg });
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
