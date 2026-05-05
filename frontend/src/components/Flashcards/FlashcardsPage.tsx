import { useState, useEffect, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { t } from '../../i18n/translations';
import { getFlashcardDecks, getFlashcardDeck } from '../../api/client';
import type { FlashcardDeck, Flashcard } from '../../api/client';
import './Flashcards.css';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Phase = 'decks' | 'loading' | 'study' | 'summary';

export default function FlashcardsPage() {
  const { lang } = useLang();

  // Deck selection
  const [decks, setDecks] = useState<FlashcardDeck[]>([]);
  const [phase, setPhase] = useState<Phase>('decks');
  const [activeDeckName, setActiveDeckName] = useState('');

  // Study state
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [knownCount, setKnownCount] = useState(0);
  const [reviewCards, setReviewCards] = useState<Flashcard[]>([]);
  const [totalCards, setTotalCards] = useState(0);

  // Load decks
  useEffect(() => {
    getFlashcardDecks(lang).then(setDecks).catch(() => {});
  }, [lang]);

  const selectDeck = useCallback(async (deckId: string, deckName: string) => {
    setPhase('loading');
    setActiveDeckName(deckName);
    try {
      const data = await getFlashcardDeck(deckId, lang);
      const shuffled = shuffle(data);
      setCards(shuffled);
      setTotalCards(shuffled.length);
      setCurrentIdx(0);
      setFlipped(false);
      setShowHint(false);
      setKnownCount(0);
      setReviewCards([]);
      setPhase('study');
    } catch {
      setPhase('decks');
    }
  }, [lang]);

  const handleFlip = () => {
    setFlipped(f => !f);
  };

  const handleKnow = () => {
    setKnownCount(c => c + 1);
    advance();
  };

  const handleAgain = () => {
    setReviewCards(prev => [...prev, cards[currentIdx]]);
    advance();
  };

  const advance = () => {
    setFlipped(false);
    setShowHint(false);
    if (currentIdx + 1 < cards.length) {
      setCurrentIdx(i => i + 1);
    } else {
      setPhase('summary');
    }
  };

  const handleShuffle = () => {
    const remaining = cards.slice(currentIdx);
    const shuffled = shuffle(remaining);
    setCards([...cards.slice(0, currentIdx), ...shuffled]);
  };

  const handleContinueReview = () => {
    if (reviewCards.length === 0) return;
    const shuffled = shuffle(reviewCards);
    setCards(shuffled);
    setTotalCards(shuffled.length);
    setCurrentIdx(0);
    setFlipped(false);
    setShowHint(false);
    setKnownCount(0);
    setReviewCards([]);
    setPhase('study');
  };

  const handleRestart = () => {
    const shuffled = shuffle(cards);
    setCards(shuffled);
    setTotalCards(shuffled.length);
    setCurrentIdx(0);
    setFlipped(false);
    setShowHint(false);
    setKnownCount(0);
    setReviewCards([]);
    setPhase('study');
  };

  const handleBackToDecks = () => {
    setPhase('decks');
  };

  // --- Deck Selection ---
  if (phase === 'decks' || phase === 'loading') {
    return (
      <div className="flashcards-page">
        <h1>{t('fc.title', lang)}</h1>
        <p className="flashcards-subtitle">{t('fc.subtitle', lang)}</p>
        <div className="deck-grid">
          {decks.map(deck => (
            <div
              key={deck.id}
              className="deck-card"
              onClick={() => phase !== 'loading' && selectDeck(deck.id, deck.name)}
            >
              <h3>{deck.name}</h3>
              <p>{deck.description}</p>
              <span className="deck-card-count">
                {deck.card_count} {t('fc.cards', lang)}
              </span>
            </div>
          ))}
        </div>
        {phase === 'loading' && (
          <p style={{ textAlign: 'center', color: '#999', marginTop: '2rem' }}>Loading...</p>
        )}
      </div>
    );
  }

  // --- Summary ---
  if (phase === 'summary') {
    const reviewCount = reviewCards.length;
    return (
      <div className="study-mode">
        <div className="study-summary">
          <h2>{t('fc.complete', lang)}</h2>
          <div className="summary-stats">
            <div className="summary-stat stat-known">
              <span className="stat-number">{knownCount}</span>
              <span className="stat-label">{t('fc.known', lang)}</span>
            </div>
            <div className="summary-stat stat-review">
              <span className="stat-number">{reviewCount}</span>
              <span className="stat-label">{t('fc.toReview', lang)}</span>
            </div>
          </div>
          {reviewCount === 0 && (
            <p className="all-known-msg">{t('fc.allKnown', lang)}</p>
          )}
          <div className="summary-actions">
            {reviewCount > 0 && (
              <button className="btn-continue" onClick={handleContinueReview}>
                {t('fc.continueLearning', lang)}
              </button>
            )}
            <button className="btn-restart" onClick={handleRestart}>
              {t('fc.restart', lang)}
            </button>
            <button className="btn-back-decks" onClick={handleBackToDecks}>
              {t('fc.backToDecks', lang)}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Study Mode ---
  const card = cards[currentIdx];
  const progress = currentIdx + 1;

  return (
    <div className="study-mode">
      <div className="study-header">
        <h2>{activeDeckName}</h2>
        <button className="study-back-btn" onClick={handleBackToDecks}>
          {t('fc.backToDecks', lang)}
        </button>
      </div>

      <div className="study-progress">
        <div className="study-progress-text">
          <span>{t('fc.progress', lang)}: {progress} / {totalCards}</span>
          <span>{t('fc.known', lang)}: {knownCount}</span>
        </div>
        <div className="study-progress-bar">
          <div
            className="study-progress-fill"
            style={{ width: `${(progress / totalCards) * 100}%` }}
          />
        </div>
      </div>

      <div className="flashcard-container" onClick={handleFlip}>
        <div className={`flashcard ${flipped ? 'flipped' : ''}`}>
          <div className="flashcard-face flashcard-front">
            <div className="card-text">{card.front}</div>
            {showHint && card.hint && (
              <div className="flashcard-hint-text">{card.hint}</div>
            )}
            {!showHint && card.hint && (
              <button
                className="flashcard-hint-btn"
                onClick={(e) => { e.stopPropagation(); setShowHint(true); }}
              >
                {t('fc.showHint', lang)}
              </button>
            )}
            <span className="flashcard-flip-hint">{t('fc.flip', lang)}</span>
          </div>
          <div className="flashcard-face flashcard-back">
            <div className="card-text">{card.back}</div>
          </div>
        </div>
      </div>

      <div className="study-actions">
        <button className="btn-again" onClick={handleAgain}>
          {t('fc.studyAgain', lang)}
        </button>
        <button className="btn-know" onClick={handleKnow}>
          {t('fc.knowIt', lang)}
        </button>
        <button className="btn-shuffle" onClick={handleShuffle}>
          {t('fc.shuffle', lang)}
        </button>
      </div>
    </div>
  );
}
