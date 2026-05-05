import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function BeatsTab() {
  const { lang } = useLang();
  const [f1, setF1] = useState(440);
  const [f2, setF2] = useState(444);

  const fBeat = Math.abs(f1 - f2);
  const W = 520, H = 120, cy = 60, amp = 35;
  // Scale so we see ~4 beat cycles in the SVG
  const scale = 0.08;

  function wave(freq: number, x: number) {
    return amp * Math.sin(2 * Math.PI * freq * x * scale);
  }

  return (
    <div>
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Schwebungen (Beats)' : 'Beats'}</h3>
        <p>
          {lang === 'de'
            ? 'Wenn zwei Toene mit leicht unterschiedlicher Frequenz ueberlagert werden, entsteht eine periodische Lautstaerkeschwankung - die Schwebung. Die Schwebungsfrequenz ist die Differenz der beiden Frequenzen.'
            : 'When two tones with slightly different frequencies are superposed, a periodic loudness variation occurs - the beat. The beat frequency equals the difference of the two frequencies.'}
        </p>
        <div className="acoustics-formula">f_beat = |f1 - f2|</div>

        {/* Sliders */}
        <div className="acoustics-calc-row">
          <span>f1 =</span>
          <input type="range" className="acoustics-slider" min={400} max={500} value={f1}
            onChange={e => setF1(Number(e.target.value))} />
          <input type="number" className="acoustics-input" value={f1}
            onChange={e => setF1(Number(e.target.value))} /> Hz
        </div>
        <div className="acoustics-calc-row">
          <span>f2 =</span>
          <input type="range" className="acoustics-slider" min={400} max={500} value={f2}
            onChange={e => setF2(Number(e.target.value))} />
          <input type="number" className="acoustics-input" value={f2}
            onChange={e => setF2(Number(e.target.value))} /> Hz
        </div>

        <div className="acoustics-result">
          f_beat = |{f1} - {f2}| = {fBeat} Hz
        </div>
      </div>

      {/* Individual waveforms */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Einzelne Wellen' : 'Individual Waves'}</h3>
        <div className="acoustics-svg-container">
          <svg viewBox={`0 0 ${W} ${H}`} className="acoustics-svg">
            <line x1={0} y1={cy} x2={W} y2={cy} stroke="#333" strokeWidth={1} strokeDasharray="4,4" />
            <polyline fill="none" stroke="#ff8844" strokeWidth={1.8} opacity={0.8}
              points={Array.from({ length: W }, (_, x) => `${x},${cy - wave(f1, x)}`).join(' ')} />
            <polyline fill="none" stroke="#ffcc00" strokeWidth={1.8} opacity={0.8}
              points={Array.from({ length: W }, (_, x) => `${x},${cy - wave(f2, x)}`).join(' ')} />
            <text x={5} y={15} fill="#ff8844" fontSize="10">f1 = {f1} Hz</text>
            <text x={5} y={28} fill="#ffcc00" fontSize="10">f2 = {f2} Hz</text>
          </svg>
        </div>
      </div>

      {/* Superposition with envelope */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Ueberlagerung (Schwebung)' : 'Superposition (Beat Pattern)'}</h3>
        <div className="acoustics-svg-container">
          <svg viewBox={`0 0 ${W} 140`} className="acoustics-svg">
            <line x1={0} y1={70} x2={W} y2={70} stroke="#333" strokeWidth={1} strokeDasharray="4,4" />
            {/* Superposed wave */}
            <polyline fill="none" stroke="#ff8844" strokeWidth={2}
              points={Array.from({ length: W }, (_, x) => {
                const y = wave(f1, x) + wave(f2, x);
                return `${x},${70 - y * 0.5}`;
              }).join(' ')} />
            {/* Envelope (beat envelope = cos of half-difference) */}
            <polyline fill="none" stroke="#ffcc00" strokeWidth={1.5} strokeDasharray="4,3" opacity={0.7}
              points={Array.from({ length: W }, (_, x) => {
                const env = 2 * amp * Math.abs(Math.cos(Math.PI * (f1 - f2) * x * scale));
                return `${x},${70 - env * 0.5}`;
              }).join(' ')} />
            <polyline fill="none" stroke="#ffcc00" strokeWidth={1.5} strokeDasharray="4,3" opacity={0.7}
              points={Array.from({ length: W }, (_, x) => {
                const env = 2 * amp * Math.abs(Math.cos(Math.PI * (f1 - f2) * x * scale));
                return `${x},${70 + env * 0.5}`;
              }).join(' ')} />
            <text x={5} y={15} fill="#ffcc00" fontSize="10">
              {lang === 'de' ? 'Einhuellende (Beat-Frequenz)' : 'Envelope (beat frequency)'}
            </text>
            <text x={5} y={130} fill="#888" fontSize="10">
              f_beat = {fBeat} Hz
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
