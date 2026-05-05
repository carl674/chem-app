import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

type ColligativeTab = 'boiling' | 'freezing' | 'osmotic' | 'raoult';

interface Solvent {
  name: string;
  nameDe: string;
  Kb: number;
  Kf: number;
  bpNormal: number; // normal boiling point in C
  fpNormal: number; // normal freezing point in C
}

const SOLVENTS: Solvent[] = [
  { name: 'Water', nameDe: 'Wasser', Kb: 0.512, Kf: 1.86, bpNormal: 100, fpNormal: 0 },
  { name: 'Ethanol', nameDe: 'Ethanol', Kb: 1.22, Kf: 1.99, bpNormal: 78.37, fpNormal: -114.1 },
  { name: 'Benzene', nameDe: 'Benzol', Kb: 2.53, Kf: 5.12, bpNormal: 80.1, fpNormal: 5.5 },
  { name: 'Chloroform', nameDe: 'Chloroform', Kb: 3.63, Kf: 4.68, bpNormal: 61.2, fpNormal: -63.5 },
  { name: 'Cyclohexane', nameDe: 'Cyclohexan', Kb: 2.79, Kf: 20.0, bpNormal: 80.7, fpNormal: 6.5 },
];

interface CommonSolute {
  name: string;
  i: number;
}

const COMMON_SOLUTES: CommonSolute[] = [
  { name: 'NaCl', i: 2 },
  { name: 'CaCl2', i: 3 },
  { name: 'MgSO4', i: 2 },
  { name: 'KBr', i: 2 },
  { name: 'AlCl3', i: 4 },
  { name: 'Glucose (C6H12O6)', i: 1 },
  { name: 'Sucrose (C12H22O11)', i: 1 },
  { name: 'Urea (CH4N2O)', i: 1 },
];

export default function ColligativeCalc() {
  const { lang } = useLang();
  const [tab, setTab] = useState<ColligativeTab>('boiling');

  return (
    <div className="solution-calc">
      <h2>{lang === 'de' ? 'Kolligative Eigenschaften' : 'Colligative Properties Calculator'}</h2>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {([
          { id: 'boiling' as ColligativeTab, en: 'Boiling Point Elevation', de: 'Siedepunktserhoehung' },
          { id: 'freezing' as ColligativeTab, en: 'Freezing Point Depression', de: 'Gefrierpunktserniedrigung' },
          { id: 'osmotic' as ColligativeTab, en: 'Osmotic Pressure', de: 'Osmotischer Druck' },
          { id: 'raoult' as ColligativeTab, en: "Raoult's Law", de: 'Raoultsches Gesetz' },
        ]).map(t => (
          <button
            key={t.id}
            className={`tools-nav-sub ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
            style={{
              background: tab === t.id ? '#0a0a20' : '#101024',
              border: `1px solid ${tab === t.id ? '#00d4ff' : '#1c1c38'}`,
              color: tab === t.id ? '#00d4ff' : '#888',
              padding: '6px 14px',
              borderRadius: 6,
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {lang === 'de' ? t.de : t.en}
          </button>
        ))}
      </div>

      {tab === 'boiling' && <BoilingPointElevation />}
      {tab === 'freezing' && <FreezingPointDepression />}
      {tab === 'osmotic' && <OsmoticPressure />}
      {tab === 'raoult' && <RaoultLaw />}
    </div>
  );
}

/* ===== Shared solute i-factor selector ===== */
function SoluteSelector({ i, setI }: { i: string; setI: (v: string) => void }) {
  const { lang } = useLang();
  return (
    <div className="calc-input-group">
      <label>{lang === 'de' ? "van't Hoff Faktor (i)" : "van't Hoff factor (i)"}</label>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <input type="number" step="1" min="1" value={i} onChange={e => setI(e.target.value)} style={{ width: 60 }} />
        <select
          onChange={e => { if (e.target.value) setI(e.target.value); }}
          style={{
            background: '#080814', border: '1px solid #222244', borderRadius: 4,
            color: '#aaa', padding: '5px 6px', fontSize: '0.78rem', outline: 'none',
          }}
          defaultValue=""
        >
          <option value="" disabled>{lang === 'de' ? 'Gebraeuchliche...' : 'Common...'}</option>
          {COMMON_SOLUTES.map(s => (
            <option key={s.name} value={s.i}>{s.name} (i={s.i})</option>
          ))}
        </select>
      </div>
    </div>
  );
}

/* ===== Boiling Point Elevation ===== */
function BoilingPointElevation() {
  const { lang } = useLang();
  const [solventIdx, setSolventIdx] = useState(0);
  const [iVal, setIVal] = useState('1');
  const [molality, setMolality] = useState('');
  const [result, setResult] = useState<{ dTb: number; newBp: number; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  const solvent = SOLVENTS[solventIdx];

  function calculate() {
    setError('');
    setResult(null);
    const i = parseFloat(iVal);
    const m = parseFloat(molality);
    if (isNaN(i) || isNaN(m)) {
      setError(lang === 'de' ? 'Bitte alle Felder ausfuellen' : 'Please fill in all fields');
      return;
    }
    if (m < 0 || i < 1) {
      setError(lang === 'de' ? 'Ungueltige Werte' : 'Invalid values');
      return;
    }

    const dTb = i * solvent.Kb * m;
    const newBp = solvent.bpNormal + dTb;
    const steps = [
      `\u0394Tb = i \u00D7 Kb \u00D7 m`,
      `\u0394Tb = ${i} \u00D7 ${solvent.Kb} \u00D7 ${m}`,
      `\u0394Tb = ${dTb.toFixed(4)} \u00B0C`,
      `${lang === 'de' ? 'Neuer Siedepunkt' : 'New boiling point'} = ${solvent.bpNormal} + ${dTb.toFixed(4)} = ${newBp.toFixed(4)} \u00B0C`,
    ];
    setResult({ dTb, newBp, steps });
  }

  return (
    <div className="calc-grid">
      <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
        <h3>{lang === 'de' ? 'Siedepunktserhoehung' : 'Boiling Point Elevation'}</h3>
        <div className="calc-formula">{'\u0394Tb = i \u00D7 Kb \u00D7 m'}</div>

        <div className="calc-inputs-col">
          <div className="calc-input-group">
            <label>{lang === 'de' ? 'Loesungsmittel' : 'Solvent'}</label>
            <select
              value={solventIdx}
              onChange={e => setSolventIdx(Number(e.target.value))}
              style={{
                background: '#080814', border: '1px solid #222244', borderRadius: 6,
                color: '#e0e0e0', padding: '8px 10px', fontSize: '0.85rem', outline: 'none',
              }}
            >
              {SOLVENTS.map((s, i) => (
                <option key={i} value={i}>
                  {lang === 'de' ? s.nameDe : s.name} (Kb = {s.Kb} {'\u00B0C/m'})
                </option>
              ))}
            </select>
          </div>

          <div className="calc-inputs" style={{ flexWrap: 'wrap' }}>
            <SoluteSelector i={iVal} setI={setIVal} />
            <div className="calc-input-group">
              <label>{lang === 'de' ? 'Molalitaet m (mol/kg)' : 'Molality m (mol/kg)'}</label>
              <input type="number" step="0.01" value={molality} onChange={e => setMolality(e.target.value)} placeholder="e.g. 0.5" />
            </div>
            <button className="calc-btn" onClick={calculate}>
              {lang === 'de' ? 'Berechnen' : 'Calculate'}
            </button>
          </div>
        </div>

        {error && <div className="calc-error">{error}</div>}
        {result && (
          <div className="calc-result">
            <div className="calc-result-row"><strong>{'\u0394Tb'} = {result.dTb.toFixed(4)} {'\u00B0C'}</strong></div>
            <div className="calc-result-row">
              {lang === 'de' ? 'Neuer Siedepunkt' : 'New boiling point'}: <strong>{result.newBp.toFixed(2)} {'\u00B0C'}</strong>
            </div>
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: '0.75rem', color: '#667', marginBottom: 4 }}>
                {lang === 'de' ? 'Schrittweise:' : 'Step-by-step:'}
              </div>
              {result.steps.map((s, i) => (
                <div key={i} className="calc-result-row" style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}>{s}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Freezing Point Depression ===== */
function FreezingPointDepression() {
  const { lang } = useLang();
  const [solventIdx, setSolventIdx] = useState(0);
  const [iVal, setIVal] = useState('1');
  const [molality, setMolality] = useState('');
  const [result, setResult] = useState<{ dTf: number; newFp: number; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  const solvent = SOLVENTS[solventIdx];

  function calculate() {
    setError('');
    setResult(null);
    const i = parseFloat(iVal);
    const m = parseFloat(molality);
    if (isNaN(i) || isNaN(m)) {
      setError(lang === 'de' ? 'Bitte alle Felder ausfuellen' : 'Please fill in all fields');
      return;
    }

    const dTf = i * solvent.Kf * m;
    const newFp = solvent.fpNormal - dTf;
    const steps = [
      `\u0394Tf = i \u00D7 Kf \u00D7 m`,
      `\u0394Tf = ${i} \u00D7 ${solvent.Kf} \u00D7 ${m}`,
      `\u0394Tf = ${dTf.toFixed(4)} \u00B0C`,
      `${lang === 'de' ? 'Neuer Gefrierpunkt' : 'New freezing point'} = ${solvent.fpNormal} - ${dTf.toFixed(4)} = ${newFp.toFixed(4)} \u00B0C`,
    ];
    setResult({ dTf, newFp, steps });
  }

  return (
    <div className="calc-grid">
      <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
        <h3>{lang === 'de' ? 'Gefrierpunktserniedrigung' : 'Freezing Point Depression'}</h3>
        <div className="calc-formula">{'\u0394Tf = i \u00D7 Kf \u00D7 m'}</div>

        <div className="calc-inputs-col">
          <div className="calc-input-group">
            <label>{lang === 'de' ? 'Loesungsmittel' : 'Solvent'}</label>
            <select
              value={solventIdx}
              onChange={e => setSolventIdx(Number(e.target.value))}
              style={{
                background: '#080814', border: '1px solid #222244', borderRadius: 6,
                color: '#e0e0e0', padding: '8px 10px', fontSize: '0.85rem', outline: 'none',
              }}
            >
              {SOLVENTS.map((s, i) => (
                <option key={i} value={i}>
                  {lang === 'de' ? s.nameDe : s.name} (Kf = {s.Kf} {'\u00B0C/m'})
                </option>
              ))}
            </select>
          </div>

          <div className="calc-inputs" style={{ flexWrap: 'wrap' }}>
            <SoluteSelector i={iVal} setI={setIVal} />
            <div className="calc-input-group">
              <label>{lang === 'de' ? 'Molalitaet m (mol/kg)' : 'Molality m (mol/kg)'}</label>
              <input type="number" step="0.01" value={molality} onChange={e => setMolality(e.target.value)} placeholder="e.g. 0.5" />
            </div>
            <button className="calc-btn" onClick={calculate}>
              {lang === 'de' ? 'Berechnen' : 'Calculate'}
            </button>
          </div>
        </div>

        {error && <div className="calc-error">{error}</div>}
        {result && (
          <div className="calc-result">
            <div className="calc-result-row"><strong>{'\u0394Tf'} = {result.dTf.toFixed(4)} {'\u00B0C'}</strong></div>
            <div className="calc-result-row">
              {lang === 'de' ? 'Neuer Gefrierpunkt' : 'New freezing point'}: <strong>{result.newFp.toFixed(2)} {'\u00B0C'}</strong>
            </div>
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: '0.75rem', color: '#667', marginBottom: 4 }}>
                {lang === 'de' ? 'Schrittweise:' : 'Step-by-step:'}
              </div>
              {result.steps.map((s, i) => (
                <div key={i} className="calc-result-row" style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}>{s}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Osmotic Pressure ===== */
function OsmoticPressure() {
  const { lang } = useLang();
  const [iVal, setIVal] = useState('1');
  const [molarity, setMolarity] = useState('');
  const [temp, setTemp] = useState('298.15');
  const [result, setResult] = useState<{ pi: number; piAtm: number; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  function calculate() {
    setError('');
    setResult(null);
    const i = parseFloat(iVal);
    const M = parseFloat(molarity);
    const T = parseFloat(temp);
    if (isNaN(i) || isNaN(M) || isNaN(T)) {
      setError(lang === 'de' ? 'Bitte alle Felder ausfuellen' : 'Please fill in all fields');
      return;
    }
    if (T <= 0) {
      setError(lang === 'de' ? 'Temperatur muss > 0 K sein' : 'Temperature must be > 0 K');
      return;
    }

    const R = 0.08206; // L*atm/(mol*K)
    const pi = i * M * R * T;
    const steps = [
      `\u03C0 = iMRT`,
      `\u03C0 = ${i} \u00D7 ${M} \u00D7 ${R} \u00D7 ${T}`,
      `\u03C0 = ${pi.toFixed(4)} atm`,
      `\u03C0 = ${(pi * 101.325).toFixed(2)} kPa`,
    ];
    setResult({ pi, piAtm: pi, steps });
  }

  return (
    <div className="calc-grid">
      <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
        <h3>{lang === 'de' ? 'Osmotischer Druck' : 'Osmotic Pressure'}</h3>
        <div className="calc-formula">{'\u03C0 = iMRT'}</div>

        <div className="calc-inputs" style={{ flexWrap: 'wrap' }}>
          <SoluteSelector i={iVal} setI={setIVal} />
          <div className="calc-input-group">
            <label>{lang === 'de' ? 'Molaritaet M (mol/L)' : 'Molarity M (mol/L)'}</label>
            <input type="number" step="0.01" value={molarity} onChange={e => setMolarity(e.target.value)} placeholder="e.g. 0.1" />
          </div>
          <div className="calc-input-group">
            <label>{lang === 'de' ? 'Temperatur T (K)' : 'Temperature T (K)'}</label>
            <input type="number" step="0.1" value={temp} onChange={e => setTemp(e.target.value)} placeholder="298.15" />
          </div>
          <button className="calc-btn" onClick={calculate}>
            {lang === 'de' ? 'Berechnen' : 'Calculate'}
          </button>
        </div>

        {error && <div className="calc-error">{error}</div>}
        {result && (
          <div className="calc-result">
            <div className="calc-result-row"><strong>{'\u03C0'} = {result.pi.toFixed(4)} atm</strong></div>
            <div className="calc-result-row">{'\u03C0'} = {(result.pi * 101.325).toFixed(2)} kPa</div>
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: '0.75rem', color: '#667', marginBottom: 4 }}>
                {lang === 'de' ? 'Schrittweise:' : 'Step-by-step:'}
              </div>
              {result.steps.map((s, i) => (
                <div key={i} className="calc-result-row" style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}>{s}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Raoult's Law ===== */
function RaoultLaw() {
  const { lang } = useLang();
  const [mode, setMode] = useState<'mole' | 'mass'>('mole');
  const [xSolvent, setXSolvent] = useState('');
  const [pPure, setPPure] = useState('');
  // mass mode
  const [massSolute, setMassSolute] = useState('');
  const [mwSolute, setMwSolute] = useState('');
  const [massSolvent, setMassSolvent] = useState('');
  const [mwSolvent, setMwSolvent] = useState('18.015'); // water by default
  const [result, setResult] = useState<{ P: number; dP: number; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  function calculate() {
    setError('');
    setResult(null);
    const P0 = parseFloat(pPure);
    if (isNaN(P0)) {
      setError(lang === 'de' ? 'Reindampfdruck erforderlich' : 'Pure solvent vapor pressure required');
      return;
    }

    const steps: string[] = [];

    if (mode === 'mole') {
      const X = parseFloat(xSolvent);
      if (isNaN(X) || X < 0 || X > 1) {
        setError(lang === 'de' ? 'Molenbruch muss zwischen 0 und 1 liegen' : 'Mole fraction must be between 0 and 1');
        return;
      }
      steps.push(`P = X_solvent \u00D7 P\u00B0_solvent`);
      steps.push(`P = ${X} \u00D7 ${P0}`);
      const P = X * P0;
      steps.push(`P = ${P.toFixed(4)} torr`);
      const dP = P0 - P;
      steps.push(`\u0394P = P\u00B0 - P = ${P0} - ${P.toFixed(4)} = ${dP.toFixed(4)} torr`);
      setResult({ P, dP, steps });
    } else {
      const gSolute = parseFloat(massSolute);
      const mwSol = parseFloat(mwSolute);
      const gSolvent = parseFloat(massSolvent);
      const mwSolv = parseFloat(mwSolvent);
      if (isNaN(gSolute) || isNaN(mwSol) || isNaN(gSolvent) || isNaN(mwSolv)) {
        setError(lang === 'de' ? 'Bitte alle Felder ausfuellen' : 'Please fill in all fields');
        return;
      }
      if (mwSol <= 0 || mwSolv <= 0) {
        setError(lang === 'de' ? 'Molmassen muessen positiv sein' : 'Molar masses must be positive');
        return;
      }
      const molSolute = gSolute / mwSol;
      const molSolvent = gSolvent / mwSolv;
      const X = molSolvent / (molSolvent + molSolute);

      steps.push(`mol solute = ${gSolute} / ${mwSol} = ${molSolute.toFixed(4)} mol`);
      steps.push(`mol solvent = ${gSolvent} / ${mwSolv} = ${molSolvent.toFixed(4)} mol`);
      steps.push(`X_solvent = ${molSolvent.toFixed(4)} / (${molSolvent.toFixed(4)} + ${molSolute.toFixed(4)}) = ${X.toFixed(6)}`);
      steps.push(`P = X_solvent \u00D7 P\u00B0 = ${X.toFixed(6)} \u00D7 ${P0} = ${(X * P0).toFixed(4)} torr`);
      const P = X * P0;
      const dP = P0 - P;
      steps.push(`\u0394P = ${P0} - ${P.toFixed(4)} = ${dP.toFixed(4)} torr`);
      setResult({ P, dP, steps });
    }
  }

  return (
    <div className="calc-grid">
      <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
        <h3>{lang === 'de' ? 'Raoultsches Gesetz (Dampfdruckerniedrigung)' : "Raoult's Law (Vapor Pressure Lowering)"}</h3>
        <div className="calc-formula">P = X_solvent {'\u00D7'} P{'\u00B0'}_solvent</div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <button
            className="calc-btn"
            style={{ background: mode === 'mole' ? '#00d4ff' : '#1a1a34', color: mode === 'mole' ? '#060610' : '#888' }}
            onClick={() => setMode('mole')}
          >
            {lang === 'de' ? 'Molenbruch eingeben' : 'Enter Mole Fraction'}
          </button>
          <button
            className="calc-btn"
            style={{ background: mode === 'mass' ? '#00d4ff' : '#1a1a34', color: mode === 'mass' ? '#060610' : '#888' }}
            onClick={() => setMode('mass')}
          >
            {lang === 'de' ? 'Massen eingeben' : 'Enter Masses'}
          </button>
        </div>

        <div className="calc-inputs" style={{ flexWrap: 'wrap' }}>
          <div className="calc-input-group">
            <label>P{'\u00B0'} solvent (torr)</label>
            <input type="number" step="0.1" value={pPure} onChange={e => setPPure(e.target.value)} placeholder="e.g. 23.8" />
          </div>

          {mode === 'mole' ? (
            <div className="calc-input-group">
              <label>X_solvent</label>
              <input type="number" step="0.001" value={xSolvent} onChange={e => setXSolvent(e.target.value)} placeholder="e.g. 0.95" />
            </div>
          ) : (
            <>
              <div className="calc-input-group">
                <label>{lang === 'de' ? 'Masse Stoff (g)' : 'Solute mass (g)'}</label>
                <input type="number" step="0.1" value={massSolute} onChange={e => setMassSolute(e.target.value)} placeholder="e.g. 10" />
              </div>
              <div className="calc-input-group">
                <label>{lang === 'de' ? 'MW Stoff (g/mol)' : 'Solute MW (g/mol)'}</label>
                <input type="number" step="0.01" value={mwSolute} onChange={e => setMwSolute(e.target.value)} placeholder="e.g. 342.3" />
              </div>
              <div className="calc-input-group">
                <label>{lang === 'de' ? 'Masse Loesungsmittel (g)' : 'Solvent mass (g)'}</label>
                <input type="number" step="0.1" value={massSolvent} onChange={e => setMassSolvent(e.target.value)} placeholder="e.g. 100" />
              </div>
              <div className="calc-input-group">
                <label>{lang === 'de' ? 'MW Loesungsmittel (g/mol)' : 'Solvent MW (g/mol)'}</label>
                <input type="number" step="0.01" value={mwSolvent} onChange={e => setMwSolvent(e.target.value)} placeholder="18.015" />
              </div>
            </>
          )}

          <button className="calc-btn" onClick={calculate}>
            {lang === 'de' ? 'Berechnen' : 'Calculate'}
          </button>
        </div>

        {error && <div className="calc-error">{error}</div>}
        {result && (
          <div className="calc-result">
            <div className="calc-result-row"><strong>P = {result.P.toFixed(4)} torr</strong></div>
            <div className="calc-result-row">
              {lang === 'de' ? 'Dampfdruckerniedrigung' : 'Vapor pressure lowering'}: <strong>{'\u0394'}P = {result.dP.toFixed(4)} torr</strong>
            </div>
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: '0.75rem', color: '#667', marginBottom: 4 }}>
                {lang === 'de' ? 'Schrittweise:' : 'Step-by-step:'}
              </div>
              {result.steps.map((s, i) => (
                <div key={i} className="calc-result-row" style={{ fontFamily: 'monospace', fontSize: '0.82rem' }}>{s}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
