import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getNuclearIsotopes } from '../../api/client';

interface Isotope {
  id: string;
  symbol: string;
  name: string;
  atomic_number: number;
  mass_number: number;
  half_life: number | null;
  half_life_unit: string;
  decay_mode: string;
  daughter_product: string | null;
  uses_en: string;
  uses_de: string;
}

function decayModeClass(mode: string): string {
  if (mode.includes('alpha')) return 'nuc-dm-alpha';
  if (mode.includes('beta')) return 'nuc-dm-beta';
  if (mode === 'gamma') return 'nuc-dm-gamma';
  if (mode === 'stable') return 'nuc-dm-stable';
  if (mode === 'EC') return 'nuc-dm-ec';
  return 'nuc-dm-other';
}

function decayModeLabel(mode: string): string {
  if (mode === 'alpha') return '\u03b1';
  if (mode === 'beta_minus') return '\u03b2\u207b';
  if (mode === 'beta_plus') return '\u03b2\u207a';
  if (mode === 'gamma') return '\u03b3';
  if (mode === 'beta_minus/gamma') return '\u03b2\u207b/\u03b3';
  if (mode === 'beta_minus/EC') return '\u03b2\u207b/EC';
  if (mode === 'beta_minus/alpha') return '\u03b2\u207b/\u03b1';
  if (mode === 'EC') return 'EC';
  if (mode === 'stable') return 'Stable';
  return mode;
}

function formatHalfLife(hl: number | null, unit: string): string {
  if (hl === null || unit === 'stable') return 'Stable';
  if (hl >= 1e9) return `${(hl / 1e9).toFixed(2)} B ${unit}`;
  if (hl >= 1e6) return `${(hl / 1e6).toFixed(2)} M ${unit}`;
  if (hl < 0.001) return `${(hl * 1e6).toFixed(2)} \u00B5${unit}`;
  return `${hl} ${unit}`;
}

export default function IsotopeDatabase() {
  const { lang } = useLang();
  const [isotopes, setIsotopes] = useState<Isotope[]>([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Isotope | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNuclearIsotopes().then(data => {
      setIsotopes(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filtered = isotopes.filter(iso => {
    const q = search.toLowerCase();
    return (
      iso.id.toLowerCase().includes(q) ||
      iso.name.toLowerCase().includes(q) ||
      iso.symbol.toLowerCase().includes(q) ||
      iso.decay_mode.toLowerCase().includes(q) ||
      (iso.uses_en && iso.uses_en.toLowerCase().includes(q)) ||
      (iso.uses_de && iso.uses_de.toLowerCase().includes(q))
    );
  });

  if (loading) return <div className="nuc-loading">{td('nuc.loading', lang)}</div>;

  return (
    <div className="nuc-isotope-db">
      <div className="nuc-iso-search">
        <input
          type="text"
          placeholder={td('nuc.searchIsotopes', lang)}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span className="nuc-iso-count">{filtered.length} {td('nuc.isotopes', lang)}</span>
      </div>

      <div className="nuc-iso-table-wrap">
        <table className="nuc-iso-table">
          <thead>
            <tr>
              <th>{td('nuc.isotope', lang)}</th>
              <th>{td('nuc.halfLife', lang)}</th>
              <th>{td('nuc.decayMode', lang)}</th>
              <th>{td('nuc.daughter', lang)}</th>
              <th>{td('nuc.uses', lang)}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(iso => (
              <tr
                key={iso.id}
                className={`nuc-iso-row ${decayModeClass(iso.decay_mode)} ${selected?.id === iso.id ? 'selected' : ''}`}
                onClick={() => setSelected(selected?.id === iso.id ? null : iso)}
              >
                <td className="nuc-iso-name">
                  <span className="nuc-iso-symbol">{iso.id}</span>
                  <span className="nuc-iso-fullname">{iso.name}</span>
                </td>
                <td className="nuc-iso-hl">{formatHalfLife(iso.half_life, iso.half_life_unit)}</td>
                <td>
                  <span className={`nuc-dm-badge ${decayModeClass(iso.decay_mode)}`}>
                    {decayModeLabel(iso.decay_mode)}
                  </span>
                </td>
                <td className="nuc-iso-daughter">{iso.daughter_product || '\u2014'}</td>
                <td className="nuc-iso-uses">
                  {lang === 'de' ? iso.uses_de : iso.uses_en}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="nuc-iso-detail">
          <h3>{selected.id} &mdash; {selected.name}</h3>
          <div className="nuc-iso-detail-grid">
            <div><span className="nuc-detail-label">Z</span> {selected.atomic_number}</div>
            <div><span className="nuc-detail-label">A</span> {selected.mass_number}</div>
            <div><span className="nuc-detail-label">N</span> {selected.mass_number - selected.atomic_number}</div>
            <div>
              <span className="nuc-detail-label">{td('nuc.halfLife', lang)}</span>{' '}
              {formatHalfLife(selected.half_life, selected.half_life_unit)}
            </div>
            <div>
              <span className="nuc-detail-label">{td('nuc.decayMode', lang)}</span>{' '}
              {decayModeLabel(selected.decay_mode)}
            </div>
            <div>
              <span className="nuc-detail-label">{td('nuc.daughter', lang)}</span>{' '}
              {selected.daughter_product || '\u2014'}
            </div>
          </div>
          <div className="nuc-iso-detail-uses">
            <span className="nuc-detail-label">{td('nuc.uses', lang)}</span>
            <p>{lang === 'de' ? selected.uses_de : selected.uses_en}</p>
          </div>
        </div>
      )}
    </div>
  );
}
