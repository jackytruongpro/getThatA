import type { Question } from '../../lib/types';
import { KIT_QRC_SOURCE } from './methode';

export const KIT_FONDAMENTAUX_QUESTIONS: Question[] = [
  {
    id: 'kit-qrc-f01',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Quelles sont les grandes masses des finances publiques françaises et les chiffres à citer en 2026 ?',
    expectedAnswer: `Le périmètre pertinent est celui des administrations publiques (APU) au sens de Maastricht : l’État et ses opérateurs, les collectivités territoriales, les administrations de sécurité sociale et les organismes divers d’administration centrale.

Les masses 2025, dernières données définitives : dépenses publiques 1 714 Md€, soit 57,2 % du PIB ; recettes 1 562 Md€ ; déficit 152,5 Md€, soit 5,1 % du PIB, après 5,8 % en 2024 ; dette publique 3 460,5 Md€, soit 115,7 % du PIB, après 112,6 % ; prélèvements obligatoires 43,6 % du PIB ; charge de la dette 64,7 Md€. Le PIB de référence est de 2 991 Md€.

La répartition du déficit éclaire le débat : administrations centrales 4,3 points de PIB, administrations publiques locales 0,5 point, sécurité sociale 0,2 point. Le déficit est donc d’abord un déficit de l’État.

Pour 2026, la loi de finances initiale visait 5,0 % du PIB ; le programme de stabilité et le projet de loi de finances pour 2027 ont depuis porté la prévision à environ 5,4 %, avec une croissance attendue de 0,5 % et une dette qui atteindrait 119 % du PIB fin 2026. À titre de comparaison, le déficit moyen de la zone euro est de l’ordre de 3 % du PIB.`,
    explanation: `Méthode — Donner les chiffres par couple (dépenses/recettes, déficit/dette) et toujours avec leur année. Un chiffre sans millésime est un chiffre faux.

Notions clés — Administrations publiques, dépenses et recettes publiques, déficit et dette au sens de Maastricht, prélèvements obligatoires, charge de la dette, PIB.

Repères — Insee, comptes des administrations publiques 2025 (mars 2026) ; PIB 2025 de 2 991 Md€ ; déficit 152,5 Md€ ; dette 3 460,5 Md€ ; PO 43,6 % ; dépenses 57,2 % ; intérêts 64,7 Md€.

Piège — Confondre le déficit de l’État (environ 128 Md€ en 2025) et le déficit de l’ensemble des administrations publiques (152,5 Md€). Ne pas citer un chiffre de dette sans préciser qu’il s’agit de la dette brute.`,
    example: `Un correcteur lit « la France a un déficit de 5,1 % et une dette de 115,7 % ». Il sait que le candidat suit l’actualité. S’il lit « la France emprunte 3 460 milliards par an », il comprend que le candidat confond stock et flux, et doute de tout le reste de la copie.`,
  },
  {
    id: 'kit-qrc-f02',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Quels sont les principes budgétaires classiques et comment ont-ils été assouplis ?',
    expectedAnswer: `Quatre principes traditionnels, auxquels la LOLF ajoute la sincérité.

L’annualité : le budget est voté et exécuté pour un an, du 1er janvier au 31 décembre. Elle est assouplie par les lois de programmation pluriannuelles, les reports de crédits, la procédure de fin de gestion et les autorisations d’engagement pluriannuelles.

L’unité : toutes les recettes et dépenses figurent dans un document unique. Elle est tempérée par les budgets annexes, les comptes spéciaux et les opérateurs de l’État.

L’universalité : toutes les recettes financent toutes les dépenses, sans affectation. Les exceptions sont nombreuses : comptes d’affectation spéciale, taxes affectées, budgets annexes.

La spécialité : les crédits sont affectés à une destination précise, ce qui permet au Parlement d’autoriser et de contrôler. Elle est aménagée par la fongibilité asymétrique au sein des programmes.

La sincérité, principe prétorien consacré par la LOLF, exige des prévisions et des comptes fidèles : elle est contrôlée par le Conseil constitutionnel et la certification de la Cour des comptes.

Ces principes ne sont donc pas des dogmes : ils organisent la responsabilité démocratique et s’adaptent à la gestion.`,
    explanation: `Méthode — Un paragraphe par principe, avec sa règle puis son assouplissement. Conclure sur la fonction commune : garantir le consentement à l’impôt et le contrôle parlementaire.

Notions clés — Annualité, unité, universalité, spécialité, sincérité, budget annexe, compte spécial, procédure de fin de gestion, fongibilité asymétrique.

Repères — Article 15 de la Déclaration des droits de l’homme ; article 34 de la Constitution ; LOLF, articles 1er, 6 à 9, 32 ; décret GBCP de 2012.

Piège — Présenter les principes comme absolus : la question porte justement sur leurs assouplissements. Inversement, ne pas conclure que les principes sont dépassés : ils restent la norme, les exceptions sont encadrées.`,
    example: `Le budget de l’État ne comporte pas que le budget général : les budgets annexes (contrôle et exploitation aériens, publications officielles) et les comptes spéciaux (comptes de concours financiers, participations financières) dérogent à l’unité et à l’universalité. Un candidat qui l’ignore ne peut pas expliquer pourquoi le total des crédits dépasse les recettes fiscales.`,
  },
  {
    id: 'kit-qrc-f03',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Quels sont les apports de la LOLF du 1er août 2001 et pourquoi sa mise en œuvre est-elle jugée inachevée ?',
    expectedAnswer: `La LOLF substitue une logique de résultats à une logique de moyens, autour de trois apports.

Une nouvelle architecture : les crédits sont votés par mission, répartis en programmes et actions. Le programme est l’unité de responsabilité et de performance, doté de crédits limitatifs, avec une fongibilité asymétrique : le gestionnaire peut redéployer des crédits entre catégories, sauf au détriment des crédits de personnel.

Une culture de la performance : chaque programme a des objectifs, des indicateurs et des cibles, présentés dans le projet annuel de performances et rendus compte dans le rapport annuel de performances. Le Parlement vote des autorisations et suit des résultats.

Plus de transparence : justification au premier euro, lisibilité des documents, programmation pluriannuelle, certification des comptes de l’État depuis 2006.

La mise en œuvre reste toutefois inachevée : les indicateurs sont nombreux et parfois peu stratégiques, la comptabilité analytique est hétérogène, la fongibilité se heurte aux plafonds d’emplois et aux règles de gestion, et le pilotage par la performance coexiste mal avec la logique de guichet et de norme. La LOLF a changé le langage budgétaire plus que les arbitrages réels.`,
    explanation: `Méthode — Deux temps : les apports (architecture, performance, transparence), puis le bilan critique. La question « pourquoi inachevée » exige une analyse, pas une célébration.

Notions clés — Mission, programme, action, responsable de programme, fongibilité asymétrique, PAP, RAP, objectifs et indicateurs, justification au premier euro, certification.

Repères — Loi organique n° 2001-692 du 1er août 2001 ; première application complète au budget 2006 ; articles 7, 51 et 54 ; décret GBCP n° 2012-1246 du 7 novembre 2012.

Piège — Confondre LOLF et GBCP : la première organise l’autorisation budgétaire et la performance, le second la gestion budgétaire et comptable et le rôle des acteurs.`,
    example: `Dans un programme « enseignement scolaire », le responsable peut transférer des crédits de fonctionnement vers des dépenses d’équipement pédagogique, mais pas réduire les crédits de personnel pour financer autre chose. C’est l’asymétrie : la liberté existe, mais elle ne peut pas remettre en cause la politique de l’emploi public décidée par le Parlement.`,
  },
  {
    id: 'kit-qrc-f04',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Décrivez le cycle d’élaboration et de vote du budget de l’État.',
    expectedAnswer: `Le cycle s’étend sur plus d’un an et associe le Gouvernement, le Parlement et le Conseil constitutionnel.

Au printemps, le Gouvernement transmet à la Commission européenne son programme de stabilité, et le Parlement débat des orientations des finances publiques. À l’été, les conférences budgétaires fixent les plafonds par mission, notifiés par lettres-plafonds ; les ministères préparent leurs projets annuels de performances.

Le projet de loi de finances est adopté en Conseil des ministres et déposé à l’Assemblée nationale au plus tard le premier mardi d’octobre. Le Parlement dispose de 70 jours pour l’examiner : l’Assemblée nationale se prononce d’abord, puis le Sénat. Le vote intervient mission par mission, et le Gouvernement peut engager sa responsabilité sur le texte.

Le Conseil constitutionnel peut être saisi avant promulgation ; la loi doit être promulguée avant le 31 décembre. En cours d’année, des lois de finances rectificatives ajustent l’autorisation.

L’exécution mobilise ordonnateurs et comptables ; la loi de règlement arrête les comptes et la Cour des comptes certifie les comptes de l’État.`,
    explanation: `Méthode — Suivre la chronologie (cadrage, préparation, vote, exécution, contrôle) et donner les délais, qui distinguent une copie précise.

Notions clés — Programme de stabilité, débat d’orientation, conférences budgétaires, lettres-plafonds, PLF, vote par mission, article 49.3, saisine du Conseil constitutionnel, loi de règlement.

Repères — Articles 39, 47 et 47-2 de la Constitution ; LOLF, articles 7 et suivants ; loi de programmation des finances publiques ; certification par la Cour des comptes.

Piège — Dire que le budget est voté en une seule fois : le vote est mission par mission, et l’adoption peut résulter d’un engagement de responsabilité sans vote explicite. Ne pas oublier la loi de règlement.`,
    example: `Concrètement, un crédit demandé par un ministère en septembre peut être refusé en conférence budgétaire, rétabli par un amendement parlementaire en novembre, puis modifié par un décret de transfert en cours d’exécution. Le budget est un processus continu, pas un document figé au 31 décembre.`,
  },
  {
    id: 'kit-qrc-f05',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Distinguez les catégories de lois de finances et précisez la place de la loi de programmation des finances publiques.',
    expectedAnswer: `Trois lois de finances annuelles, définies par la LOLF.

La loi de finances initiale autorise les recettes et les dépenses pour l’année ; elle est adoptée avant le 31 décembre précédent.

Les lois de finances rectificatives modifient en cours d’année les autorisations, en cas de changement de circonstances économiques ou de besoin de crédits.

La loi de règlement constate les résultats de l’exécution, rapproche les autorisations des réalisations et approuve les comptes ; elle est accompagnée du rapport de certification de la Cour des comptes.

À côté, la loi de programmation des finances publiques fixe une trajectoire pluriannuelle : solde structurel, dépense publique, dette, et objectifs par niveau d’administration. Elle n’autorise pas les crédits, mais elle éclaire et contraint le débat budgétaire ; son respect est suivi par le Haut Conseil des finances publiques et la Cour des comptes.

La loi de financement de la sécurité sociale est d’une nature particulière : elle autorise les recettes et fixe les objectifs de dépenses des régimes obligatoires, en application de l’article 47-1 de la Constitution et de la loi organique de 1996.`,
    explanation: `Méthode — Classer par fonction : autoriser (initiale, rectificative), constater (règlement), encadrer dans le temps (programmation), financer la protection sociale (LFSS).

Notions clés — Loi de finances initiale, rectificative, de règlement ; loi de programmation ; LFSS ; solde structurel ; Haut Conseil des finances publiques.

Repères — LOLF, articles 1er, 34 et 46 ; article 47-1 de la Constitution ; loi organique n° 96-646 du 22 juillet 1996 ; article 34 de la Constitution.

Piège — Présenter la loi de programmation comme un budget pluriannuel : elle ne vaut pas autorisation de dépense. Confondre loi de règlement (constat) et certification (opinion de la Cour).`,
    example: `La loi de règlement 2025 ne vote pas de nouveaux crédits : elle constate que le déficit de l’État s’élève à 128,1 Md€, explique l’écart avec la prévision et permet au Parlement de juger l’exécution. C’est le seul moment où le Parlement compare ce qui a été autorisé et ce qui a été dépensé.`,
  },
  {
    id: 'kit-qrc-f06',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment se structurent les recettes de l’État et que représentent les prélèvements obligatoires ?',
    expectedAnswer: `Les recettes de l’État comprennent des recettes fiscales, des recettes non fiscales et des emprunts, qui ne sont pas une recette au sens budgétaire mais une ressource de financement.

Les recettes fiscales reposent surtout sur la TVA, première recette de l’État, l’impôt sur le revenu, l’impôt sur les sociétés, la taxe intérieure de consommation sur les produits énergétiques et les droits de mutation. À elles s’ajoutent des impôts plus spécialisés et une part des taxes affectées.

Les recettes non fiscales proviennent des dividendes et produits du domaine, des amendes, des redevances, des produits des participations et de contributions diverses. Elles sont minoritaires mais sensibles aux cycles et aux décisions de gestion.

Les prélèvements obligatoires — impôts et cotisations sociales effectives — atteignent 43,6 % du PIB en 2025, un niveau élevé en comparaison européenne, qui finance un modèle de protection sociale étendu. Leur poids explique la sensibilité politique de toute hausse et le recours récurrent aux dépenses fiscales, niches dont le coût est chiffré chaque année dans le PLF.

L’emprunt ne finance pas une dépense nouvelle : il couvre le solde, c’est-à-dire l’insuffisance des recettes.`,
    explanation: `Méthode — Distinguer recettes fiscales, non fiscales et financement par l’emprunt, puis donner la structure et le taux de PO. Terminer par le lien avec la dépense.

Notions clés — Recettes fiscales et non fiscales, TVA, IR, IS, TICPE, dépense fiscale, prélèvements obligatoires, taux apparent, assiette.

Repères — 43,6 % du PIB de prélèvements obligatoires en 2025 ; dépenses publiques à 57,2 % du PIB ; projet de loi de finances annuel pour l’évaluation des dépenses fiscales.

Piège — Compter l’emprunt comme une recette : il ne figure pas dans les recettes budgétaires, il finance le déficit. Ne pas confondre taux de PO et taux d’imposition des ménages.`,
    example: `Une baisse de 1 point de TVA coûterait de l’ordre de 12 milliards d’euros par an, soit davantage que le budget annuel de la justice. C’est pourquoi les débats fiscaux se concentrent sur la TVA et les cotisations : ce sont les seules assiettes dont le rendement permet des arbitrages significatifs.`,
  },
  {
    id: 'kit-qrc-f07',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment se structurent les dépenses de l’État et comment sont-elles maîtrisées ?',
    expectedAnswer: `Les dépenses de l’État se lisent selon deux grilles complémentaires.

Par nature : dépenses de personnel, charges de fonctionnement, dépenses d’intervention, investissements, subventions aux opérateurs et charge de la dette. Les dépenses de personnel et les transferts aux collectivités et aux opérateurs constituent l’essentiel des dépenses rigides.

Par destination : la LOLF les présente par mission et programme, ce qui permet de rapprocher chaque crédit d’une politique publique et d’indicateurs de performance.

La maîtrise repose sur plusieurs instruments : la norme de dépense de l’État, fixée en loi de programmation ; les plafonds d’emplois ; les revues de dépenses, qui examinent l’efficacité des politiques et proposent des redéploiements ; la lutte contre les dépenses fiscales ; la programmation pluriannuelle ; et le contrôle de l’exécution par les contrôleurs budgétaires.

Ces instruments ont une limite : une part importante des dépenses est peu compressible à court terme, car elle résulte d’engagements statutaires, contractuels ou sociaux. La maîtrise passe donc davantage par la réforme structurelle et l’efficience que par la coupe uniforme.`,
    explanation: `Méthode — Deux grilles (nature, destination), puis les instruments et leurs limites. La question « comment » appelle des mécanismes, pas un catalogue de missions.

Notions clés — Dépense de personnel, dépense d’intervention, opérateur, norme de dépense, plafond d’emplois, revue de dépenses, dépense fiscale, contrôleur budgétaire.

Repères — LOLF et décret GBCP ; loi de programmation des finances publiques ; rapports de revues de dépenses annexés au PLF ; Cour des comptes.

Piège — Confondre dépense de l’État et dépense publique : la seconde inclut les collectivités et la sécurité sociale et représente 57,2 % du PIB, contre environ un tiers pour l’État seul.`,
    example: `Une revue de dépenses sur les opérateurs de l’État peut conclure que deux agences remplissent des missions proches : la décision de fusionner relève du politique, mais l’économie chiffrée alimente le PLF. C’est le circuit typique de la maîtrise : expertise, arbitrage, traduction budgétaire.`,
  },
  {
    id: 'kit-qrc-f08',
    epreuve: 'epreuve2',
    theme: 'Dette et déficit',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Définissez le déficit, la dette et le solde primaire. Qu’est-ce qu’une trajectoire de dette soutenable ?',
    expectedAnswer: `Le déficit est un flux annuel : l’écart entre les recettes et les dépenses de l’année, financé par l’emprunt. La dette est un stock : l’accumulation des déficits passés, diminuée des remboursements, rapportée au PIB pour être comparable.

Le solde primaire est le solde avant paiement des intérêts. Il mesure l’effort propre des politiques publiques, indépendamment du poids du passé. Un solde primaire négatif signifie que l’État emprunte même pour financer ses dépenses hors intérêts.

La soutenabilité ne se résume pas au niveau de la dette : elle dépend de l’écart entre le taux d’intérêt et la croissance. Si la croissance nominale dépasse le taux moyen de la dette, le ratio se stabilise même avec un déficit primaire ; dans le cas inverse, il faut un excédent primaire pour stabiliser la dette — c’est l’effet boule de neige.

La trajectoire est donc soutenable si le solde primaire requis pour stabiliser puis réduire le ratio est politiquement et économiquement atteignable. En France, la dette atteint 115,7 % du PIB fin 2025 et devrait approcher 119 % fin 2026, avec une charge d’intérêts de 64,7 Md€ en 2025 : la hausse des taux rend la trajectoire plus exigeante.`,
    explanation: `Méthode — Trois définitions, puis une condition mathématique simple, puis l’application à la France. C’est la structure attendue pour tout sujet de soutenabilité.

Notions clés — Flux et stock, solde primaire, charge de la dette, effet boule de neige, croissance nominale, taux apparent, dette brute et nette.

Repères — Déficit 5,1 % du PIB et dette 115,7 % du PIB en 2025 ; charge de la dette 64,7 Md€ ; critères de Maastricht (3 % et 60 %) ; loi de programmation des finances publiques.

Piège — Écrire que la dette augmente du montant du déficit : la variation dépend aussi des remboursements, des reprises de dette, de la trésorerie et du dénominateur PIB.`,
    example: `Si la dette est de 100, la croissance nominale de 3 % et le taux moyen de 3 %, le ratio se stabilise à déficit primaire nul : les intérêts sont payés par la croissance. Si le taux passe à 4 % et la croissance à 1 %, il faut dégager un excédent primaire d’environ 3 points de dette pour stabiliser le ratio. C’est exactement le débat français de 2026.`,
  },
  {
    id: 'kit-qrc-f09',
    epreuve: 'epreuve2',
    theme: 'Dette et déficit',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment l’État finance-t-il sa dette et comment est organisée la gestion de la trésorerie ?',
    expectedAnswer: `L’État se finance sur les marchés financiers, par adjudication, sans intermédiaire bancaire obligatoire.

Deux instruments principaux : les bons du Trésor à taux fixe et à intérêts précomptés, de maturité inférieure ou égale à un an, qui couvrent les besoins de trésorerie ; les obligations assimilables du Trésor, de maturité de 2 à 50 ans, à taux fixe ou indexées sur l’inflation, qui financent la dette longue. S’y ajoutent des émissions en devises et des produits de diversification.

L’Agence France Trésor, créée en 2001 et rattachée à la Direction générale du Trésor, conduit la stratégie : programme de financement annuel, calendrier d’adjudication, choix des maturités, animation du marché secondaire, diversification de la base d’investisseurs. Elle gère aussi la trésorerie de l’État et les dépôts des correspondants.

La stratégie poursuit trois objectifs : minimiser le coût de la dette à moyen terme, sécuriser le financement et lisser l’échéancier, préserver la liquidité et la confiance des investisseurs. La charge de la dette dépend de l’encours, des taux et de l’inflation ; elle atteint 64,7 Md€ en 2025 et sa hausse est le principal risque de la trajectoire.`,
    explanation: `Méthode — Distinguer financement court (trésorerie) et long (dette), nommer l’émetteur et ses objectifs, puis relier à la charge. Les sigles BTF et OAT sont attendus.

Notions clés — Adjudication, BTF, OAT, OAT indexée, programme de financement, encours, échéancier, liquidité, spread, notation souveraine, charge de la dette.

Repères — Agence France Trésor (2001) ; article 34 de la Constitution pour l’autorisation de l’emprunt ; plafond d’émission en loi de finances ; dette au sens de Maastricht.

Piège — Confondre charge de la dette et encours : la charge est le coût annuel des intérêts. Un encours élevé peut rester peu coûteux si les taux sont bas et les maturités longues — mais le refinancement progressive à des taux plus hauts augmente mécaniquement la charge.`,
    example: `Une OAT à 10 ans émise en 2021 à 0,1 % est refinancée en 2031 à 3 % : la même dette coûte trente fois plus cher en intérêts. C’est l’effet de ciseau qui explique la hausse programmée de la charge, indépendamment de tout nouveau déficit.`,
  },
  {
    id: 'kit-qrc-f10',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Quelles règles européennes encadrent les finances publiques françaises depuis la réforme de 2024 ?',
    expectedAnswer: `Le cadre repose sur les critères de Maastricht : déficit public limité à 3 % du PIB et dette à 60 %, ou en diminution suffisante vers ce seuil.

La réforme du pacte de stabilité, entrée en vigueur en 2024, remplace la trajectoire uniforme par des plans budgétaires structurels nationaux de quatre ans, prolongeables à sept ans en contrepartie de réformes et d’investissements. Chaque État présente une trajectoire de dépenses nettes, c’est-à-dire hors intérêts et hors mesures de recettes discrétionnaires, compatible avec la soutenabilité de la dette. La Commission évalue le plan, le Conseil l’approuve, et la surveillance est semestrielle.

Le semestre européen organise le calendrier : programme de stabilité au printemps, recommandations par pays, projet de plan budgétaire à l’automne, examen des projets de loi de finances.

La France fait l’objet d’une procédure de déficit excessif ouverte en 2024, avec une trajectoire d’ajustement structurel annuel. Le respect de ces engagements est intégré à la loi de programmation des finances publiques et évalué par le Haut Conseil des finances publiques.

Ces règles n’ont pas de sanction automatique, mais elles conditionnent la crédibilité et le coût du financement.`,
    explanation: `Méthode — Partir des critères chiffrés, présenter le nouveau cadre (plans nationaux, dépenses nettes), puis la déclinaison française (LPFP, HCFP, PDE).

Notions clés — Critères de Maastricht, pacte de stabilité et de croissance, semestre européen, plan budgétaire structurel, trajectoire de dépenses nettes, procédure de déficit excessif, ajustement structurel.

Repères — Traité sur le fonctionnement de l’Union européenne, article 126 ; règlement (UE) 2024/1263 ; procédure de déficit excessif ouverte pour la France en juillet 2024 ; programme de stabilité 2026.

Piège — Décrire l’ancien cadre (3 % et 60 % avec ajustement de 0,5 point par an) comme s’il était toujours en vigueur : la réforme de 2024 a changé la logique, en passant d’une règle uniforme à une trajectoire négociée par État.`,
    example: `La France doit présenter chaque automne un projet de plan budgétaire cohérent avec sa trajectoire de dépenses nettes. Si le PLF s’en écarte, la Commission peut demander des corrections et le Conseil adopter une recommandation : c’est le lien direct entre le débat budgétaire national et la surveillance européenne.`,
  },
];
