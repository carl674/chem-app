import { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import type { Element } from '../../types';
import { getAllElements } from '../../api/client';
import { useLang } from '../../i18n/LanguageContext';
import { t, td } from '../../i18n/translations';
import ElementCell from './ElementCell';
import ElementDetail from './ElementDetail';
import './PeriodicTable.css';

const LAYOUT: (number | null)[][] = [
  [1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2],
  [3,4,null,null,null,null,null,null,null,null,null,null,5,6,7,8,9,10],
  [11,12,null,null,null,null,null,null,null,null,null,null,13,14,15,16,17,18],
  [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36],
  [37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54],
  [55,56,null,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86],
  [87,88,null,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118],
];

const LANTHANIDES = [57,58,59,60,61,62,63,64,65,66,67,68,69,70,71];
const ACTINIDES = [89,90,91,92,93,94,95,96,97,98,99,100,101,102,103];

const LEGEND_KEYS = [
  { key: 'alkali metal', cls: 'cat-alkali-metal' },
  { key: 'alkaline earth metal', cls: 'cat-alkaline-earth-metal' },
  { key: 'transition metal', cls: 'cat-transition-metal' },
  { key: 'post-transition metal', cls: 'cat-post-transition-metal' },
  { key: 'metalloid', cls: 'cat-metalloid' },
  { key: 'nonmetal', cls: 'cat-nonmetal' },
  { key: 'halogen', cls: 'cat-halogen' },
  { key: 'noble gas', cls: 'cat-noble-gas' },
  { key: 'lanthanide', cls: 'cat-lanthanide' },
  { key: 'actinide', cls: 'cat-actinide' },
];

type ColorMode = 'category' | 'electronegativity' | 'atomic_radius' | 'ionization_energy' | 'melting_point' | 'density' | 'phase';

const PROPERTY_MODES: { value: ColorMode; labelKey: string; unit: string }[] = [
  { value: 'category', labelKey: 'pt.colorCategory', unit: '' },
  { value: 'electronegativity', labelKey: 'pt.colorElectronegativity', unit: '' },
  { value: 'atomic_radius', labelKey: 'pt.colorAtomicRadius', unit: 'pm' },
  { value: 'ionization_energy', labelKey: 'pt.colorIonizationEnergy', unit: 'kJ/mol' },
  { value: 'melting_point', labelKey: 'pt.colorMeltingPoint', unit: 'K' },
  { value: 'density', labelKey: 'pt.colorDensity', unit: 'g/cm\u00B3' },
];

interface CompareRow {
  labelKey: string;
  getter: (el: Element) => string | number | null;
  numeric: boolean;
  higher: boolean; // true = highest wins highlight, false = lowest wins
}

const COMPARE_ROWS: CompareRow[] = [
  { labelKey: 'pt.compareName', getter: el => el.name, numeric: false, higher: true },
  { labelKey: 'pt.compareSymbol', getter: el => el.symbol, numeric: false, higher: true },
  { labelKey: 'pt.compareAtomicMass', getter: el => el.atomic_mass, numeric: true, higher: true },
  { labelKey: 'pt.compareElectronegativity', getter: el => el.electronegativity, numeric: true, higher: true },
  { labelKey: 'pt.compareDensity', getter: el => el.density, numeric: true, higher: true },
  { labelKey: 'pt.compareMeltingPoint', getter: el => el.melting_point, numeric: true, higher: true },
  { labelKey: 'pt.compareBoilingPoint', getter: el => el.boiling_point, numeric: true, higher: true },
  { labelKey: 'pt.compareIonizationEnergy', getter: el => el.ionization_energy, numeric: true, higher: true },
  { labelKey: 'pt.compareAtomicRadius', getter: el => el.atomic_radius, numeric: true, higher: false },
  { labelKey: 'pt.compareElectronConfig', getter: el => el.electron_configuration, numeric: false, higher: true },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function gradientColor(norm: number): string {
  // blue #2244cc to red #ff4422
  const r = Math.round(lerp(0x22, 0xff, norm));
  const g = Math.round(lerp(0x44, 0x44, norm));
  const b = Math.round(lerp(0xcc, 0x22, norm));
  return `rgb(${r},${g},${b})`;
}

function phaseColor(el: Element, temp: number): string {
  const mp = el.melting_point;
  const bp = el.boiling_point;
  if (mp === null && bp === null) return '#555555'; // unknown
  if (mp !== null && temp < mp) return '#2244aa'; // solid
  if (bp !== null && temp > bp) return '#cc3333'; // gas
  if (mp !== null && bp !== null) return '#22aa44'; // liquid
  // partial data
  if (mp !== null && temp >= mp) return '#22aa44'; // above melting, bp unknown => liquid-ish
  if (bp !== null && temp <= bp) return '#2244aa'; // below boiling, mp unknown => solid-ish
  return '#555555';
}

export default function PeriodicTable() {
  const [elements, setElements] = useState<Element[]>([]);
  const [selected, setSelected] = useState<Element | null>(null);
  const [loading, setLoading] = useState(true);
  const { lang } = useLang();

  // Feature 1: Temperature slider
  const [temperature, setTemperature] = useState(298);
  const [phaseActive, setPhaseActive] = useState(false);

  // Feature 2: Color mode
  const [colorMode, setColorMode] = useState<ColorMode>('category');

  // Feature 3: Compare
  const [compareMode, setCompareMode] = useState(false);
  const [compareElements, setCompareElements] = useState<Element[]>([]);

  useEffect(() => {
    getAllElements()
      .then(setElements)
      .catch(() => setElements([]))
      .finally(() => setLoading(false));
  }, []);

  const byNumber = useMemo(() => new Map(elements.map(el => [el.atomic_number, el])), [elements]);

  // Compute normalized property values for gradient coloring
  const propertyStats = useMemo(() => {
    if (colorMode === 'category' || colorMode === 'phase') return null;
    const key = colorMode as keyof Element;
    const vals = elements.map(el => el[key] as number | null).filter((v): v is number => v !== null);
    if (vals.length === 0) return null;
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    return { min, max, range: max - min };
  }, [elements, colorMode]);

  const getColorOverride = useCallback((el: Element): string | undefined => {
    if (phaseActive) {
      return phaseColor(el, temperature);
    }
    if (colorMode === 'category') return undefined;
    if (!propertyStats || propertyStats.range === 0) return '#555555';
    const val = el[colorMode as keyof Element] as number | null;
    if (val === null) return '#555555';
    const norm = (val - propertyStats.min) / propertyStats.range;
    return gradientColor(norm);
  }, [colorMode, phaseActive, temperature, propertyStats]);

  const handleElementClick = useCallback((el: Element) => {
    if (compareMode) {
      setCompareElements(prev => {
        const exists = prev.find(e => e.atomic_number === el.atomic_number);
        if (exists) return prev.filter(e => e.atomic_number !== el.atomic_number);
        if (prev.length >= 4) return prev;
        return [...prev, el];
      });
    } else {
      setSelected(el);
    }
  }, [compareMode]);

  const compareSet = useMemo(
    () => new Set(compareElements.map(e => e.atomic_number)),
    [compareElements]
  );

  if (loading) {
    return <div className="periodic-table-page"><h1>{t('pt.loading', lang)}</h1></div>;
  }

  if (elements.length === 0) {
    return (
      <div className="periodic-table-page">
        <h1>{t('pt.title', lang)}</h1>
        <p style={{ textAlign: 'center', color: '#888', marginTop: 40 }}>
          {t('pt.noData', lang)}
        </p>
      </div>
    );
  }

  const renderCell = (num: number | null, ri: number, ci: number) => {
    if (num === null) return <div key={`${ri}-${ci}`} className="spacer" />;
    const el = byNumber.get(num);
    if (!el) return <div key={`${ri}-${ci}`} className="spacer" />;
    return (
      <ElementCell
        key={el.atomic_number}
        element={el}
        onClick={handleElementClick}
        colorOverride={getColorOverride(el)}
        compareSelected={compareMode && compareSet.has(el.atomic_number)}
      />
    );
  };

  return (
    <div className="periodic-table-page">
      {/* Welcome header */}
      <div className="pt-welcome">
        <h1 className="pt-hero-title">ChemLab</h1>
        <p className="pt-hero-subtitle">
          {lang === 'de' ? 'Dein interaktives Chemie-Werkzeug' : 'Your Interactive Chemistry Toolkit'}
        </p>
        <div className="welcome-shortcuts">
          <Link to="/lab" className="shortcut-card">🧪 Lab</Link>
          <Link to="/molecules" className="shortcut-card">🔬 Analyzer</Link>
          <Link to="/quiz" className="shortcut-card">📝 Quiz</Link>
          <Link to="/tools" className="shortcut-card">🛠 Tools</Link>
        </div>
      </div>

      <h2 className="pt-section-title">{t('pt.title', lang)}</h2>

      {/* Controls bar */}
      <div className="pt-controls">
        {/* Color mode selector */}
        <div className="pt-control-group">
          <label>{t('pt.colorBy', lang)}:</label>
          <select
            value={phaseActive ? 'phase' : colorMode}
            onChange={e => {
              const v = e.target.value as ColorMode;
              if (v === 'phase') {
                setPhaseActive(true);
                setColorMode('category');
              } else {
                setPhaseActive(false);
                setColorMode(v);
              }
            }}
          >
            {PROPERTY_MODES.map(m => (
              <option key={m.value} value={m.value}>{t(m.labelKey as any, lang)}</option>
            ))}
            <option value="phase">{t('pt.phaseMode', lang)}</option>
          </select>
        </div>

        {/* Temperature slider (visible when phase mode is active) */}
        {phaseActive && (
          <div className="pt-control-group pt-temp-slider">
            <label>{t('pt.temperature', lang)}:</label>
            <input
              type="range"
              min={0}
              max={6000}
              step={10}
              value={temperature}
              onChange={e => setTemperature(Number(e.target.value))}
            />
            <span className="temp-value">{temperature} K</span>
          </div>
        )}

        {/* Compare button */}
        <div className="pt-control-group">
          <button
            className={`pt-compare-btn ${compareMode ? 'active' : ''}`}
            onClick={() => {
              setCompareMode(!compareMode);
              if (compareMode) setCompareElements([]);
            }}
          >
            {compareMode ? t('pt.compareExit', lang) : t('pt.compare', lang)}
          </button>
        </div>
      </div>

      {/* Compare hint */}
      {compareMode && (
        <div className="pt-compare-hint">{t('pt.compareHint', lang)}</div>
      )}

      {/* Phase legend */}
      {phaseActive && (
        <div className="pt-phase-legend">
          <div className="legend-item"><div className="legend-color" style={{ background: '#2244aa' }} />{t('pt.solid', lang)}</div>
          <div className="legend-item"><div className="legend-color" style={{ background: '#22aa44' }} />{t('pt.liquid', lang)}</div>
          <div className="legend-item"><div className="legend-color" style={{ background: '#cc3333' }} />{t('pt.gas', lang)}</div>
          <div className="legend-item"><div className="legend-color" style={{ background: '#555555' }} />{t('pt.unknownPhase', lang)}</div>
        </div>
      )}

      {/* Category legend (only when category mode) */}
      {!phaseActive && colorMode === 'category' && (
        <div className="legend">
          {LEGEND_KEYS.map(({ key, cls }) => (
            <div key={cls} className="legend-item">
              <div className={`legend-color ${cls}`} />
              {td(`cat.${key}`, lang)}
            </div>
          ))}
        </div>
      )}

      <div className="periodic-grid">
        {LAYOUT.map((row, ri) =>
          row.map((num, ci) => renderCell(num, ri, ci))
        )}
      </div>

      <div className="la-ac-separator" />
      <div className="la-ac-label">{t('pt.lanthanides', lang)}</div>
      <div className="lanthanide-row">
        {LANTHANIDES.map(num => {
          const el = byNumber.get(num);
          if (!el) return <div key={num} className="spacer" />;
          return (
            <ElementCell
              key={num}
              element={el}
              onClick={handleElementClick}
              colorOverride={getColorOverride(el)}
              compareSelected={compareMode && compareSet.has(num)}
            />
          );
        })}
      </div>

      <div className="la-ac-label">{t('pt.actinides', lang)}</div>
      <div className="actinide-row">
        {ACTINIDES.map(num => {
          const el = byNumber.get(num);
          if (!el) return <div key={num} className="spacer" />;
          return (
            <ElementCell
              key={num}
              element={el}
              onClick={handleElementClick}
              colorOverride={getColorOverride(el)}
              compareSelected={compareMode && compareSet.has(num)}
            />
          );
        })}
      </div>

      {/* Gradient legend for property modes */}
      {!phaseActive && colorMode !== 'category' && propertyStats && (
        <div className="pt-gradient-legend">
          <span className="gradient-label">{propertyStats.min.toFixed(2)}</span>
          <div className="gradient-bar" />
          <span className="gradient-label">{propertyStats.max.toFixed(2)}</span>
          <span className="gradient-unit">
            {PROPERTY_MODES.find(m => m.value === colorMode)?.unit || ''}
          </span>
          <span className="gradient-na">
            <span className="na-swatch" /> {t('pt.noValue', lang)}
          </span>
        </div>
      )}

      {/* Comparison panel */}
      {compareMode && compareElements.length > 0 && (
        <div className="pt-compare-panel">
          <table className="pt-compare-table">
            <thead>
              <tr>
                <th />
                {compareElements.map(el => (
                  <th key={el.atomic_number}>
                    <span className="compare-symbol">{el.symbol}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(row => {
                const values = compareElements.map(el => row.getter(el));
                let winnerIdx = -1;
                if (row.numeric) {
                  const nums = values.map(v => (typeof v === 'number' ? v : null));
                  const valid = nums.filter((v): v is number => v !== null);
                  if (valid.length > 0) {
                    const target = row.higher ? Math.max(...valid) : Math.min(...valid);
                    winnerIdx = nums.indexOf(target);
                  }
                }
                return (
                  <tr key={row.labelKey}>
                    <td className="compare-label">{t(row.labelKey as any, lang)}</td>
                    {values.map((v, i) => (
                      <td
                        key={compareElements[i].atomic_number}
                        className={i === winnerIdx ? 'compare-winner' : ''}
                      >
                        {v !== null && v !== undefined ? String(v) : '-'}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected && !compareMode && (
        <ElementDetail element={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
