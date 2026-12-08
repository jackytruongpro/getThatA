# getThatA

Application de révision du **concours externe d’inspecteur des finances publiques (DGFiP, catégorie A)**, centrée sur l’**option Finances publiques** et l’**épreuve 2**.

Trois usages : réviser thème par thème, composer un examen blanc chronométré, suivre l’évolution des scores. Une bibliothèque de fiches permet de relire, créer, modifier ou compléter chaque question, corrigé et explication.

---

## 1. État du contenu

Les deux documents annoncés (sujets des épreuves 1 et 2 de l’année dernière, sans corrigés) **n’étaient pas joints** au moment de la construction. L’application est donc livrée avec une **base de 226 fiches**, rédigées à partir du format officiel du concours, du programme de finances publiques, des épreuves de logique et de culture numérique, et des **sujets officiels 2025 et 2026 de l’épreuve 2** :

- **45 fiches d’épreuve 2** : QRC, cas pratiques chiffrés, méthodologie de l’épreuve ;
- **3 fiches d’épreuve 1** : notes de synthèse et question argumentée ;
- **40 fiches d’entraînement** : 20 tests de logique et de raisonnement, 18 fiches de culture numérique, 2 fiches de méthodologie ;
- **49 fiches d’annales 2026** : les 45 questions de QCM et les 4 questions à réponses courtes du sujet officiel de l’épreuve 2, option Finances publiques, avec les figures du sujet (puzzle logique, schéma de la section de fonctionnement), un corrigé, une explication et un exemple concret. Elles sont regroupées dans l’espace **Annales 2026** et exclues des sessions ordinaires et de l’examen blanc.
- **49 fiches d’annales 2025** : les 45 questions de QCM et les 4 questions à réponses courtes du sujet 2025 (sujet zéro du nouveau format), avec les figures officielles des questions 31, 33 et 39, un corrigé, une explication et un exemple concret. Elles sont regroupées dans l’espace **Annales**, onglet *Sujet 2025*, et exclues des sessions ordinaires et de l’examen blanc.
- **40 fiches du kit QRC** : la méthode de l’épreuve (structure en quatre blocs, plans par verbe de consigne, syllogisme du cas pratique, gestion des 2 h 30, erreurs à éviter), les fondamentaux chiffrés, les thématiques (collectivités, sécurité sociale, comptabilité, contrôle, fiscalité, budget de l’UE) et dix QRC types entièrement corrigées. Elles sont regroupées dans l’espace **Kit QRC** et exclues des sessions ordinaires et de l’examen blanc.
- **14 thèmes** : finances publiques, budget de l’État, fiscalité, comptabilité publique, finances locales, finances sociales, dette et déficit, Union européenne, contrôle et évaluation, environnement administratif, logique et raisonnement, culture numérique, anglais, méthodologie.

Ces fiches ne sont **pas** les sujets officiels : ce sont des exercices d’entraînement avec réponse attendue, explication de méthode, notions clés, repères juridiques et pièges. Chaque fiche comporte en outre un **exemple concret** — une commune, une entreprise, un service ou un usager — pour se projeter dans une situation réelle et retenir la notion par le cas. Elles sont entièrement modifiables depuis l’onglet **Fiches**. Dès que les deux sujets sont fournis, ils peuvent remplacer ou compléter cette base, fiche par fiche.

Les données chiffrées (dette, déficit, taux, prélèvements obligatoires) sont datées de fin 2025 — déficit de 5,1 % du PIB, dette de 115,7 % du PIB, charge de la dette de 64,7 Md€ — et les prévisions 2026 sont signalées comme telles : actualisez-les avec les documents budgétaires les plus récents avant l’oral.

## 2. Le concours modélisé

D’après l’arrêté du 1er juillet 2024 et la présentation officielle des épreuves :

| Épreuve | Contenu | Durée | Coefficient |
| --- | --- | --- | --- |
| Épreuve 1 | Note de synthèse à partir d’un dossier (25 pages max) + réponse argumentée à une question, avec action à mettre en œuvre | 4 h | 5 |
| Épreuve 2 | QCM (environnement administratif, économique et financier ; Union européenne ; culture numérique ; raisonnement logique ; anglais) + **4 questions à réponses courtes** dans la matière choisie, **20 lignes maximum** chacune | 2 h 30 | 3 |

Une note inférieure à 5/20 est éliminatoire. L’application couvre la partie **QRC option Finances publiques** ; le QCM n’est pas traité.

## 3. Démarrage

Prérequis : Node 18+ (ou Bun).

```bash
bun install
bun run dev
```

L’application démarre sur `http://127.0.0.1:5173`.

Autres commandes :

```bash
bun run build      # vérification TypeScript + build de production
bun run preview    # prévisualisation du build
bun run typecheck  # TypeScript seul
```

Sans configuration Supabase, l’application fonctionne en **mode local** : les fiches, sessions et réponses sont conservées dans le `localStorage` du navigateur. Ce mode permet de commencer immédiatement, mais les données ne suivent pas d’un appareil à l’autre.

## 4. Mise en place de Supabase

1. Créez un projet sur [supabase.com](https://supabase.com).
2. Ouvrez **SQL Editor**, collez le contenu de [`supabase/schema.sql`](supabase/schema.sql) et exécutez-le. Le script crée les tables, contraintes, index, le trigger d’horodatage, les politiques RLS et les vues de progression.
3. Dans **Project Settings → API**, copiez l’**URL du projet** et la clé **anon public**.
4. Créez `.env.local` à la racine :

```bash
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anon
```

5. Relancez `bun run dev`. L’indicateur « Supabase connecté » apparaît dans la barre latérale.

Au premier chargement, si la table `questions` est vide, l’application y charge automatiquement la base de 226 fiches. Si la table contient déjà des fiches, les nouvelles fiches de la base sont ajoutées sans écraser les fiches modifiées ni celles créées depuis l’interface. Un indicateur de version stocké dans le navigateur évite de rejouer l’opération à chaque chargement.

En mode local, les nouvelles fiches sont également fusionnées dans le stockage existant au premier rechargement après une mise à jour de la base.

**Migration des données locales :** les sessions déjà enregistrées dans le navigateur ne sont pas transférées automatiquement vers Supabase. Elles restent consultables en mode local ; pour un suivi unique, commencez les nouvelles sessions après la connexion.

## 5. Modèle de données

### Tables

- **`questions`** — `epreuve` (`epreuve1`/`epreuve2`/`entrainement`), `theme`, `type` (`qrc`, `cas-pratique`, `commentaire`, `note-de-synthese`, `question-argumentee`, `question-de-cours`, `test-logique`), `statement`, `expected_answer`, `explanation`, `bareme`, horodatages.
- **`sessions`** — `mode` (`theme`/`exam`), `epreuve`, `theme`, `score`, `max_score`, `percentage`, `duration_seconds`, `status` (`in_progress`/`completed`/`abandoned`), `started_at`, `completed_at`.
- **`answers`** — une ligne par question d’une session : `session_id`, `question_id`, `user_answer`, `self_score`, `max_score`, `position`. Contrainte d’unicité `(session_id, question_id)`. Si une fiche est supprimée, `question_id` passe à `NULL` et l’historique de la session est conservé.

### Vues de progression

- `v_theme_progress` — nombre de fiches, nombre de réponses, moyenne auto-évaluée et dernière tentative, par épreuve et par thème.
- `v_session_history` — sessions avec nombre de réponses, réponses notées et totaux.
- `v_weekly_progress` — sessions, moyenne et temps par semaine.
- `v_question_stats` — difficulté observée par fiche.

Des requêtes prêtes à l’emploi (dernières sessions, thèmes les plus faibles, temps total, fiches les plus difficiles) figurent en commentaire à la fin du script SQL.

### RLS

Les trois tables ont RLS activé. Les politiques autorisent les rôles `anon` et `authenticated` à accéder aux lignes dont `user_id` est `NULL` (usage personnel sans compte) ou égal à `auth.uid()` (si Supabase Auth est activé plus tard). La clé **anon** est publique par conception, mais sans authentification toute personne disposant de l’URL du projet et de cette clé peut écrire dans les tables : gardez l’URL privée. La section 9 du script SQL explique comment passer à des politiques strictement liées à `auth.uid()`.

N’utilisez jamais la clé `service_role` dans l’application.

## 6. Architecture

```
src/
  App.tsx                 navigation et chargement des données
  components/
    Sidebar.tsx           navigation, état du stockage
    Dashboard.tsx         indicateurs, courbe SVG, progression par thème
    StudyView.tsx         session par thème, corrigé, auto-évaluation
    AnnalesView.tsx       espace dédié au sujet officiel 2026
    ExamView.tsx          examen blanc chronométré, correction, notation
    Library.tsx           liste, lecture, création, édition, suppression
    ui.tsx                notation, jauge, modale, dialogue de stockage
  data/seed.ts            base de fiches initiale (assemblage)
  data/seed-finances.ts   renforcement Finances publiques
  data/seed-logique.ts    tests de logique et de raisonnement
  data/seed-numerique.ts  culture numérique et cybersécurité
  data/annales-2026/      sujet officiel 2026 : 45 QCM et 4 QRC
  data/examples/          exemples concrets, un par fiche
  lib/
    types.ts              modèle de données
    constants.ts          thèmes, libellés, constantes d’épreuve
    repo.ts               Supabase ou stockage local, même interface
    stats.ts              calculs de progression
    format.ts             formats français (dates, durées, scores)
  styles.css              système visuel
supabase/schema.sql       schéma complet, RLS, vues, requêtes
```

Le stockage est abstrait dans `lib/repo.ts` : les vues ne connaissent que les fonctions `listQuestions`, `createQuestion`, `updateQuestion`, `deleteQuestion`, `listSessions` et `createSession`. Le passage de local à Supabase est donc transparent.

## 7. Choix de conception

- Fond ivoire `#F6F4EF`, surfaces `#FCFBF8`, bordures `#E2DDD2`, encre `#1E1E1C`, unique accent vert forêt `#24473B` ; brique `#8C3B2B` réservée aux alertes et aux points faibles.
- Typographie éditoriale : serif pour les titres et les énoncés, sans-serif pour l’interface, mesure de lecture bornée.
- Aucune bibliothèque d’interface, de graphique ou de police distante : la courbe est un SVG natif, l’application reste légère.
- Animations limitées à un fondu court (180–220 ms) à l’apparition des corrigés et au changement de vue ; désactivées si `prefers-reduced-motion` est actif.

## 8. Limites assumées

- Les corrigés et explications sont des propositions pédagogiques, pas des corrigés officiels.
- La notation repose sur l’auto-évaluation : elle mesure la progression, pas une note de jury.
- Le QCM de l’épreuve 2 n’est pas couvert.
- En mode local, les données sont liées au navigateur et peuvent être effacées avec les données du site.

## 9. Exports

`bun scripts/export-questions.ts` génère, à partir de la base de fiches :

- `exports/questions.json` : toutes les fiches (id, source, épreuve, thème, type, barème, énoncé, réponse attendue, explication, exemple, image) ;
- `exports/questions.csv` : les mêmes données, prêtes pour un tableur ;
- `exports/images/` : copie des figures référencées par les fiches (sujet 2026 et sujet 2025).

Le script se relance après toute modification du contenu ; il ne modifie jamais la base elle-même.
