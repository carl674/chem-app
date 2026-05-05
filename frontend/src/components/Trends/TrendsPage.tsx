import { useState, useEffect, useCallback, useRef } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getAllElements } from '../../api/client';
import type { Element } from '../../types';
import './Trends.css';

/* ── category colors ── */
const CATEGORY_COLORS: Record<string, string> = {
  'alkali metal': '#d44060',
  'alkaline earth metal': '#d48040',
  'transition metal': '#4488cc',
  'post-transition metal': '#44aaaa',
  'metalloid': '#44bb66',
  'nonmetal': '#88bb44',
  'halogen': '#cccc44',
  'noble gas': '#8844cc',
  'lanthanide': '#aa66aa',
  'actinide': '#6666cc',
  'unknown': '#666666',
};

function catColor(cat: string): string {
  return CATEGORY_COLORS[cat] || '#666';
}

/* ── property config ── */
type PropKey = 'atomic_radius' | 'ionization_energy' | 'electronegativity' | 'electron_affinity' | 'melting_point' | 'boiling_point' | 'density';

interface PropConfig {
  key: PropKey;
  labelEn: string;
  labelDe: string;
  unit: string;
}

const PROPERTIES: PropConfig[] = [
  { key: 'atomic_radius', labelEn: 'Atomic Radius', labelDe: 'Atomradius', unit: 'pm' },
  { key: 'ionization_energy', labelEn: 'Ionization Energy', labelDe: 'Ionisierungsenergie', unit: 'kJ/mol' },
  { key: 'electronegativity', labelEn: 'Electronegativity', labelDe: 'Elektronegativitaet', unit: '' },
  { key: 'electron_affinity', labelEn: 'Electron Affinity', labelDe: 'Elektronenaffinitaet', unit: 'kJ/mol' },
  { key: 'melting_point', labelEn: 'Melting Point', labelDe: 'Schmelzpunkt', unit: 'K' },
  { key: 'boiling_point', labelEn: 'Boiling Point', labelDe: 'Siedepunkt', unit: 'K' },
  { key: 'density', labelEn: 'Density', labelDe: 'Dichte', unit: 'g/cm\u00B3' },
];

/* ── trend explanations ── */
const EXPLANATIONS: Record<PropKey, { period: { en: string; de: string }; group: { en: string; de: string } }> = {
  atomic_radius: {
    period: {
      en: 'Atomic radius generally decreases across a period. As protons are added to the nucleus, the increased nuclear charge pulls electrons closer, shrinking the atom.',
      de: 'Der Atomradius nimmt ueber eine Periode im Allgemeinen ab. Da Protonen zum Kern hinzugefuegt werden, zieht die erhoehte Kernladung die Elektronen naeher, wodurch das Atom kleiner wird.',
    },
    group: {
      en: 'Atomic radius increases down a group. Each period adds a new electron shell, placing valence electrons farther from the nucleus despite the higher charge.',
      de: 'Der Atomradius nimmt innerhalb einer Gruppe nach unten zu. Jede Periode fuegt eine neue Elektronenschale hinzu, wodurch die Valenzelektronen trotz hoeherer Ladung weiter vom Kern entfernt sind.',
    },
  },
  ionization_energy: {
    period: {
      en: 'Ionization energy generally increases across a period. Greater nuclear charge holds electrons more tightly, requiring more energy to remove them.',
      de: 'Die Ionisierungsenergie nimmt ueber eine Periode im Allgemeinen zu. Die groessere Kernladung haelt die Elektronen fester, sodass mehr Energie zum Entfernen benoetigt wird.',
    },
    group: {
      en: 'Ionization energy decreases down a group. Valence electrons are farther from the nucleus with more shielding, so they are easier to remove.',
      de: 'Die Ionisierungsenergie nimmt innerhalb einer Gruppe nach unten ab. Valenzelektronen sind weiter vom Kern entfernt und staerker abgeschirmt, sodass sie leichter entfernt werden koennen.',
    },
  },
  electronegativity: {
    period: {
      en: 'Electronegativity increases across a period. Atoms with higher nuclear charge attract bonding electrons more strongly.',
      de: 'Die Elektronegativitaet nimmt ueber eine Periode zu. Atome mit hoeherer Kernladung ziehen Bindungselektronen staerker an.',
    },
    group: {
      en: 'Electronegativity decreases down a group. The valence electrons are farther from the nucleus with more shielding, reducing the atom\'s pull on bonding electrons.',
      de: 'Die Elektronegativitaet nimmt innerhalb einer Gruppe nach unten ab. Die Valenzelektronen sind weiter vom Kern entfernt und staerker abgeschirmt, was die Anziehung auf Bindungselektronen verringert.',
    },
  },
  electron_affinity: {
    period: {
      en: 'Electron affinity generally becomes more negative (more exothermic) across a period, as atoms more eagerly accept electrons to fill their valence shell.',
      de: 'Die Elektronenaffinitaet wird ueber eine Periode im Allgemeinen negativer (exothermer), da Atome bereitwilliger Elektronen aufnehmen, um ihre Valenzschale zu fuellen.',
    },
    group: {
      en: 'Electron affinity generally becomes less negative down a group. The added electron enters a shell farther from the nucleus, reducing the energy released.',
      de: 'Die Elektronenaffinitaet wird innerhalb einer Gruppe nach unten im Allgemeinen weniger negativ. Das aufgenommene Elektron gelangt in eine weiter vom Kern entfernte Schale.',
    },
  },
  melting_point: {
    period: {
      en: 'Melting points show complex trends across a period. Metals generally have high melting points that peak at transition metals, while nonmetals on the right have lower values.',
      de: 'Schmelzpunkte zeigen komplexe Trends ueber eine Periode. Metalle haben im Allgemeinen hohe Schmelzpunkte mit einem Maximum bei Uebergangsmetallen, waehrend Nichtmetalle rechts niedrigere Werte aufweisen.',
    },
    group: {
      en: 'Melting point trends down a group vary by type. Alkali metals decrease, while some transition metals increase. Metallic bond strength and structure play key roles.',
      de: 'Schmelzpunkttrends innerhalb einer Gruppe variieren je nach Typ. Alkalimetalle nehmen ab, waehrend einige Uebergangsmetalle zunehmen. Metallische Bindungsstaerke und Struktur spielen Schluesselrollen.',
    },
  },
  boiling_point: {
    period: {
      en: 'Boiling points across a period peak at transition metals and drop for nonmetals. The type of bonding (metallic, covalent, van der Waals) determines the energy needed.',
      de: 'Siedepunkte ueber eine Periode erreichen bei Uebergangsmetallen ein Maximum und fallen bei Nichtmetallen. Die Bindungsart (metallisch, kovalent, Van-der-Waals) bestimmt die benoetigte Energie.',
    },
    group: {
      en: 'Boiling points down a group generally decrease for metals but can increase for elements with stronger intermolecular forces (e.g., halogens).',
      de: 'Siedepunkte innerhalb einer Gruppe nehmen bei Metallen im Allgemeinen ab, koennen aber bei Elementen mit staerkeren intermolekularen Kraeften zunehmen (z.B. Halogene).',
    },
  },
  density: {
    period: {
      en: 'Density generally increases across a period as atomic mass rises while atomic radius decreases, packing more mass into less volume.',
      de: 'Die Dichte nimmt ueber eine Periode im Allgemeinen zu, da die Atommasse steigt, waehrend der Atomradius abnimmt und mehr Masse auf weniger Volumen gepackt wird.',
    },
    group: {
      en: 'Density trends down a group are complex. While atomic mass increases, so does atomic volume. Heavy transition metals (Os, Ir) are among the densest elements.',
      de: 'Dichtetrends innerhalb einer Gruppe sind komplex. Waehrend die Atommasse zunimmt, steigt auch das Atomvolumen. Schwere Uebergangsmetalle (Os, Ir) gehoeren zu den dichtesten Elementen.',
    },
  },
};

const FULL_EXPLANATION: Record<PropKey, { en: string; de: string }> = {
  atomic_radius: {
    en: 'The zigzag pattern reflects periodic trends: radius drops across each period (increasing nuclear charge) then jumps at the start of the next period (new shell).',
    de: 'Das Zickzack-Muster spiegelt periodische Trends wider: Der Radius faellt ueber jede Periode (zunehmende Kernladung) und springt zu Beginn der naechsten Periode (neue Schale).',
  },
  ionization_energy: {
    en: 'The sawtooth pattern shows IE rising across each period and dropping at the start of the next, revealing the shell structure of atoms.',
    de: 'Das Saegezahnmuster zeigt, wie die IE ueber jede Periode steigt und zu Beginn der naechsten faellt, was die Schalenstruktur der Atome offenbart.',
  },
  electronegativity: {
    en: 'The overall pattern shows electronegativity peaking at fluorine (top-right) and decreasing toward the bottom-left of the periodic table.',
    de: 'Das Gesamtmuster zeigt, dass die Elektronegativitaet bei Fluor (oben rechts) ihren Hoechstwert erreicht und nach unten links im Periodensystem abnimmt.',
  },
  electron_affinity: {
    en: 'Electron affinity varies irregularly but generally increases toward the top-right. Noble gases and filled-subshell elements have near-zero or positive values.',
    de: 'Die Elektronenaffinitaet variiert unregelmaessig, nimmt aber im Allgemeinen nach oben rechts zu. Edelgase und Elemente mit gefuellten Unterschalen haben Werte nahe Null.',
  },
  melting_point: {
    en: 'Melting points show dramatic variation: carbon (graphite) and tungsten stand out with extremely high values, while noble gases and halogens are very low.',
    de: 'Schmelzpunkte zeigen dramatische Variation: Kohlenstoff (Graphit) und Wolfram stechen mit extrem hohen Werten hervor, waehrend Edelgase und Halogene sehr niedrig sind.',
  },
  boiling_point: {
    en: 'Boiling points follow similar patterns to melting points but shifted. Tungsten and rhenium have the highest boiling points among all elements.',
    de: 'Siedepunkte folgen aehnlichen Mustern wie Schmelzpunkte, sind aber verschoben. Wolfram und Rhenium haben die hoechsten Siedepunkte unter allen Elementen.',
  },
  density: {
    en: 'Density peaks at osmium and iridium. The pattern shows how atomic packing efficiency and nuclear mass combine across the periodic table.',
    de: 'Die Dichte erreicht bei Osmium und Iridium ihren Hoechstwert. Das Muster zeigt, wie Atompackungseffizienz und Kernmasse im Periodensystem zusammenwirken.',
  },
};

/* ── helpers ── */
function getVal(el: Element, prop: PropKey): number | null {
  const v = el[prop];
  return typeof v === 'number' ? v : null;
}

/* ── SVG constants ── */
const CHART_BG = '#080814';
const GRID_COLOR = '#1a1a30';
const AXIS_COLOR = '#555';
const AXIS_TEXT = '#888';

/* ── Tooltip state (module-level to avoid re-renders) ── */
interface TooltipData {
  x: number;
  y: number;
  symbol: string;
  name: string;
  value: string;
}

/* ──────────────────────────── COMPONENT ──────────────────────────── */

export default function TrendsPage() {
  const { lang } = useLang();
  const [elements, setElements] = useState<Element[]>([]);
  const [loading, setLoading] = useState(true);
  const [property, setProperty] = useState<PropKey>('atomic_radius');
  const [selectedPeriod, setSelectedPeriod] = useState(2);
  const [selectedGroup, setSelectedGroup] = useState(1);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);

  useEffect(() => {
    getAllElements().then(data => {
      setElements(data.sort((a, b) => a.atomic_number - b.atomic_number));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const propConfig = PROPERTIES.find(p => p.key === property)!;
  const propLabel = lang === 'de' ? propConfig.labelDe : propConfig.labelEn;
  const propUnit = propConfig.unit;

  const showTooltip = useCallback((e: React.MouseEvent, symbol: string, name: string, value: number | null) => {
    setTooltip({
      x: e.clientX + 12,
      y: e.clientY - 10,
      symbol,
      name,
      value: value != null ? `${value} ${propUnit}` : 'N/A',
    });
  }, [propUnit]);

  const hideTooltip = useCallback(() => setTooltip(null), []);

  if (loading) {
    return (
      <div className="trends-page">
        <div className="trends-no-data">{td('pt.loading', lang)}</div>
      </div>
    );
  }

  if (!elements.length) {
    return (
      <div className="trends-page">
        <div className="trends-no-data">{td('pt.noData', lang)}</div>
      </div>
    );
  }

  /* ── data slices ── */
  const periodElements = elements.filter(el => el.period === selectedPeriod).sort((a, b) => a.atomic_number - b.atomic_number);
  const groupElements = elements.filter(el => el.group === selectedGroup).sort((a, b) => a.period - b.period);

  return (
    <div className="trends-page">
      <h1 className="trends-title">{td('tr.title', lang)}</h1>
      <p className="trends-subtitle">{td('tr.subtitle', lang)}</p>

      {/* Global property selector */}
      <div className="trends-controls">
        <div className="trends-control-group">
          <label>{td('tr.property', lang)}</label>
          <select value={property} onChange={e => setProperty(e.target.value as PropKey)}>
            {PROPERTIES.map(p => (
              <option key={p.key} value={p.key}>
                {lang === 'de' ? p.labelDe : p.labelEn}{p.unit ? ` (${p.unit})` : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Chart 1: Across a Period */}
      <div className="trends-chart-section">
        <h2 className="trends-chart-title">{td('tr.acrossPeriod', lang)}</h2>
        <div className="trends-chart-controls">
          <label>{td('tr.period', lang)}</label>
          <select value={selectedPeriod} onChange={e => setSelectedPeriod(+e.target.value)}>
            {[1, 2, 3, 4, 5, 6, 7].map(p => (
              <option key={p} value={p}>{td('tr.period', lang)} {p}</option>
            ))}
          </select>
        </div>
        <div className="trends-svg-container">
          <PeriodBarChart
            elements={periodElements}
            property={property}
            propLabel={propLabel}
            propUnit={propUnit}
            onHover={showTooltip}
            onLeave={hideTooltip}
          />
        </div>
        <CategoryLegend elements={periodElements} lang={lang} />
        <div className="trends-explanation">
          <strong>{propLabel}:</strong>{' '}
          {lang === 'de' ? EXPLANATIONS[property].period.de : EXPLANATIONS[property].period.en}
        </div>
      </div>

      {/* Chart 2: Down a Group */}
      <div className="trends-chart-section">
        <h2 className="trends-chart-title">{td('tr.downGroup', lang)}</h2>
        <div className="trends-chart-controls">
          <label>{td('tr.group', lang)}</label>
          <select value={selectedGroup} onChange={e => setSelectedGroup(+e.target.value)}>
            {Array.from({ length: 18 }, (_, i) => i + 1).map(g => (
              <option key={g} value={g}>{td('tr.group', lang)} {g}</option>
            ))}
          </select>
        </div>
        <div className="trends-svg-container">
          <GroupDotChart
            elements={groupElements}
            property={property}
            propLabel={propLabel}
            propUnit={propUnit}
            onHover={showTooltip}
            onLeave={hideTooltip}
          />
        </div>
        <div className="trends-explanation">
          <strong>{propLabel}:</strong>{' '}
          {lang === 'de' ? EXPLANATIONS[property].group.de : EXPLANATIONS[property].group.en}
        </div>
      </div>

      {/* Chart 3: Full overview scatter */}
      <div className="trends-chart-section">
        <h2 className="trends-chart-title">{td('tr.fullOverview', lang)}</h2>
        <div className="trends-svg-container">
          <FullScatterChart
            elements={elements}
            property={property}
            propLabel={propLabel}
            propUnit={propUnit}
            onHover={showTooltip}
            onLeave={hideTooltip}
          />
        </div>
        <CategoryLegend elements={elements} lang={lang} />
        <div className="trends-explanation">
          <strong>{propLabel}:</strong>{' '}
          {lang === 'de' ? FULL_EXPLANATION[property].de : FULL_EXPLANATION[property].en}
        </div>
      </div>

      {/* Tooltip overlay */}
      {tooltip && (
        <div
          className="trends-tooltip"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <span className="tt-symbol">{tooltip.symbol}</span>
          <span className="tt-name">{tooltip.name}</span>
          <span className="tt-value">{tooltip.value}</span>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────── CHART COMPONENTS ──────────────────────────── */

interface ChartProps {
  elements: Element[];
  property: PropKey;
  propLabel: string;
  propUnit: string;
  onHover: (e: React.MouseEvent, symbol: string, name: string, value: number | null) => void;
  onLeave: () => void;
}

/* ── Chart 1: Period Bar Chart ── */
function PeriodBarChart({ elements, property, propLabel, propUnit, onHover, onLeave }: ChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const data = elements.map(el => ({ el, val: getVal(el, property) }));
  const validVals = data.map(d => d.val).filter((v): v is number => v != null);

  if (!validVals.length) {
    return <div className="trends-no-data">No data available for this property and period.</div>;
  }

  const maxVal = Math.max(...validVals);
  const minVal = Math.min(0, Math.min(...validVals));

  const margin = { top: 20, right: 20, bottom: 50, left: 70 };
  const barWidth = Math.max(28, Math.min(60, 700 / data.length));
  const gap = 6;
  const w = margin.left + data.length * (barWidth + gap) + margin.right;
  const h = 340;
  const chartH = h - margin.top - margin.bottom;
  const range = maxVal - minVal || 1;

  const yScale = (v: number) => margin.top + chartH - ((v - minVal) / range) * chartH;
  const zeroY = yScale(0);

  // Trend line: linear regression on valid data points
  const validData = data.map((d, i) => ({ i, val: d.val })).filter((d): d is { i: number; val: number } => d.val != null);
  let trendLine: { x1: number; y1: number; x2: number; y2: number } | null = null;
  if (validData.length >= 2) {
    const n = validData.length;
    const sx = validData.reduce((s, d) => s + d.i, 0);
    const sy = validData.reduce((s, d) => s + d.val, 0);
    const sxy = validData.reduce((s, d) => s + d.i * d.val, 0);
    const sxx = validData.reduce((s, d) => s + d.i * d.i, 0);
    const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    const intercept = (sy - slope * sx) / n;
    const first = validData[0].i;
    const last = validData[validData.length - 1].i;
    trendLine = {
      x1: margin.left + first * (barWidth + gap) + barWidth / 2,
      y1: yScale(slope * first + intercept),
      x2: margin.left + last * (barWidth + gap) + barWidth / 2,
      y2: yScale(slope * last + intercept),
    };
  }

  // Y axis ticks
  const tickCount = 5;
  const yTicks = Array.from({ length: tickCount + 1 }, (_, i) => minVal + (range * i) / tickCount);

  return (
    <svg ref={svgRef} width={w} height={h} style={{ background: CHART_BG, borderRadius: 12 }}>
      {/* Grid lines */}
      {yTicks.map((tick, i) => (
        <line key={i} x1={margin.left} x2={w - margin.right} y1={yScale(tick)} y2={yScale(tick)} stroke={GRID_COLOR} strokeWidth={1} />
      ))}
      {/* Y axis labels */}
      {yTicks.map((tick, i) => (
        <text key={i} x={margin.left - 8} y={yScale(tick) + 4} textAnchor="end" fill={AXIS_TEXT} fontSize={11}>
          {tick >= 1000 ? (tick / 1000).toFixed(1) + 'k' : Number(tick.toFixed(2))}
        </text>
      ))}
      {/* Y axis title */}
      <text
        x={14}
        y={margin.top + chartH / 2}
        textAnchor="middle"
        fill={AXIS_TEXT}
        fontSize={11}
        transform={`rotate(-90, 14, ${margin.top + chartH / 2})`}
      >
        {propLabel}{propUnit ? ` (${propUnit})` : ''}
      </text>
      {/* Zero line */}
      {minVal < 0 && (
        <line x1={margin.left} x2={w - margin.right} y1={zeroY} y2={zeroY} stroke={AXIS_COLOR} strokeWidth={1} strokeDasharray="4,3" />
      )}
      {/* Bars */}
      {data.map((d, i) => {
        const x = margin.left + i * (barWidth + gap);
        const val = d.val;
        if (val == null) {
          return (
            <g key={d.el.atomic_number}>
              <text x={x + barWidth / 2} y={h - margin.bottom + 16} textAnchor="middle" fill="#444" fontSize={11}>
                {d.el.symbol}
              </text>
            </g>
          );
        }
        const barTop = val >= 0 ? yScale(val) : zeroY;
        const barH = Math.abs(yScale(val) - zeroY);
        const color = catColor(d.el.category);
        return (
          <g key={d.el.atomic_number}>
            <rect
              x={x}
              y={barTop}
              width={barWidth}
              height={Math.max(barH, 1)}
              fill={color}
              rx={3}
              opacity={0.85}
              style={{ transition: 'opacity 0.15s' }}
              onMouseEnter={(e) => { (e.target as SVGRectElement).style.opacity = '1'; onHover(e, d.el.symbol, d.el.name, val); }}
              onMouseMove={(e) => onHover(e, d.el.symbol, d.el.name, val)}
              onMouseLeave={(e) => { (e.target as SVGRectElement).style.opacity = '0.85'; onLeave(); }}
            />
            <text x={x + barWidth / 2} y={h - margin.bottom + 16} textAnchor="middle" fill={AXIS_TEXT} fontSize={11} fontWeight={600}>
              {d.el.symbol}
            </text>
            <text x={x + barWidth / 2} y={h - margin.bottom + 30} textAnchor="middle" fill="#555" fontSize={9}>
              {d.el.atomic_number}
            </text>
          </g>
        );
      })}
      {/* Trend line */}
      {trendLine && (
        <line
          x1={trendLine.x1} y1={trendLine.y1}
          x2={trendLine.x2} y2={trendLine.y2}
          stroke="#ff6688"
          strokeWidth={2}
          strokeDasharray="6,4"
          opacity={0.7}
        />
      )}
    </svg>
  );
}

/* ── Chart 2: Group Dot Chart ── */
function GroupDotChart({ elements, property, propLabel, propUnit, onHover, onLeave }: ChartProps) {
  const data = elements.map(el => ({ el, val: getVal(el, property) }));
  const validVals = data.map(d => d.val).filter((v): v is number => v != null);

  if (!validVals.length) {
    return <div className="trends-no-data">No data available for this property and group.</div>;
  }

  const maxVal = Math.max(...validVals);
  const minVal = Math.min(...validVals);

  const margin = { top: 20, right: 30, bottom: 50, left: 70 };
  const w = 600;
  const h = 340;
  const chartW = w - margin.left - margin.right;
  const chartH = h - margin.top - margin.bottom;
  const range = maxVal - minVal || 1;

  const periods = data.map(d => d.el.period);
  const minP = Math.min(...periods);
  const maxP = Math.max(...periods);
  const pRange = maxP - minP || 1;

  const xScale = (p: number) => margin.left + ((p - minP) / pRange) * chartW;
  const yScale = (v: number) => margin.top + chartH - ((v - minVal) / range) * chartH;

  const tickCount = 5;
  const yTicks = Array.from({ length: tickCount + 1 }, (_, i) => minVal + (range * i) / tickCount);

  // Build connected line path
  const validPts = data.filter(d => d.val != null).map(d => ({
    x: xScale(d.el.period),
    y: yScale(d.val!),
    el: d.el,
    val: d.val!,
  }));

  const linePath = validPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <svg width={w} height={h} style={{ background: CHART_BG, borderRadius: 12 }}>
      {/* Grid */}
      {yTicks.map((tick, i) => (
        <line key={i} x1={margin.left} x2={w - margin.right} y1={yScale(tick)} y2={yScale(tick)} stroke={GRID_COLOR} strokeWidth={1} />
      ))}
      {/* Y axis labels */}
      {yTicks.map((tick, i) => (
        <text key={i} x={margin.left - 8} y={yScale(tick) + 4} textAnchor="end" fill={AXIS_TEXT} fontSize={11}>
          {tick >= 1000 ? (tick / 1000).toFixed(1) + 'k' : Number(tick.toFixed(2))}
        </text>
      ))}
      {/* Y axis title */}
      <text
        x={14}
        y={margin.top + chartH / 2}
        textAnchor="middle"
        fill={AXIS_TEXT}
        fontSize={11}
        transform={`rotate(-90, 14, ${margin.top + chartH / 2})`}
      >
        {propLabel}{propUnit ? ` (${propUnit})` : ''}
      </text>
      {/* X axis title */}
      <text x={margin.left + chartW / 2} y={h - 6} textAnchor="middle" fill={AXIS_TEXT} fontSize={11}>
        Period
      </text>
      {/* Connecting line */}
      {linePath && (
        <path d={linePath} fill="none" stroke="#4466ff" strokeWidth={2.5} opacity={0.6} />
      )}
      {/* Data points */}
      {data.map(d => {
        const val = d.val;
        const cx = xScale(d.el.period);
        const cy = val != null ? yScale(val) : null;
        const color = catColor(d.el.category);
        return (
          <g key={d.el.atomic_number}>
            {/* X axis label */}
            <text x={cx} y={h - margin.bottom + 18} textAnchor="middle" fill={AXIS_TEXT} fontSize={11}>
              {d.el.period}
            </text>
            {cy != null && (
              <>
                <circle
                  cx={cx} cy={cy} r={7}
                  fill={color} stroke="#fff" strokeWidth={1.5}
                  style={{ cursor: 'pointer', transition: 'r 0.15s' }}
                  onMouseEnter={(e) => { (e.target as SVGCircleElement).setAttribute('r', '10'); onHover(e, d.el.symbol, d.el.name, val); }}
                  onMouseMove={(e) => onHover(e, d.el.symbol, d.el.name, val)}
                  onMouseLeave={(e) => { (e.target as SVGCircleElement).setAttribute('r', '7'); onLeave(); }}
                />
                <text
                  x={cx} y={cy - 14}
                  textAnchor="middle" fill="#c0c0ff" fontSize={12} fontWeight={700}
                  style={{ pointerEvents: 'none' }}
                >
                  {d.el.symbol}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ── Chart 3: Full Scatter ── */
function FullScatterChart({ elements, property, propLabel, propUnit, onHover, onLeave }: ChartProps) {
  const data = elements.map(el => ({ el, val: getVal(el, property) })).filter((d): d is { el: Element; val: number } => d.val != null);

  if (!data.length) {
    return <div className="trends-no-data">No data available for this property.</div>;
  }

  const maxVal = Math.max(...data.map(d => d.val));
  const minVal = Math.min(...data.map(d => d.val));
  const maxZ = Math.max(...data.map(d => d.el.atomic_number));

  const margin = { top: 20, right: 20, bottom: 50, left: 70 };
  const w = 1100;
  const h = 380;
  const chartW = w - margin.left - margin.right;
  const chartH = h - margin.top - margin.bottom;
  const range = maxVal - minVal || 1;

  const xScale = (z: number) => margin.left + (z / maxZ) * chartW;
  const yScale = (v: number) => margin.top + chartH - ((v - minVal) / range) * chartH;

  const tickCount = 6;
  const yTicks = Array.from({ length: tickCount + 1 }, (_, i) => minVal + (range * i) / tickCount);
  const xTicks = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 118].filter(z => z <= maxZ);

  // Connected line
  const linePath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(d.el.atomic_number)} ${yScale(d.val)}`).join(' ');

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ background: CHART_BG, borderRadius: 12, maxWidth: '100%' }}>
      {/* Grid */}
      {yTicks.map((tick, i) => (
        <line key={`y${i}`} x1={margin.left} x2={w - margin.right} y1={yScale(tick)} y2={yScale(tick)} stroke={GRID_COLOR} strokeWidth={1} />
      ))}
      {xTicks.map((z, i) => (
        <line key={`x${i}`} x1={xScale(z)} x2={xScale(z)} y1={margin.top} y2={h - margin.bottom} stroke={GRID_COLOR} strokeWidth={1} />
      ))}
      {/* Y axis labels */}
      {yTicks.map((tick, i) => (
        <text key={i} x={margin.left - 8} y={yScale(tick) + 4} textAnchor="end" fill={AXIS_TEXT} fontSize={10}>
          {tick >= 10000 ? (tick / 1000).toFixed(0) + 'k' : tick >= 1000 ? (tick / 1000).toFixed(1) + 'k' : Number(tick.toFixed(2))}
        </text>
      ))}
      {/* X axis labels */}
      {xTicks.map((z, i) => (
        <text key={i} x={xScale(z)} y={h - margin.bottom + 16} textAnchor="middle" fill={AXIS_TEXT} fontSize={10}>
          {z}
        </text>
      ))}
      {/* Axis titles */}
      <text
        x={14}
        y={margin.top + chartH / 2}
        textAnchor="middle"
        fill={AXIS_TEXT}
        fontSize={10}
        transform={`rotate(-90, 14, ${margin.top + chartH / 2})`}
      >
        {propLabel}{propUnit ? ` (${propUnit})` : ''}
      </text>
      <text x={margin.left + chartW / 2} y={h - 6} textAnchor="middle" fill={AXIS_TEXT} fontSize={10}>
        Atomic Number (Z)
      </text>
      {/* Connecting line */}
      <path d={linePath} fill="none" stroke="rgba(68,102,255,0.25)" strokeWidth={1.5} />
      {/* Data points */}
      {data.map(d => {
        const cx = xScale(d.el.atomic_number);
        const cy = yScale(d.val);
        const color = catColor(d.el.category);
        return (
          <circle
            key={d.el.atomic_number}
            cx={cx} cy={cy} r={4}
            fill={color}
            style={{ cursor: 'pointer', transition: 'r 0.12s' }}
            onMouseEnter={(e) => { (e.target as SVGCircleElement).setAttribute('r', '7'); onHover(e, d.el.symbol, d.el.name, d.val); }}
            onMouseMove={(e) => onHover(e, d.el.symbol, d.el.name, d.val)}
            onMouseLeave={(e) => { (e.target as SVGCircleElement).setAttribute('r', '4'); onLeave(); }}
          />
        );
      })}
    </svg>
  );
}

/* ── Category legend ── */
function CategoryLegend({ elements, lang }: { elements: Element[]; lang: string }) {
  const cats = [...new Set(elements.map(el => el.category))];
  return (
    <div className="trends-legend">
      {cats.map(cat => (
        <div key={cat} className="trends-legend-item">
          <div className="trends-legend-swatch" style={{ background: catColor(cat) }} />
          {td(`cat.${cat}` as any, lang as any) || cat}
        </div>
      ))}
    </div>
  );
}
