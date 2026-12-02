import { formatDuration, formatScore, formatShortDate } from '../lib/format';
import { storageMode } from '../lib/repo';
import { completedSessions, computeOverview, computeThemeStats } from '../lib/stats';
import type { Question, Session } from '../lib/types';
import { Meter } from './ui';

function ProgressChart({ sessions }: { sessions: Session[] }) {
  const points = completedSessions(sessions).slice(0, 12).reverse();

  if (points.length === 0) {
    return <p className="empty-note">La courbe s’affichera après votre première session terminée.</p>;
  }

  const width = 720;
  const height = 210;
  const pad = { top: 18, right: 14, bottom: 30, left: 40 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const x = (index: number) =>
    points.length === 1 ? pad.left + innerW / 2 : pad.left + (index * innerW) / (points.length - 1);
  const y = (percentage: number) => pad.top + (1 - percentage / 100) * innerH;

  const line = points
    .map((session, index) => `${index === 0 ? 'M' : 'L'}${x(index).toFixed(1)},${y(session.percentage).toFixed(1)}`)
    .join(' ');
  const baseline = (pad.top + innerH).toFixed(1);
  const area = `${line} L${x(points.length - 1).toFixed(1)},${baseline} L${x(0).toFixed(1)},${baseline} Z`;

  const average = points.reduce((sum, session) => sum + session.percentage, 0) / points.length;
  const best = Math.max(...points.map((session) => session.percentage));
  const labelIndices =
    points.length <= 6
      ? points.map((_, index) => index)
      : [0, Math.floor((points.length - 1) / 2), points.length - 1];

  return (
    <div className="chart">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Évolution des scores sur ${points.length} sessions, moyenne ${Math.round(average)} pour cent.`}
      >
        {[0, 25, 50, 75, 100].map((value) => (
          <g key={value}>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={y(value)}
              y2={y(value)}
              className="chart-grid"
            />
            <text x={pad.left - 10} y={y(value) + 3} textAnchor="end" className="chart-axis">
              {value}
            </text>
          </g>
        ))}

        <path d={area} className="chart-area" />
        <path d={line} className="chart-line" />

        {points.map((session, index) => (
          <g key={session.id}>
            <title>
              {`${formatShortDate(session.startedAt)} — ${formatScore(session.percentage)} %`}
            </title>
            <circle cx={x(index)} cy={y(session.percentage)} r={3.2} className="chart-dot" />
          </g>
        ))}

        {labelIndices.map((index) => (
          <text
            key={index}
            x={x(index)}
            y={height - 8}
            textAnchor="middle"
            className="chart-axis"
          >
            {formatShortDate(points[index].startedAt)}
          </text>
        ))}
      </svg>

      <div className="chart-foot">
        <span>Moyenne sur la période · {Math.round(average)} %</span>
        <span>Meilleure session · {Math.round(best)} %</span>
      </div>
    </div>
  );
}

export function Dashboard({
  questions,
  sessions,
  onStudy,
  onOpenStorage,
}: {
  questions: Question[];
  sessions: Session[];
  onStudy: (theme: string | null) => void;
  onOpenStorage: () => void;
}) {
  const stats = computeOverview(sessions);
  const themes = computeThemeStats(questions, sessions);
  const recent = completedSessions(sessions).slice(0, 6);

  return (
    <div className="view">
      <header className="view-head">
        <span className="overline">Suivi</span>
        <h1>Tableau de bord</h1>
        <p className="lede">
          Une lecture calme de votre préparation : l’évolution des scores, les thèmes qui
          progressent et ceux qui demandent encore une passe.
        </p>
      </header>

      {storageMode === 'local' ? (
        <div className="notice">
          <p>
            <strong>Mode local</strong> — vos fiches et vos sessions restent dans ce navigateur.
            Ajoutez vos clés Supabase pour les conserver et les retrouver ailleurs.
          </p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={onOpenStorage}>
            Configurer
          </button>
        </div>
      ) : null}

      <section className="stat-row" aria-label="Indicateurs de progression">
        <div className="stat">
          <span className="stat-label">Sessions terminées</span>
          <span className="stat-value">{stats.sessions}</span>
          <span className="stat-note">
            dont {stats.exams} examen{stats.exams > 1 ? 's' : ''} blanc{stats.exams > 1 ? 's' : ''}
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Moyenne pondérée</span>
          <span className="stat-value">
            {stats.average === null ? '—' : `${Math.round(stats.average)} %`}
          </span>
          <span className="stat-note">sur l’ensemble des barèmes</span>
        </div>
        <div className="stat">
          <span className="stat-label">Temps de révision</span>
          <span className="stat-value">{formatDuration(stats.totalSeconds)}</span>
          <span className="stat-note">sessions terminées</span>
        </div>
        <div className="stat">
          <span className="stat-label">Questions travaillées</span>
          <span className="stat-value">{stats.answers}</span>
          <span className="stat-note">{questions.length} fiches disponibles</span>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Évolution des scores</h2>
          <span className="meta">12 dernières sessions</span>
        </div>
        <ProgressChart sessions={sessions} />
      </section>

      <div className="split">
        <section className="panel">
          <div className="panel-head">
            <h2>Par thème</h2>
            <span className="meta">du plus fragile au plus solide</span>
          </div>

          {themes.length === 0 ? (
            <p className="empty-note">
              Vos moyennes par thème apparaîtront après une première session notée.
            </p>
          ) : (
            <ul className="theme-list">
              {themes.map((theme) => (
                <li key={theme.theme} className="theme-row">
                  <div className="theme-row-head">
                    <span className="theme-name">{theme.theme}</span>
                    <span className="theme-figures">{Math.round(theme.average)} %</span>
                  </div>
                  <Meter value={theme.average} />
                  <div className="theme-row-foot">
                    <span>
                      {theme.attempts} réponse{theme.attempts > 1 ? 's' : ''} · {theme.coverage}/
                      {theme.questions} fiches vues
                    </span>
                    {theme.average < 50 && theme.attempts >= 2 ? (
                      <span className="tag tag--warn">À renforcer</span>
                    ) : null}
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => onStudy(theme.theme)}
                    >
                      Réviser
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>Dernières sessions</h2>
            <span className="meta">{stats.sessions} au total</span>
          </div>

          {recent.length === 0 ? (
            <p className="empty-note">
              Aucune session pour l’instant. Commencez par un thème court de l’épreuve 2.
            </p>
          ) : (
            <ul className="history">
              {recent.map((session) => (
                <li key={session.id} className="history-row">
                  <span className="history-date">{formatShortDate(session.startedAt)}</span>
                  <span className="history-mode">
                    {session.mode === 'exam' ? 'Examen blanc' : 'Révision'}
                  </span>
                  <span className="history-theme">{session.theme ?? 'Tous les thèmes'}</span>
                  <span className="history-score">
                    {formatScore(session.score)} / {formatScore(session.maxScore)}
                    <em>{Math.round(session.percentage)} %</em>
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="panel-actions">
            <button type="button" className="btn btn--primary btn--sm" onClick={() => onStudy(null)}>
              Réviser maintenant
            </button>
          </div>
        </section>
      </div>

      <section className="panel panel--quiet">
        <span className="overline">Repère</span>
        <p className="quiet-text">
          À l’épreuve 2, quatre questions à réponses courtes, 20 lignes maximum par question,
          2 h 30 au total, coefficient 3. Une réponse dense et structurée vaut mieux qu’une
          réponse longue.
        </p>
      </section>
    </div>
  );
}
