import type { Question } from '../../lib/types';
import { KIT_FONDAMENTAUX_QUESTIONS } from './fondamentaux';
import { KIT_METHODE_QUESTIONS, KIT_QRC_SOURCE } from './methode';
import { KIT_SUJETS_QUESTIONS } from './sujets';
import { KIT_THEMATIQUES_QUESTIONS } from './thematiques';

export { KIT_QRC_SOURCE };

/** Périmètre de révision choisi dans le kit QRC. */
export type KitQrcMode = 'all' | 'methode' | 'fondamentaux' | 'thematiques' | 'sujets';

/** Kit de survie QRC : méthode, fondamentaux, thématiques et sujets corrigés. */
export const KIT_QRC_QUESTIONS: Question[] = [
  ...KIT_METHODE_QUESTIONS,
  ...KIT_FONDAMENTAUX_QUESTIONS,
  ...KIT_THEMATIQUES_QUESTIONS,
  ...KIT_SUJETS_QUESTIONS,
];

const PREFIXES: Record<Exclude<KitQrcMode, 'all'>, string> = {
  methode: 'kit-qrc-m',
  fondamentaux: 'kit-qrc-f',
  thematiques: 'kit-qrc-t',
  sujets: 'kit-qrc-s',
};

export function kitSelection(questions: Question[], mode: KitQrcMode): Question[] {
  if (mode === 'all') return questions;
  const prefix = PREFIXES[mode];
  return questions.filter((question) => question.id.startsWith(prefix));
}
