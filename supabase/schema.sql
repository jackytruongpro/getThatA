-- ============================================================================
-- getThatA — schéma Supabase
-- Concours externe d'inspecteur des finances publiques (DGFiP)
--
-- À exécuter dans Supabase Studio > SQL Editor, en une seule fois.
-- Le script est idempotent : il peut être relancé sans détruire les données.
--
-- Sécurité : l'application est prévue pour un usage personnel, sans compte
-- utilisateur. Les politiques RLS autorisent donc les rôles anon et
-- authenticated à lire et écrire les lignes dont user_id est NULL (mode
-- local/anonyme) ou égales à auth.uid() (si vous activez Supabase Auth).
-- Ne publiez pas l'URL du projet ni la clé anon : la clé anon est publique
-- par conception, mais quiconque la possède peut écrire dans ces tables.
-- Un durcissement par authentification est proposé en fin de script.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Fiches : questions et exercices
-- ----------------------------------------------------------------------------
create table if not exists public.questions (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid default auth.uid() references auth.users (id) on delete cascade,
  epreuve         text not null check (epreuve in ('epreuve1', 'epreuve2', 'entrainement')),
  theme           text not null check (length(trim(theme)) > 0),
  type            text not null check (type in (
                    'qrc',
                    'cas-pratique',
                    'commentaire',
                    'note-de-synthese',
                    'question-argumentee',
                    'question-de-cours',
                    'test-logique'
                  )),
  statement       text not null check (length(trim(statement)) > 0),
  expected_answer text not null check (length(trim(expected_answer)) > 0),
  explanation     text not null default '',
  example         text not null default '',
  source          text,
  image           text not null default '',
  bareme          numeric(4, 1) not null default 5 check (bareme > 0),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table  public.questions is 'Fiches de révision : énoncé, réponse attendue, explication pédagogique et barème.';
comment on column public.questions.epreuve is 'epreuve1 = note de synthèse + question argumentée ; epreuve2 = QCM + QRC ; entrainement = logique et culture numérique.';
comment on column public.questions.example is 'Mise en situation concrète : un cas réel qui incarne la notion.';
comment on column public.questions.source is 'Sujet d’annales d’origine, par exemple annales-2026.';
comment on column public.questions.image is 'Chemin d’une figure du sujet, servie depuis /public.';
comment on column public.questions.bareme is 'Barème de la question, en points (les QRC valent 5 points, une note 20).';

-- Migration : exemples concrets et rattachement aux annales sur les bases existantes.
alter table public.questions add column if not exists example text not null default '';
alter table public.questions add column if not exists source text;
alter table public.questions add column if not exists image text not null default '';

-- ----------------------------------------------------------------------------
-- 2. Sessions : révisions par thème et examens blancs
-- ----------------------------------------------------------------------------
create table if not exists public.sessions (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid default auth.uid() references auth.users (id) on delete cascade,
  mode             text not null check (mode in ('theme', 'exam')),
  epreuve          text check (epreuve in ('epreuve1', 'epreuve2', 'entrainement')),
  theme            text,
  score            numeric(6, 2) not null default 0 check (score >= 0),
  max_score        numeric(6, 2) not null default 0 check (max_score >= 0),
  percentage       numeric(5, 2) not null default 0 check (percentage between 0 and 100),
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  status           text not null default 'completed'
                     check (status in ('in_progress', 'completed', 'abandoned')),
  started_at       timestamptz not null default now(),
  completed_at     timestamptz,
  created_at       timestamptz not null default now()
);

comment on table public.sessions is 'Une session de révision thématique ou un examen blanc, avec son score et sa durée.';

-- Migration des contraintes pour les bases déjà créées (script relançable).
alter table public.questions drop constraint if exists questions_epreuve_check;
alter table public.questions add constraint questions_epreuve_check
  check (epreuve in ('epreuve1', 'epreuve2', 'entrainement'));
alter table public.questions drop constraint if exists questions_type_check;
alter table public.questions add constraint questions_type_check
  check (type in (
    'qrc',
    'cas-pratique',
    'commentaire',
    'note-de-synthese',
    'question-argumentee',
    'question-de-cours',
    'test-logique'
  ));
alter table public.sessions drop constraint if exists sessions_epreuve_check;
alter table public.sessions add constraint sessions_epreuve_check
  check (epreuve in ('epreuve1', 'epreuve2', 'entrainement'));

-- ----------------------------------------------------------------------------
-- 3. Réponses : historique saisi et auto-évaluation
-- ----------------------------------------------------------------------------
create table if not exists public.answers (
  id          uuid primary key default gen_random_uuid(),
  session_id  uuid not null references public.sessions (id) on delete cascade,
  question_id uuid references public.questions (id) on delete set null,
  user_id     uuid default auth.uid() references auth.users (id) on delete cascade,
  user_answer text not null default '',
  self_score  numeric(4, 1) check (self_score is null or self_score >= 0),
  max_score   numeric(4, 1) not null default 0 check (max_score >= 0),
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  constraint answers_session_question_unique unique (session_id, question_id)
);

comment on table  public.answers is 'Réponse rédigée et notation pour chaque question d''une session.';
comment on column public.answers.self_score is 'Auto-évaluation du candidat ; NULL si la question n''a pas été notée.';
comment on column public.answers.question_id is 'NULL si la fiche a été supprimée : l''historique de la session est conservé.';

-- ----------------------------------------------------------------------------
-- 4. Index
-- ----------------------------------------------------------------------------
create index if not exists questions_epreuve_theme_idx on public.questions (epreuve, theme);
create index if not exists questions_theme_idx         on public.questions (theme);
create index if not exists questions_user_idx          on public.questions (user_id);

create index if not exists sessions_started_at_idx     on public.sessions (started_at desc);
create index if not exists sessions_user_started_idx   on public.sessions (user_id, started_at desc);
create index if not exists sessions_mode_idx           on public.sessions (mode);
create index if not exists sessions_status_idx         on public.sessions (status);

create index if not exists answers_session_idx         on public.answers (session_id);
create index if not exists answers_question_idx        on public.answers (question_id);
create index if not exists answers_user_idx            on public.answers (user_id);
create index if not exists answers_scored_idx          on public.answers (self_score) where self_score is not null;

-- ----------------------------------------------------------------------------
-- 5. Horodatage automatique des fiches
-- ----------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists questions_touch_updated_at on public.questions;
create trigger questions_touch_updated_at
  before update on public.questions
  for each row execute function public.touch_updated_at();

-- ----------------------------------------------------------------------------
-- 6. Row Level Security
-- ----------------------------------------------------------------------------
alter table public.questions enable row level security;
alter table public.sessions  enable row level security;
alter table public.answers   enable row level security;

create or replace function public.owns_row(row_user uuid)
returns boolean
language sql
stable
as $$
  select row_user is null or row_user = auth.uid();
$$;

-- Fiches
drop policy if exists questions_select_own on public.questions;
create policy questions_select_own on public.questions
  for select to anon, authenticated
  using (public.owns_row(user_id));

drop policy if exists questions_insert_own on public.questions;
create policy questions_insert_own on public.questions
  for insert to anon, authenticated
  with check (public.owns_row(user_id));

drop policy if exists questions_update_own on public.questions;
create policy questions_update_own on public.questions
  for update to anon, authenticated
  using (public.owns_row(user_id))
  with check (public.owns_row(user_id));

drop policy if exists questions_delete_own on public.questions;
create policy questions_delete_own on public.questions
  for delete to anon, authenticated
  using (public.owns_row(user_id));

-- Sessions
drop policy if exists sessions_select_own on public.sessions;
create policy sessions_select_own on public.sessions
  for select to anon, authenticated
  using (public.owns_row(user_id));

drop policy if exists sessions_insert_own on public.sessions;
create policy sessions_insert_own on public.sessions
  for insert to anon, authenticated
  with check (public.owns_row(user_id));

drop policy if exists sessions_update_own on public.sessions;
create policy sessions_update_own on public.sessions
  for update to anon, authenticated
  using (public.owns_row(user_id))
  with check (public.owns_row(user_id));

drop policy if exists sessions_delete_own on public.sessions;
create policy sessions_delete_own on public.sessions
  for delete to anon, authenticated
  using (public.owns_row(user_id));

-- Réponses
drop policy if exists answers_select_own on public.answers;
create policy answers_select_own on public.answers
  for select to anon, authenticated
  using (public.owns_row(user_id));

drop policy if exists answers_insert_own on public.answers;
create policy answers_insert_own on public.answers
  for insert to anon, authenticated
  with check (public.owns_row(user_id));

drop policy if exists answers_update_own on public.answers;
create policy answers_update_own on public.answers
  for update to anon, authenticated
  using (public.owns_row(user_id))
  with check (public.owns_row(user_id));

drop policy if exists answers_delete_own on public.answers;
create policy answers_delete_own on public.answers
  for delete to anon, authenticated
  using (public.owns_row(user_id));

-- Droits de table (les politiques RLS restent seules filtres de lignes)
grant select, insert, update, delete on public.questions to anon, authenticated;
grant select, insert, update, delete on public.sessions  to anon, authenticated;
grant select, insert, update, delete on public.answers   to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 7. Vues de suivi de progression
--    security_invoker = true : les vues respectent les politiques RLS.
-- ----------------------------------------------------------------------------

-- Progression par thème et par épreuve.
create or replace view public.v_theme_progress
with (security_invoker = true)
as
select
  q.epreuve,
  q.theme,
  count(distinct q.id)                                        as questions,
  count(a.id)                                                 as attempts,
  round(avg(a.self_score / nullif(a.max_score, 0) * 100)::numeric, 1) as avg_percentage,
  max(s.completed_at)                                         as last_attempted_at
from public.questions q
left join public.answers a  on a.question_id = q.id
left join public.sessions s on s.id = a.session_id and s.status = 'completed'
group by q.epreuve, q.theme;

comment on view public.v_theme_progress is 'Moyenne auto-évaluée par thème : identifie les points à renforcer.';

-- Historique détaillé des sessions.
create or replace view public.v_session_history
with (security_invoker = true)
as
select
  s.id,
  s.user_id,
  s.mode,
  s.epreuve,
  s.theme,
  s.score,
  s.max_score,
  s.percentage,
  s.duration_seconds,
  s.status,
  s.started_at,
  s.completed_at,
  count(a.id)                                                  as answered,
  count(a.id) filter (where a.self_score is not null)          as scored,
  round(coalesce(sum(a.self_score), 0)::numeric, 1)             as answers_score,
  round(coalesce(sum(a.max_score), 0)::numeric, 1)              as answers_max
from public.sessions s
left join public.answers a on a.session_id = s.id
group by s.id;

-- Évolution hebdomadaire.
create or replace view public.v_weekly_progress
with (security_invoker = true)
as
select
  date_trunc('week', coalesce(s.completed_at, s.started_at))::date as week_start,
  count(*) filter (where s.mode = 'theme')                         as theme_sessions,
  count(*) filter (where s.mode = 'exam')                          as exam_sessions,
  round(avg(s.percentage)::numeric, 1)                             as avg_percentage,
  sum(s.duration_seconds)                                          as total_seconds
from public.sessions s
where s.status = 'completed'
group by 1
order by 1 desc;

-- Difficulté observée par fiche.
create or replace view public.v_question_stats
with (security_invoker = true)
as
select
  q.id,
  q.epreuve,
  q.theme,
  q.type,
  q.bareme,
  count(a.id)                                                  as attempts,
  round(avg(a.self_score / nullif(a.max_score, 0) * 100)::numeric, 1) as avg_percentage,
  max(a.created_at)                                            as last_attempted_at
from public.questions q
left join public.answers a on a.question_id = q.id
group by q.id;

grant select on public.v_theme_progress, public.v_session_history,
                public.v_weekly_progress, public.v_question_stats
  to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 8. Requêtes utiles (à exécuter à la main dans SQL Editor)
-- ----------------------------------------------------------------------------
-- Dernières sessions :
--   select * from public.v_session_history limit 10;
--
-- Moyenne par thème, du plus faible au meilleur :
--   select theme, attempts, avg_percentage
--   from public.v_theme_progress
--   where attempts > 0
--   order by avg_percentage asc nulls last;
--
-- Évolution des examens blancs :
--   select completed_at, score, max_score, percentage
--   from public.sessions
--   where mode = 'exam' and status = 'completed'
--   order by completed_at asc;
--
-- Temps total de révision (en minutes) :
--   select round(sum(duration_seconds) / 60.0) as minutes
--   from public.sessions where status = 'completed';
--
-- Fiches les plus difficiles :
--   select theme, type, avg_percentage, attempts
--   from public.v_question_stats
--   where attempts >= 2
--   order by avg_percentage asc nulls last
--   limit 10;
--
-- Détail d'une session :
--   select a.position, q.theme, q.statement, a.user_answer, a.self_score, a.max_score
--   from public.answers a
--   left join public.questions q on q.id = a.question_id
--   where a.session_id = '00000000-0000-0000-0000-000000000000'
--   order by a.position;

-- ----------------------------------------------------------------------------
-- 9. Durcissement optionnel : comptes utilisateurs
-- ----------------------------------------------------------------------------
-- Si vous activez Supabase Auth et utilisez un compte par personne :
--   1) les nouvelles lignes prennent automatiquement user_id = auth.uid() ;
--   2) remplacez les politiques ci-dessus par des politiques strictes, par ex. :
--
--   drop policy if exists questions_select_own on public.questions;
--   create policy questions_select_own on public.questions
--     for select to authenticated using (user_id = auth.uid());
--   -- ... idem pour insert / update / delete et pour sessions et answers.
--
--   3) migrez les lignes anonymes existantes :
--   update public.questions set user_id = auth.uid() where user_id is null;
--   update public.sessions  set user_id = auth.uid() where user_id is null;
--   update public.answers   set user_id = auth.uid() where user_id is null;
--
-- La fonction owns_row() reste utile pour une transition progressive, mais
-- une fois l'authentification active, préférez la condition stricte.
