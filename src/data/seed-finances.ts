import type { Question } from '../lib/types';

/**
 * Renforcement « Finances publiques » : institutions, budget, fiscalité,
 * comptabilité, collectivités, protection sociale, dette et Union européenne.
 * Les chiffres sont datés et donnés comme ordres de grandeur : ils doivent être
 * actualisés avec les documents budgétaires les plus récents avant l'oral.
 */
export const FINANCES_QUESTIONS: Question[] = [
  {
    id: 'q-fin-01',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    statement: 'Qu’est-ce que la loi de règlement ? Quelles sont ses fonctions ?',
    expectedAnswer: `La loi de règlement est la loi qui arrête les comptes de l’État pour une année budgétaire. Elle constate le montant définitif des recettes et des dépenses, le déficit ou l’excédent, et rapproche l’exécution des autorisations votées en loi de finances initiale.

Elle a trois fonctions. Une fonction comptable : elle arrête les comptes et permet la certification des comptes de l’État par la Cour des comptes. Une fonction de contrôle : le Parlement vérifie l’exécution du budget, les écarts avec les prévisions et les éventuels dépassements de crédits. Une fonction d’information : elle éclaire le débat budgétaire de l’année suivante.

Elle doit être déposée avant le 1er juin de l’année suivant l’exercice, conformément à l’article 37 de la LOLF. Elle est distincte de la loi de finances rectificative, qui modifie les crédits en cours d’année, et de la certification, qui est un rapport de la Cour des comptes.`,
    explanation: `Méthode — Définir (arrêter les comptes), distinguer de la LFR et de la certification, puis présenter les trois fonctions dans l’ordre : comptable, contrôle, information.

Notions clés — Loi de règlement, loi de finances initiale, loi de finances rectificative, exécution budgétaire, certification, Cour des comptes, compte général de l’État.

Repères — Art. 37 de la LOLF ; art. 41 et 46 de la LOLF pour l’information du Parlement ; certification des comptes depuis 2006.

Piège — Confondre loi de règlement et budget de l’année suivante : la première clôt l’exercice écoulé, le second l’autorise.`,
  },
  {
    id: 'q-fin-02',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    statement:
      'Que sont les dépenses fiscales ? Pourquoi leur évaluation et leur plafonnement sont-ils des enjeux budgétaires majeurs ?',
    expectedAnswer: `Les dépenses fiscales sont les pertes de recettes résultant de dispositions dérogatoires : exonérations, réductions, crédits d’impôt, taux réduits ou abattements. Elles constituent une aide publique versée par la voie fiscale plutôt que par une subvention budgétaire.

Leur évaluation est essentielle car elles réduisent la base imposable et le rendement de l’impôt sans passer par le vote annuel des crédits. Leur montant est estimé dans le tome II des « Voies et moyens » annexé au projet de loi de finances ; l’ordre de grandeur dépasse 80 milliards d’euros par an.

Leur plafonnement et leur contrôle répondent à trois objectifs : la maîtrise de la dépense publique, la lisibilité du budget et l’évaluation de l’efficacité des dispositifs. Une dépense fiscale peu évaluée peut survivre indéfiniment, créer des effets d’aubaine et complexifier le système. Leur suppression ou leur réduction est toutefois difficile car elle touche des intérêts identifiés.

Elles posent donc la question de la sincérité et de la transparence budgétaires.`,
    explanation: `Méthode — Définir par opposition à la subvention, expliquer le mécanisme (perte de recettes), puis traiter l’enjeu de contrôle et de lisibilité.

Notions clés — Dépense fiscale, niche fiscale, exonération, crédit d’impôt, Voies et moyens, plafonnement, évaluation, effet d’aubaine.

Repères — Art. 51 de la LOLF pour l’évaluation des dépenses fiscales ; tome II des Voies et moyens ; mission d’évaluation et de contrôle ; Cour des comptes.

Piège — Croire qu’une dépense fiscale est « gratuite » parce qu’elle ne figure pas dans les crédits : elle a un coût budgétaire réel, mesuré par la perte de recettes.`,
  },
  {
    id: 'q-fin-03',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment mesure-t-on le taux de prélèvements obligatoires ? Que révèle-t-il et que ne révèle-t-il pas ?',
    expectedAnswer: `Le taux de prélèvements obligatoires est le rapport entre l’ensemble des impôts et cotisations sociales effectivement payés et le produit intérieur brut. En France, il se situe autour de 42 à 43 points de PIB, l’un des niveaux les plus élevés de l’OCDE.

Il révèle le poids global du financement public et permet des comparaisons internationales. Il ne dit rien, à lui seul, de la répartition de la charge, de la progressivité du système, de la qualité des services publics rendus ni de l’efficacité de la dépense. Un taux élevé peut financer une protection sociale étendue ; un taux faible peut s’accompagner de dépenses privées élevées.

Il faut donc le compléter par d’autres indicateurs : structure des prélèvements, taux marginaux, progressivité, coût de collecte, qualité du service. Le taux de prélèvements obligatoires est un indicateur de niveau, pas de justice fiscale.`,
    explanation: `Méthode — Définir le ratio, donner un ordre de grandeur daté, puis distinguer ce qu’il mesure de ce qu’il ne mesure pas.

Notions clés — Prélèvements obligatoires, PIB, taux de prélèvements obligatoires, progressivité, structure fiscale, coin socio-fiscal.

Repères — INSEE et OCDE pour les comparaisons ; rapport annuel sur les prélèvements obligatoires ; France autour de 42-43 % du PIB.

Piège — Utiliser le taux pour conclure que les Français « paient trop » ou « pas assez » : le chiffre ne dit rien de la contrepartie en services publics ni de la répartition.`,
  },
  {
    id: 'q-fin-04',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quelles sont les caractéristiques de la contribution sociale généralisée (CSG) ? Pourquoi est-elle présentée comme un impôt moderne ?',
    expectedAnswer: `La CSG est un prélèvement social créé en 1990 pour financer la protection sociale. Elle est assise sur une base large : revenus d’activité, revenus de remplacement, revenus du patrimoine et de placement, revenus de jeu.

Ses caractéristiques sont la progressivité limitée (taux proportionnels, avec des taux différenciés selon la nature des revenus), l’assiette large et la simplicité relative de collecte, souvent par retenue à la source. Une partie est déductible de l’impôt sur le revenu, l’autre ne l’est pas.

Elle est présentée comme un impôt moderne car elle ne pèse pas sur les seuls revenus du travail, mais sur l’ensemble des revenus, y compris le capital ; elle est collectée de manière régulière et peu contournable ; elle finance la protection sociale et non le budget général. Elle a toutefois été critiquée pour son caractère peu progressif et pour la charge qu’elle fait peser sur les revenus modestes et les retraités.

La CSG illustre le débat entre assiette large et justice redistributive.`,
    explanation: `Méthode — Définir (prélèvement social), décrire l’assiette, puis discuter la progressivité sans confondre proportionnel et progressif.

Notions clés — CSG, assiette, taux proportionnel, revenus du patrimoine, revenus de remplacement, contribution sociale, protection sociale, déductibilité.

Repères — Création en 1990 ; loi de finances pour 1991 ; taux différenciés (9,2 % sur les revenus d’activité et de remplacement, 9,2 % sur le patrimoine, 7,5 % sur certains revenus du capital) ; CSG déductible à hauteur de 6,8 points.

Piège — Qualifier la CSG de progressive : elle est proportionnelle, même si son assiette large inclut le capital.`,
  },
  {
    id: 'q-fin-05',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    statement:
      'Décrivez les grands traits de l’impôt sur le revenu français : barème, quotient familial et prélèvement à la source.',
    expectedAnswer: `L’impôt sur le revenu est un impôt direct, progressif et déclaratif, assis sur le revenu net global du foyer fiscal.

Le barème comporte cinq tranches, avec des taux de 0 %, 11 %, 30 %, 41 % et 45 %. Il s’applique au quotient familial : le revenu imposable est divisé par le nombre de parts du foyer, le barème est appliqué à ce quotient, puis le résultat est multiplié par le nombre de parts. Le quotient familial prend en compte la situation familiale et les personnes à charge, dans la limite d’un plafonnement des effets des demi-parts supplémentaires. La décote allège l’impôt des foyers modestes.

Depuis 2019, le prélèvement à la source assure le paiement mensuel de l’impôt, calculé à partir d’un taux transmis par la DGFiP à l’employeur ou à la caisse de retraite. La déclaration annuelle régularise la situation.

L’impôt sur le revenu ne représente qu’une part limitée des recettes de l’État, mais il est le plus visible et le plus discuté.`,
    explanation: `Méthode — Enchaîner les quatre éléments : assiette, barème, quotient familial, collecte. Le quotient familial est un mécanisme de réduction d’impôt, pas un simple diviseur.

Notions clés — Foyer fiscal, revenu net global, barème progressif, quotient familial, parts, plafonnement, décote, prélèvement à la source, taux neutre.

Repères — Art. 12 et suivants du CGI ; art. 197 pour le barème ; loi de finances pour les tranches ; prélèvement à la source depuis le 1er janvier 2019.

Piège — Dire que le taux marginal de 45 % s’applique à tout le revenu : le barème est progressif par tranches.`,
  },
  {
    id: 'q-fin-06',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quelles sont les caractéristiques de l’impôt sur les sociétés ? Pourquoi son taux a-t-il été réformé ?',
    expectedAnswer: `L’impôt sur les sociétés est un impôt direct assis sur le bénéfice fiscal des sociétés et des personnes morales exerçant une activité lucrative.

Son taux normal est de 25 % depuis 2022. Les petites et moyennes entreprises réalisant un chiffre d’affaires inférieur à 10 millions d’euros et un bénéfice inférieur à 42 500 € bénéficient d’un taux réduit de 15 % sur cette première tranche. Le bénéfice imposable résulte du résultat comptable corrigé des retraitements fiscaux : charges non déductibles, produits exonérés, amortissements, provisions, déficits reportables.

La réforme engagée à partir de 2017 a ramené le taux de 33,1/3 % à 25 %, avec un objectif de compétitivité et d’attractivité, d’alignement sur la moyenne européenne et de simplification. Elle a été critiquée pour son coût budgétaire et pour l’absence de conditionnalité.

L’impôt sur les sociétés est aussi le terrain de l’optimisation internationale : prix de transfert, conventions fiscales, taux réduits étrangers.`,
    explanation: `Méthode — Définir l’assiette, donner les taux, expliquer la logique de la réforme, puis ouvrir sur les enjeux internationaux.

Notions clés — Bénéfice fiscal, taux normal, taux réduit PME, retraitements, déficit reportable, prix de transfert, taux effectif, pilier 2 de l’OCDE.

Repères — Art. 205 et suivants du CGI ; taux de 25 % depuis 2022 ; taux réduit de 15 % pour les PME ; accord OCDE de 2021 sur un taux minimum mondial de 15 %.

Piège — Confondre chiffre d’affaires et bénéfice : le taux réduit de 15 % s’applique au bénéfice, sous conditions de chiffre d’affaires.`,
  },
  {
    id: 'q-fin-07',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment fonctionne la taxe foncière sur les propriétés bâties ? Quels sont ses enjeux pour les communes ?',
    expectedAnswer: `La taxe foncière sur les propriétés bâties est un impôt local annuel dû par le propriétaire d’un bien immobilier au 1er janvier de l’année d’imposition.

Elle est calculée à partir de la valeur locative cadastrale du bien, à laquelle s’applique un taux voté par la commune et, le cas échéant, par le département et la région. Les bases sont revalorisées chaque année par un coefficient fixé en loi de finances, qui suit l’inflation. Des exonérations et dégrèvements existent, notamment pour les personnes âgées ou modestes, les constructions neuves et certains locaux professionnels.

Ses enjeux sont importants pour les communes : c’est une ressource propre dont elles fixent le taux, et la part départementale de taxe foncière leur a été transférée en compensation de la suppression de la taxe d’habitation sur les résidences principales. Elle est toutefois peu dynamique, car les bases évoluent lentement et la revalorisation forfaitaire peut être inférieure à la hausse réelle des valeurs. Elle est aussi politiquement sensible.

La révision des valeurs locatives, longtemps repoussée, est un chantier structurant.`,
    explanation: `Méthode — Décrire la chaîne : base (valeur locative cadastrale), taux, revalorisation, redevable, puis discuter l’autonomie et le rendement.

Notions clés — Valeur locative cadastrale, taux, base d’imposition, revalorisation forfaitaire, exonérations, dégrèvements, révision des valeurs locatives.

Repères — Art. 1380 et suivants du CGI ; loi de finances pour le coefficient de revalorisation ; suppression de la taxe d’habitation sur les résidences principales (2020-2023).

Piège — Dire que le locataire paie la taxe foncière : elle est due par le propriétaire, même si elle peut être répercutée dans le loyer.`,
  },
  {
    id: 'q-fin-08',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que la cotisation sur la valeur ajoutée des entreprises (CVAE) ? Pourquoi sa suppression modifie-t-elle les finances locales ?',
    expectedAnswer: `La CVAE était un impôt local assis sur la valeur ajoutée produite par les entreprises, avec un taux progressif et un dégrèvement pour les petites entreprises. Elle était affectée principalement aux départements et aux régions, et une part aux communes et intercommunalités.

Sa suppression, engagée à partir de 2023 et achevée en 2024, répondait à un objectif de compétitivité et de simplification : la CVAE était jugée complexe, peu lisible et défavorable aux entreprises à forte valeur ajoutée. Elle a été compensée par une fraction de TVA affectée aux collectivités.

Pour les finances locales, la suppression réduit l’autonomie fiscale : la CVAE était un impôt local dont les collectivités percevaient le produit, même si elles n’en fixaient pas librement le taux. La compensation par la TVA est dynamique mais dépend d’une recette nationale, ce qui éloigne le lien entre la décision locale et la ressource. Elle pose aussi la question de la péréquation entre territoires industriels et territoires résidentiels.

C’est un nouvel exemple de transfert d’autonomie vers la garantie de ressources.`,
    explanation: `Méthode — Définir l’impôt, décrire la suppression et la compensation, puis analyser l’effet sur l’autonomie financière.

Notions clés — CVAE, valeur ajoutée, taux progressif, dégrèvement, compensation, fraction de TVA, autonomie fiscale, péréquation.

Repères — Art. 1586 ter du CGI ; loi de finances pour 2023 et 2024 ; suppression progressive de la CVAE ; compensation par TVA.

Piège — Confondre CVAE et CFE : la CFE est assise sur la valeur locative des locaux professionnels, la CVAE sur la valeur ajoutée.`,
  },
  {
    id: 'q-fin-09',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Que sont les droits de mutation à titre onéreux (DMTO) ? Quel est leur rôle dans les finances départementales ?',
    expectedAnswer: `Les DMTO sont des droits perçus lors des mutations immobilières à titre onéreux, principalement les ventes d’immeubles anciens. Ils sont calculés sur le prix de vente et acquittés par l’acquéreur, en plus des frais de notaire.

Le taux principal est fixé par les départements, dans la limite d’un plafond légal, et s’y ajoutent des droits d’enregistrement et la contribution de sécurité immobilière. Les primo-accédants peuvent bénéficier de réductions dans certains cas.

Pour les départements, les DMTO constituent une ressource fiscale importante, mais cyclique : elle dépend du volume des transactions et des prix de l’immobilier. Elle a été très dynamique jusqu’en 2022, puis a reculé avec la hausse des taux et la baisse des transactions. Cette volatilité complique la construction budgétaire.

Les DMTO illustrent la sensibilité des finances locales à la conjoncture et la difficulté à financer des dépenses sociales structurelles avec une recette cyclique.`,
    explanation: `Méthode — Définir l’assiette et le redevable, décrire le taux et l’affectation, puis analyser la cyclicité.

Notions clés — DMTO, mutation à titre onéreux, assiette, taux départemental, plafond, frais de notaire, cyclicité, péréquation.

Repères — Art. 1594 A et suivants du CGI ; loi de finances pour les plafonds ; départements bénéficiaires principaux.

Piège — Croire que les DMTO sont un impôt annuel stable : ils dépendent fortement du marché immobilier et peuvent chuter rapidement.`,
  },
  {
    id: 'q-fin-10',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Distinguez les dotations d’investissement de l’État aux collectivités : DETR, DSIL et DSID. Quel est leur rôle ?',
    expectedAnswer: `Les dotations d’investissement soutiennent les projets des collectivités territoriales, contrairement à la DGF qui finance le fonctionnement.

La DETR (dotation d’équipement des territoires ruraux) finance des projets d’investissement des communes rurales et de leurs groupements : équipements publics, voiries, bâtiments, transition écologique. Elle est attribuée par le préfet, selon des priorités nationales et départementales.

La DSIL (dotation de soutien à l’investissement local) soutient les projets structurants, notamment la transition écologique, la rénovation des bâtiments publics, la mobilité et les équipements sportifs. Elle est également attribuée par le préfet.

La DSID (dotation de soutien à l’investissement des départements) aide les départements, en particulier pour les dépenses d’investissement et la rénovation des collèges.

Ces dotations sont des subventions d’équipement, souvent conditionnées à un cofinancement et à des critères. Elles ne se substituent pas à l’autofinancement : elles financent une partie du projet, pas son fonctionnement futur.`,
    explanation: `Méthode — Distinguer par bénéficiaire et par objet, puis rappeler la logique de cofinancement.

Notions clés — DETR, DSIL, DSID, subvention d’investissement, cofinancement, autofinancement, priorités préfectorales, transition écologique.

Repères — Art. L. 2334-32 et suivants du CGCT pour la DETR ; lois de finances pour la DSIL et la DSID ; circulaires annuelles d’emploi.

Piège — Confondre dotation d’investissement et dotation de fonctionnement : la première finance un projet, la seconde le fonctionnement courant.`,
  },
  {
    id: 'q-fin-11',
    epreuve: 'epreuve2',
    theme: 'Comptabilité publique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que l’instruction budgétaire et comptable M57 ? Pourquoi son déploiement est-il important ?',
    expectedAnswer: `La M57 est l’instruction budgétaire et comptable applicable aux collectivités territoriales et à leurs établissements publics. Elle remplace progressivement les instructions M14 (communes), M52 (départements), M71 (régions) et M61 (services publics industriels et commerciaux).

Elle unifie la présentation des budgets et des comptes, modernise la nomenclature comptable et rapproche la comptabilité locale des normes de la comptabilité publique. Elle facilite la comparaison entre collectivités, la consolidation des comptes et la production d’indicateurs de gestion.

Son déploiement est important car il améliore la lisibilité des finances locales pour les élus, les citoyens et les contrôleurs, et il prépare l’harmonisation européenne des normes comptables. Il permet aussi une meilleure articulation entre budget, comptabilité générale et comptabilité analytique.

La M57 est obligatoire pour les collectivités depuis 2024, avec des adaptations pour les plus petites communes.`,
    explanation: `Méthode — Définir, indiquer ce qu’elle remplace, puis présenter les gains de lisibilité et de comparaison.

Notions clés — M57, M14, M52, M71, nomenclature comptable, comptabilité générale, consolidation, annexes budgétaires.

Repères — Instruction M57 ; arrêté du 20 décembre 2018 ; généralisation progressive ; obligation pour les collectivités en 2024.

Piège — Présenter la M57 comme une simple maquette budgétaire : elle modifie aussi les règles comptables et le contenu des annexes.`,
  },
  {
    id: 'q-fin-12',
    epreuve: 'epreuve2',
    theme: 'Comptabilité publique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que le contrôle interne comptable ? Quels sont ses objectifs et ses outils ?',
    expectedAnswer: `Le contrôle interne comptable est l’ensemble des dispositifs mis en place pour garantir la qualité, la fiabilité et la sécurité des informations comptables et financières.

Ses objectifs sont la conformité aux normes, l’exactitude des comptes, la protection des actifs, la prévention des erreurs et des fraudes, et la traçabilité des opérations. Il couvre la chaîne de la dépense et de la recette, les immobilisations, les stocks, la trésorerie et les engagements hors bilan.

Ses outils sont la cartographie des risques, la formalisation des procédures, la séparation des fonctions, les contrôles de premier niveau effectués par les services, les contrôles de second niveau, la piste d’audit fiable, les indicateurs de qualité et les plans d’action. Le contrôle interne ne se confond pas avec l’audit externe : il est exercé par l’organisation elle-même.

Il est complémentaire de la certification des comptes et de la responsabilité des comptables publics.`,
    explanation: `Méthode — Définir, distinguer contrôle interne et audit externe, puis classer les outils en prévention, détection et correction.

Notions clés — Contrôle interne comptable, cartographie des risques, séparation des fonctions, contrôle de premier niveau, piste d’audit fiable, plan d’action, audit.

Repères — Décret GBCP de 2012 ; cadre de référence du contrôle interne comptable de l’État ; normes comptables ; Cour des comptes.

Piège — Croire que le contrôle interne est réservé aux comptables : il concerne tous les services qui produisent ou transmettent des informations financières.`,
  },
  {
    id: 'q-fin-13',
    epreuve: 'epreuve2',
    theme: 'Comptabilité publique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment l’État gère-t-il sa trésorerie ? Quels sont les instruments et les acteurs ?',
    expectedAnswer: `La trésorerie de l’État est centralisée sur un compte unique du Trésor, tenu par la Banque de France. Les recettes sont encaissées et les dépenses payées par les comptables publics, ce qui permet de mutualiser les flux et de limiter les besoins de financement.

L’Agence France Trésor gère la trésorerie au quotidien : elle prévoit les encaissements et les décaissements, place les excédents et émet les titres nécessaires. Les supports sont les bons du Trésor à taux fixe (BTF) pour le court terme et les obligations assimilables du Trésor (OAT) pour le long terme, complétés par des dépôts et des produits de diversification.

La gestion vise à éviter les ruptures de trésorerie, à minimiser le coût de financement et à lisser l’échéancier. Elle repose sur une prévision fine des flux et sur une coordination avec la Banque de France et les banques commerciales.

Une bonne gestion de trésorerie ne réduit pas la dette, mais elle évite les financements d’urgence coûteux.`,
    explanation: `Méthode — Distinguer trésorerie (flux) et dette (stock), décrire le compte unique et le rôle de l’AFT.

Notions clés — Compte unique du Trésor, trésorerie, BTF, OAT, AFT, échéancier, placement, refinancement, prévision de flux.

Repères — Agence France Trésor créée en 2001 ; compte du Trésor à la Banque de France ; art. 34 de la Constitution pour l’autorisation d’emprunt.

Piège — Confondre trésorerie et dette : la première gère les décalages de flux, la seconde finance le stock de déficits.`,
  },
  {
    id: 'q-fin-14',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que le programme de stabilité devenu plan budgétaire et structurel à moyen terme ? Quel est son rôle dans la surveillance européenne ?',
    expectedAnswer: `Le programme de stabilité était le document par lequel la France présentait chaque printemps à la Commission européenne sa trajectoire de finances publiques à moyen terme : croissance, déficit, dette, réformes.

La réforme du pacte de stabilité et de croissance adoptée en 2024 a remplacé ce cadre par des plans budgétaires et structurels à moyen terme, transmis à l’automne (au plus tard le 20 septembre), qui décrivent la trajectoire de dépense nette sur quatre à cinq ans et les réformes structurelles associées. La Commission évalue ces plans et le Conseil de l’UE les approuve.

Leur rôle est double : coordonner les politiques budgétaires nationales et prévenir les déséquilibres excessifs. Ils conditionnent l’accès aux fonds européens et peuvent déclencher une procédure pour déficit excessif si la trajectoire n’est pas respectée.

Ces documents sont aussi un instrument de transparence : ils rendent la trajectoire publique et permettent au Parlement et aux citoyens d’en débattre.`,
    explanation: `Méthode — Décrire le document, son destinataire, son contenu et son effet, puis signaler la réforme de 2024.

Notions clés — Programme de stabilité, plan budgétaire et structurel, trajectoire de dépense nette, pacte de stabilité, procédure pour déficit excessif, semestre européen.

Repères — Art. 121 et 126 du TFUE ; règlement (UE) 2024/1263 ; réforme du pacte entrée en vigueur en 2024 ; Conseil de l’UE et Commission.

Piège — Parler encore uniquement de « programme de stabilité » sans mentionner le nouveau cadre, qui est la référence depuis 2024.`,
  },
  {
    id: 'q-fin-15',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment l’article 49 alinéa 3 de la Constitution peut-il être utilisé pour adopter un budget ? Quelles en sont les limites ?',
    expectedAnswer: `L’article 49 alinéa 3 permet au Premier ministre d’engager la responsabilité du Gouvernement sur un texte. Le texte est considéré comme adopté si aucune motion de censure n’est déposée dans les vingt-quatre heures et votée à la majorité absolue des députés.

En matière budgétaire, cet outil permet d’adopter le projet de loi de finances sans vote explicite lorsque la majorité parlementaire est incertaine. Il a été utilisé à plusieurs reprises, notamment pour les budgets et les lois de financement de la sécurité sociale.

Ses limites sont politiques et institutionnelles : il ne peut porter que sur un texte, il engage la responsabilité du Gouvernement, il peut être censuré, et son usage répété affaiblit le débat parlementaire. Le Conseil constitutionnel contrôle le respect de la procédure, mais pas l’opportunité du recours.

Le 49.3 n’est donc pas un contournement définitif : il déplace le vote vers une motion de censure, avec un risque politique majeur.`,
    explanation: `Méthode — Décrire la procédure (engagement, délai de 24 heures, motion, majorité absolue), puis discuter l’usage budgétaire et les limites.

Notions clés — Article 49 alinéa 3, engagement de responsabilité, motion de censure, majorité absolue, loi de finances, loi de financement de la sécurité sociale, Conseil constitutionnel.

Repères — Art. 49 de la Constitution ; art. 47 pour les délais budgétaires ; pratique du 49.3 depuis 1958.

Piège — Croire que le texte est adopté définitivement dès l’engagement : il ne l’est qu’en l’absence de motion de censure adoptée.`,
  },
  {
    id: 'q-fin-16',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que la loi de programmation des finances publiques ? Quels sont ses apports et ses limites ?',
    expectedAnswer: `La loi de programmation des finances publiques fixe, pour une période de cinq ans, la trajectoire des finances publiques : solde structurel, solde effectif, dépense publique, dette et prélèvements obligatoires. Elle est adoptée par le Parlement en application de l’article 34 de la Constitution.

Ses apports sont la visibilité pluriannuelle, la cohérence entre les budgets annuels et la trajectoire européenne, et l’engagement du Gouvernement devant le Parlement. Elle sert de cadre de référence aux lois de finances et aux lois de financement de la sécurité sociale.

Ses limites sont l’absence de force contraignante directe : une loi de finances peut s’écarter de la trajectoire, et les hypothèses de croissance peuvent être démenties. Les objectifs sont souvent révisés, ce qui affaiblit leur crédibilité. Le Conseil constitutionnel a rappelé que la loi de programmation ne peut pas priver le Parlement de son pouvoir budgétaire annuel.

Elle est donc un instrument de pilotage politique, pas une règle automatique.`,
    explanation: `Méthode — Définir l’objet, la durée et la portée, puis discuter l’effectivité.

Notions clés — Loi de programmation des finances publiques, trajectoire, solde structurel, dépense publique, dette, prélèvements obligatoires, pilotage pluriannuel.

Repères — Art. 34 de la Constitution ; loi de programmation 2023-2027 ; Conseil constitutionnel, décision sur la LPFP.

Piège — La présenter comme une règle constitutionnelle contraignante : elle fixe des objectifs, mais le budget annuel reste voté chaque année.`,
  },
  {
    id: 'q-fin-17',
    epreuve: 'epreuve2',
    theme: 'Contrôle et évaluation',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que le Conseil d’orientation des finances publiques ? Quel rôle joue-t-il dans le débat budgétaire ?',
    expectedAnswer: `Le Conseil d’orientation des finances publiques est une instance de concertation et d’expertise placée auprès du ministre chargé des finances. Il réunit des représentants de l’État, de la Cour des comptes, des assemblées parlementaires, des collectivités territoriales et des organismes de protection sociale.

Il a pour mission d’éclairer le débat sur la trajectoire des finances publiques : il examine les hypothèses macroéconomiques, la soutenabilité de la dette, l’évolution des dépenses et des recettes, et il rend un avis public avant le débat d’orientation des finances publiques.

Son rôle est consultatif : il ne décide pas et ne vote pas le budget. Mais il contribue à la transparence et à la qualité de l’information du Parlement et des citoyens. Il permet aussi de confronter les prévisions du Gouvernement à une expertise pluraliste.

Son efficacité dépend de la publicité de ses travaux et de la volonté politique d’en tenir compte.`,
    explanation: `Méthode — Définir la composition, la mission, la nature consultative et l’utilité dans le cycle budgétaire.

Notions clés — COFP, trajectoire, hypothèses macroéconomiques, soutenabilité, débat d’orientation des finances publiques, expertise pluraliste.

Repères — Conseil d’orientation des finances publiques créé en 2005 ; rapports annuels ; loi de programmation des finances publiques.

Piège — Le confondre avec le Haut Conseil des finances publiques, qui est chargé d’apprécier le réalisme des prévisions macroéconomiques et qui est indépendant.`,
  },
  {
    id: 'q-fin-18',
    epreuve: 'epreuve2',
    theme: 'Contrôle et évaluation',
    type: 'qrc',
    bareme: 5,
    statement:
      'Pourquoi la certification des comptes de l’État est-elle un enjeu démocratique ? Pourquoi la Cour des comptes émet-elle des réserves ?',
    expectedAnswer: `La certification est l’assurance, donnée par la Cour des comptes, que les comptes de l’État sont réguliers, sincères et donnent une image fidèle du patrimoine et de la situation financière.

Son enjeu est démocratique : elle permet au Parlement et aux citoyens de savoir si les comptes présentés sont fiables, et elle éclaire le vote du budget et le contrôle de l’exécution. Elle renforce la crédibilité de l’État auprès des marchés et des partenaires européens.

La Cour émet des réserves lorsque certains comptes ne peuvent pas être certifiés sans restriction : insuffisances de contrôle interne, difficultés d’évaluation de certains actifs ou passifs, faiblesses des systèmes d’information, incertitudes sur les engagements hors bilan, ou périmètre incomplet. Ces réserves ne signifient pas que les comptes sont faux, mais qu’ils comportent des zones d’incertitude.

Leur réduction est un objectif de modernisation de la comptabilité publique.`,
    explanation: `Méthode — Définir la certification, expliquer son utilité, puis interpréter les réserves comme des limites de fiabilité et non comme une fraude.

Notions clés — Certification, régularité, sincérité, image fidèle, réserves, comptes de l’État, engagements hors bilan, contrôle interne.

Repères — Art. 58 de la LOLF ; certification depuis 2006 ; rapports annuels de certification de la Cour des comptes.

Piège — Croire qu’une certification avec réserves est une « certification de complaisance » : les réserves sont précisément l’expression des limites identifiées.`,
  },
  {
    id: 'q-fin-19',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Que signifie l’autonomie financière des collectivités territoriales au sens de l’article 72-2 de la Constitution ?',
    expectedAnswer: `L’article 72-2 de la Constitution dispose que les collectivités territoriales bénéficient de ressources dont elles peuvent disposer librement dans les conditions fixées par la loi. Elles peuvent recevoir tout ou partie du produit des impositions de toutes natures et la loi peut les autoriser à en fixer l’assiette et le taux, dans les limites qu’elle détermine.

L’autonomie financière ne signifie pas l’autonomie budgétaire complète : les collectivités restent soumises à la loi, au contrôle de légalité et aux règles d’équilibre. Elle repose sur trois éléments : des ressources propres, un pouvoir de décision sur ces ressources et une compensation des transferts de compétences.

La révision constitutionnelle de 2003 a constitutionnalisé cette autonomie, mais sa portée est relative : la part des ressources propres dans les recettes locales a diminué avec la suppression de la taxe d’habitation et la montée des dotations et des fractions de TVA. Le Conseil constitutionnel veille au respect du principe, sans imposer un niveau précis.

L’autonomie financière est donc une garantie juridique, pas une garantie économique absolue.`,
    explanation: `Méthode — Citer le texte, décomposer en ressources propres, pouvoir de taux et compensation, puis nuancer l’effectivité.

Notions clés — Art. 72-2, autonomie financière, ressources propres, pouvoir de fixer l’assiette et le taux, compensation, péréquation, libre administration.

Repères — Révision constitutionnelle du 28 mars 2003 ; art. 72-2 de la Constitution ; loi organique du 29 juillet 2004 ; jurisprudence du Conseil constitutionnel.

Piège — Confondre autonomie financière et autosuffisance : les collectivités dépendent largement des dotations et des transferts.`,
  },
  {
    id: 'q-fin-20',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que le fonds de péréquation des ressources intercommunales et communales (FPIC) ? Comment fonctionne-t-il ?',
    expectedAnswer: `Le FPIC est un mécanisme de péréquation horizontale entre les intercommunalités et leurs communes. Il prélève une contribution sur les ressources les plus favorisées pour la redistribuer aux territoires les moins favorisés.

Il est calculé à partir d’un indice synthétique de ressources et de charges : potentiel fiscal, revenu des habitants, charges de centralité, population, etc. Les ensembles intercommunaux dont le potentiel fiscal par habitant est élevé contribuent ; ceux dont l’indice est faible bénéficient d’une attribution.

Le fonds est alimenté par les collectivités elles-mêmes, et non par l’État : c’est une péréquation horizontale, distincte de la péréquation verticale des dotations. Son montant est fixé chaque année en loi de finances.

Le FPIC réduit les écarts de ressources, mais il est critiqué pour la complexité de ses critères, la modestie de son montant et l’instabilité des règles. Il ne compense pas les différences structurelles de charges.`,
    explanation: `Méthode — Définir la péréquation horizontale, expliquer le calcul par indice synthétique, puis évaluer l’effet.

Notions clés — FPIC, péréquation horizontale, potentiel fiscal, indice synthétique, charges de centralité, ensemble intercommunal, contribution, attribution.

Repères — Art. L. 2336-1 et suivants du CGCT ; loi de finances pour le montant ; création en 2012.

Piège — Le confondre avec la DGF ou avec la péréquation verticale : le FPIC est financé par les collectivités, pas par l’État.`,
  },
  {
    id: 'q-fin-21',
    epreuve: 'epreuve2',
    theme: 'Dette et déficit',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment la dette liée à la crise sanitaire a-t-elle été traitée ? Qu’est-ce que la CADES ?',
    expectedAnswer: `La crise sanitaire de 2020-2021 a provoqué une hausse brutale de la dette publique, liée au « quoi qu’il en coûte » : dépenses de soutien, pertes de recettes, financement de l’activité partielle et du système de santé.

Une partie de cette dette a été identifiée comme « dette Covid » et isolée pour être amortie sur une durée longue, afin de ne pas alourdir immédiatement la charge annuelle. Le mécanisme a consisté à porter une partie de la dette sur des supports dédiés et à programmer son remboursement dans le temps.

La CADES (Caisse d’amortissement de la dette sociale) est l’organisme chargé d’amortir la dette sociale. Elle est financée par des prélèvements affectés, notamment une fraction de la CSG et du prélèvement social. Elle a absorbé une partie des déficits de la Sécurité sociale et de la dette Covid.

Ces mécanismes ne suppriment pas la dette : ils en organisent le remboursement et la répartition dans le temps. La soutenabilité dépend de la croissance, des taux et de la capacité à dégager des excédents primaires.`,
    explanation: `Méthode — Distinguer la dette Covid (choc) de la dette sociale (déficits récurrents), décrire le rôle de la CADES et conclure sur la soutenabilité.

Notions clés — Dette Covid, CADES, amortissement, prélèvements affectés, dette sociale, charge de la dette, soutenabilité.

Repères — Crise sanitaire 2020-2021 ; CADES créée en 1996 ; loi de financement de la sécurité sociale ; Cour des comptes.

Piège — Croire que l’isolement de la dette Covid la fait disparaître : il ne change que le calendrier et le support de remboursement.`,
  },
  {
    id: 'q-fin-22',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment la politique monétaire de la Banque centrale européenne influence-t-elle les finances publiques nationales ?',
    expectedAnswer: `La BCE conduit la politique monétaire de la zone euro avec un mandat principal de stabilité des prix, défini autour d’une inflation de 2 % à moyen terme. Elle est indépendante et fixe les taux directeurs, notamment le taux de la facilité de dépôt, qui oriente le coût de l’argent.

Une hausse des taux renchérit le financement de la dette publique : les nouvelles émissions et les refinancements coûtent plus cher, ce qui augmente la charge d’intérêts. Une baisse des taux la réduit. La BCE peut aussi acheter des titres publics sur le marché secondaire, comme l’a fait le programme d’achats d’actifs, ce qui soutient les prix et pèse à la baisse sur les taux.

Les effets sont différenciés selon la maturité de la dette : un État endetté à taux fixe et longue maturité est moins touché à court terme. La BCE ne finance pas directement les États, ce qui interdit la monétisation des déficits.

La politique monétaire ne remplace donc pas la discipline budgétaire : elle en modifie le coût et le calendrier.`,
    explanation: `Méthode — Rappeler le mandat, les instruments, puis le canal de transmission vers la charge de la dette et la soutenabilité.

Notions clés — BCE, taux directeurs, facilité de dépôt, inflation, indépendance, transmission, charge de la dette, quantitative easing, interdiction de financement monétaire.

Repères — Art. 127 et 123 du TFUE ; BCE créée en 1998 ; cible d’inflation de 2 % ; cycle de hausse des taux 2022-2023, puis assouplissement.

Piège — Dire que la BCE « finance » les États : elle intervient sur le marché secondaire et l’article 123 du TFUE interdit le financement direct.`,
  },
  {
    id: 'q-fin-23',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quels sont les principaux changements apportés par la réforme du pacte de stabilité et de croissance en 2024 ?',
    expectedAnswer: `La réforme de 2024 conserve les références de Maastricht — déficit public inférieur à 3 % du PIB et dette inférieure à 60 % — mais modifie la manière de les appliquer.

Elle introduit une logique de trajectoire de dépense nette négociée entre chaque État et la Commission, inscrite dans un plan budgétaire et structurel à moyen terme de quatre à cinq ans. Les États présentent leurs réformes et leurs investissements, notamment pour les priorités communes (transition écologique, numérique, défense).

Elle renforce la dimension nationale et politique de la surveillance, tout en conservant des procédures pour déficit excessif. Des clauses de sauvegarde nationale et des marges de flexibilité sont prévues en cas de choc grave.

La réforme cherche à concilier discipline budgétaire, croissance et investissement. Ses critiques portent sur la complexité, la marge d’appréciation de la Commission et le risque d’un assouplissement de fait.`,
    explanation: `Méthode — Comparer avant/après : règles chiffrées maintenues, méthode changée (trajectoire de dépense nette, plans nationaux, réformes).

Notions clés — Pacte de stabilité, déficit excessif, dette, trajectoire de dépense nette, plan budgétaire et structurel, clause de sauvegarde, réformes.

Repères — Règlement (UE) 2024/1263 ; règlement (UE) 2024/1264 ; directive (UE) 2024/1265 ; entrée en vigueur en 2024.

Piège — Croire que la réforme supprime les critères de 3 % et 60 % : ils restent la référence, mais leur application devient plus graduelle et négociée.`,
  },
  {
    id: 'q-fin-24',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment le budget de l’Union européenne est-il adopté et contrôlé ? Distinguez cadre financier pluriannuel et budget annuel.',
    expectedAnswer: `Le budget de l’UE est encadré par le cadre financier pluriannuel (CFP), adopté pour sept ans, qui fixe les plafonds d’engagement et de paiement par rubrique. Le CFP 2021-2027 est complété par NextGenerationEU, un instrument temporaire de relance financé par emprunts communs.

Chaque année, la Commission propose un projet de budget, que le Parlement européen et le Conseil examinent et adoptent selon une procédure de codécision. Le budget annuel doit respecter les plafonds du CFP et l’équilibre entre recettes et dépenses.

Les recettes reposent sur des ressources propres : droits de douane, ressource TVA, ressource RNB, contribution plastique et nouvelles ressources liées au climat. La ressource RNB équilibre le budget.

Le contrôle est exercé par la Cour des comptes européenne, qui certifie les comptes et contrôle la régularité des dépenses, par le Parlement européen, qui donne décharge à la Commission, et par l’OLAF et le Parquet européen pour la fraude.`,
    explanation: `Méthode — Distinguer le cadre pluriannuel (plafonds) du budget annuel (exécution), puis présenter recettes et contrôle.

Notions clés — CFP, budget annuel, ressources propres, RNB, décharge, Cour des comptes européenne, OLAF, Parquet européen, NextGenerationEU.

Repères — Règlement (UE) 2020/2093 (CFP 2021-2027) ; décision ressources propres 2020 ; art. 310 et suivants du TFUE ; procédure budgétaire annuelle.

Piège — Confondre CFP et budget annuel : le premier est un plafond pluriannuel, le second autorise les dépenses de l’année.`,
  },
  {
    id: 'q-fin-25',
    epreuve: 'epreuve2',
    theme: 'Finances sociales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que la fraude sociale ? Quels moyens sont mobilisés pour la détecter et la sanctionner ?',
    expectedAnswer: `La fraude sociale est l’obtention ou le maintien indus d’une prestation ou d’un avantage social, par dissimulation, fausse déclaration, usage de faux documents ou travail dissimulé. Elle se distingue de l’erreur, qui est involontaire, et du non-recours, qui est l’absence de demande alors que le droit existe.

Elle concerne les prestations familiales, les minima sociaux, l’assurance maladie, les retraites, les allocations chômage et les cotisations sociales. Les formes fréquentes sont la fraude aux déclarations, les faux arrêts de travail, l’usage frauduleux de cartes Vitale, le travail dissimulé et les montages transfrontaliers.

Les moyens de détection reposent sur le croisement de données entre administrations et organismes, les contrôles sur pièces et sur place, les signalements et l’analyse de risque. Les sanctions sont administratives (remboursement, pénalités, suspension) et pénales (escroquerie, faux et usage de faux, travail dissimulé).

La lutte doit respecter le droit à l’erreur et la proportionnalité, pour ne pas décourager les demandes légitimes.`,
    explanation: `Méthode — Définir par opposition à l’erreur et au non-recours, classer les formes, puis les moyens de détection et de sanction.

Notions clés — Fraude sociale, erreur, non-recours, données croisées, contrôle, sanction administrative, sanction pénale, droit à l’erreur, proportionnalité.

Repères — Code de la sécurité sociale ; URSSAF et organismes de sécurité sociale ; comité d’évaluation de la fraude sociale ; loi relative à la lutte contre la fraude.

Piège — Assimiler fraude et non-recours : le non-recours est une personne qui ne demande pas une prestation à laquelle elle a droit, ce n’est pas une fraude.`,
  },
  {
    id: 'q-fin-26',
    epreuve: 'epreuve2',
    theme: 'Finances sociales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que la loi de financement de la sécurité sociale ? Quelles sont ses spécificités par rapport à la loi de finances ?',
    expectedAnswer: `La loi de financement de la sécurité sociale (LFSS) autorise les recettes et les dépenses des régimes de sécurité sociale pour l’année. Elle est adoptée par le Parlement en application de l’article 34-1 de la Constitution.

Ses spécificités sont son périmètre (branches maladie, accidents du travail et maladies professionnelles, famille, retraite, ainsi que l’objectif national de dépenses d’assurance maladie), son calendrier (dépôt à l’automne, vote avant la fin de l’année) et son articulation avec la loi de finances, qui fixe les transferts et les compensations.

Elle fixe l’ONDAM, les objectifs de dépenses par branche, les mesures de recettes et les transferts. Elle est complétée par des lois de financement rectificatives.

Son contrôle est assuré par le Parlement, la Cour des comptes (certification des comptes du régime général) et les commissions des comptes de la sécurité sociale. La LFSS ne peut pas créer de dépense sans recette correspondante, mais son équilibre est souvent assuré par la dette sociale.

Elle est donc un instrument central de pilotage de la protection sociale.`,
    explanation: `Méthode — Définir, comparer à la loi de finances sur trois critères (objet, calendrier, contrôle), puis mentionner l’ONDAM.

Notions clés — LFSS, art. 34-1, branches, ONDAM, objectifs de dépenses, dette sociale, certification, loi de financement rectificative.

Repères — Art. 34-1 de la Constitution ; loi organique du 2 août 2005 ; LFSS annuelle ; Cour des comptes pour la certification.

Piège — Confondre LFSS et budget de l’État : la première finance la sécurité sociale, le second les politiques de l’État.`,
  },
  {
    id: 'q-fin-27',
    epreuve: 'epreuve2',
    theme: 'Finances sociales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment le système de retraites français est-il financé ? Quels sont les enjeux de son équilibre financier ?',
    expectedAnswer: `Le système de retraites repose principalement sur la répartition : les cotisations des actifs financent les pensions des retraités. Les régimes sont organisés par catégories (régime général, régimes complémentaires, régimes spéciaux, professions libérales, agriculteurs).

Le financement provient des cotisations sociales salariales et patronales, de contributions sociales comme la CSG et de transferts de l’État. Les pensions sont calculées selon des règles de durée d’assurance, de salaire de référence et de taux de liquidation ; les régimes complémentaires fonctionnent par points.

Les enjeux d’équilibre sont démographiques (vieillissement, rapport actifs/retraités), économiques (croissance, chômage, salaires) et politiques (âge de départ, durée de cotisation, indexation, niveau des pensions). Le Conseil d’orientation des retraites éclaire les projections.

La réforme de 2023 a relevé progressivement l’âge légal de départ à 64 ans et accéléré l’allongement de la durée de cotisation. Le débat porte aussi sur l’équité entre générations, les carrières longues, les petites pensions et la pénibilité.

L’équilibre financier dépend autant des paramètres que de la croissance et de l’emploi.`,
    explanation: `Méthode — Décrire le mécanisme de répartition, les ressources, puis classer les enjeux en démographie, économie et paramètres.

Notions clés — Répartition, cotisations, CSG, régime général, régimes complémentaires, durée d’assurance, taux de liquidation, COR, indexation.

Repères — Code de la sécurité sociale ; réforme de 2023 (âge légal de 64 ans) ; Conseil d’orientation des retraites ; rapport annuel de la Cour des comptes.

Piège — Confondre répartition et capitalisation : le système français est majoritairement un système par répartition, financé par les actifs.`,
  },
  {
    id: 'q-fin-28',
    epreuve: 'epreuve2',
    theme: 'Dette et déficit',
    type: 'cas-pratique',
    bareme: 10,
    statement: `Un État présente les données suivantes pour l’année N :
— recettes totales : 1 400 Md€ ;
— dépenses totales : 1 520 Md€, dont 60 Md€ de charge d’intérêts ;
— PIB : 3 000 Md€ ;
— dette publique : 3 390 Md€.

1) Calculez le solde budgétaire, le solde primaire, le déficit en % du PIB et la dette en % du PIB.
2) Commentez la situation et précisez ce que signifierait un solde primaire positif.`,
    expectedAnswer: `1) Solde budgétaire = 1 400 − 1 520 = −120 Md€, soit un déficit de 120 Md€.
Solde primaire = solde budgétaire + charge d’intérêts = −120 + 60 = −60 Md€. L’État emprunte donc 60 Md€ pour financer des dépenses hors intérêts.
Déficit en % du PIB = 120 / 3 000 = 4,0 %.
Dette en % du PIB = 3 390 / 3 000 = 113 %.

2) Le déficit dépasse le seuil européen de 3 % et la dette celui de 60 %. Le solde primaire est négatif : même sans payer les intérêts, les recettes ne couvrent pas les dépenses. La charge d’intérêts représente 60 / 1 520 ≈ 3,9 % des dépenses totales.

Un solde primaire positif signifierait que les recettes couvrent les dépenses hors intérêts et dégagent une marge pour payer une partie des intérêts. Il ne suffit pas à stabiliser la dette si les taux d’intérêt dépassent la croissance, mais il constitue un indicateur de l’effort budgétaire hors héritage du passé.`,
    explanation: `Méthode — Poser les formules, calculer avec les unités, puis commenter en comparant aux seuils européens et en interprétant le solde primaire.

Notions clés — Solde budgétaire, solde primaire, charge d’intérêts, dette/PIB, déficit/PIB, effort structurel, effet boule de neige.

Repères — Critères de Maastricht (3 % et 60 %) ; pacte de stabilité réformé ; Cour des comptes et INSEE pour les données.

Piège — Additionner les intérêts au lieu de les retrancher : solde primaire = solde budgétaire + intérêts, car on neutralise une charge.`,
  },
  {
    id: 'q-fin-29',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'cas-pratique',
    bareme: 10,
    statement: `Une entreprise réalise un chiffre d’affaires hors taxes de 200 000 €. Elle a acheté pour 120 000 € hors taxes de biens et services soumis à la TVA au taux de 20 %. Elle emploie deux salariés et réalise un bénéfice avant impôt de 30 000 €.

1) Calculez la TVA collectée, la TVA déductible et la TVA à payer.
2) Vérifiez que la TVA à payer correspond à 20 % de la valeur ajoutée.
3) Calculez l’impôt sur les sociétés au taux de 25 % et le bénéfice net.`,
    expectedAnswer: `1) TVA collectée = 200 000 × 20 % = 40 000 €. TVA déductible = 120 000 × 20 % = 24 000 €. TVA à payer = 40 000 − 24 000 = 16 000 €.

2) Valeur ajoutée = chiffre d’affaires − achats = 200 000 − 120 000 = 80 000 €. 20 % de 80 000 = 16 000 €. On retrouve bien la TVA à payer : la TVA frappe la valeur ajoutée, ce qui illustre la neutralité pour l’entreprise.

3) Impôt sur les sociétés = 30 000 × 25 % = 7 500 €. Bénéfice net = 30 000 − 7 500 = 22 500 €.

La TVA n’est pas une charge pour l’entreprise : elle est collectée pour le compte de l’État. L’impôt sur les sociétés, en revanche, est supporté par l’entreprise.`,
    explanation: `Méthode — Calculer la TVA sur les ventes et les achats, faire la différence, puis vérifier par la valeur ajoutée. Distinguer ensuite impôt indirect collecté et impôt direct supporté.

Notions clés — TVA collectée, TVA déductible, TVA à payer, valeur ajoutée, neutralité, impôt sur les sociétés, bénéfice net.

Repères — Art. 256 et 271 du CGI ; taux normal de 20 % ; taux d’IS de 25 %.

Piège — Traiter la TVA à payer comme une charge de l’entreprise : elle est neutre pour le producteur, supportée par le consommateur final.`,
  },
  {
    id: 'q-fin-30',
    epreuve: 'entrainement',
    theme: 'Méthodologie',
    type: 'question-de-cours',
    bareme: 5,
    statement:
      'Comment construire une réponse à une question à réponse courte (QRC) en 20 lignes ? Proposez une méthode concrète.',
    expectedAnswer: `Une QRC efficace suit quatre temps.

1. Une phrase de définition ou de cadrage : répondre immédiatement à la question, en délimitant le sujet.
2. Deux ou trois idées structurées, chacune avec un titre implicite, un mécanisme et un exemple ou un repère juridique.
3. Une phrase de nuance ou de limite : ce que la réponse ne couvre pas, ce qui est discuté.
4. Une conclusion d’une phrase qui répond à la question posée.

Matériellement, compter 20 lignes : 2 lignes d’introduction, 14 à 15 lignes de développement, 2 lignes de nuance et conclusion. Écrire des phrases courtes, une idée par phrase, et éviter les listes sans explication. Les sigles doivent être développés à la première occurrence.

La qualité prime sur la longueur : mieux vaut trois idées justes et illustrées que six affirmations vagues.`,
    explanation: `Méthode — La QRC n’est pas un plan de dissertation : elle doit répondre vite, structurer, illustrer et nuancer. Le correcteur cherche une réponse lisible et dense.

Notions clés — Cadrage, idées structurées, mécanisme, exemple, repère juridique, nuance, conclusion.

Repères — Format de l’épreuve 2 : quatre QRC, 20 lignes maximum, 2 h 30, coefficient 3.

Piège — Remplir les 20 lignes de généralités ou de phrases d’annonce. Chaque ligne doit apporter une information.`,
  },
  {
    id: 'q-fin-31',
    epreuve: 'entrainement',
    theme: 'Méthodologie',
    type: 'question-de-cours',
    bareme: 5,
    statement:
      'Comment organiser les 2 h 30 de l’épreuve 2 pour traiter quatre QRC ? Détaillez la répartition du temps et les réflexes de rédaction.',
    expectedAnswer: `Une répartition possible : 10 minutes de lecture et de choix des questions, puis 30 minutes par question, soit 2 heures, et 20 minutes de relecture.

Pour chaque question : 3 à 4 minutes de plan au brouillon (définition, deux ou trois idées, exemple, nuance), 20 à 22 minutes de rédaction, 3 minutes de relecture. Il faut surveiller le nombre de lignes et ne pas dépasser 20 lignes par réponse.

Réflexes : développer les sigles, dater les réformes, citer un article ou un mécanisme précis, éviter les listes, soigner la première phrase qui donne le ton. Si une question résiste, passer à la suivante et y revenir : mieux vaut quatre réponses moyennes que trois excellentes et une vide.

La note éliminatoire est de 5/20 : il faut donc traiter toutes les questions, même imparfaitement, plutôt que d’en sacrifier une.`,
    explanation: `Méthode — La gestion du temps est une compétence notée indirectement : une copie incomplète ne peut pas compenser par la qualité des autres réponses.

Notions clés — Lecture, sélection, plan, rédaction, relecture, gestion des lignes, note éliminatoire.

Repères — Épreuve 2 : 2 h 30, quatre QRC, 20 lignes, coefficient 3, note inférieure à 5/20 éliminatoire.

Piège — Consacrer 45 minutes à la première question par perfectionnisme et bâcler les trois autres.`,
  },
];
