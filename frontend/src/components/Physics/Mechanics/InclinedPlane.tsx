import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function InclinedPlane() {
  const { lang } = useLang();
  const [mass, setMass] = useState(10);
  const [angle, setAngle] = useState(30);
  const [mu, setMu] = useState(0.2);

  const g = 9.81;
  const rad = (angle * Math.PI) / 180;
  const sinA = Math.sin(rad);
  const cosA = Math.cos(rad);

  const weight = mass * g;
  const normalForce = weight * cosA;
  const frictionForce = mu * normalForce;
  const gravityParallel = weight * sinA;
  const netForce = gravityParallel - frictionForce;
  const acceleration = g * (sinA - mu * cosA);
  const willSlide = acceleration > 0;

  // SVG dimensions
  const svgW = 500;
  const svgH = 320;
  const rampLen = 280;
  const rampBaseX = 60;
  const rampBaseY = svgH - 50;
  const rampTopX = rampBaseX + rampLen * cosA;
  const rampTopY = rampBaseY - rampLen * sinA;

  // Block position (middle of ramp)
  const blockFrac = 0.55;
  const bx = rampBaseX + rampLen * blockFrac * cosA;
  const by = rampBaseY - rampLen * blockFrac * sinA;
  const blockSize = 30;

  // Force arrow scale
  const fScale = 1.2;
  const maxArrow = 80;
  const clampArrow = (f: number) => Math.min(Math.abs(f) * fScale, maxArrow) * Math.sign(f);

  // Directions along and perpendicular to ramp
  const alongX = cosA;
  const alongY = -sinA;
  const perpX = sinA;
  const perpY = cosA;

  return (
    <div className="mech-inclined">
      <div className="mech-proj-controls">
        <label>
          {lang === 'de' ? 'Masse' : 'Mass'} (kg)
          <input type="number" min={0.1} step={0.5} value={mass} onChange={(e) => setMass(+e.target.value)} />
        </label>
        <label>
          {lang === 'de' ? 'Winkel' : 'Angle'} ({'\u00B0'}): {angle}
          <input type="range" min={0} max={90} value={angle} onChange={(e) => setAngle(+e.target.value)} style={{ accentColor: '#00d4ff', width: 150 }} />
        </label>
        <label>
          {'\u03BC'}: {mu.toFixed(2)}
          <input type="range" min={0} max={1} step={0.01} value={mu} onChange={(e) => setMu(+e.target.value)} style={{ accentColor: '#ff6644', width: 150 }} />
        </label>
      </div>

      <div className="mech-proj-svg-wrap">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="mech-inclined-svg">
          {/* Ground */}
          <line x1={20} y1={rampBaseY} x2={svgW - 20} y2={rampBaseY} stroke="#1e1e3a" strokeWidth="2" />
          {/* Ramp triangle */}
          <polygon
            points={`${rampBaseX},${rampBaseY} ${rampTopX},${rampTopY} ${rampTopX},${rampBaseY}`}
            fill="#1a1a30" stroke="#2a2a4a" strokeWidth="2"
          />
          {/* Angle arc */}
          {angle > 0 && angle < 90 && (
            <path
              d={`M ${rampBaseX + 40},${rampBaseY} A 40 40 0 0 0 ${rampBaseX + 40 * cosA},${rampBaseY - 40 * sinA}`}
              fill="none" stroke="#ffd93d" strokeWidth="1.5"
            />
          )}
          <text x={rampBaseX + 50} y={rampBaseY - 8} fill="#ffd93d" fontSize="12">{angle}{'\u00B0'}</text>

          {/* Block */}
          <g transform={`translate(${bx},${by}) rotate(${-angle})`}>
            <rect x={-blockSize / 2} y={-blockSize} width={blockSize} height={blockSize} rx="3" fill="#4466ff" opacity="0.8" />
            <text x={0} y={-blockSize / 2 + 4} fill="#fff" fontSize="10" textAnchor="middle" fontWeight="bold">m</text>
          </g>

          {/* Weight arrow (straight down) */}
          <line x1={bx} y1={by} x2={bx} y2={by + clampArrow(weight)} stroke="#ff6644" strokeWidth="2.5" markerEnd="url(#arrIP_w)" />
          <text x={bx + 8} y={by + clampArrow(weight) - 4} fill="#ff6644" fontSize="10" fontWeight="bold">W</text>

          {/* Normal force (perpendicular to ramp, outward) */}
          <line
            x1={bx} y1={by}
            x2={bx - perpX * clampArrow(normalForce)} y2={by - perpY * clampArrow(normalForce)}
            stroke="#4caf50" strokeWidth="2.5" markerEnd="url(#arrIP_n)"
          />
          <text
            x={bx - perpX * clampArrow(normalForce) - 4} y={by - perpY * clampArrow(normalForce) - 6}
            fill="#4caf50" fontSize="10" fontWeight="bold"
          >N</text>

          {/* Friction (up the ramp) */}
          {mu > 0 && (
            <>
              <line
                x1={bx} y1={by}
                x2={bx + alongX * clampArrow(frictionForce)} y2={by + alongY * clampArrow(frictionForce)}
                stroke="#ffd93d" strokeWidth="2" markerEnd="url(#arrIP_f)"
              />
              <text
                x={bx + alongX * clampArrow(frictionForce) + 4} y={by + alongY * clampArrow(frictionForce) - 6}
                fill="#ffd93d" fontSize="10" fontWeight="bold"
              >f</text>
            </>
          )}

          {/* Gravity parallel component (down the ramp) */}
          <line
            x1={bx} y1={by}
            x2={bx - alongX * clampArrow(gravityParallel)} y2={by - alongY * clampArrow(gravityParallel)}
            stroke="#ff6644" strokeWidth="2" strokeDasharray="4,3" markerEnd="url(#arrIP_gp)"
          />
          <text
            x={bx - alongX * clampArrow(gravityParallel) - 12} y={by - alongY * clampArrow(gravityParallel) + 4}
            fill="#ff6644" fontSize="9"
          >mg sin{'\u03B8'}</text>

          <defs>
            <marker id="arrIP_w" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#ff6644" /></marker>
            <marker id="arrIP_n" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#4caf50" /></marker>
            <marker id="arrIP_f" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#ffd93d" /></marker>
            <marker id="arrIP_gp" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#ff6644" /></marker>
          </defs>
        </svg>
      </div>

      {/* Results */}
      <div className="mech-proj-results" style={{ flexDirection: 'column', gap: 6 }}>
        <span>{lang === 'de' ? 'Gewichtskraft' : 'Weight'}: W = mg = <strong>{weight.toFixed(2)} N</strong></span>
        <span>{lang === 'de' ? 'Normalkraft' : 'Normal Force'}: N = mg cos{'\u03B8'} = <strong>{normalForce.toFixed(2)} N</strong></span>
        <span>{lang === 'de' ? 'Reibungskraft' : 'Friction'}: f = {'\u03BC'}N = <strong>{frictionForce.toFixed(2)} N</strong></span>
        <span>{lang === 'de' ? 'Hangabtriebskraft' : 'Gravity \u2225'}: mg sin{'\u03B8'} = <strong>{gravityParallel.toFixed(2)} N</strong></span>
        <span>{lang === 'de' ? 'Nettokraft' : 'Net Force'}: <strong style={{ color: willSlide ? '#ff6644' : '#4caf50' }}>{netForce.toFixed(2)} N</strong>
          {' '}({willSlide ? (lang === 'de' ? 'gleitet' : 'slides') : (lang === 'de' ? 'statisch' : 'static')})</span>
        <span>{lang === 'de' ? 'Beschleunigung' : 'Acceleration'}: a = g(sin{'\u03B8'} {'\u2212'} {'\u03BC'}cos{'\u03B8'}) = <strong>{acceleration.toFixed(2)} m/s{'\u00B2'}</strong></span>
      </div>

      <div className="mech-proj-formulas">
        <code>a = g(sin{'\u03B8'} {'\u2212'} {'\u03BC'}cos{'\u03B8'})</code>
        <code>N = mg cos{'\u03B8'}</code>
        <code>f = {'\u03BC'}N</code>
      </div>
    </div>
  );
}
