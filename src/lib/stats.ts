import type { Question, Session } from './types';

export interface Overview {
  sessions: number;
  exams: number;
  average: number | null;
  totalSeconds: number;
  answers: number;
}

export interface ThemeStat {
  theme: string;
  attempts: number;
  average: number;
  coverage: number;
  questions: number;
}

export function completedSessions(sessions: Session[]): Session[] {
  return sessions.filter((session) => session.status === 'completed');
}

export function computeOverview(sessions: Session[]): Overview {
  const completed = completedSessions(sessions);
  const score = completed.reduce((sum, session) => sum + session.score, 0);
  const maxScore = completed.reduce((sum, session) => sum + session.maxScore, 0);

  return {
    sessions: completed.length,
    exams: completed.filter((session) => session.mode === 'exam').length,
    average: maxScore > 0 ? (score / maxScore) * 100 : null,
    totalSeconds: completed.reduce((sum, session) => sum + session.durationSeconds, 0),
    answers: completed.reduce((sum, session) => sum + session.answers.length, 0),
  };
}

export function computeThemeStats(questions: Question[], sessions: Session[]): ThemeStat[] {
  const themeById = new Map(questions.map((question) => [question.id, question.theme]));
  const counts = new Map<
    string,
    { score: number; max: number; attempts: number; questionIds: Set<string> }
  >();

  for (const session of completedSessions(sessions)) {
    for (const answer of session.answers) {
      const theme = themeById.get(answer.questionId);
      if (!theme || answer.selfScore === null) continue;

      const entry =
        counts.get(theme) ??
        { score: 0, max: 0, attempts: 0, questionIds: new Set<string>() };
      entry.score += answer.selfScore;
      entry.max += answer.maxScore;
      entry.attempts += 1;
      entry.questionIds.add(answer.questionId);
      counts.set(theme, entry);
    }
  }

  return [...counts.entries()]
    .map(([theme, entry]) => ({
      theme,
      attempts: entry.attempts,
      average: entry.max > 0 ? (entry.score / entry.max) * 100 : 0,
      coverage: entry.questionIds.size,
      questions: questions.filter((question) => question.theme === theme).length,
    }))
    .sort((a, b) => a.average - b.average);
}
