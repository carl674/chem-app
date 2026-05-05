import { useState, useEffect, useMemo } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getHalfReactions } from '../../api/client';

interface HalfReaction {
  id: string;
  species: string;
  half_reaction: string;
  e0: number;
  n_electrons: number;
  category: string;
}

type SortKey = 'species' | 'half_reaction' | 'e0' | 'n_electrons' | 'category';

export default function HalfReactionTable() {
  const { lang } = useLang();
  const [reactions, setReactions] = useState<HalfReaction[]>([]);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('e0');
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    getHalfReactions().then(setReactions).catch(console.error);
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    let list = reactions.filter(
      r =>
        r.species.toLowerCase().includes(q) ||
        r.half_reaction.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q),
    );
    list.sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (typeof va === 'number' && typeof vb === 'number') {
        return sortAsc ? va - vb : vb - va;
      }
      return sortAsc
        ? String(va).localeCompare(String(vb))
        : String(vb).localeCompare(String(va));
    });
    return list;
  }, [reactions, search, sortKey, sortAsc]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  }

  function arrow(key: SortKey) {
    if (sortKey !== key) return null;
    return <span className="sort-arrow">{sortAsc ? '\u25B2' : '\u25BC'}</span>;
  }

  function rowClass(r: HalfReaction) {
    if (r.e0 === 0 && r.id === 'h2') return 'hr-row-reference';
    return r.e0 < 0 ? 'hr-row-negative' : 'hr-row-positive';
  }

  function e0Class(e0: number, id: string) {
    if (e0 === 0 && id === 'h2') return 'hr-e0 hr-e0-zero';
    return e0 < 0 ? 'hr-e0 hr-e0-neg' : 'hr-e0 hr-e0-pos';
  }

  const categoryLabels: Record<string, Record<string, string>> = {
    alkali: { en: 'Alkali', de: 'Alkali' },
    alkaline_earth: { en: 'Alk. Earth', de: 'Erdalkali' },
    metal: { en: 'Metal', de: 'Metall' },
    nonmetal: { en: 'Nonmetal', de: 'Nichtmetall' },
    complex: { en: 'Complex', de: 'Komplex' },
    reference: { en: 'Reference', de: 'Referenz' },
  };

  return (
    <div className="hr-table-container">
      <div className="hr-search">
        <input
          type="text"
          placeholder={td('echem.searchPlaceholder', lang)}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="hr-table-wrap">
        <table className="hr-table">
          <thead>
            <tr>
              <th onClick={() => toggleSort('species')}>
                {td('echem.species', lang)}{arrow('species')}
              </th>
              <th onClick={() => toggleSort('half_reaction')}>
                {td('echem.halfReaction', lang)}{arrow('half_reaction')}
              </th>
              <th onClick={() => toggleSort('e0')}>
                E° (V){arrow('e0')}
              </th>
              <th onClick={() => toggleSort('n_electrons')}>
                {td('echem.nElectrons', lang)}{arrow('n_electrons')}
              </th>
              <th onClick={() => toggleSort('category')}>
                {td('echem.category', lang)}{arrow('category')}
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} className={rowClass(r)}>
                <td style={{ fontWeight: 600 }}>{r.species}</td>
                <td style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}>{r.half_reaction}</td>
                <td className={e0Class(r.e0, r.id)}>{r.e0 > 0 ? '+' : ''}{r.e0.toFixed(2)}</td>
                <td style={{ textAlign: 'center' }}>{r.n_electrons}</td>
                <td>
                  <span className={`hr-category-badge hr-cat-${r.category}`}>
                    {categoryLabels[r.category]?.[lang] || r.category}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
