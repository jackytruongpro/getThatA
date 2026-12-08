import type { Question } from '../lib/types';
import { ANNALES_2025_QUESTIONS } from './annales-2025';
import { ANNALES_2026_QUESTIONS } from './annales-2026';
import { EXAMPLES } from './examples';
import { KIT_QRC_QUESTIONS } from './qrc-kit';
import { FINANCES_QUESTIONS } from './seed-finances';
import { LOGIQUE_QUESTIONS } from './seed-logique';
import { NUMERIQUE_QUESTIONS } from './seed-numerique';

/**
 * Base de fiches de départ, construite à partir du format officiel du concours
 * externe d'inspecteur des finances publiques (épreuves 1 et 2, option Finances
 * publiques), complétée par un renforcement thématique et des entraînements de
 * logique et de culture numérique.
 */
const CORE_QUESTIONS: Question[] = [
  {
    id: 'q-01-lolf',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quels sont les apports de la loi organique relative aux lois de finances du 1er août 2001 (LOLF) à la gestion des finances de l’État ? (20 lignes au maximum)',
    expectedAnswer: `La LOLF substitue à une logique de moyens une logique de résultats, autour de trois apports principaux.

1. Une nouvelle architecture budgétaire. Les crédits sont votés par mission, puis répartis en programmes et en actions. Le programme est l’unité de responsabilité et de performance ; ses crédits sont en principe limitatifs, avec une fongibilité asymétrique : le gestionnaire peut redéployer des crédits de personnel vers d’autres catégories, mais pas l’inverse.

2. Une culture de la performance. Chaque programme est assorti d’objectifs, d’indicateurs et de cibles, présentés dans le projet annuel de performances (PAP) et rendus compte dans le rapport annuel de performances (RAP). Les responsables de programme disposent d’une marge de gestion et rendent compte de leurs résultats.

3. Plus de transparence et de contrôle. La justification au premier euro, la lisibilité des documents budgétaires, la programmation pluriannuelle, la certification des comptes de l’État et l’information du Parlement renforcent le contrôle démocratique.`,
    explanation: `Méthode — Commencer par la rupture : la LOLF ne réforme pas seulement la présentation du budget, elle déplace la responsabilité (Parlement, ministre, responsable de programme, gestionnaire). Deux ou trois idées suffisent, chacune illustrée par un mécanisme précis.

Notions clés — Mission (regroupement de programmes autour d’une politique publique, votée par le Parlement), programme (unité de responsabilité, crédits limitatifs), action (présentation détaillée), fongibilité asymétrique, objectifs et indicateurs, PAP et RAP, justification au premier euro.

Repères — LOLF n° 2001-692 du 1er août 2001, de valeur organique (art. 34 et 47 de la Constitution) ; première application complète au budget 2006 ; art. 7 LOLF pour le vote par mission ; art. 51 pour la fongibilité ; décret GBCP n° 2012-1246 du 7 novembre 2012 pour la gestion budgétaire et comptable publique.

Piège — Ne pas confondre LOLF (architecture et performance) et GBCP (comptabilités et acteurs). Ne pas affirmer que tous les crédits sont fongibles : la fongibilité est asymétrique et encadrée.`,
  },
  {
    id: 'q-02-equilibre-reel',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Définissez la notion d’équilibre réel du budget des collectivités territoriales. Précisez ce que représente la part « disponible » de l’épargne de la section de fonctionnement.',
    expectedAnswer: `L’équilibre réel, défini à l’article L. 1612-4 du code général des collectivités territoriales, est plus exigeant que l’équilibre arithmétique : il suppose trois conditions cumulatives.

1. Chaque section, fonctionnement et investissement, est votée en équilibre, en recettes et en dépenses réelles.
2. Le remboursement du capital de la dette est couvert par des recettes propres de la section de fonctionnement ou par des ressources propres d’investissement. L’emprunt ne peut donc financer que de nouvelles dépenses d’investissement, jamais le fonctionnement ni le remboursement de la dette existante.
3. Les dépenses et les recettes sont évaluées de manière sincère.

La part « disponible » de la section de fonctionnement correspond à l’autofinancement restant après couverture des dépenses réelles de fonctionnement et du remboursement du capital : c’est l’épargne nette, mobilisable pour les dépenses d’équipement. Elle se lit dans la chaîne : épargne de gestion – charges d’intérêts = épargne brute, puis – remboursement du capital = épargne nette.`,
    explanation: `Méthode — Définir littéralement (art. L. 1612-4 CGCT), décomposer en conditions numérotées, puis répondre à la seconde question par un calcul en chaîne. Le correcteur attend les mots « sections », « remboursement du capital », « emprunt », « autofinancement ».

Notions clés — Équilibre réel et équilibre arithmétique ; épargne de gestion, épargne brute, épargne nette ; capacité de désendettement (encours de dette / épargne brute, seuil d’alerte usuel de 10 à 12 ans) ; autofinancement.

Repères — Art. L. 1612-4 CGCT (équilibre réel) ; L. 1612-5 (saisine de la chambre régionale des comptes en cas de déséquilibre) ; L. 1612-14 (budget non voté ou non équilibré) ; instruction budgétaire et comptable M57 pour le secteur local.

Piège — L’emprunt peut équilibrer la section d’investissement, mais seulement pour financer de l’investissement nouveau. Un budget qui emprunte pour payer des charges courantes n’est pas en équilibre réel, même si ses colonnes sont à zéro.`,
  },
  {
    id: 'q-03-deficit-dette',
    epreuve: 'epreuve2',
    theme: 'Dette et déficit',
    type: 'qrc',
    bareme: 5,
    statement:
      'Distinguez le déficit, la dette et le solde primaire. Pourquoi le solde primaire est-il un indicateur utile pour juger l’effort budgétaire d’un État ?',
    expectedAnswer: `Le déficit est un flux annuel : il mesure l’écart entre les recettes et les dépenses de l’année, et doit être financé par de l’emprunt. La dette est un stock : elle résulte de l’accumulation des déficits passés, diminuée des remboursements ; rapportée au PIB, elle mesure la soutenabilité de la trajectoire.

Le solde primaire est le solde budgétaire avant paiement des intérêts de la dette. Il isole donc l’effort demandé aux politiques publiques et aux prélèvements, en neutralisant le poids du passé. Un solde primaire positif signifie que l’État dégage des ressources pour payer une partie des intérêts ; s’il est négatif, il emprunte même pour financer ses dépenses courantes hors intérêts. Il est particulièrement suivi lorsque la charge d’intérêts augmente ou que les taux remontent, car il indique si la trajectoire de dette peut se stabiliser.

Fin 2024, la dette publique française atteignait environ 3 300 milliards d’euros, soit près de 113 % du PIB, pour un déficit d’environ 5,8 % du PIB.`,
    explanation: `Méthode — Jouer sur les distinctions structurantes : flux et stock, solde global et solde primaire, niveau et variation. Terminer par l’usage opérationnel de l’indicateur (soutenabilité, comparaisons internationales).

Notions clés — Solde budgétaire, solde primaire, charge de la dette, dette brute au sens de Maastricht, déficit structurel et conjoncturel, soutenabilité, effet boule de neige (croissance et taux d’intérêt contre solde primaire).

Repères — Traité de Maastricht (1992) et pacte de stabilité : déficit public limité à 3 % du PIB, dette à 60 % ; surveillance multilatérale européenne et trajectoires de finances publiques ; en France, loi de programmation des finances publiques et articles 34 et 47-2 de la Constitution.

Piège — Le déficit n’est pas la variation de la dette : celle-ci dépend aussi des remboursements, des reprises de dette, des décalages de trésorerie et des taux. Ne pas confondre dette brute et dette nette.`,
  },
  {
    id: 'q-04-tva',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quelles sont les caractéristiques essentielles de la taxe sur la valeur ajoutée ? En quoi est-elle neutre pour les entreprises et efficace pour l’État ?',
    expectedAnswer: `La TVA est un impôt indirect sur la consommation finale, assis sur le prix de vente des biens et services. Elle est proportionnelle, répercutée dans le prix et supportée par le consommateur final ; elle est donc indolore et assise sur une base très large.

Sa neutralité pour les entreprises résulte du mécanisme de déduction : l’entreprise collecte la TVA sur ses ventes et déduit celle qu’elle a payée sur ses achats. Seule la valeur ajoutée créée est effectivement taxée ; la charge ne pèse pas sur le producteur, mais sur le consommateur. Le redevable agit comme un collecteur pour le compte de l’État.

Pour l’État, l’impôt est efficace : base large, rendement élevé et régulier, collecte fractionnée tout au long de la chaîne de production, coût de gestion relativement faible. La TVA est la première recette fiscale de l’État et une ressource majeure des administrations de sécurité sociale et des collectivités.

Ses limites : régressivité par rapport au revenu, complexité des taux (20 %, 10 %, 5,5 %, 2,1 %), sensibilité à la fraude (carrousels, fausses factures).`,
    explanation: `Méthode — Définir la nature de l’impôt, démontrer la neutralité par le mécanisme de déduction, puis évaluer le rendement et les limites. Le correcteur cherche le mot « valeur ajoutée » et la distinction entre redevable et consommateur final.

Notions clés — Impôt indirect, fait générateur (livraison ou prestation), exigibilité, droit à déduction, redevable, consommateur final, taux réduits, autoliquidation, neutralité.

Repères — Art. 256 et suivants du CGI (champ d’application), art. 271 (déduction) et 278 et suivants (taux) ; directive 2006/112/CE ; TVA collectée par la DGFiP ; environ la moitié des recettes fiscales nettes de l’État.

Piège — La TVA n’est pas un impôt sur le chiffre d’affaires « cumulatif » : sans déduction, elle serait un impôt en cascade. Ne pas dire qu’elle est progressive : elle est proportionnelle, et régressive en proportion du revenu.`,
  },
  {
    id: 'q-05-taxe-habitation',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'La suppression de la taxe d’habitation sur les résidences principales a-t-elle mis fin à l’autonomie financière des communes ?',
    expectedAnswer: `La réforme n’a pas supprimé l’autonomie financière, mais elle en a modifié profondément les fondements.

La taxe d’habitation sur les résidences principales, supprimée entre 2020 et 2023, était le seul impôt local dont les communes fixaient librement le taux. Pour les compenser, l’État leur a transféré la part départementale de la taxe foncière sur les propriétés bâties et une fraction de TVA ; les départements reçoivent une fraction de TVA et de DMTO.

Les communes conservent donc des ressources propres et un pouvoir de taux sur la taxe foncière et la cotisation foncière des entreprises, mais leur autonomie de décision s’est réduite : la compensation est figée sur la situation de 2020, la croissance des bases ne profite plus mécaniquement, et la dépendance à une recette nationale affectée augmente. Le lien entre le vote local et l’effort fiscal local s’est distendu.

Au sens de l’article 72-2 de la Constitution, l’autonomie financière suppose des ressources propres et un pouvoir de fixer les taux ; elle subsiste formellement, mais elle est fragilisée dans son effectivité.`,
    explanation: `Méthode — Répondre « non, mais » : distinguer autonomie juridique (ressources propres, pouvoir de taux) et autonomie réelle (marges de décision, prévisibilité). Structurer en trois temps : avant, compensation, effets.

Notions clés — Autonomie financière (art. 72-2 C), ressources propres, pouvoir de taux, compensation, fraction de TVA affectée, taxe foncière, CFE, coefficient de compensation figé, péréquation.

Repères — Loi de finances pour 2020 (suppression progressive de la TH sur les résidences principales) ; art. 72-2 de la Constitution ; art. L. 1612-4 CGCT ; loi de finances pour 2021 pour les fractions de TVA.

Piège — Ne pas confondre suppression de la TH principale et suppression de la TH sur les résidences secondaires, qui subsiste et reste au bénéfice des communes. Ne pas conclure à une perte totale d’autonomie : le pouvoir de taux sur la taxe foncière demeure.`,
  },
  {
    id: 'q-06-ordonnateur-comptable',
    epreuve: 'epreuve2',
    theme: 'Comptabilité publique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Expliquez le principe de séparation des ordonnateurs et des comptables publics. Quelles en sont la portée et les limites ?',
    expectedAnswer: `Le principe, posé par le décret relatif à la gestion budgétaire et comptable publique, organise un double contrôle de la dépense publique.

L’ordonnateur — ministre, préfet, maire, président de conseil départemental — décide et prescrit l’exécution : il engage, liquide et ordonnance les dépenses, constate et liquide les recettes. Il ne manipule pas les fonds.

Le comptable public, agent de la DGFiP, paie les dépenses et encaisse les recettes après avoir vérifié la régularité de l’opération : existence du crédit, qualité de l’ordonnateur, justification de la dépense, calcul de la liquidation, application des règles de prescription. Il tient la comptabilité et engage sa responsabilité personnelle et pécuniaire ; ses comptes sont jugés par la Cour des comptes ou les chambres régionales.

La portée est double : protection du denier public par un contrôle croisé et traçabilité complète de la chaîne de la dépense. Les limites tiennent aux délais, à la complexité, au risque de conflits d’interprétation et à la tentation de considérer le comptable comme un second décideur. Les régies et les dépenses sans ordonnancement préalable sont des exceptions encadrées.`,
    explanation: `Méthode — Décrire la chaîne (engager, liquider, ordonner, payer) en attribuant chaque étape à son acteur, puis tirer la portée et les limites. Un schéma mental en deux colonnes est efficace.

Notions clés — Ordonnateur, comptable public, engagement, liquidation, ordonnancement, paiement, contrôle de la régularité, responsabilité personnelle et pécuniaire (RPP), jugement des comptes, régie d’avances et de recettes.

Repères — Décret GBCP n° 2012-1246 du 7 novembre 2012, qui s’est substitué au règlement général sur la comptabilité publique de 1962 ; art. 15 de la Déclaration des droits de l’homme et du citoyen pour le consentement à l’impôt et le contrôle de la dépense ; Cour des comptes et chambre du discipline budgétaire et financière pour le jugement des comptes.

Piège — Le comptable ne juge pas l’opportunité de la dépense : il contrôle sa régularité. L’ordonnateur, lui, est responsable du choix et de la qualité de la dépense.`,
  },
  {
    id: 'q-07-cour-des-comptes',
    epreuve: 'epreuve2',
    theme: 'Contrôle et évaluation',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quelles sont les missions de la Cour des comptes dans le contrôle des finances publiques ? Quelles en sont les limites ?',
    expectedAnswer: `La Cour des comptes est une juridiction financière indépendante, dont le rôle est triple.

Elle juge les comptes des comptables publics : Cour des comptes pour l’État et les établissements publics nationaux, chambres régionales des comptes pour les collectivités. Elle sanctionne les manquements à la responsabilité personnelle et pécuniaire.

Elle contrôle la régularité et la qualité de la gestion : exécution budgétaire de l’État, administrations, établissements publics, sécurité sociale et une partie du secteur public local. Elle certifie les comptes de l’État et ceux du régime général de sécurité sociale.

Elle évalue les politiques publiques et informe : rapport annuel, rapports thématiques, référé, et assistance au Parlement dans le contrôle de l’action du Gouvernement (art. 47-2 de la Constitution).

Ses limites : contrôle a posteriori, absence de pouvoir d’injonction budgétaire, suites données variables aux recommandations, dépendance à la qualité des comptes et à la coopération des administrations.`,
    explanation: `Méthode — Distinguer les fonctions (juger, contrôler, certifier, évaluer, informer) et illustrer chacune par un destinataire. Terminer par une analyse lucide de l’effectivité.

Notions clés — Juridiction financière, indépendance, certification, rapport annuel, référé, chambres régionales des comptes, Cour des comptes européenne, évaluation des politiques publiques, suites.

Repères — Art. 47-2 de la Constitution (révision de 2008) : « La Cour des comptes assiste le Parlement dans le contrôle de l’action du Gouvernement » ; loi du 22 juin 1967 ; LOLF, art. 58 ; Cour de discipline budgétaire et financière pour les fautes de gestion.

Piège — La Cour ne vote pas le budget et ne peut pas annuler une dépense ; elle juge des comptes et formule des observations. La certification ne garantit pas l’efficacité de la politique publique, seulement la fidélité des comptes.`,
  },
  {
    id: 'q-08-ondam',
    epreuve: 'epreuve2',
    theme: 'Finances sociales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que l’objectif national de dépenses d’assurance maladie (ONDAM) ? Quelles sont ses forces et ses limites comme instrument de maîtrise des dépenses de santé ?',
    expectedAnswer: `L’ONDAM est un objectif de dépenses voté chaque année par le Parlement dans la loi de financement de la sécurité sociale. Il fixe un plafond prévisionnel pour les dépenses d’assurance maladie : soins de ville, établissements de santé, établissements médico-sociaux, contribution à la dette.

Il constitue un instrument de pilotage macro-budgétaire : il donne une norme de dépense, permet de suivre les dépassements en cours d’année, déclenche un mécanisme d’alerte et, si nécessaire, une loi de financement rectificative. Il est décliné en sous-objectifs (ville, hôpital, médico-social) et sert de cadre aux négociations conventionnelles avec les professionnels de santé.

Ses forces : lisibilité, responsabilisation des acteurs, lien avec la trajectoire de dépenses publiques. Ses limites : périmètre incomplet, dépassements récurrents, effet « norme » qui ne garantit pas l’efficience, risque de report de charges sur les ménages et les complémentaires, difficulté à intégrer les innovations et les besoins de prévention.

L’ONDAM encadre donc la dépense, mais ne suffit pas à piloter la performance du système de santé.`,
    explanation: `Méthode — Définir (quoi, qui, où), expliquer l’utilité (pilotage, alerte), puis évaluer. Ne pas se contenter d’un chiffre : le mécanisme compte davantage.

Notions clés — LFSS, ONDAM, sous-objectifs, comité d’alerte, loi de financement rectificative, dépenses d’assurance maladie, maîtrise médicalisée, reste à charge, dette sociale (CADES).

Repères — Loi organique n° 96-646 du 22 juillet 1996 relative aux lois de financement de la sécurité sociale ; ONDAM voté chaque année en LFSS ; branche maladie de la Sécurité sociale ; rapport de la commission des comptes de la sécurité sociale.

Piège — L’ONDAM n’est pas un plafond au sens juridique strict : c’est un objectif, dont le dépassement est constaté et traité. Il ne couvre pas l’ensemble des dépenses de santé (reste à charge, complémentaires).`,
  },
  {
    id: 'q-09-ue-ressources',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment l’Union européenne finance-t-elle son budget ? Quels en sont les principes et les instruments de contrôle ?',
    expectedAnswer: `Le budget de l’UE repose sur des ressources propres, et non sur des contributions volontaires des États.

Les ressources propres traditionnelles comprennent les droits de douane et les cotisations sucre. S’y ajoutent une ressource fondée sur la TVA, une ressource assise sur le revenu national brut (RNB), une contribution sur les déchets plastiques non recyclés et, plus récemment, des ressources liées aux politiques climatiques et numériques. La ressource RNB est la plus importante : elle équilibre le budget et répartit la charge selon la richesse des États.

Le budget est encadré par un cadre financier pluriannuel, adopté pour sept ans, qui fixe les plafonds par rubrique et la trajectoire des dépenses. Le budget annuel doit respecter ces plafonds et l’équilibre en recettes et en dépenses.

Les principes budgétaires sont classiques : unité, universalité, annualité, spécialité, sincérité, bonne gestion financière. Le contrôle est exercé par la Cour des comptes européenne (certification et contrôle), le Parlement européen (décharge), l’OLAF et le Parquet européen pour la fraude.`,
    explanation: `Méthode — Distinguer les ressources (dont la logique de contribution selon la richesse) du cadre de dépenses (CFP), puis les principes et le contrôle. Le sujet appelle une réponse institutionnelle plus que chiffrée.

Notions clés — Ressources propres, ressource RNB, ressource TVA, droits de douane, cadre financier pluriannuel (MFF), budget annuel, décharge, Cour des comptes européenne, OLAF, Parquet européen, NextGenerationEU.

Repères — Décision ressources propres de 2020 ; règlement (UE) 2020/2093 sur le cadre financier pluriannuel 2021-2027 ; règlement financier de l’UE ; art. 310 et suivants du traité sur le fonctionnement de l’Union européenne.

Piège — Le budget de l’UE doit être équilibré : l’Union ne peut pas emprunter pour financer son fonctionnement courant. Les emprunts de NextGenerationEU sont une exception temporaire et affectée.`,
  },
  {
    id: 'q-10-cycle-budget',
    epreuve: 'epreuve2',
    theme: 'Budget de l’État',
    type: 'qrc',
    bareme: 5,
    statement: 'Décrivez les grandes étapes de l’élaboration et du vote du budget de l’État.',
    expectedAnswer: `Le cycle budgétaire s’étend sur plus d’un an et associe le Gouvernement, le Parlement et le Conseil constitutionnel.

Au printemps, le Gouvernement fixe ses orientations : programme de stabilité transmis à la Commission européenne, débat d’orientation des finances publiques au Parlement, cadrage de la trajectoire. À l’été, des conférences budgétaires déterminent les plafonds par mission, notifiés par lettres-plafonds ; les ministères préparent leurs projets annuels de performances.

Le projet de loi de finances est adopté en Conseil des ministres et déposé à l’Assemblée nationale au plus tard le premier mardi d’octobre. Le Parlement dispose de 70 jours pour l’examiner ; l’Assemblée nationale examine d’abord le texte, puis le Sénat. Le vote intervient mission par mission ; le Gouvernement peut engager sa responsabilité. Le Conseil constitutionnel peut être saisi avant promulgation. La loi doit être promulguée avant le 31 décembre.

L’exécution est ensuite suivie par les contrôleurs budgétaires et les comptables, puis la loi de règlement arrête les comptes de l’année et la Cour des comptes certifie les comptes de l’État.`,
    explanation: `Méthode — Suivre la chronologie plutôt que les institutions : cadrage, préparation, vote, exécution, contrôle. Donner les délais clés, qui distinguent une bonne copie.

Notions clés — Programme de stabilité, débat d’orientation des finances publiques, conférences budgétaires, lettres-plafonds, PLF, mission, article 49.3, saisine du Conseil constitutionnel, loi de règlement, certification.

Repères — Art. 39 et 47 de la Constitution ; art. 7 et suivants de la LOLF ; loi de programmation des finances publiques ; Cour des comptes pour la certification.

Piège — Ne pas dire que le budget est voté en une seule fois : le vote se fait par mission, et le texte peut être adopté sans vote explicite en cas d’engagement de responsabilité. Ne pas oublier la loi de règlement.`,
  },
  {
    id: 'q-11-cas-commune',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'cas-pratique',
    bareme: 5,
    statement: `Une commune de 12 000 habitants présente les données suivantes pour l’exercice N :
— recettes réelles de fonctionnement : 18,4 M€ ;
— dépenses réelles de fonctionnement : 15,9 M€, dont 0,5 M€ de charges d’intérêts ;
— encours de dette au 31 décembre : 9,6 M€ ;
— remboursement du capital de la dette : 1,1 M€ ;
— dépenses d’équipement : 3,2 M€.

1) Calculez l’épargne de gestion, l’épargne brute et l’épargne nette.
2) Calculez la capacité de désendettement et commentez la situation financière de la commune.`,
    expectedAnswer: `1) Épargne de gestion = recettes réelles de fonctionnement – dépenses réelles de fonctionnement hors intérêts = 18,4 – (15,9 – 0,5) = 3,0 M€.
Épargne brute = épargne de gestion – charges d’intérêts = 3,0 – 0,5 = 2,5 M€, soit 13,6 % des recettes réelles de fonctionnement.
Épargne nette = épargne brute – remboursement du capital = 2,5 – 1,1 = 1,4 M€.

2) Capacité de désendettement = encours de dette / épargne brute = 9,6 / 2,5 = 3,84 années, soit environ 3 ans et 10 mois.

La commune présente une situation confortable : un taux d’épargne brute de 13,6 %, une capacité de désendettement nettement inférieure au seuil d’alerte usuel de 10 ans et un poids des intérêts limité (3,1 % des dépenses réelles de fonctionnement). Les 3,2 M€ d’équipement peuvent être financés par 1,4 M€ d’autofinancement et 1,8 M€ d’emprunt nouveau, ce qui reste soutenable.

Points de vigilance : progression de l’encours, niveau des taux futurs et qualité de l’épargne (part des recettes non maîtrisables). Une capacité de désendettement faible ne dispense pas de surveiller la structure de la dette.`,
    explanation: `Méthode — Poser les formules avant de calculer, arrondir avec une unité claire, puis commenter en trois temps : niveau, tendance, soutenabilité. Un calcul juste mais non commenté ne rapporte qu’une partie des points.

Notions clés — Épargne de gestion (avant intérêts), épargne brute ou CAF brute (après intérêts), épargne nette (après remboursement du capital), capacité de désendettement, taux d’épargne, taux d’équipement, annuité de la dette.

Repères — Article L. 1612-4 CGCT ; seuil d’alerte de 10 à 12 ans de capacité de désendettement retenu par les chambres régionales des comptes et les agences de notation ; instruction M57.

Piège — Ne pas déduire les intérêts deux fois : l’épargne de gestion les exclut, l’épargne brute les déduit. La capacité de désendettement se calcule avec l’épargne brute, jamais avec l’épargne nette.`,
  },
  {
    id: 'q-12-fraude-fiscale',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    statement: 'Qu’est-ce que la fraude fiscale ? Quels moyens la DGFiP mobilise-t-elle pour la combattre ?',
    expectedAnswer: `La fraude fiscale est la soustraction illégale à l’impôt, par dissimulation de revenus ou de patrimoine, minoration de déclarations, fausses factures, sociétés écrans ou organisation d’insolvabilité. Elle se distingue de l’optimisation fiscale, légale, et de l’abus de droit, qui consiste à user d’actes fictifs ou d’une interprétation littérale contraire à l’intention du législateur pour éluder l’impôt.

La DGFiP combine plusieurs leviers :
— le contrôle sur pièces et la vérification de comptabilité sur place ;
— le droit de communication auprès de tiers (banques, plateformes, administrations) et l’exploitation des données massives pour cibler les dossiers ;
— la coopération internationale : échange automatique de renseignements, déclaration des comptes étrangers, conventions fiscales ;
— les procédures répressives : majorations (40 % en cas de manquement délibéré, 80 % en cas de manœuvres frauduleuses) et poursuites pénales sur le fondement de l’article 1741 du CGI, en lien avec le parquet.

La lutte est aussi préventive : simplification déclarative, accompagnement, verrouillage des dispositifs, évaluation du risque.`,
    explanation: `Méthode — Définir par opposition (fraude, optimisation, abus de droit), puis classer les moyens en trois familles : contrôle, renseignement, sanction. Une réponse qui ne cite que les sanctions est incomplète.

Notions clés — Fraude fiscale, optimisation, abus de droit (art. L. 64 du LPF), contrôle sur pièces, vérification de comptabilité, droit de communication, exploitation des données, échange de renseignements, majorations, article 1741 du CGI.

Repères — Art. 1741 du CGI (délit de fraude fiscale) ; art. 1728 et 1729 du CGI (majorations) ; L. 10 et L. 64 du LPF ; service du contrôle fiscal de la DGFiP ; Parquet national financier ; convention multilatérale d’assistance administrative.

Piège — L’optimisation n’est pas la fraude : elle est légale, même si elle peut être encadrée. L’abus de droit est une qualification juridique, pas une simple opinion sur un montage.`,
  },
  {
    id: 'q-13-sincerite',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    statement:
      'Qu’est-ce que le principe de sincérité budgétaire ? Comment est-il garanti et quelles en sont les limites ?',
    expectedAnswer: `La sincérité budgétaire exige que les prévisions de recettes et de dépenses soient établies sans dissimulation ni minoration, et que les comptes donnent une image fidèle de la situation financière. Elle est distincte de la seule exactitude arithmétique : elle porte sur la vraisemblance des hypothèses.

Elle est garantie par plusieurs mécanismes : les documents budgétaires et leurs annexes explicatives, la justification au premier euro, la trajectoire de finances publiques et son suivi, le contrôle du Parlement, la certification des comptes de l’État par la Cour des comptes et le contrôle de constitutionnalité. Le Conseil constitutionnel censure les prévisions manifestement insincères.

Ses limites sont réelles : les prévisions reposent sur des hypothèses de croissance et de taux, les reports de charges et les sous-budgétisations peuvent différer les difficultés, les dispositifs exceptionnels et les décalages de trésorerie brouillent la lecture. La sincérité est donc une exigence de moyen, difficile à sanctionner en pratique.

Elle conditionne pourtant la crédibilité de l’État sur les marchés et la qualité du débat démocratique.`,
    explanation: `Méthode — Définir (prévisions et comptes), distinguer sincérité et exactitude, présenter les garde-fous institutionnels, puis les limites avec des exemples concrets (reports, hypothèses de croissance).

Notions clés — Sincérité, image fidèle, régularité, certification, justification au premier euro, hypothèses macroéconomiques, sous-budgétisation, reports de charges, contrôle constitutionnel.

Repères — Art. 32 de la LOLF (comptes réguliers, sincères, image fidèle) ; art. 47-2 de la Constitution ; art. 58 de la LOLF (certification) ; jurisprudence du Conseil constitutionnel sur la sincérité des prévisions.

Piège — La sincérité n’est pas l’exactitude : une prévision peut être sincère et se révéler fausse. Ne pas la confondre avec l’équilibre budgétaire.`,
  },
  {
    id: 'q-14-financement-dette',
    epreuve: 'epreuve2',
    theme: 'Dette et déficit',
    type: 'qrc',
    bareme: 5,
    statement:
      'Comment l’État français finance-t-il sa dette ? Décrivez les instruments et la stratégie de l’Agence France Trésor.',
    expectedAnswer: `L’État finance son déficit et ses remboursements par l’émission de titres sur les marchés financiers, principalement par adjudication.

Deux grandes catégories d’instruments : les bons du Trésor à taux fixe et à intérêts précomptés (BTF), de maturité inférieure ou égale à un an, pour la trésorerie ; les obligations assimilables du Trésor (OAT), de maturité de 2 à 50 ans, à taux fixe ou indexées sur l’inflation, pour le financement long. S’y ajoutent des émissions en devises et des produits de diversification.

L’Agence France Trésor, créée en 2001 et rattachée à la Direction générale du Trésor, est chargée de la stratégie d’émission : elle publie un programme de financement annuel, conduit les adjudications, assure la liquidité du marché et diversifie la base d’investisseurs. Elle gère aussi la trésorerie de l’État et les dépôts.

La stratégie vise trois objectifs : minimiser le coût de la dette à moyen terme, sécuriser le financement et lisser l’échéancier, préserver la confiance des investisseurs. La charge de la dette dépend de l’encours, des taux et de l’inflation ; elle dépasse 50 milliards d’euros par an.`,
    explanation: `Méthode — Distinguer financement court (trésorerie) et long (dette), puis décrire l’émetteur et sa stratégie. Les mots BTF, OAT et AFT sont attendus.

Notions clés — Adjudication, BTF, OAT, OAT indexée sur l’inflation, programme de financement, encours, charge de la dette, échéancier, liquidité, spread, notation souveraine.

Repères — Agence France Trésor créée en 2001 ; article 34 de la Constitution pour l’autorisation de l’emprunt ; loi de finances pour le plafond d’émission ; dette publique au sens de Maastricht.

Piège — La charge de la dette n’est pas la dette : c’est le coût annuel des intérêts. Un encours élevé peut avoir une charge faible si les taux d’émission sont bas et les maturités longues.`,
  },
  {
    id: 'q-15-dgf-perequation',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quels sont les objectifs de la dotation globale de fonctionnement ? La péréquation fonctionne-t-elle réellement ?',
    expectedAnswer: `La DGF est la principale dotation de l’État aux collectivités territoriales. Elle poursuit deux objectifs : compenser les charges liées à l’exercice des compétences et corriger les inégalités de ressources entre collectivités.

Elle se compose, pour les communes, d’une dotation forfaitaire, de la dotation de solidarité urbaine, de la dotation de solidarité rurale et de la dotation nationale de péréquation ; pour les intercommunalités, d’une dotation d’intercommunalité. Les départements et les régions perçoivent également des dotations, complétées par des dispositifs de péréquation.

La péréquation est verticale (dotations versées par l’État) et horizontale (fonds alimentés par les collectivités, comme le fonds de péréquation des ressources intercommunales et communales). Elle fonctionne, mais de manière limitée : l’enveloppe globale est contrainte, les critères sont complexes et parfois peu lisibles, et la péréquation ne compense pas les écarts structurels de charges. Elle réduit les inégalités à la marge sans garantir l’égalité des situations.

Le débat porte donc sur le montant de l’enveloppe et sur la simplicité des critères.`,
    explanation: `Méthode — Définir la DGF, énumérer ses composantes sans exhaustivité inutile, puis distinguer péréquation verticale et horizontale. Conclure par une évaluation nuancée.

Notions clés — DGF, dotation forfaitaire, DSU, DSR, DNP, FPIC, péréquation verticale et horizontale, potentiel fiscal, effort fiscal, charges.

Repères — Art. L. 2334-1 et suivants du CGCT (communes) ; L. 3334-1 et suivants (départements) ; L. 4332-1 et suivants (régions) ; loi de finances annuelle pour le montant de la DGF.

Piège — La DGF n’est pas une recette fiscale : c’est un transfert. Elle ne doit pas être confondue avec les dotations d’investissement (DETR, DSIL), qui financent des projets.`,
  },
  {
    id: 'q-16-comptabilites',
    epreuve: 'epreuve2',
    theme: 'Comptabilité publique',
    type: 'qrc',
    bareme: 5,
    statement:
      'Quelles différences existe-t-il entre la comptabilité budgétaire et la comptabilité générale de l’État ? Pourquoi sont-elles complémentaires ?',
    expectedAnswer: `La comptabilité budgétaire retrace l’exécution des autorisations parlementaires : elle suit les crédits, les engagements, les ordonnancements et les paiements. Elle est tenue en comptabilité de caisse et permet de vérifier le respect des plafonds votés et la disponibilité des crédits. Elle répond à une logique de contrôle budgétaire.

La comptabilité générale retrace le patrimoine, les créances et les dettes, les charges et les produits. Elle est tenue en droits constatés, selon le plan comptable de l’État inspiré des normes IPSAS, et vise l’image fidèle de la situation financière. Elle intègre amortissements, provisions et engagements hors bilan.

Les deux comptabilités sont complémentaires : la comptabilité budgétaire assure la régularité de l’autorisation et de la trésorerie ; la comptabilité générale éclaire la soutenabilité et le coût économique des politiques publiques. Leur rapprochement, prévu par le décret GBCP, permet d’expliquer les écarts entre le solde budgétaire et le résultat comptable.

La certification des comptes de l’État par la Cour des comptes repose sur cette articulation.`,
    explanation: `Méthode — Comparer sur trois critères : objet, base de comptabilisation, finalité. Puis montrer l’articulation par un exemple (une charge constatée mais non payée).

Notions clés — Comptabilité de caisse, droits constatés, autorisation budgétaire, engagement, ordonnancement, plan comptable de l’État, IPSAS, amortissement, provision, engagements hors bilan, certification.

Repères — Décret GBCP n° 2012-1246 du 7 novembre 2012 ; art. 27 et 32 de la LOLF ; certification des comptes de l’État depuis 2006 ; Cour des comptes.

Piège — La comptabilité générale ne remplace pas la comptabilité budgétaire : le budget reste voté en crédits. Ne pas confondre résultat comptable et solde budgétaire.`,
  },
  {
    id: 'q-17-note-dette',
    epreuve: 'epreuve1',
    theme: 'Dette et déficit',
    type: 'note-de-synthese',
    bareme: 20,
    statement:
      'Épreuve 1 — Note de synthèse. À partir d’un dossier documentaire de 25 pages consacré à la dette publique, rédigez une note de synthèse sur le sujet : « La dette publique est-elle une fatalité ? ». Vous disposez de 4 heures et de 5 à 6 pages.',
    expectedAnswer: `Une note de synthèse n’exprime pas la thèse du candidat : elle restitue de manière ordonnée et neutre les analyses du dossier. Le plan attendu se déduit du dossier ; à titre d’exemple, il pourrait s’organiser ainsi.

Introduction : définir la dette publique (stock, dette maastrichtienne, administrations publiques), rappeler son niveau (environ 113 % du PIB fin 2024), poser la problématique — la dynamique de la dette relève-t-elle de contraintes subies ou de choix politiques ? — et annoncer le plan.

I. Une dynamique largement subie
— le poids des chocs (crise financière, sanitaire, énergétique) et des stabilisateurs automatiques ;
— l’effet boule de neige : écart entre taux d’intérêt et croissance ;
— les dépenses structurelles (retraites, santé, charge de la dette).

II. Une contrainte désormais encadrée
— les règles européennes et la trajectoire de finances publiques ;
— la loi de programmation et le rôle du Parlement ;
— la surveillance des marchés et la notation.

III. Des marges de manœuvre politiques
— le levier de la croissance et de l’emploi ;
— la maîtrise et la qualité de la dépense publique ;
— les recettes et la lutte contre la fraude.

Conclusion : la dette n’est pas une fatalité naturelle, mais une contrainte qui résulte de choix et de chocs ; sa maîtrise suppose une trajectoire crédible plutôt qu’un ajustement brutal.`,
    explanation: `Méthode — La note de synthèse est un exercice de restitution : aucune opinion personnelle, aucune citation non sourcée. Consacrer 45 minutes à la lecture et au repérage, 30 minutes au plan, 2 heures à la rédaction, 30 minutes à la relecture. Une introduction de 15 à 20 lignes, trois parties équilibrées, des transitions explicites.

Notions clés — Dette brute au sens de Maastricht, déficit, solde primaire, charge de la dette, effet boule de neige, règle budgétaire, trajectoire, soutenabilité.

Repères — Art. 34 et 47-2 de la Constitution ; loi de programmation des finances publiques ; pacte de stabilité et de croissance ; rapports de la Cour des comptes et du Conseil d’orientation des finances publiques.

Piège — Ne pas transformer la note en dissertation : « est-elle une fatalité ? » est la question du dossier, pas une invitation à défendre une thèse. Ne pas recopier les documents : reformuler et hiérarchiser.`,
  },
  {
    id: 'q-18-question-argumentee',
    epreuve: 'epreuve1',
    theme: 'Budget de l’État',
    type: 'question-argumentee',
    bareme: 10,
    statement:
      'Épreuve 1, seconde partie. « Faut-il inscrire une règle d’équilibre budgétaire dans la Constitution ? » Vous formulerez un avis argumenté et proposerez une action à mettre en œuvre. (10 points)',
    expectedAnswer: `Position proposée : une règle constitutionnelle d’équilibre n’est ni nécessaire ni suffisante ; il faut lui préférer un dispositif de trajectoire crédible, contrôlable et révisable.

Arguments favorables : la règle crée un engagement visible et limite la tentation du déficit ; elle rassure les marchés et les partenaires européens ; elle élève le débat au niveau constitutionnel, donc au-dessus des majorités conjoncturelles. L’expérience de plusieurs États montre qu’une règle chiffrée peut discipliner les finances publiques.

Arguments défavorables : elle rigidifie la réponse aux crises, comme l’a montré la pandémie ; elle déplace l’arbitrage vers le juge constitutionnel ; elle peut être contournée par des dispositifs exceptionnels et des reports de charges ; elle ne dit rien de la qualité de la dépense. La Constitution fixe déjà des principes (art. 34, 47-2) et la loi de programmation organise la trajectoire.

Action proposée : inscrire non pas un plafond rigide, mais une obligation de trajectoire pluriannuelle votée par le Parlement, assortie d’un mécanisme de correction automatique et d’un rapport annuel indépendant. Cela concilie crédibilité et capacité d’adaptation.`,
    explanation: `Méthode — Prendre position explicitement dès l’introduction, puis organiser deux séries d’arguments et conclure par une action opérationnelle. Le jury évalue la clarté de la position, la qualité de l’argumentation et le réalisme de la proposition.

Notions clés — Règle d’or, règle budgétaire, trajectoire pluriannuelle, mécanisme de correction, indépendance des prévisions, contrôle parlementaire, art. 34 et 47-2 C.

Repères — Loi de programmation des finances publiques ; pacte de stabilité et de croissance ; Conseil constitutionnel ; Cour des comptes ; expériences étrangères (Suisse, Allemagne).

Piège — Ne pas rester descriptif : la question demande un avis. Une réponse « il y a des avantages et des inconvénients » sans position finale est pénalisée.`,
  },
  {
    id: 'q-19-note-simplification',
    epreuve: 'epreuve1',
    theme: 'Budget de l’État',
    type: 'note-de-synthese',
    bareme: 20,
    statement:
      'Épreuve 1 — Note de synthèse. À partir d’un dossier de 25 pages consacré à la modernisation de l’action publique, rédigez une note de synthèse sur le sujet : « Simplifier la dépense publique : quelles marges de manœuvre pour l’État ? ».',
    expectedAnswer: `Introduction : rappeler le poids de la dépense publique (environ 57 % du PIB), la distinction entre niveau et efficacité, et poser la problématique : simplifier signifie-t-il dépenser moins ou dépenser mieux ?

I. Un empilement de dépenses et de dispositifs
— la multiplicité des opérateurs et des guichets ;
— les dépenses fiscales et les niches ;
— les normes et les circuits de contrôle.

II. Des leviers de simplification déjà engagés
— la revue des dépenses et l’évaluation des politiques publiques ;
— la dématérialisation et la mutualisation des fonctions support ;
— la clarification des compétences entre l’État et les collectivités.

III. Les conditions d’une simplification effective
— un pilotage par la performance plutôt que par la norme ;
— la stabilité des règles et la visibilité pluriannuelle ;
— l’acceptabilité sociale et la qualité du service rendu.

Conclusion : les marges existent, mais elles supposent de renoncer à certaines dépenses et de mieux évaluer, plutôt que d’appliquer des coupes uniformes.`,
    explanation: `Méthode — La note doit suivre le dossier, pas un plan préconçu. Repérer les définitions, les chiffres, les controverses et les propositions ; construire un plan qui rend compte de cette structure. Éviter l’accumulation de citations.

Notions clés — Dépense publique, dépenses fiscales, opérateurs de l’État, revue des dépenses, évaluation des politiques publiques, norme de dépense, ONDAM, qualité de la dépense.

Repères — LOLF (performance), loi de programmation des finances publiques, Cour des comptes (rapports sur la dépense publique), France Stratégie, Conseil d’orientation des finances publiques.

Piège — Confondre « simplifier » et « réduire ». Une note de synthèse doit rendre compte de la pluralité des analyses du dossier, y compris des objections.`,
  },
];

/**
 * Base complète : fiches de départ, renforcement Finances publiques,
 * tests de logique et culture numérique.
 */
export const SEED_QUESTIONS: Question[] = [
  ...CORE_QUESTIONS,
  ...FINANCES_QUESTIONS,
  ...LOGIQUE_QUESTIONS,
  ...NUMERIQUE_QUESTIONS,
  ...ANNALES_2026_QUESTIONS,
  ...ANNALES_2025_QUESTIONS,
  ...KIT_QRC_QUESTIONS,
].map((question) => ({
  ...question,
  example: question.example ?? EXAMPLES[question.id] ?? '',
}));
