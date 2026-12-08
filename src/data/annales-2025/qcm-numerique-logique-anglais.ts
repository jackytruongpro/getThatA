import type { Question } from '../../lib/types';

const SOURCE = 'annales-2025';

export const ANNALES_2025_NUM_QUESTIONS: Question[] = [
  {
    id: 'annale-2025-qcm-21',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 21 — Qu’est-ce qu’Internet ?
1. Un navigateur
2. Un réseau informatique mondial
3. Un système d’exploitation
4. Un dispositif de sécurité`,
    expectedAnswer: `Réponse 2. Internet est un réseau informatique mondial, décentralisé, fondé sur le protocole TCP/IP, qui interconnecte des millions de réseaux et d’appareils.`,
    explanation: `Notion — Ne pas confondre le réseau (Internet), le service (le Web), le logiciel qui l’affiche (le navigateur) et le système qui fait tourner la machine (Windows, macOS, Linux).

Repère — ARPANET (1969), protocole TCP/IP (1983), naissance du Web au CERN (1989-1991) ; gouvernance par l’ICANN et l’IETF.

Piège — « Internet » n’est ni Google, ni un navigateur, ni le Wi-Fi : ce sont des services ou des moyens d’accès au réseau.`,
    example: `Quand vous ouvrez Firefox pour consulter un site, Firefox est le navigateur, le site est un service du Web, et Internet est le réseau qui achemine les paquets entre votre box et le serveur.`,
  },
  {
    id: 'annale-2025-qcm-22',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 22 — Lorsque l’on consulte un site, quelle est l’information transmise par le navigateur qui indiquera au serveur web où acheminer la page demandée ?
1. L’adresse électronique
2. L’adresse IP
3. L’identifiant
4. L’URL`,
    expectedAnswer: `Réponse 2. Le navigateur transmet l’adresse IP de la machine (ou de la passerelle) pour que le serveur sache où renvoyer la réponse. L’URL, elle, désigne la ressource demandée, pas le destinataire.`,
    explanation: `Notion — L’URL identifie la ressource (protocole, nom de domaine, chemin) ; l’adresse IP identifie l’interface réseau du destinataire. Le DNS traduit le nom de domaine en adresse IP.

Repère — IPv4 (32 bits, quatre nombres) et IPv6 (128 bits, notation hexadécimale) ; résolution DNS ; NAT des box.

Piège — L’adresse électronique sert à la messagerie, pas au routage des pages web.`,
    example: `Vous tapez « impots.gouv.fr » : le DNS renvoie l’adresse IP du serveur, votre navigateur envoie la requête HTTP avec votre propre adresse IP, et le serveur renvoie la page à cette adresse.`,
  },
  {
    id: 'annale-2025-qcm-23',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 23 — Qu’est-ce que le droit à l’oubli ?
1. Le fait d’avoir trois essais pour saisir son mot de passe sans erreur
2. Le fait de pouvoir demander le renvoi d’un mot de passe si l’usager l’a oublié
3. Le fait de pouvoir paramétrer une déconnexion automatique de sa session personnelle
4. Le fait qu’un usager puisse faire retirer les contenus en ligne le concernant`,
    expectedAnswer: `Réponse 4. Le droit à l’oubli permet à une personne de demander le retrait ou le déréférencement de contenus en ligne qui la concernent, lorsque ceux-ci sont inexacts, excessifs ou obsolètes.`,
    explanation: `Notion — Deux versants : le droit au déréférencement (retrait des résultats de recherche, CJUE, 2014) et le droit à l’effacement prévu par le RGPD (article 17), avec des exceptions (liberté d’expression, obligations légales, intérêt public).

Repère — RGPD, article 17 ; loi Informatique et libertés ; CJUE, Google Spain, 13 mai 2014 ; CNIL.

Piège — Le droit à l’oubli n’est pas absolu : il se concilie avec la liberté d’information et ne s’applique pas aux archives publiques.`,
    example: `Un particulier demande à un moteur de recherche de déréférencer un article de presse ancien sur une condamnation effacée du casier : le moteur doit examiner la demande, et peut la refuser si l’information présente un intérêt public.`,
  },
  {
    id: 'annale-2025-qcm-24',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 24 — Qu’est-ce que l’accessibilité numérique ?
1. Le fait d’être dans une zone couverte par le Wi-Fi
2. Le fait que les contenus numériques soient consultables par tous, y compris par les personnes en situation de handicap
3. Le fait que les documents soient diffusés dans un format ouvert
4. Le fait que tous les contenus en ligne soient accessibles sans authentification`,
    expectedAnswer: `Réponse 2. L’accessibilité numérique consiste à rendre les services et contenus numériques utilisables par tous, notamment par les personnes en situation de handicap : lecteurs d’écran, contrastes, navigation au clavier, sous-titres.`,
    explanation: `Notion — Quatre principes du référentiel WCAG : perceptible, utilisable, compréhensible, robuste. En France, le RGAA s’impose aux services publics.

Repère — Loi n° 2005-102 du 11 février 2005 ; article 47 de la loi du 8 février 2022 ; RGAA ; directive (UE) 2016/2102.

Piège — L’accessibilité n’est ni la couverture réseau, ni l’ouverture des données, ni la gratuité : c’est l’aptitude à l’usage par tous.`,
    example: `Un site public qui propose des sous-titres sur ses vidéos et une navigation complète au clavier respecte l’accessibilité ; sans cela, une personne sourde ou malvoyante ne peut pas accéder au service.`,
  },
  {
    id: 'annale-2025-qcm-25',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 25 — Quel raccourci clavier est utilisé pour sélectionner tout le texte d’un document ?
1. CTRL + A
2. CTRL + F
3. CTRL + N
4. CTRL + T`,
    expectedAnswer: `Réponse 1. CTRL + A (ou CMD + A sur Mac) sélectionne tout le contenu.`,
    explanation: `Notion — Les raccourcis essentiels : CTRL + C (copier), CTRL + V (coller), CTRL + X (couper), CTRL + Z (annuler), CTRL + F (rechercher), CTRL + P (imprimer), CTRL + S (enregistrer).

Repère — Convention commune aux systèmes d’exploitation ; sur macOS, remplacer CTRL par CMD.

Piège — CTRL + T ouvre un nouvel onglet dans un navigateur ; CTRL + N ouvre une nouvelle fenêtre.`,
    example: `Pour remplacer un paragraphe entier dans un traitement de texte, on sélectionne tout avec CTRL + A, puis on colle le nouveau texte : c’est plus rapide que de glisser la souris sur plusieurs pages.`,
  },
  {
    id: 'annale-2025-qcm-26',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 26 — Qu’est-ce qu’un VPN ?
1. Un logiciel de messagerie
2. Un outil de création de sites internet
3. Un outil garantissant une navigation internet sécurisée
4. Un outil permettant l’organisation de visioconférences`,
    expectedAnswer: `Réponse 3. Un réseau privé virtuel (VPN) crée un tunnel chiffré entre l’appareil et un serveur, ce qui sécurise la connexion et masque l’adresse IP réelle.`,
    explanation: `Notion — Le VPN assure la confidentialité et l’intégrité du trafic, et permet l’accès à un réseau d’entreprise à distance. Il ne protège pas contre les logiciels malveillants ni contre le phishing.

Repère — Protocoles IPsec, OpenVPN, WireGuard ; VPN d’entreprise et VPN commerciaux ; recommandation ANSSI sur les VPN.

Piège — Un VPN n’est pas un antivirus et ne rend pas anonyme : le fournisseur de VPN voit le trafic sortant.`,
    example: `Un agent en télétravail se connecte au réseau de la DGFiP par un VPN : le tunnel chiffré empêche l’interception des données sur le Wi-Fi public qu’il utilise.`,
  },
  {
    id: 'annale-2025-qcm-27',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 27 — Quelle est la principale mission de la CNIL ?
1. L’accompagnement des professionnels dans la création de leur site internet
2. La lutte contre les sites frauduleux
3. La protection des données personnelles
4. Le recouvrement des taxes sur les GAFA`,
    expectedAnswer: `Réponse 3. La Commission nationale de l’informatique et des libertés est l’autorité indépendante chargée de veiller à la protection des données personnelles et au respect du RGPD et de la loi Informatique et libertés.`,
    explanation: `Notion — Quatre missions : informer, contrôler, sanctionner, anticiper. Elle dispose d’un pouvoir de sanction (mises en demeure, amendes) et coopère avec le comité européen de la protection des données.

Repère — Loi du 6 janvier 1978 ; RGPD (2016/679), applicable depuis le 25 mai 2018 ; statut d’autorité administrative indépendante.

Piège — La lutte contre les sites frauduleux relève de la police judiciaire et de la DGCCRF ; la taxe sur les GAFA est une recette fiscale, non une mission de la CNIL.`,
    example: `Une entreprise qui collecte des données sans consentement peut être mise en demeure par la CNIL, puis sanctionnée d’une amende proportionnée à son chiffre d’affaires.`,
  },
  {
    id: 'annale-2025-qcm-28',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 28 — Quel est le raccourci clavier permettant de rechercher un mot dans un document ?
1. CTRL + A
2. CTRL + C
3. CTRL + F
4. CTRL + V`,
    expectedAnswer: `Réponse 3. CTRL + F (F pour find) ouvre la fonction de recherche dans la plupart des applications et des navigateurs.`,
    explanation: `Notion — CTRL + F recherche une chaîne de caractères dans la page ou le document ouvert ; il ne modifie pas le fichier.

Repère — Raccourcis standard : A (tout sélectionner), C (copier), V (coller), F (rechercher), H (remplacer dans certains logiciels).

Piège — CTRL + H sert souvent à remplacer, CTRL + G à aller à une page : ne pas les confondre avec la recherche.`,
    example: `Dans un rapport de 200 pages, CTRL + F puis « déficit » permet de retrouver immédiatement chaque occurrence, sans parcourir le document.`,
  },
  {
    id: 'annale-2025-qcm-29',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 29 — Qu’est-ce que la mémoire vive d’un ordinateur ?
1. Une mémoire à accès aléatoire
2. Une mémoire délocalisée
3. Une mémoire de stockage
4. Une mémoire virtuelle`,
    expectedAnswer: `Réponse 1. La mémoire vive (RAM, random access memory) est une mémoire à accès aléatoire, volatile, dans laquelle sont chargés les programmes et données en cours d’utilisation.`,
    explanation: `Notion — La RAM est rapide mais volatile : son contenu disparaît à l’extinction. Le stockage (disque dur, SSD) est persistant mais plus lent. La mémoire virtuelle est un espace disque utilisé en débordement de la RAM.

Repère — RAM DDR4/DDR5 ; capacité en Go ; mémoire virtuelle gérée par le système d’exploitation.

Piège — La RAM n’est pas une mémoire de stockage : elle ne conserve rien après extinction, contrairement au disque.`,
    example: `Ouvrir trente onglets sature la mémoire vive : l’ordinateur ralentit, car il doit échanger des données avec le disque via la mémoire virtuelle.`,
  },
  {
    id: 'annale-2025-qcm-30',
    epreuve: 'epreuve2',
    theme: 'Culture numérique',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 30 — Si une information de profil est en « accès public », qu’est-ce que cela signifie ?
1. Cette information est adaptée aux jeunes de moins de 12 ans
2. Cette information n’est pas soumise au droit d’auteur
3. Cette information peut être modifiée par tout internaute
4. Cette information peut être vue par tout internaute`,
    expectedAnswer: `Réponse 4. Un contenu en accès public est visible par tout internaute, sans authentification ni restriction.`,
    explanation: `Notion — Distinguer les niveaux de visibilité : public (tout le monde), restreint (contacts, groupe), privé (soi-même). La visibilité ne modifie ni le droit d’auteur ni les droits d’accès en écriture.

Repère — Paramètres de confidentialité des réseaux sociaux ; RGPD, principe de minimisation ; recommandations de la CNIL.

Piège — Public ne signifie pas libre de droits : une photo publique reste protégée par le droit d’auteur. Public ne signifie pas modifiable : seul l’auteur ou l’administrateur peut modifier.`,
    example: `Un profil professionnel en accès public est visible par un recruteur qui n’est pas connecté ; une publication réservée aux « amis » ne l’est pas. C’est un choix de paramétrage, pas une question de droit d’auteur.`,
  },
  {
    id: 'annale-2025-qcm-31',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    image: '/annales-2025/q31-grille.png',
    statement: `Q 31 — Quel nombre faut-il mettre à la place du point d’interrogation pour compléter logiquement le rectangle suivant ?

1. 33
2. 50
3. 63
4. 97`,
    expectedAnswer: `Réponse 3 : 63. Chaque case intérieure est la somme de la case située au-dessus, de la case située à gauche et de la case diagonale en haut à gauche. Vérification : 13 = 5 + 5 + 3 ; 25 = 7 + 13 + 5 ; donc ? = 25 + 25 + 13 = 63.`,
    explanation: `Méthode — Tester les opérations simples sur des cases voisines, puis vérifier la règle sur au moins deux cases avant de l’appliquer.

Notions clés — Suite définie par récurrence sur une grille ; somme de trois termes ; vérification par double exemple.

Repère — Grille 4 × 4, bordure de 1 : la première ligne et la première colonne servent d’initialisation.

Piège — Chercher une règle ligne par ligne (1, 3, 5, 7) sans regarder la grille : la progression des lignes est une conséquence de la règle, pas la règle elle-même.`,
    example: `La case 25 (ligne 3, colonne 4) se calcule avec 7 (au-dessus), 13 (à gauche) et 5 (diagonale) : 25 = 7 + 13 + 5. La même formule appliquée à la case inconnue donne 25 + 25 + 13 = 63.`,
  },
  {
    id: 'annale-2025-qcm-32',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 32 — Pluie est à Neige, ce que :
1. Bois est à Feu
2. Fusion est à Métal
3. Glace est à Eau
4. Vapeur est à Eau`,
    expectedAnswer: `Réponse 4. Pluie et neige sont deux états d’une même substance (l’eau), le passage de l’un à l’autre se faisant par refroidissement. De même, la vapeur et l’eau sont deux états de l’eau, le passage se faisant par refroidissement (condensation).`,
    explanation: `Méthode — Qualifier précisément la relation de départ avant de comparer : ici « même substance, changement d’état, dans le sens du refroidissement ». Éliminer les couples qui inversent le sens (glace vers eau = réchauffement).

Notions clés — Analogie ; relation d’état physique ; sens de la transformation.

Repère — États de l’eau : solide (glace), liquide (pluie, eau), gazeux (vapeur).

Piège — L’option 3 (glace vers eau) est tentante mais inverse le sens de la transformation : c’est un piège classique des tests d’analogie.`,
    example: `Pluie → neige : liquide vers solide par refroidissement. Vapeur → eau : gazeux vers liquide par refroidissement. Les deux couples vont dans le même sens, contrairement à glace → eau.`,
  },
  {
    id: 'annale-2025-qcm-33',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    image: '/annales-2025/q33-triangles.svg',
    statement: `Q 33 — Quel est le nombre manquant ? (figure : trois triangles, nombres aux sommets et au centre)

1. 23
2. 31
3. 37
4. 54`,
    expectedAnswer: `Réponse 3 : 37. Le nombre central s’obtient en multipliant le nombre du bas par celui du sommet droit, puis en retranchant celui du sommet gauche. Vérification : 6 × 6 − 4 = 32 ; 6 × 9 − 11 = 43 ; donc 4 × 10 − 3 = 37.`,
    explanation: `Méthode — Trois nombres autour d’un centre : tester produit, somme, différence et combinaisons (produit ± somme), puis valider sur les deux premiers triangles avant d’appliquer au troisième.

Notions clés — Règle de calcul à trois variables ; vérification par double exemple ; ordre des opérations.

Repère — Triangle 1 : 4 et 6 en haut, 6 en bas, 32 au centre. Triangle 2 : 11 et 9 en haut, 6 en bas, 43 au centre. Triangle 3 : 3 et 10 en haut, 4 en bas.

Piège — Une règle vérifiée sur un seul triangle est presque toujours fausse : il faut la tester sur les deux exemples fournis.`,
    example: `Pour le premier triangle : 4 × 6 = 24 et 24 + 6 + 2 ne donne pas une règle reproductible. En revanche 6 (bas) × 6 (droite) − 4 (gauche) = 32 fonctionne, et 6 × 9 − 11 = 43 confirme la règle.`,
  },
  {
    id: 'annale-2025-qcm-34',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 34 — Si Nizard va à Dublin, si Shyrel va à Londres, où va Ethel ?
1. Berlin
2. Dublin
3. Lisbonne
4. Rome`,
    expectedAnswer: `Réponse 3 : Lisbonne. La ville commence par la dernière lettre du prénom : Nizar**d** → **D**ublin ; Shyre**l** → **L**ondres ; Ethe**l** → **L**isbonne (Londres n’étant pas proposé).`,
    explanation: `Méthode — Écrire les prénoms et les villes en colonne, puis comparer les lettres : initiale, finale, nombre de lettres, ordre alphabétique. Ici la finale du prénom donne l’initiale de la ville.

Notions clés — Correspondance de lettres ; elimination des villes déjà utilisées ; attention aux doublons (deux prénoms finissent par « l »).

Repère — Nizard (6 lettres, finit par d), Shyrel (6 lettres, finit par l), Ethel (5 lettres, finit par l).

Piège — Londres est déjà attribué à Shyrel : la seule ville en L encore disponible est Lisbonne. C’est ce qui lève l’ambiguïté.`,
    example: `Nizard → Dublin (d), Shyrel → Londres (l), Ethel → Lisbonne (l). Si l’on oublie que Londres est pris, on hésite ; la contrainte d’unicité tranche.`,
  },
  {
    id: 'annale-2025-qcm-35',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 35 — Compléter la série : 12 – E – 19 – L – 23 – P – 18 – ?
1. I
2. K
3. Q
4. V`,
    expectedAnswer: `Réponse 2 : K. Chaque lettre correspond au nombre qui la précède diminué de 7 : 12 − 7 = 5 = E ; 19 − 7 = 12 = L ; 23 − 7 = 16 = P ; 18 − 7 = 11 = K.`,
    explanation: `Méthode — Convertir les lettres en rangs alphabétiques (A = 1, B = 2…), puis chercher une opération constante entre le nombre et la lettre.

Notions clés — Rang alphabétique ; suite alternée nombre/lettre ; opération constante.

Repère — E = 5, L = 12, P = 16, K = 11 ; l’alphabet compte 26 lettres.

Piège — Chercher la logique dans la suite des nombres seuls (12, 19, 23, 18) ne donne rien de simple : il faut traiter chaque couple nombre-lettre.`,
    example: `12 → E : 12 − 7 = 5, cinquième lettre. 23 → P : 23 − 7 = 16, seizième lettre. Donc 18 → 11, soit K.`,
  },
  {
    id: 'annale-2025-qcm-36',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 36 — Trouvez l’intrus.
1. 6324
2. 7431
3. 7432
4. 13723`,
    expectedAnswer: `Réponse 4 : 13723. C’est le seul nombre qui comporte cinq chiffres et le seul dont un chiffre est répété (deux « 3 ») ; les trois autres sont des nombres à quatre chiffres tous distincts.`,
    explanation: `Méthode — Comparer d’abord la forme (nombre de chiffres), puis les propriétés internes : chiffres distincts, somme, parité, divisibilité.

Notions clés — Critère de longueur ; répétition de chiffres ; somme des chiffres (15, 15, 16 et 16, ce qui n’isole pas un intrus unique).

Repère — 6324 : 4 chiffres distincts ; 7431 : 4 chiffres distincts ; 7432 : 4 chiffres distincts ; 13723 : 5 chiffres, avec deux 3.

Piège — La somme des chiffres ne fonctionne pas ici (deux nombres à 15, deux à 16) : il faut chercher un autre critère, ce qui est l’objectif de la question.`,
    example: `Un seul nombre ne respecte pas le format commun « quatre chiffres tous différents » : 13723. C’est donc lui l’intrus, même s’il contient par ailleurs des chiffres présents dans les autres.`,
  },
  {
    id: 'annale-2025-qcm-37',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 37 — Il y a trois ans, Mathieu avait cinq fois l’âge d’Olivia ; aujourd’hui, Mathieu a trois fois l’âge d’Olivia. Quel âge a Olivia ?
1. 5
2. 6
3. 10
4. 15`,
    expectedAnswer: `Réponse 2 : 6 ans. Soit x l’âge d’Olivia aujourd’hui : Mathieu a 3x. Il y a trois ans : 3x − 3 = 5(x − 3), donc 3x − 3 = 5x − 15, soit 2x = 12 et x = 6. Vérification : Olivia avait 3 ans, Mathieu 15 ans, soit cinq fois plus.`,
    explanation: `Méthode — Poser une inconnue, traduire chaque phrase en équation, résoudre, puis vérifier dans l’énoncé. La vérification est la meilleure protection contre les erreurs de signe.

Notions clés — Mise en équation ; âges et décalage temporel ; distributivité.

Repère — Aujourd’hui : Mathieu = 3x ; il y a trois ans : Mathieu = 3x − 3, Olivia = x − 3.

Piège — Soustraire 3 au produit 5x au lieu de l’âge d’Olivia : l’erreur classique consiste à écrire 3x − 3 = 5x − 3.`,
    example: `Si Olivia a 6 ans, Mathieu en a 18. Il y a trois ans : 3 et 15, et 15 = 5 × 3. L’égalité est vérifiée, ce qui élimine les autres propositions.`,
  },
  {
    id: 'annale-2025-qcm-38',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 38 — Parmi ces mots dont les lettres sont à remettre dans l’ordre, quel est l’intrus ?
1. GANOER
2. SIRECE
3. TRICOBA
4. TVAACO`,
    expectedAnswer: `Réponse 1 : ORANGE. Les mots reconstitués sont ORANGE, CERISE, ABRICOT et AVOCAT. L’orange est un agrume à pépins, alors que la cerise, l’abricot et l’avocat sont des fruits à noyau.`,
    explanation: `Méthode — Anagrammer chaque proposition, puis chercher un critère commun aux trois autres : catégorie botanique, nombre de syllabes, usage, origine.

Notions clés — Anagramme ; catégorie de fruits ; fruits à noyau et agrumes.

Repère — GANOER → ORANGE ; SIRECE → CERISE ; TRICOBA → ABRICOT ; TVAACO → AVOCAT.

Piège — L’avocat est aussi un mot à double sens (profession) : c’est une fausse piste, car le critère partagé par les trois autres est bien botanique (fruit à noyau).`,
    example: `Cerise, abricot et avocat ont un noyau unique et une chair autour ; l’orange a des quartiers et des pépins. Le critère fonctionne, et l’anagramme est vérifiée pour les quatre mots.`,
  },
  {
    id: 'annale-2025-qcm-39',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    image: '/annales-2025/q39-figure.png',
    statement: `Q 39 — Identifiez la carte manquante. (deux rangées de quatre cartes, une case vide)

1. le 4 de carreau
2. la carte mixte 4 de carreau / 4 de pique
3. le 8 de trèfle
4. le 3 de carreau`,
    expectedAnswer: `Réponse 1 : le 4 de carreau. Chaque colonne réunit une seule couleur : piques, cœurs, carreaux, trèfles. La case vide est donc un carreau, et sa valeur se déduit de la série de la colonne (5 puis 4).`,
    explanation: `Méthode — Traiter séparément la couleur et la valeur : la couleur est donnée par la colonne, la valeur par la série. Éliminer les cartes qui mélangent deux couleurs (proposition 2) ou qui appartiennent à une autre couleur (proposition 3).

Notions clés — Grille à deux dimensions ; invariants par colonne ; élimination par la couleur puis par la valeur.

Repère — Colonne 1 : A♠ et 9♠ ; colonne 2 : 3♥ et 5♥ ; colonne 3 : 5♦ et ? ; colonne 4 : 8♣ et 2♣.

Piège — La proposition 2 est une carte volontairement incohérente (deux couleurs) : c’est le distracteur classique de ce type d’exercice.`,
    example: `La colonne des carreaux contient un 5 ; la carte manquante doit être un carreau de valeur immédiatement inférieure, soit le 4 de carreau. Les autres propositions sont soit d’une autre couleur, soit d’une valeur incompatible.`,
  },
  {
    id: 'annale-2025-qcm-40',
    epreuve: 'epreuve2',
    theme: 'Logique et raisonnement',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 40 — Quel jour est avant-hier, si lundi est trois jours avant après-demain ?
1. Dimanche
2. Jeudi
3. Mardi
4. Samedi`,
    expectedAnswer: `Réponse 1 : dimanche. Si lundi est trois jours avant après-demain, alors après-demain est jeudi, donc aujourd’hui est mardi, et avant-hier est dimanche.`,
    explanation: `Méthode — Poser aujourd’hui = J. Après-demain = J + 2. L’énoncé dit : lundi = (J + 2) − 3 = J − 1, donc J = mardi. Avant-hier = J − 2 = dimanche.

Notions clés — Repérage relatif dans le temps ; calcul de dates ; vérification par la chronologie.

Repère — Lundi, mardi, mercredi, jeudi : lundi + 3 jours = jeudi.

Piège — Confondre « avant-hier » (J − 2) et « hier » (J − 1) : c’est l’erreur qui conduit à mardi au lieu de dimanche.`,
    example: `On vérifie : si nous sommes mardi, après-demain est jeudi, et trois jours avant jeudi, c’est bien lundi. Donc avant-hier, deux jours avant mardi, est dimanche.`,
  },
  {
    id: 'annale-2025-qcm-41',
    epreuve: 'epreuve2',
    theme: 'Anglais',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 41 — Complete the following sentence: “She said that she had already watched the film ……. television.”
1. at
2. in
3. from
4. on`,
    expectedAnswer: `Réponse 4 : on. L’expression consacrée est « on television » (comme « on the radio », « on the phone »).`,
    explanation: `Notion — Prépositions et médias : on television, on the radio, in the newspaper, on the internet, at the cinema.

Repère — « On television » désigne la diffusion ; « on TV » est l’usage courant.

Piège — « At television » et « in television » sont des calques du français (« à la télévision »).`,
    example: `« I saw it on television » est correct ; « I saw it at television » ne se dit pas. La même logique vaut pour « on the radio ».`,
  },
  {
    id: 'annale-2025-qcm-42',
    epreuve: 'epreuve2',
    theme: 'Anglais',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 42 — Find the odd one in the following list:
1. Cheetah
2. Ostrich
3. Owl
4. Sparrow`,
    expectedAnswer: `Réponse 1 : cheetah. Le guépard est un mammifère, tandis que l’autruche, le hibou et le moineau sont des oiseaux.`,
    explanation: `Notion — Vocabulaire animalier : cheetah (guépard), ostrich (autruche), owl (hibou), sparrow (moineau).

Repère — Catégories : mammals, birds, reptiles, fish. Ostrich est un oiseau qui ne vole pas, mais reste un oiseau.

Piège — L’autruche ne vole pas, ce qui peut faire hésiter ; le critère décisif est la classe zoologique, pas la capacité de vol.`,
    example: `Trois animaux ont des plumes et pondent des œufs ; le guépard a un pelage et allaite ses petits. L’intrus est donc le seul mammifère de la liste.`,
  },
  {
    id: 'annale-2025-qcm-43',
    epreuve: 'epreuve2',
    theme: 'Anglais',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 43 — Complete the sentence with the right word: “If I …….. you, I would refund Jim.”
1. been
2. have
3. was
4. were`,
    expectedAnswer: `Réponse 4 : were. Le conditionnel présent irréel se construit avec « if I were you » (subjonctif passé), suivi de « would + infinitif ».`,
    explanation: `Notion — Second conditional : if + past simple (were pour toutes les personnes), would + base verbale.

Repère — « If I were you, I would… » est la formule figée du conseil ; « If I was » est toléré à l’oral mais non retenu dans un test.

Piège — Le conditionnel français (« si j’étais ») pousse à écrire « was » : en anglais soutenu, on emploie « were ».`,
    example: `« If I were you, I would apologize » : la structure est irréelle (je ne suis pas vous), d’où « were » et « would ».`,
  },
  {
    id: 'annale-2025-qcm-44',
    epreuve: 'epreuve2',
    theme: 'Anglais',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 44 — My uncle’s wife is my …..
1. aunt
2. cousin
3. mother
4. niece`,
    expectedAnswer: `Réponse 1 : aunt. L’épouse de mon oncle est ma tante.`,
    explanation: `Notion — Famille : uncle/aunt, nephew/niece, cousin, brother/sister, father/mother.

Repère — Oncle = uncle ; tante = aunt ; nièce = niece ; cousine = cousin.

Piège — « Niece » (nièce) est le faux ami le plus fréquent : la nièce est la fille du frère ou de la sœur, pas l’épouse de l’oncle.`,
    example: `« My aunt lives in Lyon » désigne l’épouse de mon oncle ou la sœur de mes parents. Le mot est le même dans les deux cas en anglais.`,
  },
  {
    id: 'annale-2025-qcm-45',
    epreuve: 'epreuve2',
    theme: 'Anglais',
    type: 'qcm',
    bareme: 1,
    source: SOURCE,
    statement: `Q 45 — Complete the following sentence: “The recent …….. caused widespread devastation.”
1. huricane
2. huricanne
3. hurricane
4. hurricanne`,
    expectedAnswer: `Réponse 3 : hurricane. L’orthographe correcte est H-U-R-R-I-C-A-N-E.`,
    explanation: `Notion — Orthographe lexicale : deux « r », un seul « c », un seul « n ».

Repère — « Hurricane » (ouragan) ; à distinguer de « typhoon » (Pacifique) et « cyclone » (océan Indien).

Piège — Les distracteurs ajoutent ou déplacent une consonne : le mot ne prend qu’un « c » et un seul « n » final.`,
    example: `« Hurricane Katrina » est l’orthographe consacrée : deux r, un c, un n. Toute autre graphie est fautive même si elle se prononce pareil.`,
  },
];
