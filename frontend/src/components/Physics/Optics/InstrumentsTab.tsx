import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

type Instrument = 'microscope' | 'telescope';

export default function InstrumentsTab() {
  const { lang } = useLang();
  const [inst, setInst] = useState<Instrument>('microscope');
  const [fo, setFo] = useState(4); // objective focal length cm
  const [fe, setFe] = useState(10); // eyepiece focal length cm
  const [tubeL, setTubeL] = useState(16); // tube length cm (microscope)

  const inputStyle = { width: 60, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px' };

  const microM = -(tubeL / fo) * (25 / fe);
  const teleM = fo / fe;

  const W = 440, H = 180;

  return (
    <div>
      <div className="optics-selector">
        <button className={inst === 'microscope' ? 'active' : ''} onClick={() => setInst('microscope')}>
          {lang === 'de' ? 'Mikroskop' : 'Microscope'}
        </button>
        <button className={inst === 'telescope' ? 'active' : ''} onClick={() => setInst('telescope')}>
          {lang === 'de' ? 'Teleskop' : 'Telescope'}
        </button>
      </div>

      <div className="optics-card">
        {inst === 'microscope' ? (<>
          <h4>{lang === 'de' ? 'Verbundmikroskop' : 'Compound Microscope'}</h4>
          <div className="optics-formula">M = -(L/f&#x2092;)(25cm/f&#x2091;)</div>
          <div className="optics-input-row">
            <label>f&#x2092;: <input type="number" min={1} max={20} value={fo} onChange={e => setFo(+e.target.value)} style={{ ...inputStyle, marginLeft: 4 }} /> cm</label>
            <label>f&#x2091;: <input type="number" min={1} max={30} value={fe} onChange={e => setFe(+e.target.value)} style={{ ...inputStyle, marginLeft: 4 }} /> cm</label>
            <label>L ({lang === 'de' ? 'Tubus' : 'Tube'}): <input type="number" min={5} max={30} value={tubeL} onChange={e => setTubeL(+e.target.value)} style={{ ...inputStyle, marginLeft: 4 }} /> cm</label>
          </div>

          <div className="optics-svg-container">
            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
              {/* axis */}
              <line x1={10} y1={90} x2={W - 10} y2={90} stroke="#333" strokeDasharray="4 3" />
              {/* Object */}
              <line x1={40} y1={90} x2={40} y2={70} stroke="#44ff88" strokeWidth={2} />
              <polygon points="36,76 40,70 44,76" fill="#44ff88" />
              <text x={40} y={105} fill="#44ff88" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Objekt' : 'Object'}</text>
              {/* Objective lens */}
              <ellipse cx={90} cy={90} rx={3} ry={35} stroke="#44aaff" strokeWidth={2} fill="none" />
              <text x={90} y={135} fill="#44aaff" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Objektiv' : 'Objective'}</text>
              <text x={90} y={145} fill="#888" fontSize={7} textAnchor="middle">f&#x2092;={fo}cm</text>
              {/* Fo markers */}
              <circle cx={90 - 20} cy={90} r={2} fill="#ffcc00" />
              <circle cx={90 + 20} cy={90} r={2} fill="#ffcc00" />
              {/* Rays through objective */}
              <line x1={40} y1={70} x2={90} y2={70} stroke="#ffcc00" strokeWidth={1} />
              <line x1={90} y1={70} x2={220} y2={110} stroke="#ffcc00" strokeWidth={1} />
              <line x1={40} y1={70} x2={90} y2={95} stroke="#ff6644" strokeWidth={1} opacity={0.6} />
              <line x1={90} y1={95} x2={220} y2={110} stroke="#ff6644" strokeWidth={1} opacity={0.6} />
              {/* Intermediate image */}
              <line x1={220} y1={90} x2={220} y2={110} stroke="#ff88aa" strokeWidth={1.5} strokeDasharray="3 2" />
              <text x={220} y={120} fill="#ff88aa" fontSize={7} textAnchor="middle">{lang === 'de' ? 'Zwischenbild' : 'Intermediate'}</text>
              {/* Eyepiece */}
              <ellipse cx={280} cy={90} rx={3} ry={35} stroke="#a855f7" strokeWidth={2} fill="none" />
              <text x={280} y={135} fill="#a855f7" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Okular' : 'Eyepiece'}</text>
              <text x={280} y={145} fill="#888" fontSize={7} textAnchor="middle">f&#x2091;={fe}cm</text>
              {/* Fe markers */}
              <circle cx={280 - 25} cy={90} r={2} fill="#ffcc00" />
              <circle cx={280 + 25} cy={90} r={2} fill="#ffcc00" />
              {/* Rays to eye - virtual enlarged image */}
              <line x1={220} y1={110} x2={280} y2={110} stroke="#a855f7" strokeWidth={1} />
              <line x1={280} y1={110} x2={340} y2={115} stroke="#a855f7" strokeWidth={1} />
              <line x1={220} y1={110} x2={280} y2={90} stroke="#a855f7" strokeWidth={1} opacity={0.5} />
              <line x1={280} y1={90} x2={340} y2={85} stroke="#a855f7" strokeWidth={1} opacity={0.5} />
              {/* Eye */}
              <ellipse cx={360} cy={90} rx={10} ry={8} stroke="#888" strokeWidth={1} fill="none" />
              <circle cx={360} cy={90} r={3} fill="#44aaff" />
              <text x={360} y={110} fill="#888" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Auge' : 'Eye'}</text>
            </svg>
          </div>

          <div className="optics-result" style={{ marginTop: 10 }}>
            M = <strong>{microM.toFixed(1)}x</strong>
            <span style={{ color: '#888', fontSize: '0.78rem', marginLeft: 12 }}>
              {lang === 'de' ? 'Vergroesserung (negativ = umgekehrt)' : 'Magnification (negative = inverted)'}
            </span>
          </div>
        </>) : (<>
          <h4>{lang === 'de' ? 'Refraktorteleskop' : 'Refracting Telescope'}</h4>
          <div className="optics-formula">M = f&#x2092; / f&#x2091;</div>
          <div className="optics-input-row">
            <label>f&#x2092; ({lang === 'de' ? 'Objektiv' : 'Objective'}): <input type="number" min={10} max={200} value={fo} onChange={e => setFo(+e.target.value)} style={{ ...inputStyle, marginLeft: 4 }} /> cm</label>
            <label>f&#x2091; ({lang === 'de' ? 'Okular' : 'Eyepiece'}): <input type="number" min={1} max={50} value={fe} onChange={e => setFe(+e.target.value)} style={{ ...inputStyle, marginLeft: 4 }} /> cm</label>
          </div>

          <div className="optics-svg-container">
            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
              {/* axis */}
              <line x1={10} y1={90} x2={W - 10} y2={90} stroke="#333" strokeDasharray="4 3" />
              {/* Parallel rays from distant object */}
              <line x1={10} y1={70} x2={120} y2={70} stroke="#ffcc00" strokeWidth={1.2} />
              <line x1={10} y1={90} x2={120} y2={90} stroke="#ffcc00" strokeWidth={1.2} />
              <line x1={10} y1={110} x2={120} y2={110} stroke="#ffcc00" strokeWidth={1.2} />
              <text x={20} y={60} fill="#888" fontSize={8}>{lang === 'de' ? 'Parallele Strahlen' : 'Parallel rays'}</text>
              {/* Objective */}
              <ellipse cx={120} cy={90} rx={4} ry={40} stroke="#44aaff" strokeWidth={2} fill="none" />
              <text x={120} y={140} fill="#44aaff" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Objektiv' : 'Objective'}</text>
              <text x={120} y={150} fill="#888" fontSize={7} textAnchor="middle">f&#x2092;={fo}cm</text>
              {/* Converge to focal point */}
              <line x1={120} y1={70} x2={230} y2={100} stroke="#ffcc00" strokeWidth={1} />
              <line x1={120} y1={90} x2={230} y2={100} stroke="#ffcc00" strokeWidth={1} />
              <line x1={120} y1={110} x2={230} y2={100} stroke="#ffcc00" strokeWidth={1} />
              {/* Shared focal point */}
              <circle cx={230} cy={100} r={3} fill="#ffcc00" />
              <text x={230} y={115} fill="#ffcc00" fontSize={8} textAnchor="middle">F</text>
              {/* Eyepiece */}
              <ellipse cx={280} cy={90} rx={3} ry={35} stroke="#a855f7" strokeWidth={2} fill="none" />
              <text x={280} y={140} fill="#a855f7" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Okular' : 'Eyepiece'}</text>
              <text x={280} y={150} fill="#888" fontSize={7} textAnchor="middle">f&#x2091;={fe}cm</text>
              {/* Rays diverge from focal point through eyepiece */}
              <line x1={230} y1={100} x2={280} y2={75} stroke="#a855f7" strokeWidth={1} />
              <line x1={280} y1={75} x2={340} y2={70} stroke="#a855f7" strokeWidth={1} />
              <line x1={230} y1={100} x2={280} y2={100} stroke="#a855f7" strokeWidth={1} />
              <line x1={280} y1={100} x2={340} y2={100} stroke="#a855f7" strokeWidth={1} />
              <line x1={230} y1={100} x2={280} y2={110} stroke="#a855f7" strokeWidth={1} opacity={0.5} />
              <line x1={280} y1={110} x2={340} y2={115} stroke="#a855f7" strokeWidth={1} opacity={0.5} />
              {/* Eye */}
              <ellipse cx={370} cy={90} rx={10} ry={8} stroke="#888" strokeWidth={1} fill="none" />
              <circle cx={370} cy={90} r={3} fill="#44aaff" />
              <text x={370} y={110} fill="#888" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Auge' : 'Eye'}</text>
            </svg>
          </div>

          <div className="optics-result" style={{ marginTop: 10 }}>
            M = <strong>{teleM.toFixed(1)}x</strong>
            <span style={{ color: '#888', fontSize: '0.78rem', marginLeft: 12 }}>
              {lang === 'de' ? 'Winkelvergroesserung' : 'Angular magnification'}
            </span>
          </div>
        </>)}
      </div>
    </div>
  );
}
