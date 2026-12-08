import type { Question } from '../../lib/types';

export const ANNALES_LOGIQUE_QUESTIONS: Question[] = [
  {
    id: 'annale-2026-qcm-31',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 31 — Quel est le mot manquant ?

Cailloux – Pierres – Roches – ???

1. Diamant
2. Granite
3. Paillage
4. Rubis`,
    expectedAnswer: `Réponse : 4. Rubis.

La série repose sur le nombre de lettres de chaque mot, qui diminue d’une unité : Cailloux (8 lettres), Pierres (7), Roches (6). Le mot manquant doit donc compter exactement 5 lettres.

Diamant et Granite en comptent 7, Paillage en compte 8. Seul Rubis compte 5 lettres.

Le sens des mots — des minéraux de taille croissante — peut faire hésiter avec Diamant ou Granite, mais il ne fournit aucune progression mesurable. C’est bien le décompte des lettres qui commande la série.`,
    explanation: `Méthode — Face à une suite de mots, tester dans cet ordre : le nombre de lettres, la première lettre, la dernière lettre, puis la présence d’une lettre de l’alphabet dans l’ordre. Ici, les longueurs 8, 7, 6 imposent 5.

Piège — Se laisser guider par le sens (« caillou, pierre, roche ») et choisir un minéral plus gros ou plus précieux. Le sens n’est qu’un habillage : la règle doit être vérifiable sur tous les termes.`,
    example: `À la direction de la communication d’une mairie, une stagiaire doit compléter une liste de supports classés par nombre de lettres décroissant : BROCHURES (9 lettres), AFFICHES (8), PLIAGES (7), ?. Les réponses proposées sont TRACTS, FICHE, AFFICHETTE et PANNEAU. Le raisonnement sur le sens ne donne rien ; le décompte, si : TRACTS compte 6 lettres, FICHE 5, AFFICHETTE 10 et PANNEAU 7. La bonne réponse est donc TRACTS.`,
  },
  {
    id: 'annale-2026-qcm-32',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 32 — Des copropriétaires décident d’acheter des plaques identiques pour personnaliser leurs boîtes aux lettres. Les plaques sont facturées selon chaque lettre du nom de famille. Si la famille MARC paye 36 €, la famille PUSSI paye 42 €, la famille MARCEL paye 58 €, la famille SUPINS paye 52 € et la famille MARCO paye 45 €, combien paiera la famille NOËL ?

1. 38 €
2. 40 €
3. 41 €
4. 46 €`,
    expectedAnswer: `Réponse : 3. 41 €.

Le prix est la somme de valeurs affectées à chaque lettre. On les isole par différence, sans avoir besoin de connaître chaque valeur.

MARCO − MARC = 45 − 36 = 9, donc O vaut 9 €.
SUPINS − PUSSI = 52 − 42 = 10 : les deux noms partagent P, U, S, S et I, donc N vaut 10 €.
MARCEL − MARC = 58 − 36 = 22, donc E + L vaut 22 €.

NOËL = N + O + Ë + L. Le tréma ne change pas la valeur de la lettre : Ë vaut E. Donc NOËL = 10 + 9 + 22 = 41 €.`,
    explanation: `Méthode — Dans un problème de prix « par lettre », les valeurs sont additives. Comparer deux noms qui ne diffèrent que d’une lettre isole la valeur de cette lettre ; comparer un nom à sa base isole le bloc ajouté. Il est inutile de résoudre chaque lettre.

Piège — Chercher un prix par lettre identique (36 / 4 = 9, puis 45 / 5 = 9) et conclure que toutes les lettres valent 9 € : PUSSI coûterait 45 € et non 42 €. Le tarif dépend de la lettre, pas de sa position.`,
    example: `Une association vend des plaques nominatives au prix de chaque lettre. Elle a facturé LUC 30 €, LUCA 42 € et LUCI 33 €. Pour LUCIA, on n’additionne pas un tarif uniforme : on isole A = 42 − 30 = 12 €, puis I = 33 − 30 = 3 €. LUCIA vaut donc LUC + I + A = 30 + 3 + 12 = 45 €. La même méthode de différences évite de supposer un prix unique par lettre.`,
  },
  {
    id: 'annale-2026-qcm-33',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 33 — Quel est le nombre manquant ?

Les nombres sont disposés en croix autour du centre 36 :
          84
??   28   36   14
          42

1. 12
2. 18
3. 23
4. 60`,
    expectedAnswer: `Réponse : 2. 18.

Dans une croix, il faut comparer les nombres opposés deux à deux.

En haut et en bas : 84 et 42, et 84 = 2 × 42.
À gauche et à droite : 28 et 14, et 28 = 2 × 14.

La même relation vaut pour le centre 36 et la case extérieure gauche : 36 = 2 × 18, donc la case manquante vaut 18.`,
    explanation: `Méthode — Dans une figure en croix ou en étoile, tester systématiquement les couples opposés : somme, différence, produit, double ou moitié. Ici, le double fonctionne pour les deux couples déjà connus, ce qui valide la règle avant de l’appliquer au troisième.

Piège — Chercher une suite linéaire (84, ?, 28, 36…) ou une somme totale : la disposition en croix indique une relation par paires, pas une progression de gauche à droite.`,
    example: `Un service budgétaire affiche une croix de contrôle : 60 en haut, 30 en bas, 18 à gauche, 9 à droite et 22 au centre ; la case extérieure gauche est vide. Les couples opposés vont par deux : 60 = 2 × 30 et 18 = 2 × 9. La case manquante vaut donc 22 / 2 = 11. Vérifier la règle sur les deux premiers couples évite de se lancer dans des additions sans fin.`,
  },
  {
    id: 'annale-2026-qcm-34',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 34 — Complétez la série suivante.

A1 – C4 – E9 – G16 – ?

1. I21
2. I25
3. J20
4. J24`,
    expectedAnswer: `Réponse : 2. I25.

La série combine deux progressions indépendantes.

Les lettres avancent de deux rangs dans l’alphabet : A (1), C (3), E (5), G (7), donc la suivante est I (9).
Les nombres sont les carrés des entiers successifs : 1² = 1, 2² = 4, 3² = 9, 4² = 16, donc le suivant est 5² = 25.

La réponse est donc I25.`,
    explanation: `Méthode — Quand un terme mélange une lettre et un nombre, traiter les deux composantes séparément. Pour les lettres, compter les rangs ; pour les nombres, tester les écarts puis les carrés, les cubes ou les puissances.

Piège — Voir dans 1, 4, 9, 16 une simple suite d’écarts 3, 5, 7 et s’arrêter à 23 ou 24 : l’écart suivant est 9, donc 25. Vérifier la formule n² lève l’ambiguïté.`,
    example: `Dans un centre de gestion, des dossiers sont codés par une lettre et un numéro : B2 – D5 – F10 – H17 – ?. Les lettres avancent de deux rangs (B, D, F, H, J) et les nombres augmentent de 3, puis 5, puis 7 : le suivant augmente de 9, soit 26. Le code attendu est J26. Comme dans le sujet, il faut traiter la lettre et le nombre comme deux suites distinctes.`,
  },
  {
    id: 'annale-2026-qcm-35',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 35 — Dans une boîte, il y a 5 boules rouges, 7 boules bleues, et 3 boules vertes. Si une boule est tirée au hasard, quelle est la probabilité qu’elle soit verte ?

1. 14 %
2. 20 %
3. 25 %
4. 30 %`,
    expectedAnswer: `Réponse : 2. 20 %.

Le nombre total de boules est 5 + 7 + 3 = 15. Les cas favorables sont les 3 boules vertes.

La probabilité vaut donc 3 / 15 = 1 / 5 = 0,2, soit 20 %.

Les autres réponses correspondent à des erreurs de dénominateur : 3 / 21 ≈ 14 %, 5 / 20 = 25 % ou 3 / 10 = 30 %.`,
    explanation: `Méthode — Probabilité = cas favorables / cas possibles. Commencer par compter le total, puis simplifier la fraction et convertir en pourcentage. Ici, 3 / 15 se simplifie en 1 / 5.

Piège — Prendre le nombre de boules d’une autre couleur comme dénominateur, ou oublier d’additionner les trois couleurs. Le total doit inclure toutes les boules, y compris celles qui ne sont pas favorables.`,
    example: `Un service reçoit 40 dossiers : 18 sont complets, 14 sont incomplets et 8 sont en attente d’une pièce. On tire un dossier au hasard pour un contrôle. La probabilité de tomber sur un dossier complet est 18 / 40 = 0,45, soit 45 %. Le total (40) est la somme des trois catégories ; les cas favorables (18) ne sont qu’une partie du tout.`,
  },
  {
    id: 'annale-2026-qcm-36',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 36 — Quels nombres remplacent logiquement X et Y ?

Le tableau comporte deux lignes de sept nombres :

2   9   14   13   12   8   7
4   7   16   X    Y    10  5

1. X = 8 et Y = 12
2. X = 11 et Y = 10
3. X = 11 et Y = 14
4. X = 15 et Y = 14`,
    expectedAnswer: `Réponse : 3. X = 11 et Y = 14.

La règle se lit colonne par colonne, en comparant le nombre du bas à celui du haut.

Pour les nombres pairs, le bas vaut le haut + 2 : 2 → 4, 14 → 16, 8 → 10.
Pour les nombres impairs, le bas vaut le haut − 2 : 9 → 7, 7 → 5.

On applique aux deux colonnes inconnues : 13 est impair, donc X = 13 − 2 = 11 ; 12 est pair, donc Y = 12 + 2 = 14.`,
    explanation: `Méthode — Devant un tableau à deux lignes, tester d’abord les écarts colonne par colonne. Si le signe de l’écart change, chercher un critère de bascule : parité, position, valeur seuil. Ici, la parité explique parfaitement les sept colonnes.

Piège — Chercher une seule opération uniforme (+2 partout) : elle échoue sur 9 → 7 et 7 → 5. Une règle qui ne vaut que pour cinq colonnes sur sept n’est pas la bonne.`,
    example: `Un contrôleur compare deux séries de montants sur sept semaines :

3   8   11   6   15   10   5
1   10   9   8   17   12   3

Les nombres impairs diminuent de 2 et les nombres pairs augmentent de 2, ce qui vérifie les sept colonnes. Si l’on masque le 10 de la première ligne et le 8 de la seconde, on les retrouve par la même règle : 10 est pair et 8 est pair. La parité, et non la position, commande l’opération.`,
  },
  {
    id: 'annale-2026-qcm-37',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    image: '/annales/q37-figures.png',
    statement: `Q 37 — Trouvez la figure qui fait suite aux trois premiers carrés. Les trois premiers carrés, la case « ? » et les quatre propositions figurent sur l’image ci-dessous.`,
    expectedAnswer: `Réponse : 3.

Chaque carré est une grille de 4 × 4 cases, dont certaines sont orange. La figure combine deux mouvements indépendants.

D’une part, la barre orange de la première ligne s’allonge d’une case vers la droite à chaque étape : une case, puis deux, puis trois. Elle doit donc compter quatre cases, soit toute la première ligne.

D’autre part, la diagonale orange perd sa case la plus haute à chaque étape : quatre cases au départ, puis trois, puis deux. Il ne reste donc que la case du coin inférieur gauche.

La figure suivante a la première ligne entièrement orange et seulement la case en bas à gauche : c’est la proposition 3.`,
    explanation: `Méthode — Dans un puzzle de figures, décomposer l’image en éléments indépendants (barres, diagonales, points) et suivre chacun séparément : nombre d’éléments, position, sens du déplacement. Vérifier la règle sur les trois figures avant de choisir.

Piège — Additionner globalement le nombre de cases orange (5, 5, 5) et en déduire une figure à cinq cases : plusieurs propositions en ont cinq. Il faut suivre la position des cases, pas seulement leur nombre.`,
    example: `Une équipe RH remplit un tableau de permanences de 4 × 4 cases : une ligne colorée s’allonge d’une case par semaine tandis qu’une diagonale perd une case par le haut. Au bout de trois semaines, la ligne compte trois cases et la diagonale deux. La semaine suivante, la ligne doit être complète et la diagonale réduite à sa case la plus basse. Décomposer les deux motifs évite de choisir une figure qui a le bon nombre de cases mais une mauvaise disposition.`,
  },
  {
    id: 'annale-2026-qcm-38',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 38 — Complétez la séquence de mots suivante.

CANARD – BIBELOT – CHACAL – DEMANDER – ÉCUREUIL – SIFFLET – GAGNER – ?

1. FILLES
2. HACHOIR
3. INCENDIE
4. PÂQUES`,
    expectedAnswer: `Réponse : 2. HACHOIR.

Chaque mot contient une lettre de l’alphabet dans l’ordre, sans que cette lettre soit nécessairement la première :

CANARD contient A, BIBELOT contient B, CHACAL contient C, DEMANDER contient D, ÉCUREUIL contient E, SIFFLET contient F (deux fois), GAGNER contient G.

Le mot suivant doit donc contenir la lettre H. FILLES, INCENDIE et PÂQUES n’en contiennent pas ; HACHOIR contient H.`,
    explanation: `Méthode — Devant une suite de mots, tester la première lettre, la dernière, puis la présence d’une lettre de l’alphabet dans l’ordre. Ici, les initiales (C, B, C, D, É, S, G) ne suivent aucune logique : c’est un leurre, il faut chercher la lettre à l’intérieur.

Piège — S’arrêter aux initiales et chercher une progression alphabétique qui n’existe pas. Une suite de mots peut cacher un décompte ou une lettre imposée ailleurs que dans la première position.`,
    example: `Un jeu de piste organisé par une collectivité affiche : LAC – ABRI – BLOC – CARTE – ?. Chaque mot contient une lettre de l’alphabet dans l’ordre : A dans LAC, B dans ABRI, C dans BLOC, D dans CARTE. Le mot suivant doit contenir E. Parmi TABLE, STYLO, ROUTE et PARC, seul TABLE contient E. Là encore, les initiales (L, A, B, C) ne donnent aucune piste : c’est la lettre cachée qui compte.`,
  },
  {
    id: 'annale-2026-qcm-39',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 39 — Si aujourd’hui est lundi, quel jour sera-t-on dans 45 jours ?

1. Mercredi
2. Jeudi
3. Vendredi
4. Samedi`,
    expectedAnswer: `Réponse : 2. Jeudi.

La semaine compte 7 jours. On divise 45 par 7 : 45 = 6 × 7 + 3. Six semaines complètes ramènent au lundi ; il reste 3 jours.

Lundi + 1 jour = mardi, + 2 = mercredi, + 3 = jeudi. Dans 45 jours, on sera donc un jeudi.`,
    explanation: `Méthode — Pour un décalage de jours, calculer le reste de la division par 7. Le quotient donne le nombre de semaines, qui ne change pas le jour ; seul le reste compte.

Piège — Compter le jour de départ comme le premier jour (« dans 1 jour, on est lundi ») et décaler d’un jour. Ici, il suffit de vérifier avec un petit nombre : dans 7 jours, on est lundi, pas dimanche.`,
    example: `Une permanence a lieu tous les sept jours, un mardi. Le responsable veut savoir quel jour tombera la 15e permanence. Le décalage est de 14 × 7 = 98 jours, et 98 = 14 × 7 + 0 : ce sera donc encore un mardi. S’il s’agissait de dans 100 jours, 100 = 14 × 7 + 2, soit mardi + 2 = jeudi. Le reste de la division par 7 suffit toujours.`,
  },
  {
    id: 'annale-2026-qcm-40',
    epreuve: 'epreuve2',
    source: 'annales-2026',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    statement: `Q 40 — Marie est la sœur de Jean. Jean est le frère de Paul. Paul est le fils de Louise. Louise est la mère de Marc. Quel est le lien de parenté de Marie avec Marc ?

1. Il s’agit de sa cousine
2. Il s’agit de sa mère
3. Il s’agit de sa sœur
4. Il s’agit de sa tante`,
    expectedAnswer: `Réponse : 3. Il s’agit de sa sœur.

On reconstruit la famille par étapes.

Marie est la sœur de Jean, et Jean est le frère de Paul : Marie, Jean et Paul sont donc frères et sœurs.
Paul est le fils de Louise, et Louise est la mère de Marc : Paul et Marc sont donc frères, tous deux enfants de Louise.

Marie, sœur de Paul, est par conséquent aussi la sœur de Marc.`,
    explanation: `Méthode — Traduire chaque phrase en lien de parenté, puis relier les chaînes. Un frère ou une sœur partage au moins un parent ; ici, la mère commune, Louise, relie tous les enfants.

Piège — Répondre « tante » ou « cousine » en supposant que Marie n’est pas l’enfant de Louise. L’énoncé ne le dit pas : Jean et Paul sont frères, Paul et Marc sont frères, donc Jean et Marc sont frères, et Marie, sœur de Jean, est sœur de Marc.`,
    example: `Dans un service, on présente les agents ainsi : Ali est le frère de Sara ; Sara est la sœur de Karim ; Karim est le fils de Nadia ; Nadia est la mère de Leïla. Quel est le lien entre Ali et Leïla ? Ali, Sara et Karim sont frères et sœurs ; Karim et Leïla sont enfants de Nadia ; Ali est donc le frère de Leïla. La méthode consiste à ne rien supposer au-delà des liens explicitement énoncés.`,
  },
];
