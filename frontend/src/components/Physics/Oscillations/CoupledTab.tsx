import { useState, useEffect, useRef } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

type Mode = 'sym' | 'anti' | 'beat';

export default function CoupledTab() {
  const { lang } = useLang();
  const [mode, setMode] = useState<Mode>('beat');
  const [kc, setKc] = useState(1.5);
  const [playing, setPlaying] = useState(true);
  const timeRef = useRef(0);
  const animRef = useRef<number>(0);
  const [t, setT] = useState(0);

  const w0 = 3;
  const w1 = w0; // symmetric mode
  const w2 = Math.sqrt(w0 * w0 + 2 * kc); // antisymmetric mode

  useEffect(() => {
    if (!playing) return;
    let running = true;
    const tick = () => {
      if (!running) return;
      timeRef.current += 0.02;
      setT(timeRef.current);
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => { running = false; cancelAnimationFrame(animRef.current); };
  }, [playing]);

  const reset = () => { timeRef.current = 0; setT(0); };

  const A = 60;
  let theta1 = 0, theta2 = 0;
  if (mode === 'sym') {
    theta1 = A * Math.cos(w1 * t);
    theta2 = A * Math.cos(w1 * t);
  } else if (mode === 'anti') {
    theta1 = A * Math.cos(w2 * t);
    theta2 = -A * Math.cos(w2 * t);
  } else {
    // Beat: superposition of both modes, one pendulum starts displaced
    theta1 = A * Math.cos((w2 - w1) * t / 2) * Math.cos((w2 + w1) * t / 2);
    theta2 = A * Math.sin((w2 - w1) * t / 2) * Math.sin((w2 + w1) * t / 2);
  }

  const W = 460, H = 200;
  const pivotY = 20, L = 110;
  const p1x = 150, p2x = 310;
  const angle1 = (theta1 / A) * 0.4;
  const angle2 = (theta2 / A) * 0.4;
  const bob1x = p1x + L * Math.sin(angle1);
  const bob1y = pivotY + L * Math.cos(angle1);
  const bob2x = p2x + L * Math.sin(angle2);
  const bob2y = pivotY + L * Math.cos(angle2);

  // Spring connecting the two bobs at mid-height
  const springY = pivotY + L * 0.45;
  const s1x = p1x + (L * 0.45) * Math.sin(angle1);
  const s2x = p2x + (L * 0.45) * Math.sin(angle2);

  const springPts = (() => {
    const pts: string[] = [];
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
      const frac = i / segs;
      const px = s1x + (s2x - s1x) * frac;
      const py = springY + (i > 0 && i < segs ? (i % 2 === 0 ? -5 : 5) : 0);
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const modeLabels: Record<Mode, [string, string]> = {
    sym: [lang === 'de' ? 'Gleichphasig' : 'In-Phase (Mode 1)', `w1 = ${w1.toFixed(2)}`],
    anti: [lang === 'de' ? 'Gegenphasig' : 'Anti-Phase (Mode 2)', `w2 = ${w2.toFixed(2)}`],
    beat: [lang === 'de' ? 'Schwebung' : 'Beat Mode', `wb = ${((w2 - w1) / 2).toFixed(2)}`],
  };

  return (
    <div className="oscillations-card">
      <h3>{lang === 'de' ? 'Gekoppelte Oszillatoren' : 'Coupled Oscillators'}</h3>

      <div className="oscillations-controls">
        {(['sym', 'anti', 'beat'] as Mode[]).map(m => (
          <button key={m} className="oscillations-btn"
            style={mode === m ? { borderColor: '#22cc88', color: '#22cc88' } : {}}
            onClick={() => { setMode(m); reset(); }}>
            {modeLabels[m][0]}
          </button>
        ))}
      </div>

      <div className="oscillations-controls">
        <label>
          {lang === 'de' ? 'Kopplungskonstante' : 'Coupling constant'} k: {kc.toFixed(1)}
          <input type="range" min={0.1} max={6} step={0.1} value={kc} onChange={e => setKc(+e.target.value)} />
        </label>
        <button className="oscillations-btn" onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause' : (lang === 'de' ? 'Abspielen' : 'Play')}
        </button>
        <button className="oscillations-btn" onClick={reset}>Reset</button>
      </div>

      <div className="oscillations-svg-box">
        <svg width="100%" viewBox={`0 0 ${W} ${H}`}>
          {/* support bar */}
          <line x1={100} y1={pivotY} x2={360} y2={pivotY} stroke="#1c1c38" strokeWidth={4} />
          {/* pendulum 1 */}
          <line x1={p1x} y1={pivotY} x2={bob1x} y2={bob1y} stroke="#aaa" strokeWidth={1.5} />
          <circle cx={bob1x} cy={bob1y} r={10} fill="#22cc88" opacity={0.85} />
          {/* pendulum 2 */}
          <line x1={p2x} y1={pivotY} x2={bob2x} y2={bob2y} stroke="#aaa" strokeWidth={1.5} />
          <circle cx={bob2x} cy={bob2y} r={10} fill="#00b4d8" opacity={0.85} />
          {/* coupling spring */}
          <polyline points={springPts} fill="none" stroke="#ffcc00" strokeWidth={1.5} />
          {/* labels */}
          <text x={p1x} y={H - 4} fill="#22cc88" fontSize={9} textAnchor="middle">m1</text>
          <text x={p2x} y={H - 4} fill="#00b4d8" fontSize={9} textAnchor="middle">m2</text>
        </svg>
      </div>

      <div className="oscillations-readout">
        <span>{lang === 'de' ? 'Modus' : 'Mode'}: <strong style={{ color: '#22cc88' }}>{modeLabels[mode][0]}</strong></span>
        <span>{modeLabels[mode][1]}</span>
        <span>w1 = {w1.toFixed(2)} &nbsp; w2 = {w2.toFixed(2)} rad/s</span>
      </div>
    </div>
  );
}
