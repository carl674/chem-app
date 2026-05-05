import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

type BufferTab = 'hh' | 'prep' | 'capacity';

interface BufferSystem {
  name: string;
  nameDe: string;
  pKa: number;
  rangeMin: number;
  rangeMax: number;
  acid: string;
  conjugateBase: string;
  acidMW: number;   // g/mol
  baseMW: number;   // g/mol
}

const BUFFER_SYSTEMS: BufferSystem[] = [
  { name: 'Acetic acid / Sodium acetate', nameDe: 'Essigsaeure / Natriumacetat', pKa: 4.76, rangeMin: 3.7, rangeMax: 5.8, acid: 'CH3COOH', conjugateBase: 'CH3COONa', acidMW: 60.05, baseMW: 82.03 },
  { name: 'Phosphate (H2PO4- / HPO42-)', nameDe: 'Phosphat (H2PO4- / HPO42-)', pKa: 7.2, rangeMin: 5.8, rangeMax: 8.0, acid: 'NaH2PO4', conjugateBase: 'Na2HPO4', acidMW: 119.98, baseMW: 141.96 },
  { name: 'Tris buffer', nameDe: 'Tris-Puffer', pKa: 8.1, rangeMin: 7.0, rangeMax: 9.0, acid: 'Tris-HCl', conjugateBase: 'Tris base', acidMW: 157.60, baseMW: 121.14 },
  { name: 'Bicarbonate buffer', nameDe: 'Bicarbonat-Puffer', pKa: 6.35, rangeMin: 5.1, rangeMax: 7.5, acid: 'H2CO3', conjugateBase: 'NaHCO3', acidMW: 62.03, baseMW: 84.01 },
  { name: 'Ammonia / Ammonium', nameDe: 'Ammoniak / Ammonium', pKa: 9.25, rangeMin: 8.2, rangeMax: 10.2, acid: 'NH4Cl', conjugateBase: 'NH3', acidMW: 53.49, baseMW: 17.03 },
];

export default function BufferCalc() {
  const { lang } = useLang();
  const [tab, setTab] = useState<BufferTab>('hh');

  return (
    <div className="solution-calc">
      <h2>{lang === 'de' ? 'Puffer-Rechner' : 'Buffer Calculator'}</h2>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {([
          { id: 'hh' as BufferTab, en: 'Henderson-Hasselbalch', de: 'Henderson-Hasselbalch' },
          { id: 'prep' as BufferTab, en: 'Buffer Preparation', de: 'Puffer-Herstellung' },
          { id: 'capacity' as BufferTab, en: 'Buffer Capacity', de: 'Pufferkapazitaet' },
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

      {tab === 'hh' && <HendersonHasselbalch />}
      {tab === 'prep' && <BufferPrep />}
      {tab === 'capacity' && <BufferCapacity />}
    </div>
  );
}

/* ===== Henderson-Hasselbalch ===== */
function HendersonHasselbalch() {
  const { lang } = useLang();
  const [mode, setMode] = useState<'acid' | 'base'>('acid');
  const [pKa, setPKa] = useState('');
  const [concAcid, setConcAcid] = useState('');
  const [concBase, setConcBase] = useState('');
  const [result, setResult] = useState<{ pH: number; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  function calculate() {
    setError('');
    setResult(null);
    const pKaVal = parseFloat(pKa);
    const acidVal = parseFloat(concAcid);
    const baseVal = parseFloat(concBase);

    if (isNaN(pKaVal) || isNaN(acidVal) || isNaN(baseVal)) {
      setError(lang === 'de' ? 'Bitte alle Felder ausfuellen' : 'Please fill in all fields');
      return;
    }
    if (acidVal <= 0 || baseVal <= 0) {
      setError(lang === 'de' ? 'Konzentrationen muessen positiv sein' : 'Concentrations must be positive');
      return;
    }

    const steps: string[] = [];
    if (mode === 'acid') {
      steps.push(`pH = pKa + log([A\u207B]/[HA])`);
      steps.push(`pH = ${pKaVal.toFixed(2)} + log(${baseVal} / ${acidVal})`);
      const ratio = baseVal / acidVal;
      const logRatio = Math.log10(ratio);
      steps.push(`pH = ${pKaVal.toFixed(2)} + log(${ratio.toFixed(4)})`);
      steps.push(`pH = ${pKaVal.toFixed(2)} + (${logRatio.toFixed(4)})`);
      const pH = pKaVal + logRatio;
      steps.push(`pH = ${pH.toFixed(4)}`);
      setResult({ pH, steps });
    } else {
      steps.push(`pOH = pKb + log([BH\u207A]/[B])`);
      steps.push(`pOH = ${pKaVal.toFixed(2)} + log(${concAcid} / ${concBase})`);
      const ratio = acidVal / baseVal;
      const logRatio = Math.log10(ratio);
      steps.push(`pOH = ${pKaVal.toFixed(2)} + log(${ratio.toFixed(4)})`);
      steps.push(`pOH = ${pKaVal.toFixed(2)} + (${logRatio.toFixed(4)})`);
      const pOH = pKaVal + logRatio;
      steps.push(`pOH = ${pOH.toFixed(4)}`);
      const pH = 14 - pOH;
      steps.push(`pH = 14 - pOH = 14 - ${pOH.toFixed(4)} = ${pH.toFixed(4)}`);
      setResult({ pH, steps });
    }
  }

  return (
    <div className="calc-grid">
      <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
        <h3>Henderson-Hasselbalch</h3>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <button
            className="calc-btn"
            style={{ background: mode === 'acid' ? '#00d4ff' : '#1a1a34', color: mode === 'acid' ? '#060610' : '#888' }}
            onClick={() => setMode('acid')}
          >
            {lang === 'de' ? 'Saeurepuffer' : 'Acid Buffer'}
          </button>
          <button
            className="calc-btn"
            style={{ background: mode === 'base' ? '#00d4ff' : '#1a1a34', color: mode === 'base' ? '#060610' : '#888' }}
            onClick={() => setMode('base')}
          >
            {lang === 'de' ? 'Basenpuffer' : 'Base Buffer'}
          </button>
        </div>

        <div className="calc-formula">
          {mode === 'acid'
            ? 'pH = pKa + log([A\u207B] / [HA])'
            : 'pOH = pKb + log([BH\u207A] / [B])'}
        </div>

        <div className="calc-inputs" style={{ flexWrap: 'wrap' }}>
          <div className="calc-input-group">
            <label>{mode === 'acid' ? 'pKa' : 'pKb'}</label>
            <input type="number" step="0.01" value={pKa} onChange={e => setPKa(e.target.value)} placeholder="e.g. 4.76" />
          </div>
          <div className="calc-input-group">
            <label>{mode === 'acid' ? '[HA] (M)' : '[BH\u207A] (M)'}</label>
            <input type="number" step="0.001" value={concAcid} onChange={e => setConcAcid(e.target.value)} placeholder="e.g. 0.1" />
          </div>
          <div className="calc-input-group">
            <label>{mode === 'acid' ? '[A\u207B] (M)' : '[B] (M)'}</label>
            <input type="number" step="0.001" value={concBase} onChange={e => setConcBase(e.target.value)} placeholder="e.g. 0.15" />
          </div>
          <button className="calc-btn" onClick={calculate}>
            {lang === 'de' ? 'Berechnen' : 'Calculate'}
          </button>
        </div>

        {error && <div className="calc-error">{error}</div>}

        {result && (
          <div className="calc-result">
            <div className="calc-result-row"><strong>pH = {result.pH.toFixed(4)}</strong></div>
            <div style={{ marginTop: 8 }}>
              <div style={{ fontSize: '0.75rem', color: '#667', marginBottom: 4 }}>
                {lang === 'de' ? 'Schrittweise Berechnung:' : 'Step-by-step:'}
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

/* ===== Buffer Preparation ===== */
function BufferPrep() {
  const { lang } = useLang();
  const [systemIdx, setSystemIdx] = useState(0);
  const [targetPH, setTargetPH] = useState('');
  const [totalConc, setTotalConc] = useState('');
  const [volume, setVolume] = useState('');
  const [result, setResult] = useState<{ acidMol: number; baseMol: number; acidG: number; baseG: number; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  const sys = BUFFER_SYSTEMS[systemIdx];

  function calculate() {
    setError('');
    setResult(null);
    const pH = parseFloat(targetPH);
    const C = parseFloat(totalConc);
    const V = parseFloat(volume);

    if (isNaN(pH) || isNaN(C) || isNaN(V)) {
      setError(lang === 'de' ? 'Bitte alle Felder ausfuellen' : 'Please fill in all fields');
      return;
    }
    if (C <= 0 || V <= 0) {
      setError(lang === 'de' ? 'Werte muessen positiv sein' : 'Values must be positive');
      return;
    }
    if (pH < sys.rangeMin || pH > sys.rangeMax) {
      setError(lang === 'de'
        ? `pH ${pH} liegt ausserhalb des effektiven Bereichs (${sys.rangeMin}-${sys.rangeMax})`
        : `pH ${pH} is outside effective range (${sys.rangeMin}-${sys.rangeMax})`);
    }

    const steps: string[] = [];
    steps.push(`pH = pKa + log([A\u207B]/[HA])`);
    steps.push(`${pH.toFixed(2)} = ${sys.pKa} + log([A\u207B]/[HA])`);
    const logRatio = pH - sys.pKa;
    steps.push(`log([A\u207B]/[HA]) = ${logRatio.toFixed(4)}`);
    const ratio = Math.pow(10, logRatio);
    steps.push(`[A\u207B]/[HA] = 10^${logRatio.toFixed(4)} = ${ratio.toFixed(4)}`);
    steps.push(`[A\u207B] + [HA] = ${C} M (total concentration)`);
    const concHA = C / (1 + ratio);
    const concA = C - concHA;
    steps.push(`[HA] = ${C} / (1 + ${ratio.toFixed(4)}) = ${concHA.toFixed(4)} M`);
    steps.push(`[A\u207B] = ${C} - ${concHA.toFixed(4)} = ${concA.toFixed(4)} M`);

    const volL = V / 1000;
    const molAcid = concHA * volL;
    const molBase = concA * volL;
    steps.push(`Volume = ${V} mL = ${volL} L`);
    steps.push(`mol ${sys.acid} = ${concHA.toFixed(4)} x ${volL} = ${molAcid.toFixed(4)} mol`);
    steps.push(`mol ${sys.conjugateBase} = ${concA.toFixed(4)} x ${volL} = ${molBase.toFixed(4)} mol`);

    const gAcid = molAcid * sys.acidMW;
    const gBase = molBase * sys.baseMW;
    steps.push(`mass ${sys.acid} = ${molAcid.toFixed(4)} x ${sys.acidMW} = ${gAcid.toFixed(4)} g`);
    steps.push(`mass ${sys.conjugateBase} = ${molBase.toFixed(4)} x ${sys.baseMW} = ${gBase.toFixed(4)} g`);

    setResult({ acidMol: molAcid, baseMol: molBase, acidG: gAcid, baseG: gBase, steps });
  }

  return (
    <div className="calc-grid">
      <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
        <h3>{lang === 'de' ? 'Puffer-Herstellung' : 'Buffer Preparation Helper'}</h3>
        <div className="calc-hint">
          {lang === 'de'
            ? 'Waehle ein Puffersystem und gib den gewuenschten pH ein'
            : 'Select a buffer system and enter your desired pH'}
        </div>

        <div className="calc-inputs-col">
          <div className="calc-input-group">
            <label>{lang === 'de' ? 'Puffersystem' : 'Buffer System'}</label>
            <select
              value={systemIdx}
              onChange={e => setSystemIdx(Number(e.target.value))}
              style={{
                background: '#080814', border: '1px solid #222244', borderRadius: 6,
                color: '#e0e0e0', padding: '8px 10px', fontSize: '0.85rem', outline: 'none',
              }}
            >
              {BUFFER_SYSTEMS.map((s, i) => (
                <option key={i} value={i}>
                  {lang === 'de' ? s.nameDe : s.name} (pKa {s.pKa}, {lang === 'de' ? 'Bereich' : 'range'} {s.rangeMin}-{s.rangeMax})
                </option>
              ))}
            </select>
          </div>

          <div className="calc-inputs" style={{ flexWrap: 'wrap' }}>
            <div className="calc-input-group">
              <label>{lang === 'de' ? 'Ziel-pH' : 'Target pH'}</label>
              <input type="number" step="0.01" value={targetPH} onChange={e => setTargetPH(e.target.value)} placeholder="e.g. 7.4" />
            </div>
            <div className="calc-input-group">
              <label>{lang === 'de' ? 'Gesamtkonzentration (M)' : 'Total Concentration (M)'}</label>
              <input type="number" step="0.01" value={totalConc} onChange={e => setTotalConc(e.target.value)} placeholder="e.g. 0.1" />
            </div>
            <div className="calc-input-group">
              <label>{lang === 'de' ? 'Volumen (mL)' : 'Volume (mL)'}</label>
              <input type="number" step="1" value={volume} onChange={e => setVolume(e.target.value)} placeholder="e.g. 500" />
            </div>
            <button className="calc-btn" onClick={calculate}>
              {lang === 'de' ? 'Berechnen' : 'Calculate'}
            </button>
          </div>
        </div>

        {error && <div className="calc-error">{error}</div>}

        {result && (
          <div className="calc-result">
            <div className="calc-result-row" style={{ fontSize: '1rem', marginBottom: 6 }}>
              <strong>{lang === 'de' ? 'Rezept:' : 'Recipe:'}</strong>
            </div>
            <div className="calc-result-row">
              {sys.acid}: <strong>{result.acidG.toFixed(3)} g</strong> ({result.acidMol.toFixed(4)} mol)
            </div>
            <div className="calc-result-row">
              {sys.conjugateBase}: <strong>{result.baseG.toFixed(3)} g</strong> ({result.baseMol.toFixed(4)} mol)
            </div>
            <div className="calc-result-row" style={{ marginTop: 6, fontSize: '0.82rem', color: '#889' }}>
              {lang === 'de'
                ? `In ${volume} mL destilliertem Wasser loesen`
                : `Dissolve in ${volume} mL of distilled water`}
            </div>
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: '0.75rem', color: '#667', marginBottom: 4 }}>
                {lang === 'de' ? 'Schrittweise Berechnung:' : 'Step-by-step:'}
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

/* ===== Buffer Capacity ===== */
function BufferCapacity() {
  const { lang } = useLang();
  const [pKa, setPKa] = useState('');
  const [conc, setConc] = useState('');
  const [pH, setPH] = useState('');
  const [result, setResult] = useState<{ beta: number; steps: string[] } | null>(null);
  const [error, setError] = useState('');

  function calculate() {
    setError('');
    setResult(null);
    const pKaVal = parseFloat(pKa);
    const C = parseFloat(conc);
    const pHVal = parseFloat(pH);

    if (isNaN(pKaVal) || isNaN(C) || isNaN(pHVal)) {
      setError(lang === 'de' ? 'Bitte alle Felder ausfuellen' : 'Please fill in all fields');
      return;
    }
    if (C <= 0) {
      setError(lang === 'de' ? 'Konzentration muss positiv sein' : 'Concentration must be positive');
      return;
    }

    const steps: string[] = [];
    steps.push(`\u03B2 = 2.303 \u00D7 C \u00D7 Ka \u00D7 [H\u207A] / (Ka + [H\u207A])\u00B2`);

    const Ka = Math.pow(10, -pKaVal);
    steps.push(`Ka = 10^(-${pKaVal}) = ${Ka.toExponential(4)}`);

    const H = Math.pow(10, -pHVal);
    steps.push(`[H\u207A] = 10^(-${pHVal}) = ${H.toExponential(4)}`);

    const numerator = 2.303 * C * Ka * H;
    const denominator = Math.pow(Ka + H, 2);
    const beta = numerator / denominator;

    steps.push(`\u03B2 = 2.303 \u00D7 ${C} \u00D7 ${Ka.toExponential(4)} \u00D7 ${H.toExponential(4)} / (${Ka.toExponential(4)} + ${H.toExponential(4)})\u00B2`);
    steps.push(`\u03B2 = ${numerator.toExponential(4)} / ${denominator.toExponential(4)}`);
    steps.push(`\u03B2 = ${beta.toFixed(4)} mol/(L\u00B7pH)`);

    setResult({ beta, steps });
  }

  return (
    <div className="calc-grid">
      <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
        <h3>{lang === 'de' ? 'Pufferkapazitaet' : 'Buffer Capacity'}</h3>

        <div className="calc-formula">
          {'\u03B2 = 2.303 \u00D7 C \u00D7 Ka \u00D7 [H\u207A] / (Ka + [H\u207A])\u00B2'}
        </div>

        <div className="calc-inputs" style={{ flexWrap: 'wrap' }}>
          <div className="calc-input-group">
            <label>pKa</label>
            <input type="number" step="0.01" value={pKa} onChange={e => setPKa(e.target.value)} placeholder="e.g. 4.76" />
          </div>
          <div className="calc-input-group">
            <label>{lang === 'de' ? 'Pufferkonz. C (M)' : 'Buffer Conc. C (M)'}</label>
            <input type="number" step="0.01" value={conc} onChange={e => setConc(e.target.value)} placeholder="e.g. 0.1" />
          </div>
          <div className="calc-input-group">
            <label>pH</label>
            <input type="number" step="0.01" value={pH} onChange={e => setPH(e.target.value)} placeholder="e.g. 4.76" />
          </div>
          <button className="calc-btn" onClick={calculate}>
            {lang === 'de' ? 'Berechnen' : 'Calculate'}
          </button>
        </div>

        {error && <div className="calc-error">{error}</div>}

        {result && (
          <div className="calc-result">
            <div className="calc-result-row">
              <strong>{'\u03B2'} = {result.beta.toFixed(4)} mol/(L{'\u00B7'}pH)</strong>
            </div>
            <div style={{ marginTop: 8, fontSize: '0.82rem', color: '#889' }}>
              {lang === 'de'
                ? 'Hoehere Werte bedeuten groessere Widerstandsfaehigkeit gegen pH-Aenderungen'
                : 'Higher values mean greater resistance to pH changes'}
            </div>
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: '0.75rem', color: '#667', marginBottom: 4 }}>
                {lang === 'de' ? 'Schrittweise Berechnung:' : 'Step-by-step:'}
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
