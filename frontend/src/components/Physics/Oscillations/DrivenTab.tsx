import { useState, useMemo } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function DrivenTab() {
  const { lang } = useLang();
  const [w0, setW0] = useState(4);
  const [wd, setWd] = useState(2);
  const [gamma, setGamma] = useState(0.4);
  const [F0, setF0] = useState(1);

  const W = 540, H = 220;

  const ampAt = (wDrive: number) => {
    const denom = Math.sqrt((w0 * w0 - wDrive * wDrive) ** 2 + (2 * gamma * wDrive) ** 2);
    return denom > 0.001 ? F0 / denom : F0 / 0.001;
  };

  const phaseAt = (wDrive: number) => {
    return -Math.atan2(2 * gamma * wDrive, w0 * w0 - wDrive * wDrive);
  };

  const { curvePts, peakAmp, maxW } = useMemo(() => {
    const maxW = w0 * 2.5 || 10;
    let peak = 0;
    const pts: string[] = [];
    const samples: { w: number; a: number }[] = [];
    for (let px = 0; px <= W; px += 2) {
      const w = (px / W) * maxW;
      const amp = ampAt(w);
      if (amp > peak) peak = amp;
      samples.push({ w, a: amp });
    }
    for (let i = 0; i < samples.length; i++) {
      const px = (samples[i].w / maxW) * W;
      const py = H - 20 - (samples[i].a / (peak || 1)) * (H - 40);
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return { curvePts: pts.join(' '), peakAmp: peak, maxW };
  }, [w0, gamma, F0]);

  const currentAmp = ampAt(wd);
  const currentPhase = phaseAt(wd);
  const markerX = (wd / maxW) * W;
  const markerY = H - 20 - (currentAmp / (peakAmp || 1)) * (H - 40);
  const resFreq = Math.sqrt(Math.max(w0 * w0 - 2 * gamma * gamma, 0));
  const resX = (resFreq / maxW) * W;

  return (
    <div className="oscillations-card">
      <h3>{lang === 'de' ? 'Erzwungene Schwingung & Resonanz' : 'Forced Oscillation & Resonance'}</h3>

      <div className="oscillations-controls">
        <label>
          {lang === 'de' ? 'Eigenfrequenz' : 'Natural freq.'} w0: {w0.toFixed(1)}
          <input type="range" min={1} max={10} step={0.1} value={w0} onChange={e => setW0(+e.target.value)} />
        </label>
        <label>
          {lang === 'de' ? 'Antriebsfreq.' : 'Driving freq.'} wd: {wd.toFixed(1)}
          <input type="range" min={0.1} max={maxW} step={0.1} value={wd} onChange={e => setWd(+e.target.value)}
            style={{ accentColor: '#00b4d8' }} />
        </label>
        <label>
          {lang === 'de' ? 'Daempfung' : 'Damping'} g: {gamma.toFixed(2)}
          <input type="range" min={0.05} max={3} step={0.05} value={gamma} onChange={e => setGamma(+e.target.value)} />
        </label>
        <label>
          {lang === 'de' ? 'Antriebskraft' : 'Driving force'} F0: {F0.toFixed(1)}
          <input type="range" min={0.1} max={5} step={0.1} value={F0} onChange={e => setF0(+e.target.value)} />
        </label>
      </div>

      <div className="oscillations-svg-box">
        <svg width="100%" viewBox={`0 0 ${W} ${H}`}>
          {/* axes */}
          <line x1={0} y1={H - 20} x2={W} y2={H - 20} stroke="#1c1c38" strokeWidth={1} />
          <line x1={0} y1={20} x2={0} y2={H - 20} stroke="#1c1c38" strokeWidth={1} />
          {/* resonance vertical */}
          <line x1={resX} y1={20} x2={resX} y2={H - 20} stroke="#22cc88" strokeWidth={1} strokeDasharray="4 3" opacity={0.5} />
          <text x={resX + 3} y={18} fill="#22cc88" fontSize={8}>
            {lang === 'de' ? 'Resonanz' : 'Resonance'}
          </text>
          {/* response curve */}
          <polyline points={curvePts} fill="none" stroke="#22cc88" strokeWidth={2} />
          {/* current driving frequency marker */}
          <circle cx={markerX} cy={markerY} r={5} fill="#00b4d8" stroke="#fff" strokeWidth={1} />
          <line x1={markerX} y1={markerY} x2={markerX} y2={H - 20} stroke="#00b4d8" strokeWidth={1} strokeDasharray="2 2" />
          {/* labels */}
          <text x={W / 2} y={H - 4} fill="#555" fontSize={9} textAnchor="middle">
            {lang === 'de' ? 'Antriebsfrequenz wd' : 'Driving frequency wd'}
          </text>
          <text x={4} y={14} fill="#555" fontSize={9}>A</text>
        </svg>
      </div>

      <div className="oscillations-readout">
        <span>{lang === 'de' ? 'Amplitude' : 'Amplitude'}: <strong style={{ color: '#22cc88' }}>{currentAmp.toFixed(3)}</strong></span>
        <span>{lang === 'de' ? 'Phasenverz.' : 'Phase lag'}: <strong style={{ color: '#00b4d8' }}>{(currentPhase * 180 / Math.PI).toFixed(1)}deg</strong></span>
        <span>{lang === 'de' ? 'Resonanzfreq.' : 'Resonance freq.'}: <strong>{resFreq.toFixed(2)} rad/s</strong></span>
      </div>
    </div>
  );
}
