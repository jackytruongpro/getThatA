import type { Question } from '../../lib/types';
import { ANNALES_2025_ENV_QUESTIONS } from './qcm-environnement';
import { ANNALES_2025_NUM_QUESTIONS } from './qcm-numerique-logique-anglais';
import { ANNALES_2025_QRC_QUESTIONS } from './qrc';

/** Source commune à toutes les fiches issues du sujet 2025. */
export const ANNALES_2025_SOURCE = 'annales-2025';

/**
 * Sujet 2025 de l’épreuve écrite n° 2, option Finances publiques :
 * 45 questions de QCM et 4 questions à réponses courtes, avec corrigés,
 * explications et mises en situation. Les figures des questions 31, 33 et 39
 * sont extraites du sujet officiel.
 */
export const ANNALES_2025_QUESTIONS: Question[] = [
  ...ANNALES_2025_ENV_QUESTIONS,
  ...ANNALES_2025_NUM_QUESTIONS,
  ...ANNALES_2025_QRC_QUESTIONS,
];
