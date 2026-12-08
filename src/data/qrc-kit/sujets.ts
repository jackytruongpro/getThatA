import type { Question } from '../../lib/types';
import { KIT_QRC_SOURCE } from './methode';

export const KIT_SUJETS_QUESTIONS: Question[] = [
  {
    id: 'kit-qrc-s01',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Le budget de l’État est-il un acte politique ou un acte juridique ? (20 lignes)',
    expectedAnswer: `Le budget est les deux à la fois, et c’est cette dualité qui structure la matière.

Il est un acte politique par son origine et son objet : il traduit les choix du Gouvernement, arbitre entre missions, porte un projet de société et engage la responsabilité de l’exécutif devant le Parlement. Le vote du budget est le moment où la majorité teste sa cohésion, et l’article 49.3 y est régulièrement utilisé.

Il est un acte juridique par sa forme et ses effets : c’est une loi, adoptée selon la procédure de l’article 47 de la Constitution, qui autorise les recettes et les dépenses et les rend opposables. Les crédits sont limitatifs, leur dépassement engage la responsabilité de l’ordonnateur, et le juge constitutionnel contrôle la sincérité et la régularité de la procédure.

La LOLF renforce cette dualité : en passant des moyens aux résultats, elle politise le débat — on vote des politiques publiques — tout en juridicisant la gestion — programmes, indicateurs, responsabilité des gestionnaires.

Au total, le budget est un acte politique dans sa formation et un acte juridique dans ses effets ; réduire l’un à l’autre fait perdre la spécificité des finances publiques.`,
    explanation: `Méthode — Plan en deux temps puis dépassement : politique (origine, arbitrage, responsabilité), juridique (loi, autorisation, contrôle), puis synthèse par la LOLF.

Notions clés — Autorisation parlementaire, crédits limitatifs, article 49.3, article 47, sincérité, loi de finances, responsabilité de l’ordonnateur.

Repères — Articles 34 et 47 de la Constitution ; LOLF, article 1er ; jurisprudence du Conseil constitutionnel sur les lois de finances.

Piège — Choisir un camp et nier l’autre. La question « ou » appelle une réponse dialectique, pas une exclusion.`,
    example: `Le même texte contient une mesure politique — la création d’une taxe sur les hauts revenus — et une norme juridique — l’ouverture d’un crédit de 200 millions en autorisations d’engagement. Le premier aspect se discute au Parlement, le second s’impose à l’administration sous peine de gestion de fait.`,
  },
  {
    id: 'kit-qrc-s02',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Le principe d’annualité budgétaire est-il encore pertinent ? (20 lignes)',
    expectedAnswer: `Le principe reste la règle, mais il est largement aménagé.

Sa justification démocratique demeure : le consentement à l’impôt et le contrôle de la dépense supposent un rendez-vous annuel entre le Gouvernement et le Parlement. L’annualité garantit que chaque génération d’élus autorise les prélèvements et les dépenses de l’année.

Elle est toutefois contredite par la réalité des politiques publiques, qui s’inscrivent dans la durée. Trois aménagements majeurs la tempèrent. Les autorisations d’engagement permettent d’engager juridiquement une dépense pluriannuelle, les crédits de paiement n’étant votés qu’à mesure. Les lois de programmation fixent des trajectoires de plusieurs années. Les reports de crédits et la procédure de fin de gestion permettent d’ajuster l’exécution.

S’y ajoutent les budgets de programmes pluriannuels, les contrats de performance et la programmation des investissements, qui lissent l’annualité sans la supprimer.

L’annualité demeure donc le principe, mais elle est devenue un cadre de contrôle plutôt qu’un instrument de gestion : elle sert à rendre des comptes chaque année sur une action qui, elle, se déploie sur plusieurs exercices.`,
    explanation: `Méthode — Défendre la pertinence (légitimité démocratique), puis montrer les tempéraments (autorisations d’engagement, programmation, reports), puis reformuler le principe.

Notions clés — Annualité, autorisation d’engagement, crédit de paiement, loi de programmation, report de crédits, fin de gestion, pluriannualité.

Repères — LOLF, articles 1er, 8 et 15 ; loi de programmation des finances publiques ; décret GBCP pour les reports.

Piège — Conclure que le principe est mort : il reste la norme constitutionnelle et budgétaire. Le sujet porte sur sa pertinence, pas sur sa suppression.`,
    example: `Un contrat de partenariat signé pour vingt ans engage l’État dès la première année, mais les crédits de paiement sont votés chaque année. L’annualité n’empêche donc pas l’engagement long : elle oblige à en rendre compte annuellement, ce qui est précisément sa fonction.`,
  },
  {
    id: 'kit-qrc-s03',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'La LOLF a-t-elle réellement transformé la gestion publique ? (20 lignes)',
    expectedAnswer: `La LOLF a transformé le cadre formel ; elle a moins transformé les comportements.

Ce qu’elle a changé : l’architecture (missions, programmes, actions), la logique d’autorisation (crédits limitatifs par programme), la responsabilité (responsables de programme), la performance (objectifs, indicateurs, PAP et RAP), la transparence (justification au premier euro) et la comptabilité (certification des comptes).

Ce qu’elle n’a pas changé : les arbitrages restent largement déterminés par les plafonds d’emplois, les normes statutaires et les engagements pluriannuels ; la comptabilité analytique reste hétérogène ; les indicateurs sont nombreux et parfois peu stratégiques ; et la culture de la conformité l’emporte souvent sur la culture du résultat.

Trois raisons expliquent cet écart. La LOLF n’a pas modifié les règles de la gestion des ressources humaines, qui restent centralisées. Elle a coexisté avec une logique de maîtrise des dépenses fondée sur la norme, non sur l’évaluation. Enfin, le Parlement utilise peu les indicateurs de performance dans le débat budgétaire.

La LOLF a donc réussi sa révolution documentaire et institutionnelle ; sa révolution managériale reste inachevée, faute d’avoir touché aux leviers de gestion et à la culture administrative.`,
    explanation: `Méthode — Bilan en deux colonnes (acquis formels, limites réelles), puis explication des causes. La question « réellement » exige un jugement.

Notions clés — Mission, programme, action, responsable de programme, PAP, RAP, indicateurs, justification au premier euro, fongibilité asymétrique.

Repères — LOLF n° 2001-692 du 1er août 2001 ; application au budget 2006 ; rapports de la Cour des comptes sur la mise en œuvre de la LOLF.

Piège — Répondre par la seule énumération des apports : la question porte sur l’effectivité, donc sur les limites et les causes.`,
    example: `Un responsable de programme dispose en théorie d’une fongibilité pour réaffecter des crédits. En pratique, il ne peut pas toucher aux crédits de personnel ni aux emplois, qui représentent souvent plus de la moitié de son budget. Sa marge réelle porte donc sur une fraction seulement des crédits, ce qui limite la portée du dispositif.`,
  },
  {
    id: 'kit-qrc-s04',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment l’État peut-il maîtriser durablement la dépense publique ? (20 lignes)',
    expectedAnswer: `La maîtrise durable combine quatre leviers, à ne pas confondre avec la seule réduction des crédits.

Le levier de la norme : fixer une trajectoire de dépenses nettes en loi de programmation, la respecter en exécution et sanctionner les écarts. C’est la logique retenue par le cadre européen réformé en 2024.

Le levier de l’efficience : revues de dépenses, évaluation des politiques publiques, mutualisation des fonctions support, dématérialisation, réduction du nombre d’opérateurs et de guichets. Il s’agit de produire le même service à moindre coût.

Le levier structurel : réformer les dispositifs qui alimentent la dépense — retraites, assurance maladie, aides aux entreprises, niches fiscales —, car la dépense publique est d’abord la traduction d’engagements et de droits.

Le levier des recettes : élargir l’assiette, lutter contre la fraude et les niches inefficientes, plutôt que d’augmenter les taux, qui pèsent sur la compétitivité.

Ces leviers se heurtent à trois contraintes : la rigidité des dépenses, l’acceptabilité sociale et le calendrier politique. Une maîtrise durable suppose donc de choisir explicitement ce que l’on cesse de financer, et de rendre ce choix visible — c’est précisément ce que permettent les revues de dépenses et le débat parlementaire.`,
    explanation: `Méthode — Quatre leviers (norme, efficience, structure, recettes) et trois contraintes, puis une condition politique. Le sujet demande des moyens, pas un catalogue de économies.

Notions clés — Norme de dépense, revue de dépenses, dépense nette, efficience, dépense fiscale, opérateur, trajectoire.

Repères — Loi de programmation des finances publiques ; rapport de revues de dépenses annexé au PLF ; règlement (UE) 2024/1263 ; Cour des comptes.

Piège — Répondre « baisser les dépenses » sans dire lesquelles ni comment : la question est précisément celle de la sélectivité et de la faisabilité.`,
    example: `Une revue de dépenses sur les aides aux entreprises identifie 80 dispositifs, dont plusieurs poursuivent le même objectif. En fusionner la moitié permet d’économiser sans supprimer l’aide : c’est de l’efficience, pas de l’austérité. À l’inverse, réduire uniformément les crédits de fonctionnement dégrade le service sans garantir l’économie.`,
  },
  {
    id: 'kit-qrc-s05',
    epreuve: 'epreuve2',
    theme: 'Dette et déficit',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'La dette publique française est-elle soutenable ? (20 lignes)',
    expectedAnswer: `La soutenabilité n’est pas une réponse binaire : elle dépend de la trajectoire, des taux et de la crédibilité de la politique budgétaire.

Les faits : la dette atteint 115,7 % du PIB fin 2025, soit 3 460,5 Md€, et devrait approcher 119 % fin 2026. Le déficit est de 5,1 % du PIB en 2025, la charge de la dette de 64,7 Md€, et la France fait l’objet d’une procédure européenne de déficit excessif.

Les arguments en faveur de la soutenabilité : la maturité moyenne de la dette est longue, la base d’investisseurs est diversifiée, la croissance nominale a longtemps dépassé le taux moyen, et l’État conserve sa signature. La dette est libellée en euros, ce qui exclut le risque de change.

Les arguments contraires : le déficit primaire persiste, la charge d’intérêts augmente à mesure que la dette ancienne est refinancée à des taux plus élevés, la croissance est faible et la crédibilité de la trajectoire est contestée. L’effet boule de neige peut jouer à l’envers.

Au total, la dette est soutenable à court terme — l’État se refinance sans difficulté — mais sa trajectoire n’est pas soutenable à moyen terme sans ajustement. La question n’est pas de savoir si la France peut payer, mais si elle peut réduire son déficit primaire avant que la charge ne devienne insoutenable politiquement.`,
    explanation: `Méthode — Poser les faits chiffrés, puis les deux séries d’arguments, puis une conclusion conditionnelle. Éviter le catastrophisme comme l’angélisme.

Notions clés — Soutenabilité, solde primaire, effet boule de neige, maturité moyenne, charge de la dette, notation, spread, PDE.

Repères — Dette 115,7 % du PIB fin 2025, 3 460,5 Md€ ; déficit 5,1 % ; charge 64,7 Md€ ; prévision 2026 d’environ 5,4 % de déficit ; PDE ouverte en 2024.

Piège — Répondre par « oui, la France n’a jamais fait défaut » ou par « non, la faillite est certaine ». Les deux ignorent la dimension de trajectoire et de taux.`,
    example: `Un ménage très endetté peut rester solvable s’il rembourse lentement et si ses revenus progressent ; il devient insolvable si ses taux d’emprunt augmentent alors que ses revenus stagnent. La France est dans la seconde configuration potentielle : la dette ancienne est refinancée à des taux supérieurs à ceux de sa souscription.`,
  },
  {
    id: 'kit-qrc-s06',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'L’autonomie financière des collectivités territoriales est-elle réelle ? (20 lignes)',
    expectedAnswer: `Elle est réelle juridiquement, limitée matériellement.

Juridiquement, l’article 72-2 de la Constitution garantit aux collectivités des ressources propres et un pouvoir de fixer le taux ou l’assiette d’au moins une imposition. Elles votent leur budget, fixent leurs taux, choisissent leurs investissements et recrutent leurs agents. Le contrôle de l’État est un contrôle de légalité, non de tutelle.

Matériellement, la marge est étroite. La suppression de la taxe d’habitation sur les résidences principales a retiré aux communes leur principal impôt à taux libre ; la compensation par la taxe foncière départementale et des fractions de TVA est figée, ce qui les prive de la croissance spontanée des bases. Les dotations sont contraintes depuis 2014. Les dépenses sont rigides — personnel, charges de centralité, compétences transférées — et les normes nationales s’imposent.

S’y ajoutent des inégalités entre collectivités : les communes riches disposent d’un potentiel fiscal élevé, les communes rurales dépendent des dotations et de la péréquation, qui corrige imparfaitement.

L’autonomie est donc réelle dans son principe et dans ses actes, mais réduite dans son effectif : les collectivités décident de l’affectation de leurs ressources plus que de leur niveau.`,
    explanation: `Méthode — Distinguer autonomie juridique et autonomie matérielle, illustrer par la TH et les dotations, puis nuancer par les inégalités territoriales.

Notions clés — Article 72-2, ressources propres, pouvoir de taux, compensation, DGF, péréquation, potentiel fiscal, contrôle de légalité.

Repères — Article 72-2 de la Constitution ; loi organique du 29 juillet 2004 ; loi de finances pour 2020 ; CGCT, article L. 1612-4.

Piège — Confondre autonomie financière et indépendance : les collectivités restent soumises à la loi, au contrôle de légalité et à l’équilibre réel.`,
    example: `Une région veut développer l’apprentissage : elle peut voter une subvention, mais le montant dépend de ses recettes, largement constituées de fractions de TVA et de dotations fixées nationalement. Son autonomie porte sur l’affectation, pas sur le niveau global de la ressource.`,
  },
  {
    id: 'kit-qrc-s07',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Quelle est la place du Parlement dans les finances publiques ? (20 lignes)',
    expectedAnswer: `Le Parlement est titulaire d’une compétence de principe, mais son pouvoir est encadré.

Il autorise : le vote de la loi de finances, mission par mission, vaut autorisation de percevoir les recettes et d’engager les dépenses. Il vote aussi la loi de financement de la sécurité sociale et la loi de programmation des finances publiques.

Il contrôle : questions au Gouvernement, missions d’information, rapports, examen de la loi de règlement, et appui de la Cour des comptes depuis l’article 47-2 de la Constitution. Il peut créer des commissions d’enquête.

Il évalue : les lois de programmation et les rapports annexes alimentent le débat sur l’efficacité des politiques publiques.

Ses limites sont structurelles. Le Gouvernement maîtrise l’ordre du jour et peut engager sa responsabilité sur le texte, voire l’adopter sans vote. Le délai de 70 jours et l’absence de pouvoir d’amendement sur les recettes en diminution — la « règle d’or » de l’article 40 — restreignent l’initiative parlementaire. Le Parlement vote rarement les crédits autrement qu’en masse, et utilise peu les indicateurs de performance.

La LOLF a renforcé l’information du Parlement, mais pas son pouvoir de décision : il autorise et contrôle plus qu’il ne choisit.`,
    explanation: `Méthode — Trois fonctions (autoriser, contrôler, évaluer) puis les limites procédurales et politiques. Le sujet porte sur la place, donc sur l’équilibre des pouvoirs.

Notions clés — Autorisation, loi de règlement, article 47-2, article 40, article 49.3, mission, loi de programmation, commission d’enquête.

Repères — Articles 34, 40, 47, 47-1 et 47-2 de la Constitution ; LOLF, articles 7 et 58 ; ordonnance de 1958 relative au fonctionnement des assemblées.

Piège — Dire que le Parlement ne vote pas le budget : il le vote, mais dans un cadre contraint et souvent sans marge réelle d’amendement.`,
    example: `Lors du débat budgétaire, un député propose de réduire de 500 millions une mission pour financer autre chose. Son amendement est irrecevable s’il diminue une recette ou crée une charge sans compensation : l’article 40 limite l’initiative. Le Parlement peut donc débattre, mais rarement réallouer.`,
  },
  {
    id: 'kit-qrc-s08',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Le contrôle fiscal est-il efficace ? (20 lignes)',
    expectedAnswer: `Le contrôle fiscal produit des résultats mesurables, mais son efficacité doit être appréciée sur trois plans.

Sur le plan du rendement, les redressements représentent chaque année plusieurs milliards d’euros, et le contrôle cible les dossiers à fort enjeu : grandes entreprises, patrimoines complexes, travail dissimulé, fraude à la TVA. Le rendement est donc réel.

Sur le plan de la dissuasion, l’efficacité est plus difficile à mesurer : le contrôle visible et la sanction pénale alimentent le consentement à l’impôt, mais la fraude s’adapte — montages internationaux, sociétés écrans, crypto-actifs.

Sur le plan de l’équité, le contrôle doit peser sur tous les contribuables : or, la fraude des ménages modestes est plus facilement détectée que celle des montages sophistiqués, ce qui peut nourrir un sentiment d’injustice.

Les moyens mobilisés sont importants : exploitation des données massives, droit de communication, coopération internationale, échange automatique de renseignements, contrôle sur pièces et vérification de comptabilité, sanctions fiscales et pénales.

Ses limites : complexité du droit, lenteur des procédures, contentieux, capacités d’adaptation des fraudeurs et nécessité de préserver les droits de la défense. Le contrôle est donc efficace pour réduire la fraude ordinaire, mais il ne suffit pas face aux montages internationaux : la coopération et la simplification du droit sont des leviers aussi importants que le contrôle lui-même.`,
    explanation: `Méthode — Trois critères d’efficacité (rendement, dissuasion, équité), puis les moyens et les limites. La question appelle une évaluation, pas une description.

Notions clés — Contrôle sur pièces, vérification de comptabilité, droit de communication, data mining, échange automatique, majorations, article 1741 CGI, PNF.

Repères — LPF, articles L. 10 et L. 64 ; CGI, articles 1728 et 1741 ; rapport annuel de la DGFiP ; Cour des comptes.

Piège — Assimiler efficacité et montant des redressements : un redressement peut être annulé en contentieux, et le rendement ne mesure ni la dissuasion ni l’équité.`,
    example: `Une vérification de comptabilité dans un restaurant révèle du travail dissimulé : le redressement est immédiat et dissuasif. À l’inverse, un montage international peut prendre des années et être partiellement annulé : le rendement apparent est élevé, l’efficacité réelle plus incertaine.`,
  },
  {
    id: 'kit-qrc-s09',
    epreuve: 'epreuve2',
    theme: 'Finances sociales',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'Pourquoi les finances sociales sont-elles structurellement déficitaires ? (20 lignes)',
    expectedAnswer: `Le déficit social n’est pas seulement conjoncturel : il résulte de la structure des dépenses et des recettes.

Du côté des dépenses, trois dynamiques pèsent. Le vieillissement accroît les dépenses de retraite et de santé. Le progrès médical et la chronicisation des maladies augmentent la demande de soins. Enfin, les prestations sont des droits : elles augmentent mécaniquement avec la population et les besoins, indépendamment de la conjoncture.

Du côté des recettes, la base est étroite et sensible. Les cotisations sociales pèsent sur le travail et subissent la modération salariale ; la CSG et la TVA affectée dépendent de la consommation ; les exonérations et allègements de cotisations réduisent l’assiette et sont compensés par l’État, parfois imparfaitement.

S’y ajoutent des facteurs institutionnels : la coexistence de plusieurs régimes, la gestion par branches cloisonnées, les transferts de dette à la CADES et les dépenses nouvelles décidées sans financement pérenne.

Les réformes ont agi sur les paramètres — âge de départ, durée de cotisation, prix des médicaments, ONDAM — mais rarement sur la structure. Le déficit social est donc la traduction d’un choix de société : un haut niveau de protection financé par des recettes insuffisantes ou mal réparties.`,
    explanation: `Méthode — Deux colonnes (dépenses, recettes) puis les facteurs institutionnels, et conclure sur la nature du choix. Ne pas se limiter à « le vieillissement ».

Notions clés — Branches, droits ouverts, ONDAM, CSG, cotisations, exonérations compensées, CADES, LFSS.

Repères — LFSS annuelle ; rapport de la commission des comptes de la sécurité sociale ; Cour des comptes, rapport sur la sécurité sociale ; loi organique de 1996.

Piège — Dire que la sécurité sociale est en faillite : ses déficits sont financés et sa dette est portée par la CADES. Le problème est celui de l’équilibre durable, pas de la solvabilité immédiate.`,
    example: `Une branche maladie verse des prestations à des patients chroniques dont le nombre augmente, alors que ses recettes dépendent de la masse salariale, qui progresse lentement. Le déficit apparaît même sans nouvelle mesure : c’est un déficit structurel, que la conjoncture ne fait qu’aggraver ou atténuer.`,
  },
  {
    id: 'kit-qrc-s10',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement: 'La France respecte-t-elle ses engagements européens de finances publiques ? (20 lignes)',
    expectedAnswer: `Non, et l’écart est structurel.

Les critères de Maastricht fixent le déficit à 3 % du PIB et la dette à 60 %. La France est à 5,1 % de déficit en 2025 et 115,7 % de dette, avec une prévision d’environ 5,4 % de déficit pour 2026. Elle figure parmi les États les plus déficitaires et les plus endettés de l’Union.

Cette situation a conduit à l’ouverture d’une procédure de déficit excessif en 2024, assortie d’une trajectoire d’ajustement structurel. La France présente chaque année son programme de stabilité, puis un projet de plan budgétaire à l’automne, que la Commission examine au regard de sa trajectoire de dépenses nettes.

Plusieurs facteurs expliquent l’écart : le niveau élevé de dépense publique (57,2 % du PIB), la faiblesse de la croissance, la charge de la dette et la difficulté à réformer des dépenses rigides. Les plans de redressement successifs ont été révisés à la baisse, ce qui nourrit le doute sur leur crédibilité.

Les conséquences sont réelles sans être automatiques : pas de sanction financière directe, mais un coût de financement plus élevé, une crédibilité affaiblie et une influence réduite dans les négociations européennes.

Le respect des engagements est donc moins une question de règle que de capacité politique à arbitrer.`,
    explanation: `Méthode — Répondre franchement (non), donner les chiffres, décrire la procédure, expliquer les causes et les conséquences. Éviter le discours militant.

Notions clés — Critères de Maastricht, PDE, programme de stabilité, plan budgétaire, trajectoire de dépenses nettes, ajustement structurel, semestre européen.

Repères — Article 126 TFUE ; règlement (UE) 2024/1263 ; PDE ouverte pour la France en juillet 2024 ; déficit 5,1 % en 2025, dette 115,7 % ; prévision 2026 d’environ 5,4 %.

Piège — Croire que le non-respect entraîne une sanction automatique : la procédure est politique et graduée, avec des recommandations plus que des amendes.`,
    example: `En 2024, la Commission a recommandé à la France un ajustement structurel annuel de l’ordre de 0,5 à 0,75 point de PIB. Le PLF suivant s’en est écarté, et la prévision de déficit a été révisée de 4,7 % à environ 5,4 % pour 2026 : c’est exactement l’écart entre la règle et la pratique que le sujet demande d’analyser.`,
  },
];
