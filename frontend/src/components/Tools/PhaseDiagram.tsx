import { useState, useCallback, useRef } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

interface Point { t: number; p: number }

interface Substance {
  name_en: string;
  name_de: string;
  triple_point: Point;
  critical_point: Point;
  normal_bp: number | null;
  normal_mp: number | null;
  sublimation_point?: number;
  solid_liquid: Point[];
  liquid_gas: Point[];
  solid_gas: Point[];
  anomaly_en?: string;
  anomaly_de?: string;
}

const SUBSTANCES: Record<string, Substance> = {
  water: {
    name_en: 'Water (H\u2082O)',
    name_de: 'Wasser (H\u2082O)',
    triple_point: { t: 273.16, p: 611.73 },
    critical_point: { t: 647.10, p: 22064000 },
    normal_bp: 373.15,
    normal_mp: 273.15,
    solid_liquid: [
      { t: 251, p: 209e6 },
      { t: 273.16, p: 611.73 },
      { t: 273.15, p: 101325 },
    ],
    liquid_gas: [
      { t: 273.16, p: 611.73 },
      { t: 373.15, p: 101325 },
      { t: 473, p: 1555000 },
      { t: 573, p: 8588000 },
      { t: 647.10, p: 22064000 },
    ],
    solid_gas: [
      { t: 200, p: 1 },
      { t: 233, p: 27 },
      { t: 253, p: 103 },
      { t: 273.16, p: 611.73 },
    ],
    anomaly_en:
      'Water is unusual: its solid-liquid line slopes LEFT (ice is less dense than water).',
    anomaly_de:
      'Wasser ist ungewoehnlich: die Fest-Fluessig-Linie neigt nach LINKS (Eis ist weniger dicht als Wasser).',
  },
  co2: {
    name_en: 'Carbon Dioxide (CO\u2082)',
    name_de: 'Kohlendioxid (CO\u2082)',
    triple_point: { t: 216.55, p: 518500 },
    critical_point: { t: 304.13, p: 7386000 },
    normal_bp: null,
    normal_mp: null,
    sublimation_point: 194.65,
    solid_liquid: [
      { t: 216.55, p: 518500 },
      { t: 220, p: 1000000 },
      { t: 250, p: 5000000 },
    ],
    liquid_gas: [
      { t: 216.55, p: 518500 },
      { t: 250, p: 1785000 },
      { t: 280, p: 4140000 },
      { t: 304.13, p: 7386000 },
    ],
    solid_gas: [
      { t: 150, p: 100 },
      { t: 180, p: 5000 },
      { t: 194.65, p: 101325 },
      { t: 216.55, p: 518500 },
    ],
    anomaly_en:
      'CO\u2082 sublimes at 1 atm (dry ice). Liquid CO\u2082 only exists above 5.18 atm.',
    anomaly_de:
      'CO\u2082 sublimiert bei 1 atm (Trockeneis). Fluessiges CO\u2082 existiert nur ueber 5.18 atm.',
  },
  generic: {
    name_en: 'Generic Substance',
    name_de: 'Generischer Stoff',
    triple_point: { t: 200, p: 10000 },
    critical_point: { t: 500, p: 5000000 },
    normal_bp: 373,
    normal_mp: 273,
    solid_liquid: [
      { t: 200, p: 10000 },
      { t: 273, p: 101325 },
      { t: 350, p: 5000000 },
    ],
    liquid_gas: [
      { t: 200, p: 10000 },
      { t: 373, p: 101325 },
      { t: 450, p: 2000000 },
      { t: 500, p: 5000000 },
    ],
    solid_gas: [
      { t: 100, p: 10 },
      { t: 150, p: 500 },
      { t: 200, p: 10000 },
    ],
  },
};

// Chart dimensions
const W = 500;
const H = 400;
const PAD = { top: 30, right: 30, bottom: 50, left: 70 };
const plotW = W - PAD.left - PAD.right;
const plotH = H - PAD.top - PAD.bottom;

function getTRange(sub: Substance): [number, number] {
  const allPts = [...sub.solid_liquid, ...sub.liquid_gas, ...sub.solid_gas];
  const minT = Math.min(...allPts.map((p) => p.t));
  const maxT = Math.max(...allPts.map((p) => p.t));
  const margin = (maxT - minT) * 0.08;
  return [Math.max(0, minT - margin), maxT + margin];
}

function getPRange(sub: Substance): [number, number] {
  const allPts = [...sub.solid_liquid, ...sub.liquid_gas, ...sub.solid_gas];
  const minP = Math.min(...allPts.map((p) => p.p));
  const maxP = Math.max(...allPts.map((p) => p.p));
  // log scale: give some room
  return [minP / 5, maxP * 5];
}

function scaleT(t: number, tRange: [number, number]): number {
  return PAD.left + ((t - tRange[0]) / (tRange[1] - tRange[0])) * plotW;
}

function scaleP(p: number, pRange: [number, number]): number {
  const logMin = Math.log10(pRange[0]);
  const logMax = Math.log10(pRange[1]);
  const frac = (Math.log10(p) - logMin) / (logMax - logMin);
  return PAD.top + plotH - frac * plotH;
}

function unscaleT(x: number, tRange: [number, number]): number {
  return tRange[0] + ((x - PAD.left) / plotW) * (tRange[1] - tRange[0]);
}

function unscaleP(y: number, pRange: [number, number]): number {
  const logMin = Math.log10(pRange[0]);
  const logMax = Math.log10(pRange[1]);
  const frac = (PAD.top + plotH - y) / plotH;
  return Math.pow(10, logMin + frac * (logMax - logMin));
}

function pointsToPath(pts: Point[], tRange: [number, number], pRange: [number, number]): string {
  return pts
    .map((pt, i) => {
      const x = scaleT(pt.t, tRange);
      const y = scaleP(pt.p, pRange);
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');
}

// Determine phase at a given T, P for a substance
function getPhase(
  sub: Substance,
  t: number,
  p: number
): 'solid' | 'liquid' | 'gas' | 'supercritical' {
  const tp = sub.triple_point;
  const cp = sub.critical_point;

  // Above critical point
  if (t >= cp.t && p >= cp.p) return 'supercritical';

  // Interpolate boundary pressures
  const slP = interpBoundary(sub.solid_liquid, t);
  const lgP = interpBoundary(sub.liquid_gas, t);
  const sgP = interpBoundary(sub.solid_gas, t);

  // Below triple point temperature: solid vs gas
  if (t <= tp.t) {
    if (sgP !== null && p > sgP) return 'solid';
    return 'gas';
  }

  // Above critical temperature but below critical pressure
  if (t >= cp.t) return 'gas';

  // Between triple and critical temperature
  if (slP !== null && p >= slP) return 'solid';
  if (lgP !== null && p >= lgP) return 'liquid';
  return 'gas';
}

function interpBoundary(curve: Point[], t: number): number | null {
  if (curve.length < 2) return null;
  // Sort by temperature for interpolation
  const sorted = [...curve].sort((a, b) => a.t - b.t);
  if (t < sorted[0].t || t > sorted[sorted.length - 1].t) return null;
  for (let i = 0; i < sorted.length - 1; i++) {
    if (t >= sorted[i].t && t <= sorted[i + 1].t) {
      const frac = (t - sorted[i].t) / (sorted[i + 1].t - sorted[i].t);
      const logP =
        Math.log10(sorted[i].p) +
        frac * (Math.log10(sorted[i + 1].p) - Math.log10(sorted[i].p));
      return Math.pow(10, logP);
    }
  }
  return null;
}

function formatPressure(p: number): string {
  if (p >= 1e6) return (p / 1e6).toFixed(2) + ' MPa';
  if (p >= 1e3) return (p / 1e3).toFixed(1) + ' kPa';
  return p.toFixed(1) + ' Pa';
}

const PHASE_COLORS: Record<string, string> = {
  solid: 'rgba(60,120,255,0.15)',
  liquid: 'rgba(60,200,100,0.15)',
  gas: 'rgba(255,80,80,0.12)',
  supercritical: 'rgba(160,80,255,0.15)',
};

const PHASE_LABELS: Record<string, { en: string; de: string }> = {
  solid: { en: 'SOLID', de: 'FEST' },
  liquid: { en: 'LIQUID', de: 'FLUESSIG' },
  gas: { en: 'GAS', de: 'GAS' },
  supercritical: { en: 'SUPERCRITICAL FLUID', de: 'UEBERKRITISCHES FLUID' },
};

type SubstanceKey = 'water' | 'co2' | 'generic';

export default function PhaseDiagram() {
  const { lang } = useLang();
  const [subKey, setSubKey] = useState<SubstanceKey>('water');
  const [cursor, setCursor] = useState<Point | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const sub = SUBSTANCES[subKey];
  const tRange = getTRange(sub);
  const pRange = getPRange(sub);

  const handlePointer = useCallback(
    (e: React.MouseEvent<SVGSVGElement> | React.PointerEvent<SVGSVGElement>) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W;
      const y = ((e.clientY - rect.top) / rect.height) * H;
      if (
        x >= PAD.left &&
        x <= W - PAD.right &&
        y >= PAD.top &&
        y <= H - PAD.bottom
      ) {
        const t = unscaleT(x, tRange);
        const p = unscaleP(y, pRange);
        setCursor({ t, p });
      }
    },
    [tRange, pRange]
  );

  // Generate pressure axis ticks (log scale)
  const logMin = Math.floor(Math.log10(pRange[0]));
  const logMax = Math.ceil(Math.log10(pRange[1]));
  const pTicks: number[] = [];
  for (let exp = logMin; exp <= logMax; exp++) {
    pTicks.push(Math.pow(10, exp));
  }

  // Temperature ticks
  const tStep = Math.max(20, Math.round((tRange[1] - tRange[0]) / 8 / 10) * 10);
  const tTicks: number[] = [];
  const tStart = Math.ceil(tRange[0] / tStep) * tStep;
  for (let t = tStart; t <= tRange[1]; t += tStep) {
    tTicks.push(t);
  }

  // Phase region labels - approximate positions
  const tp = sub.triple_point;
  const cp = sub.critical_point;

  // Compute region fill polygons by sampling
  const regionRects: { x: number; y: number; w: number; h: number; phase: string }[] = [];
  const gridN = 20;
  const cellW = plotW / gridN;
  const cellH = plotH / gridN;
  for (let ix = 0; ix < gridN; ix++) {
    for (let iy = 0; iy < gridN; iy++) {
      const cx = PAD.left + (ix + 0.5) * cellW;
      const cy = PAD.top + (iy + 0.5) * cellH;
      const t = unscaleT(cx, tRange);
      const p = unscaleP(cy, pRange);
      const phase = getPhase(sub, t, p);
      regionRects.push({
        x: PAD.left + ix * cellW,
        y: PAD.top + iy * cellH,
        w: cellW,
        h: cellH,
        phase,
      });
    }
  }

  const cursorPhase = cursor ? getPhase(sub, cursor.t, cursor.p) : null;

  // Label positions for each phase region
  const solidLabelT = (tp.t + tRange[0]) / 2;
  const solidLabelP = Math.sqrt(tp.p * pRange[1]);
  const gasLabelT = (cp.t + tRange[1]) / 2;
  const gasLabelP = Math.sqrt(pRange[0] * tp.p);
  const liquidLabelT = (tp.t + cp.t) / 2;
  const liquidLabelP = Math.sqrt(tp.p * cp.p);
  const scLabelT = Math.min(cp.t + (tRange[1] - cp.t) * 0.4, tRange[1] - 10);
  const scLabelP = cp.p * 2;

  const tabLabels: { id: SubstanceKey; en: string; de: string }[] = [
    { id: 'water', en: 'Water', de: 'Wasser' },
    { id: 'co2', en: 'CO\u2082', de: 'CO\u2082' },
    { id: 'generic', en: 'Generic', de: 'Generisch' },
  ];

  return (
    <div className="phase-diagram">
      <h2 style={{ color: '#00d4ff', fontSize: '1.5rem', marginBottom: 16 }}>
        {lang === 'de' ? 'Phasendiagramme' : 'Phase Diagrams'}
      </h2>

      <div className="pd-tabs" style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {tabLabels.map((tab) => (
          <button
            key={tab.id}
            className={subKey === tab.id ? 'active' : ''}
            onClick={() => { setSubKey(tab.id); setCursor(null); }}
            style={{
              background: subKey === tab.id ? '#0a0a20' : '#101024',
              border: `1px solid ${subKey === tab.id ? '#00d4ff' : '#1c1c38'}`,
              color: subKey === tab.id ? '#00d4ff' : '#888',
              padding: '8px 18px',
              borderRadius: 6,
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {lang === 'de' ? tab.de : tab.en}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <svg
          ref={svgRef}
          width={W}
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          style={{
            background: '#0a0a18',
            borderRadius: 10,
            border: '1px solid #1c1c38',
            cursor: 'crosshair',
          }}
          onClick={handlePointer}
          onPointerDown={(e) => {
            setIsDragging(true);
            handlePointer(e);
          }}
          onPointerMove={(e) => {
            if (isDragging) handlePointer(e);
          }}
          onPointerUp={() => setIsDragging(false)}
          onPointerLeave={() => setIsDragging(false)}
        >
          {/* Phase region coloring */}
          {regionRects.map((r, i) => (
            <rect
              key={i}
              x={r.x}
              y={r.y}
              width={r.w}
              height={r.h}
              fill={PHASE_COLORS[r.phase]}
            />
          ))}

          {/* Grid lines */}
          {tTicks.map((t) => {
            const x = scaleT(t, tRange);
            return (
              <line key={`tg-${t}`} x1={x} y1={PAD.top} x2={x} y2={H - PAD.bottom} stroke="#1a1a30" strokeWidth={0.5} />
            );
          })}
          {pTicks.map((p) => {
            const y = scaleP(p, pRange);
            if (y < PAD.top || y > H - PAD.bottom) return null;
            return (
              <line key={`pg-${p}`} x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="#1a1a30" strokeWidth={0.5} />
            );
          })}

          {/* 1 atm dashed line */}
          {(() => {
            const atmY = scaleP(101325, pRange);
            if (atmY >= PAD.top && atmY <= H - PAD.bottom) {
              return (
                <g>
                  <line
                    x1={PAD.left}
                    y1={atmY}
                    x2={W - PAD.right}
                    y2={atmY}
                    stroke="#ffcc00"
                    strokeWidth={1}
                    strokeDasharray="6,4"
                    opacity={0.6}
                  />
                  <text x={W - PAD.right + 2} y={atmY + 4} fill="#ffcc00" fontSize={10} opacity={0.7}>
                    1 atm
                  </text>
                </g>
              );
            }
            return null;
          })()}

          {/* Phase boundary curves */}
          <path
            d={pointsToPath(sub.solid_gas, tRange, pRange)}
            fill="none"
            stroke="#00e5ff"
            strokeWidth={2}
          />
          <path
            d={pointsToPath(sub.liquid_gas, tRange, pRange)}
            fill="none"
            stroke="#00e5ff"
            strokeWidth={2}
          />
          <path
            d={pointsToPath(sub.solid_liquid, tRange, pRange)}
            fill="none"
            stroke="#00e5ff"
            strokeWidth={2}
          />

          {/* Phase region labels */}
          <text
            x={scaleT(solidLabelT, tRange)}
            y={scaleP(solidLabelP, pRange)}
            fill="rgba(100,160,255,0.6)"
            fontSize={14}
            fontWeight={700}
            textAnchor="middle"
          >
            {PHASE_LABELS.solid[lang]}
          </text>
          <text
            x={scaleT(liquidLabelT, tRange)}
            y={scaleP(liquidLabelP, pRange)}
            fill="rgba(100,220,140,0.6)"
            fontSize={14}
            fontWeight={700}
            textAnchor="middle"
          >
            {PHASE_LABELS.liquid[lang]}
          </text>
          <text
            x={scaleT(gasLabelT, tRange)}
            y={scaleP(gasLabelP, pRange)}
            fill="rgba(255,120,120,0.6)"
            fontSize={14}
            fontWeight={700}
            textAnchor="middle"
          >
            {PHASE_LABELS.gas[lang]}
          </text>
          <text
            x={Math.min(scaleT(scLabelT, tRange), W - PAD.right - 40)}
            y={Math.max(scaleP(scLabelP, pRange), PAD.top + 20)}
            fill="rgba(180,120,255,0.6)"
            fontSize={11}
            fontWeight={700}
            textAnchor="middle"
          >
            {PHASE_LABELS.supercritical[lang]}
          </text>

          {/* Triple point */}
          <circle
            cx={scaleT(tp.t, tRange)}
            cy={scaleP(tp.p, pRange)}
            r={5}
            fill="#ff4488"
            stroke="#fff"
            strokeWidth={1.5}
          />
          <text
            x={scaleT(tp.t, tRange) + 8}
            y={scaleP(tp.p, pRange) - 8}
            fill="#ff88aa"
            fontSize={11}
            fontWeight={600}
          >
            {lang === 'de' ? 'Tripelpunkt' : 'Triple Point'}
          </text>

          {/* Critical point */}
          <circle
            cx={scaleT(cp.t, tRange)}
            cy={scaleP(cp.p, pRange)}
            r={5}
            fill="#ff8800"
            stroke="#fff"
            strokeWidth={1.5}
          />
          <text
            x={scaleT(cp.t, tRange) + 8}
            y={scaleP(cp.p, pRange) - 8}
            fill="#ffaa44"
            fontSize={11}
            fontWeight={600}
          >
            {lang === 'de' ? 'Kritischer Punkt' : 'Critical Point'}
          </text>

          {/* Cursor */}
          {cursor && (
            <g>
              <line
                x1={scaleT(cursor.t, tRange)}
                y1={PAD.top}
                x2={scaleT(cursor.t, tRange)}
                y2={H - PAD.bottom}
                stroke="#ffffff"
                strokeWidth={0.5}
                strokeDasharray="3,3"
                opacity={0.4}
              />
              <line
                x1={PAD.left}
                y1={scaleP(cursor.p, pRange)}
                x2={W - PAD.right}
                y2={scaleP(cursor.p, pRange)}
                stroke="#ffffff"
                strokeWidth={0.5}
                strokeDasharray="3,3"
                opacity={0.4}
              />
              <circle
                cx={scaleT(cursor.t, tRange)}
                cy={scaleP(cursor.p, pRange)}
                r={6}
                fill="none"
                stroke="#fff"
                strokeWidth={2}
              />
              <circle
                cx={scaleT(cursor.t, tRange)}
                cy={scaleP(cursor.p, pRange)}
                r={3}
                fill="#fff"
              />
            </g>
          )}

          {/* Axes */}
          <line
            x1={PAD.left}
            y1={PAD.top}
            x2={PAD.left}
            y2={H - PAD.bottom}
            stroke="#444"
            strokeWidth={1}
          />
          <line
            x1={PAD.left}
            y1={H - PAD.bottom}
            x2={W - PAD.right}
            y2={H - PAD.bottom}
            stroke="#444"
            strokeWidth={1}
          />

          {/* T-axis ticks & labels */}
          {tTicks.map((t) => {
            const x = scaleT(t, tRange);
            return (
              <g key={`tt-${t}`}>
                <line x1={x} y1={H - PAD.bottom} x2={x} y2={H - PAD.bottom + 5} stroke="#666" />
                <text x={x} y={H - PAD.bottom + 16} fill="#999" fontSize={10} textAnchor="middle">
                  {Math.round(t)} K
                </text>
                <text x={x} y={H - PAD.bottom + 28} fill="#666" fontSize={9} textAnchor="middle">
                  {Math.round(t - 273.15)}&deg;C
                </text>
              </g>
            );
          })}

          {/* P-axis ticks & labels */}
          {pTicks.map((p) => {
            const y = scaleP(p, pRange);
            if (y < PAD.top || y > H - PAD.bottom) return null;
            const exp = Math.log10(p);
            const label = Number.isInteger(exp) ? `10^${exp}` : p.toExponential(0);
            return (
              <g key={`pt-${p}`}>
                <line x1={PAD.left - 5} y1={y} x2={PAD.left} y2={y} stroke="#666" />
                <text x={PAD.left - 8} y={y + 4} fill="#999" fontSize={10} textAnchor="end">
                  {label}
                </text>
              </g>
            );
          })}

          {/* Axis titles */}
          <text
            x={PAD.left + plotW / 2}
            y={H - 2}
            fill="#aaa"
            fontSize={12}
            textAnchor="middle"
          >
            {lang === 'de' ? 'Temperatur' : 'Temperature'} (K)
          </text>
          <text
            x={14}
            y={PAD.top + plotH / 2}
            fill="#aaa"
            fontSize={12}
            textAnchor="middle"
            transform={`rotate(-90, 14, ${PAD.top + plotH / 2})`}
          >
            {lang === 'de' ? 'Druck' : 'Pressure'} (Pa)
          </text>
        </svg>

        {/* Info panel */}
        <div
          style={{
            background: '#101024',
            border: '1px solid #1c1c38',
            borderRadius: 10,
            padding: 16,
            minWidth: 220,
            maxWidth: 300,
          }}
        >
          <div style={{ color: '#00d4ff', fontWeight: 700, fontSize: '1rem', marginBottom: 12 }}>
            {lang === 'de' ? sub.name_de : sub.name_en}
          </div>

          <div style={{ fontSize: '0.82rem', color: '#889', marginBottom: 8 }}>
            <div>
              <span style={{ color: '#ff4488' }}>{lang === 'de' ? 'Tripelpunkt' : 'Triple Pt'}:</span>{' '}
              {tp.t.toFixed(2)} K, {formatPressure(tp.p)}
            </div>
            <div>
              <span style={{ color: '#ff8800' }}>{lang === 'de' ? 'Krit. Punkt' : 'Critical Pt'}:</span>{' '}
              {cp.t.toFixed(2)} K, {formatPressure(cp.p)}
            </div>
            {sub.normal_bp && (
              <div>
                <span style={{ color: '#aaa' }}>{lang === 'de' ? 'Siedepunkt' : 'Normal BP'}:</span>{' '}
                {sub.normal_bp} K ({(sub.normal_bp - 273.15).toFixed(1)}&deg;C)
              </div>
            )}
            {sub.normal_mp && (
              <div>
                <span style={{ color: '#aaa' }}>{lang === 'de' ? 'Schmelzpunkt' : 'Normal MP'}:</span>{' '}
                {sub.normal_mp} K ({(sub.normal_mp - 273.15).toFixed(1)}&deg;C)
              </div>
            )}
            {sub.sublimation_point && (
              <div>
                <span style={{ color: '#aaa' }}>{lang === 'de' ? 'Sublimation' : 'Sublimation'}:</span>{' '}
                {sub.sublimation_point} K @ 1 atm
              </div>
            )}
          </div>

          <div
            style={{
              borderTop: '1px solid #1c1c38',
              paddingTop: 12,
              marginTop: 8,
            }}
          >
            <div style={{ fontSize: '0.75rem', color: '#556', textTransform: 'uppercase', fontWeight: 700, marginBottom: 6 }}>
              {lang === 'de' ? 'Klicke auf das Diagramm' : 'Click on diagram'}
            </div>
            {cursor && cursorPhase ? (
              <div style={{ fontSize: '0.88rem' }}>
                <div style={{ color: '#ccc', marginBottom: 4 }}>
                  <strong style={{ color: '#00d4ff' }}>T:</strong> {cursor.t.toFixed(1)} K ({(cursor.t - 273.15).toFixed(1)}&deg;C)
                </div>
                <div style={{ color: '#ccc', marginBottom: 4 }}>
                  <strong style={{ color: '#00d4ff' }}>P:</strong> {formatPressure(cursor.p)} ({(cursor.p / 101325).toFixed(3)} atm)
                </div>
                <div
                  style={{
                    marginTop: 8,
                    padding: '6px 12px',
                    borderRadius: 6,
                    background:
                      cursorPhase === 'solid'
                        ? 'rgba(60,120,255,0.2)'
                        : cursorPhase === 'liquid'
                        ? 'rgba(60,200,100,0.2)'
                        : cursorPhase === 'supercritical'
                        ? 'rgba(160,80,255,0.2)'
                        : 'rgba(255,80,80,0.15)',
                    color:
                      cursorPhase === 'solid'
                        ? '#88bbff'
                        : cursorPhase === 'liquid'
                        ? '#88ddaa'
                        : cursorPhase === 'supercritical'
                        ? '#cc99ff'
                        : '#ff9999',
                    fontWeight: 700,
                    textAlign: 'center',
                    fontSize: '0.95rem',
                  }}
                >
                  {PHASE_LABELS[cursorPhase][lang]}
                </div>
              </div>
            ) : (
              <div style={{ color: '#445', fontSize: '0.85rem', fontStyle: 'italic' }}>
                {lang === 'de' ? 'Kein Punkt ausgewaehlt' : 'No point selected'}
              </div>
            )}
          </div>

          {/* Anomaly note */}
          {sub.anomaly_en && (
            <div
              style={{
                marginTop: 14,
                padding: '10px 12px',
                background: '#0a0a1a',
                border: '1px solid #222244',
                borderRadius: 6,
                fontSize: '0.8rem',
                color: '#bbaa77',
                lineHeight: 1.5,
              }}
            >
              {lang === 'de' ? sub.anomaly_de : sub.anomaly_en}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
