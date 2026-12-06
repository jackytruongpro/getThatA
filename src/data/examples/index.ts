import { CORE_EXAMPLES } from './core';
import { FINANCES_EXAMPLES } from './finances';
import { LOGIQUE_EXAMPLES } from './logique';
import { NUMERIQUE_EXAMPLES } from './numerique';

/**
 * Mise en situation concrète de chaque fiche : un cas réel, daté et chiffré,
 * qui permet de se projeter dans l'application de la notion.
 */
export const EXAMPLES: Record<string, string> = {
  ...CORE_EXAMPLES,
  ...FINANCES_EXAMPLES,
  ...LOGIQUE_EXAMPLES,
  ...NUMERIQUE_EXAMPLES,
};
