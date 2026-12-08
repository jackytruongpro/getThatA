export type Epreuve = 'epreuve1' | 'epreuve2' | 'entrainement';

/** Périmètre de révision choisi dans l’espace Annales. */
export type AnnalesMode = 'all' | 'qcm' | 'qrc';

/** Année du sujet d’annales sélectionné. */
export type AnnalesYear = '2025' | '2026';

export type QuestionType =
  | 'qcm'
  | 'qrc'
  | 'cas-pratique'
  | 'commentaire'
  | 'note-de-synthese'
  | 'question-argumentee'
  | 'question-de-cours'
  | 'test-logique';

export type SessionMode = 'theme' | 'exam';
export type SessionStatus = 'in_progress' | 'completed' | 'abandoned';

export interface Question {
  id: string;
  epreuve: Epreuve;
  theme: string;
  type: QuestionType;
  statement: string;
  expectedAnswer: string;
  explanation: string;
  /** Mise en situation concrète : un cas réel qui incarne la notion. */
  example?: string;
  /** Rattachement à un sujet d’annales, par exemple « annales-2026 ». */
  source?: string;
  /** Illustration du sujet, servie depuis /public (chemin absolu). */
  image?: string;
  bareme: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface QuestionInput {
  epreuve: Epreuve;
  theme: string;
  type: QuestionType;
  statement: string;
  expectedAnswer: string;
  explanation: string;
  example: string;
  source?: string;
  image?: string;
  bareme: number;
}

export interface AnswerRecord {
  id?: string;
  questionId: string;
  userAnswer: string;
  selfScore: number | null;
  maxScore: number;
  position: number;
}

export interface Session {
  id: string;
  mode: SessionMode;
  epreuve: Epreuve | null;
  theme: string | null;
  score: number;
  maxScore: number;
  percentage: number;
  durationSeconds: number;
  status: SessionStatus;
  startedAt: string;
  completedAt: string | null;
  answers: AnswerRecord[];
}

export interface SessionInput {
  mode: SessionMode;
  epreuve: Epreuve | null;
  theme: string | null;
  score: number;
  maxScore: number;
  percentage: number;
  durationSeconds: number;
  status: SessionStatus;
  startedAt: string;
  answers: Array<{
    questionId: string;
    userAnswer: string;
    selfScore: number | null;
    maxScore: number;
    position: number;
  }>;
}
