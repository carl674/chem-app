import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

type GasTab = 'ideal' | 'combined' | 'dalton';

const R = 8.314; // J/(mol*K)

function toSI_P(val: number, unit: string): number {
  // Convert to Pa
  if (unit === 'atm') return val * 101325;
  if (unit === 'kPa') return val * 1000;
  return val; // Pa
}

function fromSI_P(val: number, unit: string): number {
  if (unit === 'atm') return val / 101325;
  if (unit === 'kPa') return val / 1000;
  return val;
}

function toSI_V(val: number, unit: string): number {
  // Convert to m^3
  if (unit === 'L') return val / 1000;
  if (unit === 'mL') return val / 1e6;
  return val;
}

function fromSI_V(val: number, unit: string): number {
  if (unit === 'L') return val * 1000;
  if (unit === 'mL') return val * 1e6;
  return val;
}

function toKelvin(val: number, unit: string): number {
  if (unit === 'C') return val + 273.15;
  return val; // K
}

function fromKelvin(val: number, unit: string): number {
  if (unit === 'C') return val - 273.15;
  return val;
}

export default function GasLawsCalc() {
  const { lang } = useLang();
  const [tab, setTab] = useState<GasTab>('ideal');

  return (
    <div className="solution-calc">
      <h2>{lang === 'de' ? 'Gasgesetze-Rechner' : 'Gas Laws Calculator'}</h2>

      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {(['ideal', 'combined', 'dalton'] as GasTab[]).map(t => (
          <button
            key={t}
            className={`tools-nav-sub ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
            style={{
              background: tab === t ? '#0a0a20' : '#101024',
              border: `1px solid ${tab === t ? '#00d4ff' : '#1c1c38'}`,
              color: tab === t ? '#00d4ff' : '#888',
              padding: '6px 14px',
              borderRadius: 6,
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {t === 'ideal' && (lang === 'de' ? 'Ideales Gasgesetz' : 'Ideal Gas Law')}
            {t === 'combined' && (lang === 'de' ? 'Kombiniertes Gasgesetz' : 'Combined Gas Law')}
            {t === 'dalton' && (lang === 'de' ? 'Dalton-Gesetz' : "Dalton's Law")}
          </button>
        ))}
      </div>

      {tab === 'ideal' && <IdealGasLaw lang={lang} />}
      {tab === 'combined' && <CombinedGasLaw lang={lang} />}
      {tab === 'dalton' && <DaltonLaw lang={lang} />}
    </div>
  );
}

/* ===== Ideal Gas Law ===== */
function IdealGasLaw({ lang }: { lang: string }) {
  const [P, setP] = useState('');
  const [V, setV] = useState('');
  const [n, setN] = useState('');
  const [T, setT] = useState('');
  const [pUnit, setPUnit] = useState('atm');
  const [vUnit, setVUnit] = useState('L');
  const [tUnit, setTUnit] = useState('K');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  function solve() {
    setError('');
    setResult(null);
    const vals = { P, V, n, T };
    const empty = (Object.keys(vals) as (keyof typeof vals)[]).filter(k => vals[k] === '');
    if (empty.length !== 1) {
      setError(lang === 'de' ? 'Genau ein Feld leer lassen' : 'Leave exactly one field empty');
      return;
    }
    const missing = empty[0];

    const pNum = P ? toSI_P(parseFloat(P), pUnit) : 0;
    const vNum = V ? toSI_V(parseFloat(V), vUnit) : 0;
    const nNum = n ? parseFloat(n) : 0;
    const tNum = T ? toKelvin(parseFloat(T), tUnit) : 0;

    let solved: number;
    let label: string;
    switch (missing) {
      case 'P':
        solved = (nNum * R * tNum) / vNum;
        solved = fromSI_P(solved, pUnit);
        label = `P = ${solved.toPrecision(6)} ${pUnit}`;
        setP(solved.toPrecision(6));
        break;
      case 'V':
        solved = (nNum * R * tNum) / pNum;
        solved = fromSI_V(solved, vUnit);
        label = `V = ${solved.toPrecision(6)} ${vUnit}`;
        setV(solved.toPrecision(6));
        break;
      case 'n':
        solved = (pNum * vNum) / (R * tNum);
        label = `n = ${solved.toPrecision(6)} mol`;
        setN(solved.toPrecision(6));
        break;
      case 'T':
        solved = (pNum * vNum) / (nNum * R);
        solved = fromKelvin(solved, tUnit);
        label = `T = ${solved.toPrecision(6)} ${tUnit === 'C' ? '\u00B0C' : 'K'}`;
        setT(solved.toPrecision(6));
        break;
    }
    setResult(label!);
  }

  return (
    <div className="calc-card">
      <h3>{lang === 'de' ? 'Ideales Gasgesetz' : 'Ideal Gas Law'}</h3>
      <div className="calc-formula">PV = nRT &nbsp;&nbsp; (R = 8.314 J/(mol&middot;K))</div>
      <p className="calc-hint">
        {lang === 'de' ? 'Lasse ein Feld leer um es zu berechnen' : 'Leave one field empty to solve for it'}
      </p>

      <div className="calc-inputs-col">
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <div className="calc-input-group" style={{ flex: 1 }}>
            <label>P ({lang === 'de' ? 'Druck' : 'Pressure'})</label>
            <input type="number" step="any" value={P} onChange={e => setP(e.target.value)} placeholder="?" />
          </div>
          <select value={pUnit} onChange={e => setPUnit(e.target.value)}
            style={{ background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '6px', fontSize: '0.82rem' }}>
            <option value="atm">atm</option>
            <option value="kPa">kPa</option>
            <option value="Pa">Pa</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <div className="calc-input-group" style={{ flex: 1 }}>
            <label>V ({lang === 'de' ? 'Volumen' : 'Volume'})</label>
            <input type="number" step="any" value={V} onChange={e => setV(e.target.value)} placeholder="?" />
          </div>
          <select value={vUnit} onChange={e => setVUnit(e.target.value)}
            style={{ background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '6px', fontSize: '0.82rem' }}>
            <option value="L">L</option>
            <option value="mL">mL</option>
          </select>
        </div>

        <div className="calc-input-group">
          <label>n ({lang === 'de' ? 'Stoffmenge' : 'Moles'}, mol)</label>
          <input type="number" step="any" value={n} onChange={e => setN(e.target.value)} placeholder="?" />
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <div className="calc-input-group" style={{ flex: 1 }}>
            <label>T ({lang === 'de' ? 'Temperatur' : 'Temperature'})</label>
            <input type="number" step="any" value={T} onChange={e => setT(e.target.value)} placeholder="?" />
          </div>
          <select value={tUnit} onChange={e => setTUnit(e.target.value)}
            style={{ background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '6px', fontSize: '0.82rem' }}>
            <option value="K">K</option>
            <option value="C">&deg;C</option>
          </select>
        </div>
      </div>

      <button className="calc-btn" onClick={solve}>
        {lang === 'de' ? 'Berechnen' : 'Calculate'}
      </button>

      {result && (
        <div className="calc-result">
          <div className="calc-result-row"><strong>{result}</strong></div>
        </div>
      )}
      {error && <div className="calc-error">{error}</div>}
    </div>
  );
}

/* ===== Combined Gas Law ===== */
function CombinedGasLaw({ lang }: { lang: string }) {
  const [P1, setP1] = useState('');
  const [V1, setV1] = useState('');
  const [T1, setT1] = useState('');
  const [P2, setP2] = useState('');
  const [V2, setV2] = useState('');
  const [T2, setT2] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  function solve() {
    setError('');
    setResult(null);
    const vals = { P1, V1, T1, P2, V2, T2 };
    const empty = (Object.keys(vals) as (keyof typeof vals)[]).filter(k => vals[k] === '');
    if (empty.length !== 1) {
      setError(lang === 'de' ? 'Genau ein Feld leer lassen' : 'Leave exactly one field empty');
      return;
    }
    const m = empty[0];

    const p1 = parseFloat(P1) || 0;
    const v1 = parseFloat(V1) || 0;
    const t1 = parseFloat(T1) || 0;
    const p2 = parseFloat(P2) || 0;
    const v2 = parseFloat(V2) || 0;
    const t2 = parseFloat(T2) || 0;

    // P1*V1/T1 = P2*V2/T2
    let solved: number;
    let label: string;
    switch (m) {
      case 'P1': solved = (p2 * v2 * t1) / (t2 * v1); label = `P1 = ${solved.toPrecision(6)}`; setP1(solved.toPrecision(6)); break;
      case 'V1': solved = (p2 * v2 * t1) / (t2 * p1); label = `V1 = ${solved.toPrecision(6)}`; setV1(solved.toPrecision(6)); break;
      case 'T1': solved = (p1 * v1 * t2) / (p2 * v2); label = `T1 = ${solved.toPrecision(6)}`; setT1(solved.toPrecision(6)); break;
      case 'P2': solved = (p1 * v1 * t2) / (t1 * v2); label = `P2 = ${solved.toPrecision(6)}`; setP2(solved.toPrecision(6)); break;
      case 'V2': solved = (p1 * v1 * t2) / (t1 * p2); label = `V2 = ${solved.toPrecision(6)}`; setV2(solved.toPrecision(6)); break;
      case 'T2': solved = (p2 * v2 * t1) / (p1 * v1); label = `T2 = ${solved.toPrecision(6)}`; setT2(solved.toPrecision(6)); break;
    }
    setResult(label!);
  }

  const fields = [
    { label: 'P1', val: P1, set: setP1 },
    { label: 'V1', val: V1, set: setV1 },
    { label: 'T1 (K)', val: T1, set: setT1 },
    { label: 'P2', val: P2, set: setP2 },
    { label: 'V2', val: V2, set: setV2 },
    { label: 'T2 (K)', val: T2, set: setT2 },
  ];

  return (
    <div className="calc-card">
      <h3>{lang === 'de' ? 'Kombiniertes Gasgesetz' : 'Combined Gas Law'}</h3>
      <div className="calc-formula">
        P<sub>1</sub>V<sub>1</sub> / T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> / T<sub>2</sub>
      </div>
      <p className="calc-hint">
        {lang === 'de' ? 'Lasse ein Feld leer um es zu berechnen. Gleiche Einheiten verwenden.' : 'Leave one field empty to solve. Use consistent units.'}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {fields.map(f => (
          <div className="calc-input-group" key={f.label}>
            <label>{f.label}</label>
            <input type="number" step="any" value={f.val} onChange={e => f.set(e.target.value)} placeholder="?" />
          </div>
        ))}
      </div>

      <button className="calc-btn" onClick={solve} style={{ marginTop: 12 }}>
        {lang === 'de' ? 'Berechnen' : 'Calculate'}
      </button>

      {result && (
        <div className="calc-result">
          <div className="calc-result-row"><strong>{result}</strong></div>
        </div>
      )}
      {error && <div className="calc-error">{error}</div>}
    </div>
  );
}

/* ===== Dalton's Law ===== */
function DaltonLaw({ lang }: { lang: string }) {
  const [gases, setGases] = useState([{ name: '', pressure: '' }, { name: '', pressure: '' }]);
  const [total, setTotal] = useState<number | null>(null);

  function updateGas(idx: number, field: 'name' | 'pressure', val: string) {
    setGases(prev => prev.map((g, i) => i === idx ? { ...g, [field]: val } : g));
  }

  function addGas() {
    setGases(prev => [...prev, { name: '', pressure: '' }]);
  }

  function removeGas(idx: number) {
    if (gases.length <= 2) return;
    setGases(prev => prev.filter((_, i) => i !== idx));
  }

  function calculate() {
    const sum = gases.reduce((acc, g) => acc + (parseFloat(g.pressure) || 0), 0);
    setTotal(sum);
  }

  return (
    <div className="calc-card">
      <h3>{lang === 'de' ? 'Dalton-Gesetz der Partialdrucke' : "Dalton's Law of Partial Pressures"}</h3>
      <div className="calc-formula">
        P<sub>total</sub> = P<sub>1</sub> + P<sub>2</sub> + P<sub>3</sub> + ...
      </div>

      <div className="calc-inputs-col">
        {gases.map((g, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
            <div className="calc-input-group" style={{ flex: 1 }}>
              <label>{lang === 'de' ? 'Gas' : 'Gas'} {i + 1}</label>
              <input
                type="text"
                value={g.name}
                onChange={e => updateGas(i, 'name', e.target.value)}
                placeholder={lang === 'de' ? 'Name (optional)' : 'Name (optional)'}
                style={{ width: '100%' }}
              />
            </div>
            <div className="calc-input-group">
              <label>P<sub>{i + 1}</sub></label>
              <input
                type="number"
                step="any"
                value={g.pressure}
                onChange={e => updateGas(i, 'pressure', e.target.value)}
                placeholder="0"
              />
            </div>
            {gases.length > 2 && (
              <button
                onClick={() => removeGas(i)}
                style={{
                  background: 'none', border: '1px solid #443333', color: '#ff6b6b',
                  borderRadius: 4, padding: '5px 8px', cursor: 'pointer', fontSize: '0.8rem',
                  marginBottom: 1,
                }}
              >
                &times;
              </button>
            )}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button
          onClick={addGas}
          style={{
            background: '#0a0a20', border: '1px solid #222244', color: '#888',
            padding: '6px 14px', borderRadius: 6, fontSize: '0.8rem', cursor: 'pointer',
          }}
        >
          + {lang === 'de' ? 'Gas hinzufuegen' : 'Add Gas'}
        </button>
        <button className="calc-btn" onClick={calculate}>
          {lang === 'de' ? 'Berechnen' : 'Calculate'}
        </button>
      </div>

      {total !== null && (
        <div className="calc-result">
          <div className="calc-result-row">
            P<sub>total</sub> = <strong>{total.toPrecision(6)}</strong>
          </div>
          {gases.filter(g => parseFloat(g.pressure)).map((g, i) => {
            const pVal = parseFloat(g.pressure) || 0;
            const pct = total > 0 ? ((pVal / total) * 100).toFixed(1) : '0';
            return (
              <div className="calc-result-row" key={i} style={{ fontSize: '0.82rem' }}>
                {g.name || `Gas ${i + 1}`}: {pVal} ({pct}%)
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
