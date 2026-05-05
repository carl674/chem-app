import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { calculateNernst } from '../../api/client';

interface NernstResult {
  e0: number;
  n: number;
  q: number;
  t: number;
  R: number;
  F: number;
  rt: number;
  nf: number;
  ln_q: number;
  correction: number;
  e_cell: number;
  k_eq: number | string;
}

export default function NernstCalculator() {
  const { lang } = useLang();
  const [e0, setE0] = useState('0.34');
  const [n, setN] = useState('2');
  const [q, setQ] = useState('0.01');
  const [t, setT] = useState('298.15');
  const [result, setResult] = useState<NernstResult | null>(null);
  const [error, setError] = useState('');

  async function calculate() {
    setError('');
    try {
      const data = await calculateNernst(
        parseFloat(e0),
        parseInt(n),
        parseFloat(q),
        parseFloat(t),
      );
      setResult(data);
    } catch {
      setError(td('echem.calcError', lang));
    }
  }

  function formatSci(val: number | string): string {
    if (typeof val === 'string') return val;
    if (!isFinite(val)) return '\u221E';
    if (Math.abs(val) > 1e6 || (Math.abs(val) < 1e-3 && val !== 0)) {
      return val.toExponential(4);
    }
    return val.toPrecision(6);
  }

  return (
    <div className="nernst-calc">
      <div className="nernst-inputs">
        <div className="nernst-input-group">
          <label>E° (V)</label>
          <input type="number" step="0.01" value={e0} onChange={e => setE0(e.target.value)} />
        </div>
        <div className="nernst-input-group">
          <label>n ({td('echem.electrons', lang)})</label>
          <input type="number" step="1" min="1" value={n} onChange={e => setN(e.target.value)} />
        </div>
        <div className="nernst-input-group">
          <label>Q ({td('echem.reactionQuotient', lang)})</label>
          <input type="number" step="0.001" min="0.0001" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="nernst-input-group">
          <label>T (K)</label>
          <input type="number" step="1" value={t} onChange={e => setT(e.target.value)} />
        </div>
        <button className="nernst-btn" onClick={calculate}>
          {td('echem.calculate', lang)}
        </button>
      </div>

      {error && <div className="calc-error">{error}</div>}

      {result && (
        <div className="nernst-steps">
          <h3>{td('echem.nernstEquation', lang)}</h3>

          <div className="nernst-step">
            <span className="step-label">{td('echem.formula', lang)}</span>
            E = E° − (RT / nF) × ln(Q)
          </div>

          <div className="nernst-step">
            <span className="step-label">{td('echem.substitution', lang)}</span>
            E = {result.e0} − ({result.R} × {result.t} / {result.n} × {result.F}) × ln({result.q})
          </div>

          <div className="nernst-step">
            <span className="step-label">RT = R × T</span>
            {result.R} × {result.t} = {result.rt.toFixed(4)} J/mol
          </div>

          <div className="nernst-step">
            <span className="step-label">nF = n × F</span>
            {result.n} × {result.F} = {result.nf.toFixed(4)} C/mol
          </div>

          <div className="nernst-step">
            <span className="step-label">ln(Q)</span>
            ln({result.q}) = {result.ln_q.toFixed(6)}
          </div>

          <div className="nernst-step">
            <span className="step-label">{td('echem.correctionTerm', lang)}</span>
            (RT/nF) × ln(Q) = ({result.rt.toFixed(4)} / {result.nf.toFixed(4)}) × {result.ln_q.toFixed(6)} = {result.correction.toFixed(6)} V
          </div>

          <div className="nernst-step nernst-result">
            <span className="step-label">{td('echem.result', lang)}</span>
            E = {result.e0} − ({result.correction.toFixed(6)}) = {result.e_cell.toFixed(6)} V
          </div>

          <div className="nernst-equilibrium">
            <div className="eq-label">
              {td('echem.equilibriumConstant', lang)} (E = 0 {td('echem.atEquilibrium', lang)})
            </div>
            <div className="eq-value">
              K = exp(nFE°/RT) = exp({result.n} × {result.F} × {result.e0} / ({result.R} × {result.t})) = {formatSci(result.k_eq)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
