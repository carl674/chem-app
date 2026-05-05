import { useState, useRef, useCallback, useEffect } from 'react';

/* ── Types ── */
interface Atom {
  id: string;
  symbol: string;
  x: number;
  y: number;
  valenceElectrons: number;
  lonePairs: number;
}
interface Bond {
  id: string;
  atom1Id: string;
  atom2Id: string;
  order: 1 | 2 | 3;
}

type Tool = 'atom' | 'single' | 'double' | 'triple' | 'lonepair' | 'select' | 'delete';

/* ── Constants ── */
const ELEMENT_DATA: { symbol: string; valence: number; color: string }[] = [
  { symbol: 'C', valence: 4, color: '#6e6e6e' },
  { symbol: 'H', valence: 1, color: '#f0f0f0' },
  { symbol: 'N', valence: 5, color: '#3050f8' },
  { symbol: 'O', valence: 6, color: '#ff2010' },
  { symbol: 'F', valence: 7, color: '#90e050' },
  { symbol: 'Cl', valence: 7, color: '#1ff01f' },
  { symbol: 'Br', valence: 7, color: '#a62929' },
  { symbol: 'S', valence: 6, color: '#c8c800' },
  { symbol: 'P', valence: 5, color: '#ff8000' },
  { symbol: 'I', valence: 7, color: '#940094' },
];

const ATOM_RADIUS = 20;

function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

/* ── Templates ── */
interface Template { name: string; atoms: Omit<Atom, 'id'>[]; bonds: { a1: number; a2: number; order: 1 | 2 | 3 }[] }

function el(symbol: string): { valenceElectrons: number; lonePairs: number } {
  const d = ELEMENT_DATA.find(e => e.symbol === symbol);
  return { valenceElectrons: d?.valence ?? 4, lonePairs: 0 };
}

const TEMPLATES: Template[] = [
  {
    name: 'H\u2082O',
    atoms: [
      { symbol: 'O', x: 300, y: 200, ...el('O'), lonePairs: 2 },
      { symbol: 'H', x: 230, y: 250, ...el('H') },
      { symbol: 'H', x: 370, y: 250, ...el('H') },
    ],
    bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 0, a2: 2, order: 1 }],
  },
  {
    name: 'CO\u2082',
    atoms: [
      { symbol: 'C', x: 300, y: 200, ...el('C') },
      { symbol: 'O', x: 200, y: 200, ...el('O'), lonePairs: 2 },
      { symbol: 'O', x: 400, y: 200, ...el('O'), lonePairs: 2 },
    ],
    bonds: [{ a1: 0, a2: 1, order: 2 }, { a1: 0, a2: 2, order: 2 }],
  },
  {
    name: 'NH\u2083',
    atoms: [
      { symbol: 'N', x: 300, y: 200, ...el('N'), lonePairs: 1 },
      { symbol: 'H', x: 230, y: 270, ...el('H') },
      { symbol: 'H', x: 300, y: 290, ...el('H') },
      { symbol: 'H', x: 370, y: 270, ...el('H') },
    ],
    bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 0, a2: 2, order: 1 }, { a1: 0, a2: 3, order: 1 }],
  },
  {
    name: 'CH\u2084',
    atoms: [
      { symbol: 'C', x: 300, y: 220, ...el('C') },
      { symbol: 'H', x: 300, y: 140, ...el('H') },
      { symbol: 'H', x: 380, y: 260, ...el('H') },
      { symbol: 'H', x: 300, y: 300, ...el('H') },
      { symbol: 'H', x: 220, y: 260, ...el('H') },
    ],
    bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 0, a2: 2, order: 1 }, { a1: 0, a2: 3, order: 1 }, { a1: 0, a2: 4, order: 1 }],
  },
  {
    name: 'HCN',
    atoms: [
      { symbol: 'H', x: 200, y: 200, ...el('H') },
      { symbol: 'C', x: 300, y: 200, ...el('C') },
      { symbol: 'N', x: 400, y: 200, ...el('N'), lonePairs: 1 },
    ],
    bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 1, a2: 2, order: 3 }],
  },
  {
    name: 'O\u2083',
    atoms: [
      { symbol: 'O', x: 200, y: 200, ...el('O'), lonePairs: 1 },
      { symbol: 'O', x: 300, y: 200, ...el('O'), lonePairs: 1 },
      { symbol: 'O', x: 400, y: 200, ...el('O'), lonePairs: 2 },
    ],
    bonds: [{ a1: 0, a2: 1, order: 2 }, { a1: 1, a2: 2, order: 1 }],
  },
  {
    name: 'SO\u2082',
    atoms: [
      { symbol: 'S', x: 300, y: 200, ...el('S'), lonePairs: 1 },
      { symbol: 'O', x: 200, y: 200, ...el('O'), lonePairs: 2 },
      { symbol: 'O', x: 400, y: 200, ...el('O'), lonePairs: 2 },
    ],
    bonds: [{ a1: 0, a2: 1, order: 2 }, { a1: 0, a2: 2, order: 1 }],
  },
  {
    name: 'NO\u2082',
    atoms: [
      { symbol: 'N', x: 300, y: 200, ...el('N'), lonePairs: 1 },
      { symbol: 'O', x: 200, y: 250, ...el('O'), lonePairs: 2 },
      { symbol: 'O', x: 400, y: 250, ...el('O'), lonePairs: 2 },
    ],
    bonds: [{ a1: 0, a2: 1, order: 2 }, { a1: 0, a2: 2, order: 1 }],
  },
  {
    name: 'BF\u2083',
    atoms: [
      { symbol: 'B' as string, x: 300, y: 220, valenceElectrons: 3, lonePairs: 0 },
      { symbol: 'F', x: 300, y: 140, ...el('F'), lonePairs: 3 },
      { symbol: 'F', x: 370, y: 270, ...el('F'), lonePairs: 3 },
      { symbol: 'F', x: 230, y: 270, ...el('F'), lonePairs: 3 },
    ],
    bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 0, a2: 2, order: 1 }, { a1: 0, a2: 3, order: 1 }],
  },
  {
    name: 'PCl\u2085',
    atoms: [
      { symbol: 'P', x: 300, y: 220, ...el('P') },
      { symbol: 'Cl', x: 300, y: 130, ...el('Cl'), lonePairs: 3 },
      { symbol: 'Cl', x: 395, y: 185, ...el('Cl'), lonePairs: 3 },
      { symbol: 'Cl', x: 365, y: 290, ...el('Cl'), lonePairs: 3 },
      { symbol: 'Cl', x: 235, y: 290, ...el('Cl'), lonePairs: 3 },
      { symbol: 'Cl', x: 205, y: 185, ...el('Cl'), lonePairs: 3 },
    ],
    bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 0, a2: 2, order: 1 }, { a1: 0, a2: 3, order: 1 }, { a1: 0, a2: 4, order: 1 }, { a1: 0, a2: 5, order: 1 }],
  },
  {
    name: 'SF\u2086',
    atoms: [
      { symbol: 'S', x: 300, y: 220, ...el('S') },
      { symbol: 'F', x: 300, y: 130, ...el('F'), lonePairs: 3 },
      { symbol: 'F', x: 390, y: 220, ...el('F'), lonePairs: 3 },
      { symbol: 'F', x: 300, y: 310, ...el('F'), lonePairs: 3 },
      { symbol: 'F', x: 210, y: 220, ...el('F'), lonePairs: 3 },
      { symbol: 'F', x: 370, y: 150, ...el('F'), lonePairs: 3 },
      { symbol: 'F', x: 230, y: 290, ...el('F'), lonePairs: 3 },
    ],
    bonds: [{ a1: 0, a2: 1, order: 1 }, { a1: 0, a2: 2, order: 1 }, { a1: 0, a2: 3, order: 1 }, { a1: 0, a2: 4, order: 1 }, { a1: 0, a2: 5, order: 1 }, { a1: 0, a2: 6, order: 1 }],
  },
];

/* ── Validation helpers ── */
function getBondingElectrons(atomId: string, bonds: Bond[]): number {
  let total = 0;
  for (const b of bonds) {
    if (b.atom1Id === atomId || b.atom2Id === atomId) total += b.order * 2;
  }
  return total;
}

function formalCharge(atom: Atom, bonds: Bond[]): number {
  const bondingE = getBondingElectrons(atom.id, bonds);
  return atom.valenceElectrons - atom.lonePairs * 2 - bondingE / 2;
}

function octetCheck(atom: Atom, bonds: Bond[]): { needed: number; has: number; ok: boolean } {
  const needed = atom.symbol === 'H' ? 2 : 8;
  const bondingE = getBondingElectrons(atom.id, bonds);
  const has = bondingE + atom.lonePairs * 2;
  // Exceptions: B can have 6, expanded octet for P, S, etc
  const expandedOk = ['P', 'S', 'Cl', 'Br', 'I'].includes(atom.symbol) && has >= needed;
  const boronOk = atom.symbol === 'B' && has === 6;
  return { needed, has, ok: has === needed || expandedOk || boronOk };
}

/* ── Component ── */
export default function LewisDrawer() {
  const [atoms, setAtoms] = useState<Atom[]>([]);
  const [bonds, setBonds] = useState<Bond[]>([]);
  const [selectedTool, setSelectedTool] = useState<Tool>('select');
  const [selectedAtomType, setSelectedAtomType] = useState('C');
  const [selectedAtomId, setSelectedAtomId] = useState<string | null>(null);
  const [bondFirstAtom, setBondFirstAtom] = useState<string | null>(null);
  const [dragAtomId, setDragAtomId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  /* Keyboard delete */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedAtomId) {
        setAtoms(prev => prev.filter(a => a.id !== selectedAtomId));
        setBonds(prev => prev.filter(b => b.atom1Id !== selectedAtomId && b.atom2Id !== selectedAtomId));
        setSelectedAtomId(null);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedAtomId]);

  /* SVG coordinate helper */
  const svgPoint = useCallback((e: React.MouseEvent): { x: number; y: number } => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }, []);

  /* Canvas click */
  const onCanvasClick = useCallback((e: React.MouseEvent) => {
    if (dragAtomId) return; // was dragging
    if (selectedTool !== 'atom') return;
    const pt = svgPoint(e);
    // make sure we didn't click on an existing atom
    const hit = atoms.find(a => Math.hypot(a.x - pt.x, a.y - pt.y) < ATOM_RADIUS);
    if (hit) return;
    const ed = ELEMENT_DATA.find(d => d.symbol === selectedAtomType);
    setAtoms(prev => [...prev, { id: uid(), symbol: selectedAtomType, x: pt.x, y: pt.y, valenceElectrons: ed?.valence ?? 4, lonePairs: 0 }]);
  }, [selectedTool, selectedAtomType, atoms, svgPoint, dragAtomId]);

  /* Atom click */
  const onAtomClick = useCallback((atomId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedTool === 'select') {
      setSelectedAtomId(prev => prev === atomId ? null : atomId);
      return;
    }
    if (selectedTool === 'delete') {
      setAtoms(prev => prev.filter(a => a.id !== atomId));
      setBonds(prev => prev.filter(b => b.atom1Id !== atomId && b.atom2Id !== atomId));
      return;
    }
    if (selectedTool === 'lonepair') {
      setAtoms(prev => prev.map(a => a.id === atomId ? { ...a, lonePairs: a.lonePairs + 1 } : a));
      return;
    }
    // Bond tools
    if (selectedTool === 'single' || selectedTool === 'double' || selectedTool === 'triple') {
      if (!bondFirstAtom) {
        setBondFirstAtom(atomId);
        return;
      }
      if (bondFirstAtom === atomId) { setBondFirstAtom(null); return; }
      const order: 1 | 2 | 3 = selectedTool === 'single' ? 1 : selectedTool === 'double' ? 2 : 3;
      // Check if bond already exists
      const existing = bonds.find(b =>
        (b.atom1Id === bondFirstAtom && b.atom2Id === atomId) ||
        (b.atom1Id === atomId && b.atom2Id === bondFirstAtom)
      );
      if (existing) {
        setBonds(prev => prev.map(b => b.id === existing.id ? { ...b, order } : b));
      } else {
        setBonds(prev => [...prev, { id: uid(), atom1Id: bondFirstAtom, atom2Id: atomId, order }]);
      }
      setBondFirstAtom(null);
    }
  }, [selectedTool, bondFirstAtom, bonds]);

  /* Drag */
  const onAtomMouseDown = useCallback((atomId: string, e: React.MouseEvent) => {
    if (selectedTool !== 'select') return;
    e.preventDefault();
    setDragAtomId(atomId);
  }, [selectedTool]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragAtomId) return;
    const pt = svgPoint(e);
    setAtoms(prev => prev.map(a => a.id === dragAtomId ? { ...a, x: pt.x, y: pt.y } : a));
  }, [dragAtomId, svgPoint]);

  const onMouseUp = useCallback(() => {
    setDragAtomId(null);
  }, []);

  /* Clear */
  const clearAll = () => { setAtoms([]); setBonds([]); setSelectedAtomId(null); setBondFirstAtom(null); };

  /* Load template */
  const loadTemplate = (t: Template) => {
    const ids: string[] = [];
    const newAtoms: Atom[] = t.atoms.map(a => {
      const id = uid();
      ids.push(id);
      return { ...a, id };
    });
    const newBonds: Bond[] = t.bonds.map(b => ({
      id: uid(),
      atom1Id: ids[b.a1],
      atom2Id: ids[b.a2],
      order: b.order,
    }));
    setAtoms(newAtoms);
    setBonds(newBonds);
    setSelectedAtomId(null);
    setBondFirstAtom(null);
  };

  /* ── Validation ── */
  const totalValence = atoms.reduce((s, a) => s + a.valenceElectrons, 0);
  const usedElectrons = bonds.reduce((s, b) => s + b.order * 2, 0) + atoms.reduce((s, a) => s + a.lonePairs * 2, 0);

  const atomChecks = atoms.map(a => {
    const fc = formalCharge(a, bonds);
    const oct = octetCheck(a, bonds);
    return { atom: a, formalCharge: fc, ...oct };
  });

  const allValid = atoms.length > 0 &&
    totalValence === usedElectrons &&
    atomChecks.every(c => c.ok);

  /* ── Render helpers ── */
  const colorFor = (symbol: string): string => {
    return ELEMENT_DATA.find(e => e.symbol === symbol)?.color ?? '#888';
  };

  const renderBond = (bond: Bond) => {
    const a1 = atoms.find(a => a.id === bond.atom1Id);
    const a2 = atoms.find(a => a.id === bond.atom2Id);
    if (!a1 || !a2) return null;
    const dx = a2.x - a1.x;
    const dy = a2.y - a1.y;
    const len = Math.hypot(dx, dy) || 1;
    // perpendicular
    const px = -dy / len;
    const py = dx / len;
    // shorten lines to not overlap atom circles
    const shorten = ATOM_RADIUS;
    const ratio = shorten / len;
    const sx = a1.x + dx * ratio;
    const sy = a1.y + dy * ratio;
    const ex = a2.x - dx * ratio;
    const ey = a2.y - dy * ratio;

    const lines: React.ReactNode[] = [];
    const offsets = bond.order === 1 ? [0] : bond.order === 2 ? [-4, 4] : [-5, 0, 5];
    offsets.forEach((off, i) => {
      lines.push(
        <line
          key={`${bond.id}-${i}`}
          x1={sx + px * off} y1={sy + py * off}
          x2={ex + px * off} y2={ey + py * off}
          stroke="#e0e0e0" strokeWidth={2} strokeLinecap="round"
        />
      );
    });
    return <g key={bond.id}>{lines}</g>;
  };

  const renderLonePairs = (atom: Atom) => {
    if (atom.lonePairs === 0) return null;
    // Find angles occupied by bonds
    const bondAngles: number[] = [];
    for (const b of bonds) {
      let other: Atom | undefined;
      if (b.atom1Id === atom.id) other = atoms.find(a => a.id === b.atom2Id);
      if (b.atom2Id === atom.id) other = atoms.find(a => a.id === b.atom1Id);
      if (other) bondAngles.push(Math.atan2(other.y - atom.y, other.x - atom.x));
    }
    // Place lone pairs away from bonds
    const pairNodes: React.ReactNode[] = [];
    const totalSlots = atom.lonePairs + bondAngles.length;
    // find best starting angle
    let baseAngle = 0;
    if (bondAngles.length > 0) {
      // average bond direction, place lone pairs opposite
      const avgX = bondAngles.reduce((s, a) => s + Math.cos(a), 0);
      const avgY = bondAngles.reduce((s, a) => s + Math.sin(a), 0);
      baseAngle = Math.atan2(avgY, avgX) + Math.PI;
    }
    const spacing = (2 * Math.PI) / Math.max(totalSlots, 4);
    for (let i = 0; i < atom.lonePairs; i++) {
      const angle = baseAngle + spacing * i - spacing * (atom.lonePairs - 1) / 2;
      const dist = ATOM_RADIUS + 10;
      const cx = atom.x + Math.cos(angle) * dist;
      const cy = atom.y + Math.sin(angle) * dist;
      const perp = angle + Math.PI / 2;
      const dotOff = 3;
      pairNodes.push(
        <g key={`lp-${atom.id}-${i}`}>
          <circle cx={cx + Math.cos(perp) * dotOff} cy={cy + Math.sin(perp) * dotOff} r={2.5} fill="#00e5ff" />
          <circle cx={cx - Math.cos(perp) * dotOff} cy={cy - Math.sin(perp) * dotOff} r={2.5} fill="#00e5ff" />
        </g>
      );
    }
    return <>{pairNodes}</>;
  };

  const renderFormalCharge = (atom: Atom) => {
    const fc = formalCharge(atom, bonds);
    if (fc === 0) return null;
    const label = fc > 0 ? (fc === 1 ? '+' : `${fc}+`) : (fc === -1 ? '\u2013' : `${Math.abs(fc)}\u2013`);
    return (
      <text
        x={atom.x + ATOM_RADIUS * 0.7}
        y={atom.y - ATOM_RADIUS * 0.7}
        fill={fc > 0 ? '#ff6b6b' : '#6bafff'}
        fontSize={11}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{ userSelect: 'none' }}
      >
        {label}
      </text>
    );
  };

  const toolBtns: { id: Tool; label: string }[] = [
    { id: 'select', label: 'Select' },
    { id: 'atom', label: 'Place Atom' },
    { id: 'single', label: 'Single Bond' },
    { id: 'double', label: 'Double Bond' },
    { id: 'triple', label: 'Triple Bond' },
    { id: 'lonepair', label: 'Lone Pair' },
    { id: 'delete', label: 'Delete' },
  ];

  return (
    <div style={{ display: 'flex', gap: 16, minHeight: 500 }}>
      {/* Left sidebar */}
      <div style={{ width: 180, display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0 }}>
        {/* Tools */}
        <div style={{ background: '#101024', border: '1px solid #1c1c38', borderRadius: 10, padding: 12 }}>
          <div style={{ fontSize: '0.72rem', color: '#667', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 700, marginBottom: 8 }}>Tools</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {toolBtns.map(tb => (
              <button
                key={tb.id}
                onClick={() => { setSelectedTool(tb.id); setBondFirstAtom(null); }}
                style={{
                  background: selectedTool === tb.id ? '#0a0a20' : '#080814',
                  border: `1px solid ${selectedTool === tb.id ? '#00d4ff' : '#222244'}`,
                  color: selectedTool === tb.id ? '#00d4ff' : '#888',
                  borderRadius: 6, padding: '6px 10px', fontSize: '0.8rem', fontWeight: 600,
                  cursor: 'pointer', textAlign: 'left',
                }}
              >
                {tb.label}
              </button>
            ))}
          </div>
        </div>

        {/* Atom palette */}
        <div style={{ background: '#101024', border: '1px solid #1c1c38', borderRadius: 10, padding: 12 }}>
          <div style={{ fontSize: '0.72rem', color: '#667', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 700, marginBottom: 8 }}>Atom Palette</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
            {ELEMENT_DATA.map(ed => (
              <button
                key={ed.symbol}
                onClick={() => { setSelectedAtomType(ed.symbol); setSelectedTool('atom'); }}
                style={{
                  background: selectedAtomType === ed.symbol && selectedTool === 'atom' ? '#0a0a20' : '#080814',
                  border: `1px solid ${selectedAtomType === ed.symbol && selectedTool === 'atom' ? '#00d4ff' : '#222244'}`,
                  color: '#e0e0e0', borderRadius: 6, padding: '6px 4px', cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: ed.color }}>{ed.symbol}</span>
                <span style={{ fontSize: '0.6rem', color: '#667' }}>{ed.valence}e\u207b</span>
              </button>
            ))}
          </div>
        </div>

        {/* Templates */}
        <div style={{ background: '#101024', border: '1px solid #1c1c38', borderRadius: 10, padding: 12 }}>
          <div style={{ fontSize: '0.72rem', color: '#667', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 700, marginBottom: 8 }}>Templates</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {TEMPLATES.map(t => (
              <button
                key={t.name}
                onClick={() => loadTemplate(t)}
                style={{
                  background: '#080814', border: '1px solid #222244', color: '#ccc',
                  borderRadius: 4, padding: '4px 8px', fontSize: '0.75rem', cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={clearAll}
          style={{
            background: '#1a0a0a', border: '1px solid #3a1a1a', color: '#ff6b6b',
            borderRadius: 6, padding: '8px 10px', fontWeight: 700, cursor: 'pointer', fontSize: '0.82rem',
          }}
        >
          Clear All
        </button>
      </div>

      {/* Canvas */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ flex: 1, background: '#080814', border: '1px solid #1c1c38', borderRadius: 10, overflow: 'hidden', position: 'relative', minHeight: 400 }}>
          {bondFirstAtom && (
            <div style={{ position: 'absolute', top: 8, left: 8, fontSize: '0.75rem', color: '#00d4ff', zIndex: 2, background: '#080814cc', padding: '3px 8px', borderRadius: 4 }}>
              Click second atom to create bond...
            </div>
          )}
          <svg
            ref={svgRef}
            width="100%" height="100%"
            style={{ display: 'block', cursor: selectedTool === 'atom' ? 'crosshair' : selectedTool === 'delete' ? 'not-allowed' : dragAtomId ? 'grabbing' : 'default' }}
            onClick={onCanvasClick}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
          >
            {/* Bonds */}
            {bonds.map(b => renderBond(b))}
            {/* Lone pairs */}
            {atoms.map(a => <g key={`lp-g-${a.id}`}>{renderLonePairs(a)}</g>)}
            {/* Atoms */}
            {atoms.map(a => {
              const isSelected = selectedAtomId === a.id;
              const isBondFirst = bondFirstAtom === a.id;
              return (
                <g key={a.id}
                  onClick={(e) => onAtomClick(a.id, e)}
                  onMouseDown={(e) => onAtomMouseDown(a.id, e)}
                  style={{ cursor: selectedTool === 'select' ? 'grab' : 'pointer' }}
                >
                  <circle
                    cx={a.x} cy={a.y} r={ATOM_RADIUS}
                    fill={colorFor(a.symbol)}
                    fillOpacity={0.3}
                    stroke={isSelected ? '#00d4ff' : isBondFirst ? '#ffcc00' : colorFor(a.symbol)}
                    strokeWidth={isSelected || isBondFirst ? 2.5 : 1.5}
                  />
                  <text
                    x={a.x} y={a.y}
                    fill="#e0e0e0"
                    fontSize={14} fontWeight={700}
                    textAnchor="middle" dominantBaseline="central"
                    style={{ userSelect: 'none', pointerEvents: 'none' }}
                  >
                    {a.symbol}
                  </text>
                  {renderFormalCharge(a)}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Validation Panel */}
        <div style={{ background: '#101024', border: '1px solid #1c1c38', borderRadius: 10, padding: 14 }}>
          <div style={{ fontSize: '0.72rem', color: '#667', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 700, marginBottom: 8 }}>Validation</div>
          {atoms.length === 0 ? (
            <div style={{ color: '#445', fontSize: '0.85rem' }}>Place atoms on the canvas to begin</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {/* Electron count */}
              <div style={{ display: 'flex', gap: 16, fontSize: '0.82rem' }}>
                <span style={{ color: '#aab' }}>Total valence e\u207b: <strong style={{ color: '#00d4ff' }}>{totalValence}</strong></span>
                <span style={{ color: '#aab' }}>Used e\u207b: <strong style={{ color: totalValence === usedElectrons ? '#4caf50' : '#ff6b6b' }}>{usedElectrons}</strong></span>
                {totalValence !== usedElectrons && (
                  <span style={{ color: '#ff6b6b', fontSize: '0.78rem' }}>
                    ({totalValence - usedElectrons > 0 ? `${totalValence - usedElectrons} unassigned` : `${usedElectrons - totalValence} over-assigned`})
                  </span>
                )}
              </div>
              {/* Per-atom checks */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {atomChecks.map((c, i) => (
                  <div key={c.atom.id} style={{
                    padding: '4px 8px', borderRadius: 4, fontSize: '0.78rem',
                    background: c.ok ? '#0a1a10' : '#1a0a0a',
                    border: `1px solid ${c.ok ? '#1a3a1a' : '#3a1a1a'}`,
                    color: c.ok ? '#ccc' : '#ff8888',
                  }}>
                    <strong style={{ color: colorFor(c.atom.symbol) }}>{c.atom.symbol}{i + 1}</strong>{' '}
                    {c.has}/{c.needed}e\u207b{' '}
                    {c.formalCharge !== 0 && (
                      <span style={{ color: '#ffcc00' }}>FC={c.formalCharge > 0 ? '+' : ''}{c.formalCharge}</span>
                    )}
                    {c.ok ? ' \u2713' : ' \u2717'}
                  </div>
                ))}
              </div>
              {/* Overall status */}
              <div style={{
                marginTop: 4, padding: '6px 12px', borderRadius: 6, fontWeight: 700, fontSize: '0.88rem',
                background: allValid ? '#0a1a10' : '#1a0a0a',
                border: `1px solid ${allValid ? '#1a3a1a' : '#3a1a1a'}`,
                color: allValid ? '#4caf50' : '#ff6b6b',
              }}>
                {allValid ? 'Valid Lewis Structure!' : 'Lewis structure has issues - check violations above'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
