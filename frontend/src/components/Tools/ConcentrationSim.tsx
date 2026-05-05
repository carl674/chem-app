import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

/* ------------------------------------------------------------------ */
/*  Helper: interpolate colour between light-cyan and dark-blue       */
/* ------------------------------------------------------------------ */
function concColor(concentration: number, maxConc: number): string {
  const t = Math.min(concentration / maxConc, 1);
  const r = Math.round(180 - t * 160);
  const g = Math.round(220 - t * 140);
  const b = Math.round(255 - t * 40);
  return `rgb(${r},${g},${b})`;
}

/* ------------------------------------------------------------------ */
/*  Animated particles hook                                            */
/* ------------------------------------------------------------------ */
interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
}

function useAnimatedParticles(
  count: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  active: boolean,
) {
  const particlesRef = useRef<Particle[]>([]);
  const [positions, setPositions] = useState<{ x: number; y: number }[]>([]);
  const rafRef = useRef<number>(0);

  // Regenerate when count / bounds change
  useEffect(() => {
    const capped = Math.min(count, 200);
    const w = xMax - xMin;
    const h = yMax - yMin;
    if (w <= 0 || h <= 0 || capped <= 0) {
      particlesRef.current = [];
      setPositions([]);
      return;
    }
    particlesRef.current = Array.from({ length: capped }, () => {
      const bx = xMin + Math.random() * w;
      const by = yMin + Math.random() * h;
      return {
        x: bx,
        y: by,
        baseX: bx,
        baseY: by,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      };
    });
    setPositions(particlesRef.current.map(p => ({ x: p.x, y: p.y })));
  }, [count, xMin, xMax, yMin, yMax]);

  // Animation loop
  useEffect(() => {
    if (!active) return;
    let running = true;
    const animate = () => {
      if (!running) return;
      const ps = particlesRef.current;
      const h = yMax - yMin;
      for (const p of ps) {
        p.x += p.vx;
        p.y += p.vy;
        // gentle spring back to base
        p.vx += (p.baseX - p.x) * 0.002 + (Math.random() - 0.5) * 0.08;
        p.vy += (p.baseY - p.y) * 0.002 + (Math.random() - 0.5) * 0.08;
        p.vx *= 0.98;
        p.vy *= 0.98;
        // clamp
        if (p.x < xMin) { p.x = xMin; p.vx = Math.abs(p.vx); }
        if (p.x > xMax) { p.x = xMax; p.vx = -Math.abs(p.vx); }
        if (p.y < yMin) { p.y = yMin; p.vy = Math.abs(p.vy); }
        if (p.y > yMax && h > 0) { p.y = yMax; p.vy = -Math.abs(p.vy); }
      }
      setPositions(ps.map(p => ({ x: p.x, y: p.y })));
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [active, xMin, xMax, yMin, yMax]);

  return positions;
}

/* ------------------------------------------------------------------ */
/*  Beaker SVG component                                               */
/* ------------------------------------------------------------------ */
interface BeakerProps {
  volume: number;
  maxVolume: number;
  concentration: number;
  maxConc: number;
  label: string;
  width?: number;
  height?: number;
}

function BeakerWithParticles({ volume, maxVolume, concentration, maxConc, label, width = 180, height = 240 }: BeakerProps) {
  const beakerPad = 16;
  const beakerW = width - beakerPad * 2;
  const beakerH = height * 0.72;
  const beakerY = height - beakerH - 10;
  const fillRatio = Math.min(volume / maxVolume, 1);
  const fillH = fillRatio * beakerH * 0.92;
  const fillY = beakerY + beakerH - fillH;

  const numParticles = Math.round(concentration * volume * 4);
  const opacity = 0.3 + Math.min(concentration / maxConc, 1) * 0.6;
  const color = concColor(concentration, maxConc);

  const positions = useAnimatedParticles(
    numParticles,
    beakerPad + 6,
    beakerPad + beakerW - 6,
    fillY + 4,
    beakerY + beakerH - 4,
    fillH > 2,
  );

  return (
    <div className="conc-beaker-wrap">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id={`glass-${label}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.03)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
          </linearGradient>
          <filter id={`glow-${label}`}>
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Beaker body */}
        <rect
          x={beakerPad} y={beakerY}
          width={beakerW} height={beakerH}
          rx={6} ry={6}
          fill={`url(#glass-${label})`}
          stroke="#445"
          strokeWidth={1.5}
        />

        {/* Liquid */}
        {fillH > 0 && (
          <rect
            x={beakerPad + 2} y={fillY}
            width={beakerW - 4} height={fillH}
            rx={4}
            fill={color}
            opacity={opacity}
          />
        )}

        {/* Particles */}
        {positions.map((p, i) => (
          <circle
            key={i}
            cx={p.x} cy={p.y}
            r={2}
            fill="#fff"
            opacity={0.7}
            filter={`url(#glow-${label})`}
          />
        ))}

        {/* Glass highlight */}
        <rect
          x={beakerPad + 3} y={beakerY + 2}
          width={6} height={beakerH - 4}
          rx={3}
          fill="rgba(255,255,255,0.07)"
        />

        {/* Rim */}
        <line x1={beakerPad - 4} y1={beakerY} x2={beakerPad + beakerW + 4} y2={beakerY} stroke="#556" strokeWidth={2} strokeLinecap="round" />

        {/* Label */}
        <text x={width / 2} y={height - 2} textAnchor="middle" fill="#8899aa" fontSize={11} fontWeight={600}>{label}</text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Test-tube SVG for serial dilution                                  */
/* ------------------------------------------------------------------ */
function TestTube({ concentration, maxConc, label, width = 50, height = 140 }: {
  concentration: number; maxConc: number; label: string; width?: number; height?: number;
}) {
  const tubeW = 26;
  const tubeH = height * 0.6;
  const tubeX = (width - tubeW) / 2;
  const tubeY = 16;
  const fillH = tubeH * 0.8;
  const fillY = tubeY + tubeH - fillH;
  const opacity = 0.25 + Math.min(concentration / maxConc, 1) * 0.65;
  const color = concColor(concentration, maxConc);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {/* Tube body */}
      <rect x={tubeX} y={tubeY} width={tubeW} height={tubeH} rx={tubeW / 2} fill="rgba(255,255,255,0.05)" stroke="#445" strokeWidth={1} />
      {/* Liquid */}
      <clipPath id={`clip-tube-${label}`}>
        <rect x={tubeX + 1} y={fillY} width={tubeW - 2} height={fillH + tubeW / 2} rx={tubeW / 2 - 1} />
      </clipPath>
      <rect x={tubeX + 1} y={fillY} width={tubeW - 2} height={fillH} rx={2} fill={color} opacity={opacity} clipPath={`url(#clip-tube-${label})`} />
      {/* Rim */}
      <line x1={tubeX - 2} y1={tubeY} x2={tubeX + tubeW + 2} y2={tubeY} stroke="#667" strokeWidth={2} strokeLinecap="round" />
      {/* Label */}
      <text x={width / 2} y={height - 4} textAnchor="middle" fill="#8899aa" fontSize={9} fontWeight={600}>{label}</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Arrow between tubes                                               */
/* ------------------------------------------------------------------ */
function TubeArrow({ height = 140 }: { height?: number }) {
  const y = height * 0.35;
  return (
    <svg width={24} height={height} viewBox={`0 0 24 ${height}`}>
      <line x1={2} y1={y} x2={18} y2={y} stroke="#00d4ff" strokeWidth={1.5} />
      <polygon points={`18,${y - 4} 22,${y} 18,${y + 4}`} fill="#00d4ff" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Molarity visual — dissolving chunks                                */
/* ------------------------------------------------------------------ */
interface Chunk { x: number; y: number; size: number; }

function MolarityBeaker({ solute, molarMass, volumeL, width = 220, height = 260 }: {
  solute: number; molarMass: number; volumeL: number; width?: number; height?: number;
}) {
  const molarity = molarMass > 0 && volumeL > 0 ? solute / molarMass / volumeL : 0;
  const beakerPad = 20;
  const beakerW = width - beakerPad * 2;
  const beakerH = height * 0.68;
  const beakerY = height - beakerH - 16;
  const fillRatio = Math.min(volumeL / 2, 1);
  const fillH = fillRatio * beakerH * 0.9;
  const fillY = beakerY + beakerH - fillH;

  // dissolving animation progress
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(0);
  const startRef = useRef(0);

  const restart = useCallback(() => {
    setProgress(0);
    startRef.current = performance.now();
    const run = (now: number) => {
      const elapsed = now - startRef.current;
      const p = Math.min(elapsed / 3000, 1);
      setProgress(p);
      if (p < 1) rafRef.current = requestAnimationFrame(run);
    };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(run);
  }, []);

  useEffect(() => { restart(); return () => cancelAnimationFrame(rafRef.current); }, [solute, molarMass, volumeL, restart]);

  // Chunks shrink as progress goes up; particles appear
  const chunkCount = Math.min(Math.round(solute / Math.max(molarMass, 1) * 40), 20);
  const chunks: Chunk[] = useMemo(() =>
    Array.from({ length: chunkCount }, () => ({
      x: beakerPad + 10 + Math.random() * (beakerW - 20),
      y: fillY + 10 + Math.random() * Math.max(fillH - 20, 10),
      size: 5 + Math.random() * 4,
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chunkCount, fillY, fillH],
  );

  const particleCount = Math.min(Math.round(molarity * 60), 150);
  const particles = useMemo(() =>
    Array.from({ length: particleCount }, () => ({
      x: beakerPad + 8 + Math.random() * (beakerW - 16),
      y: fillY + 6 + Math.random() * Math.max(fillH - 12, 4),
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [particleCount, fillY, fillH],
  );

  const color = concColor(molarity, 5);
  const opacity = 0.3 + Math.min(molarity / 5, 1) * 0.55;

  return (
    <div className="conc-beaker-wrap">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <filter id="molglow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Beaker */}
        <rect x={beakerPad} y={beakerY} width={beakerW} height={beakerH} rx={6} fill="rgba(255,255,255,0.06)" stroke="#445" strokeWidth={1.5} />
        {/* Liquid */}
        {fillH > 0 && <rect x={beakerPad + 2} y={fillY} width={beakerW - 4} height={fillH} rx={4} fill={color} opacity={opacity} />}
        {/* Dissolving chunks */}
        {chunks.map((c, i) => {
          const s = c.size * (1 - progress);
          if (s < 0.5) return null;
          return <rect key={`c${i}`} x={c.x - s / 2} y={c.y - s / 2} width={s} height={s} rx={2} fill="#ffa040" opacity={0.8} />;
        })}
        {/* Dissolved particles */}
        {particles.map((p, i) => (
          <circle key={`p${i}`} cx={p.x} cy={p.y} r={2} fill="#fff" opacity={progress * 0.7} filter="url(#molglow)" />
        ))}
        {/* Rim */}
        <line x1={beakerPad - 4} y1={beakerY} x2={beakerPad + beakerW + 4} y2={beakerY} stroke="#556" strokeWidth={2} strokeLinecap="round" />
        {/* Label */}
        <text x={width / 2} y={height - 2} textAnchor="middle" fill="#00d4ff" fontSize={13} fontWeight={700}>
          {molarity.toFixed(3)} mol/L
        </text>
      </svg>
      <button className="conc-replay-btn" onClick={restart}>&#x21bb; Replay</button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Slider                                                             */
/* ------------------------------------------------------------------ */
function CSlider({ label, value, min, max, step, unit, onChange }: {
  label: string; value: number; min: number; max: number; step: number; unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="conc-slider">
      <label>{label}</label>
      <input
        type="range" min={min} max={max} step={step}
        value={value}
        onChange={e => onChange(+e.target.value)}
      />
      <span className="conc-slider-val">{value} {unit}</span>
    </div>
  );
}

/* ================================================================== */
/*  Main component                                                     */
/* ================================================================== */
type SubTab = 'dilution' | 'serial' | 'molarity';

export default function ConcentrationSim() {
  const { lang } = useLang();
  const en = lang === 'en';

  const [subTab, setSubTab] = useState<SubTab>('dilution');

  // ---- Dilution state ----
  const [c1, setC1] = useState(2);
  const [v1, setV1] = useState(100);
  const [v2, setV2] = useState(400);
  const c2 = v2 > 0 ? (c1 * v1) / v2 : 0;

  // ---- Serial dilution state ----
  const [sdConc, setSdConc] = useState(1);
  const [sdFactor, setSdFactor] = useState(2);
  const [sdSteps, setSdSteps] = useState(6);
  const serialConcs = useMemo(() => {
    const arr: number[] = [sdConc];
    for (let i = 1; i < sdSteps; i++) arr.push(arr[i - 1] / sdFactor);
    return arr;
  }, [sdConc, sdFactor, sdSteps]);

  // ---- Molarity state ----
  const [solMass, setSolMass] = useState(10);
  const [molarMass, setMolarMass] = useState(58.44);
  const [volL, setVolL] = useState(0.5);

  /* ---- render helpers ---- */
  const renderDilution = () => (
    <div className="conc-section">
      <h3>{en ? 'Dilution Simulator' : 'Verduennungs-Simulator'}</h3>
      <p className="conc-formula">C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub></p>
      <div className="conc-sliders">
        <CSlider label={`C₁ (${en ? 'Initial Conc.' : 'Anfangskonz.'})`} value={c1} min={0.01} max={5} step={0.01} unit="mol/L" onChange={setC1} />
        <CSlider label={`V₁ (${en ? 'Initial Vol.' : 'Anfangsvolumen'})`} value={v1} min={1} max={500} step={1} unit="mL" onChange={setV1} />
        <CSlider label={`V₂ (${en ? 'Final Vol.' : 'Endvolumen'})`} value={v2} min={1} max={1000} step={1} unit="mL" onChange={setV2} />
      </div>
      <div className="conc-result-row">
        <span>C₂ = C₁ · V₁ / V₂ = <strong>{c2.toFixed(4)} mol/L</strong></span>
      </div>
      <div className="conc-beakers">
        <BeakerWithParticles volume={v1} maxVolume={1000} concentration={c1} maxConc={5} label={en ? 'Before' : 'Vorher'} />
        <div className="conc-arrow">&#x2192;</div>
        <BeakerWithParticles volume={v2} maxVolume={1000} concentration={c2} maxConc={5} label={en ? 'After' : 'Nachher'} />
      </div>
    </div>
  );

  const renderSerial = () => (
    <div className="conc-section">
      <h3>{en ? 'Serial Dilution' : 'Verdünnungsreihe'}</h3>
      <div className="conc-sliders">
        <CSlider label={en ? 'Starting Conc.' : 'Startkonz.'} value={sdConc} min={0.01} max={5} step={0.01} unit="mol/L" onChange={setSdConc} />
        <CSlider label={en ? 'Dilution Factor' : 'Verdünnungsfaktor'} value={sdFactor} min={2} max={10} step={1} unit={'×'} onChange={setSdFactor} />
        <CSlider label={en ? 'Steps' : 'Schritte'} value={sdSteps} min={2} max={10} step={1} unit="" onChange={setSdSteps} />
      </div>
      <div className="conc-serial-row">
        {serialConcs.map((c, i) => (
          <div key={i} className="conc-serial-item">
            <TestTube concentration={c} maxConc={sdConc} label={c >= 0.01 ? c.toFixed(2) : c.toExponential(1)} />
            {i < serialConcs.length - 1 && <TubeArrow />}
          </div>
        ))}
      </div>
      <p className="conc-serial-note">
        {en
          ? `1:${sdFactor} dilution — each step reduces concentration by ${sdFactor}×`
          : `1:${sdFactor} Verdünnung — jeder Schritt reduziert die Konzentration um ${sdFactor}×`}
      </p>
    </div>
  );

  const renderMolarity = () => {
    const molarity = molarMass > 0 && volL > 0 ? solMass / molarMass / volL : 0;
    return (
      <div className="conc-section">
        <h3>{en ? 'Molarity Visual' : 'Molarität visualisiert'}</h3>
        <p className="conc-formula">M = m / (MW · V)</p>
        <div className="conc-sliders">
          <CSlider label={en ? 'Solute Mass' : 'Masse des Stoffes'} value={solMass} min={0.1} max={100} step={0.1} unit="g" onChange={setSolMass} />
          <CSlider label={en ? 'Molar Mass' : 'Molare Masse'} value={molarMass} min={1} max={500} step={0.1} unit="g/mol" onChange={setMolarMass} />
          <CSlider label={en ? 'Volume' : 'Volumen'} value={volL} min={0.01} max={2} step={0.01} unit="L" onChange={setVolL} />
        </div>
        <div className="conc-result-row">
          <span>M = {solMass} / ({molarMass} × {volL}) = <strong>{molarity.toFixed(4)} mol/L</strong></span>
        </div>
        <div className="conc-beakers">
          <MolarityBeaker solute={solMass} molarMass={molarMass} volumeL={volL} />
        </div>
      </div>
    );
  };

  return (
    <div className="conc-sim">
      <h2>{en ? 'Concentration & Dilution Simulator' : 'Konzentrations- & Verdünnungs-Simulator'}</h2>

      <div className="conc-tabs">
        {([
          ['dilution', en ? 'Dilution' : 'Verdünnung'],
          ['serial', en ? 'Serial Dilution' : 'Verdünnungsreihe'],
          ['molarity', en ? 'Molarity' : 'Molarität'],
        ] as [SubTab, string][]).map(([id, lbl]) => (
          <button key={id} className={subTab === id ? 'active' : ''} onClick={() => setSubTab(id)}>{lbl}</button>
        ))}
      </div>

      {subTab === 'dilution' && renderDilution()}
      {subTab === 'serial' && renderSerial()}
      {subTab === 'molarity' && renderMolarity()}
    </div>
  );
}
