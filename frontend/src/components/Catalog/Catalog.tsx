import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchCatalog, autocompleteCatalog, type CatalogResult, type CatalogFilters } from '../../api/client';
import { useLang } from '../../i18n/LanguageContext';
import { t } from '../../i18n/translations';
import './Catalog.css';

type SearchType = 'name' | 'formula' | 'smiles';

export default function Catalog() {
  const { lang } = useLang();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('name');
  const [results, setResults] = useState<CatalogResult[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<CatalogFilters>({});

  // Search history
  const HISTORY_KEY = 'chemlab-search-history';
  const MAX_HISTORY = 20;
  const [history, setHistory] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    } catch { return []; }
  });

  function addToHistory(term: string) {
    setHistory(prev => {
      const filtered = prev.filter(h => h.toLowerCase() !== term.toLowerCase());
      const next = [term, ...filtered].slice(0, MAX_HISTORY);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      return next;
    });
  }

  function removeFromHistory(term: string) {
    setHistory(prev => {
      const next = prev.filter(h => h !== term);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      return next;
    });
  }

  function clearHistory() {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  }

  // Autocomplete state
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const placeholder = searchType === 'formula'
    ? t('cat.formulaPlaceholder', lang)
    : searchType === 'smiles'
      ? t('cat.smilesPlaceholder', lang)
      : t('cat.searchPlaceholder', lang);

  // Debounced autocomplete
  const fetchAutocomplete = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (q.length < 2 || searchType !== 'name') {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      try {
        const s = await autocompleteCatalog(q);
        setSuggestions(s);
        setShowSuggestions(s.length > 0);
        setSelectedSuggestion(-1);
      } catch {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 200);
  }, [searchType]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node) &&
          inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleInputChange(value: string) {
    setQuery(value);
    fetchAutocomplete(value);
  }

  function handleInputKeyDown(e: React.KeyboardEvent) {
    if (!showSuggestions || suggestions.length === 0) {
      if (e.key === 'Enter') handleSearch(query);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedSuggestion(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedSuggestion(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedSuggestion >= 0) {
        selectSuggestion(suggestions[selectedSuggestion]);
      } else {
        setShowSuggestions(false);
        handleSearch(query);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  }

  function selectSuggestion(name: string) {
    setQuery(name);
    setShowSuggestions(false);
    setSuggestions([]);
    // Auto-search immediately
    handleSearch(name);
  }

  async function handleSearch(q?: string) {
    const searchQuery = q || query;
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError('');
    setShowSuggestions(false);
    setSearched(true);
    addToHistory(searchQuery.trim());

    try {
      const cleanFilters: CatalogFilters = {};
      for (const [k, v] of Object.entries(filters)) {
        if (v !== undefined && v !== null && v !== '') {
          (cleanFilters as any)[k] = v;
        }
      }
      const data = await searchCatalog(searchQuery, searchType, 25, cleanFilters);
      setResults(data.results);
      setTotal(data.total);
    } catch (e: any) {
      setError(e.response?.data?.detail || 'Search failed.');
    } finally {
      setLoading(false);
    }
  }

  function handleAnalyze(smiles: string) {
    navigate(`/molecules?smiles=${encodeURIComponent(smiles)}`);
  }

  function updateFilter(key: string, value: any) {
    setFilters(prev => {
      const next = { ...prev };
      if (value === '' || value === undefined || value === null) {
        delete (next as any)[key];
      } else {
        (next as any)[key] = value;
      }
      return next;
    });
  }

  function clearFilters() {
    setFilters({});
  }

  function numInput(key: string, val: any) {
    return (
      <input
        type="number"
        min={0}
        value={val ?? ''}
        onChange={e => updateFilter(key, e.target.value === '' ? undefined : Number(e.target.value))}
      />
    );
  }

  // Highlight the matching part of suggestion
  function highlightMatch(text: string) {
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return <>{text}</>;
    return (
      <>
        {text.slice(0, idx)}
        <strong>{text.slice(idx, idx + query.length)}</strong>
        {text.slice(idx + query.length)}
      </>
    );
  }

  return (
    <div className="catalog-page">
      <h1>{t('cat.title', lang)}</h1>

      <div className="catalog-search-section">
        <div className="search-type-tabs">
          {(['name', 'formula', 'smiles'] as const).map(st => (
            <button
              key={st}
              className={searchType === st ? 'active' : ''}
              onClick={() => { setSearchType(st); setSuggestions([]); setShowSuggestions(false); }}
            >
              {st === 'name' ? t('cat.searchByName', lang) :
               st === 'formula' ? t('cat.searchByFormula', lang) :
               t('cat.searchBySmiles', lang)}
            </button>
          ))}
        </div>

        <div className="catalog-search-row">
          <div className="search-input-wrapper">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => handleInputChange(e.target.value)}
              onKeyDown={handleInputKeyDown}
              onFocus={() => { if (suggestions.length > 0) setShowSuggestions(true); }}
              placeholder={placeholder}
              autoComplete="off"
            />
            {showSuggestions && suggestions.length > 0 && (
              <div className="suggestions-dropdown" ref={suggestionsRef}>
                {suggestions.map((s, i) => (
                  <div
                    key={s}
                    className={`suggestion-item ${i === selectedSuggestion ? 'selected' : ''}`}
                    onMouseDown={() => selectSuggestion(s)}
                    onMouseEnter={() => setSelectedSuggestion(i)}
                  >
                    {highlightMatch(s)}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button onClick={() => handleSearch()} disabled={loading || !query.trim()}>
            {loading ? t('cat.searching', lang) : t('cat.search', lang)}
          </button>
        </div>

        {history.length > 0 && (
          <div className="search-history">
            <div className="history-header">
              <span className="history-label">{t('cat.history', lang)}</span>
              <button className="history-clear" onClick={clearHistory}>{t('cat.clearHistory', lang)}</button>
            </div>
            <div className="history-chips">
              {history.map(h => (
                <span key={h} className="history-chip">
                  <span
                    className="history-chip-text"
                    onClick={() => { setQuery(h); handleSearch(h); }}
                  >{h}</span>
                  <button
                    className="history-chip-x"
                    onClick={e => { e.stopPropagation(); removeFromHistory(h); }}
                  >x</button>
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          className="filter-toggle-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? t('cat.hideFilters', lang) : t('cat.showFilters', lang)}
        </button>

        {showFilters && (
          <div className="filters-panel">
            <div className="filters-grid">
              <div className="filter-group">
                <label>{t('cat.singleBonds', lang)}</label>
                <div className="filter-range">
                  {numInput('min_single', filters.min_single)}
                  <span>-</span>
                  {numInput('max_single', filters.max_single)}
                </div>
              </div>
              <div className="filter-group">
                <label>{t('cat.doubleBonds', lang)}</label>
                <div className="filter-range">
                  {numInput('min_double', filters.min_double)}
                  <span>-</span>
                  {numInput('max_double', filters.max_double)}
                </div>
              </div>
              <div className="filter-group">
                <label>{t('cat.tripleBonds', lang)}</label>
                <div className="filter-range">
                  {numInput('min_triple', filters.min_triple)}
                  <span>-</span>
                  {numInput('max_triple', filters.max_triple)}
                </div>
              </div>
              <div className="filter-group">
                <label>{t('cat.aromaticBonds', lang)}</label>
                <div className="filter-range">
                  {numInput('min_aromatic_bonds', filters.min_aromatic_bonds)}
                  <span>-</span>
                  {numInput('max_aromatic_bonds', filters.max_aromatic_bonds)}
                </div>
              </div>
              <div className="filter-group">
                <label>{t('cat.rings', lang)}</label>
                <div className="filter-range">
                  {numInput('min_rings', filters.min_rings)}
                  <span>-</span>
                  {numInput('max_rings', filters.max_rings)}
                </div>
              </div>
              <div className="filter-group">
                <label>{t('cat.chiralCenters', lang)}</label>
                <div className="filter-range">
                  {numInput('min_chiral', filters.min_chiral)}
                  <span>-</span>
                  {numInput('max_chiral', filters.max_chiral)}
                </div>
              </div>
              <div className="filter-group">
                <label>{t('cat.molWeight', lang)} (g/mol)</label>
                <div className="filter-range">
                  {numInput('min_mw', filters.min_mw)}
                  <span>-</span>
                  {numInput('max_mw', filters.max_mw)}
                </div>
              </div>
              <div className="filter-group">
                <label>{t('mol.hBondDonors', lang)}</label>
                <div className="filter-range">
                  {numInput('min_hbd', filters.min_hbd)}
                  <span>-</span>
                  {numInput('max_hbd', filters.max_hbd)}
                </div>
              </div>
              <div className="filter-group">
                <label>{t('mol.hBondAcceptors', lang)}</label>
                <div className="filter-range">
                  {numInput('min_hba', filters.min_hba)}
                  <span>-</span>
                  {numInput('max_hba', filters.max_hba)}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 8 }}>
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={filters.is_aromatic === true}
                  onChange={e => updateFilter('is_aromatic', e.target.checked ? true : undefined)}
                />
                {t('cat.aromaticOnly', lang)}
              </label>
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={filters.has_chiral === true}
                  onChange={e => updateFilter('has_chiral', e.target.checked ? true : undefined)}
                />
                {t('cat.chiralOnly', lang)}
              </label>
            </div>
            <div className="filter-actions">
              <button className="clear-filters-btn" onClick={clearFilters}>
                {t('cat.clearFilters', lang)}
              </button>
            </div>
          </div>
        )}
      </div>

      {error && <div className="catalog-error">{error}</div>}
      {loading && <div className="catalog-loading">{t('cat.searching', lang)}</div>}

      {searched && !loading && !error && (
        <div className="catalog-status">
          {total} {t('cat.results', lang)}
        </div>
      )}

      {searched && !loading && results.length === 0 && !error && (
        <div className="catalog-loading">{t('cat.noResults', lang)}</div>
      )}

      <div className="catalog-results">
        {results.map(mol => (
          <div key={mol.cid} className="catalog-card">
            <div className="catalog-card-image">
              {mol.image_url ? (
                <img
                  src={mol.image_url}
                  alt={mol.name}
                  loading="lazy"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              ) : (
                <span style={{ color: '#999', fontSize: '0.8rem' }}>No image</span>
              )}
            </div>
            <div className="catalog-card-body">
              <div className="catalog-card-name">
                {mol.matched_name || mol.name || mol.iupac_name || 'Unknown'}
              </div>
              {mol.iupac_name && mol.iupac_name !== mol.name && (
                <div className="catalog-card-iupac">{mol.iupac_name}</div>
              )}
              <div className="catalog-card-formula">{mol.molecular_formula}</div>
              <div className="catalog-card-props">
                <span className="catalog-prop-tag">{mol.molecular_weight} g/mol</span>
                {mol.bond_counts && (
                  <>
                    {mol.bond_counts.double > 0 && <span className="catalog-prop-tag">C=C: {mol.bond_counts.double}</span>}
                    {mol.bond_counts.triple > 0 && <span className="catalog-prop-tag">C\u2261C: {mol.bond_counts.triple}</span>}
                    {mol.bond_counts.aromatic > 0 && <span className="catalog-prop-tag">Arom: {mol.bond_counts.aromatic}</span>}
                  </>
                )}
                {mol.num_rings > 0 && <span className="catalog-prop-tag">{lang === 'de' ? 'Ringe' : 'Rings'}: {mol.num_rings}</span>}
                {mol.num_chiral_centers > 0 && <span className="catalog-prop-tag">Chiral: {mol.num_chiral_centers}</span>}
                {mol.hbd > 0 && <span className="catalog-prop-tag">HBD: {mol.hbd}</span>}
                {mol.hba > 0 && <span className="catalog-prop-tag">HBA: {mol.hba}</span>}
              </div>
              <div className="catalog-card-actions">
                <button
                  className="analyze-btn"
                  onClick={() => handleAnalyze(mol.isomeric_smiles || mol.smiles)}
                >
                  {t('cat.analyzeThis', lang)}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
