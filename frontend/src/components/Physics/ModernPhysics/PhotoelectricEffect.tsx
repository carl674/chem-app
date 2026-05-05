import { useState, useMemo } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const H = 6.626e-34;   // Planck's constant (J*s)
const EV = 1.602e-19;  // 1 eV in Joules
const H_EV = H / EV;   // h in eV*s

interface Metal {
  name_en: string;
  name_de: string;
  symbol: string;
  workFunction: number; // eV
}

const METALS: Metal[] = [
  { name_en: 'Sodium', name_de: 'Natrium', symbol: 'Na', workFunction: 2.28 },
  { name_en: 'Potassium', name_de: 'Kalium', symbol: 'K', workFunction: 2.30 },
  { name_en: 'Copper', name_de: 'Kupfer', symbol: 'Cu', workFunction: 4.70 },
  { name_en: 'Platinum', name_de: 'Platin', symbol: 'Pt', workFunction: 5.65 },
];

function freqToWavelength(f: number): number { return 3e8 / f; }

function freqToColor(f: number): string {
  const wl = freqToWavelength(f) * 1e9; // nm
  if (wl < 380) return '#8b00ff';
  if (wl < 440) return `rgb(${Math.round(138 - (wl - 380) / 60 * 138)}, 0, 255)`;
  if (wl < 490) return `rgb(0, ${Math.round((wl - 440) / 50 * 255)}, 255)`;
  if (wl < 510) return `rgb(0, 255, ${Math.round(255 - (wl - 490) / 20 * 255)})`;
  if (wl < 580) return `rgb(${Math.round((wl - 510) / 70 * 255)}, 255, 0)`;
  if (wl < 645) return `rgb(255, ${Math.round(255 - (wl - 580) / 65 * 255)}, 0)`;
  if (wl < 780) return '#ff0000';
  return '#880000';
}

export default function PhotoelectricEffect() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [metalIdx, setMetalIdx] = useState(0);
  const [frequency, setFrequency] = useState(8e14); // Hz
  const [intensity, setIntensity] = useState(50);

  const metal = METALS[metalIdx];
  const phi = metal.workFunction;
  const photonEnergy = H_EV * frequency; // eV
  const thresholdFreq = phi / H_EV;
  const ejected = photonEnergy > phi;
  const keMax = ejected ? photonEnergy - phi : 0;
  const beamColor = freqToColor(frequency);
  const wlNm = (freqToWavelength(frequency) * 1e9).toFixed(0);

  // Graph data: KE vs frequency
  const graphPoints = useMemo(() => {
    const pts: { f: number; ke: number }[] = [];
    for (let f = 2e14; f <= 2e15; f += 2e13) {
      const ke = H_EV * f - phi;
      pts.push({ f, ke: ke > 0 ? ke : 0 });
    }
    return pts;
  }, [phi]);

  // SVG dimensions for graph
  const gw = 500, gh = 220, gpad = 50;
  const fMin = 2e14, fMax = 2e15;
  const keMaxGraph = Math.max(...graphPoints.map(p => p.ke), 1);
  const toX = (f: number) => gpad + ((f - fMin) / (fMax - fMin)) * (gw - gpad - 20);
  const toY = (ke: number) => gh - gpad - (ke / keMaxGraph) * (gh - gpad - 20);

  const lineD = graphPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.f).toFixed(1)},${toY(p.ke).toFixed(1)}`)
    .join(' ');

  // Ejected "electrons" positions
  const electrons = ejected
    ? Array.from({ length: Math.min(Math.round(intensity / 15), 6) }, (_, i) => ({
        dx: (i - 2.5) * 14,
        delay: i * 0.15,
      }))
    : [];

  return (
    <div>
      <div className="mp-card">
        <h3>{de ? 'Photoelektrischer Effekt' : 'Photoelectric Effect'}</h3>
        <div className="mp-formula">KE_max = hf &minus; {'\u03c6'}</div>

        <div className="mp-input-row">
          <label>{de ? 'Metall' : 'Metal'}</label>
          <select value={metalIdx} onChange={e => setMetalIdx(Number(e.target.value))}>
            {METALS.map((m, i) => (
              <option key={i} value={i}>
                {m.symbol} &ndash; {de ? m.name_de : m.name_en} ({'\u03c6'} = {m.workFunction} eV)
              </option>
            ))}
          </select>
        </div>

        <div className="mp-slider-row">
          <label>{de ? 'Frequenz' : 'Frequency'}</label>
          <input
            type="range" min={2e14} max={2e15} step={1e13}
            value={frequency} onChange={e => setFrequency(Number(e.target.value))}
          />
          <span className="mp-slider-val">{(frequency / 1e14).toFixed(1)}{'\u00d7'}10{'\u00b9\u2074'} Hz</span>
        </div>

        <div className="mp-slider-row">
          <label>{de ? 'Intensitaet' : 'Intensity'}</label>
          <input
            type="range" min={10} max={100} step={5}
            value={intensity} onChange={e => setIntensity(Number(e.target.value))}
          />
          <span className="mp-slider-val">{intensity}%</span>
        </div>

        <div className="mp-result">
          <div className="mp-result-line">{de ? 'Wellenlaenge' : 'Wavelength'}: <span>{wlNm} nm</span></div>
          <div className="mp-result-line">{de ? 'Photonenenergie' : 'Photon energy'}: <span>{photonEnergy.toFixed(3)} eV</span></div>
          <div className="mp-result-line">{de ? 'Austrittsarbeit' : 'Work function'} {'\u03c6'}: <span>{phi} eV</span></div>
          <div className="mp-result-line">{de ? 'Schwellenfrequenz' : 'Threshold freq.'}: <span>{(thresholdFreq / 1e14).toFixed(2)}{'\u00d7'}10{'\u00b9\u2074'} Hz</span></div>
          <div className="mp-result-line" style={{ color: ejected ? '#4ade80' : '#f87171', fontWeight: 700 }}>
            {ejected
              ? `${de ? 'Elektronen emittiert!' : 'Electrons ejected!'} KE_max = ${keMax.toFixed(3)} eV`
              : (de ? 'Keine Emission \u2014 Energie unter Schwellenwert' : 'No emission \u2014 energy below threshold')}
          </div>
        </div>

        {/* Visual */}
        <div className="mp-visual" style={{ minHeight: '140px' }}>
          {/* Light beam */}
          <div style={{
            position: 'absolute', left: '50%', top: '10px', transform: 'translateX(-50%)',
            width: `${Math.max(4, intensity / 12)}px`, height: '60px', borderRadius: '3px',
            background: `linear-gradient(to bottom, ${beamColor}, transparent)`,
            opacity: 0.9,
          }} />

          {/* Metal surface */}
          <div style={{
            position: 'absolute', left: '50%', bottom: '20px', transform: 'translateX(-50%)',
            width: '120px', height: '40px', borderRadius: '4px',
            background: 'linear-gradient(135deg, #555, #333)', border: '1px solid #666',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#ccc', fontSize: '0.8rem', fontWeight: 700,
          }}>
            {metal.symbol}
          </div>

          {/* Ejected electrons */}
          {electrons.map((el, i) => (
            <div
              key={i}
              className="mp-electron"
              style={{
                left: `calc(50% + ${el.dx}px)`,
                bottom: '64px',
                animationDelay: `${el.delay}s`,
                '--dx': `${el.dx}px`,
              } as React.CSSProperties}
            />
          ))}

          {!ejected && (
            <div style={{
              position: 'absolute', bottom: '70px', left: '50%', transform: 'translateX(-50%)',
              color: '#666', fontSize: '0.75rem',
            }}>
              {de ? 'Keine Elektronen' : 'No electrons'}
            </div>
          )}
        </div>
      </div>

      {/* KE vs Frequency graph */}
      <div className="mp-card">
        <h3>{de ? 'KE vs. Frequenz' : 'KE vs. Frequency'}</h3>
        <div className="mp-graph-container">
          <svg viewBox={`0 0 ${gw} ${gh}`} style={{ width: '100%', maxWidth: '500px' }}>
            {/* Axes */}
            <line x1={gpad} y1={gh - gpad} x2={gw - 10} y2={gh - gpad} stroke="#444" strokeWidth="1" />
            <line x1={gpad} y1={gh - gpad} x2={gpad} y2={10} stroke="#444" strokeWidth="1" />
            {/* Axis labels */}
            <text x={gw / 2} y={gh - 8} fill="#888" fontSize="11" textAnchor="middle">
              {de ? 'Frequenz (10\u00b9\u2074 Hz)' : 'Frequency (10\u00b9\u2074 Hz)'}
            </text>
            <text x={14} y={gh / 2} fill="#888" fontSize="11" textAnchor="middle" transform={`rotate(-90,14,${gh / 2})`}>
              KE (eV)
            </text>
            {/* Threshold line */}
            <line
              x1={toX(thresholdFreq)} y1={10} x2={toX(thresholdFreq)} y2={gh - gpad}
              stroke="#f87171" strokeWidth="1" strokeDasharray="4,3"
            />
            <text x={toX(thresholdFreq)} y={20} fill="#f87171" fontSize="9" textAnchor="middle">
              f{'\u2080'}
            </text>
            {/* KE line */}
            <path d={lineD} fill="none" stroke="#a855f7" strokeWidth="2" />
            {/* Current point */}
            <circle cx={toX(frequency)} cy={toY(keMax)} r="4" fill="#c4b5fd" />
            {/* Tick marks */}
            {[4, 8, 12, 16, 20].map(v => (
              <g key={v}>
                <line x1={toX(v * 1e14)} y1={gh - gpad} x2={toX(v * 1e14)} y2={gh - gpad + 4} stroke="#555" />
                <text x={toX(v * 1e14)} y={gh - gpad + 14} fill="#666" fontSize="9" textAnchor="middle">{v}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
