import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function OpticsCalculatorsTab() {
  const { lang } = useLang();

  // Mirror/Lens equation
  const [focalLen, setFocalLen] = useState(10);
  const [objDist, setObjDist] = useState(20);
  const imgDist = 1 / (1 / focalLen - 1 / objDist);
  const mag = -imgDist / objDist;

  // Snell's law
  const [n1, setN1] = useState(1.0);
  const [n2, setN2] = useState(1.5);
  const [theta1, setTheta1] = useState(30);
  const sinTheta2 = (n1 * Math.sin(theta1 * Math.PI / 180)) / n2;
  const theta2 = sinTheta2 <= 1 ? Math.asin(sinTheta2) * 180 / Math.PI : null;
  const criticalAngle = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;

  const inputStyle = { width: 70, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px' };

  return (
    <div>
      {/* Mirror / Lens Equation */}
      <div className="optics-card">
        <h4>{lang === 'de' ? 'Spiegel- / Linsengleichung' : 'Mirror / Lens Equation'}</h4>
        <div className="optics-formula">1/f = 1/d&#x2092; + 1/d&#x1d62;</div>
        <div className="optics-input-row">
          <label>
            f ({lang === 'de' ? 'Brennweite' : 'Focal length'}):
            <input type="number" value={focalLen} onChange={e => setFocalLen(+e.target.value)} style={{ ...inputStyle, marginLeft: 4 }} /> cm
          </label>
          <label>
            d&#x2092; ({lang === 'de' ? 'Gegenstandsweite' : 'Object dist.'}):
            <input type="number" value={objDist} onChange={e => setObjDist(+e.target.value)} style={{ ...inputStyle, marginLeft: 4 }} /> cm
          </label>
        </div>
        <div className="optics-result">
          <div>d&#x1d62; ({lang === 'de' ? 'Bildweite' : 'Image dist.'}): <strong>{isFinite(imgDist) ? imgDist.toFixed(1) : '\u221e'} cm</strong></div>
          <div>M ({lang === 'de' ? 'Vergroesserung' : 'Magnification'}): <strong style={{ color: isFinite(mag) ? (Math.abs(mag) > 1 ? '#44ff88' : '#ffaa44') : '#888' }}>{isFinite(mag) ? mag.toFixed(2) + 'x' : '-'}</strong></div>
          <div style={{ color: '#888', fontSize: '0.78rem', marginTop: 4 }}>
            {isFinite(imgDist) ? (
              imgDist > 0
                ? (lang === 'de' ? 'Reelles Bild (umgekehrt)' : 'Real image (inverted)')
                : (lang === 'de' ? 'Virtuelles Bild (aufrecht)' : 'Virtual image (upright)')
            ) : (lang === 'de' ? 'Bild im Unendlichen' : 'Image at infinity')}
            {isFinite(mag) && (Math.abs(mag) > 1
              ? ` \u2014 ${lang === 'de' ? 'vergroessert' : 'magnified'}`
              : ` \u2014 ${lang === 'de' ? 'verkleinert' : 'diminished'}`)}
          </div>
        </div>
      </div>

      {/* Snell's Law */}
      <div className="optics-card">
        <h4>{lang === 'de' ? 'Snellius-Gesetz' : "Snell's Law"}</h4>
        <div className="optics-formula">n&#x2081; sin(&#x3b8;&#x2081;) = n&#x2082; sin(&#x3b8;&#x2082;)</div>
        <div className="optics-input-row">
          <label>n&#x2081;: <input type="number" step={0.1} min={1} value={n1} onChange={e => setN1(+e.target.value)} style={{ ...inputStyle, width: 60, marginLeft: 4 }} /></label>
          <label>n&#x2082;: <input type="number" step={0.1} min={1} value={n2} onChange={e => setN2(+e.target.value)} style={{ ...inputStyle, width: 60, marginLeft: 4 }} /></label>
          <label>{'\u03b8'}&#x2081;: <input type="number" min={0} max={89} value={theta1} onChange={e => setTheta1(+e.target.value)} style={{ ...inputStyle, width: 60, marginLeft: 4 }} />°</label>
        </div>

        <div className="optics-svg-container">
          <svg width={300} height={200} viewBox="0 0 300 200" style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
            <rect x={0} y={0} width={300} height={100} fill="#0a1520" opacity={0.5} />
            <rect x={0} y={100} width={300} height={100} fill="#102030" opacity={0.5} />
            <line x1={150} y1={0} x2={150} y2={200} stroke="#333" strokeDasharray="4 3" />
            <line x1={0} y1={100} x2={300} y2={100} stroke="#555" />
            {/* Incident ray */}
            <line
              x1={150 - 80 * Math.sin(theta1 * Math.PI / 180)}
              y1={100 - 80 * Math.cos(theta1 * Math.PI / 180)}
              x2={150} y2={100}
              stroke="#ffcc00" strokeWidth={2} />
            {/* Refracted / TIR ray */}
            {theta2 !== null ? (
              <line x1={150} y1={100}
                x2={150 + 80 * Math.sin(theta2 * Math.PI / 180)}
                y2={100 + 80 * Math.cos(theta2 * Math.PI / 180)}
                stroke="#44aaff" strokeWidth={2} />
            ) : (
              <line x1={150} y1={100}
                x2={150 + 80 * Math.sin(theta1 * Math.PI / 180)}
                y2={100 - 80 * Math.cos(theta1 * Math.PI / 180)}
                stroke="#ff4444" strokeWidth={2} strokeDasharray="4 3" />
            )}
            <text x={10} y={50} fill="#aaa" fontSize={10}>n&#x2081; = {n1}</text>
            <text x={10} y={150} fill="#aaa" fontSize={10}>n&#x2082; = {n2}</text>
          </svg>
        </div>

        <div className="optics-result" style={{ marginTop: 8 }}>
          {theta2 !== null ? (
            <span>{'\u03b8'}&#x2082; = <strong>{theta2.toFixed(1)}°</strong></span>
          ) : (
            <span style={{ color: '#ff4444' }}>
              {lang === 'de' ? 'Totalreflexion! Kein gebrochener Strahl.' : 'Total internal reflection! No refracted ray.'}
            </span>
          )}
          {criticalAngle !== null && (
            <span style={{ color: '#888', marginLeft: 12, fontSize: '0.78rem' }}>
              {lang === 'de' ? 'Kritischer Winkel' : 'Critical angle'}: {criticalAngle.toFixed(1)}°
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
