import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }

const STAGES = [
  { en: '1. Isothermal Expansion', de: '1. Isotherme Expansion', color: '#ff5544' },
  { en: '2. Adiabatic Expansion', de: '2. Adiabatische Expansion', color: '#ff8844' },
  { en: '3. Isothermal Compression', de: '3. Isotherme Kompression', color: '#44aaff' },
  { en: '4. Adiabatic Compression', de: '4. Adiabatische Kompression', color: '#44ddaa' },
];

const REAL_ENGINES: { en: string; de: string; eff: number }[] = [
  { en: 'Car engine (gasoline)', de: 'Automotor (Benzin)', eff: 25 },
  { en: 'Diesel engine', de: 'Dieselmotor', eff: 35 },
  { en: 'Coal power plant', de: 'Kohlekraftwerk', eff: 40 },
  { en: 'Gas turbine', de: 'Gasturbine', eff: 45 },
  { en: 'Combined cycle plant', de: 'GuD-Kraftwerk', eff: 60 },
];

function carnotCyclePts(): { seg: string; pts: string }[] {
  const gamma = 1.4;
  const pA = 250, vA = 1.0, vB = 2.0;
  const pB = (pA * vA) / vB;
  const vC = 3.2, pC = pB * Math.pow(vB / vC, gamma);
  const vD = vC / 2, pD = (pC * vC) / vD;

  function toSvg(p: number, v: number): [number, number] {
    const sx = 60 + ((v - 0.5) / 3.5) * 340;
    const sy = 240 - ((p - 10) / 280) * 200;
    return [clamp(sx, 60, 400), clamp(sy, 40, 240)];
  }

  const segs: { seg: string; pts: string }[] = [];
  const steps = 40;

  // 1 -> 2: isothermal expansion (Th)
  let pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const v = vA + (vB - vA) * (i / steps);
    const p = (pA * vA) / v;
    const [sx, sy] = toSvg(p, v);
    pts.push(`${sx},${sy}`);
  }
  segs.push({ seg: 'iso-exp', pts: pts.join(' ') });

  // 2 -> 3: adiabatic expansion
  pts = [];
  for (let i = 0; i <= steps; i++) {
    const v = vB + (vC - vB) * (i / steps);
    const p = pB * Math.pow(vB / v, gamma);
    const [sx, sy] = toSvg(p, v);
    pts.push(`${sx},${sy}`);
  }
  segs.push({ seg: 'adi-exp', pts: pts.join(' ') });

  // 3 -> 4: isothermal compression (Tc)
  pts = [];
  for (let i = 0; i <= steps; i++) {
    const v = vC + (vD - vC) * (i / steps);
    const p = (pC * vC) / v;
    const [sx, sy] = toSvg(p, v);
    pts.push(`${sx},${sy}`);
  }
  segs.push({ seg: 'iso-comp', pts: pts.join(' ') });

  // 4 -> 1: adiabatic compression
  pts = [];
  for (let i = 0; i <= steps; i++) {
    const v = vD + (vA - vD) * (i / steps);
    const p = pD * Math.pow(vD / v, gamma);
    const [sx, sy] = toSvg(p, v);
    pts.push(`${sx},${sy}`);
  }
  segs.push({ seg: 'adi-comp', pts: pts.join(' ') });

  return segs;
}

export default function HeatEnginesTab() {
  const { lang } = useLang();
  const [th, setTh] = useState(600);
  const [tc, setTc] = useState(300);

  const eff = tc < th ? ((1 - tc / th) * 100) : 0;
  const cycle = carnotCyclePts();
  const colors = ['#ff5544', '#ff8844', '#44aaff', '#44ddaa'];

  return (
    <div className="phys-thermo-section">
      <h3>{lang === 'de' ? 'Carnot-Kreisprozess & Waermekraftmaschinen' : 'Carnot Cycle & Heat Engines'}</h3>
      <div className="phys-thermo-svg-container">
        <svg viewBox="0 0 440 280" className="phys-thermo-svg" style={{ maxWidth: 480 }}>
          <line x1={60} y1={240} x2={410} y2={240} stroke="#555" strokeWidth={1.5} />
          <line x1={60} y1={240} x2={60} y2={30} stroke="#555" strokeWidth={1.5} />
          <text x={230} y={270} fill="#888" fontSize="11" textAnchor="middle">V</text>
          <text x={20} y={135} fill="#888" fontSize="11" textAnchor="middle" transform="rotate(-90,20,135)">P</text>
          {cycle.map((s, i) => (
            <polyline key={s.seg} fill="none" stroke={colors[i]} strokeWidth={2.5} points={s.pts} />
          ))}
          {STAGES.map((st, i) => (
            <text key={i} x={240} y={15 + i * 14} fill={st.color} fontSize="10">
              {lang === 'de' ? st.de : st.en}
            </text>
          ))}
        </svg>
      </div>

      <h3 style={{ marginTop: 16 }}>{lang === 'de' ? 'Carnot-Wirkungsgrad' : 'Carnot Efficiency'}</h3>
      <div className="phys-thermo-formula">{'\u03B7'} = 1 - T_c / T_h</div>
      <div className="phys-thermo-row">
        <label>T_h (K):</label>
        <input className="phys-thermo-input" type="number" value={th}
          onChange={e => setTh(clamp(+e.target.value, 1, 10000))} />
        <label>T_c (K):</label>
        <input className="phys-thermo-input" type="number" value={tc}
          onChange={e => setTc(clamp(+e.target.value, 1, 10000))} />
      </div>
      <div className="phys-thermo-result">
        {'\u03B7'} = 1 - {tc}/{th} = {eff.toFixed(1)}%
        {tc >= th && <span style={{ color: '#ff5544', marginLeft: 10 }}>
          {lang === 'de' ? '(T_c muss kleiner als T_h sein)' : '(T_c must be less than T_h)'}
        </span>}
      </div>

      <h3 style={{ marginTop: 16 }}>{lang === 'de' ? 'Vergleich realer Maschinen' : 'Real Engine Comparison'}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {REAL_ENGINES.map((eng, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#aaa', fontSize: '0.84rem', minWidth: 180 }}>
              {lang === 'de' ? eng.de : eng.en}
            </span>
            <div style={{ flex: 1, height: 14, background: '#080814', borderRadius: 4, border: '1px solid #1a1a30', overflow: 'hidden' }}>
              <div style={{ width: `${eng.eff}%`, height: '100%', background: `linear-gradient(90deg, #ff5544, #ff8844)`, borderRadius: 4 }} />
            </div>
            <span style={{ color: '#ff8844', fontSize: '0.82rem', fontFamily: 'monospace', minWidth: 36 }}>{eng.eff}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
