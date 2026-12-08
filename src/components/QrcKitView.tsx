import { useMemo } from 'react';
import { kitSelection, type KitQrcMode } from '../data/qrc-kit';
import type { Question } from '../lib/types';

const PLAN = [
  {
    time: '0 → 20 min',
    title: 'La méthode',
    body: 'Ossature en quatre blocs, cinq familles de plans, syllogisme du cas pratique. À réciter, pas à lire.',
  },
  {
    time: '20 → 70 min',
    title: 'Les fondamentaux',
    body: 'Chiffres 2025-2026, principes budgétaires, LOLF, cycle budgétaire, dette, règles européennes.',
  },
  {
    time: '70 → 110 min',
    title: 'Les QRC types',
    body: 'Deux réponses rédigées en quinze minutes chacune, puis comparaison avec le corrigé et auto-notation.',
  },
  {
    time: '110 → 120 min',
    title: 'Le filet de sécurité',
    body: 'Cinq chiffres, trois textes, trois distinctions. À savoir par cœur pour ne jamais laisser une copie vide.',
  },
];

const STRUCTURE = [
  {
    title: 'Accroche et définition',
    body: 'Deux lignes. Le contexte, puis la définition exacte avec son support juridique.',
  },
  {
    title: 'Cadre et acteurs',
    body: 'Qui décide, selon quelle procédure, dans quel texte : Constitution, LOLF, CGCT, CGI, droit de l’UE.',
  },
  {
    title: 'Mécanisme',
    body: 'Deux ou trois idées numérotées, chacune suivie de sa mise en œuvre concrète.',
  },
  {
    title: 'Portée, limites et réponse',
    body: 'Un bilan qui reprend les termes de l’énoncé, et une position si la question le demande.',
  },
];

const VERBES = [
  { verbe: 'Définir', plan: 'Définition → caractères → effets → exceptions' },
  { verbe: 'Expliquer', plan: 'Point de départ → étapes → acteurs → résultat' },
  { verbe: 'Comparer', plan: 'Critères communs → différences → complémentarité' },
  { verbe: 'Calculer', plan: 'Faits → règle → application chiffrée → conclusion' },
  { verbe: 'Apprécier', plan: 'Thèse → antithèse → position assumée' },
];

const CONFUSIONS = [
  'Déficit (flux annuel) ≠ dette (stock)',
  'Solde global ≠ solde primaire (avant intérêts)',
  'Ordonnateur (décide) ≠ comptable (paie et contrôle)',
  'Équilibre arithmétique ≠ équilibre réel (art. L. 1612-4 CGCT)',
  'LOLF (autorisation et performance) ≠ GBCP (gestion et comptabilités)',
];

export function QrcKitView({
  questions,
  onStart,
}: {
  questions: Question[];
  onStart: (mode: KitQrcMode) => void;
}) {
  const modes: Array<{ mode: KitQrcMode; title: string; note: string }> = [
    {
      mode: 'all',
      title: 'Tout le kit',
      note: 'Méthode, fondamentaux, thématiques et QRC corrigées, dans un seul parcours.',
    },
    {
      mode: 'methode',
      title: 'La méthode',
      note: 'Structure, plans types, cas pratique, gestion du temps, erreurs à éviter.',
    },
    {
      mode: 'fondamentaux',
      title: 'Les fondamentaux',
      note: 'Chiffres clés, principes, LOLF, cycle budgétaire, dette, Union européenne.',
    },
    {
      mode: 'thematiques',
      title: 'Les thématiques',
      note: 'Collectivités, sécurité sociale, comptabilité, contrôle, fiscalité, budget de l’UE.',
    },
    {
      mode: 'sujets',
      title: 'Les QRC types',
      note: 'Dix sujets tombables entièrement corrigés, à rédiger en conditions réelles.',
    },
  ];

  const groups = useMemo(() => {
    const map = new Map<string, Question[]>();
    for (const question of questions) {
      const list = map.get(question.theme) ?? [];
      list.push(question);
      map.set(question.theme, list);
    }
    return Array.from(map.entries());
  }, [questions]);

  return (
    <div className="view">
      <header className="view-head">
        <span className="overline">Révision express · 2 heures</span>
        <h1>Kit QRC — tout le programme</h1>
        <p className="lede">
          De quoi affronter n’importe quelle question à réponse courte de finances publiques :
          la méthode exacte attendue par le jury, les connaissances minimales à restituer, et
          dix sujets types entièrement corrigés. Chaque fiche se révise comme à l’épreuve :
          on rédige, puis on compare.
        </p>
      </header>

      <section className="kit-plan" aria-label="Plan des deux heures">
        {PLAN.map((step) => (
          <article key={step.time} className="kit-step">
            <span className="kit-step-time">{step.time}</span>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
          </article>
        ))}
      </section>

      <section className="annales-actions" aria-label="Lancer une révision du kit">
        {modes.map((item) => {
          const total = kitSelection(questions, item.mode).length;
          return (
            <button
              key={item.mode}
              type="button"
              className="annales-card"
              onClick={() => onStart(item.mode)}
            >
              <span className="annales-count">{total}</span>
              <span className="annales-title">{item.title}</span>
              <span className="annales-note">{item.note}</span>
              <span className="annales-cta">Réviser →</span>
            </button>
          );
        })}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>L’ossature d’une réponse en 20 lignes</h2>
          <span className="meta">à réutiliser sur tous les sujets</span>
        </div>
        <ol className="kit-template">
          {STRUCTURE.map((block) => (
            <li key={block.title} className="kit-block">
              <strong>{block.title}</strong>
              <span>{block.body}</span>
            </li>
          ))}
        </ol>

        <div className="kit-verbs">
          {VERBES.map((item) => (
            <div key={item.verbe} className="kit-verb">
              <span className="tag">{item.verbe}</span>
              <span>{item.plan}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel panel--quiet">
        <span className="overline">À ne jamais confondre</span>
        <ul className="kit-confusions">
          {CONFUSIONS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="tiny">
          Le rapport du jury 2026 est explicite : la méthodologie des QRC n’est pas maîtrisée par
          une majorité de candidats, et les cas pratiques ne sont pas traités par le syllogisme
          « faits, droit, application du droit aux faits ». C’est le premier gisement de points.
        </p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Toutes les fiches du kit</h2>
          <span className="meta">{questions.length} fiches</span>
        </div>
        {groups.map(([theme, list]) => (
          <div key={theme} className="annales-group">
            <h3>{theme}</h3>
            <ul className="annales-list">
              {list.map((question) => (
                <li key={question.id} className="annales-row">
                  <span className="annales-num">
                    {question.id.replace('kit-qrc-', '').toUpperCase()}
                  </span>
                  <p>{question.statement}</p>
                  <span className="meta">{question.bareme} pts</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <p className="tiny">
        Les corrigés, chiffres et exemples sont proposés par l’application pour la révision ; ils
        ne constituent pas un corrigé du jury. Les données 2025 sont définitives (Insee, mars 2026),
        les prévisions 2026 sont celles du Gouvernement et peuvent évoluer.
      </p>
    </div>
  );
}
