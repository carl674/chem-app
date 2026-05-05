import { useState, useEffect, useRef, useCallback } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function PendulumSimulator() {
  const { lang } = useLang();
  const [length, setLength] = useState(1.5);
  const [initAngleDeg, setInitAngleDeg] = useState(30);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  const g = 9.81;
  const period = 2 * Math.PI * Math.sqrt(length / g);
  const frequency = 1 / period;
  const omega = 2 * Math.PI * frequency;
  const initAngleRad = (initAngleDeg * Math.PI) / 180;

  // Current angle from simple harmonic approximation: theta(t) = theta0 * cos(omega * t)
  const currentAngle = initAngleRad * Math.cos(omega * elapsed);
  const currentAngularVelocity = -initAngleRad * omega * Math.sin(omega * elapsed);

  const startAnim = useCallback(() => {
    setRunning(true);
    startRef.current = performance.now();
    function step(ts: number) {
      const t = (ts - startRef.current) / 1000;
      setElapsed(t);
      rafRef.current = requestAnimationFrame(step);
    }
    rafRef.current = requestAnimationFrame(step);
  }, []);

  const stopAnim = useCallback(() => {
    setRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const resetAnim = useCallback(() => {
    stopAnim();
    setElapsed(0);
  }, [stopAnim]);

  useEffect(() => {
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  // SVG pendulum
  const svgW = 400;
  const svgH = 300;
  const pivotX = svgW / 2;
  const pivotY = 40;
  const ropeLen = 160;
  const bobR = 14;
  const bobX = pivotX + ropeLen * Math.sin(currentAngle);
  const bobY = pivotY + ropeLen * Math.cos(currentAngle);

  // Angle vs time plot
  const plotW = 500;
  const plotH = 140;
  const plotPad = 40;
  const plotDuration = Math.max(period * 3, 3);
  const plotPoints: string[] = [];
  const numPts = 200;
  for (let i = 0; i <= numPts; i++) {
    const t = (i / numPts) * plotDuration;
    const a = initAngleDeg * Math.cos(omega * t);
    const px = plotPad + ((plotW - 2 * plotPad) * t) / plotDuration;
    const py = plotH / 2 - (a / Math.max(initAngleDeg, 1)) * (plotH / 2 - 15);
    plotPoints.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  // Current time marker on plot
  const markerT = elapsed % plotDuration;
  const markerX = plotPad + ((plotW - 2 * plotPad) * markerT) / plotDuration;
  const markerAngle = initAngleDeg * Math.cos(omega * elapsed);
  const markerY = plotH / 2 - (markerAngle / Math.max(initAngleDeg, 1)) * (plotH / 2 - 15);

  return (
    <div className="mech-pendulum">
      <div className="mech-proj-controls">
        <label>
          {lang === 'de' ? 'Laenge' : 'Length'} (m): {length.toFixed(2)}
          <input type="range" min={0.2} max={5} step={0.05} value={length} onChange={(e) => { setLength(+e.target.value); resetAnim(); }} style={{ accentColor: '#00d4ff', width: 140 }} />
        </label>
        <label>
          {lang === 'de' ? 'Anfangswinkel' : 'Initial Angle'} ({'\u00B0'}): {initAngleDeg}
          <input type="range" min={1} max={60} value={initAngleDeg} onChange={(e) => { setInitAngleDeg(+e.target.value); resetAnim(); }} style={{ accentColor: '#ff6644', width: 140 }} />
        </label>
        {!running ? (
          <button className="mech-launch-btn" onClick={startAnim}>
            {lang === 'de' ? 'Starten' : 'Start'}
          </button>
        ) : (
          <button className="mech-launch-btn" style={{ background: '#ff6644' }} onClick={stopAnim}>
            {lang === 'de' ? 'Stopp' : 'Stop'}
          </button>
        )}
        <button className="mech-launch-btn" style={{ background: '#333', color: '#ccc' }} onClick={resetAnim}>
          {lang === 'de' ? 'Zuruecksetzen' : 'Reset'}
        </button>
      </div>

      <div className="mech-proj-results">
        <span>{lang === 'de' ? 'Periode' : 'Period'}: T = 2{'\u03C0'}{'\u221A'}(L/g) = <strong>{period.toFixed(3)} s</strong></span>
        <span>{lang === 'de' ? 'Frequenz' : 'Frequency'}: f = <strong>{frequency.toFixed(3)} Hz</strong></span>
        <span>{'\u03C9'} = <strong>{omega.toFixed(3)} rad/s</strong></span>
        <span>{lang === 'de' ? 'Winkelgeschw.' : 'Angular vel.'}: <strong>{currentAngularVelocity.toFixed(3)} rad/s</strong></span>
      </div>

      <div className="mech-pendulum-visuals">
        {/* Pendulum SVG */}
        <div className="mech-proj-svg-wrap" style={{ display: 'inline-block' }}>
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="mech-pendulum-svg">
            {/* Pivot */}
            <rect x={pivotX - 30} y={pivotY - 8} width={60} height={8} rx="3" fill="#2a2a4a" />
            {/* Rope */}
            <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#888" strokeWidth="2" />
            {/* Ghost at initial angle */}
            <line
              x1={pivotX} y1={pivotY}
              x2={pivotX + ropeLen * Math.sin(initAngleRad)} y2={pivotY + ropeLen * Math.cos(initAngleRad)}
              stroke="#444" strokeWidth="1" strokeDasharray="4,4"
            />
            <circle cx={pivotX + ropeLen * Math.sin(initAngleRad)} cy={pivotY + ropeLen * Math.cos(initAngleRad)} r={bobR} fill="#444" opacity="0.3" />
            {/* Ghost at negative initial angle */}
            <line
              x1={pivotX} y1={pivotY}
              x2={pivotX + ropeLen * Math.sin(-initAngleRad)} y2={pivotY + ropeLen * Math.cos(-initAngleRad)}
              stroke="#444" strokeWidth="1" strokeDasharray="4,4"
            />
            <circle cx={pivotX + ropeLen * Math.sin(-initAngleRad)} cy={pivotY + ropeLen * Math.cos(-initAngleRad)} r={bobR} fill="#444" opacity="0.3" />
            {/* Bob */}
            <circle cx={bobX} cy={bobY} r={bobR} fill="#00d4ff" opacity="0.9" />
            <circle cx={bobX} cy={bobY} r={bobR * 0.5} fill="#fff" opacity="0.3" />
            {/* Angle indicator */}
            <line x1={pivotX} y1={pivotY} x2={pivotX} y2={pivotY + 50} stroke="#666" strokeWidth="1" strokeDasharray="3,3" />
            <text x={pivotX + 8} y={pivotY + 30} fill="#ffd93d" fontSize="10">
              {(currentAngle * 180 / Math.PI).toFixed(1)}{'\u00B0'}
            </text>
          </svg>
        </div>

        {/* Angle vs time plot */}
        <div className="mech-proj-svg-wrap">
          <svg viewBox={`0 0 ${plotW} ${plotH}`} className="mech-pendulum-plot">
            {/* Axes */}
            <line x1={plotPad} y1={plotH / 2} x2={plotW - 10} y2={plotH / 2} stroke="#2a2a4a" strokeWidth="1" />
            <line x1={plotPad} y1={10} x2={plotPad} y2={plotH - 10} stroke="#2a2a4a" strokeWidth="1" />
            <text x={plotW / 2} y={plotH - 2} fill="#666" fontSize="10" textAnchor="middle">
              {lang === 'de' ? 'Zeit (s)' : 'Time (s)'}
            </text>
            <text x={8} y={plotH / 2 - 4} fill="#666" fontSize="9">{'\u03B8'}</text>
            {/* Sine wave */}
            <polyline points={plotPoints.join(' ')} fill="none" stroke="#00d4ff" strokeWidth="1.5" opacity="0.7" />
            {/* Current time marker */}
            {running && (
              <circle cx={markerX} cy={markerY} r="4" fill="#ff6644" />
            )}
            {/* Period markers */}
            {[1, 2, 3].map((n) => {
              const tx = plotPad + ((plotW - 2 * plotPad) * period * n) / plotDuration;
              return tx < plotW - 10 ? (
                <g key={n}>
                  <line x1={tx} y1={10} x2={tx} y2={plotH - 10} stroke="#333" strokeWidth="1" strokeDasharray="3,3" />
                  <text x={tx} y={plotH - 14} fill="#555" fontSize="8" textAnchor="middle">{(period * n).toFixed(1)}s</text>
                </g>
              ) : null;
            })}
          </svg>
        </div>
      </div>

      <div className="mech-proj-formulas">
        <code>T = 2{'\u03C0'}{'\u221A'}(L/g)</code>
        <code>{'\u03B8'}(t) = {'\u03B8'}{'\u2080'} cos({'\u03C9'}t)</code>
        <code>{'\u03C9'} = 2{'\u03C0'}f = {'\u221A'}(g/L)</code>
      </div>
    </div>
  );
}
