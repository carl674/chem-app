import { useState, useEffect, useRef } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';

/* ─── Card Data ────────────────────────────────────────────────── */

interface CardPair {
  front: string;
  back: string;
}

type Category = 'elements' | 'compounds' | 'functionalGroups' | 'polyatomicIons';

const CARD_DATA: Record<Category, CardPair[]> = {
  elements: [
    { front: 'H', back: 'Hydrogen' },
    { front: 'He', back: 'Helium' },
    { front: 'Li', back: 'Lithium' },
    { front: 'C', back: 'Carbon' },
    { front: 'N', back: 'Nitrogen' },
    { front: 'O', back: 'Oxygen' },
    { front: 'F', back: 'Fluorine' },
    { front: 'Na', back: 'Sodium' },
    { front: 'Mg', back: 'Magnesium' },
    { front: 'Al', back: 'Aluminium' },
    { front: 'Si', back: 'Silicon' },
    { front: 'P', back: 'Phosphorus' },
    { front: 'S', back: 'Sulfur' },
    { front: 'Cl', back: 'Chlorine' },
    { front: 'K', back: 'Potassium' },
    { front: 'Ca', back: 'Calcium' },
    { front: 'Fe', back: 'Iron' },
    { front: 'Cu', back: 'Copper' },
  ],
  compounds: [
    { front: 'H\u2082O', back: 'Water' },
    { front: 'NaCl', back: 'Sodium Chloride' },
    { front: 'HCl', back: 'Hydrochloric Acid' },
    { front: 'NaOH', back: 'Sodium Hydroxide' },
    { front: 'H\u2082SO\u2084', back: 'Sulfuric Acid' },
    { front: 'NH\u2083', back: 'Ammonia' },
    { front: 'CO\u2082', back: 'Carbon Dioxide' },
    { front: 'CH\u2084', back: 'Methane' },
    { front: 'C\u2082H\u2085OH', back: 'Ethanol' },
    { front: 'CaCO\u2083', back: 'Calcium Carbonate' },
    { front: 'CH\u2083COOH', back: 'Acetic Acid' },
    { front: 'KMnO\u2084', back: 'Potassium Permanganate' },
    { front: 'H\u2082O\u2082', back: 'Hydrogen Peroxide' },
    { front: 'C\u2086H\u2081\u2082O\u2086', back: 'Glucose' },
    { front: 'HNO\u2083', back: 'Nitric Acid' },
    { front: 'MgO', back: 'Magnesium Oxide' },
    { front: 'Fe\u2082O\u2083', back: 'Iron(III) Oxide' },
    { front: 'CuSO\u2084', back: 'Copper Sulfate' },
  ],
  functionalGroups: [
    { front: '-OH', back: 'Hydroxyl' },
    { front: '-COOH', back: 'Carboxyl' },
    { front: '-NH\u2082', back: 'Amine' },
    { front: '-CHO', back: 'Aldehyde' },
    { front: 'C=O', back: 'Carbonyl' },
    { front: '-COO-', back: 'Ester' },
    { front: '-O-', back: 'Ether' },
    { front: '-SH', back: 'Thiol' },
    { front: '-CONH\u2082', back: 'Amide' },
    { front: '-NO\u2082', back: 'Nitro' },
    { front: '-C\u2261N', back: 'Nitrile' },
    { front: '-X (F,Cl,Br,I)', back: 'Halide' },
    { front: '-PO\u2084\u00B3\u207B', back: 'Phosphate' },
    { front: 'C=C', back: 'Alkene' },
    { front: 'C\u2261C', back: 'Alkyne' },
    { front: '-SO\u2083H', back: 'Sulfonic Acid' },
    { front: '-N=N-', back: 'Azo' },
    { front: '-CO-O-CO-', back: 'Anhydride' },
  ],
  polyatomicIons: [
    { front: 'OH\u207B', back: 'Hydroxide' },
    { front: 'NO\u2083\u207B', back: 'Nitrate' },
    { front: 'SO\u2084\u00B2\u207B', back: 'Sulfate' },
    { front: 'CO\u2083\u00B2\u207B', back: 'Carbonate' },
    { front: 'PO\u2084\u00B3\u207B', back: 'Phosphate' },
    { front: 'NH\u2084\u207A', back: 'Ammonium' },
    { front: 'ClO\u2083\u207B', back: 'Chlorate' },
    { front: 'MnO\u2084\u207B', back: 'Permanganate' },
    { front: 'CrO\u2084\u00B2\u207B', back: 'Chromate' },
    { front: 'Cr\u2082O\u2087\u00B2\u207B', back: 'Dichromate' },
    { front: 'C\u2082O\u2084\u00B2\u207B', back: 'Oxalate' },
    { front: 'HCO\u2083\u207B', back: 'Bicarbonate' },
    { front: 'HSO\u2084\u207B', back: 'Bisulfate' },
    { front: 'CN\u207B', back: 'Cyanide' },
    { front: 'ClO\u207B', back: 'Hypochlorite' },
    { front: 'BrO\u2083\u207B', back: 'Bromate' },
    { front: 'IO\u2083\u207B', back: 'Iodate' },
    { front: 'SCN\u207B', back: 'Thiocyanate' },
  ],
};

const CATEGORY_LABELS: Record<Category, { en: string; de: string }> = {
  elements:         { en: 'Element Symbols \u2194 Names', de: 'Elementsymbole \u2194 Namen' },
  compounds:        { en: 'Formulas \u2194 Compound Names', de: 'Formeln \u2194 Verbindungsnamen' },
  functionalGroups: { en: 'Functional Groups \u2194 Names', de: 'Funktionelle Gruppen \u2194 Namen' },
  polyatomicIons:   { en: 'Polyatomic Ions \u2194 Formulas', de: 'Mehratomige Ionen \u2194 Formeln' },
};

type GridSize = '4x4' | '6x6';

interface MemCard {
  id: number;
  pairId: number;
  text: string;
  flipped: boolean;
  matched: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MemoryGame() {
  const { lang } = useLang();
  const T = (k: string) => td(k, lang);

  const [category, setCategory] = useState<Category>('elements');
  const [gridSize, setGridSize] = useState<GridSize>('4x4');
  const [phase, setPhase] = useState<'setup' | 'playing' | 'done'>('setup');
  const [cards, setCards] = useState<MemCard[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [, setStartTime] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lockRef = useRef(false);

  const pairCount = gridSize === '4x4' ? 8 : 18;
  const cols = gridSize === '4x4' ? 4 : 6;

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const startGame = () => {
    const pool = shuffle(CARD_DATA[category]).slice(0, pairCount);
    const cardList: MemCard[] = [];
    pool.forEach((pair, idx) => {
      cardList.push({ id: idx * 2, pairId: idx, text: pair.front, flipped: false, matched: false });
      cardList.push({ id: idx * 2 + 1, pairId: idx, text: pair.back, flipped: false, matched: false });
    });
    setCards(shuffle(cardList));
    setMoves(0);
    setSelected([]);
    setStartTime(Date.now());
    setElapsed(0);
    lockRef.current = false;
    setPhase('playing');
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - Date.now()) / 1000)); // will be recalculated
    }, 1000);
    // Fix: use the startTime properly
    const now = Date.now();
    timerRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - now) / 1000));
    }, 1000);
  };

  const handleCardClick = (id: number) => {
    if (lockRef.current) return;
    const card = cards.find(c => c.id === id);
    if (!card || card.flipped || card.matched) return;
    if (selected.includes(id)) return;

    const newSelected = [...selected, id];
    setCards(prev => prev.map(c => c.id === id ? { ...c, flipped: true } : c));
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setMoves(m => m + 1);
      lockRef.current = true;
      const [id1, id2] = newSelected;
      const c1 = cards.find(c => c.id === id1)!;
      const c2 = cards.find(c => c.id === id2)!;

      if (c1.pairId === c2.pairId) {
        // Match!
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.pairId === c1.pairId ? { ...c, matched: true, flipped: true } : c
          ));
          setSelected([]);
          lockRef.current = false;

          // Check win
          const allMatched = cards.every(c => c.pairId === c1.pairId || c.matched);
          if (allMatched) {
            if (timerRef.current) clearInterval(timerRef.current);
            setTimeout(() => setPhase('done'), 400);
          }
        }, 400);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            (c.id === id1 || c.id === id2) ? { ...c, flipped: false } : c
          ));
          setSelected([]);
          lockRef.current = false;
        }, 1000);
      }
    }
  };

  // Check win condition
  useEffect(() => {
    if (phase === 'playing' && cards.length > 0 && cards.every(c => c.matched)) {
      if (timerRef.current) clearInterval(timerRef.current);
      setTimeout(() => setPhase('done'), 400);
    }
  }, [cards, phase]);

  const score = Math.max(0, Math.round(1000 - moves * 20 - elapsed * 2));

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  if (phase === 'setup') {
    return (
      <div className="memory-setup">
        <h2>{T('game.memory')}</h2>
        <div className="memory-options">
          <div className="option-group">
            <label>{lang === 'de' ? 'Kategorie' : 'Category'}:</label>
            {(Object.keys(CARD_DATA) as Category[]).map(cat => (
              <button
                key={cat}
                className={`diff-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {CATEGORY_LABELS[cat][lang]}
              </button>
            ))}
          </div>
          <div className="option-group">
            <label>{lang === 'de' ? 'Groesse' : 'Grid Size'}:</label>
            <button className={`diff-btn ${gridSize === '4x4' ? 'active' : ''}`} onClick={() => setGridSize('4x4')}>4x4 (8 {lang === 'de' ? 'Paare' : 'pairs'})</button>
            <button className={`diff-btn ${gridSize === '6x6' ? 'active' : ''}`} onClick={() => setGridSize('6x6')}>6x6 (18 {lang === 'de' ? 'Paare' : 'pairs'})</button>
          </div>
        </div>
        <button className="start-btn" onClick={startGame}>{T('quiz.start')}</button>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <div className="memory-done">
        <h2>{lang === 'de' ? 'Geschafft!' : 'Complete!'}</h2>
        <div className="result-details">
          <div className="result-row"><span>{lang === 'de' ? 'Zuege' : 'Moves'}:</span><span className="val">{moves}</span></div>
          <div className="result-row"><span>{lang === 'de' ? 'Zeit' : 'Time'}:</span><span className="val">{formatTime(elapsed)}</span></div>
          <div className="result-row"><span>{T('game.score')}:</span><span className="val score-val">{score}</span></div>
        </div>
        <button className="start-btn" onClick={startGame}>{T('game.playAgain')}</button>
        <button className="back-btn" onClick={() => setPhase('setup')}>{lang === 'de' ? 'Zurueck' : 'Back'}</button>
      </div>
    );
  }

  return (
    <div className="memory-game">
      <div className="memory-hud">
        <span>{lang === 'de' ? 'Zuege' : 'Moves'}: {moves}</span>
        <span>{lang === 'de' ? 'Zeit' : 'Time'}: {formatTime(elapsed)}</span>
      </div>
      <div className="memory-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {cards.map(card => (
          <button
            key={card.id}
            className={`mem-card ${card.flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
            onClick={() => handleCardClick(card.id)}
            disabled={card.matched}
          >
            <div className="mem-card-inner">
              <div className="mem-card-front">?</div>
              <div className="mem-card-back">{card.text}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
