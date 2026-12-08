import { useCallback, useEffect, useState } from 'react';
import { AnnalesView } from './components/AnnalesView';
import { Dashboard } from './components/Dashboard';
import { ExamView } from './components/ExamView';
import { Library } from './components/Library';
import { QrcKitView } from './components/QrcKitView';
import { Sidebar, type View } from './components/Sidebar';
import { StudyView } from './components/StudyView';
import { StorageDialog } from './components/ui';
import { ANNALES_2025_SOURCE } from './data/annales-2025';
import { ANNALES_2026_SOURCE } from './data/annales-2026';
import { KIT_QRC_SOURCE, kitSelection, type KitQrcMode } from './data/qrc-kit';
import { listQuestions, listSessions } from './lib/repo';
import type { AnnalesMode, AnnalesYear, Question, Session } from './lib/types';

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [storageOpen, setStorageOpen] = useState(false);
  const [studyTheme, setStudyTheme] = useState<string | null>(null);
  const [annalesMode, setAnnalesMode] = useState<AnnalesMode | null>(null);
  const [annalesYear, setAnnalesYear] = useState<AnnalesYear>('2026');
  const [kitMode, setKitMode] = useState<KitQrcMode | null>(null);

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
  }, [view, annalesMode, kitMode]);

  const standardQuestions = questions.filter(
    (question) =>
      question.source !== ANNALES_2026_SOURCE &&
      question.source !== ANNALES_2025_SOURCE &&
      question.source !== KIT_QRC_SOURCE,
  );
  const annalesQuestions = questions.filter(
    (question) =>
      question.source === ANNALES_2026_SOURCE || question.source === ANNALES_2025_SOURCE,
  );
  const annalesYearSource =
    annalesYear === '2025' ? ANNALES_2025_SOURCE : ANNALES_2026_SOURCE;
  const annalesYearQuestions = annalesQuestions.filter(
    (question) => question.source === annalesYearSource,
  );
  const annalesCounts: Record<AnnalesYear, number> = {
    '2025': annalesQuestions.filter((question) => question.source === ANNALES_2025_SOURCE)
      .length,
    '2026': annalesQuestions.filter((question) => question.source === ANNALES_2026_SOURCE)
      .length,
  };
  const kitQuestions = questions.filter((question) => question.source === KIT_QRC_SOURCE);

  const kitSelectionQuestions = kitMode ? kitSelection(kitQuestions, kitMode) : [];

  const annalesSelection =
    annalesMode === 'qcm'
      ? annalesYearQuestions.filter((question) => question.type === 'qcm')
      : annalesMode === 'qrc'
        ? annalesYearQuestions.filter((question) => question.type === 'qrc')
        : annalesYearQuestions;

  function navigate(next: View) {
    if (next === 'study') setStudyTheme(null);
    setAnnalesMode(null);
    setKitMode(null);
    setView(next);
  }

  function startAnnales(mode: AnnalesMode) {
    setAnnalesMode(mode);
    setView('annales');
  }

  function leaveAnnalesSession() {
    setAnnalesMode(null);
    setView('annales');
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
                questions={standardQuestions}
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
                questions={standardQuestions}
                presetTheme={studyTheme}
                onSaved={load}
                onGoDashboard={() => setView('dashboard')}
              />
            ) : null}

            {view === 'annales' && annalesMode ? (
              <StudyView
                key={`annales-${annalesYear}-${annalesMode}`}
                questions={annalesSelection}
                presetTheme={null}
                annalesMode={annalesMode}
                backLabel={`Retour aux annales ${annalesYear}`}
                onExit={leaveAnnalesSession}
                onSaved={load}
                onGoDashboard={leaveAnnalesSession}
              />
            ) : null}

            {view === 'annales' && !annalesMode ? (
              <AnnalesView
                questions={annalesYearQuestions}
                year={annalesYear}
                counts={annalesCounts}
                onYearChange={setAnnalesYear}
                onStart={startAnnales}
              />
            ) : null}

            {view === 'qrc-kit' && kitMode ? (
              <StudyView
                key={`kit-${kitMode}`}
                questions={kitSelectionQuestions}
                presetTheme={null}
                autoStart
                backLabel="Retour au kit QRC"
                onExit={() => setKitMode(null)}
                onSaved={load}
                onGoDashboard={() => setKitMode(null)}
              />
            ) : null}

            {view === 'qrc-kit' && !kitMode ? (
              <QrcKitView questions={kitQuestions} onStart={setKitMode} />
            ) : null}

            {view === 'exam' ? (
              <ExamView
                questions={standardQuestions}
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
