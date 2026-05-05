import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { calculateMolarMass, calculateStoichiometry } from '../../api/client';
import type { MolarMassResult, StoichiometryResult } from '../../api/client';
import './Tools.css';

export default function StoichiometryCalc() {
  const { lang } = useLang();

  return (
    <div className="solution-calc">
      <h2>{lang === 'de' ? 'Stoechiometrie-Rechner' : 'Stoichiometry Calculator'}</h2>
      <div className="calc-grid">
        <MolarMassSection lang={lang} />
        <StoichiometrySection lang={lang} />
      </div>
    </div>
  );
}

/* ===== Molar Mass Section ===== */
function MolarMassSection({ lang }: { lang: string }) {
  const [formula, setFormula] = useState('');
  const [result, setResult] = useState<MolarMassResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function calculate() {
    if (!formula.trim()) return;
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const data = await calculateMolarMass(formula.trim());
      setResult(data);
    } catch (e: any) {
      setError(e.response?.data?.detail || 'Error');
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') calculate();
  }

  return (
    <div className="calc-card">
      <h3>{lang === 'de' ? 'Molare Masse' : 'Molar Mass'}</h3>
      <div className="calc-formula">M = &Sigma; (n<sub>i</sub> &times; M<sub>i</sub>)</div>
      <p className="calc-hint">
        {lang === 'de'
          ? 'Formel eingeben, z.B. H2O, Ca(OH)2, Fe2O3'
          : 'Enter formula, e.g. H2O, Ca(OH)2, Fe2O3'}
      </p>

      <div className="calc-inputs" style={{ marginBottom: 12 }}>
        <div className="calc-input-group" style={{ flex: 1 }}>
          <label>{lang === 'de' ? 'Formel' : 'Formula'}</label>
          <input
            type="text"
            value={formula}
            onChange={e => setFormula(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="H2O"
            style={{ width: '100%' }}
          />
        </div>
        <button className="calc-btn" onClick={calculate} disabled={loading}>
          {loading ? '...' : (lang === 'de' ? 'Berechnen' : 'Calculate')}
        </button>
      </div>

      {result && (
        <div className="calc-result">
          <div className="calc-result-row" style={{ fontSize: '1.1rem' }}>
            {lang === 'de' ? 'Molare Masse' : 'Molar Mass'}: <strong>{result.molar_mass} g/mol</strong>
          </div>
          <div style={{ marginTop: 8, fontSize: '0.82rem', color: '#aaa' }}>
            {lang === 'de' ? 'Zusammensetzung:' : 'Composition:'}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
            {Object.entries(result.composition).map(([el, count]) => {
              const massContrib = result.mass_contributions[el] || 0;
              const pct = ((massContrib / result.molar_mass) * 100).toFixed(1);
              return (
                <div key={el} style={{
                  background: '#080814',
                  border: '1px solid #1c1c38',
                  borderRadius: 6,
                  padding: '4px 10px',
                  fontSize: '0.82rem',
                }}>
                  <span style={{ color: '#00d4ff', fontWeight: 700 }}>{el}</span>
                  <span style={{ color: '#888' }}> x{count}</span>
                  <span style={{ color: '#556', marginLeft: 6 }}>{massContrib} g/mol ({pct}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {error && <div className="calc-error">{error}</div>}
    </div>
  );
}

/* ===== Stoichiometry Section ===== */
function StoichiometrySection({ lang }: { lang: string }) {
  const [equation, setEquation] = useState('');
  const [knownFormula, setKnownFormula] = useState('');
  const [knownMass, setKnownMass] = useState('');
  const [result, setResult] = useState<StoichiometryResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function calculate() {
    if (!equation.trim() || !knownFormula.trim() || !knownMass.trim()) {
      setError(lang === 'de' ? 'Alle Felder ausfuellen' : 'Fill in all fields');
      return;
    }
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const data = await calculateStoichiometry(
        equation.trim(), knownFormula.trim(), parseFloat(knownMass),
      );
      setResult(data);
    } catch (e: any) {
      setError(e.response?.data?.detail || 'Error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="calc-card">
      <h3>{lang === 'de' ? 'Stoechiometrie' : 'Stoichiometry'}</h3>
      <div className="calc-formula">{lang === 'de' ? 'Theoretische Ausbeute aus Gleichung' : 'Theoretical yield from equation'}</div>
      <p className="calc-hint">
        {lang === 'de'
          ? 'Ausgeglichene Gleichung eingeben, z.B. 2H2 + O2 -> 2H2O'
          : 'Enter balanced equation, e.g. 2H2 + O2 -> 2H2O'}
      </p>

      <div className="calc-inputs-col">
        <div className="calc-input-group">
          <label>{lang === 'de' ? 'Ausgeglichene Gleichung' : 'Balanced Equation'}</label>
          <input
            type="text"
            value={equation}
            onChange={e => setEquation(e.target.value)}
            placeholder="2H2 + O2 -> 2H2O"
            style={{ width: '100%' }}
          />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div className="calc-input-group" style={{ flex: 1 }}>
            <label>{lang === 'de' ? 'Bekannte Substanz' : 'Known Substance'}</label>
            <input
              type="text"
              value={knownFormula}
              onChange={e => setKnownFormula(e.target.value)}
              placeholder="H2"
              style={{ width: '100%' }}
            />
          </div>
          <div className="calc-input-group">
            <label>{lang === 'de' ? 'Masse' : 'Mass'} (g)</label>
            <input
              type="number"
              step="any"
              value={knownMass}
              onChange={e => setKnownMass(e.target.value)}
              placeholder="4.0"
            />
          </div>
        </div>
      </div>

      <button className="calc-btn" onClick={calculate} disabled={loading} style={{ marginTop: 8 }}>
        {loading ? '...' : (lang === 'de' ? 'Berechnen' : 'Calculate')}
      </button>

      {result && (
        <div className="calc-result">
          <div className="calc-result-row" style={{ marginBottom: 6, fontSize: '0.82rem', color: '#888' }}>
            {result.known_substance}: {result.known_mass_g} g = {result.known_moles} mol
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #1c1c38', color: '#667', fontSize: '0.72rem', textTransform: 'uppercase' }}>
                <th style={{ textAlign: 'left', padding: '4px 6px' }}>{lang === 'de' ? 'Stoff' : 'Substance'}</th>
                <th style={{ textAlign: 'right', padding: '4px 6px' }}>Coeff</th>
                <th style={{ textAlign: 'right', padding: '4px 6px' }}>M (g/mol)</th>
                <th style={{ textAlign: 'right', padding: '4px 6px' }}>mol</th>
                <th style={{ textAlign: 'right', padding: '4px 6px' }}>{lang === 'de' ? 'Masse' : 'Mass'} (g)</th>
                <th style={{ textAlign: 'center', padding: '4px 6px' }}>{lang === 'de' ? 'Rolle' : 'Role'}</th>
              </tr>
            </thead>
            <tbody>
              {result.substances.map((s, i) => (
                <tr key={i} style={{
                  borderBottom: '1px solid #111122',
                  background: s.formula === result.known_substance ? '#0a1520' : 'transparent',
                }}>
                  <td style={{ padding: '4px 6px', color: '#e0e0e0', fontWeight: 600 }}>{s.formula}</td>
                  <td style={{ padding: '4px 6px', textAlign: 'right', color: '#00d4ff' }}>{s.coefficient}</td>
                  <td style={{ padding: '4px 6px', textAlign: 'right', color: '#aaa' }}>{s.molar_mass}</td>
                  <td style={{ padding: '4px 6px', textAlign: 'right', color: '#aaa' }}>{s.moles}</td>
                  <td style={{ padding: '4px 6px', textAlign: 'right', color: '#e0e0e0', fontWeight: 700 }}>{s.mass_g}</td>
                  <td style={{
                    padding: '4px 6px', textAlign: 'center', fontSize: '0.72rem',
                    color: s.role === 'product' ? '#4caf50' : '#ff9800',
                  }}>
                    {s.role === 'product'
                      ? (lang === 'de' ? 'Produkt' : 'Product')
                      : (lang === 'de' ? 'Reaktant' : 'Reactant')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {error && <div className="calc-error">{error}</div>}
    </div>
  );
}
