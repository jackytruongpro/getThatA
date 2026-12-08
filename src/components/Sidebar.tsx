import { storageMode } from '../lib/repo';

export type View = 'dashboard' | 'study' | 'qrc-kit' | 'annales' | 'exam' | 'library';

const NAV: Array<{ id: View; label: string; hint: string }> = [
  { id: 'dashboard', label: 'Tableau de bord', hint: 'Progression' },
  { id: 'study', label: 'Réviser par thème', hint: 'Sessions courtes' },
  { id: 'qrc-kit', label: 'Kit QRC', hint: 'Méthode express 2 h' },
  { id: 'annales', label: 'Annales', hint: 'Sujets 2025 & 2026' },
  { id: 'exam', label: 'Examen blanc', hint: 'Option Finances publiques' },
  { id: 'library', label: 'Fiches', hint: 'Corrigés & méthode' },
];

export function Sidebar({
  view,
  onChange,
  onOpenStorage,
  questionCount,
}: {
  view: View;
  onChange: (view: View) => void;
  onOpenStorage: () => void;
  questionCount: number;
}) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          A
        </span>
        <div>
          <p className="wordmark">
            getThat<span>A</span>
          </p>
          <p className="brand-sub">Inspecteur DGFiP · externe</p>
        </div>
      </div>

      <nav className="nav" aria-label="Navigation principale">
        {NAV.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={view === item.id ? 'nav-item is-active' : 'nav-item'}
            aria-current={view === item.id ? 'page' : undefined}
            onClick={() => onChange(item.id)}
          >
            <span className="nav-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="nav-labels">
              <span className="nav-label">{item.label}</span>
              <span className="nav-hint">{item.hint}</span>
            </span>
          </button>
        ))}
      </nav>

      <div className="sidebar-foot">
        <p className="storage-line">
          <span className={storageMode === 'supabase' ? 'dot dot--remote' : 'dot dot--local'} />
          {storageMode === 'supabase' ? 'Supabase connecté' : 'Stockage local'}
        </p>
        <button type="button" className="link-button" onClick={onOpenStorage}>
          Stockage & connexion
        </button>
        <p className="tiny">
          {questionCount} fiche{questionCount > 1 ? 's' : ''} · option Finances publiques
        </p>
      </div>
    </aside>
  );
}
