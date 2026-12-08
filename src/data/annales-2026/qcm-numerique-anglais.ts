import type { Question } from '../../lib/types';

const common = {
  epreuve: 'epreuve2' as const,
  type: 'qcm' as const,
  bareme: 1,
  source: 'annales-2026',
};

/**
 * Sujet officiel 2026 — QCM, parties « Culture numérique » (Q 21 à Q 30)
 * et « Anglais » (Q 41 à Q 45).
 */
export const ANNALES_NUM_ANG_QUESTIONS: Question[] = [
  {
    ...common,
    id: 'annale-2026-qcm-21',
    theme: 'Culture numérique',
    statement: `Q 21 — Quel est le rôle principal d’un pare-feu informatique ?

1. Bloquer les publicités intrusives
2. Filtrer et sécuriser les connexions réseau
3. Optimiser la vitesse de connexion Internet
4. Supprimer automatiquement les virus`,
    expectedAnswer: `Réponse : 2.

Le pare-feu filtre les connexions entre réseaux selon des règles définies : adresses, ports, protocoles, sens du trafic. Il autorise, refuse ou journalise les flux, ce qui protège le système d’information des accès non désirés. Il ne supprime pas les virus et n’accélère pas la connexion.`,
    explanation: `Le pare-feu est un dispositif matériel ou logiciel placé en coupure entre deux réseaux. Il applique une politique de filtrage : par défaut, tout est refusé sauf ce qui est explicitement autorisé. Il complète l’antivirus, la détection d’intrusion et la segmentation. Repère : l’ANSSI recommande de cloisonner les réseaux et de limiter les flux au strict nécessaire. Piège : le confondre avec un antivirus, un bloqueur de publicités ou un accélérateur de débit.`,
    example: `Une direction départementale des finances publiques ouvre une annexe dans un centre commercial. Le service informatique installe un pare-feu entre le réseau de l’annexe et Internet : seuls le port de messagerie et l’accès à l’application métier sont autorisés, le reste est bloqué et journalisé. Un agent branche un ordinateur personnel sur une prise réseau : le pare-feu refuse la connexion, et l’incident est signalé. Le filtrage ne remplace pas l’antivirus, mais il réduit fortement la surface d’attaque.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-22',
    theme: 'Culture numérique',
    statement: `Q 22 — Parmi les affirmations suivantes sur l’open data (données en source ouverte), trouvez l’intrus.

1. L’open data offre la possibilité d’accéder à des statistiques médicales
2. L’open data permet d’utiliser des données protégées par des droits d’auteurs
3. L’open data permet de consulter des données librement accessibles aux usagers
4. L’open data peut être d’origine publique ou privée`,
    expectedAnswer: `Réponse : 2.

L’open data organise la mise à disposition de données, publiques ou privées, que chacun peut consulter et réutiliser librement, sous réserve du respect des licences et de l’anonymisation. Elle ne crée pas un droit d’utiliser des œuvres protégées par le droit d’auteur : une photographie ou un texte protégé ne devient pas libre parce qu’il est publié en ligne.`,
    explanation: `L’ouverture des données repose sur une licence explicite, souvent la licence ouverte Etalab, qui autorise la réutilisation à condition de mentionner la source. Les données personnelles doivent être anonymisées ou agrégées ; les secrets protégés par la loi restent exclus. Repères : loi pour une République numérique du 7 octobre 2016, portail data.gouv.fr, directives européennes sur les données ouvertes. Piège : assimiler open data et absence de droits : l’ouverture est encadrée par une licence.`,
    example: `Une métropole publie en open data les horaires et les retards de son réseau de bus. Un développeur crée une application mobile à partir de ces données et cite la source, conformément à la licence. En revanche, il ne peut pas réutiliser les photographies des bus prises par un photographe professionnel : elles restent protégées par le droit d’auteur. La mairie, de son côté, publie des statistiques agrégées sur la fréquentation, sans aucune donnée nominative.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-23',
    theme: 'Culture numérique',
    statement: `Q 23 — Qu’est-ce que l’illectronisme ?

1. La difficulté voire l’incapacité à utiliser les appareils numériques et informatiques en raison d’une absence de couverture réseau
2. La difficulté voire l’incapacité à utiliser les appareils numériques et informatiques en raison d’un manque ou d’une absence de connaissance de leur fonctionnement
3. La facilité à utiliser les appareils numériques et informatiques en raison d’une très bonne connaissance de leur fonctionnement
4. Les conséquences d’une surexposition aux écrans depuis l’enfance`,
    expectedAnswer: `Réponse : 2.

L’illectronisme désigne la difficulté, voire l’incapacité, à utiliser les outils numériques faute de compétences : allumer un appareil, naviguer, remplir un formulaire, protéger ses données. Il se distingue de la fracture numérique, qui renvoie plutôt à l’absence de couverture ou d’équipement.`,
    explanation: `L’illectronisme est une forme d’exclusion sociale : il empêche d’accéder aux services publics dématérialisés, à la banque en ligne ou à la formation. Les causes sont l’âge, le niveau de diplôme, le revenu et l’isolement. Repères : environ 13 millions de personnes concernées en France selon l’INSEE, stratégie nationale pour un numérique inclusif, conseillers numériques France Services. Piège : le confondre avec la seule absence de réseau ou d’ordinateur.`,
    example: `Dans une maison France Services, une retraitée de 78 ans souhaite déclarer ses revenus en ligne. Elle possède une tablette et une connexion, mais ne sait ni créer un compte ni valider un formulaire. Un conseiller numérique l’accompagne pas à pas, puis lui remet une fiche mémo. Le problème n’est pas la couverture réseau : c’est le manque de compétences. La commune met aussi à disposition un poste en libre accès et un rendez-vous d’aide, pour ne pas laisser cette usagère hors du service public.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-24',
    theme: 'Culture numérique',
    statement: `Q 24 — D’où provient la majorité de l’empreinte carbone du numérique en France ?

1. De nos équipements (smartphones, ordinateurs, objets connectés)
2. Des centres de données (datacenters)
3. Des cryptoactifs (cryptomonnaies, NFT)
4. Des réseaux (fixes et mobiles)`,
    expectedAnswer: `Réponse : 1.

En France, environ deux tiers de l’empreinte carbone du numérique proviennent de la fabrication et de l’utilisation des équipements : smartphones, ordinateurs, téléviseurs, objets connectés. Les datacenters et les réseaux pèsent chacun environ 15 à 20 %. La fabrication concentre l’essentiel de l’impact, avant même le premier usage.`,
    explanation: `L’empreinte du numérique se mesure sur tout le cycle de vie : extraction des métaux, fabrication, distribution, usage, fin de vie. Les terminaux sont renouvelés souvent et contiennent des composants coûteux à produire. Repères : études de l’ADEME et de l’Arcep, loi de réduction de l’empreinte environnementale du numérique (2021), indice de réparabilité. Piège : croire que le cloud ou les réseaux sont le premier poste ; allonger la durée de vie des appareils est le levier le plus efficace.`,
    example: `Une administration remplace tous ses ordinateurs portables au bout de trois ans, alors qu’ils fonctionnent encore. Le bilan carbone du projet montre que la fabrication des machines représente l’essentiel des émissions, bien avant leur consommation électrique. Le service décide de prolonger la durée de vie de deux ans, de réparer les batteries et de réaffecter les postes les moins puissants. Il rédige aussi une clause d’éco-conception dans son marché public : le levier le plus efficace n’est pas de changer les serveurs, mais de garder les équipements plus longtemps.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-25',
    theme: 'Culture numérique',
    statement: `Q 25 — Quel est le principal objectif de la loi « Informatique et Libertés » en France ?

1. Encadrer l’utilisation des données personnelles des individus
2. Faciliter les échanges de données personnelles des citoyens entre les sites Internet
3. Interdire les sites de commerce en ligne
4. Obliger les citoyens à s’inscrire sur une plateforme numérique nationale`,
    expectedAnswer: `Réponse : 1.

La loi Informatique et Libertés du 6 janvier 1978 encadre les traitements de données personnelles : finalités, proportionnalité, droits des personnes, obligations des responsables de traitement et contrôle par la CNIL. Elle protège les individus contre les usages abusifs de leurs données, sans interdire les échanges utiles ni le commerce en ligne.`,
    explanation: `La loi est née après le projet SAFARI, qui prévoyait d’interconnecter les fichiers administratifs. Elle a créé la CNIL et posé les grands principes repris depuis par le RGPD : finalité, pertinence, durée limitée, sécurité, droits d’accès et de rectification. Repère : loi du 6 janvier 1978 modifiée, RGPD applicable depuis 2018, CNIL. Piège : la loi n’interdit pas les traitements, elle les encadre et les soumet à des garanties.`,
    example: `Une commune crée un fichier des usagers du centre de loisirs. Elle doit déclarer une finalité précise, ne collecter que les informations nécessaires, limiter la conservation et sécuriser l’accès. Les parents peuvent demander à consulter les données de leur enfant et à les faire rectifier. La commune ne peut pas réutiliser ce fichier pour envoyer de la publicité politique : ce serait un détournement de finalité, sanctionnable par la CNIL.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-26',
    theme: 'Culture numérique',
    statement: `Q 26 — Quelle est la différence entre les protocoles HTTP et HTTPS ?

1. Il n’y en a aucune
2. Le protocole HTTP est plus rapide
3. Le protocole HTTPS est plus rapide
4. Le protocole HTTPS est sécurisé`,
    expectedAnswer: `Réponse : 4.

HTTPS est la version sécurisée de HTTP : le trafic est chiffré par TLS, le serveur est authentifié par un certificat et l’intégrité des données est vérifiée. HTTP circule en clair, ce qui permet l’interception et la modification des échanges. HTTPS n’est pas nécessairement plus rapide, mais il protège la confidentialité.`,
    explanation: `Le cadenas affiché dans le navigateur signale une connexion chiffrée, pas nécessairement un site honnête : un site frauduleux peut aussi obtenir un certificat. HTTPS protège contre l’écoute et l’altération du trafic, notamment sur un Wi-Fi public. Repères : TLS, certificats délivrés par des autorités de certification, recommandations de l’ANSSI, obligation progressive pour les sites publics. Piège : confondre sécurité du transport et fiabilité du contenu.`,
    example: `Un agent se connecte au Wi-Fi d’un hôtel pour consulter sa messagerie professionnelle. Sur un site en HTTP, un voisin du réseau peut lire ses identifiants ; sur un site en HTTPS, le trafic est chiffré et l’intrusion devient beaucoup plus difficile. L’agent vérifie toutefois l’adresse du site et le cadenas, car un certificat valide ne garantit pas que le site est légitime. Le service informatique impose HTTPS pour tous les services internes exposés sur Internet.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-27',
    theme: 'Culture numérique',
    statement: `Q 27 — Qu’est-ce qu’un flux RSS ?

1. Une messagerie en ligne permettant d’échanger des données sensibles
2. Une revue informatique spécialisée
3. Un moyen de communication entre serveurs informatiques
4. Un système de diffusion et d’échange de contenus fréquemment mis à jour sur un site Internet`,
    expectedAnswer: `Réponse : 4.

Un flux RSS est un fichier XML qui décrit les derniers contenus publiés par un site : titres, résumés, dates, liens. Un agrégateur de flux permet de suivre plusieurs sources au même endroit, sans consulter chaque site. C’est un outil de veille, pas une messagerie ni un protocole de communication entre serveurs.`,
    explanation: `RSS signifie Really Simple Syndication. Le flux est mis à jour automatiquement et lu par un agrégateur, qui affiche les nouveautés. Il est utile pour la veille réglementaire, la presse ou les publications officielles. Repères : RSS 2.0, Atom, agrégateurs comme Feedly ou Thunderbird. Piège : le confondre avec un courriel ou avec un simple fil d’actualité propriétaire ; le RSS est un format ouvert.`,
    example: `Une inspectrice des finances publiques suit l’actualité de la fiscalité locale. Plutôt que d’ouvrir chaque matin cinq sites différents, elle s’abonne aux flux RSS de la DGFiP, de la Cour des comptes et de sa fédération professionnelle. Son agrégateur affiche les nouveaux communiqués, avec un titre et un lien. Elle gagne du temps et ne manque plus une publication importante. Le flux ne contient pas les données sensibles : il diffuse seulement des contenus publics et datés.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-28',
    theme: 'Culture numérique',
    statement: `Q 28 — Qu’est-ce que le droit à la déconnexion ?

1. Le droit pour tout salarié de ne pas être connecté à un outil numérique professionnel en dehors de ses horaires de travail
2. Le droit pour tout salarié de pouvoir se déconnecter de temps en temps sur son lieu de travail
3. Le droit pour tout salarié de pouvoir se déconnecter une heure par jour sur son lieu de travail
4. Le droit pour tout salarié de travailler sans connexion Internet`,
    expectedAnswer: `Réponse : 1.

Le droit à la déconnexion garantit au salarié de ne pas être joignable et de ne pas avoir à répondre aux sollicitations professionnelles en dehors de son temps de travail : soirs, week-ends, congés. Il vise à protéger la santé, l’équilibre entre vie professionnelle et vie personnelle et le repos.`,
    explanation: `Le droit à la déconnexion a été introduit par la loi du 8 août 2016 sur le travail, avec une négociation obligatoire sur la qualité de vie au travail et l’égalité professionnelle. Les entreprises doivent définir des modalités : chartes, plages de disponibilité, règles d’envoi des courriels. Repères : article L. 2242-17 du code du travail, jurisprudence sur le temps de travail et les astreintes. Piège : ce n’est ni une pause pendant la journée, ni un droit à travailler hors connexion.`,
    example: `Une cadre de la DGFiP reçoit des courriels de sa hiérarchie le dimanche soir et se sent obligée d’y répondre. Sa direction adopte une charte : pas d’envoi après 20 heures ni le week-end, sauf urgence justifiée, et pas de réponse attendue avant le lundi. Les chefs de service programment leurs messages. La charte ne supprime pas les astreintes, qui sont organisées et compensées, mais elle clarifie ce qui relève du temps de travail et ce qui n’en relève pas.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-29',
    theme: 'Culture numérique',
    statement: `Q 29 — Qu’est-ce que la blockchain (« chaîne de blocs ») ?

1. Un environnement informatique dédié aux jeux en ligne
2. Une technologie de stockage et de transmission de l’information, décentralisée, permettant de valider et sécuriser n’importe quel échange de données
3. Un réseau centralisé de données utilisé par les États pour sécuriser les transactions monétaires effectuées en temps réel
4. Un système de protection informatique contre les cyberattaques au sein du réseau d’une entreprise ou d’un organisme public`,
    expectedAnswer: `Réponse : 2.

La blockchain est un registre distribué : les transactions sont regroupées en blocs, chaînés par des empreintes cryptographiques et validés par un consensus entre plusieurs participants. Elle permet de tracer et de sécuriser des échanges sans autorité centrale unique, ce qui la distingue d’un réseau centralisé et d’un outil de cybersécurité.`,
    explanation: `Chaque bloc contient l’empreinte du bloc précédent, ce qui rend toute modification antérieure détectable. Le consensus peut être fondé sur la preuve de travail, énergivore, ou sur la preuve d’enjeu. Usages publics : traçabilité, cadastre, certification de diplômes. Limites : consommation énergétique, débit, gouvernance, compatibilité avec le droit à l’effacement du RGPD. Piège : la blockchain n’est ni un antivirus ni un réseau centralisé d’État.`,
    example: `Une filière agroalimentaire veut prouver l’origine des produits. Chaque étape — récolte, transport, transformation — est enregistrée dans une blockchain permissionnée, où seuls les acteurs autorisés peuvent écrire. Un contrôleur scanne un code et retrouve l’historique complet, sans pouvoir le modifier. Le dispositif ne remplace ni les contrôles physiques ni les règles sanitaires : il apporte une preuve de traçabilité, à condition que les informations saisies au départ soient exactes.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-30',
    theme: 'Culture numérique',
    statement: `Q 30 — Qu’est-ce que l’exploration de données (« Data mining ») ?

1. La modification de données afin de les rendre accessibles sur Internet
2. La recherche de données libre de droits
3. L’exploitation et l’analyse de grands ensembles de données
4. L’ouverture d’un dossier dans l’explorateur de fichiers d’un système d’exploitation`,
    expectedAnswer: `Réponse : 3.

Le data mining consiste à explorer de grands volumes de données pour en extraire des régularités, des corrélations ou des profils utiles à la décision. Il mobilise des méthodes statistiques et d’apprentissage automatique. Ce n’est ni de l’open data ni une manipulation de fichiers.`,
    explanation: `Le data mining sert à segmenter une clientèle, détecter des anomalies, cibler des contrôles ou prévoir une demande. Il soulève des questions de qualité des données, de biais, de finalité et d’explicabilité. Repères : RGPD, principe de minimisation, encadrement des décisions automatisées, recommandations de la CNIL sur l’intelligence artificielle. Piège : confondre data mining, big data et open data ; l’analyse de données n’implique pas leur ouverture.`,
    example: `La DGFiP croise les déclarations de revenus, les données de possession de véhicules et les informations transmises par les plateformes pour repérer des incohérences. Un modèle statistique classe les dossiers par risque, mais aucun contrôle n’est déclenché automatiquement : un agent vérifie chaque situation et la personne peut se défendre. Le data mining oriente le travail, il ne remplace ni le contrôle contradictoire ni la décision humaine.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-41',
    theme: 'Anglais',
    statement: `Q 41 — What’s the English for : « Tu as soif ? Il y a de la limonade dans le cellier et du jus d’orange à la cave. Sers-toi. »

1. Are you thirsty ? There is some limonade in the cellar and some orange juice in the cave. Help yourself.
2. Are you thirsty ? There is some limonade in the storeroom and some orange juicce in the cellar. Help yourself.
3. Are you thirsty ? There is some limonade in the storeroom and some orrange juice in the cave. Help yourself.
4. Are you thirsty ? There is some limonade in the storeroom and some orange juice in the cellar. Help yourself.`,
    expectedAnswer: `Réponse : 4.

Seule la proposition 4 traduit correctement les deux lieux et orthographie les mots sans faute : storeroom pour le cellier, cellar pour la cave, orange juice et help yourself. Les autres propositions inversent cellar et cave ou comportent des fautes d’orthographe (juicce, orrange).`,
    explanation: `Storeroom désigne une réserve ou un cellier, tandis que cellar désigne la cave, souvent enterrée. Help yourself signifie « sers-toi ». Les distracteurs jouent sur l’orthographe (juicce, orrange) et sur l’inversion des deux lieux. Piège : traduire « cave » par cave, qui signifie en anglais une grotte ou une cavité, et non une cave de maison. Une lecture rapide fait souvent choisir la proposition 1.`,
    example: `Dans la cuisine d’un service, une collègue britannique arrive pour la pause. Un agent lui dit : « The drinks are in the storeroom, and there is some orange juice in the cellar. Help yourself. » Elle comprend qu’elle doit chercher les boissons dans la réserve et le jus d’orange à la cave, et qu’elle peut se servir sans attendre. La même phrase avec cave au lieu de cellar l’aurait envoyée vers une grotte, ce qui montre l’importance des faux amis.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-42',
    theme: 'Anglais',
    statement: `Q 42 — Complete the following sentence : « I am starving. What are we having ………. lunch ? »

1. at
2. for
3. in
4. on`,
    expectedAnswer: `Réponse : 2.

On dit what are we having for lunch : la préposition for introduit le repas pour lequel on mange quelque chose. For s’emploie avec breakfast, lunch et dinner pour indiquer l’occasion du repas.`,
    explanation: `Les prépositions de temps sont piégeuses : at lunchtime désigne l’heure, mais for lunch désigne le repas en tant qu’occasion. On retrouve for dans for breakfast, for dinner, for a drink. Piège : traduire mot à mot le français « au déjeuner » par at lunch, qui est possible dans un autre contexte mais moins idiomatique ici.`,
    example: `À la cafétéria, un stagiaire demande : « What are we having for lunch today ? » Sa tutrice répond : « Chicken and rice. » Le soir, il réutilise la structure : « What are we having for dinner ? » Il ne dit pas « at dinner » pour demander le menu, car at dinner situe l’événement dans le temps, tandis que for dinner porte sur le contenu du repas.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-43',
    theme: 'Anglais',
    statement: `Q 43 — Find the synonym of the underscored word : « The solution to this question is obvious. »

1. Clear
2. Hard
3. Impossible
4. Weird`,
    expectedAnswer: `Réponse : 1.

Obvious signifie évident, clair. Clear est le synonyme proposé. Hard signifie difficile, impossible signifie impossible et weird signifie bizarre : ce sont des contraires ou des termes sans rapport.`,
    explanation: `Obvious et clear partagent l’idée de ce qui se comprend immédiatement, sans effort. On peut dire it is obvious that… ou it is clear that…. Piège : confondre obvious avec obvious to someone, et penser que clear ne s’emploie que pour la transparence ; clear a aussi le sens d’évident.`,
    example: `Lors d’une réunion, une cheffe de service présente un tableau de suivi. Un collègue remarque : « It is obvious that the deadline will be missed. » Un autre reformule : « It is clear that we need more staff. » Les deux phrases expriment la même évidence. En revanche, dire que la solution est hard ou impossible changerait complètement le sens, et weird introduirait une idée d’étrangeté absente de l’énoncé.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-44',
    theme: 'Anglais',
    statement: `Q 44 — Which sentence is correct ?

1. Paul drove when he stopped smoking
2. Paul drove when he stopped to smoke
3. Paul was driving when he stopped to smoke
4. Paul was driving when he stopped to smoking`,
    expectedAnswer: `Réponse : 3.

La phrase correcte est « Paul was driving when he stopped to smoke » : le past continuous (was driving) décrit l’action en cours, et le past simple (stopped) l’événement qui l’interrompt. Stop to smoke signifie s’arrêter pour fumer ; stop smoking signifie arrêter de fumer.`,
    explanation: `Le past continuous situe une action en cours dans le passé, souvent interrompue par une action ponctuelle au past simple. Stop se construit avec to + infinitif pour « s’arrêter afin de », et avec le gérondif pour « cesser de ». Piège : « stopped to smoking » est agrammatical ; « drove » affaiblit l’idée d’action en cours.`,
    example: `Sur la route, un collègue raconte : « I was driving to the office when I stopped to buy a coffee. » L’action de conduire était en cours, et l’arrêt l’a interrompue. S’il avait dit « I stopped smoking », il aurait annoncé qu’il avait arrêté de fumer, ce qui n’a rien à voir. La structure was driving + stopped to permet de raconter une anecdote avec précision.`,
  },
  {
    ...common,
    id: 'annale-2026-qcm-45',
    theme: 'Anglais',
    statement: `Q 45 — « One of the direct consequences of Brexit was the restoration of customs… ». What does « customs » mean ?

1. Douanes
2. Frontières
3. Impôts
4. Passeports`,
    expectedAnswer: `Réponse : 1.

Customs désigne les douanes : l’administration qui contrôle les marchandises aux frontières et perçoit les droits de douane. L’expression restoration of customs renvoie au rétablissement des contrôles douaniers après le Brexit.`,
    explanation: `Customs s’emploie presque toujours au pluriel dans ce sens : to go through customs, a customs officer, customs duties. Ne pas confondre avec custom, qui signifie coutume ou usage, ni avec customer, le client. Piège : traduire par « frontières » ou « impôts », qui sont des notions voisines mais distinctes : la douane contrôle les marchandises et perçoit des droits.`,
    example: `Après le Brexit, une entreprise française qui exporte des pièces vers le Royaume-Uni doit remplir une déclaration en douane. Le transporteur s’arrête au poste de customs, présente les documents et paie les customs duties. Le service export note que le délai s’est allongé et que les coûts ont augmenté. Le mot customs ne désigne donc pas la frontière elle-même, mais l’administration et le contrôle qui s’y exercent.`,
  },
];
