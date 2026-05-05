import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

function BarMagnetDiagram() {
  const w = 500, h = 260;
  const cx = 250, cy = 130;
  const fieldLines = [-50, -30, -10, 10, 30, 50];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="magnetism-svg">
      {/* Bar magnet body */}
      <rect x={cx - 60} y={cy - 18} width={60} height={36} rx={3} fill="#ff4466" />
      <rect x={cx} y={cy - 18} width={60} height={36} rx={3} fill="#4488ff" />
      <text x={cx - 30} y={cy + 5} fill="#fff" fontSize="14" fontWeight="bold" textAnchor="middle">N</text>
      <text x={cx + 30} y={cy + 5} fill="#fff" fontSize="14" fontWeight="bold" textAnchor="middle">S</text>
      {/* Dipole field lines (curved arcs from N to S) */}
      {fieldLines.map((offset, i) => {
        const spread = Math.abs(offset) * 1.8;
        const startX = cx - 60;
        const endX = cx + 60;
        const midX = cx;
        const midY = cy + (offset > 0 ? -spread - 30 : spread + 30);
        return (
          <path key={i}
            d={`M ${startX},${cy + offset * 0.3} Q ${midX},${midY} ${endX},${cy + offset * 0.3}`}
            fill="none" stroke="#ff4488" strokeWidth={1.2} opacity={0.6 + i * 0.05}
            markerMid="url(#mArrow)" />
        );
      })}
      {/* Arrows on field lines */}
      <defs>
        <marker id="mArrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="#ff4488" />
        </marker>
      </defs>
      {/* External lines going around */}
      {[-40, -20, 0, 20, 40].map((offset, i) => {
        const spread = (Math.abs(offset) + 20) * 2.2;
        return (
          <path key={`ext${i}`}
            d={`M ${cx + 60},${cy + offset * 0.3} C ${cx + 120},${cy + (offset > 0 ? -spread : spread)} ${cx - 120},${cy + (offset > 0 ? -spread : spread)} ${cx - 60},${cy + offset * 0.3}`}
            fill="none" stroke="#aa44ff" strokeWidth={1} opacity={0.35}
            strokeDasharray="4,3" />
        );
      })}
    </svg>
  );
}

function EarthMagnetDiagram() {
  const w = 500, h = 300, cx = 250, cy = 150, r = 70;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="magnetism-svg">
      {/* Earth */}
      <circle cx={cx} cy={cy} r={r} fill="#112244" stroke="#334466" strokeWidth={2} />
      <text x={cx} y={cy + 4} fill="#6688aa" fontSize="11" textAnchor="middle">Earth</text>
      {/* Geographic poles */}
      <circle cx={cx} cy={cy - r - 8} r={4} fill="#44ff88" />
      <text x={cx + 10} y={cy - r - 4} fill="#44ff88" fontSize="9">Geo N</text>
      <circle cx={cx} cy={cy + r + 8} r={4} fill="#44ff88" />
      <text x={cx + 10} y={cy + r + 12} fill="#44ff88" fontSize="9">Geo S</text>
      {/* Magnetic poles (offset ~11 degrees) */}
      <circle cx={cx + 12} cy={cy - r + 5} r={3} fill="#ff4488" />
      <text x={cx + 20} y={cy - r + 18} fill="#ff4488" fontSize="9">Mag S</text>
      <circle cx={cx - 12} cy={cy + r - 5} r={3} fill="#4488ff" />
      <text x={cx - 50} y={cy + r - 2} fill="#4488ff" fontSize="9">Mag N</text>
      {/* Field lines */}
      {[-60, -35, 0, 35, 60].map((offset, i) => {
        const spread = (Math.abs(offset) + 30) * 1.5;
        return (
          <path key={i}
            d={`M ${cx + offset * 0.5},${cy - r - 5} C ${cx + spread},${cy - 40} ${cx + spread},${cy + 40} ${cx + offset * 0.5},${cy + r + 5}`}
            fill="none" stroke="#aa44ff" strokeWidth={1.2} opacity={0.5}
            markerMid="url(#mArrow)" />
        );
      })}
      <text x={20} y={20} fill="#888" fontSize="10">
        Magnetic field lines point from Mag N (south) to Mag S (north)
      </text>
    </svg>
  );
}

interface ConceptItem {
  id: string; title_en: string; title_de: string;
  text_en: string; text_de: string; formula?: string;
}

const CONCEPTS: ConceptItem[] = [
  {
    id: 'field', title_en: 'Magnetic Field (B)', title_de: 'Magnetfeld (B)',
    text_en: 'A magnetic field is a vector field that describes the magnetic influence on moving charges, currents, and magnetic materials. It is measured in Tesla (T). Field lines point from the north pole to the south pole outside the magnet.',
    text_de: 'Ein Magnetfeld ist ein Vektorfeld, das die magnetische Wirkung auf bewegte Ladungen, Stroeme und magnetische Materialien beschreibt. Es wird in Tesla (T) gemessen. Feldlinien zeigen ausserhalb des Magneten vom Nord- zum Suedpol.',
  },
  {
    id: 'lines', title_en: 'Magnetic Field Lines', title_de: 'Magnetische Feldlinien',
    text_en: 'Field lines are always closed loops (no magnetic monopoles). They never cross. The density of lines indicates field strength. Inside a magnet, they run from S to N; outside from N to S.',
    text_de: 'Feldlinien sind immer geschlossene Schleifen (keine magnetischen Monopole). Sie kreuzen sich nie. Die Liniendichte zeigt die Feldstaerke an. Im Magneten verlaufen sie von S nach N; ausserhalb von N nach S.',
  },
  {
    id: 'flux', title_en: 'Magnetic Flux', title_de: 'Magnetischer Fluss',
    text_en: 'Magnetic flux (Phi) measures the total magnetic field passing through a surface. Phi = B * A * cos(theta), where A is the area and theta the angle between B and the surface normal. Unit: Weber (Wb) = T * m^2.',
    text_de: 'Der magnetische Fluss (Phi) misst das gesamte Magnetfeld durch eine Flaeche. Phi = B * A * cos(theta), wobei A die Flaeche und theta der Winkel zwischen B und der Flaechennormale ist. Einheit: Weber (Wb) = T * m^2.',
    formula: 'Phi = B * A * cos(theta)',
  },
];

export default function MagneticFieldsTab() {
  const { lang } = useLang();
  const [expanded, setExpanded] = useState<string | null>('field');

  return (
    <div>
      <div className="magnetism-section-label">
        {lang === 'de' ? 'Stabmagnet-Feldlinien' : 'Bar Magnet Field Lines'}
      </div>
      <div className="magnetism-svg-container"><BarMagnetDiagram /></div>

      <div style={{ marginTop: 16 }} className="magnetism-section-label">
        {lang === 'de' ? 'Erdmagnetfeld' : "Earth's Magnetic Field"}
      </div>
      <div className="magnetism-svg-container"><EarthMagnetDiagram /></div>

      <div style={{ marginTop: 16 }} className="magnetism-section-label">
        {lang === 'de' ? 'Konzepte' : 'Concepts'}
      </div>
      {CONCEPTS.map(c => {
        const isOpen = expanded === c.id;
        return (
          <div key={c.id} className="magnetism-card" style={{ cursor: 'pointer' }}
            onClick={() => setExpanded(isOpen ? null : c.id)}>
            <h3>
              <span style={{ color: '#ff4488', fontSize: '0.7rem', marginRight: 8 }}>{isOpen ? '\u25BC' : '\u25B6'}</span>
              {lang === 'de' ? c.title_de : c.title_en}
            </h3>
            {isOpen && (
              <>
                <p>{lang === 'de' ? c.text_de : c.text_en}</p>
                {c.formula && <div className="magnetism-formula">{c.formula}</div>}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
