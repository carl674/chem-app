import { useState, useEffect, useRef } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function WaveSimulator() {
  const { lang } = useLang();
  const [amplitude, setAmplitude] = useState(50);
  const [frequency, setFrequency] = useState(2);
  const [wavelength, setWavelength] = useState(150);
  const [showSecond, setShowSecond] = useState(false);
  const [phase, setPhase] = useState(0);
  const [time, setTime] = useState(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    let running = true;
    const tick = () => {
      if (!running) return;
      setTime(t => t + 0.02);
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => { running = false; cancelAnimationFrame(animRef.current); };
  }, []);

  const W = 600, H = 250, cy = H / 2;

  function wave(amp: number, wl: number, freq: number, ph: number) {
    const pts: string[] = [];
    for (let x = 0; x <= W; x += 2) {
      const y = cy - amp * Math.sin(2 * Math.PI * (x / wl - time * freq) + ph);
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function resultantWave() {
    const pts: string[] = [];
    for (let x = 0; x <= W; x += 2) {
      const y1 = amplitude * Math.sin(2 * Math.PI * (x / wavelength - time * frequency));
      const y2 = amplitude * Math.sin(2 * Math.PI * (x / wavelength - time * frequency) + phase * Math.PI / 180);
      const y = cy - (y1 + y2);
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }

  return (
    <div>
      <h3 style={{ color: '#00d4ff', marginBottom: 12 }}>{lang === 'de' ? 'Wellen-Simulator' : 'Wave Simulator'}</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 12 }}>
        <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
          {lang === 'de' ? 'Amplitude' : 'Amplitude'}: {amplitude}px
          <input type="range" min={10} max={100} value={amplitude} onChange={e => setAmplitude(+e.target.value)} style={{ display: 'block', accentColor: '#00d4ff' }} />
        </label>
        <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
          {lang === 'de' ? 'Frequenz' : 'Frequency'}: {frequency} Hz
          <input type="range" min={0.5} max={5} step={0.1} value={frequency} onChange={e => setFrequency(+e.target.value)} style={{ display: 'block', accentColor: '#00d4ff' }} />
        </label>
        <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
          {lang === 'de' ? 'Wellenlaenge' : 'Wavelength'}: {wavelength}px
          <input type="range" min={50} max={300} value={wavelength} onChange={e => setWavelength(+e.target.value)} style={{ display: 'block', accentColor: '#00d4ff' }} />
        </label>
        <label style={{ color: '#aaa', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 6 }}>
          <input type="checkbox" checked={showSecond} onChange={e => setShowSecond(e.target.checked)} style={{ accentColor: '#00d4ff' }} />
          {lang === 'de' ? '2. Welle + Interferenz' : '2nd Wave + Interference'}
        </label>
        {showSecond && (
          <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
            {lang === 'de' ? 'Phasenverschiebung' : 'Phase Shift'}: {phase}°
            <input type="range" min={0} max={360} value={phase} onChange={e => setPhase(+e.target.value)} style={{ display: 'block', accentColor: '#ff6688' }} />
          </label>
        )}
      </div>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: '#080814', borderRadius: 8, border: '1px solid #1c1c38' }}>
        <line x1={0} y1={cy} x2={W} y2={cy} stroke="#1c1c38" strokeWidth={1} />
        <polyline points={wave(amplitude, wavelength, frequency, 0)} fill="none" stroke="#00d4ff" strokeWidth={2} />
        {showSecond && <>
          <polyline points={wave(amplitude, wavelength, frequency, phase * Math.PI / 180)} fill="none" stroke="#ff6688" strokeWidth={1.5} strokeDasharray="4 3" />
          <polyline points={resultantWave()} fill="none" stroke="#44ff88" strokeWidth={2.5} />
        </>}
      </svg>
      {showSecond && (
        <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: '0.78rem' }}>
          <span style={{ color: '#00d4ff' }}>{'\u2501'} {lang === 'de' ? 'Welle 1' : 'Wave 1'}</span>
          <span style={{ color: '#ff6688' }}>{'\u2504'} {lang === 'de' ? 'Welle 2' : 'Wave 2'}</span>
          <span style={{ color: '#44ff88' }}>{'\u2501'} {lang === 'de' ? 'Resultierende' : 'Resultant'}</span>
          <span style={{ color: '#888' }}>{phase === 0 ? (lang === 'de' ? 'Konstruktiv!' : 'Constructive!') : phase === 180 ? (lang === 'de' ? 'Destruktiv!' : 'Destructive!') : ''}</span>
        </div>
      )}
    </div>
  );
}
