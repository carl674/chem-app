import { useState, useEffect, useRef } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function SHMTab() {
  const { lang } = useLang();
  const [A, setA] = useState(80);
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

  const x = A * Math.cos(omega * t);
  const v = -A * omega * Math.sin(omega * t);
  const a = -A * omega * omega * Math.cos(omega * t);
  const period = (2 * Math.PI / omega).toFixed(2);

  const W = 520, H = 120, cx = W / 2, cy = H / 2;
  const massX = cx + x;

  // Spring zigzag
  const springPts = (() => {
    const pts: string[] = [`30,${cy}`];
    const segs = 16;
    const len = massX - 50;
    for (let i = 1; i <= segs; i++) {
      const px = 30 + (len * i) / (segs + 1);
      const py = cy + (i % 2 === 0 ? -10 : 10);
      pts.push(`${px.toFixed(1)},${py}`);
    }
    pts.push(`${massX.toFixed(1)},${cy}`);
    return pts.join(' ');
  })();

  // Pendulum
  const pendL = 80;
  const theta = (A / 80) * 0.5 * Math.cos(omega * t);
  const bobX = 420 + pendL * Math.sin(theta);
  const bobY = 15 + pendL * Math.cos(theta);

  return (
    <div className="oscillations-card">
      <h3>{lang === 'de' ? 'Einfache harmonische Schwingung' : 'Simple Harmonic Motion'}</h3>
      <div className="oscillations-formula">x(t) = A cos(wt + phi)</div>

      <div className="oscillations-controls">
        <label>
          {lang === 'de' ? 'Amplitude' : 'Amplitude'} A: {A}px
          <input type="range" min={20} max={120} value={A} onChange={e => setA(+e.target.value)} />
        </label>
        <label>
          {lang === 'de' ? 'Kreisfrequenz' : 'Angular freq.'} w: {omega.toFixed(1)} rad/s
          <input type="range" min={0.5} max={8} step={0.1} value={omega} onChange={e => setOmega(+e.target.value)} />
        </label>
        <span style={{ color: '#888', fontSize: '0.8rem' }}>T = {period} s</span>
        <button className="oscillations-btn" onClick={() => setPlaying(!playing)}>
          {playing ? (lang === 'de' ? 'Pause' : 'Pause') : (lang === 'de' ? 'Abspielen' : 'Play')}
        </button>
        <button className="oscillations-btn" onClick={reset}>Reset</button>
      </div>

      <div className="oscillations-svg-box">
        <svg width="100%" viewBox={`0 0 ${W} ${H}`}>
          {/* wall */}
          <rect x={20} y={cy - 30} width={10} height={60} fill="#1c1c38" rx={2} />
          {/* spring */}
          <polyline points={springPts} fill="none" stroke="#22cc88" strokeWidth={2} />
          {/* mass */}
          <rect x={massX - 12} y={cy - 14} width={24} height={28} rx={4} fill="#22cc88" opacity={0.85} />
          {/* equilibrium line */}
          <line x1={cx} y1={cy - 35} x2={cx} y2={cy + 35} stroke="#333" strokeWidth={1} strokeDasharray="3 3" />
          <text x={cx} y={cy + 48} fill="#555" fontSize={9} textAnchor="middle">x=0</text>

          {/* pendulum */}
          <line x1={420} y1={15} x2={bobX} y2={bobY} stroke="#aaa" strokeWidth={1.5} />
          <circle cx={bobX} cy={bobY} r={8} fill="#00b4d8" opacity={0.85} />
          <line x1={400} y1={15} x2={440} y2={15} stroke="#1c1c38" strokeWidth={3} />
          <text x={420} y={H - 6} fill="#555" fontSize={9} textAnchor="middle">
            {lang === 'de' ? 'Pendel' : 'Pendulum'}
          </text>
        </svg>
      </div>

      <div className="oscillations-readout">
        <span>{lang === 'de' ? 'Position' : 'Position'}: <strong style={{ color: '#22cc88' }}>{x.toFixed(1)}</strong></span>
        <span>{lang === 'de' ? 'Geschwindigkeit' : 'Velocity'}: <strong style={{ color: '#00b4d8' }}>{v.toFixed(1)}</strong></span>
        <span>{lang === 'de' ? 'Beschleunigung' : 'Acceleration'}: <strong style={{ color: '#ff6688' }}>{a.toFixed(1)}</strong></span>
        <span>t: <strong>{t.toFixed(2)} s</strong></span>
      </div>
    </div>
  );
}
