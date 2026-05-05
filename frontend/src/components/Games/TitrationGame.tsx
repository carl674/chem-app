import { useState, useEffect, useRef, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';

/* ─── Chemistry Math ───────────────────────────────────────────── */

interface AcidProfile {
  name: string;
  formula: string;
  Ka: number[];          // dissociation constants (array for polyprotic)
  isStrong: boolean;
  protons: number;       // number of acidic protons
}

const ACIDS: AcidProfile[] = [
  { name: 'HCl',       formula: 'HCl',       Ka: [1e7],              isStrong: true,  protons: 1 },
  { name: 'CH₃COOH',   formula: 'CH3COOH',   Ka: [1.8e-5],          isStrong: false, protons: 1 },
  { name: 'H₃PO₄',    formula: 'H3PO4',     Ka: [7.5e-3, 6.2e-8, 4.8e-13], isStrong: false, protons: 3 },
];

const Kw = 1e-14;

/**
 * Calculate pH for a titration of acid with NaOH.
 * Uses real equilibrium chemistry:
 * - Strong acid: direct H+/OH- excess
 * - Weak monoprotic: Henderson-Hasselbalch in buffer region, hydrolysis at equiv point
 * - Triprotic (H3PO4): simplified treatment using dominant equilibrium
 */
function calculatePH(
  acid: AcidProfile,
  acidConc: number,   // mol/L
  acidVol: number,    // mL
  baseConc: number,   // mol/L
  baseVol: number     // mL
): number {
  const totalVol = (acidVol + baseVol) / 1000; // L
  if (totalVol <= 0) return 7;

  const molesAcid = acidConc * (acidVol / 1000);
  const molesBase = baseConc * (baseVol / 1000);

  if (acid.isStrong) {
    return calcStrongAcidPH(molesAcid, molesBase, totalVol);
  }

  if (acid.protons === 1) {
    return calcWeakMonoproticPH(acid.Ka[0], molesAcid, molesBase, totalVol);
  }

  // Triprotic (H3PO4)
  return calcTriproticPH(acid.Ka, molesAcid, molesBase, totalVol);
}

function calcStrongAcidPH(molesAcid: number, molesBase: number, totalVol: number): number {
  const excess = molesAcid - molesBase;
  if (excess > 1e-10) {
    // Excess H+
    const hConc = excess / totalVol;
    return -Math.log10(hConc);
  } else if (excess < -1e-10) {
    // Excess OH-
    const ohConc = -excess / totalVol;
    const pOH = -Math.log10(ohConc);
    return 14 - pOH;
  }
  return 7.0; // equivalence point
}

function calcWeakMonoproticPH(Ka: number, molesAcid: number, molesBase: number, totalVol: number): number {
  const pKa = -Math.log10(Ka);

  if (molesBase < 1e-10) {
    // Pure weak acid: Ka = x^2 / (C - x)
    const C = molesAcid / totalVol;
    const disc = Ka * Ka + 4 * Ka * C;
    const x = (-Ka + Math.sqrt(disc)) / 2;
    return -Math.log10(Math.max(x, 1e-14));
  }

  if (molesBase < molesAcid * 0.999) {
    // Buffer region: Henderson-Hasselbalch
    const molesHA = molesAcid - molesBase;
    const molesA = molesBase;
    if (molesHA < 1e-12) return pKa + 10;
    return pKa + Math.log10(molesA / molesHA);
  }

  if (molesBase <= molesAcid * 1.001) {
    // At equivalence: A- hydrolysis
    // Kb = Kw / Ka, pH from Kb * C = x^2
    const Cb = molesAcid / totalVol; // concentration of conjugate base
    const Kb = Kw / Ka;
    const x = Math.sqrt(Kb * Cb);
    const pOH = -Math.log10(Math.max(x, 1e-14));
    return 14 - pOH;
  }

  // Past equivalence: excess OH-
  const excessOH = molesBase - molesAcid;
  const ohConc = excessOH / totalVol;
  const pOH = -Math.log10(ohConc);
  return 14 - pOH;
}

function calcTriproticPH(Ka: number[], molesAcid: number, molesBase: number, totalVol: number): number {
  // Simplified: treat as successive equivalence points
  const eq1 = molesAcid;
  const eq2 = molesAcid * 2;
  const eq3 = molesAcid * 3;

  if (molesBase < 1e-10) {
    // Pure triprotic acid
    const C = molesAcid / totalVol;
    const Ka1 = Ka[0];
    const disc = Ka1 * Ka1 + 4 * Ka1 * C;
    const x = (-Ka1 + Math.sqrt(disc)) / 2;
    return -Math.log10(Math.max(x, 1e-14));
  }

  if (molesBase < eq1 * 0.999) {
    // Buffer region 1: H3PO4 / H2PO4-
    const pKa1 = -Math.log10(Ka[0]);
    const molesHA = molesAcid - molesBase;
    const molesA = molesBase;
    if (molesHA < 1e-12) return pKa1 + 10;
    return pKa1 + Math.log10(molesA / molesHA);
  }

  if (molesBase <= eq1 * 1.001) {
    // First equivalence: pH = (pKa1 + pKa2) / 2
    const pKa1 = -Math.log10(Ka[0]);
    const pKa2 = -Math.log10(Ka[1]);
    return (pKa1 + pKa2) / 2;
  }

  if (molesBase < eq2 * 0.999) {
    // Buffer region 2: H2PO4- / HPO4^2-
    const pKa2 = -Math.log10(Ka[1]);
    const molesH2PO4 = eq2 - molesBase;
    const molesHPO4 = molesBase - eq1;
    if (molesH2PO4 < 1e-12) return pKa2 + 10;
    return pKa2 + Math.log10(molesHPO4 / molesH2PO4);
  }

  if (molesBase <= eq2 * 1.001) {
    // Second equivalence: pH = (pKa2 + pKa3) / 2
    const pKa2 = -Math.log10(Ka[1]);
    const pKa3 = -Math.log10(Ka[2]);
    return (pKa2 + pKa3) / 2;
  }

  if (molesBase < eq3 * 0.999) {
    // Buffer region 3: HPO4^2- / PO4^3-
    const pKa3 = -Math.log10(Ka[2]);
    const molesHPO4 = eq3 - molesBase;
    const molesPO4 = molesBase - eq2;
    if (molesHPO4 < 1e-12) return pKa3 + 10;
    return pKa3 + Math.log10(molesPO4 / molesHPO4);
  }

  if (molesBase <= eq3 * 1.001) {
    // Third equivalence
    const Cb = molesAcid / totalVol;
    const Kb = Kw / Ka[2];
    const x = Math.sqrt(Kb * Cb);
    const pOH = -Math.log10(Math.max(x, 1e-14));
    return 14 - pOH;
  }

  // Excess OH-
  const excessOH = molesBase - eq3;
  const ohConc = excessOH / totalVol;
  const pOH = -Math.log10(ohConc);
  return 14 - pOH;
}

/** Equivalence volume for the FIRST equivalence point */
function equivalenceVolume(acidConc: number, acidVol: number, baseConc: number): number {
  return (acidConc * acidVol) / baseConc;
}

/** Get phenolphthalein color based on pH */
function indicatorColor(pH: number): string {
  if (pH < 8.2) return 'rgba(220,220,255,0.35)';        // colorless (slight blue tint for visibility)
  if (pH < 8.5) return 'rgba(255,180,200,0.5)';          // faint pink
  if (pH < 10)  return 'rgba(255,80,130,0.7)';            // pink
  return 'rgba(180,20,80,0.85)';                           // deep magenta
}

function flaskLiquidColor(pH: number): string {
  if (pH < 8.2) return '#c8d8ff';
  if (pH < 8.5) return '#f5b8cc';
  if (pH < 10)  return '#f06090';
  return '#b01450';
}

/* ─── Types ────────────────────────────────────────────────────── */

type Difficulty = 'easy' | 'medium' | 'hard';

interface Challenge {
  acid: AcidProfile;
  acidConc: number;
  acidVol: number;
  baseConc: number;
  equivVol: number;
}

type GamePhase = 'setup' | 'playing' | 'result';

function randomBetween(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) * 1000) / 1000;
}

function generateChallenge(difficulty: Difficulty): Challenge {
  let acid: AcidProfile;
  if (difficulty === 'easy') {
    acid = ACIDS[0]; // HCl
  } else {
    // medium/hard: weak acids
    acid = ACIDS[Math.random() < 0.5 ? 1 : 2];
  }
  const acidConc = randomBetween(0.05, 0.2);
  const acidVol = randomBetween(20, 30);
  const baseConc = 0.1;
  const equivVol = equivalenceVolume(acidConc, acidVol, baseConc);

  return { acid, acidConc, acidVol, baseConc, equivVol };
}

/* ─── Drop Animation ───────────────────────────────────────────── */

interface Drop {
  id: number;
  x: number;
  y: number;
  startTime: number;
}

/* ─── Component ────────────────────────────────────────────────── */

export default function TitrationGame() {
  const { lang } = useLang();
  const T = (k: string) => td(k, lang);

  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [phase, setPhase] = useState<GamePhase>('setup');
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [addedVolume, setAddedVolume] = useState(0);
  const [drops, setDrops] = useState<Drop[]>([]);
  const dropIdRef = useRef(0);
  const streamIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [streaming, setStreaming] = useState(false);

  const currentPH = challenge
    ? calculatePH(challenge.acid, challenge.acidConc, challenge.acidVol, challenge.baseConc, addedVolume)
    : 7;

  const buretteMaxVol = 50;
  const buretteLevel = Math.min(addedVolume / buretteMaxVol, 1);

  /* ─── Add volume helpers ───────────────────────────────── */

  const addVolume = useCallback((vol: number) => {
    if (phase !== 'playing') return;
    setAddedVolume(prev => Math.round((prev + vol) * 1000) / 1000);

    // spawn a drop
    dropIdRef.current += 1;
    const newDrop: Drop = {
      id: dropIdRef.current,
      x: 230 + (Math.random() - 0.5) * 4,
      y: 195,
      startTime: Date.now(),
    };
    setDrops(prev => [...prev, newDrop]);
    setTimeout(() => {
      setDrops(prev => prev.filter(d => d.id !== newDrop.id));
    }, 600);
  }, [phase]);

  const startStream = useCallback(() => {
    if (phase !== 'playing' || streaming) return;
    setStreaming(true);
    streamIntervalRef.current = setInterval(() => {
      addVolume(0.05);
    }, 100);
  }, [phase, streaming, addVolume]);

  const stopStream = useCallback(() => {
    setStreaming(false);
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
      streamIntervalRef.current = null;
    }
  }, []);

  /* ─── Keyboard ─────────────────────────────────────────── */

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (phase !== 'playing') return;
      if (e.code === 'Space') { e.preventDefault(); addVolume(0.1); }
      else if (e.code === 'Enter') { e.preventDefault(); addVolume(1); }
      else if (e.code === 'ArrowUp') {
        e.preventDefault();
        if (!streaming) startStream();
      }
    };
    const upHandler = (e: KeyboardEvent) => {
      if (e.code === 'ArrowUp') { stopStream(); }
    };
    window.addEventListener('keydown', handler);
    window.addEventListener('keyup', upHandler);
    return () => {
      window.removeEventListener('keydown', handler);
      window.removeEventListener('keyup', upHandler);
    };
  }, [phase, addVolume, streaming, startStream, stopStream]);

  // Cleanup stream on unmount
  useEffect(() => {
    return () => { if (streamIntervalRef.current) clearInterval(streamIntervalRef.current); };
  }, []);

  /* ─── Game control ─────────────────────────────────────── */

  const startGame = () => {
    const c = generateChallenge(difficulty);
    setChallenge(c);
    setAddedVolume(0);
    setDrops([]);
    setPhase('playing');
  };

  const stopAndCheck = () => {
    stopStream();
    setPhase('result');
  };

  /* ─── Scoring ──────────────────────────────────────────── */

  const getResult = () => {
    if (!challenge) return { pctError: 0, score: 0, rating: '', stars: '' };
    const pctError = Math.abs(addedVolume - challenge.equivVol) / challenge.equivVol * 100;
    let score = Math.max(0, Math.round(100 - pctError * 10));
    let rating: string;
    let stars: string;
    if (pctError < 0.5) { rating = T('game.perfect'); stars = '\u2605\u2605\u2605'; }
    else if (pctError < 2) { rating = T('game.great'); stars = '\u2605\u2605'; score = Math.min(score, 95); }
    else if (pctError < 5) { rating = T('game.notBad'); stars = '\u2605'; score = Math.min(score, 80); }
    else { rating = T('game.tryAgain'); stars = ''; }
    return { pctError, score, rating, stars };
  };

  /* ─── Render helpers ───────────────────────────────────── */

  const showPHMeter = difficulty !== 'hard';

  const renderSetup = () => (
    <div className="titration-setup">
      <h2>{T('game.titration')}</h2>
      <p className="titration-desc">
        {lang === 'de'
          ? 'Neutralisiere die Saeure so praezise wie moeglich! Finde den Aequivalenzpunkt.'
          : 'Neutralize the acid as precisely as possible! Find the equivalence point.'}
      </p>
      <div className="difficulty-select">
        <label>{T('quiz.difficulty')}:</label>
        <div className="diff-buttons">
          {(['easy', 'medium', 'hard'] as Difficulty[]).map(d => (
            <button
              key={d}
              className={`diff-btn ${difficulty === d ? 'active' : ''}`}
              onClick={() => setDifficulty(d)}
            >
              {T(`quiz.${d}`)}
            </button>
          ))}
        </div>
        <div className="diff-info">
          {difficulty === 'easy' && (lang === 'de'
            ? 'Starke Saeure, scharfer Endpunkt, pH-Meter sichtbar'
            : 'Strong acid, sharp endpoint, pH meter visible')}
          {difficulty === 'medium' && (lang === 'de'
            ? 'Schwache Saeure, gradueller Uebergang, pH-Meter sichtbar'
            : 'Weak acid, gradual transition, pH meter visible')}
          {difficulty === 'hard' && (lang === 'de'
            ? 'Schwache Saeure, KEIN pH-Meter! Nur Farbaenderung.'
            : 'Weak acid, NO pH meter! Rely on color change only.')}
        </div>
      </div>
      <button className="start-btn" onClick={startGame}>
        {T('quiz.start')}
      </button>
    </div>
  );

  const renderSVG = () => {
    if (!challenge) return null;
    const liqColor = flaskLiquidColor(currentPH);
    const indColor = indicatorColor(currentPH);

    // Burette liquid level (drains from top)
    const buretteTop = 30;
    const buretteBottom = 185;
    const buretteHeight = buretteBottom - buretteTop;
    const liquidTop = buretteTop + buretteHeight * buretteLevel;

    return (
      <svg viewBox="0 0 600 500" className="titration-svg" aria-label="Titration apparatus">
        {/* Background */}
        <rect x="0" y="0" width="600" height="500" fill="transparent" />

        {/* ── Burette ── */}
        {/* Stand */}
        <rect x="200" y="10" width="6" height="390" rx="2" fill="#888" />
        <rect x="170" y="390" width="70" height="8" rx="3" fill="#888" />
        {/* Clamp */}
        <rect x="205" y="25" width="30" height="6" rx="2" fill="#666" />
        {/* Glass tube */}
        <rect x="220" y={buretteTop} width="20" height={buretteHeight + 10} rx="2" fill="rgba(200,220,255,0.15)" stroke="#89a" strokeWidth="1" />
        {/* Liquid in burette */}
        <rect x="221" y={liquidTop} width="18" height={buretteBottom - liquidTop} rx="1" fill="rgba(60,120,255,0.5)" />
        {/* Graduated marks */}
        {Array.from({ length: 11 }, (_, i) => {
          const y = buretteTop + (buretteHeight / 10) * i;
          return (
            <g key={i}>
              <line x1="218" y1={y} x2="222" y2={y} stroke="#aaa" strokeWidth="0.8" />
              <text x="214" y={y + 3} fontSize="7" fill="#aaa" textAnchor="end">{i * 5}</text>
            </g>
          );
        })}
        {/* Stopcock */}
        <rect x="225" y="190" width="10" height="6" rx="2" fill={streaming ? '#f44' : '#888'} />
        {/* Burette tip */}
        <line x1="230" y1="196" x2="230" y2="210" stroke="#89a" strokeWidth="2" />

        {/* ── Drops ── */}
        {drops.map(drop => {
          const elapsed = (Date.now() - drop.startTime) / 600;
          const dy = elapsed * 120;
          const opacity = 1 - elapsed;
          return (
            <circle
              key={drop.id}
              cx={drop.x}
              cy={drop.y + dy}
              r={2.5}
              fill="rgba(60,120,255,0.8)"
              opacity={Math.max(0, opacity)}
            />
          );
        })}

        {/* Stream line when stopcock is open */}
        {streaming && (
          <line x1="230" y1="210" x2="230" y2="310" stroke="rgba(60,120,255,0.4)" strokeWidth="1.5" strokeDasharray="4 3">
            <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="0.3s" repeatCount="indefinite" />
          </line>
        )}

        {/* ── Erlenmeyer Flask ── */}
        <polygon
          points="195,395 265,395 290,345 275,310 185,310 170,345"
          fill="none" stroke="#89a" strokeWidth="1.5" strokeLinejoin="round"
        />
        {/* Flask neck */}
        <rect x="218" y="290" width="24" height="22" rx="2" fill="none" stroke="#89a" strokeWidth="1.2" />
        {/* Liquid in flask */}
        <polygon
          points="198,393 262,393 287,346 276,314 184,314 173,346"
          fill={liqColor}
          opacity="0.85"
        />
        {/* Ripple animation when drops land */}
        {drops.length > 0 && (
          <ellipse cx="230" cy="320" rx="15" ry="3" fill="none" stroke={liqColor} strokeWidth="0.8" opacity="0.6">
            <animate attributeName="rx" from="5" to="25" dur="0.6s" repeatCount="1" />
            <animate attributeName="opacity" from="0.8" to="0" dur="0.6s" repeatCount="1" />
          </ellipse>
        )}

        {/* ── pH Meter (right side) ── */}
        {showPHMeter && (
          <g>
            <rect x="380" y="80" width="160" height="100" rx="10" fill="#1a1a2e" stroke="#444" strokeWidth="2" />
            <text x="460" y="110" textAnchor="middle" fontSize="12" fill="#888">pH Meter</text>
            <text x="460" y="155" textAnchor="middle" fontSize="36" fontFamily="monospace" fontWeight="bold" fill="#0f0">
              {currentPH.toFixed(2)}
            </text>
          </g>
        )}

        {/* ── pH Color Strip (bottom) ── */}
        <g>
          <text x="380" y="220" fontSize="11" fill="#aaa">Indicator:</text>
          <rect x="380" y="230" width="160" height="24" rx="6" fill={indColor} stroke="#555" strokeWidth="1" />
          <text x="460" y="247" textAnchor="middle" fontSize="10" fill={currentPH > 8.2 ? '#fff' : '#666'}>
            {currentPH < 8.2 ? (lang === 'de' ? 'Farblos' : 'Colorless') :
             currentPH < 8.5 ? (lang === 'de' ? 'Schwach rosa' : 'Faint pink') :
             currentPH < 10 ? (lang === 'de' ? 'Rosa' : 'Pink') :
             (lang === 'de' ? 'Tief magenta' : 'Deep magenta')}
          </text>
        </g>

        {/* ── Info panel ── */}
        <g>
          <text x="380" y="290" fontSize="11" fill="#aaa">
            {lang === 'de' ? 'Saeure' : 'Acid'}: {challenge.acid.name}
          </text>
          <text x="380" y="308" fontSize="11" fill="#aaa">
            c = {challenge.acidConc.toFixed(3)} M, V = {challenge.acidVol.toFixed(1)} mL
          </text>
          <text x="380" y="326" fontSize="11" fill="#aaa">
            {lang === 'de' ? 'Titrant' : 'Titrant'}: NaOH ({challenge.baseConc} M)
          </text>
          <text x="380" y="354" fontSize="13" fill="#6cf" fontWeight="bold">
            {lang === 'de' ? 'Zugegeben' : 'Added'}: {addedVolume.toFixed(2)} mL
          </text>
        </g>
      </svg>
    );
  };

  const renderControls = () => (
    <div className="titration-controls">
      <button className="ctrl-btn drop-btn" onClick={() => addVolume(0.1)} disabled={phase !== 'playing'}>
        {lang === 'de' ? 'Tropfen' : 'Add Drop'} (+0.1 mL)
      </button>
      <button className="ctrl-btn ml1-btn" onClick={() => addVolume(1)} disabled={phase !== 'playing'}>
        +1 mL
      </button>
      <button className="ctrl-btn ml5-btn" onClick={() => addVolume(5)} disabled={phase !== 'playing'}>
        +5 mL
      </button>
      <button
        className={`ctrl-btn stream-btn ${streaming ? 'active' : ''}`}
        onMouseDown={startStream}
        onMouseUp={stopStream}
        onMouseLeave={stopStream}
        onTouchStart={startStream}
        onTouchEnd={stopStream}
        disabled={phase !== 'playing'}
      >
        {streaming
          ? (lang === 'de' ? 'Hahn offen...' : 'Flowing...')
          : (lang === 'de' ? 'Hahn oeffnen' : 'Open Stopcock')}
      </button>
      <button className="ctrl-btn stop-btn" onClick={stopAndCheck} disabled={phase !== 'playing'}>
        {lang === 'de' ? 'Stopp & Pruefen' : 'Stop & Check'}
      </button>
      <div className="keyboard-hints">
        <span>Space = {lang === 'de' ? 'Tropfen' : 'Drop'}</span>
        <span>Enter = 1 mL</span>
        <span>{'\u2191'} = {lang === 'de' ? 'Strom' : 'Stream'}</span>
      </div>
    </div>
  );

  const renderResult = () => {
    if (!challenge) return null;
    const { pctError, score, rating, stars } = getResult();
    return (
      <div className="titration-result">
        <h3>{rating} {stars}</h3>
        <div className="result-details">
          <div className="result-row">
            <span>{lang === 'de' ? 'Dein Endpunkt' : 'Your endpoint'}:</span>
            <span className="val">{addedVolume.toFixed(2)} mL</span>
          </div>
          <div className="result-row">
            <span>{lang === 'de' ? 'Wahrer Aequivalenzpunkt' : 'True equivalence point'}:</span>
            <span className="val">{challenge.equivVol.toFixed(2)} mL</span>
          </div>
          <div className="result-row">
            <span>{lang === 'de' ? 'Prozentfehler' : '% Error'}:</span>
            <span className="val">{pctError.toFixed(2)}%</span>
          </div>
          <div className="result-row">
            <span>{T('game.score')}:</span>
            <span className="val score-val">{score}/100</span>
          </div>
          <div className="result-row">
            <span>pH {lang === 'de' ? 'bei Stopp' : 'at stop'}:</span>
            <span className="val">{currentPH.toFixed(2)}</span>
          </div>
        </div>
        <button className="start-btn" onClick={startGame}>
          {T('game.playAgain')}
        </button>
        <button className="back-btn" onClick={() => setPhase('setup')}>
          {lang === 'de' ? 'Zurueck' : 'Back'}
        </button>
      </div>
    );
  };

  if (phase === 'setup') return renderSetup();

  return (
    <div className="titration-game">
      {renderSVG()}
      {phase === 'playing' && renderControls()}
      {phase === 'result' && renderResult()}
    </div>
  );
}
