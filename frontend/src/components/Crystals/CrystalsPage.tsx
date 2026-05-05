import { useState, useEffect, useRef, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import './Crystals.css';

const API = `http://${window.location.hostname}:8000`;

interface CrystalSummary {
  id: string;
  name_en: string;
  name_de: string;
  examples: string[];
  coordination_number: number;
  packing_efficiency: number;
  atoms_per_unit_cell: number;
  lattice_type: string;
}

interface CrystalDetail extends CrystalSummary {
  description_en: string;
  description_de: string;
  atom_positions?: number[][];
  cation_positions?: number[][];
  anion_positions?: number[][];
}

/* ===================== 3D projection helpers ===================== */

function rotateY(x: number, y: number, z: number, angle: number) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: x * c + z * s, y, z: -x * s + z * c };
}

function rotateX(x: number, y: number, z: number, angle: number) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x, y: y * c - z * s, z: y * s + z * c };
}

function project(
  x: number, y: number, z: number,
  angleY: number, angleX: number,
  scale: number, cx: number, cy: number
) {
  // center the unit cell at origin
  const ox = x - 0.5, oy = y - 0.5, oz = z - 0.5;
  const r1 = rotateY(ox, oy, oz, angleY);
  const r2 = rotateX(r1.x, r1.y, r1.z, angleX);
  // isometric-ish projection
  const px = r2.x * scale + cx;
  const py = -r2.y * scale + cy;
  const depth = r2.z;
  return { x: px, y: py, depth };
}

/* ===================== UnitCellViewer ===================== */

interface ViewerProps {
  structure: CrystalDetail;
}

interface AtomEntry {
  fx: number; fy: number; fz: number;
  type: 'atom' | 'cation' | 'anion';
}

interface BondEntry {
  a: AtomEntry; b: AtomEntry;
}

function getAtoms(s: CrystalDetail): AtomEntry[] {
  const atoms: AtomEntry[] = [];
  if (s.atom_positions) {
    for (const p of s.atom_positions) {
      atoms.push({ fx: p[0], fy: p[1], fz: p[2], type: 'atom' });
    }
  }
  if (s.cation_positions) {
    for (const p of s.cation_positions) {
      atoms.push({ fx: p[0], fy: p[1], fz: p[2], type: 'cation' });
    }
  }
  if (s.anion_positions) {
    for (const p of s.anion_positions) {
      atoms.push({ fx: p[0], fy: p[1], fz: p[2], type: 'anion' });
    }
  }
  return atoms;
}

function dist3(a: AtomEntry, b: AtomEntry) {
  const dx = a.fx - b.fx, dy = a.fy - b.fy, dz = a.fz - b.fz;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function getBonds(atoms: AtomEntry[], structureId: string): BondEntry[] {
  const bonds: BondEntry[] = [];
  // Determine a reasonable bond-length cutoff per structure type
  let cutoff = 0.55;
  if (structureId === 'diamond') cutoff = 0.45;
  if (structureId === 'fluorite') cutoff = 0.45;
  if (structureId === 'hcp') cutoff = 0.7;

  for (let i = 0; i < atoms.length; i++) {
    for (let j = i + 1; j < atoms.length; j++) {
      const d = dist3(atoms[i], atoms[j]);
      if (d > 0.01 && d < cutoff) {
        bonds.push({ a: atoms[i], b: atoms[j] });
      }
    }
  }
  return bonds;
}

// Unit cell edge lines (cube corners)
const CUBE_EDGES: [number[], number[]][] = [
  [[0,0,0],[1,0,0]], [[0,0,0],[0,1,0]], [[0,0,0],[0,0,1]],
  [[1,0,0],[1,1,0]], [[1,0,0],[1,0,1]],
  [[0,1,0],[1,1,0]], [[0,1,0],[0,1,1]],
  [[0,0,1],[1,0,1]], [[0,0,1],[0,1,1]],
  [[1,1,0],[1,1,1]], [[1,0,1],[1,1,1]], [[0,1,1],[1,1,1]],
];

function atomColor(type: string): string {
  if (type === 'cation') return '#ef5350';
  if (type === 'anion') return '#42a5f5';
  return '#66bb6a';
}

function atomRadius(type: string): number {
  if (type === 'cation') return 10;
  if (type === 'anion') return 12;
  return 11;
}

function UnitCellViewer({ structure }: ViewerProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const angleRef = useRef(0);
  const rafRef = useRef<number>(0);

  const SIZE = 360;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const SCALE = SIZE * 0.38;
  const TILT_X = -0.45; // fixed small X tilt

  const atoms = getAtoms(structure);
  const bonds = getBonds(atoms, structure.id);

  const draw = useCallback((angle: number) => {
    const svg = svgRef.current;
    if (!svg) return;

    // Clear
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const proj = (x: number, y: number, z: number) =>
      project(x, y, z, angle, TILT_X, SCALE, CX, CY);

    // --- Unit cell edges ---
    for (const [a, b] of CUBE_EDGES) {
      const pa = proj(a[0], a[1], a[2]);
      const pb = proj(b[0], b[1], b[2]);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(pa.x));
      line.setAttribute('y1', String(pa.y));
      line.setAttribute('x2', String(pb.x));
      line.setAttribute('y2', String(pb.y));
      line.setAttribute('stroke', '#2a2a4a');
      line.setAttribute('stroke-width', '1');
      svg.appendChild(line);
    }

    // --- Bonds ---
    for (const bond of bonds) {
      const pa = proj(bond.a.fx, bond.a.fy, bond.a.fz);
      const pb = proj(bond.b.fx, bond.b.fy, bond.b.fz);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(pa.x));
      line.setAttribute('y1', String(pa.y));
      line.setAttribute('x2', String(pb.x));
      line.setAttribute('y2', String(pb.y));
      line.setAttribute('stroke', '#556');
      line.setAttribute('stroke-width', '1.5');
      svg.appendChild(line);
    }

    // --- Atoms (sorted by depth for proper overlap) ---
    const projected = atoms.map(a => {
      const p = proj(a.fx, a.fy, a.fz);
      return { ...p, type: a.type };
    });
    projected.sort((a, b) => a.depth - b.depth);

    for (const a of projected) {
      const r = atomRadius(a.type);
      const color = atomColor(a.type);
      // shadow
      const shadow = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      shadow.setAttribute('cx', String(a.x));
      shadow.setAttribute('cy', String(a.y));
      shadow.setAttribute('r', String(r + 2));
      shadow.setAttribute('fill', 'rgba(0,0,0,0.3)');
      svg.appendChild(shadow);

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', String(a.x));
      circle.setAttribute('cy', String(a.y));
      circle.setAttribute('r', String(r));
      circle.setAttribute('fill', color);
      circle.setAttribute('stroke', '#fff');
      circle.setAttribute('stroke-width', '0.5');
      circle.setAttribute('opacity', '0.92');
      svg.appendChild(circle);

      // highlight
      const hl = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      hl.setAttribute('cx', String(a.x - r * 0.3));
      hl.setAttribute('cy', String(a.y - r * 0.3));
      hl.setAttribute('r', String(r * 0.35));
      hl.setAttribute('fill', 'rgba(255,255,255,0.25)');
      svg.appendChild(hl);
    }
  }, [atoms, bonds, SCALE, CX, CY]);

  useEffect(() => {
    let running = true;
    const animate = () => {
      if (!running) return;
      angleRef.current += 0.008;
      draw(angleRef.current);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [draw]);

  return (
    <svg
      ref={svgRef}
      className="crys-viewer-svg"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
    />
  );
}

/* ===================== Main Page ===================== */

export default function CrystalsPage() {
  const { lang } = useLang();
  const [structures, setStructures] = useState<CrystalSummary[]>([]);
  const [selected, setSelected] = useState<CrystalDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/crystals`)
      .then(r => r.json())
      .then(data => {
        setStructures(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const selectStructure = (id: string) => {
    fetch(`${API}/api/crystals/${id}`)
      .then(r => r.json())
      .then(data => setSelected(data))
      .catch(() => {});
  };

  const name = (s: { name_en: string; name_de: string }) =>
    lang === 'de' ? s.name_de : s.name_en;

  if (loading) {
    return (
      <div className="crys-page">
        <h2>{td('crys.title', lang)}</h2>
        <p style={{ color: '#889' }}>{td('nuc.loading', lang)}</p>
      </div>
    );
  }

  return (
    <div className="crys-page">
      <h2>{td('crys.title', lang)}</h2>

      {/* Structure selection grid */}
      <div className="crys-grid">
        {structures.map(s => (
          <div
            key={s.id}
            className={`crys-card ${selected?.id === s.id ? 'active' : ''}`}
            onClick={() => selectStructure(s.id)}
          >
            <div className="crys-card-name">{name(s)}</div>
            <div className="crys-card-examples">{s.examples.slice(0, 4).join(', ')}</div>
            <div className="crys-card-stats">
              <div className="crys-card-stat">
                <span className="crys-card-stat-label">CN</span>
                <span className="crys-card-stat-value">{s.coordination_number}</span>
              </div>
              <div className="crys-card-stat">
                <span className="crys-card-stat-label">{td('crys.packing', lang)}</span>
                <span className="crys-card-stat-value">{s.packing_efficiency}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail view */}
      {selected && (
        <div className="crys-detail">
          {/* 3D Viewer */}
          <div className="crys-viewer-wrap">
            <h3>{td('crys.unitCell', lang)}</h3>
            <UnitCellViewer key={selected.id} structure={selected} />
            {selected.lattice_type === 'ionic' && (
              <div className="crys-legend">
                <span className="crys-legend-item">
                  <span className="crys-legend-dot" style={{ background: '#ef5350' }} />
                  {td('crys.cation', lang)}
                </span>
                <span className="crys-legend-item">
                  <span className="crys-legend-dot" style={{ background: '#42a5f5' }} />
                  {td('crys.anion', lang)}
                </span>
              </div>
            )}
            {selected.lattice_type !== 'ionic' && (
              <div className="crys-legend">
                <span className="crys-legend-item">
                  <span className="crys-legend-dot" style={{ background: '#66bb6a' }} />
                  {td('crys.atoms', lang)}
                </span>
              </div>
            )}
            <span className="crys-viewer-hint">{td('crys.autoRotate', lang)}</span>
          </div>

          {/* Properties */}
          <div className="crys-props">
            <div className="crys-props-title">{name(selected)}</div>
            <div className="crys-props-desc">
              {lang === 'de' ? selected.description_de : selected.description_en}
            </div>

            <div className="crys-props-grid">
              <div className="crys-prop-card">
                <div className="crys-prop-label">{td('crys.coordNumber', lang)}</div>
                <div className="crys-prop-value">{selected.coordination_number}</div>
              </div>
              <div className="crys-prop-card">
                <div className="crys-prop-label">{td('crys.packingEff', lang)}</div>
                <div className="crys-prop-value">{selected.packing_efficiency}%</div>
              </div>
              <div className="crys-prop-card">
                <div className="crys-prop-label">{td('crys.atomsPerCell', lang)}</div>
                <div className="crys-prop-value">{selected.atoms_per_unit_cell}</div>
              </div>
              <div className="crys-prop-card">
                <div className="crys-prop-label">{td('crys.latticeType', lang)}</div>
                <div className="crys-prop-value" style={{ fontSize: '0.9rem' }}>
                  {selected.lattice_type}
                </div>
              </div>
            </div>

            <div className="crys-examples-section">
              <div className="crys-prop-label">{td('crys.examples', lang)}</div>
              <div className="crys-examples-list">
                {selected.examples.map(ex => (
                  <span key={ex} className="crys-example-tag">{ex}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
