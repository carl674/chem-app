import { useState, useEffect, useRef, useCallback } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import './Rotational.css';

/* =====================================================================
   Tab 1 — Torque & Angular Motion
   ===================================================================== */

function TorqueTab() {
  const { lang } = useLang();
  const de = lang === 'de';

  /* Torque calculator */
  const [r, setR] = useState(0.3);
  const [F, setF] = useState(50);
  const [theta, setTheta] = useState(90);
  const thetaRad = (theta * Math.PI) / 180;
  const torque = r * F * Math.sin(thetaRad);

  /* Angular velocity / acceleration */
  const [dTheta, setDTheta] = useState(6.28);
  const [dt, setDt] = useState(2);
  const omega = dt !== 0 ? dTheta / dt : 0;

  const [dOmega, setDOmega] = useState(3);
  const [dt2, setDt2] = useState(1);
  const alpha = dt2 !== 0 ? dOmega / dt2 : 0;

  /* v = r*omega */
  const [vr, setVr] = useState(0.5);
  const [vOmega, setVOmega] = useState(4);

  /* wrench SVG geometry */
  const boltCx = 60;
  const boltCy = 120;
  const armLen = 120 * (r / 0.5);
  const clampedArm = Math.max(40, Math.min(armLen, 200));
  const tipX = boltCx + clampedArm;
  const tipY = boltCy;
  const forceAngleRad = ((180 - theta) * Math.PI) / 180;
  const fScale = Math.min(F / 50, 2) * 50;
  const fEndX = tipX + fScale * Math.cos(forceAngleRad);
  const fEndY = tipY - fScale * Math.sin(forceAngleRad);

  return (
    <div className="rot-stack">
      {/* Torque calculator */}
      <div className="rot-card">
        <h3>{de ? 'Drehmoment-Rechner' : 'Torque Calculator'}</h3>
        <p>{de
          ? 'Das Drehmoment ist das Produkt aus Hebelarm, Kraft und dem Sinus des Winkels zwischen ihnen.'
          : 'Torque is the product of the lever arm distance, force, and the sine of the angle between them.'}
        </p>
        <code className="rot-formula">{'\u03C4'} = r {'\u00B7'} F {'\u00B7'} sin({'\u03B8'})</code>

        <div className="rot-torque-interactive">
          <div className="rot-torque-controls">
            <label>
              r ({de ? 'Hebelarm' : 'lever arm'}, m)
              <input type="number" min={0.01} step={0.01} value={r} onChange={e => setR(+e.target.value)} />
            </label>
            <label>
              F ({de ? 'Kraft' : 'force'}, N)
              <input type="number" min={0} step={1} value={F} onChange={e => setF(+e.target.value)} />
            </label>
            <label>
              {'\u03B8'} ({de ? 'Winkel' : 'angle'}, {'\u00B0'})
              <input type="number" min={0} max={180} step={1} value={theta} onChange={e => setTheta(+e.target.value)} />
            </label>
          </div>

          {/* Wrench SVG */}
          <div className="rot-svg-wrap">
            <svg viewBox="0 0 320 180">
              {/* Bolt */}
              <circle cx={boltCx} cy={boltCy} r="12" fill="#2a2a4a" stroke="#4466ff" strokeWidth="2" />
              <circle cx={boltCx} cy={boltCy} r="4" fill="#4466ff" />
              {/* Wrench arm */}
              <line x1={boltCx} y1={boltCy} x2={tipX} y2={tipY} stroke="#888" strokeWidth="8" strokeLinecap="round" />
              {/* Force arrow */}
              <line x1={tipX} y1={tipY} x2={fEndX} y2={fEndY} stroke="#ff6644" strokeWidth="3" markerEnd="url(#rotArr1)" />
              <text x={fEndX + 5} y={fEndY - 5} fill="#ff6644" fontSize="11" fontWeight="bold">F</text>
              {/* Angle arc */}
              {theta > 0 && theta < 180 && (
                <path
                  d={`M ${tipX + 20} ${tipY} A 20 20 0 0 ${theta > 0 ? 0 : 1} ${tipX + 20 * Math.cos(forceAngleRad)} ${tipY - 20 * Math.sin(forceAngleRad)}`}
                  fill="none" stroke="#00d4ff" strokeWidth="1.5" opacity="0.6"
                />
              )}
              <text x={tipX + 28} y={tipY - 8} fill="#00d4ff" fontSize="10">{'\u03B8'}={theta}{'\u00B0'}</text>
              {/* Labels */}
              <text x={(boltCx + tipX) / 2} y={boltCy + 22} fill="#aaa" fontSize="10" textAnchor="middle">r = {r} m</text>
              {/* Rotation arrow */}
              <path d={`M ${boltCx + 20} ${boltCy - 18} A 22 22 0 0 1 ${boltCx - 20} ${boltCy - 18}`}
                fill="none" stroke="#00d4ff" strokeWidth="1.5" markerEnd="url(#rotArr2)" opacity="0.5" />
              <text x={boltCx} y={boltCy - 28} fill="#00d4ff" fontSize="9" textAnchor="middle">{'\u03C4'}</text>
              <defs>
                <marker id="rotArr1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8Z" fill="#ff6644" />
                </marker>
                <marker id="rotArr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6Z" fill="#00d4ff" />
                </marker>
              </defs>
            </svg>
          </div>

          <div className="rot-torque-result">
            {'\u03C4'} = {r} {'\u00D7'} {F} {'\u00D7'} sin({theta}{'\u00B0'}) = <strong>{torque.toFixed(3)} N{'\u00B7'}m</strong>
          </div>
        </div>
      </div>

      {/* Angular velocity & acceleration */}
      <div className="rot-card">
        <h3>{de ? 'Winkelgeschwindigkeit & Winkelbeschleunigung' : 'Angular Velocity & Acceleration'}</h3>
        <code className="rot-formula">{'\u03C9'} = {'\u0394\u03B8'} / {'\u0394'}t</code>{' '}
        <code className="rot-formula">{'\u03B1'} = {'\u0394\u03C9'} / {'\u0394'}t</code>

        <div className="rot-angular-row" style={{ marginTop: 12 }}>
          <label>{'\u0394\u03B8'} (rad): <input type="number" step={0.1} value={dTheta} onChange={e => setDTheta(+e.target.value)} /></label>
          <label>{'\u0394'}t (s): <input type="number" step={0.1} min={0.01} value={dt} onChange={e => setDt(+e.target.value)} /></label>
          <span className="rot-result">{'\u03C9'} = <strong>{omega.toFixed(3)} rad/s</strong></span>
        </div>
        <div className="rot-angular-row" style={{ marginTop: 8 }}>
          <label>{'\u0394\u03C9'} (rad/s): <input type="number" step={0.1} value={dOmega} onChange={e => setDOmega(+e.target.value)} /></label>
          <label>{'\u0394'}t (s): <input type="number" step={0.1} min={0.01} value={dt2} onChange={e => setDt2(+e.target.value)} /></label>
          <span className="rot-result">{'\u03B1'} = <strong>{alpha.toFixed(3)} rad/s{'\u00B2'}</strong></span>
        </div>
      </div>

      {/* Linear ↔ Angular relationship */}
      <div className="rot-card">
        <h3>{de ? 'Linear-Rotations-Beziehung' : 'Linear-Rotational Relationship'}</h3>
        <code className="rot-formula">v = r {'\u00B7'} {'\u03C9'}</code>{' '}
        <code className="rot-formula">a = r {'\u00B7'} {'\u03B1'}</code>

        <div className="rot-angular-row" style={{ marginTop: 12 }}>
          <label>r (m): <input type="number" step={0.01} min={0.01} value={vr} onChange={e => setVr(+e.target.value)} /></label>
          <label>{'\u03C9'} (rad/s): <input type="number" step={0.1} value={vOmega} onChange={e => setVOmega(+e.target.value)} /></label>
          <span className="rot-result">v = <strong>{(vr * vOmega).toFixed(3)} m/s</strong></span>
          <span className="rot-result" style={{ marginLeft: 8 }}>a = <strong>{(vr * alpha).toFixed(3)} m/s{'\u00B2'}</strong></span>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   Tab 2 — Moment of Inertia
   ===================================================================== */

interface ShapeDef {
  id: string;
  name_en: string;
  name_de: string;
  formula: string;
  params: { key: string; label_en: string; label_de: string; unit: string; init: number }[];
  calc: (vals: Record<string, number>) => number;
  svg: JSX.Element;
}

const SHAPES: ShapeDef[] = [
  {
    id: 'solid-sphere', name_en: 'Solid Sphere', name_de: 'Vollkugel',
    formula: 'I = 2/5 mr\u00B2',
    params: [
      { key: 'm', label_en: 'Mass', label_de: 'Masse', unit: 'kg', init: 5 },
      { key: 'r', label_en: 'Radius', label_de: 'Radius', unit: 'm', init: 0.2 },
    ],
    calc: v => (2 / 5) * v.m * v.r * v.r,
    svg: (
      <svg viewBox="0 0 100 100">
        <defs>
          <radialGradient id="sphG" cx="40%" cy="35%">
            <stop offset="0%" stopColor="#4466ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1a1a4a" stopOpacity="0.9" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="38" fill="url(#sphG)" stroke="#4466ff" strokeWidth="1.5" />
        <line x1="50" y1="50" x2="88" y2="50" stroke="#00d4ff" strokeWidth="1" strokeDasharray="3,2" />
        <text x="70" y="46" fill="#00d4ff" fontSize="10">r</text>
        <circle cx="50" cy="50" r="2" fill="#00d4ff" />
      </svg>
    ),
  },
  {
    id: 'hollow-sphere', name_en: 'Hollow Sphere', name_de: 'Hohlkugel',
    formula: 'I = 2/3 mr\u00B2',
    params: [
      { key: 'm', label_en: 'Mass', label_de: 'Masse', unit: 'kg', init: 5 },
      { key: 'r', label_en: 'Radius', label_de: 'Radius', unit: 'm', init: 0.2 },
    ],
    calc: v => (2 / 3) * v.m * v.r * v.r,
    svg: (
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="38" fill="none" stroke="#ff6644" strokeWidth="4" opacity="0.8" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="#ff6644" strokeWidth="0.5" strokeDasharray="3,3" opacity="0.3" />
        <line x1="50" y1="50" x2="88" y2="50" stroke="#00d4ff" strokeWidth="1" strokeDasharray="3,2" />
        <text x="70" y="46" fill="#00d4ff" fontSize="10">r</text>
        <circle cx="50" cy="50" r="2" fill="#00d4ff" />
      </svg>
    ),
  },
  {
    id: 'solid-cylinder', name_en: 'Solid Cylinder / Disk', name_de: 'Vollzylinder / Scheibe',
    formula: 'I = 1/2 mr\u00B2',
    params: [
      { key: 'm', label_en: 'Mass', label_de: 'Masse', unit: 'kg', init: 5 },
      { key: 'r', label_en: 'Radius', label_de: 'Radius', unit: 'm', init: 0.2 },
    ],
    calc: v => 0.5 * v.m * v.r * v.r,
    svg: (
      <svg viewBox="0 0 100 100">
        <ellipse cx="50" cy="30" rx="35" ry="12" fill="#4466ff" opacity="0.5" />
        <rect x="15" y="30" width="70" height="40" fill="#4466ff" opacity="0.35" />
        <ellipse cx="50" cy="70" rx="35" ry="12" fill="#4466ff" opacity="0.7" stroke="#4466ff" strokeWidth="1" />
        <line x1="50" y1="70" x2="85" y2="70" stroke="#00d4ff" strokeWidth="1" strokeDasharray="3,2" />
        <text x="68" y="66" fill="#00d4ff" fontSize="10">r</text>
        <circle cx="50" cy="70" r="2" fill="#00d4ff" />
      </svg>
    ),
  },
  {
    id: 'hollow-cylinder', name_en: 'Hollow Cylinder (Hoop)', name_de: 'Hohlzylinder (Ring)',
    formula: 'I = mr\u00B2',
    params: [
      { key: 'm', label_en: 'Mass', label_de: 'Masse', unit: 'kg', init: 5 },
      { key: 'r', label_en: 'Radius', label_de: 'Radius', unit: 'm', init: 0.2 },
    ],
    calc: v => v.m * v.r * v.r,
    svg: (
      <svg viewBox="0 0 100 100">
        <ellipse cx="50" cy="30" rx="35" ry="12" fill="none" stroke="#ff44aa" strokeWidth="3" />
        <line x1="15" y1="30" x2="15" y2="70" stroke="#ff44aa" strokeWidth="3" />
        <line x1="85" y1="30" x2="85" y2="70" stroke="#ff44aa" strokeWidth="3" />
        <ellipse cx="50" cy="70" rx="35" ry="12" fill="none" stroke="#ff44aa" strokeWidth="3" />
        <line x1="50" y1="70" x2="85" y2="70" stroke="#00d4ff" strokeWidth="1" strokeDasharray="3,2" />
        <text x="68" y="66" fill="#00d4ff" fontSize="10">r</text>
        <circle cx="50" cy="70" r="2" fill="#00d4ff" />
      </svg>
    ),
  },
  {
    id: 'rod-center', name_en: 'Thin Rod (center)', name_de: 'Duenner Stab (Mitte)',
    formula: 'I = 1/12 mL\u00B2',
    params: [
      { key: 'm', label_en: 'Mass', label_de: 'Masse', unit: 'kg', init: 2 },
      { key: 'L', label_en: 'Length', label_de: 'Laenge', unit: 'm', init: 1 },
    ],
    calc: v => (1 / 12) * v.m * v.L * v.L,
    svg: (
      <svg viewBox="0 0 100 60">
        <line x1="10" y1="30" x2="90" y2="30" stroke="#44ff88" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="30" r="4" fill="#00d4ff" />
        <text x="50" y="50" fill="#00d4ff" fontSize="9" textAnchor="middle">{'\u2022'} pivot</text>
        <line x1="10" y1="38" x2="90" y2="38" stroke="#aaa" strokeWidth="0.5" strokeDasharray="2,2" />
        <text x="50" y="48" fill="#aaa" fontSize="8" textAnchor="middle">L</text>
      </svg>
    ),
  },
  {
    id: 'rod-end', name_en: 'Thin Rod (end)', name_de: 'Duenner Stab (Ende)',
    formula: 'I = 1/3 mL\u00B2',
    params: [
      { key: 'm', label_en: 'Mass', label_de: 'Masse', unit: 'kg', init: 2 },
      { key: 'L', label_en: 'Length', label_de: 'Laenge', unit: 'm', init: 1 },
    ],
    calc: v => (1 / 3) * v.m * v.L * v.L,
    svg: (
      <svg viewBox="0 0 100 60">
        <line x1="10" y1="30" x2="90" y2="30" stroke="#44ff88" strokeWidth="4" strokeLinecap="round" />
        <circle cx="10" cy="30" r="4" fill="#ff6644" />
        <text x="10" y="50" fill="#ff6644" fontSize="9" textAnchor="middle">{'\u2022'} pivot</text>
        <line x1="10" y1="38" x2="90" y2="38" stroke="#aaa" strokeWidth="0.5" strokeDasharray="2,2" />
        <text x="50" y="48" fill="#aaa" fontSize="8" textAnchor="middle">L</text>
      </svg>
    ),
  },
  {
    id: 'rect-plate', name_en: 'Rectangular Plate', name_de: 'Rechteckige Platte',
    formula: 'I = 1/12 m(a\u00B2+b\u00B2)',
    params: [
      { key: 'm', label_en: 'Mass', label_de: 'Masse', unit: 'kg', init: 4 },
      { key: 'a', label_en: 'Width a', label_de: 'Breite a', unit: 'm', init: 0.5 },
      { key: 'b', label_en: 'Height b', label_de: 'Hoehe b', unit: 'm', init: 0.3 },
    ],
    calc: v => (1 / 12) * v.m * (v.a * v.a + v.b * v.b),
    svg: (
      <svg viewBox="0 0 100 80">
        <rect x="15" y="15" width="60" height="40" rx="2" fill="#4466ff" opacity="0.4" stroke="#4466ff" strokeWidth="1.5" />
        <line x1="15" y1="60" x2="75" y2="60" stroke="#00d4ff" strokeWidth="1" />
        <text x="45" y="72" fill="#00d4ff" fontSize="9" textAnchor="middle">a</text>
        <line x1="80" y1="15" x2="80" y2="55" stroke="#ff6644" strokeWidth="1" />
        <text x="88" y="38" fill="#ff6644" fontSize="9">b</text>
        <circle cx="45" cy="35" r="2" fill="#00d4ff" />
      </svg>
    ),
  },
];

function ShapeCard({ shape }: { shape: ShapeDef }) {
  const { lang } = useLang();
  const de = lang === 'de';
  const [vals, setVals] = useState<Record<string, number>>(() => {
    const v: Record<string, number> = {};
    shape.params.forEach(p => { v[p.key] = p.init; });
    return v;
  });

  const I = shape.calc(vals);

  return (
    <div className="rot-shape-card">
      <h4>{de ? shape.name_de : shape.name_en}</h4>
      <code className="rot-formula">{shape.formula}</code>
      <div className="rot-shape-svg">{shape.svg}</div>
      <div className="rot-shape-calc">
        {shape.params.map(p => (
          <label key={p.key}>
            {de ? p.label_de : p.label_en} ({p.unit})
            <input
              type="number" min={0.001} step={0.01}
              value={vals[p.key]}
              onChange={e => setVals({ ...vals, [p.key]: +e.target.value })}
            />
          </label>
        ))}
        <span className="rot-shape-result">I = {I.toFixed(4)} kg{'\u00B7'}m{'\u00B2'}</span>
      </div>
    </div>
  );
}

function MomentOfInertiaTab() {
  const { lang } = useLang();
  const de = lang === 'de';

  /* Parallel axis theorem calc */
  const [pIcm, setPIcm] = useState(0.1);
  const [pM, setPM] = useState(5);
  const [pD, setPD] = useState(0.3);
  const pI = pIcm + pM * pD * pD;

  return (
    <div className="rot-stack">
      <div className="rot-card">
        <h3>{de ? 'Traegheitsmoment-Bibliothek' : 'Moment of Inertia Library'}</h3>
        <p>{de
          ? 'Waehlen Sie eine Form, geben Sie Masse und Abmessungen ein und berechnen Sie das Traegheitsmoment.'
          : 'Select a shape, enter mass and dimensions, and calculate the moment of inertia.'}
        </p>
      </div>

      <div className="rot-grid">
        {SHAPES.map(s => <ShapeCard key={s.id} shape={s} />)}
      </div>

      {/* Parallel axis theorem */}
      <div className="rot-parallel-card">
        <h3>{de ? 'Steiner-Satz (Parallelachsensatz)' : 'Parallel Axis Theorem'}</h3>
        <code className="rot-formula">I = I_cm + md{'\u00B2'}</code>
        <p style={{ color: '#bbb', fontSize: '0.88rem', margin: '8px 0' }}>
          {de
            ? 'Verschieben Sie die Drehachse um d vom Schwerpunkt: das Traegheitsmoment erhoeht sich um md\u00B2.'
            : 'Shift the rotation axis by d from the center of mass: the moment of inertia increases by md\u00B2.'}
        </p>

        <div className="rot-svg-wrap" style={{ maxWidth: 400 }}>
          <svg viewBox="0 0 300 120">
            {/* shape rectangle */}
            <rect x="80" y="30" width="80" height="60" rx="4" fill="#4466ff" opacity="0.3" stroke="#4466ff" strokeWidth="1" />
            {/* cm axis */}
            <line x1="120" y1="15" x2="120" y2="105" stroke="#00d4ff" strokeWidth="1.5" strokeDasharray="4,3" />
            <text x="120" y="12" fill="#00d4ff" fontSize="9" textAnchor="middle">cm</text>
            <circle cx="120" cy="60" r="3" fill="#00d4ff" />
            {/* displaced axis */}
            <line x1="210" y1="15" x2="210" y2="105" stroke="#ff6644" strokeWidth="1.5" strokeDasharray="4,3" />
            <text x="210" y="12" fill="#ff6644" fontSize="9" textAnchor="middle">{de ? 'neu' : 'new'}</text>
            {/* d arrow */}
            <line x1="124" y1="60" x2="206" y2="60" stroke="#ffaa44" strokeWidth="1.5" markerEnd="url(#parArr)" />
            <text x="165" y="55" fill="#ffaa44" fontSize="10" textAnchor="middle">d</text>
            <defs>
              <marker id="parArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7Z" fill="#ffaa44" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="rot-angular-row" style={{ marginTop: 12 }}>
          <label>I_cm (kg{'\u00B7'}m{'\u00B2'}): <input type="number" step={0.01} value={pIcm} onChange={e => setPIcm(+e.target.value)} /></label>
          <label>m (kg): <input type="number" step={0.1} min={0.01} value={pM} onChange={e => setPM(+e.target.value)} /></label>
          <label>d (m): <input type="number" step={0.01} value={pD} onChange={e => setPD(+e.target.value)} /></label>
          <span className="rot-result">I = <strong>{pI.toFixed(4)} kg{'\u00B7'}m{'\u00B2'}</strong></span>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   Tab 3 — Rolling & Angular Momentum
   ===================================================================== */

function RollingTab() {
  const { lang } = useLang();
  const de = lang === 'de';

  /* Ramp race animation */
  const [racing, setRacing] = useState(false);
  const [progress, setProgress] = useState(0);
  const animRef = useRef<number>(0);
  const startRef = useRef(0);

  const RACE_DURATION = 4000; // ms

  /* c = I/(mr^2): sphere=2/5, disk=1/2, hoop=1 */
  /* time ratio ∝ sqrt(1+c), so accel ∝ 1/(1+c) */
  const objects = [
    { name_en: 'Solid Sphere', name_de: 'Vollkugel', c: 2 / 5, color: '#4466ff', r: 12 },
    { name_en: 'Solid Disk', name_de: 'Scheibe', c: 1 / 2, color: '#44ff88', r: 12 },
    { name_en: 'Hoop', name_de: 'Ring', c: 1, color: '#ff6644', r: 12 },
  ];

  /* Normalise: sphere is fastest */
  const factors = objects.map(o => Math.sqrt(1 + o.c) / Math.sqrt(1 + objects[0].c));

  const startRace = useCallback(() => {
    setRacing(true);
    setProgress(0);
    startRef.current = performance.now();

    const animate = (ts: number) => {
      const elapsed = ts - startRef.current;
      const p = Math.min(elapsed / RACE_DURATION, 1);
      setProgress(p);
      if (p < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setRacing(false);
      }
    };
    animRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, []);

  /* Ramp geometry */
  const rampTop = { x: 50, y: 30 };
  const rampBot = { x: 500, y: 200 };

  /* Angular momentum calc */
  const [lI, setLI] = useState(2);
  const [lOmega, setLOmega] = useState(5);
  const L = lI * lOmega;

  /* Ice skater animation */
  const [skating, setSkating] = useState(false);
  const [skatePhase, setSkatePhase] = useState(0);
  const skateRef = useRef<number>(0);
  const skateStartRef = useRef(0);
  const SKATE_DURATION = 3000;

  const startSkate = useCallback(() => {
    setSkating(true);
    setSkatePhase(0);
    skateStartRef.current = performance.now();

    const animate = (ts: number) => {
      const elapsed = ts - skateStartRef.current;
      const p = Math.min(elapsed / SKATE_DURATION, 1);
      setSkatePhase(p);
      if (p < 1) {
        skateRef.current = requestAnimationFrame(animate);
      } else {
        setSkating(false);
      }
    };
    skateRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    return () => { if (skateRef.current) cancelAnimationFrame(skateRef.current); };
  }, []);

  /* Skater properties based on phase */
  const armsOut = 1 - skatePhase; // 1 = arms out, 0 = arms in
  const armSpan = 20 + armsOut * 30; // px
  /* Conservation: L = I * omega => omega increases as I decreases */
  const skaterI = 1 + armsOut * 3; // arbitrary units
  const skaterOmega = 4 / skaterI; // L=4 constant

  return (
    <div className="rot-stack">
      {/* Rolling without slipping */}
      <div className="rot-card">
        <h3>{de ? 'Rollen ohne Gleiten' : 'Rolling Without Slipping'}</h3>
        <code className="rot-formula">v = r{'\u03C9'}</code>
        <p>{de
          ? 'Wenn ein Koerper rollt, ohne zu gleiten, ist die Translationsgeschwindigkeit direkt mit der Winkelgeschwindigkeit verknuepft.'
          : 'When an object rolls without slipping, its translational velocity is directly linked to its angular velocity.'}
        </p>
      </div>

      {/* Race down ramp */}
      <div className="rot-card">
        <h3>{de ? 'Wettrennen auf der Rampe' : 'Race Down the Ramp'}</h3>
        <p>{de
          ? 'Welches Objekt erreicht zuerst den Boden? Der Koerper mit dem kleinsten I/(mr\u00B2) gewinnt!'
          : 'Which object reaches the bottom first? The body with the smallest I/(mr\u00B2) wins!'}
        </p>

        <div className="rot-ramp-wrap">
          <svg viewBox="0 0 560 240">
            {/* Ramp surface */}
            <polygon points={`${rampTop.x},${rampTop.y} ${rampBot.x},${rampBot.y} ${rampBot.x},${rampBot.y + 10} ${rampTop.x - 5},${rampBot.y + 10}`}
              fill="#1a1a3a" stroke="#2a2a5a" strokeWidth="1" />
            {/* Ramp line */}
            <line x1={rampTop.x} y1={rampTop.y} x2={rampBot.x} y2={rampBot.y} stroke="#4466ff" strokeWidth="2" />

            {/* Objects */}
            {objects.map((obj, i) => {
              const objProgress = Math.min(progress / factors[i], 1);
              /* Ease-in (gravity acceleration) */
              const easedP = objProgress * objProgress;
              const cx = rampTop.x + easedP * (rampBot.x - rampTop.x - 30);
              const cy = rampTop.y + easedP * (rampBot.y - rampTop.y - 15) - obj.r - 4 + i * 2;
              const spin = easedP * 1440;
              return (
                <g key={obj.name_en}>
                  <g transform={`translate(${cx}, ${cy}) rotate(${spin})`}>
                    {obj.c === 1 ? (
                      /* hoop */
                      <circle r={obj.r} fill="none" stroke={obj.color} strokeWidth="3" />
                    ) : obj.c === 0.5 ? (
                      /* disk */
                      <circle r={obj.r} fill={obj.color} opacity="0.6" stroke={obj.color} strokeWidth="1.5" />
                    ) : (
                      /* sphere */
                      <circle r={obj.r} fill={obj.color} opacity="0.8" />
                    )}
                    {/* spoke for rotation visibility */}
                    <line x1="0" y1="0" x2={obj.r - 2} y2="0" stroke="#fff" strokeWidth="1" opacity="0.5" />
                  </g>
                  {/* label at start */}
                  {progress === 0 && (
                    <text x={rampTop.x - 10} y={rampTop.y - 20 + i * 14} fill={obj.color} fontSize="9">
                      {de ? obj.name_de : obj.name_en} (c={obj.c.toFixed(2)})
                    </text>
                  )}
                </g>
              );
            })}

            {/* finish line */}
            <line x1={rampBot.x - 20} y1={rampBot.y - 60} x2={rampBot.x - 20} y2={rampBot.y} stroke="#fff" strokeWidth="1" strokeDasharray="4,3" opacity="0.3" />
            <text x={rampBot.x - 18} y={rampBot.y - 65} fill="#888" fontSize="8">{de ? 'Ziel' : 'Finish'}</text>
          </svg>
        </div>

        <div className="rot-ramp-legend">
          {objects.map(o => (
            <span key={o.name_en}>
              <span className="dot" style={{ background: o.color }} />
              {de ? o.name_de : o.name_en} (I = {o.c === 2/5 ? '2/5' : o.c === 0.5 ? '1/2' : '1'} mr{'\u00B2'})
            </span>
          ))}
        </div>

        <button className="rot-ramp-btn" onClick={startRace} disabled={racing}>
          {racing ? (de ? 'Laeuft...' : 'Racing...') : (de ? 'Starten!' : 'Start Race!')}
        </button>

        <p style={{ color: '#aaa', fontSize: '0.85rem', marginTop: 12 }}>
          {de
            ? 'Die Vollkugel gewinnt (kleinstes c = 2/5), der Ring verliert (groesstes c = 1). Mehr Traegheitsmoment = mehr Rotationsenergie = langsamere Translation.'
            : 'The solid sphere wins (smallest c = 2/5), the hoop loses (largest c = 1). More moment of inertia = more rotational energy = slower translation.'}
        </p>
      </div>

      {/* Angular momentum */}
      <div className="rot-card">
        <h3>{de ? 'Drehimpuls' : 'Angular Momentum'}</h3>
        <code className="rot-formula">L = I{'\u03C9'}</code>
        <p>{de
          ? 'Der Drehimpuls ist das Produkt aus Traegheitsmoment und Winkelgeschwindigkeit.'
          : 'Angular momentum is the product of moment of inertia and angular velocity.'}
        </p>
        <div className="rot-momentum-row">
          <label>I (kg{'\u00B7'}m{'\u00B2'}): <input type="number" step={0.1} min={0.01} value={lI} onChange={e => setLI(+e.target.value)} /></label>
          <label>{'\u03C9'} (rad/s): <input type="number" step={0.1} value={lOmega} onChange={e => setLOmega(+e.target.value)} /></label>
          <span className="rot-result">L = <strong>{L.toFixed(3)} kg{'\u00B7'}m{'\u00B2'}/s</strong></span>
        </div>
      </div>

      {/* Conservation: ice skater */}
      <div className="rot-card">
        <h3>{de ? 'Drehimpulserhaltung — Eiskunstlauf' : 'Conservation of Angular Momentum — Ice Skater'}</h3>
        <p>{de
          ? 'Wenn der Eislaeufer die Arme anzieht, verringert sich I und die Winkelgeschwindigkeit \u03C9 steigt, damit L = I\u03C9 konstant bleibt.'
          : 'When the skater pulls arms in, I decreases and angular velocity \u03C9 increases, keeping L = I\u03C9 constant.'}
        </p>
        <code className="rot-formula">L = I{'\u2081\u03C9\u2081'} = I{'\u2082\u03C9\u2082'} = const</code>

        <div className="rot-skater-wrap">
          <svg viewBox="0 0 200 220">
            {/* Ice surface */}
            <ellipse cx="100" cy="200" rx="90" ry="12" fill="#0a0a2a" stroke="#1e1e3a" strokeWidth="1" />
            {/* Skater body */}
            <g transform={`translate(100, 130)`}>
              {/* spin indicator ring */}
              <ellipse cx="0" cy="60" rx={35} ry={8} fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.3">
                <animate attributeName="stroke-dashoffset" from="0" to="-200" dur={`${Math.max(0.2, 2 / (skating ? skaterOmega : 1))}s`} repeatCount="indefinite" />
              </ellipse>
              {/* Body */}
              <ellipse cx="0" cy="10" rx={8 + armsOut * 2} ry="25" fill="#4466ff" opacity="0.7" />
              {/* Head */}
              <circle cx="0" cy="-22" r="10" fill="#e0c8a8" />
              {/* Left arm */}
              <line x1={-5} y1={-5} x2={-armSpan} y2={-10 + armsOut * 15} stroke="#e0c8a8" strokeWidth="3" strokeLinecap="round" />
              {/* Right arm */}
              <line x1={5} y1={-5} x2={armSpan} y2={-10 + armsOut * 15} stroke="#e0c8a8" strokeWidth="3" strokeLinecap="round" />
              {/* Legs */}
              <line x1={-3} y1="30" x2={-6} y2="60" stroke="#334" strokeWidth="3" strokeLinecap="round" />
              <line x1={3} y1="30" x2={6} y2="60" stroke="#334" strokeWidth="3" strokeLinecap="round" />
              {/* Skates */}
              <line x1={-10} y1="60" x2={-2} y2="60" stroke="#aaa" strokeWidth="2" />
              <line x1={2} y1="60" x2={10} y2="60" stroke="#aaa" strokeWidth="2" />
            </g>
            {/* Info */}
            <text x="100" y="18" fill="#00d4ff" fontSize="10" textAnchor="middle">
              {'\u03C9'} = {skating ? skaterOmega.toFixed(1) : '1.0'} rad/s
            </text>
            <text x="100" y="32" fill="#aaa" fontSize="9" textAnchor="middle">
              I = {skating ? skaterI.toFixed(1) : '4.0'} | L = 4.0 = const
            </text>
          </svg>
        </div>

        <button className="rot-skater-btn" onClick={startSkate} disabled={skating}>
          {skating ? (de ? 'Dreht...' : 'Spinning...') : (de ? 'Arme anziehen!' : 'Pull Arms In!')}
        </button>
      </div>
    </div>
  );
}

/* =====================================================================
   Main Page
   ===================================================================== */

const TABS_EN = ['Torque & Angular Motion', 'Moment of Inertia', 'Rolling & Angular Momentum'];
const TABS_DE = ['Drehmoment & Drehbewegung', 'Traegheitsmoment', 'Rollen & Drehimpuls'];

export default function RotationalPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState(0);
  const tabs = lang === 'de' ? TABS_DE : TABS_EN;

  return (
    <div className="rot-page">
      <h1 className="rot-title">{lang === 'de' ? 'Rotationsmechanik' : 'Rotational Mechanics'}</h1>
      <p className="rot-subtitle">
        {lang === 'de'
          ? 'Drehmoment, Traegheitsmoment, Drehimpuls und rollende Bewegung'
          : 'Torque, moment of inertia, angular momentum, and rolling motion'}
      </p>
      <div className="rot-tabs">
        {tabs.map((t, i) => (
          <button key={i} className={`rot-tab${tab === i ? ' active' : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      <div>
        {tab === 0 && <TorqueTab />}
        {tab === 1 && <MomentOfInertiaTab />}
        {tab === 2 && <RollingTab />}
      </div>
    </div>
  );
}
