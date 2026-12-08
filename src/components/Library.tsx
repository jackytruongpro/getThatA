import { useMemo, useState, type FormEvent } from 'react';
import {
  EPREUVE_LABELS,
  QUESTION_TYPES,
  THEMES,
  TYPE_LABELS,
} from '../lib/constants';
import { formatScore } from '../lib/format';
import { createQuestion, deleteQuestion, updateQuestion } from '../lib/repo';
import type { Epreuve, Question, QuestionInput, QuestionType } from '../lib/types';

type Mode = 'list' | 'detail' | 'edit';

const EMPTY_DRAFT: QuestionInput = {
  epreuve: 'epreuve2',
  theme: 'Finances publiques',
  type: 'qrc',
  statement: '',
  expectedAnswer: '',
  explanation: '',
  example: '',
  bareme: 5,
};

export function Library({
  questions,
  onChanged,
}: {
  questions: Question[];
  onChanged: () => Promise<void>;
}) {
  const [mode, setMode] = useState<Mode>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editorId, setEditorId] = useState<string | null>(null);
  const [draft, setDraft] = useState<QuestionInput>(EMPTY_DRAFT);
  const [search, setSearch] = useState('');
  const [filterEpreuve, setFilterEpreuve] = useState<Epreuve | 'all'>('all');
  const [filterTheme, setFilterTheme] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<
    'all' | 'standard' | 'annales-2026' | 'annales-2025' | 'kit-qrc'
  >('all');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const themeOptions = useMemo(
    () => Array.from(new Set([...THEMES, ...questions.map((question) => question.theme)])),
    [questions],
  );

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return questions
      .filter((question) => {
        const matchesEpreuve = filterEpreuve === 'all' || question.epreuve === filterEpreuve;
        const matchesTheme = filterTheme === 'all' || question.theme === filterTheme;
        const matchesSource =
          filterSource === 'all' ||
          (filterSource === 'standard'
            ? question.source !== 'annales-2026' &&
              question.source !== 'annales-2025' &&
              question.source !== 'kit-qrc'
            : question.source === filterSource);
        const matchesSearch =
          needle === '' ||
          `${question.statement} ${question.theme} ${question.expectedAnswer} ${question.example ?? ''}`
            .toLowerCase()
            .includes(needle);
        return matchesEpreuve && matchesTheme && matchesSource && matchesSearch;
      })
      .sort(
        (a, b) =>
          a.theme.localeCompare(b.theme, 'fr') || a.statement.localeCompare(b.statement, 'fr'),
      );
  }, [questions, search, filterEpreuve, filterTheme, filterSource]);

  const selected = questions.find((question) => question.id === selectedId) ?? null;

  function openNew() {
    setEditorId(null);
    setDraft(EMPTY_DRAFT);
    setError(null);
    setNotice(null);
    setMode('edit');
    window.scrollTo({ top: 0 });
  }

  function openEdit(question: Question) {
    setEditorId(question.id);
    setDraft({
      epreuve: question.epreuve,
      theme: question.theme,
      type: question.type,
      statement: question.statement,
      expectedAnswer: question.expectedAnswer,
      explanation: question.explanation,
      example: question.example ?? '',
      source: question.source,
      image: question.image ?? '',
      bareme: question.bareme,
    });
    setError(null);
    setNotice(null);
    setMode('edit');
    window.scrollTo({ top: 0 });
  }

  function openDetail(question: Question) {
    setSelectedId(question.id);
    setNotice(null);
    setMode('detail');
    window.scrollTo({ top: 0 });
  }

  async function submit(event: FormEvent) {
    event.preventDefault();

    if (!draft.statement.trim() || !draft.expectedAnswer.trim() || !draft.theme.trim()) {
      setError('L’énoncé, le thème et la réponse attendue sont obligatoires.');
      return;
    }
    if (!Number.isFinite(draft.bareme) || draft.bareme <= 0) {
      setError('Le barème doit être un nombre strictement positif.');
      return;
    }

    setBusy(true);
    setError(null);

    try {
      const saved = editorId
        ? await updateQuestion(editorId, { ...draft, theme: draft.theme.trim() })
        : await createQuestion({ ...draft, theme: draft.theme.trim() });
      await onChanged();
      setSelectedId(saved.id);
      setNotice(editorId ? 'Fiche mise à jour.' : 'Fiche créée.');
      setMode('detail');
      window.scrollTo({ top: 0 });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Enregistrement impossible.');
    } finally {
      setBusy(false);
    }
  }

  async function remove(question: Question) {
    const confirmed = window.confirm(
      'Supprimer cette fiche ? Les sessions passées conserveront leurs réponses, mais le lien vers l’énoncé sera perdu.',
    );
    if (!confirmed) return;

    try {
      await deleteQuestion(question.id);
      await onChanged();
      setSelectedId(null);
      setNotice('Fiche supprimée.');
      setMode('list');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Suppression impossible.');
    }
  }

  /* --------------------------------- Édition -------------------------------- */

  if (mode === 'edit') {
    return (
      <div className="view">
        <button type="button" className="back-link" onClick={() => setMode(editorId ? 'detail' : 'list')}>
          ← Retour
        </button>

        <header className="view-head">
          <span className="overline">Fiche</span>
          <h1>{editorId ? 'Modifier la fiche' : 'Nouvelle fiche'}</h1>
          <p className="lede">
            L’énoncé, la réponse attendue et l’explication sont relus à chaque session : soignez la
            structure de la réponse et les repères juridiques.
          </p>
        </header>

        <form className="editor" onSubmit={submit}>
          <div className="field-grid">
            <label className="field">
              <span>Épreuve</span>
              <select
                value={draft.epreuve}
                onChange={(event) =>
                  setDraft({ ...draft, epreuve: event.target.value as Epreuve })
                }
              >
                <option value="epreuve2">Épreuve 2</option>
                <option value="epreuve1">Épreuve 1</option>
                <option value="entrainement">Entraînement</option>
              </select>
            </label>

            <label className="field">
              <span>Type d’exercice</span>
              <select
                value={draft.type}
                onChange={(event) =>
                  setDraft({ ...draft, type: event.target.value as QuestionType })
                }
              >
                {QUESTION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {TYPE_LABELS[type]}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Thème</span>
              <input
                list="theme-options"
                value={draft.theme}
                onChange={(event) => setDraft({ ...draft, theme: event.target.value })}
                placeholder="Finances publiques"
              />
              <datalist id="theme-options">
                {themeOptions.map((theme) => (
                  <option key={theme} value={theme} />
                ))}
              </datalist>
            </label>

            <label className="field">
              <span>Barème (points)</span>
              <input
                type="number"
                min={0.5}
                step={0.5}
                value={draft.bareme}
                onChange={(event) => setDraft({ ...draft, bareme: Number(event.target.value) })}
              />
            </label>
          </div>

          <label className="field">
            <span>Énoncé</span>
            <textarea
              rows={5}
              value={draft.statement}
              onChange={(event) => setDraft({ ...draft, statement: event.target.value })}
              placeholder="Énoncé de la question ou de l’exercice…"
            />
          </label>

          <label className="field">
            <span>Image (facultatif)</span>
            <input
              value={draft.image ?? ''}
              onChange={(event) => setDraft({ ...draft, image: event.target.value })}
              placeholder="/annales/q37-figures.png"
            />
          </label>

          <label className="field">
            <span>Réponse attendue</span>
            <textarea
              rows={12}
              value={draft.expectedAnswer}
              onChange={(event) => setDraft({ ...draft, expectedAnswer: event.target.value })}
              placeholder="Réponse modèle, structurée, dans la limite de longueur de l’épreuve…"
            />
          </label>

          <label className="field">
            <span>Exemple concret</span>
            <textarea
              rows={8}
              value={draft.example}
              onChange={(event) => setDraft({ ...draft, example: event.target.value })}
              placeholder="Une mise en situation réelle et chiffrée : une commune, une entreprise, un service, un usager…"
            />
          </label>

          <label className="field">
            <span>Explication pédagogique</span>
            <textarea
              rows={12}
              value={draft.explanation}
              onChange={(event) => setDraft({ ...draft, explanation: event.target.value })}
              placeholder="Méthode, notions clés, mécanismes, repères juridiques et financiers, pièges…"
            />
          </label>

          {error ? <p className="form-error">{error}</p> : null}

          <div className="form-actions">
            <button type="submit" className="btn btn--primary" disabled={busy}>
              {busy ? 'Enregistrement…' : 'Enregistrer'}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setMode(editorId ? 'detail' : 'list')}
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    );
  }

  /* --------------------------------- Détail --------------------------------- */

  if (mode === 'detail' && selected) {
    return (
      <div className="view">
        <button type="button" className="back-link" onClick={() => setMode('list')}>
          ← Toutes les fiches
        </button>

        {notice ? <p className="notice-inline">{notice}</p> : null}

        <header className="view-head">
          <span className="overline">
            {EPREUVE_LABELS[selected.epreuve]} · {selected.theme}
          </span>
          <h1 className="detail-title">{selected.statement}</h1>
          <p className="detail-meta">
            <span className="tag">{TYPE_LABELS[selected.type]}</span>
            <span>Barème {formatScore(selected.bareme)} points</span>
          </p>
        </header>

        {selected.image ? (
          <img className="question-figure" src={selected.image} alt="Figure du sujet" />
        ) : null}

        <section className="panel">
          <div className="panel-head">
            <h2>Réponse attendue</h2>
          </div>
          <p className="prose">{selected.expectedAnswer}</p>
        </section>

        {selected.example && selected.example.trim() ? (
          <section className="panel panel--example">
            <div className="panel-head">
              <h2>Un exemple concret</h2>
            </div>
            <p className="prose">{selected.example}</p>
          </section>
        ) : null}

        <section className="panel">
          <div className="panel-head">
            <h2>Comprendre & retenir</h2>
          </div>
          <p className="prose">
            {selected.explanation.trim() || 'Aucune explication pédagogique pour cette fiche.'}
          </p>
        </section>

        <div className="detail-actions">
          <button type="button" className="btn btn--primary" onClick={() => openEdit(selected)}>
            Modifier la fiche
          </button>
          <button type="button" className="btn btn--danger" onClick={() => void remove(selected)}>
            Supprimer
          </button>
        </div>
      </div>
    );
  }

  /* ---------------------------------- Liste --------------------------------- */

  return (
    <div className="view">
      <header className="view-head">
        <span className="overline">Bibliothèque</span>
        <h1>Fiches</h1>
        <p className="lede">
          Toutes les questions, leurs corrigés et les explications de méthode. Chaque fiche peut
          être relue, corrigée ou complétée.
        </p>
      </header>

      {notice ? <p className="notice-inline">{notice}</p> : null}

      <div className="toolbar">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher dans les énoncés et corrigés…"
          aria-label="Rechercher une fiche"
        />
        <select
          value={filterEpreuve}
          onChange={(event) => setFilterEpreuve(event.target.value as Epreuve | 'all')}
          aria-label="Filtrer par épreuve"
        >
          <option value="all">Toutes les épreuves</option>
          <option value="epreuve1">Épreuve 1</option>
          <option value="epreuve2">Épreuve 2</option>
          <option value="entrainement">Entraînement</option>
        </select>
        <select
          value={filterTheme}
          onChange={(event) => setFilterTheme(event.target.value)}
          aria-label="Filtrer par thème"
        >
          <option value="all">Tous les thèmes</option>
          {themeOptions.map((theme) => (
            <option key={theme} value={theme}>
              {theme}
            </option>
          ))}
        </select>
        <button type="button" className="btn btn--primary" onClick={openNew}>
          Nouvelle fiche
        </button>
      </div>

      <div className="chips source-chips" role="group" aria-label="Filtrer par origine">
        <button
          type="button"
          className={filterSource === 'all' ? 'chip is-active' : 'chip'}
          onClick={() => setFilterSource('all')}
        >
          Toutes les fiches
        </button>
        <button
          type="button"
          className={filterSource === 'standard' ? 'chip is-active' : 'chip'}
          onClick={() => setFilterSource('standard')}
        >
          Fiches de révision
        </button>
        <button
          type="button"
          className={filterSource === 'annales-2026' ? 'chip is-active' : 'chip'}
          onClick={() => setFilterSource('annales-2026')}
        >
          Annales 2026
        </button>
        <button
          type="button"
          className={filterSource === 'annales-2025' ? 'chip is-active' : 'chip'}
          onClick={() => setFilterSource('annales-2025')}
        >
          Annales 2025
        </button>
        <button
          type="button"
          className={filterSource === 'kit-qrc' ? 'chip is-active' : 'chip'}
          onClick={() => setFilterSource('kit-qrc')}
        >
          Kit QRC
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="empty-note">
          Aucune fiche ne correspond à ce filtre. Créez-en une ou élargissez la recherche.
        </p>
      ) : (
        <div className="fiche-list">
          {filtered.map((question) => (
            <article key={question.id} className="fiche">
              <div className="fiche-main">
                <div className="fiche-meta">
                  <span className="tag">{question.theme}</span>
                  <span className="meta">{TYPE_LABELS[question.type]}</span>
                  <span className="meta">{formatScore(question.bareme)} pts</span>
                </div>
                <h3 className="fiche-title">{question.statement}</h3>
              </div>
              <div className="fiche-tools">
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => openDetail(question)}
                >
                  Ouvrir
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
