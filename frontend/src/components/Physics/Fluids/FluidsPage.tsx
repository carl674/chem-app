import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import './Fluids.css';

/* ======================================================================
   Tab 1 -- Pressure & Pascal's Law
   ====================================================================== */

const PRESSURE_UNITS: { key: string; label: string; factor: number }[] = [
  { key: 'Pa', label: 'Pa', factor: 1 },
  { key: 'atm', label: 'atm', factor: 1 / 101325 },
  { key: 'bar', label: 'bar', factor: 1e-5 },
  { key: 'psi', label: 'psi', factor: 1 / 6894.757 },
  { key: 'mmHg', label: 'mmHg', factor: 1 / 133.322 },
];

const FLUID_PRESETS = [
  { label_en: 'Water', label_de: 'Wasser', rho: 1000 },
  { label_en: 'Seawater', label_de: 'Meerwasser', rho: 1025 },
  { label_en: 'Mercury', label_de: 'Quecksilber', rho: 13600 },
  { label_en: 'Oil', label_de: 'Oel', rho: 800 },
];

function PressureTab() {
  const { lang } = useLang();
  const de = lang === 'de';

  // P = F/A
  const [force, setForce] = useState(100);
  const [area, setArea] = useState(0.5);
  const pressureFA = area > 0 ? force / area : 0;

  // Depth pressure
  const [rho, setRho] = useState(1000);
  const [depth, setDepth] = useState(10);
  const [p0, setP0] = useState(101325);
  const g = 9.81;
  const pDepth = p0 + rho * g * depth;

  // Pascal hydraulic press
  const [f1, setF1] = useState(50);
  const [a1, setA1] = useState(0.01);
  const [a2, setA2] = useState(0.1);
  const f2 = a1 > 0 ? f1 * (a2 / a1) : 0;

  // Depth marker positions for SVG
  const maxDepthDisplay = Math.max(depth, 1);
  const markers = [0, 0.25, 0.5, 0.75, 1].map(f => ({
    frac: f,
    d: f * maxDepthDisplay,
    p: p0 + rho * g * f * maxDepthDisplay,
  }));

  return (
    <div className="fluids-section">
      {/* P = F/A calculator */}
      <div className="fluids-card">
        <h4>{de ? 'Druck: P = F / A' : 'Pressure: P = F / A'}</h4>
        <code className="fluids-formula">P = F / A</code>
        <div className="fluids-fields fluids-row">
          <label>{de ? 'Kraft (F)' : 'Force (F)'} [N]
            <input type="number" value={force} onChange={e => setForce(+e.target.value)} />
          </label>
          <label>{de ? 'Flaeche (A)' : 'Area (A)'} [m2]
            <input type="number" min={0.001} step={0.01} value={area} onChange={e => setArea(+e.target.value)} />
          </label>
        </div>
        <div className="fluids-results">
          <div className="fluids-result">P = <strong>{pressureFA.toFixed(2)} Pa</strong></div>
        </div>
        <div className="fluids-unit-row">
          {PRESSURE_UNITS.map(u => (
            <span key={u.key}>{u.label}: <strong>{(pressureFA * u.factor).toPrecision(5)}</strong></span>
          ))}
        </div>
      </div>

      {/* Pressure at depth */}
      <div className="fluids-card">
        <h4>{de ? 'Druck in der Tiefe' : 'Pressure at Depth'}</h4>
        <code className="fluids-formula">{`P = P\u2080 + \u03C1gh`}</code>
        <div className="fluids-presets">
          {FLUID_PRESETS.map(fp => (
            <button key={fp.rho} className={`fluids-preset-btn${rho === fp.rho ? ' active' : ''}`}
              onClick={() => setRho(fp.rho)}>
              {de ? fp.label_de : fp.label_en} ({fp.rho} kg/m3)
            </button>
          ))}
        </div>
        <div className="fluids-fields fluids-row">
          <label>{de ? 'Dichte' : 'Density'} [kg/m3]
            <input type="number" value={rho} onChange={e => setRho(+e.target.value)} />
          </label>
          <label>{de ? 'Tiefe (h)' : 'Depth (h)'} [m]
            <input type="number" min={0} step={0.5} value={depth} onChange={e => setDepth(+e.target.value)} />
          </label>
          <label>{de ? 'Atmosphaerendruck' : 'Atmospheric P'} [Pa]
            <input type="number" value={p0} onChange={e => setP0(+e.target.value)} />
          </label>
        </div>
        <div className="fluids-results">
          <div className="fluids-result">P = <strong>{pDepth.toFixed(0)} Pa</strong> ({(pDepth / 101325).toFixed(3)} atm)</div>
        </div>

        {/* Water column SVG */}
        <div className="fluids-svg-wrap">
          <svg viewBox="0 0 400 260">
            {/* Container */}
            <rect x="100" y="20" width="200" height="220" rx="6" fill="#0077b620" stroke="#0077b6" strokeWidth="1.5" />
            {/* Water fill */}
            <rect x="101" y="21" width="198" height="218" rx="5" fill="#00b4d818" />
            {/* Surface label */}
            <text x="50" y="28" fill="#aaa" fontSize="10" textAnchor="end">{de ? 'Oberflaeche' : 'Surface'}</text>
            <line x1="55" y1="24" x2="98" y2="24" stroke="#555" strokeDasharray="3,3" />
            {/* Depth markers */}
            {markers.map((m, i) => {
              const y = 24 + m.frac * 212;
              return (
                <g key={i}>
                  <line x1="100" y1={y} x2="300" y2={y} stroke="#00b4d844" strokeDasharray="4,4" strokeWidth="0.7" />
                  <text x="310" y={y + 4} fill="#00b4d8" fontSize="9">{m.d.toFixed(1)}m</text>
                  <text x="370" y={y + 4} fill="#aaa" fontSize="8">{(m.p / 1000).toFixed(1)} kPa</text>
                </g>
              );
            })}
            {/* Arrow showing depth */}
            <line x1="85" y1="24" x2="85" y2="236" stroke="#ff6644" strokeWidth="1.5" markerEnd="url(#flDepthArr)" />
            <text x="78" y="135" fill="#ff6644" fontSize="9" textAnchor="end" transform="rotate(-90,78,135)">h = {depth}m</text>
            <defs>
              <marker id="flDepthArr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L3,6 L6,0Z" fill="#ff6644" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      {/* Pascal's principle -- hydraulic press */}
      <div className="fluids-card">
        <h4>{de ? 'Pascalsches Prinzip -- Hydraulische Presse' : "Pascal's Principle -- Hydraulic Press"}</h4>
        <code className="fluids-formula">{`F\u2081/A\u2081 = F\u2082/A\u2082  \u21D2  F\u2082 = F\u2081 \u00D7 A\u2082/A\u2081`}</code>
        <div className="fluids-fields fluids-row">
          <label>{de ? 'Eingangskraft' : 'Input Force'} F1 [N]
            <input type="number" value={f1} onChange={e => setF1(+e.target.value)} />
          </label>
          <label>{de ? 'Kleine Flaeche' : 'Small Area'} A1 [m2]
            <input type="number" min={0.001} step={0.001} value={a1} onChange={e => setA1(+e.target.value)} />
          </label>
          <label>{de ? 'Grosse Flaeche' : 'Large Area'} A2 [m2]
            <input type="number" min={0.001} step={0.001} value={a2} onChange={e => setA2(+e.target.value)} />
          </label>
        </div>
        <div className="fluids-results">
          <div className="fluids-result">{de ? 'Ausgangskraft' : 'Output Force'} F2 = <strong>{f2.toFixed(2)} N</strong></div>
          <div className="fluids-result">{de ? 'Mechanischer Vorteil' : 'Mechanical Advantage'} = <strong>{a1 > 0 ? (a2 / a1).toFixed(2) : '---'}x</strong></div>
        </div>

        {/* Hydraulic press SVG */}
        <div className="fluids-svg-wrap">
          <svg viewBox="0 0 440 180">
            {/* Fluid reservoir */}
            <rect x="40" y="100" width="360" height="60" rx="8" fill="#00b4d815" stroke="#0077b6" strokeWidth="1.5" />
            {/* Small piston */}
            <rect x="70" y="50" width="40" height="50" rx="3" fill="#4466ff" opacity="0.7" />
            <line x1="90" y1="20" x2="90" y2="48" stroke="#ff6644" strokeWidth="2" markerEnd="url(#flPistonArr)" />
            <text x="90" y="14" fill="#ff6644" fontSize="10" textAnchor="middle">F1={f1}N</text>
            <text x="90" y="70" fill="#ccc" fontSize="9" textAnchor="middle">A1</text>
            {/* Large piston */}
            {(() => {
              const w2 = Math.min(Math.max(40 * Math.sqrt(a2 / Math.max(a1, 0.001)), 50), 160);
              const cx = 310;
              return (
                <>
                  <rect x={cx - w2 / 2} y="50" width={w2} height="50" rx="3" fill="#00b4d8" opacity="0.7" />
                  <line x1={cx} y1="48" x2={cx} y2="20" stroke="#00b4d8" strokeWidth="2" markerEnd="url(#flPistonArrUp)" />
                  <text x={cx} y="14" fill="#00b4d8" fontSize="10" textAnchor="middle">F2={f2.toFixed(1)}N</text>
                  <text x={cx} y="70" fill="#ccc" fontSize="9" textAnchor="middle">A2</text>
                </>
              );
            })()}
            {/* Connecting fluid */}
            <text x="200" y="135" fill="#aaa" fontSize="10" textAnchor="middle">
              {de ? 'Fluessigkeit (inkompressibel)' : 'Fluid (incompressible)'}
            </text>
            <defs>
              <marker id="flPistonArr" markerWidth="6" markerHeight="6" refX="3" refY="0" orient="auto">
                <path d="M0,0 L3,6 L6,0Z" fill="#ff6644" />
              </marker>
              <marker id="flPistonArrUp" markerWidth="6" markerHeight="6" refX="3" refY="6" orient="auto">
                <path d="M0,6 L3,0 L6,6Z" fill="#00b4d8" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="fluids-explain">
          <div className="fluids-explain-title">{de ? 'Wie funktioniert ein Wagenheber?' : 'How does a car jack work?'}</div>
          {de
            ? 'Ein hydraulischer Wagenheber nutzt Pascals Prinzip: Eine kleine Kraft auf einen kleinen Kolben erzeugt denselben Druck auf einen grossen Kolben. Da der Druck im gesamten Fluid gleich ist (P = F/A), wird die Kraft um das Verhaeltnis der Flaechen verstaerkt. Ein typischer Wagenheber hat ein Flaechenverhaeltnis von 10:1, sodass 100 N Eingangskraft 1000 N Hubkraft erzeugen -- genug, um ein Auto anzuheben.'
            : "A hydraulic car jack uses Pascal's principle: a small force on a small piston creates the same pressure on a large piston. Since pressure is equal throughout the fluid (P = F/A), the force is multiplied by the area ratio. A typical car jack has an area ratio of ~10:1, so 100 N of input force produces 1000 N of lifting force -- enough to raise a car."}
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
   Tab 2 -- Buoyancy (Archimedes)
   ====================================================================== */

const BUOYANCY_PRESETS = [
  { label_en: 'Wood in Water', label_de: 'Holz in Wasser', rhoObj: 600, rhoFluid: 1000 },
  { label_en: 'Ice in Water', label_de: 'Eis in Wasser', rhoObj: 917, rhoFluid: 1000 },
  { label_en: 'Steel in Water', label_de: 'Stahl in Wasser', rhoObj: 7800, rhoFluid: 1000 },
  { label_en: 'Steel in Mercury', label_de: 'Stahl in Quecksilber', rhoObj: 7800, rhoFluid: 13600 },
  { label_en: 'Helium Balloon in Air', label_de: 'Heliumballon in Luft', rhoObj: 0.164, rhoFluid: 1.225 },
];

function BuoyancyTab() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [rhoObj, setRhoObj] = useState(600);
  const [rhoFluid, setRhoFluid] = useState(1000);
  const [volume, setVolume] = useState(0.01); // m^3
  const g = 9.81;

  const weight = rhoObj * volume * g;
  const fBuoyant = rhoFluid * volume * g;
  const fracSubmerged = rhoFluid > 0 ? Math.min(rhoObj / rhoFluid, 1) : 0;
  const status: 'floats' | 'sinks' | 'neutral' =
    rhoObj < rhoFluid ? 'floats' : rhoObj > rhoFluid ? 'sinks' : 'neutral';

  const statusLabel = {
    floats: de ? 'Schwimmt' : 'Floats',
    sinks: de ? 'Sinkt' : 'Sinks',
    neutral: de ? 'Schwebt (neutral)' : 'Neutral Buoyancy',
  };

  // SVG object position
  const objH = 60;
  const waterY = 100;
  const objY = status === 'sinks' ? 160 : status === 'neutral' ? waterY : waterY - objH * (1 - fracSubmerged);

  return (
    <div className="fluids-section">
      <div className="fluids-card">
        <h4>{de ? 'Archimedisches Prinzip' : "Archimedes' Principle"}</h4>
        <code className="fluids-formula">{`F_buoyant = \u03C1_fluid \u00D7 V_displaced \u00D7 g`}</code>

        <div className="fluids-presets">
          {BUOYANCY_PRESETS.map((bp, i) => (
            <button key={i} className="fluids-preset-btn"
              onClick={() => { setRhoObj(bp.rhoObj); setRhoFluid(bp.rhoFluid); }}>
              {de ? bp.label_de : bp.label_en}
            </button>
          ))}
        </div>

        <div className="fluids-fields fluids-row">
          <label>{de ? 'Objektdichte' : 'Object Density'} [kg/m3]
            <input type="number" min={0} step={10} value={rhoObj} onChange={e => setRhoObj(+e.target.value)} />
          </label>
          <label>{de ? 'Fluiddichte' : 'Fluid Density'} [kg/m3]
            <input type="number" min={0} step={10} value={rhoFluid} onChange={e => setRhoFluid(+e.target.value)} />
          </label>
          <label>{de ? 'Volumen' : 'Volume'} [m3]
            <input type="number" min={0.0001} step={0.001} value={volume} onChange={e => setVolume(+e.target.value)} />
          </label>
        </div>

        <div className={`fluids-status ${status}`}>{statusLabel[status]}</div>

        <div className="fluids-results">
          <div className="fluids-result">{de ? 'Gewichtskraft' : 'Weight'}: <strong>{weight.toFixed(2)} N</strong></div>
          <div className="fluids-result">{de ? 'Auftriebskraft' : 'Buoyant Force'}: <strong>{fBuoyant.toFixed(2)} N</strong></div>
          <div className="fluids-result">{de ? 'Nettokraft' : 'Net Force'}: <strong>{(fBuoyant - weight).toFixed(2)} N</strong> ({fBuoyant > weight ? (de ? 'aufwaerts' : 'upward') : fBuoyant < weight ? (de ? 'abwaerts' : 'downward') : '0'})</div>
          {status === 'floats' && (
            <div className="fluids-result">{de ? 'Eingetaucht' : 'Fraction Submerged'}: <strong>{(fracSubmerged * 100).toFixed(1)}%</strong></div>
          )}
        </div>

        {/* Buoyancy SVG */}
        <div className="fluids-svg-wrap">
          <svg viewBox="0 0 400 260">
            {/* Container */}
            <rect x="80" y="40" width="240" height="200" rx="6" fill="none" stroke="#2a2a4a" strokeWidth="1.5" />
            {/* Water */}
            <rect x="81" y={waterY} width="238" height={140} fill="#00b4d815" />
            <line x1="80" y1={waterY} x2="320" y2={waterY} stroke="#00b4d8" strokeWidth="1" strokeDasharray="4,4" />
            <text x="330" y={waterY + 4} fill="#00b4d8" fontSize="9">{de ? 'Oberflaeche' : 'Surface'}</text>
            {/* Object */}
            <rect x="170" y={objY} width="60" height={objH} rx="4"
              fill={status === 'floats' ? '#4466ff' : status === 'sinks' ? '#ff6644' : '#ffd93d'} opacity="0.7" />
            <text x="200" y={objY + objH / 2 + 4} fill="#fff" fontSize="10" textAnchor="middle">
              {rhoObj}
            </text>
            {/* Weight arrow down */}
            <line x1="200" y1={objY + objH + 2} x2="200" y2={objY + objH + 30}
              stroke="#ff6644" strokeWidth="2" markerEnd="url(#flBuoyDown)" />
            <text x="220" y={objY + objH + 22} fill="#ff6644" fontSize="9">W</text>
            {/* Buoyancy arrow up */}
            <line x1="200" y1={objY - 2} x2="200" y2={objY - 30}
              stroke="#00b4d8" strokeWidth="2" markerEnd="url(#flBuoyUp)" />
            <text x="215" y={objY - 18} fill="#00b4d8" fontSize="9">Fb</text>
            {/* Density labels */}
            <text x="90" y={waterY + 30} fill="#00b4d8" fontSize="9" opacity="0.7">
              {de ? 'Fluid' : 'Fluid'}: {rhoFluid} kg/m3
            </text>
            <defs>
              <marker id="flBuoyDown" markerWidth="6" markerHeight="6" refX="3" refY="0" orient="auto">
                <path d="M0,0 L3,6 L6,0Z" fill="#ff6644" />
              </marker>
              <marker id="flBuoyUp" markerWidth="6" markerHeight="6" refX="3" refY="6" orient="auto">
                <path d="M0,6 L3,0 L6,6Z" fill="#00b4d8" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="fluids-explain">
          <div className="fluids-explain-title">{de ? 'Warum schwimmen Schiffe?' : 'Why do ships float?'}</div>
          {de
            ? 'Obwohl Stahl dichter als Wasser ist (7800 vs 1000 kg/m3), schwimmt ein Schiff, weil sein Rumpf grosse Hohlraeume voller Luft enthaelt. Die durchschnittliche Dichte des gesamten Schiffes (Stahl + Luft) ist geringer als die von Wasser. Das Schiff verdraengt genug Wasser, damit die Auftriebskraft sein Gewicht ausgleicht. Deshalb sinkt ein Schiff, wenn Wasser in den Rumpf eindringt -- die durchschnittliche Dichte steigt ueber die des Wassers.'
            : "Although steel is denser than water (7800 vs 1000 kg/m3), a ship floats because its hull contains large air-filled spaces. The average density of the entire ship (steel + air) is less than water. The ship displaces enough water so that the buoyant force balances its weight. This is why a ship sinks if water enters the hull -- the average density rises above that of water."}
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
   Tab 3 -- Bernoulli's Equation
   ====================================================================== */

function BernoulliTab() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [d1, setD1] = useState(0.1); // diameter in m
  const [d2, setD2] = useState(0.05);
  const [v1, setV1] = useState(2); // m/s
  const [rhoB, setRhoB] = useState(1000);
  const [h1, setH1] = useState(0);
  const [h2, setH2] = useState(0);
  const [p1, setP1] = useState(200000); // Pa

  const a1 = Math.PI * (d1 / 2) ** 2;
  const a2 = Math.PI * (d2 / 2) ** 2;
  const v2 = a2 > 0 ? (a1 * v1) / a2 : 0;
  const g = 9.81;
  // Bernoulli: P1 + 0.5*rho*v1^2 + rho*g*h1 = P2 + 0.5*rho*v2^2 + rho*g*h2
  const p2 = p1 + 0.5 * rhoB * (v1 ** 2 - v2 ** 2) + rhoB * g * (h1 - h2);

  // SVG pipe narrowing
  const pipeW = 440;
  const pipeH = 180;
  const wideH = 70;
  const narrowH = Math.max(20, wideH * (d2 / Math.max(d1, 0.001)));

  return (
    <div className="fluids-section">
      <div className="fluids-card">
        <h4>{de ? 'Bernoulli-Gleichung' : "Bernoulli's Equation"}</h4>
        <code className="fluids-formula">{`P\u2081 + \u00BD\u03C1v\u2081\u00B2 + \u03C1gh\u2081 = P\u2082 + \u00BD\u03C1v\u2082\u00B2 + \u03C1gh\u2082`}</code>

        <div className="fluids-fields">
          <div className="fluids-row">
            <label>{de ? 'Durchmesser 1' : 'Diameter 1'} [m]
              <input type="number" min={0.001} step={0.01} value={d1} onChange={e => setD1(+e.target.value)} />
            </label>
            <label>{de ? 'Durchmesser 2' : 'Diameter 2'} [m]
              <input type="number" min={0.001} step={0.01} value={d2} onChange={e => setD2(+e.target.value)} />
            </label>
            <label>{de ? 'Geschwindigkeit 1' : 'Velocity 1'} [m/s]
              <input type="number" min={0} step={0.1} value={v1} onChange={e => setV1(+e.target.value)} />
            </label>
          </div>
          <div className="fluids-row">
            <label>{de ? 'Dichte' : 'Density'} [kg/m3]
              <input type="number" value={rhoB} onChange={e => setRhoB(+e.target.value)} />
            </label>
            <label>{de ? 'Hoehe 1' : 'Height 1'} [m]
              <input type="number" step={0.5} value={h1} onChange={e => setH1(+e.target.value)} />
            </label>
            <label>{de ? 'Hoehe 2' : 'Height 2'} [m]
              <input type="number" step={0.5} value={h2} onChange={e => setH2(+e.target.value)} />
            </label>
            <label>{de ? 'Druck 1' : 'Pressure 1'} [Pa]
              <input type="number" value={p1} onChange={e => setP1(+e.target.value)} />
            </label>
          </div>
        </div>

        <div className="fluids-results">
          <div className="fluids-result">{de ? 'Kontinuitaet' : 'Continuity'}: A1v1 = A2v2</div>
          <div className="fluids-result">A1 = <strong>{a1.toFixed(6)} m2</strong>, A2 = <strong>{a2.toFixed(6)} m2</strong></div>
          <div className="fluids-result">v2 = <strong>{v2.toFixed(3)} m/s</strong></div>
          <div className="fluids-result">P2 = <strong>{p2.toFixed(0)} Pa</strong> ({(p2 / 101325).toFixed(4)} atm)</div>
        </div>

        {/* Pipe SVG */}
        <div className="fluids-svg-wrap">
          <svg viewBox={`0 0 ${pipeW} ${pipeH}`}>
            {/* Wide section */}
            <rect x="20" y={(pipeH - wideH) / 2} width="140" height={wideH} rx="4" fill="#00b4d815" stroke="#0077b6" strokeWidth="1.5" />
            {/* Transition */}
            <polygon
              points={`160,${(pipeH - wideH) / 2} 220,${(pipeH - narrowH) / 2} 220,${(pipeH + narrowH) / 2} 160,${(pipeH + wideH) / 2}`}
              fill="#00b4d810" stroke="#0077b6" strokeWidth="1.5"
            />
            {/* Narrow section */}
            <rect x="220" y={(pipeH - narrowH) / 2} width="180" height={narrowH} rx="4" fill="#00b4d815" stroke="#0077b6" strokeWidth="1.5" />

            {/* Velocity arrows - wide section (fewer, shorter) */}
            {[0.3, 0.5, 0.7].map((f, i) => {
              const y = (pipeH - wideH) / 2 + wideH * f;
              return (
                <line key={`vw${i}`} x1="40" y1={y} x2="100" y2={y}
                  stroke="#4466ff" strokeWidth="2" markerEnd="url(#flVelArr)" />
              );
            })}
            <text x="70" y={(pipeH - wideH) / 2 - 6} fill="#4466ff" fontSize="10" textAnchor="middle">
              v1={v1} m/s
            </text>

            {/* Velocity arrows - narrow section (more, longer) */}
            {[0.35, 0.65].map((f, i) => {
              const y = (pipeH - narrowH) / 2 + narrowH * f;
              return (
                <line key={`vn${i}`} x1="240" y1={y} x2="370" y2={y}
                  stroke="#ff6644" strokeWidth="2.5" markerEnd="url(#flVelArr2)" />
              );
            })}
            <text x="310" y={(pipeH - narrowH) / 2 - 6} fill="#ff6644" fontSize="10" textAnchor="middle">
              v2={v2.toFixed(1)} m/s
            </text>

            {/* Pressure indicators */}
            <text x="90" y={(pipeH + wideH) / 2 + 16} fill="#aaa" fontSize="9" textAnchor="middle">
              P1 {de ? '(hoch)' : '(high)'}
            </text>
            <text x="310" y={(pipeH + narrowH) / 2 + 16} fill="#aaa" fontSize="9" textAnchor="middle">
              P2 {de ? '(niedrig)' : '(low)'}
            </text>

            <defs>
              <marker id="flVelArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6Z" fill="#4466ff" />
              </marker>
              <marker id="flVelArr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6Z" fill="#ff6644" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      {/* Applications */}
      <div className="fluids-card">
        <h4>{de ? 'Anwendungen' : 'Applications'}</h4>
        <div className="fluids-apps">
          <div className="fluids-app-card">
            <h5>{de ? 'Flugzeug-Auftrieb' : 'Airplane Wing Lift'}</h5>
            {de
              ? 'Die Tragflaechenform bewirkt, dass Luft ueber die Oberseite schneller stroemt als unten. Nach Bernoulli erzeugt die hoehere Geschwindigkeit oben einen niedrigeren Druck. Die Druckdifferenz erzeugt eine Auftriebskraft.'
              : "The airfoil shape causes air to flow faster over the top than the bottom. By Bernoulli's equation, the higher velocity on top creates lower pressure. The pressure difference produces an upward lift force."}
          </div>
          <div className="fluids-app-card">
            <h5>{de ? 'Venturi-Effekt' : 'Venturi Effect'}</h5>
            {de
              ? 'Wenn Fluid durch eine Verengung fliesst, steigt die Geschwindigkeit und der Druck sinkt. Dieser Druckabfall wird in Venturi-Duesen, Vergasern und medizinischen Zerstaeubern genutzt.'
              : 'When fluid flows through a constriction, velocity increases and pressure drops. This pressure drop is used in Venturi nozzles, carburetors, and medical nebulizers.'}
          </div>
          <div className="fluids-app-card">
            <h5>{de ? 'Spruehflasche' : 'Spray Bottle'}</h5>
            {de
              ? 'Durch Druecken des Hebels wird Luft schnell ueber ein Rohr geblasen (hohe v). Der niedrige Druck an der Oeffnung saugt Fluessigkeit aus dem Behaelter nach oben und zerstaeubt sie.'
              : 'Squeezing the trigger blows air quickly across a tube (high v). The low pressure at the opening draws liquid up from the reservoir and atomizes it.'}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======================================================================
   Tab 4 -- Viscosity & Flow
   ====================================================================== */

const VISCOSITY_PRESETS = [
  { label_en: 'Water (20C)', label_de: 'Wasser (20C)', mu: 0.001, rho: 1000 },
  { label_en: 'Honey', label_de: 'Honig', mu: 5, rho: 1400 },
  { label_en: 'Blood', label_de: 'Blut', mu: 0.003, rho: 1060 },
  { label_en: 'Air (20C)', label_de: 'Luft (20C)', mu: 0.000018, rho: 1.2 },
  { label_en: 'Oil', label_de: 'Oel', mu: 0.1, rho: 900 },
];

function ViscosityTab() {
  const { lang } = useLang();
  const de = lang === 'de';

  // Reynolds number
  const [rhoV, setRhoV] = useState(1000);
  const [vel, setVel] = useState(1);
  const [diam, setDiam] = useState(0.05);
  const [mu, setMu] = useState(0.001);

  const re = mu > 0 ? (rhoV * vel * diam) / mu : 0;
  const flowType: 'laminar' | 'turbulent' | 'transitional' =
    re < 2000 ? 'laminar' : re > 4000 ? 'turbulent' : 'transitional';

  const flowLabel = {
    laminar: de ? 'Laminar (Re < 2000)' : 'Laminar (Re < 2000)',
    turbulent: de ? 'Turbulent (Re > 4000)' : 'Turbulent (Re > 4000)',
    transitional: de ? 'Uebergang (2000 < Re < 4000)' : 'Transitional (2000 < Re < 4000)',
  };

  // Stokes' law
  const [stR, setStR] = useState(0.005); // sphere radius
  const [stRho, setStRho] = useState(7800); // sphere density
  const [stRhoF, setStRhoF] = useState(1000);
  const [stMu, setStMu] = useState(0.001);
  const g = 9.81;
  const fDrag = 6 * Math.PI * stMu * stR * vel;
  const vTerminal = stMu > 0
    ? (2 * stR ** 2 * (stRho - stRhoF) * g) / (9 * stMu)
    : 0;

  return (
    <div className="fluids-section">
      {/* Reynolds number */}
      <div className="fluids-card">
        <h4>{de ? 'Reynolds-Zahl' : 'Reynolds Number'}</h4>
        <code className="fluids-formula">{`Re = \u03C1vD / \u03BC`}</code>

        <div className="fluids-presets">
          {VISCOSITY_PRESETS.map((vp, i) => (
            <button key={i} className="fluids-preset-btn"
              onClick={() => { setRhoV(vp.rho); setMu(vp.mu); }}>
              {de ? vp.label_de : vp.label_en} ({'\u03BC'}={vp.mu})
            </button>
          ))}
        </div>

        <div className="fluids-fields fluids-row">
          <label>{de ? 'Dichte' : 'Density'} [kg/m3]
            <input type="number" value={rhoV} onChange={e => setRhoV(+e.target.value)} />
          </label>
          <label>{de ? 'Geschwindigkeit' : 'Velocity'} [m/s]
            <input type="number" min={0} step={0.1} value={vel} onChange={e => setVel(+e.target.value)} />
          </label>
          <label>{de ? 'Durchmesser' : 'Diameter'} [m]
            <input type="number" min={0.001} step={0.005} value={diam} onChange={e => setDiam(+e.target.value)} />
          </label>
          <label>{de ? 'Viskositaet' : 'Viscosity'} ({'\u03BC'}) [Pa.s]
            <input type="number" min={0} step={0.0001} value={mu} onChange={e => setMu(+e.target.value)} />
          </label>
        </div>

        <div className="fluids-results">
          <div className="fluids-result">Re = <strong>{re.toFixed(1)}</strong></div>
        </div>
        <div className={`fluids-flow-type ${flowType}`}>{flowLabel[flowType]}</div>

        {/* Flow visualization SVG */}
        <div className="fluids-svg-wrap">
          <svg viewBox="0 0 440 140">
            {/* Pipe walls */}
            <line x1="20" y1="20" x2="420" y2="20" stroke="#2a2a4a" strokeWidth="2" />
            <line x1="20" y1="120" x2="420" y2="120" stroke="#2a2a4a" strokeWidth="2" />

            {flowType === 'laminar' ? (
              /* Laminar: smooth parallel flow lines */
              <>
                {[35, 50, 60, 70, 80, 90, 105].map((y, i) => (
                  <line key={i} x1="30" y1={y} x2="410" y2={y}
                    stroke="#00b4d8" strokeWidth="1.2" opacity={0.5 + (1 - Math.abs(y - 70) / 50) * 0.5} />
                ))}
                {[35, 50, 60, 70, 80, 90, 105].map((y, i) => {
                  const speed = 1 - Math.abs(y - 70) / 55;
                  const endX = 30 + speed * 380;
                  return (
                    <circle key={`p${i}`} cx="30" cy={y} r="3" fill="#00b4d8" opacity="0.8">
                      <animate attributeName="cx" values={`30;${endX};30`} dur={`${3 / Math.max(speed, 0.3)}s`} repeatCount="indefinite" />
                    </circle>
                  );
                })}
                <text x="220" y="135" fill="#00b4d8" fontSize="10" textAnchor="middle">
                  {de ? 'Laminare Stroemung -- glatte Schichten' : 'Laminar Flow -- smooth layers'}
                </text>
              </>
            ) : flowType === 'turbulent' ? (
              /* Turbulent: chaotic paths */
              <>
                {[
                  'M30,40 Q80,25 130,55 T230,35 T330,60 T410,45',
                  'M30,55 Q90,80 150,40 T250,75 T350,40 T410,60',
                  'M30,70 Q100,50 160,85 T260,55 T360,80 T410,70',
                  'M30,85 Q80,105 140,70 T240,95 T340,65 T410,85',
                  'M30,100 Q90,80 150,110 T250,85 T350,105 T410,95',
                ].map((d, i) => (
                  <path key={i} d={d} fill="none" stroke="#ff6644" strokeWidth="1.2" opacity="0.6" />
                ))}
                {[40, 55, 70, 85, 100].map((y, i) => (
                  <circle key={`tp${i}`} cx="30" cy={y} r="3" fill="#ff6644" opacity="0.8">
                    <animate attributeName="cx" values="30;410;30" dur={`${2 + Math.random() * 2}s`} repeatCount="indefinite" />
                    <animate attributeName="cy" values={`${y};${y + (i % 2 ? 15 : -15)};${y}`} dur={`${1 + Math.random()}s`} repeatCount="indefinite" />
                  </circle>
                ))}
                <text x="220" y="135" fill="#ff6644" fontSize="10" textAnchor="middle">
                  {de ? 'Turbulente Stroemung -- chaotisch' : 'Turbulent Flow -- chaotic'}
                </text>
              </>
            ) : (
              /* Transitional */
              <>
                {[
                  'M30,40 L150,40 Q200,35 250,48 T410,42',
                  'M30,55 L130,55 Q180,50 240,62 T410,58',
                  'M30,70 L140,70 Q190,75 250,65 T410,72',
                  'M30,85 L130,85 Q190,90 250,78 T410,82',
                  'M30,100 L150,100 Q200,105 260,95 T410,98',
                ].map((d, i) => (
                  <path key={i} d={d} fill="none" stroke="#ffd93d" strokeWidth="1.2" opacity="0.6" />
                ))}
                <text x="220" y="135" fill="#ffd93d" fontSize="10" textAnchor="middle">
                  {de ? 'Uebergangsstroemung' : 'Transitional Flow'}
                </text>
              </>
            )}
          </svg>
        </div>
      </div>

      {/* Stokes' law */}
      <div className="fluids-card">
        <h4>{de ? "Stokes'sches Gesetz" : "Stokes' Law"}</h4>
        <code className="fluids-formula">{`F_drag = 6\u03C0\u03BCrv`}</code>
        <p style={{ color: '#888', fontSize: '0.82rem', margin: '0 0 12px' }}>
          {de ? 'Endgeschwindigkeit einer Kugel in einem Fluid' : 'Terminal velocity of a sphere falling through a fluid'}
        </p>

        <div className="fluids-fields fluids-row">
          <label>{de ? 'Kugelradius' : 'Sphere Radius'} [m]
            <input type="number" min={0.0001} step={0.001} value={stR} onChange={e => setStR(+e.target.value)} />
          </label>
          <label>{de ? 'Kugeldichte' : 'Sphere Density'} [kg/m3]
            <input type="number" value={stRho} onChange={e => setStRho(+e.target.value)} />
          </label>
          <label>{de ? 'Fluiddichte' : 'Fluid Density'} [kg/m3]
            <input type="number" value={stRhoF} onChange={e => setStRhoF(+e.target.value)} />
          </label>
          <label>{de ? 'Viskositaet' : 'Viscosity'} [Pa.s]
            <input type="number" min={0} step={0.0001} value={stMu} onChange={e => setStMu(+e.target.value)} />
          </label>
        </div>

        <div className="fluids-results">
          <div className="fluids-result">{de ? 'Widerstandskraft bei v' : 'Drag Force at v'} = {vel} m/s: <strong>{fDrag.toFixed(6)} N</strong></div>
          <div className="fluids-result">{de ? 'Endgeschwindigkeit' : 'Terminal Velocity'}: <strong>{vTerminal.toFixed(4)} m/s</strong></div>
        </div>

        <code className="fluids-formula" style={{ fontSize: '0.78rem', marginTop: 8 }}>
          {`v_terminal = 2r\u00B2(\u03C1_sphere - \u03C1_fluid)g / (9\u03BC)`}
        </code>
      </div>
    </div>
  );
}

/* ======================================================================
   Main Page
   ====================================================================== */

const TABS_EN = ['Pressure & Pascal', 'Buoyancy', "Bernoulli's Equation", 'Viscosity & Flow'];
const TABS_DE = ['Druck & Pascal', 'Auftrieb', 'Bernoulli-Gleichung', 'Viskositaet & Stroemung'];

export default function FluidsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState(0);
  const tabs = lang === 'de' ? TABS_DE : TABS_EN;

  return (
    <div className="fluids-page">
      <h1 className="fluids-title">{lang === 'de' ? 'Stroemungsmechanik' : 'Fluid Mechanics'}</h1>
      <p className="fluids-subtitle">
        {lang === 'de'
          ? 'Druck, Auftrieb, Bernoulli-Gleichung, Viskositaet und Stroemungstypen'
          : 'Pressure, buoyancy, Bernoulli equation, viscosity and flow types'}
      </p>
      <div className="fluids-tabs">
        {tabs.map((t, i) => (
          <button key={i} className={`fluids-tab${tab === i ? ' active' : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      <div className="fluids-content">
        {tab === 0 && <PressureTab />}
        {tab === 1 && <BuoyancyTab />}
        {tab === 2 && <BernoulliTab />}
        {tab === 3 && <ViscosityTab />}
      </div>
    </div>
  );
}
