import { useState, useMemo, useCallback, useRef } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

const SOLUBILITY_DATA: Record<string, { name: string; name_de: string; color: string; data: [number, number][] }> = {
  KNO3: { name: "Potassium Nitrate", name_de: "Kaliumnitrat", color: "#ff4444",
    data: [[0,13.3],[10,20.9],[20,31.6],[30,45.8],[40,63.9],[50,85.5],[60,110],[70,138],[80,169],[90,202],[100,246]] },
  NaCl: { name: "Sodium Chloride", name_de: "Natriumchlorid", color: "#44aaff",
    data: [[0,35.7],[10,35.8],[20,36.0],[30,36.3],[40,36.6],[50,37.0],[60,37.3],[70,37.8],[80,38.4],[90,39.0],[100,39.8]] },
  KCl: { name: "Potassium Chloride", name_de: "Kaliumchlorid", color: "#44ff88",
    data: [[0,27.6],[10,31.0],[20,34.0],[30,37.0],[40,40.0],[50,42.6],[60,45.5],[70,48.3],[80,51.1],[90,54.0],[100,56.7]] },
  NaNO3: { name: "Sodium Nitrate", name_de: "Natriumnitrat", color: "#ffaa44",
    data: [[0,73],[10,80],[20,88],[30,96],[40,104],[50,114],[60,124],[70,134],[80,148],[90,163],[100,180]] },
  CuSO4: { name: "Copper Sulfate", name_de: "Kupfersulfat", color: "#0088ff",
    data: [[0,14.3],[10,17.4],[20,20.7],[30,25.0],[40,28.5],[50,33.3],[60,40.0],[70,48.8],[80,55.0],[90,64],[100,75.4]] },
  KBr: { name: "Potassium Bromide", name_de: "Kaliumbromid", color: "#cc44ff",
    data: [[0,53.5],[10,59.5],[20,65.2],[30,70.6],[40,75.5],[50,80.8],[60,85.5],[70,90.0],[80,95],[90,99],[100,104]] },
  Ce2SO43: { name: "Cerium Sulfate", name_de: "Cersulfat", color: "#ff8844",
    data: [[0,21.4],[10,16.1],[20,10.1],[30,6.8],[40,4.6],[50,3.6],[60,2.6],[70,1.8],[80,1.2],[90,0.8],[100,0.5]] },
  NH4Cl: { name: "Ammonium Chloride", name_de: "Ammoniumchlorid", color: "#88ff44",
    data: [[0,29.4],[10,33.3],[20,37.2],[30,41.4],[40,45.8],[50,50.4],[60,55.2],[70,60.2],[80,65.6],[90,71.3],[100,77.3]] },
  KClO3: { name: "Potassium Chlorate", name_de: "Kaliumchlorat", color: "#ffff44",
    data: [[0,3.3],[10,5.0],[20,7.4],[30,10.5],[40,14.0],[50,19.3],[60,24.5],[70,33.2],[80,40.0],[90,46],[100,57.0]] },
  CaCl2: { name: "Calcium Chloride", name_de: "Calciumchlorid", color: "#44ffff",
    data: [[0,59.5],[10,64.7],[20,74.5],[30,100],[40,116],[50,137],[60,147],[70,159],[80,159],[90,159],[100,159]] },
};

const COMPOUND_KEYS = Object.keys(SOLUBILITY_DATA);

// Chart dimensions
const W = 600, H = 400;
const PAD = { top: 20, right: 20, bottom: 50, left: 70 };
const CW = W - PAD.left - PAD.right;
const CH = H - PAD.top - PAD.bottom;

function lerp(data: [number, number][], tempC: number): number {
  if (tempC <= data[0][0]) return data[0][1];
  if (tempC >= data[data.length - 1][0]) return data[data.length - 1][1];
  for (let i = 0; i < data.length - 1; i++) {
    const [x0, y0] = data[i];
    const [x1, y1] = data[i + 1];
    if (tempC >= x0 && tempC <= x1) {
      const t = (tempC - x0) / (x1 - x0);
      return y0 + t * (y1 - y0);
    }
  }
  return data[data.length - 1][1];
}

// Compute cubic Catmull-Rom to Bezier SVG path
function smoothPath(points: [number, number][], xScale: (v: number) => number, yScale: (v: number) => number): string {
  if (points.length < 2) return '';
  const pts = points.map(([x, y]) => ({ x: xScale(x), y: yScale(y) }));

  if (pts.length === 2) {
    return `M${pts[0].x},${pts[0].y}L${pts[1].x},${pts[1].y}`;
  }

  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += `C${cp1x},${cp1y},${cp2x},${cp2y},${p2.x},${p2.y}`;
  }
  return d;
}

// Find approximate crossings between two datasets
function findCrossings(
  dataA: [number, number][],
  dataB: [number, number][],
  steps: number = 200
): [number, number][] {
  const crossings: [number, number][] = [];
  let prevDiff = lerp(dataA, 0) - lerp(dataB, 0);
  for (let i = 1; i <= steps; i++) {
    const temp = (i / steps) * 100;
    const diff = lerp(dataA, temp) - lerp(dataB, temp);
    if (prevDiff * diff < 0) {
      // sign change: bisect
      let lo = ((i - 1) / steps) * 100;
      let hi = temp;
      for (let j = 0; j < 20; j++) {
        const mid = (lo + hi) / 2;
        const d = lerp(dataA, mid) - lerp(dataB, mid);
        if (d * prevDiff < 0) hi = mid;
        else lo = mid;
      }
      const t = (lo + hi) / 2;
      crossings.push([t, lerp(dataA, t)]);
    }
    prevDiff = diff;
  }
  return crossings;
}

export default function SolubilityCurves() {
  const { lang } = useLang();
  const svgRef = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState<Record<string, boolean>>(() => {
    const m: Record<string, boolean> = {};
    COMPOUND_KEYS.forEach(k => { m[k] = true; });
    return m;
  });
  const [hoverTemp, setHoverTemp] = useState<number | null>(null);

  // Saturation calculator state
  const [calcCompound, setCalcCompound] = useState(COMPOUND_KEYS[0]);
  const [calcTemp, setCalcTemp] = useState('25');
  const [calcSolute, setCalcSolute] = useState('');
  const [calcWater, setCalcWater] = useState('100');

  const visibleKeys = useMemo(() => COMPOUND_KEYS.filter(k => visible[k]), [visible]);

  // Y-axis max
  const yMax = useMemo(() => {
    let max = 10;
    visibleKeys.forEach(k => {
      SOLUBILITY_DATA[k].data.forEach(([, y]) => {
        if (y > max) max = y;
      });
    });
    return Math.ceil(max / 10) * 10 + 10;
  }, [visibleKeys]);

  const xScale = useCallback((v: number) => PAD.left + (v / 100) * CW, []);
  const yScale = useCallback((v: number) => PAD.top + CH - (v / yMax) * CH, [yMax]);
  const xInverse = useCallback((px: number) => ((px - PAD.left) / CW) * 100, []);

  // Crossings
  const crossings = useMemo(() => {
    const result: { temp: number; sol: number; keyA: string; keyB: string }[] = [];
    for (let i = 0; i < visibleKeys.length; i++) {
      for (let j = i + 1; j < visibleKeys.length; j++) {
        const pts = findCrossings(SOLUBILITY_DATA[visibleKeys[i]].data, SOLUBILITY_DATA[visibleKeys[j]].data);
        pts.forEach(([t, s]) => {
          result.push({ temp: t, sol: s, keyA: visibleKeys[i], keyB: visibleKeys[j] });
        });
      }
    }
    return result;
  }, [visibleKeys]);

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const scaleFactor = W / rect.width;
    const temp = xInverse(x * scaleFactor);
    if (temp >= 0 && temp <= 100) {
      setHoverTemp(Math.round(temp * 10) / 10);
    } else {
      setHoverTemp(null);
    }
  }, [xInverse]);

  const handleMouseLeave = useCallback(() => setHoverTemp(null), []);

  const toggleAll = useCallback((on: boolean) => {
    const m: Record<string, boolean> = {};
    COMPOUND_KEYS.forEach(k => { m[k] = on; });
    setVisible(m);
  }, []);

  // Saturation calculation
  const saturationResult = useMemo(() => {
    const temp = parseFloat(calcTemp);
    const solute = parseFloat(calcSolute);
    const water = parseFloat(calcWater);
    if (isNaN(temp) || isNaN(solute) || isNaN(water) || water <= 0 || solute < 0 || temp < 0 || temp > 100) return null;

    const maxSol = lerp(SOLUBILITY_DATA[calcCompound].data, temp);
    const maxForVolume = (maxSol / 100) * water;
    const diff = solute - maxForVolume;

    return {
      maxSolubility: maxSol,
      maxForVolume,
      diff,
      status: diff < -0.01 ? 'unsaturated' : diff > 0.01 ? 'supersaturated' : 'saturated',
    };
  }, [calcCompound, calcTemp, calcSolute, calcWater]);

  // Grid lines
  const xTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const yTicks = useMemo(() => {
    const step = yMax <= 60 ? 10 : yMax <= 150 ? 20 : 50;
    const ticks: number[] = [];
    for (let v = 0; v <= yMax; v += step) ticks.push(v);
    return ticks;
  }, [yMax]);

  const de = lang === 'de';

  return (
    <div style={{ padding: '1rem' }}>
      <h2>{de ? 'Loeslichkeitskurven' : 'Solubility Curves'}</h2>
      <p style={{ color: '#aaa', marginBottom: '1rem' }}>
        {de
          ? 'Interaktiver Betrachter: Wie sich die Loeslichkeit mit der Temperatur aendert'
          : 'Interactive viewer: How solubility changes with temperature'}
      </p>

      {/* Compound checkboxes */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem', alignItems: 'center' }}>
        <button onClick={() => toggleAll(true)} style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
          {de ? 'Alle an' : 'All on'}
        </button>
        <button onClick={() => toggleAll(false)} style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
          {de ? 'Alle aus' : 'All off'}
        </button>
        {COMPOUND_KEYS.map(k => {
          const d = SOLUBILITY_DATA[k];
          return (
            <label key={k} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer', fontSize: '0.85rem' }}>
              <input
                type="checkbox"
                checked={visible[k]}
                onChange={() => setVisible(prev => ({ ...prev, [k]: !prev[k] }))}
              />
              <span style={{ color: d.color, fontWeight: 600 }}>{k}</span>
              <span style={{ color: '#999', fontSize: '0.75rem' }}>
                ({de ? d.name_de : d.name})
              </span>
            </label>
          );
        })}
      </div>

      {/* SVG Chart */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: '100%', maxWidth: 700, background: '#1a1a2e', borderRadius: 8 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Grid lines */}
        {xTicks.map(v => (
          <line key={`gx${v}`} x1={xScale(v)} y1={PAD.top} x2={xScale(v)} y2={PAD.top + CH} stroke="#333" strokeWidth={0.5} />
        ))}
        {yTicks.map(v => (
          <line key={`gy${v}`} x1={PAD.left} y1={yScale(v)} x2={PAD.left + CW} y2={yScale(v)} stroke="#333" strokeWidth={0.5} />
        ))}

        {/* Axes */}
        <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + CH} stroke="#888" strokeWidth={1} />
        <line x1={PAD.left} y1={PAD.top + CH} x2={PAD.left + CW} y2={PAD.top + CH} stroke="#888" strokeWidth={1} />

        {/* Axis labels */}
        {xTicks.map(v => (
          <text key={`xl${v}`} x={xScale(v)} y={PAD.top + CH + 18} textAnchor="middle" fill="#aaa" fontSize={10}>
            {v}
          </text>
        ))}
        {yTicks.map(v => (
          <text key={`yl${v}`} x={PAD.left - 8} y={yScale(v) + 4} textAnchor="end" fill="#aaa" fontSize={10}>
            {v}
          </text>
        ))}
        <text x={PAD.left + CW / 2} y={H - 5} textAnchor="middle" fill="#ccc" fontSize={12}>
          {de ? 'Temperatur (°C)' : 'Temperature (°C)'}
        </text>
        <text x={15} y={PAD.top + CH / 2} textAnchor="middle" fill="#ccc" fontSize={12} transform={`rotate(-90, 15, ${PAD.top + CH / 2})`}>
          {de ? 'Loeslichkeit (g/100mL)' : 'Solubility (g/100mL)'}
        </text>

        {/* Curves */}
        {visibleKeys.map(k => (
          <path
            key={k}
            d={smoothPath(SOLUBILITY_DATA[k].data, xScale, yScale)}
            fill="none"
            stroke={SOLUBILITY_DATA[k].color}
            strokeWidth={2}
            strokeLinecap="round"
          />
        ))}

        {/* Crossing points */}
        {crossings.map((c, i) => (
          <circle key={`cross${i}`} cx={xScale(c.temp)} cy={yScale(c.sol)} r={4} fill="#fff" stroke="#000" strokeWidth={1} opacity={0.8} />
        ))}

        {/* Crosshair */}
        {hoverTemp !== null && (
          <>
            <line x1={xScale(hoverTemp)} y1={PAD.top} x2={xScale(hoverTemp)} y2={PAD.top + CH} stroke="#fff" strokeWidth={0.5} strokeDasharray="4 2" opacity={0.5} />
            {visibleKeys.map(k => {
              const sol = lerp(SOLUBILITY_DATA[k].data, hoverTemp);
              return (
                <circle key={`hp${k}`} cx={xScale(hoverTemp)} cy={yScale(sol)} r={4} fill={SOLUBILITY_DATA[k].color} stroke="#fff" strokeWidth={1} />
              );
            })}
          </>
        )}

        {/* Legend */}
        {visibleKeys.map((k, i) => (
          <g key={`leg${k}`} transform={`translate(${PAD.left + 10}, ${PAD.top + 10 + i * 16})`}>
            <rect width={12} height={3} y={-1.5} fill={SOLUBILITY_DATA[k].color} rx={1} />
            <text x={16} y={4} fill={SOLUBILITY_DATA[k].color} fontSize={10} fontWeight={600}>{k}</text>
          </g>
        ))}
      </svg>

      {/* Hover readout */}
      {hoverTemp !== null && (
        <div style={{ marginTop: '0.5rem', padding: '0.5rem', background: '#222', borderRadius: 6, fontSize: '0.85rem', maxWidth: 700 }}>
          <strong>{de ? 'Temperatur' : 'Temperature'}: {hoverTemp.toFixed(1)}°C</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
            {visibleKeys.map(k => {
              const sol = lerp(SOLUBILITY_DATA[k].data, hoverTemp);
              return (
                <span key={k} style={{ color: SOLUBILITY_DATA[k].color }}>
                  {k}: {sol.toFixed(1)} g/100mL
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Educational notes */}
      <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#1e1e2e', borderRadius: 8, maxWidth: 700 }}>
        <h3 style={{ margin: '0 0 0.5rem' }}>{de ? 'Hinweise' : 'Notes'}</h3>
        <ul style={{ margin: 0, paddingLeft: '1.2rem', lineHeight: 1.8, color: '#ccc' }}>
          <li>
            {de
              ? 'Die meisten Salze werden bei steigender Temperatur BESSER loeslich.'
              : 'Most salts become MORE soluble as temperature increases.'}
          </li>
          <li style={{ color: '#ff8844' }}>
            {de
              ? 'Cersulfat ist eine Ausnahme — seine Loeslichkeit NIMMT mit der Temperatur AB.'
              : 'Cerium sulfate is an exception — its solubility DECREASES with temperature.'}
          </li>
          <li>
            {de
              ? 'Die Loeslichkeit von NaCl aendert sich kaum mit der Temperatur.'
              : 'NaCl solubility barely changes with temperature.'}
          </li>
        </ul>
      </div>

      {/* Saturation Calculator */}
      <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#1e1e2e', borderRadius: 8, maxWidth: 700 }}>
        <h3 style={{ margin: '0 0 0.75rem' }}>{de ? 'Saettigungsrechner' : 'Saturation Calculator'}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.85rem' }}>
            {de ? 'Verbindung' : 'Compound'}
            <select value={calcCompound} onChange={e => setCalcCompound(e.target.value)} style={{ padding: '0.4rem' }}>
              {COMPOUND_KEYS.map(k => (
                <option key={k} value={k}>{k} — {de ? SOLUBILITY_DATA[k].name_de : SOLUBILITY_DATA[k].name}</option>
              ))}
            </select>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.85rem' }}>
            {de ? 'Temperatur (°C)' : 'Temperature (°C)'}
            <input type="number" min={0} max={100} value={calcTemp} onChange={e => setCalcTemp(e.target.value)} style={{ padding: '0.4rem' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.85rem' }}>
            {de ? 'Geloester Stoff (g)' : 'Solute (g)'}
            <input type="number" min={0} value={calcSolute} onChange={e => setCalcSolute(e.target.value)} style={{ padding: '0.4rem' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.85rem' }}>
            {de ? 'Wasser (mL)' : 'Water (mL)'}
            <input type="number" min={0} value={calcWater} onChange={e => setCalcWater(e.target.value)} style={{ padding: '0.4rem' }} />
          </label>
        </div>

        {saturationResult && (
          <div style={{ marginTop: '0.75rem', padding: '0.75rem', background: '#2a2a3e', borderRadius: 6 }}>
            <div style={{ fontSize: '0.85rem', color: '#aaa', marginBottom: '0.25rem' }}>
              {de ? 'Max. Loeslichkeit' : 'Max solubility'}: {saturationResult.maxSolubility.toFixed(1)} g/100mL
              {' '}&rarr;{' '}
              {saturationResult.maxForVolume.toFixed(2)} g {de ? 'in' : 'in'} {calcWater} mL
            </div>
            <div style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: saturationResult.status === 'unsaturated' ? '#44ff88'
                : saturationResult.status === 'saturated' ? '#ffff44'
                : '#ff4444',
            }}>
              {saturationResult.status === 'unsaturated' && (
                <>
                  {de ? 'Ungesaettigt' : 'Unsaturated'} —{' '}
                  {de
                    ? `noch ${Math.abs(saturationResult.diff).toFixed(2)} g koennen geloest werden`
                    : `${Math.abs(saturationResult.diff).toFixed(2)} g more can dissolve`}
                </>
              )}
              {saturationResult.status === 'saturated' && (
                <>{de ? 'Gesaettigt' : 'Saturated'}</>
              )}
              {saturationResult.status === 'supersaturated' && (
                <>
                  {de ? 'Uebersaettigt' : 'Supersaturated'} —{' '}
                  {de
                    ? `${saturationResult.diff.toFixed(2)} g wuerden ausfallen`
                    : `${saturationResult.diff.toFixed(2)} g would precipitate`}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
