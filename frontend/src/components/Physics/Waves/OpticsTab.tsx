import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function OpticsTab() {
  const { lang } = useLang();
  // Snell's law
  const [n1, setN1] = useState(1.0);
  const [n2, setN2] = useState(1.5);
  const [theta1, setTheta1] = useState(30);
  const sinTheta2 = (n1 * Math.sin(theta1 * Math.PI / 180)) / n2;
  const theta2 = sinTheta2 <= 1 ? Math.asin(sinTheta2) * 180 / Math.PI : null;
  const criticalAngle = n1 < n2 ? null : Math.asin(n2 / n1) * 180 / Math.PI;

  // Lens equation
  const [focalLength, setFocalLength] = useState(10);
  const [objectDist, setObjectDist] = useState(20);
  const imageDist = 1 / (1 / focalLength - 1 / objectDist);
  const magnification = -imageDist / objectDist;

  return (
    <div>
      <h3 style={{ color: '#00d4ff', marginBottom: 16 }}>{lang === 'de' ? 'Optik' : 'Optics'}</h3>

      {/* Snell's Law */}
      <div style={{ background: '#101024', border: '1px solid #1c1c38', borderRadius: 8, padding: 16, marginBottom: 16 }}>
        <h4 style={{ color: '#00d4ff', marginBottom: 8 }}>{lang === 'de' ? 'Snellius-Gesetz' : "Snell's Law"}: n₁sin(θ₁) = n₂sin(θ₂)</h4>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
          <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
            n₁: <input type="number" step={0.1} min={1} value={n1} onChange={e => setN1(+e.target.value)}
              style={{ width: 60, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px', marginLeft: 4 }} />
          </label>
          <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
            n₂: <input type="number" step={0.1} min={1} value={n2} onChange={e => setN2(+e.target.value)}
              style={{ width: 60, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px', marginLeft: 4 }} />
          </label>
          <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
            θ₁: <input type="number" min={0} max={89} value={theta1} onChange={e => setTheta1(+e.target.value)}
              style={{ width: 60, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px', marginLeft: 4 }} />°
          </label>
        </div>
        {/* Visual */}
        <svg width="300" height="200" viewBox="0 0 300 200" style={{ background: '#080814', borderRadius: 6, border: '1px solid #1a1a30' }}>
          <rect x={0} y={0} width={300} height={100} fill="#0a1520" opacity={0.5} />
          <rect x={0} y={100} width={300} height={100} fill="#102030" opacity={0.5} />
          <line x1={150} y1={0} x2={150} y2={200} stroke="#333" strokeDasharray="4 3" />
          <line x1={0} y1={100} x2={300} y2={100} stroke="#555" />
          {/* Incident ray */}
          <line x1={150 - 80 * Math.sin(theta1 * Math.PI / 180)} y1={100 - 80 * Math.cos(theta1 * Math.PI / 180)} x2={150} y2={100} stroke="#ffcc00" strokeWidth={2} />
          {/* Refracted ray */}
          {theta2 !== null ? (
            <line x1={150} y1={100} x2={150 + 80 * Math.sin(theta2 * Math.PI / 180)} y2={100 + 80 * Math.cos(theta2 * Math.PI / 180)} stroke="#00d4ff" strokeWidth={2} />
          ) : (
            <line x1={150} y1={100} x2={150 + 80 * Math.sin(theta1 * Math.PI / 180)} y2={100 - 80 * Math.cos(theta1 * Math.PI / 180)} stroke="#ff4444" strokeWidth={2} strokeDasharray="4 3" />
          )}
          <text x={10} y={50} fill="#aaa" fontSize={10}>n₁ = {n1}</text>
          <text x={10} y={150} fill="#aaa" fontSize={10}>n₂ = {n2}</text>
        </svg>
        <div style={{ marginTop: 8, fontSize: '0.85rem' }}>
          {theta2 !== null ? (
            <span style={{ color: '#00d4ff' }}>θ₂ = {theta2.toFixed(1)}°</span>
          ) : (
            <span style={{ color: '#ff4444' }}>{lang === 'de' ? 'Totalreflexion! Kein gebrochener Strahl.' : 'Total internal reflection! No refracted ray.'}</span>
          )}
          {criticalAngle && <span style={{ color: '#888', marginLeft: 12, fontSize: '0.78rem' }}>{lang === 'de' ? 'Kritischer Winkel' : 'Critical angle'}: {criticalAngle.toFixed(1)}°</span>}
        </div>
      </div>

      {/* Lens Equation */}
      <div style={{ background: '#101024', border: '1px solid #1c1c38', borderRadius: 8, padding: 16 }}>
        <h4 style={{ color: '#00d4ff', marginBottom: 8 }}>{lang === 'de' ? 'Linsengleichung' : 'Lens Equation'}: 1/f = 1/dₒ + 1/dᵢ</h4>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
          <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
            f ({lang === 'de' ? 'Brennweite' : 'Focal length'}): <input type="number" value={focalLength} onChange={e => setFocalLength(+e.target.value)}
              style={{ width: 60, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px', marginLeft: 4 }} /> cm
          </label>
          <label style={{ color: '#aaa', fontSize: '0.82rem' }}>
            dₒ ({lang === 'de' ? 'Gegenstandsweite' : 'Object dist.'}): <input type="number" value={objectDist} onChange={e => setObjectDist(+e.target.value)}
              style={{ width: 60, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px', marginLeft: 4 }} /> cm
          </label>
        </div>
        <div style={{ fontSize: '0.88rem', color: '#ccc' }}>
          <div>dᵢ ({lang === 'de' ? 'Bildweite' : 'Image dist.'}): <strong style={{ color: '#00d4ff' }}>{isFinite(imageDist) ? imageDist.toFixed(1) : '∞'} cm</strong></div>
          <div>M ({lang === 'de' ? 'Vergroesserung' : 'Magnification'}): <strong style={{ color: isFinite(magnification) ? (Math.abs(magnification) > 1 ? '#44ff88' : '#ffaa44') : '#888' }}>{isFinite(magnification) ? magnification.toFixed(2) + 'x' : '-'}</strong></div>
          <div style={{ color: '#888', fontSize: '0.78rem', marginTop: 4 }}>
            {imageDist > 0 ? (lang === 'de' ? 'Reelles Bild (umgekehrt)' : 'Real image (inverted)') : (lang === 'de' ? 'Virtuelles Bild (aufrecht)' : 'Virtual image (upright)')}
            {Math.abs(magnification) > 1 ? ` — ${lang === 'de' ? 'vergroessert' : 'magnified'}` : ` — ${lang === 'de' ? 'verkleinert' : 'diminished'}`}
          </div>
        </div>
      </div>
    </div>
  );
}
