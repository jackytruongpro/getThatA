import { useMemo } from 'react';
import { TYPE_LABELS } from '../lib/constants';
import type { AnnalesMode, AnnalesYear, Question } from '../lib/types';

export function AnnalesView({
  questions,
  year,
  counts,
  onYearChange,
  onStart,
}: {
  questions: Question[];
  year: AnnalesYear;
  counts: Record<AnnalesYear, number>;
  onYearChange: (year: AnnalesYear) => void;
  onStart: (mode: AnnalesMode) => void;
}) {
  const qcm = questions.filter((question) => question.type === 'qcm');
  const qrc = questions.filter((question) => question.type === 'qrc');

  const groups = useMemo(() => {
    const map = new Map<string, Question[]>();
    for (const question of qcm) {
      const list = map.get(question.theme) ?? [];
      list.push(question);
      map.set(question.theme, list);
    }
    return Array.from(map.entries());
  }, [qcm]);

  const isZeroSubject = year === '2025';

  return (
    <div className="view">
      <header className="view-head">
        <span className="overline">Sujets officiels · épreuve 2</span>
        <h1>Annales — épreuve 2</h1>
        <p className="lede">
          Les sujets officiels de l’épreuve écrite d’admissibilité n° 2, option Finances
          publiques : {counts['2026']} fiches pour la session 2026 et {counts['2025']} pour le
          sujet 2025, avec corrigé, explication de méthode et mise en situation concrète. Ces
          fiches ne se mélangent pas aux révisions ordinaires.
        </p>
      </header>

      <div className="chips source-chips" role="group" aria-label="Choisir l’année du sujet">
        <button
          type="button"
          className={year === '2026' ? 'chip is-active' : 'chip'}
          onClick={() => onYearChange('2026')}
        >
          Sujet 2026
          <span className="chip-count">{counts['2026']}</span>
        </button>
        <button
          type="button"
          className={year === '2025' ? 'chip is-active' : 'chip'}
          onClick={() => onYearChange('2025')}
        >
          Sujet 2025
          <span className="chip-count">{counts['2025']}</span>
        </button>
      </div>

      <section className="annales-actions" aria-label="Lancer une révision des annales">
        <button type="button" className="annales-card" onClick={() => onStart('qcm')}>
          <span className="annales-count">{qcm.length}</span>
          <span className="annales-title">Réviser le QCM</span>
          <span className="annales-note">
            Environnement administratif et financier, Union européenne, culture numérique,
            raisonnement logique, anglais.
          </span>
          <span className="annales-cta">Commencer le QCM →</span>
        </button>

        <button type="button" className="annales-card" onClick={() => onStart('qrc')}>
          <span className="annales-count">{qrc.length}</span>
          <span className="annales-title">Réviser les QRC</span>
          <span className="annales-note">
            {isZeroSubject
              ? 'Annualité, emprunt des collectivités, missions de la Cour des comptes, calendrier budgétaire local.'
              : 'Équilibre réel, FCTVA, critères de Maastricht, responsabilité des gestionnaires publics.'}
          </span>
          <span className="annales-cta">Commencer les QRC →</span>
        </button>

        <button type="button" className="annales-card" onClick={() => onStart('all')}>
          <span className="annales-count">{questions.length}</span>
          <span className="annales-title">Tout le sujet</span>
          <span className="annales-note">
            L’épreuve complète, dans l’ordre du sujet : le QCM puis les quatre questions à
            réponses courtes.
          </span>
          <span className="annales-cta">Réviser tout le sujet →</span>
        </button>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Questions du QCM</h2>
          <span className="meta">{qcm.length} questions · 1 point</span>
        </div>

        {groups.map(([theme, list]) => (
          <div key={theme} className="annales-group">
            <h3>{theme}</h3>
            <ul className="annales-list">
              {list.map((question) => {
                const number = question.statement.match(/Q\s*(\d+)/)?.[1] ?? '';
                return (
                  <li key={question.id} className="annales-row">
                    <span className="annales-num">{number.padStart(2, '0')}</span>
                    <p>{question.statement.split('\n')[0].replace(/^Q\s*\d+\s*—\s*/, '')}</p>
                    <span className="meta">{TYPE_LABELS[question.type]}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <section className="panel panel--quiet">
        <span className="overline">Questions à réponses courtes</span>
        <ul className="annales-list">
          {qrc.map((question, index) => (
            <li key={question.id} className="annales-row">
              <span className="annales-num">{String(index + 1).padStart(2, '0')}</span>
              <p>{question.statement.split('\n')[0]}</p>
              <span className="meta">{question.bareme} pts</span>
            </li>
          ))}
        </ul>
      </section>

      <p className="tiny">
        {isZeroSubject
          ? 'Sujet 2025 de l’épreuve écrite n° 2 publié par la DGFiP (sujet zéro du nouveau format). Les figures des questions 31, 33 et 39 sont extraites du sujet officiel. '
          : 'Sujet officiel de l’épreuve écrite n° 2, session 2026 (2 h 30, coefficient 3). '}
        Les corrigés et les exemples sont proposés par l’application : ils ne constituent pas un
        corrigé du jury.
      </p>
    </div>
  );
}
