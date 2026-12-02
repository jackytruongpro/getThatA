import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SEED_QUESTIONS } from '../data/seed';
import type {
  AnswerRecord,
  Epreuve,
  Question,
  QuestionInput,
  QuestionType,
  Session,
  SessionInput,
  SessionMode,
  SessionStatus,
} from './types';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim();
const supabaseKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export const storageMode: 'supabase' | 'local' = supabase ? 'supabase' : 'local';
export const supabaseHost = supabaseUrl ? supabaseUrl.replace(/^https?:\/\//, '') : null;

const QUESTIONS_KEY = 'getthata.questions.v1';
const SESSIONS_KEY = 'getthata.sessions.v1';

function newId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

interface SupabaseError {
  message: string;
  code?: string;
}

function fail(context: string, error: SupabaseError): never {
  let hint = '';
  if (error.code === '42P01') {
    hint = ' Les tables sont absentes : exécutez le script supabase/schema.sql dans l’éditeur SQL de Supabase.';
  } else if (error.code === '42501') {
    hint = ' Les droits ou les politiques RLS refusent l’opération : vérifiez supabase/schema.sql.';
  } else if (error.code === '23514') {
    hint = ' Une valeur ne respecte pas les contraintes de la base.';
  }
  throw new Error(`${context} — ${error.message}.${hint}`);
}

/* ------------------------------------------------------------------ */
/* Correspondance avec les colonnes Supabase (snake_case)             */
/* ------------------------------------------------------------------ */

interface QuestionRow {
  id: string;
  epreuve: Epreuve;
  theme: string;
  type: QuestionType;
  statement: string;
  expected_answer: string;
  explanation: string | null;
  bareme: number | string;
  created_at: string;
  updated_at: string;
}

interface AnswerRow {
  id: string;
  question_id: string | null;
  user_answer: string | null;
  self_score: number | string | null;
  max_score: number | string | null;
  position: number | null;
}

interface SessionRow {
  id: string;
  mode: SessionMode;
  epreuve: Epreuve | null;
  theme: string | null;
  score: number | string;
  max_score: number | string;
  percentage: number | string;
  duration_seconds: number | string;
  status: SessionStatus;
  started_at: string;
  completed_at: string | null;
  answers?: AnswerRow[];
}

function toQuestion(row: QuestionRow): Question {
  return {
    id: row.id,
    epreuve: row.epreuve,
    theme: row.theme,
    type: row.type,
    statement: row.statement,
    expectedAnswer: row.expected_answer,
    explanation: row.explanation ?? '',
    bareme: Number(row.bareme),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toSession(row: SessionRow): Session {
  const answers: AnswerRecord[] = (row.answers ?? [])
    .slice()
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((answer) => ({
      id: answer.id,
      questionId: answer.question_id ?? '',
      userAnswer: answer.user_answer ?? '',
      selfScore: answer.self_score === null ? null : Number(answer.self_score),
      maxScore: Number(answer.max_score ?? 0),
      position: answer.position ?? 0,
    }));

  return {
    id: row.id,
    mode: row.mode,
    epreuve: row.epreuve,
    theme: row.theme,
    score: Number(row.score),
    maxScore: Number(row.max_score),
    percentage: Number(row.percentage),
    durationSeconds: Number(row.duration_seconds),
    status: row.status,
    startedAt: row.started_at,
    completedAt: row.completed_at,
    answers,
  };
}

function questionPayload(input: QuestionInput) {
  return {
    epreuve: input.epreuve,
    theme: input.theme,
    type: input.type,
    statement: input.statement,
    expected_answer: input.expectedAnswer,
    explanation: input.explanation,
    bareme: input.bareme,
  };
}

function seedRow(question: Question) {
  return {
    epreuve: question.epreuve,
    theme: question.theme,
    type: question.type,
    statement: question.statement,
    expected_answer: question.expectedAnswer,
    explanation: question.explanation,
    bareme: question.bareme,
  };
}

/* ------------------------------------------------------------------ */
/* Amorçage                                                           */
/* ------------------------------------------------------------------ */

let remoteSeed: Promise<void> | null = null;

async function ensureRemoteSeed(client: SupabaseClient): Promise<void> {
  if (remoteSeed) return remoteSeed;

  remoteSeed = (async () => {
    const flag = `getthata.remote-seeded.${supabaseHost ?? 'default'}`;
    try {
      if (localStorage.getItem(flag) === '1') return;

      const { count, error } = await client
        .from('questions')
        .select('id', { count: 'exact', head: true });
      if (error) fail('Lecture des fiches', error);

      if (!count) {
        const { error: insertError } = await client
          .from('questions')
          .insert(SEED_QUESTIONS.map(seedRow));
        if (insertError) fail('Chargement de la base initiale', insertError);
      }
      localStorage.setItem(flag, '1');
    } catch (error) {
      remoteSeed = null;
      throw error;
    }
  })();

  return remoteSeed;
}

/* ------------------------------------------------------------------ */
/* Fiches                                                             */
/* ------------------------------------------------------------------ */

export async function listQuestions(): Promise<Question[]> {
  if (supabase) {
    await ensureRemoteSeed(supabase);
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .order('created_at', { ascending: true });
    if (error) fail('Lecture des fiches', error);
    return (data as QuestionRow[]).map(toQuestion);
  }

  const stored = readLocal<Question[] | null>(QUESTIONS_KEY, null);
  if (stored === null) {
    writeLocal(QUESTIONS_KEY, SEED_QUESTIONS);
    return [...SEED_QUESTIONS];
  }
  return stored;
}

export async function createQuestion(input: QuestionInput): Promise<Question> {
  if (supabase) {
    const { data, error } = await supabase
      .from('questions')
      .insert(questionPayload(input))
      .select('*')
      .single();
    if (error) fail('Création de la fiche', error);
    return toQuestion(data as QuestionRow);
  }

  const now = new Date().toISOString();
  const question: Question = { ...input, id: newId(), createdAt: now, updatedAt: now };
  const questions = readLocal<Question[]>(QUESTIONS_KEY, SEED_QUESTIONS);
  writeLocal(QUESTIONS_KEY, [...questions, question]);
  return question;
}

export async function updateQuestion(id: string, input: QuestionInput): Promise<Question> {
  if (supabase) {
    const { data, error } = await supabase
      .from('questions')
      .update({ ...questionPayload(input), updated_at: new Date().toISOString() })
      .eq('id', id)
      .select('*')
      .single();
    if (error) fail('Mise à jour de la fiche', error);
    return toQuestion(data as QuestionRow);
  }

  const questions = readLocal<Question[]>(QUESTIONS_KEY, SEED_QUESTIONS);
  const existing = questions.find((question) => question.id === id);
  if (!existing) throw new Error('Fiche introuvable dans le stockage local.');
  const updated: Question = {
    ...existing,
    ...input,
    updatedAt: new Date().toISOString(),
  };
  writeLocal(
    QUESTIONS_KEY,
    questions.map((question) => (question.id === id ? updated : question)),
  );
  return updated;
}

export async function deleteQuestion(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('questions').delete().eq('id', id);
    if (error) fail('Suppression de la fiche', error);
    return;
  }

  const questions = readLocal<Question[]>(QUESTIONS_KEY, SEED_QUESTIONS);
  writeLocal(
    QUESTIONS_KEY,
    questions.filter((question) => question.id !== id),
  );
}

/* ------------------------------------------------------------------ */
/* Sessions                                                           */
/* ------------------------------------------------------------------ */

export async function listSessions(): Promise<Session[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('sessions')
      .select('*, answers(*)')
      .order('started_at', { ascending: false });
    if (error) fail('Lecture des sessions', error);
    return (data as SessionRow[]).map(toSession);
  }

  return readLocal<Session[]>(SESSIONS_KEY, []).sort((a, b) =>
    a.startedAt < b.startedAt ? 1 : -1,
  );
}

export async function createSession(input: SessionInput): Promise<Session> {
  const completedAt = input.status === 'in_progress' ? null : new Date().toISOString();

  if (supabase) {
    const { data, error } = await supabase
      .from('sessions')
      .insert({
        mode: input.mode,
        epreuve: input.epreuve,
        theme: input.theme,
        score: input.score,
        max_score: input.maxScore,
        percentage: input.percentage,
        duration_seconds: input.durationSeconds,
        status: input.status,
        started_at: input.startedAt,
        completed_at: completedAt,
      })
      .select('id')
      .single();
    if (error) fail('Enregistrement de la session', error);

    const sessionId = (data as { id: string }).id;

    if (input.answers.length > 0) {
      const { error: answersError } = await supabase.from('answers').insert(
        input.answers.map((answer, index) => ({
          session_id: sessionId,
          question_id: answer.questionId || null,
          user_answer: answer.userAnswer,
          self_score: answer.selfScore,
          max_score: answer.maxScore,
          position: answer.position ?? index,
        })),
      );

      if (answersError) {
        await supabase.from('sessions').delete().eq('id', sessionId);
        fail('Enregistrement des réponses', answersError);
      }
    }

    return {
      id: sessionId,
      mode: input.mode,
      epreuve: input.epreuve,
      theme: input.theme,
      score: input.score,
      maxScore: input.maxScore,
      percentage: input.percentage,
      durationSeconds: input.durationSeconds,
      status: input.status,
      startedAt: input.startedAt,
      completedAt,
      answers: input.answers.map((answer) => ({
        questionId: answer.questionId,
        userAnswer: answer.userAnswer,
        selfScore: answer.selfScore,
        maxScore: answer.maxScore,
        position: answer.position,
      })),
    };
  }

  const session: Session = {
    id: newId(),
    mode: input.mode,
    epreuve: input.epreuve,
    theme: input.theme,
    score: input.score,
    maxScore: input.maxScore,
    percentage: input.percentage,
    durationSeconds: input.durationSeconds,
    status: input.status,
    startedAt: input.startedAt,
    completedAt,
    answers: input.answers.map((answer) => ({
      questionId: answer.questionId,
      userAnswer: answer.userAnswer,
      selfScore: answer.selfScore,
      maxScore: answer.maxScore,
      position: answer.position,
    })),
  };

  const sessions = readLocal<Session[]>(SESSIONS_KEY, []);
  writeLocal(SESSIONS_KEY, [session, ...sessions]);
  return session;
}
