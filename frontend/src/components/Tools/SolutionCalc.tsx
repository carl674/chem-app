import { useState } from 'react';
import axios from 'axios';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

const api = axios.create({ baseURL: `http://${window.location.hostname}:8000/api` });

export default function SolutionCalc() {
  const { lang } = useLang();

  // Dilution
  const [c1, setC1] = useState<string>('1.0');
  const [v1, setV1] = useState<string>('10');
  const [c2, setC2] = useState<string>('');
  const [v2, setV2] = useState<string>('100');
  const [dilResult, setDilResult] = useState<any>(null);

  // Molarity
  const [massG, setMassG] = useState<string>('5.85');
  const [molarMass, setMolarMass] = useState<string>('58.44');
  const [volL, setVolL] = useState<string>('1.0');
  const [molResult, setMolResult] = useState<any>(null);

  async function calcDilution() {
    try {
      const { data } = await api.post('/tools/dilution', {
        c1: c1 ? parseFloat(c1) : null,
        v1: v1 ? parseFloat(v1) : null,
        c2: c2 ? parseFloat(c2) : null,
        v2: v2 ? parseFloat(v2) : null,
      });
      setDilResult(data);
    } catch (e: any) {
      setDilResult({ error: e.response?.data?.detail || 'Error' });
    }
  }

  async function calcMolarity() {
    try {
      const { data } = await api.post('/tools/molarity', {
        mass_g: parseFloat(massG),
        molar_mass: parseFloat(molarMass),
        volume_l: parseFloat(volL),
      });
      setMolResult(data);
    } catch (e: any) {
      setMolResult({ error: e.response?.data?.detail || 'Error' });
    }
  }

  return (
    <div className="solution-calc">
      <h2>{lang === 'de' ? 'Loesungsrechner' : 'Solution Calculator'}</h2>

      <div className="calc-grid">
        {/* Dilution Calculator */}
        <div className="calc-card">
          <h3>{lang === 'de' ? 'Verduennung (C1V1 = C2V2)' : 'Dilution (C1V1 = C2V2)'}</h3>
          <p className="calc-hint">
            {lang === 'de'
              ? 'Lasse ein Feld leer um es zu berechnen'
              : 'Leave one field empty to calculate it'}
          </p>
          <div className="calc-formula">C<sub>1</sub> x V<sub>1</sub> = C<sub>2</sub> x V<sub>2</sub></div>
          <div className="calc-inputs">
            <div className="calc-input-group">
              <label>C<sub>1</sub> (mol/L)</label>
              <input type="number" step="0.01" value={c1} onChange={e => setC1(e.target.value)} placeholder="?" />
            </div>
            <div className="calc-input-group">
              <label>V<sub>1</sub> (mL)</label>
              <input type="number" step="0.1" value={v1} onChange={e => setV1(e.target.value)} placeholder="?" />
            </div>
            <span className="calc-equals">=</span>
            <div className="calc-input-group">
              <label>C<sub>2</sub> (mol/L)</label>
              <input type="number" step="0.01" value={c2} onChange={e => setC2(e.target.value)} placeholder="?" />
            </div>
            <div className="calc-input-group">
              <label>V<sub>2</sub> (mL)</label>
              <input type="number" step="0.1" value={v2} onChange={e => setV2(e.target.value)} placeholder="?" />
            </div>
          </div>
          <button className="calc-btn" onClick={calcDilution}>
            {lang === 'de' ? 'Berechnen' : 'Calculate'}
          </button>
          {dilResult && !dilResult.error && (
            <div className="calc-result">
              <div className="calc-result-row">C<sub>1</sub> = <strong>{dilResult.c1}</strong> mol/L</div>
              <div className="calc-result-row">V<sub>1</sub> = <strong>{dilResult.v1}</strong> mL</div>
              <div className="calc-result-row">C<sub>2</sub> = <strong>{dilResult.c2}</strong> mol/L</div>
              <div className="calc-result-row">V<sub>2</sub> = <strong>{dilResult.v2}</strong> mL</div>
            </div>
          )}
          {dilResult?.error && <div className="calc-error">{dilResult.error}</div>}
        </div>

        {/* Molarity Calculator */}
        <div className="calc-card">
          <h3>{lang === 'de' ? 'Molaritaet' : 'Molarity'}</h3>
          <div className="calc-formula">c = n / V = (m / M) / V</div>
          <div className="calc-inputs-col">
            <div className="calc-input-group">
              <label>{lang === 'de' ? 'Masse' : 'Mass'} (g)</label>
              <input type="number" step="0.01" value={massG} onChange={e => setMassG(e.target.value)} />
            </div>
            <div className="calc-input-group">
              <label>{lang === 'de' ? 'Molare Masse' : 'Molar Mass'} (g/mol)</label>
              <input type="number" step="0.01" value={molarMass} onChange={e => setMolarMass(e.target.value)} />
            </div>
            <div className="calc-input-group">
              <label>{lang === 'de' ? 'Volumen' : 'Volume'} (L)</label>
              <input type="number" step="0.01" value={volL} onChange={e => setVolL(e.target.value)} />
            </div>
          </div>
          <button className="calc-btn" onClick={calcMolarity}>
            {lang === 'de' ? 'Berechnen' : 'Calculate'}
          </button>
          {molResult && !molResult.error && (
            <div className="calc-result">
              <div className="calc-result-row">{lang === 'de' ? 'Stoffmenge' : 'Moles'}: <strong>{molResult.moles}</strong> mol</div>
              <div className="calc-result-row">{lang === 'de' ? 'Molaritaet' : 'Molarity'}: <strong>{molResult.molarity}</strong> mol/L</div>
            </div>
          )}
          {molResult?.error && <div className="calc-error">{molResult.error}</div>}
        </div>
      </div>
    </div>
  );
}
