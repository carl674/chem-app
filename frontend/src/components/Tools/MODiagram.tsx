import { useState, useMemo } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

/* ───── Data types ───── */
interface MOLevel {
  name: string;
  energy: number;
  type: 'bonding' | 'antibonding' | 'nonbonding';
  degeneracy: number;
  maxElectrons: number;
}

interface MoleculeInfo {
  label: string;
  atomA: string;
  atomB: string;
  totalElectrons: number;
  useSPMixing: boolean;
  /** for heteronuclear molecules, only use 2s/2p levels */
  skipCore?: boolean;
}

/* ───── MO level orderings ───── */
const MO_LEVELS_NORMAL: MOLevel[] = [
  { name: '\u03C31s', energy: 1, type: 'bonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C3*1s', energy: 2, type: 'antibonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C32s', energy: 3, type: 'bonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C3*2s', energy: 4, type: 'antibonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C32p', energy: 5, type: 'bonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C02p', energy: 5.5, type: 'bonding', degeneracy: 2, maxElectrons: 4 },
  { name: '\u03C0*2p', energy: 7, type: 'antibonding', degeneracy: 2, maxElectrons: 4 },
  { name: '\u03C3*2p', energy: 8, type: 'antibonding', degeneracy: 1, maxElectrons: 2 },
];

const MO_LEVELS_SP_MIXING: MOLevel[] = [
  { name: '\u03C31s', energy: 1, type: 'bonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C3*1s', energy: 2, type: 'antibonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C32s', energy: 3, type: 'bonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C3*2s', energy: 4, type: 'antibonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C02p', energy: 5, type: 'bonding', degeneracy: 2, maxElectrons: 4 },
  { name: '\u03C32p', energy: 5.5, type: 'bonding', degeneracy: 1, maxElectrons: 2 },
  { name: '\u03C0*2p', energy: 7, type: 'antibonding', degeneracy: 2, maxElectrons: 4 },
  { name: '\u03C3*2p', energy: 8, type: 'antibonding', degeneracy: 1, maxElectrons: 2 },
];

/* ───── Supported molecules ───── */
const MOLECULES: MoleculeInfo[] = [
  { label: 'H\u2082',  atomA: 'H',  atomB: 'H',  totalElectrons: 2,  useSPMixing: false },
  { label: 'He\u2082', atomA: 'He', atomB: 'He', totalElectrons: 4,  useSPMixing: false },
  { label: 'Li\u2082', atomA: 'Li', atomB: 'Li', totalElectrons: 6,  useSPMixing: true },
  { label: 'Be\u2082', atomA: 'Be', atomB: 'Be', totalElectrons: 8,  useSPMixing: true },
  { label: 'B\u2082',  atomA: 'B',  atomB: 'B',  totalElectrons: 10, useSPMixing: true },
  { label: 'C\u2082',  atomA: 'C',  atomB: 'C',  totalElectrons: 12, useSPMixing: true },
  { label: 'N\u2082',  atomA: 'N',  atomB: 'N',  totalElectrons: 14, useSPMixing: true },
  { label: 'O\u2082',  atomA: 'O',  atomB: 'O',  totalElectrons: 16, useSPMixing: false },
  { label: 'F\u2082',  atomA: 'F',  atomB: 'F',  totalElectrons: 18, useSPMixing: false },
  { label: 'Ne\u2082', atomA: 'Ne', atomB: 'Ne', totalElectrons: 20, useSPMixing: false },
  { label: 'NO',  atomA: 'N',  atomB: 'O',  totalElectrons: 15, useSPMixing: true, skipCore: true },
  { label: 'CO',  atomA: 'C',  atomB: 'O',  totalElectrons: 14, useSPMixing: true, skipCore: true },
  { label: 'HF',  atomA: 'H',  atomB: 'F',  totalElectrons: 10, useSPMixing: false, skipCore: true },
];

/* ───── Fill electrons (Aufbau) ───── */
interface FilledLevel extends MOLevel {
  electrons: number;
}

function fillElectrons(levels: MOLevel[], total: number): FilledLevel[] {
  let remaining = total;
  return levels.map(lv => {
    const e = Math.min(remaining, lv.maxElectrons);
    remaining -= e;
    return { ...lv, electrons: e };
  });
}

function hasUnpaired(filled: FilledLevel[]): boolean {
  return filled.some(lv => {
    if (lv.degeneracy === 1) return lv.electrons === 1;
    // degenerate: 2 orbitals, 4 max. Unpaired if 1, 2, or 3 electrons
    return lv.electrons === 1 || lv.electrons === 2 || lv.electrons === 3;
  });
}

function electronConfigFormatted(filled: FilledLevel[]): { name: string; count: number }[] {
  return filled.filter(lv => lv.electrons > 0).map(lv => ({ name: lv.name, count: lv.electrons }));
}

/* ───── SVG drawing helpers ───── */
const SVG_W = 600;
const SVG_H = 500;
const MO_X = SVG_W / 2;         // center column
const AO_LEFT_X = 80;            // left AO column
const AO_RIGHT_X = SVG_W - 80;   // right AO column
const LEVEL_W = 50;              // half-width of a level line
const DEGEN_GAP = 30;            // gap between degenerate levels

function energyToY(energy: number, minE: number, maxE: number): number {
  const padTop = 40;
  const padBot = 40;
  const range = maxE - minE || 1;
  return SVG_H - padBot - ((energy - minE) / range) * (SVG_H - padTop - padBot);
}

/* Draw up/down arrows for electrons on a single orbital line */
function renderArrows(cx: number, cy: number, count: number): JSX.Element[] {
  const arrows: JSX.Element[] = [];
  const arrowH = 12;
  if (count >= 1) {
    // up arrow
    arrows.push(
      <g key={`up-${cx}-${cy}`}>
        <line x1={cx - 4} y1={cy + arrowH / 2} x2={cx - 4} y2={cy - arrowH / 2} stroke="#fff" strokeWidth={1.5} />
        <polygon points={`${cx - 4},${cy - arrowH / 2} ${cx - 7},${cy - arrowH / 2 + 4} ${cx - 1},${cy - arrowH / 2 + 4}`} fill="#fff" />
      </g>
    );
  }
  if (count >= 2) {
    // down arrow
    arrows.push(
      <g key={`dn-${cx}-${cy}`}>
        <line x1={cx + 4} y1={cy - arrowH / 2} x2={cx + 4} y2={cy + arrowH / 2} stroke="#fff" strokeWidth={1.5} />
        <polygon points={`${cx + 4},${cy + arrowH / 2} ${cx + 1},${cy + arrowH / 2 - 4} ${cx + 7},${cy + arrowH / 2 - 4}`} fill="#fff" />
      </g>
    );
  }
  return arrows;
}

/* ───── Component ───── */
export default function MODiagram() {
  const { lang } = useLang();
  const [molIdx, setMolIdx] = useState(0);
  const mol = MOLECULES[molIdx];

  const levels = mol.useSPMixing ? MO_LEVELS_SP_MIXING : MO_LEVELS_NORMAL;
  const activeLevels = mol.skipCore ? levels.filter(lv => !lv.name.includes('1s')) : levels;

  const filled = useMemo(() => {
    const coreElectrons = mol.skipCore
      ? levels.filter(lv => lv.name.includes('1s')).reduce((s, lv) => s + lv.maxElectrons, 0)
      : 0;
    const valenceElectrons = mol.totalElectrons - coreElectrons;
    return fillElectrons(activeLevels, valenceElectrons);
  }, [mol, activeLevels, levels]);

  /* Also compute full fill for config display */
  const fullFilled = useMemo(() => fillElectrons(levels, mol.totalElectrons), [levels, mol.totalElectrons]);

  const bondingE = fullFilled.filter(lv => lv.type === 'bonding').reduce((s, lv) => s + lv.electrons, 0);
  const antibondingE = fullFilled.filter(lv => lv.type === 'antibonding').reduce((s, lv) => s + lv.electrons, 0);
  const bondOrder = (bondingE - antibondingE) / 2;
  const paramagnetic = hasUnpaired(fullFilled);

  const stability = bondOrder > 0
    ? (lang === 'de' ? 'Stabiles Molekuel' : 'Stable molecule')
    : bondOrder === 0
      ? (lang === 'de' ? 'Instabil / existiert nicht' : 'Unstable / does not exist')
      : (lang === 'de' ? 'Existiert nicht' : 'Does not exist');

  /* SVG energy range */
  const energies = activeLevels.map(lv => lv.energy);
  const minE = Math.min(...energies) - 0.5;
  const maxE = Math.max(...energies) + 0.5;

  /* Atomic orbital Y positions (simplified: 1s, 2s, 2p) */
  const aoSets: { label: string; energy: number }[] = mol.skipCore
    ? [{ label: '2s', energy: 3 }, { label: '2p', energy: 6 }]
    : [{ label: '1s', energy: 1.5 }, { label: '2s', energy: 3.5 }, { label: '2p', energy: 6 }];

  /* Mapping from MO name to which AO it derives from */
  function aoEnergyForMO(name: string): number {
    if (name.includes('1s')) return 1.5;
    if (name.includes('2s')) return 3.5;
    return 6; // 2p
  }

  return (
    <div className="mo-diagram">
      <h2>{lang === 'de' ? 'MO-Diagramme' : 'MO Diagrams'}</h2>

      <div className="mo-controls">
        <label>{lang === 'de' ? 'Molekuel' : 'Molecule'}</label>
        <select value={molIdx} onChange={e => setMolIdx(Number(e.target.value))}>
          {MOLECULES.map((m, i) => (
            <option key={m.label} value={i}>{m.label}</option>
          ))}
        </select>
      </div>

      {/* SVG Diagram */}
      <div className="mo-svg-wrapper">
        <svg width={SVG_W} height={SVG_H} viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="mo-svg">
          {/* Background */}
          <rect width={SVG_W} height={SVG_H} fill="#08081a" rx={8} />

          {/* Column labels */}
          <text x={AO_LEFT_X} y={22} textAnchor="middle" fill="#889" fontSize={13} fontWeight={700}>{mol.atomA}</text>
          <text x={MO_X} y={22} textAnchor="middle" fill="#889" fontSize={13} fontWeight={700}>MO</text>
          <text x={AO_RIGHT_X} y={22} textAnchor="middle" fill="#889" fontSize={13} fontWeight={700}>{mol.atomB}</text>

          {/* Energy axis label */}
          <text x={14} y={SVG_H / 2} textAnchor="middle" fill="#556" fontSize={11} transform={`rotate(-90,14,${SVG_H / 2})`}>
            {lang === 'de' ? 'Energie' : 'Energy'}
          </text>

          {/* Atomic orbital levels (left + right) */}
          {aoSets.filter(ao => {
            if (mol.skipCore && ao.label === '1s') return false;
            return ao.energy >= minE && ao.energy <= maxE;
          }).map(ao => {
            const y = energyToY(ao.energy, minE, maxE);
            return (
              <g key={ao.label}>
                {/* left */}
                <line x1={AO_LEFT_X - 25} y1={y} x2={AO_LEFT_X + 25} y2={y} stroke="#667" strokeWidth={1.5} />
                <text x={AO_LEFT_X} y={y - 8} textAnchor="middle" fill="#778" fontSize={10}>{ao.label}</text>
                {/* right */}
                <line x1={AO_RIGHT_X - 25} y1={y} x2={AO_RIGHT_X + 25} y2={y} stroke="#667" strokeWidth={1.5} />
                <text x={AO_RIGHT_X} y={y - 8} textAnchor="middle" fill="#778" fontSize={10}>{ao.label}</text>
              </g>
            );
          })}

          {/* MO levels + dashed lines + electrons */}
          {filled.map((lv) => {
            const y = energyToY(lv.energy, minE, maxE);
            const color = lv.type === 'bonding' ? '#00e5ff' : lv.type === 'antibonding' ? '#ff5577' : '#aaa';
            const aoY = energyToY(aoEnergyForMO(lv.name), minE, maxE);
            const elements: JSX.Element[] = [];

            if (lv.degeneracy === 1) {
              /* single σ line */
              elements.push(
                <line key={`lv-${lv.name}`} x1={MO_X - LEVEL_W} y1={y} x2={MO_X + LEVEL_W} y2={y}
                  stroke={color} strokeWidth={2} />
              );
              /* label */
              elements.push(
                <text key={`lb-${lv.name}`} x={MO_X + LEVEL_W + 6} y={y + 4} fill={color} fontSize={11} fontWeight={600}>
                  {lv.name}
                </text>
              );
              /* dashed lines to AOs */
              elements.push(
                <line key={`dl-${lv.name}`} x1={AO_LEFT_X + 25} y1={aoY} x2={MO_X - LEVEL_W} y2={y}
                  stroke="#334" strokeWidth={0.8} strokeDasharray="4,3" />
              );
              elements.push(
                <line key={`dr-${lv.name}`} x1={AO_RIGHT_X - 25} y1={aoY} x2={MO_X + LEVEL_W} y2={y}
                  stroke="#334" strokeWidth={0.8} strokeDasharray="4,3" />
              );
              /* electrons */
              elements.push(...renderArrows(MO_X, y, lv.electrons));
            } else {
              /* degenerate pair (π): two lines side by side */
              const cx1 = MO_X - DEGEN_GAP;
              const cx2 = MO_X + DEGEN_GAP;
              elements.push(
                <line key={`lv1-${lv.name}`} x1={cx1 - LEVEL_W + 15} y1={y} x2={cx1 + LEVEL_W - 15} y2={y}
                  stroke={color} strokeWidth={2} />
              );
              elements.push(
                <line key={`lv2-${lv.name}`} x1={cx2 - LEVEL_W + 15} y1={y} x2={cx2 + LEVEL_W - 15} y2={y}
                  stroke={color} strokeWidth={2} />
              );
              /* label */
              elements.push(
                <text key={`lb-${lv.name}`} x={cx2 + LEVEL_W - 10} y={y + 4} fill={color} fontSize={11} fontWeight={600}>
                  {lv.name}
                </text>
              );
              /* dashed lines */
              elements.push(
                <line key={`dl-${lv.name}`} x1={AO_LEFT_X + 25} y1={aoY} x2={cx1 - LEVEL_W + 15} y2={y}
                  stroke="#334" strokeWidth={0.8} strokeDasharray="4,3" />
              );
              elements.push(
                <line key={`dr-${lv.name}`} x1={AO_RIGHT_X - 25} y1={aoY} x2={cx2 + LEVEL_W - 15} y2={y}
                  stroke="#334" strokeWidth={0.8} strokeDasharray="4,3" />
              );

              /* distribute electrons across 2 degenerate orbitals (Hund's rule) */
              let e1 = 0, e2 = 0;
              const n = lv.electrons;
              if (n <= 2) { e1 = Math.ceil(n / 2); e2 = Math.floor(n / 2); }
              else { e1 = Math.min(2, n - Math.floor(n / 2)); e2 = Math.floor(n / 2); }
              // Hund's rule: fill each singly first
              if (n === 1) { e1 = 1; e2 = 0; }
              else if (n === 2) { e1 = 1; e2 = 1; }
              else if (n === 3) { e1 = 2; e2 = 1; }
              else if (n === 4) { e1 = 2; e2 = 2; }

              elements.push(...renderArrows(cx1, y, e1));
              elements.push(...renderArrows(cx2, y, e2));
            }

            return <g key={lv.name}>{elements}</g>;
          })}
        </svg>
      </div>

      {/* Results Panel */}
      <div className="mo-results">
        <div className="mo-result-row">
          <span className="mo-result-label">{lang === 'de' ? 'Gesamtelektronen' : 'Total electrons'}</span>
          <span className="mo-result-value">{mol.totalElectrons}</span>
        </div>

        <div className="mo-result-row">
          <span className="mo-result-label">{lang === 'de' ? 'Bindungsordnung' : 'Bond order'}</span>
          <span className="mo-result-value mo-bond-order" style={{ color: bondOrder > 0 ? '#4caf50' : '#ff5577' }}>
            {bondOrder}
          </span>
        </div>

        <div className="mo-result-row">
          <span className="mo-result-label">{lang === 'de' ? 'Magnetismus' : 'Magnetism'}</span>
          <span className="mo-result-value" style={{ color: paramagnetic ? '#ffab40' : '#4caf50' }}>
            {paramagnetic
              ? (lang === 'de' ? 'Paramagnetisch (ungepaarte Elektronen)' : 'Paramagnetic (unpaired electrons)')
              : (lang === 'de' ? 'Diamagnetisch (alle Elektronen gepaart)' : 'Diamagnetic (all electrons paired)')
            }
          </span>
        </div>

        <div className="mo-result-row">
          <span className="mo-result-label">{lang === 'de' ? 'Elektronenkonfiguration' : 'Electron configuration'}</span>
          <span className="mo-result-value mo-config">
            {electronConfigFormatted(fullFilled).map((part, i) => (
              <span key={i}>({part.name})<sup>{part.count}</sup></span>
            ))}
          </span>
        </div>

        <div className="mo-result-row">
          <span className="mo-result-label">{lang === 'de' ? 'Stabilitaet' : 'Stability'}</span>
          <span className="mo-result-value" style={{ color: bondOrder > 0 ? '#4caf50' : '#ff5577' }}>
            {stability}
          </span>
        </div>
      </div>
    </div>
  );
}
