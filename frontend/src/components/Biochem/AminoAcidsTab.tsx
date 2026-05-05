import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';

interface AminoAcid {
  name: string;
  name_de: string;
  three_letter: string;
  one_letter: string;
  smiles: string;
  molecular_formula: string;
  molar_mass: number;
  pka1: number;
  pka2: number;
  pka_r: number | null;
  pi: number;
  charge_at_7: number;
  category: string;
  hydrophobicity: number;
  essential: boolean;
  description_en: string;
  description_de: string;
  r_group_en: string;
  r_group_de: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  nonpolar: '#3b82f6',
  polar: '#22c55e',
  positive: '#ef4444',
  negative: '#f59e0b',
  aromatic: '#a855f7',
};

const CATEGORY_BG: Record<string, string> = {
  nonpolar: 'rgba(59,130,246,0.12)',
  polar: 'rgba(34,197,94,0.12)',
  positive: 'rgba(239,68,68,0.12)',
  negative: 'rgba(245,158,11,0.12)',
  aromatic: 'rgba(168,85,247,0.12)',
};

export default function AminoAcidsTab() {
  const { lang } = useLang();
  const [aminoAcids, setAminoAcids] = useState<AminoAcid[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    fetch(`http://${window.location.hostname}:8000/api/biochem/amino-acids`)
      .then(r => r.json())
      .then(data => { setAminoAcids(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="bio-loading">{td('bio.loading', lang)}</div>;

  const categories = ['all', 'nonpolar', 'polar', 'positive', 'negative', 'aromatic'];

  const filtered = aminoAcids.filter(aa => {
    if (filter !== 'all' && aa.category !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      const searchable = [
        aa.name, aa.name_de, aa.three_letter, aa.one_letter, aa.category,
      ].join(' ').toLowerCase();
      if (!searchable.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="bio-amino-tab">
      {/* Controls */}
      <div className="bio-controls">
        <input
          className="bio-search"
          placeholder={td('bio.searchPlaceholder', lang)}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="bio-filter-row">
          {categories.map(cat => (
            <button
              key={cat}
              className={`bio-filter-btn ${filter === cat ? 'active' : ''}`}
              style={cat !== 'all' ? {
                borderColor: filter === cat ? CATEGORY_COLORS[cat] : undefined,
                color: filter === cat ? CATEGORY_COLORS[cat] : undefined,
              } : undefined}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all'
                ? td('bio.all', lang)
                : td(`bio.cat_${cat}`, lang)}
              {cat !== 'all' && (
                <span
                  className="bio-filter-dot"
                  style={{ background: CATEGORY_COLORS[cat] }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bio-legend">
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <span key={cat} className="bio-legend-item">
            <span className="bio-legend-dot" style={{ background: color }} />
            {td(`bio.cat_${cat}`, lang)}
          </span>
        ))}
      </div>

      {/* Grid */}
      <div className="bio-aa-grid">
        {filtered.map(aa => {
          const isExpanded = expanded === aa.one_letter;
          const color = CATEGORY_COLORS[aa.category] || '#888';
          const bg = CATEGORY_BG[aa.category] || 'rgba(136,136,136,0.1)';
          return (
            <div
              key={aa.one_letter}
              className={`bio-aa-card ${isExpanded ? 'expanded' : ''}`}
              style={{ borderColor: color, background: bg }}
              onClick={() => setExpanded(isExpanded ? null : aa.one_letter)}
            >
              <div className="bio-aa-card-header">
                <span className="bio-aa-three" style={{ color }}>{aa.three_letter}</span>
                <span className="bio-aa-one">{aa.one_letter}</span>
              </div>
              <div className="bio-aa-name">{lang === 'de' ? aa.name_de : aa.name}</div>
              <div className="bio-aa-mass">{aa.molar_mass} g/mol</div>
              {aa.essential && <span className="bio-aa-essential">{td('bio.essential', lang)}</span>}

              {isExpanded && (
                <div className="bio-aa-detail" onClick={e => e.stopPropagation()}>
                  <div className="bio-aa-detail-grid">
                    <div className="bio-detail-item">
                      <span className="bio-detail-label">{td('bio.formula', lang)}</span>
                      <span className="bio-detail-value">{aa.molecular_formula}</span>
                    </div>
                    <div className="bio-detail-item">
                      <span className="bio-detail-label">pKa1</span>
                      <span className="bio-detail-value">{aa.pka1}</span>
                    </div>
                    <div className="bio-detail-item">
                      <span className="bio-detail-label">pKa2</span>
                      <span className="bio-detail-value">{aa.pka2}</span>
                    </div>
                    {aa.pka_r !== null && (
                      <div className="bio-detail-item">
                        <span className="bio-detail-label">pKa (R)</span>
                        <span className="bio-detail-value">{aa.pka_r}</span>
                      </div>
                    )}
                    <div className="bio-detail-item">
                      <span className="bio-detail-label">pI</span>
                      <span className="bio-detail-value">{aa.pi}</span>
                    </div>
                    <div className="bio-detail-item">
                      <span className="bio-detail-label">{td('bio.chargeAt7', lang)}</span>
                      <span className="bio-detail-value" style={{
                        color: aa.charge_at_7 > 0 ? '#ef4444' : aa.charge_at_7 < 0 ? '#f59e0b' : '#888'
                      }}>
                        {aa.charge_at_7 > 0 ? '+' : ''}{aa.charge_at_7}
                      </span>
                    </div>
                    <div className="bio-detail-item">
                      <span className="bio-detail-label">{td('bio.hydrophobicity', lang)}</span>
                      <span className="bio-detail-value">{aa.hydrophobicity}</span>
                    </div>
                  </div>
                  <div className="bio-aa-rgroup">
                    <span className="bio-detail-label">{td('bio.rGroup', lang)}</span>
                    <span>{lang === 'de' ? aa.r_group_de : aa.r_group_en}</span>
                  </div>
                  <div className="bio-aa-smiles">
                    <span className="bio-detail-label">SMILES</span>
                    <code>{aa.smiles}</code>
                  </div>
                  <div className="bio-aa-desc">
                    {lang === 'de' ? aa.description_de : aa.description_en}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bio-no-results">{td('bio.noResults', lang)}</div>
      )}
    </div>
  );
}
