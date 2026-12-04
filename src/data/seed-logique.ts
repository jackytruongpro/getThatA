import type { Question } from '../lib/types';

/**
 * Tests de logique et de raisonnement.
 *
 * Ces exercices ne figurent pas tels quels dans les épreuves du concours, mais
 * ils travaillent les compétences réellement mobilisées : lecture rigoureuse
 * d'un énoncé, calcul mental, proportionnalité, logique conditionnelle et
 * déduction. Ils sont classés dans l'épreuve « entraînement » pour ne pas
 * apparaître dans l'examen blanc d'épreuve 2.
 */
export const LOGIQUE_QUESTIONS: Question[] = [
  {
    id: 'q-log-01',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement: 'Complétez la suite : 3 — 6 — 11 — 18 — 27 — ?',
    expectedAnswer: `38.

Les écarts successifs sont 3, 5, 7, 9 : ils augmentent de 2 à chaque étape. L’écart suivant est donc 11, et 27 + 11 = 38. On peut aussi écrire la suite sous la forme n² + 2 pour n = 1, 2, 3… : 1 + 2 = 3, 4 + 2 = 6, 9 + 2 = 11, etc. Le terme suivant, pour n = 6, vaut 36 + 2 = 38.`,
    explanation: `Méthode — Calculer les différences entre termes consécutifs, puis les différences secondes. Ici les écarts forment eux-mêmes une suite arithmétique de raison 2.

Piège — Chercher un rapport multiplicatif alors que la progression est additive. Toujours tester d’abord les écarts, puis les quotients.`,
  },
  {
    id: 'q-log-02',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement: 'Complétez la suite : 2 — 6 — 12 — 20 — 30 — ?',
    expectedAnswer: `42.

Les termes s’écrivent n(n + 1) : 1 × 2 = 2, 2 × 3 = 6, 3 × 4 = 12, 4 × 5 = 20, 5 × 6 = 30. Le terme suivant est 6 × 7 = 42. On retrouve le même résultat par les écarts : 4, 6, 8, 10, puis 12, et 30 + 12 = 42.`,
    explanation: `Méthode — Deux lectures possibles : les écarts pairs successifs, ou la formule n(n + 1), qui est la somme des entiers de 1 à n multipliée par deux.

Piège — S’arrêter à « on ajoute 10 » sans vérifier que l’écart suivant doit être 12.`,
  },
  {
    id: 'q-log-03',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement: 'Complétez la suite : 1 — 1 — 2 — 3 — 5 — 8 — ?',
    expectedAnswer: `13.

Chaque terme à partir du troisième est la somme des deux précédents : 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, donc 5 + 8 = 13. C’est la suite de Fibonacci.`,
    explanation: `Méthode — Tester la somme des deux termes précédents dès que la suite stagne puis accélère doucement.

Piège — Voir une suite arithmétique dans les premiers termes (1, 1, 2) : la règle doit être vérifiée sur toute la suite, pas sur trois termes.`,
  },
  {
    id: 'q-log-04',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement: 'Complétez la suite : 81 — 27 — 9 — 3 — ?',
    expectedAnswer: `1.

Chaque terme est le précédent divisé par 3 : 81 ÷ 3 = 27, 27 ÷ 3 = 9, 9 ÷ 3 = 3, donc 3 ÷ 3 = 1. C’est une suite géométrique de raison 1/3.`,
    explanation: `Méthode — Calculer les quotients entre termes consécutifs : ils sont constants, ce qui signe une suite géométrique.

Piège — Poursuivre la division et écrire 0 : la suite tend vers zéro mais le terme suivant est bien 1, pas 0.`,
  },
  {
    id: 'q-log-05',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement: 'Complétez la suite de lettres : A — C — F — J — O — ?',
    expectedAnswer: `U.

En convertissant en rangs alphabétiques : A = 1, C = 3, F = 6, J = 10, O = 15. Les écarts sont 2, 3, 4, 5 ; l’écart suivant est 6, donc 15 + 6 = 21, soit la lettre U.`,
    explanation: `Méthode — Numéroter les lettres (A = 1 … Z = 26), puis appliquer la même recherche d’écarts que pour une suite numérique.

Piège — Compter les lettres « à la main » sans convertir : on perd le fil et on oublie que l’écart croît.`,
  },
  {
    id: 'q-log-06',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Un prix de 240 € augmente de 15 %, puis diminue de 15 %. Quel est le prix final ?',
    expectedAnswer: `234 €.

Après la hausse : 240 × 1,15 = 276 €. Après la baisse : 276 × 0,85 = 234,60 €. Le prix final est donc 234,60 €, soit une baisse nette de 5,40 € par rapport au prix initial. Il n’y a pas retour à 240 € : les deux pourcentages ne portent pas sur la même base.`,
    explanation: `Méthode — Appliquer les coefficients multiplicateurs dans l’ordre : 1,15 puis 0,85. Le coefficient global est 1,15 × 0,85 = 0,9775, soit −2,25 %.

Piège — Additionner +15 % et −15 % pour conclure à un retour au prix initial. C’est faux : la baisse s’applique à une base plus élevée.`,
  },
  {
    id: 'q-log-07',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Le chiffre d’affaires d’un service passe de 1,25 M€ à 1,5 M€. Quelle est la variation en pourcentage ?',
    expectedAnswer: `+20 %.

Variation absolue : 1,5 − 1,25 = 0,25 M€. Variation relative : 0,25 / 1,25 = 0,20, soit +20 %. Le coefficient multiplicateur est 1,5 / 1,25 = 1,2.`,
    explanation: `Méthode — Toujours rapporter la variation à la valeur de départ, jamais à la valeur d’arrivée.

Piège — Calculer 0,25 / 1,5 = 16,7 %, qui mesure la baisse qu’il faudrait pour revenir à 1,25 M€, et non la hausse observée.`,
  },
  {
    id: 'q-log-08',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Un bien coûte 850 € hors taxes. La TVA applicable est de 20 %. Quel est le prix toutes taxes comprises ? Quelle est le montant de TVA ?',
    expectedAnswer: `Prix TTC : 850 × 1,20 = 1 020 €. Montant de TVA : 1 020 − 850 = 170 €, soit 850 × 0,20 = 170 €.`,
    explanation: `Méthode — Passer du HT au TTC en multipliant par (1 + taux). Pour revenir du TTC au HT, diviser par (1 + taux), et non multiplier par 0,80.

Piège — Calculer 850 × 0,80 pour retrouver le HT : ce calcul ne correspond à aucune opération correcte avec une TVA de 20 %.`,
  },
  {
    id: 'q-log-09',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Trois agents traitent 180 dossiers en 4 jours. En supposant la même productivité, combien de dossiers traitent cinq agents en 6 jours ?',
    expectedAnswer: `450 dossiers.

Production d’un agent en un jour : 180 / (3 × 4) = 15 dossiers. Pour 5 agents pendant 6 jours : 15 × 5 × 6 = 450 dossiers.`,
    explanation: `Méthode — Ramener à l’unité « un agent pendant un jour », puis multiplier par les effectifs et la durée réels.

Piège — Appliquer une simple règle de trois sur les agents sans tenir compte des jours, ou sur les jours sans tenir compte des agents.`,
  },
  {
    id: 'q-log-10',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Un candidat obtient 12/20 coefficient 2, 15/20 coefficient 3 et 9/20 coefficient 1. Quelle est sa moyenne pondérée ?',
    expectedAnswer: `13/20.

Somme pondérée : 12 × 2 + 15 × 3 + 9 × 1 = 24 + 45 + 9 = 78. Somme des coefficients : 2 + 3 + 1 = 6. Moyenne : 78 / 6 = 13.`,
    explanation: `Méthode — Multiplier chaque note par son coefficient, additionner, puis diviser par la somme des coefficients. La moyenne simple (12) serait ici trompeuse.

Piège — Oublier de diviser par la somme des coefficients et annoncer 78, ou diviser par le nombre de notes (3) au lieu de la somme des coefficients (6).`,
  },
  {
    id: 'q-log-11',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Une somme de 240 000 € est partagée entre trois services selon le ratio 2 : 3 : 5. Quelle part reçoit chaque service ?',
    expectedAnswer: `48 000 €, 72 000 € et 120 000 €.

Total des parts du ratio : 2 + 3 + 5 = 10. Valeur d’une part : 240 000 / 10 = 24 000 €. D’où 2 × 24 000 = 48 000 €, 3 × 24 000 = 72 000 € et 5 × 24 000 = 120 000 €. La somme est bien 240 000 €.`,
    explanation: `Méthode — Additionner les termes du ratio pour obtenir le nombre total de parts, calculer la valeur d’une part, puis multiplier.

Piège — Appliquer directement les pourcentages 2 %, 3 % et 5 % : le ratio 2 : 3 : 5 correspond à 20 %, 30 % et 50 %.`,
  },
  {
    id: 'q-log-12',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Un père a 45 ans et son fils 15 ans. Dans combien d’années l’âge du père sera-t-il le double de celui du fils ?',
    expectedAnswer: `Dans 15 ans.

Soit x le nombre d’années cherché. L’équation est 45 + x = 2(15 + x), soit 45 + x = 30 + 2x, donc x = 15. Vérification : le père aura 60 ans et le fils 30 ans ; 60 est bien le double de 30.`,
    explanation: `Méthode — Poser une inconnue et écrire l’égalité demandée en n’oubliant pas que les deux âges augmentent du même nombre d’années.

Piège — Écrire 45 + x = 2 × 15 + x, en oubliant que l’âge du fils augmente aussi.`,
  },
  {
    id: 'q-log-13',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement: 'Un train parcourt 180 km en 2 h 15 min. Quelle est sa vitesse moyenne en km/h ?',
    expectedAnswer: `80 km/h.

2 h 15 min = 2,25 h. Vitesse moyenne = 180 / 2,25 = 80 km/h.`,
    explanation: `Méthode — Convertir les minutes en fraction d’heure avant de diviser : 15 min = 0,25 h.

Piège — Diviser par 2,15, ce qui confond 15 minutes avec 0,15 heure et donne un résultat faux (environ 83,7 km/h).`,
  },
  {
    id: 'q-log-14',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Une urne contient 3 boules rouges et 5 boules bleues. On tire deux boules successivement, sans remise. Quelle est la probabilité d’obtenir deux boules rouges ?',
    expectedAnswer: `3/28, soit environ 10,7 %.

Premier tirage : 3 chances sur 8 d’obtenir une rouge. Après ce tirage, il reste 2 rouges sur 7 boules. Probabilité : (3/8) × (2/7) = 6/56 = 3/28 ≈ 0,107.`,
    explanation: `Méthode — Multiplier les probabilités conditionnelles. Le « sans remise » modifie le dénominateur et le numérateur du second tirage.

Piège — Calculer (3/8) × (3/8), qui correspond à un tirage avec remise.`,
  },
  {
    id: 'q-log-15',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Six candidats postulent à quatre postes distincts. Combien d’affectations différentes sont possibles, chaque candidat ne pouvant occuper qu’un poste ?',
    expectedAnswer: `360 affectations.

Pour le premier poste, 6 choix ; pour le second, 5 ; pour le troisième, 4 ; pour le quatrième, 3. Soit 6 × 5 × 4 × 3 = 360. C’est un arrangement de 4 éléments parmi 6 : 6! / (6 − 4)! = 720 / 2 = 360.`,
    explanation: `Méthode — Les postes sont distincts et l’ordre compte : utiliser un arrangement, en multipliant les choix restants à chaque étape.

Piège — Utiliser une combinaison (15) en oubliant que les postes sont différents, ou autoriser plusieurs fois le même candidat.`,
  },
  {
    id: 'q-log-16',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      '« Si le dossier est complet, alors il est transmis au service instructeur. Or le dossier n’a pas été transmis au service instructeur. » Que peut-on en déduire rigoureusement ?',
    expectedAnswer: `On peut en déduire que le dossier n’est pas complet.

C’est le raisonnement par contraposition : de « A implique B » et de « non B », on déduit « non A ». En revanche, on ne peut rien conclure de « non A » vers « non B » : un dossier incomplet pourrait malgré tout être transmis, et un dossier complet pourrait ne pas l’être pour une autre raison.`,
    explanation: `Méthode — Identifier la proposition A (dossier complet), la proposition B (dossier transmis), puis appliquer le modus tollens : A → B, or non B, donc non A.

Piège — Confondre contraposition et réciproque. « Si A alors B » n’équivaut pas à « si B alors A ».`,
  },
  {
    id: 'q-log-17',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      '« Tous les contrôleurs sont des agents publics. Certains agents publics sont affectés à la DGFiP. » Peut-on conclure que certains contrôleurs sont affectés à la DGFiP ?',
    expectedAnswer: `Non, aucune conclusion certaine ne s’ensuit.

La première proposition inclut les contrôleurs dans l’ensemble des agents publics. La seconde affirme seulement qu’une partie des agents publics est affectée à la DGFiP, sans préciser si cette partie contient des contrôleurs. L’intersection peut être vide comme non vide.`,
    explanation: `Méthode — Représenter les ensembles : contrôleurs ⊂ agents publics ; l’ensemble des agents affectés à la DGFiP chevauche les agents publics sans garantie de rencontrer les contrôleurs.

Piège — Conclure par intuition parce que « contrôleur » et « DGFiP » sont associés dans la réalité. Un raisonnement valide ne dépend pas du contenu, mais de la forme.`,
  },
  {
    id: 'q-log-18',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement:
      'Soit deux propositions A et B. Dans quel cas la proposition « A ou B » est-elle fausse ?',
    expectedAnswer: `Elle est fausse uniquement lorsque A est fausse et B est fausse.

Le « ou » est inclusif : « A ou B » est vrai si A est vrai, si B est vrai, ou si les deux sont vrais. La seule ligne fausse du tableau de vérité est donc A = faux et B = faux.`,
    explanation: `Méthode — Construire le tableau de vérité à quatre lignes : (V,V), (V,F), (F,V), (F,F). Le connecteur « ou » n’est faux que sur la dernière.

Piège — Interpréter le « ou » comme exclusif, auquel cas le cas où les deux propositions sont vraies serait aussi exclu. En logique formelle, « ou » est inclusif sauf mention contraire.`,
  },
  {
    id: 'q-log-19',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement: 'Que représentent 30 % de 40 % de 2 500 € ?',
    expectedAnswer: `300 €.

40 % de 2 500 = 1 000. 30 % de 1 000 = 300. On peut aussi multiplier les coefficients : 0,30 × 0,40 × 2 500 = 0,12 × 2 500 = 300, soit 12 % de 2 500.`,
    explanation: `Méthode — Enchaîner les pourcentages en les transformant en coefficients multiplicateurs.

Piège — Additionner 30 % et 40 % pour appliquer 70 %, ce qui donnerait 1 750 €.`,
  },
  {
    id: 'q-log-20',
    epreuve: 'entrainement',
    theme: 'Logique et raisonnement',
    type: 'test-logique',
    bareme: 3,
    statement: 'Convertissez 3,5 hectares en mètres carrés, puis en kilomètres carrés.',
    expectedAnswer: `3,5 ha = 35 000 m² = 0,035 km².

1 hectare = 10 000 m². Donc 3,5 × 10 000 = 35 000 m². Et 1 km² = 1 000 000 m², donc 35 000 / 1 000 000 = 0,035 km².`,
    explanation: `Méthode — Revenir aux unités de base : le mètre carré. Retenir 1 ha = 10 000 m² et 1 km² = 100 ha.

Piège — Confondre hectare et are (1 ha = 100 ares) ou décaler la virgule de trois rangs comme pour les unités de longueur.`,
  },
];
