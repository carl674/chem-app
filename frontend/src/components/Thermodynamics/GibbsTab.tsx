import { useState } from 'react';
import { td } from '../../i18n/translations';
import type { Lang } from '../../i18n/translations';

interface Props {
  data: any;
  lang: Lang;
}

export default function GibbsTab({ data, lang }: Props) {
  // Calculator state
  const [deltaH, setDeltaH] = useState<string>('-100');
  const [deltaS, setDeltaS] = useState<string>('50');
  const [tempC, setTempC] = useState<number>(25);

  if (!data) return <div style={{ color: '#8899aa', padding: '2rem', textAlign: 'center' }}>Loading...</div>;

  const def = data.definition;
  const fourCases = data.four_cases;

  // Calculate deltaG
  const dH = parseFloat(deltaH) || 0; // kJ/mol
  const dS = parseFloat(deltaS) || 0; // J/(mol*K)
  const tempK = tempC + 273.15;
  const deltaG = dH - (tempK * dS / 1000); // convert J to kJ

  // Equilibrium temperature (where deltaG = 0)
  const eqTemp = dS !== 0 ? (dH * 1000) / dS : null; // in K

  // K from deltaG: K = exp(-deltaG*1000 / (8.314 * T))
  const R = 8.314;
  const lnK = tempK > 0 ? (-deltaG * 1000) / (R * tempK) : 0;
  const K = Math.exp(Math.min(700, Math.max(-700, lnK))); // clamp to avoid overflow

  const isSpontaneous = deltaG < -0.5;
  const isEquilibrium = Math.abs(deltaG) < 0.5;

  // Gauge position: map deltaG from -200 to +200 onto 0% to 100%
  const gaugePos = Math.max(0, Math.min(100, ((deltaG + 200) / 400) * 100));

  return (
    <div>
      {/* Master Equation */}
      <div className="gibbs-master-equation">
        <div className="formula">{'\u0394'}G = {'\u0394'}H - T{'\u0394'}S</div>
        <div className="sub">
          {lang === 'de' ? def.explanation_de : def.explanation_en}
        </div>
      </div>

      {/* Four Cases */}
      <h3 className="thermo-section-header">{td('thermo.fourCases', lang)}</h3>
      <div className="gibbs-four-cases">
        {fourCases.map((c: any, i: number) => {
          const caseClass = i === 0 ? 'always-spontaneous' : i === 1 ? 'never-spontaneous' : i === 2 ? 'low-temp' : 'high-temp';
          return (
            <div key={i} className={`gibbs-case-card ${caseClass}`}>
              <div className="gibbs-case-signs">
                <span className="gibbs-sign" style={{ color: c.dh_sign === '-' ? '#ff6347' : '#4da6ff' }}>
                  {'\u0394'}H {c.dh_sign === '-' ? '< 0' : '> 0'}
                </span>
                <span className="gibbs-sign" style={{ color: c.ds_sign === '+' ? '#22c55e' : '#ef4444' }}>
                  {'\u0394'}S {c.ds_sign === '+' ? '> 0' : '< 0'}
                </span>
              </div>
              <h4>{lang === 'de' ? c.spontaneous_de : c.spontaneous_en}</h4>
              <p>{c.dg_en}</p>
              <div className="example">{lang === 'de' ? c.example_de : c.example_en}</div>
            </div>
          );
        })}
      </div>

      {/* Interactive Calculator */}
      <h3 className="thermo-section-header">{td('thermo.gibbsCalculator', lang)}</h3>
      <div className="gibbs-calculator">
        <div className="gibbs-calc-inputs">
          <div className="gibbs-calc-field">
            <label>{'\u0394'}H (kJ/mol)</label>
            <input
              type="number"
              value={deltaH}
              onChange={e => setDeltaH(e.target.value)}
              step="10"
            />
            <span className="unit">{lang === 'de' ? 'negativ = exotherm' : 'negative = exothermic'}</span>
          </div>
          <div className="gibbs-calc-field">
            <label>{'\u0394'}S (J/mol{'\u00b7'}K)</label>
            <input
              type="number"
              value={deltaS}
              onChange={e => setDeltaS(e.target.value)}
              step="10"
            />
            <span className="unit">{lang === 'de' ? 'positiv = mehr Unordnung' : 'positive = more disorder'}</span>
          </div>
          <div className="gibbs-calc-field">
            <label>T ({'\u00b0'}C)</label>
            <input
              type="number"
              value={tempC}
              onChange={e => setTempC(Number(e.target.value))}
              step="10"
            />
            <span className="unit">{tempK.toFixed(1)} K</span>
          </div>
        </div>

        {/* Temperature slider */}
        <div className="gibbs-temp-slider">
          <label>{td('thermo.temperature', lang)}:</label>
          <input
            type="range"
            min="-100"
            max="2000"
            value={tempC}
            onChange={e => setTempC(Number(e.target.value))}
          />
          <span className="gibbs-temp-value">{tempC}{'\u00b0'}C ({tempK.toFixed(0)} K)</span>
        </div>

        {/* Gauge */}
        <div className="gibbs-gauge">
          <div className="gibbs-gauge-pointer" style={{ left: `calc(${gaugePos}% - 2px)` }} />
        </div>
        <div className="gibbs-gauge-labels">
          <span>{'\u0394'}G {'\u226A'} 0</span>
          <span>{'\u0394'}G = 0</span>
          <span>{'\u0394'}G {'\u226B'} 0</span>
        </div>

        {/* Result */}
        <div className="gibbs-result">
          <div className={`gibbs-result-value ${isSpontaneous ? 'spontaneous' : isEquilibrium ? 'at-equilibrium' : 'not-spontaneous'}`}>
            {'\u0394'}G = {deltaG.toFixed(1)} kJ/mol
          </div>
          <div className={`gibbs-result-label ${isSpontaneous ? 'spontaneous' : isEquilibrium ? 'at-equilibrium' : 'not-spontaneous'}`}>
            {isSpontaneous
              ? (lang === 'de' ? 'Diese Reaktion ist SPONTAN bei dieser Temperatur!' : 'This reaction is SPONTANEOUS at this temperature!')
              : isEquilibrium
                ? (lang === 'de' ? 'Diese Reaktion ist IM GLEICHGEWICHT!' : 'This reaction is AT EQUILIBRIUM!')
                : (lang === 'de' ? 'Diese Reaktion ist NICHT SPONTAN bei dieser Temperatur' : 'This reaction is NOT SPONTANEOUS at this temperature')
            }
          </div>

          {/* Equilibrium temperature */}
          {eqTemp !== null && eqTemp > 0 && isFinite(eqTemp) && (
            <div className="gibbs-result-detail" style={{ marginTop: '0.5rem' }}>
              {td('thermo.equilibriumTemp', lang)}: T = {'\u0394'}H / {'\u0394'}S = {(eqTemp - 273.15).toFixed(1)}{'\u00b0'}C ({eqTemp.toFixed(1)} K)
            </div>
          )}
        </div>
      </div>

      {/* Connection to K */}
      <div className="gibbs-k-section">
        <h4>{td('thermo.connectionToK', lang)}</h4>
        <div className="gibbs-k-formula">
          {'\u0394'}G{'\u00b0'} = -RT ln(K)
        </div>
        <div className="gibbs-k-formula">
          K = e^(-{'\u0394'}G{'\u00b0'} / RT)
        </div>
        <div className="gibbs-k-result">
          {lang === 'de' ? 'Bei' : 'At'} T = {tempK.toFixed(0)} K, {'\u0394'}G = {deltaG.toFixed(1)} kJ/mol:
        </div>
        <div className="gibbs-k-result" style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffd700', marginTop: '0.3rem' }}>
          K = {K < 0.001 ? K.toExponential(2) : K > 1e6 ? K.toExponential(2) : K.toFixed(4)}
        </div>
        <div className="gibbs-k-result" style={{ marginTop: '0.3rem' }}>
          {K > 1
            ? (lang === 'de' ? 'K > 1: Produkte bevorzugt' : 'K > 1: Products favored')
            : K < 1
              ? (lang === 'de' ? 'K < 1: Edukte bevorzugt' : 'K < 1: Reactants favored')
              : (lang === 'de' ? 'K = 1: Gleichgewicht' : 'K = 1: At equilibrium')
          }
        </div>
      </div>
    </div>
  );
}
