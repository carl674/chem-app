import { useState, useRef, useEffect, useCallback } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function CollisionSimulator() {
  const { lang } = useLang();
  const [m1, setM1] = useState(2);
  const [v1, setV1] = useState(5);
  const [m2, setM2] = useState(3);
  const [v2, setV2] = useState(-3);
  const [collisionType, setCollisionType] = useState<'elastic' | 'inelastic'>('elastic');
  const [phase, setPhase] = useState<'before' | 'animating' | 'after'>('before');
  const [animProgress, setAnimProgress] = useState(0);
  const rafRef = useRef<number>(0);

  // Compute post-collision velocities
  const computeResult = useCallback(() => {
    if (collisionType === 'elastic') {
      const v1f = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);
      const v2f = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);
      return { v1f, v2f };
    } else {
      const vf = (m1 * v1 + m2 * v2) / (m1 + m2);
      return { v1f: vf, v2f: vf };
    }
  }, [m1, m2, v1, v2, collisionType]);

  const result = computeResult();

  const p1Before = m1 * v1;
  const p2Before = m2 * v2;
  const pTotalBefore = p1Before + p2Before;
  const ke1Before = 0.5 * m1 * v1 * v1;
  const ke2Before = 0.5 * m2 * v2 * v2;
  const keTotalBefore = ke1Before + ke2Before;

  const p1After = m1 * result.v1f;
  const p2After = m2 * result.v2f;
  const pTotalAfter = p1After + p2After;
  const ke1After = 0.5 * m1 * result.v1f * result.v1f;
  const ke2After = 0.5 * m2 * result.v2f * result.v2f;
  const keTotalAfter = ke1After + ke2After;

  function handleCollide() {
    setPhase('animating');
    setAnimProgress(0);
    const start = performance.now();
    const duration = 2000;
    function step(ts: number) {
      const p = Math.min((ts - start) / duration, 1);
      setAnimProgress(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setPhase('after');
      }
    }
    rafRef.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  function handleReset() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setPhase('before');
    setAnimProgress(0);
  }

  // SVG positions
  const svgW = 600;
  const svgH = 120;
  const centerX = svgW / 2;
  const r1 = 12 + Math.min(m1, 20) * 1.2;
  const r2 = 12 + Math.min(m2, 20) * 1.2;
  const startX1 = 80;
  const startX2 = svgW - 80;
  const meetX1 = centerX - r1 - 2;
  const meetX2 = centerX + r2 + 2;

  let ball1X: number, ball2X: number;
  if (phase === 'before') {
    ball1X = startX1;
    ball2X = startX2;
  } else if (phase === 'animating') {
    if (animProgress < 0.4) {
      // approach
      const t = animProgress / 0.4;
      ball1X = startX1 + (meetX1 - startX1) * t;
      ball2X = startX2 + (meetX2 - startX2) * t;
    } else if (animProgress < 0.5) {
      // collision flash
      ball1X = meetX1;
      ball2X = meetX2;
    } else {
      // separate
      const t = (animProgress - 0.5) / 0.5;
      const endX1 = collisionType === 'inelastic' ? centerX - r1 : meetX1 + (result.v1f > 0 ? 1 : -1) * Math.abs(result.v1f) * 20 * t;
      const endX2 = collisionType === 'inelastic' ? centerX + r2 : meetX2 + (result.v2f > 0 ? 1 : -1) * Math.abs(result.v2f) * 20 * t;
      ball1X = collisionType === 'inelastic' ? meetX1 + (endX1 - meetX1) * t : endX1;
      ball2X = collisionType === 'inelastic' ? meetX2 + (endX2 - meetX2) * t : endX2;
    }
  } else {
    // after — final positions
    if (collisionType === 'inelastic') {
      ball1X = centerX - r1;
      ball2X = centerX + r2;
    } else {
      ball1X = meetX1 + (result.v1f > 0 ? 1 : -1) * Math.abs(result.v1f) * 20;
      ball2X = meetX2 + (result.v2f > 0 ? 1 : -1) * Math.abs(result.v2f) * 20;
    }
  }

  const ballY = svgH / 2;
  const isFlash = phase === 'animating' && animProgress >= 0.4 && animProgress < 0.5;

  return (
    <div className="mech-collision">
      <div className="mech-proj-controls">
        <label>
          m{'\u2081'} (kg)
          <input type="number" min={0.1} step={0.1} value={m1} onChange={(e) => { setM1(+e.target.value); handleReset(); }} />
        </label>
        <label>
          v{'\u2081'} (m/s)
          <input type="number" step={0.5} value={v1} onChange={(e) => { setV1(+e.target.value); handleReset(); }} />
        </label>
        <label>
          m{'\u2082'} (kg)
          <input type="number" min={0.1} step={0.1} value={m2} onChange={(e) => { setM2(+e.target.value); handleReset(); }} />
        </label>
        <label>
          v{'\u2082'} (m/s)
          <input type="number" step={0.5} value={v2} onChange={(e) => { setV2(+e.target.value); handleReset(); }} />
        </label>
        <label>
          {lang === 'de' ? 'Typ' : 'Type'}
          <select
            value={collisionType}
            onChange={(e) => { setCollisionType(e.target.value as 'elastic' | 'inelastic'); handleReset(); }}
            className="mech-collision-select"
          >
            <option value="elastic">{lang === 'de' ? 'Elastisch' : 'Elastic'}</option>
            <option value="inelastic">{lang === 'de' ? 'Inelastisch' : 'Inelastic'}</option>
          </select>
        </label>
        <button className="mech-launch-btn" onClick={handleCollide} disabled={phase === 'animating'}>
          {lang === 'de' ? 'Kollidieren' : 'Collide'}
        </button>
        {phase !== 'before' && (
          <button className="mech-launch-btn" style={{ background: '#333', color: '#ccc' }} onClick={handleReset}>
            {lang === 'de' ? 'Zuruecksetzen' : 'Reset'}
          </button>
        )}
      </div>

      <div className="mech-proj-svg-wrap">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="mech-collision-svg">
          <line x1={20} y1={ballY + 30} x2={svgW - 20} y2={ballY + 30} stroke="#1e1e3a" strokeWidth="2" />
          {/* Ball 1 */}
          <circle cx={ball1X} cy={ballY} r={r1} fill="#00d4ff" opacity={isFlash ? 1 : 0.85}>
            {isFlash && <animate attributeName="r" values={`${r1};${r1 + 6};${r1}`} dur="0.2s" repeatCount="1" />}
          </circle>
          <text x={ball1X} y={ballY + 4} fill="#060610" fontSize="11" fontWeight="bold" textAnchor="middle">m{'\u2081'}</text>
          {/* Ball 2 */}
          <circle cx={ball2X} cy={ballY} r={r2} fill="#ff6644" opacity={isFlash ? 1 : 0.85}>
            {isFlash && <animate attributeName="r" values={`${r2};${r2 + 6};${r2}`} dur="0.2s" repeatCount="1" />}
          </circle>
          <text x={ball2X} y={ballY + 4} fill="#060610" fontSize="11" fontWeight="bold" textAnchor="middle">m{'\u2082'}</text>
          {/* Velocity arrows before */}
          {phase === 'before' && (
            <>
              <line x1={ball1X + r1 + 4} y1={ballY} x2={ball1X + r1 + 4 + v1 * 6} y2={ballY} stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrColl1)" />
              <line x1={ball2X - r2 - 4} y1={ballY} x2={ball2X - r2 - 4 + v2 * 6} y2={ballY} stroke="#ff6644" strokeWidth="2" markerEnd="url(#arrColl2)" />
            </>
          )}
          {isFlash && (
            <circle cx={centerX} cy={ballY} r="30" fill="#ffd93d" opacity={0.3}>
              <animate attributeName="r" values="5;35" dur="0.2s" />
              <animate attributeName="opacity" values="0.5;0" dur="0.2s" />
            </circle>
          )}
          <defs>
            <marker id="arrColl1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#00d4ff" /></marker>
            <marker id="arrColl2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7Z" fill="#ff6644" /></marker>
          </defs>
        </svg>
      </div>

      {/* Results table */}
      <div className="mech-collision-results">
        <table className="mech-collision-table">
          <thead>
            <tr>
              <th></th>
              <th>{lang === 'de' ? 'Geschw. (m/s)' : 'Velocity (m/s)'}</th>
              <th>{lang === 'de' ? 'Impuls (kg·m/s)' : 'Momentum (kg·m/s)'}</th>
              <th>{lang === 'de' ? 'Kin. Energie (J)' : 'KE (J)'}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="mech-collision-label">{lang === 'de' ? 'Vorher' : 'Before'} — m{'\u2081'}</td>
              <td>{v1.toFixed(2)}</td>
              <td>{p1Before.toFixed(2)}</td>
              <td>{ke1Before.toFixed(2)}</td>
            </tr>
            <tr>
              <td className="mech-collision-label">{lang === 'de' ? 'Vorher' : 'Before'} — m{'\u2082'}</td>
              <td>{v2.toFixed(2)}</td>
              <td>{p2Before.toFixed(2)}</td>
              <td>{ke2Before.toFixed(2)}</td>
            </tr>
            <tr className="mech-collision-total">
              <td>{lang === 'de' ? 'Gesamt vorher' : 'Total Before'}</td>
              <td>—</td>
              <td>{pTotalBefore.toFixed(2)}</td>
              <td>{keTotalBefore.toFixed(2)}</td>
            </tr>
            <tr>
              <td className="mech-collision-label">{lang === 'de' ? 'Nachher' : 'After'} — m{'\u2081'}</td>
              <td>{result.v1f.toFixed(2)}</td>
              <td>{p1After.toFixed(2)}</td>
              <td>{ke1After.toFixed(2)}</td>
            </tr>
            <tr>
              <td className="mech-collision-label">{lang === 'de' ? 'Nachher' : 'After'} — m{'\u2082'}</td>
              <td>{result.v2f.toFixed(2)}</td>
              <td>{p2After.toFixed(2)}</td>
              <td>{ke2After.toFixed(2)}</td>
            </tr>
            <tr className="mech-collision-total">
              <td>{lang === 'de' ? 'Gesamt nachher' : 'Total After'}</td>
              <td>—</td>
              <td>{pTotalAfter.toFixed(2)}</td>
              <td>{keTotalAfter.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
        <div className="mech-collision-check">
          <span style={{ color: Math.abs(pTotalBefore - pTotalAfter) < 0.01 ? '#4caf50' : '#ff6644' }}>
            {lang === 'de' ? 'Impulserhaltung' : 'Momentum conserved'}: {Math.abs(pTotalBefore - pTotalAfter) < 0.01 ? '\u2714' : '\u2718'}
            {' '}({pTotalBefore.toFixed(2)} {'\u2192'} {pTotalAfter.toFixed(2)})
          </span>
          <span style={{ color: collisionType === 'elastic' ? '#4caf50' : '#ffd93d' }}>
            {lang === 'de' ? 'KE erhalten' : 'KE conserved'}: {Math.abs(keTotalBefore - keTotalAfter) < 0.01 ? '\u2714' : '\u2718'}
            {' '}({keTotalBefore.toFixed(2)} {'\u2192'} {keTotalAfter.toFixed(2)})
          </span>
        </div>
      </div>

      <div className="mech-proj-formulas">
        <code>p = mv</code>
        <code>KE = {'\u00BD'}mv{'\u00B2'}</code>
        <code>{collisionType === 'elastic'
          ? "v\u2081' = (m\u2081-m\u2082)v\u2081 + 2m\u2082v\u2082 / (m\u2081+m\u2082)"
          : "v' = (m\u2081v\u2081 + m\u2082v\u2082) / (m\u2081+m\u2082)"
        }</code>
      </div>
    </div>
  );
}
