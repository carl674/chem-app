import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

type DiffType = 'single' | 'double';

export default function DiffractionTab() {
  const { lang } = useLang();
  const [dtype, setDtype] = useState<DiffType>('double');
  const [wavelength, setWavelength] = useState(550); // nm
  const [slitWidth, setSlitWidth] = useState(10); // micrometers
  const [slitSep, setSlitSep] = useState(50); // micrometers

  const W = 420, H = 180;
  const nmToColor = (nm: number) => {
    if (nm < 380) return '#7700ff';
    if (nm < 440) return `rgb(${Math.round(255 * (440 - nm) / 60)},0,255)`;
    if (nm < 490) return `rgb(0,${Math.round(255 * (nm - 440) / 50)},255)`;
    if (nm < 510) return `rgb(0,255,${Math.round(255 * (510 - nm) / 20)})`;
    if (nm < 580) return `rgb(${Math.round(255 * (nm - 510) / 70)},255,0)`;
    if (nm < 645) return `rgb(255,${Math.round(255 * (645 - nm) / 65)},0)`;
    return '#ff0000';
  };
  const color = nmToColor(wavelength);

  // Intensity pattern (normalized)
  const points: string[] = [];
  for (let px = 0; px < W; px++) {
    const theta = ((px - W / 2) / W) * 0.15;
    let I: number;
    if (dtype === 'single') {
      const beta = (Math.PI * slitWidth * 1000 * theta) / wavelength;
      I = beta === 0 ? 1 : Math.pow(Math.sin(beta) / beta, 2);
    } else {
      const beta = (Math.PI * slitWidth * 1000 * theta) / wavelength;
      const delta = (Math.PI * slitSep * 1000 * theta) / wavelength;
      const env = beta === 0 ? 1 : Math.pow(Math.sin(beta) / beta, 2);
      I = env * Math.pow(Math.cos(delta), 2);
    }
    const y = H - 10 - I * (H - 30);
    points.push(`${px},${y.toFixed(1)}`);
  }

  const lambdaUm = wavelength / 1000;
  const fringeAngle = dtype === 'single'
    ? Math.asin(lambdaUm / slitWidth) * 180 / Math.PI
    : Math.asin(lambdaUm / slitSep) * 180 / Math.PI;

  const inputStyle = { width: 70, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px' };

  return (
    <div>
      <div className="optics-selector">
        <button className={dtype === 'single' ? 'active' : ''} onClick={() => setDtype('single')}>
          {lang === 'de' ? 'Einzelspalt' : 'Single Slit'}
        </button>
        <button className={dtype === 'double' ? 'active' : ''} onClick={() => setDtype('double')}>
          {lang === 'de' ? 'Doppelspalt (Young)' : 'Double Slit (Young)'}
        </button>
      </div>

      <div className="optics-card">
        <div className="optics-formula">
          {dtype === 'single' ? 'a sin(\u03b8) = m\u03bb' : 'd sin(\u03b8) = m\u03bb'}
        </div>
        <div className="optics-input-row">
          <label>
            {lang === 'de' ? 'Wellenlaenge' : 'Wavelength'} ({wavelength} nm):
            <input type="range" min={380} max={700} value={wavelength} onChange={e => setWavelength(+e.target.value)} style={{ marginLeft: 6, width: 120 }} />
          </label>
          <span style={{ width: 18, height: 18, borderRadius: 4, background: color, display: 'inline-block', verticalAlign: 'middle' }} />
        </div>
        <div className="optics-input-row">
          <label>
            {dtype === 'single' ? (lang === 'de' ? 'Spaltbreite a' : 'Slit width a') : (lang === 'de' ? 'Spaltabstand d' : 'Slit separation d')}:
            <input type="number" min={1} max={200} value={dtype === 'single' ? slitWidth : slitSep}
              onChange={e => dtype === 'single' ? setSlitWidth(+e.target.value) : setSlitSep(+e.target.value)}
              style={{ ...inputStyle, marginLeft: 4 }} /> {'\u03bcm'}
          </label>
          {dtype === 'double' && (
            <label>
              {lang === 'de' ? 'Spaltbreite a' : 'Slit width a'}:
              <input type="number" min={1} max={100} value={slitWidth} onChange={e => setSlitWidth(+e.target.value)}
                style={{ ...inputStyle, marginLeft: 4 }} /> {'\u03bcm'}
            </label>
          )}
        </div>

        <div className="optics-svg-container">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
            <rect x={0} y={0} width={W} height={H} fill="#080814" />
            {/* intensity bars as colored background */}
            {Array.from({ length: W }, (_, px) => {
              const theta = ((px - W / 2) / W) * 0.15;
              let I: number;
              if (dtype === 'single') {
                const beta = (Math.PI * slitWidth * 1000 * theta) / wavelength;
                I = beta === 0 ? 1 : Math.pow(Math.sin(beta) / beta, 2);
              } else {
                const beta = (Math.PI * slitWidth * 1000 * theta) / wavelength;
                const delta = (Math.PI * slitSep * 1000 * theta) / wavelength;
                const env = beta === 0 ? 1 : Math.pow(Math.sin(beta) / beta, 2);
                I = env * Math.pow(Math.cos(delta), 2);
              }
              return I > 0.02 ? <rect key={px} x={px} y={H - 20} width={1} height={20} fill={color} opacity={I * 0.8} /> : null;
            })}
            {/* curve */}
            <polyline points={points.join(' ')} fill="none" stroke={color} strokeWidth={1.5} />
            <text x={W / 2} y={14} fill="#888" fontSize={9} textAnchor="middle">{lang === 'de' ? 'Intensitaetsmuster' : 'Intensity Pattern'}</text>
          </svg>
        </div>

        <div className="optics-result" style={{ marginTop: 10 }}>
          <div>
            {dtype === 'single'
              ? <>{lang === 'de' ? 'Erstes Minimum' : 'First minimum'}: <strong>{'\u03b8'} = {isFinite(fringeAngle) ? fringeAngle.toFixed(2) : '-'}°</strong></>
              : <>{lang === 'de' ? 'Erstes Maximum' : 'First maximum'}: <strong>{'\u03b8'} = {isFinite(fringeAngle) ? fringeAngle.toFixed(2) : '-'}°</strong></>}
          </div>
          <div style={{ color: '#888', fontSize: '0.78rem', marginTop: 4 }}>
            {dtype === 'double'
              ? (lang === 'de' ? 'Interferenzmuster mit hellen und dunklen Streifen' : 'Interference pattern with bright and dark fringes')
              : (lang === 'de' ? 'Beugungsmuster mit zentralem Maximum' : 'Diffraction pattern with central maximum')}
          </div>
        </div>
      </div>
    </div>
  );
}
