import type { Question } from '../../lib/types';
import { KIT_QRC_SOURCE } from './methode';

export const KIT_THEMATIQUES_QUESTIONS: Question[] = [
  {
    id: 'kit-qrc-t01',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment se structurent les recettes des collectivités territoriales et que pèse la dépense locale ?',
    expectedAnswer: `Les collectivités territoriales — communes, départements, régions, intercommunalités — représentent environ un cinquième de la dépense publique et près de 70 % de l’investissement public.

Leurs recettes se répartissent en quatre blocs. Les recettes fiscales : taxe foncière sur les propriétés bâties et non bâties, cotisation foncière des entreprises, taxe d’habitation sur les résidences secondaires, et fractions de TVA ou d’impôts nationaux transférées en compensation. Les dotations de l’État, au premier rang desquelles la dotation globale de fonctionnement. Les redevances et produits des services, qui doivent couvrir le coût du service rendu. Enfin l’emprunt, ressource d’investissement et non de fonctionnement.

La structure a changé avec la suppression de la taxe d’habitation sur les résidences principales entre 2020 et 2023, compensée par le transfert de la part départementale de taxe foncière aux communes et par des fractions de TVA. Les collectivités conservent un pouvoir de taux, mais sur une assiette plus étroite et avec une dépendance accrue aux transferts nationaux.

Le budget local est voté par l’organe délibérant, contrôlé par le préfet et la chambre régionale des comptes, et soumis à l’équilibre réel.`,
    explanation: `Méthode — Structurer par nature de recette, puis montrer la tendance (fiscalité transférée, TVA, moindre autonomie de taux). Situer le poids local dans la dépense publique.

Notions clés — Fiscalité locale, taxe foncière, CFE, TH résidences secondaires, DGF, fractions de TVA, redevances, emprunt, autofinancement.

Repères — Article 72-2 de la Constitution ; CGCT, articles L. 1612-4 et suivants ; loi de finances pour 2020 (suppression de la TH) ; instruction M57.

Piège — Dire que les collectivités ne peuvent pas emprunter : elles le peuvent, mais uniquement pour financer l’investissement et dans le respect de l’équilibre réel.`,
    example: `Une commune de 12 000 habitants finance son nouveau groupe scolaire par 1,4 M€ d’autofinancement et 1,8 M€ d’emprunt. L’emprunt est ici légitime : il finance une dépense d’équipement qui bénéficiera aux habitants sur plusieurs décennies. Le même emprunt pour payer les salaires serait illégal au regard de l’équilibre réel.`,
  },
  {
    id: 'kit-qrc-t02',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Qu’est-ce que l’autonomie financière des collectivités territoriales et comment a-t-elle évolué ?',
    expectedAnswer: `L’autonomie financière est garantie par l’article 72-2 de la Constitution : les collectivités « s’administrent librement par des conseils élus » et « bénéficient de ressources dont elles peuvent disposer librement dans les conditions fixées par la loi ». Deux composantes : des ressources propres, et un pouvoir de fixer le taux ou l’assiette d’au moins une imposition.

Elle suppose également la compensation intégrale de tout transfert de compétences et l’interdiction de tutelle d’une collectivité sur une autre.

Cette autonomie a été fragilisée par les réformes récentes. La suppression de la taxe d’habitation sur les résidences principales a retiré aux communes le seul impôt dont elles fixaient librement le taux, remplacé par le transfert de la taxe foncière départementale et des fractions de TVA. La compensation est figée sur une situation de référence : les collectivités ne bénéficient plus de la croissance spontanée des bases. La part des transferts nationaux augmente, ce qui réduit la marge de décision locale.

L’autonomie juridique subsiste — les collectivités votent leur budget, fixent leurs taux et disposent de ressources propres —, mais son effectivité est contestée : moins de levier fiscal, plus de dépendance aux décisions nationales, et une péréquation qui corrige imparfaitement les inégalités.`,
    explanation: `Méthode — Définir constitutionnellement, distinguer autonomie juridique et autonomie réelle, puis illustrer par la réforme de la TH. Conclure par un jugement nuancé.

Notions clés — Article 72-2, ressources propres, pouvoir de taux, compensation, coefficient de compensation, fraction de TVA, péréquation, libre administration.

Repères — Article 72-2 de la Constitution ; loi organique du 29 juillet 2004 ; loi de finances pour 2020 ; Conseil constitutionnel, décision sur la suppression de la TH.

Piège — Répondre « oui » ou « non » : la copie doit montrer que l’autonomie n’a pas disparu mais que son contenu a changé. Ne pas confondre autonomie financière et autonomie budgétaire (la seconde est encadrée par l’équilibre réel).`,
    example: `Avant 2020, une commune qui voulait financer une crèche pouvait augmenter son taux de taxe d’habitation et assumer politiquement cet effort fiscal. Depuis la réforme, elle ne peut plus jouer sur cet impôt : elle doit soit augmenter la taxe foncière, soit réduire ses dépenses, soit reporter le projet. La décision locale existe, mais son levier a changé de nature.`,
  },
  {
    id: 'kit-qrc-t03',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'À quoi sert la dotation globale de fonctionnement et comment fonctionne la péréquation ?',
    expectedAnswer: `La DGF est la principale dotation de l’État aux collectivités. Elle poursuit deux objectifs : compenser les charges liées à l’exercice des compétences et corriger les inégalités de ressources.

Pour les communes, elle comprend une dotation forfaitaire, la dotation de solidarité urbaine, la dotation de solidarité rurale et la dotation nationale de péréquation. Les intercommunalités perçoivent une dotation d’intercommunalité ; les départements et les régions reçoivent également des dotations, complétées par des dispositifs spécifiques.

La péréquation est verticale lorsque l’État répartit une enveloppe selon des critères de richesse et de charges — c’est le cas de la DSU, de la DSR et de la DNP. Elle est horizontale lorsque des collectivités alimentent un fonds redistribué entre elles, comme le fonds de péréquation des ressources intercommunales et communales, alimenté par les ensembles les plus favorisés.

La péréquation fonctionne, mais à la marge : l’enveloppe de DGF est contrainte depuis 2014, les critères sont complexes et peu lisibles, et la péréquation compense mal les écarts structurels de charges, notamment en zone rurale ou en outre-mer.

Le débat porte donc sur le montant de l’enveloppe, la lisibilité des critères et l’articulation avec la fiscalité locale.`,
    explanation: `Méthode — Définir la DGF et ses composantes, distinguer péréquation verticale et horizontale avec un exemple chacune, puis évaluer.

Notions clés — DGF, dotation forfaitaire, DSU, DSR, DNP, dotation d’intercommunalité, FPIC, potentiel fiscal, effort fiscal, charges.

Repères — CGCT, articles L. 2334-1 et suivants (communes), L. 3334-1 (départements), L. 4332-1 (régions) ; loi de finances annuelle pour le montant de la DGF ; FPIC créé en 2012.

Piège — Confondre la DGF (fonctionnement, libre usage) avec les dotations d’investissement (DETR, DSIL, DPV), qui financent des projets identifiés.`,
    example: `Deux communes ont la même population mais l’une dispose d’un potentiel fiscal trois fois supérieur, grâce à une zone commerciale. La DNP et la DSU versent davantage à la seconde, qui doit pourtant offrir les mêmes services. La péréquation réduit l’écart, sans l’annuler : la commune pauvre reste généralement celle qui taxe le plus fort pour un service équivalent.`,
  },
  {
    id: 'kit-qrc-t04',
    epreuve: 'epreuve2',
    theme: 'Finances locales',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment analyse-t-on la santé financière d’une collectivité à partir de son budget ?',
    expectedAnswer: `L’analyse repose sur la lecture des deux sections et sur une chaîne de soldes.

La section de fonctionnement retrace les charges et les produits courants ; la section d’investissement, les dépenses d’équipement et leurs ressources. Chaque section doit être votée en équilibre, en recettes et en dépenses réelles, et le remboursement du capital doit être couvert par des recettes propres : c’est l’équilibre réel de l’article L. 1612-4 du CGCT.

La chaîne de l’autofinancement s’établit ainsi : épargne de gestion = recettes réelles de fonctionnement – dépenses réelles de fonctionnement hors intérêts ; épargne brute = épargne de gestion – intérêts ; épargne nette = épargne brute – remboursement du capital.

Trois ratios résument la situation : le taux d’épargne brute, rapporté aux recettes réelles de fonctionnement ; la capacité de désendettement, égale à l’encours de dette divisé par l’épargne brute, dont le seuil d’alerte usuel est de 10 à 12 ans ; le taux d’équipement, qui mesure l’effort d’investissement.

Un bon diagnostic combine ces ratios avec la structure des recettes — part non maîtrisable, dépendance aux dotations — et l’évolution de l’encours. Une capacité de désendettement faible avec une épargne en baisse est un signal plus alarmant qu’un ratio moyen avec une épargne stable.`,
    explanation: `Méthode — Poser les formules, calculer, puis commenter en trois temps : niveau, tendance, soutenabilité. Un calcul sans commentaire ne rapporte que la moitié des points.

Notions clés — Épargne de gestion, épargne brute, épargne nette, capacité de désendettement, taux d’épargne, taux d’équipement, annuité, encours.

Repères — Article L. 1612-4 CGCT ; instruction M57 ; seuil d’alerte de 10 à 12 ans retenu par les chambres régionales des comptes ; loi de programmation pour les ratios nationaux.

Piège — Calculer la capacité de désendettement avec l’épargne nette : elle se calcule toujours avec l’épargne brute. Ne pas déduire deux fois les intérêts.`,
    example: `Recettes réelles 18,4 M€, dépenses réelles 15,9 M€ dont 0,5 M€ d’intérêts, capital remboursé 1,1 M€, dette 9,6 M€. Épargne de gestion : 3,0 M€ ; épargne brute : 2,5 M€ ; épargne nette : 1,4 M€ ; capacité de désendettement : 3,8 ans. La collectivité peut investir, mais doit surveiller la hausse de son encours.`,
  },
  {
    id: 'kit-qrc-t05',
    epreuve: 'epreuve2',
    theme: 'Finances sociales',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment sont financées et pilotées les dépenses de sécurité sociale ? Qu’est-ce que l’ONDAM ?',
    expectedAnswer: `La sécurité sociale couvre cinq branches : maladie, vieillesse, famille, accidents du travail et maladies professionnelles, autonomie. Elle est financée par les cotisations sociales, la CSG, une part de TVA et des transferts de l’État, ainsi que par des taxes affectées.

Le Parlement vote chaque année une loi de financement de la sécurité sociale, sur le fondement de l’article 47-1 de la Constitution et de la loi organique du 22 juillet 1996. Elle autorise les recettes des régimes obligatoires, fixe les objectifs de dépenses par branche et l’objectif national de dépenses d’assurance maladie, et arrête les mesures d’équilibre. Elle est complétée, en cours d’année, par des lois de financement rectificatives.

L’ONDAM est un objectif de dépenses, et non un plafond juridique strict. Il est décliné en sous-objectifs — soins de ville, établissements de santé, médico-social — et suivi par un comité d’alerte. En cas de dépassement, le Gouvernement peut prendre des mesures de redressement et déposer une loi rectificative.

Ses limites sont connues : périmètre incomplet, dépassements récurrents, effet norme qui ne garantit pas l’efficience, report de charges sur les ménages et les complémentaires. L’ONDAM encadre la dépense, mais ne pilote pas la performance du système de santé.`,
    explanation: `Méthode — Enchaîner financement, instrument juridique (LFSS), instrument de pilotage (ONDAM), puis limites. Ne pas se contenter d’un chiffre.

Notions clés — Branches, LFSS, ONDAM, sous-objectifs, comité d’alerte, CSG, cotisations, taxes affectées, loi de financement rectificative.

Repères — Article 47-1 de la Constitution ; loi organique n° 96-646 du 22 juillet 1996 ; LFSS annuelle ; rapport de la commission des comptes de la sécurité sociale.

Piège — Présenter l’ONDAM comme un plafond opposable aux professionnels : c’est un objectif national, dont le dépassement est constaté et traité, non une autorisation individuelle.`,
    example: `Si les dépenses de soins de ville dépassent le sous-objectif de 1 Md€, le comité d’alerte se réunit et propose des mesures — baisse des prix des médicaments, économies sur les prescriptions, participation des laboratoires. Le Parlement vote alors une loi de financement rectificative. C’est le circuit concret de la maîtrise.`,
  },
  {
    id: 'kit-qrc-t06',
    epreuve: 'epreuve2',
    theme: 'Finances sociales',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Qu’est-ce que la dette sociale et comment est-elle amortie ?',
    expectedAnswer: `La dette sociale est la part de la dette publique portée par les régimes de sécurité sociale, principalement la branche maladie et le fonds de financement des prestations sociales.

Elle est amortie par la Caisse d’amortissement de la dette sociale, créée en 1996. La CADES reçoit une ressource affectée, la contribution pour le remboursement de la dette sociale, prélevée sur les revenus et les patrimoines, ainsi que des transferts de l’État et de la sécurité sociale. Elle émet des titres sur les marchés pour lisser le remboursement, et non pour financer de nouvelles dépenses.

Le mécanisme repose sur une convention d’amortissement : chaque nouvelle dette transférée doit être couverte par une ressource identifiée et une durée d’amortissement. Les réformes successives ont allongé cette durée, ce qui signifie que la dette d’aujourd’hui est payée par les générations suivantes.

La dette sociale illustre la logique de « caisse unique » : isoler la dette dans un véhicule dédié, l’adosser à une recette stable et la sortir du budget courant pour éviter qu’elle ne finance des dépenses nouvelles.

Sa limite est politique : chaque transfert de déficit à la CADES repousse l’échéance, et l’amortissement pèse sur les recettes affectées, donc sur les marges de la sécurité sociale.`,
    explanation: `Méthode — Définir, décrire le véhicule (CADES), sa ressource (CRDS) et sa logique (amortissement, pas financement), puis les limites.

Notions clés — Dette sociale, CADES, CRDS, convention d’amortissement, transfert de dette, titres émis, branche maladie.

Repères — Ordonnance n° 96-50 du 24 janvier 1996 créant la CADES ; loi organique de 1996 ; loi de financement de la sécurité sociale pour les transferts ; rapport de la Cour des comptes sur la sécurité sociale.

Piège — Confondre dette sociale et déficit de la sécurité sociale : le déficit est le flux annuel de la branche, la dette est le stock transféré et amorti par la CADES.`,
    example: `La CADES émet une obligation à 10 ans pour rembourser aujourd’hui des déficits passés de l’assurance maladie. L’emprunt ne finance aucune dépense de santé nouvelle : il remplace une dette arrivée à échéance par une dette plus longue, adossée à la CRDS. C’est un refinancement, pas une relance.`,
  },
  {
    id: 'kit-qrc-t07',
    epreuve: 'epreuve2',
    theme: 'Comptabilité publique',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Quelles sont les trois comptabilités publiques et à quoi sert chacune ?',
    expectedAnswer: `Le décret relatif à la gestion budgétaire et comptable publique organise trois comptabilités complémentaires.

La comptabilité budgétaire retrace l’exécution des autorisations parlementaires : crédits ouverts, engagements, ordonnancements, paiements. Elle est tenue en comptabilité de caisse et permet de vérifier le respect des plafonds votés. Elle répond à une logique d’autorisation.

La comptabilité générale retrace le patrimoine, les créances et les dettes, les charges et les produits. Elle est tenue en droits constatés, selon un plan comptable inspiré des normes internationales, et vise l’image fidèle de la situation financière. Elle intègre amortissements, provisions et engagements hors bilan.

La comptabilité analytique éclaire le coût des activités et des politiques publiques. Elle permet de comparer les coûts, d’arbitrer entre modes de production et d’alimenter les indicateurs de performance. Elle reste la plus hétérogène des trois.

Leur articulation est essentielle : la comptabilité budgétaire assure la régularité de l’autorisation et de la trésorerie, la comptabilité générale éclaire la soutenabilité, la comptabilité analytique éclaire l’efficience. Leur rapprochement explique les écarts entre solde budgétaire et résultat comptable, et fonde la certification des comptes de l’État par la Cour des comptes.`,
    explanation: `Méthode — Une comptabilité par paragraphe : objet, base de comptabilisation, finalité. Puis l’articulation, avec un exemple de charge constatée non payée.

Notions clés — Comptabilité budgétaire, générale, analytique, comptabilité de caisse, droits constatés, amortissement, provision, engagements hors bilan, certification.

Repères — Décret GBCP n° 2012-1246 du 7 novembre 2012 ; articles 27 et 32 de la LOLF ; certification des comptes de l’État depuis 2006 ; plan comptable de l’État.

Piège — Croire que la comptabilité générale remplace la comptabilité budgétaire : le budget reste voté en crédits, et les deux comptabilités répondent à des questions différentes.`,
    example: `Une subvention est attribuée en décembre mais payée en janvier. La comptabilité budgétaire l’enregistre au paiement de janvier ; la comptabilité générale la constate en charge de décembre, avec une dette correspondante. Le solde budgétaire et le résultat comptable diffèrent donc de ce montant, sans qu’aucune des deux comptabilités ne soit fausse.`,
  },
  {
    id: 'kit-qrc-t08',
    epreuve: 'epreuve2',
    theme: 'Comptabilité publique',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Expliquez la séparation des ordonnateurs et des comptables et la responsabilité personnelle et pécuniaire.',
    expectedAnswer: `Le principe organise un double contrôle de la dépense publique.

L’ordonnateur — ministre, préfet, maire, président de conseil départemental — décide et prescrit l’exécution : il engage, liquide et ordonnance les dépenses, constate et liquide les recettes. Il ne manipule pas les fonds et engage sa responsabilité politique et administrative.

Le comptable public, agent de la DGFiP, paie les dépenses et encaisse les recettes après avoir vérifié la régularité de l’opération : existence et disponibilité du crédit, qualité de l’ordonnateur, justification de la dépense, exactitude de la liquidation, application des règles de prescription. Il tient la comptabilité et conserve les pièces justificatives.

Cette séparation produit un contrôle croisé : l’ordonnateur ne peut pas payer seul, le comptable ne peut pas décider seul. Les régies et les dépenses sans ordonnancement préalable sont des exceptions encadrées.

Le comptable est soumis à une responsabilité personnelle et pécuniaire : en cas de manquement, il peut être constitué débiteur du montant indûment payé, sauf si le juge constate l’absence de préjudice ou un contrôle hiérarchisé suffisant. Ses comptes sont jugés par la Cour des comptes ou les chambres régionales, et les fautes de gestion peuvent être déférées à la Cour de discipline budgétaire et financière.`,
    explanation: `Méthode — Décrire la chaîne (engager, liquider, ordonner, payer) en attribuant chaque étape à son acteur, puis la portée et le régime de responsabilité.

Notions clés — Ordonnateur, comptable, engagement, liquidation, ordonnancement, paiement, RPP, jugement des comptes, régie, CDBF.

Repères — Décret GBCP n° 2012-1246 du 7 novembre 2012 ; articles 15 et 60 de la LOLF ; loi du 23 février 1963 sur la RPP ; Cour des comptes et CDBF.

Piège — Dire que le comptable contrôle l’opportunité de la dépense : il contrôle sa régularité. L’appréciation de l’opportunité relève de l’ordonnateur.`,
    example: `Un maire ordonne le paiement d’une prestation sans marché ni facture. Le comptable refuse de payer : la dépense n’est pas justifiée. Le maire peut passer outre par un ordre de réquisition, mais sa responsabilité est alors engagée et le comptable doit informer le préfet et la chambre régionale des comptes.`,
  },
  {
    id: 'kit-qrc-t09',
    epreuve: 'epreuve2',
    theme: 'Contrôle et évaluation',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Quels sont les acteurs du contrôle des finances publiques en France et quelles sont leurs limites ?',
    expectedAnswer: `Le contrôle est distribué entre plusieurs institutions complémentaires.

Le Parlement autorise et contrôle : vote du budget, questions, missions d’information, rapports, et examen de la loi de règlement. Il est assisté par la Cour des comptes depuis l’article 47-2 de la Constitution.

La Cour des comptes est une juridiction financière indépendante : elle juge les comptes des comptables, contrôle la régularité et la qualité de la gestion de l’État, des établissements publics et de la sécurité sociale, certifie les comptes de l’État et du régime général, et évalue les politiques publiques. Les chambres régionales des comptes exercent les mêmes missions pour les collectivités.

À l’intérieur de l’administration, le contrôle budgétaire, l’inspection générale des finances, le contrôle fiscal et les audits internes vérifient la régularité et la performance. La Cour de discipline budgétaire et financière sanctionne les fautes de gestion de certains ordonnateurs.

Les limites sont réelles : contrôle a posteriori, absence de pouvoir d’injonction budgétaire, suivi variable des recommandations, dépendance à la qualité des comptes et à la coopération des administrations. La certification atteste la fidélité des comptes, pas l’efficacité des politiques.

Le contrôle éclaire donc le débat, mais ne décide pas à la place du politique.`,
    explanation: `Méthode — Classer par fonction : autoriser, juger, certifier, contrôler, évaluer, sanctionner. Une institution peut cumuler plusieurs fonctions.

Notions clés — Article 47-2, Cour des comptes, CRC, certification, rapport annuel, référé, CDBF, IGF, contrôle budgétaire, évaluation.

Repères — Article 47-2 de la Constitution (révision de 2008) ; loi du 22 juin 1967 ; LOLF, article 58 ; loi du 22 janvier 2018 pour certaines missions de conseil.

Piège — Attribuer à la Cour des comptes un pouvoir d’annulation ou d’injonction : elle formule des observations et des recommandations, et saisit éventuellement le juge ou l’autorité compétente.`,
    example: `La Cour certifie les comptes de l’État avec réserves sur certains dispositifs, puis publie un rapport thématique sur les dépenses d’aide à la pierre. Le Gouvernement n’est pas juridiquement obligé de suivre les recommandations, mais il doit répondre : le suivi des recommandations est lui-même publié, ce qui constitue la véritable sanction politique.`,
  },
  {
    id: 'kit-qrc-t10',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comparez les grands impôts français : impôt sur le revenu, impôt sur les sociétés et TVA.',
    expectedAnswer: `Les trois impôts diffèrent par leur assiette, leur redevable et leur logique.

L’impôt sur le revenu est un impôt direct, progressif par tranches, assis sur le revenu net global du foyer fiscal. Il est déclaratif, personnalisé — quotient familial, réductions et crédits d’impôt — et ne concerne qu’environ la moitié des foyers, ce qui en fait un impôt très visible mais d’un rendement inférieur à la TVA. Il est recouvré par la DGFiP.

L’impôt sur les sociétés est un impôt direct assis sur le bénéfice fiscal des entreprises, au taux normal de 25 % depuis 2022, avec un taux réduit pour les petites entreprises. Il est sensible à la conjoncture et aux dispositifs d’incitation, et son rendement fluctue avec les résultats des entreprises.

La TVA est un impôt indirect sur la consommation finale, proportionnel, répercuté dans le prix et supporté par le consommateur. L’entreprise est redevable mais neutre : elle collecte la TVA et déduit celle de ses achats, si bien que seule la valeur ajoutée est taxée. Son rendement est élevé et régulier, mais l’impôt est régressif par rapport au revenu et sensible à la fraude.

Ensemble, ces trois impôts financent l’essentiel du budget de l’État. Leur équilibre traduit des choix politiques : progressivité et visibilité de l’IR, compétitivité de l’IS, rendement et neutralité de la TVA.`,
    explanation: `Méthode — Comparer sur des critères constants : assiette, redevable, progressivité, rendement, sensibilité à la conjoncture, administration gestionnaire.

Notions clés — Impôt direct et indirect, progressivité, proportionnalité, quotient familial, bénéfice fiscal, fait générateur, droit à déduction, neutralité.

Repères — CGI, articles 1er et suivants (IR), 205 et suivants (IS), 256 et suivants (TVA) ; taux normal de l’IS de 25 % ; taux de TVA de 20 %, 10 %, 5,5 % et 2,1 %.

Piège — Dire que la TVA est progressive : elle est proportionnelle, et régressive en proportion du revenu. Ne pas confondre redevable (l’entreprise) et contribuable réel (le consommateur).`,
    example: `Un ménage modeste consacre 80 % de son revenu à la consommation : la TVA représente une part plus lourde de son revenu que pour un ménage aisé qui épargne. C’est pourquoi les taux réduits sur l’alimentation et les produits de première nécessité sont présentés comme un correctif de régressivité.`,
  },
  {
    id: 'kit-qrc-t11',
    epreuve: 'epreuve2',
    theme: 'Fiscalité',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Distinguez fraude fiscale, optimisation fiscale et abus de droit. Comment l’administration les combat-elle ?',
    expectedAnswer: `La fraude fiscale est la soustraction illégale à l’impôt : dissimulation de revenus ou de patrimoine, minoration de déclarations, fausses factures, sociétés écrans, organisation d’insolvabilité. Elle est punie par l’article 1741 du CGI et suppose un élément intentionnel.

L’optimisation fiscale est légale : elle consiste à utiliser les dispositifs de la loi dans leur intention, par exemple un crédit d’impôt pour un investissement réel. Elle peut être contestée politiquement, mais elle n’est pas sanctionnable en tant que telle.

L’abus de droit est une qualification intermédiaire : l’administration démontre que le contribuable a recherché un avantage fiscal par des actes fictifs ou par une application littérale des textes contraire à l’intention du législateur. Elle peut écarter l’acte et rétablir l’imposition, avec des majorations.

Les moyens de lutte combinent quatre leviers : le contrôle sur pièces et la vérification de comptabilité ; le droit de communication et l’exploitation des données massives pour cibler les dossiers à risque ; la coopération internationale — échange automatique de renseignements, déclaration des comptes étrangers, conventions fiscales ; les sanctions fiscales et pénales, avec des majorations de 40 % à 80 % et des poursuites devant le juge pénal.

La prévention complète le dispositif : simplification déclarative, verrouillage des niches, accompagnement des contribuables de bonne foi.`,
    explanation: `Méthode — Définir par degrés de légalité (fraude, abus de droit, optimisation), puis classer les moyens en quatre familles : contrôle, renseignement, coopération, sanction.

Notions clés — Article 1741 CGI, abus de droit (L. 64 LPF), contrôle sur pièces, vérification de comptabilité, droit de communication, majorations, échange automatique, PNF.

Repères — CGI, articles 1728, 1729 et 1741 ; LPF, articles L. 10 et L. 64 ; service du contrôle fiscal de la DGFiP ; Parquet national financier.

Piège — Assimiler optimisation et fraude : l’optimisation est légale. À l’inverse, ne pas croire que tout montage est un abus de droit : l’abus doit être démontré par l’administration.`,
    example: `Une entreprise crée une filiale au Luxembourg pour y loger sa trésorerie sans substance économique. L’administration peut qualifier le montage d’abus de droit si l’unique objet est l’avantage fiscal. Un contribuable qui place son épargne dans un produit défiscalisé prévu par la loi ne commet, lui, aucune fraude : il utilise un dispositif légal.`,
  },
  {
    id: 'kit-qrc-t12',
    epreuve: 'epreuve2',
    theme: 'Union européenne',
    type: 'qrc',
    bareme: 5,
    source: KIT_QRC_SOURCE,
    statement:
      'Comment l’Union européenne finance-t-elle son budget et comment celui-ci est-il contrôlé ?',
    expectedAnswer: `Le budget de l’Union repose sur des ressources propres, et non sur des contributions volontaires.

Les ressources propres traditionnelles comprennent les droits de douane. S’y ajoutent une ressource assise sur la TVA, une ressource calculée sur le revenu national brut, qui est la plus importante et répartit la charge selon la richesse des États, et une contribution sur les déchets plastiques non recyclés. Des ressources liées aux politiques climatiques et numériques sont prévues pour financer le remboursement de l’emprunt commun.

Les dépenses sont encadrées par le cadre financier pluriannuel, adopté pour sept ans : il fixe des plafonds par rubrique — marché unique, cohésion, ressources naturelles, migrations, sécurité, voisinage, administration. Le budget annuel doit respecter ces plafonds et être équilibré : l’Union ne peut pas emprunter pour financer son fonctionnement courant, l’emprunt de NextGenerationEU étant une exception temporaire et affectée.

Les principes budgétaires sont classiques : unité, universalité, annualité, spécialité, sincérité, bonne gestion financière. Le contrôle associe la Cour des comptes européenne, qui certifie les comptes et contrôle la régularité, le Parlement européen, qui donne décharge à la Commission, l’OLAF pour les enquêtes administratives et le Parquet européen pour les infractions pénales.

Le budget de l’Union reste limité — environ 1 % du revenu national brut — mais il finance des politiques structurantes et sert de levier pour les réformes nationales.`,
    explanation: `Méthode — Distinguer les ressources (logique de contribution selon la richesse) du cadre de dépenses (CFP), puis les principes et les organes de contrôle.

Notions clés — Ressources propres, ressource RNB, ressource TVA, droits de douane, CFP, décharge, Cour des comptes européenne, OLAF, Parquet européen, NextGenerationEU.

Repères — Décision ressources propres de 2020 ; règlement (UE) 2020/2093 pour le CFP 2021-2027 ; article 310 et suivants du TFUE ; règlement financier.

Piège — Dire que l’Union peut emprunter librement : son budget doit être équilibré ; seuls les emprunts de relance sont autorisés, pour un usage et une durée déterminés.`,
    example: `Le plan de relance européen finance un projet ferroviaire dans un État membre via un prêt commun. Le remboursement est adossé à de futures ressources propres, notamment climatiques. Si ces ressources ne sont pas créées, l’emprunt devra être remboursé par des contributions nationales, ce qui alimente le débat sur le budget de l’Union.`,
  },
];
