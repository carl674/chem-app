import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const MU0 = 4 * Math.PI * 1e-7; // T*m/A

function WireDiagram() {
  const w = 280, h = 180;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="magnetism-svg" style={{ maxWidth: 280 }}>
      {/* Wire (vertical) */}
      <line x1={140} y1={10} x2={140} y2={170} stroke="#ff4488" strokeWidth={3} />
      <text x={148} y={20} fill="#ff4488" fontSize="10" fontWeight="bold">I</text>
      {/* Distance r */}
      <line x1={140} y1={90} x2={210} y2={90} stroke="#aaa" strokeWidth={1} strokeDasharray="3,3" />
      <text x={170} y={84} fill="#aaa" fontSize="10">r</text>
      {/* Circular field lines */}
      {[30, 55, 75].map((r, i) => (
        <circle key={i} cx={140} cy={90} r={r} fill="none" stroke="#aa44ff" strokeWidth={1} opacity={0.4 + i * 0.1} strokeDasharray="4,4" />
      ))}
      <text x={10} y={170} fill="#888" fontSize="9">B = mu0*I / (2*pi*r)</text>
    </svg>
  );
}

function LoopDiagram() {
  const w = 280, h = 180;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="magnetism-svg" style={{ maxWidth: 280 }}>
      {/* Loop (ellipse for perspective) */}
      <ellipse cx={140} cy={100} rx={60} ry={20} fill="none" stroke="#ff4488" strokeWidth={2.5} />
      <text x={205} y={105} fill="#ff4488" fontSize="10">I</text>
      {/* R label */}
      <line x1={140} y1={100} x2={200} y2={100} stroke="#aaa" strokeWidth={1} strokeDasharray="3,3" />
      <text x={165} y={94} fill="#aaa" fontSize="10">R</text>
      {/* B at center (upward arrow) */}
      <line x1={140} y1={90} x2={140} y2={30} stroke="#aa44ff" strokeWidth={2} markerEnd="url(#bsArrow)" />
      <text x={148} y={40} fill="#aa44ff" fontSize="11" fontWeight="bold">B</text>
      <defs>
        <marker id="bsArrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,6 L3,0 L6,6" fill="#aa44ff" />
        </marker>
      </defs>
      <text x={10} y={170} fill="#888" fontSize="9">B = mu0*I / (2R)</text>
    </svg>
  );
}

function SolenoidDiagram() {
  const w = 280, h = 180;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="magnetism-svg" style={{ maxWidth: 280 }}>
      {/* Coil turns */}
      {Array.from({ length: 10 }, (_, i) => {
        const x = 60 + i * 18;
        return <ellipse key={i} cx={x} cy={90} rx={6} ry={30} fill="none" stroke="#ff4488" strokeWidth={1.5} />;
      })}
      {/* Field lines inside (parallel) */}
      {[-15, 0, 15].map((dy, i) => (
        <line key={i} x1={55} y1={90 + dy} x2={235} y2={90 + dy}
          stroke="#aa44ff" strokeWidth={1.2} opacity={0.5}
          markerEnd="url(#bsArrow)" />
      ))}
      <text x={80} y={20} fill="#888" fontSize="10">n = N/L turns per meter</text>
      <text x={10} y={170} fill="#888" fontSize="9">B = mu0*n*I</text>
    </svg>
  );
}

export default function BiotSavartTab() {
  const { lang } = useLang();
  const [wireI, setWireI] = useState(1);
  const [wireR, setWireR] = useState(0.05);
  const [loopI, setLoopI] = useState(1);
  const [loopR, setLoopR] = useState(0.1);
  const [solI, setSolI] = useState(1);
  const [solN, setSolN] = useState(1000);

  const Bwire = (MU0 * wireI) / (2 * Math.PI * wireR);
  const Bloop = (MU0 * loopI) / (2 * loopR);
  const Bsol = MU0 * solN * solI;

  const fmt = (val: number) => {
    if (Math.abs(val) < 1e-6) return val.toExponential(3);
    if (Math.abs(val) < 0.001) return (val * 1e6).toFixed(2) + ' \u00B5T';
    if (Math.abs(val) < 1) return (val * 1e3).toFixed(4) + ' mT';
    return val.toFixed(4) + ' T';
  };

  const inputStyle = { width: 80, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px', fontSize: '0.85rem' };

  return (
    <div>
      <div className="magnetism-card">
        <div className="magnetism-formula" style={{ marginBottom: 12 }}>
          {'\u03BC\u2080 = 4\u03C0 \u00D7 10\u207B\u2077 T\u00B7m/A'}
        </div>
      </div>

      {/* Straight Wire */}
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Gerader Leiter' : 'Straight Wire'}</h3>
        <div className="magnetism-svg-container"><WireDiagram /></div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Strom I (A):' : 'Current I (A):'}</label>
          <input type="number" style={inputStyle} value={wireI} onChange={e => setWireI(+e.target.value)} step={0.1} />
        </div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Abstand r (m):' : 'Distance r (m):'}</label>
          <input type="number" style={inputStyle} value={wireR} onChange={e => setWireR(+e.target.value)} step={0.01} min={0.001} />
        </div>
        <div className="magnetism-result">
          <span>B = </span><strong>{fmt(Bwire)}</strong>
        </div>
      </div>

      {/* Circular Loop */}
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Kreisschleife (Zentrum)' : 'Circular Loop (Center)'}</h3>
        <div className="magnetism-svg-container"><LoopDiagram /></div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Strom I (A):' : 'Current I (A):'}</label>
          <input type="number" style={inputStyle} value={loopI} onChange={e => setLoopI(+e.target.value)} step={0.1} />
        </div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Radius R (m):' : 'Radius R (m):'}</label>
          <input type="number" style={inputStyle} value={loopR} onChange={e => setLoopR(+e.target.value)} step={0.01} min={0.001} />
        </div>
        <div className="magnetism-result">
          <span>B = </span><strong>{fmt(Bloop)}</strong>
        </div>
      </div>

      {/* Solenoid */}
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Spule (innen)' : 'Solenoid (inside)'}</h3>
        <div className="magnetism-svg-container"><SolenoidDiagram /></div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Strom I (A):' : 'Current I (A):'}</label>
          <input type="number" style={inputStyle} value={solI} onChange={e => setSolI(+e.target.value)} step={0.1} />
        </div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Windungen/m (n):' : 'Turns/m (n):'}</label>
          <input type="number" style={inputStyle} value={solN} onChange={e => setSolN(+e.target.value)} step={10} min={1} />
        </div>
        <div className="magnetism-result">
          <span>B = </span><strong>{fmt(Bsol)}</strong>
        </div>
      </div>
    </div>
  );
}
