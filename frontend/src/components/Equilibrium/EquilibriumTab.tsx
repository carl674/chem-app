import { useState, useCallback } from 'react';
import type { Lang } from '../../i18n/translations';

interface Props {
  concepts: any[];
  examples: any[];
  lang: Lang;
}

// Le Chatelier simulator reactions
const SIM_REACTIONS = [
  {
    id: 'n2o4',
    equation: 'N2O4(g) ⇌ 2 NO2(g)',
    type: 'endothermic',
    leftMoles: 1,
    rightMoles: 2,
    leftLabel: 'N2O4',
    rightLabel: 'NO2',
    leftColor: '#cccccc',
    rightColor: '#cc6633',
  },
  {
    id: 'haber',
    equation: 'N2(g) + 3H2(g) ⇌ 2NH3(g)',
    type: 'exothermic',
    leftMoles: 4,
    rightMoles: 2,
    leftLabel: 'N2 + H2',
    rightLabel: 'NH3',
    leftColor: '#6699ff',
    rightColor: '#66cc66',
  },
];

type Disturbance = 'add_reactant' | 'add_product' | 'inc_temp' | 'inc_pressure' | 'add_catalyst' | null;

function getShiftInfo(dist: Disturbance, rxnType: string, leftMoles: number, rightMoles: number, lang: Lang): { shift: number; text: string } {
  if (!dist) return { shift: 0, text: '' };
  const en = lang === 'en';
  switch (dist) {
    case 'add_reactant':
      return {
        shift: 1,
        text: en
          ? 'You added more REACTANT. Le Chatelier: equilibrium shifts RIGHT to consume the extra reactant and make more product.'
          : 'Du hast mehr EDUKT zugegeben. Le Chatelier: Gleichgewicht verschiebt sich nach RECHTS, um das zusaetzliche Edukt zu verbrauchen und mehr Produkt zu bilden.',
      };
    case 'add_product':
      return {
        shift: -1,
        text: en
          ? 'You added more PRODUCT. Le Chatelier: equilibrium shifts LEFT to consume the extra product and make more reactant.'
          : 'Du hast mehr PRODUKT zugegeben. Le Chatelier: Gleichgewicht verschiebt sich nach LINKS, um das zusaetzliche Produkt zu verbrauchen.',
      };
    case 'inc_temp':
      if (rxnType === 'endothermic') {
        return {
          shift: 1,
          text: en
            ? 'Temperature increased! For ENDOTHERMIC reactions, heat is like a reactant. Equilibrium shifts RIGHT (K increases).'
            : 'Temperatur erhoeht! Bei ENDOTHERMEN Reaktionen ist Waerme wie ein Edukt. Gleichgewicht verschiebt sich nach RECHTS (K steigt).',
        };
      } else {
        return {
          shift: -1,
          text: en
            ? 'Temperature increased! For EXOTHERMIC reactions, heat is like a product. Equilibrium shifts LEFT (K decreases).'
            : 'Temperatur erhoeht! Bei EXOTHERMEN Reaktionen ist Waerme wie ein Produkt. Gleichgewicht verschiebt sich nach LINKS (K sinkt).',
        };
      }
    case 'inc_pressure':
      if (leftMoles > rightMoles) {
        return {
          shift: 1,
          text: en
            ? `Pressure increased! Shifts toward FEWER gas moles: RIGHT (${rightMoles} moles vs ${leftMoles} moles).`
            : `Druck erhoeht! Verschiebt sich zur Seite mit WENIGER Gasmolen: RECHTS (${rightMoles} Mol vs ${leftMoles} Mol).`,
        };
      } else if (rightMoles > leftMoles) {
        return {
          shift: -1,
          text: en
            ? `Pressure increased! Shifts toward FEWER gas moles: LEFT (${leftMoles} moles vs ${rightMoles} moles).`
            : `Druck erhoeht! Verschiebt sich zur Seite mit WENIGER Gasmolen: LINKS (${leftMoles} Mol vs ${rightMoles} Mol).`,
        };
      } else {
        return {
          shift: 0,
          text: en
            ? 'Pressure increased! Equal moles on both sides — NO shift in equilibrium.'
            : 'Druck erhoeht! Gleiche Molzahl auf beiden Seiten — KEINE Verschiebung des Gleichgewichts.',
        };
      }
    case 'add_catalyst':
      return {
        shift: 0,
        text: en
          ? 'Catalyst added! NO shift in equilibrium position. A catalyst only makes the reaction reach equilibrium FASTER — it speeds up both forward and reverse equally.'
          : 'Katalysator zugegeben! KEINE Verschiebung der Gleichgewichtslage. Ein Katalysator laesst die Reaktion nur SCHNELLER das Gleichgewicht erreichen — er beschleunigt Hin- und Rueckreaktion gleich.',
      };
    default:
      return { shift: 0, text: '' };
  }
}

function SeesawSVG({ shift, animating, leftLabel, rightLabel, leftColor, rightColor }: {
  shift: number; animating: boolean; leftLabel: string; rightLabel: string; leftColor: string; rightColor: string;
}) {
  const tiltDeg = shift * 12;
  const style = animating
    ? { transform: `rotate(${tiltDeg}deg)`, transition: 'transform 0.6s ease-out', transformOrigin: '250px 160px' }
    : { transform: 'rotate(0deg)', transition: 'transform 1.5s ease-in-out', transformOrigin: '250px 160px' };

  return (
    <svg viewBox="0 0 500 200" className="eq-seesaw-svg">
      {/* Fulcrum / triangle */}
      <polygon points="230,190 270,190 250,155" fill="#2a3a4a" stroke="#3a5a7a" strokeWidth="1.5" />

      {/* Beam group that tilts */}
      <g style={style}>
        {/* Beam */}
        <rect x="50" y="148" width="400" height="8" rx="4" fill="#1e3a5a" stroke="#3a6a9a" strokeWidth="1" />

        {/* Left pan */}
        <rect x="60" y="110" width="100" height="38" rx="6" fill={leftColor + '33'} stroke={leftColor} strokeWidth="1.5" />
        <text x="110" y="134" textAnchor="middle" fill={leftColor} fontSize="13" fontWeight="bold">{leftLabel}</text>
        <text x="110" y="102" textAnchor="middle" fill="#8899aa" fontSize="10">
          {shift > 0 ? '(excess)' : 'Reactants'}
        </text>

        {/* Right pan */}
        <rect x="340" y="110" width="100" height="38" rx="6" fill={rightColor + '33'} stroke={rightColor} strokeWidth="1.5" />
        <text x="390" y="134" textAnchor="middle" fill={rightColor} fontSize="13" fontWeight="bold">{rightLabel}</text>
        <text x="390" y="102" textAnchor="middle" fill="#8899aa" fontSize="10">
          {shift < 0 ? '(excess)' : 'Products'}
        </text>

        {/* Direction arrow when shifted */}
        {shift !== 0 && animating && (
          <g>
            <line
              x1={shift > 0 ? 220 : 280}
              y1="140"
              x2={shift > 0 ? 300 : 200}
              y2="140"
              stroke="#ffd700"
              strokeWidth="2.5"
              markerEnd="url(#arrowhead)"
            />
          </g>
        )}
      </g>

      {/* Arrow marker */}
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#ffd700" />
        </marker>
      </defs>

      {/* Equilibrium symbol */}
      <text x="250" y="14" textAnchor="middle" fill="#ffd700" fontSize="11" fontFamily="serif">⇌</text>
    </svg>
  );
}

export default function EquilibriumTab({ concepts, examples, lang }: Props) {
  const [expandedExample, setExpandedExample] = useState<string | null>(null);
  const [simReaction, setSimReaction] = useState(0);
  const [disturbance, setDisturbance] = useState<Disturbance>(null);
  const [animating, setAnimating] = useState(false);
  const [shiftVal, setShiftVal] = useState(0);
  const [calcProducts, setCalcProducts] = useState('');
  const [calcReactants, setCalcReactants] = useState('');

  const rxn = SIM_REACTIONS[simReaction];
  const info = getShiftInfo(disturbance, rxn.type, rxn.leftMoles, rxn.rightMoles, lang);

  const applyDisturbance = useCallback((d: Disturbance) => {
    const r = SIM_REACTIONS[simReaction];
    const result = getShiftInfo(d, r.type, r.leftMoles, r.rightMoles, lang);
    setDisturbance(d);
    setShiftVal(result.shift);
    setAnimating(true);
    setTimeout(() => {
      setAnimating(false);
      setShiftVal(0);
    }, 2500);
  }, [simReaction, lang]);

  const kCalc = calcProducts && calcReactants && parseFloat(calcReactants) !== 0
    ? (parseFloat(calcProducts) / parseFloat(calcReactants)).toExponential(3)
    : null;

  const en = lang === 'en';

  return (
    <div>
      {/* Concept Cards */}
      <div className="eq-concepts-grid">
        {concepts.map((c: any) => (
          <div key={c.id} className="eq-concept-card">
            <h3>{c[`name_${lang}`] || c.name_en}</h3>
            <p>{c[`explanation_${lang}`] || c.explanation_en}</p>
            {c.formula && <div className="eq-formula">{c.formula}</div>}
            {c[`analogy_${lang}`] && (
              <div className="eq-analogy">{c[`analogy_${lang}`] || c.analogy_en}</div>
            )}
            {c.disturbances && (
              <table className="eq-disturbances">
                <thead>
                  <tr>
                    <th>{en ? 'Change' : 'Aenderung'}</th>
                    <th>{en ? 'Shift' : 'Verschiebung'}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.disturbances.map((d: any, i: number) => (
                    <tr key={i}>
                      <td>{d[`change_${lang}`] || d.change_en}</td>
                      <td>{d[`shift_${lang}`] || d.shift_en}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ))}
      </div>

      {/* Le Chatelier Simulator */}
      <div className="eq-simulator">
        <h3>{en ? 'Le Chatelier Simulator' : 'Le Chatelier Simulator'}</h3>
        <p className="eq-simulator-subtitle">
          {en
            ? 'Disturb the equilibrium and watch it shift! Click a button to see what happens.'
            : 'Stoere das Gleichgewicht und beobachte die Verschiebung! Klicke einen Button.'}
        </p>

        {/* Reaction selector */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.8rem' }}>
          {SIM_REACTIONS.map((r, i) => (
            <button
              key={r.id}
              className={`eq-sim-btn ${simReaction === i ? 'active' : ''}`}
              onClick={() => { setSimReaction(i); setDisturbance(null); setShiftVal(0); setAnimating(false); }}
            >
              {r.equation}
            </button>
          ))}
        </div>

        <div className="eq-sim-reaction">{rxn.equation}</div>
        <div className="eq-sim-reaction" style={{ fontSize: '0.82rem', color: '#8899aa', marginTop: '-0.5rem', background: 'none' }}>
          {rxn.type === 'endothermic'
            ? (en ? 'Endothermic (ΔH > 0)' : 'Endotherm (ΔH > 0)')
            : (en ? 'Exothermic (ΔH < 0)' : 'Exotherm (ΔH < 0)')}
          {' | '}
          {en ? `Gas moles: ${rxn.leftMoles} → ${rxn.rightMoles}` : `Gasmole: ${rxn.leftMoles} → ${rxn.rightMoles}`}
        </div>

        {/* Seesaw */}
        <div className="eq-seesaw-container">
          <SeesawSVG
            shift={shiftVal}
            animating={animating}
            leftLabel={rxn.leftLabel}
            rightLabel={rxn.rightLabel}
            leftColor={rxn.leftColor}
            rightColor={rxn.rightColor}
          />
        </div>

        {/* Disturbance buttons */}
        <div className="eq-sim-buttons">
          <button className="eq-sim-btn" onClick={() => applyDisturbance('add_reactant')} disabled={animating}>
            {en ? '+ Add Reactant' : '+ Edukt zugeben'}
          </button>
          <button className="eq-sim-btn" onClick={() => applyDisturbance('add_product')} disabled={animating}>
            {en ? '+ Add Product' : '+ Produkt zugeben'}
          </button>
          <button className="eq-sim-btn" onClick={() => applyDisturbance('inc_temp')} disabled={animating}>
            {en ? '🌡 Increase Temp' : '🌡 Temp erhoehen'}
          </button>
          <button className="eq-sim-btn" onClick={() => applyDisturbance('inc_pressure')} disabled={animating}>
            {en ? '⬆ Increase Pressure' : '⬆ Druck erhoehen'}
          </button>
          <button className="eq-sim-btn" onClick={() => applyDisturbance('add_catalyst')} disabled={animating}>
            {en ? '⚡ Add Catalyst' : '⚡ Katalysator'}
          </button>
        </div>

        {/* Explanation */}
        <div className="eq-sim-explanation" style={{ opacity: info.text ? 1 : 0.3 }}>
          {info.text || (en ? 'Click a button above to disturb the equilibrium...' : 'Klicke einen Button oben, um das Gleichgewicht zu stoeren...')}
        </div>
      </div>

      {/* Equilibrium Examples */}
      <div className="eq-examples-section">
        <h3>{en ? 'Equilibrium Reaction Examples' : 'Gleichgewichtsreaktions-Beispiele'}</h3>
        {examples.map((ex: any) => (
          <div
            key={ex.id}
            className={`eq-example-card ${expandedExample === ex.id ? 'expanded' : ''}`}
            onClick={() => setExpandedExample(expandedExample === ex.id ? null : ex.id)}
          >
            <div className="eq-example-header">
              <div>
                <div className="eq-example-equation">{ex.equation}</div>
                <div className="eq-example-name">{ex[`name_${lang}`] || ex.name_en}</div>
              </div>
              <span className={`eq-example-type ${ex.type}`}>
                {ex.type === 'endothermic' ? (en ? 'Endothermic' : 'Endotherm') : (en ? 'Exothermic' : 'Exotherm')}
              </span>
            </div>
            {expandedExample === ex.id && (
              <div className="eq-example-details">
                <p>{ex[`description_${lang}`] || ex.description_en}</p>
                {ex.k_expression && <div className="eq-example-k">{ex.k_expression}</div>}
                {ex.k_value != null && (
                  <div className="eq-example-k" style={{ marginLeft: '0.5rem' }}>
                    K = {typeof ex.k_value === 'number' && ex.k_value < 0.01 ? ex.k_value.toExponential(2) : ex.k_value}
                  </div>
                )}
                {ex.delta_h != null && (
                  <div className="eq-example-k" style={{ marginLeft: '0.5rem' }}>
                    ΔH = {ex.delta_h} kJ/mol
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* K/Q Calculator */}
      <div className="eq-calculator">
        <h3>{en ? 'Quick K / Q Calculator' : 'Schneller K / Q Rechner'}</h3>
        <p style={{ color: '#8899aa', fontSize: '0.82rem', margin: '0 0 0.8rem' }}>
          {en
            ? 'Enter product and reactant concentration terms (already raised to powers and multiplied). K = [Products] / [Reactants]'
            : 'Gib Produkt- und Edukt-Konzentrationsterme ein (bereits potenziert und multipliziert). K = [Produkte] / [Edukte]'}
        </p>
        <div className="eq-calc-row">
          <div className="eq-calc-field">
            <label>{en ? '[Products] term' : '[Produkte] Term'}</label>
            <input
              type="number"
              step="any"
              value={calcProducts}
              onChange={e => setCalcProducts(e.target.value)}
              placeholder="e.g. 0.025"
            />
          </div>
          <div className="eq-calc-field">
            <label>{en ? '[Reactants] term' : '[Edukte] Term'}</label>
            <input
              type="number"
              step="any"
              value={calcReactants}
              onChange={e => setCalcReactants(e.target.value)}
              placeholder="e.g. 1.5"
            />
          </div>
        </div>
        {kCalc && (
          <div className="eq-calc-result">
            K = {kCalc}
            <span style={{ color: '#8899aa', fontSize: '0.82rem', marginLeft: '1rem' }}>
              {parseFloat(kCalc) > 1
                ? (en ? '(Products favored)' : '(Produkte bevorzugt)')
                : parseFloat(kCalc) < 1
                  ? (en ? '(Reactants favored)' : '(Edukte bevorzugt)')
                  : (en ? '(Roughly equal)' : '(Etwa gleich)')
              }
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
