import type { Question } from '../../lib/types';

/** Source commune aux fiches du kit QRC (hors annales et hors révision ordinaire). */
export const KIT_QRC_SOURCE = 'kit-qrc';

export const KIT_METHODE_QUESTIONS: Question[] = [
  {
    id: 'kit-qrc-m01',
    epreuve: 'epreuve2',
    theme: 'Méthodologie',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Que pèse réellement la QRC dans l’épreuve n° 2, et que note précisément le correcteur ?',
    expectedAnswer: `1. Le cadre. L’épreuve écrite n° 2 dure 2 h 30, coefficient 3. Elle comporte un QCM commun d’environ 40 questions et 3 à 4 QRC sur l’option choisie, chacune limitée à 20 lignes. La note est globale : QCM et QRC sont corrigés ensemble, et toute note inférieure à 5 sur 20 est éliminatoire. La QRC n’est donc pas une partie accessoire : elle peut sauver ou couler une copie.

2. Ce qui est évalué, dans cet ordre. D’abord la réponse à la question posée : un hors-sujet, même bien écrit, ne rapporte rien. Ensuite l’exactitude des connaissances : définitions, textes, mécanismes, ordres de grandeur. Enfin la capacité à organiser vingt lignes : plan visible, phrases courtes, vocabulaire technique employé à bon escient.

3. Le constat du jury. Le rapport du concours 2026 relève que la méthodologie des QRC n’est pas maîtrisée par une majorité de candidats, que les cas pratiques ne sont pas traités par le syllogisme « faits, droit, application du droit aux faits », et que cette partie de l’épreuve est manifestement sous-préparée.

4. Conséquence. Une réponse courte, juste et structurée rapporte plus qu’une réponse savante et diffuse. Le correcteur lit vite : la définition, le mécanisme et la conclusion doivent se trouver sans effort.`,
    explanation: `Méthode — Traiter la QRC comme une mini-dissertation de 20 lignes : une question, une réponse, une structure. Le temps de rédaction ne doit jamais dépasser 15 à 18 minutes par question.

Notions clés — QCM (environ 40 questions, 1 point), QRC (3 à 4 questions, 20 lignes), note globale sur 20, note éliminatoire de 5, coefficient 3.

Repères — Arrêté du 1er juillet 2024 fixant les épreuves du concours externe d’inspecteur ; guide ENFiP QCM-QRC ; rapport du président du jury 2026.

Piège — Croire que la QRC est une épreuve de culture générale : c’est une épreuve de précision juridique et budgétaire, notée sur la conformité de la réponse à la question.`,
    example: `Deux candidats connaissent aussi bien la LOLF. Le premier rédige six lignes générales sur « la modernisation de l’État » : il obtient 1,5 sur 5. Le second écrit en deux lignes ce qu’est une mission, puis explique la fongibilité asymétrique avec l’exemple d’un programme qui bascule des crédits de communication vers la masse salariale sans pouvoir faire l’inverse : il obtient 4. Même savoir, vingt lignes d’écart.`,
  },
  {
    id: 'kit-qrc-m02',
    epreuve: 'epreuve2',
    theme: 'Méthodologie',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Quelle structure de réponse permet de traiter n’importe quelle QRC en vingt lignes ?',
    expectedAnswer: `La structure en quatre blocs, séparés par des sauts de ligne, couvre la quasi-totalité des sujets.

1. Accroche et définition (2 à 3 lignes). Une phrase qui situe l’enjeu, puis la définition exacte, si possible avec son support : « L’équilibre réel, défini à l’article L. 1612-4 du CGCT, est plus exigeant que l’équilibre arithmétique. »

2. Cadre et acteurs (3 à 4 lignes). Qui décide, selon quelle procédure, dans quel cadre juridique : Constitution, LOLF, CGCT, décret GBCP, droit de l’Union. C’est ce bloc qui distingue une copie préparée.

3. Mécanisme (8 à 10 lignes). Deux ou trois idées numérotées, chacune suivie de sa mise en œuvre concrète. On explique comment cela fonctionne, pas seulement ce que cela désigne.

4. Portée, limites et réponse (3 à 4 lignes). Un bilan qui reprend les termes exacts de l’énoncé, et, si la question le demande, une position assumée.

Trois règles de forme : une idée par paragraphe, des phrases de 15 à 25 mots, aucun style télégraphique. Les titres ne sont pas obligatoires, mais les connecteurs logiques — « d’abord », « en revanche », « au total » — rendent le plan visible.`,
    explanation: `Méthode — Mémoriser les quatre blocs, puis les remplir avec le vocabulaire du thème. Cette ossature évite la page blanche et garantit qu’aucune question n’est laissée sans conclusion.

Phrases-types — « Il convient d’abord de définir… » ; « Juridiquement, … » ; « Concrètement, … » ; « Cette logique produit toutefois trois effets pervers : … » ; « Au total, si …, il reste que … ».

Notions clés — Définition, qualification juridique, mécanisme, portée, limites, régime dérogatoire.

Piège — Écrire une réponse en un seul bloc : le correcteur ne peut pas vérifier la structure, et les points de méthode sont perdus même si le fond est juste.`,
    example: `Sujet : « Qu’est-ce que la fongibilité asymétrique ? » Bloc 1 : définition (possibilité de redéployer des crédits entre catégories à l’intérieur d’un programme). Bloc 2 : art. 51 LOLF, responsable de programme. Bloc 3 : exemple d’un transfert de crédits de fonctionnement vers la masse salariale, interdit en sens inverse. Bloc 4 : portée (liberté de gestion) et limite (plafond des emplois, plafond de crédits de personnel). Cinq minutes de plan, douze minutes de rédaction.`,
  },
  {
    id: 'kit-qrc-m03',
    epreuve: 'epreuve2',
    theme: 'Méthodologie',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Comment construire le plan selon le type de question posée ?',
    expectedAnswer: `Cinq familles de questions reviennent, chacune avec son plan type.

1. « Définissez… » : définition littérale, caractères juridiques, effets, exceptions. Exemple : l’équilibre réel, la dette publique, l’autonomie financière.

2. « Expliquez le mécanisme… » : point de départ, étapes du circuit, acteurs, résultat. Exemple : la chaîne de la dépense, le calcul de l’épargne nette, la TVA déductible.

3. « Comparez… » : critères communs, différences, complémentarité. Exemple : budget de l’État et budget local, comptabilité budgétaire et comptabilité générale, déficit et dette.

4. Cas pratique ou document : syllogisme. Les faits, la règle, l’application au cas, la conclusion chiffrée ou qualifiée. Un calcul sans commentaire ne rapporte que la moitié des points.

5. « Faut-il… ? », « Quelles marges… ? » : thèse, antithèse, position. La question appelle un avis ; un plan descriptif est pénalisé.

Dans tous les cas, annoncer le plan en une phrase puis le suivre : le correcteur doit pouvoir numéroter les parties dans la marge.`,
    explanation: `Méthode — Identifier le verbe de consigne avant tout : définir, expliquer, comparer, calculer, apprécier. Le verbe détermine le plan, pas le thème.

Notions clés — Verbes de consigne, plan type, syllogisme juridique, thèse-antithèse-position.

Repères — Guide ENFiP : rassembler les connaissances, comprendre l’objectif de la question, ordonner selon un raisonnement, soigner la rédaction dans la concision.

Piège — Utiliser le même plan pour tous les sujets. Un « comparez » traité par une simple énumération, ou un « faut-il » traité sans position, perd les points de méthode même avec un contenu exact.`,
    example: `Sujet 2026 : « Définissez la notion d’équilibre réel (15 lignes). À partir du schéma, le schéma concerne-t-il les dépenses ou les recettes ? À quoi correspond la part disponible ? » Trois consignes, trois réponses distinctes : définition encadrée par l’article L. 1612-4, identification de la section de fonctionnement du côté des recettes, puis calcul en chaîne de l’épargne nette. Le candidat qui rédige un cours général sur les finances locales sans répondre aux trois consignes perd la moitié des points.`,
  },
  {
    id: 'kit-qrc-m04',
    epreuve: 'epreuve2',
    theme: 'Méthodologie',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment traiter une QRC sous forme de cas pratique ou accompagnée d’un document ?',
    expectedAnswer: `La méthode est celle du syllogisme juridique, en quatre temps.

1. Les faits. Reformuler en une phrase les données utiles : qualité des parties, chiffres, nature de l’opération. Écarter les données inutiles.

2. Le droit. Énoncer la règle applicable avec son support : article L. 1612-4 du CGCT pour l’équilibre réel, article 51 de la LOLF pour la fongibilité, article 1741 du CGI pour la fraude. Une règle sans support vaut un demi-point.

3. L’application. Confronter les faits à la règle, poser le calcul si nécessaire, avec l’unité et l’arrondi. C’est le cœur de la réponse : le correcteur vérifie que le raisonnement est conduit, pas seulement que le résultat est juste.

4. La conclusion. Répondre explicitement à la question posée, en qualifiant la situation : régulière, irrégulière, soutenable, à surveiller.

Pour un document, décrire d’abord ce qu’il montre (nature, unité, période, sens de lecture), puis ce qu’il prouve. Pour un tableau, commenter les ordres de grandeur et les écarts, jamais ligne à ligne.`,
    explanation: `Méthode — Écrire les quatre étapes dans la marge avant de rédiger. Le rapport du jury 2026 sanctionne précisément l’absence de ce syllogisme.

Notions clés — Qualification des faits, règle de droit, application, conclusion motivée, unité et ordre de grandeur.

Repères — Rapport du jury 2026 : « les candidats ne réalisent pas l’analyse attendue et n’utilisent pas le syllogisme faits, droit, application du droit aux faits ».

Piège — Donner le résultat sans énoncer la règle, ou réciter la règle sans l’appliquer aux chiffres du cas. Les deux moitiés sont également valorisées.`,
    example: `Cas pratique : une commune affiche un solde de section de fonctionnement positif, mais emprunte 2 M€ pour payer des charges courantes. Faits : emprunt affecté au fonctionnement. Droit : l’équilibre réel suppose que le remboursement du capital soit couvert par des recettes propres et que l’emprunt ne finance que de l’investissement. Application : l’emprunt finance des charges courantes, donc la condition n’est pas remplie. Conclusion : le budget n’est pas en équilibre réel, la chambre régionale des comptes peut être saisie sur le fondement de l’article L. 1612-5.`,
  },
  {
    id: 'kit-qrc-m05',
    epreuve: 'epreuve2',
    theme: 'Méthodologie',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Comment organiser les 2 h 30 d’épreuve pour ne rien perdre ?',
    expectedAnswer: `Le minutage suivant laisse une marge de sécurité.

1. Les cinq premières minutes : lire l’intégralité du sujet, repérer les QRC maîtrisées et l’ordre de traitement. Commencer par la question la mieux préparée permet d’engranger des points et de gagner de l’aisance.

2. Le QCM : 1 h 15 à 1 h 20 au maximum, soit environ deux minutes par question, relecture des doutes comprise. Ne pas s’acharner : une question bloquante coûte trois questions ailleurs.

3. Les QRC : 60 à 70 minutes, soit 15 à 18 minutes par question, plan inclus. Écrire d’abord le plan au brouillon en trois lignes, puis rédiger directement au propre. Vingt lignes se rédigent en douze minutes.

4. Les dix dernières minutes : relecture ciblée — une réponse par question, aucune question sans conclusion, orthographe des termes techniques, unités des calculs.

Règle d’arbitrage : si une QRC résiste, rédiger la définition et le mécanisme, puis passer. Une réponse partielle vaut mieux qu’une question laissée blanche, et le temps gagné sert aux autres.`,
    explanation: `Méthode — Le guide ENFiP recommande de réserver au moins une heure aux QRC et de ne pas dépasser deux minutes par question de QCM. Le candidat choisit librement l’ordre des deux parties.

Notions clés — Budget-temps, arbitrage, rendement marginal de la dernière minute.

Repères — Épreuve de 2 h 30, coefficient 3, environ 40 QCM et 3 à 4 QRC, note éliminatoire de 5 sur 20.

Piège — Passer 40 minutes sur une QRC « pour bien faire » : c’est mécaniquement deux autres questions sacrifiées, alors que la note est globale.`,
    example: `Un candidat consacre 1 h 25 au QCM, puis 55 minutes aux quatre QRC (13 à 14 minutes chacune) et garde 10 minutes de relecture. Il rend une copie où chaque question comporte une définition, un mécanisme et une conclusion. Un autre passe 1 h 50 sur le QCM et bâcle les QRC en 30 minutes : il perd les points de méthode sur trois questions sur quatre, alors que son QCM est à peine meilleur.`,
  },
  {
    id: 'kit-qrc-m06',
    epreuve: 'epreuve2',
    theme: 'Méthodologie',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Quelles erreurs font perdre le plus de points dans une QRC ?',
    expectedAnswer: `Les douze erreurs les plus coûteuses, par ordre de fréquence.

1. Ne pas répondre à la question posée : traiter le thème au lieu de la consigne.
2. Oublier la définition initiale, ou la donner approximative.
3. Ne citer aucun support juridique : Constitution, LOLF, CGCT, CGI, décret GBCP.
4. Décrire sans expliquer le mécanisme, ou l’inverse.
5. Ne pas conclure, ou conclure par une phrase creuse.
6. Dépasser nettement les vingt lignes, au prix de la concision exigée.
7. Empiler des généralités et des adverbes (« énormément », « beaucoup ») à la place de chiffres.
8. Donner des chiffres faux ou trop précis sans millésime.
9. Confondre les notions voisines : déficit et dette, solde primaire et solde global, ordonnateur et comptable.
10. Négliger le cas pratique : calcul juste mais non commenté, ou règle citée mais non appliquée.
11. Rédiger en style télégraphique ou en un seul paragraphe.
12. Laisser une question blanche faute de temps.

Corollaire : trois de ces erreurs suffisent à faire perdre deux points sur cinq, soit l’équivalent de quatre questions de QCM.`,
    explanation: `Méthode — Relire sa copie avec cette liste en tête : chaque erreur évitée est un point gagné sans connaissance supplémentaire.

Notions clés — Concision, support juridique, chiffre daté, conclusion, distinction conceptuelle.

Repères — Rapport du jury 2026 : manque de préparation et méthodologie non maîtrisée ; à l’inverse, le soin, l’orthographe et la syntaxe sont jugés corrects.

Piège — Croire qu’une réponse longue est une réponse complète : au-delà de vingt lignes, le correcteur ne cherche plus l’exhaustivité, il cherche la réponse.`,
    example: `Sujet : « Le déficit est-il la variation de la dette ? » Réponse fautive : « Oui, car la dette augmente chaque année du déficit. » Réponse juste : « Non : le déficit est un flux annuel, la dette un stock ; leur variation diffère en raison des remboursements, des reprises de dette, des décalages de trésorerie et de l’évolution des taux et du PIB. » Même longueur, deux points d’écart.`,
  },
  {
    id: 'kit-qrc-m07',
    epreuve: 'epreuve2',
    theme: 'Méthodologie',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Quel vocabulaire technique faut-il savoir replacer dans une copie de finances publiques ?',
    expectedAnswer: `Six familles de termes, à employer avec leur définition en tête.

Budget et procédure : mission, programme, action, crédits limitatifs et évaluatifs, fongibilité asymétrique, plafond d’emplois, autorisation parlementaire, loi de règlement.

Exécution et comptabilité : engagement, liquidation, ordonnancement, paiement, droits constatés, comptabilité de caisse, reste à payer, charge à payer, certification.

Dette et équilibre : déficit, dette brute et nette, solde primaire, charge de la dette, capacité de désendettement, effet boule de neige, soutenabilité.

Fiscalité : assiette, taux, fait générateur, exigibilité, redevable, droit à déduction, prélèvements obligatoires, dépense fiscale, abus de droit.

Collectivités : autonomie financière, ressources propres, potentiel fiscal, effort fiscal, péréquation verticale et horizontale, épargne brute et nette, équilibre réel.

Contrôle et UE : certification, injonction, référé, décharge, procédure de déficit excessif, trajectoire de dépenses nettes, semestre européen.

Un terme bien employé vaut mieux que trois approximations : le correcteur y voit la preuve d’une lecture technique du sujet.`,
    explanation: `Méthode — Apprendre les termes par couple (flux/stock, ordonnateur/comptable, brut/net) : les distinctions sont ce que le jury teste le plus souvent.

Notions clés — Voir les six familles ci-dessus ; chaque terme doit pouvoir être défini en une phrase et illustré par un exemple.

Repères — LOLF (mission, programme, fongibilité), décret GBCP (ordonnateur, comptable, droits constatés), CGCT (équilibre réel, péréquation), droit de l’UE (PDE, trajectoire).

Piège — Placer un terme sans le maîtriser : une contresens lexical coûte plus cher que l’absence du terme. Ne jamais écrire « fongibilité » sans préciser qu’elle est asymétrique.`,
    example: `Dans une réponse sur la dette, écrire « la charge de la dette atteint 64,7 milliards d’euros en 2025, alors que l’encours dépasse 3 460 milliards » montre que l’on distingue le coût annuel du stock. Écrire « la dette coûte 3 460 milliards par an » est un contresens qui décrédibilise toute la copie.`,
  },
  {
    id: 'kit-qrc-m08',
    epreuve: 'epreuve2',
    theme: 'Méthodologie',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Comment utiliser au mieux les deux heures de révision qui restent ?',
    expectedAnswer: `Quatre séquences, en apprentissage actif, sans lecture passive.

1. Vingt minutes : méthode. Relire la structure en quatre blocs, les cinq familles de plans et le syllogisme du cas pratique. Écrire de mémoire l’ossature d’une réponse sur une feuille blanche.

2. Cinquante minutes : fondamentaux. Travailler les fiches « chiffres clés », « principes budgétaires », « LOLF », « cycle budgétaire », « dette ». Pour chacune, réciter à voix haute la définition, deux mécanismes et un chiffre.

3. Quarante minutes : sujets types. Rédiger intégralement deux QRC au choix en quinze minutes chacune, puis comparer au corrigé et noter les oublis. Deux réponses écrites valent mieux que dix lues.

4. Dix minutes : filet de sécurité. Mémoriser cinq chiffres (déficit, dette, prélèvements obligatoires, dépenses publiques, charge de la dette), trois textes (LOLF, GBCP, L. 1612-4 CGCT) et trois distinctions (déficit/dette, ordonnateur/comptable, équilibre arithmétique/équilibre réel).

Renoncer à tout ce qui n’est pas central : les détails historiques, les réformes abandonnées et les comparaisons internationales fines ne rapportent presque rien en QRC.`,
    explanation: `Méthode — Le rappel actif (réciter, écrire, se corriger) fixe environ trois fois mieux que la relecture. Chaque fiche doit être transformée en question à laquelle on répond sans regarder.

Notions clés — Rappel actif, répétition espacée, auto-évaluation honnête, priorisation.

Repères — Les 5 chiffres et les 3 textes cités suffisent à couvrir la majorité des QRC d’actualité et de mécanisme.

Piège — Passer les deux heures à lire des fiches : la sensation de comprendre est trompeuse, et la copie du lendemain ne restitue que ce qui a été rédigé ou récité.`,
    example: `Programme concret : 14 h-14 h 20 méthode ; 14 h 20-15 h 10 fiches 1 à 10 avec récitation ; 15 h 10-15 h 50 deux QRC rédigées (« les principes budgétaires sont-ils dépassés ? » et « comment l’État finance-t-il sa dette ? ») ; 15 h 50-16 h mémo des chiffres. À 16 h, le candidat a écrit, récité et hiérarchisé, au lieu d’avoir survolé quarante pages.`,
  },
];
