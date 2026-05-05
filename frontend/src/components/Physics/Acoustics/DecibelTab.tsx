import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const I0 = 1e-12; // W/m^2 reference

const SOUNDS = [
  { en: 'Threshold of hearing', de: 'Hoerschwelle', db: 0, color: '#22cc66' },
  { en: 'Rustling leaves', de: 'Raschelnde Blaetter', db: 10, color: '#22cc66' },
  { en: 'Whisper', de: 'Fluestern', db: 20, color: '#33dd77' },
  { en: 'Library', de: 'Bibliothek', db: 40, color: '#66dd44' },
  { en: 'Normal conversation', de: 'Normale Unterhaltung', db: 60, color: '#aacc00' },
  { en: 'Vacuum cleaner', de: 'Staubsauger', db: 70, color: '#ccaa00' },
  { en: 'City traffic', de: 'Stadtverkehr', db: 85, color: '#ee8800' },
  { en: 'Lawn mower', de: 'Rasenmaeher', db: 90, color: '#ee6600' },
  { en: 'Rock concert', de: 'Rockkonzert', db: 110, color: '#ee3300' },
  { en: 'Threshold of pain', de: 'Schmerzschwelle', db: 120, color: '#dd0000' },
  { en: 'Jet engine (30 m)', de: 'Duesentriebwerk (30 m)', db: 140, color: '#990000' },
  { en: 'Rocket launch', de: 'Raketenstart', db: 180, color: '#660022' },
];

export default function DecibelTab() {
  const { lang } = useLang();
  const [mode, setMode] = useState<'toDb' | 'toI'>('toDb');
  const [intensity, setIntensity] = useState('1e-6');
  const [dbVal, setDbVal] = useState(60);

  const computedDb = intensity ? 10 * Math.log10(parseFloat(intensity) / I0) : 0;
  const computedI = I0 * Math.pow(10, dbVal / 10);

  function barColor(db: number) {
    if (db <= 40) return '#22cc66';
    if (db <= 70) return '#aacc00';
    if (db <= 90) return '#ee8800';
    if (db <= 120) return '#ee3300';
    return '#990000';
  }

  return (
    <div>
      {/* Calculator */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Dezibel-Rechner' : 'Decibel Calculator'}</h3>
        <div className="acoustics-formula">dB = 10 log10(I / I0)</div>
        <p style={{ color: '#888', fontSize: '0.82rem' }}>
          I0 = 10^(-12) W/m^2 ({lang === 'de' ? 'Referenzintensitaet' : 'reference intensity'})
        </p>

        <div className="acoustics-calc-row" style={{ marginBottom: 12 }}>
          <button className={`acoustics-toggle ${mode === 'toDb' ? 'active' : ''}`}
            onClick={() => setMode('toDb')}>
            I &rarr; dB
          </button>
          <button className={`acoustics-toggle ${mode === 'toI' ? 'active' : ''}`}
            onClick={() => setMode('toI')}>
            dB &rarr; I
          </button>
        </div>

        {mode === 'toDb' ? (
          <>
            <div className="acoustics-calc-row">
              <span>I =</span>
              <input type="text" className="acoustics-input" style={{ width: 100 }}
                value={intensity} onChange={e => setIntensity(e.target.value)} />
              <span>W/m^2</span>
            </div>
            <div className="acoustics-result">
              {isFinite(computedDb) ? `${computedDb.toFixed(1)} dB` : '---'}
            </div>
          </>
        ) : (
          <>
            <div className="acoustics-calc-row">
              <span>dB =</span>
              <input type="number" className="acoustics-input" value={dbVal}
                onChange={e => setDbVal(Number(e.target.value))} />
            </div>
            <div className="acoustics-result">
              I = {computedI.toExponential(2)} W/m^2
            </div>
          </>
        )}
      </div>

      {/* Common sounds table */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Haeufige Schallpegel' : 'Common Sound Levels'}</h3>
        <table className="acoustics-table">
          <thead>
            <tr>
              <th>{lang === 'de' ? 'Quelle' : 'Source'}</th>
              <th>dB</th>
              <th>{lang === 'de' ? 'Pegel' : 'Level'}</th>
            </tr>
          </thead>
          <tbody>
            {SOUNDS.map((s, i) => (
              <tr key={i}>
                <td>{lang === 'de' ? s.de : s.en}</td>
                <td style={{ fontFamily: 'monospace', color: s.color }}>{s.db}</td>
                <td>
                  <div style={{
                    width: `${Math.min(s.db / 1.8, 100)}%`, height: 10,
                    background: s.color, borderRadius: 3, minWidth: 4
                  }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Visual dB scale */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Dezibel-Skala' : 'Decibel Scale'}</h3>
        <div className="acoustics-svg-container">
          <svg viewBox="0 0 520 100" className="acoustics-svg">
            <defs>
              <linearGradient id="dbGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22cc66" />
                <stop offset="30%" stopColor="#aacc00" />
                <stop offset="55%" stopColor="#ee8800" />
                <stop offset="75%" stopColor="#ee3300" />
                <stop offset="100%" stopColor="#660022" />
              </linearGradient>
            </defs>
            <rect x={20} y={25} width={480} height={24} rx={6} fill="url(#dbGrad)" opacity={0.85} />
            {/* Tick marks */}
            {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180].map(db => {
              const x = 20 + (db / 180) * 480;
              return <g key={db}>
                <line x1={x} y1={49} x2={x} y2={58} stroke="#e0e0e0" strokeWidth={1} />
                <text x={x} y={70} fill="#aaa" fontSize="9" textAnchor="middle">{db}</text>
              </g>;
            })}
            <text x={20} y={18} fill="#22cc66" fontSize="9">
              {lang === 'de' ? 'Sicher' : 'Safe'}
            </text>
            <text x={200} y={18} fill="#ee8800" fontSize="9">
              {lang === 'de' ? 'Gehoerschaeden moeglich' : 'Hearing damage risk'}
            </text>
            <text x={400} y={18} fill="#dd0000" fontSize="9">
              {lang === 'de' ? 'Schmerzhaft' : 'Painful'}
            </text>
            <text x={260} y={88} fill="#888" fontSize="9">dB</text>
            {/* Threshold markers */}
            <line x1={20 + (85 / 180) * 480} y1={22} x2={20 + (85 / 180) * 480} y2={52}
              stroke="#ffcc00" strokeWidth={1.5} strokeDasharray="3,2" />
            <line x1={20 + (120 / 180) * 480} y1={22} x2={20 + (120 / 180) * 480} y2={52}
              stroke="#ff4444" strokeWidth={1.5} strokeDasharray="3,2" />
          </svg>
        </div>
        <p style={{ color: '#ee8800', fontSize: '0.82rem', marginTop: 6 }}>
          {lang === 'de'
            ? 'Warnung: Laengere Exposition ueber 85 dB kann zu Gehoerschaeden fuehren. Ab 120 dB tritt Schmerz auf.'
            : 'Warning: Prolonged exposure above 85 dB can cause hearing damage. Pain threshold begins at 120 dB.'}
        </p>
      </div>
    </div>
  );
}
