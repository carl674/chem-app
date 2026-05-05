import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import ElectricFieldsLearn from './ElectricFieldsLearn';
import ElectricPotentialLearn from './ElectricPotentialLearn';
import './Electricity.css';

/* ═══════════════════════════════════════════════════════════════════════
   Tab 1 — Concepts
   ═══════════════════════════════════════════════════════════════════════ */

const EM_CONCEPTS = [
  { title_en: 'Electric Charge', title_de: 'Elektrische Ladung', formula: 'e = 1.602 \u00D7 10\u207B\u00B9\u2079 C',
    text_en: 'Charge is a fundamental property of matter. Positive (protons) and negative (electrons). Like charges repel, opposite charges attract. Charge is conserved and quantized.',
    text_de: 'Ladung ist eine Grundeigenschaft der Materie. Positiv (Protonen) und negativ (Elektronen). Gleiche Ladungen stossen sich ab, ungleiche ziehen sich an.' },
  { title_en: "Coulomb's Law", title_de: 'Coulombsches Gesetz', formula: 'F = kq\u2081q\u2082/r\u00B2',
    text_en: 'The electric force between two point charges is proportional to the product of charges and inversely proportional to the square of distance. k = 8.99 \u00D7 10\u2079 N\u00B7m\u00B2/C\u00B2.',
    text_de: 'Die elektrische Kraft zwischen zwei Punktladungen ist proportional zum Produkt der Ladungen und umgekehrt proportional zum Quadrat des Abstands.' },
  { title_en: 'Electric Current', title_de: 'Elektrischer Strom', formula: 'I = Q/t',
    text_en: 'Current is the rate of flow of electric charge. Measured in Amperes (A). Conventional current flows from + to -.',
    text_de: 'Strom ist die Flussrate der elektrischen Ladung. Gemessen in Ampere (A). Konventioneller Strom fliesst von + nach -.' },
  { title_en: 'Voltage (EMF)', title_de: 'Spannung (EMK)', formula: 'V = W/Q',
    text_en: 'Voltage is the energy per unit charge. It is the "push" that drives current through a circuit. Measured in Volts (V).',
    text_de: 'Spannung ist die Energie pro Ladungseinheit. Sie ist der "Druck", der Strom durch einen Stromkreis treibt. Gemessen in Volt (V).' },
  { title_en: "Resistance & Ohm's Law", title_de: 'Widerstand & Ohmsches Gesetz', formula: 'V = IR',
    text_en: "Resistance opposes current flow. Ohm's Law: V = IR. Measured in Ohms (\u03A9). Power: P = IV = I\u00B2R = V\u00B2/R.",
    text_de: 'Widerstand hemmt den Stromfluss. Ohmsches Gesetz: V = IR. Gemessen in Ohm (\u03A9). Leistung: P = IV = I\u00B2R = V\u00B2/R.' },
  { title_en: 'Magnetism', title_de: 'Magnetismus', formula: 'F = qvB sin(\u03B8)',
    text_en: 'Moving charges create magnetic fields. A charge moving in a magnetic field experiences a force perpendicular to both velocity and field (Lorentz force).',
    text_de: 'Bewegte Ladungen erzeugen Magnetfelder. Eine Ladung in einem Magnetfeld erfaehrt eine Kraft senkrecht zu Geschwindigkeit und Feld (Lorentzkraft).' },
  { title_en: 'Electromagnetic Induction', title_de: 'Elektromagnetische Induktion', formula: 'EMF = -d\u03A6/dt',
    text_en: "A changing magnetic flux through a circuit induces an EMF (Faraday's Law). This is the basis of generators and transformers.",
    text_de: 'Ein sich aendernder magnetischer Fluss durch einen Stromkreis induziert eine EMK (Faradaysches Gesetz). Grundlage von Generatoren und Transformatoren.' },
];

function ConceptsTab() {
  const { lang } = useLang();
  return (
    <div className="em-concepts">
      {EM_CONCEPTS.map((c, i) => (
        <div key={i} className="em-concept-card">
          <div className="em-concept-header">
            <h3 className="em-concept-title">{lang === 'de' ? c.title_de : c.title_en}</h3>
            <span className="em-concept-formula">{c.formula}</span>
          </div>
          <p className="em-concept-explanation">{lang === 'de' ? c.text_de : c.text_en}</p>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 2 — Circuit Builder
   ═══════════════════════════════════════════════════════════════════════ */

interface CComp { type: 'battery' | 'resistor' | 'bulb'; value: number; label: string; }

function CircuitBuilderTab() {
  const { lang } = useLang();
  const [mode, setMode] = useState<'series' | 'parallel'>('series');
  const [components, setComponents] = useState<CComp[]>([
    { type: 'battery', value: 12, label: 'Bat 12V' },
    { type: 'resistor', value: 100, label: 'R1 100\u03A9' },
    { type: 'resistor', value: 200, label: 'R2 200\u03A9' },
  ]);
  const [addType, setAddType] = useState<'battery' | 'resistor' | 'bulb'>('resistor');
  const [addValue, setAddValue] = useState(100);

  const batteries = components.filter((c) => c.type === 'battery');
  const resistors = components.filter((c) => c.type !== 'battery');
  const totalVoltage = batteries.reduce((s, b) => s + b.value, 0);

  let totalResistance = 0;
  if (mode === 'series') {
    totalResistance = resistors.reduce((s, r) => s + r.value, 0);
  } else {
    const invSum = resistors.reduce((s, r) => s + (r.value > 0 ? 1 / r.value : 0), 0);
    totalResistance = invSum > 0 ? 1 / invSum : 0;
  }
  const totalCurrent = totalResistance > 0 ? totalVoltage / totalResistance : 0;
  const totalPower = totalVoltage * totalCurrent;

  function addComponent() {
    const typeLabel = addType === 'battery' ? 'Bat' : addType === 'resistor' ? 'R' : 'Bulb';
    const unit = addType === 'battery' ? 'V' : '\u03A9';
    const idx = components.filter((c) => c.type === addType).length + 1;
    setComponents([...components, { type: addType, value: addValue, label: `${typeLabel}${idx} ${addValue}${unit}` }]);
  }

  function removeComponent(idx: number) {
    setComponents(components.filter((_, i) => i !== idx));
  }

  const compDetails = resistors.map((r) => {
    if (mode === 'series') {
      const v = totalCurrent * r.value;
      return { ...r, voltage: v, current: totalCurrent, power: totalCurrent * v };
    } else {
      const v = totalVoltage;
      const i = r.value > 0 ? v / r.value : 0;
      return { ...r, voltage: v, current: i, power: v * i };
    }
  });

  const svgW = 500;
  const svgH = mode === 'series' ? 180 : Math.max(120, 30 + resistors.length * 60);

  return (
    <div className="circuit-builder">
      <div className="circuit-mode-toggle">
        <button className={mode === 'series' ? 'active' : ''} onClick={() => setMode('series')}>
          {lang === 'de' ? 'Reihenschaltung' : 'Series'}
        </button>
        <button className={mode === 'parallel' ? 'active' : ''} onClick={() => setMode('parallel')}>
          {lang === 'de' ? 'Parallelschaltung' : 'Parallel'}
        </button>
      </div>

      <div className="circuit-add-panel">
        <div className="circuit-add-group">
          <label>{lang === 'de' ? 'Typ' : 'Type'}</label>
          <select value={addType} onChange={(e) => setAddType(e.target.value as 'battery' | 'resistor' | 'bulb')}>
            <option value="battery">{lang === 'de' ? 'Batterie (V)' : 'Battery (V)'}</option>
            <option value="resistor">{lang === 'de' ? 'Widerstand (\u03A9)' : 'Resistor (\u03A9)'}</option>
            <option value="bulb">{lang === 'de' ? 'Gluehbirne (\u03A9)' : 'Bulb (\u03A9)'}</option>
          </select>
        </div>
        <div className="circuit-add-group">
          <label>{lang === 'de' ? 'Wert' : 'Value'}</label>
          <input type="number" value={addValue} onChange={(e) => setAddValue(+e.target.value)} min={0.1} />
        </div>
        <button className="circuit-add-btn" onClick={addComponent}>+ {lang === 'de' ? 'Hinzufuegen' : 'Add'}</button>
      </div>

      <div className="circuit-components-list">
        {components.map((c, i) => (
          <span key={i} className="circuit-component-tag">
            <span className="tag-icon">{c.type === 'battery' ? '\uD83D\uDD0B' : c.type === 'bulb' ? '\uD83D\uDCA1' : '\u2300'}</span>
            {c.label}
            <button className="tag-remove" onClick={() => removeComponent(i)}>x</button>
          </span>
        ))}
      </div>

      <div className="circuit-diagram-container">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', maxWidth: svgW }}>
          {mode === 'series' ? (
            <g>
              <line x1="40" y1="60" x2="40" y2="120" stroke="#4488ff" strokeWidth="2" />
              <line x1="40" y1="120" x2={svgW - 40} y2="120" stroke="#4488ff" strokeWidth="2" />
              <line x1={svgW - 40} y1="120" x2={svgW - 40} y2="60" stroke="#4488ff" strokeWidth="2" />
              <line x1="40" y1="60" x2="80" y2="60" stroke="#4488ff" strokeWidth="2" />
              <line x1="80" y1="45" x2="80" y2="75" stroke="#ffd93d" strokeWidth="3" />
              <line x1="90" y1="50" x2="90" y2="70" stroke="#ffd93d" strokeWidth="3" />
              <text x="85" y="40" fill="#ffd93d" fontSize="10" textAnchor="middle">{totalVoltage}V</text>
              <line x1="90" y1="60" x2="130" y2="60" stroke="#4488ff" strokeWidth="2" />
              {resistors.map((r, i) => {
                const x = 130 + i * 80;
                const endX = i === resistors.length - 1 ? svgW - 40 : x + 80;
                return (
                  <g key={i}>
                    <rect x={x} y="50" width="50" height="20" rx="3"
                      fill={r.type === 'bulb' ? '#332200' : '#1a2535'} stroke="#4488ff" strokeWidth="1.5" />
                    <text x={x + 25} y="64" fill={r.type === 'bulb' ? '#ffd93d' : '#aaa'} fontSize="9" textAnchor="middle">
                      {r.value}{'\u03A9'}
                    </text>
                    <line x1={x + 50} y1="60" x2={endX} y2="60" stroke="#4488ff" strokeWidth="2" />
                  </g>
                );
              })}
              <circle r="3" fill="#ffcc00" opacity="0.8">
                <animateMotion dur="2s" repeatCount="indefinite"
                  path={`M40,60 L40,120 L${svgW - 40},120 L${svgW - 40},60 L130,60`} />
              </circle>
            </g>
          ) : (
            <g>
              <line x1="60" y1="20" x2="60" y2={20 + resistors.length * 60} stroke="#4488ff" strokeWidth="2" />
              <line x1={svgW - 60} y1="20" x2={svgW - 60} y2={20 + resistors.length * 60} stroke="#4488ff" strokeWidth="2" />
              <line x1="60" y1="20" x2="200" y2="20" stroke="#4488ff" strokeWidth="2" />
              <line x1="200" y1="10" x2="200" y2="30" stroke="#ffd93d" strokeWidth="3" />
              <line x1="210" y1="14" x2="210" y2="26" stroke="#ffd93d" strokeWidth="3" />
              <text x="205" y="8" fill="#ffd93d" fontSize="10" textAnchor="middle">{totalVoltage}V</text>
              <line x1="210" y1="20" x2={svgW - 60} y2="20" stroke="#4488ff" strokeWidth="2" />
              {resistors.map((r, i) => {
                const y = 50 + i * 60;
                return (
                  <g key={i}>
                    <line x1="60" y1={y} x2="160" y2={y} stroke="#4488ff" strokeWidth="1.5" />
                    <rect x="160" y={y - 10} width="60" height="20" rx="3"
                      fill={r.type === 'bulb' ? '#332200' : '#1a2535'} stroke="#4488ff" strokeWidth="1.5" />
                    <text x="190" y={y + 4} fill={r.type === 'bulb' ? '#ffd93d' : '#aaa'} fontSize="9" textAnchor="middle">
                      {r.value}{'\u03A9'}
                    </text>
                    <line x1="220" y1={y} x2={svgW - 60} y2={y} stroke="#4488ff" strokeWidth="1.5" />
                    <circle r="2.5" fill="#ffcc00" opacity="0.8">
                      <animateMotion dur={`${1.5 + i * 0.3}s`} repeatCount="indefinite"
                        path={`M60,${y} L160,${y} L220,${y} L${svgW - 60},${y}`} />
                    </circle>
                  </g>
                );
              })}
            </g>
          )}
        </svg>
      </div>

      <div className="circuit-results">
        <div className="circuit-result-card">
          <div className="result-label">{lang === 'de' ? 'Gesamtwiderstand' : 'Total Resistance'}</div>
          <div className="result-value">{totalResistance.toFixed(2)}<span className="result-unit">{'\u03A9'}</span></div>
        </div>
        <div className="circuit-result-card">
          <div className="result-label">{lang === 'de' ? 'Gesamtstrom' : 'Total Current'}</div>
          <div className="result-value">{totalCurrent.toFixed(4)}<span className="result-unit">A</span></div>
        </div>
        <div className="circuit-result-card">
          <div className="result-label">{lang === 'de' ? 'Spannung' : 'Voltage'}</div>
          <div className="result-value">{totalVoltage.toFixed(1)}<span className="result-unit">V</span></div>
        </div>
        <div className="circuit-result-card">
          <div className="result-label">{lang === 'de' ? 'Leistung' : 'Power'}</div>
          <div className="result-value">{totalPower.toFixed(2)}<span className="result-unit">W</span></div>
        </div>
      </div>

      {compDetails.length > 0 && (
        <div className="circuit-component-details">
          <h4>{lang === 'de' ? 'Details pro Bauteil' : 'Per-Component Details'}</h4>
          {compDetails.map((d, i) => (
            <div key={i} className="circuit-detail-row">
              <span className="detail-name">{d.label}</span>
              <span className="detail-val">V={d.voltage.toFixed(2)}V | I={d.current.toFixed(4)}A | P={d.power.toFixed(2)}W</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 3 — Coulomb's Law Visualizer
   ═══════════════════════════════════════════════════════════════════════ */

function CoulombTab() {
  const { lang } = useLang();
  const [q1, setQ1] = useState(5);
  const [q2, setQ2] = useState(-3);
  const [dist, setDist] = useState(150);

  const k = 8.99e9;
  const q1C = q1 * 1e-6;
  const q2C = q2 * 1e-6;
  const rM = dist / 100;
  const force = rM > 0 ? (k * Math.abs(q1C * q2C)) / (rM * rM) : 0;
  const isAttract = (q1 > 0 && q2 < 0) || (q1 < 0 && q2 > 0);
  const forceStr = force > 1e6 ? force.toExponential(3) : force.toFixed(4);

  const svgW = 500;
  const cx1 = svgW / 2 - dist / 2;
  const cx2 = svgW / 2 + dist / 2;
  const arrowLen = Math.min(Math.log10(force + 1) * 15, 80);

  return (
    <div className="coulomb-section">
      <h3 style={{ color: '#4488ff', marginBottom: 8 }}>{lang === 'de' ? 'Coulombsches Gesetz' : "Coulomb's Law"}</h3>
      <code className="em-concept-formula" style={{ display: 'inline-block', marginBottom: 16 }}>
        F = k|q{'\u2081'}||q{'\u2082'}|/r{'\u00B2'}, k = 8.99 \u00D7 10{'\u2079'} N\u00B7m{'\u00B2'}/C{'\u00B2'}
      </code>

      <div className="coulomb-charge-controls">
        <div className="coulomb-charge-control">
          <label>q{'\u2081'} ({'\u03BC'}C):</label>
          <input type="range" min={-10} max={10} step={0.5} value={q1} onChange={(e) => setQ1(+e.target.value)}
            style={{ accentColor: q1 >= 0 ? '#ff4444' : '#4488ff', width: 100 }} />
          <span style={{ color: q1 >= 0 ? '#ff4444' : '#4488ff', fontWeight: 700, minWidth: 40 }}>{q1 > 0 ? '+' : ''}{q1}</span>
        </div>
        <div className="coulomb-charge-control">
          <label>q{'\u2082'} ({'\u03BC'}C):</label>
          <input type="range" min={-10} max={10} step={0.5} value={q2} onChange={(e) => setQ2(+e.target.value)}
            style={{ accentColor: q2 >= 0 ? '#ff4444' : '#4488ff', width: 100 }} />
          <span style={{ color: q2 >= 0 ? '#ff4444' : '#4488ff', fontWeight: 700, minWidth: 40 }}>{q2 > 0 ? '+' : ''}{q2}</span>
        </div>
        <div className="coulomb-charge-control">
          <label>{lang === 'de' ? 'Abstand' : 'Distance'}:</label>
          <input type="range" min={40} max={300} value={dist} onChange={(e) => setDist(+e.target.value)}
            style={{ accentColor: '#aaa', width: 100 }} />
          <span style={{ color: '#aaa', minWidth: 50 }}>{(rM).toFixed(2)} m</span>
        </div>
      </div>

      <div className="coulomb-svg-container">
        <svg viewBox={`0 0 ${svgW} 200`} style={{ width: '100%', maxWidth: svgW }}>
          <circle cx={cx1} cy={100} r="22" fill={q1 >= 0 ? '#ff444433' : '#4488ff33'} stroke={q1 >= 0 ? '#ff4444' : '#4488ff'} strokeWidth="2" />
          <text x={cx1} y={105} fill={q1 >= 0 ? '#ff4444' : '#4488ff'} fontSize="16" textAnchor="middle" fontWeight="bold">
            {q1 >= 0 ? '+' : '\u2212'}
          </text>
          <text x={cx1} y={140} fill="#aaa" fontSize="10" textAnchor="middle">q{'\u2081'}</text>

          <circle cx={cx2} cy={100} r="22" fill={q2 >= 0 ? '#ff444433' : '#4488ff33'} stroke={q2 >= 0 ? '#ff4444' : '#4488ff'} strokeWidth="2" />
          <text x={cx2} y={105} fill={q2 >= 0 ? '#ff4444' : '#4488ff'} fontSize="16" textAnchor="middle" fontWeight="bold">
            {q2 >= 0 ? '+' : '\u2212'}
          </text>
          <text x={cx2} y={140} fill="#aaa" fontSize="10" textAnchor="middle">q{'\u2082'}</text>

          {q1 !== 0 && q2 !== 0 && arrowLen > 2 && (
            <>
              <line x1={isAttract ? cx1 + 26 : cx1 - arrowLen - 6} y1={100}
                x2={isAttract ? cx1 + 26 + arrowLen : cx1 - 6} y2={100}
                stroke="#ffd93d" strokeWidth="3" markerEnd={isAttract ? 'url(#fArrR)' : 'url(#fArrL)'} />
              <line x1={isAttract ? cx2 - 26 - arrowLen : cx2 + 6} y1={100}
                x2={isAttract ? cx2 - 26 : cx2 + arrowLen + 6} y2={100}
                stroke="#ffd93d" strokeWidth="3" markerEnd={isAttract ? 'url(#fArrL)' : 'url(#fArrR)'} />
            </>
          )}

          <line x1={cx1} y1={165} x2={cx2} y2={165} stroke="#666" strokeWidth="1" strokeDasharray="4,3" />
          <text x={(cx1 + cx2) / 2} y={182} fill="#888" fontSize="10" textAnchor="middle">r = {rM.toFixed(2)} m</text>

          <text x={svgW / 2} y={30} fill={isAttract ? '#44ff88' : '#ff6644'} fontSize="13" textAnchor="middle" fontWeight="bold">
            {q1 === 0 || q2 === 0
              ? (lang === 'de' ? 'Keine Kraft' : 'No force')
              : isAttract
                ? (lang === 'de' ? 'Anziehung' : 'Attraction')
                : (lang === 'de' ? 'Abstossung' : 'Repulsion')}
          </text>

          <defs>
            <marker id="fArrR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#ffd93d" /></marker>
            <marker id="fArrL" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto"><path d="M8,0 L0,4 L8,8Z" fill="#ffd93d" /></marker>
          </defs>
        </svg>
      </div>

      <div className="coulomb-force-info">
        <div className="coulomb-force-badge">
          <div className="badge-label">{lang === 'de' ? 'Kraft' : 'Force'}</div>
          <div className="badge-val">{forceStr} N</div>
        </div>
        <div className="coulomb-force-badge">
          <div className="badge-label">{lang === 'de' ? 'Typ' : 'Type'}</div>
          <div className="badge-val">{q1 === 0 || q2 === 0 ? '-' : isAttract ? (lang === 'de' ? 'Anziehend' : 'Attractive') : (lang === 'de' ? 'Abstossend' : 'Repulsive')}</div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 4 — Ohm's Law & Calculators
   ═══════════════════════════════════════════════════════════════════════ */

function OhmCalcTab() {
  const { lang } = useLang();
  const [voltage, setVoltage] = useState(12);
  const [current, setCurrent] = useState(0.5);
  const [resistance, setResistance] = useState(24);
  const [solveFor, setSolveFor] = useState<'V' | 'I' | 'R'>('V');

  const computed = (() => {
    switch (solveFor) {
      case 'V': return { V: current * resistance, I: current, R: resistance };
      case 'I': return { V: voltage, I: resistance > 0 ? voltage / resistance : 0, R: resistance };
      case 'R': return { V: voltage, I: current, R: current > 0 ? voltage / current : 0 };
    }
  })();

  const power = computed.V * computed.I;

  const [resistors, setResistors] = useState([100, 200]);
  const [resMode, setResMode] = useState<'series' | 'parallel'>('series');
  const totalR = resMode === 'series'
    ? resistors.reduce((s, r) => s + r, 0)
    : (() => { const inv = resistors.reduce((s, r) => s + (r > 0 ? 1 / r : 0), 0); return inv > 0 ? 1 / inv : 0; })();

  return (
    <div className="ohm-calculator">
      <div className="ohm-triangle-section">
        <svg viewBox="0 0 200 180" width="200" height="180" className="ohm-triangle-svg">
          <polygon points="100,15 20,165 180,165" fill="none" stroke="#2a3545" strokeWidth="2" />
          <line x1="20" y1="100" x2="180" y2="100" stroke="#2a3545" strokeWidth="1" />
          <text x="100" y="80" fill={solveFor === 'V' ? '#4488ff' : '#dde'} fontSize="24" textAnchor="middle" fontWeight="bold"
            style={{ cursor: 'pointer' }} onClick={() => setSolveFor('V')}>V</text>
          <text x="60" y="145" fill={solveFor === 'I' ? '#4488ff' : '#dde'} fontSize="24" textAnchor="middle" fontWeight="bold"
            style={{ cursor: 'pointer' }} onClick={() => setSolveFor('I')}>I</text>
          <text x="140" y="145" fill={solveFor === 'R' ? '#4488ff' : '#dde'} fontSize="24" textAnchor="middle" fontWeight="bold"
            style={{ cursor: 'pointer' }} onClick={() => setSolveFor('R')}>R</text>
        </svg>
      </div>
      <p style={{ color: '#789', fontSize: '0.82rem', textAlign: 'center', margin: '0 0 12px' }}>
        {lang === 'de' ? 'Klicke V, I oder R um danach aufzuloesen' : 'Click V, I, or R to solve for it'}
      </p>

      <div className="ohm-inputs">
        <div className="ohm-input-group">
          <label>{lang === 'de' ? 'Spannung' : 'Voltage'} (V)</label>
          <input type="number" value={solveFor === 'V' ? computed.V.toFixed(2) : voltage}
            disabled={solveFor === 'V'} onChange={(e) => setVoltage(+e.target.value)} />
        </div>
        <div className="ohm-input-group">
          <label>{lang === 'de' ? 'Strom' : 'Current'} (A)</label>
          <input type="number" value={solveFor === 'I' ? computed.I.toFixed(4) : current}
            disabled={solveFor === 'I'} onChange={(e) => setCurrent(+e.target.value)} />
        </div>
        <div className="ohm-input-group">
          <label>{lang === 'de' ? 'Widerstand' : 'Resistance'} ({'\u03A9'})</label>
          <input type="number" value={solveFor === 'R' ? computed.R.toFixed(2) : resistance}
            disabled={solveFor === 'R'} onChange={(e) => setResistance(+e.target.value)} />
        </div>
      </div>

      <div className="ohm-result-banner">
        V = IR {'\u2192'} <span className="result-highlight">{computed.V.toFixed(2)}V = {computed.I.toFixed(4)}A \u00D7 {computed.R.toFixed(2)}{'\u03A9'}</span>
      </div>

      <h4 className="ohm-section-title">{lang === 'de' ? 'Leistung' : 'Power'}</h4>
      <div className="ohm-power-results">
        <div className="ohm-power-card"><div className="power-formula">P = IV</div><div className="power-value">{power.toFixed(2)} W</div></div>
        <div className="ohm-power-card"><div className="power-formula">P = I{'\u00B2'}R</div><div className="power-value">{(computed.I * computed.I * computed.R).toFixed(2)} W</div></div>
        <div className="ohm-power-card"><div className="power-formula">P = V{'\u00B2'}/R</div><div className="power-value">{(computed.R > 0 ? (computed.V * computed.V) / computed.R : 0).toFixed(2)} W</div></div>
      </div>

      <h4 className="ohm-section-title">{lang === 'de' ? 'Widerstandskombination' : 'Resistor Combination'}</h4>
      <div className="ohm-resistor-calc">
        <div className="circuit-mode-toggle">
          <button className={resMode === 'series' ? 'active' : ''} onClick={() => setResMode('series')}>{lang === 'de' ? 'Reihe' : 'Series'}</button>
          <button className={resMode === 'parallel' ? 'active' : ''} onClick={() => setResMode('parallel')}>{lang === 'de' ? 'Parallel' : 'Parallel'}</button>
        </div>
        <div className="ohm-resistor-inputs">
          {resistors.map((r, i) => (
            <input key={i} className="ohm-resistor-input" type="number" value={r}
              onChange={(e) => { const nr = [...resistors]; nr[i] = +e.target.value; setResistors(nr); }} />
          ))}
          <button className="ohm-add-resistor" onClick={() => setResistors([...resistors, 100])}>+</button>
        </div>
        <div className="ohm-resistor-result">
          R_total = <strong>{totalR.toFixed(2)} {'\u03A9'}</strong>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════════════════════════════════ */

const TABS_EN = ['Concepts', 'Circuit Builder', "Coulomb's Law", "Ohm's Law", 'E-Fields Learn', 'Potential Learn'];
const TABS_DE = ['Konzepte', 'Schaltkreis', 'Coulomb-Gesetz', 'Ohmsches Gesetz', 'E-Felder lernen', 'Potenzial lernen'];

export default function ElectricityPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState(0);
  const tabs = lang === 'de' ? TABS_DE : TABS_EN;

  return (
    <div className="electricity-page">
      <h1 className="electricity-title">{lang === 'de' ? 'Elektrizitaet & Magnetismus' : 'Electricity & Magnetism'}</h1>
      <p className="electricity-subtitle">
        {lang === 'de' ? 'Ladung, Strom, Schaltkreise, Coulomb-Gesetz, Ohmsches Gesetz' : "Charge, current, circuits, Coulomb's law, Ohm's law"}
      </p>
      <div className="electricity-tabs">
        {tabs.map((t, i) => (
          <button key={i} className={tab === i ? 'active' : ''} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      {tab === 0 && <ConceptsTab />}
      {tab === 1 && <CircuitBuilderTab />}
      {tab === 2 && <CoulombTab />}
      {tab === 3 && <OhmCalcTab />}
      {tab === 4 && <ElectricFieldsLearn />}
      {tab === 5 && <ElectricPotentialLearn />}
    </div>
  );
}
