import { useState, useEffect, useRef, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';

/* ─── Equation Pool ────────────────────────────────────────────── */

interface Equation {
  reactants: string[];
  products: string[];
  coefficients: number[];  // correct answer: [r1, r2, ..., p1, p2, ...]
}

const EQUATIONS: Equation[] = [
  { reactants: ['H\u2082', 'O\u2082'], products: ['H\u2082O'], coefficients: [2, 1, 2] },
  { reactants: ['N\u2082', 'H\u2082'], products: ['NH\u2083'], coefficients: [1, 3, 2] },
  { reactants: ['Fe', 'O\u2082'], products: ['Fe\u2082O\u2083'], coefficients: [4, 3, 2] },
  { reactants: ['CH\u2084', 'O\u2082'], products: ['CO\u2082', 'H\u2082O'], coefficients: [1, 2, 1, 2] },
  { reactants: ['Na', 'Cl\u2082'], products: ['NaCl'], coefficients: [2, 1, 2] },
  { reactants: ['Al', 'O\u2082'], products: ['Al\u2082O\u2083'], coefficients: [4, 3, 2] },
  { reactants: ['C\u2082H\u2086', 'O\u2082'], products: ['CO\u2082', 'H\u2082O'], coefficients: [2, 7, 4, 6] },
  { reactants: ['KClO\u2083'], products: ['KCl', 'O\u2082'], coefficients: [2, 2, 3] },
  { reactants: ['Ca', 'H\u2082O'], products: ['Ca(OH)\u2082', 'H\u2082'], coefficients: [1, 2, 1, 1] },
  { reactants: ['Mg', 'HCl'], products: ['MgCl\u2082', 'H\u2082'], coefficients: [1, 2, 1, 1] },
  { reactants: ['Zn', 'HCl'], products: ['ZnCl\u2082', 'H\u2082'], coefficients: [1, 2, 1, 1] },
  { reactants: ['NaOH', 'H\u2082SO\u2084'], products: ['Na\u2082SO\u2084', 'H\u2082O'], coefficients: [2, 1, 1, 2] },
  { reactants: ['Fe\u2082O\u2083', 'C'], products: ['Fe', 'CO\u2082'], coefficients: [2, 3, 4, 3] },
  { reactants: ['C\u2083H\u2088', 'O\u2082'], products: ['CO\u2082', 'H\u2082O'], coefficients: [1, 5, 3, 4] },
  { reactants: ['P\u2084', 'O\u2082'], products: ['P\u2084O\u2081\u2080'], coefficients: [1, 5, 1] },
  { reactants: ['SiO\u2082', 'C'], products: ['Si', 'CO\u2082'], coefficients: [1, 2, 1, 2] },
  { reactants: ['AgNO\u2083', 'NaCl'], products: ['AgCl', 'NaNO\u2083'], coefficients: [1, 1, 1, 1] },
  { reactants: ['CaCO\u2083'], products: ['CaO', 'CO\u2082'], coefficients: [1, 1, 1] },
  { reactants: ['BaCl\u2082', 'Na\u2082SO\u2084'], products: ['BaSO\u2084', 'NaCl'], coefficients: [1, 1, 1, 2] },
  { reactants: ['C\u2082H\u2082', 'O\u2082'], products: ['CO\u2082', 'H\u2082O'], coefficients: [2, 5, 4, 2] },
  { reactants: ['Al', 'HCl'], products: ['AlCl\u2083', 'H\u2082'], coefficients: [2, 6, 2, 3] },
  { reactants: ['Cu', 'AgNO\u2083'], products: ['Cu(NO\u2083)\u2082', 'Ag'], coefficients: [1, 2, 1, 2] },
  { reactants: ['NH\u2083', 'O\u2082'], products: ['NO', 'H\u2082O'], coefficients: [4, 5, 4, 6] },
  { reactants: ['SO\u2082', 'O\u2082'], products: ['SO\u2083'], coefficients: [2, 1, 2] },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ─── Leaderboard ──────────────────────────────────────────────── */

interface LeaderEntry {
  score: number;
  equations: number;
  date: string;
}

function loadLeaderboard(): LeaderEntry[] {
  try {
    const raw = localStorage.getItem('chem-balance-leaderboard');
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveLeaderboard(entries: LeaderEntry[]) {
  localStorage.setItem('chem-balance-leaderboard', JSON.stringify(entries.slice(0, 5)));
}

/* ─── Component ────────────────────────────────────────────────── */

const GAME_TIME = 60;

export default function BalancingGame() {
  const { lang } = useLang();
  const T = (k: string) => td(k, lang);

  const [phase, setPhase] = useState<'setup' | 'playing' | 'done'>('setup');
  const [equations, setEquations] = useState<Equation[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [inputs, setInputs] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [solved, setSolved] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderEntry[]>(loadLeaderboard());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const current = equations[currentIdx] || null;

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const startGame = () => {
    const eqs = shuffle(EQUATIONS).slice(0, 20);
    setEquations(eqs);
    setCurrentIdx(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setSolved(0);
    setFeedback(null);
    setTimeLeft(GAME_TIME);
    const total = eqs[0].reactants.length + eqs[0].products.length;
    setInputs(Array(total).fill(''));
    setPhase('playing');

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setPhase('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Save leaderboard when game ends
  useEffect(() => {
    if (phase === 'done' && score > 0) {
      const entry: LeaderEntry = { score, equations: solved, date: new Date().toLocaleDateString() };
      const newLB = [...leaderboard, entry].sort((a, b) => b.score - a.score).slice(0, 5);
      setLeaderboard(newLB);
      saveLeaderboard(newLB);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const loadEquation = useCallback((idx: number) => {
    if (idx >= equations.length) {
      if (timerRef.current) clearInterval(timerRef.current);
      setPhase('done');
      return;
    }
    const eq = equations[idx];
    const total = eq.reactants.length + eq.products.length;
    setInputs(Array(total).fill(''));
    setCurrentIdx(idx);
    setFeedback(null);
    setTimeout(() => inputRefs.current[0]?.focus(), 50);
  }, [equations]);

  const checkAnswer = () => {
    if (!current) return;
    const coeffs = inputs.map(s => parseInt(s) || 0);
    const correct = current.coefficients;

    // Check if the answer matches (or is a valid multiple)
    const isCorrect = (() => {
      if (coeffs.some(c => c <= 0)) return false;
      // Find the ratio from first coefficient
      const ratio = coeffs[0] / correct[0];
      if (ratio <= 0) return false;
      return correct.every((c, i) => Math.abs(coeffs[i] - c * ratio) < 0.001);
    })();

    if (isCorrect) {
      setFeedback('correct');
      const streakMultiplier = Math.min(streak + 1, 5);
      const points = 100 * streakMultiplier;
      setScore(s => s + points);
      setStreak(s => s + 1);
      setMaxStreak(m => Math.max(m, streak + 1));
      setSolved(s => s + 1);
      setTimeout(() => loadEquation(currentIdx + 1), 800);
    } else {
      setFeedback('wrong');
      setStreak(0);
      setTimeout(() => setFeedback(null), 1200);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, _idx: number) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      checkAnswer();
    } else if (e.key === 'Tab') {
      // default tab behavior
    }
  };

  const renderEquation = () => {
    if (!current) return null;
    const { reactants, products } = current;
    const parts: { formula: string; inputIdx: number }[] = [];
    reactants.forEach((r, i) => parts.push({ formula: r, inputIdx: i }));
    const reactantCount = reactants.length;
    products.forEach((p, i) => parts.push({ formula: p, inputIdx: reactantCount + i }));

    return (
      <div className="equation-display">
        {parts.map((part, i) => (
          <span key={i} className="equation-term">
            {i === reactantCount && <span className="arrow">{'\u2192'}</span>}
            {i > 0 && i !== reactantCount && <span className="plus">+</span>}
            <input
              ref={el => { inputRefs.current[part.inputIdx] = el; }}
              className={`coeff-input ${feedback === 'correct' ? 'correct' : ''} ${feedback === 'wrong' ? 'wrong' : ''}`}
              type="number"
              min="1"
              max="99"
              value={inputs[part.inputIdx]}
              onChange={e => {
                const newInputs = [...inputs];
                newInputs[part.inputIdx] = e.target.value;
                setInputs(newInputs);
              }}
              onKeyDown={e => handleKeyDown(e, part.inputIdx)}
              placeholder="_"
            />
            <span className="formula-text">{part.formula}</span>
          </span>
        ))}
      </div>
    );
  };

  if (phase === 'setup') {
    return (
      <div className="balance-setup">
        <h2>{T('game.balance')}</h2>
        <p className="balance-desc">
          {lang === 'de'
            ? 'Gleiche so viele Gleichungen wie moeglich in 60 Sekunden aus!'
            : 'Balance as many equations as possible in 60 seconds!'}
        </p>
        {leaderboard.length > 0 && (
          <div className="leaderboard">
            <h3>{lang === 'de' ? 'Bestenliste' : 'Leaderboard'}</h3>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>{T('game.score')}</th>
                  <th>{lang === 'de' ? 'Gleichungen' : 'Equations'}</th>
                  <th>{lang === 'de' ? 'Datum' : 'Date'}</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((e, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{e.score}</td>
                    <td>{e.equations}</td>
                    <td>{e.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <button className="start-btn" onClick={startGame}>{T('quiz.start')}</button>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <div className="balance-done">
        <h2>{T('game.timeUp')}</h2>
        <div className="result-details">
          <div className="result-row"><span>{T('game.score')}:</span><span className="val score-val">{score}</span></div>
          <div className="result-row"><span>{lang === 'de' ? 'Gleichungen' : 'Equations'}:</span><span className="val">{solved}</span></div>
          <div className="result-row"><span>{T('game.streak')}:</span><span className="val">{maxStreak}</span></div>
        </div>
        <button className="start-btn" onClick={startGame}>{T('game.playAgain')}</button>
        <button className="back-btn" onClick={() => setPhase('setup')}>{lang === 'de' ? 'Zurueck' : 'Back'}</button>
      </div>
    );
  }

  return (
    <div className="balance-game">
      <div className="balance-hud">
        <div className="timer-bar-container">
          <div className="timer-bar" style={{ width: `${(timeLeft / GAME_TIME) * 100}%` }} />
        </div>
        <div className="balance-stats">
          <span>{lang === 'de' ? 'Zeit' : 'Time'}: {timeLeft}s</span>
          <span>{T('game.score')}: {score}</span>
          <span>{T('game.streak')}: {streak > 0 ? `${streak} \uD83D\uDD25` : '0'}</span>
          <span>#{currentIdx + 1}</span>
        </div>
      </div>

      {renderEquation()}

      <div className="balance-actions">
        <button className="check-btn" onClick={checkAnswer}>
          {lang === 'de' ? 'Pruefen' : 'Check'}
        </button>
      </div>

      {feedback === 'correct' && (
        <div className="feedback correct-fb">{T('quiz.correct')} +{Math.min(streak, 5) * 100}</div>
      )}
      {feedback === 'wrong' && (
        <div className="feedback wrong-fb">{lang === 'de' ? 'Falsch! Versuch es nochmal.' : 'Wrong! Try again.'}</div>
      )}
    </div>
  );
}
