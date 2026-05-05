import { useState, useEffect, useMemo } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Polymers.css';

const API = `http://${window.location.hostname}:8000`;

interface Polymer {
  id: string;
  name_en: string;
  name_de: string;
  monomer_en?: string;
  monomer_de?: string;
  monomer_smiles?: string;
  repeat_unit: string;
  type: string;
  category: string;
  byproduct?: string;
  properties_en: string[];
  properties_de: string[];
  uses_en: string[];
  uses_de: string[];
  mechanism_en: string;
  mechanism_de: string;
}

interface CategoryInfo {
  name_en: string;
  name_de: string;
  description_en: string;
  description_de: string;
}

type Categories = Record<string, CategoryInfo>;

const CATEGORY_COLORS: Record<string, string> = {
  thermoplastic: '#4a9eff',
  thermoset: '#ff5252',
  elastomer: '#4caf50',
  natural: '#ff9800',
};

/* ========== SVG Chain Diagrams ========== */

function ThermoplasticDiagram() {
  return (
    <svg viewBox="0 0 120 80" className="chain-diagram">
      {[15, 30, 45, 60, 65].map((y, i) => (
        <path
          key={i}
          d={`M10,${y} Q30,${y - 6} 50,${y} Q70,${y + 6} 90,${y} Q100,${y - 3} 110,${y}`}
          fill="none"
          stroke="#4a9eff"
          strokeWidth="2.5"
          opacity={0.6 + i * 0.08}
        />
      ))}
    </svg>
  );
}

function ThermosetDiagram() {
  const nodes: [number, number][] = [
    [20, 15], [60, 15], [100, 15],
    [40, 40], [80, 40],
    [20, 65], [60, 65], [100, 65],
  ];
  const links: [number, number][] = [
    [0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4],
    [3, 5], [3, 6], [4, 6], [4, 7], [5, 6], [6, 7],
  ];
  return (
    <svg viewBox="0 0 120 80" className="chain-diagram">
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]}
          x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="#ff5252" strokeWidth="2" opacity="0.7"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#ff5252" />
      ))}
    </svg>
  );
}

function ElastomerDiagram() {
  return (
    <svg viewBox="0 0 120 80" className="chain-diagram">
      <path d="M10,25 C20,10 30,40 45,25 C55,15 60,40 75,30 C85,22 95,35 110,25" fill="none" stroke="#4caf50" strokeWidth="2.5" />
      <path d="M10,55 C25,45 30,70 50,55 C60,48 70,65 85,55 C95,48 100,60 110,55" fill="none" stroke="#4caf50" strokeWidth="2.5" />
      <line x1="45" y1="25" x2="50" y2="55" stroke="#4caf50" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" />
      <line x1="85" y1="55" x2="75" y2="30" stroke="#4caf50" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" />
    </svg>
  );
}

function NaturalDiagram() {
  return (
    <svg viewBox="0 0 120 80" className="chain-diagram">
      <path d="M15,40 C25,20 35,60 50,40 C60,25 70,55 85,40 C95,28 100,50 110,40" fill="none" stroke="#ff9800" strokeWidth="2.5" />
      {[15, 50, 85].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={40} r="5" fill="none" stroke="#ff9800" strokeWidth="1.5" />
          <circle cx={x} cy={40} r="2" fill="#ff9800" />
        </g>
      ))}
    </svg>
  );
}

const DIAGRAMS: Record<string, () => JSX.Element> = {
  thermoplastic: ThermoplasticDiagram,
  thermoset: ThermosetDiagram,
  elastomer: ElastomerDiagram,
  natural: NaturalDiagram,
};

/* ========== Monomer SVG fetcher ========== */

function MonomerImage({ smiles, size = 180 }: { smiles: string; size?: number }) {
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API}/api/molecules/svg`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ smiles, width: size, height: size }),
    })
      .then((r) => (r.ok ? r.text() : null))
      .then((data) => {
        if (!cancelled && data) setSvg(data);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [smiles, size]);

  if (!svg) return <div className="monomer-placeholder" style={{ width: size, height: size }} />;
  return <div className="monomer-img" dangerouslySetInnerHTML={{ __html: svg }} />;
}

/* ========== Main Page ========== */

export default function PolymerPage() {
  const { lang } = useLang();
  const [polymers, setPolymers] = useState<Polymer[]>([]);
  const [categories, setCategories] = useState<Categories>({});
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API}/api/polymers`).then((r) => r.json()).then(setPolymers).catch(() => {});
    fetch(`${API}/api/polymers/categories`).then((r) => r.json()).then(setCategories).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    let list = polymers;
    if (filter !== 'all') list = list.filter((p) => p.category === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name_en.toLowerCase().includes(q) ||
          p.name_de.toLowerCase().includes(q) ||
          (p.monomer_en && p.monomer_en.toLowerCase().includes(q)) ||
          (p.monomer_de && p.monomer_de.toLowerCase().includes(q))
      );
    }
    return list;
  }, [polymers, filter, search]);

  const l = (en: string | undefined, de: string | undefined) =>
    lang === 'de' ? (de || en || '') : (en || '');

  const filterButtons = [
    { key: 'all', en: 'All', de: 'Alle' },
    { key: 'thermoplastic', en: 'Thermoplastic', de: 'Thermoplaste' },
    { key: 'thermoset', en: 'Thermoset', de: 'Duroplaste' },
    { key: 'elastomer', en: 'Elastomer', de: 'Elastomere' },
    { key: 'natural', en: 'Natural', de: 'Natur' },
  ];

  return (
    <div className="polymers-page">
      <h1 className="polymers-title">
        {lang === 'de' ? 'Polymerchemie' : 'Polymer Chemistry'}
      </h1>

      {/* Category comparison section */}
      <section className="category-comparison">
        <h2>{lang === 'de' ? 'Polymerklassen' : 'Polymer Categories'}</h2>
        <div className="category-cards">
          {Object.entries(categories).map(([key, cat]) => {
            const Diagram = DIAGRAMS[key];
            return (
              <div
                key={key}
                className="category-card"
                style={{ borderColor: CATEGORY_COLORS[key] }}
              >
                {Diagram && <Diagram />}
                <h3 style={{ color: CATEGORY_COLORS[key] }}>
                  {l(cat.name_en, cat.name_de)}
                </h3>
                <p>{l(cat.description_en, cat.description_de)}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filters */}
      <div className="polymers-controls">
        <div className="filter-buttons">
          {filterButtons.map((fb) => (
            <button
              key={fb.key}
              className={`filter-btn${filter === fb.key ? ' active' : ''}`}
              style={
                filter === fb.key && fb.key !== 'all'
                  ? { background: CATEGORY_COLORS[fb.key], borderColor: CATEGORY_COLORS[fb.key] }
                  : undefined
              }
              onClick={() => setFilter(fb.key)}
            >
              {lang === 'de' ? fb.de : fb.en}
            </button>
          ))}
        </div>
        <input
          className="polymer-search"
          type="text"
          placeholder={lang === 'de' ? 'Polymer suchen...' : 'Search polymers...'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Polymer grid */}
      <div className="polymer-grid">
        {filtered.map((p) => {
          const isExpanded = expandedId === p.id;
          return (
            <div
              key={p.id}
              className={`polymer-card${isExpanded ? ' expanded' : ''}`}
              onClick={() => setExpandedId(isExpanded ? null : p.id)}
            >
              <div className="polymer-card-header">
                <span
                  className="category-badge"
                  style={{ background: CATEGORY_COLORS[p.category] }}
                >
                  {categories[p.category]
                    ? l(categories[p.category].name_en, categories[p.category].name_de)
                    : p.category}
                </span>
                <span className="type-badge">
                  {p.type === 'addition'
                    ? lang === 'de' ? 'Addition' : 'Addition'
                    : lang === 'de' ? 'Kondensation' : 'Condensation'}
                </span>
              </div>

              <h3 className="polymer-name">{l(p.name_en, p.name_de)}</h3>

              {p.monomer_smiles && (
                <div className="polymer-monomer-preview">
                  <MonomerImage smiles={p.monomer_smiles} size={150} />
                </div>
              )}

              <div className="polymer-repeat">
                <span className="label">{lang === 'de' ? 'Wiederholeinheit' : 'Repeat unit'}:</span>{' '}
                <code>{p.repeat_unit}</code>
              </div>

              <div className="polymer-monomer-name">
                <span className="label">{lang === 'de' ? 'Monomer' : 'Monomer'}:</span>{' '}
                {l(p.monomer_en, p.monomer_de)}
              </div>

              <div className="polymer-uses-preview">
                {(lang === 'de' ? p.uses_de : p.uses_en).slice(0, 3).map((u, i) => (
                  <span key={i} className="use-tag">{u}</span>
                ))}
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="polymer-details" onClick={(e) => e.stopPropagation()}>
                  <div className="detail-section">
                    <h4>{lang === 'de' ? 'Eigenschaften' : 'Properties'}</h4>
                    <ul>
                      {(lang === 'de' ? p.properties_de : p.properties_en).map((prop, i) => (
                        <li key={i}>{prop}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="detail-section">
                    <h4>{lang === 'de' ? 'Verwendung' : 'Uses'}</h4>
                    <ul>
                      {(lang === 'de' ? p.uses_de : p.uses_en).map((use, i) => (
                        <li key={i}>{use}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="detail-section">
                    <h4>{lang === 'de' ? 'Mechanismus' : 'Mechanism'}</h4>
                    <p>{l(p.mechanism_en, p.mechanism_de)}</p>
                  </div>

                  {p.byproduct && (
                    <div className="detail-section">
                      <h4>{lang === 'de' ? 'Nebenprodukt' : 'Byproduct'}</h4>
                      <p className="byproduct-tag">{p.byproduct}</p>
                    </div>
                  )}

                  {p.monomer_smiles && (
                    <div className="detail-section">
                      <h4>{lang === 'de' ? 'Monomerstruktur' : 'Monomer Structure'}</h4>
                      <MonomerImage smiles={p.monomer_smiles} size={250} />
                    </div>
                  )}
                </div>
              )}

              <div className="expand-hint">
                {isExpanded
                  ? (lang === 'de' ? 'Weniger anzeigen' : 'Show less')
                  : (lang === 'de' ? 'Mehr anzeigen' : 'Show more')}
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="no-results">
          {lang === 'de' ? 'Keine Polymere gefunden.' : 'No polymers found.'}
        </p>
      )}
    </div>
  );
}
