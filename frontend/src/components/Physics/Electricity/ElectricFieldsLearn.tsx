import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

/* ═══════════════════════════════════════════════════════════════════════
   Electric Fields - Learning Module
   ═══════════════════════════════════════════════════════════════════════ */

const k = 8.99e9;

/* ─── Section 1: Electric Field Concept ─── */

function FieldConceptSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [testX, setTestX] = useState(200);
  const sourceX = 100;
  const sourceY = 100;
  const testY = 100;
  const Q = 5e-6;
  const q = 1e-6;
  const dx = (testX - sourceX) / 100;
  const r = Math.abs(dx);
  const E = r > 0.1 ? k * Q / (r * r) : 0;
  const F = E * q;
  const arrowLen = Math.min(E / 5000, 80);

  return (
    <div className="ef-learn-section">
      <h3 className="ef-learn-heading">
        {de ? '1. Elektrisches Feld - Konzept' : '1. Electric Field Concept'}
      </h3>
      <div className="ef-learn-formula-box">
        <span className="ef-learn-formula">E = F / q</span>
        <span className="ef-learn-formula-desc">
          {de ? 'Kraft pro positive Testladung' : 'Force per positive test charge'}
        </span>
      </div>
      <p className="ef-learn-text">
        {de
          ? 'Ein elektrisches Feld beschreibt den Einfluss einer Ladung auf den Raum um sie herum. Platziere eine kleine positive Testladung q in der Naehe einer Quelladung Q - die Testladung spuert eine Kraft. Das Verhaeltnis F/q ist das elektrische Feld E.'
          : 'An electric field describes the influence a charge has on the space around it. Place a small positive test charge q near a source charge Q - the test charge feels a force. The ratio F/q is the electric field E.'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'Die Testladung muss winzig klein sein! Warum? Eine grosse Testladung wuerde die Quelladung verschieben und das Feld veraendern, das wir messen wollen. Mathematisch definieren wir E = lim(q\u21920) F/q. In der Praxis nehmen wir eine Ladung, die so klein ist, dass sie das Feld nicht merklich stoert. Die Einheit ist Newton pro Coulomb (N/C) oder aequivalent Volt pro Meter (V/m).'
          : 'The test charge must be vanishingly small! Why? A large test charge would push the source charge around and distort the very field we are trying to measure. Mathematically we define E = lim(q\u21920) F/q. In practice we use a charge small enough that it does not noticeably disturb the field. The unit is Newtons per Coulomb (N/C), equivalently Volts per metre (V/m).'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'Das elektrische Feld ist ein Kraftvermittler (Mediator). Ladung Q erzeugt ein Feld E im gesamten Raum - auch dort, wo keine andere Ladung ist. Erst wenn eine zweite Ladung q in dieses Feld gesetzt wird, wirkt die Kraft F = qE. Das Feld existiert also unabhaengig davon, ob es "getestet" wird. Dieses Konzept ist zentral: Felder uebertragen Wechselwirkungen - nicht die Ladungen direkt.'
          : 'The electric field acts as a force mediator. Charge Q creates a field E throughout all of space - even where no other charge exists. Only when a second charge q is placed into this field does a force F = qE act. The field therefore exists independently of whether it is being "tested." This concept is central: fields transmit interactions - not charges directly.'}
      </p>
      <div className="ef-learn-analogy">
        <strong>{de ? 'Analogie' : 'Analogy'}:</strong>{' '}
        {de
          ? 'Das Gravitationsfeld g = F/m beschreibt die Kraft pro Masse - das kennt ihr schon! Das elektrische Feld E = F/q ist genau dasselbe Konzept, nur fuer Ladungen statt Massen.'
          : 'The gravitational field g = F/m describes force per mass - you already know this! The electric field E = F/q is exactly the same concept, but for charges instead of masses.'}
      </div>

      <div className="ef-learn-interactive-box">
        <p className="ef-learn-interactive-label">
          {de ? 'Verschiebe die Testladung:' : 'Drag the test charge:'}
        </p>
        <input
          type="range" min={140} max={350} value={testX}
          onChange={(e) => setTestX(+e.target.value)}
          className="ef-learn-slider"
        />
        <svg viewBox="0 0 420 200" className="ef-learn-svg">
          {/* source charge */}
          <circle cx={sourceX} cy={sourceY} r={22} fill="#ff444422" stroke="#ff4444" strokeWidth={2} />
          <text x={sourceX} y={sourceY + 5} fill="#ff4444" fontSize="14" textAnchor="middle" fontWeight="bold">+Q</text>

          {/* test charge */}
          <circle cx={testX} cy={testY} r={14} fill="#44ff8822" stroke="#44ff88" strokeWidth={2} />
          <text x={testX} y={testY + 5} fill="#44ff88" fontSize="11" textAnchor="middle" fontWeight="bold">+q</text>

          {/* force arrow */}
          {arrowLen > 2 && (
            <line x1={testX + 18} y1={testY} x2={testX + 18 + arrowLen} y2={testY}
              stroke="#ffd93d" strokeWidth={3} markerEnd="url(#efArrowR)" />
          )}
          <defs>
            <marker id="efArrowR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8Z" fill="#ffd93d" />
            </marker>
          </defs>

          <text x={210} y={160} fill="#789" fontSize="11" textAnchor="middle">
            r = {r.toFixed(2)} m
          </text>
          <text x={210} y={178} fill="#4488ff" fontSize="11" textAnchor="middle">
            E = {E > 1e6 ? E.toExponential(2) : E.toFixed(0)} N/C
          </text>
          <text x={210} y={194} fill="#ffd93d" fontSize="11" textAnchor="middle">
            F = {F > 1e3 ? F.toExponential(2) : F.toFixed(4)} N
          </text>
        </svg>
      </div>

      <div className="ef-takeaway">
        <strong>{de ? 'Kernaussagen:' : 'Key Takeaways:'}</strong>
        <ul>
          <li>{de ? 'E = F/q definiert das Feld als Kraft pro Ladungseinheit.' : 'E = F/q defines the field as force per unit charge.'}</li>
          <li>{de ? 'Die Testladung muss verschwindend klein sein, um das Feld nicht zu stoeren.' : 'The test charge must be vanishingly small so it does not disturb the field.'}</li>
          <li>{de ? 'Das Feld existiert im Raum, auch ohne Testladung.' : 'The field exists in space even without a test charge present.'}</li>
        </ul>
      </div>

      <div className="ef-mistake">
        <strong>{de ? 'Haeufiger Fehler:' : 'Common Mistake:'}</strong>{' '}
        {de
          ? 'E ist NICHT Kraft \u2014 E ist Kraft pro Ladung. Eine groessere Testladung spuert eine groessere Kraft, aber E bleibt gleich!'
          : 'E is NOT force \u2014 E is force per charge. A larger test charge feels a larger force, but E stays the same!'}
      </div>
    </div>
  );
}

/* ─── Section 2: Field from Point Charge ─── */

function PointChargeFieldSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [Q, setQ] = useState(5);

  const graphPoints = useMemo(() => {
    const pts: { r: number; E: number }[] = [];
    for (let r = 0.2; r <= 3; r += 0.05) {
      const E = k * Math.abs(Q * 1e-6) / (r * r);
      pts.push({ r, E });
    }
    return pts;
  }, [Q]);

  const maxE = graphPoints.length > 0 ? graphPoints[0].E : 1;
  const gW = 360;
  const gH = 180;
  const padL = 50;
  const padB = 30;
  const padT = 10;
  const padR = 10;
  const plotW = gW - padL - padR;
  const plotH = gH - padT - padB;

  return (
    <div className="ef-learn-section">
      <h3 className="ef-learn-heading">
        {de ? '2. Feld einer Punktladung' : '2. Field from Point Charge'}
      </h3>
      <div className="ef-learn-formula-box">
        <span className="ef-learn-formula">E = kQ / r{'\u00B2'}</span>
        <span className="ef-learn-formula-desc">k = 8.99 {'\u00D7'} 10{'\u2079'} N{'\u00B7'}m{'\u00B2'}/C{'\u00B2'}</span>
      </div>
      <p className="ef-learn-text">
        {de
          ? 'Das elektrische Feld einer Punktladung nimmt mit dem Quadrat des Abstands ab - genau wie die Gravitationsfeldstaerke g = GM/r\u00B2. Bei einer positiven Ladung zeigt das Feld nach aussen (weg von der Ladung), bei einer negativen nach innen (zur Ladung hin).'
          : 'The electric field from a point charge decreases with the square of distance - just like gravitational field strength g = GM/r\u00B2. For a positive charge the field points outward (away), for a negative charge it points inward (toward the charge).'}
      </p>

      <p className="ef-learn-text">
        {de
          ? 'Vergleich Gravitation vs. Elektrizitaet: Beide Felder folgen einem 1/r\u00B2-Gesetz und werden durch eine Konstante, eine "Quelleigenschaft" und den Abstand bestimmt. Der grosse Unterschied: Gravitation ist immer anziehend (es gibt nur positive Masse), waehrend elektrische Kraefte anziehend ODER abstossend sein koennen (zwei Vorzeichen der Ladung).'
          : 'Comparison of gravity vs. electricity: Both fields follow a 1/r\u00B2 law and are determined by a constant, a "source property," and the distance. The big difference: gravity is always attractive (there is only positive mass), while electric forces can be attractive OR repulsive (two signs of charge).'}
      </p>

      {/* Comparison table */}
      <div className="ef-learn-comparison-table">
        <table>
          <thead>
            <tr>
              <th>{de ? 'Eigenschaft' : 'Property'}</th>
              <th>{de ? 'Gravitation' : 'Gravitational'}</th>
              <th>{de ? 'Elektrisch' : 'Electric'}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>{de ? 'Gesetz' : 'Law'}</td><td>F = GMm/r{'\u00B2'}</td><td>F = kQq/r{'\u00B2'}</td></tr>
            <tr><td>{de ? 'Feld' : 'Field'}</td><td>g = GM/r{'\u00B2'}</td><td>E = kQ/r{'\u00B2'}</td></tr>
            <tr><td>{de ? 'Quelle' : 'Source'}</td><td>{de ? 'Masse m' : 'Mass m'}</td><td>{de ? 'Ladung Q' : 'Charge Q'}</td></tr>
            <tr><td>{de ? 'Konstante' : 'Constant'}</td><td>G = 6.67{'\u00D7'}10{'\u207B\u00B9\u00B9'}</td><td>k = 8.99{'\u00D7'}10{'\u2079'}</td></tr>
            <tr><td>{de ? 'Richtung' : 'Direction'}</td><td>{de ? 'Immer anziehend' : 'Always attractive'}</td><td>{de ? 'Anziehend oder abstossend' : 'Attractive or repulsive'}</td></tr>
            <tr><td>{de ? 'Relative Staerke' : 'Relative strength'}</td><td>{de ? 'Sehr schwach' : 'Very weak'}</td><td>{de ? '~10\u00B3\u2076 mal staerker' : '~10\u00B3\u2076 times stronger'}</td></tr>
          </tbody>
        </table>
      </div>

      <div className="ef-learn-interactive-box">
        <div className="ef-learn-slider-row">
          <label>Q ({'\u03BC'}C):</label>
          <input type="range" min={-10} max={10} step={0.5} value={Q}
            onChange={(e) => setQ(+e.target.value)} className="ef-learn-slider" />
          <span style={{ color: Q >= 0 ? '#ff4444' : '#4488ff', fontWeight: 700, minWidth: 50 }}>
            {Q > 0 ? '+' : ''}{Q}
          </span>
        </div>

        {/* direction indicator */}
        <div className="ef-learn-direction-box">
          <svg viewBox="0 0 200 80" className="ef-learn-svg" style={{ maxWidth: 200 }}>
            <circle cx={100} cy={40} r={18} fill={Q >= 0 ? '#ff444422' : '#4488ff22'}
              stroke={Q >= 0 ? '#ff4444' : '#4488ff'} strokeWidth={2} />
            <text x={100} y={45} fill={Q >= 0 ? '#ff4444' : '#4488ff'} fontSize="12"
              textAnchor="middle" fontWeight="bold">{Q >= 0 ? '+' : '\u2212'}</text>
            {Q !== 0 && (
              <>
                {Q > 0 ? (
                  <>
                    <line x1={125} y1={40} x2={170} y2={40} stroke="#ffd93d" strokeWidth={2} markerEnd="url(#efArrowR2)" />
                    <line x1={75} y1={40} x2={30} y2={40} stroke="#ffd93d" strokeWidth={2} markerEnd="url(#efArrowL2)" />
                  </>
                ) : (
                  <>
                    <line x1={170} y1={40} x2={125} y2={40} stroke="#ffd93d" strokeWidth={2} markerEnd="url(#efArrowL3)" />
                    <line x1={30} y1={40} x2={75} y2={40} stroke="#ffd93d" strokeWidth={2} markerEnd="url(#efArrowR3)" />
                  </>
                )}
              </>
            )}
            <defs>
              <marker id="efArrowR2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#ffd93d" /></marker>
              <marker id="efArrowL2" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto"><path d="M8,0 L0,4 L8,8Z" fill="#ffd93d" /></marker>
              <marker id="efArrowR3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#ffd93d" /></marker>
              <marker id="efArrowL3" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto"><path d="M8,0 L0,4 L8,8Z" fill="#ffd93d" /></marker>
            </defs>
          </svg>
          <span className="ef-learn-direction-label">
            {Q === 0
              ? (de ? 'Kein Feld' : 'No field')
              : Q > 0
                ? (de ? 'Feld zeigt nach aussen' : 'Field points outward')
                : (de ? 'Feld zeigt nach innen' : 'Field points inward')}
          </span>
        </div>

        {/* E vs r graph */}
        <p className="ef-learn-interactive-label" style={{ marginTop: 12 }}>
          {de ? 'Graph: E vs r' : 'Graph: E vs r'}
        </p>
        <svg viewBox={`0 0 ${gW} ${gH}`} className="ef-learn-svg">
          {/* axes */}
          <line x1={padL} y1={padT} x2={padL} y2={gH - padB} stroke="#556" strokeWidth={1} />
          <line x1={padL} y1={gH - padB} x2={gW - padR} y2={gH - padB} stroke="#556" strokeWidth={1} />
          <text x={padL - 5} y={padT + 10} fill="#789" fontSize="9" textAnchor="end">E</text>
          <text x={gW - padR} y={gH - padB + 15} fill="#789" fontSize="9" textAnchor="end">r</text>

          {/* curve */}
          {graphPoints.length > 1 && (
            <polyline
              fill="none" stroke="#4488ff" strokeWidth={2}
              points={graphPoints.map((p) => {
                const x = padL + ((p.r - 0.2) / 2.8) * plotW;
                const y = padT + plotH - (Math.min(p.E, maxE) / maxE) * plotH;
                return `${x},${y}`;
              }).join(' ')}
            />
          )}

          {/* label */}
          <text x={padL + plotW / 2} y={padT + 20} fill="#4488ff" fontSize="10" textAnchor="middle">
            E = kQ/r{'\u00B2'} (1/r{'\u00B2'} {de ? 'Abfall' : 'falloff'})
          </text>
        </svg>
      </div>

      <div className="ef-takeaway">
        <strong>{de ? 'Kernaussagen:' : 'Key Takeaways:'}</strong>
        <ul>
          <li>{de ? 'E nimmt mit 1/r\u00B2 ab - Verdopple den Abstand, E wird geviertelt.' : 'E decreases as 1/r\u00B2 - double the distance, E drops to one quarter.'}</li>
          <li>{de ? 'Positive Ladung: Feld zeigt radial nach aussen. Negative: radial nach innen.' : 'Positive charge: field points radially outward. Negative: radially inward.'}</li>
          <li>{de ? 'Gravitation und Elektrizitaet folgen demselben mathematischen Muster.' : 'Gravity and electricity follow the same mathematical pattern.'}</li>
        </ul>
      </div>

      <div className="ef-mistake">
        <strong>{de ? 'Haeufiger Fehler:' : 'Common Mistake:'}</strong>{' '}
        {de
          ? 'Negative Ladung: Feld zeigt ZUR Ladung, nicht weg. Das Feld zeigt immer in die Richtung, in die eine positive Testladung beschleunigt wuerde.'
          : 'Negative charge: field points TOWARD the charge, not away. The field always points in the direction a positive test charge would accelerate.'}
      </div>
    </div>
  );
}

/* ─── Section 3: Field Lines ─── */

function FieldLinesSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  type Charge = { x: number; y: number; q: number };
  const [charges, setCharges] = useState<Charge[]>([
    { x: 150, y: 120, q: 1 },
    { x: 300, y: 120, q: -1 },
  ]);
  const [addSign, setAddSign] = useState<1 | -1>(1);

  const svgW = 450;
  const svgH = 240;

  const handleSvgClick = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * svgW;
    const y = ((e.clientY - rect.top) / rect.height) * svgH;
    // don't place too close to existing
    const tooClose = charges.some((c) => Math.hypot(c.x - x, c.y - y) < 25);
    if (!tooClose && charges.length < 8) {
      setCharges([...charges, { x, y, q: addSign }]);
    }
  }, [charges, addSign, svgW, svgH]);

  // Compute field lines via simple Euler integration
  const fieldLines = useMemo(() => {
    const lines: { x: number; y: number }[][] = [];
    const nLines = 8;

    charges.forEach((ch) => {
      if (ch.q <= 0) return; // lines start from positive
      for (let i = 0; i < nLines; i++) {
        const angle = (2 * Math.PI * i) / nLines;
        const pts: { x: number; y: number }[] = [];
        let px = ch.x + 18 * Math.cos(angle);
        let py = ch.y + 18 * Math.sin(angle);
        for (let step = 0; step < 200; step++) {
          pts.push({ x: px, y: py });
          let ex = 0;
          let ey = 0;
          for (const c of charges) {
            const ddx = px - c.x;
            const ddy = py - c.y;
            const rr = Math.max(Math.hypot(ddx, ddy), 5);
            const emag = c.q / (rr * rr);
            ex += emag * (ddx / rr);
            ey += emag * (ddy / rr);
          }
          const emag = Math.hypot(ex, ey);
          if (emag < 1e-10) break;
          const stepSize = 4;
          px += (ex / emag) * stepSize;
          py += (ey / emag) * stepSize;
          if (px < 0 || px > svgW || py < 0 || py > svgH) break;
          // stop if near a negative charge
          const nearNeg = charges.find((c) => c.q < 0 && Math.hypot(px - c.x, py - c.y) < 15);
          if (nearNeg) { pts.push({ x: px, y: py }); break; }
        }
        if (pts.length > 2) lines.push(pts);
      }
    });

    // If all charges are negative, draw lines inward
    if (charges.length > 0 && charges.every((c) => c.q < 0)) {
      charges.forEach((ch) => {
        for (let i = 0; i < nLines; i++) {
          const angle = (2 * Math.PI * i) / nLines;
          const pts: { x: number; y: number }[] = [];
          const startR = 80;
          let px = ch.x + startR * Math.cos(angle);
          let py = ch.y + startR * Math.sin(angle);
          for (let step = 0; step < 100; step++) {
            pts.push({ x: px, y: py });
            const ddx = ch.x - px;
            const ddy = ch.y - py;
            const rr = Math.max(Math.hypot(ddx, ddy), 5);
            if (rr < 15) break;
            const stepSize = 4;
            px += (ddx / rr) * stepSize;
            py += (ddy / rr) * stepSize;
          }
          if (pts.length > 2) lines.push(pts);
        }
      });
    }

    return lines;
  }, [charges, svgW, svgH]);

  return (
    <div className="ef-learn-section">
      <h3 className="ef-learn-heading">
        {de ? '3. Feldlinien' : '3. Field Lines'}
      </h3>
      <p className="ef-learn-text">
        {de
          ? 'Feldlinien visualisieren das elektrische Feld. Sie starten auf positiven Ladungen und enden auf negativen. Sie kreuzen sich nie. Die Dichte der Linien zeigt die Staerke des Feldes an - je dichter, desto staerker.'
          : 'Field lines visualize the electric field. They start on positive charges and end on negative ones. They never cross. Line density indicates field strength - denser means stronger.'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'Die Anzahl der Feldlinien, die von einer Ladung ausgehen (oder auf ihr enden), ist proportional zum Betrag der Ladung. Eine Ladung von +2Q hat doppelt so viele ausgehende Linien wie +Q. Deshalb kann man an der Liniendichte direkt die Feldstaerke ablesen: Wo die Linien dicht beieinander liegen, ist das Feld stark.'
          : 'The number of field lines leaving (or ending on) a charge is proportional to the magnitude of that charge. A charge of +2Q has twice as many outgoing lines as +Q. This is why you can read field strength directly from line density: where lines are closely packed, the field is strong.'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'Feldlinien kreuzen sich NIEMALS. Warum? An jedem Punkt im Raum hat das Feld genau eine Richtung. Wuerden sich zwei Linien kreuzen, gaebe es am Kreuzungspunkt zwei verschiedene Richtungen - ein Widerspruch. Ausserdem stehen Feldlinien immer senkrecht auf Aequipotentialflaechen und beginnen/enden immer senkrecht auf Leiter-Oberflaechen.'
          : 'Field lines NEVER cross. Why? At every point in space the field has exactly one direction. If two lines crossed, there would be two different directions at the intersection - a contradiction. Additionally, field lines are always perpendicular to equipotential surfaces and always begin/end perpendicular to conductor surfaces.'}
      </p>

      <div className="ef-learn-interactive-box">
        <div className="ef-learn-slider-row" style={{ marginBottom: 8 }}>
          <label>{de ? 'Klicke auf die SVG-Flaeche um Ladungen zu platzieren' : 'Click on the SVG area to place charges'}</label>
        </div>
        <div className="ef-learn-slider-row" style={{ marginBottom: 8 }}>
          <button
            className={addSign === 1 ? 'ef-learn-btn ef-learn-btn-active' : 'ef-learn-btn'}
            onClick={() => setAddSign(1)}
          >+ {de ? 'Positiv' : 'Positive'}</button>
          <button
            className={addSign === -1 ? 'ef-learn-btn ef-learn-btn-active' : 'ef-learn-btn'}
            onClick={() => setAddSign(-1)}
          >{'\u2212'} {de ? 'Negativ' : 'Negative'}</button>
          <button className="ef-learn-btn" onClick={() => setCharges([])}>
            {de ? 'Loeschen' : 'Clear'}
          </button>
        </div>

        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="ef-learn-svg ef-learn-svg-clickable" onClick={handleSvgClick}>
          <rect x={0} y={0} width={svgW} height={svgH} fill="transparent" />
          {/* field lines */}
          {fieldLines.map((pts, li) => (
            <polyline
              key={li}
              fill="none"
              stroke="#4488ff55"
              strokeWidth={1.5}
              points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
            />
          ))}
          {/* charges */}
          {charges.map((c, i) => (
            <g key={i}>
              <circle cx={c.x} cy={c.y} r={14}
                fill={c.q > 0 ? '#ff444422' : '#4488ff22'}
                stroke={c.q > 0 ? '#ff4444' : '#4488ff'} strokeWidth={2} />
              <text x={c.x} y={c.y + 5} fill={c.q > 0 ? '#ff4444' : '#4488ff'}
                fontSize="14" textAnchor="middle" fontWeight="bold">
                {c.q > 0 ? '+' : '\u2212'}
              </text>
            </g>
          ))}
        </svg>

        <div className="ef-learn-rules">
          <p>{de ? 'Regeln fuer Feldlinien:' : 'Rules for field lines:'}</p>
          <ul>
            <li>{de ? 'Linien starten auf + Ladungen' : 'Lines start on + charges'}</li>
            <li>{de ? 'Linien enden auf \u2212 Ladungen' : 'Lines end on \u2212 charges'}</li>
            <li>{de ? 'Linien kreuzen sich nie' : 'Lines never cross'}</li>
            <li>{de ? 'Dichtere Linien = staerkeres Feld' : 'Denser lines = stronger field'}</li>
            <li>{de ? 'Anzahl Linien \u221D Betrag der Ladung' : 'Number of lines \u221D magnitude of charge'}</li>
          </ul>
        </div>
      </div>

      <div className="ef-takeaway">
        <strong>{de ? 'Kernaussagen:' : 'Key Takeaways:'}</strong>
        <ul>
          <li>{de ? 'Feldlinien geben Richtung UND Staerke des Feldes an.' : 'Field lines indicate both direction AND strength of the field.'}</li>
          <li>{de ? 'Mehr Linien = groessere Ladung. Dichtere Linien = staerkeres Feld.' : 'More lines = larger charge. Denser lines = stronger field.'}</li>
          <li>{de ? 'Feldlinien kreuzen sich nie - das Feld hat an jedem Punkt genau eine Richtung.' : 'Field lines never cross - the field has exactly one direction at every point.'}</li>
        </ul>
      </div>
    </div>
  );
}

/* ─── Section 4: Superposition ─── */

function SuperpositionSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [probeX, setProbeX] = useState(225);
  const [probeY, setProbeY] = useState(100);

  const c1 = { x: 100, y: 100, q: 5e-6 };
  const c2 = { x: 350, y: 100, q: -3e-6 };
  const svgW = 450;
  const svgH = 200;

  const calcE = (cx: number, cy: number, Q: number) => {
    const ddx = probeX - cx;
    const ddy = probeY - cy;
    const r = Math.max(Math.hypot(ddx, ddy) / 100, 0.05);
    const emag = k * Math.abs(Q) / (r * r);
    const dir = Q > 0 ? 1 : -1;
    const angle = Math.atan2(ddy, ddx);
    return { ex: dir * emag * Math.cos(angle), ey: dir * emag * Math.sin(angle), mag: emag };
  };

  const e1 = calcE(c1.x, c1.y, c1.q);
  const e2 = calcE(c2.x, c2.y, c2.q);
  const etx = e1.ex + e2.ex;
  const ety = e1.ey + e2.ey;
  const eMag = Math.hypot(etx, ety);

  const scaleArrow = (ex: number, ey: number, maxLen: number) => {
    const mag = Math.hypot(ex, ey);
    if (mag < 1) return { dx: 0, dy: 0 };
    const len = Math.min(Math.log10(mag + 1) * 12, maxLen);
    return { dx: (ex / mag) * len, dy: (ey / mag) * len };
  };

  const a1 = scaleArrow(e1.ex, e1.ey, 60);
  const a2 = scaleArrow(e2.ex, e2.ey, 60);
  const at = scaleArrow(etx, ety, 80);

  return (
    <div className="ef-learn-section">
      <h3 className="ef-learn-heading">
        {de ? '4. Superposition' : '4. Superposition'}
      </h3>
      <div className="ef-learn-formula-box">
        <span className="ef-learn-formula">E_total = E{'\u2081'} + E{'\u2082'}</span>
        <span className="ef-learn-formula-desc">{de ? 'Vektoraddition' : 'Vector addition'}</span>
      </div>
      <p className="ef-learn-text">
        {de
          ? 'Das elektrische Feld mehrerer Ladungen ist die Vektorsumme der einzelnen Felder. Jede Ladung erzeugt ihr eigenes Feld, und diese ueberlagern sich (Superpositionsprinzip).'
          : 'The electric field of multiple charges is the vector sum of individual fields. Each charge creates its own field, and these overlap (superposition principle).'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'Wichtig: Superposition bedeutet Vektoraddition, nicht einfache Addition der Betraege! Die Richtungen muessen beruecksichtigt werden. Zwei gleich starke Felder koennen sich verstaerken (gleiche Richtung), abschwaechen (entgegengesetzt) oder ein Feld in eine ganz neue Richtung erzeugen (im Winkel zueinander).'
          : 'Important: superposition means vector addition, not simple addition of magnitudes! The directions must be accounted for. Two equally strong fields can reinforce (same direction), weaken (opposite), or produce a field in an entirely new direction (at an angle to each other).'}
      </p>

      {/* Worked numerical example */}
      <div className="ef-learn-explanation">
        <strong>{de ? 'Zahlenbeispiel:' : 'Worked Example:'}</strong>
        <p style={{ margin: '0.4rem 0 0' }}>
          {de
            ? 'Q\u2081 = +4 \u03BCC bei x = 0, Q\u2082 = \u22122 \u03BCC bei x = 0.6 m. Finde E bei x = 0.3 m.'
            : 'Q\u2081 = +4 \u03BCC at x = 0, Q\u2082 = \u22122 \u03BCC at x = 0.6 m. Find E at x = 0.3 m.'}
        </p>
        <p style={{ margin: '0.3rem 0 0', fontFamily: 'monospace', fontSize: '0.85rem' }}>
          E\u2081 = kQ\u2081/r\u2081{'\u00B2'} = (8.99{'\u00D7'}10{'\u2079'})(4{'\u00D7'}10{'\u207B\u2076'})/(0.3){'\u00B2'} = 4.0{'\u00D7'}10{'\u2075'} N/C {de ? '(nach rechts, weg von +Q\u2081)' : '(rightward, away from +Q\u2081)'}
        </p>
        <p style={{ margin: '0.3rem 0 0', fontFamily: 'monospace', fontSize: '0.85rem' }}>
          E\u2082 = kQ\u2082/r\u2082{'\u00B2'} = (8.99{'\u00D7'}10{'\u2079'})(2{'\u00D7'}10{'\u207B\u2076'})/(0.3){'\u00B2'} = 2.0{'\u00D7'}10{'\u2075'} N/C {de ? '(nach rechts, hin zu \u2212Q\u2082)' : '(rightward, toward \u2212Q\u2082)'}
        </p>
        <p style={{ margin: '0.3rem 0 0', fontFamily: 'monospace', fontSize: '0.85rem' }}>
          E_total = E\u2081 + E\u2082 = 4.0{'\u00D7'}10{'\u2075'} + 2.0{'\u00D7'}10{'\u2075'} = <strong>6.0{'\u00D7'}10{'\u2075'} N/C</strong> {de ? 'nach rechts' : 'rightward'}
        </p>
        <p style={{ margin: '0.3rem 0 0', fontSize: '0.82rem', color: '#9ab' }}>
          {de
            ? 'Beide Felder zeigen in dieselbe Richtung (nach rechts), also addieren sich die Betraege direkt.'
            : 'Both fields point in the same direction (rightward), so the magnitudes add directly.'}
        </p>
      </div>

      <div className="ef-learn-interactive-box">
        <div className="ef-learn-slider-row">
          <label>{de ? 'Sonde X:' : 'Probe X:'}</label>
          <input type="range" min={30} max={420} value={probeX}
            onChange={(e) => setProbeX(+e.target.value)} className="ef-learn-slider" />
        </div>
        <div className="ef-learn-slider-row">
          <label>{de ? 'Sonde Y:' : 'Probe Y:'}</label>
          <input type="range" min={20} max={180} value={probeY}
            onChange={(e) => setProbeY(+e.target.value)} className="ef-learn-slider" />
        </div>

        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="ef-learn-svg">
          <defs>
            <marker id="supArrowB" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#4488ff" /></marker>
            <marker id="supArrowR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#ff4444" /></marker>
            <marker id="supArrowY" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#ffd93d" /></marker>
          </defs>

          {/* charges */}
          <circle cx={c1.x} cy={c1.y} r={18} fill="#ff444422" stroke="#ff4444" strokeWidth={2} />
          <text x={c1.x} y={c1.y + 5} fill="#ff4444" fontSize="12" textAnchor="middle" fontWeight="bold">+5{'\u03BC'}C</text>

          <circle cx={c2.x} cy={c2.y} r={18} fill="#4488ff22" stroke="#4488ff" strokeWidth={2} />
          <text x={c2.x} y={c2.y + 5} fill="#4488ff" fontSize="12" textAnchor="middle" fontWeight="bold">{'\u2212'}3{'\u03BC'}C</text>

          {/* probe */}
          <circle cx={probeX} cy={probeY} r={6} fill="#44ff8844" stroke="#44ff88" strokeWidth={2} />

          {/* E1 arrow (blue) */}
          {Math.hypot(a1.dx, a1.dy) > 2 && (
            <line x1={probeX} y1={probeY} x2={probeX + a1.dx} y2={probeY + a1.dy}
              stroke="#4488ff" strokeWidth={2} markerEnd="url(#supArrowB)" />
          )}
          {/* E2 arrow (red) */}
          {Math.hypot(a2.dx, a2.dy) > 2 && (
            <line x1={probeX} y1={probeY} x2={probeX + a2.dx} y2={probeY + a2.dy}
              stroke="#ff4444" strokeWidth={2} markerEnd="url(#supArrowR)" />
          )}
          {/* total arrow (yellow) */}
          {Math.hypot(at.dx, at.dy) > 2 && (
            <line x1={probeX} y1={probeY} x2={probeX + at.dx} y2={probeY + at.dy}
              stroke="#ffd93d" strokeWidth={3} markerEnd="url(#supArrowY)" />
          )}

          {/* legend */}
          <rect x={10} y={svgH - 55} width={130} height={50} rx={6} fill="#0d142099" />
          <line x1={18} y1={svgH - 40} x2={38} y2={svgH - 40} stroke="#4488ff" strokeWidth={2} />
          <text x={42} y={svgH - 37} fill="#789" fontSize="9">E{'\u2081'} ({de ? 'von' : 'from'} +Q)</text>
          <line x1={18} y1={svgH - 25} x2={38} y2={svgH - 25} stroke="#ff4444" strokeWidth={2} />
          <text x={42} y={svgH - 22} fill="#789" fontSize="9">E{'\u2082'} ({de ? 'von' : 'from'} {'\u2212'}Q)</text>
          <line x1={18} y1={svgH - 10} x2={38} y2={svgH - 10} stroke="#ffd93d" strokeWidth={3} />
          <text x={42} y={svgH - 7} fill="#789" fontSize="9">E_total</text>
        </svg>

        <div className="ef-learn-readout">
          |E_total| = {eMag > 1e6 ? eMag.toExponential(2) : eMag.toFixed(0)} N/C
        </div>
      </div>

      <div className="ef-takeaway">
        <strong>{de ? 'Kernaussagen:' : 'Key Takeaways:'}</strong>
        <ul>
          <li>{de ? 'Felder addieren sich als Vektoren - Richtung zaehlt!' : 'Fields add as vectors - direction matters!'}</li>
          <li>{de ? 'Bei entgegengesetzten Richtungen koennen sich Felder teilweise oder ganz aufheben.' : 'Fields in opposite directions can partially or fully cancel.'}</li>
          <li>{de ? 'Es gibt immer einen Nullpunkt zwischen zwei gleich geladenen Punktladungen.' : 'There is always a null point between two like charges.'}</li>
        </ul>
      </div>
    </div>
  );
}

/* ─── Section 5: Uniform Field ─── */

function UniformFieldSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [voltage, setVoltage] = useState(100);
  const [distance, setDistance] = useState(5);

  const E = distance > 0 ? voltage / (distance / 100) : 0;
  const svgW = 400;
  const svgH = 200;
  const plateGap = Math.min(Math.max(distance * 15, 40), 280);

  // Dynamically compute field line y-positions based on plate area
  const plateTop = 20;
  const plateBottom = 180;
  const numLines = 5;
  const fieldLineYs = useMemo(() => {
    const ys: number[] = [];
    for (let i = 0; i < numLines; i++) {
      ys.push(plateTop + ((i + 1) / (numLines + 1)) * (plateBottom - plateTop));
    }
    return ys;
  }, [numLines]);

  return (
    <div className="ef-learn-section">
      <h3 className="ef-learn-heading">
        {de ? '5. Homogenes Feld (Plattenkondensator)' : '5. Uniform Field (Parallel Plates)'}
      </h3>
      <div className="ef-learn-formula-box">
        <span className="ef-learn-formula">E = V / d</span>
        <span className="ef-learn-formula-desc">
          {de ? 'Spannung / Plattenabstand' : 'Voltage / plate separation'}
        </span>
      </div>
      <p className="ef-learn-text">
        {de
          ? 'Zwischen zwei parallelen geladenen Platten ist das Feld ueberall gleich stark und zeigt von + nach \u2212. Die Feldlinien sind parallel und gleichmaessig verteilt. Analogie: Das Gravitationsfeld nahe der Erdoberflaeche ist auch ungefaehr homogen!'
          : 'Between two parallel charged plates, the field is uniform everywhere and points from + to \u2212. Field lines are parallel and evenly spaced. Analogy: The gravitational field near Earth\'s surface is also approximately uniform!'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'In der Realitaet sind die Platten nicht unendlich gross. An den Raendern biegen sich die Feldlinien nach aussen - diesen Effekt nennt man Randeffekte oder Streufeld (Fringing). Je naeher man am Rand ist, desto weniger homogen ist das Feld. Deshalb idealisieren wir oft zu "unendlich ausgedehnten" Platten: Dann verschwinden die Randeffekte und E = V/d gilt exakt ueberall zwischen den Platten.'
          : 'In reality the plates are not infinitely large. At the edges the field lines bulge outward - this effect is called fringing. The closer you are to the edge, the less uniform the field becomes. That is why we often idealize to "infinitely extended" plates: then fringing disappears and E = V/d holds exactly everywhere between the plates.'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'Die Idealisierung "unendliche Platten" ist erstaunlich gut, solange der Plattenabstand d viel kleiner als die Plattenbreite ist (d << L). In der Mitte eines realen Kondensators weicht das Feld nur um wenige Prozent vom idealen Wert ab. Diese Naeherung wird in fast allen Schulaufgaben und vielen technischen Anwendungen verwendet.'
          : 'The "infinite plates" idealization is surprisingly good as long as the plate separation d is much smaller than the plate width (d << L). In the center of a real capacitor the field deviates only by a few percent from the ideal value. This approximation is used in nearly all textbook problems and many engineering applications.'}
      </p>

      <div className="ef-learn-interactive-box">
        <div className="ef-learn-slider-row">
          <label>{de ? 'Spannung' : 'Voltage'} V:</label>
          <input type="range" min={10} max={500} value={voltage}
            onChange={(e) => setVoltage(+e.target.value)} className="ef-learn-slider" />
          <span className="ef-learn-val">{voltage} V</span>
        </div>
        <div className="ef-learn-slider-row">
          <label>{de ? 'Abstand' : 'Distance'} d (cm):</label>
          <input type="range" min={1} max={20} value={distance}
            onChange={(e) => setDistance(+e.target.value)} className="ef-learn-slider" />
          <span className="ef-learn-val">{distance} cm</span>
        </div>

        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="ef-learn-svg">
          {/* plates */}
          <rect x={svgW / 2 - plateGap / 2 - 8} y={plateTop} width={8} height={plateBottom - plateTop} rx={2} fill="#ff444466" stroke="#ff4444" strokeWidth={1} />
          <text x={svgW / 2 - plateGap / 2 - 4} y={plateTop - 5} fill="#ff4444" fontSize="12" textAnchor="middle">+</text>
          <rect x={svgW / 2 + plateGap / 2} y={plateTop} width={8} height={plateBottom - plateTop} rx={2} fill="#4488ff66" stroke="#4488ff" strokeWidth={1} />
          <text x={svgW / 2 + plateGap / 2 + 4} y={plateTop - 5} fill="#4488ff" fontSize="12" textAnchor="middle">{'\u2212'}</text>

          {/* field lines - dynamically positioned */}
          {fieldLineYs.map((y) => (
            <line key={y} x1={svgW / 2 - plateGap / 2 + 5} y1={y}
              x2={svgW / 2 + plateGap / 2 - 5} y2={y}
              stroke="#ffd93d44" strokeWidth={1.5} markerEnd="url(#ufArrow)" />
          ))}
          <defs>
            <marker id="ufArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6Z" fill="#ffd93d66" />
            </marker>
          </defs>

          <text x={svgW / 2} y={svgH - 5} fill="#4488ff" fontSize="12" textAnchor="middle" fontWeight="bold">
            E = {E > 1e4 ? E.toExponential(2) : E.toFixed(0)} V/m
          </text>
        </svg>
      </div>

      <div className="ef-takeaway">
        <strong>{de ? 'Kernaussagen:' : 'Key Takeaways:'}</strong>
        <ul>
          <li>{de ? 'Zwischen parallelen Platten ist E = V/d ueberall gleich (im Idealfall).' : 'Between parallel plates, E = V/d is the same everywhere (ideally).'}</li>
          <li>{de ? 'Randeffekte (Fringing) stoeren die Homogenitaet an den Plattenraendern.' : 'Edge effects (fringing) disturb uniformity at the plate edges.'}</li>
          <li>{de ? 'Die Naeherung gilt gut, wenn d << Plattenbreite.' : 'The approximation holds well when d << plate width.'}</li>
        </ul>
      </div>

      <div className="ef-mistake">
        <strong>{de ? 'Haeufiger Fehler:' : 'Common Mistake:'}</strong>{' '}
        {de
          ? 'E = V/d gilt NUR fuer gleichfoermige Felder! Fuer Punktladungen muss E = kQ/r\u00B2 verwendet werden. Die Formeln duerfen nicht verwechselt werden.'
          : 'E = V/d applies ONLY to uniform fields! For point charges you must use E = kQ/r\u00B2. Do not mix up the formulas.'}
      </div>
    </div>
  );
}

/* ─── Section 6: Charged Particle Motion ─── */

function ParticleMotionSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [eField, setEField] = useState(1000);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const runningRef = useRef(false);

  const charge = 1.6e-19;
  const mass = 9.11e-31;
  const v0x = 2e6; // m/s horizontal
  const a = (charge * eField) / mass;

  // Scale: 1 pixel = some distance. We'll show ~10ns of motion
  const svgW = 450;
  const svgH = 220;
  const tMax = 10e-9;
  const dt = tMax / 100;

  const trajectory = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    for (let t = 0; t <= tMax; t += dt) {
      const xReal = v0x * t;
      const yReal = 0.5 * a * t * t;
      const px = 40 + (xReal / (v0x * tMax)) * (svgW - 80);
      const py = 30 + (yReal / (0.5 * a * tMax * tMax)) * (svgH - 60);
      if (py > svgH - 20) break;
      pts.push({ x: px, y: py });
    }
    return pts;
  }, [a, v0x, tMax, dt, svgW, svgH]);

  const tNow = (time / 100) * tMax;
  const currentIdx = Math.min(Math.floor((time / 100) * trajectory.length), trajectory.length - 1);
  const pos = trajectory[currentIdx] || { x: 40, y: 30 };

  // Clean up RAF on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Animation using requestAnimationFrame
  const startAnimation = useCallback(() => {
    if (runningRef.current) return;
    setRunning(true);
    runningRef.current = true;
    setTime(0);
    startTimeRef.current = 0;

    const animate = (timestamp: number) => {
      if (!runningRef.current) return;
      if (startTimeRef.current === 0) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      // 5 seconds for full animation (100 steps * 50ms equivalent)
      const progress = Math.min(elapsed / 5000, 1);
      const t = Math.round(progress * 100);
      setTime(t);
      if (progress >= 1) {
        runningRef.current = false;
        setRunning(false);
        return;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  return (
    <div className="ef-learn-section">
      <h3 className="ef-learn-heading">
        {de ? '6. Bewegung von Ladungen im Feld' : '6. Charged Particle Motion in Fields'}
      </h3>
      <div className="ef-learn-formula-box">
        <span className="ef-learn-formula">F = qE, a = qE/m</span>
        <span className="ef-learn-formula-desc">
          {de ? 'Genau wie F = mg bei Gravitation!' : 'Just like F = mg in gravity!'}
        </span>
      </div>
      <p className="ef-learn-text">
        {de
          ? 'Ein geladenes Teilchen in einem homogenen elektrischen Feld verhaelt sich wie ein Wurfgeschoss im Gravitationsfeld: Es beschleunigt senkrecht zur Anfangsgeschwindigkeit und folgt einer Parabelflugbahn. Ein Elektron, das horizontal zwischen zwei Platten fliegt, wird nach unten (zur positiven Platte) abgelenkt.'
          : 'A charged particle in a uniform electric field behaves like a projectile in gravity: it accelerates perpendicular to initial velocity and follows a parabolic trajectory. An electron flying horizontally between two plates is deflected toward the positive plate.'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'Die Analogie zum Wurfgeschoss ist exakt: Beim schiefen Wurf ist die Beschleunigung g = F/m nach unten konstant, die Horizontalgeschwindigkeit bleibt gleich. Beim Elektron im Kondensator ist die Beschleunigung a = qE/m senkrecht zu den Platten konstant, die Geschwindigkeit parallel zu den Platten bleibt gleich. In beiden Faellen entsteht eine Parabel. Die Mathematik ist identisch - nur die Ursache der Kraft ist anders.'
          : 'The analogy to a projectile is exact: in projectile motion the acceleration g = F/m is constant downward, and the horizontal velocity stays the same. For an electron in a capacitor, the acceleration a = qE/m is constant perpendicular to the plates, while the velocity parallel to the plates stays the same. In both cases a parabola results. The mathematics is identical - only the cause of the force differs.'}
      </p>
      <p className="ef-learn-text">
        {de
          ? 'Dieses Prinzip wird in der Kathodenstrahlroehre (CRT) und im Oszilloskop genutzt: Ein Elektronenstrahl wird durch horizontale und vertikale Ablenkplatten gesteuert, um ein Bild auf einem Leuchtschirm zu erzeugen. Durch Variation der Spannung an den Ablenkplatten kann der Strahl zu jedem Punkt auf dem Bildschirm gelenkt werden. Auch in alten Fernsehgeraeten wurde dieses Prinzip verwendet.'
          : 'This principle is used in cathode ray tubes (CRTs) and oscilloscopes: an electron beam is steered by horizontal and vertical deflection plates to create an image on a phosphor screen. By varying the voltage on the deflection plates, the beam can be directed to any point on the screen. Old television sets also relied on this principle.'}
      </p>

      <div className="ef-learn-interactive-box">
        <div className="ef-learn-slider-row">
          <label>E (V/m):</label>
          <input type="range" min={100} max={5000} step={100} value={eField}
            onChange={(e) => setEField(+e.target.value)} className="ef-learn-slider" />
          <span className="ef-learn-val">{eField} V/m</span>
        </div>
        <div className="ef-learn-slider-row">
          <button className="ef-learn-btn ef-learn-btn-active" onClick={startAnimation} disabled={running}>
            {running ? (de ? 'Laeuft...' : 'Running...') : (de ? 'Starten' : 'Start')}
          </button>
          <span className="ef-learn-val">t = {(tNow * 1e9).toFixed(1)} ns</span>
        </div>

        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="ef-learn-svg">
          {/* plates top and bottom */}
          <rect x={30} y={10} width={svgW - 60} height={6} rx={2} fill="#4488ff44" stroke="#4488ff" strokeWidth={1} />
          <text x={svgW / 2} y={8} fill="#4488ff" fontSize="9" textAnchor="middle">{'\u2212'} plate</text>
          <rect x={30} y={svgH - 16} width={svgW - 60} height={6} rx={2} fill="#ff444444" stroke="#ff4444" strokeWidth={1} />
          <text x={svgW / 2} y={svgH - 2} fill="#ff4444" fontSize="9" textAnchor="middle">+ plate</text>

          {/* E arrows */}
          {[100, 200, 300, 380].map((x) => (
            <line key={x} x1={x} y1={25} x2={x} y2={svgH - 30}
              stroke="#ffd93d22" strokeWidth={1} strokeDasharray="4,4" />
          ))}

          {/* trajectory */}
          {trajectory.length > 1 && (
            <polyline
              fill="none" stroke="#44ff8844" strokeWidth={1.5}
              points={trajectory.map((p) => `${p.x},${p.y}`).join(' ')}
            />
          )}

          {/* current position */}
          <circle cx={pos.x} cy={pos.y} r={5} fill="#44ff88" stroke="#44ff88" strokeWidth={1} />
          <text x={pos.x + 10} y={pos.y - 5} fill="#44ff88" fontSize="9">e{'\u207B'}</text>
        </svg>
      </div>

      <div className="ef-takeaway">
        <strong>{de ? 'Kernaussagen:' : 'Key Takeaways:'}</strong>
        <ul>
          <li>{de ? 'Geladene Teilchen im homogenen Feld folgen Parabelbahnen (wie beim Wurf).' : 'Charged particles in a uniform field follow parabolic paths (like projectiles).'}</li>
          <li>{de ? 'a = qE/m - leichtere Teilchen werden staerker abgelenkt.' : 'a = qE/m - lighter particles are deflected more.'}</li>
          <li>{de ? 'CRTs und Oszilloskope nutzen dieses Prinzip zur Strahlablenkung.' : 'CRTs and oscilloscopes use this principle for beam deflection.'}</li>
        </ul>
      </div>

      <div className="ef-mistake">
        <strong>{de ? 'Haeufiger Fehler:' : 'Common Mistake:'}</strong>{' '}
        {de
          ? 'Elektronen werden zur POSITIVEN Platte abgelenkt (entgegen der Feldrichtung!). Das Feld zeigt von + nach \u2212, aber die Kraft auf negative Ladungen ist F = qE mit q < 0, also entgegengesetzt zu E.'
          : 'Electrons are deflected toward the POSITIVE plate (opposite to the field direction!). The field points from + to \u2212, but the force on negative charges is F = qE with q < 0, so it is opposite to E.'}
      </div>
    </div>
  );
}

/* ─── Section 7: Charged Particle Applications ─── */

function ChargedParticleApplicationsSection() {
  const { lang } = useLang();
  const de = lang === 'de';

  const svgW = 450;
  const svgH = 200;

  return (
    <div className="ef-learn-section">
      <h3 className="ef-learn-heading">
        {de ? '7. Anwendungen geladener Teilchen' : '7. Charged Particle Applications'}
      </h3>

      <p className="ef-learn-text">
        {de
          ? 'Die Ablenkung geladener Teilchen in elektrischen Feldern hat zahlreiche technische Anwendungen. Drei wichtige Beispiele sind die Kathodenstrahlroehre (CRT), das Massenspektrometer und der Tintenstrahldrucker.'
          : 'The deflection of charged particles in electric fields has numerous technical applications. Three important examples are the cathode ray tube (CRT), the mass spectrometer, and the inkjet printer.'}
      </p>

      {/* CRT */}
      <h4 className="ef-learn-subheading">{de ? 'Kathodenstrahlroehre (CRT)' : 'Cathode Ray Tube (CRT)'}</h4>
      <p className="ef-learn-text">
        {de
          ? 'In einer CRT werden Elektronen von einer beheizten Kathode emittiert und durch eine Spannung beschleunigt. Der Elektronenstrahl durchlaeuft dann zwei Paare von Ablenkplatten: eines fuer die horizontale, eines fuer die vertikale Ablenkung. Durch schnelles Aendern der Spannungen wird der Strahl ueber den gesamten Leuchtschirm gefuehrt. Wo der Strahl auftrifft, leuchtet der Phosphor. So entstanden die Bilder in alten Fernsehern und Oszilloskopen.'
          : 'In a CRT, electrons are emitted from a heated cathode and accelerated by a voltage. The electron beam then passes through two pairs of deflection plates: one for horizontal, one for vertical deflection. By rapidly changing the voltages, the beam is swept across the entire phosphor screen. Where the beam strikes, the phosphor glows. This is how old TVs and oscilloscopes produced images.'}
      </p>

      {/* SVG diagram: deflection in uniform field */}
      <div className="ef-learn-interactive-box">
        <p className="ef-learn-interactive-label">
          {de ? 'Ablenkung im homogenen Feld (CRT-Prinzip)' : 'Deflection in a Uniform Field (CRT Principle)'}
        </p>
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="ef-learn-svg">
          <defs>
            <marker id="crtArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6Z" fill="#44ff88" />
            </marker>
            <marker id="crtEArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6Z" fill="#ffd93d66" />
            </marker>
          </defs>

          {/* Electron gun */}
          <rect x={5} y={85} width={30} height={30} rx={3} fill="#556" stroke="#789" strokeWidth={1} />
          <text x={20} y={80} fill="#789" fontSize="8" textAnchor="middle">{de ? 'Kathode' : 'Cathode'}</text>

          {/* Deflection plates */}
          <rect x={120} y={30} width={100} height={6} rx={2} fill="#4488ff44" stroke="#4488ff" strokeWidth={1} />
          <text x={170} y={25} fill="#4488ff" fontSize="8" textAnchor="middle">{'\u2212'}</text>
          <rect x={120} y={164} width={100} height={6} rx={2} fill="#ff444444" stroke="#ff4444" strokeWidth={1} />
          <text x={170} y={182} fill="#ff4444" fontSize="8" textAnchor="middle">+</text>

          {/* E field arrows between plates */}
          {[140, 170, 200].map((x) => (
            <line key={x} x1={x} y1={42} x2={x} y2={158}
              stroke="#ffd93d22" strokeWidth={1} strokeDasharray="3,3" markerEnd="url(#crtEArrow)" />
          ))}
          <text x={210} y={105} fill="#ffd93d66" fontSize="8">E</text>

          {/* Electron beam - straight part */}
          <line x1={35} y1={100} x2={120} y2={100} stroke="#44ff88" strokeWidth={2} />

          {/* Electron beam - parabolic deflection inside plates */}
          <polyline fill="none" stroke="#44ff88" strokeWidth={2}
            points="120,100 135,102 150,108 165,118 180,132 195,150 210,170"
            markerEnd="url(#crtArrow)" />

          {/* Straight line after plates to screen */}
          <line x1={210} y1={170} x2={420} y2={190} stroke="#44ff8866" strokeWidth={1.5} strokeDasharray="4,3" />

          {/* Screen */}
          <rect x={420} y={20} width={6} height={170} rx={2} fill="#44ff4422" stroke="#44ff44" strokeWidth={1} />
          <text x={435} y={105} fill="#44ff44" fontSize="8">{de ? 'Schirm' : 'Screen'}</text>

          {/* Dot on screen */}
          <circle cx={423} cy={190} r={4} fill="#44ff88" opacity={0.8} />

          {/* Labels */}
          <text x={170} y={195} fill="#789" fontSize="8" textAnchor="middle">
            {de ? 'Ablenkplatten' : 'Deflection plates'}
          </text>
        </svg>
      </div>

      {/* Mass Spectrometer */}
      <h4 className="ef-learn-subheading">{de ? 'Massenspektrometer' : 'Mass Spectrometer'}</h4>
      <p className="ef-learn-text">
        {de
          ? 'Ein Massenspektrometer nutzt elektrische (und magnetische) Felder, um Ionen nach ihrem Masse-zu-Ladung-Verhaeltnis (m/q) zu trennen. Ionen werden zunaechst durch eine Spannung beschleunigt und dann in einem Magnetfeld auf Kreisbahnen abgelenkt. Der Radius der Kreisbahn haengt von m/q ab: schwerere Ionen fliegen auf groesseren Kreisen. So kann man die Masse von Atomen und Molekuelen praezise bestimmen - essentiell fuer Chemie, Forensik und Medizin.'
          : 'A mass spectrometer uses electric (and magnetic) fields to separate ions by their mass-to-charge ratio (m/q). Ions are first accelerated through a voltage, then deflected onto circular paths in a magnetic field. The radius of the circular path depends on m/q: heavier ions travel on larger circles. This allows precise determination of atomic and molecular masses - essential for chemistry, forensics, and medicine.'}
      </p>

      {/* Inkjet Printer */}
      <h4 className="ef-learn-subheading">{de ? 'Tintenstrahldrucker' : 'Inkjet Printer Deflection'}</h4>
      <p className="ef-learn-text">
        {de
          ? 'Im Continuous-Inkjet-Drucker werden winzige Tintentroepfchen elektrisch aufgeladen und dann durch ein elektrisches Feld abgelenkt. Je nach Ladung und Feldstaerke treffen die Troepfchen an unterschiedlichen Stellen auf das Papier. Ungeladene Troepfchen fliegen geradeaus in einen Auffangbehaelter und werden rezykliert. Das Prinzip ist identisch mit der Elektronenablenkung im CRT - nur die "Teilchen" sind groesser.'
          : 'In a continuous inkjet printer, tiny ink droplets are electrically charged and then deflected by an electric field. Depending on the charge and field strength, the droplets hit the paper at different positions. Uncharged droplets fly straight into a gutter and are recycled. The principle is identical to electron deflection in a CRT - only the "particles" are larger.'}
      </p>

      <div className="ef-takeaway">
        <strong>{de ? 'Kernaussagen:' : 'Key Takeaways:'}</strong>
        <ul>
          <li>{de ? 'CRT: Elektronenstrahl wird durch Ablenkplatten gesteuert \u2192 Bildschirmanzeige.' : 'CRT: electron beam is steered by deflection plates \u2192 screen display.'}</li>
          <li>{de ? 'Massenspektrometer: Trennung nach m/q durch E- und B-Felder.' : 'Mass spectrometer: separation by m/q using E and B fields.'}</li>
          <li>{de ? 'Tintenstrahldrucker: Geladene Troepfchen werden wie Elektronen abgelenkt.' : 'Inkjet printer: charged droplets are deflected just like electrons.'}</li>
        </ul>
      </div>
    </div>
  );
}

/* ─── Section 8: Practice Problems ─── */

function PracticeProblemsSection() {
  const { lang } = useLang();
  const de = lang === 'de';

  const problems = [
    {
      q: de
        ? 'Eine Punktladung Q = 4 \u03BCC erzeugt ein Feld. Berechne E im Abstand r = 0.5 m.'
        : 'A point charge Q = 4 \u03BCC creates a field. Calculate E at distance r = 0.5 m.',
      a: de
        ? 'E = kQ/r\u00B2 = (8.99\u00D710\u2079)(4\u00D710\u207B\u2076)/(0.5)\u00B2 = 143\u2009840 N/C \u2248 1.44 \u00D7 10\u2075 N/C'
        : 'E = kQ/r\u00B2 = (8.99\u00D710\u2079)(4\u00D710\u207B\u2076)/(0.5)\u00B2 = 143,840 N/C \u2248 1.44 \u00D7 10\u2075 N/C',
    },
    {
      q: de
        ? 'Im Plattenkondensator: V = 200 V, d = 4 cm. Wie gross ist E?'
        : 'In a parallel plate capacitor: V = 200 V, d = 4 cm. What is E?',
      a: 'E = V/d = 200 / 0.04 = 5000 V/m',
    },
    {
      q: de
        ? 'Zwei Ladungen Q\u2081 = +3 \u03BCC und Q\u2082 = +3 \u03BCC sind 2 m voneinander entfernt. Wo ist E = 0?'
        : 'Two charges Q\u2081 = +3 \u03BCC and Q\u2082 = +3 \u03BCC are 2 m apart. Where is E = 0?',
      a: de
        ? 'Genau in der Mitte (r = 1 m), weil die Felder gleich gross und entgegengesetzt sind.'
        : 'Exactly at the midpoint (r = 1 m), because the fields are equal and opposite.',
    },
    {
      q: de
        ? 'Ein Elektron (m = 9.11\u00D710\u207B\u00B3\u00B9 kg) ist in einem Feld E = 2000 V/m. Berechne die Beschleunigung.'
        : 'An electron (m = 9.11\u00D710\u207B\u00B3\u00B9 kg) is in a field E = 2000 V/m. Calculate its acceleration.',
      a: de
        ? 'a = qE/m = (1.6\u00D710\u207B\u00B9\u2079)(2000)/(9.11\u00D710\u207B\u00B3\u00B9) = 3.51 \u00D7 10\u00B9\u00B4 m/s\u00B2'
        : 'a = qE/m = (1.6\u00D710\u207B\u00B9\u2079)(2000)/(9.11\u00D710\u207B\u00B3\u00B9) = 3.51 \u00D7 10\u00B9\u00B4 m/s\u00B2',
    },
    {
      q: de
        ? 'Die Kraft auf eine Testladung q = 2 \u03BCC an einem Punkt betraegt F = 0.06 N. Wie gross ist E?'
        : 'The force on a test charge q = 2 \u03BCC at a point is F = 0.06 N. What is E?',
      a: de
        ? 'E = F/q = 0.06 / (2\u00D710\u207B\u2076) = 30\u2009000 N/C = 3 \u00D7 10\u2074 N/C'
        : 'E = F/q = 0.06 / (2\u00D710\u207B\u2076) = 30,000 N/C = 3 \u00D7 10\u2074 N/C',
    },
    {
      q: de
        ? 'Ein Proton (m = 1.67\u00D710\u207B\u00B2\u2077 kg) wird aus der Ruhe durch eine Spannung von V = 500 V beschleunigt. Berechne seine Endgeschwindigkeit.'
        : 'A proton (m = 1.67\u00D710\u207B\u00B2\u2077 kg) is accelerated from rest through V = 500 V. Calculate its final speed.',
      a: de
        ? 'Energieerhaltung: qV = \u00BDmv\u00B2 \u2192 v = \u221A(2qV/m) = \u221A(2 \u00D7 1.6\u00D710\u207B\u00B9\u2079 \u00D7 500 / 1.67\u00D710\u207B\u00B2\u2077) = \u221A(9.58\u00D710\u2078) \u2248 3.10 \u00D7 10\u2074 m/s'
        : 'Energy conservation: qV = \u00BDmv\u00B2 \u2192 v = \u221A(2qV/m) = \u221A(2 \u00D7 1.6\u00D710\u207B\u00B9\u2079 \u00D7 500 / 1.67\u00D710\u207B\u00B2\u2077) = \u221A(9.58\u00D710\u2078) \u2248 3.10 \u00D7 10\u2074 m/s',
    },
    {
      q: de
        ? 'Zwei Ladungen Q\u2081 = +6 \u03BCC (bei x=0) und Q\u2082 = \u22122 \u03BCC (bei x=0.4 m) sind gegeben. Berechne das Gesamtfeld bei x = 0.2 m.'
        : 'Two charges Q\u2081 = +6 \u03BCC (at x=0) and Q\u2082 = \u22122 \u03BCC (at x=0.4 m). Calculate the total field at x = 0.2 m.',
      a: de
        ? 'E\u2081 = k\u00D76\u00D710\u207B\u2076/(0.2)\u00B2 = 1.35\u00D710\u2076 N/C (nach rechts)\nE\u2082 = k\u00D72\u00D710\u207B\u2076/(0.2)\u00B2 = 4.50\u00D710\u2075 N/C (nach rechts, zur neg. Ladung hin)\nE_total = 1.35\u00D710\u2076 + 4.50\u00D710\u2075 = 1.80 \u00D7 10\u2076 N/C nach rechts'
        : 'E\u2081 = k\u00D76\u00D710\u207B\u2076/(0.2)\u00B2 = 1.35\u00D710\u2076 N/C (rightward)\nE\u2082 = k\u00D72\u00D710\u207B\u2076/(0.2)\u00B2 = 4.50\u00D710\u2075 N/C (rightward, toward neg. charge)\nE_total = 1.35\u00D710\u2076 + 4.50\u00D710\u2075 = 1.80 \u00D7 10\u2076 N/C rightward',
    },
    {
      q: de
        ? 'Ein Elektron tritt horizontal mit v\u2080 = 3\u00D710\u2076 m/s in einen Plattenkondensator (L = 5 cm, E = 4000 V/m) ein. Wie gross ist die vertikale Ablenkung beim Verlassen?'
        : 'An electron enters a parallel plate capacitor horizontally at v\u2080 = 3\u00D710\u2076 m/s (L = 5 cm, E = 4000 V/m). What is the vertical deflection on exit?',
      a: de
        ? 'Verweilzeit: t = L/v\u2080 = 0.05/(3\u00D710\u2076) = 1.67\u00D710\u207B\u2078 s\na = qE/m = (1.6\u00D710\u207B\u00B9\u2079)(4000)/(9.11\u00D710\u207B\u00B3\u00B9) = 7.03\u00D710\u00B9\u00B4 m/s\u00B2\ny = \u00BDat\u00B2 = 0.5 \u00D7 7.03\u00D710\u00B9\u00B4 \u00D7 (1.67\u00D710\u207B\u2078)\u00B2 = 9.8 \u00D7 10\u207B\u00B3 m \u2248 0.98 cm'
        : 'Transit time: t = L/v\u2080 = 0.05/(3\u00D710\u2076) = 1.67\u00D710\u207B\u2078 s\na = qE/m = (1.6\u00D710\u207B\u00B9\u2079)(4000)/(9.11\u00D710\u207B\u00B3\u00B9) = 7.03\u00D710\u00B9\u00B4 m/s\u00B2\ny = \u00BDat\u00B2 = 0.5 \u00D7 7.03\u00D710\u00B9\u00B4 \u00D7 (1.67\u00D710\u207B\u2078)\u00B2 = 9.8 \u00D7 10\u207B\u00B3 m \u2248 0.98 cm',
    },
    {
      q: de
        ? 'Ein oeltroepfchen (m = 2\u00D710\u207B\u00B9\u2075 kg) schwebt in einem vertikalen E-Feld. Berechne die Ladung des Troepfchens, wenn E = 1.2\u00D710\u2074 V/m.'
        : 'An oil droplet (m = 2\u00D710\u207B\u00B9\u2075 kg) hovers in a vertical E-field. Calculate the charge if E = 1.2\u00D710\u2074 V/m.',
      a: de
        ? 'Gleichgewicht: qE = mg \u2192 q = mg/E = (2\u00D710\u207B\u00B9\u2075)(9.81)/(1.2\u00D710\u2074) = 1.64 \u00D7 10\u207B\u00B9\u2078 C \u2248 1.6 \u00D7 10\u207B\u00B9\u2078 C (ca. 100 Elementarladungen, wie bei Millikans Experiment!)'
        : 'Equilibrium: qE = mg \u2192 q = mg/E = (2\u00D710\u207B\u00B9\u2075)(9.81)/(1.2\u00D710\u2074) = 1.64 \u00D7 10\u207B\u00B9\u2078 C \u2248 1.6 \u00D7 10\u207B\u00B9\u2078 C (about 100 elementary charges, like Millikan\'s experiment!)',
    },
    {
      q: de
        ? 'Zeige, dass die Einheiten N/C und V/m aequivalent sind.'
        : 'Show that the units N/C and V/m are equivalent.',
      a: de
        ? 'V = J/C = (N\u00B7m)/C. Also: V/m = (N\u00B7m)/(C\u00B7m) = N/C. \u2713\nBeide Einheiten beschreiben dasselbe: Kraft pro Ladung.'
        : 'V = J/C = (N\u00B7m)/C. So: V/m = (N\u00B7m)/(C\u00B7m) = N/C. \u2713\nBoth units describe the same thing: force per charge.',
    },
  ];

  const [revealed, setRevealed] = useState<boolean[]>(problems.map(() => false));

  return (
    <div className="ef-learn-section">
      <h3 className="ef-learn-heading">
        {de ? '8. Uebungsaufgaben' : '8. Practice Problems'}
      </h3>
      <div className="ef-learn-problems">
        {problems.map((p, i) => (
          <div key={i} className="ef-learn-problem-card">
            <div className="ef-learn-problem-q">
              <span className="ef-learn-problem-num">{i + 1}.</span> {p.q}
            </div>
            <button
              className="ef-learn-btn"
              onClick={() => {
                const nr = [...revealed];
                nr[i] = !nr[i];
                setRevealed(nr);
              }}
            >
              {revealed[i] ? (de ? 'Verbergen' : 'Hide') : (de ? 'Loesung zeigen' : 'Show Solution')}
            </button>
            {revealed[i] && (
              <div className="ef-learn-problem-a">{p.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Main Export
   ═══════════════════════════════════════════════════════════════════════ */

export default function ElectricFieldsLearn() {
  return (
    <div className="ef-learn-page">
      <FieldConceptSection />
      <PointChargeFieldSection />
      <FieldLinesSection />
      <SuperpositionSection />
      <UniformFieldSection />
      <ParticleMotionSection />
      <ChargedParticleApplicationsSection />
      <PracticeProblemsSection />
    </div>
  );
}
