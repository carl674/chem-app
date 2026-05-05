import { useState, useEffect } from 'react';
import { td } from '../../i18n/translations';
import type { Lang } from '../../i18n/translations';

interface Props {
  data: any;
  lang: Lang;
}

// Bond energy calculation examples
const BOND_CALC_REACTIONS = [
  {
    name_en: 'H2 + Cl2 -> 2 HCl',
    name_de: 'H2 + Cl2 -> 2 HCl',
    broken: [{ bond: 'H-H', count: 1, energy: 436 }, { bond: 'Cl-Cl', count: 1, energy: 242 }],
    formed: [{ bond: 'H-Cl', count: 2, energy: 431 }],
  },
  {
    name_en: 'CH4 + 2O2 -> CO2 + 2H2O',
    name_de: 'CH4 + 2O2 -> CO2 + 2H2O',
    broken: [{ bond: 'C-H', count: 4, energy: 413 }, { bond: 'O=O', count: 2, energy: 498 }],
    formed: [{ bond: 'C=O', count: 2, energy: 743 }, { bond: 'O-H', count: 4, energy: 463 }],
  },
  {
    name_en: 'N2 + 3H2 -> 2NH3 (Haber process)',
    name_de: 'N2 + 3H2 -> 2NH3 (Haber-Verfahren)',
    broken: [{ bond: 'N\u2261N', count: 1, energy: 941 }, { bond: 'H-H', count: 3, energy: 436 }],
    formed: [{ bond: 'N-H', count: 6, energy: 391 }],
  },
  {
    name_en: 'H2 + F2 -> 2HF',
    name_de: 'H2 + F2 -> 2HF',
    broken: [{ bond: 'H-H', count: 1, energy: 436 }, { bond: 'F-F', count: 1, energy: 155 }],
    formed: [{ bond: 'H-F', count: 2, energy: 567 }],
  },
];

export default function EnthalpyTab({ data, lang }: Props) {
  const [diagramType, setDiagramType] = useState<'exo' | 'endo'>('exo');
  const [showCatalyst, setShowCatalyst] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [selectedReaction, setSelectedReaction] = useState(0);

  // Re-trigger animation on diagram type change
  useEffect(() => {
    setAnimKey(k => k + 1);
  }, [diagramType, showCatalyst]);

  if (!data) return <div style={{ color: '#8899aa', padding: '2rem', textAlign: 'center' }}>Loading...</div>;

  const def = data.definition;
  const exo = data.exothermic;
  const endo = data.endothermic;
  const bondData = data.bond_energies;

  const rx = BOND_CALC_REACTIONS[selectedReaction];
  const totalBroken = rx.broken.reduce((s, b) => s + b.count * b.energy, 0);
  const totalFormed = rx.formed.reduce((s, b) => s + b.count * b.energy, 0);
  const deltaH = totalBroken - totalFormed;

  return (
    <div>
      {/* Definition card */}
      <div className="thermo-card">
        <h3>{lang === 'de' ? def.name_de : def.name_en}</h3>
        <p>{lang === 'de' ? def.explanation_de : def.explanation_en}</p>
        <div className="thermo-formula">{def.formula}</div>
        <div className="thermo-analogy">
          {lang === 'de' ? def.analogy_de : def.analogy_en}
        </div>
      </div>

      {/* Energy Diagram */}
      <h3 className="thermo-section-header">{td('thermo.energyDiagram', lang)}</h3>
      <div className="energy-diagram-container">
        <div className="energy-diagram-controls">
          <button
            className={diagramType === 'exo' ? 'exo-active' : ''}
            onClick={() => setDiagramType('exo')}
          >
            {td('thermo.exothermic', lang)}
          </button>
          <button
            className={diagramType === 'endo' ? 'endo-active' : ''}
            onClick={() => setDiagramType('endo')}
          >
            {td('thermo.endothermic', lang)}
          </button>
          <button
            className={showCatalyst ? 'active' : ''}
            onClick={() => setShowCatalyst(!showCatalyst)}
          >
            {showCatalyst ? td('thermo.withCatalyst', lang) : td('thermo.withoutCatalyst', lang)}
          </button>
        </div>
        <EnergyDiagramSVG
          key={animKey}
          type={diagramType}
          showCatalyst={showCatalyst}
          lang={lang}
        />
      </div>

      {/* Exothermic & Endothermic side by side */}
      <div className="thermo-grid-2">
        <div>
          <h3 className="thermo-section-header" style={{ color: '#ff6347' }}>
            {lang === 'de' ? exo.name_de : exo.name_en}
          </h3>
          <div className="thermo-card">
            <p>{lang === 'de' ? exo.explanation_de : exo.explanation_en}</p>
          </div>
          <div className="thermo-examples-list">
            {exo.examples.map((ex: any, i: number) => (
              <div key={i} className="thermo-example-item">
                <div>
                  <div className="reaction">{ex.reaction}</div>
                  <div className="name">{lang === 'de' ? ex.name_de : ex.name_en}</div>
                </div>
                <div className="delta-h delta-h-negative">{ex.delta_h} kJ/mol</div>
              </div>
            ))}
          </div>
          <h4 style={{ color: '#ff6347', marginTop: '1rem' }}>{td('thermo.everydayExamples', lang)}</h4>
          <div className="thermo-everyday">
            {(lang === 'de' ? exo.everyday_de : exo.everyday_en).map((ex: string, i: number) => (
              <span key={i}>{ex}</span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="thermo-section-header" style={{ color: '#4da6ff' }}>
            {lang === 'de' ? endo.name_de : endo.name_en}
          </h3>
          <div className="thermo-card">
            <p>{lang === 'de' ? endo.explanation_de : endo.explanation_en}</p>
          </div>
          <div className="thermo-examples-list">
            {endo.examples.map((ex: any, i: number) => (
              <div key={i} className="thermo-example-item">
                <div>
                  <div className="reaction">{ex.reaction}</div>
                  <div className="name">{lang === 'de' ? ex.name_de : ex.name_en}</div>
                </div>
                <div className="delta-h delta-h-positive">+{ex.delta_h} kJ/mol</div>
              </div>
            ))}
          </div>
          <h4 style={{ color: '#4da6ff', marginTop: '1rem' }}>{td('thermo.everydayExamples', lang)}</h4>
          <div className="thermo-everyday">
            {(lang === 'de' ? endo.everyday_de : endo.everyday_en).map((ex: string, i: number) => (
              <span key={i}>{ex}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bond Energy Calculator */}
      <h3 className="thermo-section-header">{td('thermo.bondEnergies', lang)}</h3>
      <div className="thermo-card">
        <p>{lang === 'de' ? bondData.explanation_de : bondData.explanation_en}</p>
      </div>

      <div className="bond-calc-section">
        <h3 style={{ color: '#00d4ff', margin: '0 0 0.8rem' }}>
          {td('thermo.selectReaction', lang)}
        </h3>
        <select
          className="bond-calc-reaction-select"
          value={selectedReaction}
          onChange={e => setSelectedReaction(Number(e.target.value))}
        >
          {BOND_CALC_REACTIONS.map((r, i) => (
            <option key={i} value={i}>{lang === 'de' ? r.name_de : r.name_en}</option>
          ))}
        </select>

        <div className="bond-calc-row">
          <div className="bond-calc-col">
            <h4><span className="icon-break">{'\u2702'}</span> {td('thermo.bondsBroken', lang)}</h4>
            {rx.broken.map((b, i) => (
              <div key={i} className="bond-calc-item">
                <span>{b.count} x {b.bond}</span>
                <span>+{b.count * b.energy} kJ</span>
              </div>
            ))}
            <div className="bond-calc-total cost">
              <span>Total</span>
              <span>+{totalBroken} kJ</span>
            </div>
          </div>

          <div className="bond-calc-arrow">{'\u2192'}</div>

          <div className="bond-calc-col">
            <h4><span className="icon-form">{'\uD83D\uDD17'}</span> {td('thermo.bondsFormed', lang)}</h4>
            {rx.formed.map((b, i) => (
              <div key={i} className="bond-calc-item">
                <span>{b.count} x {b.bond}</span>
                <span>-{b.count * b.energy} kJ</span>
              </div>
            ))}
            <div className="bond-calc-total release">
              <span>Total</span>
              <span>-{totalFormed} kJ</span>
            </div>
          </div>
        </div>

        <div className={`bond-calc-result ${deltaH < 0 ? 'exo' : 'endo'}`}>
          {'\u0394'}H = {totalBroken} - {totalFormed} = {deltaH > 0 ? '+' : ''}{deltaH} kJ/mol
          {' '}({deltaH < 0
            ? (lang === 'de' ? 'EXOTHERM' : 'EXOTHERMIC')
            : (lang === 'de' ? 'ENDOTHERM' : 'ENDOTHERMIC')
          })
        </div>
      </div>

      {/* Bond Energy Table */}
      <div className="thermo-card">
        <h3>{td('thermo.bondEnergies', lang)}</h3>
        <table className="bond-energy-table">
          <thead>
            <tr>
              <th>{lang === 'de' ? 'Bindung' : 'Bond'}</th>
              <th>{lang === 'de' ? 'Energie (kJ/mol)' : 'Energy (kJ/mol)'}</th>
              <th>{lang === 'de' ? 'Bindung' : 'Bond'}</th>
              <th>{lang === 'de' ? 'Energie (kJ/mol)' : 'Energy (kJ/mol)'}</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.ceil(bondData.common_bond_energies.length / 2) }).map((_, i) => {
              const left = bondData.common_bond_energies[i * 2];
              const right = bondData.common_bond_energies[i * 2 + 1];
              return (
                <tr key={i}>
                  <td style={{ fontFamily: 'monospace' }}>{left?.bond}</td>
                  <td>{left?.energy_kj}</td>
                  <td style={{ fontFamily: 'monospace' }}>{right?.bond ?? ''}</td>
                  <td>{right?.energy_kj ?? ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===== Energy Diagram SVG ===== */
function EnergyDiagramSVG({ type, showCatalyst, lang }: { type: 'exo' | 'endo'; showCatalyst: boolean; lang: Lang }) {
  const isExo = type === 'exo';

  // Coordinates
  const w = 700, h = 380;
  const margin = { left: 60, right: 40, top: 30, bottom: 40 };
  const plotW = w - margin.left - margin.right;
  const plotH = h - margin.top - margin.bottom;

  // Energy levels (in plot coordinates, 0 = top)
  const reactantY = isExo ? 0.3 : 0.65;
  const productY = isExo ? 0.7 : 0.3;
  const peakY = 0.1;
  const catalystPeakY = 0.22;

  const rY = margin.top + reactantY * plotH;
  const pY = margin.top + productY * plotH;
  const pkY = margin.top + peakY * plotH;
  const cpkY = margin.top + catalystPeakY * plotH;

  // X positions
  const x1 = margin.left + plotW * 0.05; // start of reactants
  const x2 = margin.left + plotW * 0.2;  // end of reactants plateau
  const xPeak = margin.left + plotW * 0.5; // peak
  const x3 = margin.left + plotW * 0.8;  // start of products plateau
  const x4 = margin.left + plotW * 0.95; // end of products

  // Curve path (without catalyst)
  const mainPath = `M ${x1} ${rY} L ${x2} ${rY} C ${x2 + 60} ${rY}, ${xPeak - 80} ${pkY}, ${xPeak} ${pkY} C ${xPeak + 80} ${pkY}, ${x3 - 60} ${pY}, ${x3} ${pY} L ${x4} ${pY}`;

  // Catalyst path (lower hump)
  const catPath = `M ${x2} ${rY} C ${x2 + 60} ${rY}, ${xPeak - 80} ${cpkY}, ${xPeak} ${cpkY} C ${xPeak + 80} ${cpkY}, ${x3 - 60} ${pY}, ${x3} ${pY}`;

  // Color
  const mainColor = isExo ? '#ff6347' : '#4da6ff';
  const glowId = isExo ? 'exoGlow' : 'endoGlow';
  const gradId = isExo ? 'exoGrad' : 'endoGrad';

  // DeltaH arrow position
  const arrowX = margin.left + plotW * 0.88;
  const arrowTopY = Math.min(rY, pY);
  const arrowBottomY = Math.max(rY, pY);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="energy-diagram-svg">
      <defs>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mainColor} stopOpacity="0.3"/>
          <stop offset="100%" stopColor={mainColor} stopOpacity="0.05"/>
        </linearGradient>
      </defs>

      {/* Axes */}
      <line x1={margin.left} y1={margin.top} x2={margin.left} y2={h - margin.bottom} stroke="#2a3a4a" strokeWidth="1.5"/>
      <line x1={margin.left} y1={h - margin.bottom} x2={w - margin.right} y2={h - margin.bottom} stroke="#2a3a4a" strokeWidth="1.5"/>

      {/* Axis labels */}
      <text x={margin.left / 2} y={h / 2} fill="#8899aa" fontSize="12" textAnchor="middle" transform={`rotate(-90, ${margin.left / 2}, ${h / 2})`}>
        {td('thermo.energy', lang)} (kJ)
      </text>
      <text x={margin.left + plotW / 2} y={h - 8} fill="#8899aa" fontSize="12" textAnchor="middle">
        {td('thermo.reactionProgress', lang)}
      </text>

      {/* Energy difference fill */}
      <rect
        x={arrowX - 15}
        y={arrowTopY}
        width={30}
        height={arrowBottomY - arrowTopY}
        fill={`url(#${gradId})`}
        rx="4"
      />

      {/* Main reaction path */}
      <path
        d={mainPath}
        fill="none"
        stroke={mainColor}
        strokeWidth="3"
        filter={`url(#${glowId})`}
        className="energy-path-animated"
      />

      {/* Catalyst path (dashed) */}
      {showCatalyst && (
        <path
          d={catPath}
          fill="none"
          stroke="#22c55e"
          strokeWidth="2"
          strokeDasharray="8,4"
          opacity="0.8"
        />
      )}

      {/* Reactant level line */}
      <line x1={margin.left} y1={rY} x2={x2 + 10} y2={rY} stroke={mainColor} strokeWidth="1" strokeDasharray="4,3" opacity="0.4"/>

      {/* Product level line */}
      <line x1={x3 - 10} y1={pY} x2={w - margin.right} y2={pY} stroke={mainColor} strokeWidth="1" strokeDasharray="4,3" opacity="0.4"/>

      {/* Labels */}
      <text x={x1 + 20} y={rY - 10} fill="#e2e8f0" fontSize="13" fontWeight="600">
        {td('thermo.reactants', lang)}
      </text>
      <text x={x3 + 10} y={pY - 10} fill="#e2e8f0" fontSize="13" fontWeight="600">
        {td('thermo.products', lang)}
      </text>

      {/* Transition state label */}
      <text x={xPeak} y={pkY - 12} fill="#ffd700" fontSize="11" textAnchor="middle" fontWeight="600">
        {td('thermo.transitionState', lang)}
      </text>

      {/* Activation energy arrow */}
      <line x1={xPeak + 60} y1={rY} x2={xPeak + 60} y2={pkY} stroke="#ffd700" strokeWidth="1.5" markerEnd="url(#arrowUp)"/>
      <text x={xPeak + 70} y={(rY + pkY) / 2} fill="#ffd700" fontSize="11" fontWeight="600">
        Ea
      </text>

      {/* Catalyst Ea label */}
      {showCatalyst && (
        <>
          <line x1={xPeak - 60} y1={rY} x2={xPeak - 60} y2={cpkY} stroke="#22c55e" strokeWidth="1.5" strokeDasharray="4,3"/>
          <text x={xPeak - 80} y={(rY + cpkY) / 2} fill="#22c55e" fontSize="10" textAnchor="end">
            Ea (cat.)
          </text>
        </>
      )}

      {/* DeltaH arrow */}
      <line x1={arrowX} y1={rY} x2={arrowX} y2={pY} stroke={mainColor} strokeWidth="2.5"/>
      {/* Arrow head */}
      <polygon
        points={isExo
          ? `${arrowX - 5},${pY - 8} ${arrowX + 5},${pY - 8} ${arrowX},${pY}`
          : `${arrowX - 5},${pY + 8} ${arrowX + 5},${pY + 8} ${arrowX},${pY}`
        }
        fill={mainColor}
      />
      <text x={arrowX + 10} y={(rY + pY) / 2 + 4} fill={mainColor} fontSize="14" fontWeight="700">
        {'\u0394'}H {isExo ? '< 0' : '> 0'}
      </text>

      {/* Arrow marker */}
      <defs>
        <marker id="arrowUp" markerWidth="8" markerHeight="8" refX="4" refY="8" orient="auto">
          <polygon points="0,8 4,0 8,8" fill="#ffd700"/>
        </marker>
      </defs>
    </svg>
  );
}
