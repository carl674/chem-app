import { useState, useRef, useEffect, useCallback } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function FaradayTab() {
  const { lang } = useLang();
  const [playing, setPlaying] = useState(false);
  const [magnetX, setMagnetX] = useState(80);
  const frameRef = useRef<number>(0);
  const dirRef = useRef(1);
  const xRef = useRef(80);

  const coilX = 250;
  const coilW = 60;
  const magnetW = 70;

  const animate = useCallback(() => {
    xRef.current += dirRef.current * 1.2;
    if (xRef.current > 400) dirRef.current = -1;
    if (xRef.current < 40) dirRef.current = 1;
    setMagnetX(xRef.current);
    frameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (playing) {
      frameRef.current = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frameRef.current);
    }
    return () => cancelAnimationFrame(frameRef.current);
  }, [playing, animate]);

  // Compute flux and EMF approximation
  const magnetCenter = magnetX + magnetW / 2;
  const dist = Math.abs(magnetCenter - coilX);
  const maxFlux = 1.0;
  const sigma = 50;
  const flux = maxFlux * Math.exp(-(dist * dist) / (2 * sigma * sigma));
  const velocity = dirRef.current * 1.2;
  const dFluxDx = -flux * (magnetCenter - coilX) / (sigma * sigma);
  const emf = -dFluxDx * velocity;
  const emfNorm = Math.min(Math.max(emf / 0.03, -1), 1);

  // Colors based on EMF
  const emfColor = emfNorm > 0.05 ? '#44ff88' : emfNorm < -0.05 ? '#ff6644' : '#555';

  return (
    <div>
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Faradaysches Induktionsgesetz' : "Faraday's Law of Induction"}</h3>
        <div className="magnetism-formula">EMF = -N d\u03A6/dt</div>
        <p>
          {lang === 'de'
            ? 'Die induzierte Spannung (EMK) ist proportional zur Aenderungsrate des magnetischen Flusses durch die Spule. Das Minuszeichen (Lenzsche Regel) zeigt, dass die induzierte EMK der Flussaenderung entgegenwirkt.'
            : 'The induced electromotive force (EMF) is proportional to the rate of change of magnetic flux through the coil. The minus sign (Lenz\'s law) shows the induced EMF opposes the change in flux.'}
        </p>
      </div>

      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Magnet-durch-Spule Animation' : 'Magnet Through Coil Animation'}</h3>
        <div className="magnetism-svg-container">
          <svg viewBox="0 0 500 200" className="magnetism-svg">
            {/* Coil */}
            {Array.from({ length: 6 }, (_, i) => (
              <ellipse key={i} cx={coilX + i * (coilW / 5) - coilW / 2}
                cy={100} rx={5} ry={40} fill="none" stroke="#888" strokeWidth={2} />
            ))}
            <text x={coilX - 15} y={155} fill="#888" fontSize="10" textAnchor="middle">
              {lang === 'de' ? 'Spule' : 'Coil'}
            </text>
            {/* Magnet */}
            <rect x={magnetX} y={82} width={magnetW / 2} height={36} rx={2} fill="#ff4466" />
            <rect x={magnetX + magnetW / 2} y={82} width={magnetW / 2} height={36} rx={2} fill="#4488ff" />
            <text x={magnetX + magnetW / 4} y={104} fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle">N</text>
            <text x={magnetX + 3 * magnetW / 4} y={104} fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle">S</text>
            {/* Velocity arrow */}
            {playing && (
              <polygon
                points={dirRef.current > 0
                  ? `${magnetX + magnetW + 5},95 ${magnetX + magnetW + 18},100 ${magnetX + magnetW + 5},105`
                  : `${magnetX - 5},95 ${magnetX - 18},100 ${magnetX - 5},105`}
                fill="#ffd93d" />
            )}
            {/* Lenz arrow (current direction in coil) */}
            {Math.abs(emfNorm) > 0.05 && (
              <>
                <path d={emfNorm > 0
                  ? `M ${coilX + 30},60 A 30,30 0 1,1 ${coilX - 30},60`
                  : `M ${coilX - 30},60 A 30,30 0 1,0 ${coilX + 30},60`}
                  fill="none" stroke={emfColor} strokeWidth={2}
                  markerEnd="url(#lenzArr)" />
                <text x={coilX} y={25} fill={emfColor} fontSize="10" textAnchor="middle">
                  {lang === 'de' ? 'Induzierter Strom' : 'Induced current'}
                </text>
              </>
            )}
            <defs>
              <marker id="lenzArr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6" fill={emfColor} />
              </marker>
            </defs>
          </svg>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 8 }}>
          <button className="magnetism-play-btn" onClick={() => setPlaying(!playing)}>
            {playing
              ? (lang === 'de' ? 'Pause' : 'Pause')
              : (lang === 'de' ? 'Abspielen' : 'Play')}
          </button>
          <span style={{ color: '#aaa', fontSize: '0.82rem' }}>
            {lang === 'de' ? 'EMK' : 'EMF'}: <span style={{ color: emfColor, fontFamily: 'monospace' }}>
              {(emf * 1000).toFixed(2)} mV
            </span>
          </span>
        </div>
      </div>

      {/* Flux graph */}
      <div className="magnetism-card">
        <h3>{lang === 'de' ? 'Fluss & EMK' : 'Flux & EMF'}</h3>
        <div className="magnetism-svg-container">
          <svg viewBox="0 0 500 120" className="magnetism-svg">
            {/* Flux bar */}
            <text x={10} y={20} fill="#aaa" fontSize="10">{'\u03A6'}</text>
            <rect x={30} y={8} width={200} height={16} rx={3} fill="#1a1a30" />
            <rect x={30} y={8} width={flux * 200} height={16} rx={3} fill="#aa44ff" opacity={0.8} />
            <text x={240} y={20} fill="#aa44ff" fontSize="10" fontFamily="monospace">
              {flux.toFixed(3)} Wb
            </text>
            {/* EMF bar */}
            <text x={10} y={55} fill="#aaa" fontSize="10">EMF</text>
            <rect x={30} y={43} width={200} height={16} rx={3} fill="#1a1a30" />
            <rect x={130} y={43} width={Math.abs(emfNorm) * 100} height={16} rx={3}
              fill={emfColor} opacity={0.8}
              transform={emfNorm < 0 ? `translate(${-Math.abs(emfNorm) * 100},0)` : ''} />
            <text x={240} y={55} fill={emfColor} fontSize="10" fontFamily="monospace">
              {(emf * 1000).toFixed(2)} mV
            </text>
            {/* Legend */}
            <text x={10} y={95} fill="#888" fontSize="9">
              {lang === 'de'
                ? 'Lenzsche Regel: Induzierter Strom wirkt der Flussaenderung entgegen'
                : "Lenz's Law: Induced current opposes change in flux"}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
