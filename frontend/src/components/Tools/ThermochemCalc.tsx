import { useState, useMemo } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

type ThermochemTab = 'hess' | 'enthalpy' | 'gibbs';

/* ===== Hess's Law types ===== */
interface HessReaction {
  equation: string;
  deltaH: number;
  multiplier: string; // '1','2','3','0.5','0.333'
  reversed: boolean;
}

const MULTIPLIER_OPTIONS = [
  { value: '1', label: '\u00d71' },
  { value: '2', label: '\u00d72' },
  { value: '3', label: '\u00d73' },
  { value: '0.5', label: '\u00d7\u00bd' },
  { value: '0.333', label: '\u00d7\u2153' },
];

const DEFAULT_HESS_REACTIONS: HessReaction[] = [
  { equation: 'C + O\u2082 \u2192 CO\u2082', deltaH: -393.5, multiplier: '1', reversed: false },
  { equation: 'CO + \u00bdO\u2082 \u2192 CO\u2082', deltaH: -283.0, multiplier: '1', reversed: true },
];

/* ===== Standard Enthalpy Database ===== */
interface Compound {
  formula: string;
  name: string;
  deltaHf: number; // kJ/mol
}

const COMPOUNDS: Compound[] = [
  { formula: 'H\u2082O(l)', name: 'Water (liquid)', deltaHf: -285.8 },
  { formula: 'H\u2082O(g)', name: 'Water (gas)', deltaHf: -241.8 },
  { formula: 'CO\u2082(g)', name: 'Carbon dioxide', deltaHf: -393.5 },
  { formula: 'CO(g)', name: 'Carbon monoxide', deltaHf: -110.5 },
  { formula: 'CH\u2084(g)', name: 'Methane', deltaHf: -74.8 },
  { formula: 'C\u2082H\u2086(g)', name: 'Ethane', deltaHf: -84.7 },
  { formula: 'C\u2082H\u2084(g)', name: 'Ethylene', deltaHf: 52.3 },
  { formula: 'C\u2082H\u2082(g)', name: 'Acetylene', deltaHf: 226.7 },
  { formula: 'C\u2086H\u2086(l)', name: 'Benzene', deltaHf: 49.0 },
  { formula: 'CH\u2083OH(l)', name: 'Methanol', deltaHf: -238.7 },
  { formula: 'C\u2082H\u2085OH(l)', name: 'Ethanol', deltaHf: -277.7 },
  { formula: 'NH\u2083(g)', name: 'Ammonia', deltaHf: -46.1 },
  { formula: 'NO(g)', name: 'Nitric oxide', deltaHf: 90.3 },
  { formula: 'NO\u2082(g)', name: 'Nitrogen dioxide', deltaHf: 33.2 },
  { formula: 'N\u2082O\u2084(g)', name: 'Dinitrogen tetroxide', deltaHf: 9.2 },
  { formula: 'SO\u2082(g)', name: 'Sulfur dioxide', deltaHf: -296.8 },
  { formula: 'SO\u2083(g)', name: 'Sulfur trioxide', deltaHf: -395.7 },
  { formula: 'HCl(g)', name: 'Hydrogen chloride', deltaHf: -92.3 },
  { formula: 'HBr(g)', name: 'Hydrogen bromide', deltaHf: -36.4 },
  { formula: 'NaCl(s)', name: 'Sodium chloride', deltaHf: -411.2 },
  { formula: 'CaCO\u2083(s)', name: 'Calcium carbonate', deltaHf: -1206.9 },
  { formula: 'Fe\u2082O\u2083(s)', name: 'Iron(III) oxide', deltaHf: -824.2 },
  { formula: 'C\u2086H\u2081\u2082O\u2086(s)', name: 'Glucose', deltaHf: -1274 },
  { formula: 'C\u2081\u2082H\u2082\u2082O\u2081\u2081(s)', name: 'Sucrose', deltaHf: -2222 },
];

interface EnthalpyEntry {
  compoundIndex: number;
  coefficient: number;
}

/* ===== Component ===== */
export default function ThermochemCalc() {
  const { lang } = useLang();
  const [tab, setTab] = useState<ThermochemTab>('hess');

  return (
    <div className="solution-calc">
      <h2>{lang === 'de' ? 'Thermochemie-Rechner' : 'Thermochemistry Calculator'}</h2>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {([
          { id: 'hess' as ThermochemTab, en: "Hess's Law", de: 'Hessscher Satz' },
          { id: 'enthalpy' as ThermochemTab, en: 'Standard Enthalpy', de: 'Standardenthalpie' },
          { id: 'gibbs' as ThermochemTab, en: 'Gibbs Free Energy', de: 'Gibbs-Energie' },
        ] as const).map(t => (
          <button
            key={t.id}
            className={`calc-btn ${tab === t.id ? '' : 'calc-btn-inactive'}`}
            style={tab !== t.id ? { background: '#101024', color: '#888', border: '1px solid #1c1c38' } : {}}
            onClick={() => setTab(t.id)}
          >
            {lang === 'de' ? t.de : t.en}
          </button>
        ))}
      </div>
      {tab === 'hess' && <HessLawCalc lang={lang} />}
      {tab === 'enthalpy' && <StandardEnthalpyCalc lang={lang} />}
      {tab === 'gibbs' && <GibbsCalc lang={lang} />}
    </div>
  );
}

/* ==================== Hess's Law Calculator ==================== */
function HessLawCalc({ lang }: { lang: string }) {
  const [targetReaction, setTargetReaction] = useState('C + \u00bdO\u2082 \u2192 CO');
  const [reactions, setReactions] = useState<HessReaction[]>(DEFAULT_HESS_REACTIONS);
  const [result, setResult] = useState<{ total: number; steps: string[] } | null>(null);

  const updateReaction = (index: number, field: keyof HessReaction, value: string | number | boolean) => {
    setReactions(prev => prev.map((r, i) => i === index ? { ...r, [field]: value } : r));
  };

  const addReaction = () => {
    setReactions(prev => [...prev, { equation: '', deltaH: 0, multiplier: '1', reversed: false }]);
  };

  const removeReaction = (index: number) => {
    if (reactions.length > 1) setReactions(prev => prev.filter((_, i) => i !== index));
  };

  const calculate = () => {
    const steps: string[] = [];
    let total = 0;
    reactions.forEach((r, i) => {
      const mult = parseFloat(r.multiplier);
      const sign = r.reversed ? -1 : 1;
      const adjusted = r.deltaH * mult * sign;
      total += adjusted;
      const dirLabel = r.reversed
        ? (lang === 'de' ? 'umgekehrt' : 'reversed')
        : (lang === 'de' ? 'vorwaerts' : 'forward');
      const multLabel = mult !== 1 ? `, \u00d7${r.multiplier}` : '';
      steps.push(
        `${lang === 'de' ? 'Reaktion' : 'Reaction'} ${i + 1} (${dirLabel}${multLabel}): \u0394H = ${adjusted >= 0 ? '+' : ''}${adjusted.toFixed(1)} kJ`
      );
    });
    setResult({ total, steps });
  };

  return (
    <div className="calc-card thermo-card">
      <h3>{lang === 'de' ? 'Hessscher Satz' : "Hess's Law Calculator"}</h3>
      <p className="calc-hint">
        {lang === 'de'
          ? 'Addiere bekannte Reaktionsenthalpien, um die unbekannte \u0394H zu finden.'
          : 'Add known reaction enthalpies to find an unknown \u0394H.'}
      </p>

      <div className="thermo-target-row">
        <label>{lang === 'de' ? 'Zielreaktion' : 'Target Reaction'}</label>
        <input
          type="text"
          value={targetReaction}
          onChange={e => setTargetReaction(e.target.value)}
          placeholder="e.g. C + \u00bdO\u2082 \u2192 CO"
        />
      </div>

      <div className="thermo-reactions-header">
        <span>{lang === 'de' ? 'Bekannte Reaktionen' : 'Known Reactions'}</span>
        <button className="thermo-add-btn" onClick={addReaction}>+ {lang === 'de' ? 'Hinzufuegen' : 'Add'}</button>
      </div>

      {reactions.map((r, i) => (
        <div className="thermo-reaction-row" key={i}>
          <input
            className="thermo-eq-input"
            type="text"
            value={r.equation}
            onChange={e => updateReaction(i, 'equation', e.target.value)}
            placeholder={lang === 'de' ? 'Gleichung' : 'Equation'}
          />
          <div className="thermo-dh-group">
            <label>\u0394H</label>
            <input
              type="number"
              value={r.deltaH}
              onChange={e => updateReaction(i, 'deltaH', parseFloat(e.target.value) || 0)}
              style={{ width: 90 }}
            />
            <span className="thermo-unit">kJ/mol</span>
          </div>
          <select
            value={r.multiplier}
            onChange={e => updateReaction(i, 'multiplier', e.target.value)}
          >
            {MULTIPLIER_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <button
            className={`thermo-dir-btn ${r.reversed ? 'reversed' : ''}`}
            onClick={() => updateReaction(i, 'reversed', !r.reversed)}
            title={r.reversed ? 'Reversed' : 'Forward'}
          >
            {r.reversed ? '\u21c4 Rev' : '\u2192 Fwd'}
          </button>
          <button className="thermo-remove-btn" onClick={() => removeReaction(i)} title="Remove">\u00d7</button>
        </div>
      ))}

      <button className="calc-btn" style={{ marginTop: 12 }} onClick={calculate}>
        {lang === 'de' ? 'Berechnen' : 'Calculate'}
      </button>

      {result && (
        <div className="calc-result" style={{ marginTop: 12 }}>
          <div style={{ marginBottom: 8, fontSize: '0.82rem', color: '#aab' }}>
            {result.steps.map((s, i) => <div key={i}>{s}</div>)}
          </div>
          <div style={{ borderTop: '1px solid #1a3a1a', paddingTop: 8 }}>
            <span className="calc-result-row">
              <strong>\u0394H ({targetReaction || '?'}) = {result.total >= 0 ? '+' : ''}{result.total.toFixed(1)} kJ/mol</strong>
            </span>
          </div>
          <div style={{ marginTop: 6, fontSize: '0.8rem', color: result.total < 0 ? '#4caf50' : '#ff6b6b' }}>
            {result.total < 0
              ? (lang === 'de' ? 'Exotherm' : 'Exothermic')
              : result.total > 0
                ? (lang === 'de' ? 'Endotherm' : 'Endothermic')
                : (lang === 'de' ? 'Neutral' : 'Neutral')}
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== Standard Enthalpy Calculator ==================== */
function StandardEnthalpyCalc({ lang }: { lang: string }) {
  const [reactants, setReactants] = useState<EnthalpyEntry[]>([{ compoundIndex: 0, coefficient: 1 }]);
  const [products, setProducts] = useState<EnthalpyEntry[]>([{ compoundIndex: 2, coefficient: 1 }]);

  const addEntry = (side: 'reactants' | 'products') => {
    const setter = side === 'reactants' ? setReactants : setProducts;
    setter(prev => [...prev, { compoundIndex: 0, coefficient: 1 }]);
  };

  const removeEntry = (side: 'reactants' | 'products', index: number) => {
    const setter = side === 'reactants' ? setReactants : setProducts;
    setter(prev => prev.length > 1 ? prev.filter((_, i) => i !== index) : prev);
  };

  const updateEntry = (side: 'reactants' | 'products', index: number, field: keyof EnthalpyEntry, value: number) => {
    const setter = side === 'reactants' ? setReactants : setProducts;
    setter(prev => prev.map((e, i) => i === index ? { ...e, [field]: value } : e));
  };

  const result = useMemo(() => {
    const sumProducts = products.reduce((acc, e) => acc + e.coefficient * COMPOUNDS[e.compoundIndex].deltaHf, 0);
    const sumReactants = reactants.reduce((acc, e) => acc + e.coefficient * COMPOUNDS[e.compoundIndex].deltaHf, 0);
    return sumProducts - sumReactants;
  }, [reactants, products]);

  const renderSide = (side: 'reactants' | 'products', entries: EnthalpyEntry[]) => (
    <div className="thermo-enthalpy-side">
      <div className="thermo-side-header">
        <span>{side === 'reactants' ? (lang === 'de' ? 'Edukte' : 'Reactants') : (lang === 'de' ? 'Produkte' : 'Products')}</span>
        <button className="thermo-add-btn" onClick={() => addEntry(side)}>+</button>
      </div>
      {entries.map((entry, i) => (
        <div className="thermo-enthalpy-row" key={i}>
          <input
            type="number"
            min={1}
            value={entry.coefficient}
            onChange={e => updateEntry(side, i, 'coefficient', Math.max(1, parseInt(e.target.value) || 1))}
            style={{ width: 50 }}
            title="Coefficient"
          />
          <select
            value={entry.compoundIndex}
            onChange={e => updateEntry(side, i, 'compoundIndex', parseInt(e.target.value))}
          >
            {COMPOUNDS.map((c, ci) => (
              <option key={ci} value={ci}>{c.formula} ({c.deltaHf} kJ/mol)</option>
            ))}
          </select>
          <button className="thermo-remove-btn" onClick={() => removeEntry(side, i)} title="Remove">{'\u00d7'}</button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="calc-card thermo-card">
      <h3>{lang === 'de' ? 'Standardenthalpie-Rechner' : 'Standard Enthalpy Calculator'}</h3>
      <div className="calc-formula">\u0394H\u00b0_rxn = \u03a3 \u0394Hf\u00b0(products) - \u03a3 \u0394Hf\u00b0(reactants)</div>

      <div className="thermo-enthalpy-grid">
        {renderSide('reactants', reactants)}
        <div className="thermo-arrow-col">\u2192</div>
        {renderSide('products', products)}
      </div>

      <div className="calc-result" style={{ marginTop: 16 }}>
        <div className="calc-result-row">
          <strong>\u0394H\u00b0_rxn = {result >= 0 ? '+' : ''}{result.toFixed(1)} kJ/mol</strong>
        </div>
        <div style={{ marginTop: 6, fontSize: '0.8rem', color: result < 0 ? '#4caf50' : result > 0 ? '#ff6b6b' : '#aab' }}>
          {result < 0
            ? (lang === 'de' ? 'Exotherm' : 'Exothermic')
            : result > 0
              ? (lang === 'de' ? 'Endotherm' : 'Endothermic')
              : (lang === 'de' ? 'Gleichgewicht' : 'At equilibrium')}
        </div>
      </div>
    </div>
  );
}

/* ==================== Gibbs Free Energy Calculator ==================== */
function GibbsCalc({ lang }: { lang: string }) {
  const [deltaH, setDeltaH] = useState<string>('-100');
  const [deltaS, setDeltaS] = useState<string>('-200');
  const [temp, setTemp] = useState<string>('298');
  const [tempUnit, setTempUnit] = useState<'K' | 'C'>('K');
  const [deltaSUnit, setDeltaSUnit] = useState<'J' | 'kJ'>('J');

  const R = 8.314e-3; // kJ/(mol*K)

  const results = useMemo(() => {
    const dH = parseFloat(deltaH);
    const dSraw = parseFloat(deltaS);
    const tRaw = parseFloat(temp);
    if (isNaN(dH) || isNaN(dSraw) || isNaN(tRaw)) return null;

    // Convert deltaS to kJ/(mol*K)
    const dS_kJ = deltaSUnit === 'J' ? dSraw / 1000 : dSraw;
    // Convert T to K
    const T_K = tempUnit === 'C' ? tRaw + 273.15 : tRaw;
    if (T_K <= 0) return null;

    const dG = dH - T_K * dS_kJ;
    // Equilibrium temperature: T_eq = dH / dS (when dG = 0)
    const T_eq = dS_kJ !== 0 ? dH / dS_kJ : null;
    // Equilibrium constant: K = exp(-dG / (R*T))
    const lnK = -dG / (R * T_K);
    const K = Math.exp(lnK);

    return { dG, T_eq, K, T_K, dS_kJ };
  }, [deltaH, deltaS, temp, tempUnit, deltaSUnit]);

  return (
    <div className="calc-card thermo-card">
      <h3>{lang === 'de' ? 'Gibbs-Energie-Rechner' : 'Gibbs Free Energy Calculator'}</h3>
      <div className="calc-formula">\u0394G = \u0394H - T\u0394S</div>

      <div className="thermo-gibbs-inputs">
        <div className="calc-input-group">
          <label>\u0394H (kJ/mol)</label>
          <input type="number" value={deltaH} onChange={e => setDeltaH(e.target.value)} step="any" />
        </div>

        <div className="calc-input-group">
          <label>\u0394S ({deltaSUnit === 'J' ? 'J/(mol\u00b7K)' : 'kJ/(mol\u00b7K)'})</label>
          <div style={{ display: 'flex', gap: 4 }}>
            <input type="number" value={deltaS} onChange={e => setDeltaS(e.target.value)} step="any" />
            <button
              className="thermo-unit-toggle"
              onClick={() => setDeltaSUnit(prev => prev === 'J' ? 'kJ' : 'J')}
              title="Toggle unit"
            >
              {deltaSUnit}
            </button>
          </div>
        </div>

        <div className="calc-input-group">
          <label>T ({tempUnit})</label>
          <div style={{ display: 'flex', gap: 4 }}>
            <input type="number" value={temp} onChange={e => setTemp(e.target.value)} step="any" />
            <button
              className="thermo-unit-toggle"
              onClick={() => {
                const tVal = parseFloat(temp);
                if (!isNaN(tVal)) {
                  if (tempUnit === 'K') {
                    setTemp((tVal - 273.15).toFixed(2));
                    setTempUnit('C');
                  } else {
                    setTemp((tVal + 273.15).toFixed(2));
                    setTempUnit('K');
                  }
                } else {
                  setTempUnit(prev => prev === 'K' ? 'C' : 'K');
                }
              }}
              title="Toggle unit"
            >
              {tempUnit === 'K' ? 'K' : '\u00b0C'}
            </button>
          </div>
        </div>
      </div>

      {results && (
        <div className="calc-result" style={{ marginTop: 16 }}>
          <div className="calc-result-row" style={{
            color: results.dG < -0.001 ? '#4caf50' : results.dG > 0.001 ? '#ff6b6b' : '#ffb74d',
            fontWeight: 700,
            fontSize: '1.05rem',
            marginBottom: 8,
          }}>
            \u0394G = {results.dG >= 0 ? '+' : ''}{results.dG.toFixed(2)} kJ/mol
            {' \u2014 '}
            {results.dG < -0.001
              ? (lang === 'de' ? 'Spontan' : 'Spontaneous')
              : results.dG > 0.001
                ? (lang === 'de' ? 'Nicht spontan' : 'Non-spontaneous')
                : (lang === 'de' ? 'Gleichgewicht' : 'At equilibrium')}
          </div>

          {results.T_eq !== null && results.T_eq > 0 && (
            <div className="calc-result-row">
              {lang === 'de' ? 'Gleichgewichtstemperatur' : 'Equilibrium temperature'} (T where \u0394G = 0):{' '}
              <strong>{results.T_eq.toFixed(1)} K</strong> ({(results.T_eq - 273.15).toFixed(1)} \u00b0C)
            </div>
          )}

          {isFinite(results.K) && results.K > 0 && (
            <div className="calc-result-row">
              K = <strong>{results.K < 1e-3 || results.K > 1e6 ? results.K.toExponential(3) : results.K.toFixed(4)}</strong>
              {' '}(at {results.T_K.toFixed(1)} K)
            </div>
          )}
        </div>
      )}
    </div>
  );
}
