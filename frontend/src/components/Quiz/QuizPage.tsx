import { useState, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { t } from '../../i18n/translations';
import './Quiz.css';

const API = `http://${window.location.hostname}:8000`;

interface QuizQuestion {
  id: string;
  category: 'element' | 'molecule' | 'reaction' | 'electrochemistry';
  difficulty: 'easy' | 'medium' | 'hard';
  question_en: string;
  question_de: string;
  options: string[];
  correct_index: number;
  explanation_en: string;
  explanation_de: string;
}

type Phase = 'setup' | 'loading' | 'active' | 'results';

const QUESTION_COUNT = 10;

export default function QuizPage() {
  const { lang } = useLang();

  const [phase, setPhase] = useState<Phase>('setup');
  const [category, setCategory] = useState('random');
  const [difficulty, setDifficulty] = useState('medium');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [error, setError] = useState('');

  const startQuiz = useCallback(async () => {
    setPhase('loading');
    setError('');
    try {
      const res = await fetch(
        `${API}/api/quiz?category=${category}&difficulty=${difficulty}&count=${QUESTION_COUNT}`
      );
      if (!res.ok) throw new Error('Failed to fetch');
      const data: QuizQuestion[] = await res.json();
      setQuestions(data);
      setCurrentIdx(0);
      setScore(0);
      setSelectedAnswer(null);
      setPhase('active');
    } catch {
      setError(t('quiz.error', lang));
      setPhase('setup');
    }
  }, [category, difficulty, lang]);

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    if (idx === questions[currentIdx].correct_index) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setPhase('results');
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedAnswer(null);
    }
  };

  const handleRetry = () => {
    startQuiz();
  };

  const handleBackToSetup = () => {
    setPhase('setup');
    setQuestions([]);
    setCurrentIdx(0);
    setScore(0);
    setSelectedAnswer(null);
  };

  // --- Render phases ---

  if (phase === 'setup') {
    return (
      <div className="quiz-page">
        <div className="quiz-setup">
          <h2>{t('quiz.title', lang)}</h2>
          <p className="quiz-subtitle">{t('quiz.subtitle', lang)}</p>

          {error && <div className="quiz-error">{error}</div>}

          <div className="quiz-setup-form">
            <div className="quiz-field">
              <label>{t('quiz.category', lang)}</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="random">{t('quiz.catAll', lang)}</option>
                <option value="element">{t('quiz.catElement', lang)}</option>
                <option value="molecule">{t('quiz.catMolecule', lang)}</option>
                <option value="reaction">{t('quiz.catReaction', lang)}</option>
                <option value="electrochemistry">{t('quiz.catElectrochemistry', lang)}</option>
              </select>
            </div>

            <div className="quiz-field">
              <label>{t('quiz.difficulty', lang)}</label>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="easy">{t('quiz.easy', lang)}</option>
                <option value="medium">{t('quiz.medium', lang)}</option>
                <option value="hard">{t('quiz.hard', lang)}</option>
              </select>
            </div>

            <button className="quiz-start-btn" onClick={startQuiz}>
              {t('quiz.start', lang)}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'loading') {
    return (
      <div className="quiz-page">
        <div className="quiz-loading">{t('quiz.loading', lang)}</div>
      </div>
    );
  }

  if (phase === 'results') {
    const percent = Math.round((score / questions.length) * 100);
    let tier: string;
    let messageKey: 'quiz.excellent' | 'quiz.good' | 'quiz.ok' | 'quiz.needsPractice';
    if (percent >= 90) { tier = 'excellent'; messageKey = 'quiz.excellent'; }
    else if (percent >= 70) { tier = 'good'; messageKey = 'quiz.good'; }
    else if (percent >= 50) { tier = 'ok'; messageKey = 'quiz.ok'; }
    else { tier = 'needs-practice'; messageKey = 'quiz.needsPractice'; }

    return (
      <div className="quiz-page">
        <div className="quiz-results">
          <h2>{t('quiz.complete', lang)}</h2>

          <div className={`quiz-results-score-circle ${tier}`}>
            <span className="quiz-results-fraction">{score}/{questions.length}</span>
            <span className="quiz-results-percent">{percent}%</span>
          </div>

          <p className="quiz-results-message">{t(messageKey, lang)}</p>

          <div className="quiz-results-actions">
            <button className="quiz-retry-btn" onClick={handleRetry}>
              {t('quiz.tryAgain', lang)}
            </button>
            <button className="quiz-back-btn" onClick={handleBackToSetup}>
              {t('quiz.backToSetup', lang)}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Active quiz ---
  const q = questions[currentIdx];
  const answered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === q.correct_index;
  const letters = ['A', 'B', 'C', 'D'];
  const questionText = lang === 'de' ? q.question_de : q.question_en;
  const explanationText = lang === 'de' ? q.explanation_de : q.explanation_en;
  const progressPercent = ((currentIdx + (answered ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="quiz-page">
      <div className="quiz-active">
        {/* Score bar */}
        <div className="quiz-score-bar">
          <span className="quiz-progress">
            {t('quiz.question', lang)} {currentIdx + 1} {t('quiz.of', lang)} {questions.length}
          </span>
          <span className="quiz-score-display">
            <span className="quiz-score-label">{t('quiz.score', lang)}:</span>
            {score}/{questions.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="quiz-progress-track">
          <div className="quiz-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* Question card */}
        <div className="quiz-question-card" key={q.id}>
          <span className={`quiz-category-badge ${q.category}`}>
            {q.category}
          </span>

          <div className="quiz-question-text">{questionText}</div>

          <div className="quiz-options">
            {q.options.map((opt, idx) => {
              let cls = 'quiz-option-btn';
              if (answered) {
                if (idx === q.correct_index) cls += ' correct';
                else if (idx === selectedAnswer) cls += ' wrong';
              }

              return (
                <button
                  key={idx}
                  className={cls}
                  onClick={() => handleAnswer(idx)}
                  disabled={answered}
                >
                  <span className="quiz-option-letter">{letters[idx]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {answered && (
            <div className={`quiz-feedback ${isCorrect ? 'correct' : 'wrong'}`}>
              <div className="quiz-feedback-title">
                {isCorrect ? t('quiz.correct', lang) : t('quiz.wrong', lang)}
              </div>
              <div className="quiz-feedback-explanation">{explanationText}</div>
            </div>
          )}

          {/* Next button */}
          {answered && (
            <div className="quiz-next-row">
              <button className="quiz-next-btn" onClick={handleNext}>
                {currentIdx + 1 >= questions.length
                  ? t('quiz.complete', lang)
                  : t('quiz.next', lang)}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
