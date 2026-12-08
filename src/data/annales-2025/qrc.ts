import type { Question } from '../../lib/types';

const SOURCE = 'annales-2025';

export const ANNALES_2025_QRC_QUESTIONS: Question[] = [
  {
    id: 'annale-2025-qrc-01',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: SOURCE,
    statement:
      'La pertinence du principe d’annualité budgétaire. (20 lignes au maximum)',
    expectedAnswer: `L’annualité budgétaire est un principe classique : le budget est voté et exécuté pour une année civile. Elle est reprise par la LOLF et trouve sa traduction dans l’article 1er de chaque loi de finances initiale, qui autorise le Gouvernement à percevoir les impositions pour l’année à venir.

Sa pertinence est d’abord démocratique. Elle impose un rendez-vous annuel entre le Gouvernement et le Parlement, permet de débattre des priorités et de contrôler l’exécution. Les crédits de paiement se prescrivent à la fin de l’exercice, ce qui oblige à justifier chaque année la dépense.

Le principe est toutefois critiqué : les politiques publiques s’inscrivent dans la durée et l’annualité peut freiner l’action publique. C’est pourquoi il connaît des aménagements. Les autorisations d’engagement permettent d’engager juridiquement une dépense pluriannuelle, notamment en investissement, les crédits de paiement étant votés au fur et à mesure. Les lois de finances rectificatives adaptent l’autorisation en cours d’année. Les lois de programmation fixent une trajectoire pluriannuelle, et les reports de crédits ou la procédure de fin de gestion lissent l’exécution.

Le principe reste donc pertinent : il garantit le consentement à l’impôt et le contrôle régulier de l’exécutif, tandis que ses exceptions évitent d’entraver l’action publique.`,
    explanation: `Méthode — Le sujet demande un jugement (« la pertinence ») : il faut défendre le principe, puis montrer ses limites et ses aménagements, avant de conclure qu’il demeure utile.

Notions clés — Annualité, article 1er de la loi de finances, crédits de paiement, autorisation d’engagement, loi de finances rectificative, loi de programmation, reports, fin de gestion.

Repères — Article 1er et article 8 de la LOLF ; article 34 de la Constitution ; loi de programmation des finances publiques.

Piège — Ne pas répondre par « le principe est dépassé » : il reste la norme, et les exceptions sont encadrées. Le sujet porte sur la pertinence, pas sur la suppression.`,
    example: `Un contrat de partenariat de vingt ans est autorisé dès la première année en autorisation d’engagement, mais les crédits de paiement sont votés chaque année : le Parlement garde la maîtrise annuelle tout en permettant l’engagement long. C’est l’illustration exacte de la conciliation recherchée.`,
  },
  {
    id: 'annale-2025-qrc-02',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    source: SOURCE,
    statement:
      'Les conditions du recours à l’emprunt pour les collectivités territoriales. (20 lignes au maximum)',
    expectedAnswer: `Contrairement à l’État, les collectivités sont soumises à un équilibre budgétaire strict : chaque section doit être votée en équilibre, en recettes et en dépenses réelles.

Il en résulte une première condition : l’emprunt ne peut financer que des dépenses d’investissement. Les dépenses de fonctionnement doivent être couvertes par des recettes de fonctionnement — impôts, dotations, produits des services et du domaine. Emprunter pour payer des charges courantes est interdit.

Deuxième condition : le remboursement du capital de la dette doit être couvert par des ressources propres, autofinancement ou ressources définitives d’investissement comme le FCTVA. L’emprunt nouveau ne peut donc pas rembourser l’emprunt ancien, sauf opération de refinancement encadrée.

Troisième condition : les collectivités sont libres de choisir leur prêteur, mais doivent éviter les instruments financiers complexes qui ont provoqué la crise des emprunts structurés. Le contrat doit être conforme au code de la commande publique et les clauses respectées.

Le contrôle est exercé par le préfet et la chambre régionale des comptes dans le cadre du contrôle budgétaire : vérification de l’inscription des dépenses obligatoires, de la couverture du remboursement du capital et de l’équilibre réel. En cas de déséquilibre, la chambre peut être saisie et proposer les mesures de redressement.`,
    explanation: `Méthode — Partir du principe (équilibre réel), en déduire les conditions (investissement seulement, couverture du capital, choix du prêteur), puis le contrôle. Le mot « conditions » commande une réponse par conditions numérotées.

Notions clés — Équilibre réel, sections, autofinancement, FCTVA, ressources définitives, emprunts structurés, contrôle budgétaire, dépenses obligatoires.

Repères — Article L. 1612-4 du CGCT ; articles L. 1612-5 et L. 1612-14 ; instruction M57 ; loi du 29 juillet 2013 sur les emprunts structurés.

Piège — La collectivité peut emprunter pour investir même si son épargne est faible, mais la capacité de désendettement doit rester soutenable : l’équilibre réel n’interdit pas l’endettement, il l’encadre.`,
    example: `Une commune emprunte 2 M€ pour construire une école : l’opération est régulière si le remboursement du capital est couvert par des recettes propres et si l’encours reste compatible avec son épargne brute. Le même emprunt pour payer les salaires serait irrégulier et pourrait être déféré à la chambre régionale des comptes.`,
  },
  {
    id: 'annale-2025-qrc-03',
    epreuve: 'epreuve2',
    theme: 'Contrôle et évaluation',
    type: 'qrc',
    bareme: 5,
    source: SOURCE,
    statement: 'Les missions de la Cour des comptes. (20 lignes au maximum)',
    expectedAnswer: `La Cour des comptes est une juridiction financière indépendante, créée en 1807, chargée de s’assurer du bon emploi des deniers publics. Ses missions sont au nombre de quatre.

Le contrôle juridictionnel est sa mission historique : elle juge les comptes des comptables publics de l’État et des établissements publics, et sanctionne, depuis la réforme de 2023, les gestionnaires publics dont les fautes graves ont causé un préjudice financier.

Le contrôle de la gestion des organismes publics et parapublics lui permet de vérifier, sur pièces et sur place, la régularité des recettes et des dépenses et la qualité de la gestion. Elle relève les anomalies et peut saisir la Cour de discipline budgétaire et financière à l’encontre d’un ordonnateur.

La mission d’assistance au Parlement, renforcée par la LOLF puis par la révision constitutionnelle du 23 juillet 2008, consiste à aider le Parlement dans le contrôle de l’action du Gouvernement et à évaluer les politiques publiques, par ses rapports annuels et thématiques.

Enfin, elle certifie les comptes de l’État et du régime général de la sécurité sociale, afin de garantir une information fidèle sur la situation financière.

Ses limites : contrôle a posteriori, pas de pouvoir d’injonction budgétaire, suites données variables aux recommandations.`,
    explanation: `Méthode — Quatre missions, une par paragraphe, chacune avec son destinataire et son support. Ajouter une phrase de limites montre la maîtrise du sujet.

Notions clés — Juridiction financière, jugement des comptes, responsabilité des gestionnaires publics, contrôle de gestion, assistance au Parlement, certification, CDBF.

Repères — Création en 1807 ; article 47-2 de la Constitution (2008) ; loi du 22 juin 1967 ; réforme de la responsabilité des gestionnaires publics applicable au 1er janvier 2023.

Piège — La Cour ne vote pas le budget et n’annule pas les dépenses : elle juge, contrôle, certifie et évalue. Ne pas confondre la Cour des comptes et la Cour de discipline budgétaire et financière, qui sanctionne les fautes de gestion.`,
    example: `La Cour certifie les comptes de l’État avec réserves sur certains dispositifs, puis publie un rapport sur les dépenses d’aide à la pierre. Le Gouvernement n’est pas obligé de suivre les recommandations, mais doit y répondre publiquement : c’est la sanction politique du contrôle.`,
  },
  {
    id: 'annale-2025-qrc-04',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    source: SOURCE,
    statement: 'Le calendrier budgétaire local. (20 lignes au maximum)',
    expectedAnswer: `Le budget d’une collectivité est préparé et exécuté selon un calendrier jalonné.

En amont, un débat d’orientation budgétaire est organisé au sein de l’assemblée délibérante : depuis la loi du 6 février 1992, il est obligatoire dans les communes de plus de 3 500 habitants, et porte sur les orientations du budget et les engagements pluriannuels.

Le budget primitif est ensuite voté par l’assemblée délibérante avant le 15 avril de l’exercice, sauf année de renouvellement des assemblées, où le délai est prolongé. Il autorise les recettes et les dépenses annuelles et comporte deux sections, fonctionnement et investissement. La délibération est transmise au représentant de l’État dans les quinze jours.

En cours d’année, des décisions modificatives ajustent le budget primitif pour autoriser de nouvelles recettes ou dépenses. Le budget supplémentaire permet de reprendre les résultats de l’exercice précédent.

À la clôture, un compte administratif est établi pour le budget principal et pour chaque budget annexe : il rend compte de l’exécution des opérations, détermine le résultat de l’exercice et est soumis au vote de l’assemblée avant le 30 juin de l’année suivante. Il est accompagné du compte de gestion du comptable, et l’ensemble est transmis au préfet et à la chambre régionale des comptes.`,
    explanation: `Méthode — Suivre la chronologie : débat d’orientation, vote du budget primitif, exécution et décisions modificatives, budget supplémentaire, compte administratif. Donner les dates, c’est ce qui distingue une réponse précise.

Notions clés — Débat d’orientation budgétaire, budget primitif, sections, décision modificative, budget supplémentaire, compte administratif, compte de gestion.

Repères — Loi ATR du 6 février 1992 (communes de plus de 3 500 habitants) ; CGCT, articles L. 2311-1 et suivants ; vote avant le 15 avril ; compte administratif avant le 30 juin ; instruction M57.

Piège — Ne pas confondre compte administratif (exécution vue par l’ordonnateur, voté par l’assemblée) et compte de gestion (tenu par le comptable, jugé par la chambre régionale des comptes).`,
    example: `Une commune vote son budget primitif le 10 avril, l’ajuste en septembre par une décision modificative pour financer une réparation urgente, puis vote son compte administratif en juin suivant : chaque étape correspond à une autorisation distincte et à un contrôle distinct.`,
  },
];
