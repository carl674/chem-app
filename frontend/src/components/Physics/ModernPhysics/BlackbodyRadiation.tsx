import { useState, useMemo } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const H = 6.626e-34;
const C_LIGHT = 3e8;
const K_B = 1.381e-23;
const SIGMA = 5.670e-8;
const WIEN_B = 2.898e-3;

function planck(lambda: number, T: number): number {
  const a = (2 * H * C_LIGHT * C_LIGHT) / (lambda ** 5);
  const exponent = (H * C_LIGHT) / (lambda * K_B * T);
  if (exponent > 500) return 0;
  return a / (Math.exp(exponent) - 1);
}

function tempToColor(T: number): string {
  const t = T / 100;
  let r: number, g: number, b: number;
  if (t <= 66) r = 255;
  else { r = 329.698727446 * Math.pow(t - 60, -0.1332047592); r = Math.max(0, Math.min(255, r)); }
  if (t <= 66) { g = 99.4708025861 * Math.log(t) - 161.1195681661; }
  else { g = 288.1221695283 * Math.pow(t - 60, -0.0755148492); }
  g = Math.max(0, Math.min(255, g));
  if (t >= 66) b = 255;
  else if (t <= 19) b = 0;
  else { b = 138.5177312231 * Math.log(t - 10) - 305.0447927307; b = Math.max(0, Math.min(255, b)); }
  return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
}

function fmtSci(n: number, d = 3): string {
  if (n === 0) return '0';
  return n.toExponential(d);
}

export default function BlackbodyRadiation() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [temp, setTemp] = useState(5500);

  const lambdaMax = WIEN_B / temp;
  const lambdaMaxNm = lambdaMax * 1e9;
  const power = SIGMA * temp ** 4;
  const bbColor = tempToColor(temp);

  const curveData = useMemo(() => {
    const pts: { wl: number; intensity: number }[] = [];
    const wlMin = 100e-9, wlMax = 3000e-9;
    const steps = 120;
    let maxI = 0;
    for (let i = 0; i <= steps; i++) {
      const wl = wlMin + (wlMax - wlMin) * (i / steps);
      const intensity = planck(wl, temp);
      if (intensity > maxI) maxI = intensity;
      pts.push({ wl: wl * 1e9, intensity });
    }
    if (maxI > 0) pts.forEach(p => (p.intensity /= maxI));
    return pts;
  }, [temp]);

  const sw = 520, sh = 250, pad = 50;
  const xMin = 100, xMax = 3000;
  const toX = (wl: number) => pad + ((wl - xMin) / (xMax - xMin)) * (sw - pad - 20);
  const toY = (i: number) => sh - pad - i * (sh - pad - 20);

  const pathD = curveData
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${toX(p.wl).toFixed(1)},${toY(p.intensity).toFixed(1)}`)
    .join(' ');

  const visStart = toX(380);
  const visEnd = toX(780);

  return (
    <div>
      <div className="mp-card">
        <h3>{de ? 'Schwarzkoerperstrahlung' : 'Blackbody Radiation'}</h3>

        <div className="mp-slider-row">
          <label>{de ? 'Temperatur' : 'Temperature'}</label>
          <input
            type="range" min={1000} max={10000} step={100}
            value={temp} onChange={e => setTemp(Number(e.target.value))}
          />
          <span className="mp-slider-val">{temp} K</span>
        </div>

        <div className="mp-svg-container">
          <svg viewBox={`0 0 ${sw} ${sh}`} style={{ maxWidth: '520px' }}>
            <rect x={visStart} y={20} width={visEnd - visStart} height={sh - pad - 20} fill="rgba(255,255,255,0.03)" />
            <text x={(visStart + visEnd) / 2} y={16} fill="#555" fontSize="9" textAnchor="middle">
              {de ? 'Sichtbar' : 'Visible'}
            </text>

            <line x1={pad} y1={sh - pad} x2={sw - 10} y2={sh - pad} stroke="#444" strokeWidth="1" />
            <line x1={pad} y1={sh - pad} x2={pad} y2={10} stroke="#444" strokeWidth="1" />

            <text x={sw / 2} y={sh - 8} fill="#888" fontSize="11" textAnchor="middle">
              {de ? 'Wellenlaenge (nm)' : 'Wavelength (nm)'}
            </text>
            <text x={12} y={sh / 2} fill="#888" fontSize="11" textAnchor="middle" transform={`rotate(-90,12,${sh / 2})`}>
              {de ? 'Intensitaet (norm.)' : 'Intensity (norm.)'}
            </text>

            {[500, 1000, 1500, 2000, 2500].map(wl => (
              <g key={wl}>
                <line x1={toX(wl)} y1={sh - pad} x2={toX(wl)} y2={sh - pad + 4} stroke="#555" />
                <text x={toX(wl)} y={sh - pad + 15} fill="#666" fontSize="9" textAnchor="middle">{wl}</text>
              </g>
            ))}

            <path d={pathD} fill="none" stroke="#a855f7" strokeWidth="2.5" />

            {lambdaMaxNm >= xMin && lambdaMaxNm <= xMax && (
              <>
                <line x1={toX(lambdaMaxNm)} y1={toY(1)} x2={toX(lambdaMaxNm)} y2={sh - pad}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />
                <text x={toX(lambdaMaxNm) + 4} y={toY(0.9)} fill="#f59e0b" fontSize="9">
                  {'\u03bb'}_max = {lambdaMaxNm.toFixed(0)} nm
                </text>
              </>
            )}
          </svg>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', margin: '8px 0' }}>
          <div className="mp-color-swatch" style={{ background: bbColor }} />
          <div style={{ color: '#bbb', fontSize: '0.85rem' }}>
            {de ? 'Ungefaehre Farbe bei' : 'Approximate color at'} {temp} K
          </div>
        </div>
      </div>

      <div className="mp-card">
        <h3>{de ? 'Gesetze' : 'Laws'}</h3>

        <h4>{de ? 'Wiensches Verschiebungsgesetz' : "Wien's Displacement Law"}</h4>
        <div className="mp-formula">{'\u03bb'}_max = 2.898{'\u00d7'}10{'\u207b\u00b3'} / T</div>
        <div className="mp-result">
          <div className="mp-result-line">{'\u03bb'}_max = <span>{lambdaMaxNm.toFixed(1)} nm</span> ({(lambdaMax * 1e6).toFixed(2)} {'\u03bc'}m)</div>
        </div>

        <h4>Stefan-Boltzmann</h4>
        <div className="mp-formula">P = {'\u03c3'}AT{'\u2074'}</div>
        <div className="mp-result">
          <div className="mp-result-line">
            {de ? 'Strahlungsleistung' : 'Radiant power'} (A=1 m{'\u00b2'}): <span>{fmtSci(power)} W/m{'\u00b2'}</span>
          </div>
          <div className="mp-result-line">
            {'\u03c3'} = 5.670{'\u00d7'}10{'\u207b\u2078'} W/(m{'\u00b2'}{'\u22c5'}K{'\u2074'})
          </div>
        </div>
      </div>
    </div>
  );
}
