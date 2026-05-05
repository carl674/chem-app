import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function LorentzForceTab() {
  const { lang } = useLang();
  const [q, setQ] = useState(1.6e-19);
  const [v, setV] = useState(1e6);
  const [B, setB] = useState(0.5);
  const [theta, setTheta] = useState(90);

  const thetaRad = (theta * Math.PI) / 180;
  const F = Math.abs(q) * v * B * Math.sin(thetaRad);

  const fmtSci = (val: number) => {
    if (val === 0) return '0';
    const exp = Math.floor(Math.log10(Math.abs(val)));
    if (exp < -20 || exp > 20) return val.toExponential(3);
    if (Math.abs(val) < 0.001) return val.toExponential(3);
    return val.toExponential(3);
  };

  const inputStyle = { width: 80, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px', fontSize: '0.85rem' };

  return (
    <div>
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Lorentzkraft' : 'Lorentz Force'}</h3>
        <div className="magnetism-formula">F = q v B sin(\u03B8)</div>
        <p>
          {lang === 'de'
            ? 'Die Lorentzkraft wirkt auf eine bewegte Ladung in einem Magnetfeld. Die Kraft steht senkrecht zu Geschwindigkeit und Magnetfeld (Rechte-Hand-Regel).'
            : 'The Lorentz force acts on a moving charge in a magnetic field. The force is perpendicular to both velocity and magnetic field (right-hand rule).'}
        </p>
      </div>

      {/* Vector Diagram */}
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Vektordiagramm (Rechte-Hand-Regel)' : 'Vector Diagram (Right-Hand Rule)'}</h3>
        <div className="magnetism-svg-container">
          <svg viewBox="0 0 400 300" className="magnetism-svg" style={{ maxWidth: 400 }}>
            {/* Origin */}
            <circle cx={200} cy={180} r={3} fill="#fff" />
            {/* v vector (blue, rightward) */}
            <line x1={200} y1={180} x2={340} y2={180} stroke="#4488ff" strokeWidth={3} />
            <polygon points="340,174 355,180 340,186" fill="#4488ff" />
            <text x={345} y={175} fill="#4488ff" fontSize="14" fontWeight="bold">v</text>
            {/* B vector (red, into page shown as going "back-right-up" for 3D effect) */}
            <line x1={200} y1={180} x2={300} y2={100} stroke="#ff4466" strokeWidth={3} />
            <polygon points="296,94 308,96 300,106" fill="#ff4466" />
            <text x={305} y={95} fill="#ff4466" fontSize="14" fontWeight="bold">B</text>
            {/* F vector (green, upward) */}
            <line x1={200} y1={180} x2={200} y2={40} stroke="#44dd66" strokeWidth={3} />
            <polygon points="194,40 200,25 206,40" fill="#44dd66" />
            <text x={208} y={38} fill="#44dd66" fontSize="14" fontWeight="bold">F</text>
            {/* Angle arc between v and B */}
            <path d={`M 240,180 A 40,40 0 0,0 228,152`}
              fill="none" stroke="#ffd93d" strokeWidth={1.5} />
            <text x={245} y={162} fill="#ffd93d" fontSize="12">{'\u03B8'}</text>
            {/* Right-hand rule indicator */}
            <text x={20} y={25} fill="#888" fontSize="10">
              {lang === 'de' ? 'Rechte-Hand-Regel:' : 'Right-hand rule:'}
            </text>
            <text x={20} y={40} fill="#4488ff" fontSize="10">
              {lang === 'de' ? 'Finger: v (blau)' : 'Fingers: v (blue)'}
            </text>
            <text x={20} y={55} fill="#ff4466" fontSize="10">
              {lang === 'de' ? 'Krummen zu: B (rot)' : 'Curl toward: B (red)'}
            </text>
            <text x={20} y={70} fill="#44dd66" fontSize="10">
              {lang === 'de' ? 'Daumen: F (gruen)' : 'Thumb: F (green)'}
            </text>
            {/* Dashed projection lines for 3D feel */}
            <line x1={200} y1={180} x2={300} y2={180} stroke="#444" strokeWidth={0.5} strokeDasharray="3,3" />
            <line x1={300} y1={180} x2={300} y2={100} stroke="#444" strokeWidth={0.5} strokeDasharray="3,3" />
          </svg>
        </div>
      </div>

      {/* Calculator */}
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Rechner' : 'Calculator'}</h3>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Ladung q (C):' : 'Charge q (C):'}</label>
          <input type="number" style={inputStyle} value={q} onChange={e => setQ(+e.target.value)} step={1e-19} />
          <span>({fmtSci(q)} C)</span>
        </div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Geschw. v (m/s):' : 'Velocity v (m/s):'}</label>
          <input type="number" style={inputStyle} value={v} onChange={e => setV(+e.target.value)} step={1e5} />
          <span>({fmtSci(v)} m/s)</span>
        </div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Magnetfeld B (T):' : 'B field (T):'}</label>
          <input type="number" style={inputStyle} value={B} onChange={e => setB(+e.target.value)} step={0.1} />
        </div>
        <div className="magnetism-calc-row">
          <label>{lang === 'de' ? 'Winkel \u03B8 (\u00B0):' : 'Angle \u03B8 (\u00B0):'}</label>
          <input type="number" style={inputStyle} value={theta}
            onChange={e => setTheta(+e.target.value)} min={0} max={180} step={1} />
        </div>
        <div className="magnetism-result">
          <span>F = |q|vB sin(\u03B8) = </span>
          <strong>{fmtSci(F)} N</strong>
        </div>
        <p style={{ color: '#888', fontSize: '0.8rem', marginTop: 8 }}>
          {lang === 'de'
            ? 'Tipp: Fuer ein Elektron verwende q = 1.6e-19 C'
            : 'Tip: For an electron use q = 1.6e-19 C'}
        </p>
      </div>
    </div>
  );
}
