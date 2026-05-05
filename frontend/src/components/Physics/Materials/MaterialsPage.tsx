import { useState, useMemo } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import './Materials.css';

/* ═══════════════════════════════════════════════════════════════════════
   Material data types & database
   ═══════════════════════════════════════════════════════════════════════ */

type Category = 'metal' | 'ceramic' | 'semiconductor' | 'polymer' | 'liquid' | 'gas' | 'wood' | 'composite';

interface Material {
  name_en: string;
  name_de: string;
  category: Category;
  density: number;                   // kg/m³
  thermal_conductivity: number;      // W/(m·K)
  electrical_resistivity?: number;   // Ω·m
  specific_heat: number;             // J/(kg·K)
  youngs_modulus?: number;           // GPa
  speed_of_sound?: number;           // m/s
  melting_point?: number;            // K
}

const MATERIALS: Material[] = [
  // ── Metals ──
  { name_en: 'Aluminum', name_de: 'Aluminium', category: 'metal', density: 2700, thermal_conductivity: 237, electrical_resistivity: 2.65e-8, specific_heat: 897, youngs_modulus: 70, speed_of_sound: 6420, melting_point: 933 },
  { name_en: 'Copper', name_de: 'Kupfer', category: 'metal', density: 8960, thermal_conductivity: 401, electrical_resistivity: 1.68e-8, specific_heat: 385, youngs_modulus: 130, speed_of_sound: 4760, melting_point: 1358 },
  { name_en: 'Iron/Steel', name_de: 'Eisen/Stahl', category: 'metal', density: 7870, thermal_conductivity: 80, electrical_resistivity: 9.7e-8, specific_heat: 449, youngs_modulus: 200, speed_of_sound: 5960, melting_point: 1811 },
  { name_en: 'Gold', name_de: 'Gold', category: 'metal', density: 19300, thermal_conductivity: 318, electrical_resistivity: 2.44e-8, specific_heat: 129, youngs_modulus: 79, speed_of_sound: 3240, melting_point: 1337 },
  { name_en: 'Silver', name_de: 'Silber', category: 'metal', density: 10490, thermal_conductivity: 429, electrical_resistivity: 1.59e-8, specific_heat: 235, youngs_modulus: 83, speed_of_sound: 3650, melting_point: 1235 },
  { name_en: 'Titanium', name_de: 'Titan', category: 'metal', density: 4507, thermal_conductivity: 22, electrical_resistivity: 4.2e-7, specific_heat: 523, youngs_modulus: 116, speed_of_sound: 6070, melting_point: 1941 },
  { name_en: 'Lead', name_de: 'Blei', category: 'metal', density: 11340, thermal_conductivity: 35, electrical_resistivity: 2.08e-7, specific_heat: 128, youngs_modulus: 16, speed_of_sound: 1960, melting_point: 601 },
  { name_en: 'Tungsten', name_de: 'Wolfram', category: 'metal', density: 19250, thermal_conductivity: 173, electrical_resistivity: 5.28e-8, specific_heat: 132, youngs_modulus: 411, speed_of_sound: 5220, melting_point: 3695 },
  { name_en: 'Zinc', name_de: 'Zink', category: 'metal', density: 7134, thermal_conductivity: 116, electrical_resistivity: 5.9e-8, specific_heat: 388, youngs_modulus: 108, speed_of_sound: 4210, melting_point: 693 },
  { name_en: 'Nickel', name_de: 'Nickel', category: 'metal', density: 8908, thermal_conductivity: 91, electrical_resistivity: 6.99e-8, specific_heat: 444, youngs_modulus: 200, speed_of_sound: 5630, melting_point: 1728 },
  { name_en: 'Platinum', name_de: 'Platin', category: 'metal', density: 21450, thermal_conductivity: 72, electrical_resistivity: 1.06e-7, specific_heat: 133, youngs_modulus: 168, speed_of_sound: 3260, melting_point: 2041 },
  { name_en: 'Brass', name_de: 'Messing', category: 'metal', density: 8500, thermal_conductivity: 109, electrical_resistivity: 6.4e-8, specific_heat: 380, youngs_modulus: 100, speed_of_sound: 4700, melting_point: 1200 },
  { name_en: 'Bronze', name_de: 'Bronze', category: 'metal', density: 8800, thermal_conductivity: 50, electrical_resistivity: 1.5e-7, specific_heat: 370, youngs_modulus: 96, speed_of_sound: 3500, melting_point: 1223 },
  { name_en: 'Stainless Steel', name_de: 'Edelstahl', category: 'metal', density: 8000, thermal_conductivity: 16, electrical_resistivity: 7.2e-7, specific_heat: 500, youngs_modulus: 193, speed_of_sound: 5790, melting_point: 1700 },
  { name_en: 'Chromium', name_de: 'Chrom', category: 'metal', density: 7190, thermal_conductivity: 94, electrical_resistivity: 1.27e-7, specific_heat: 449, youngs_modulus: 279, speed_of_sound: 5940, melting_point: 2180 },
  { name_en: 'Tin', name_de: 'Zinn', category: 'metal', density: 7265, thermal_conductivity: 67, electrical_resistivity: 1.09e-7, specific_heat: 228, youngs_modulus: 50, speed_of_sound: 3320, melting_point: 505 },
  { name_en: 'Cobalt', name_de: 'Kobalt', category: 'metal', density: 8900, thermal_conductivity: 100, electrical_resistivity: 6.24e-8, specific_heat: 421, youngs_modulus: 209, speed_of_sound: 4720, melting_point: 1768 },
  // ── Ceramics / Nonmetals ──
  { name_en: 'Glass (soda-lime)', name_de: 'Glas (Kalknatron)', category: 'ceramic', density: 2500, thermal_conductivity: 1.0, electrical_resistivity: 1e10, specific_heat: 840, youngs_modulus: 70, speed_of_sound: 5640, melting_point: 1000 },
  { name_en: 'Concrete', name_de: 'Beton', category: 'ceramic', density: 2400, thermal_conductivity: 1.7, specific_heat: 880, youngs_modulus: 30, speed_of_sound: 3400 },
  { name_en: 'Diamond', name_de: 'Diamant', category: 'ceramic', density: 3510, thermal_conductivity: 2200, electrical_resistivity: 1e16, specific_heat: 509, youngs_modulus: 1220, speed_of_sound: 12000, melting_point: 3823 },
  { name_en: 'Granite', name_de: 'Granit', category: 'ceramic', density: 2750, thermal_conductivity: 2.5, specific_heat: 790, youngs_modulus: 50 },
  { name_en: 'Marble', name_de: 'Marmor', category: 'ceramic', density: 2710, thermal_conductivity: 2.9, specific_heat: 880, youngs_modulus: 50, speed_of_sound: 3810 },
  { name_en: 'Sandstone', name_de: 'Sandstein', category: 'ceramic', density: 2200, thermal_conductivity: 1.7, specific_heat: 920, youngs_modulus: 20, speed_of_sound: 2900 },
  { name_en: 'Brick', name_de: 'Ziegel', category: 'ceramic', density: 1900, thermal_conductivity: 0.8, specific_heat: 840, youngs_modulus: 15 },
  { name_en: 'Porcelain', name_de: 'Porzellan', category: 'ceramic', density: 2400, thermal_conductivity: 1.5, specific_heat: 1070, youngs_modulus: 70, melting_point: 1800 },
  { name_en: 'Ice', name_de: 'Eis', category: 'ceramic', density: 917, thermal_conductivity: 2.2, specific_heat: 2090, youngs_modulus: 9.3, speed_of_sound: 3980, melting_point: 273 },
  // ── Semiconductor ──
  { name_en: 'Silicon', name_de: 'Silizium', category: 'semiconductor', density: 2329, thermal_conductivity: 150, electrical_resistivity: 640, specific_heat: 710, youngs_modulus: 130, melting_point: 1687 },
  { name_en: 'Germanium', name_de: 'Germanium', category: 'semiconductor', density: 5323, thermal_conductivity: 60, electrical_resistivity: 0.46, specific_heat: 320, youngs_modulus: 103, melting_point: 1211 },
  // ── Polymers ──
  { name_en: 'Polyethylene (HDPE)', name_de: 'Polyethylen (HDPE)', category: 'polymer', density: 960, thermal_conductivity: 0.46, specific_heat: 1900, youngs_modulus: 1.1, melting_point: 403 },
  { name_en: 'PVC', name_de: 'PVC', category: 'polymer', density: 1400, thermal_conductivity: 0.16, specific_heat: 900, youngs_modulus: 3, melting_point: 373 },
  { name_en: 'Nylon', name_de: 'Nylon', category: 'polymer', density: 1150, thermal_conductivity: 0.25, specific_heat: 1700, youngs_modulus: 3, melting_point: 493 },
  { name_en: 'Rubber (natural)', name_de: 'Kautschuk (natur)', category: 'polymer', density: 920, thermal_conductivity: 0.15, specific_heat: 2010, youngs_modulus: 0.05 },
  { name_en: 'Teflon (PTFE)', name_de: 'Teflon (PTFE)', category: 'polymer', density: 2200, thermal_conductivity: 0.25, specific_heat: 1000, youngs_modulus: 0.5, melting_point: 600 },
  { name_en: 'Polystyrene', name_de: 'Polystyrol', category: 'polymer', density: 1050, thermal_conductivity: 0.13, specific_heat: 1300, youngs_modulus: 3.2, melting_point: 513 },
  { name_en: 'Epoxy', name_de: 'Epoxidharz', category: 'polymer', density: 1200, thermal_conductivity: 0.2, specific_heat: 1100, youngs_modulus: 3.5 },
  { name_en: 'Styrofoam', name_de: 'Styropor', category: 'polymer', density: 50, thermal_conductivity: 0.033, specific_heat: 1200, youngs_modulus: 0.003 },
  // ── Liquids ──
  { name_en: 'Water', name_de: 'Wasser', category: 'liquid', density: 1000, thermal_conductivity: 0.6, specific_heat: 4184, speed_of_sound: 1482, melting_point: 273 },
  { name_en: 'Mercury', name_de: 'Quecksilber', category: 'liquid', density: 13546, thermal_conductivity: 8.3, electrical_resistivity: 9.6e-7, specific_heat: 139, speed_of_sound: 1451, melting_point: 234 },
  { name_en: 'Ethanol', name_de: 'Ethanol', category: 'liquid', density: 789, thermal_conductivity: 0.17, specific_heat: 2440, speed_of_sound: 1162 },
  { name_en: 'Olive Oil', name_de: 'Olivenoel', category: 'liquid', density: 920, thermal_conductivity: 0.17, specific_heat: 1970 },
  { name_en: 'Glycerin', name_de: 'Glycerin', category: 'liquid', density: 1261, thermal_conductivity: 0.29, specific_heat: 2430, speed_of_sound: 1920 },
  { name_en: 'Seawater', name_de: 'Meerwasser', category: 'liquid', density: 1025, thermal_conductivity: 0.6, specific_heat: 3993, speed_of_sound: 1531 },
  // ── Gases (STP) ──
  { name_en: 'Air', name_de: 'Luft', category: 'gas', density: 1.225, thermal_conductivity: 0.025, specific_heat: 1005, speed_of_sound: 343 },
  { name_en: 'Helium', name_de: 'Helium', category: 'gas', density: 0.164, thermal_conductivity: 0.152, specific_heat: 5193, speed_of_sound: 1007 },
  { name_en: 'Hydrogen', name_de: 'Wasserstoff', category: 'gas', density: 0.082, thermal_conductivity: 0.187, specific_heat: 14300, speed_of_sound: 1270 },
  { name_en: 'Nitrogen', name_de: 'Stickstoff', category: 'gas', density: 1.145, thermal_conductivity: 0.026, specific_heat: 1040, speed_of_sound: 349 },
  { name_en: 'Oxygen', name_de: 'Sauerstoff', category: 'gas', density: 1.308, thermal_conductivity: 0.027, specific_heat: 919, speed_of_sound: 326 },
  { name_en: 'Carbon Dioxide', name_de: 'Kohlendioxid', category: 'gas', density: 1.808, thermal_conductivity: 0.015, specific_heat: 844, speed_of_sound: 259 },
  // ── Wood ──
  { name_en: 'Oak Wood', name_de: 'Eichenholz', category: 'wood', density: 750, thermal_conductivity: 0.17, specific_heat: 2380, speed_of_sound: 3850 },
  { name_en: 'Pine Wood', name_de: 'Kiefernholz', category: 'wood', density: 510, thermal_conductivity: 0.12, specific_heat: 2300 },
  { name_en: 'Balsa Wood', name_de: 'Balsaholz', category: 'wood', density: 160, thermal_conductivity: 0.048, specific_heat: 2900 },
  { name_en: 'Cork', name_de: 'Kork', category: 'wood', density: 120, thermal_conductivity: 0.04, specific_heat: 2000, youngs_modulus: 0.032 },
  // ── Composites / Advanced ──
  { name_en: 'Carbon Fiber', name_de: 'Kohlefaser', category: 'composite', density: 1600, thermal_conductivity: 7, specific_heat: 800, youngs_modulus: 230, speed_of_sound: 6000 },
  { name_en: 'Kevlar', name_de: 'Kevlar', category: 'composite', density: 1440, thermal_conductivity: 0.04, specific_heat: 1420, youngs_modulus: 70.5 },
  { name_en: 'Fiberglass', name_de: 'Glasfaser', category: 'composite', density: 2550, thermal_conductivity: 0.04, specific_heat: 800, youngs_modulus: 72 },
  { name_en: 'Aerogel', name_de: 'Aerogel', category: 'composite', density: 2, thermal_conductivity: 0.013, specific_heat: 1900 },
  { name_en: 'Graphene', name_de: 'Graphen', category: 'composite', density: 2267, thermal_conductivity: 5000, electrical_resistivity: 1e-8, specific_heat: 709, youngs_modulus: 1000, speed_of_sound: 21000 },
  { name_en: 'Bone (cortical)', name_de: 'Knochen (kortikal)', category: 'composite', density: 1900, thermal_conductivity: 0.3, specific_heat: 1300, youngs_modulus: 17, speed_of_sound: 3500 },
];

/* ═══════════════════════════════════════════════════════════════════════
   Category info
   ═══════════════════════════════════════════════════════════════════════ */

const CATEGORY_META: Record<Category | 'all', { label_en: string; label_de: string; color: string }> = {
  all:           { label_en: 'All',           label_de: 'Alle',           color: '#aaa' },
  metal:         { label_en: 'Metals',        label_de: 'Metalle',        color: '#00d4ff' },
  ceramic:       { label_en: 'Ceramics',      label_de: 'Keramik',        color: '#ff6b6b' },
  semiconductor: { label_en: 'Semiconductors',label_de: 'Halbleiter',     color: '#ffd93d' },
  polymer:       { label_en: 'Polymers',      label_de: 'Polymere',       color: '#6bcb77' },
  liquid:        { label_en: 'Liquids',       label_de: 'Fluessigkeiten', color: '#4d96ff' },
  gas:           { label_en: 'Gases',         label_de: 'Gase',           color: '#c084fc' },
  wood:          { label_en: 'Wood',          label_de: 'Holz',           color: '#d4a373' },
  composite:     { label_en: 'Composites',    label_de: 'Verbundwerkstoffe', color: '#ff9a3c' },
};

type SortKey = keyof Pick<Material, 'name_en' | 'density' | 'thermal_conductivity' | 'electrical_resistivity' | 'specific_heat' | 'youngs_modulus' | 'speed_of_sound' | 'melting_point'>;

const COLUMNS: { key: SortKey; label_en: string; label_de: string; unit: string }[] = [
  { key: 'name_en',               label_en: 'Material',             label_de: 'Material',             unit: '' },
  { key: 'density',               label_en: 'Density',              label_de: 'Dichte',               unit: 'kg/m\u00B3' },
  { key: 'thermal_conductivity',  label_en: 'Thermal Cond.',        label_de: 'Waermeleitf.',         unit: 'W/(m\u00B7K)' },
  { key: 'electrical_resistivity',label_en: 'Elec. Resistivity',    label_de: 'Elek. Widerstand',     unit: '\u03A9\u00B7m' },
  { key: 'specific_heat',         label_en: 'Specific Heat',        label_de: 'Spez. Waerme',         unit: 'J/(kg\u00B7K)' },
  { key: 'youngs_modulus',        label_en: "Young's Mod.",         label_de: 'E-Modul',              unit: 'GPa' },
  { key: 'speed_of_sound',        label_en: 'Speed of Sound',       label_de: 'Schallgeschw.',        unit: 'm/s' },
  { key: 'melting_point',         label_en: 'Melting Point',        label_de: 'Schmelzpunkt',         unit: 'K' },
];

/* ═══════════════════════════════════════════════════════════════════════
   Helpers
   ═══════════════════════════════════════════════════════════════════════ */

function formatValue(val: number | undefined): string {
  if (val === undefined) return '\u2013';
  if (val === 0) return '0';
  if (Math.abs(val) >= 1e6) return val.toExponential(2);
  if (Math.abs(val) < 0.001 && val !== 0) return val.toExponential(2);
  if (Number.isInteger(val)) return val.toLocaleString();
  if (Math.abs(val) < 1) return val.toPrecision(3);
  return val.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function getMaterialValue(m: Material, key: SortKey): number | string | undefined {
  return m[key as keyof Material] as number | string | undefined;
}

/* ═══════════════════════════════════════════════════════════════════════
   Detail Modal
   ═══════════════════════════════════════════════════════════════════════ */

function DetailModal({ material, lang, onClose }: { material: Material; lang: 'en' | 'de'; onClose: () => void }) {
  const catMeta = CATEGORY_META[material.category];
  const name = lang === 'de' ? material.name_de : material.name_en;

  return (
    <div className="mat-modal-overlay" onClick={onClose}>
      <div className="mat-modal" onClick={e => e.stopPropagation()}>
        <button className="mat-modal-close" onClick={onClose}>&times;</button>
        <h2 className="mat-modal-title">{name}</h2>
        <span className="mat-modal-badge" style={{ background: catMeta.color }}>
          {lang === 'de' ? catMeta.label_de : catMeta.label_en}
        </span>
        <div className="mat-modal-grid">
          {COLUMNS.slice(1).map(col => {
            const val = getMaterialValue(material, col.key);
            return (
              <div className="mat-modal-prop" key={col.key}>
                <span className="mat-modal-prop-label">{lang === 'de' ? col.label_de : col.label_en}</span>
                <span className="mat-modal-prop-value">
                  {formatValue(val as number | undefined)}
                  {val !== undefined && col.unit && <span className="mat-modal-prop-unit"> {col.unit}</span>}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Main component
   ═══════════════════════════════════════════════════════════════════════ */

export default function MaterialsPage() {
  const { lang } = useLang();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('name_en');
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);

  const filtered = useMemo(() => {
    let list = MATERIALS;
    if (categoryFilter !== 'all') {
      list = list.filter(m => m.category === categoryFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(m =>
        m.name_en.toLowerCase().includes(q) || m.name_de.toLowerCase().includes(q)
      );
    }
    const sorted = [...list].sort((a, b) => {
      if (sortKey === 'name_en') {
        const nameA = lang === 'de' ? a.name_de : a.name_en;
        const nameB = lang === 'de' ? b.name_de : b.name_en;
        return sortAsc ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
      }
      const va = getMaterialValue(a, sortKey) as number | undefined;
      const vb = getMaterialValue(b, sortKey) as number | undefined;
      if (va === undefined && vb === undefined) return 0;
      if (va === undefined) return 1;
      if (vb === undefined) return -1;
      return sortAsc ? va - vb : vb - va;
    });
    return sorted;
  }, [search, categoryFilter, sortKey, sortAsc, lang]);

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === 'name_en');
    }
  }

  const categoryKeys: (Category | 'all')[] = ['all', 'metal', 'ceramic', 'semiconductor', 'polymer', 'liquid', 'gas', 'wood', 'composite'];

  return (
    <div className="materials-page">
      <h1 className="materials-title">
        {lang === 'de' ? 'Materialdatenbank' : 'Materials Database'}
      </h1>
      <p className="materials-subtitle">
        {lang === 'de'
          ? `${MATERIALS.length} Materialien mit physikalischen Eigenschaften`
          : `${MATERIALS.length} materials with physical properties`}
      </p>

      {/* Controls */}
      <div className="materials-controls">
        <input
          className="materials-search"
          type="text"
          placeholder={lang === 'de' ? 'Material suchen...' : 'Search materials...'}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="materials-filters">
          {categoryKeys.map(cat => {
            const meta = CATEGORY_META[cat];
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                className={`mat-filter-btn${active ? ' active' : ''}`}
                style={active ? { background: meta.color, borderColor: meta.color, color: '#000' } : { borderColor: meta.color, color: meta.color }}
                onClick={() => setCategoryFilter(cat)}
              >
                {lang === 'de' ? meta.label_de : meta.label_en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="materials-table-wrap">
        <table className="materials-table">
          <thead>
            <tr>
              {COLUMNS.map(col => (
                <th
                  key={col.key}
                  className={`mat-th${sortKey === col.key ? ' sorted' : ''}`}
                  onClick={() => handleSort(col.key)}
                >
                  <span className="mat-th-label">{lang === 'de' ? col.label_de : col.label_en}</span>
                  {col.unit && <span className="mat-th-unit">{col.unit}</span>}
                  {sortKey === col.key && (
                    <span className="mat-sort-arrow">{sortAsc ? ' \u25B2' : ' \u25BC'}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => {
              const catMeta = CATEGORY_META[m.category];
              return (
                <tr
                  key={i}
                  className="mat-row"
                  style={{ borderLeft: `3px solid ${catMeta.color}` }}
                  onClick={() => setSelectedMaterial(m)}
                >
                  {COLUMNS.map(col => (
                    <td key={col.key} className={col.key === 'name_en' ? 'mat-td-name' : 'mat-td-num'}>
                      {col.key === 'name_en'
                        ? (lang === 'de' ? m.name_de : m.name_en)
                        : formatValue(getMaterialValue(m, col.key) as number | undefined)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="materials-empty">
            {lang === 'de' ? 'Keine Materialien gefunden.' : 'No materials found.'}
          </div>
        )}
      </div>

      <div className="materials-count">
        {lang === 'de'
          ? `${filtered.length} von ${MATERIALS.length} Materialien`
          : `${filtered.length} of ${MATERIALS.length} materials`}
      </div>

      {/* Detail modal */}
      {selectedMaterial && (
        <DetailModal material={selectedMaterial} lang={lang} onClose={() => setSelectedMaterial(null)} />
      )}
    </div>
  );
}
