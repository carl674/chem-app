import { useState, useEffect, useRef } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function EnergyTab() {
  const { lang } = useLang();
  const [A, setA] = useState(1);
  const [omega, setOmega] = useState(3);
  const [playing, setPlaying] = useState(true);
  const timeRef = useRef(0);
  const animRef = useRef<number>(0);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let running = true;
    const tick = () => {
      if (!running) return;
      timeRef.current += 0.025;
      setT(timeRef.current);
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => { running = false; cancelAnimationFrame(animRef.current); };
  }, [playing]);

  const reset = () => { timeRef.current = 0; setT(0); };

  const k = omega * omega; // m=1
  const x = A * Math.cos(omega * t);
  const v = -A * omega * Math.sin(omega * t);
  const PE = 0.5 * k * x * x;
  const KE = 0.5 * v * v;
  const total = 0.5 * k * A * A;

  const W = 540, H = 180;
  const barW = 50, barGap = 30, barMaxH = H - 40;
  const barY = H - 15;

  // Energy vs time curves
  const curveW = 540, curveH = 130;
  const tWindow = 4;
  const buildCurve = (fn: (tt: number) => number) => {
    const pts: string[] = [];
    for (let px = 0; px <= curveW; px += 2) {
      const tt = t - tWindow + (px / curveW) * tWindow;
      const val = fn(tt);
      const py = curveH - 10 - (val / (total || 0.01)) * (curveH - 20);
      pts.push(`${px},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const keCurve = buildCurve(tt => 0.5 * (A * omega * Math.sin(omega * tt)) ** 2);
  const peCurve = buildCurve(tt => 0.5 * k * (A * Math.cos(omega * tt)) ** 2);
  const totCurve = buildCurve(() => total);

  const keH = (KE / (total || 0.01)) * barMaxH;
  const peH = (PE / (total || 0.01)) * barMaxH;
  const totH = barMaxH;

  return (
    <div className="oscillations-card">
      <h3>{lang === 'de' ? 'Energie in der harmonischen Schwingung' : 'Energy in Simple Harmonic Motion'}</h3>
      <div className="oscillations-formula">KE = 1/2 mv^2 &nbsp; PE = 1/2 kx^2 &nbsp; E = KE + PE = const</div>

      <div className="oscillations-controls">
        <label>
          {lang === 'de' ? 'Amplitude' : 'Amplitude'} A: {A.toFixed(1)}
          <input type="range" min={0.2} max={2} step={0.1} value={A} onChange={e => setA(+e.target.value)} />
        </label>
        <label>
          w: {omega.toFixed(1)} rad/s
          <input type="range" min={1} max={8} step={0.1} value={omega} onChange={e => setOmega(+e.target.value)} />
        </label>
        <button className="oscillations-btn" onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause' : (lang === 'de' ? 'Abspielen' : 'Play')}
        </button>
        <button className="oscillations-btn" onClick={reset}>Reset</button>
      </div>

      {/* Bar chart */}
      <div className="oscillations-svg-box">
        <svg width="100%" viewBox={`0 0 240 ${H}`}>
          {/* KE bar */}
          <rect x={barGap} y={barY - keH} width={barW} height={keH} rx={3} fill="#ff4488" opacity={0.85} />
          <text x={barGap + barW / 2} y={barY + 12} fill="#ff4488" fontSize={9} textAnchor="middle">KE</text>
          {/* PE bar */}
          <rect x={barGap * 2 + barW} y={barY - peH} width={barW} height={peH} rx={3} fill="#22cc88" opacity={0.85} />
          <text x={barGap * 2 + barW + barW / 2} y={barY + 12} fill="#22cc88" fontSize={9} textAnchor="middle">PE</text>
          {/* Total bar */}
          <rect x={barGap * 3 + barW * 2} y={barY - totH} width={barW} height={totH} rx={3} fill="#ffcc00" opacity={0.5} />
          <text x={barGap * 3 + barW * 2 + barW / 2} y={barY + 12} fill="#ffcc00" fontSize={9} textAnchor="middle">
            {lang === 'de' ? 'Gesamt' : 'Total'}
          </text>
        </svg>
      </div>

      {/* Energy vs time */}
      <div className="oscillations-svg-box" style={{ marginTop: 8 }}>
        <svg width="100%" viewBox={`0 0 ${curveW} ${curveH}`}>
          <line x1={0} y1={curveH - 10} x2={curveW} y2={curveH - 10} stroke="#1c1c38" strokeWidth={1} />
          <polyline points={keCurve} fill="none" stroke="#ff4488" strokeWidth={1.5} />
          <polyline points={peCurve} fill="none" stroke="#22cc88" strokeWidth={1.5} />
          <polyline points={totCurve} fill="none" stroke="#ffcc00" strokeWidth={1.5} strokeDasharray="4 3" />
        </svg>
      </div>

      <div style={{ display: 'flex', gap: 14, marginTop: 6, fontSize: '0.78rem' }}>
        <span style={{ color: '#ff4488' }}>--- KE = {KE.toFixed(3)}</span>
        <span style={{ color: '#22cc88' }}>--- PE = {PE.toFixed(3)}</span>
        <span style={{ color: '#ffcc00' }}>--- {lang === 'de' ? 'Gesamt' : 'Total'} = {total.toFixed(3)}</span>
        <span style={{ color: '#888' }}>x = {x.toFixed(2)}</span>
      </div>
    </div>
  );
}
