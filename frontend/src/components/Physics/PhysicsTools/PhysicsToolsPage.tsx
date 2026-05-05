import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import './PhysicsTools.css';

/* ================================================================
   Types & sidebar config
   ================================================================ */
type Tab =
  | 'kinematics'
  | 'force'
  | 'energy'
  | 'momentum'
  | 'pressure'
  | 'density'
  | 'circular';

interface ToolEntry { id: Tab; en: string; de: string; icon: string }
interface ToolGroup { label_en: string; label_de: string; icon: string; tools: ToolEntry[] }

const TOOL_GROUPS: ToolGroup[] = [
  {
    label_en: 'Mechanics', label_de: 'Mechanik', icon: '\u2699',
    tools: [
      { id: 'kinematics', en: 'Kinematics', de: 'Kinematik', icon: '\u27A1' },
      { id: 'force', en: 'Force & Weight', de: 'Kraft & Gewicht', icon: '\u2B07' },
      { id: 'energy', en: 'Energy & Work', de: 'Energie & Arbeit', icon: '\u26A1' },
      { id: 'momentum', en: 'Momentum', de: 'Impuls', icon: '\uD83C\uDFB1' },
      { id: 'circular', en: 'Circular Motion', de: 'Kreisbewegung', icon: '\uD83D\uDD04' },
    ],
  },
  {
    label_en: 'Fluids & Matter', label_de: 'Fluide & Materie', icon: '\uD83C\uDF0A',
    tools: [
      { id: 'pressure', en: 'Pressure', de: 'Druck', icon: '\uD83D\uDCCF' },
      { id: 'density', en: 'Density', de: 'Dichte', icon: '\u2696' },
    ],
  },
];

/* ================================================================
   Tiny helpers
   ================================================================ */
const pf = (v: string) => { const n = parseFloat(v); return isNaN(n) ? undefined : n; };

function ResultBox({ lines }: { lines: string[] }) {
  if (!lines.length) return null;
  return (
    <div className="phys-calc-result">
      {lines.map((l, i) => <div key={i} dangerouslySetInnerHTML={{ __html: l }} />)}
    </div>
  );
}

function ErrBox({ msg }: { msg: string }) {
  if (!msg) return null;
  return <div className="phys-calc-error">{msg}</div>;
}

/* ================================================================
   1. Kinematics
   ================================================================ */
function KinematicsCalc({ lang }: { lang: string }) {
  const de = lang === 'de';
  const [u, setU] = useState('');
  const [v, setV] = useState('');
  const [a, setA] = useState('');
  const [t, setT] = useState('');
  const [s, setS] = useState('');
  const [res, setRes] = useState<string[]>([]);
  const [err, setErr] = useState('');

  const solve = () => {
    setErr(''); setRes([]);
    const vals = { u: pf(u), v: pf(v), a: pf(a), t: pf(t), s: pf(s) };
    const known = Object.entries(vals).filter(([, val]) => val !== undefined);
    if (known.length < 3) { setErr(de ? 'Mindestens 3 Werte eingeben.' : 'Enter at least 3 values.'); return; }

    const results: string[] = [];
    const { u: U, v: V, a: A, t: T, s: S } = vals;

    // Try to find unknowns
    let uu = U, vv = V, aa = A, tt = T, ss = S;

    // v = u + at
    if (vv === undefined && uu !== undefined && aa !== undefined && tt !== undefined) vv = uu + aa * tt;
    if (uu === undefined && vv !== undefined && aa !== undefined && tt !== undefined) uu = vv - aa * tt;
    if (aa === undefined && uu !== undefined && vv !== undefined && tt !== undefined && tt !== 0) aa = (vv - uu) / tt;
    if (tt === undefined && uu !== undefined && vv !== undefined && aa !== undefined && aa !== 0) tt = (vv - uu) / aa;

    // s = ut + 0.5at^2
    if (ss === undefined && uu !== undefined && aa !== undefined && tt !== undefined) ss = uu * tt + 0.5 * aa * tt * tt;
    if (uu === undefined && ss !== undefined && aa !== undefined && tt !== undefined && tt !== 0) uu = (ss - 0.5 * aa * tt * tt) / tt;

    // v^2 = u^2 + 2as
    if (vv === undefined && uu !== undefined && aa !== undefined && ss !== undefined) {
      const vsq = uu * uu + 2 * aa * ss;
      if (vsq >= 0) vv = Math.sqrt(vsq);
    }
    if (uu === undefined && vv !== undefined && aa !== undefined && ss !== undefined) {
      const usq = vv * vv - 2 * aa * ss;
      if (usq >= 0) uu = Math.sqrt(usq);
    }
    if (aa === undefined && uu !== undefined && vv !== undefined && ss !== undefined && ss !== 0) aa = (vv * vv - uu * uu) / (2 * ss);
    if (ss === undefined && uu !== undefined && vv !== undefined && aa !== undefined && aa !== 0) ss = (vv * vv - uu * uu) / (2 * aa);

    // s = 0.5(u+v)t
    if (ss === undefined && uu !== undefined && vv !== undefined && tt !== undefined) ss = 0.5 * (uu + vv) * tt;
    if (tt === undefined && uu !== undefined && vv !== undefined && ss !== undefined && (uu + vv) !== 0) tt = 2 * ss / (uu + vv);

    if (uu !== undefined) results.push(`<strong>u</strong> = ${uu.toFixed(4)} m/s`);
    if (vv !== undefined) results.push(`<strong>v</strong> = ${vv.toFixed(4)} m/s`);
    if (aa !== undefined) results.push(`<strong>a</strong> = ${aa.toFixed(4)} m/s\u00B2`);
    if (tt !== undefined) results.push(`<strong>t</strong> = ${tt.toFixed(4)} s`);
    if (ss !== undefined) results.push(`<strong>s</strong> = ${ss.toFixed(4)} m`);

    if (!results.length) setErr(de ? 'Konnte nicht loesen.' : 'Could not solve with given values.');
    else setRes(results);
  };

  return (
    <div className="phys-calc">
      <h2>{de ? 'Kinematik' : 'Kinematics'}</h2>
      <p className="phys-calc-sub">{de ? 'SUVAT-Gleichungen -- lasse Unbekannte leer' : 'SUVAT equations -- leave unknowns empty'}</p>
      <div className="phys-calc-card">
        <div className="phys-calc-formula">v = u + at &nbsp;|&nbsp; s = ut + \u00BDat\u00B2 &nbsp;|&nbsp; v\u00B2 = u\u00B2 + 2as &nbsp;|&nbsp; s = \u00BD(u+v)t</div>
        <div className="phys-calc-hint">{de ? 'Mindestens 3 Werte eingeben' : 'Enter at least 3 values'}</div>
        <div className="phys-calc-inputs">
          <div className="phys-calc-field">
            <label>u ({de ? 'Anfangsgeschw.' : 'initial vel.'}) m/s</label>
            <input value={u} onChange={e => setU(e.target.value)} placeholder="?" />
          </div>
          <div className="phys-calc-field">
            <label>v ({de ? 'Endgeschw.' : 'final vel.'}) m/s</label>
            <input value={v} onChange={e => setV(e.target.value)} placeholder="?" />
          </div>
          <div className="phys-calc-field">
            <label>a ({de ? 'Beschleunigung' : 'acceleration'}) m/s\u00B2</label>
            <input value={a} onChange={e => setA(e.target.value)} placeholder="?" />
          </div>
          <div className="phys-calc-field">
            <label>t ({de ? 'Zeit' : 'time'}) s</label>
            <input value={t} onChange={e => setT(e.target.value)} placeholder="?" />
          </div>
          <div className="phys-calc-field">
            <label>s ({de ? 'Strecke' : 'displacement'}) m</label>
            <input value={s} onChange={e => setS(e.target.value)} placeholder="?" />
          </div>
        </div>
        <button className="phys-calc-btn" onClick={solve}>{de ? 'Berechnen' : 'Calculate'}</button>
        <ResultBox lines={res} />
        <ErrBox msg={err} />
      </div>
    </div>
  );
}

/* ================================================================
   2. Force & Weight
   ================================================================ */
const PLANETS: { name_en: string; name_de: string; g: number }[] = [
  { name_en: 'Earth', name_de: 'Erde', g: 9.81 },
  { name_en: 'Moon', name_de: 'Mond', g: 1.62 },
  { name_en: 'Mars', name_de: 'Mars', g: 3.72 },
  { name_en: 'Jupiter', name_de: 'Jupiter', g: 24.79 },
  { name_en: 'Venus', name_de: 'Venus', g: 8.87 },
  { name_en: 'Mercury', name_de: 'Merkur', g: 3.7 },
  { name_en: 'Saturn', name_de: 'Saturn', g: 10.44 },
  { name_en: 'Custom', name_de: 'Benutzerdefiniert', g: 0 },
];

function ForceCalc({ lang }: { lang: string }) {
  const de = lang === 'de';
  // F = ma
  const [fmM, setFmM] = useState('');
  const [fmA, setFmA] = useState('');
  const [fmRes, setFmRes] = useState<string[]>([]);
  // W = mg
  const [wM, setWM] = useState('');
  const [planet, setPlanet] = useState(0);
  const [customG, setCustomG] = useState('');
  const [wRes, setWRes] = useState<string[]>([]);
  // friction
  const [mu, setMu] = useState('');
  const [nf, setNf] = useState('');
  const [frRes, setFrRes] = useState<string[]>([]);

  const calcFma = () => {
    const m = pf(fmM), a = pf(fmA);
    if (m !== undefined && a !== undefined) setFmRes([`<strong>F</strong> = ${(m * a).toFixed(4)} N`]);
  };

  const calcW = () => {
    const m = pf(wM);
    const g = PLANETS[planet].g === 0 ? pf(customG) : PLANETS[planet].g;
    if (m !== undefined && g !== undefined) {
      const p = PLANETS[planet];
      setWRes([
        `<strong>W</strong> = ${(m * g).toFixed(4)} N`,
        `g = ${g} m/s\u00B2 (${de ? p.name_de : p.name_en})`,
      ]);
    }
  };

  const calcFr = () => {
    const u = pf(mu), n = pf(nf);
    if (u !== undefined && n !== undefined) setFrRes([`<strong>f</strong> = ${(u * n).toFixed(4)} N`]);
  };

  return (
    <div className="phys-calc">
      <h2>{de ? 'Kraft & Gewicht' : 'Force & Weight'}</h2>
      <p className="phys-calc-sub">{de ? 'Newtons Gesetze, Gewichtskraft, Reibung' : "Newton's laws, weight, friction"}</p>
      <div className="phys-calc-grid">
        {/* F = ma */}
        <div className="phys-calc-card">
          <h3>F = ma</h3>
          <div className="phys-calc-formula">F = m \u00D7 a</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field">
              <label>m ({de ? 'Masse' : 'mass'}) kg</label>
              <input value={fmM} onChange={e => setFmM(e.target.value)} />
            </div>
            <div className="phys-calc-field">
              <label>a ({de ? 'Beschl.' : 'accel.'}) m/s\u00B2</label>
              <input value={fmA} onChange={e => setFmA(e.target.value)} />
            </div>
          </div>
          <button className="phys-calc-btn" onClick={calcFma}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={fmRes} />
        </div>

        {/* W = mg */}
        <div className="phys-calc-card">
          <h3>W = mg</h3>
          <div className="phys-calc-formula">W = m \u00D7 g</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field">
              <label>m ({de ? 'Masse' : 'mass'}) kg</label>
              <input value={wM} onChange={e => setWM(e.target.value)} />
            </div>
            <div className="phys-calc-field">
              <label>{de ? 'Planet' : 'Planet'}</label>
              <select value={planet} onChange={e => setPlanet(+e.target.value)} style={{ width: 110 }}>
                {PLANETS.map((p, i) => (
                  <option key={i} value={i}>{de ? p.name_de : p.name_en} (g={p.g || '?'})</option>
                ))}
              </select>
            </div>
            {PLANETS[planet].g === 0 && (
              <div className="phys-calc-field">
                <label>g (m/s\u00B2)</label>
                <input value={customG} onChange={e => setCustomG(e.target.value)} />
              </div>
            )}
          </div>
          <button className="phys-calc-btn" onClick={calcW}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={wRes} />
        </div>

        {/* Friction */}
        <div className="phys-calc-card">
          <h3>{de ? 'Reibung' : 'Friction'}: f = \u03BCN</h3>
          <div className="phys-calc-formula">f = \u03BC \u00D7 N</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field">
              <label>\u03BC ({de ? 'Reibungskoeff.' : 'coeff.'})</label>
              <input value={mu} onChange={e => setMu(e.target.value)} />
            </div>
            <div className="phys-calc-field">
              <label>N ({de ? 'Normalkraft' : 'normal force'}) N</label>
              <input value={nf} onChange={e => setNf(e.target.value)} />
            </div>
          </div>
          <button className="phys-calc-btn" onClick={calcFr}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={frRes} />
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   3. Energy & Work
   ================================================================ */
function EnergyCalc({ lang }: { lang: string }) {
  const de = lang === 'de';
  const [keM, setKeM] = useState('');
  const [keV, setKeV] = useState('');
  const [keRes, setKeRes] = useState<string[]>([]);

  const [peM, setPeM] = useState('');
  const [peG, setPeG] = useState('9.81');
  const [peH, setPeH] = useState('');
  const [peRes, setPeRes] = useState<string[]>([]);

  const [wF, setWF] = useState('');
  const [wD, setWD] = useState('');
  const [wRes, setWRes] = useState<string[]>([]);

  return (
    <div className="phys-calc">
      <h2>{de ? 'Energie & Arbeit' : 'Energy & Work'}</h2>
      <p className="phys-calc-sub">{de ? 'Kinetische Energie, potentielle Energie, Arbeit' : 'Kinetic energy, potential energy, work'}</p>
      <div className="phys-calc-grid">
        <div className="phys-calc-card">
          <h3>KE = \u00BDmv\u00B2</h3>
          <div className="phys-calc-formula">KE = \u00BD \u00D7 m \u00D7 v\u00B2</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>m (kg)</label><input value={keM} onChange={e => setKeM(e.target.value)} /></div>
            <div className="phys-calc-field"><label>v (m/s)</label><input value={keV} onChange={e => setKeV(e.target.value)} /></div>
          </div>
          <button className="phys-calc-btn" onClick={() => {
            const m = pf(keM), v = pf(keV);
            if (m !== undefined && v !== undefined) setKeRes([`<strong>KE</strong> = ${(0.5 * m * v * v).toFixed(4)} J`]);
          }}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={keRes} />
        </div>

        <div className="phys-calc-card">
          <h3>PE = mgh</h3>
          <div className="phys-calc-formula">PE = m \u00D7 g \u00D7 h</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>m (kg)</label><input value={peM} onChange={e => setPeM(e.target.value)} /></div>
            <div className="phys-calc-field"><label>g (m/s\u00B2)</label><input value={peG} onChange={e => setPeG(e.target.value)} /></div>
            <div className="phys-calc-field"><label>h (m)</label><input value={peH} onChange={e => setPeH(e.target.value)} /></div>
          </div>
          <button className="phys-calc-btn" onClick={() => {
            const m = pf(peM), g = pf(peG), h = pf(peH);
            if (m !== undefined && g !== undefined && h !== undefined) setPeRes([`<strong>PE</strong> = ${(m * g * h).toFixed(4)} J`]);
          }}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={peRes} />
        </div>

        <div className="phys-calc-card">
          <h3>W = Fd</h3>
          <div className="phys-calc-formula">W = F \u00D7 d</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>F (N)</label><input value={wF} onChange={e => setWF(e.target.value)} /></div>
            <div className="phys-calc-field"><label>d (m)</label><input value={wD} onChange={e => setWD(e.target.value)} /></div>
          </div>
          <button className="phys-calc-btn" onClick={() => {
            const f = pf(wF), d = pf(wD);
            if (f !== undefined && d !== undefined) setWRes([`<strong>W</strong> = ${(f * d).toFixed(4)} J`]);
          }}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={wRes} />
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   4. Momentum
   ================================================================ */
function MomentumCalc({ lang }: { lang: string }) {
  const de = lang === 'de';
  // p = mv
  const [pmM, setPmM] = useState('');
  const [pmV, setPmV] = useState('');
  const [pmRes, setPmRes] = useState<string[]>([]);
  // conservation
  const [m1, setM1] = useState('');
  const [v1, setV1] = useState('');
  const [m2, setM2] = useState('');
  const [v2, setV2] = useState('');
  const [m1p, setM1p] = useState('');
  const [v1p, setV1p] = useState('');
  const [m2p, setM2p] = useState('');
  const [v2p, setV2p] = useState('');
  const [consRes, setConsRes] = useState<string[]>([]);
  const [consErr, setConsErr] = useState('');

  const calcPmv = () => {
    const m = pf(pmM), v = pf(pmV);
    if (m !== undefined && v !== undefined) setPmRes([`<strong>p</strong> = ${(m * v).toFixed(4)} kg\u00B7m/s`]);
  };

  const calcCons = () => {
    setConsErr(''); setConsRes([]);
    const M1 = pf(m1), V1 = pf(v1), M2 = pf(m2), V2 = pf(v2);
    const M1p = pf(m1p), V1p = pf(v1p), M2p = pf(m2p), V2p = pf(v2p);

    if (M1 === undefined || V1 === undefined || M2 === undefined || V2 === undefined) {
      setConsErr(de ? 'Bitte alle Anfangswerte eingeben.' : 'Please enter all initial values.'); return;
    }
    const pInit = M1 * V1 + M2 * V2;

    // Try to find one unknown final value
    if (V2p === undefined && M2p !== undefined && M2p !== 0 && M1p !== undefined && V1p !== undefined) {
      const v2pCalc = (pInit - M1p * V1p) / M2p;
      setConsRes([
        `p<sub>${de ? 'gesamt' : 'total'}</sub> = ${pInit.toFixed(4)} kg\u00B7m/s`,
        `<strong>v\u20822'</strong> = ${v2pCalc.toFixed(4)} m/s`,
      ]);
    } else if (V1p === undefined && M1p !== undefined && M1p !== 0 && M2p !== undefined && V2p !== undefined) {
      const v1pCalc = (pInit - M2p * V2p) / M1p;
      setConsRes([
        `p<sub>${de ? 'gesamt' : 'total'}</sub> = ${pInit.toFixed(4)} kg\u00B7m/s`,
        `<strong>v\u20821'</strong> = ${v1pCalc.toFixed(4)} m/s`,
      ]);
    } else if (M1p !== undefined && V1p !== undefined && M2p !== undefined && V2p !== undefined) {
      const pFinal = M1p * V1p + M2p * V2p;
      setConsRes([
        `p<sub>${de ? 'vorher' : 'before'}</sub> = ${pInit.toFixed(4)} kg\u00B7m/s`,
        `p<sub>${de ? 'nachher' : 'after'}</sub> = ${pFinal.toFixed(4)} kg\u00B7m/s`,
        pInit.toFixed(6) === pFinal.toFixed(6)
          ? `<strong>${de ? 'Impuls erhalten!' : 'Momentum conserved!'}</strong>`
          : `<strong>\u0394p</strong> = ${(pFinal - pInit).toFixed(4)} kg\u00B7m/s`,
      ]);
    } else {
      setConsErr(de ? 'Bitte mehr Werte eingeben (lasse max. 1 leer).' : 'Please enter more values (leave at most 1 empty).');
    }
  };

  return (
    <div className="phys-calc">
      <h2>{de ? 'Impuls' : 'Momentum'}</h2>
      <p className="phys-calc-sub">{de ? 'Impuls und Impulserhaltung' : 'Momentum and conservation of momentum'}</p>
      <div className="phys-calc-grid">
        <div className="phys-calc-card">
          <h3>p = mv</h3>
          <div className="phys-calc-formula">p = m \u00D7 v</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>m (kg)</label><input value={pmM} onChange={e => setPmM(e.target.value)} /></div>
            <div className="phys-calc-field"><label>v (m/s)</label><input value={pmV} onChange={e => setPmV(e.target.value)} /></div>
          </div>
          <button className="phys-calc-btn" onClick={calcPmv}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={pmRes} />
        </div>

        <div className="phys-calc-card">
          <h3>{de ? 'Impulserhaltung' : 'Conservation of Momentum'}</h3>
          <div className="phys-calc-formula">m\u2081v\u2081 + m\u2082v\u2082 = m\u2081v\u2081' + m\u2082v\u2082'</div>
          <div className="phys-calc-hint">{de ? 'Lasse max. 1 Endwert leer' : 'Leave at most 1 final value empty'}</div>
          <div style={{ fontSize: '0.78rem', color: '#889', marginBottom: 6 }}>{de ? 'Vorher:' : 'Before:'}</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>m\u2081 (kg)</label><input value={m1} onChange={e => setM1(e.target.value)} /></div>
            <div className="phys-calc-field"><label>v\u2081 (m/s)</label><input value={v1} onChange={e => setV1(e.target.value)} /></div>
            <div className="phys-calc-field"><label>m\u2082 (kg)</label><input value={m2} onChange={e => setM2(e.target.value)} /></div>
            <div className="phys-calc-field"><label>v\u2082 (m/s)</label><input value={v2} onChange={e => setV2(e.target.value)} /></div>
          </div>
          <div style={{ fontSize: '0.78rem', color: '#889', marginBottom: 6 }}>{de ? 'Nachher:' : 'After:'}</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>m\u2081' (kg)</label><input value={m1p} onChange={e => setM1p(e.target.value)} /></div>
            <div className="phys-calc-field"><label>v\u2081' (m/s)</label><input value={v1p} onChange={e => setV1p(e.target.value)} placeholder="?" /></div>
            <div className="phys-calc-field"><label>m\u2082' (kg)</label><input value={m2p} onChange={e => setM2p(e.target.value)} /></div>
            <div className="phys-calc-field"><label>v\u2082' (m/s)</label><input value={v2p} onChange={e => setV2p(e.target.value)} placeholder="?" /></div>
          </div>
          <button className="phys-calc-btn" onClick={calcCons}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={consRes} />
          <ErrBox msg={consErr} />
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   5. Pressure with unit conversion
   ================================================================ */
function PressureCalc({ lang }: { lang: string }) {
  const de = lang === 'de';
  const [f, setF] = useState('');
  const [a, setA] = useState('');
  const [unit, setUnit] = useState<'Pa' | 'atm' | 'bar'>('Pa');
  const [res, setRes] = useState<string[]>([]);

  const calc = () => {
    const F = pf(f), A = pf(a);
    if (F !== undefined && A !== undefined && A !== 0) {
      const pa = F / A;
      const conversions: Record<string, number> = { Pa: pa, atm: pa / 101325, bar: pa / 100000 };
      setRes([
        `<strong>P</strong> = ${conversions[unit].toFixed(6)} ${unit}`,
        `(${pa.toFixed(4)} Pa = ${(pa / 101325).toFixed(6)} atm = ${(pa / 100000).toFixed(6)} bar)`,
      ]);
    }
  };

  return (
    <div className="phys-calc">
      <h2>{de ? 'Druck' : 'Pressure'}</h2>
      <p className="phys-calc-sub">P = F / A</p>
      <div className="phys-calc-card">
        <div className="phys-calc-formula">P = F / A</div>
        <div className="phys-calc-inputs">
          <div className="phys-calc-field"><label>F (N)</label><input value={f} onChange={e => setF(e.target.value)} /></div>
          <div className="phys-calc-field"><label>A (m\u00B2)</label><input value={a} onChange={e => setA(e.target.value)} /></div>
          <div className="phys-calc-field">
            <label>{de ? 'Einheit' : 'Unit'}</label>
            <select value={unit} onChange={e => setUnit(e.target.value as 'Pa' | 'atm' | 'bar')}>
              <option value="Pa">Pa</option>
              <option value="atm">atm</option>
              <option value="bar">bar</option>
            </select>
          </div>
        </div>
        <button className="phys-calc-btn" onClick={calc}>{de ? 'Berechnen' : 'Calculate'}</button>
        <ResultBox lines={res} />
      </div>
    </div>
  );
}

/* ================================================================
   6. Density
   ================================================================ */
function DensityCalc({ lang }: { lang: string }) {
  const de = lang === 'de';
  const [m, setM] = useState('');
  const [v, setV] = useState('');
  const [rho, setRho] = useState('');
  const [res, setRes] = useState<string[]>([]);
  const [err, setErr] = useState('');

  const calc = () => {
    setErr(''); setRes([]);
    const M = pf(m), V = pf(v), R = pf(rho);
    const count = [M, V, R].filter(x => x !== undefined).length;
    if (count < 2) { setErr(de ? '2 Werte eingeben.' : 'Enter 2 values.'); return; }

    if (M !== undefined && V !== undefined && V !== 0) {
      setRes([`<strong>\u03C1</strong> = ${(M / V).toFixed(4)} kg/m\u00B3`]);
    } else if (R !== undefined && V !== undefined) {
      setRes([`<strong>m</strong> = ${(R * V).toFixed(4)} kg`]);
    } else if (R !== undefined && M !== undefined && R !== 0) {
      setRes([`<strong>V</strong> = ${(M / R).toFixed(4)} m\u00B3`]);
    } else {
      setErr(de ? 'Division durch Null.' : 'Division by zero.');
    }
  };

  return (
    <div className="phys-calc">
      <h2>{de ? 'Dichte' : 'Density'}</h2>
      <p className="phys-calc-sub">{de ? 'Dichte, Masse, Volumen -- lasse 1 leer' : 'Density, mass, volume -- leave 1 empty'}</p>
      <div className="phys-calc-card">
        <div className="phys-calc-formula">\u03C1 = m / V</div>
        <div className="phys-calc-hint">{de ? '2 Werte eingeben, 1 wird berechnet' : 'Enter 2 values, 1 will be solved'}</div>
        <div className="phys-calc-inputs">
          <div className="phys-calc-field"><label>\u03C1 (kg/m\u00B3)</label><input value={rho} onChange={e => setRho(e.target.value)} placeholder="?" /></div>
          <div className="phys-calc-field"><label>m (kg)</label><input value={m} onChange={e => setM(e.target.value)} placeholder="?" /></div>
          <div className="phys-calc-field"><label>V (m\u00B3)</label><input value={v} onChange={e => setV(e.target.value)} placeholder="?" /></div>
        </div>
        <button className="phys-calc-btn" onClick={calc}>{de ? 'Berechnen' : 'Calculate'}</button>
        <ResultBox lines={res} />
        <ErrBox msg={err} />
      </div>
    </div>
  );
}

/* ================================================================
   7. Circular Motion
   ================================================================ */
function CircularCalc({ lang }: { lang: string }) {
  const de = lang === 'de';
  // F = mv^2/r
  const [cfM, setCfM] = useState('');
  const [cfV, setCfV] = useState('');
  const [cfR, setCfR] = useState('');
  const [cfRes, setCfRes] = useState<string[]>([]);
  // v = 2*pi*r/T
  const [cvR, setCvR] = useState('');
  const [cvT, setCvT] = useState('');
  const [cvRes, setCvRes] = useState<string[]>([]);
  // a = v^2/r
  const [caV, setCaV] = useState('');
  const [caR, setCaR] = useState('');
  const [caRes, setCaRes] = useState<string[]>([]);

  return (
    <div className="phys-calc">
      <h2>{de ? 'Kreisbewegung' : 'Circular Motion'}</h2>
      <p className="phys-calc-sub">{de ? 'Zentripetalkraft, Geschwindigkeit, Beschleunigung' : 'Centripetal force, velocity, acceleration'}</p>
      <div className="phys-calc-grid">
        <div className="phys-calc-card">
          <h3>F = mv\u00B2/r</h3>
          <div className="phys-calc-formula">F = m \u00D7 v\u00B2 / r</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>m (kg)</label><input value={cfM} onChange={e => setCfM(e.target.value)} /></div>
            <div className="phys-calc-field"><label>v (m/s)</label><input value={cfV} onChange={e => setCfV(e.target.value)} /></div>
            <div className="phys-calc-field"><label>r (m)</label><input value={cfR} onChange={e => setCfR(e.target.value)} /></div>
          </div>
          <button className="phys-calc-btn" onClick={() => {
            const m = pf(cfM), v = pf(cfV), r = pf(cfR);
            if (m !== undefined && v !== undefined && r !== undefined && r !== 0)
              setCfRes([`<strong>F</strong> = ${(m * v * v / r).toFixed(4)} N`]);
          }}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={cfRes} />
        </div>

        <div className="phys-calc-card">
          <h3>v = 2\u03C0r/T</h3>
          <div className="phys-calc-formula">v = 2\u03C0r / T</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>r (m)</label><input value={cvR} onChange={e => setCvR(e.target.value)} /></div>
            <div className="phys-calc-field"><label>T ({de ? 'Periode' : 'period'}) s</label><input value={cvT} onChange={e => setCvT(e.target.value)} /></div>
          </div>
          <button className="phys-calc-btn" onClick={() => {
            const r = pf(cvR), T = pf(cvT);
            if (r !== undefined && T !== undefined && T !== 0)
              setCvRes([`<strong>v</strong> = ${(2 * Math.PI * r / T).toFixed(4)} m/s`]);
          }}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={cvRes} />
        </div>

        <div className="phys-calc-card">
          <h3>a = v\u00B2/r</h3>
          <div className="phys-calc-formula">a = v\u00B2 / r</div>
          <div className="phys-calc-inputs">
            <div className="phys-calc-field"><label>v (m/s)</label><input value={caV} onChange={e => setCaV(e.target.value)} /></div>
            <div className="phys-calc-field"><label>r (m)</label><input value={caR} onChange={e => setCaR(e.target.value)} /></div>
          </div>
          <button className="phys-calc-btn" onClick={() => {
            const v = pf(caV), r = pf(caR);
            if (v !== undefined && r !== undefined && r !== 0)
              setCaRes([`<strong>a</strong> = ${(v * v / r).toFixed(4)} m/s\u00B2`]);
          }}>{de ? 'Berechnen' : 'Calculate'}</button>
          <ResultBox lines={caRes} />
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   Component map
   ================================================================ */
const CALC_COMPONENTS: Record<Tab, React.FC<{ lang: string }>> = {
  kinematics: KinematicsCalc,
  force: ForceCalc,
  energy: EnergyCalc,
  momentum: MomentumCalc,
  pressure: PressureCalc,
  density: DensityCalc,
  circular: CircularCalc,
};

/* ================================================================
   Main page
   ================================================================ */
export default function PhysicsToolsPage() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [tab, setTab] = useState<Tab>('kinematics');
  const [expandedGroup, setExpandedGroup] = useState<string | null>('Mechanics');

  const activeGroup = TOOL_GROUPS.find(g => g.tools.some(t => t.id === tab));
  const ActiveComponent = CALC_COMPONENTS[tab];

  return (
    <div className="phys-tools-page">
      <div className="phys-tools-sidebar">
        {TOOL_GROUPS.map(group => {
          const groupKey = group.label_en;
          const isExpanded = expandedGroup === groupKey || activeGroup?.label_en === groupKey;
          const hasActive = group.tools.some(t => t.id === tab);

          return (
            <div key={groupKey} className={`phys-tools-group ${hasActive ? 'has-active' : ''}`}>
              <button
                className={`phys-tools-group-header ${isExpanded ? 'expanded' : ''}`}
                onClick={() => setExpandedGroup(isExpanded ? null : groupKey)}
              >
                <span className="phys-tools-group-icon">{group.icon}</span>
                <span className="phys-tools-group-label">{de ? group.label_de : group.label_en}</span>
                <span className="phys-tools-group-arrow">{isExpanded ? '\u25BE' : '\u25B8'}</span>
              </button>
              {isExpanded && (
                <div className="phys-tools-group-items">
                  {group.tools.map(tool => (
                    <button
                      key={tool.id}
                      className={`phys-tools-item ${tab === tool.id ? 'active' : ''}`}
                      onClick={() => setTab(tool.id)}
                    >
                      <span className="phys-tools-item-icon">{tool.icon}</span>
                      {de ? tool.de : tool.en}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="phys-tools-content">
        <ActiveComponent lang={lang} />
      </div>
    </div>
  );
}
