import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

type MirrorType = 'plane' | 'concave' | 'convex';

export default function MirrorDiagramsTab() {
  const { lang } = useLang();
  const [mirror, setMirror] = useState<MirrorType>('concave');
  const [objDist, setObjDist] = useState(60); // pixels from mirror center

  const f = 50; // focal length in px
  const R = 2 * f; // center of curvature
  const W = 420, H = 220, mirrorX = 340, axisY = 110;
  const objH = 30;

  // compute image for curved mirrors
  const doVal = objDist; // object distance (positive, left of mirror)
  const di = mirror === 'plane' ? -doVal : 1 / (1 / f - 1 / doVal) * (mirror === 'convex' ? -1 : 1);
  const computedDi = mirror === 'plane' ? doVal : (mirror === 'concave'
    ? (doVal !== f ? 1 / (1 / f - 1 / doVal) : Infinity)
    : -1 / (1 / f + 1 / doVal));
  const mag = mirror === 'plane' ? 1 : (isFinite(computedDi) ? -computedDi / doVal : 0);
  const imgH = objH * mag;

  const objX = mirrorX - doVal;
  const imgX = mirror === 'plane' ? mirrorX + doVal : mirrorX - computedDi;
  const isVirtual = mirror === 'plane' || computedDi < 0;

  const inputStyle = { width: 70, background: '#080814', border: '1px solid #222244', borderRadius: 4, color: '#e0e0e0', padding: '4px 6px' };

  return (
    <div>
      <div className="optics-selector">
        {(['plane', 'concave', 'convex'] as MirrorType[]).map(t => (
          <button key={t} className={mirror === t ? 'active' : ''} onClick={() => setMirror(t)}>
            {t === 'plane' ? (lang === 'de' ? 'Planspiegel' : 'Plane')
              : t === 'concave' ? (lang === 'de' ? 'Konkavspiegel' : 'Concave')
              : (lang === 'de' ? 'Konvexspiegel' : 'Convex')}
          </button>
        ))}
      </div>

      <div className="optics-card">
        <div className="optics-formula">1/f = 1/d&#x2092; + 1/d&#x1d62;</div>
        <div className="optics-input-row">
          <label>{lang === 'de' ? 'Objektabstand' : 'Object distance'}:
            <input type="range" min={20} max={150} value={objDist} onChange={e => setObjDist(+e.target.value)} style={{ marginLeft: 6, width: 120 }} />
            <input type="number" min={20} max={150} value={objDist} onChange={e => setObjDist(+e.target.value)} style={{ ...inputStyle, width: 50, marginLeft: 4 }} />
          </label>
        </div>

        <div className="optics-svg-container">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
            {/* axis */}
            <line x1={10} y1={axisY} x2={W - 10} y2={axisY} stroke="#333" strokeDasharray="4 3" />
            {/* mirror surface */}
            {mirror === 'plane' ? (
              <line x1={mirrorX} y1={axisY - 60} x2={mirrorX} y2={axisY + 60} stroke="#8888cc" strokeWidth={3} />
            ) : (
              <path d={mirror === 'concave'
                ? `M ${mirrorX + 8},${axisY - 60} Q ${mirrorX - 12},${axisY} ${mirrorX + 8},${axisY + 60}`
                : `M ${mirrorX - 8},${axisY - 60} Q ${mirrorX + 12},${axisY} ${mirrorX - 8},${axisY + 60}`}
                stroke="#8888cc" strokeWidth={3} fill="none" />
            )}
            {/* focal point F and center C */}
            {mirror !== 'plane' && <>
              <circle cx={mirrorX - f} cy={axisY} r={3} fill="#ffcc00" />
              <text x={mirrorX - f} y={axisY + 14} fill="#ffcc00" fontSize={10} textAnchor="middle">F</text>
              <circle cx={mirrorX - R} cy={axisY} r={3} fill="#ff8844" />
              <text x={mirrorX - R} y={axisY + 14} fill="#ff8844" fontSize={10} textAnchor="middle">C</text>
            </>}
            {/* object arrow */}
            <line x1={objX} y1={axisY} x2={objX} y2={axisY - objH} stroke="#44ff88" strokeWidth={2} />
            <polygon points={`${objX - 4},${axisY - objH + 6} ${objX},${axisY - objH} ${objX + 4},${axisY - objH + 6}`} fill="#44ff88" />
            <text x={objX} y={axisY + 14} fill="#44ff88" fontSize={9} textAnchor="middle">{lang === 'de' ? 'Obj' : 'Obj'}</text>

            {/* rays for curved mirrors */}
            {mirror !== 'plane' && isFinite(computedDi) && <>
              {/* Ray 1: parallel to axis -> reflects through F (concave) or diverges from F (convex) */}
              <line x1={objX} y1={axisY - objH} x2={mirrorX} y2={axisY - objH} stroke="#ffcc00" strokeWidth={1.2} />
              {mirror === 'concave' ? (
                <line x1={mirrorX} y1={axisY - objH} x2={isVirtual ? mirrorX + 50 : Math.min(imgX, mirrorX + 50)} y2={isVirtual ? axisY - objH + (objH / f) * 50 : axisY - imgH} stroke="#ffcc00" strokeWidth={1.2} />
              ) : (
                <line x1={mirrorX} y1={axisY - objH} x2={objX - 30} y2={axisY - objH - (objH / f) * 30} stroke="#ffcc00" strokeWidth={1.2} />
              )}
              {/* Ray 2: through center -> reflects back */}
              <line x1={objX} y1={axisY - objH} x2={mirrorX} y2={axisY - objH * (mirrorX - (mirrorX - R)) / (objX - (mirrorX - R))} stroke="#ff6644" strokeWidth={1.2} opacity={0.7} />
              {/* Ray 3: through F -> parallel after reflection */}
              {mirror === 'concave' && doVal > f && <>
                <line x1={objX} y1={axisY - objH} x2={mirrorX} y2={axisY + objH * (mirrorX - objX) / (objX - (mirrorX - f)) - objH} stroke="#44aaff" strokeWidth={1.2} opacity={0.7} />
              </>}
            </>}

            {/* image arrow */}
            {isFinite(computedDi) && isFinite(imgH) && Math.abs(computedDi) < 300 && (
              <>
                <line x1={mirror === 'plane' ? mirrorX + doVal : imgX} y1={axisY}
                      x2={mirror === 'plane' ? mirrorX + doVal : imgX} y2={axisY - imgH}
                      stroke={isVirtual ? '#ff88aa' : '#44aaff'} strokeWidth={2} strokeDasharray={isVirtual ? '4 3' : 'none'} />
                <text x={mirror === 'plane' ? mirrorX + doVal : imgX} y={axisY + 14}
                      fill={isVirtual ? '#ff88aa' : '#44aaff'} fontSize={9} textAnchor="middle">
                  {lang === 'de' ? 'Bild' : 'Img'}
                </text>
              </>
            )}

            {/* plane mirror: equal-distance lines */}
            {mirror === 'plane' && <>
              <line x1={objX} y1={axisY - objH} x2={mirrorX} y2={axisY - objH} stroke="#ffcc00" strokeWidth={1} strokeDasharray="3 2" />
              <line x1={mirrorX} y1={axisY - objH} x2={mirrorX + doVal} y2={axisY - objH} stroke="#ff88aa" strokeWidth={1} strokeDasharray="4 3" />
            </>}
          </svg>
        </div>

        <div className="optics-result" style={{ marginTop: 10 }}>
          {mirror === 'plane' ? (
            <span>{lang === 'de' ? 'Virtuelles, aufrechtes Bild in gleicher Entfernung hinter dem Spiegel' : 'Virtual, upright image at equal distance behind mirror'}</span>
          ) : isFinite(computedDi) ? (<>
            <div>d&#x1d62; = <strong>{computedDi.toFixed(1)}</strong> &nbsp;|&nbsp; M = <strong>{mag.toFixed(2)}</strong></div>
            <div style={{ color: '#888', fontSize: '0.78rem', marginTop: 4 }}>
              {isVirtual ? (lang === 'de' ? 'Virtuelles Bild' : 'Virtual image') : (lang === 'de' ? 'Reelles Bild' : 'Real image')}
              {' — '}
              {mag > 0 ? (lang === 'de' ? 'aufrecht' : 'upright') : (lang === 'de' ? 'umgekehrt' : 'inverted')}
              {' — '}
              {Math.abs(mag) > 1 ? (lang === 'de' ? 'vergroessert' : 'magnified') : (lang === 'de' ? 'verkleinert' : 'diminished')}
            </div>
          </>) : (
            <span style={{ color: '#ffcc00' }}>{lang === 'de' ? 'Objekt im Brennpunkt: Bild im Unendlichen' : 'Object at focal point: image at infinity'}</span>
          )}
        </div>
      </div>
    </div>
  );
}
