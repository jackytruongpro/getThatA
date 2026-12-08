import { useEffect, useMemo, useRef, useState } from 'react';
import {
  EPREUVE_SHORT,
  QRC_LINE_LIMIT,
  THEMES,
  TYPE_LABELS,
} from '../lib/constants';
import {
  countLines,
  formatClock,
  formatDuration,
  formatScore,
} from '../lib/format';
import { createSession, storageMode } from '../lib/repo';
import type { Epreuve, Question, Session, SessionStatus } from '../lib/types';
import { percentageOf, round2, shuffle, useTick } from '../lib/utils';
import { ScoreInput } from './ui';

type Phase = 'setup' | 'run' | 'done';
type EpreuveFilter = Epreuve | 'all';

interface Draft {
  text: string;
  score: number | null;
}

const PLACEHOLDER =
  'Rédigez votre réponse, puis comparez-la à la réponse attendue.';

export function StudyView({
  questions,
  presetTheme,
  onSaved,
  onGoDashboard,
  annalesMode = null,
  onExit,
  autoStart = false,
  backLabel,
}: {
  questions: Question[];
  presetTheme: string | null;
  onSaved: () => Promise<void>;
  onGoDashboard: () => void;
  annalesMode?: 'all' | 'qcm' | 'qrc' | null;
  onExit?: () => void;
  /** Démarre immédiatement toutes les fiches transmises (kit QRC, annales). */
  autoStart?: boolean;
  backLabel?: string;
}) {
  const auto = Boolean(annalesMode) || autoStart;
  const [phase, setPhase] = useState<Phase>('setup');
  const [epreuve, setEpreuve] = useState<EpreuveFilter>(auto ? 'all' : 'epreuve2');
  const [theme, setTheme] = useState<string>(presetTheme ?? 'all');
  const [count, setCount] = useState<number>(auto ? 0 : 8);

  const [items, setItems] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [revealed, setRevealed] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [savedSession, setSavedSession] = useState<Session | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const elapsed = startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0;
  useTick(phase === 'run');

  const themeOptions = useMemo(
    () => Array.from(new Set([...THEMES, ...questions.map((question) => question.theme)])),
    [questions],
  );

  const eligible = useMemo(
    () => questions.filter((question) => epreuve === 'all' || question.epreuve === epreuve),
    [questions, epreuve],
  );

  const themeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const question of eligible) {
      counts.set(question.theme, (counts.get(question.theme) ?? 0) + 1);
    }
    return counts;
  }, [eligible]);

  const pool = useMemo(
    () =>
      questions.filter(
        (question) =>
          (epreuve === 'all' || question.epreuve === epreuve) &&
          (theme === 'all' || question.theme === theme),
      ),
    [questions, epreuve, theme],
  );

  const current = phase === 'run' ? items[index] : null;
  const draft = current ? drafts[current.id] ?? { text: '', score: null } : { text: '', score: null };

  const lineLimit =
    current && current.epreuve === 'epreuve2' && current.type === 'qrc' ? QRC_LINE_LIMIT : null;

  function updateDraft(id: string, patch: Partial<Draft>) {
    setDrafts((previous) => ({
      ...previous,
      [id]: { ...(previous[id] ?? { text: '', score: null }), ...patch },
    }));
  }

  function start() {
    const selected = shuffle(pool).slice(0, count === 0 ? pool.length : Math.min(count, pool.length));
    if (selected.length === 0) return;
    setItems(selected);
    setIndex(0);
    setDrafts({});
    setRevealed(false);
    setError(null);
    setSavedSession(null);
    setStartedAt(Date.now());
    setPhase('run');
    window.scrollTo({ top: 0 });
  }

  const autoStarted = useRef(false);
  useEffect(() => {
        if (!auto || autoStarted.current || pool.length === 0) return;
    autoStarted.current = true;

    start();
  }, [auto, pool.length]);

  function reset() {
    setPhase('setup');
    setItems([]);
    setIndex(0);
    setDrafts({});
    setRevealed(false);
    setSavedSession(null);
    setStartedAt(null);
    setError(null);
  }

  async function finish(status: SessionStatus) {
    if (!items.length || saving) return;
    setSaving(true);
    setError(null);

    const answers = items.map((question, position) => ({
      questionId: question.id,
      userAnswer: drafts[question.id]?.text ?? '',
      selfScore: drafts[question.id]?.score ?? null,
      maxScore: question.bareme,
      position,
    }));

    const score = round2(
      answers.reduce((sum, answer) => sum + (answer.selfScore ?? 0), 0),
    );
    const maxScore = round2(items.reduce((sum, question) => sum + question.bareme, 0));

    try {
      const session = await createSession({
        mode: 'theme',
        epreuve: epreuve === 'all' ? items[0].epreuve : epreuve,
        theme: theme === 'all' ? null : theme,
        score,
        maxScore,
        percentage: percentageOf(score, maxScore),
        durationSeconds: startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0,
        status,
        startedAt: new Date(startedAt ?? Date.now()).toISOString(),
        answers,
      });
      setSavedSession(session);
      setPhase('done');
      window.scrollTo({ top: 0 });
      await onSaved();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Enregistrement impossible.');
    } finally {
      setSaving(false);
    }
  }

  function goNext() {
    if (index < items.length - 1) {
      setIndex(index + 1);
      setRevealed(false);
      window.scrollTo({ top: 0 });
      return;
    }
    void finish('completed');
  }

  function quit() {
    const hasWork = items.some((question) => {
      const item = drafts[question.id];
      return Boolean(item && (item.text.trim() !== '' || item.score !== null));
    });

    if (!hasWork) {
      reset();
      return;
    }

    const confirmed = window.confirm(
      'Quitter la session ? Les réponses déjà notées seront conservées dans l’historique avec le statut « interrompue ».',
    );
    if (confirmed) void finish('abandoned');
  }

  /* ----------------------------- Configuration ---------------------------- */

  if (phase === 'setup') {
    return (
      <div className="view">
        {auto && onExit ? (
          <button type="button" className="back-link" onClick={onExit}>
            ← {backLabel ?? 'Retour aux annales 2026'}
          </button>
        ) : null}

        <header className="view-head">
          <span className="overline">Révision</span>
          <h1>Réviser par thème</h1>
          <p className="lede">
            Choisissez une épreuve et un thème, enchaînez les exercices, rédigez votre réponse,
            puis confrontez-la au corrigé et à l’explication de méthode.
          </p>
        </header>

        <section className="panel">
          <div className="panel-head">
            <h2>Composer une session</h2>
            <span className="meta">{pool.length} fiche{pool.length > 1 ? 's' : ''} disponible{pool.length > 1 ? 's' : ''}</span>
          </div>

          <div className="setup-grid">
            <label className="field">
              <span>Épreuve</span>
              <select
                value={epreuve}
                onChange={(event) => setEpreuve(event.target.value as EpreuveFilter)}
              >
                <option value="epreuve2">Épreuve 2 — QCM & QRC</option>
                <option value="epreuve1">Épreuve 1 — Note de synthèse</option>
                <option value="entrainement">Entraînement — Logique & culture numérique</option>
                <option value="all">Toutes les fiches</option>
              </select>
            </label>

            <label className="field">
              <span>Nombre de questions</span>
              <select value={count} onChange={(event) => setCount(Number(event.target.value))}>
                <option value={5}>5 questions</option>
                <option value={8}>8 questions</option>
                <option value={12}>12 questions</option>
                <option value={0}>Tout le thème</option>
              </select>
            </label>
          </div>

          <div className="field">
            <span>Thème</span>
            <div className="chips" role="group" aria-label="Choix du thème">
              <button
                type="button"
                className={theme === 'all' ? 'chip is-active' : 'chip'}
                onClick={() => setTheme('all')}
              >
                Tous les thèmes
                <span className="chip-count">{eligible.length}</span>
              </button>
              {themeOptions.map((option) => {
                const available = themeCounts.get(option) ?? 0;
                return (
                  <button
                    key={option}
                    type="button"
                    className={theme === option ? 'chip is-active' : 'chip'}
                    onClick={() => setTheme(option)}
                    disabled={available === 0}
                  >
                    {option}
                    <span className="chip-count">{available}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="setup-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={start}
              disabled={pool.length === 0}
            >
              Commencer la session
            </button>
            <p className="meta">Les questions sont tirées au hasard dans la sélection.</p>
          </div>
        </section>

        <section className="panel panel--quiet">
          <span className="overline">Méthode</span>
          <p className="quiet-text">
            Rédigez toujours une réponse complète avant d’afficher le corrigé : c’est l’effort de
            restitution, plus que la relecture, qui fixe les notions. Notez-vous avec honnêteté,
            y compris sur la structure et les repères juridiques.
          </p>
        </section>
      </div>
    );
  }

  /* -------------------------------- Bilan --------------------------------- */

  if (phase === 'done' && savedSession) {
    const abandoned = savedSession.status === 'abandoned';

    return (
      <div className="view">
        <header className="view-head">
          <span className="overline">{abandoned ? 'Session interrompue' : 'Session enregistrée'}</span>
          <h1>{abandoned ? 'Session interrompue' : 'Session terminée'}</h1>
          <p className="lede">
            {abandoned
              ? 'Votre travail a été conservé. Les questions non notées comptent pour zéro dans le total.'
              : 'Le corrigé et votre auto-évaluation sont enregistrés dans l’historique.'}
          </p>
        </header>

        <section className="panel summary">
          <div className="summary-score">
            <span className="summary-figure">
              {Math.round(savedSession.percentage)}
              <span>%</span>
            </span>
            <p className="meta">
              {formatScore(savedSession.score)} / {formatScore(savedSession.maxScore)} points ·{' '}
              {formatDuration(savedSession.durationSeconds)} ·{' '}
              {storageMode === 'supabase' ? 'Supabase' : 'stockage local'}
            </p>
          </div>

          <ul className="summary-list">
            {items.map((question, position) => {
              const item = drafts[question.id];
              return (
                <li key={question.id} className="summary-item">
                  <span className="summary-index">{String(position + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="summary-theme">
                      {question.theme} · {TYPE_LABELS[question.type]}
                    </p>
                    <p className="summary-statement">{question.statement}</p>
                  </div>
                  <span className="summary-note">
                    {item?.score === null || item?.score === undefined
                      ? 'non notée'
                      : `${formatScore(item.score)} / ${formatScore(question.bareme)}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="summary-actions">
          <button type="button" className="btn btn--primary" onClick={reset}>
            Nouvelle session
          </button>
          <button type="button" className="btn btn--ghost" onClick={onGoDashboard}>
            Voir la progression
          </button>
        </div>
      </div>
    );
  }

  /* -------------------------------- Session ------------------------------- */

  if (!current || !startedAt) return null;

  const words = draft.text.trim() ? draft.text.trim().split(/\s+/).length : 0;
  const lines = countLines(draft.text);
  const isLast = index === items.length - 1;

  return (
    <div className="view view--run">
      <div className="session-top">
        <div>
          <span className="overline">
            {theme === 'all' ? 'Tous les thèmes' : theme} · {EPREUVE_SHORT[current.epreuve]}
          </span>
          <p className="session-count">
            Question {index + 1} sur {items.length}
          </p>
        </div>
        <div className="session-tools">
          <span className="timer">{formatClock(elapsed)}</span>
          <button type="button" className="link-button" onClick={quit} disabled={saving}>
            Quitter
          </button>
        </div>
      </div>

      <div className="progress-track" aria-hidden="true">
        <span style={{ width: `${((index + (revealed ? 1 : 0)) / items.length) * 100}%` }} />
      </div>

      <article className="question-card">
        <div className="question-meta">
          <span className="tag">{TYPE_LABELS[current.type]}</span>
          <span className="meta">
            {formatScore(current.bareme)} point{current.bareme > 1 ? 's' : ''}
          </span>
        </div>

        <p className="question-statement">{current.statement}</p>

        {current.image ? (
          <img className="question-figure" src={current.image} alt="Figure du sujet" />
        ) : null}

        <label className="field answer-field">
          <span>Votre réponse</span>
          <textarea
            value={draft.text}
            onChange={(event) => updateDraft(current.id, { text: event.target.value })}
            placeholder={
              current.type === 'qcm'
                ? 'Indiquez votre réponse (1, 2, 3 ou 4), puis justifiez si vous le souhaitez.'
                : PLACEHOLDER
            }
            rows={current.type === 'note-de-synthese' ? 16 : current.type === 'qcm' ? 4 : 10}
          />
        </label>

        <div className="answer-meta">
          <span>{words} mot{words > 1 ? 's' : ''}</span>
          {lineLimit ? (
            <span className={lines > lineLimit ? 'line-counter is-over' : 'line-counter'}>
              {lines} / {lineLimit} lignes
            </span>
          ) : null}
        </div>

        {!revealed ? (
          <div className="answer-actions">
            <button type="button" className="btn btn--primary" onClick={() => setRevealed(true)}>
              Afficher la réponse attendue
            </button>
            <p className="meta">Le chronomètre continue pendant la lecture du corrigé.</p>
          </div>
        ) : null}
      </article>

      {revealed ? (
        <section className="corrige reveal" aria-live="polite">
          <div className="corrige-block">
            <h3 className="corrige-label">Réponse attendue</h3>
            <p className="prose">{current.expectedAnswer}</p>
          </div>

          {current.example && current.example.trim() ? (
            <div className="corrige-block corrige-block--example">
              <h3 className="corrige-label">Un exemple concret</h3>
              <p className="prose">{current.example}</p>
            </div>
          ) : null}

          <div className="corrige-block">
            <h3 className="corrige-label">Comprendre & retenir</h3>
            <p className="prose">{current.explanation}</p>
          </div>

          <ScoreInput
            value={draft.score}
            max={current.bareme}
            onChange={(score) => updateDraft(current.id, { score })}
          />

          {error ? <p className="form-error">{error}</p> : null}

          <div className="corrige-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={goNext}
              disabled={draft.score === null || saving}
            >
              {saving ? 'Enregistrement…' : isLast ? 'Terminer et enregistrer' : 'Question suivante'}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={goNext}
              disabled={saving || draft.score !== null}
            >
              Passer la notation
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
