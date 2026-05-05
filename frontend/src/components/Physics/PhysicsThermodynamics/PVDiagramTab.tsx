import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

type Process = 'isothermal' | 'adiabatic' | 'isobaric' | 'isochoric';

const GAMMA = 1.4;

function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }

function curvePts(proc: Process, p1: number, v1: number, v2: number): string {
  const pts: string[] = [];
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let v: number, p: number;
    if (proc === 'isochoric') {
      v = v1;
      p = p1 + (p1 * (v1 / v2) - p1) * t;
    } else {
      v = v1 + (v2 - v1) * t;
      if (proc === 'isothermal') {
        p = (p1 * v1) / v;
      } else if (proc === 'adiabatic') {
        p = p1 * Math.pow(v1 / v, GAMMA);
      } else {
        p = p1;
      }
    }
    const sx = 60 + ((v - 0.5) / 4.5) * 380;
    const sy = 280 - ((p - 10) / 290) * 240;
    pts.push(`${clamp(sx, 60, 440)},${clamp(sy, 40, 280)}`);
  }
  return pts.join(' ');
}

function shadePts(proc: Process, p1: number, v1: number, v2: number): string {
  const curve = curvePts(proc, p1, v1, v2);
  const vEnd = proc === 'isochoric' ? v1 : v2;
  const sx1 = 60 + ((v1 - 0.5) / 4.5) * 380;
  const sx2 = 60 + ((vEnd - 0.5) / 4.5) * 380;
  return `${clamp(sx1, 60, 440)},280 ${curve} ${clamp(sx2, 60, 440)},280`;
}

function calcWork(proc: Process, p1: number, v1: number, v2: number): number {
  if (proc === 'isochoric') return 0;
  if (proc === 'isobaric') return p1 * 1000 * (v2 - v1);
  if (proc === 'isothermal') return p1 * 1000 * v1 * Math.log(v2 / v1);
  // adiabatic
  const p2 = p1 * Math.pow(v1 / v2, GAMMA);
  return ((p1 * v1 - p2 * v2) * 1000) / (GAMMA - 1);
}

export default function PVDiagramTab() {
  const { lang } = useLang();
  const [proc, setProc] = useState<Process>('isothermal');
  const [p1, setP1] = useState(200);
  const [v1, setV1] = useState(1);
  const [v2, setV2] = useState(3.5);

  const eqs: Record<Process, string> = {
    isothermal: 'PV = const',
    adiabatic: 'PV^gamma = const (gamma=1.4)',
    isobaric: 'P = const',
    isochoric: 'V = const => W = 0',
  };

  const labels: Record<Process, { en: string; de: string }> = {
    isothermal: { en: 'Isothermal', de: 'Isotherm' },
    adiabatic: { en: 'Adiabatic', de: 'Adiabatisch' },
    isobaric: { en: 'Isobaric', de: 'Isobar' },
    isochoric: { en: 'Isochoric', de: 'Isochor' },
  };

  const W = calcWork(proc, p1, v1, v2);

  return (
    <div className="phys-thermo-section">
      <h3>{lang === 'de' ? 'PV-Diagramm' : 'PV Diagram'}</h3>
      <div className="phys-thermo-process-btns">
        {(['isothermal', 'adiabatic', 'isobaric', 'isochoric'] as Process[]).map(pr => (
          <button key={pr} className={`phys-thermo-process-btn ${proc === pr ? 'active' : ''}`}
            onClick={() => setProc(pr)}>
            {lang === 'de' ? labels[pr].de : labels[pr].en}
          </button>
        ))}
      </div>
      <div className="phys-thermo-row">
        <label>P{'\u2081'} (kPa):</label>
        <input type="range" min={30} max={280} value={p1} onChange={e => setP1(+e.target.value)} style={{ width: 140 }} />
        <input className="phys-thermo-input" type="number" value={p1} onChange={e => setP1(clamp(+e.target.value, 30, 280))} />
      </div>
      <div className="phys-thermo-row">
        <label>V{'\u2081'} (m{'\u00B3'}):</label>
        <input type="range" min={0.5} max={4} step={0.1} value={v1} onChange={e => setV1(+e.target.value)} style={{ width: 140 }} />
        <input className="phys-thermo-input" type="number" step={0.1} value={v1} onChange={e => setV1(clamp(+e.target.value, 0.5, 4))} />
      </div>
      {proc !== 'isochoric' && (
        <div className="phys-thermo-row">
          <label>V{'\u2082'} (m{'\u00B3'}):</label>
          <input type="range" min={0.5} max={4.5} step={0.1} value={v2} onChange={e => setV2(+e.target.value)} style={{ width: 140 }} />
          <input className="phys-thermo-input" type="number" step={0.1} value={v2} onChange={e => setV2(clamp(+e.target.value, 0.5, 4.5))} />
        </div>
      )}
      <div className="phys-thermo-svg-container">
        <svg viewBox="0 0 480 320" className="phys-thermo-svg" style={{ maxWidth: 500 }}>
          {/* Axes */}
          <line x1={60} y1={280} x2={450} y2={280} stroke="#555" strokeWidth={1.5} />
          <line x1={60} y1={280} x2={60} y2={30} stroke="#555" strokeWidth={1.5} />
          <text x={240} y={310} fill="#888" fontSize="12" textAnchor="middle">V (m{'\u00B3'})</text>
          <text x={15} y={155} fill="#888" fontSize="12" textAnchor="middle" transform="rotate(-90,15,155)">P (kPa)</text>
          {/* Grid lines */}
          {[1, 2, 3, 4].map(v => {
            const sx = 60 + ((v - 0.5) / 4.5) * 380;
            return <g key={v}><line x1={sx} y1={280} x2={sx} y2={35} stroke="#1a1a30" strokeWidth={0.5} />
              <text x={sx} y={295} fill="#666" fontSize="9" textAnchor="middle">{v}</text></g>;
          })}
          {[50, 100, 150, 200, 250].map(p => {
            const sy = 280 - ((p - 10) / 290) * 240;
            return <g key={p}><line x1={60} y1={sy} x2={445} y2={sy} stroke="#1a1a30" strokeWidth={0.5} />
              <text x={52} y={sy + 4} fill="#666" fontSize="9" textAnchor="end">{p}</text></g>;
          })}
          {/* Shaded work area */}
          <polygon points={shadePts(proc, p1, v1, v2)} fill="#ff554420" stroke="none" />
          {/* Curve */}
          <polyline fill="none" stroke="#ff5544" strokeWidth={2.5} points={curvePts(proc, p1, v1, v2)} />
        </svg>
      </div>
      <div className="phys-thermo-formula" style={{ marginTop: 8 }}>{eqs[proc]}</div>
      <div className="phys-thermo-result">
        W = {'\u222B'}PdV = {W.toFixed(1)} J
        {proc === 'isochoric' && ` (${lang === 'de' ? 'kein Volumenarbeit' : 'no volume work'})`}
      </div>
    </div>
  );
}
