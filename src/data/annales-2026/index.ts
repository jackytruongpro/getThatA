import type { Question } from '../../lib/types';
import { ANNALES_ENV_QUESTIONS } from './qcm-environnement';
import { ANNALES_LOGIQUE_QUESTIONS } from './qcm-logique';
import { ANNALES_NUM_ANG_QUESTIONS } from './qcm-numerique-anglais';
import { ANNALES_QRC_QUESTIONS } from './qrc';

/** Source commune à toutes les fiches issues du sujet 2026. */
export const ANNALES_2026_SOURCE = 'annales-2026';

/**
 * Sujet officiel 2026 de l’épreuve écrite n° 2, option Finances publiques :
 * 45 questions de QCM et 4 questions à réponses courtes, avec corrigés,
 * explications et mises en situation.
 */
export const ANNALES_2026_QUESTIONS: Question[] = [
  ...ANNALES_ENV_QUESTIONS,
  ...ANNALES_NUM_ANG_QUESTIONS,
  ...ANNALES_LOGIQUE_QUESTIONS,
  ...ANNALES_QRC_QUESTIONS,
];
