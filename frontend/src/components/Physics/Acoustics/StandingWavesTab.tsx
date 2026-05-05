import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

type WaveType = 'string' | 'open' | 'closed';

export default function StandingWavesTab() {
  const { lang } = useLang();
  const [n, setN] = useState(1);
  const [waveType, setWaveType] = useState<WaveType>('string');
  const [length, setLength] = useState(1);
  const [speed, setSpeed] = useState(343);

  const effectiveN = waveType === 'closed' ? (n * 2 - 1) : n;
  const freq = waveType === 'closed'
    ? (effectiveN * speed) / (4 * length)
    : (n * speed) / (2 * length);
  const formulaStr = waveType === 'closed'
    ? `f_n = n \u00D7 v / (4L)  [n = 1, 3, 5, ...]`
    : `f_n = n \u00D7 v / (2L)`;

  const W = 500, H = 140, cy = 70, amp = 45;

  function drawWave() {
    if (waveType === 'string') {
      const halfWaves = n;
      return (
        <>
          <line x1={20} y1={20} x2={20} y2={120} stroke="#555" strokeWidth={2} />
          <line x1={480} y1={20} x2={480} y2={120} stroke="#555" strokeWidth={2} />
          <polyline fill="none" stroke="#ff8844" strokeWidth={2.5}
            points={Array.from({ length: 461 }, (_, i) => {
              const x = i + 20;
              const y = cy - amp * Math.sin((halfWaves * Math.PI * i) / 460);
              return `${x},${y}`;
            }).join(' ')} />
          {Array.from({ length: halfWaves + 1 }, (_, i) => {
            const nx = 20 + (i * 460) / halfWaves;
            return <g key={i}><circle cx={nx} cy={cy} r={4} fill="#ff6b6b" />
              <text x={nx} y={cy + 18} fill="#ff6b6b" fontSize="9" textAnchor="middle">N</text></g>;
          })}
          {Array.from({ length: halfWaves }, (_, i) => {
            const ax = 20 + ((i + 0.5) * 460) / halfWaves;
            return <text key={i} x={ax} y={cy - amp - 5} fill="#ffcc00" fontSize="9" textAnchor="middle">AN</text>;
          })}
        </>
      );
    }
    if (waveType === 'open') {
      const halfWaves = n;
      return (
        <>
          <line x1={20} y1={20} x2={20} y2={120} stroke="#555" strokeWidth={1} strokeDasharray="4,3" />
          <line x1={480} y1={20} x2={480} y2={120} stroke="#555" strokeWidth={1} strokeDasharray="4,3" />
          <polyline fill="none" stroke="#ff8844" strokeWidth={2.5}
            points={Array.from({ length: 461 }, (_, i) => {
              const x = i + 20;
              const y = cy - amp * Math.cos((halfWaves * Math.PI * i) / 460);
              return `${x},${y}`;
            }).join(' ')} />
          {/* Antinodes at both ends */}
          <text x={20} y={cy - amp - 5} fill="#ffcc00" fontSize="9" textAnchor="middle">AN</text>
          <text x={480} y={cy - amp - 5} fill="#ffcc00" fontSize="9" textAnchor="middle">AN</text>
        </>
      );
    }
    // closed pipe: closed at left (node), open at right (antinode)
    const quarterWaves = effectiveN;
    return (
      <>
        <line x1={20} y1={20} x2={20} y2={120} stroke="#555" strokeWidth={3} />
        <line x1={480} y1={20} x2={480} y2={120} stroke="#555" strokeWidth={1} strokeDasharray="4,3" />
        <polyline fill="none" stroke="#ff8844" strokeWidth={2.5}
          points={Array.from({ length: 461 }, (_, i) => {
            const x = i + 20;
            const y = cy - amp * Math.sin((quarterWaves * Math.PI * i) / (2 * 460));
            return `${x},${y}`;
          }).join(' ')} />
        <circle cx={20} cy={cy} r={4} fill="#ff6b6b" />
        <text x={20} y={cy + 18} fill="#ff6b6b" fontSize="9" textAnchor="middle">N</text>
        <text x={480} y={cy - amp - 5} fill="#ffcc00" fontSize="9" textAnchor="middle">AN</text>
      </>
    );
  }

  return (
    <div>
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Stehende Wellen' : 'Standing Waves'}</h3>
        <p>
          {lang === 'de'
            ? 'Stehende Wellen entstehen durch Ueberlagerung hin- und ruecklaufender Wellen. Knoten (N) = kein Ausschlag, Schwingungsbaeuche (AN) = maximaler Ausschlag.'
            : 'Standing waves form from the superposition of forward and reflected waves. Nodes (N) = no displacement, Antinodes (AN) = maximum displacement.'}
        </p>

        {/* Type selector */}
        <div className="acoustics-calc-row" style={{ marginBottom: 12 }}>
          <span>{lang === 'de' ? 'Typ:' : 'Type:'}</span>
          <button className={`acoustics-toggle ${waveType === 'string' ? 'active' : ''}`}
            onClick={() => setWaveType('string')}>
            {lang === 'de' ? 'Saite' : 'String'}
          </button>
          <button className={`acoustics-toggle ${waveType === 'open' ? 'active' : ''}`}
            onClick={() => setWaveType('open')}>
            {lang === 'de' ? 'Offene Roehre' : 'Open Pipe'}
          </button>
          <button className={`acoustics-toggle ${waveType === 'closed' ? 'active' : ''}`}
            onClick={() => setWaveType('closed')}>
            {lang === 'de' ? 'Geschl. Roehre' : 'Closed Pipe'}
          </button>
        </div>

        {/* Mode selector */}
        <div className="acoustics-calc-row" style={{ marginBottom: 12 }}>
          <span>{lang === 'de' ? 'Harmonische n:' : 'Harmonic n:'}</span>
          {[1, 2, 3, 4].map(i => (
            <button key={i} className={`acoustics-toggle ${n === i ? 'active' : ''}`}
              onClick={() => setN(i)}>{i}</button>
          ))}
          {waveType === 'closed' && (
            <span style={{ color: '#888', fontSize: '0.8rem' }}>
              {lang === 'de' ? `(Effektiv: n=${effectiveN}, nur ungerade)` : `(Effective: n=${effectiveN}, odd only)`}
            </span>
          )}
        </div>

        {/* Inputs */}
        <div className="acoustics-calc-row">
          <span>L =</span>
          <input type="number" className="acoustics-input" value={length}
            onChange={e => setLength(Number(e.target.value))} step={0.1} /> m
          <span style={{ marginLeft: 12 }}>v =</span>
          <input type="number" className="acoustics-input" value={speed}
            onChange={e => setSpeed(Number(e.target.value))} /> m/s
        </div>

        <div className="acoustics-formula">{formulaStr}</div>
        <div className="acoustics-result">
          f_{waveType === 'closed' ? effectiveN : n} = {freq.toFixed(1)} Hz
        </div>

        {/* SVG */}
        <div className="acoustics-svg-container">
          <svg viewBox={`0 0 ${W} ${H}`} className="acoustics-svg">
            <line x1={20} y1={cy} x2={480} y2={cy} stroke="#333" strokeWidth={1} strokeDasharray="4,4" />
            {drawWave()}
          </svg>
        </div>
      </div>
    </div>
  );
}
