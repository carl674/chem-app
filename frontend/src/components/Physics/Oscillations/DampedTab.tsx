import { useState, useMemo } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

type Regime = 'under' | 'critical' | 'over';

export default function DampedTab() {
  const { lang } = useLang();
  const [regime, setRegime] = useState<Regime>('under');
  const [gamma, setGamma] = useState(0.3);
  const [w0, setW0] = useState(3);
  const A = 1;

  const W = 560, H = 200, cy = H / 2, tMax = 10;
  const colors: Record<Regime, string> = { under: '#22cc88', critical: '#ffcc00', over: '#ff4444' };

  const points = useMemo(() => {
    const pts: string[] = [];
    const envUp: string[] = [];
    const envDn: string[] = [];
    for (let px = 0; px <= W; px += 2) {
      const t = (px / W) * tMax;
      let y = 0;
      if (regime === 'under') {
        const wd = Math.sqrt(Math.max(w0 * w0 - gamma * gamma, 0.01));
        y = A * Math.exp(-gamma * t) * Math.cos(wd * t);
        envUp.push(`${px},${cy - A * Math.exp(-gamma * t) * (cy * 0.4)}`);
        envDn.push(`${px},${cy + A * Math.exp(-gamma * t) * (cy * 0.4)}`);
      } else if (regime === 'critical') {
        y = A * (1 + gamma * t) * Math.exp(-gamma * t);
      } else {
        const r1 = -gamma + Math.sqrt(gamma * gamma - w0 * w0);
        const r2 = -gamma - Math.sqrt(gamma * gamma - w0 * w0);
        y = A * 0.5 * (Math.exp(r1 * t) + Math.exp(r2 * t));
      }
      pts.push(`${px},${(cy - y * cy * 0.4).toFixed(1)}`);
    }
    return { pts: pts.join(' '), envUp: envUp.join(' '), envDn: envDn.join(' ') };
  }, [regime, gamma, w0]);

  const labels: Record<Regime, [string, string]> = {
    under: [lang === 'de' ? 'Unterdaempft' : 'Underdamped', 'x(t) = Ae^(-gt)cos(wd*t)'],
    critical: [lang === 'de' ? 'Kritisch gedaempft' : 'Critically Damped', 'x(t) = A(1+gt)e^(-gt)'],
    over: [lang === 'de' ? 'Ueberdaempft' : 'Overdamped', 'x(t) = C1*e^(r1*t) + C2*e^(r2*t)'],
  };

  return (
    <div className="oscillations-card">
      <h3>{lang === 'de' ? 'Gedaempfte Schwingungen' : 'Damped Oscillations'}</h3>

      <div className="oscillations-controls">
        {(['under', 'critical', 'over'] as Regime[]).map(r => (
          <button key={r} className="oscillations-btn"
            style={regime === r ? { borderColor: colors[r], color: colors[r] } : {}}
            onClick={() => { setRegime(r); if (r === 'critical') setGamma(w0); if (r === 'over') setGamma(w0 + 1); }}>
            {labels[r][0]}
          </button>
        ))}
      </div>

      <div className="oscillations-controls">
        <label>
          {lang === 'de' ? 'Daempfung' : 'Damping'} g: {gamma.toFixed(2)}
          <input type="range" min={0.05} max={6} step={0.05} value={gamma}
            onChange={e => setGamma(+e.target.value)} style={{ accentColor: colors[regime] }} />
        </label>
        <label>
          {lang === 'de' ? 'Eigenfrequenz' : 'Natural freq.'} w0: {w0.toFixed(1)} rad/s
          <input type="range" min={0.5} max={8} step={0.1} value={w0}
            onChange={e => setW0(+e.target.value)} style={{ accentColor: colors[regime] }} />
        </label>
        <span style={{ color: '#888', fontSize: '0.78rem' }}>
          {gamma < w0 ? (lang === 'de' ? 'Unterdaempft' : 'Underdamped') :
           gamma === w0 ? (lang === 'de' ? 'Kritisch' : 'Critical') :
           (lang === 'de' ? 'Ueberdaempft' : 'Overdamped')}
        </span>
      </div>

      <div className="oscillations-formula">{labels[regime][1]}</div>

      <div className="oscillations-svg-box">
        <svg width="100%" viewBox={`0 0 ${W} ${H}`}>
          <line x1={0} y1={cy} x2={W} y2={cy} stroke="#1c1c38" strokeWidth={1} />
          {regime === 'under' && points.envUp && (
            <>
              <polyline points={points.envUp} fill="none" stroke={colors[regime]} strokeWidth={1} strokeDasharray="4 3" opacity={0.4} />
              <polyline points={points.envDn} fill="none" stroke={colors[regime]} strokeWidth={1} strokeDasharray="4 3" opacity={0.4} />
            </>
          )}
          <polyline points={points.pts} fill="none" stroke={colors[regime]} strokeWidth={2} />
          {/* axis labels */}
          <text x={4} y={14} fill="#555" fontSize={9}>x</text>
          <text x={W - 8} y={cy + 14} fill="#555" fontSize={9}>t</text>
        </svg>
      </div>

      <div className="oscillations-readout">
        <span>{lang === 'de' ? 'Regime' : 'Regime'}: <strong style={{ color: colors[regime] }}>{labels[regime][0]}</strong></span>
        <span>wd = {regime === 'under' ? Math.sqrt(Math.max(w0 * w0 - gamma * gamma, 0)).toFixed(2) : 'N/A'} rad/s</span>
      </div>
    </div>
  );
}
