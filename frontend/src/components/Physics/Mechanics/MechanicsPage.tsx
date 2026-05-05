import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import './Mechanics.css';
import CollisionSimulator from './CollisionSimulator';
import InclinedPlane from './InclinedPlane';
import PendulumSimulator from './PendulumSimulator';
import EnergyConservation from './EnergyConservation';
import KinematicsLearn from './KinematicsLearn';
import MomentumLearn from './MomentumLearn';

/* ═══════════════════════════════════════════════════════════════════════
   Tab 1 — Newton's Laws (visual cards with animation)
   ═══════════════════════════════════════════════════════════════════════ */

function NewtonsLawsTab() {
  const { lang } = useLang();
  const [fma, setFma] = useState({ m: 10, a: 3 });

  const laws = [
    {
      num: 1,
      title_en: "Newton's 1st Law — Inertia",
      title_de: 'Newtons 1. Gesetz — Traegheit',
      text_en: 'An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted on by a net external force.',
      text_de: 'Ein Koerper verharrt im Zustand der Ruhe oder der gleichfoermigen Bewegung, solange keine resultierende aeussere Kraft auf ihn wirkt.',
      formula: 'ΣF = 0  =>  a = 0  =>  v = const',
      svg: (
        <svg viewBox="0 0 260 70" className="mech-law-svg">
          <rect x="5" y="50" width="250" height="4" rx="2" fill="#1e1e3a" />
          <circle cx="40" cy="42" r="10" fill="#00d4ff" opacity="0.85">
            <animate attributeName="cx" values="40;220;220" dur="3s" repeatCount="indefinite" />
          </circle>
          <text x="130" y="20" fill="#888" fontSize="10" textAnchor="middle">v = const (no friction)</text>
        </svg>
      ),
    },
    {
      num: 2,
      title_en: "Newton's 2nd Law — F = ma",
      title_de: 'Newtons 2. Gesetz — F = ma',
      text_en: 'The net force on an object equals its mass times its acceleration. More mass needs more force for the same acceleration.',
      text_de: 'Die resultierende Kraft auf einen Koerper ist gleich seiner Masse mal seiner Beschleunigung.',
      formula: 'F = m · a',
      interactive: true,
      svg: (
        <svg viewBox="0 0 260 70" className="mech-law-svg">
          <rect x="90" y="25" width="30" height="24" rx="4" fill="#4466ff" opacity="0.7" />
          <text x="105" y="41" fill="#fff" fontSize="10" textAnchor="middle">m</text>
          <line x1="20" y1="37" x2="86" y2="37" stroke="#ff6644" strokeWidth="3" markerEnd="url(#arrF2)" />
          <text x="50" y="28" fill="#ff6644" fontSize="10" fontWeight="bold">F</text>
          <line x1="124" y1="37" x2="200" y2="37" stroke="#00d4ff" strokeWidth="2" strokeDasharray="5,3" markerEnd="url(#arrA2)" />
          <text x="160" y="28" fill="#00d4ff" fontSize="10" fontWeight="bold">a</text>
          <defs>
            <marker id="arrF2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#ff6644" /></marker>
            <marker id="arrA2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#00d4ff" /></marker>
          </defs>
        </svg>
      ),
    },
    {
      num: 3,
      title_en: "Newton's 3rd Law — Action & Reaction",
      title_de: 'Newtons 3. Gesetz — Actio & Reactio',
      text_en: 'For every action force there is an equal and opposite reaction force. Rocket exhaust pushes down, rocket goes up; swimmer pushes water back, water pushes swimmer forward.',
      text_de: 'Zu jeder Kraft (Actio) gibt es eine gleich grosse, entgegengesetzte Kraft (Reactio). Raketenabgase druecken nach unten, Rakete steigt; Schwimmer drueckt Wasser zurueck, Wasser drueckt Schwimmer vorwaerts.',
      formula: 'F_AB = -F_BA',
      svg: (
        <svg viewBox="0 0 260 80" className="mech-law-svg">
          <rect x="40" y="20" width="16" height="30" rx="4" fill="#ff6644" opacity="0.8" />
          <polygon points="44,20 56,20 48,10" fill="#ff6644" opacity="0.8" />
          <line x1="48" y1="52" x2="48" y2="72" stroke="#ffaa44" strokeWidth="3" markerEnd="url(#arr3d)" />
          <line x1="48" y1="18" x2="48" y2="4" stroke="#00d4ff" strokeWidth="3" markerEnd="url(#arr3u)" />
          <text x="60" y="68" fill="#ffaa44" fontSize="8">exhaust</text>
          <text x="58" y="12" fill="#00d4ff" fontSize="8">thrust</text>
          <ellipse cx="170" cy="45" rx="20" ry="10" fill="#4466ff" opacity="0.6" />
          <line x1="192" y1="45" x2="220" y2="45" stroke="#ffaa44" strokeWidth="2" markerEnd="url(#arr3r)" />
          <line x1="148" y1="45" x2="120" y2="45" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arr3l)" />
          <text x="200" y="38" fill="#ffaa44" fontSize="8">push</text>
          <text x="112" y="38" fill="#00d4ff" fontSize="8">reaction</text>
          <defs>
            <marker id="arr3d" markerWidth="6" markerHeight="6" refX="3" refY="0" orient="auto"><path d="M0,0 L3,6 L6,0Z" fill="#ffaa44" /></marker>
            <marker id="arr3u" markerWidth="6" markerHeight="6" refX="3" refY="6" orient="auto"><path d="M0,6 L3,0 L6,6Z" fill="#00d4ff" /></marker>
            <marker id="arr3r" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#ffaa44" /></marker>
            <marker id="arr3l" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6,0 L0,3 L6,6Z" fill="#00d4ff" /></marker>
          </defs>
        </svg>
      ),
    },
  ];

  return (
    <div className="mech-laws-grid">
      {laws.map((law) => (
        <div key={law.num} className="mech-law-card">
          <div className="mech-law-num">{law.num}</div>
          <h3 className="mech-law-title">{lang === 'de' ? law.title_de : law.title_en}</h3>
          <p className="mech-law-text">{lang === 'de' ? law.text_de : law.text_en}</p>
          <code className="mech-law-formula">{law.formula}</code>
          <div className="mech-law-svg-wrap">{law.svg}</div>
          {law.interactive && (
            <div className="mech-law-interactive">
              <div className="mech-law-interactive-row">
                <label>m = <input type="number" min={0.1} step={0.1} value={fma.m} onChange={(e) => setFma({ ...fma, m: +e.target.value })} /> kg</label>
                <label>a = <input type="number" min={0} step={0.1} value={fma.a} onChange={(e) => setFma({ ...fma, a: +e.target.value })} /> m/s²</label>
                <span className="mech-law-result">F = <strong>{(fma.m * fma.a).toFixed(2)} N</strong></span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 2 — Projectile Motion Simulator
   ═══════════════════════════════════════════════════════════════════════ */

function ProjectileTab() {
  const { lang } = useLang();
  const [v0, setV0] = useState(25);
  const [angle, setAngle] = useState(45);
  const [h0, setH0] = useState(0);
  const [launched, setLaunched] = useState(false);
  const [animProgress, setAnimProgress] = useState(0);

  const g = 9.81;
  const rad = (angle * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vy = v0 * Math.sin(rad);

  const disc = vy * vy + 2 * g * h0;
  const tFlight = disc >= 0 ? (vy + Math.sqrt(disc)) / g : 0;
  const range = vx * tFlight;
  const tPeak = vy / g;
  const maxHeight = h0 + (vy * vy) / (2 * g);
  const impactVy = vy - g * tFlight;
  const impactSpeed = Math.sqrt(vx * vx + impactVy * impactVy);

  const numPts = 80;
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i <= numPts; i++) {
    const t = (i / numPts) * tFlight;
    points.push({ x: vx * t, y: h0 + vy * t - 0.5 * g * t * t });
  }

  const svgW = 620;
  const svgH = 320;
  const pad = 50;
  const maxX = Math.max(range, 1);
  const maxY = Math.max(maxHeight, 1);
  const sX = (svgW - 2 * pad) / maxX;
  const sY = (svgH - 2 * pad) / maxY;
  const sc = Math.min(sX, sY);

  const toSvg = (px: number, py: number) => ({
    sx: pad + px * sc,
    sy: svgH - pad - py * sc,
  });

  const pathD = points
    .map((p, i) => {
      const { sx, sy } = toSvg(p.x, p.y);
      return `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`;
    })
    .join(' ');

  const animIdx = Math.min(Math.floor(animProgress * numPts), numPts);
  const animPt = points[animIdx] || points[0];
  const { sx: ballX, sy: ballY } = toSvg(animPt.x, animPt.y);
  const animT = (animIdx / numPts) * tFlight;
  const animVxC = vx;
  const animVyC = vy - g * animT;

  const trailPoints = launched
    ? points.slice(0, animIdx + 1).map((p) => {
        const { sx, sy } = toSvg(p.x, p.y);
        return `${sx.toFixed(1)},${sy.toFixed(1)}`;
      })
    : [];

  function handleLaunch() {
    setLaunched(true);
    setAnimProgress(0);
    let start: number | null = null;
    const duration = Math.max(tFlight * 180, 1000);
    function step(ts: number) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setAnimProgress(p);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const xTicks: number[] = [];
  const xStep = Math.pow(10, Math.floor(Math.log10(Math.max(maxX, 0.1))));
  for (let v = 0; v <= maxX; v += xStep) xTicks.push(v);
  const yTicks: number[] = [];
  const yStep = Math.pow(10, Math.floor(Math.log10(Math.max(maxY, 0.1))));
  for (let v = 0; v <= maxY; v += yStep) yTicks.push(v);

  return (
    <div className="mech-projectile">
      <div className="mech-proj-controls">
        <label>
          {lang === 'de' ? 'Anfangsgeschw.' : 'Initial Velocity'} (m/s)
          <input type="number" min={1} max={100} value={v0} onChange={(e) => { setV0(+e.target.value); setLaunched(false); }} />
        </label>
        <label>
          {lang === 'de' ? 'Abschusswinkel' : 'Launch Angle'} ({'\u00B0'})
          <input type="number" min={1} max={89} value={angle} onChange={(e) => { setAngle(+e.target.value); setLaunched(false); }} />
        </label>
        <label>
          {lang === 'de' ? 'Anfangshoehe' : 'Initial Height'} (m)
          <input type="number" min={0} max={100} value={h0} onChange={(e) => { setH0(+e.target.value); setLaunched(false); }} />
        </label>
        <button className="mech-launch-btn" onClick={handleLaunch}>
          {lang === 'de' ? 'Starten' : 'Launch'}
        </button>
      </div>

      <div className="mech-proj-results">
        <span>{lang === 'de' ? 'Max. Hoehe' : 'Max Height'}: <strong>{maxHeight.toFixed(2)} m</strong></span>
        <span>{lang === 'de' ? 'Reichweite' : 'Range'}: <strong>{range.toFixed(2)} m</strong></span>
        <span>{lang === 'de' ? 'Flugzeit' : 'Flight Time'}: <strong>{tFlight.toFixed(2)} s</strong></span>
        <span>{lang === 'de' ? 'Aufprallgeschw.' : 'Impact Speed'}: <strong>{impactSpeed.toFixed(2)} m/s</strong></span>
      </div>

      <div className="mech-proj-svg-wrap">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="mech-proj-svg">
          <line x1={pad} y1={svgH - pad} x2={svgW - pad} y2={svgH - pad} stroke="#2a2a4a" strokeWidth="2" />
          <line x1={pad} y1={pad} x2={pad} y2={svgH - pad} stroke="#2a2a4a" strokeWidth="2" />

          {xTicks.map((v) => {
            const { sx } = toSvg(v, 0);
            return sx <= svgW - pad ? (
              <g key={`xt${v}`}>
                <line x1={sx} y1={svgH - pad} x2={sx} y2={svgH - pad + 5} stroke="#444" />
                <text x={sx} y={svgH - pad + 16} fill="#666" fontSize="9" textAnchor="middle">{v.toFixed(0)}</text>
              </g>
            ) : null;
          })}
          {yTicks.map((v) => {
            const { sy } = toSvg(0, v);
            return sy >= pad ? (
              <g key={`yt${v}`}>
                <line x1={pad - 5} y1={sy} x2={pad} y2={sy} stroke="#444" />
                <text x={pad - 8} y={sy + 3} fill="#666" fontSize="9" textAnchor="end">{v.toFixed(0)}</text>
              </g>
            ) : null;
          })}

          <text x={svgW / 2} y={svgH - 8} fill="#666" fontSize="10" textAnchor="middle">
            {lang === 'de' ? 'Entfernung (m)' : 'Distance (m)'}
          </text>
          <text x={12} y={svgH / 2} fill="#666" fontSize="10" textAnchor="middle" transform={`rotate(-90,12,${svgH / 2})`}>
            {lang === 'de' ? 'Hoehe (m)' : 'Height (m)'}
          </text>

          <path d={pathD} fill="none" stroke="#00d4ff" strokeWidth="1.5" strokeDasharray="4,4" opacity={0.35} />

          {launched && trailPoints.length > 1 && (
            <polyline points={trailPoints.join(' ')} fill="none" stroke="#00d4ff" strokeWidth="2.5" opacity={0.8} />
          )}

          {(() => {
            const { sx: px, sy: py } = toSvg(vx * tPeak, maxHeight);
            return (
              <g opacity={0.5}>
                <line x1={px} y1={py} x2={px} y2={svgH - pad} stroke="#ffd93d" strokeDasharray="3,3" strokeWidth="1" />
                <circle cx={px} cy={py} r="3" fill="#ffd93d" />
                <text x={px + 6} y={py - 4} fill="#ffd93d" fontSize="8">{lang === 'de' ? 'Scheitelpunkt' : 'Peak'}</text>
              </g>
            );
          })()}

          {launched && (
            <g>
              <circle cx={ballX} cy={ballY} r="7" fill="#00d4ff" filter="url(#glowBall)" />
              <circle cx={ballX} cy={ballY} r="4" fill="#fff" opacity="0.6" />
              <line
                x1={ballX} y1={ballY}
                x2={ballX + animVxC * 1.2} y2={ballY - animVyC * 1.2}
                stroke="#ff6644" strokeWidth="1.5" markerEnd="url(#arrProj)"
              />
              <text x={ballX + 10} y={ballY - 10} fill="#aaa" fontSize="8">
                ({animPt.x.toFixed(1)}, {animPt.y.toFixed(1)})
              </text>
            </g>
          )}

          <defs>
            <marker id="arrProj" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6Z" fill="#ff6644" />
            </marker>
            <filter id="glowBall">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
        </svg>
      </div>

      <div className="mech-proj-formulas">
        <code>x = v{'\u2080'} cos({'\u03B8'}) {'\u00B7'} t</code>
        <code>y = h{'\u2080'} + v{'\u2080'} sin({'\u03B8'}) {'\u00B7'} t {'\u2212'} {'\u00BD'}gt{'\u00B2'}</code>
        <code>g = 9.81 m/s{'\u00B2'}</code>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 3 — Force & Motion Calculators
   ═══════════════════════════════════════════════════════════════════════ */

const FRICTION_PRESETS = [
  { label: 'Ice', mu: 0.03 },
  { label: 'Wood', mu: 0.4 },
  { label: 'Rubber', mu: 0.7 },
  { label: 'Steel', mu: 0.6 },
  { label: 'Teflon', mu: 0.04 },
];

const PLANETS = [
  { name: 'Earth', g: 9.81 },
  { name: 'Moon', g: 1.62 },
  { name: 'Mars', g: 3.72 },
  { name: 'Jupiter', g: 24.79 },
  { name: 'Venus', g: 8.87 },
];

function ForceCalcTab() {
  const { lang } = useLang();
  const [values, setValues] = useState<Record<string, Record<string, number>>>({});
  const [springX, setSpringX] = useState(0.5);
  const [springK, setSpringK] = useState(100);

  function getVal(calcIdx: number, key: string): number {
    return values[calcIdx]?.[key] ?? 0;
  }
  function setVal(calcIdx: number, key: string, val: number) {
    setValues((prev) => ({ ...prev, [calcIdx]: { ...prev[calcIdx], [key]: val } }));
  }

  const calcs = [
    {
      name_en: "Newton's 2nd Law (any 2 -> 3rd)",
      name_de: 'Newtons 2. Gesetz (2 eingeben)',
      formula: 'F = m · a',
      fields: [
        { label_en: 'Force (F)', label_de: 'Kraft (F)', unit: 'N', key: 'f' },
        { label_en: 'Mass (m)', label_de: 'Masse (m)', unit: 'kg', key: 'm' },
        { label_en: 'Accel (a)', label_de: 'Beschl. (a)', unit: 'm/s\u00B2', key: 'a' },
      ],
      compute: (v: Record<string, number>) => {
        if (v.f && v.m && !v.a) return [{ label: 'a', value: `${(v.f / v.m).toFixed(4)} m/s\u00B2` }];
        if (v.f && v.a && !v.m) return [{ label: 'm', value: `${(v.f / v.a).toFixed(4)} kg` }];
        if (v.m && v.a) return [{ label: 'F', value: `${(v.m * v.a).toFixed(4)} N` }];
        return [{ label: '', value: lang === 'de' ? '2 Werte eingeben' : 'Enter any 2' }];
      },
    },
    {
      name_en: 'Weight on Different Planets',
      name_de: 'Gewicht auf verschiedenen Planeten',
      formula: 'W = m · g',
      fields: [
        { label_en: 'Mass (m)', label_de: 'Masse (m)', unit: 'kg', key: 'm' },
      ],
      compute: (v: Record<string, number>) =>
        PLANETS.map((p) => ({ label: p.name, value: `${(v.m * p.g).toFixed(2)} N` })),
    },
    {
      name_en: 'Gravitational Force',
      name_de: 'Gravitationskraft',
      formula: 'F = Gm\u2081m\u2082/r\u00B2',
      fields: [
        { label_en: 'Mass 1', label_de: 'Masse 1', unit: 'kg', key: 'm1' },
        { label_en: 'Mass 2', label_de: 'Masse 2', unit: 'kg', key: 'm2' },
        { label_en: 'Distance (r)', label_de: 'Abstand (r)', unit: 'm', key: 'r' },
      ],
      compute: (v: Record<string, number>) => {
        const F = v.r > 0 ? (6.674e-11 * v.m1 * v.m2) / (v.r * v.r) : 0;
        return [{ label: 'F', value: `${F.toExponential(4)} N` }];
      },
    },
    {
      name_en: 'Friction Force',
      name_de: 'Reibungskraft',
      formula: 'f = \u03BC \u00B7 N',
      fields: [
        { label_en: 'Coefficient (\u03BC)', label_de: 'Koeffizient (\u03BC)', unit: '', key: 'mu' },
        { label_en: 'Normal Force', label_de: 'Normalkraft', unit: 'N', key: 'n' },
      ],
      compute: (v: Record<string, number>) => [{ label: 'f', value: `${(v.mu * v.n).toFixed(4)} N` }],
    },
    {
      name_en: 'Centripetal Force',
      name_de: 'Zentripetalkraft',
      formula: 'F = mv\u00B2/r',
      fields: [
        { label_en: 'Mass (m)', label_de: 'Masse (m)', unit: 'kg', key: 'm' },
        { label_en: 'Velocity (v)', label_de: 'Geschw. (v)', unit: 'm/s', key: 'v' },
        { label_en: 'Radius (r)', label_de: 'Radius (r)', unit: 'm', key: 'r' },
      ],
      compute: (v: Record<string, number>) => {
        const F = v.r > 0 ? (v.m * v.v * v.v) / v.r : 0;
        const ac = v.r > 0 ? (v.v * v.v) / v.r : 0;
        return [{ label: 'F', value: `${F.toFixed(4)} N` }, { label: 'a_c', value: `${ac.toFixed(4)} m/s\u00B2` }];
      },
    },
    {
      name_en: 'Momentum & Impulse',
      name_de: 'Impuls & Kraftstoss',
      formula: 'p = mv, J = F\u0394t',
      fields: [
        { label_en: 'Mass', label_de: 'Masse', unit: 'kg', key: 'm' },
        { label_en: 'Velocity', label_de: 'Geschw.', unit: 'm/s', key: 'v' },
        { label_en: 'Force', label_de: 'Kraft', unit: 'N', key: 'f' },
        { label_en: '\u0394t', label_de: '\u0394t', unit: 's', key: 'dt' },
      ],
      compute: (v: Record<string, number>) => [
        { label: 'p = mv', value: `${(v.m * v.v).toFixed(4)} kg\u00B7m/s` },
        { label: 'J = F\u0394t', value: `${(v.f * v.dt).toFixed(4)} N\u00B7s` },
      ],
    },
  ];

  return (
    <div className="mech-calc-grid">
      {calcs.map((calc, ci) => {
        const fieldVals: Record<string, number> = {};
        calc.fields.forEach((f) => { fieldVals[f.key] = getVal(ci, f.key); });
        const results = calc.compute(fieldVals);
        return (
          <div key={ci} className="mech-calc-card">
            <h4>{lang === 'de' ? calc.name_de : calc.name_en}</h4>
            <code className="mech-calc-formula">{calc.formula}</code>
            {ci === 3 && (
              <div className="mech-presets">
                {FRICTION_PRESETS.map((fp) => (
                  <button key={fp.label} className="mech-preset-btn" onClick={() => setVal(ci, 'mu', fp.mu)}>
                    {fp.label} ({'\u03BC'}={fp.mu})
                  </button>
                ))}
              </div>
            )}
            <div className="mech-calc-fields">
              {calc.fields.map((f) => (
                <label key={f.key}>
                  {lang === 'de' ? f.label_de : f.label_en} {f.unit && <span className="mech-calc-unit">{f.unit}</span>}
                  <input type="number" value={getVal(ci, f.key) || ''} onChange={(e) => setVal(ci, f.key, +e.target.value)} placeholder="0" />
                </label>
              ))}
            </div>
            <div className="mech-calc-results">
              {results.map((r, ri) => (
                <div key={ri} className="mech-calc-result">{r.label}: <strong>{r.value}</strong></div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Spring Force with visual */}
      <div className="mech-calc-card">
        <h4>{lang === 'de' ? 'Federkraft (Hooke)' : 'Spring Force (Hooke)'}</h4>
        <code className="mech-calc-formula">F = -kx</code>
        <div className="mech-calc-fields">
          <label>k (N/m) <input type="number" value={springK} onChange={(e) => setSpringK(+e.target.value)} /></label>
          <label>
            x (m): {springX.toFixed(2)}
            <input type="range" min={0} max={2} step={0.01} value={springX} onChange={(e) => setSpringX(+e.target.value)} style={{ accentColor: '#00d4ff' }} />
          </label>
        </div>
        <div className="mech-spring-svg-wrap">
          <svg viewBox="0 0 300 80" className="mech-spring-svg">
            <rect x="5" y="20" width="10" height="40" fill="#444" />
            {(() => {
              const curLen = 100 + springX * 80;
              const coils = 10;
              const pts: string[] = ['15,40'];
              for (let i = 1; i <= coils; i++) {
                const xPos = 15 + (i / coils) * curLen;
                const yOff = i % 2 === 0 ? 25 : 55;
                pts.push(`${xPos.toFixed(1)},${yOff}`);
              }
              pts.push(`${(15 + curLen).toFixed(1)},40`);
              return <polyline points={pts.join(' ')} fill="none" stroke="#00d4ff" strokeWidth="2" />;
            })()}
            {(() => {
              const bx = 15 + 100 + springX * 80;
              return <rect x={bx} y="25" width="30" height="30" rx="4" fill="#4466ff" opacity="0.7" />;
            })()}
          </svg>
        </div>
        <div className="mech-calc-results">
          <div className="mech-calc-result">F = <strong>{(-springK * springX).toFixed(2)} N</strong></div>
          <div className="mech-calc-result">PE = <strong>{(0.5 * springK * springX * springX).toFixed(2)} J</strong></div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 4 — Energy (bar chart, roller coaster, calculators)
   ═══════════════════════════════════════════════════════════════════════ */

function EnergyTab() {
  const { lang } = useLang();
  const [mass, setMass] = useState(5);
  const [maxH, setMaxH] = useState(20);
  const [curH, setCurH] = useState(20);
  const [eCalc, setECalc] = useState<Record<string, number>>({});

  const g = 9.81;
  const totalE = mass * g * maxH;
  const pe = mass * g * curH;
  const ke = Math.max(totalE - pe, 0);
  const curV = mass > 0 ? Math.sqrt(Math.max(2 * ke / mass, 0)) : 0;

  // Roller coaster
  const trackPts = [
    { x: 0, h: maxH },
    { x: 50, h: maxH * 0.3 },
    { x: 100, h: maxH * 0.7 },
    { x: 150, h: maxH * 0.1 },
    { x: 200, h: maxH * 0.5 },
    { x: 250, h: 0 },
  ];
  const [rcPos, setRcPos] = useState(0);
  const rcH = (() => {
    const idx = Math.floor(rcPos / 50);
    const frac = (rcPos % 50) / 50;
    const p1 = trackPts[Math.min(idx, trackPts.length - 1)];
    const p2 = trackPts[Math.min(idx + 1, trackPts.length - 1)];
    return p1.h + (p2.h - p1.h) * frac;
  })();
  const rcPE = mass * g * rcH;
  const rcKE = Math.max(mass * g * maxH - rcPE, 0);

  function gv(k: string) { return eCalc[k] ?? 0; }
  function sv(k: string, v: number) { setECalc((p) => ({ ...p, [k]: v })); }

  return (
    <div className="mech-energy-section">
      {/* Energy Bar Chart */}
      <div className="mech-energy-card">
        <h4>{lang === 'de' ? 'Energieerhaltung — Balkendiagramm' : 'Conservation of Energy — Bar Chart'}</h4>
        <p className="mech-energy-subtitle">
          {lang === 'de' ? 'Ziehe den Hoehen-Regler und beobachte wie sich KE und PE aendern' : 'Drag the height slider and watch KE and PE change'}
        </p>
        <div className="mech-energy-inputs">
          <label>{lang === 'de' ? 'Masse' : 'Mass'}: {mass} kg
            <input type="range" min={1} max={50} value={mass} onChange={(e) => setMass(+e.target.value)} style={{ accentColor: '#00d4ff' }} />
          </label>
          <label>{lang === 'de' ? 'Max. Hoehe' : 'Max Height'}: {maxH} m
            <input type="range" min={1} max={100} value={maxH} onChange={(e) => { setMaxH(+e.target.value); setCurH(+e.target.value); }} style={{ accentColor: '#00d4ff' }} />
          </label>
          <label>{lang === 'de' ? 'Aktuelle Hoehe' : 'Current Height'}: {curH.toFixed(1)} m
            <input type="range" min={0} max={maxH} step={0.1} value={curH} onChange={(e) => setCurH(+e.target.value)} style={{ accentColor: '#ffd93d' }} />
          </label>
        </div>
        <div className="mech-energy-bars">
          <svg viewBox="0 0 300 180" className="mech-energy-bars-svg">
            {(() => {
              const barH = 140;
              const maxE = totalE || 1;
              const keH = (ke / maxE) * barH;
              const peH = (pe / maxE) * barH;
              const totH = ((ke + pe) / maxE) * barH;
              return (
                <>
                  <rect x="30" y={20 + barH - keH} width="60" height={keH} rx="4" fill="#00d4ff" opacity="0.8" />
                  <text x="60" y={16 + barH - keH} fill="#00d4ff" fontSize="10" textAnchor="middle">{ke.toFixed(0)} J</text>
                  <text x="60" y={175} fill="#aaa" fontSize="10" textAnchor="middle">KE</text>
                  <rect x="120" y={20 + barH - peH} width="60" height={peH} rx="4" fill="#ff6644" opacity="0.8" />
                  <text x="150" y={16 + barH - peH} fill="#ff6644" fontSize="10" textAnchor="middle">{pe.toFixed(0)} J</text>
                  <text x="150" y={175} fill="#aaa" fontSize="10" textAnchor="middle">PE</text>
                  <rect x="210" y={20 + barH - totH} width="60" height={totH} rx="4" fill="#ffd93d" opacity="0.6" />
                  <text x="240" y={16 + barH - totH} fill="#ffd93d" fontSize="10" textAnchor="middle">{(ke + pe).toFixed(0)} J</text>
                  <text x="240" y={175} fill="#aaa" fontSize="10" textAnchor="middle">Total</text>
                </>
              );
            })()}
          </svg>
          <div className="mech-energy-vals">
            <span>v = <strong>{curV.toFixed(2)} m/s</strong></span>
            <span>KE = {'\u00BD'}mv{'\u00B2'} = <strong>{ke.toFixed(1)} J</strong></span>
            <span>PE = mgh = <strong>{pe.toFixed(1)} J</strong></span>
          </div>
        </div>
      </div>

      {/* Roller Coaster */}
      <div className="mech-energy-card">
        <h4>{lang === 'de' ? 'Achterbahn-Visualisierung' : 'Roller Coaster Visualization'}</h4>
        <label className="mech-rc-slider">
          {lang === 'de' ? 'Position' : 'Position'}:
          <input type="range" min={0} max={250} value={rcPos} onChange={(e) => setRcPos(+e.target.value)} style={{ accentColor: '#00d4ff', flex: 1 }} />
        </label>
        <svg viewBox="0 0 320 180" className="mech-rc-svg">
          <polyline
            points={trackPts.map((p) => `${p.x + 30},${150 - (p.h / (maxH || 1)) * 120}`).join(' ')}
            fill="none" stroke="#2a2a4a" strokeWidth="3"
          />
          {(() => {
            const bx = rcPos + 30;
            const by = 150 - (rcH / (maxH || 1)) * 120;
            return (
              <g>
                <circle cx={bx} cy={by - 8} r="8" fill="#00d4ff" />
                <text x={bx} y={by - 22} fill="#aaa" fontSize="8" textAnchor="middle">h={rcH.toFixed(1)}m</text>
              </g>
            );
          })()}
          {(() => {
            const maxE = mass * g * maxH || 1;
            const keH = (rcKE / maxE) * 40;
            const peH = (rcPE / maxE) * 40;
            return (
              <g>
                <rect x="280" y={160 - keH} width="12" height={keH} fill="#00d4ff" opacity="0.8" rx="2" />
                <rect x="296" y={160 - peH} width="12" height={peH} fill="#ff6644" opacity="0.8" rx="2" />
                <text x="286" y={170} fill="#00d4ff" fontSize="7" textAnchor="middle">KE</text>
                <text x="302" y={170} fill="#ff6644" fontSize="7" textAnchor="middle">PE</text>
              </g>
            );
          })()}
        </svg>
        <div className="mech-energy-vals">
          <span>KE = <strong>{rcKE.toFixed(1)} J</strong></span>
          <span>PE = <strong>{rcPE.toFixed(1)} J</strong></span>
          <span>v = <strong>{(mass > 0 ? Math.sqrt(Math.max(2 * rcKE / mass, 0)) : 0).toFixed(2)} m/s</strong></span>
        </div>
      </div>

      {/* Energy Calculators */}
      <div className="mech-energy-calc-grid">
        <div className="mech-calc-card">
          <h4>{lang === 'de' ? 'Kinetische Energie' : 'Kinetic Energy'}</h4>
          <code className="mech-calc-formula">KE = {'\u00BD'}mv{'\u00B2'}</code>
          <div className="mech-calc-fields">
            <label>m (kg) <input type="number" value={gv('ke_m') || ''} onChange={(e) => sv('ke_m', +e.target.value)} placeholder="0" /></label>
            <label>v (m/s) <input type="number" value={gv('ke_v') || ''} onChange={(e) => sv('ke_v', +e.target.value)} placeholder="0" /></label>
          </div>
          <div className="mech-calc-results"><div className="mech-calc-result">KE = <strong>{(0.5 * gv('ke_m') * gv('ke_v') * gv('ke_v')).toFixed(2)} J</strong></div></div>
        </div>
        <div className="mech-calc-card">
          <h4>{lang === 'de' ? 'Potentielle Energie' : 'Potential Energy'}</h4>
          <code className="mech-calc-formula">PE = mgh</code>
          <div className="mech-calc-fields">
            <label>m (kg) <input type="number" value={gv('pe_m') || ''} onChange={(e) => sv('pe_m', +e.target.value)} placeholder="0" /></label>
            <label>h (m) <input type="number" value={gv('pe_h') || ''} onChange={(e) => sv('pe_h', +e.target.value)} placeholder="0" /></label>
          </div>
          <div className="mech-calc-results"><div className="mech-calc-result">PE = <strong>{(gv('pe_m') * 9.81 * gv('pe_h')).toFixed(2)} J</strong></div></div>
        </div>
        <div className="mech-calc-card">
          <h4>{lang === 'de' ? 'Arbeit' : 'Work'}</h4>
          <code className="mech-calc-formula">W = Fd cos({'\u03B8'})</code>
          <div className="mech-calc-fields">
            <label>F (N) <input type="number" value={gv('w_f') || ''} onChange={(e) => sv('w_f', +e.target.value)} placeholder="0" /></label>
            <label>d (m) <input type="number" value={gv('w_d') || ''} onChange={(e) => sv('w_d', +e.target.value)} placeholder="0" /></label>
            <label>{'\u03B8'} ({'\u00B0'}) <input type="number" value={gv('w_th') || ''} onChange={(e) => sv('w_th', +e.target.value)} placeholder="0" /></label>
          </div>
          <div className="mech-calc-results"><div className="mech-calc-result">W = <strong>{(gv('w_f') * gv('w_d') * Math.cos(gv('w_th') * Math.PI / 180)).toFixed(2)} J</strong></div></div>
        </div>
        <div className="mech-calc-card">
          <h4>{lang === 'de' ? 'Leistung' : 'Power'}</h4>
          <code className="mech-calc-formula">P = W/t</code>
          <div className="mech-calc-fields">
            <label>W (J) <input type="number" value={gv('p_w') || ''} onChange={(e) => sv('p_w', +e.target.value)} placeholder="0" /></label>
            <label>t (s) <input type="number" value={gv('p_t') || ''} onChange={(e) => sv('p_t', +e.target.value)} placeholder="0" /></label>
          </div>
          <div className="mech-calc-results"><div className="mech-calc-result">P = <strong>{(gv('p_t') > 0 ? gv('p_w') / gv('p_t') : 0).toFixed(2)} W</strong></div></div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════════════════════════════════ */

const TABS_EN = ["Newton's Laws", 'Projectile Motion', 'Force & Motion', 'Energy', 'Collisions', 'Inclined Plane', 'Pendulum', 'Energy Conservation', 'Kinematics Learn', 'Momentum Learn'];
const TABS_DE = ['Newtonsche Gesetze', 'Wurfbewegung', 'Kraft & Bewegung', 'Energie', 'Kollisionen', 'Schiefe Ebene', 'Pendel', 'Energieerhaltung', 'Kinematik lernen', 'Impuls lernen'];

export default function MechanicsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState(0);
  const tabs = lang === 'de' ? TABS_DE : TABS_EN;

  return (
    <div className="mech-page">
      <h1 className="mech-title">{lang === 'de' ? 'Mechanik' : 'Mechanics'}</h1>
      <p className="mech-subtitle">
        {lang === 'de' ? 'Klassische Mechanik — Kraefte, Bewegung, Energie und Impuls' : 'Classical mechanics — forces, motion, energy and momentum'}
      </p>
      <div className="mech-tabs">
        {tabs.map((t, i) => (
          <button key={i} className={`mech-tab${tab === i ? ' active' : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      <div className="mech-content">
        {tab === 0 && <NewtonsLawsTab />}
        {tab === 1 && <ProjectileTab />}
        {tab === 2 && <ForceCalcTab />}
        {tab === 3 && <EnergyTab />}
        {tab === 4 && <CollisionSimulator />}
        {tab === 5 && <InclinedPlane />}
        {tab === 6 && <PendulumSimulator />}
        {tab === 7 && <EnergyConservation />}
        {tab === 8 && <KinematicsLearn />}
        {tab === 9 && <MomentumLearn />}
      </div>
    </div>
  );
}
