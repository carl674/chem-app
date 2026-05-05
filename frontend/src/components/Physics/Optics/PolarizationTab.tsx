import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function PolarizationTab() {
  const { lang } = useLang();
  const [angle, setAngle] = useState(0); // degrees
  const [n1, setN1] = useState(1.0);
  const [n2, setN2] = useState(1.5);

  const rad = angle * Math.PI / 180;
  const intensity = Math.pow(Math.cos(rad), 2);
  const brewster = Math.atan(n2 / n1) * 180 / Math.PI;

  const W = 340, H = 160;
  const inputStyle = { width: 70, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px' };

  // intensity graph points
  const graphW = 300, graphH = 80;
  const graphPts: string[] = [];
  for (let a = 0; a <= 360; a += 2) {
    const x = 20 + (a / 360) * graphW;
    const y = 10 + graphH - Math.pow(Math.cos(a * Math.PI / 180), 2) * graphH;
    graphPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const markerX = 20 + (angle / 360) * graphW;
  const markerY = 10 + graphH - intensity * graphH;

  return (
    <div>
      {/* Malus's Law */}
      <div className="optics-card">
        <h4>{lang === 'de' ? 'Gesetz von Malus' : "Malus's Law"}</h4>
        <div className="optics-formula">I = I&#x2080; cos²(&#x3b8;)</div>
        <div className="optics-input-row">
          <label>
            {'\u03b8'}: <input type="range" min={0} max={360} value={angle} onChange={e => setAngle(+e.target.value)} style={{ width: 140, marginLeft: 4 }} />
            <input type="number" min={0} max={360} value={angle} onChange={e => setAngle(+e.target.value)} style={{ ...inputStyle, width: 50, marginLeft: 4 }} />°
          </label>
        </div>

        {/* Polarizer / analyzer visualization */}
        <div className="optics-svg-container">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
            {/* Unpolarized light arrow */}
            <line x1={20} y1={80} x2={80} y2={80} stroke="#ffcc00" strokeWidth={2} markerEnd="url(#arrowY)" />
            <text x={50} y={65} fill="#888" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Licht' : 'Light'}</text>
            {/* Polarizer */}
            <rect x={85} y={50} width={8} height={60} fill="#334" stroke="#44aaff" strokeWidth={1} rx={2} />
            <line x1={89} y1={52} x2={89} y2={108} stroke="#44aaff" strokeWidth={1.5} />
            <text x={89} y={44} fill="#44aaff" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Polarisator' : 'Polarizer'}</text>
            {/* Polarized arrow */}
            <line x1={98} y1={80} x2={170} y2={80} stroke="#44aaff" strokeWidth={2} />
            {/* Analyzer */}
            <g transform={`translate(180,80) rotate(${angle})`}>
              <rect x={-4} y={-30} width={8} height={60} fill="#334" stroke="#a855f7" strokeWidth={1} rx={2} />
              <line x1={0} y1={-28} x2={0} y2={28} stroke="#a855f7" strokeWidth={1.5} />
            </g>
            <text x={180} y={44} fill="#a855f7" fontSize={8} textAnchor="middle">{lang === 'de' ? 'Analysator' : 'Analyzer'}</text>
            {/* Transmitted */}
            <line x1={192} y1={80} x2={260} y2={80} stroke={`rgba(68,170,255,${intensity})`} strokeWidth={2 + intensity * 2} />
            <text x={270} y={84} fill="#888" fontSize={9}>I = {(intensity * 100).toFixed(0)}%</text>
            <defs>
              <marker id="arrowY" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                <polygon points="0,0 6,2 0,4" fill="#ffcc00" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Intensity graph */}
        <div className="optics-svg-container" style={{ marginTop: 8 }}>
          <svg width={graphW + 40} height={graphH + 30} viewBox={`0 0 ${graphW + 40} ${graphH + 30}`} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
            <line x1={20} y1={10} x2={20} y2={graphH + 10} stroke="#333" />
            <line x1={20} y1={graphH + 10} x2={graphW + 20} y2={graphH + 10} stroke="#333" />
            <polyline points={graphPts.join(' ')} fill="none" stroke="#44aaff" strokeWidth={1.5} />
            <circle cx={markerX} cy={markerY} r={4} fill="#a855f7" />
            <text x={graphW / 2 + 20} y={graphH + 24} fill="#888" fontSize={8} textAnchor="middle">{'\u03b8'} (0° - 360°)</text>
            <text x={8} y={14} fill="#888" fontSize={8}>I</text>
          </svg>
        </div>

        <div className="optics-result">
          I/I&#x2080; = <strong>{intensity.toFixed(3)}</strong> ({(intensity * 100).toFixed(1)}%)
        </div>
      </div>

      {/* Brewster's Angle */}
      <div className="optics-card">
        <h4>{lang === 'de' ? 'Brewster-Winkel' : "Brewster's Angle"}</h4>
        <div className="optics-formula">{'\u03b8'}_B = arctan(n&#x2082;/n&#x2081;)</div>
        <div className="optics-input-row">
          <label>n&#x2081;: <input type="number" step={0.1} min={1} value={n1} onChange={e => setN1(+e.target.value)} style={{ ...inputStyle, width: 60, marginLeft: 4 }} /></label>
          <label>n&#x2082;: <input type="number" step={0.1} min={1} value={n2} onChange={e => setN2(+e.target.value)} style={{ ...inputStyle, width: 60, marginLeft: 4 }} /></label>
        </div>
        <div className="optics-result">
          {'\u03b8'}_B = <strong>{brewster.toFixed(1)}°</strong>
          <span style={{ color: '#888', fontSize: '0.78rem', marginLeft: 12 }}>
            {lang === 'de' ? 'Reflektiertes Licht ist vollstaendig polarisiert' : 'Reflected light is fully polarized'}
          </span>
        </div>
      </div>
    </div>
  );
}
