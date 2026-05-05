import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const MU0 = 4 * Math.PI * 1e-7;

export default function SolenoidTab() {
  const { lang } = useLang();
  const [N, setN] = useState(50);
  const [I, setI] = useState(2);
  const [L, setL] = useState(0.2);

  const n = N / L;
  const B = MU0 * n * I;

  const fmt = (val: number) => {
    if (Math.abs(val) < 1e-6) return val.toExponential(3) + ' T';
    if (Math.abs(val) < 0.001) return (val * 1e6).toFixed(2) + ' \u00B5T';
    if (Math.abs(val) < 1) return (val * 1e3).toFixed(4) + ' mT';
    return val.toFixed(4) + ' T';
  };

  // SVG dimensions
  const svgW = 500, svgH = 260;
  const coilX1 = 100, coilX2 = 400, coilCY = 130, coilRY = 55;
  const turnSpacing = (coilX2 - coilX1) / Math.max(N, 1);

  return (
    <div>
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Spulensimulator' : 'Solenoid Simulator'}</h3>
        <p>
          {lang === 'de'
            ? 'Aendere Windungszahl, Strom und Laenge, um das Magnetfeld im Inneren einer Spule zu berechnen und zu visualisieren.'
            : 'Adjust turns, current, and length to calculate and visualize the magnetic field inside a solenoid.'}
        </p>
        <div className="magnetism-formula">B = \u03BC\u2080 \u00B7 (N/L) \u00B7 I</div>
      </div>

      {/* Sliders */}
      <div className="magnetism-card">
        <div className="magnetism-slider-row">
          <label>{lang === 'de' ? 'Windungen N:' : 'Turns N:'}</label>
          <input type="range" min={1} max={100} value={N}
            onChange={e => setN(+e.target.value)} />
          <span className="magnetism-slider-val">{N}</span>
        </div>
        <div className="magnetism-slider-row">
          <label>{lang === 'de' ? 'Strom I (A):' : 'Current I (A):'}</label>
          <input type="range" min={0.1} max={10} step={0.1} value={I}
            onChange={e => setI(+e.target.value)} />
          <span className="magnetism-slider-val">{I.toFixed(1)} A</span>
        </div>
        <div className="magnetism-slider-row">
          <label>{lang === 'de' ? 'Laenge L (m):' : 'Length L (m):'}</label>
          <input type="range" min={0.01} max={1} step={0.01} value={L}
            onChange={e => setL(+e.target.value)} />
          <span className="magnetism-slider-val">{L.toFixed(2)} m</span>
        </div>

        {/* Results */}
        <div className="magnetism-result" style={{ marginTop: 12 }}>
          <div style={{ marginBottom: 6 }}>
            <span style={{ color: '#aaa' }}>n = N/L = </span>
            <strong style={{ color: '#aa44ff' }}>{n.toFixed(1)} {lang === 'de' ? 'Wdg/m' : 'turns/m'}</strong>
          </div>
          <div>
            <span style={{ color: '#aaa' }}>B = </span>
            <strong style={{ color: '#ff4488', fontSize: '1.1rem' }}>{fmt(B)}</strong>
          </div>
        </div>
      </div>

      {/* Solenoid SVG */}
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Querschnitt & Feldlinien' : 'Cross Section & Field Lines'}</h3>
        <div className="magnetism-svg-container">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="magnetism-svg">
            {/* Coil turns (limit visual turns for readability) */}
            {Array.from({ length: Math.min(N, 40) }, (_, i) => {
              const x = coilX1 + i * ((coilX2 - coilX1) / Math.min(N, 40));
              return (
                <ellipse key={i} cx={x} cy={coilCY} rx={4} ry={coilRY}
                  fill="none" stroke="#ff4488" strokeWidth={1.5} opacity={0.6} />
              );
            })}

            {/* Internal field lines (uniform, parallel) */}
            {[-30, -15, 0, 15, 30].map((dy, i) => (
              <line key={`in${i}`}
                x1={coilX1 - 10} y1={coilCY + dy}
                x2={coilX2 + 10} y2={coilCY + dy}
                stroke="#aa44ff" strokeWidth={1.5} opacity={0.5 + (B > 0.001 ? 0.3 : 0)}
                markerEnd="url(#solArrow)" />
            ))}

            {/* External field lines (curved, spreading) */}
            {[-25, 0, 25].map((dy, i) => (
              <path key={`ext${i}`}
                d={`M ${coilX2 + 10},${coilCY + dy} C ${coilX2 + 80},${coilCY + dy - 60 - Math.abs(dy)} ${coilX1 - 80},${coilCY + dy - 60 - Math.abs(dy)} ${coilX1 - 10},${coilCY + dy}`}
                fill="none" stroke="#aa44ff" strokeWidth={0.8} opacity={0.25}
                strokeDasharray="4,4" />
            ))}
            {[-25, 0, 25].map((dy, i) => (
              <path key={`ext2${i}`}
                d={`M ${coilX2 + 10},${coilCY + dy} C ${coilX2 + 80},${coilCY + dy + 60 + Math.abs(dy)} ${coilX1 - 80},${coilCY + dy + 60 + Math.abs(dy)} ${coilX1 - 10},${coilCY + dy}`}
                fill="none" stroke="#aa44ff" strokeWidth={0.8} opacity={0.25}
                strokeDasharray="4,4" />
            ))}

            {/* Labels */}
            <text x={coilX1 - 15} y={coilCY - coilRY - 10} fill="#ff4488" fontSize="11" fontWeight="bold">N</text>
            <text x={coilX2 + 5} y={coilCY - coilRY - 10} fill="#4488ff" fontSize="11" fontWeight="bold">S</text>

            {/* Field strength indicator */}
            <rect x={170} y={230} width={160} height={18} rx={4} fill="#1a1a30" />
            <rect x={170} y={230}
              width={Math.min(B / 0.015, 1) * 160} height={18} rx={4}
              fill="#ff4488" opacity={0.7} />
            <text x={250} y={243} fill="#fff" fontSize="10" textAnchor="middle" fontFamily="monospace">
              {fmt(B)}
            </text>

            <defs>
              <marker id="solArrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6" fill="#aa44ff" />
              </marker>
            </defs>
          </svg>
        </div>
        <p style={{ color: '#888', fontSize: '0.8rem', marginTop: 8 }}>
          {lang === 'de'
            ? 'Im Inneren ist das Feld gleichmaessig und parallel. Aussen spreizen sich die Feldlinien (aehnlich einem Stabmagneten).'
            : 'Inside, the field is uniform and parallel. Outside, the field lines spread out (similar to a bar magnet).'}
        </p>
      </div>
    </div>
  );
}
