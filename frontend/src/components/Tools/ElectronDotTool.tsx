import { useState, useEffect, useRef } from 'react';

/* ── Element data for main group elements ── */
interface ElementInfo {
  symbol: string;
  name: string;
  nameDe: string;
  group: number;
  valenceElectrons: number;
  commonIons: string[];
  expectedBonds: number;
  isMetal: boolean;
}

const MAIN_GROUP_ELEMENTS: ElementInfo[] = [
  // Group 1
  { symbol: 'H',  name: 'Hydrogen',  nameDe: 'Wasserstoff', group: 1,  valenceElectrons: 1, commonIons: ['H+','H-'], expectedBonds: 1, isMetal: false },
  { symbol: 'Li', name: 'Lithium',   nameDe: 'Lithium',     group: 1,  valenceElectrons: 1, commonIons: ['Li+'],     expectedBonds: 1, isMetal: true },
  { symbol: 'Na', name: 'Sodium',    nameDe: 'Natrium',     group: 1,  valenceElectrons: 1, commonIons: ['Na+'],     expectedBonds: 1, isMetal: true },
  { symbol: 'K',  name: 'Potassium', nameDe: 'Kalium',      group: 1,  valenceElectrons: 1, commonIons: ['K+'],      expectedBonds: 1, isMetal: true },
  // Group 2
  { symbol: 'Be', name: 'Beryllium', nameDe: 'Beryllium', group: 2, valenceElectrons: 2, commonIons: ['Be2+'], expectedBonds: 2, isMetal: true },
  { symbol: 'Mg', name: 'Magnesium', nameDe: 'Magnesium', group: 2, valenceElectrons: 2, commonIons: ['Mg2+'], expectedBonds: 2, isMetal: true },
  { symbol: 'Ca', name: 'Calcium',   nameDe: 'Calcium',   group: 2, valenceElectrons: 2, commonIons: ['Ca2+'], expectedBonds: 2, isMetal: true },
  // Group 13
  { symbol: 'B',  name: 'Boron',     nameDe: 'Bor',       group: 13, valenceElectrons: 3, commonIons: [],       expectedBonds: 3, isMetal: false },
  { symbol: 'Al', name: 'Aluminum',  nameDe: 'Aluminium', group: 13, valenceElectrons: 3, commonIons: ['Al3+'], expectedBonds: 3, isMetal: true },
  // Group 14
  { symbol: 'C',  name: 'Carbon',  nameDe: 'Kohlenstoff', group: 14, valenceElectrons: 4, commonIons: [],       expectedBonds: 4, isMetal: false },
  { symbol: 'Si', name: 'Silicon', nameDe: 'Silizium',    group: 14, valenceElectrons: 4, commonIons: [],       expectedBonds: 4, isMetal: false },
  // Group 15
  { symbol: 'N', name: 'Nitrogen',   nameDe: 'Stickstoff', group: 15, valenceElectrons: 5, commonIons: ['N3-'], expectedBonds: 3, isMetal: false },
  { symbol: 'P', name: 'Phosphorus', nameDe: 'Phosphor',   group: 15, valenceElectrons: 5, commonIons: ['P3-'], expectedBonds: 3, isMetal: false },
  // Group 16
  { symbol: 'O', name: 'Oxygen', nameDe: 'Sauerstoff', group: 16, valenceElectrons: 6, commonIons: ['O2-'], expectedBonds: 2, isMetal: false },
  { symbol: 'S', name: 'Sulfur', nameDe: 'Schwefel',   group: 16, valenceElectrons: 6, commonIons: ['S2-'], expectedBonds: 2, isMetal: false },
  // Group 17
  { symbol: 'F',  name: 'Fluorine', nameDe: 'Fluor',  group: 17, valenceElectrons: 7, commonIons: ['F-'],  expectedBonds: 1, isMetal: false },
  { symbol: 'Cl', name: 'Chlorine', nameDe: 'Chlor',  group: 17, valenceElectrons: 7, commonIons: ['Cl-'], expectedBonds: 1, isMetal: false },
  { symbol: 'Br', name: 'Bromine',  nameDe: 'Brom',   group: 17, valenceElectrons: 7, commonIons: ['Br-'], expectedBonds: 1, isMetal: false },
  // Group 18
  { symbol: 'He', name: 'Helium', nameDe: 'Helium', group: 18, valenceElectrons: 2, commonIons: [], expectedBonds: 0, isMetal: false },
  { symbol: 'Ne', name: 'Neon',   nameDe: 'Neon',   group: 18, valenceElectrons: 8, commonIons: [], expectedBonds: 0, isMetal: false },
  { symbol: 'Ar', name: 'Argon',  nameDe: 'Argon',  group: 18, valenceElectrons: 8, commonIons: [], expectedBonds: 0, isMetal: false },
];

/* ── Dot position algorithm ── */
// Positions: top, right, bottom, left
// 1 ve: top single
// 2 ve: top single, right single
// 3 ve: top, right, bottom singles
// 4 ve: top, right, bottom, left singles
// 5 ve: top pair, right, bottom, left singles
// 6 ve: top pair, right pair, bottom, left singles
// 7 ve: top pair, right pair, bottom pair, left single
// 8 ve: all paired

interface DotPos {
  x: number;
  y: number;
  paired: boolean; // is this a second dot at same cardinal position
}

function getDotPositions(valenceElectrons: number): DotPos[] {
  // Cardinal directions: offsets from center
  // Each cardinal has room for 2 dots (a pair)
  // single dot at cardinal center, pair = two dots offset slightly
  const dots: DotPos[] = [];
  const ve = valenceElectrons;

  // Directions: top=0, right=1, bottom=2, left=3
  // First pass (1-4): one dot each direction
  // Second pass (5-8): pair up starting from top

  const dirSingle = [
    { x: 0, y: -1 },  // top
    { x: 1, y: 0 },   // right
    { x: 0, y: 1 },   // bottom
    { x: -1, y: 0 },  // left
  ];

  // Positions 1-4: singles at top, right, bottom, left
  // Position 5: pair at top (add second dot)
  // Position 6: pair at right
  // Position 7: pair at bottom
  // Position 8: pair at left

  const count = Math.min(ve, 8);

  // First 4: single dots
  for (let i = 0; i < Math.min(count, 4); i++) {
    dots.push({ x: dirSingle[i].x, y: dirSingle[i].y, paired: false });
  }

  // 5-8: pair up (second dot at same cardinal)
  for (let i = 4; i < count; i++) {
    // Mark the original dot as paired
    dots[i - 4].paired = true;
    dots.push({ x: dirSingle[i - 4].x, y: dirSingle[i - 4].y, paired: true });
  }

  return dots;
}

/* ── SVG rendering for Lewis dot ── */
function renderLewisSymbol(
  el: ElementInfo,
  cx: number,
  cy: number,
  size: number,
  options?: { charge?: string; showAllEight?: boolean; dotColor?: string; hideElectrons?: boolean }
) {
  const dots = options?.showAllEight
    ? getDotPositions(8)
    : options?.hideElectrons
      ? []
      : getDotPositions(el.valenceElectrons);
  const dotColor = options?.dotColor || '#00e5ff';
  const r = size * 0.08; // dot radius
  const dist = size * 0.45; // distance from center to dot
  const pairOffset = size * 0.09; // offset for paired dots

  const elements: JSX.Element[] = [];

  // Element symbol
  elements.push(
    <text
      key="sym"
      x={cx}
      y={cy + size * 0.12}
      textAnchor="middle"
      fill="#fff"
      fontSize={size * 0.45}
      fontWeight={700}
      fontFamily="monospace"
    >
      {el.symbol}
    </text>
  );

  // Charge
  if (options?.charge) {
    elements.push(
      <text
        key="charge"
        x={cx + size * 0.28}
        y={cy - size * 0.18}
        textAnchor="middle"
        fill="#ff8a65"
        fontSize={size * 0.22}
        fontWeight={700}
        fontFamily="monospace"
      >
        {options.charge}
      </text>
    );
  }

  // Render dots
  dots.forEach((dot, i) => {
    let dx = dot.x * dist;
    let dy = dot.y * dist;

    // For paired dots, offset perpendicular to cardinal direction
    if (dot.paired) {
      const isFirst = i < 4;
      if (dot.x === 0) {
        // vertical cardinal (top/bottom): offset left/right
        dx += isFirst ? -pairOffset : pairOffset;
      } else {
        // horizontal cardinal (left/right): offset up/down
        dy += isFirst ? -pairOffset : pairOffset;
      }
    }

    elements.push(
      <circle
        key={`dot-${i}`}
        cx={cx + dx}
        cy={cy + dy}
        r={r}
        fill={dotColor}
        style={{ filter: `drop-shadow(0 0 3px ${dotColor})` }}
      />
    );
  });

  return elements;
}

/* ── Ionic bond data ── */
const METALS = MAIN_GROUP_ELEMENTS.filter(e => ['Na','Mg','Al','K','Ca'].includes(e.symbol));
const NONMETALS_IONIC = MAIN_GROUP_ELEMENTS.filter(e => ['F','Cl','O','S','N'].includes(e.symbol));

function getIonicFormula(metal: ElementInfo, nonmetal: ElementInfo): string {
  const metalCharge = metal.valenceElectrons;
  const nonmetalCharge = 8 - nonmetal.valenceElectrons;
  // Find LCM
  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
  const lcm = (metalCharge * nonmetalCharge) / gcd(metalCharge, nonmetalCharge);
  const metalCount = lcm / metalCharge;
  const nonmetalCount = lcm / nonmetalCharge;

  const ms = metalCount > 1 ? `${metal.symbol}${subscript(metalCount)}` : metal.symbol;
  const ns = nonmetalCount > 1 ? `${nonmetal.symbol}${subscript(nonmetalCount)}` : nonmetal.symbol;
  return ms + ns;
}

function subscript(n: number): string {
  const subs = ['₀','₁','₂','₃','₄','₅','₆','₇','₈','₉'];
  return String(n).split('').map(d => subs[parseInt(d)]).join('');
}

function getIonicFormulaPlain(metal: ElementInfo, nonmetal: ElementInfo): { metalCount: number; nonmetalCount: number } {
  const metalCharge = metal.valenceElectrons;
  const nonmetalCharge = 8 - nonmetal.valenceElectrons;
  const gcd2 = (a: number, b: number): number => b === 0 ? a : gcd2(b, a % b);
  const lcm = (metalCharge * nonmetalCharge) / gcd2(metalCharge, nonmetalCharge);
  return { metalCount: lcm / metalCharge, nonmetalCount: lcm / nonmetalCharge };
}

/* ── Covalent bond data ── */
interface CovalentMolecule {
  name: string;
  atoms: { symbol: string; valence: number }[];
  bonds: { a1: number; a2: number; order: number }[];
  // lone pairs per atom
  lonePairs: number[];
}

const COVALENT_MOLECULES: CovalentMolecule[] = [
  { name: 'H-H', atoms: [{ symbol: 'H', valence: 1 }, { symbol: 'H', valence: 1 }], bonds: [{ a1: 0, a2: 1, order: 1 }], lonePairs: [0, 0] },
  { name: 'H-F', atoms: [{ symbol: 'H', valence: 1 }, { symbol: 'F', valence: 7 }], bonds: [{ a1: 0, a2: 1, order: 1 }], lonePairs: [0, 3] },
  { name: 'F-F', atoms: [{ symbol: 'F', valence: 7 }, { symbol: 'F', valence: 7 }], bonds: [{ a1: 0, a2: 1, order: 1 }], lonePairs: [3, 3] },
  { name: 'H-Cl', atoms: [{ symbol: 'H', valence: 1 }, { symbol: 'Cl', valence: 7 }], bonds: [{ a1: 0, a2: 1, order: 1 }], lonePairs: [0, 3] },
  { name: 'Cl-Cl', atoms: [{ symbol: 'Cl', valence: 7 }, { symbol: 'Cl', valence: 7 }], bonds: [{ a1: 0, a2: 1, order: 1 }], lonePairs: [3, 3] },
  { name: 'O=O', atoms: [{ symbol: 'O', valence: 6 }, { symbol: 'O', valence: 6 }], bonds: [{ a1: 0, a2: 1, order: 2 }], lonePairs: [2, 2] },
  { name: 'H-O-H', atoms: [{ symbol: 'H', valence: 1 }, { symbol: 'O', valence: 6 }, { symbol: 'H', valence: 1 }], bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 1, a2: 2, order: 1 }], lonePairs: [0, 2, 0] },
  { name: 'N\u2261N', atoms: [{ symbol: 'N', valence: 5 }, { symbol: 'N', valence: 5 }], bonds: [{ a1: 0, a2: 1, order: 3 }], lonePairs: [1, 1] },
  { name: 'O=C=O', atoms: [{ symbol: 'O', valence: 6 }, { symbol: 'C', valence: 4 }, { symbol: 'O', valence: 6 }], bonds: [{ a1: 0, a2: 1, order: 2 }, { a1: 1, a2: 2, order: 2 }], lonePairs: [2, 0, 2] },
  { name: 'H-C\u2261N', atoms: [{ symbol: 'H', valence: 1 }, { symbol: 'C', valence: 4 }, { symbol: 'N', valence: 5 }], bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 1, a2: 2, order: 3 }], lonePairs: [0, 0, 1] },
];

/* ── Styles ── */
const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 960,
  },
  heading: {
    color: '#00d4ff',
    fontSize: '1.5rem',
    marginBottom: 16,
  },
  tabs: {
    display: 'flex',
    gap: 6,
    marginBottom: 20,
  },
  tab: {
    background: '#101024',
    border: '1px solid #1c1c38',
    color: '#888',
    padding: '7px 16px',
    borderRadius: 6,
    fontSize: '0.82rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.12s',
  },
  tabActive: {
    color: '#00d4ff',
    borderColor: '#00d4ff',
    background: '#0a0a20',
  },
  panel: {
    background: '#101024',
    border: '1px solid #1c1c38',
    borderRadius: 10,
    padding: 20,
  },
  groupGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
    gap: 4,
    marginBottom: 20,
  },
  elBtn: {
    background: '#080814',
    border: '1px solid #222244',
    borderRadius: 6,
    color: '#ccc',
    padding: '8px 4px',
    fontSize: '0.85rem',
    fontWeight: 700,
    cursor: 'pointer',
    textAlign: 'center' as const,
    transition: 'all 0.12s',
  },
  elBtnActive: {
    borderColor: '#00d4ff',
    color: '#00d4ff',
    background: '#0a0a20',
    boxShadow: '0 0 8px rgba(0,229,255,0.2)',
  },
  infoRow: {
    display: 'flex',
    gap: 12,
    fontSize: '0.88rem',
    color: '#ccc',
    padding: '4px 0',
  },
  infoLabel: {
    color: '#667',
    fontWeight: 700,
    fontSize: '0.75rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
    minWidth: 140,
  },
  infoValue: {
    color: '#ccc',
    fontFamily: 'monospace',
  },
  selectRow: {
    display: 'flex',
    gap: 16,
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap' as const,
  },
  select: {
    background: '#080814',
    border: '1px solid #222244',
    borderRadius: 6,
    color: '#e0e0e0',
    padding: '8px 14px',
    fontSize: '0.9rem',
    outline: 'none',
    minWidth: 130,
  },
  label: {
    fontSize: '0.82rem',
    color: '#889',
    fontWeight: 600,
  },
  animBtn: {
    background: '#00d4ff',
    color: '#060610',
    border: 'none',
    borderRadius: 6,
    padding: '8px 20px',
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: '0.85rem',
    transition: 'all 0.15s',
  },
  formulaBox: {
    fontFamily: 'monospace',
    fontSize: '1.3rem',
    color: '#00d4ff',
    textAlign: 'center' as const,
    padding: 12,
    background: '#080814',
    borderRadius: 6,
    marginTop: 12,
    letterSpacing: 1,
  },
  metalBox: {
    background: 'rgba(255,80,80,0.08)',
    border: '1px solid rgba(255,80,80,0.25)',
    borderRadius: 10,
    padding: 10,
    textAlign: 'center' as const,
  },
  nonmetalBox: {
    background: 'rgba(80,140,255,0.08)',
    border: '1px solid rgba(80,140,255,0.25)',
    borderRadius: 10,
    padding: 10,
    textAlign: 'center' as const,
  },
  ionicLayout: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    marginTop: 16,
    flexWrap: 'wrap' as const,
  },
  arrow: {
    fontSize: '2rem',
    color: '#00d4ff',
  },
  covalentSvg: {
    display: 'block',
    margin: '0 auto',
  },
  legend: {
    display: 'flex',
    gap: 20,
    justifyContent: 'center',
    marginTop: 12,
    fontSize: '0.78rem',
    color: '#889',
  },
  legendDot: {
    display: 'inline-block',
    width: 10,
    height: 10,
    borderRadius: '50%',
    marginRight: 4,
    verticalAlign: 'middle',
  },
};

/* ── CSS keyframes as style element ── */
const keyframesCSS = `
@keyframes edot-fly {
  0% { transform: translate(var(--edot-sx), var(--edot-sy)); opacity: 1; }
  100% { transform: translate(var(--edot-ex), var(--edot-ey)); opacity: 1; }
}
@keyframes edot-glow {
  0%, 100% { filter: drop-shadow(0 0 4px #00e5ff); }
  50% { filter: drop-shadow(0 0 10px #00e5ff); }
}
`;

type SubTab = 'lewis' | 'ionic' | 'covalent';

export default function ElectronDotTool() {
  const [subTab, setSubTab] = useState<SubTab>('lewis');
  const [selectedEl, setSelectedEl] = useState<string>('C');

  // Ionic state
  const [metalSym, setMetalSym] = useState('Na');
  const [nonmetalSym, setNonmetalSym] = useState('Cl');
  const [ionicAnimating, setIonicAnimating] = useState(false);
  const [ionicPhase, setIonicPhase] = useState<'before' | 'transferring' | 'after'>('before');
  const ionicTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Covalent state
  const [covalentIdx, setCovalentIdx] = useState(0);

  useEffect(() => {
    return () => {
      if (ionicTimerRef.current) clearTimeout(ionicTimerRef.current);
    };
  }, []);

  const el = MAIN_GROUP_ELEMENTS.find(e => e.symbol === selectedEl) || MAIN_GROUP_ELEMENTS[0];
  const metal = METALS.find(e => e.symbol === metalSym) || METALS[0];
  const nonmetal = NONMETALS_IONIC.find(e => e.symbol === nonmetalSym) || NONMETALS_IONIC[0];

  function startIonicAnimation() {
    setIonicPhase('before');
    setIonicAnimating(true);
    // Short delay then transfer
    ionicTimerRef.current = setTimeout(() => {
      setIonicPhase('transferring');
      ionicTimerRef.current = setTimeout(() => {
        setIonicPhase('after');
        ionicTimerRef.current = setTimeout(() => {
          setIonicAnimating(false);
        }, 500);
      }, 1200);
    }, 400);
  }

  function resetIonic() {
    setIonicAnimating(false);
    setIonicPhase('before');
    if (ionicTimerRef.current) clearTimeout(ionicTimerRef.current);
  }

  // Group elements by group number for the mini periodic table
  const groups = [1, 2, 13, 14, 15, 16, 17, 18];

  /* ── Render: Lewis Dot Symbol Generator ── */
  function renderLewisTab() {
    return (
      <div>
        <div style={{ marginBottom: 14, fontSize: '0.82rem', color: '#889' }}>
          Select an element to see its Lewis dot symbol:
        </div>

        {/* Element grid grouped by group */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
          {groups.map(g => (
            <div key={g} style={{ minWidth: 60 }}>
              <div style={{ fontSize: '0.65rem', color: '#556', textAlign: 'center', marginBottom: 4, fontWeight: 700 }}>
                {g < 3 ? `Group ${g}` : `Group ${g}`}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {MAIN_GROUP_ELEMENTS.filter(e => e.group === g).map(e => (
                  <button
                    key={e.symbol}
                    onClick={() => setSelectedEl(e.symbol)}
                    style={{
                      ...styles.elBtn,
                      ...(selectedEl === e.symbol ? styles.elBtnActive : {}),
                    }}
                  >
                    {e.symbol}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Lewis dot display */}
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ background: '#080814', borderRadius: 10, border: '1px solid #1a1a30', padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width={160} height={160} viewBox="0 0 160 160">
              {renderLewisSymbol(el, 80, 80, 120)}
            </svg>
          </div>

          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Element</span>
              <span style={styles.infoValue}>{el.name} ({el.symbol})</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Group</span>
              <span style={styles.infoValue}>{el.group}</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Valence e-</span>
              <span style={{ ...styles.infoValue, color: '#00e5ff', fontWeight: 700 }}>{el.valenceElectrons}</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Bonds to Octet</span>
              <span style={styles.infoValue}>
                {el.symbol === 'He' ? '0 (duplet)' : el.group === 18 ? '0 (full octet)' : el.expectedBonds}
              </span>
            </div>
            {el.commonIons.length > 0 && (
              <div style={styles.infoRow}>
                <span style={styles.infoLabel}>Common Ions</span>
                <span style={styles.infoValue}>{el.commonIons.join(', ')}</span>
              </div>
            )}
            <div style={styles.infoRow}>
              <span style={styles.infoLabel}>Type</span>
              <span style={styles.infoValue}>{el.isMetal ? 'Metal' : (el.group === 18 ? 'Noble Gas' : 'Nonmetal')}</span>
            </div>

            {/* Dot rule explanation */}
            <div style={{ marginTop: 14, padding: 10, background: '#080814', borderRadius: 6, border: '1px solid #1a1a30', fontSize: '0.78rem', color: '#889', lineHeight: 1.6 }}>
              {el.valenceElectrons <= 4
                ? `${el.symbol} has ${el.valenceElectrons} unpaired valence electron${el.valenceElectrons > 1 ? 's' : ''}. Each dot is placed at a separate position (top, right, bottom, left) before pairing.`
                : el.valenceElectrons < 8
                  ? `${el.symbol} has ${el.valenceElectrons} valence electrons. The first 4 go to separate positions; electrons 5-${el.valenceElectrons} pair up with existing dots.`
                  : `${el.symbol} has a full octet (${el.valenceElectrons} electrons). All four positions have paired dots.`}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Render: Ionic Bond Visualizer ── */
  function renderIonicTab() {
    const { metalCount, nonmetalCount } = getIonicFormulaPlain(metal, nonmetal);
    const formulaStr = getIonicFormula(metal, nonmetal);
    const metalCharge = metal.valenceElectrons;
    const nonmetalNeeds = 8 - nonmetal.valenceElectrons;

    // For the SVG: show metalCount metals and nonmetalCount nonmetals
    const totalUnits = metalCount + nonmetalCount;
    const svgW = Math.max(400, totalUnits * 160 + 60);
    const svgH = 200;
    const unitW = (svgW - 40) / totalUnits;

    function renderIonicSVG() {
      const elems: JSX.Element[] = [];

      // Before / transferring: show original atoms with dots
      // After: show ions
      const showOriginal = ionicPhase === 'before' || ionicPhase === 'transferring';
      const showFinal = ionicPhase === 'after';

      // Position metals on left, nonmetals on right
      const metalPositions: { x: number; y: number }[] = [];
      const nonmetalPositions: { x: number; y: number }[] = [];

      for (let i = 0; i < metalCount; i++) {
        metalPositions.push({ x: 20 + unitW * i + unitW / 2, y: svgH / 2 });
      }
      for (let i = 0; i < nonmetalCount; i++) {
        nonmetalPositions.push({ x: 20 + unitW * (metalCount + i) + unitW / 2, y: svgH / 2 });
      }

      if (showOriginal && !showFinal) {
        // Draw metals with dots
        metalPositions.forEach((pos, idx) => {
          // Box around metal
          elems.push(
            <rect key={`mb-${idx}`} x={pos.x - 55} y={pos.y - 55} width={110} height={110} rx={8}
              fill="rgba(255,80,80,0.06)" stroke="rgba(255,80,80,0.2)" strokeWidth={1} />
          );
          elems.push(...renderLewisSymbol(metal, pos.x, pos.y, 80));
        });

        // Draw nonmetals with dots
        nonmetalPositions.forEach((pos, idx) => {
          elems.push(
            <rect key={`nb-${idx}`} x={pos.x - 55} y={pos.y - 55} width={110} height={110} rx={8}
              fill="rgba(80,140,255,0.06)" stroke="rgba(80,140,255,0.2)" strokeWidth={1} />
          );
          elems.push(...renderLewisSymbol(nonmetal, pos.x, pos.y, 80));
        });

        // If transferring, add animated dots flying from metals to nonmetals
        if (ionicPhase === 'transferring') {
          let dotIdx = 0;
          metalPositions.forEach((mPos) => {
            const metalDots = getDotPositions(metal.valenceElectrons);
            metalDots.forEach((dot) => {
              // Target: closest nonmetal
              const tgt = nonmetalPositions[dotIdx % nonmetalPositions.length];
              const sx = dot.x * 36;
              const sy = dot.y * 36;
              const ex = tgt.x - mPos.x;
              const ey = tgt.y - mPos.y;
              elems.push(
                <circle
                  key={`fly-${dotIdx}`}
                  cx={mPos.x}
                  cy={mPos.y}
                  r={4}
                  fill="#00e5ff"
                  style={{
                    ['--edot-sx' as string]: `${sx}px`,
                    ['--edot-sy' as string]: `${sy}px`,
                    ['--edot-ex' as string]: `${ex}px`,
                    ['--edot-ey' as string]: `${ey}px`,
                    animation: 'edot-fly 1s ease-in-out forwards',
                    filter: 'drop-shadow(0 0 6px #00e5ff)',
                  } as React.CSSProperties}
                />
              );
              dotIdx++;
            });
          });
        }
      }

      if (showFinal) {
        // Show cations (no dots, + charge)
        metalPositions.forEach((pos, idx) => {
          elems.push(
            <rect key={`mb-${idx}`} x={pos.x - 55} y={pos.y - 55} width={110} height={110} rx={8}
              fill="rgba(255,80,80,0.08)" stroke="rgba(255,80,80,0.3)" strokeWidth={1.5} />
          );
          const chargeStr = metalCharge === 1 ? '+' : `${metalCharge}+`;
          const cationEl = { ...metal };
          elems.push(...renderLewisSymbol(cationEl, pos.x, pos.y, 80, { charge: chargeStr, hideElectrons: true }));
          // Bracket notation
          elems.push(
            <text key={`bracket-m-${idx}`} x={pos.x} y={pos.y + 64} textAnchor="middle" fill="#ff8a65" fontSize={12} fontFamily="monospace">
              [{metal.symbol}]{superscriptCharge(metalCharge, '+')}
            </text>
          );
        });

        // Show anions (8 dots, - charge)
        nonmetalPositions.forEach((pos, idx) => {
          elems.push(
            <rect key={`nb-${idx}`} x={pos.x - 55} y={pos.y - 55} width={110} height={110} rx={8}
              fill="rgba(80,140,255,0.08)" stroke="rgba(80,140,255,0.3)" strokeWidth={1.5} />
          );
          const chargeStr = nonmetalNeeds === 1 ? '-' : `${nonmetalNeeds}-`;
          elems.push(...renderLewisSymbol(nonmetal, pos.x, pos.y, 80, { charge: chargeStr, showAllEight: true }));
          elems.push(
            <text key={`bracket-n-${idx}`} x={pos.x} y={pos.y + 64} textAnchor="middle" fill="#64b5f6" fontSize={12} fontFamily="monospace">
              [{nonmetal.symbol}]{superscriptCharge(nonmetalNeeds, '-')}
            </text>
          );
        });
      }

      return elems;
    }

    return (
      <div>
        <div style={{ marginBottom: 14, fontSize: '0.82rem', color: '#889' }}>
          Select a metal and nonmetal to visualize ionic bond formation via electron transfer:
        </div>

        <div style={styles.selectRow}>
          <span style={styles.label}>Metal:</span>
          <select style={styles.select} value={metalSym} onChange={e => { setMetalSym(e.target.value); resetIonic(); }}>
            {METALS.map(m => <option key={m.symbol} value={m.symbol}>{m.symbol} - {m.name}</option>)}
          </select>
          <span style={styles.label}>Nonmetal:</span>
          <select style={styles.select} value={nonmetalSym} onChange={e => { setNonmetalSym(e.target.value); resetIonic(); }}>
            {NONMETALS_IONIC.map(m => <option key={m.symbol} value={m.symbol}>{m.symbol} - {m.name}</option>)}
          </select>
          <button
            style={{ ...styles.animBtn, opacity: ionicAnimating ? 0.5 : 1 }}
            disabled={ionicAnimating}
            onClick={startIonicAnimation}
          >
            {ionicPhase === 'after' ? 'Replay' : 'Transfer e\u207B'}
          </button>
          {ionicPhase !== 'before' && (
            <button
              style={{ ...styles.animBtn, background: '#1a1a34', color: '#00d4ff', border: '1px solid #222244' }}
              onClick={resetIonic}
            >
              Reset
            </button>
          )}
        </div>

        <div style={{ background: '#080814', borderRadius: 10, border: '1px solid #1a1a30', padding: 16, overflowX: 'auto' }}>
          <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={styles.covalentSvg}>
            {renderIonicSVG()}
          </svg>
        </div>

        {/* Info about the ionic compound */}
        <div style={{ display: 'flex', gap: 20, marginTop: 14, flexWrap: 'wrap' }}>
          <div style={{ ...styles.infoRow, flex: 1 }}>
            <span style={styles.infoLabel}>Formula</span>
            <span style={{ ...styles.infoValue, fontSize: '1.2rem', color: '#00d4ff' }}>{formulaStr}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Metal loses</span>
            <span style={styles.infoValue}>{metalCharge} e{'\u207B'}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Nonmetal gains</span>
            <span style={styles.infoValue}>{nonmetalNeeds} e{'\u207B'}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Ratio</span>
            <span style={styles.infoValue}>{metalCount}:{nonmetalCount}</span>
          </div>
        </div>

        <div style={{ marginTop: 14, padding: 10, background: '#080814', borderRadius: 6, border: '1px solid #1a1a30', fontSize: '0.78rem', color: '#889', lineHeight: 1.6 }}>
          {metal.symbol} has {metalCharge} valence electron{metalCharge > 1 ? 's' : ''} and loses {metalCharge > 1 ? 'them' : 'it'} to form {metal.symbol}<sup>{metalCharge > 1 ? metalCharge : ''}+</sup>.{' '}
          {nonmetal.symbol} has {nonmetal.valenceElectrons} valence electrons and gains {nonmetalNeeds} to complete its octet, forming {nonmetal.symbol}<sup>{nonmetalNeeds > 1 ? nonmetalNeeds : ''}-</sup>.{' '}
          {metalCount > 1 || nonmetalCount > 1
            ? `A ratio of ${metalCount}:${nonmetalCount} is needed to balance charges, giving ${formulaStr}.`
            : `The charges balance in a 1:1 ratio, giving ${formulaStr}.`}
        </div>
      </div>
    );
  }

  /* ── Render: Covalent Bond Visualizer ── */
  function renderCovalentTab() {
    const mol = COVALENT_MOLECULES[covalentIdx];

    // Layout atoms horizontally
    const atomSpacing = 130;
    const svgW = mol.atoms.length * atomSpacing + 80;
    const svgH = 180;
    const atomY = svgH / 2;

    const atomPositions = mol.atoms.map((_, i) => ({
      x: 40 + atomSpacing / 2 + i * atomSpacing,
      y: atomY,
    }));

    function renderCovalentSVG() {
      const elems: JSX.Element[] = [];

      // Draw bonds (shared electrons between atoms)
      mol.bonds.forEach((bond, bi) => {
        const p1 = atomPositions[bond.a1];
        const p2 = atomPositions[bond.a2];
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.sqrt(dx * dx + dy * dy);
        const nx = -dy / len; // normal
        const ny = dx / len;

        // Draw bond line(s)
        for (let o = 0; o < bond.order; o++) {
          const offset = (o - (bond.order - 1) / 2) * 6;
          elems.push(
            <line
              key={`bond-${bi}-${o}`}
              x1={p1.x + 25 * dx / len + nx * offset}
              y1={p1.y + 25 * dy / len + ny * offset}
              x2={p2.x - 25 * dx / len + nx * offset}
              y2={p2.y - 25 * dy / len + ny * offset}
              stroke="rgba(0,229,255,0.3)"
              strokeWidth={2}
            />
          );
        }

        // Shared electron pairs (cyan)
        for (let o = 0; o < bond.order; o++) {
          const offset = (o - (bond.order - 1) / 2) * 14;
          // Two dots per shared pair
          const dotDist = 8;
          elems.push(
            <circle
              key={`se-${bi}-${o}-a`}
              cx={mx - dotDist * dx / len + nx * offset}
              cy={my - dotDist * dy / len + ny * offset}
              r={3.5}
              fill="#00e5ff"
              style={{ filter: 'drop-shadow(0 0 4px #00e5ff)' }}
            />
          );
          elems.push(
            <circle
              key={`se-${bi}-${o}-b`}
              cx={mx + dotDist * dx / len + nx * offset}
              cy={my + dotDist * dy / len + ny * offset}
              r={3.5}
              fill="#00e5ff"
              style={{ filter: 'drop-shadow(0 0 4px #00e5ff)' }}
            />
          );
        }
      });

      // Draw atoms and lone pairs
      mol.atoms.forEach((atom, ai) => {
        const pos = atomPositions[ai];
        const lp = mol.lonePairs[ai];

        // Element symbol
        elems.push(
          <text
            key={`at-${ai}`}
            x={pos.x}
            y={pos.y + 6}
            textAnchor="middle"
            fill="#fff"
            fontSize={22}
            fontWeight={700}
            fontFamily="monospace"
          >
            {atom.symbol}
          </text>
        );

        // Lone pairs: position them away from bonds
        // Determine which directions are used by bonds
        const bondDirs: number[] = [];
        mol.bonds.forEach(b => {
          if (b.a1 === ai) {
            const dx = atomPositions[b.a2].x - pos.x;
            bondDirs.push(Math.atan2(0, dx > 0 ? 1 : -1)); // simplified: left or right
          }
          if (b.a2 === ai) {
            const dx = atomPositions[b.a1].x - pos.x;
            bondDirs.push(Math.atan2(0, dx > 0 ? 1 : -1));
          }
        });

        // Available lone pair positions: top, bottom, and whichever of left/right is free
        const lpAngles: number[] = [];
        // Check which sides have bonds
        const hasRight = bondDirs.some(a => Math.abs(a) < 0.1);
        const hasLeft = bondDirs.some(a => Math.abs(a - Math.PI) < 0.1 || Math.abs(a + Math.PI) < 0.1);

        // Always available: top, bottom
        lpAngles.push(-Math.PI / 2); // top
        lpAngles.push(Math.PI / 2);  // bottom
        if (!hasLeft) lpAngles.push(Math.PI); // left
        if (!hasRight) lpAngles.push(0); // right

        const dist = 32;
        const pairGap = 7;

        for (let li = 0; li < lp && li < lpAngles.length; li++) {
          const angle = lpAngles[li];
          const bx = pos.x + Math.cos(angle) * dist;
          const by = pos.y + Math.sin(angle) * dist;
          // Perpendicular for pair offset
          const px = -Math.sin(angle) * pairGap;
          const py = Math.cos(angle) * pairGap;

          elems.push(
            <circle
              key={`lp-${ai}-${li}-a`}
              cx={bx - px}
              cy={by - py}
              r={3}
              fill="#aaa"
              opacity={0.7}
            />
          );
          elems.push(
            <circle
              key={`lp-${ai}-${li}-b`}
              cx={bx + px}
              cy={by + py}
              r={3}
              fill="#aaa"
              opacity={0.7}
            />
          );
        }
      });

      return elems;
    }

    // Bond description
    const bondDesc = mol.bonds.map(b => {
      const orderStr = b.order === 1 ? 'Single' : b.order === 2 ? 'Double' : 'Triple';
      return `${mol.atoms[b.a1].symbol}-${mol.atoms[b.a2].symbol}: ${orderStr} bond (${b.order} shared pair${b.order > 1 ? 's' : ''})`;
    }).join('; ');

    return (
      <div>
        <div style={{ marginBottom: 14, fontSize: '0.82rem', color: '#889' }}>
          Select a molecule to visualize covalent bonding with shared and lone pairs:
        </div>

        <div style={styles.selectRow}>
          <span style={styles.label}>Molecule:</span>
          <select style={styles.select} value={covalentIdx} onChange={e => setCovalentIdx(Number(e.target.value))}>
            {COVALENT_MOLECULES.map((m, i) => (
              <option key={i} value={i}>{m.name}</option>
            ))}
          </select>
        </div>

        <div style={{ background: '#080814', borderRadius: 10, border: '1px solid #1a1a30', padding: 16, overflowX: 'auto' }}>
          <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={styles.covalentSvg}>
            {renderCovalentSVG()}
          </svg>
        </div>

        {/* Legend */}
        <div style={styles.legend}>
          <span>
            <span style={{ ...styles.legendDot, background: '#00e5ff', boxShadow: '0 0 4px #00e5ff' }} />
            Shared (bonding) electrons
          </span>
          <span>
            <span style={{ ...styles.legendDot, background: '#aaa' }} />
            Lone pair electrons
          </span>
        </div>

        {/* Bond info */}
        <div style={{ marginTop: 14, padding: 10, background: '#080814', borderRadius: 6, border: '1px solid #1a1a30', fontSize: '0.78rem', color: '#889', lineHeight: 1.6 }}>
          <strong style={{ color: '#ccc' }}>{mol.name}</strong>: {bondDesc}.
          {mol.lonePairs.some(lp => lp > 0) && (
            <span>
              {' '}Lone pairs: {mol.atoms.map((a, i) => mol.lonePairs[i] > 0 ? `${a.symbol} has ${mol.lonePairs[i]}` : null).filter(Boolean).join(', ')}.
            </span>
          )}
        </div>
      </div>
    );
  }

  const subTabs: { id: SubTab; label: string }[] = [
    { id: 'lewis', label: 'Lewis Dot Symbols' },
    { id: 'ionic', label: 'Ionic Bonds' },
    { id: 'covalent', label: 'Covalent Bonds' },
  ];

  return (
    <div style={styles.container}>
      <style>{keyframesCSS}</style>
      <h2 style={styles.heading}>Electron Dot / Valence Notation</h2>

      <div style={styles.tabs}>
        {subTabs.map(t => (
          <button
            key={t.id}
            style={{ ...styles.tab, ...(subTab === t.id ? styles.tabActive : {}) }}
            onClick={() => setSubTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={styles.panel}>
        {subTab === 'lewis' && renderLewisTab()}
        {subTab === 'ionic' && renderIonicTab()}
        {subTab === 'covalent' && renderCovalentTab()}
      </div>
    </div>
  );
}

/* ── Helpers ── */
function superscriptCharge(n: number, sign: string): string {
  const supers: Record<string, string> = { '0': '\u2070', '1': '\u00B9', '2': '\u00B2', '3': '\u00B3', '4': '\u2074', '5': '\u2075', '6': '\u2076', '7': '\u2077', '8': '\u2078', '9': '\u2079', '+': '\u207A', '-': '\u207B' };
  if (n === 1) return supers[sign];
  return String(n).split('').map(c => supers[c] || c).join('') + supers[sign];
}
