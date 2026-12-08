import type { Question } from '../../lib/types';

/**
 * Annales 2026 — épreuve écrite n° 2, option Finances publiques.
 * Partie 2 : quatre questions à réponses courtes, 20 lignes maximum chacune.
 * Les corrigés sont des propositions de copy, pas les corrigés officiels.
 */
export const ANNALES_QRC_QUESTIONS: Question[] = [
  {
    id: 'annale-2026-qrc-01',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    source: 'annales-2026',
    image: '/annales/qrc1-schema.png',
    statement: `Question n° 1 — Définissez la notion d’équilibre réel dans le budget des collectivités territoriales (15 lignes au maximum).

À partir du schéma ci-dessous et de vos connaissances personnelles, vous répondrez aux questions suivantes :
— Le schéma concerne-t-il les dépenses ou les recettes d’une collectivité ? (1 ligne au maximum)
— Par conséquent, à quoi correspond la part « Disponible » en section de fonctionnement ? (1 ligne au maximum)
— La part « Disponible » de la section de fonctionnement peut-elle abonder la section d’investissement (où se situe le point d’interrogation sur le schéma) ? Commentez en mobilisant vos connaissances personnelles (3 lignes au maximum).

Le schéma de la section de fonctionnement figure ci-dessous.`,
    expectedAnswer: `L’équilibre réel est défini à l’article L. 1612-4 du code général des collectivités territoriales. Il est plus exigeant qu’un simple équilibre arithmétique et suppose trois conditions cumulatives.

1. Chaque section, fonctionnement et investissement, est votée en équilibre, en recettes et en dépenses réelles.

2. Le remboursement du capital de la dette est couvert par des recettes propres de la section de fonctionnement ou par des ressources propres d’investissement. L’emprunt ne peut donc financer que de nouvelles dépenses d’investissement, jamais les charges courantes ni le remboursement de la dette existante.

3. Les dépenses et les recettes sont évaluées de manière sincère, sans minoration ni report de charges.

Réponses au schéma :
— Le schéma concerne les dépenses de la section de fonctionnement : frais liés aux dépenses courantes, amortissements et provisions, puis part disponible.
— La part « Disponible » correspond à l’épargne disponible, c’est-à-dire à l’autofinancement restant après le paiement des dépenses courantes et la constitution des amortissements et provisions.
— Oui, elle peut abonder la section d’investissement par un virement de la section de fonctionnement. Ce virement finance les dépenses d’équipement et, le cas échéant, le remboursement du capital de la dette. Il traduit l’autofinancement de la collectivité. La part disponible ne doit toutefois pas être confondue avec l’épargne nette, qui correspond à ce qui reste après le remboursement du capital.`,
    explanation: `Méthode — Définir par le texte (art. L. 1612-4 CGCT), puis énumérer les trois conditions. Traiter ensuite le schéma en trois réponses courtes et distinctes : nature (dépenses), signification (épargne disponible), affectation (virement à l’investissement).

Notions clés — Équilibre réel et équilibre arithmétique ; sections de fonctionnement et d’investissement ; autofinancement ; épargne de gestion, épargne brute, épargne nette ; remboursement du capital ; sincérité.

Repères — Art. L. 1612-4 CGCT ; L. 1612-5 (saisine de la chambre régionale des comptes en cas de déséquilibre) ; L. 1612-14 (budget non voté ou non équilibré) ; instruction M57.

Piège — Répondre « recettes » parce que le schéma montre un solde : la colonne décrit l’emploi des recettes, donc des dépenses. Ne pas dire que l’emprunt peut rembourser l’emprunt : c’est précisément ce que l’équilibre réel interdit.`,
    example: `La commune de Saint-Flour, 6 500 habitants, vote un budget où les recettes réelles de fonctionnement atteignent 9,2 M€. Les frais courants consomment 7,1 M€, les amortissements et provisions 0,9 M€ : la part disponible ressort à 1,2 M€. La commune la reverse à la section d’investissement pour financer la rénovation de son groupe scolaire, complétée par une subvention DETR et un emprunt de 1,5 M€. Le remboursement du capital, 0,6 M€, est couvert par des recettes propres de fonctionnement. Le budget est donc en équilibre réel : l’emprunt ne finance que l’équipement nouveau, pas les charges courantes ni la dette ancienne.`,
  },
  {
    id: 'annale-2026-qrc-02',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    source: 'annales-2026',
    statement:
      'Question n° 2 — Qu’est-ce que le fonds de compensation pour la taxe sur la valeur ajoutée (FCTVA) ? (20 lignes au maximum)',
    expectedAnswer: `Le FCTVA est un fonds qui rembourse forfaitairement aux collectivités territoriales et à leurs groupements la taxe sur la valeur ajoutée qu’elles ont supportée sur leurs dépenses réelles d’investissement. Il ne s’agit donc pas d’une subvention de fonctionnement, mais d’un mécanisme de compensation de TVA.

Les bénéficiaires sont les communes, les départements, les régions, les intercommunalités et la plupart de leurs établissements publics. Les dépenses éligibles sont les immobilisations, les travaux d’équipement et certaines dépenses d’entretien qui en relèvent, à l’exclusion des dépenses courantes et de certains biens.

Le taux et l’assiette sont fixés par la loi. Le taux est d’environ 16 % et s’applique à l’assiette des dépenses réelles d’investissement. Le versement intervient avec un décalage de deux ans : les dépenses de l’année N sont remboursées en N+2, ce qui constitue une avance de trésorerie pour la collectivité.

Le FCTVA poursuit un objectif d’équité — les collectivités ne récupèrent pas la TVA comme les entreprises — et d’aide à l’investissement public. Il est critiqué pour la complexité de son calcul, son décalage temporel et l’effet d’aubaine qu’il peut produire.`,
    explanation: `Méthode — Définir le fonds comme une compensation de TVA, préciser les bénéficiaires et les dépenses éligibles, puis le taux, le décalage de versement et les enjeux. Ne pas le présenter comme une dotation budgétaire classique.

Notions clés — FCTVA, TVA non récupérable, dépenses réelles d’investissement, assiette, taux forfaitaire, versement N+2, autofinancement, aide à l’investissement.

Repères — Art. L. 1615-1 et suivants du CGCT ; loi de finances pour le taux et l’assiette ; taux d’environ 16 % ; décalage de deux ans ; instruction M57 pour le suivi comptable.

Piège — Confondre le FCTVA avec la DGF ou avec une subvention d’équipement : le FCTVA rembourse une TVA supportée, il ne finance pas un projet sur critères. Ne pas oublier le décalage de deux ans, qui pèse sur la trésorerie.`,
    example: `Le département de la Creuse engage 12 M€ de travaux de rénovation de deux collèges en 2024. La TVA représente 2,4 M€, qu’il ne peut pas déduire comme une entreprise. Le FCTVA lui rembourse environ 16 % de son assiette d’investissement, soit près de 1,9 M€, versés en 2026. Le département doit donc financer l’opération en 2024 avec ses ressources propres et un emprunt, puis utiliser le remboursement de 2026 pour reconstituer sa trésorerie ou financer un nouveau chantier. Ce décalage explique pourquoi le FCTVA est parfois analysé comme un crédit de trésorerie autant que comme une aide à l’investissement.`,
  },
  {
    id: 'annale-2026-qrc-03',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    source: 'annales-2026',
    statement:
      'Question n° 3 — Les critères de Maastricht. (20 lignes au maximum)',
    expectedAnswer: `Les critères de Maastricht sont les conditions de convergence fixées par le traité sur l’Union européenne signé en 1992, pour préparer la monnaie unique et encadrer les finances publiques nationales.

Deux critères sont budgétaires. Le déficit public annuel ne doit pas dépasser 3 % du produit intérieur brut. La dette publique doit rester inférieure à 60 % du PIB, ou diminuer suffisamment pour s’en rapprocher.

Les autres critères de convergence portent sur la stabilité macroéconomique : inflation maîtrisée, taux d’intérêt à long terme modéré, stabilité du taux de change et indépendance de la banque centrale.

Ces critères ont été précisés par le pacte de stabilité et de croissance de 1997, puis réformés en 2024. La réforme conserve les seuils de 3 % et 60 %, mais introduit une trajectoire de dépense nette négociée, inscrite dans des plans budgétaires et structurels à moyen terme, et maintient la procédure pour déficit excessif.

En cas de dépassement, le Conseil de l’Union européenne peut adresser des recommandations, puis ouvrir une procédure pour déficit excessif, assortie d’exigences d’ajustement. Les critères sont donc à la fois une règle de convergence et un instrument de coordination des politiques budgétaires.`,
    explanation: `Méthode — Définir l’origine (traité de Maastricht, 1992), distinguer les deux critères budgétaires des critères de convergence, puis présenter le cadre actuel (pacte de 1997, réforme de 2024, procédure de déficit excessif).

Notions clés — Déficit public, dette publique, PIB, critères de convergence, pacte de stabilité et de croissance, procédure pour déficit excessif, trajectoire de dépense nette, semestre européen.

Repères — Traité de Maastricht (1992) ; pacte de stabilité et de croissance (1997) ; règlement (UE) 2024/1263 ; art. 121 et 126 du TFUE ; Conseil de l’UE et Commission européenne.

Piège — Ne citer que les deux chiffres : la question porte sur « les critères », au pluriel. Ne pas dire que les seuils ont disparu en 2024 : ils demeurent, leur application devient plus graduelle et négociée.`,
    example: `Un État de la zone euro affiche un PIB de 2 500 Md€, un déficit de 100 Md€ et une dette de 2 800 Md€, soit un déficit de 4 % du PIB et une dette de 112 %. Les deux seuils sont dépassés. La Commission ouvre un examen et propose au Conseil une trajectoire d’ajustement sur plusieurs années : réduction du déficit structurel, réformes de dépense, investissements prioritaires. L’État doit présenter un plan budgétaire et structurel crédible. Le cas montre que les critères de Maastricht ne sont pas seulement des chiffres : ils déclenchent un dialogue institutionnel et des obligations de correction.`,
  },
  {
    id: 'annale-2026-qrc-04',
    epreuve: 'epreuve2',
    theme: 'Finances publiques',
    type: 'qrc',
    bareme: 5,
    source: 'annales-2026',
    statement:
      'Question n° 4 — Quels sont les principes directeurs de la réforme de la responsabilité des gestionnaires publics ? (20 lignes au maximum)',
    expectedAnswer: `La réforme de la responsabilité des gestionnaires publics résulte de l’ordonnance n° 2022-408 du 23 mars 2022 et de son décret d’application n° 2022-1605 du 23 décembre 2022. Elle est entrée en vigueur le 1er janvier 2023 et remplace le régime de la responsabilité personnelle et pécuniaire des comptables publics.

Son premier principe est l’unification : ordonnateurs et comptables relèvent désormais d’un régime commun de responsabilité, alors que le comptable supportait auparavant une responsabilité automatique et personnelle.

Le deuxième principe est la gravité de la faute : la responsabilité n’est engagée que pour une faute grave ayant causé un préjudice financier significatif. Les erreurs mineures ou sans conséquence financière importante sont donc exclues.

Le troisième principe est la juridictionnalisation : le contentieux est porté devant la chambre du contentieux de la Cour des comptes, qui statue après une procédure contradictoire, et non plus devant le juge des comptes selon la procédure de jugement des comptes.

La réforme consacre aussi la proportionnalité des sanctions, la sécurité juridique des gestionnaires et la place de la prévention : contrôle interne, audit, cartographie des risques et dialogue avec les corps de contrôle. Elle vise à responsabiliser sans paralyser, en concentrant la sanction sur les fautes graves.`,
    explanation: `Méthode — Identifier la source (ordonnance de 2022, décret, entrée en vigueur en 2023), puis classer les principes : unification des acteurs, faute grave et préjudice significatif, juridictionnalisation, proportionnalité, prévention.

Notions clés — Responsabilité personnelle et pécuniaire (RPP), ordonnateur, comptable public, faute grave, préjudice financier significatif, chambre du contentieux, contrôle interne, sécurité juridique.

Repères — Ordonnance n° 2022-408 du 23 mars 2022 ; décret n° 2022-1605 du 23 décembre 2022 ; application au 1er janvier 2023 ; chambre du contentieux de la Cour des comptes ; décret GBCP de 2012.

Piège — Décrire l’ancien régime (RPP automatique du comptable) comme s’il était encore en vigueur. Ne pas confondre la responsabilité disciplinaire, la responsabilité pénale et la responsabilité financière : la réforme porte sur cette dernière.`,
    example: `Dans une commune, un ordonnateur engage une dépense de 180 000 € sans crédit disponible et un comptable la paie sans vérifier la disponibilité des crédits. Sous l’ancien régime, le comptable risquait un débet personnel, même sans faute lourde. Depuis 2023, la chambre du contentieux de la Cour des comptes examine la gravité des manquements et l’existence d’un préjudice financier significatif pour la collectivité. Elle peut condamner l’un ou l’autre des gestionnaires à réparer le préjudice, après un débat contradictoire. Le cas illustre le passage d’une responsabilité automatique à une responsabilité pour faute grave, et le rôle préventif du contrôle interne.`,
  },
];
