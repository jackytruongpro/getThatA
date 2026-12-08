import { useEffect, type ReactNode } from 'react';
import { formatScore } from '../lib/format';
import { storageMode, supabaseHost } from '../lib/repo';

export function Meter({ value }: { value: number }) {
  const width = Math.max(0, Math.min(100, value));
  return (
    <div className="meter" aria-hidden="true">
      <span style={{ width: `${width}%` }} />
    </div>
  );
}

export function ScoreInput({
  value,
  max,
  onChange,
  label = 'Auto-évaluation',
}: {
  value: number | null;
  max: number;
  onChange: (value: number | null) => void;
  label?: string;
}) {
  const steps = max <= 1 ? [0, 1] : [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="score">
      <div className="score-head">
        <span className="score-label">{label}</span>
        <span className="score-value">
          {value === null ? '—' : formatScore(value)}
          <span> / {formatScore(max)}</span>
        </span>
      </div>

      <div className="score-steps" role="group" aria-label={label}>
        {steps.map((ratio) => {
          const step = Math.round(max * ratio * 10) / 10;
          const active = value !== null && Math.abs(value - step) < 0.01;
          return (
            <button
              key={ratio}
              type="button"
              className={active ? 'score-step is-active' : 'score-step'}
              aria-pressed={active}
              onClick={() => onChange(step)}
            >
              {max <= 1 ? (ratio === 0 ? '0' : '1') : ratio === 0 ? '0' : `${Math.round(ratio * 100)} %`}
            </button>
          );
        })}
      </div>

      <label className="score-precise">
        <span>Note précise</span>
        <input
          type="number"
          min={0}
          max={max}
          step={0.5}
          value={value === null ? '' : value}
          onChange={(event) => {
            const raw = event.target.value;
            if (raw === '') {
              onChange(null);
              return;
            }
            const parsed = Number(raw);
            if (Number.isNaN(parsed)) return;
            onChange(Math.max(0, Math.min(max, parsed)));
          }}
        />
        <span className="score-max">/ {formatScore(max)}</span>
      </label>
    </div>
  );
}

export function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Fermer">
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function StorageDialog({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Stockage des données" onClose={onClose}>
      {storageMode === 'supabase' ? (
        <>
          <p className="dialog-lede">
            Les fiches, les sessions et les réponses sont enregistrées dans votre projet Supabase.
          </p>
          <dl className="dialog-list">
            <div>
              <dt>Projet</dt>
              <dd>{supabaseHost}</dd>
            </div>
            <div>
              <dt>Tables</dt>
              <dd>questions · sessions · answers</dd>
            </div>
            <div>
              <dt>Sécurité</dt>
              <dd>RLS activé — politiques définies dans supabase/schema.sql</dd>
            </div>
          </dl>
          <p className="dialog-note">
            La clé utilisée est la clé publique « anon ». Ne partagez pas l’URL du projet si vous
            souhaitez garder vos données privées : sans authentification, toute personne disposant
            des deux éléments peut écrire dans les tables.
          </p>
        </>
      ) : (
        <>
          <p className="dialog-lede">
            L’application fonctionne actuellement en <strong>mode local</strong> : les fiches et les
            sessions sont conservées dans ce navigateur uniquement.
          </p>
          <ol className="steps">
            <li>
              Créez un projet sur <span className="mono">supabase.com</span>.
            </li>
            <li>
              Ouvrez <span className="mono">SQL Editor</span> et exécutez le contenu de{' '}
              <span className="mono">supabase/schema.sql</span>.
            </li>
            <li>
              Dans <span className="mono">Project Settings → API</span>, copiez l’URL du projet et la
              clé <span className="mono">anon public</span>.
            </li>
            <li>
              Créez un fichier <span className="mono">.env.local</span> à la racine avec{' '}
              <span className="mono">VITE_SUPABASE_URL</span> et{' '}
              <span className="mono">VITE_SUPABASE_ANON_KEY</span>, puis relancez le serveur.
            </li>
          </ol>
          <p className="dialog-note">
            Les données déjà enregistrées localement ne sont pas transférées automatiquement. Le
            chargement vers Supabase reprend la base de fiches initiale ; vos sessions locales
            restent lisibles dans ce navigateur tant que vous n’effacez pas ses données.
          </p>
        </>
      )}
    </Modal>
  );
}
