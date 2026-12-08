import type { Epreuve, QuestionType } from './types';

export const THEMES = [
  'Finances publiques',
  'Budget de l’État',
  'Fiscalité',
  'Comptabilité publique',
  'Finances locales',
  'Finances sociales',
  'Dette et déficit',
  'Union européenne',
  'Contrôle et évaluation',
  'Environnement administratif',
  'Logique et raisonnement',
  'Culture numérique',
  'Anglais',
  'Méthodologie',
];

export const TYPE_LABELS: Record<QuestionType, string> = {
  qcm: 'QCM',
  qrc: 'Question à réponse courte',
  'cas-pratique': 'Cas pratique',
  commentaire: 'Commentaire de texte',
  'note-de-synthese': 'Note de synthèse',
  'question-argumentee': 'Question argumentée',
  'question-de-cours': 'Question de cours',
  'test-logique': 'Test de logique',
};

export const EPREUVE_LABELS: Record<Epreuve, string> = {
  epreuve1: 'Épreuve 1 — Note de synthèse',
  epreuve2: 'Épreuve 2 — QCM & QRC',
  entrainement: 'Entraînement — Logique & culture numérique',
};

export const EPREUVE_SHORT: Record<Epreuve, string> = {
  epreuve1: 'Épreuve 1',
  epreuve2: 'Épreuve 2',
  entrainement: 'Entraînement',
};

export const QUESTION_TYPES: QuestionType[] = [
  'qcm',
  'qrc',
  'cas-pratique',
  'commentaire',
  'note-de-synthese',
  'question-argumentee',
  'question-de-cours',
  'test-logique',
];

/** Épreuve 2 : quatre questions à réponses courtes, 20 lignes maximum chacune. */
export const QRC_LINE_LIMIT = 20;
export const EXAM_EXERCISES = 4;
export const EXAM_DURATION_SECONDS = 2 * 60 * 60 + 30 * 60;
export const EXAM_BAREME_TOTAL = 20;
