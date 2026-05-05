import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import type { Lang } from '../../i18n/translations';
import './NomenclatureStyles.css';

// ---------- types ----------

interface NomenclatureExample {
  smiles: string;
  iupac_en: string;
  iupac_de: string;
  common_en?: string;
  common_de?: string;
  category: string;
  difficulty: string;
}

interface NomenclatureRuleGroup {
  suffix_en: string;
  suffix_de: string;
  rules_en: string[];
  rules_de: string[];
  prefixes: Record<string, string>;
}

interface PriorityEntry {
  group_en: string;
  group_de: string;
  suffix_en: string;
  suffix_de: string;
}

interface QuizQuestionNameFromStructure {
  mode: 'name_from_structure';
  smiles: string;
  answer_iupac_en: string;
  answer_iupac_de: string;
  common_en: string;
  common_de: string;
  category: string;
  difficulty: string;
}

interface QuizOptionItem {
  smiles: string;
  iupac_en: string;
  iupac_de: string;
}

interface QuizQuestionStructureFromName {
  mode: 'structure_from_name';
  question_iupac_en: string;
  question_iupac_de: string;
  options: QuizOptionItem[];
  correct_index: number;
  category: string;
  difficulty: string;
  common_en: string;
  common_de: string;
}

type QuizQuestion = QuizQuestionNameFromStructure | QuizQuestionStructureFromName;

// ---------- helpers ----------

const API_BASE = `http://${window.location.hostname}:8000/api`;

const CATEGORIES = [
  'all', 'alkane', 'alkene', 'alkyne', 'alcohol', 'aldehyde', 'ketone',
  'carboxylic_acid', 'ester', 'ether', 'amine', 'amide', 'nitrile', 'halide', 'aromatic',
];

const DIFFICULTIES = ['all', 'beginner', 'intermediate', 'advanced'];

function categoryLabel(cat: string, lang: Lang): string {
  const labels: Record<string, Record<string, string>> = {
    all: { en: 'All', de: 'Alle' },
    alkane: { en: 'Alkanes', de: 'Alkane' },
    alkene: { en: 'Alkenes', de: 'Alkene' },
    alkyne: { en: 'Alkynes', de: 'Alkine' },
    alcohol: { en: 'Alcohols', de: 'Alkohole' },
    aldehyde: { en: 'Aldehydes', de: 'Aldehyde' },
    ketone: { en: 'Ketones', de: 'Ketone' },
    carboxylic_acid: { en: 'Carboxylic Acids', de: 'Carbonsaeuren' },
    ester: { en: 'Esters', de: 'Ester' },
    ether: { en: 'Ethers', de: 'Ether' },
    amine: { en: 'Amines', de: 'Amine' },
    amide: { en: 'Amides', de: 'Amide' },
    nitrile: { en: 'Nitriles', de: 'Nitrile' },
    halide: { en: 'Halides', de: 'Halogenide' },
    aromatic: { en: 'Aromatics', de: 'Aromaten' },
  };
  return labels[cat]?.[lang] ?? cat;
}

function difficultyLabel(d: string, lang: Lang): string {
  const labels: Record<string, Record<string, string>> = {
    all: { en: 'All', de: 'Alle' },
    beginner: { en: 'Beginner', de: 'Anfaenger' },
    intermediate: { en: 'Intermediate', de: 'Mittel' },
    advanced: { en: 'Advanced', de: 'Fortgeschritten' },
  };
  return labels[d]?.[lang] ?? d;
}

function ruleGroupDisplayName(key: string, lang: Lang): string {
  return categoryLabel(key, lang);
}

// SVG fetcher via the existing molecule SVG endpoint
function useSvgCache() {
  const cache = useRef<Record<string, string>>({});
  const [, setTick] = useState(0);

  const getSvg = useCallback((smiles: string, width = 250, height = 150) => {
    const cacheKey = `${smiles}|${width}|${height}`;
    if (cache.current[cacheKey]) return cache.current[cacheKey];

    // kick off fetch
    fetch(`${API_BASE}/molecules/svg`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ smiles, width, height }),
    })
      .then((r) => r.text())
      .then((svg) => {
        cache.current[cacheKey] = svg;
        setTick((t) => t + 1);
      })
      .catch(() => {});

    return null; // loading
  }, []);

  return getSvg;
}

function SvgImage({ smiles, width = 250, height = 150, getSvg }: {
  smiles: string; width?: number; height?: number;
  getSvg: (s: string, w?: number, h?: number) => string | null;
}) {
  const svg = getSvg(smiles, width, height);
  if (!svg) return <div style={{ color: '#999', fontSize: '0.8rem' }}>Loading...</div>;
  return <img src={`data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`} alt={smiles} />;
}

// ---------- Tab 1: Reference ----------

function ReferenceTab({ lang }: { lang: Lang }) {
  const [examples, setExamples] = useState<NomenclatureExample[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const getSvg = useSvgCache();

  useEffect(() => {
    fetch(`${API_BASE}/nomenclature/examples`)
      .then((r) => r.json())
      .then((d) => { setExamples(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = examples;
    if (category !== 'all') list = list.filter((e) => e.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((e) =>
        e.iupac_en.toLowerCase().includes(q) ||
        e.iupac_de.toLowerCase().includes(q) ||
        (e.common_en || '').toLowerCase().includes(q) ||
        (e.common_de || '').toLowerCase().includes(q) ||
        e.smiles.toLowerCase().includes(q)
      );
    }
    return list;
  }, [examples, category, search]);

  if (loading) return <div className="nom-loading">{td('pt.loading', lang)}</div>;

  return (
    <div>
      <div className="nom-category-filters">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`nom-chip${category === c ? ' active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {categoryLabel(c, lang)}
          </button>
        ))}
      </div>
      <div className="nom-search-box">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={lang === 'de' ? 'Nach Name oder SMILES suchen...' : 'Search by name or SMILES...'}
        />
      </div>
      {filtered.length === 0 ? (
        <div className="nom-empty">{lang === 'de' ? 'Keine Ergebnisse.' : 'No results.'}</div>
      ) : (
        <div className="nom-grid">
          {filtered.map((ex, i) => (
            <div className="nom-card" key={`${ex.smiles}-${i}`}>
              <div className="nom-card-svg">
                <SvgImage smiles={ex.smiles} getSvg={getSvg} />
              </div>
              <div className="nom-card-name">
                {lang === 'de' ? ex.iupac_de : ex.iupac_en}
              </div>
              {(lang === 'de' ? ex.common_de : ex.common_en) && (
                <div className="nom-card-common">
                  {lang === 'de' ? ex.common_de : ex.common_en}
                </div>
              )}
              <div className="nom-card-meta">
                <span className="nom-badge category-badge">{categoryLabel(ex.category, lang)}</span>
                <span className={`nom-badge ${ex.difficulty}`}>{difficultyLabel(ex.difficulty, lang)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Tab 2: Rules ----------

function RulesTab({ lang }: { lang: Lang }) {
  const [rules, setRules] = useState<Record<string, NomenclatureRuleGroup> | null>(null);
  const [priority, setPriority] = useState<PriorityEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/nomenclature/rules`)
      .then((r) => r.json())
      .then((d) => {
        setRules(d.rules);
        setPriority(d.priority_order);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="nom-loading">{td('pt.loading', lang)}</div>;
  if (!rules) return <div className="nom-empty">Error loading rules.</div>;

  const ruleKeys = Object.keys(rules);

  return (
    <div className="nom-rules-section">
      {/* Priority table */}
      <div className="nom-rule-group">
        <h3>{lang === 'de' ? 'Prioritaetsreihenfolge der funktionellen Gruppen' : 'Functional Group Priority Order'}</h3>
        <table className="nom-priority-table">
          <thead>
            <tr>
              <th>#</th>
              <th>{lang === 'de' ? 'Funktionelle Gruppe' : 'Functional Group'}</th>
              <th>{lang === 'de' ? 'Suffix' : 'Suffix'}</th>
            </tr>
          </thead>
          <tbody>
            {priority.map((p, i) => (
              <tr key={i}>
                <td className="nom-priority-num">{i + 1}</td>
                <td>{lang === 'de' ? p.group_de : p.group_en}</td>
                <td>{lang === 'de' ? p.suffix_de : p.suffix_en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Per-category rules */}
      {ruleKeys.map((key) => {
        const r = rules[key];
        const rulesList = lang === 'de' ? r.rules_de : r.rules_en;
        const suffix = lang === 'de' ? r.suffix_de : r.suffix_en;
        const prefixes = r.prefixes;
        return (
          <div className="nom-rule-group" key={key}>
            <h3>
              {ruleGroupDisplayName(key, lang)}
              <span className="nom-rule-suffix">{suffix}</span>
            </h3>
            <ol>
              {rulesList.map((rule, i) => (
                <li key={i}>{rule}</li>
              ))}
            </ol>
            {Object.keys(prefixes).length > 0 && (
              <div className="nom-prefix-table">
                {Object.entries(prefixes).map(([k, v]) => (
                  <div className="nom-prefix-cell" key={k}>
                    {k}: <span>{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---------- Tab 3: Practice ----------

function PracticeTab({ lang }: { lang: Lang }) {
  const [quizMode, setQuizMode] = useState<'name_from_structure' | 'structure_from_name'>('name_from_structure');
  const [category, setCategory] = useState('random');
  const [difficulty, setDifficulty] = useState('all');
  const [count, setCount] = useState(5);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizActive, setQuizActive] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [loading, setLoading] = useState(false);
  const getSvg = useSvgCache();

  const startQuiz = () => {
    setLoading(true);
    const params = new URLSearchParams();
    params.set('mode', quizMode);
    params.set('count', String(count));
    if (category !== 'random') params.set('category', category);
    if (difficulty !== 'all') params.set('difficulty', difficulty);

    fetch(`${API_BASE}/nomenclature/quiz?${params}`)
      .then((r) => r.json())
      .then((data: QuizQuestion[]) => {
        if (data.length === 0) {
          alert(lang === 'de' ? 'Keine Fragen fuer diese Auswahl.' : 'No questions for this selection.');
          setLoading(false);
          return;
        }
        setQuestions(data);
        setCurrentIdx(0);
        setScore(0);
        setSubmitted(false);
        setIsCorrect(false);
        setUserAnswer('');
        setSelectedOption(null);
        setQuizActive(true);
        setQuizFinished(false);
        setLoading(false);
      })
      .catch(() => { setLoading(false); });
  };

  const handleSubmitText = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted || !userAnswer.trim()) return;
    const q = questions[currentIdx] as QuizQuestionNameFromStructure;
    const correctEn = q.answer_iupac_en.toLowerCase().trim();
    const correctDe = q.answer_iupac_de.toLowerCase().trim();
    const answer = userAnswer.toLowerCase().trim();
    const correct = answer === correctEn || answer === correctDe;
    setIsCorrect(correct);
    if (correct) setScore((s) => s + 1);
    setSubmitted(true);
  };

  const handleOptionClick = (idx: number) => {
    if (submitted) return;
    setSelectedOption(idx);
    const q = questions[currentIdx] as QuizQuestionStructureFromName;
    const correct = idx === q.correct_index;
    setIsCorrect(correct);
    if (correct) setScore((s) => s + 1);
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setQuizFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSubmitted(false);
      setIsCorrect(false);
      setUserAnswer('');
      setSelectedOption(null);
    }
  };

  const resetQuiz = () => {
    setQuizActive(false);
    setQuizFinished(false);
    setQuestions([]);
    setCurrentIdx(0);
    setScore(0);
  };

  // Quiz finished screen
  if (quizFinished) {
    const pct = Math.round((score / questions.length) * 100);
    let message = lang === 'de' ? 'Weiter ueben!' : 'Keep practicing!';
    if (pct >= 90) message = lang === 'de' ? 'Ausgezeichnet!' : 'Excellent!';
    else if (pct >= 70) message = lang === 'de' ? 'Gut gemacht!' : 'Good job!';
    else if (pct >= 50) message = lang === 'de' ? 'Nicht schlecht!' : 'Not bad!';

    return (
      <div className="nom-quiz-area">
        <div className="nom-quiz-complete">
          <h2>{lang === 'de' ? 'Quiz abgeschlossen!' : 'Quiz Complete!'}</h2>
          <div className="nom-final-score">{score} / {questions.length}</div>
          <div className="nom-final-message">{message}</div>
          <button className="nom-start-btn" onClick={resetQuiz}>
            {lang === 'de' ? 'Nochmal' : 'Try Again'}
          </button>
        </div>
      </div>
    );
  }

  // Quiz active
  if (quizActive && questions.length > 0) {
    const q = questions[currentIdx];

    return (
      <div className="nom-quiz-area">
        <div className="nom-quiz-progress">
          <span>{lang === 'de' ? 'Frage' : 'Question'} {currentIdx + 1} / {questions.length}</span>
          <span className="nom-quiz-score">{lang === 'de' ? 'Punkte' : 'Score'}: {score}</span>
        </div>

        {q.mode === 'name_from_structure' ? (
          <>
            <div className="nom-quiz-structure">
              <SvgImage smiles={(q as QuizQuestionNameFromStructure).smiles} width={320} height={200} getSvg={getSvg} />
            </div>
            <div className="nom-quiz-prompt">
              {lang === 'de' ? 'Wie lautet der IUPAC-Name?' : 'What is the IUPAC name?'}
            </div>
            <form className="nom-answer-form" onSubmit={handleSubmitText}>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={submitted}
                placeholder={lang === 'de' ? 'IUPAC-Name eingeben...' : 'Type IUPAC name...'}
                autoFocus
              />
              {!submitted && (
                <button type="submit" className="nom-submit-btn">
                  {lang === 'de' ? 'Pruefen' : 'Check'}
                </button>
              )}
            </form>
            {submitted && (
              <>
                <div className={`nom-feedback ${isCorrect ? 'correct' : 'wrong'}`}>
                  {isCorrect
                    ? (lang === 'de' ? 'Richtig!' : 'Correct!')
                    : (lang === 'de' ? 'Falsch!' : 'Wrong!')}
                  {!isCorrect && (
                    <span className="correct-answer">
                      {lang === 'de'
                        ? (q as QuizQuestionNameFromStructure).answer_iupac_de
                        : (q as QuizQuestionNameFromStructure).answer_iupac_en}
                      {(lang === 'de' ? (q as QuizQuestionNameFromStructure).common_de : (q as QuizQuestionNameFromStructure).common_en) && (
                        <> ({lang === 'de' ? (q as QuizQuestionNameFromStructure).common_de : (q as QuizQuestionNameFromStructure).common_en})</>
                      )}
                    </span>
                  )}
                </div>
                <button className="nom-next-btn" onClick={handleNext}>
                  {currentIdx + 1 >= questions.length
                    ? (lang === 'de' ? 'Ergebnis' : 'Results')
                    : (lang === 'de' ? 'Weiter' : 'Next')}
                </button>
              </>
            )}
          </>
        ) : (
          <>
            <div className="nom-quiz-prompt">
              {lang === 'de' ? 'Welche Struktur gehoert zu:' : 'Which structure belongs to:'}
              <br />
              <strong>
                {lang === 'de'
                  ? (q as QuizQuestionStructureFromName).question_iupac_de
                  : (q as QuizQuestionStructureFromName).question_iupac_en}
              </strong>
            </div>
            <div className="nom-options-grid">
              {(q as QuizQuestionStructureFromName).options.map((opt, idx) => {
                let cls = 'nom-option-card';
                if (submitted) {
                  cls += ' disabled';
                  if (idx === (q as QuizQuestionStructureFromName).correct_index) cls += ' correct';
                  else if (idx === selectedOption && !isCorrect) cls += ' wrong';
                } else if (idx === selectedOption) {
                  cls += ' selected';
                }
                return (
                  <div key={idx} className={cls} onClick={() => handleOptionClick(idx)}>
                    <div className="nom-option-svg">
                      <SvgImage smiles={opt.smiles} width={200} height={120} getSvg={getSvg} />
                    </div>
                  </div>
                );
              })}
            </div>
            {submitted && (
              <>
                <div className={`nom-feedback ${isCorrect ? 'correct' : 'wrong'}`}>
                  {isCorrect
                    ? (lang === 'de' ? 'Richtig!' : 'Correct!')
                    : (lang === 'de' ? 'Falsch!' : 'Wrong!')}
                </div>
                <button className="nom-next-btn" onClick={handleNext}>
                  {currentIdx + 1 >= questions.length
                    ? (lang === 'de' ? 'Ergebnis' : 'Results')
                    : (lang === 'de' ? 'Weiter' : 'Next')}
                </button>
              </>
            )}
          </>
        )}
      </div>
    );
  }

  // Setup screen
  return (
    <div className="nom-quiz-setup">
      <h3>{lang === 'de' ? 'Quiz-Einstellungen' : 'Quiz Settings'}</h3>

      <div className="nom-mode-toggle">
        <button
          className={`nom-mode-btn${quizMode === 'name_from_structure' ? ' active' : ''}`}
          onClick={() => setQuizMode('name_from_structure')}
        >
          {lang === 'de' ? 'Struktur -> Name' : 'Structure -> Name'}
        </button>
        <button
          className={`nom-mode-btn${quizMode === 'structure_from_name' ? ' active' : ''}`}
          onClick={() => setQuizMode('structure_from_name')}
        >
          {lang === 'de' ? 'Name -> Struktur' : 'Name -> Structure'}
        </button>
      </div>

      <div className="nom-quiz-row">
        <div className="nom-quiz-field">
          <label>{lang === 'de' ? 'Kategorie' : 'Category'}</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="random">{lang === 'de' ? 'Zufall (alle)' : 'Random (all)'}</option>
            {CATEGORIES.filter((c) => c !== 'all').map((c) => (
              <option key={c} value={c}>{categoryLabel(c, lang)}</option>
            ))}
          </select>
        </div>
        <div className="nom-quiz-field">
          <label>{lang === 'de' ? 'Schwierigkeit' : 'Difficulty'}</label>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{difficultyLabel(d, lang)}</option>
            ))}
          </select>
        </div>
        <div className="nom-quiz-field">
          <label>{lang === 'de' ? 'Anzahl Fragen' : 'Questions'}</label>
          <input
            type="number"
            min={1}
            max={20}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(20, Number(e.target.value))))}
          />
        </div>
      </div>

      <button className="nom-start-btn" onClick={startQuiz} disabled={loading}>
        {loading
          ? (lang === 'de' ? 'Laden...' : 'Loading...')
          : (lang === 'de' ? 'Quiz starten' : 'Start Quiz')}
      </button>
    </div>
  );
}

// ---------- Main page ----------

type TabId = 'reference' | 'rules' | 'practice';

export default function NomenclaturePage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<TabId>('reference');

  const tabs: { id: TabId; label_en: string; label_de: string }[] = [
    { id: 'reference', label_en: 'Reference', label_de: 'Nachschlagen' },
    { id: 'rules', label_en: 'Rules', label_de: 'Regeln' },
    { id: 'practice', label_en: 'Practice', label_de: 'Ueben' },
  ];

  return (
    <div className="nomenclature-page">
      <h1>{lang === 'de' ? 'IUPAC-Nomenklatur' : 'IUPAC Nomenclature'}</h1>
      <p className="page-subtitle">
        {lang === 'de'
          ? 'Lerne die systematische Benennung organischer Verbindungen'
          : 'Learn the systematic naming of organic compounds'}
      </p>

      <div className="nom-tabs">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            className={`nom-tab-btn${tab === tb.id ? ' active' : ''}`}
            onClick={() => setTab(tb.id)}
          >
            {lang === 'de' ? tb.label_de : tb.label_en}
          </button>
        ))}
      </div>

      {tab === 'reference' && <ReferenceTab lang={lang} />}
      {tab === 'rules' && <RulesTab lang={lang} />}
      {tab === 'practice' && <PracticeTab lang={lang} />}
    </div>
  );
}
