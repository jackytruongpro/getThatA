import type { Question } from '../../lib/types';

const common = {
  epreuve: 'epreuve2',
  type: 'qcm',
  bareme: 1,
  source: 'annales-2026',
} as const;

/**
 * QCM 1 à 20 du sujet officiel 2026 — environnement administratif,
 * économique et financier, puis Union européenne.
 */
export const ANNALES_ENV_QUESTIONS: Question[] = [
  {
    ...common,
    id: 'annale-2026-qcm-01',
    theme: 'Environnement administratif',
    statement: `Q 1 — Quelle est la définition du principe d’universalité budgétaire ?

1. Chaque recette est affectée à une dépense
2. L’autorisation budgétaire donnée à l’exécutif pour collecter les recettes publiques et mettre en œuvre les dépenses n’est valable que pour un an
3. Le budget décrit, pour la durée de l’exercice, l’ensemble des recettes qui financent l’ensemble des dépenses
4. Le budget doit être accompagné de l’ensemble des pièces comptables justificatives`,
    expectedAnswer: `Réponse : 3.

L’universalité signifie que le budget présente l’ensemble des recettes et l’ensemble des dépenses sans affectation préalable : chaque recette finance indistinctement l’ensemble des charges. La proposition 1 décrit au contraire l’affectation, qui est l’exception (comptes d’affectation spéciale, budgets annexes). La proposition 2 définit l’annualité, et la 4 renvoie à la justification des dépenses.`,
    explanation: `Universalité, unité, annualité et spécialité forment les quatre principes budgétaires classiques. L’universalité s’oppose à l’affectation des recettes : une taxe ne finance pas, par principe, une dépense déterminée. Les exceptions sont strictement encadrées par la loi de finances (comptes d’affectation spéciale, budgets annexes, fonds de concours). Piège fréquent : confondre universalité (toutes les recettes pour toutes les dépenses) et unité (un seul document budgétaire).`,
    example: `Une commune voudrait consacrer le produit de sa taxe de séjour exclusivement à l’entretien de son office de tourisme. L’affectation est ici autorisée par la loi, car la taxe de séjour a précisément pour objet de financer les actions touristiques. En revanche, si le conseil municipal décidait d’affecter librement une part de la dotation globale de fonctionnement à la rénovation d’un stade, la délibération serait fragile : les dotations non affectées financent l’ensemble des charges de la commune, et non un équipement désigné. Le débat illustre la différence entre une recette affectée par la loi et une recette libre d’emploi.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-02',
    theme: 'Environnement administratif',
    statement: `Q 2 — Selon l’article 24 de la Constitution, quel est l’un des rôles du Sénat ?

1. Représenter la France auprès des collectivités territoriales étrangères
2. Représenter la position du gouvernement
3. Représenter les collectivités territoriales de la République
4. Représenter les seules collectivités territoriales métropolitaines`,
    expectedAnswer: `Réponse : 3.

L’article 24 de la Constitution dispose que le Sénat assure la représentation des collectivités territoriales de la République. Il ne représente ni le Gouvernement, ni les collectivités étrangères. Sa représentation couvre l’ensemble des collectivités, métropole et outre-mer, et non les seules collectivités métropolitaines.`,
    explanation: `Le Parlement comprend l’Assemblée nationale, élue au suffrage universel direct, et le Sénat, élu au suffrage universel indirect par un collège de grands électeurs. Le Sénat représente les collectivités territoriales et siège en formation de conseil constitutionnel dans certains cas. Il dispose de l’initiative législative et vote les lois, mais ne représente pas la position du Gouvernement : c’est le rôle du Premier ministre et de son administration. Piège : croire que le Sénat représente seulement les communes ou la métropole.`,
    example: `Lors de l’examen d’un projet de loi sur la différenciation territoriale, un sénateur du Lot intervient pour défendre les communes rurales, tandis qu’un sénateur de La Réunion alerte sur les contraintes spécifiques de l’outre-mer. Tous deux siègent au nom des collectivités territoriales de la République, et non en représentation d’un ministère ou d’un État étranger. Leur légitimité repose sur le collège électoral des conseillers municipaux, départementaux et régionaux, ce qui explique la sensibilité du Sénat aux questions de finances locales.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-03',
    theme: 'Environnement administratif',
    statement: `Q 3 — À quelle obligation renvoie l’affirmation suivante : « un agent public doit garder confidentielles les informations personnelles relatives aux usagers dont il a eu connaissance dans l’exercice de ses fonctions. »

1. L’impartialité
2. La neutralité
3. L’obéissance hiérarchique
4. Le secret professionnel`,
    expectedAnswer: `Réponse : 4.

Le secret professionnel interdit à l’agent de divulguer les informations personnelles dont il a connaissance à raison de ses fonctions. L’impartialité impose de traiter de la même manière tous les usagers, la neutralité interdit de faire prévaloir ses opinions, et l’obéissance hiérarchique concerne le respect des instructions légitimes.`,
    explanation: `Le secret professionnel est prévu par l’article 226-13 du code pénal et par les textes propres à chaque administration. Il protège la vie privée des usagers et la confiance dans le service public. Il connaît des exceptions légales, notamment les signalements obligatoires et les échanges d’informations autorisés entre administrations. Piège : le confondre avec la discrétion ou avec le devoir de réserve, qui concernent l’expression publique de l’agent et non la confidentialité des données.`,
    example: `Un agent d’accueil de la DGFiP consulte le dossier fiscal de son voisin pour vérifier s’il a bien déclaré un revenu locatif, puis en parle à des amis. Même si l’agent estime rendre service, la divulgation d’une information personnelle connue dans l’exercice de ses fonctions constitue une violation du secret professionnel, passible de sanctions disciplinaires et pénales. Le dossier ne peut être consulté que pour un motif professionnel, dans le cadre des habilitations, et toute consultation est tracée.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-04',
    theme: 'Environnement administratif',
    statement: `Q 4 — Le Pacte de stabilité et de croissance adopté par l’Union européenne en 1997 prévoit que le déficit public des États membres, dont la France, doit être plafonné à une certaine part du PIB. Quelle est cette part ?

1. 1 %
2. 3 %
3. 5 %
4. 10 %`,
    expectedAnswer: `Réponse : 2.

Le pacte de stabilité et de croissance reprend le critère de Maastricht : le déficit public ne doit pas dépasser 3 % du PIB. Le seuil de 60 % du PIB concerne la dette publique. Ces deux références restent la base de la surveillance budgétaire européenne, même si le cadre a été réformé en 2024.`,
    explanation: `Les critères de convergence de Maastricht (1992) fixent un déficit public inférieur à 3 % du PIB et une dette publique inférieure à 60 % du PIB. Le pacte de stabilité et de croissance de 1997 les prolonge par une surveillance multilatérale et une procédure pour déficit excessif. La réforme de 2024 conserve ces seuils mais introduit des trajectoires de dépense nette négociées. Piège : inverser les deux chiffres, 3 % pour la dette et 60 % pour le déficit.`,
    example: `En 2024, la France présente un déficit public d’environ 5,8 % du PIB et une dette d’environ 113 % du PIB. Les deux seuils sont donc dépassés, mais c’est le déficit qui déclenche la procédure pour déficit excessif ouverte par la Commission européenne. Le Gouvernement doit présenter une trajectoire de redressement crédible, suivie par le Conseil de l’Union européenne. Le cas montre qu’un seuil de 3 % n’est pas une simple référence statistique : il conditionne la crédibilité budgétaire du pays.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-05',
    theme: 'Environnement administratif',
    statement: `Q 5 — Qu’est-ce que la fongibilité asymétrique définie par la loi organique relative aux lois de finances (LOLF) ?

1. En cas d’insuffisance de crédits pour rémunérer les agents publics, des crédits inutilisés d’autres programmes peuvent être transférés sur les dépenses de personnel
2. La fongibilité asymétrique est interdite depuis l’adoption de la loi organique relative aux lois de finances (LOLF)
3. Les crédits de personnel peuvent être utilisés pour d’autres natures de dépenses
4. Les crédits votés sur un programme peuvent être utilisés sur tout autre programme en cas d’insuffisance de crédit justifiée auprès du Parlement`,
    expectedAnswer: `Réponse : 3.

La fongibilité asymétrique, prévue à l’article 51 de la LOLF, permet au responsable de programme de redéployer des crédits de personnel vers d’autres catégories de dépenses, mais interdit l’opération inverse : des crédits d’autres natures ne peuvent pas financer des dépenses de personnel. L’asymétrie protège la maîtrise de la masse salariale et le plafond d’emplois.`,
    explanation: `La LOLF donne au responsable de programme une marge de gestion, mais elle encadre strictement les dépenses de personnel : les crédits de personnel sont limitatifs et ne peuvent pas être abondés par redéploiement interne. En revanche, des économies sur la masse salariale peuvent financer d’autres dépenses du programme. Piège : présenter la fongibilité comme totale, y compris entre programmes, alors qu’elle s’exerce en principe à l’intérieur d’un programme et dans le respect des plafonds.`,
    example: `Le responsable d’un programme de l’administration territoriale de l’État constate que les dépenses de personnel sont inférieures aux prévisions, grâce à des recrutements décalés. Il utilise cette économie pour financer des dépenses de fonctionnement informatique et des loyers. L’opération est possible, car elle va du personnel vers d’autres natures de dépenses. En revanche, s’il manquait des crédits pour payer les salaires, il ne pourrait pas prélever les crédits de communication du programme pour les affecter au personnel : il devrait solliciter un transfert entre programmes ou un abondement en loi de finances rectificative.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-06',
    theme: 'Environnement administratif',
    statement: `Q 6 — Quels sont les quatre principes fondamentaux de la République française ?

1. Démocratie, liberté, laïcité, fraternité
2. Indivisibilité, laïcité, démocratie, social
3. Indivisibilité, laïcité, liberté, tolérance
4. Liberté, égalité, fraternité, laïcité`,
    expectedAnswer: `Réponse : 2.

L’article 1er de la Constitution dispose que la France est une République indivisible, laïque, démocratique et sociale. Ces quatre qualificatifs sont les principes fondamentaux de la République. « Liberté, égalité, fraternité » est la devise de la République, et non la liste des quatre principes de l’article 1er.`,
    explanation: `Il faut distinguer la devise républicaine (liberté, égalité, fraternité), les principes de l’article 1er (indivisibilité, laïcité, caractère démocratique et social) et les principes de la République figurant dans d’autres textes, comme la libre administration des collectivités. La laïcité figure dans les deux listes, ce qui explique l’attrait des propositions 1 et 4. Piège : répondre avec la devise parce qu’elle est plus connue.`,
    example: `Lors d’un débat sur l’ouverture d’un lieu de culte dans une commune, le maire rappelle que la République est laïque : la collectivité ne subventionne pas les cultes et garantit la liberté de conscience, mais elle ne peut pas favoriser une religion. Le préfet vérifie que la délibération respecte ce principe. Le cas mobilise l’article 1er de la Constitution, et non la seule devise républicaine : la laïcité est une règle juridique d’organisation du service public, pas un simple slogan.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-07',
    theme: 'Environnement administratif',
    statement: `Q 7 — Le budget de l’État est structuré en trois niveaux. À quoi correspondent les missions ?

1. À la destination des crédits
2. Au budget accordé à chaque ministère
3. Au cadre de mise en œuvre des dépenses d’investissement de l’État
4. Aux grandes politiques de l’État`,
    expectedAnswer: `Réponse : 4.

Les missions regroupent les programmes autour d’une grande politique publique. Elles sont l’unité de vote du Parlement. Le programme est l’unité de responsabilité et de performance, et l’action le niveau de présentation détaillée. Les missions ne correspondent donc ni à un ministère ni à la seule destination des crédits.`,
    explanation: `La architecture budgétaire de la LOLF comprend la mission, le programme et l’action. Une mission peut rassembler plusieurs ministères (par exemple « Sécurité » avec la police et la gendarmerie), et un ministère peut intervenir dans plusieurs missions. Le vote par mission permet au Parlement de débattre de politiques publiques plutôt que de lignes de dépenses. Piège : assimiler mission et ministère, alors que le découpage est fonctionnel et non organique.`,
    example: `La mission « Enseignement scolaire » regroupe les programmes du premier et du second degré, la vie de l’élève et l’enseignement privé sous contrat. Elle est portée principalement par le ministère de l’Éducation nationale, mais son périmètre ne se confond pas avec l’organigramme du ministère. Lors du vote, les députés examinent les crédits mission par mission, puis les programmes et les actions. Le cas illustre le passage d’une logique de moyens à une logique de politique publique.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-08',
    theme: 'Environnement administratif',
    statement: `Q 8 — Quelle est la durée du mandat d’un maire ?

1. 4 ans
2. 5 ans
3. 6 ans
4. 7 ans`,
    expectedAnswer: `Réponse : 3.

Le conseil municipal est élu pour six ans et le maire est élu par le conseil municipal au début de chaque mandat. La durée du mandat municipal est donc de six ans, comme celle des conseillers départementaux et régionaux.`,
    explanation: `Les élections municipales ont lieu tous les six ans, en principe au mois de mars. Le maire n’est pas élu au suffrage universel direct : il est désigné par le conseil municipal, qui élit également ses adjoints. Le mandat est renouvelable sans limitation. Piège : confondre avec le mandat présidentiel (cinq ans) ou avec le Sénat, renouvelé par moitié tous les trois ans.`,
    example: `Élu en mars 2020, un maire de 8 000 habitants arrive au terme de son mandat en mars 2026. Il décide de se représenter avec une partie de son équipe. Entre-temps, le conseil municipal a voté cinq budgets, modifié le plan local d’urbanisme et recruté un directeur des services. La durée de six ans donne de la visibilité aux projets, mais elle oblige aussi à anticiper les échéances électorales dans la programmation budgétaire et les marchés publics.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-09',
    theme: 'Environnement administratif',
    statement: `Q 9 — La libre administration des collectivités territoriales est :

1. Un principe constitutionnel
2. Un principe jurisprudentiel
3. Un principe législatif
4. Un principe réglementaire`,
    expectedAnswer: `Réponse : 1.

La libre administration des collectivités territoriales est un principe constitutionnel, consacré par l’article 72 de la Constitution. Le législateur en fixe les conditions d’exercice, mais il ne peut pas la supprimer ni la réduire au point de la priver d’effectivité.`,
    explanation: `L’article 72 de la Constitution pose le principe de libre administration, complété par l’autonomie financière de l’article 72-2 et par le principe de subsidiarité. Le Conseil constitutionnel contrôle que le législateur ne méconnaît pas ces garanties. La libre administration n’est pas l’indépendance : l’État exerce un contrôle de légalité et fixe les règles d’encadrement. Piège : la qualifier de simple principe législatif, alors qu’elle a valeur constitutionnelle.`,
    example: `Une loi prévoit qu’un préfet peut se substituer au maire pour inscrire d’office une dépense au budget communal. Saisi, le Conseil constitutionnel examine si la mesure respecte la libre administration : une tutelle budgétaire générale serait contraire à l’article 72, sauf mécanisme strictement encadré de redressement. Le cas montre que la libre administration protège la capacité de décision locale, tout en laissant au législateur le soin d’organiser les contrôles.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-10',
    theme: 'Environnement administratif',
    statement: `Q 10 — À l’été 2023, la dette publique de la France a dépassé les 3 000 milliards d’euros. À quoi correspond cette dette ?

1. Il s’agit de l’ensemble des emprunts publics contractés par les collectivités territoriales
2. Il s’agit de l’ensemble des emprunts publics contractés par l’État
3. Il s’agit de l’ensemble des emprunts publics contractés par l’État, la Sécurité sociale, les organismes divers d’administration centrale (ODAC) et les collectivités territoriales
4. Il s’agit du solde annuel négatif du budget des administrations publiques`,
    expectedAnswer: `Réponse : 3.

La dette publique au sens de Maastricht est la dette brute consolidée de l’ensemble des administrations publiques : État, organismes de sécurité sociale, organismes divers d’administration centrale et collectivités territoriales. Elle ne se limite donc ni à l’État ni aux collectivités, et elle ne se confond pas avec le déficit annuel.`,
    explanation: `La dette est un stock, le déficit un flux annuel. Le périmètre de Maastricht inclut les administrations publiques au sens de la comptabilité nationale (S13), après consolidation des dettes croisées. Les chiffres publiés par l’INSEE permettent de suivre le ratio dette/PIB. Piège : additionner seulement la dette de l’État et celle des collectivités, en oubliant la Sécurité sociale et les ODAC, ou confondre dette et déficit.`,
    example: `Fin 2024, l’INSEE estime la dette publique française à environ 3 300 milliards d’euros, soit près de 113 % du PIB. Ce total comprend la dette de l’État, celle des organismes de sécurité sociale, celle des ODAC et celle des collectivités territoriales. Une commune qui emprunte 5 millions d’euros pour construire une école alimente donc la dette publique, même si sa situation est saine. Le chiffre national ne dit rien, à lui seul, de la répartition ni de la soutenabilité de chaque sous-ensemble.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-11',
    theme: 'Union européenne',
    statement: `Q 11 — Sur quelles libertés repose le marché unique européen ?

1. Liberté d’expression, liberté de religion, liberté de vivre à l’abri du besoin et de la peur
2. Liberté d’opinion, liberté d’expression, liberté de réunion, liberté de culte, liberté syndicale
3. Liberté, égalité, fraternité
4. Libre circulation des biens, des personnes, des services et des capitaux`,
    expectedAnswer: `Réponse : 4.

Le marché unique repose sur les quatre libertés de circulation : biens, personnes, services et capitaux. Les autres propositions renvoient à des libertés publiques ou à la devise républicaine française, sans lien avec l’architecture du marché intérieur.`,
    explanation: `Les quatre libertés sont au cœur du traité sur le fonctionnement de l’Union européenne : marchandises (art. 28 et suivants), personnes (art. 45 et suivants), services (art. 56 et suivants) et capitaux (art. 63 et suivants). Elles s’accompagnent de règles de concurrence, de normes communes et de la reconnaissance mutuelle. Piège : ajouter la libre circulation des travailleurs comme une cinquième liberté, alors qu’elle est incluse dans la libre circulation des personnes.`,
    example: `Une entreprise espagnole de travaux publics répond à un marché lancé par une communauté de communes française. Elle peut y soumissionner sans être installée en France, car la libre prestation de services s’applique. Ses salariés détachés bénéficient de la libre circulation des travailleurs, mais doivent respecter le socle de droits du pays d’accueil. Le chantier mobilise donc trois libertés à la fois : services, personnes et capitaux, pour le paiement et les garanties financières.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-12',
    theme: 'Union européenne',
    statement: `Q 12 — Quel est le rôle du Parlement européen dans l’adoption du budget à long terme (ou cadre financier pluriannuel) de l’Union européenne ?

1. Le Parlement doit approuver le budget
2. Le Parlement fait la première proposition sur le montant du budget
3. Le Parlement n’a qu’un rôle consultatif
4. Le Parlement n’a pas de rôle budgétaire`,
    expectedAnswer: `Réponse : 1.

Le cadre financier pluriannuel est adopté par le Conseil à l’unanimité après approbation du Parlement européen. Le Parlement doit donc donner son accord ; il ne se contente pas d’un avis consultatif et ne fait pas la première proposition, qui relève de la Commission.`,
    explanation: `Le CFP fixe les plafonds d’engagement et de paiement par rubrique pour sept ans. La procédure associe la Commission (proposition), le Conseil (adoption à l’unanimité) et le Parlement (approbation). Le Parlement exerce ensuite son rôle budgétaire annuel et donne décharge à la Commission. Piège : transposer la logique nationale où le Parlement vote le budget, alors que le CFP relève d’une procédure spécifique d’approbation.`,
    example: `En 2020, le Parlement européen approuve le cadre financier pluriannuel 2021-2027 et l’instrument NextGenerationEU, après de longues négociations avec le Conseil. Sans cet accord, les plafonds pluriannuels n’auraient pas pu entrer en vigueur et les programmes comme Erasmus+ ou la politique de cohésion auraient été bloqués. Le Parlement a obtenu en contrepartie un contrôle renforcé sur les fonds et de nouvelles ressources propres.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-13',
    theme: 'Union européenne',
    statement: `Q 13 — Quel État membre est le plus grand contributeur au budget de l’Union européenne ?

1. L’Allemagne
2. L’Espagne
3. La France
4. L’Italie`,
    expectedAnswer: `Réponse : 1.

L’Allemagne est le premier contributeur net au budget de l’Union européenne, devant la France. Sa contribution s’explique par le poids de sa richesse nationale dans la ressource fondée sur le revenu national brut et par les rabais historiques dont bénéficient certains États.`,
    explanation: `Les ressources propres de l’Union reposent notamment sur les droits de douane, la ressource TVA et la ressource RNB, qui équilibre le budget. La contribution de chaque État dépend donc largement de son poids économique. Le débat sur les « contributeurs nets » tient compte à la fois des versements et des dépenses reçues. Piège : confondre premier contributeur et premier bénéficiaire, ou se fier au seul montant des droits de douane.`,
    example: `Dans le budget 2021-2027, l’Allemagne contribue pour environ un cinquième des ressources, devant la France. Pourtant, un Land peut recevoir des fonds de cohésion ou agricoles qui réduisent sa contribution nette. La France, de son côté, bénéficie fortement de la politique agricole commune. Le classement des contributeurs bruts ne suffit donc pas à décrire les avantages que chaque État retire de l’Union.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-14',
    theme: 'Union européenne',
    statement: `Q 14 — Parmi les critères ci-dessous, lequel est une condition d’adhésion à l’Union européenne ?

1. Adhérer à la zone euro
2. Avoir une dette publique inférieure à 60 % du PIB
3. Être une République
4. Respecter certains droits fondamentaux tels que la démocratie ou encore la protection des minorités`,
    expectedAnswer: `Réponse : 4.

Les critères de Copenhague, définis en 1993, exigent notamment une démocratie stable, un État de droit, le respect des droits de l’homme et la protection des minorités, ainsi qu’une économie de marché viable et la capacité à assumer les obligations de l’Union. L’adhésion à la zone euro et le seuil de 60 % de dette ne sont pas des conditions préalables à l’entrée.`,
    explanation: `L’adhésion suppose l’accord unanime des États membres et la ratification du traité d’adhésion. Les critères politiques de Copenhague sont évalués par la Commission, qui publie des rapports annuels. Les critères économiques portent sur l’économie de marché et la capacité à faire face à la concurrence. La forme républicaine n’est pas exigée : plusieurs monarchies sont membres. Piège : confondre les critères d’adhésion avec les critères de convergence pour l’euro.`,
    example: `Un pays candidat des Balkans occidentaux engage des réformes judiciaires, adopte une loi sur la protection des minorités et lutte contre la corruption. La Commission évalue ces progrès dans son rapport annuel avant d’ouvrir de nouveaux chapitres de négociation. La dette publique du pays, supérieure à 60 % du PIB, ne bloque pas l’adhésion : elle sera examinée plus tard, dans le cadre de la préparation à l’euro. Le cas montre la hiérarchie entre critères politiques et critères de convergence.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-15',
    theme: 'Union européenne',
    statement: `Q 15 — En quelle année a été signé le Traité de Lisbonne ?

1. 1957
2. 1992
3. 2001
4. 2007`,
    expectedAnswer: `Réponse : 4.

Le traité de Lisbonne a été signé le 13 décembre 2007 et est entré en vigueur le 1er décembre 2009. Il modifie les traités existants sans les remplacer. 1957 correspond au traité de Rome, 1992 au traité de Maastricht et 2001 au traité de Nice.`,
    explanation: `Le traité de Lisbonne réforme le fonctionnement de l’Union après l’échec du projet de Constitution européenne. Il crée la présidence stable du Conseil européen, renforce le rôle du Parlement européen, introduit l’initiative citoyenne et la charte des droits fondamentaux. Piège : confondre la signature (2007) et l’entrée en vigueur (2009), ou l’assimiler à une constitution.`,
    example: `En 2012, une initiative citoyenne européenne recueille le million de signatures requis pour demander à la Commission de légiférer sur l’accès à l’eau. Cet instrument n’existe que depuis le traité de Lisbonne. De même, la création du poste de haut représentant de l’Union pour les affaires étrangères découle de ce traité. Ces innovations montrent que Lisbonne n’a pas seulement modifié des articles : elle a transformé l’équilibre institutionnel de l’Union.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-16',
    theme: 'Union européenne',
    statement: `Q 16 — Quelle est la portée des règlements de l'Union européenne ?

1. Ils nécessitent une transposition en droit national
2. Ils s'appliquent uniquement aux États membres qui les acceptent
3. Ils sont directement applicables dans tous les États membres
4. Ils sont uniquement des recommandations`,
    expectedAnswer: `Réponse : 3.

Le règlement est directement applicable dans tous les États membres : il ne nécessite aucune transposition et prime sur le droit national contraire. La directive, en revanche, fixe des objectifs et doit être transposée par chaque État. Les recommandations n’ont pas de force obligatoire.`,
    explanation: `L’article 288 du traité sur le fonctionnement de l’Union européenne distingue le règlement, la directive, la décision, les recommandations et les avis. Le règlement a une portée générale et est obligatoire dans tous ses éléments ; il est invocable devant les juridictions nationales. La directive lie l’État quant au résultat à atteindre. Piège : croire que tout texte européen doit être transposé, ou que les règlements ne s’appliquent qu’aux États qui les votent.`,
    example: `Le règlement général sur la protection des données (RGPD) est un règlement : il s’applique directement en France depuis le 25 mai 2018, sans loi de transposition. Les administrations et les entreprises peuvent s’en prévaloir devant le juge. À l’inverse, la directive sur la protection des lanceurs d’alerte a dû être transposée par une loi française. Le cas illustre la différence pratique entre applicabilité directe et obligation de transposition.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-17',
    theme: 'Union européenne',
    statement: `Q 17 — Quelle mesure fiscale de l’Organisation de coopération et de développement économique (OCDE) est entrée en vigueur dans l’Union européenne en 2024 afin de lutter contre l’évasion fiscale ?

1. La mise en place d’un impôt minimum de 15 % sur les multinationales
2. La suppression des paradis fiscaux en Europe
3. La taxe numérique européenne
4. Le renforcement de la TVA intracommunautaire`,
    expectedAnswer: `Réponse : 1.

L’impôt minimum mondial de 15 % sur les bénéfices des multinationales, dit pilier 2 de l’accord OCDE de 2021, a été transposé dans l’Union par la directive (UE) 2022/2523. Il s’applique aux groupes réalisant au moins 750 millions d’euros de chiffre d’affaires, à compter de 2024.`,
    explanation: `Le pilier 2 garantit qu’un grand groupe paie au moins 15 % d’impôt sur ses bénéfices dans chaque juridiction où il opère, grâce à un impôt complémentaire. Il ne supprime pas les paradis fiscaux et ne se confond ni avec la taxe numérique, ni avec les règles de TVA. Piège : attribuer la mesure à l’Union européenne alors qu’elle résulte d’un accord OCDE, transposé par une directive.`,
    example: `Un groupe français réalise des bénéfices dans un pays où le taux effectif n’est que de 5 %. Avec le pilier 2, la France peut percevoir un impôt complémentaire pour ramener la taxation de ces bénéfices à 15 %. Le groupe doit déclarer, pays par pays, ses bénéfices et ses impôts afin de calculer l’écart. Le dispositif modifie les stratégies d’implantation des multinationales, sans pour autant harmoniser les taux nationaux d’impôt sur les sociétés.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-18',
    theme: 'Union européenne',
    statement: `Q 18 — Quel État membre préside le Conseil de l’Union européenne depuis le 1er juillet 2025 ?

1. Allemagne
2. Belgique
3. Danemark
4. Pologne`,
    expectedAnswer: `Réponse : 3.

La présidence du Conseil de l’Union européenne est exercée par rotation tous les six mois. Après la Pologne au premier semestre 2025, le Danemark assure la présidence du 1er juillet au 31 décembre 2025. L’Allemagne et la Belgique ont exercé cette présidence antérieurement.`,
    explanation: `Les États membres exercent la présidence du Conseil par groupes de trois, appelés « trio », qui définissent un programme commun sur dix-huit mois. La présidence organise les réunions, fixe les priorités et représente le Conseil. Elle ne se confond pas avec la présidence de la Commission ou du Conseil européen, qui sont des fonctions stables. Piège : confondre Conseil de l’Union européenne et Conseil européen.`,
    example: `Pendant sa présidence, le Danemark organise les réunions des ministres des finances et conduit les négociations sur les textes en cours, notamment la coordination budgétaire. Il doit trouver des compromis entre les États membres, sans pouvoir imposer sa position. Un journaliste qui parle de « présidence danoise de l’Europe » devrait préciser qu’il s’agit du Conseil de l’Union européenne, et non du Conseil européen, présidé par un président élu pour deux ans et demi.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-19',
    theme: 'Union européenne',
    statement: `Q 19 — Quelle institution veille à la bonne application de la législation de l’Union européenne par tous les États membres ?

1. La Commission européenne
2. Le Conseil de l’Europe
3. La Cour de justice de l’Union européenne
4. La Cour européenne des droits de l’homme`,
    expectedAnswer: `Réponse : 1.

La Commission européenne est la gardienne des traités : elle surveille l’application du droit de l’Union, ouvre les procédures d’infraction et peut saisir la Cour de justice. La Cour de justice interprète et sanctionne, mais elle ne pilote pas la surveillance au quotidien. Le Conseil de l’Europe et la Cour européenne des droits de l’homme ne sont pas des institutions de l’Union.`,
    explanation: `La procédure d’infraction comporte une phase précontentieuse (lettre de mise en demeure, avis motivé) puis, si nécessaire, un recours devant la Cour de justice de l’Union européenne. La Commission agit d’office ou sur plainte. Il faut distinguer le Conseil de l’Europe, organisation internationale créée en 1949, et le Conseil de l’Union européenne, institution de l’UE. Piège : attribuer la surveillance à la Cour de justice plutôt qu’à la Commission.`,
    example: `La Commission constate qu’un État membre n’a pas transposé une directive sur la qualité des eaux. Elle adresse une lettre de mise en demeure, puis un avis motivé. Faute de réaction, elle saisit la Cour de justice, qui peut prononcer une amende forfaitaire et des astreintes. Le cas montre la chaîne complète : la Commission surveille et poursuit, la Cour juge et sanctionne. Les particuliers peuvent aussi signaler une violation à la Commission.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-20',
    theme: 'Union européenne',
    statement: `Q 20 — Qui a été élu(e) Président(e) du Parlement européen en janvier 2022 et réélu(e) en juillet 2024 ?

1. Nicole FONTAINE
2. Roberta METSOLA
3. David SASSOLI
4. Martin SCHULZ`,
    expectedAnswer: `Réponse : 2.

Roberta Metsola, eurodéputée maltaise, a été élue présidente du Parlement européen en janvier 2022 après la disparition de David Sassoli, puis réélue en juillet 2024 pour la nouvelle législature. Nicole Fontaine et Martin Schulz ont exercé cette fonction avant elle.`,
    explanation: `Le président du Parlement européen est élu par les députés pour deux ans et demi, renouvelable. Il dirige les débats, représente l’institution et veille au respect du règlement intérieur. Il ne faut pas le confondre avec le président du Conseil européen ni avec le président de la Commission européenne. Piège : attribuer la présidence à David Sassoli pour 2022, alors qu’il est décédé en janvier 2022.`,
    example: `En juillet 2024, après les élections européennes, les députés réunis à Strasbourg réélisent Roberta Metsola à la présidence de l’hémicycle. Elle conduit ensuite les débats sur la composition de la Commission et le programme de la nouvelle législature. Cette élection est un indicateur des équilibres politiques entre groupes parlementaires : la présidence n’est pas nommée par les États, mais choisie par les élus.`,
  },
];
