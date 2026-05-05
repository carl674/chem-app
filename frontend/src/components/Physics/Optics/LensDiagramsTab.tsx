import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

type LensType = 'converging' | 'diverging';

export default function LensDiagramsTab() {
  const { lang } = useLang();
  const [lens, setLens] = useState<LensType>('converging');
  const [objDist, setObjDist] = useState(100);

  const f = 50; // focal length in px
  const W = 440, H = 220, lensX = 220, axisY = 110, objH = 35;

  const sign = lens === 'converging' ? 1 : -1;
  const fSigned = f * sign;
  const di = objDist !== fSigned ? 1 / (1 / fSigned - 1 / objDist) : Infinity;
  const mag = isFinite(di) ? -di / objDist : 0;
  const imgH = objH * mag;
  const isVirtual = isFinite(di) && di < 0;

  const objX = lensX - objDist;
  const imgX = lensX + di;
  const inputStyle = { width: 70, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px' };

  const caseLabel = () => {
    if (lens === 'diverging') return lang === 'de' ? 'Immer virtuell, aufrecht, verkleinert' : 'Always virtual, upright, diminished';
    if (objDist > 2 * f) return lang === 'de' ? 'Objekt jenseits 2F: reell, umgekehrt, verkleinert' : 'Object beyond 2F: real, inverted, diminished';
    if (Math.abs(objDist - 2 * f) < 2) return lang === 'de' ? 'Objekt bei 2F: reell, umgekehrt, gleich gross' : 'Object at 2F: real, inverted, same size';
    if (objDist > f) return lang === 'de' ? 'Objekt zwischen F und 2F: reell, umgekehrt, vergroessert' : 'Object between F and 2F: real, inverted, magnified';
    if (Math.abs(objDist - f) < 2) return lang === 'de' ? 'Objekt bei F: Bild im Unendlichen' : 'Object at F: image at infinity';
    return lang === 'de' ? 'Objekt innerhalb F: virtuell, aufrecht, vergroessert' : 'Object inside F: virtual, upright, magnified';
  };

  return (
    <div>
      <div className="optics-selector">
        <button className={lens === 'converging' ? 'active' : ''} onClick={() => setLens('converging')}>
          {lang === 'de' ? 'Sammellinse (konvex)' : 'Converging (convex)'}
        </button>
        <button className={lens === 'diverging' ? 'active' : ''} onClick={() => setLens('diverging')}>
          {lang === 'de' ? 'Zerstreuungslinse (konkav)' : 'Diverging (concave)'}
        </button>
      </div>

      <div className="optics-card">
        <div className="optics-formula">1/f = 1/d&#x2092; + 1/d&#x1d62;</div>
        <div className="optics-input-row">
          <label>{lang === 'de' ? 'Objektabstand' : 'Object distance'}:
            <input type="range" min={15} max={180} value={objDist} onChange={e => setObjDist(+e.target.value)} style={{ marginLeft: 6, width: 120 }} />
            <input type="number" min={15} max={180} value={objDist} onChange={e => setObjDist(+e.target.value)} style={{ ...inputStyle, width: 50, marginLeft: 4 }} />
          </label>
        </div>

        <div className="optics-svg-container">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
            <line x1={10} y1={axisY} x2={W - 10} y2={axisY} stroke="#333" strokeDasharray="4 3" />
            {/* Lens */}
            {lens === 'converging' ? (
              <ellipse cx={lensX} cy={axisY} rx={4} ry={55} stroke="#8888cc" strokeWidth={2} fill="none" />
            ) : (<>
              <path d={`M ${lensX - 4},${axisY - 55} Q ${lensX + 4},${axisY} ${lensX - 4},${axisY + 55}`} stroke="#8888cc" strokeWidth={2} fill="none" />
              <path d={`M ${lensX + 4},${axisY - 55} Q ${lensX - 4},${axisY} ${lensX + 4},${axisY + 55}`} stroke="#8888cc" strokeWidth={2} fill="none" />
            </>)}
            {/* Focal points */}
            <circle cx={lensX - f} cy={axisY} r={3} fill="#ffcc00" />
            <text x={lensX - f} y={axisY + 14} fill="#ffcc00" fontSize={9} textAnchor="middle">F</text>
            <circle cx={lensX + f} cy={axisY} r={3} fill="#ffcc00" />
            <text x={lensX + f} y={axisY + 14} fill="#ffcc00" fontSize={9} textAnchor="middle">F'</text>
            {/* 2F marks */}
            <circle cx={lensX - 2 * f} cy={axisY} r={2} fill="#ff8844" />
            <text x={lensX - 2 * f} y={axisY + 14} fill="#ff8844" fontSize={8} textAnchor="middle">2F</text>
            <circle cx={lensX + 2 * f} cy={axisY} r={2} fill="#ff8844" />
            <text x={lensX + 2 * f} y={axisY + 14} fill="#ff8844" fontSize={8} textAnchor="middle">2F'</text>

            {/* Object */}
            <line x1={objX} y1={axisY} x2={objX} y2={axisY - objH} stroke="#44ff88" strokeWidth={2} />
            <polygon points={`${objX - 4},${axisY - objH + 6} ${objX},${axisY - objH} ${objX + 4},${axisY - objH + 6}`} fill="#44ff88" />

            {/* Rays */}
            {isFinite(di) && <>
              {/* Ray 1: parallel -> through F' */}
              <line x1={objX} y1={axisY - objH} x2={lensX} y2={axisY - objH} stroke="#ffcc00" strokeWidth={1.2} />
              <line x1={lensX} y1={axisY - objH} x2={Math.min(W - 5, Math.max(5, imgX))} y2={axisY - imgH} stroke="#ffcc00" strokeWidth={1.2} strokeDasharray={isVirtual ? '4 3' : 'none'} />
              {/* Ray 2: through center -> straight */}
              <line x1={objX} y1={axisY - objH} x2={Math.min(W - 5, Math.max(5, imgX))} y2={axisY - imgH} stroke="#ff6644" strokeWidth={1.2} opacity={0.6} strokeDasharray={isVirtual ? '4 3' : 'none'} />
              {/* Ray 3: through F -> parallel */}
              {lens === 'converging' && objDist > f && <>
                <line x1={objX} y1={axisY - objH} x2={lensX} y2={axisY - objH + objH * (lensX - objX) / (objX - (lensX - f))} stroke="#44aaff" strokeWidth={1.2} opacity={0.6} />
              </>}
            </>}

            {/* Image */}
            {isFinite(di) && Math.abs(di) < 400 && (
              <line x1={imgX} y1={axisY} x2={imgX} y2={axisY - imgH}
                stroke={isVirtual ? '#ff88aa' : '#44aaff'} strokeWidth={2}
                strokeDasharray={isVirtual ? '4 3' : 'none'} />
            )}
          </svg>
        </div>

        <div className="optics-result" style={{ marginTop: 10 }}>
          {isFinite(di) ? (<>
            <div>d&#x1d62; = <strong>{di.toFixed(1)}</strong> &nbsp;|&nbsp; M = <strong>{mag.toFixed(2)}</strong></div>
            <div style={{ color: '#888', fontSize: '0.78rem', marginTop: 4 }}>{caseLabel()}</div>
          </>) : (
            <span style={{ color: '#ffcc00' }}>{lang === 'de' ? 'Bild im Unendlichen' : 'Image at infinity'}</span>
          )}
        </div>
      </div>
    </div>
  );
}
