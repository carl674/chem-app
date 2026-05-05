import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { balanceEquation } from '../../api/client';
import type { ReactionResult } from '../../types';
import './Tools.css';

const EXAMPLES = [
  { reactants: ['H2', 'O2'], products: ['H2O'], label: 'H2 + O2 -> H2O' },
  { reactants: ['Fe', 'O2'], products: ['Fe2O3'], label: 'Fe + O2 -> Fe2O3' },
  { reactants: ['C3H8', 'O2'], products: ['CO2', 'H2O'], label: 'C3H8 + O2 -> CO2 + H2O' },
];

export default function EquationBalancer() {
  const { lang } = useLang();
  const [reactantsStr, setReactantsStr] = useState('');
  const [productsStr, setProductsStr] = useState('');
  const [result, setResult] = useState<ReactionResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleBalance(reactants?: string[], products?: string[]) {
    setError('');
    setResult(null);

    const r = reactants || reactantsStr.split(',').map(s => s.trim()).filter(Boolean);
    const p = products || productsStr.split(',').map(s => s.trim()).filter(Boolean);

    if (r.length === 0 || p.length === 0) {
      setError(lang === 'de' ? 'Reaktanten und Produkte erforderlich' : 'Reactants and products required');
      return;
    }

    setLoading(true);
    try {
      const data = await balanceEquation(r, p);
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (e: any) {
      setError(e.response?.data?.detail || (lang === 'de' ? 'Fehler beim Ausgleichen' : 'Error balancing equation'));
    } finally {
      setLoading(false);
    }
  }

  function handleExample(ex: typeof EXAMPLES[number]) {
    setReactantsStr(ex.reactants.join(', '));
    setProductsStr(ex.products.join(', '));
    handleBalance(ex.reactants, ex.products);
  }

  return (
    <div className="solution-calc">
      <h2>{lang === 'de' ? 'Gleichungsausgleicher' : 'Equation Balancer'}</h2>

      <div className="calc-grid">
        <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
          <h3>{lang === 'de' ? 'Chemische Gleichung ausgleichen' : 'Balance Chemical Equation'}</h3>
          <p className="calc-hint">
            {lang === 'de'
              ? 'Formeln kommagetrennt eingeben (z.B. H2, O2)'
              : 'Enter formulas separated by commas (e.g., H2, O2)'}
          </p>

          <div className="calc-inputs" style={{ alignItems: 'flex-end' }}>
            <div className="calc-input-group" style={{ flex: 1 }}>
              <label>{lang === 'de' ? 'Reaktanten' : 'Reactants'}</label>
              <input
                type="text"
                value={reactantsStr}
                onChange={e => setReactantsStr(e.target.value)}
                placeholder="H2, O2"
                style={{ width: '100%' }}
              />
            </div>
            <span className="calc-equals" style={{ fontSize: '1.4rem' }}>&#8594;</span>
            <div className="calc-input-group" style={{ flex: 1 }}>
              <label>{lang === 'de' ? 'Produkte' : 'Products'}</label>
              <input
                type="text"
                value={productsStr}
                onChange={e => setProductsStr(e.target.value)}
                placeholder="H2O"
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
            <button className="calc-btn" onClick={() => handleBalance()} disabled={loading}>
              {loading
                ? (lang === 'de' ? 'Ausgleichen...' : 'Balancing...')
                : (lang === 'de' ? 'Ausgleichen' : 'Balance')}
            </button>

            <span style={{ fontSize: '0.75rem', color: '#556' }}>
              {lang === 'de' ? 'Beispiele:' : 'Examples:'}
            </span>
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                onClick={() => handleExample(ex)}
                style={{
                  background: '#0a0a20',
                  border: '1px solid #222244',
                  color: '#888',
                  padding: '4px 10px',
                  borderRadius: 20,
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.12s',
                }}
                onMouseOver={e => { (e.target as HTMLElement).style.borderColor = '#00d4ff'; (e.target as HTMLElement).style.color = '#00d4ff'; }}
                onMouseOut={e => { (e.target as HTMLElement).style.borderColor = '#222244'; (e.target as HTMLElement).style.color = '#888'; }}
              >
                {ex.label}
              </button>
            ))}
          </div>

          {result && (
            <div className="calc-result">
              <div style={{
                fontFamily: 'monospace',
                fontSize: '1.4rem',
                textAlign: 'center',
                padding: '12px 0 8px',
                letterSpacing: 1,
              }}>
                {/* Reactant side */}
                {Object.entries(result.reactant_coefficients).map(([formula, coeff], i) => (
                  <span key={`r-${i}`}>
                    {i > 0 && <span style={{ color: '#556', margin: '0 6px' }}> + </span>}
                    {coeff > 1 && (
                      <span style={{ color: '#00d4ff', fontWeight: 800, fontSize: '1.6rem' }}>{coeff}</span>
                    )}
                    <span style={{ color: '#e0e0e0' }}>{formula}</span>
                  </span>
                ))}
                <span style={{ color: '#556', margin: '0 10px', fontSize: '1.2rem' }}>&#8594;</span>
                {/* Product side */}
                {Object.entries(result.product_coefficients).map(([formula, coeff], i) => (
                  <span key={`p-${i}`}>
                    {i > 0 && <span style={{ color: '#556', margin: '0 6px' }}> + </span>}
                    {coeff > 1 && (
                      <span style={{ color: '#00d4ff', fontWeight: 800, fontSize: '1.6rem' }}>{coeff}</span>
                    )}
                    <span style={{ color: '#e0e0e0' }}>{formula}</span>
                  </span>
                ))}
              </div>

              {result.balanced && (
                <div style={{ textAlign: 'center', color: '#4caf50', fontWeight: 700, fontSize: '0.85rem', marginTop: 6 }}>
                  &#10003; {lang === 'de' ? 'Ausgeglichen' : 'Balanced'}
                </div>
              )}
            </div>
          )}

          {error && <div className="calc-error">{error}</div>}
        </div>
      </div>
    </div>
  );
}
