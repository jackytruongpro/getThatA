import type { Question } from '../lib/types';

/**
 * Culture numérique et administration de demain.
 *
 * Les sujets portent sur les notions effectivement attendues d'un candidat
 * aux concours de la DGFiP : protection des données, cybersécurité,
 * dématérialisation, identité numérique, intelligence artificielle et
 * souveraineté. Ils sont classés dans l'épreuve « entraînement ».
 */
export const NUMERIQUE_QUESTIONS: Question[] = [
  {
    id: 'q-num-01',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quels sont les principes du règlement général sur la protection des données (RGPD) ? Comment s’appliquent-ils à une administration fiscale ?',
    expectedAnswer: `Le RGPD repose sur plusieurs principes cumulatifs : licéité, loyauté et transparence ; limitation des finalités ; minimisation des données ; exactitude ; limitation de la conservation ; intégrité et confidentialité ; responsabilité du responsable de traitement.

Une administration fiscale ne traite pas les données par consentement, mais parce que le traitement est nécessaire à l’exercice d’une mission d’intérêt public ou au respect d’une obligation légale. Elle doit néanmoins informer les usagers, ne collecter que les données utiles au contrôle ou au calcul de l’impôt, fixer des durées de conservation précises et garantir la sécurité des fichiers. Le contrôle des accès, la traçabilité des consultations et la formation des agents sont essentiels, car les données fiscales sont sensibles.

Les droits des personnes (accès, rectification, effacement, limitation) s’exercent dans les limites prévues par la loi, notamment lorsque la conservation est nécessaire au contrôle fiscal.`,
    explanation: `Méthode — Énoncer les principes, puis les appliquer au cas particulier de l’administration : base légale, finalité, minimisation, sécurité. Ne pas se contenter de réciter les droits.

Notions clés — Responsable de traitement, sous-traitant, base légale, finalité, minimisation, durée de conservation, sécurité, délégué à la protection des données (DPO), analyse d’impact, registre des traitements.

Repères — Règlement (UE) 2016/679 du 27 avril 2016 ; loi Informatique et libertés du 6 janvier 1978 modifiée ; CNIL ; art. 6 et 9 du RGPD pour les bases légales.

Piège — Croire que le consentement est toujours obligatoire : il ne l’est pas lorsque le traitement repose sur une obligation légale ou une mission d’intérêt public.`,
  },
  {
    id: 'q-num-02',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quelles sont les missions et les pouvoirs de la CNIL ? Comment articule-t-elle contrôle et accompagnement ?',
    expectedAnswer: `La Commission nationale de l’informatique et des libertés est l’autorité administrative indépendante chargée de veiller à la protection des données personnelles.

Elle informe et conseille les responsables de traitement, publics comme privés : elle publie des référentiels, répond aux demandes, délivre des labels et accompagne les projets. Elle contrôle les traitements, sur plainte, sur saisine ou de sa propre initiative, et dispose de pouvoirs d’enquête (visite, audition, accès aux locaux et aux données).

Ses pouvoirs de sanction sont réels : avertissement, mise en demeure, limitation ou suspension du traitement, amende administrative pouvant atteindre 4 % du chiffre d’affaires mondial ou 20 millions d’euros pour les manquements les plus graves. Elle coopère avec les autres autorités européennes au sein du comité européen de la protection des données.

Son action combine donc prévention et répression, avec une priorité croisée : accompagner les acteurs de bonne foi, sanctionner les manquements persistants.`,
    explanation: `Méthode — Distinguer les fonctions (informer, contrôler, sanctionner, coopérer) et illustrer chaque pouvoir par un acte concret.

Notions clés — Autorité administrative indépendante, pouvoir d’enquête, mise en demeure, sanction, label, référentiel, DPO, guichet unique européen, comité européen de la protection des données.

Repères — Loi Informatique et libertés de 1978 ; RGPD ; art. 57 et 58 du RGPD pour les missions et pouvoirs ; procédure de sanction contradictoire.

Piège — Présenter la CNIL comme un simple organe consultatif : elle dispose de véritables pouvoirs de contrôle et de sanction.`,
  },
  {
    id: 'q-num-03',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce qu’une cyberattaque ? Décrivez les principales menaces et les moyens de protection d’une administration.',
    expectedAnswer: `Une cyberattaque est une tentative d’accès, de perturbation ou de destruction d’un système d’information, généralement pour obtenir un avantage, une rançon ou des données.

Les menaces principales sont l’hameçonnage, qui vise à obtenir des identifiants ; le rançongiciel, qui chiffre les données et exige un paiement ; l’exploitation de vulnérabilités non corrigées ; l’attaque par déni de service ; l’intrusion persistante, qui installe un accès durable ; et la fraude au président ou au fournisseur, qui manipule un agent pour obtenir un virement.

La protection repose sur une défense en profondeur : sensibilisation des agents, authentification forte, cloisonnement des réseaux, mises à jour, sauvegardes testées et déconnectées, journalisation, détection des incidents, plan de continuité et exercices de crise. La gestion de crise et la notification à l’ANSSI sont indispensables, de même que le signalement des incidents au niveau européen.

La cybersécurité est donc autant organisationnelle que technique.`,
    explanation: `Méthode — Définir, classer les menaces (hameçonnage, rançongiciel, intrusion, déni de service), puis répondre par des mesures organisées en prévention, détection, réaction et rétablissement.

Notions clés — ANSSI, CERT-FR, hameçonnage, rançongiciel, authentification multifacteur, moindre privilège, sauvegarde 3-2-1, plan de continuité d’activité, notification d’incident, NIS 2.

Repères — ANSSI créée en 2009 ; directive NIS 2 (2022) ; règlement DORA pour le secteur financier ; guide d’hygiène informatique de l’ANSSI.

Piège — Répondre uniquement par la technique en oubliant la sensibilisation et la gestion de crise, qui sont décisives.`,
  },
  {
    id: 'q-num-04',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que FranceConnect ? Quels sont ses avantages et ses limites pour l’accès aux services publics ?',
    expectedAnswer: `FranceConnect est un dispositif d’identification numérique qui permet à un usager d’utiliser un compte existant — impots.gouv, Assurance maladie, La Poste, Mobileconnect et moi — pour se connecter à de nombreux services publics et privés partenaires.

Ses avantages sont la simplification de l’accès (un seul identifiant pour plusieurs démarches), la réduction du nombre de mots de passe, la fiabilité de l’identité vérifiée par un fournisseur agréé et la sécurité renforcée par la délégation de l’authentification. FranceConnect+ ajoute un niveau d’identification plus élevé pour les démarches sensibles.

Ses limites tiennent à la dépendance aux fournisseurs d’identité, à l’exclusion des personnes sans compte numérique ou peu à l’aise avec les outils, à la nécessité d’une couverture large des services et aux risques de hameçonnage ciblant les comptes. Le dispositif ne remplace pas l’accompagnement des usagers ni les canaux alternatifs.

FranceConnect est un facilitateur, pas une politique complète d’inclusion numérique.`,
    explanation: `Méthode — Définir le mécanisme (fédération d’identités), puis évaluer du point de vue de l’usager, de l’administration et de la sécurité.

Notions clés — Fédération d’identité, fournisseur d’identité, fournisseur de service, authentification, niveau de garantie, FranceConnect+, inclusion numérique.

Repères — FranceConnect lancé en 2016 ; opéré par la DINUM ; FranceConnect+ pour les démarches sensibles ; eIDAS pour la reconnaissance européenne de l’identité numérique.

Piège — Confondre FranceConnect (identification) avec un espace de stockage de documents ou avec la signature électronique.`,
  },
  {
    id: 'q-num-05',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que le cloud computing ? Quels critères doivent guider le choix d’un nuage public, privé ou hybride pour une administration ?',
    expectedAnswer: `Le cloud computing est la mise à disposition, par le réseau, de ressources informatiques — calcul, stockage, logiciels — à la demande et selon un modèle payant à l’usage.

On distingue le nuage public, mutualisé chez un fournisseur ; le nuage privé, dédié à une organisation ; et le nuage hybride, qui combine les deux. Les modèles de service vont de l’infrastructure (IaaS) au logiciel (SaaS), en passant par la plateforme (PaaS).

Pour une administration, le choix dépend de la sensibilité des données, des exigences de souveraineté, de la réversibilité, du coût total, de la sécurité, de la localisation et du cadre juridique. Les données fiscales ou de santé ne peuvent pas être placées n’importe où : le cloud dit « de confiance » et les offres qualifiées par l’ANSSI, comme SecNumCloud, apportent des garanties. Il faut aussi prévoir la sortie du contrat, la portabilité et l’audit.

Le cloud n’est donc pas seulement un choix technique : c’est un choix de souveraineté et de maîtrise des risques.`,
    explanation: `Méthode — Définir, distinguer les modèles (public, privé, hybride ; IaaS, PaaS, SaaS), puis proposer des critères de décision hiérarchisés.

Notions clés — IaaS, PaaS, SaaS, réversibilité, portabilité, localisation des données, SecNumCloud, cloud de confiance, coût total de possession, dépendance fournisseur.

Repères — Doctrine « cloud au centre » de l’État (2021) ; label SecNumCloud de l’ANSSI ; règlement européen sur les données (Data Act) ; RGPD et transferts hors UE.

Piège — Raisonner uniquement sur le prix : le coût de sortie et les risques juridiques peuvent dépasser l’économie apparente.`,
  },
  {
    id: 'q-num-06',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que l’open data ? Quels enjeux présente l’ouverture des données publiques ?',
    expectedAnswer: `L’open data est la mise à disposition libre et gratuite de données publiques, dans un format ouvert et réutilisable, par une licence qui en autorise la réutilisation.

Il repose sur plusieurs principes : données accessibles à tous, sans demande préalable, dans un format exploitable par machine, avec une documentation et une licence claire. En France, la loi pour une République numérique de 2016 a posé un principe d’ouverture par défaut, avec des exceptions pour les données personnelles, les secrets protégés et la sécurité.

Les enjeux sont démocratiques (transparence, redevabilité, contrôle citoyen), économiques (création de services et d’entreprises, innovation) et administratifs (amélioration de la qualité des données, simplification). L’ouverture peut aussi poser des risques : réidentification des personnes, mauvaise interprétation, coût de mise en qualité.

L’open data doit donc être équilibré : ouvrir largement, mais protéger les données personnelles et la sécurité.`,
    explanation: `Méthode — Définir, énoncer les principes, puis organiser les enjeux en trois catégories : démocratie, économie, administration. Terminer par les limites.

Notions clés — Donnée ouverte, format ouvert, licence, API, data.gouv.fr, Etalab, réutilisation, anonymisation, secret protégé.

Repères — Directive européenne sur les données ouvertes (2019/1024) ; loi pour une République numérique du 7 octobre 2016 ; data.gouv.fr ; Etalab au sein de la DINUM.

Piège — Confondre open data et big data : l’un est une politique d’ouverture, l’autre une pratique d’exploitation de volumes massifs de données.`,
  },
  {
    id: 'q-num-07',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quels usages l’administration peut-elle faire de l’intelligence artificielle ? Quels garde-fous sont nécessaires ?',
    expectedAnswer: `L’intelligence artificielle peut aider l’administration à traiter de grands volumes de données : orientation des usagers, détection de fraudes ou d’anomalies, aide à la décision, extraction d’informations de documents, traduction, synthèse et assistance aux agents.

Ces usages doivent respecter plusieurs garde-fous. La décision administrative individualisée ne peut pas reposer sur un algorithme sans intervention humaine : le droit à une décision explicable et le contrôle de l’agent sont essentiels. Il faut garantir la qualité et la représentativité des données d’apprentissage, éviter les biais discriminatoires, assurer la transparence sur l’usage de l’IA et permettre la contestation. Les données personnelles doivent être protégées et les traitements documentés.

Le règlement européen sur l’intelligence artificielle classe certains usages à haut risque, notamment dans l’accès aux services publics essentiels, et impose des obligations renforcées : évaluation des risques, documentation, supervision humaine, journalisation.

L’IA est donc un outil d’appui, jamais un substitut à la responsabilité administrative.`,
    explanation: `Méthode — Distinguer les usages (gestion, aide à la décision, relation usager) des garanties (humain dans la boucle, transparence, non-discrimination, sécurité).

Notions clés — IA générative, apprentissage automatique, biais, explicabilité, décision automatisée, supervision humaine, AI Act, données d’entraînement.

Repères — Règlement (UE) 2024/1689 sur l’intelligence artificielle ; RGPD (art. 22 sur les décisions automatisées) ; CNIL, recommandations sur l’IA ; DINUM, guide d’usage de l’IA dans l’administration.

Piège — Croire que l’IA peut décider seule d’une sanction ou d’un droit : la décision administrative doit rester imputable à une autorité et motivée.`,
  },
  {
    id: 'q-num-08',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que la blockchain ? Quels usages publics sont pertinents et quelles en sont les limites ?',
    expectedAnswer: `La blockchain est un registre distribué et infalsifiable : les transactions sont enregistrées dans des blocs chaînés par cryptographie, répliqués sur de nombreux nœuds et validés selon un consensus.

Ses propriétés sont la traçabilité, l’intégrité, l’horodatage et la transparence, avec une gouvernance souvent décentralisée. Elle peut être publique ou privée, avec ou sans permission.

Les usages publics pertinents concernent la traçabilité de chaînes de valeur, l’horodatage de documents, la certification de diplômes ou de titres, la gestion de registres partagés entre administrations et la traçabilité de dépenses. En revanche, elle n’est pas adaptée à tous les besoins : une base de données classique suffit lorsque les acteurs se font confiance.

Les limites sont la consommation énergétique des blockchains publiques, la faible vitesse, la complexité juridique, la protection des données personnelles (droit à l’effacement difficile), la gouvernance et le coût. La blockchain ne garantit pas la véracité de l’information à l’entrée : un certificat faux reste faux une fois inscrit.

C’est un outil de confiance technique, pas une solution universelle.`,
    explanation: `Méthode — Définir le mécanisme, distinguer public/privé et avec/sans permission, puis évaluer les cas d’usage avant de conclure sur les limites.

Notions clés — Registre distribué, bloc, hash, consensus, nœud, smart contract, blockchain permissionnée, horodatage, oracle.

Repères — Blockchain publique Bitcoin (2008) ; cas d’usage publics : certification, traçabilité ; règlement européen MiCA pour les crypto-actifs ; RGPD et droit à l’effacement.

Piège — Présenter la blockchain comme indisponible ou comme la solution à tout problème de confiance : la question préalable est celle du besoin réel.`,
  },
  {
    id: 'q-num-09',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que la signature électronique ? Quels sont ses niveaux et sa valeur juridique ?',
    expectedAnswer: `La signature électronique est un procédé technique permettant d’identifier le signataire d’un document et de garantir l’intégrité de celui-ci. Elle repose sur un certificat électronique et un dispositif de création de signature.

Le règlement eIDAS distingue trois niveaux : la signature électronique simple, la signature électronique avancée, qui est liée uniquement au signataire et détecte toute modification, et la signature électronique qualifiée, fondée sur un certificat qualifié et un dispositif de création qualifié.

La signature qualifiée a la même valeur juridique qu’une signature manuscrite dans toute l’Union européenne. La signature simple est recevable comme preuve, mais sa force probante est appréciée par le juge. Pour les actes administratifs, le décret relatif à la signature électronique et le référentiel général de sécurité encadrent les exigences.

La signature électronique ne garantit pas la véracité du contenu : elle garantit l’identité du signataire et l’absence de modification après signature.`,
    explanation: `Méthode — Distinguer identification, intégrité et valeur probante ; classer les trois niveaux eIDAS et donner leur effet juridique.

Notions clés — eIDAS, certificat qualifié, signature avancée, signature qualifiée, horodatage, intégrité, force probante, RGS.

Repères — Règlement (UE) n° 910/2014 (eIDAS), révisé en 2024 ; décret n° 2017-1416 du 28 septembre 2017 ; référentiel général de sécurité de l’ANSSI.

Piège — Confondre signature électronique et scan d’une signature manuscrite : un simple image n’offre ni identification fiable ni garantie d’intégrité.`,
  },
  {
    id: 'q-num-10',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que l’archivage électronique ? Quelles garanties doit-il apporter pour avoir une valeur probante ?',
    expectedAnswer: `L’archivage électronique est la conservation à long terme de documents numériques, avec les métadonnées nécessaires à leur compréhension, à leur authentification et à leur traçabilité.

Il ne se confond pas avec la sauvegarde : la sauvegarde protège contre la perte, l’archivage garantit la conservation durable et l’intégrité des documents. Il repose sur un système d’archivage électronique (SAE) qui assure la capture, le classement, la conservation, la sécurité et la restitution.

Pour avoir une valeur probante, l’archivage doit garantir l’intégrité du document, l’identification de son auteur, l’horodatage, la traçabilité des accès et des opérations, la pérennité du format et la sécurité du système. Le référentiel général d’interopérabilité et de sécurité (RGIS) et le référentiel d’archivage électronique encadrent ces exigences.

L’archivage doit aussi respecter les durées de conservation et les obligations d’élimination, notamment au regard du RGPD et des règles d’archivage public.`,
    explanation: `Méthode — Opposer archivage et sauvegarde, décrire le cycle de vie du document, puis énumérer les garanties de valeur probante.

Notions clés — SAE, métadonnées, intégrité, horodatage, empreinte, format pérenne, durée de conservation, élimination, valeur probante.

Repères — Code du patrimoine ; référentiel général d’interopérabilité et de sécurité (RGIS) ; norme NF Z42-013 ; service interministériel des archives de France.

Piège — Assimiler archivage et stockage : stocker un fichier sans métadonnées ni contrôle d’intégrité ne suffit pas à établir sa valeur probante.`,
  },
  {
    id: 'q-num-11',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'La dématérialisation des services publics peut-elle exclure certains usagers ? Comment concilier numérique et accessibilité ?',
    expectedAnswer: `La dématérialisation réduit les coûts et simplifie de nombreuses démarches, mais elle peut exclure les personnes âgées, isolées, précaires, en situation de handicap ou dépourvues de compétences numériques.

L’exclusion est multiple : absence d’équipement ou de connexion, illectronisme, difficultés d’authentification, complexité des formulaires, barrière de la langue, handicap moteur ou cognitif. Elle produit un « non-recours » aux droits, c’est-à-dire des personnes qui renoncent à une prestation à laquelle elles ont droit.

Pour concilier numérique et accessibilité, il faut garantir un principe de non-exclusivité : maintenir un canal téléphonique, papier ou un accueil physique, proposer un accompagnement humain, développer les espaces France Services, respecter les référentiels d’accessibilité (RGAA, WCAG) et concevoir des parcours simples et testés avec les usagers.

Le numérique doit être un levier d’inclusion, pas une condition d’accès aux droits.`,
    explanation: `Méthode — Identifier les publics et les causes de l’exclusion, puis proposer des réponses organisationnelles, techniques et humaines.

Notions clés — Illectronisme, non-recours, fracture numérique, accessibilité, RGAA, France Services, conception universelle, accompagnement.

Repères — Défenseur des droits, rapports sur la dématérialisation ; loi pour une République numérique (2016) ; référentiel général d’amélioration de l’accessibilité (RGAA) ; France Services.

Piège — Répondre uniquement par « il faut former les usagers » : l’accessibilité est d’abord une obligation de conception pour l’administration.`,
  },
  {
    id: 'q-num-12',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Que prévoient le règlement sur les services numériques (DSA) et le règlement sur les marchés numériques (DMA) ?',
    expectedAnswer: `Le DSA (Digital Services Act) encadre les services intermédiaires en ligne : plateformes, places de marché, réseaux sociaux, moteurs de recherche. Il impose des obligations de transparence, de modération des contenus illicites, de signalement, de traçabilité des annonceurs et, pour les très grandes plateformes, des audits de risque et une supervision renforcée. Il vise à protéger les utilisateurs sans censurer la parole légitime.

Le DMA (Digital Markets Act) s’attaque aux « contrôleurs d’accès », c’est-à-dire aux grandes plateformes qui occupent une position structurante. Il leur impose des obligations d’interopérabilité, de non-auto-favoritisme, de liberté de choix et d’accès aux données, afin de rétablir la concurrence.

Les deux textes sont complémentaires : le DSA protège les utilisateurs et la société, le DMA rétablit la contestabilité des marchés. Leur mise en œuvre est confiée à des autorités nationales et à la Commission européenne, avec des amendes pouvant atteindre plusieurs pour cent du chiffre d’affaires mondial.`,
    explanation: `Méthode — Distinguer clairement l’objet de chaque texte : DSA = contenus et sécurité des utilisateurs ; DMA = concurrence et contrôleurs d’accès.

Notions clés — Service intermédiaire, très grande plateforme, contrôleur d’accès, modération, transparence, interopérabilité, auto-favoritisme, autorité de coordination.

Repères — DSA : règlement (UE) 2022/2065 ; DMA : règlement (UE) 2022/1925 ; entrée en application progressive en 2023-2024 ; ARCOM en France pour le DSA.

Piège — Inverser les deux sigles. Le DSA ne traite pas de la concurrence et le DMA ne traite pas de la modération des contenus.`,
  },
  {
    id: 'q-num-13',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce qu’un logiciel libre ? Quels sont ses avantages et ses limites pour une administration ?',
    expectedAnswer: `Un logiciel libre est un logiciel dont la licence garantit quatre libertés : l’exécuter pour tout usage, étudier son code source, le modifier et redistribuer des copies, y compris modifiées. Il ne s’oppose pas au logiciel gratuit : un logiciel libre peut être payant, et un logiciel gratuit peut être propriétaire.

Pour une administration, les avantages sont la maîtrise du code et de la dépendance fournisseur, la possibilité d’audit de sécurité, la réutilisation et la mutualisation entre administrations, la transparence et la maîtrise des coûts à long terme. La DINUM encourage d’ailleurs les logiciels libres dans la sphère publique.

Les limites tiennent au coût d’intégration et de support, à la nécessité de compétences internes, à la gouvernance des communautés, à la maintenance des forks et à la responsabilité juridique. Un logiciel libre n’est pas exempt de vulnérabilités.

Le choix doit donc être fonctionnel : comparer le coût total, la sécurité, le support et la capacité à faire évoluer la solution.`,
    explanation: `Méthode — Définir par les quatre libertés, puis évaluer le coût total de possession plutôt que le seul prix de la licence.

Notions clés — Logiciel libre, code source, licence GPL, MIT, Apache, fork, communs numériques, coût total de possession, dépendance fournisseur.

Repères — Définition de la Free Software Foundation ; circulaire de 2012 et guide de la DINUM sur les logiciels libres ; licences copyleft et permissives.

Piège — Assimiler libre et gratuit. La confusion est fréquente et fausse : la liberté porte sur l’usage du code, pas sur le prix.`,
  },
  {
    id: 'q-num-14',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quelles règles s’appliquent au traitement des données personnelles des agents publics par leur employeur ?',
    expectedAnswer: `L’employeur public peut traiter les données de ses agents pour gérer les ressources humaines, la paie, le temps de travail, la formation ou la sécurité, mais dans le respect du RGPD et du statut.

Les principes sont classiques : finalité déterminée, minimisation, exactitude, durée de conservation limitée, sécurité et information des agents. Certaines données sont sensibles (santé, appartenance syndicale, opinions) et ne peuvent être traitées que dans des cas encadrés.

Le contrôle de l’activité des agents doit être proportionné : la géolocalisation, la vidéosurveillance, la messagerie ou le contrôle des accès ne sont pas interdits, mais doivent être justifiés, annoncés et limités. La CNIL exige une information préalable et la consultation du comité social d’administration lorsque le dispositif affecte les conditions de travail. Les libertés individuelles ne peuvent être restreintes que si le moyen est nécessaire et proportionné au but poursuivi.

Le DPO et le registre des traitements sont des outils centraux de conformité.`,
    explanation: `Méthode — Partir des finalités légitimes de gestion RH, puis appliquer les principes de proportionnalité et d’information, en distinguant données ordinaires et sensibles.

Notions clés — Donnée personnelle, donnée sensible, minimisation, proportionnalité, information des agents, contrôle des accès, vidéosurveillance, DPO, registre.

Repères — RGPD ; loi Informatique et libertés ; code général de la fonction publique ; lignes directrices de la CNIL sur le contrôle de l’activité des salariés.

Piège — Croire que l’employeur public peut tout contrôler au nom de l’intérêt du service : tout dispositif doit être proportionné et connu des agents.`,
  },
  {
    id: 'q-num-15',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’apporte la dématérialisation de la chaîne de la dépense publique ? Quels risques faut-il maîtriser ?',
    expectedAnswer: `La dématérialisation de la chaîne de la dépense repose sur des applications comme Chorus pour l’État et des outils équivalents dans les collectivités. Elle couvre l’engagement, la liquidation, l’ordonnancement, le paiement et le contrôle.

Ses apports sont la réduction des délais et des coûts de traitement, la traçabilité des opérations, la fiabilité des contrôles, la suppression des flux papier et l’amélioration du pilotage par la donnée. Elle facilite aussi l’audit et la piste d’audit fiable.

Les risques sont la dépendance à un système unique, les erreurs de paramétrage, la fraude au faux fournisseur ou au virement, la perte de compétences métier, les problèmes d’interopérabilité et la sécurité des accès. Il faut préserver la séparation des ordonnateurs et des comptables, contrôler les habilitations, journaliser les opérations et maintenir des procédures de secours.

La dématérialisation ne supprime pas les contrôles : elle les déplace et les automatise, ce qui exige une vigilance accrue sur les données et les accès.`,
    explanation: `Méthode — Suivre la chaîne de la dépense étape par étape, puis classer les apports et les risques en miroir.

Notions clés — Chorus, engagement, liquidation, ordonnancement, paiement, piste d’audit fiable, habilitation, séparation des fonctions, contrôle interne.

Repères — Décret GBCP de 2012 ; Chorus pour l’État ; instruction M57 pour le secteur local ; piste d’audit fiable en marché public.

Piège — Penser que l’outil supprime le risque : l’automatisation peut accélérer une erreur ou une fraude si les contrôles et les habilitations sont mal conçus.`,
  },
  {
    id: 'q-num-16',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'cas-pratique',
    bareme: 10,
    statement: `Un agent de la DGFiP reçoit un courriel qui semble provenir de son supérieur : il demande un virement urgent de 48 000 € vers un nouveau fournisseur, avec un relevé d’identité bancaire en pièce jointe. Le courriel précise que la procédure habituelle doit être contournée pour des raisons de confidentialité.

1) Identifiez les signaux d’alerte.
2) Indiquez la conduite à tenir immédiatement et les contrôles à rétablir.`,
    expectedAnswer: `1) Signaux d’alerte : urgence anormale, demande de contournement de la procédure, changement de coordonnées bancaires, demande de confidentialité, pression hiérarchique, adresse expéditrice possiblement falsifiée. C’est le schéma classique de la fraude au président ou au faux fournisseur.

2) Conduite à tenir : ne pas exécuter le virement ; vérifier l’identité du demandeur par un canal indépendant (téléphone, rencontre) ; signaler l’incident au responsable hiérarchique, au service de sécurité informatique et, le cas échéant, au référent fraude ; conserver le courriel et les pièces ; alerter le comptable et bloquer toute modification de coordonnées bancaires.

Contrôles à rétablir : procédure de validation à double signature, vérification du RIB par un canal sûr, contrôle de cohérence fournisseur, séparation des fonctions de saisie et de validation, sensibilisation des agents, journalisation et procédure d’escalade. Si le virement a déjà été émis, demander immédiatement le rappel des fonds à la banque et déposer une plainte.`,
    explanation: `Méthode — Traiter la situation comme un incident de sécurité : identifier, ne pas exécuter, vérifier par un canal indépendant, signaler, corriger la procédure.

Notions clés — Fraude au président, faux fournisseur, ingénierie sociale, vérification du RIB, double validation, séparation des fonctions, signalement, rappel de fonds.

Repères — Recommandations de l’ANSSI et de la DGCCRF sur la fraude au virement ; guide de la DGFiP sur la sécurisation des paiements ; décret GBCP pour la séparation ordonnateur/comptable.

Piège — Répondre « il faut faire le virement puis vérifier » : le contrôle doit être préalable. Un virement exécuté est très difficile à récupérer.`,
  },
  {
    id: 'q-num-17',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que la souveraineté numérique ? Quels leviers l’État peut-il mobiliser pour la renforcer ?',
    expectedAnswer: `La souveraineté numérique est la capacité d’un État à maîtriser les infrastructures, les données, les technologies et les règles qui conditionnent son fonctionnement et sa sécurité, sans dépendance excessive à des acteurs étrangers.

Ses dimensions sont technique (réseaux, cloud, composants), économique (industrie et compétences), juridique (normes applicables, protection des données) et culturelle (maîtrise des usages et de l’information).

Les leviers sont la commande publique, qui peut exiger des garanties de sécurité et de localisation ; les labels et qualifications, comme SecNumCloud ; le soutien à la recherche et à l’industrie ; la régulation européenne (RGPD, DSA, DMA, AI Act, Data Act) ; la mutualisation entre administrations ; et la formation des agents.

La souveraineté n’est pas l’autarcie : elle suppose des alliances européennes et une capacité de décision, pas la production de tout sur le territoire national. Elle doit être proportionnée aux risques.`,
    explanation: `Méthode — Définir les dimensions, puis présenter des leviers concrets en distinguant ce qui relève de la commande publique, de la régulation et de l’industrie.

Notions clés — Souveraineté numérique, cloud de confiance, SecNumCloud, commande publique, régulation européenne, dépendance, interopérabilité, communs.

Repères — Doctrine « cloud au centre » ; label SecNumCloud ; règlements européens (RGPD, DSA, DMA, AI Act, Data Act) ; rapport de la Cour des comptes sur la souveraineté numérique.

Piège — Réduire la souveraineté à la seule localisation des serveurs : la maîtrise du code, des données et des compétences compte autant.`,
  },
  {
    id: 'q-num-18',
    epreuve: 'entrainement',
    theme: 'Culture numérique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que l’identité numérique ? Distinguez identification, authentification et signature électronique.',
    expectedAnswer: `L’identité numérique est l’ensemble des données et des moyens qui permettent à une personne d’être reconnue dans un environnement numérique et d’accéder à des services.

L’identification consiste à déclarer qui l’on est, par exemple un identifiant ou un numéro. L’authentification consiste à prouver cette identité, généralement par un mot de passe, un code à usage unique ou un facteur biométrique. La signature électronique consiste à manifester son engagement sur un document et à garantir l’intégrité de celui-ci.

Les niveaux de garantie varient : un simple couple identifiant-mot de passe n’offre qu’une garantie faible, tandis qu’une identité vérifiée par un document officiel et une authentification multifacteur offrent une garantie élevée. eIDAS organise la reconnaissance mutuelle des moyens d’identification électronique entre États membres.

L’identité numérique doit concilier simplicité d’usage, sécurité et protection des données.`,
    explanation: `Méthode — Définir les trois notions par leur fonction : dire qui je suis, prouver que je suis bien cette personne, m’engager sur un document.

Notions clés — Identification, authentification, facteur de connaissance, possession, inherence, authentification multifacteur, niveau de garantie, eIDAS, FranceConnect.

Repères — Règlement eIDAS (UE) 910/2014 révisé ; FranceConnect et FranceConnect+ ; RGPD pour la minimisation des données d’identité.

Piège — Confondre identification et authentification : donner son nom n’est pas prouver son identité. Confondre également authentification et signature : se connecter n’est pas signer.`,
  },
];
