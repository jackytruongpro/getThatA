import { useCallback, useEffect, useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ExamView } from './components/ExamView';
import { Library } from './components/Library';
import { Sidebar, type View } from './components/Sidebar';
import { StudyView } from './components/StudyView';
import { StorageDialog } from './components/ui';
import { listQuestions, listSessions } from './lib/repo';
import type { Question, Session } from './lib/types';

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [storageOpen, setStorageOpen] = useState(false);
  const [studyTheme, setStudyTheme] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [nextQuestions, nextSessions] = await Promise.all([listQuestions(), listSessions()]);
      setQuestions(nextQuestions);
      setSessions(nextSessions);
      setError(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Erreur de chargement des données.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  function navigate(next: View) {
    if (next === 'study') setStudyTheme(null);
    setView(next);
  }

  return (
    <div className="shell">
      <Sidebar
        view={view}
        onChange={navigate}
        onOpenStorage={() => setStorageOpen(true)}
        questionCount={questions.length}
      />

      <main className="main">
        {error ? (
          <div className="banner" role="alert">
            <strong>Accès aux données impossible</strong>
            <p>{error}</p>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => {
                setLoading(true);
                void load();
              }}
            >
              Réessayer
            </button>
          </div>
        ) : null}

        {loading ? (
          <div className="loading">
            <span className="overline">getThatA</span>
            <p>Chargement des fiches…</p>
          </div>
        ) : (
          <>
            {view === 'dashboard' ? (
              <Dashboard
                questions={questions}
                sessions={sessions}
                onStudy={(theme) => {
                  setStudyTheme(theme);
                  setView('study');
                }}
                onOpenStorage={() => setStorageOpen(true)}
              />
            ) : null}

            {view === 'study' ? (
              <StudyView
                key={`study-${studyTheme ?? 'all'}`}
                questions={questions}
                presetTheme={studyTheme}
                onSaved={load}
                onGoDashboard={() => setView('dashboard')}
              />
            ) : null}

            {view === 'exam' ? (
              <ExamView
                questions={questions}
                onSaved={load}
                onGoDashboard={() => setView('dashboard')}
              />
            ) : null}

            {view === 'library' ? <Library questions={questions} onChanged={load} /> : null}
          </>
        )}
      </main>

      {storageOpen ? <StorageDialog onClose={() => setStorageOpen(false)} /> : null}
    </div>
  );
}
