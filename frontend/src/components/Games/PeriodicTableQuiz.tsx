import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import type { Element } from '../../types';
import { getAllElements } from '../../api/client';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';

/* ── Layout data (mirrored from PeriodicTable.tsx) ── */

const LAYOUT: (number | null)[][] = [
  [1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2],
  [3,4,null,null,null,null,null,null,null,null,null,null,5,6,7,8,9,10],
  [11,12,null,null,null,null,null,null,null,null,null,null,13,14,15,16,17,18],
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36],
  [37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54],
  [55,56,null,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86],
  [87,88,null,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118],
];

const LANTHANIDES = [57,58,59,60,61,62,63,64,65,66,67,68,69,70,71];
const ACTINIDES   = [89,90,91,92,93,94,95,96,97,98,99,100,101,102,103];

const categoryClass: Record<string, string> = {
  'alkali metal': 'ptq-cat-alkali-metal',
  'alkaline earth metal': 'ptq-cat-alkaline-earth-metal',
  'transition metal': 'ptq-cat-transition-metal',
  'post-transition metal': 'ptq-cat-post-transition-metal',
  'metalloid': 'ptq-cat-metalloid',
  'nonmetal': 'ptq-cat-nonmetal',
  'halogen': 'ptq-cat-halogen',
  'noble gas': 'ptq-cat-noble-gas',
  'lanthanide': 'ptq-cat-lanthanide',
  'actinide': 'ptq-cat-actinide',
  'unknown': 'ptq-cat-unknown',
};

/* ── Category groups for sprint mode ── */

interface CategoryGroup {
  key: string;
  labelEn: string;
  labelDe: string;
  match: (el: Element) => boolean;
}

const CATEGORY_GROUPS: CategoryGroup[] = [
  { key: 'noble-gas',           labelEn: 'Noble Gases',           labelDe: 'Edelgase',              match: el => el.category === 'noble gas' },
  { key: 'halogen',             labelEn: 'Halogens',              labelDe: 'Halogene',              match: el => el.category === 'halogen' },
  { key: 'alkali-metal',        labelEn: 'Alkali Metals',         labelDe: 'Alkalimetalle',         match: el => el.category === 'alkali metal' },
  { key: 'alkaline-earth',      labelEn: 'Alkaline Earth Metals', labelDe: 'Erdalkalimetalle',      match: el => el.category === 'alkaline earth metal' },
  { key: 'transition-metal',    labelEn: 'Transition Metals',     labelDe: 'Uebergangsmetalle',     match: el => el.category === 'transition metal' },
  { key: 'metalloid',           labelEn: 'Metalloids',            labelDe: 'Halbmetalle',           match: el => el.category === 'metalloid' },
  { key: 'lanthanide',          labelEn: 'Lanthanides',           labelDe: 'Lanthanoide',           match: el => el.category === 'lanthanide' },
  { key: 'actinide',            labelEn: 'Actinides',             labelDe: 'Actinoide',             match: el => el.category === 'actinide' },
];

/* ── Question types ── */

type GameMode = 'find' | 'blank' | 'sprint';
type GamePhase = 'setup' | 'playing' | 'result';

interface Question {
  prompt_en: string;
  prompt_de: string;
  answer_atomic_number: number;
  answer_numbers?: number[]; // for sprint mode
}

const QUESTIONS_PER_ROUND = 20;
const SPRINT_TIME_LIMIT = 15; // seconds
const MAX_LIVES = 3;
const LS_KEY = 'ptq-highscores';

/* ── Question generators ── */

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateFindQuestion(elements: Element[]): Question {
  const el = pickRandom(elements);
  const variant = Math.floor(Math.random() * 3);
  if (variant === 0) {
    return {
      prompt_en: `Click on ${el.name}`,
      prompt_de: `Klicke auf ${el.name}`,
      answer_atomic_number: el.atomic_number,
    };
  } else if (variant === 1) {
    return {
      prompt_en: `Click on element #${el.atomic_number}`,
      prompt_de: `Klicke auf Element #${el.atomic_number}`,
      answer_atomic_number: el.atomic_number,
    };
  } else {
    return {
      prompt_en: `Click on the element with symbol ${el.symbol}`,
      prompt_de: `Klicke auf das Element mit Symbol ${el.symbol}`,
      answer_atomic_number: el.atomic_number,
    };
  }
}

function generateBlankQuestion(elements: Element[]): Question {
  const el = pickRandom(elements);
  const variant = Math.random() < 0.5 ? 'name' : 'number';
  if (variant === 'name') {
    return {
      prompt_en: `Where is ${el.name}?`,
      prompt_de: `Wo ist ${el.name}?`,
      answer_atomic_number: el.atomic_number,
    };
  } else {
    return {
      prompt_en: `Where is element #${el.atomic_number}?`,
      prompt_de: `Wo ist Element #${el.atomic_number}?`,
      answer_atomic_number: el.atomic_number,
    };
  }
}

function generateSprintQuestion(elements: Element[], _lang: 'en' | 'de'): Question {
  const group = pickRandom(CATEGORY_GROUPS);
  const matching = elements.filter(group.match).map(el => el.atomic_number);
  return {
    prompt_en: `Click ALL ${group.labelEn}!`,
    prompt_de: `Klicke ALLE ${group.labelDe}!`,
    answer_atomic_number: matching[0],
    answer_numbers: matching,
  };
}

function generateQuestion(mode: GameMode, elements: Element[], lang: 'en' | 'de'): Question {
  if (mode === 'find') return generateFindQuestion(elements);
  if (mode === 'blank') return generateBlankQuestion(elements);
  return generateSprintQuestion(elements, lang);
}

/* ── High scores ── */

function getHighScores(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || '{}');
  } catch { return {}; }
}

function saveHighScore(mode: string, score: number) {
  const hs = getHighScores();
  const key = `mode-${mode}`;
  if (!hs[key] || score > hs[key]) {
    hs[key] = score;
    localStorage.setItem(LS_KEY, JSON.stringify(hs));
    return true;
  }
  return false;
}

/* ── Component ── */

export default function PeriodicTableQuiz() {
  const { lang } = useLang();
  const T = (k: string) => td(k, lang);

  // Data
  const [elements, setElements] = useState<Element[]>([]);
  const [loading, setLoading] = useState(true);

  // Game state
  const [mode, setMode] = useState<GameMode>('find');
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [lives, setLives] = useState(MAX_LIVES);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [question, setQuestion] = useState<Question | null>(null);
  const [streak, setStreak] = useState(0);
  const [totalTime, setTotalTime] = useState(0);

  // Flash state
  const [flashCorrect, setFlashCorrect] = useState<number | null>(null);
  const [flashWrong, setFlashWrong] = useState<number | null>(null);
  const [flashReveal, setFlashReveal] = useState<number | null>(null);
  const [inputLocked, setInputLocked] = useState(false);

  // Timer
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);

  // Sprint mode
  const [sprintSelected, setSprintSelected] = useState<Set<number>>(new Set());
  const [sprintTimeLeft, setSprintTimeLeft] = useState(SPRINT_TIME_LIMIT);
  const sprintTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [sprintDone, setSprintDone] = useState(false);
  const [sprintCorrectSet, setSprintCorrectSet] = useState<Set<number>>(new Set());
  const [sprintWrongSet, setSprintWrongSet] = useState<Set<number>>(new Set());

  // New high score flag
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  // Result state
  const [finalScore, setFinalScore] = useState(0);

  const byNumber = useMemo(() => new Map(elements.map(el => [el.atomic_number, el])), [elements]);

  useEffect(() => {
    getAllElements()
      .then(setElements)
      .catch(() => setElements([]))
      .finally(() => setLoading(false));
  }, []);

  /* ── Timer logic ── */

  const startTimer = useCallback(() => {
    startTimeRef.current = Date.now();
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTotalTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 200);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopTimer();
      if (sprintTimerRef.current) clearInterval(sprintTimerRef.current);
    };
  }, [stopTimer]);

  /* ── Sprint timer ── */

  const startSprintTimer = useCallback(() => {
    setSprintTimeLeft(SPRINT_TIME_LIMIT);
    setSprintDone(false);
    if (sprintTimerRef.current) clearInterval(sprintTimerRef.current);
    const start = Date.now();
    sprintTimerRef.current = setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      const left = Math.max(0, SPRINT_TIME_LIMIT - elapsed);
      setSprintTimeLeft(left);
      if (left <= 0) {
        if (sprintTimerRef.current) clearInterval(sprintTimerRef.current);
        setSprintDone(true);
      }
    }, 100);
  }, []);

  /* ── Game flow ── */

  const nextQuestion = useCallback((elems: Element[], currentMode: GameMode) => {
    const q = generateQuestion(currentMode, elems, lang);
    setQuestion(q);
    setFlashCorrect(null);
    setFlashWrong(null);
    setFlashReveal(null);
    setInputLocked(false);
    if (currentMode === 'sprint') {
      setSprintSelected(new Set());
      setSprintCorrectSet(new Set());
      setSprintWrongSet(new Set());
      startSprintTimer();
    }
  }, [lang, startSprintTimer]);

  const startGame = useCallback(() => {
    if (elements.length === 0) return;
    setPhase('playing');
    setLives(MAX_LIVES);
    setScore(0);
    setCorrectCount(0);
    setQuestionIndex(0);
    setStreak(0);
    setTotalTime(0);
    setIsNewHighScore(false);
    setFinalScore(0);
    startTimer();
    nextQuestion(elements, mode);
  }, [elements, mode, startTimer, nextQuestion]);

  const endGame = useCallback((correct: number, elapsed: number) => {
    stopTimer();
    if (sprintTimerRef.current) {
      clearInterval(sprintTimerRef.current);
      sprintTimerRef.current = null;
    }
    const avgTime = elapsed > 0 && correct > 0 ? elapsed / correct : 999;
    const computed = Math.round(correct * (100 / Math.max(avgTime, 0.5)));
    setFinalScore(computed);
    const isNew = saveHighScore(mode, computed);
    setIsNewHighScore(isNew);
    setPhase('result');
  }, [stopTimer, mode]);

  /* ── Handle click (mode 1 & 2) ── */

  const handleCellClick = useCallback((atomicNumber: number) => {
    if (phase !== 'playing' || !question || inputLocked) return;

    if (mode === 'sprint') {
      // Sprint: toggle selection
      setSprintSelected(prev => {
        const next = new Set(prev);
        if (next.has(atomicNumber)) next.delete(atomicNumber);
        else next.add(atomicNumber);
        return next;
      });
      return;
    }

    // Mode 1 & 2: single answer
    setInputLocked(true);
    const isCorrect = atomicNumber === question.answer_atomic_number;

    if (isCorrect) {
      setFlashCorrect(atomicNumber);
      const newCorrect = correctCount + 1;
      const newStreak = streak + 1;
      setCorrectCount(newCorrect);
      setStreak(newStreak);
      setScore(prev => prev + 10 + (newStreak >= 3 ? (newStreak - 2) * 2 : 0));

      setTimeout(() => {
        const nextIdx = questionIndex + 1;
        if (nextIdx >= QUESTIONS_PER_ROUND || lives <= 0) {
          const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
          endGame(newCorrect, elapsed);
        } else {
          setQuestionIndex(nextIdx);
          nextQuestion(elements, mode);
        }
      }, 600);
    } else {
      setFlashWrong(atomicNumber);
      setFlashReveal(question.answer_atomic_number);
      setStreak(0);
      const newLives = lives - 1;
      setLives(newLives);

      setTimeout(() => {
        if (newLives <= 0) {
          const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
          endGame(correctCount, elapsed);
        } else {
          const nextIdx = questionIndex + 1;
          if (nextIdx >= QUESTIONS_PER_ROUND) {
            const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
            endGame(correctCount, elapsed);
          } else {
            setQuestionIndex(nextIdx);
            nextQuestion(elements, mode);
          }
        }
      }, 1200);
    }
  }, [phase, question, inputLocked, mode, correctCount, streak, questionIndex, lives, elements, endGame, nextQuestion]);

  /* ── Sprint: submit ── */

  const handleSprintSubmit = useCallback(() => {
    if (!question || !question.answer_numbers) return;
    if (sprintTimerRef.current) {
      clearInterval(sprintTimerRef.current);
      sprintTimerRef.current = null;
    }

    const answerSet = new Set(question.answer_numbers);
    const correctPicks = new Set<number>();
    const wrongPicks = new Set<number>();
    let correctHits = 0;
    let wrongHits = 0;

    sprintSelected.forEach(n => {
      if (answerSet.has(n)) { correctPicks.add(n); correctHits++; }
      else { wrongPicks.add(n); wrongHits++; }
    });

    // Also highlight missed elements
    answerSet.forEach(n => {
      if (!sprintSelected.has(n)) correctPicks.add(n);
    });

    setSprintCorrectSet(correctPicks);
    setSprintWrongSet(wrongPicks);
    setInputLocked(true);

    const missed = answerSet.size - (correctHits);
    const pointsEarned = Math.max(0, correctHits * 5 - wrongHits * 3 - missed * 2);
    const newCorrect = correctCount + correctHits;
    setCorrectCount(newCorrect);
    setScore(prev => prev + pointsEarned);

    if (wrongHits > 0 || missed > 0) {
      setLives(prev => Math.max(0, prev - 1));
    }

    setTimeout(() => {
      const nextIdx = questionIndex + 1;
      const newLives = lives - ((wrongHits > 0 || missed > 0) ? 1 : 0);
      if (nextIdx >= QUESTIONS_PER_ROUND || newLives <= 0) {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
        endGame(newCorrect, elapsed);
      } else {
        setQuestionIndex(nextIdx);
        nextQuestion(elements, mode);
      }
    }, 1500);
  }, [question, sprintSelected, correctCount, questionIndex, lives, elements, mode, endGame, nextQuestion]);

  // Auto-submit sprint when time runs out
  useEffect(() => {
    if (sprintDone && phase === 'playing' && mode === 'sprint' && !inputLocked) {
      handleSprintSubmit();
    }
  }, [sprintDone, phase, mode, inputLocked, handleSprintSubmit]);

  /* ── Render helpers ── */

  const getCellClass = (num: number): string => {
    const el = byNumber.get(num);
    const cat = el ? (categoryClass[el.category] || 'ptq-cat-unknown') : 'ptq-cat-unknown';
    const classes = ['ptq-cell', cat];

    if (mode === 'blank' && phase === 'playing') classes.push('blank-mode');
    if (flashCorrect === num) classes.push('flash-correct');
    if (flashWrong === num) classes.push('flash-wrong');
    if (flashReveal === num) classes.push('flash-reveal');

    // Sprint
    if (mode === 'sprint' && phase === 'playing') {
      if (sprintCorrectSet.has(num)) classes.push('sprint-correct');
      else if (sprintWrongSet.has(num)) classes.push('sprint-wrong');
      else if (sprintSelected.has(num)) classes.push('sprint-selected');
    }

    return classes.join(' ');
  };

  const renderCell = (num: number | null, ri: number, ci: number) => {
    if (num === null) return <div key={`${ri}-${ci}`} className="ptq-cell-spacer" />;
    const el = byNumber.get(num);
    if (!el) return <div key={`${ri}-${ci}`} className="ptq-cell-spacer" />;
    return (
      <div
        key={el.atomic_number}
        className={getCellClass(el.atomic_number)}
        onClick={() => handleCellClick(el.atomic_number)}
      >
        <span className="ptq-cell-number">{el.atomic_number}</span>
        <span className="ptq-cell-symbol">{el.symbol}</span>
      </div>
    );
  };

  const renderLaAcRow = (numbers: number[]) => (
    <div className="ptq-la-row">
      {numbers.map(num => {
        const el = byNumber.get(num);
        if (!el) return <div key={num} className="ptq-cell-spacer" />;
        return (
          <div
            key={num}
            className={getCellClass(num)}
            onClick={() => handleCellClick(num)}
          >
            <span className="ptq-cell-number">{num}</span>
            <span className="ptq-cell-symbol">{el.symbol}</span>
          </div>
        );
      })}
    </div>
  );

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  /* ── Loading ── */

  if (loading) {
    return <div className="ptq-container"><p style={{ textAlign: 'center', color: '#888' }}>{T('pt.loading')}</p></div>;
  }

  if (elements.length === 0) {
    return <div className="ptq-container"><p style={{ textAlign: 'center', color: '#888' }}>{T('pt.noData')}</p></div>;
  }

  /* ── Setup screen ── */

  if (phase === 'setup') {
    return (
      <div className="ptq-container">
        <div className="ptq-setup">
          <h2>{T('ptq.title')}</h2>
          <p className="ptq-desc">
            {lang === 'de'
              ? 'Wie gut kennst du das Periodensystem? Teste dein Wissen auf Geschwindigkeit!'
              : 'How well do you know the periodic table? Test your knowledge against the clock!'}
          </p>

          <div className="ptq-mode-cards">
            <div
              className={`ptq-mode-card ${mode === 'find' ? 'selected' : ''}`}
              onClick={() => setMode('find')}
            >
              <h3>{T('ptq.modeFind')}</h3>
              <p>{lang === 'de'
                ? 'Finde das gesuchte Element auf dem Periodensystem so schnell wie moeglich.'
                : 'Find the requested element on the periodic table as fast as possible.'}</p>
            </div>
            <div
              className={`ptq-mode-card ${mode === 'blank' ? 'selected' : ''}`}
              onClick={() => setMode('blank')}
            >
              <h3>{T('ptq.modeBlank')}</h3>
              <p>{lang === 'de'
                ? 'Alle Symbole sind versteckt! Finde die richtige Position aus dem Gedaechtnis.'
                : 'All symbols are hidden! Find the correct position from memory.'}</p>
            </div>
            <div
              className={`ptq-mode-card ${mode === 'sprint' ? 'selected' : ''}`}
              onClick={() => setMode('sprint')}
            >
              <h3>{T('ptq.modeSprint')}</h3>
              <p>{lang === 'de'
                ? 'Klicke alle Elemente einer Kategorie innerhalb von 15 Sekunden!'
                : 'Click all elements of a category within 15 seconds!'}</p>
            </div>
          </div>

          <button className="ptq-start-btn" onClick={startGame}>
            {T('quiz.start')}
          </button>
        </div>
      </div>
    );
  }

  /* ── Result screen ── */

  if (phase === 'result') {
    const hs = getHighScores();
    const hsKey = `mode-${mode}`;
    return (
      <div className="ptq-container">
        <div className="ptq-result">
          <h2>{T('quiz.complete')}</h2>
          <div className="ptq-result-score">{finalScore}</div>
          {isNewHighScore && (
            <div className="ptq-result-highscore">
              {lang === 'de' ? 'Neuer Highscore!' : 'New High Score!'}
            </div>
          )}
          <div className="ptq-result-stats">
            <div className="ptq-result-row">
              <span className="label">{T('ptq.correctAnswers')}</span>
              <span className="value">{correctCount} / {questionIndex + (lives > 0 ? 0 : 1)}</span>
            </div>
            <div className="ptq-result-row">
              <span className="label">{T('ptq.totalTime')}</span>
              <span className="value">{formatTime(totalTime)}</span>
            </div>
            <div className="ptq-result-row">
              <span className="label">{T('ptq.highScore')}</span>
              <span className="value">{hs[hsKey] || finalScore}</span>
            </div>
          </div>
          <div className="ptq-result-buttons">
            <button className="ptq-play-again-btn" onClick={startGame}>
              {T('game.playAgain')}
            </button>
            <button className="ptq-back-btn" onClick={() => setPhase('setup')}>
              {lang === 'de' ? 'Zurueck' : 'Back'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Playing screen ── */

  const promptText = question
    ? (lang === 'de' ? question.prompt_de : question.prompt_en)
    : '';

  return (
    <div className="ptq-container">
      {/* HUD */}
      <div className="ptq-hud">
        <div className="ptq-lives">
          {Array.from({ length: MAX_LIVES }, (_, i) => (
            <span key={i} className={`heart ${i >= lives ? 'lost' : ''}`}>
              {i < lives ? '\u2764\uFE0F' : '\u{1F5A4}'}
            </span>
          ))}
        </div>
        <div className="ptq-score">{T('quiz.score')}: {score}</div>
        {streak >= 3 && (
          <div className="ptq-streak" key={streak}>{streak}x {lang === 'de' ? 'Serie' : 'Streak'}!</div>
        )}
        <div className="ptq-progress">
          {questionIndex + 1} / {QUESTIONS_PER_ROUND}
        </div>
        <div className="ptq-timer">{formatTime(totalTime)}</div>
      </div>

      {/* Prompt */}
      <div className="ptq-prompt">
        <div className="ptq-prompt-text">{promptText}</div>
        {mode === 'sprint' && question?.answer_numbers && (
          <div className="ptq-prompt-hint">
            {lang === 'de'
              ? `${question.answer_numbers.length} Elemente zu finden`
              : `${question.answer_numbers.length} elements to find`}
          </div>
        )}
      </div>

      {/* Sprint timer */}
      {mode === 'sprint' && (
        <div className="ptq-category-timer">
          <div className="ptq-category-timer-bar">
            <div
              className="ptq-category-timer-fill"
              style={{
                width: `${(sprintTimeLeft / SPRINT_TIME_LIMIT) * 100}%`,
                background: sprintTimeLeft > 5
                  ? 'linear-gradient(90deg, #00d4ff, #4466ff)'
                  : 'linear-gradient(90deg, #ff4444, #ff8800)',
              }}
            />
          </div>
          <div className="ptq-category-count">
            {sprintSelected.size} {lang === 'de' ? 'ausgewaehlt' : 'selected'}
          </div>
        </div>
      )}

      {/* Periodic table grid */}
      <div className="ptq-grid-wrapper">
        <div className="ptq-grid">
          {LAYOUT.map((row, ri) =>
            row.map((num, ci) => renderCell(num, ri, ci))
          )}
        </div>

        <div className="ptq-la-separator" />
        <div className="ptq-la-label">{T('pt.lanthanides')}</div>
        {renderLaAcRow(LANTHANIDES)}

        <div className="ptq-la-label" style={{ marginTop: 4 }}>{T('pt.actinides')}</div>
        {renderLaAcRow(ACTINIDES)}
      </div>

      {/* Sprint submit button */}
      {mode === 'sprint' && !inputLocked && (
        <button className="ptq-submit-btn" onClick={handleSprintSubmit}>
          {lang === 'de' ? 'Antwort abgeben' : 'Submit Answer'}
        </button>
      )}
    </div>
  );
}
