import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function EnergyConservation() {
  const { lang } = useLang();
  const [mass, setMass] = useState(5);
  const [maxH, setMaxH] = useState(20);
  const [curH, setCurH] = useState(20);

  const g = 9.81;
  const totalE = mass * g * maxH;
  const pe = mass * g * curH;
  const ke = Math.max(totalE - pe, 0);
  const curV = mass > 0 ? Math.sqrt(Math.max((2 * ke) / mass, 0)) : 0;

  // Bar chart dimensions
  const barSvgW = 320;
  const barSvgH = 220;
  const barMaxH = 160;
  const barW = 60;
  const barBase = barSvgH - 30;
  const maxE = totalE || 1;
  const keBarH = (ke / maxE) * barMaxH;
  const peBarH = (pe / maxE) * barMaxH;
  const totalBarH = barMaxH;

  // Ramp SVG
  const rampSvgW = 400;
  const rampSvgH = 220;
  const rampPad = 30;
  const rampTopY = rampPad + 20;
  const rampBottomY = rampSvgH - rampPad;
  const rampHeight = rampBottomY - rampTopY;
  const rampLeft = rampPad + 40;
  const rampRight = rampSvgW - rampPad;

  // Ball on ramp: height fraction determines position
  const hFrac = maxH > 0 ? curH / maxH : 0;
  const ballX = rampLeft + (1 - hFrac) * (rampRight - rampLeft);
  const ballY = rampTopY + (1 - hFrac) * rampHeight;

  return (
    <div className="mech-energy-conservation">
      <p className="mech-energy-subtitle">
        {lang === 'de'
          ? 'Ziehe den Hoehen-Regler: Die Gesamtenergie bleibt konstant, waehrend KE und PE sich aendern.'
          : 'Drag the height slider: Total energy stays constant while KE and PE trade off.'}
      </p>

      <div className="mech-energy-inputs">
        <label>
          {lang === 'de' ? 'Masse' : 'Mass'}: {mass} kg
          <input type="range" min={1} max={50} value={mass} onChange={(e) => setMass(+e.target.value)} style={{ accentColor: '#00d4ff' }} />
        </label>
        <label>
          {lang === 'de' ? 'Max. Hoehe' : 'Max Height'}: {maxH} m
          <input type="range" min={1} max={100} value={maxH} onChange={(e) => { setMaxH(+e.target.value); setCurH(Math.min(curH, +e.target.value)); }} style={{ accentColor: '#00d4ff' }} />
        </label>
        <label>
          {lang === 'de' ? 'Aktuelle Hoehe' : 'Current Height'}: {curH.toFixed(1)} m
          <input type="range" min={0} max={maxH} step={0.1} value={curH} onChange={(e) => setCurH(+e.target.value)} style={{ accentColor: '#ffd93d' }} />
        </label>
      </div>

      <div className="mech-econs-visuals">
        {/* Ramp with ball */}
        <div className="mech-proj-svg-wrap">
          <svg viewBox={`0 0 ${rampSvgW} ${rampSvgH}`} className="mech-econs-ramp-svg">
            {/* Ramp surface */}
            <polygon
              points={`${rampLeft},${rampTopY} ${rampRight},${rampBottomY} ${rampRight},${rampBottomY + 4} ${rampLeft},${rampTopY + 4}`}
              fill="#1e1e3a"
            />
            {/* Ground */}
            <line x1={rampPad} y1={rampBottomY} x2={rampSvgW - rampPad} y2={rampBottomY} stroke="#2a2a4a" strokeWidth="2" />
            {/* Height lines */}
            <line x1={rampLeft - 10} y1={rampTopY} x2={rampLeft - 10} y2={rampBottomY} stroke="#444" strokeWidth="1" strokeDasharray="3,3" />
            <text x={rampLeft - 14} y={rampTopY - 4} fill="#666" fontSize="9" textAnchor="end">{maxH}m</text>
            <text x={rampLeft - 14} y={rampBottomY + 4} fill="#666" fontSize="9" textAnchor="end">0m</text>
            {/* Current height line */}
            <line x1={ballX - 20} y1={ballY} x2={ballX + 20} y2={ballY} stroke="#ffd93d" strokeWidth="1" strokeDasharray="3,2" />
            <text x={ballX + 24} y={ballY + 4} fill="#ffd93d" fontSize="9">h={curH.toFixed(1)}m</text>
            {/* Ball */}
            <circle cx={ballX} cy={ballY - 12} r="12" fill="#00d4ff" opacity="0.9" />
            <circle cx={ballX} cy={ballY - 12} r="6" fill="#fff" opacity="0.3" />
            {/* Velocity indicator */}
            {curV > 0.5 && (
              <>
                <line
                  x1={ballX} y1={ballY - 12}
                  x2={ballX + Math.min(curV * 2, 60)} y2={ballY - 12}
                  stroke="#ff6644" strokeWidth="2" markerEnd="url(#arrEC)"
                />
                <text x={ballX + Math.min(curV * 2, 60) + 8} y={ballY - 8} fill="#ff6644" fontSize="9">
                  v={curV.toFixed(1)}
                </text>
              </>
            )}
            <defs>
              <marker id="arrEC" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6Z" fill="#ff6644" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Bar chart */}
        <div className="mech-proj-svg-wrap">
          <svg viewBox={`0 0 ${barSvgW} ${barSvgH}`} className="mech-econs-bar-svg">
            {/* KE bar (blue) */}
            <rect x={40} y={barBase - keBarH} width={barW} height={keBarH} rx="4" fill="#00d4ff" opacity="0.85">
              <animate attributeName="height" to={keBarH} dur="0.15s" />
            </rect>
            <text x={40 + barW / 2} y={barBase - keBarH - 6} fill="#00d4ff" fontSize="10" textAnchor="middle" fontWeight="bold">
              {ke.toFixed(0)} J
            </text>
            <text x={40 + barW / 2} y={barBase + 16} fill="#aaa" fontSize="11" textAnchor="middle">KE</text>

            {/* PE bar (red) */}
            <rect x={130} y={barBase - peBarH} width={barW} height={peBarH} rx="4" fill="#ff6644" opacity="0.85">
              <animate attributeName="height" to={peBarH} dur="0.15s" />
            </rect>
            <text x={130 + barW / 2} y={barBase - peBarH - 6} fill="#ff6644" fontSize="10" textAnchor="middle" fontWeight="bold">
              {pe.toFixed(0)} J
            </text>
            <text x={130 + barW / 2} y={barBase + 16} fill="#aaa" fontSize="11" textAnchor="middle">PE</text>

            {/* Total energy line (green) */}
            <line x1={25} y1={barBase - totalBarH} x2={barSvgW - 15} y2={barBase - totalBarH} stroke="#4caf50" strokeWidth="2" strokeDasharray="6,3" />
            <text x={barSvgW - 12} y={barBase - totalBarH - 4} fill="#4caf50" fontSize="9" textAnchor="end">
              E = {totalE.toFixed(0)} J
            </text>

            {/* Axis */}
            <line x1={25} y1={barBase} x2={barSvgW - 15} y2={barBase} stroke="#2a2a4a" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <div className="mech-energy-vals">
        <span>KE = {'\u00BD'}mv{'\u00B2'} = <strong style={{ color: '#00d4ff' }}>{ke.toFixed(1)} J</strong></span>
        <span>PE = mgh = <strong style={{ color: '#ff6644' }}>{pe.toFixed(1)} J</strong></span>
        <span>E = KE + PE = <strong style={{ color: '#4caf50' }}>{totalE.toFixed(1)} J</strong> ({lang === 'de' ? 'konstant' : 'constant'})</span>
        <span>v = {'\u221A'}(2gh) = <strong>{curV.toFixed(2)} m/s</strong></span>
      </div>

      <div className="mech-proj-formulas">
        <code>KE = {'\u00BD'}mv{'\u00B2'}</code>
        <code>PE = mgh</code>
        <code>KE + PE = const</code>
        <code>v = {'\u221A'}(2g(h{'\u2080'} {'\u2212'} h))</code>
      </div>
    </div>
  );
}
