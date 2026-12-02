import { useMemo, useState } from 'react';
import {
  EXAM_DURATION_SECONDS,
  EXAM_EXERCISES,
  QRC_LINE_LIMIT,
  TYPE_LABELS,
} from '../lib/constants';
import {
  countLines,
  formatClock,
  formatDuration,
  formatScore,
} from '../lib/format';
import { createSession, storageMode } from '../lib/repo';
import type { Question, Session } from '../lib/types';
import { percentageOf, round2, shuffle, useTick } from '../lib/utils';
import { ScoreInput } from './ui';

type Phase = 'intro' | 'run' | 'review' | 'done';

interface Draft {
  text: string;
  score: number | null;
}

export function ExamView({
  questions,
  onSaved,
  onGoDashboard,
}: {
  questions: Question[];
  onSaved: () => Promise<void>;
  onGoDashboard: () => void;
}) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [timerOn, setTimerOn] = useState(true);
  const [items, setItems] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [saved, setSaved] = useState<Session | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const elapsed = startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0;
  useTick(phase === 'run' && timerOn);

  const qrcPool = useMemo(
    () => questions.filter((question) => question.epreuve === 'epreuve2' && question.type === 'qrc'),
    [questions],
  );
  const pool = useMemo(() => {
    if (qrcPool.length > 0) return qrcPool;
    return questions.filter((question) => question.epreuve === 'epreuve2');
  }, [questions, qrcPool]);

  const plannedCount = Math.min(EXAM_EXERCISES, pool.length);
  const maxScore = round2(items.reduce((sum, question) => sum + question.bareme, 0));
  const score = round2(
    items.reduce((sum, question) => sum + (drafts[question.id]?.score ?? 0), 0),
  );
  const note20 = maxScore > 0 ? round2((score / maxScore) * 20) : 0;
  const remaining = EXAM_DURATION_SECONDS - elapsed;

  function updateDraft(id: string, patch: Partial<Draft>) {
    setDrafts((previous) => ({
      ...previous,
      [id]: { ...(previous[id] ?? { text: '', score: null }), ...patch },
    }));
  }

  function start() {
    const selected = shuffle(pool).slice(0, plannedCount);
    if (selected.length === 0) {
      setError('Aucune fiche de l’épreuve 2 n’est disponible.');
      return;
    }
    setItems(selected);
    setDrafts({});
    setIndex(0);
    setStartedAt(Date.now());
    setSaved(null);
    setError(null);
    setPhase('run');
    window.scrollTo({ top: 0 });
  }

  function reset() {
    setPhase('intro');
    setItems([]);
    setDrafts({});
    setIndex(0);
    setStartedAt(null);
    setSaved(null);
    setError(null);
  }

  function toReview() {
    const confirmed = window.confirm(
      'Passer à la correction ? Vos réponses seront figées et les corrigés affichés.',
    );
    if (!confirmed) return;
    setPhase('review');
    window.scrollTo({ top: 0 });
  }

  async function save() {
    if (!items.length || !startedAt || saving) return;
    setSaving(true);
    setError(null);

    const answers = items.map((question, position) => ({
      questionId: question.id,
      userAnswer: drafts[question.id]?.text ?? '',
      selfScore: drafts[question.id]?.score ?? null,
      maxScore: question.bareme,
      position,
    }));

    try {
      const session = await createSession({
        mode: 'exam',
        epreuve: 'epreuve2',
        theme: 'Finances publiques',
        score,
        maxScore,
        percentage: percentageOf(score, maxScore),
        durationSeconds: Math.round((Date.now() - startedAt) / 1000),
        status: 'completed',
        startedAt: new Date(startedAt).toISOString(),
        answers,
      });
      setSaved(session);
      setPhase('done');
      window.scrollTo({ top: 0 });
      await onSaved();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Enregistrement impossible.');
    } finally {
      setSaving(false);
    }
  }

  /* ---------------------------------- Intro -------------------------------- */

  if (phase === 'intro') {
    return (
      <div className="view">
        <header className="view-head">
          <span className="overline">Examen blanc</span>
          <h1>Épreuve 2 — option Finances publiques</h1>
          <p className="lede">
            Quatre questions à réponses courtes, dans les conditions de l’épreuve : rédaction
            d’abord, corrigés à la fin, auto-évaluation ensuite.
          </p>
        </header>

        <section className="panel">
          <div className="panel-head">
            <h2>Déroulé</h2>
            <span className="meta">
              {plannedCount} exercice{plannedCount > 1 ? 's' : ''} · barème indiqué par fiche
            </span>
          </div>

          <ul className="rules">
            <li>
              <span>Format</span>
              <span>
                {plannedCount} question{plannedCount > 1 ? 's' : ''} à réponse courte, tirée
                {plannedCount > 1 ? 's' : ''} dans les fiches de l’épreuve 2. Barème de 5 points par
                question.
              </span>
            </li>
            <li>
              <span>Longueur</span>
              <span>20 lignes maximum par réponse, comme le prévoit l’épreuve.</span>
            </li>
            <li>
              <span>Durée</span>
              <span>2 h 30 conseillées. Le chronomètre est optionnel et ne bloque pas la copie.</span>
            </li>
            <li>
              <span>Correction</span>
              <span>
                Aucun corrigé n’est visible pendant l’épreuve. À la fin, comparez votre copie, notez
                chaque exercice, puis enregistrez la session.
              </span>
            </li>
          </ul>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>Avant de commencer</h2>
          </div>

          <label className="check">
            <input
              type="checkbox"
              checked={timerOn}
              onChange={(event) => setTimerOn(event.target.checked)}
            />
            Afficher le chronomètre de 2 h 30
          </label>
          <p className="check-note">
            Le temps continue de défiler même lorsque vous passez d’un exercice à l’autre.
          </p>

          {error ? <p className="form-error">{error}</p> : null}

          <div className="setup-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={start}
              disabled={pool.length === 0}
            >
              Commencer l’examen
            </button>
            {pool.length === 0 ? (
              <p className="meta">Ajoutez d’abord une fiche à réponse courte de l’épreuve 2.</p>
            ) : null}
          </div>
        </section>
      </div>
    );
  }

  /* ---------------------------------- Bilan -------------------------------- */

  if (phase === 'done' && saved) {
    return (
      <div className="view">
        <header className="view-head">
          <span className="overline">Examen enregistré</span>
          <h1>Examen blanc terminé</h1>
          <p className="lede">
            La note et le détail par exercice sont enregistrés dans votre historique.
          </p>
        </header>

        <section className="panel summary">
          <div className="summary-score">
            <span className="summary-figure">
              {formatScore(note20)}
              <span> / 20</span>
            </span>
            <p className="meta">
              {formatScore(saved.score)} / {formatScore(saved.maxScore)} points ·{' '}
              {Math.round(saved.percentage)} % · {formatDuration(saved.durationSeconds)} ·{' '}
              {storageMode === 'supabase' ? 'Supabase' : 'stockage local'}
            </p>
          </div>

          <p className={note20 < 5 ? 'threshold is-low' : 'threshold'}>
            Seuil éliminatoire de l’épreuve : 5 / 20.
            {note20 < 5 ? ' Travaillez d’abord les thèmes les plus fragiles, fiche par fiche.' : ''}
          </p>

          <ul className="summary-list">
            {items.map((question, position) => (
              <li key={question.id} className="summary-item">
                <span className="summary-index">{String(position + 1).padStart(2, '0')}</span>
                <div>
                  <p className="summary-theme">
                    {question.theme} · {TYPE_LABELS[question.type]}
                  </p>
                  <p className="summary-statement">{question.statement}</p>
                </div>
                <span className="summary-note">
                  {drafts[question.id]?.score === null || drafts[question.id]?.score === undefined
                    ? 'non notée'
                    : `${formatScore(drafts[question.id].score ?? 0)} / ${formatScore(question.bareme)}`}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="summary-actions">
          <button type="button" className="btn btn--primary" onClick={reset}>
            Nouvel examen blanc
          </button>
          <button type="button" className="btn btn--ghost" onClick={onGoDashboard}>
            Voir la progression
          </button>
        </div>
      </div>
    );
  }

  /* ---------------------------------- Copie -------------------------------- */

  if (phase === 'run') {
    const current = items[index];
    if (!current) return null;
    const draft = drafts[current.id] ?? { text: '', score: null };
    const lines = countLines(draft.text);
    const words = draft.text.trim() ? draft.text.trim().split(/\s+/).length : 0;
    const isLast = index === items.length - 1;

    return (
      <div className="view view--run">
        <div className="session-top">
          <div>
            <span className="overline">Examen blanc · Finances publiques</span>
            <p className="session-count">
              Exercice {index + 1} sur {items.length}
            </p>
          </div>
          <div className="session-tools">
            <div className="timer-block">
              <span className="timer-label">
                {timerOn ? (remaining >= 0 ? 'Temps restant' : 'Temps dépassé') : 'Sans chronomètre'}
              </span>
              {timerOn ? (
                <span className={remaining < 0 ? 'timer is-over' : 'timer'}>
                  {remaining < 0 ? `−${formatClock(-remaining)}` : formatClock(remaining)}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <div className="progress-track" aria-hidden="true">
          <span style={{ width: `${((index + 1) / items.length) * 100}%` }} />
        </div>

        <nav className="exam-nav" aria-label="Navigation entre les exercices">
          {items.map((question, position) => {
            const filled = Boolean(drafts[question.id]?.text.trim());
            return (
              <button
                key={question.id}
                type="button"
                className={[
                  position === index ? 'is-active' : '',
                  filled ? 'is-filled' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={position === index ? 'true' : undefined}
                aria-label={`Exercice ${position + 1}${filled ? ', réponse rédigée' : ''}`}
                onClick={() => {
                  setIndex(position);
                  window.scrollTo({ top: 0 });
                }}
              >
                {position + 1}
              </button>
            );
          })}
        </nav>

        <article className="question-card">
          <div className="question-meta">
            <span className="tag">{current.theme}</span>
            <span className="meta">
              {formatScore(current.bareme)} point{current.bareme > 1 ? 's' : ''}
            </span>
          </div>

          <p className="question-statement">{current.statement}</p>

          <label className="field answer-field">
            <span>Votre réponse</span>
            <textarea
              value={draft.text}
              onChange={(event) => updateDraft(current.id, { text: event.target.value })}
              placeholder="Rédigez une réponse structurée, en 20 lignes au maximum."
              rows={12}
            />
          </label>

          <div className="answer-meta">
            <span>
              {words} mot{words > 1 ? 's' : ''}
            </span>
            <span className={lines > QRC_LINE_LIMIT ? 'line-counter is-over' : 'line-counter'}>
              {lines} / {QRC_LINE_LIMIT} lignes
            </span>
          </div>

          <div className="answer-actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setIndex(index - 1)}
              disabled={index === 0}
            >
              Précédent
            </button>
            {isLast ? (
              <button type="button" className="btn btn--primary" onClick={toReview}>
                Terminer l’examen
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    setIndex(index + 1);
                    window.scrollTo({ top: 0 });
                  }}
                >
                  Exercice suivant
                </button>
                <button type="button" className="link-button" onClick={toReview}>
                  Passer à la correction
                </button>
              </>
            )}
          </div>
        </article>
      </div>
    );
  }

  /* -------------------------------- Correction ----------------------------- */

  return (
    <div className="view">
      <header className="view-head">
        <span className="overline">Correction</span>
        <h1>Comparer et se noter</h1>
        <p className="lede">
          Confrontez votre copie à la réponse attendue, lisez l’explication de méthode, puis
          attribuez une note à chaque exercice. Les exercices non notés comptent pour zéro.
        </p>
      </header>

      {items.map((question, position) => {
        const draft = drafts[question.id] ?? { text: '', score: null };
        return (
          <section key={question.id} className="review-item">
            <div className="review-head">
              <p className="review-title">
                Exercice {position + 1} · {question.theme}
              </p>
              <span className="meta">{formatScore(question.bareme)} points</span>
            </div>

            <p className="review-statement">{question.statement}</p>

            <div className="corrige-block">
              <h3 className="corrige-label">Votre réponse</h3>
              <div className="review-answer">
                {draft.text.trim() ? draft.text : 'Aucune réponse rédigée.'}
              </div>
            </div>

            <div className="corrige-block">
              <h3 className="corrige-label">Réponse attendue</h3>
              <p className="prose">{question.expectedAnswer}</p>
            </div>

            <div className="corrige-block">
              <h3 className="corrige-label">Comprendre & retenir</h3>
              <p className="prose">{question.explanation}</p>
            </div>

            <div className="review-score">
              <ScoreInput
                value={draft.score}
                max={question.bareme}
                onChange={(value) => updateDraft(question.id, { score: value })}
              />
            </div>
          </section>
        );
      })}

      {error ? <p className="form-error">{error}</p> : null}

      <div className="review-total">
        <div>
          <span className="overline">Note provisoire</span>
          <p className="review-figure">
            {formatScore(score)} / {formatScore(maxScore)}
            <span className="meta">≈ {formatScore(note20)} / 20</span>
          </p>
        </div>
        <div className="review-total-actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => void save()}
            disabled={saving}
          >
            {saving ? 'Enregistrement…' : 'Enregistrer la session'}
          </button>
        </div>
      </div>
    </div>
  );
}
