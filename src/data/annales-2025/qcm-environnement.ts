import type { Question } from '../../lib/types';

const SOURCE = 'annales-2025';

export const ANNALES_2025_ENV_QUESTIONS: Question[] = [
  {
    id: 'annale-2025-qcm-01',
    epreuve: 'epreuve2',
    theme: 'Environnement administratif',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 1 — Selon l’article 8 de la Constitution, les membres du Gouvernement sont nommés par :
1. le Président de l’Assemblée nationale
2. le Président de la République sur proposition du Premier ministre
3. le Président du Sénat
4. le Secrétaire général du Gouvernement`,
    expectedAnswer: `Réponse 2. L’article 8 de la Constitution dispose que « le Président de la République nomme le Premier ministre » et que « sur la proposition du Premier ministre, il nomme les autres membres du Gouvernement ».`,
    explanation: `Notion — Le pouvoir de nomination est un pouvoir propre du chef de l’État, mais il est lié par la proposition du Premier ministre pour les ministres et secrétaires d’État.

Repère — Article 8 de la Constitution du 4 octobre 1958 ; contreseing du Premier ministre pour les nominations ministérielles.

Piège — Le Président nomme librement le Premier ministre, mais pas les autres ministres : la proposition du Premier ministre est une condition de forme substantielle.`,
    example: `Après une démission du Gouvernement, le Président nomme un nouveau Premier ministre, puis signe les décrets de nomination des ministres sur la liste proposée par celui-ci. Un ministre non proposé ne peut pas être nommé.`,
  },
  {
    id: 'annale-2025-qcm-02',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 2 — Parmi les quatre principes budgétaires ci-dessous, trouvez l’intrus.
1. L’annualité
2. La spécialité
3. L’intégrité
4. L’universalité`,
    expectedAnswer: `Réponse 3. Les principes budgétaires classiques sont l’annualité, l’unité, l’universalité et la spécialité, auxquels s’ajoute la sincérité. L’« intégrité » n’est pas un principe budgétaire.`,
    explanation: `Notion — Les principes budgétaires organisent le consentement parlementaire : voter chaque année (annualité), en un seul document (unité), sans affectation des recettes (universalité), avec des crédits affectés à une destination (spécialité).

Repère — Article 34 de la Constitution ; LOLF, articles 1er et 6 à 9 ; Déclaration des droits de l’homme de 1789, article 14.

Piège — Ne pas confondre intégrité (notion comptable de non-compensation des flux) et universalité (non-affectation des recettes).`,
    example: `Un budget qui affecterait le produit d’une taxe à une dépense précise, comme le produit de la taxe sur les tabacs affecté à la santé, déroge à l’universalité : c’est un compte d’affectation spéciale, autorisé par la LOLF.`,
  },
  {
    id: 'annale-2025-qcm-03',
    epreuve: 'epreuve2',
    theme: 'Environnement administratif',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 3 — À quelle période a eu lieu l’acte I de la décentralisation ?
1. Entre 1968 et 1972
2. Entre 1974 et 1978
3. Entre 1982 et 1986
4. Entre 1995 et 1999`,
    expectedAnswer: `Réponse 3. L’acte I de la décentralisation correspond aux lois de 1982-1983, adoptées sous le gouvernement de Pierre Mauroy : lois du 2 mars 1982 (droits et libertés des communes, départements et régions), du 7 janvier et du 22 juillet 1983 (répartition des compétences).`,
    explanation: `Notion — L’acte I transfère l’exécutif départemental et régional aux présidents élus, supprime la tutelle administrative et crée la chambre régionale des comptes.

Repère — Loi du 2 mars 1982 ; lois de 1983 ; acte II en 2003-2004 (révision constitutionnelle du 28 mars 2003, autonomie financière).

Piège — Ne pas confondre 1982 (acte I) avec 2003-2004 (acte II) ni avec la loi NOTRe de 2015 (acte III).`,
    example: `Avant 1982, le préfet exécutait le budget du département ; depuis, c’est le président du conseil départemental qui est l’exécutif et l’ordonnateur, le préfet n’exerçant plus qu’un contrôle de légalité.`,
  },
  {
    id: 'annale-2025-qcm-04',
    epreuve: 'epreuve2',
    theme: 'Environnement administratif',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 4 — Que signifie l’acronyme « EPCI » ?
1. Établissement public de collaboration internationale
2. Établissement public de concertation interne
3. Établissement public de coopération intercommunale
4. Établissement public de consultation intercommunale`,
    expectedAnswer: `Réponse 3. Un EPCI est un établissement public de coopération intercommunale, doté de la personnalité morale, qui regroupe plusieurs communes pour exercer en commun des compétences.`,
    explanation: `Notion — Deux grandes catégories : les EPCI à fiscalité propre (communauté de communes, communauté d’agglomération, communauté urbaine, métropole) et les syndicats (SIVU, SIVOM, syndicats mixtes).

Repère — CGCT, articles L. 5211-1 et suivants ; loi NOTRe du 7 août 2015 ; schéma départemental de coopération intercommunale.

Piège — L’EPCI n’est pas une collectivité territoriale au sens de l’article 72 : c’est un établissement public, même s’il exerce des compétences transférées.`,
    example: `Une communauté d’agglomération gère les déchets, l’eau et les transports pour ses communes membres ; elle perçoit la cotisation foncière des entreprises et verse une attribution de compensation aux communes.`,
  },
  {
    id: 'annale-2025-qcm-05',
    epreuve: 'epreuve2',
    theme: 'Environnement administratif',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 5 — Qu’est-ce que la déconcentration ?
1. Un transfert de missions entre collectivités territoriales
2. Un transfert de missions entre une agence nationale et une autorité indépendante
3. Un transfert de pouvoirs entre administrations
4. Un transfert de pouvoirs entre l’administration centrale et ses représentants locaux`,
    expectedAnswer: `Réponse 4. La déconcentration consiste, pour l’État, à confier des pouvoirs de décision à ses services déconcentrés et à ses représentants locaux — préfets, recteurs, directeurs départementaux — sans créer de personne morale nouvelle.`,
    explanation: `Notion — « Déconcentrer, c’est le même marteau qui frappe, mais on en a raccourci le manche » (Odilon Barrot). La décentralisation, elle, transfère des compétences à des collectivités dotées de la personnalité morale et d’organes élus.

Repère — Décret du 29 avril 1964 sur la déconcentration ; charte de la déconcentration de 1992 ; article 72 de la Constitution.

Piège — Déconcentration et décentralisation ne s’opposent pas : ce sont deux mouvements complémentaires de l’organisation administrative.`,
    example: `Le préfet de département délivre les autorisations d’urbanisme au nom de l’État et engage les crédits des services déconcentrés : il décide localement, mais reste soumis au ministre.`,
  },
  {
    id: 'annale-2025-qcm-06',
    epreuve: 'epreuve2',
    theme: 'Environnement administratif',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 6 — Quelle est la date de création de l’ARCOM (Autorité de régulation de la communication audiovisuelle et numérique) ?
1. Le 1er janvier 2021
2. Le 1er janvier 2022
3. Le 1er janvier 2023
4. Le 1er janvier 2024`,
    expectedAnswer: `Réponse 2. L’ARCOM est née le 1er janvier 2022 de la fusion du CSA (Conseil supérieur de l’audiovisuel) et de la Hadopi, en application de la loi du 25 octobre 2021 relative à la régulation et à la protection de l’accès aux œuvres culturelles à l’ère numérique.`,
    explanation: `Notion — Autorité publique indépendante, l’ARCOM régule l’audiovisuel et le numérique : pluralisme, protection du public, lutte contre la piraterie, supervision des plateformes.

Repère — Loi n° 2021-1382 du 25 octobre 2021 ; prise d’effet au 1er janvier 2022 ; siège à Paris.

Piège — Ne pas confondre l’ARCOM avec la CNIL (données personnelles) ni avec l’Arcep (communications électroniques).`,
    example: `L’ARCOM peut mettre en demeure une chaîne pour manquement à ses obligations de pluralisme, ou demander le retrait d’un contenu illicite à une plateforme vidéo.`,
  },
  {
    id: 'annale-2025-qcm-07',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 7 — Qui élabore la loi de finances ?
1. Le Conseil d’État
2. Les députés
3. Le Gouvernement
4. Les sénateurs`,
    expectedAnswer: `Réponse 3. Le projet de loi de finances est élaboré par le Gouvernement, sous l’autorité du Premier ministre et avec le concours du ministère chargé du budget et de la Direction du budget ; il est adopté en Conseil des ministres puis déposé à l’Assemblée nationale.`,
    explanation: `Notion — Le Gouvernement a l’initiative budgétaire ; le Parlement autorise et contrôle. Les parlementaires peuvent amender, dans les limites de l’article 40 de la Constitution.

Repère — Article 39 et 47 de la Constitution ; LOLF, articles 32 et suivants ; article 49.3.

Piège — Les députés et sénateurs ne « font » pas le budget : ils le votent et l’amendement. Le Conseil d’État est consulté sur les textes, il ne les élabore pas.`,
    example: `Chaque été, les conférences budgétaires arbitrent les demandes des ministères ; le projet est ensuite présenté en Conseil des ministres avant le premier mardi d’octobre.`,
  },
  {
    id: 'annale-2025-qcm-08',
    epreuve: 'epreuve2',
    theme: 'Environnement administratif',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 8 — Selon l’article 72 de la Constitution, le représentant de l’État dans les collectivités territoriales représente :
1. chacun des membres du Gouvernement
2. le ministre de l’Intérieur
3. le Premier ministre
4. le Président de la République`,
    expectedAnswer: `Réponse 1. L’article 72 dispose que, dans les collectivités territoriales, « le représentant de l’État, représentant de chacun des membres du Gouvernement, a la charge des intérêts nationaux, du contrôle administratif et du respect des lois ».`,
    explanation: `Notion — Le préfet de département et le préfet de région représentent l’ensemble du Gouvernement, et non un ministère particulier : c’est la traduction de l’unité de l’État.

Repère — Article 72, alinéa 6, de la Constitution ; décret du 29 avril 2004 relatif aux pouvoirs des préfets.

Piège — Le préfet n’est pas le représentant du seul ministre de l’Intérieur, même s’il est placé sous son autorité administrative.`,
    example: `Le préfet contrôle la légalité des actes d’une commune au nom de l’ensemble du Gouvernement : il peut déférer un acte au tribunal administratif, sans instruire pour un ministère particulier.`,
  },
  {
    id: 'annale-2025-qcm-09',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 9 — Quel texte consacre le principe de consentement à l’impôt ?
1. La Constitution de la Ve République de 1958
2. La Convention européenne des droits de l’homme de 1953
3. La Déclaration des droits de l’homme et du citoyen de 1789
4. Le Préambule de la Constitution de 1946`,
    expectedAnswer: `Réponse 3. L’article 14 de la Déclaration des droits de l’homme et du citoyen de 1789 dispose que « tous les citoyens ont le droit de constater, par eux-mêmes ou par leurs représentants, la nécessité de la contribution publique, de la consentir librement, d’en suivre l’emploi ».`,
    explanation: `Notion — Le consentement à l’impôt fonde la compétence fiscale du Parlement et le contrôle de l’emploi des fonds publics.

Repère — DDHC de 1789, articles 13 et 14 ; article 34 de la Constitution, qui renvoie aux lois de finances ; bloc de constitutionnalité.

Piège — La Constitution de 1958 organise la procédure budgétaire, mais le principe lui-même vient de 1789, auquel le Préambule de 1958 renvoie.`,
    example: `Lorsqu’un impôt est créé, il doit l’être par une loi votée par le Parlement : c’est la traduction directe de l’article 14, et le Conseil constitutionnel censure une imposition créée par voie réglementaire.`,
  },
  {
    id: 'annale-2025-qcm-10',
    epreuve: 'epreuve2',
    theme: 'Dette et déficit',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 10 — Selon l’Insee, quelle part du PIB représente le déficit de la France en 2023 ?
1. 3,1 %
2. 4,2 %
3. 5,5 %
4. 7,5 %`,
    expectedAnswer: `Réponse 3. Le déficit public de la France s’élève à 5,5 % du PIB en 2023, après 4,8 % en 2022. Il a ensuite été ramené à 5,8 % en 2024 puis 5,1 % en 2025.`,
    explanation: `Notion — Déficit public au sens de Maastricht, ensemble des administrations publiques, en pourcentage du PIB.

Repère — Insee, comptes des administrations publiques : 5,5 % en 2023 ; 5,8 % en 2024 ; 5,1 % en 2025 (152,5 Md€) ; dette à 115,7 % du PIB fin 2025.

Piège — Ne pas confondre le déficit de l’État (environ 128 Md€ en 2025) avec le déficit de l’ensemble des administrations publiques.`,
    example: `Un déficit de 5,5 % du PIB représente environ 160 milliards d’euros pour une économie de 2 900 milliards : c’est le montant que l’État et les administrations doivent emprunter sur les marchés.`,
  },
  {
    id: 'annale-2025-qcm-11',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 11 — En quelle année l’Union européenne a-t-elle reçu le prix Nobel de la paix ?
1. 2001
2. 2004
3. 2007
4. 2012`,
    expectedAnswer: `Réponse 4. Le prix Nobel de la paix 2012 a été décerné à l’Union européenne pour sa contribution à la paix, à la réconciliation, à la démocratie et aux droits de l’homme en Europe.`,
    explanation: `Notion — Distinction symbolique accordée au moment de la crise de la zone euro, en reconnaissance de l’œuvre de pacification depuis 1950.

Repère — Prix Nobel de la paix 2012 ; Communauté européenne du charbon et de l’acier (1951), traités de Rome (1957), acte unique (1986), Maastricht (1992), Lisbonne (2007).

Piège — Ne pas confondre le prix de l’Union européenne (2012) avec celui de personnalités européennes.`,
    example: `Le comité norvégien a salué en 2012 le fait que « depuis soixante ans, l’UE contribue à la paix et à la réconciliation » : c’est un argument souvent cité dans les copies sur les finalités de l’intégration.`,
  },
  {
    id: 'annale-2025-qcm-12',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 12 — De combien de commissaires est composée la Commission européenne ?
1. 24
2. 25
3. 26
4. 27`,
    expectedAnswer: `Réponse 4. La Commission compte un commissaire par État membre, soit 27 depuis le Brexit, y compris sa présidente et les vice-présidents.`,
    explanation: `Notion — La Commission européenne est l’organe exécutif de l’Union : elle propose les textes, exécute le budget et veille au respect des traités. Les commissaires sont proposés par les États et approuvés par le Parlement européen.

Repère — Article 17 du traité sur l’Union européenne ; Commission von der Leyen (2019-2024), puis seconde Commission depuis 2024 ; 27 membres.

Piège — Le nombre de commissaires a longtemps été égal au nombre d’États (28 avant 2020) ; le traité de Lisbonne prévoyait une réduction, qui n’a pas été mise en œuvre.`,
    example: `Le commissaire français siège à la Commission aux côtés de vingt-six autres commissaires ; chaque portefeuille est attribué par la présidente, puis validé par le Parlement.`,
  },
  {
    id: 'annale-2025-qcm-13',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 13 — Quelle est la contribution de la France à l’Union européenne en 2024 ?
1. 21,6 milliards
2. 22,5 milliards
3. 23,1 milliards
4. 23,9 milliards`,
    expectedAnswer: `Réponse 1. Le prélèvement sur recettes au profit de l’Union européenne inscrit en loi de finances initiale pour 2024 s’élève à 21,6 milliards d’euros (21,61 Md€). L’exécution a été un peu plus élevée, à 22,3 Md€, et la contribution totale, droits de douane compris, atteint environ 24,3 Md€.`,
    explanation: `Notion — La contribution française prend la forme d’un prélèvement sur les recettes de l’État, complété par les droits de douane perçus pour le compte de l’Union. Elle repose sur trois ressources : RNB, TVA et contribution plastique.

Repère — LFI 2024, article 164 : 21,61 Md€ ; exécution 2024 : 22,28 Md€ ; contribution totale 2024 : 24,3 Md€ selon la Direction du budget ; LFI 2025 : 23,1 Md€.

Piège — La question porte sur le montant voté en 2024, pas sur l’exécution ni sur la contribution nette. Les quatre montants proposés correspondent à des notions différentes : 21,6 (LFI 2024), 22,5 (exécution), 23,1 (LFI 2025), 23,9 (exécution 2023).`,
    example: `Dans le budget de l’État, le PSR-UE est déduit des recettes : une hausse de la contribution européenne réduit d’autant les recettes nettes disponibles pour les dépenses nationales.`,
  },
  {
    id: 'annale-2025-qcm-14',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 14 — Quel est le dernier traité adopté par l’Union européenne ?
1. Traité d’Amsterdam
2. Traité de Lisbonne
3. Traité de Maastricht
4. Traité de Rome`,
    expectedAnswer: `Réponse 2. Le traité de Lisbonne, signé le 13 décembre 2007 et entré en vigueur le 1er décembre 2009, est le dernier traité modificatif de l’Union.`,
    explanation: `Notion — Le traité de Lisbonne réforme les institutions après l’échec du projet de Constitution européenne (2005) : président stable du Conseil européen, haut représentant, Parlement renforcé, charte des droits fondamentaux.

Repère — Traités : Rome (1957), Maastricht (1992), Amsterdam (1997), Nice (2001), Lisbonne (2007).

Piège — Le traité de Lisbonne n’est pas une Constitution : il modifie les traités existants. Aucun traité majeur n’a été adopté depuis.`,
    example: `C’est le traité de Lisbonne qui a créé la présidence stable du Conseil européen et renforcé le rôle du Parlement européen dans la procédure législative ordinaire.`,
  },
  {
    id: 'annale-2025-qcm-15',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 15 — En quelle année a été mise en place la Politique agricole commune ?
1. 1951
2. 1957
3. 1962
4. 1965`,
    expectedAnswer: `Réponse 3. La PAC est mise en place en 1962, avec la création du Fonds européen d’orientation et de garantie agricole (FEOGA) et les premières organisations communes de marché.`,
    explanation: `Notion — La PAC repose sur trois principes historiques : unité de marché, préférence communautaire, solidarité financière. Elle est aujourd’hui recentrée sur les paiements directs, le développement rural et les exigences environnementales.

Repère — Traité de Rome (1957), conférence de Stresa (1958), règlements de 1962 ; réformes de 1992, 2003, 2013 et 2021.

Piège — 1957 est la date du traité qui prévoit la PAC ; 1962 celle de sa mise en œuvre. La question porte sur la mise en place.`,
    example: `Les premières organisations communes de marché fixent un prix unique pour les céréales : c’est le début de la PAC, qui absorbe encore aujourd’hui un tiers du budget de l’Union.`,
  },
  {
    id: 'annale-2025-qcm-16',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 16 — Quelle est la principale mission de la Banque centrale européenne ?
1. Gérer les dossiers de surendettement des particuliers
2. Promouvoir la coopération monétaire internationale
3. Soutenir les pays en voie de développement
4. Veiller à la stabilité des prix`,
    expectedAnswer: `Réponse 4. L’article 127 du traité sur le fonctionnement de l’Union européenne fixe comme objectif principal de la BCE le maintien de la stabilité des prix, avec un objectif d’inflation de 2 % à moyen terme.`,
    explanation: `Notion — La BCE conduit la politique monétaire de la zone euro : taux directeurs, refinancement des banques, gestion des réserves. Elle est indépendante et ne finance pas les États.

Repère — Article 127 TFUE ; BCE créée en 1998, euro en 1999 ; objectif de 2 % ; mandat de Christine Lagarde.

Piège — Le surendettement relève de la Banque de France (commission de surendettement), pas de la BCE. La coopération monétaire internationale est une mission du FMI.`,
    example: `Lorsque l’inflation dépasse 2 %, la BCE relève ses taux directeurs, ce qui renchérit le crédit et pèse sur la charge de la dette des États : c’est le lien direct entre politique monétaire et finances publiques.`,
  },
  {
    id: 'annale-2025-qcm-17',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 17 — En 2024, combien y a-t-il d’États membres dans l’Union européenne ?
1. 25
2. 26
3. 27
4. 28`,
    expectedAnswer: `Réponse 3. Depuis le retrait du Royaume-Uni le 31 janvier 2020, l’Union compte 27 États membres.`,
    explanation: `Notion — Élargissements successifs : 6 fondateurs (1957), puis 9 (1973), 10 (1981), 12 (1986), 15 (1995), 25 (2004), 27 (2007), 28 (2013), retour à 27 en 2020.

Repère — Traité de Lisbonne, article 49 (adhésion) ; article 50 (retrait) ; candidats officiels : Ukraine, Moldavie, pays des Balkans, Turquie (gelée), Géorgie.

Piège — 28 correspond à la période 2013-2020 ; ne pas l’utiliser pour 2024.`,
    example: `Le Parlement européen compte 720 sièges depuis 2024, répartis entre les 27 États selon la proportionnalité dégressive : la France dispose de 81 sièges.`,
  },
  {
    id: 'annale-2025-qcm-18',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 18 — Comment sont élus les députés européens ?
1. Au suffrage universel direct
2. Au suffrage universel indirect
3. Au scrutin mixte
4. Au scrutin proportionnel`,
    expectedAnswer: `Réponse 1. Les députés européens sont élus au suffrage universel direct depuis 1979, pour un mandat de cinq ans. En France, l’élection se fait à la représentation proportionnelle, dans une circonscription nationale unique depuis 2019.`,
    explanation: `Notion — Le mode de scrutin relève de chaque État, mais doit respecter des principes communs : suffrage direct, libre et secret, proportionnalité.

Repère — Acte du 20 septembre 1976 ; premières élections au suffrage direct en 1979 ; article 14 du traité sur l’Union européenne ; élections de juin 2024.

Piège — Les réponses 1 et 4 sont toutes deux exactes dans le cas français : la question porte sur le mode d’élection (direct), le scrutin proportionnel étant la technique de répartition des sièges. C’est la réponse 1 qui est attendue.`,
    example: `En juin 2024, les électeurs français ont élu 81 députés sur une liste nationale, à la proportionnelle : suffrage direct, scrutin proportionnel, un seul tour.`,
  },
  {
    id: 'annale-2025-qcm-19',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 19 — Parmi les ressources suivantes de l’Union européenne, trouvez l’intrus.
1. Les amendes infligées aux entreprises qui enfreignent les règles de concurrence
2. La contribution des États membres fondée sur la taxe sur la valeur ajoutée
3. La contribution des États membres fondée sur le revenu brut national
4. Les droits de douane`,
    expectedAnswer: `Réponse 1. Les ressources propres de l’Union sont les droits de douane (ressources traditionnelles), la ressource TVA, la ressource RNB et la contribution plastique. Les amendes sont des « autres recettes », versées au budget mais non constitutives d’une catégorie de ressource propre.`,
    explanation: `Notion — Les ressources propres assurent l’autonomie financière de l’Union : elles lui appartiennent et ne dépendent pas d’une contribution volontaire des États.

Repère — Décision ressources propres de 2020 ; règlement (UE, Euratom) 2020/2053 ; ressource RNB = la plus importante (environ 70 %).

Piège — Les amendes représentent un montant significatif, mais elles sont irrégulières et ne figurent pas parmi les quatre catégories de ressources propres.`,
    example: `Une amende de 4 milliards infligée à un groupe pour entente est encaissée par la Commission et vient en déduction des contributions des États, mais elle n’est pas budgétée comme une ressource propre prévisible.`,
  },
  {
    id: 'annale-2025-qcm-20',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 20 — En quelle année a été mise en place la Cour européenne des droits de l’homme ?
1. 1952
2. 1959
3. 1989
4. 2004`,
    expectedAnswer: `Réponse 2. La Cour européenne des droits de l’homme, instituée par la Convention de sauvegarde des droits de l’homme et des libertés fondamentales signée en 1950, a été mise en place en 1959 et siège à Strasbourg.`,
    explanation: `Notion — Juridiction du Conseil de l’Europe, et non de l’Union européenne : elle contrôle le respect de la Convention par les 46 États parties.

Repère — Convention de 1950 ; Cour installée en 1959 ; Cour unique depuis 1998 ; siège à Strasbourg.

Piège — Ne pas confondre la CEDH (Conseil de l’Europe, 46 États) avec la Cour de justice de l’Union européenne (Luxembourg, 27 États).`,
    example: `Un justiciable français peut saisir la CEDH après épuisement des voies de recours internes, par exemple pour dénoncer la durée excessive d’une procédure.`,
  },
];
