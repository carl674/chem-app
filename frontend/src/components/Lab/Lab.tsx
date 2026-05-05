import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { t } from '../../i18n/translations';
import axios from 'axios';
import './Lab.css';
import { SDSButton } from './SafetyModal';

// ─── API ──────────────────────────────────────────────────────────────────────
const api = axios.create({ baseURL: `http://${window.location.hostname}:8000/api` });

// ─── Types ────────────────────────────────────────────────────────────────────
interface Chemical {
  id: string;
  name: string;
  name_de: string;
  formula: string;
  state: string;
  color: string;
  category: string;
  molar_mass: number;
  default_concentration: number | null;
  hazard: string[];
  description_en: string;
  description_de: string;
}

type ContainerType =
  | 'beaker' | 'flask' | 'test-tube' | 'round-flask' | 'graduated'
  | 'evaporating' | 'watch-glass' | 'bunsen-burner' | 'hot-plate' | 'ice-bath'
  | 'ph-meter' | 'analytical-balance' | 'thermometer' | 'filter-funnel'
  | 'separating-funnel' | 'distillation-flask' | 'magnetic-stirrer' | 'mortar-pestle'
  | 'gas-syringe' | 'gas-collection-trough' | 'volumetric-flask' | 'crucible'
  | 'petri-dish' | 'condenser' | 'ring-stand' | 'wire-gauze';

interface BenchContainer {
  uid: string;
  type: ContainerType;
  x: number;
  y: number;
  contents: { chemicalId: string; amount_ml: number; concentration: number | null; productColor?: string; productName?: string }[];
  label: string;
  heated: boolean;
  temperature: number;
  lastPh: number | null;
  reacting: null | 'gas' | 'precipitate' | 'exo' | 'endo' | 'color';
}

interface ThermodynamicsData {
  delta_h: number;
  delta_h_unit: string;
  energy_released_j: number;
  energy_type: string;
  comparison_en: string;
  comparison_de: string;
  requires_heat: boolean;
  activation_energy_est: number | null;
}

interface MechanismStep {
  step_number: number;
  title_en: string;
  title_de: string;
  description_en: string;
  description_de: string;
  equation: string;
  energy_change: string;
  bond_breaking: string[];
  bond_forming: string[];
  intermediates: string[];
  type: string;
}

interface EnergyPoint { position: number; energy: number; label_en: string; label_de: string; }

interface MechanismData {
  steps: MechanismStep[];
  overall_equation?: string;
  mechanism_type_en?: string;
  mechanism_type_de?: string;
  total_steps?: number;
  rate_determining_step?: number | null;
  energy_diagram?: EnergyPoint[];
  message?: string;
}

interface ReactionResult {
  reaction_equation: string;
  reaction_type: string;
  observations_en: string[];
  observations_de: string[];
  ph_after: number | null;
  temperature_change: number;
  gas_produced: string | null;
  precipitate: { name: string; formula: string; color: string } | null;
  products: { name: string; formula: string; state: string; color: string }[];
  thermodynamics?: ThermodynamicsData;
  _mechanism?: MechanismData | null;
  _mechanismOpen?: boolean;
  _reactantIds?: string[];
  _heated?: boolean;
  _resultId?: string;
}

interface LogEntry { time: Date; message: string; isReaction: boolean; }

interface LabWorkspace {
  id: string;
  name: string;
  containers: BenchContainer[];
  reactionResults: ReactionResult[];
  logEntries: LogEntry[];
}

interface Preset {
  id: string;
  name_en: string;
  name_de: string;
  description_en: string;
  description_de: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  setup: {
    containers: { type: ContainerType; x: number; y: number; contents: { chemicalId: string; amount_ml: number; concentration?: number }[] }[];
    equipment: { type: ContainerType; x: number; y: number }[];
  };
}

// ─── Constants ────────────────────────────────────────────────────────────────
const EQUIPMENT_TYPES = [
  { type: 'beaker' as const, en: 'Beaker', de: 'Becherglas', icon: '\u25A1' },
  { type: 'flask' as const, en: 'Erlenmeyer Flask', de: 'Erlenmeyerkolben', icon: '\u25B3' },
  { type: 'test-tube' as const, en: 'Test Tube', de: 'Reagenzglas', icon: '\u2502' },
  { type: 'round-flask' as const, en: 'Round Flask', de: 'Rundkolben', icon: '\u25CB' },
  { type: 'graduated' as const, en: 'Graduated Cylinder', de: 'Messzylinder', icon: '\u2016' },
  { type: 'volumetric-flask' as const, en: 'Volumetric Flask', de: 'Messkolben', icon: '\u26B1' },
  { type: 'crucible' as const, en: 'Crucible', de: 'Tiegel', icon: '\uD83C\uDFFA' },
  { type: 'petri-dish' as const, en: 'Petri Dish', de: 'Petrischale', icon: '\uD83D\uDD35' },
  { type: 'evaporating' as const, en: 'Evaporating Dish', de: 'Abdampfschale', icon: '\u2323' },
  { type: 'watch-glass' as const, en: 'Watch Glass', de: 'Uhrglas', icon: '\u2322' },
  { type: 'bunsen-burner' as const, en: 'Bunsen Burner', de: 'Bunsenbrenner', icon: '\uD83D\uDD25' },
  { type: 'hot-plate' as const, en: 'Hot Plate', de: 'Heizplatte', icon: '\uD83D\uDD32' },
  { type: 'ice-bath' as const, en: 'Ice Bath', de: 'Eisbad', icon: '\uD83E\uDDCA' },
  { type: 'filter-funnel' as const, en: 'Filter Funnel', de: 'Filtertrichter', icon: '\uD83D\uDD3D' },
  { type: 'separating-funnel' as const, en: 'Separating Funnel', de: 'Scheidetrichter', icon: '\uD83E\uDED7' },
  { type: 'distillation-flask' as const, en: 'Distillation Flask', de: 'Destillierkolben', icon: '\u2697' },
  { type: 'ph-meter' as const, en: 'pH Meter', de: 'pH-Meter', icon: '\uD83D\uDCF1' },
  { type: 'analytical-balance' as const, en: 'Analytical Balance', de: 'Analysenwaage', icon: '\u2696' },
  { type: 'thermometer' as const, en: 'Thermometer', de: 'Thermometer', icon: '\uD83C\uDF21' },
  { type: 'magnetic-stirrer' as const, en: 'Magnetic Stirrer', de: 'Magnetruehrer', icon: '\uD83D\uDD04' },
  { type: 'mortar-pestle' as const, en: 'Mortar & Pestle', de: 'Moerser & Pistill', icon: '\uD83E\uDD63' },
  { type: 'gas-syringe' as const, en: 'Gas Syringe', de: 'Gasspritze', icon: '\uD83D\uDC89' },
  { type: 'gas-collection-trough' as const, en: 'Gas Collection Trough', de: 'Gasauffangwanne', icon: '\uD83E\uDEE7' },
  { type: 'condenser' as const, en: 'Condenser', de: 'Kuehler', icon: '\uD83D\uDD27' },
  { type: 'ring-stand' as const, en: 'Ring Stand', de: 'Stativ', icon: '\uD83D\uDDDC' },
  { type: 'wire-gauze' as const, en: 'Wire Gauze', de: 'Drahtnetz', icon: '\u25A6' },
];

const TOOL_ONLY_TYPES: ContainerType[] = [
  'bunsen-burner', 'hot-plate', 'ice-bath', 'ph-meter', 'analytical-balance',
  'thermometer', 'magnetic-stirrer', 'condenser', 'ring-stand', 'wire-gauze',
];

const CATEGORY_LABELS: Record<string, { en: string; de: string }> = {
  acid: { en: 'Acids', de: 'Saeuren' },
  base: { en: 'Bases', de: 'Basen' },
  salt: { en: 'Salts', de: 'Salze' },
  metal: { en: 'Metals', de: 'Metalle' },
  nonmetal: { en: 'Nonmetals', de: 'Nichtmetalle' },
  halogen: { en: 'Halogens', de: 'Halogene' },
  metalloid: { en: 'Metalloids', de: 'Halbmetalle' },
  indicator: { en: 'Indicators', de: 'Indikatoren' },
  solvent: { en: 'Solvents', de: 'Loesungsmittel' },
  oxidizer: { en: 'Oxidizers', de: 'Oxidationsmittel' },
  reducer: { en: 'Reducers', de: 'Reduktionsmittel' },
  organic: { en: 'Organic', de: 'Organisch' },
};

const CATEGORIES = Object.keys(CATEGORY_LABELS);

const PRESETS: Preset[] = [
  {
    id: 'acid-base-titration',
    name_en: 'Acid-Base Titration', name_de: 'Saeure-Base-Titration',
    description_en: 'Titrate HCl with NaOH using phenolphthalein indicator',
    description_de: 'HCl mit NaOH titrieren mit Phenolphthalein',
    category: 'analytical', difficulty: 'beginner',
    setup: {
      containers: [
        { type: 'flask', x: 200, y: 150, contents: [{ chemicalId: 'hcl', amount_ml: 25, concentration: 0.1 }, { chemicalId: 'phenolphthalein', amount_ml: 2 }] },
        { type: 'beaker', x: 350, y: 150, contents: [{ chemicalId: 'naoh', amount_ml: 50, concentration: 0.1 }] },
      ],
      equipment: [{ type: 'ph-meter', x: 50, y: 100 }],
    },
  },
  {
    id: 'precipitation-silver',
    name_en: 'Silver Chloride Precipitation', name_de: 'Silberchlorid-Faellung',
    description_en: 'Mix AgNO3 with NaCl to form white AgCl precipitate, then filter',
    description_de: 'AgNO3 mit NaCl mischen um weisses AgCl zu faellen, dann filtrieren',
    category: 'qualitative', difficulty: 'beginner',
    setup: {
      containers: [
        { type: 'beaker', x: 150, y: 150, contents: [{ chemicalId: 'agno3', amount_ml: 20, concentration: 0.1 }] },
        { type: 'test-tube', x: 280, y: 150, contents: [{ chemicalId: 'nacl', amount_ml: 20, concentration: 0.5 }] },
      ],
      equipment: [{ type: 'filter-funnel', x: 400, y: 80 }],
    },
  },
  {
    id: 'flame-test',
    name_en: 'Flame Test Series', name_de: 'Flammenfaerbung',
    description_en: 'Test different metal salts in the Bunsen burner flame',
    description_de: 'Verschiedene Metallsalze in der Bunsenbrennerflamme testen',
    category: 'qualitative', difficulty: 'beginner',
    setup: {
      containers: [
        { type: 'test-tube', x: 100, y: 120, contents: [{ chemicalId: 'nacl', amount_ml: 5, concentration: 0.5 }] },
        { type: 'test-tube', x: 170, y: 120, contents: [{ chemicalId: 'cuso4', amount_ml: 5, concentration: 0.5 }] },
        { type: 'test-tube', x: 240, y: 120, contents: [{ chemicalId: 'ki', amount_ml: 5, concentration: 0.5 }] },
        { type: 'test-tube', x: 310, y: 120, contents: [{ chemicalId: 'bacl2', amount_ml: 5, concentration: 0.5 }] },
      ],
      equipment: [{ type: 'bunsen-burner', x: 420, y: 140 }],
    },
  },
  {
    id: 'displacement-metals',
    name_en: 'Metal Displacement Series', name_de: 'Metallverdraengungsreihe',
    description_en: 'Test which metals displace others from solution',
    description_de: 'Testen welche Metalle andere aus der Loesung verdraengen',
    category: 'redox', difficulty: 'intermediate',
    setup: {
      containers: [
        { type: 'beaker', x: 100, y: 150, contents: [{ chemicalId: 'cuso4', amount_ml: 30, concentration: 0.5 }] },
        { type: 'beaker', x: 250, y: 150, contents: [{ chemicalId: 'cuso4', amount_ml: 30, concentration: 0.5 }] },
        { type: 'beaker', x: 400, y: 150, contents: [{ chemicalId: 'agno3', amount_ml: 30, concentration: 0.1 }] },
      ],
      equipment: [],
    },
  },
  {
    id: 'food-tests',
    name_en: 'Food Chemistry Tests', name_de: 'Lebensmittelchemie-Tests',
    description_en: 'Test for starch, reducing sugars, and proteins',
    description_de: 'Tests auf Staerke, reduzierende Zucker und Proteine',
    category: 'biochemistry', difficulty: 'beginner',
    setup: {
      containers: [
        { type: 'test-tube', x: 80, y: 120, contents: [{ chemicalId: 'starch', amount_ml: 10 }, { chemicalId: 'iodine_solution', amount_ml: 3 }] },
        { type: 'test-tube', x: 170, y: 120, contents: [{ chemicalId: 'glucose', amount_ml: 10, concentration: 0.5 }, { chemicalId: 'fehling_a', amount_ml: 3 }, { chemicalId: 'fehling_b', amount_ml: 3 }] },
        { type: 'test-tube', x: 260, y: 120, contents: [{ chemicalId: 'egg_albumin', amount_ml: 10 }, { chemicalId: 'biuret_reagent', amount_ml: 5 }] },
      ],
      equipment: [{ type: 'bunsen-burner', x: 380, y: 140 }],
    },
  },
  {
    id: 'complex-ions',
    name_en: 'Complex Ion Formation', name_de: 'Komplexionenbildung',
    description_en: 'Create colorful complex ions with transition metals',
    description_de: 'Bunte Komplexionen mit Uebergangsmetallen erzeugen',
    category: 'inorganic', difficulty: 'intermediate',
    setup: {
      containers: [
        { type: 'beaker', x: 100, y: 150, contents: [{ chemicalId: 'cuso4', amount_ml: 20, concentration: 0.5 }] },
        { type: 'beaker', x: 250, y: 150, contents: [{ chemicalId: 'fecl3', amount_ml: 20, concentration: 0.5 }] },
        { type: 'test-tube', x: 400, y: 120, contents: [{ chemicalId: 'nh3', amount_ml: 30, concentration: 2.0 }] },
        { type: 'test-tube', x: 470, y: 120, contents: [{ chemicalId: 'kscn', amount_ml: 20, concentration: 0.5 }] },
      ],
      equipment: [],
    },
  },
  {
    id: 'gas-collection',
    name_en: 'Gas Collection (CO2)', name_de: 'Gasauffangung (CO2)',
    description_en: 'React CaCO3 with HCl and collect CO2 gas, test with limewater',
    description_de: 'CaCO3 mit HCl reagieren lassen, CO2 auffangen und mit Kalkwasser pruefen',
    category: 'general', difficulty: 'intermediate',
    setup: {
      containers: [
        { type: 'flask', x: 120, y: 130, contents: [{ chemicalId: 'caco3', amount_ml: 10 }] },
        { type: 'beaker', x: 250, y: 150, contents: [{ chemicalId: 'hcl', amount_ml: 30, concentration: 1.0 }] },
        { type: 'test-tube', x: 400, y: 120, contents: [{ chemicalId: 'limewater', amount_ml: 15 }] },
      ],
      equipment: [{ type: 'gas-syringe', x: 50, y: 80 }],
    },
  },
  {
    id: 'slime-making',
    name_en: 'Make Slime!', name_de: 'Schleim herstellen!',
    description_en: 'Cross-link PVA glue with borax to make slime',
    description_de: 'PVA-Kleber mit Borax vernetzen um Schleim herzustellen',
    category: 'polymer', difficulty: 'beginner',
    setup: {
      containers: [
        { type: 'beaker', x: 150, y: 150, contents: [{ chemicalId: 'pva_glue', amount_ml: 50 }] },
        { type: 'beaker', x: 350, y: 150, contents: [{ chemicalId: 'borax', amount_ml: 20, concentration: 0.5 }] },
      ],
      equipment: [{ type: 'magnetic-stirrer', x: 250, y: 200 }],
    },
  },
  {
    id: 'electrochemistry-cell',
    name_en: 'Build a Galvanic Cell', name_de: 'Galvanische Zelle bauen',
    description_en: 'Set up a Daniell cell with zinc and copper electrodes',
    description_de: 'Eine Daniell-Zelle mit Zink- und Kupferelektroden aufbauen',
    category: 'electrochemistry', difficulty: 'advanced',
    setup: {
      containers: [
        { type: 'beaker', x: 120, y: 130, contents: [{ chemicalId: 'znso4', amount_ml: 50, concentration: 1.0 }] },
        { type: 'beaker', x: 350, y: 130, contents: [{ chemicalId: 'cuso4', amount_ml: 50, concentration: 1.0 }] },
      ],
      equipment: [{ type: 'ph-meter', x: 50, y: 60 }],
    },
  },
  {
    id: 'vitamin-c-test',
    name_en: 'Vitamin C Detection', name_de: 'Vitamin-C-Nachweis',
    description_en: 'Detect Vitamin C by decolorizing iodine solution',
    description_de: 'Vitamin C nachweisen durch Entfaerbung von Iodloesung',
    category: 'biochemistry', difficulty: 'beginner',
    setup: {
      containers: [
        { type: 'test-tube', x: 150, y: 120, contents: [{ chemicalId: 'iodine_solution', amount_ml: 10 }] },
        { type: 'test-tube', x: 300, y: 120, contents: [{ chemicalId: 'vitamin_c', amount_ml: 10, concentration: 0.5 }] },
      ],
      equipment: [],
    },
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
let uidCounter = 0;
function nextUid() { return `c-${Date.now()}-${++uidCounter}`; }

function isToolOnly(type: ContainerType): boolean {
  return TOOL_ONLY_TYPES.includes(type);
}

function equipLabel(type: ContainerType, lang: string): string {
  const eq = EQUIPMENT_TYPES.find(e => e.type === type);
  return eq ? (lang === 'de' ? eq.de : eq.en) : type;
}

function makeContainer(type: ContainerType, x: number, y: number, lang: string, contents: BenchContainer['contents'] = []): BenchContainer {
  return {
    uid: nextUid(), type, x, y, contents,
    label: equipLabel(type, lang),
    heated: false, temperature: 25, lastPh: null, reacting: null,
  };
}

// ─── Energy Diagram Sub-component ─────────────────────────────────────────────
function EnergyDiagram({ points, lang }: { points: EnergyPoint[]; lang: string }) {
  const W = 300, H = 120, padL = 35, padR = 10, padT = 15, padB = 20;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  if (!points || points.length < 2) return null;

  const energies = points.map(p => p.energy);
  const minE = Math.min(...energies, 0);
  const maxE = Math.max(...energies, 0);
  const range = Math.max(maxE - minE, 10);
  const margin = range * 0.15;

  const scaleY = (e: number) => padT + plotH - ((e - minE + margin) / (range + 2 * margin)) * plotH;
  const scaleX = (i: number) => padL + (i / (points.length - 1)) * plotW;
  const zeroY = scaleY(0);

  const pathParts = points.map((p, i) => {
    const x = scaleX(i), y = scaleY(p.energy);
    if (i === 0) return `M${x},${y}`;
    const cpX = (scaleX(i - 1) + x) / 2;
    return `C${cpX},${scaleY(points[i - 1].energy)} ${cpX},${y} ${x},${y}`;
  }).join(' ');

  const fillPath = `${pathParts} L${scaleX(points.length - 1)},${zeroY} L${scaleX(0)},${zeroY} Z`;
  const fillColor = points[points.length - 1].energy < 0 ? 'rgba(76,175,80,0.15)' : 'rgba(255,107,107,0.15)';

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      <line x1={padL} y1={zeroY} x2={W - padR} y2={zeroY} stroke="#333" strokeWidth="0.8" strokeDasharray="3,3" />
      <path d={fillPath} fill={fillColor} />
      <path d={pathParts} fill="none" stroke="#00d4ff" strokeWidth="1.5" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={scaleX(i)} cy={scaleY(p.energy)} r={3} fill="#00d4ff" />
          <text x={scaleX(i)} y={scaleY(p.energy) - 6} textAnchor="middle" fill="#888" fontSize="7">{lang === 'de' ? p.label_de : p.label_en}</text>
          <text x={scaleX(i)} y={scaleY(p.energy) + 12} textAnchor="middle" fill="#556" fontSize="6.5" fontFamily="monospace">{p.energy > 0 ? '+' : ''}{p.energy}</text>
        </g>
      ))}
      <text x={4} y={H / 2} textAnchor="middle" fill="#555" fontSize="7" transform={`rotate(-90, 8, ${H / 2})`}>Energy (kJ/mol)</text>
      <text x={W / 2} y={H - 2} textAnchor="middle" fill="#555" fontSize="7">{lang === 'de' ? 'Reaktionsfortschritt' : 'Reaction Progress'}</text>
    </svg>
  );
}

// ─── Equipment SVG Renderers ──────────────────────────────────────────────────
function EquipmentSVG({ type, fillColor, fillLevel, burnerOn }: {
  type: ContainerType; fillColor: string; fillLevel: number; burnerOn?: boolean;
}) {
  const uid = useMemo(() => Math.random().toString(36).slice(2, 8), []);
  const glassGrad = `glass-${uid}`;
  const liqGrad = `liq-${uid}`;

  const glassDefs = (
    <defs>
      <linearGradient id={glassGrad} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#c8d8f0" stopOpacity="0.15" />
        <stop offset="30%" stopColor="#e0ecff" stopOpacity="0.08" />
        <stop offset="70%" stopColor="#e0ecff" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#c8d8f0" stopOpacity="0.15" />
      </linearGradient>
      <linearGradient id={liqGrad} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={fillColor} stopOpacity="0.6" />
        <stop offset="100%" stopColor={fillColor} stopOpacity="0.85" />
      </linearGradient>
    </defs>
  );

  switch (type) {
    case 'beaker':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        {fillLevel > 0 && <rect x="12" y={88 - fillLevel * 72} width="56" height={fillLevel * 72} rx="1" fill={`url(#${liqGrad})`} />}
        <path d="M10 15 L10 88 Q10 92 14 92 L66 92 Q70 92 70 88 L70 15" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
        <path d="M10 15 L5 12 L5 8 L10 11" fill="none" stroke="#667" strokeWidth="1" />
        {[25,40,55,70].map(y => <line key={y} x1="62" y1={y} x2="66" y2={y} stroke="#445" strokeWidth="0.5" />)}
      </svg>;

    case 'flask':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        {fillLevel > 0 && <path d={`M${14 + (1 - fillLevel) * 17} ${90 - fillLevel * 50} L${66 - (1 - fillLevel) * 17} ${90 - fillLevel * 50} L66 90 Q66 94 62 94 L18 94 Q14 94 14 90 Z`} fill={`url(#${liqGrad})`} />}
        <path d="M32 8 L32 38 L14 90 Q14 94 18 94 L62 94 Q66 94 66 90 L48 38 L48 8" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
        <ellipse cx="40" cy="8" rx="9" ry="3" fill="none" stroke="#667" strokeWidth="1" />
      </svg>;

    case 'test-tube':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        {fillLevel > 0 && <path d={`M28 ${88 - fillLevel * 68} L52 ${88 - fillLevel * 68} L52 75 Q52 92 40 92 Q28 92 28 75 Z`} fill={`url(#${liqGrad})`} />}
        <path d="M28 12 L28 75 Q28 92 40 92 Q52 92 52 75 L52 12" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
        <ellipse cx="40" cy="12" rx="13" ry="3" fill="none" stroke="#667" strokeWidth="1" />
      </svg>;

    case 'round-flask':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        {fillLevel > 0 && <ellipse cx="40" cy="68" rx={fillLevel * 26} ry={fillLevel * 26} fill={`url(#${liqGrad})`} />}
        <circle cx="40" cy="68" r="28" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
        <rect x="35" y="8" width="10" height="42" rx="5" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1" />
        <ellipse cx="40" cy="8" rx="6" ry="2.5" fill="none" stroke="#667" strokeWidth="1" />
      </svg>;

    case 'graduated':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        {fillLevel > 0 && <rect x="26" y={90 - fillLevel * 74} width="28" height={fillLevel * 74} rx="1" fill={`url(#${liqGrad})`} />}
        <rect x="24" y="14" width="32" height="78" rx="2" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
        <rect x="20" y="92" width="40" height="6" rx="2" fill="none" stroke="#556" strokeWidth="1" />
        {[24,34,44,54,64,74,84].map(y => <line key={y} x1="48" y1={y} x2="53" y2={y} stroke="#445" strokeWidth="0.5" />)}
      </svg>;

    case 'volumetric-flask':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <circle cx="40" cy="75" r="22" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
        {fillLevel > 0 && <ellipse cx="40" cy="80" rx={fillLevel * 18} ry={fillLevel * 16} fill={fillColor} opacity="0.6" />}
        <rect x="36" y="12" width="8" height="42" rx="3" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="0.8" />
        <line x1="33" y1="35" x2="47" y2="35" stroke="#ff6644" strokeWidth="0.8" />
        <path d="M35 10 L45 10 L43 6 L37 6 Z" fill="#aaa" fillOpacity="0.3" stroke="#667" strokeWidth="0.6" />
      </svg>;

    case 'crucible':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <path d="M18 40 L15 85 Q15 92 40 92 Q65 92 65 85 L62 40" fill="#887766" fillOpacity="0.35" stroke="#998877" strokeWidth="1.5" />
        <ellipse cx="40" cy="40" rx="22" ry="8" fill="none" stroke="#998877" strokeWidth="1.2" />
        {fillLevel > 0 && <ellipse cx="40" cy="72" rx={16 * fillLevel} ry={5 * fillLevel} fill={fillColor} opacity="0.7" />}
      </svg>;

    case 'petri-dish':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <ellipse cx="40" cy="72" rx="32" ry="10" fill="#e0ecff" fillOpacity="0.06" stroke="#667" strokeWidth="1" />
        <path d="M8 68 Q8 80 40 82 Q72 80 72 68" fill="#e0ecff" fillOpacity="0.04" stroke="#667" strokeWidth="0.8" />
        {fillLevel > 0 && <ellipse cx="40" cy="72" rx={28 * fillLevel} ry={7 * fillLevel} fill={fillColor} opacity="0.5" />}
        <ellipse cx="41" cy="62" rx="33" ry="10" fill="none" stroke="#778" strokeWidth="0.8" strokeDasharray="2,2" />
      </svg>;

    case 'evaporating':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        {fillLevel > 0 && <ellipse cx="40" cy="72" rx={30 * fillLevel} ry={8 * fillLevel} fill={fillColor} opacity="0.7" />}
        <path d="M8 65 Q8 85 40 85 Q72 85 72 65" fill="#e8e0d8" fillOpacity="0.15" stroke="#998" strokeWidth="1.2" />
        <ellipse cx="40" cy="65" rx="32" ry="10" fill="none" stroke="#998" strokeWidth="1" />
      </svg>;

    case 'watch-glass':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        {fillLevel > 0 && <ellipse cx="40" cy="60" rx={20 * fillLevel} ry={5 * fillLevel} fill={fillColor} opacity="0.7" />}
        <path d="M10 62 Q40 50 70 62" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
      </svg>;

    case 'filter-funnel':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <rect x="38" y="10" width="4" height="85" fill="#777" />
        <rect x="20" y="92" width="40" height="5" rx="1" fill="#666" />
        <ellipse cx="40" cy="40" rx="22" ry="4" fill="none" stroke="#888" strokeWidth="1.5" />
        <path d="M18 42 L35 85 L45 85 L62 42" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1" />
        <path d="M22 45 L35 78 L45 78 L58 45" fill="#ddd" fillOpacity="0.2" stroke="#aaa" strokeWidth="0.5" />
        {fillLevel > 0 && <path d="M25 50 L35 72 L45 72 L55 50" fill={fillColor} opacity="0.6" />}
      </svg>;

    case 'separating-funnel':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <rect x="38" y="5" width="4" height="50" fill="#777" />
        <rect x="32" y="22" width="16" height="4" rx="1" fill="#888" />
        <path d="M25 30 Q20 55 25 75 Q30 85 40 88 Q50 85 55 75 Q60 55 55 30" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
        {fillLevel > 0 && <path d={`M28 ${85 - fillLevel * 45} Q30 85 40 88 Q50 85 52 ${85 - fillLevel * 45}`} fill={fillColor} opacity="0.6" />}
        <rect x="37" y="88" width="6" height="10" rx="1" fill="#667" stroke="#556" strokeWidth="0.8" />
        <rect x="33" y="92" width="14" height="3" rx="1" fill="#888" />
      </svg>;

    case 'distillation-flask':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <circle cx="28" cy="70" r="22" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1.2" />
        {fillLevel > 0 && <ellipse cx="28" cy="75" rx={fillLevel * 18} ry={fillLevel * 16} fill={fillColor} opacity="0.6" />}
        <rect x="24" y="30" width="8" height="20" rx="3" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="0.8" />
        <line x1="32" y1="38" x2="65" y2="25" stroke="#667" strokeWidth="2" />
        <line x1="65" y1="25" x2="70" y2="25" stroke="#667" strokeWidth="2" />
        <path d="M65 22 L65 35 Q65 40 70 40 L75 40 Q78 40 78 35 L78 22" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="0.8" />
      </svg>;

    case 'mortar-pestle':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <path d="M10 55 Q10 90 40 92 Q70 90 70 55" fill="#998877" fillOpacity="0.3" stroke="#887766" strokeWidth="1.5" />
        <ellipse cx="40" cy="55" rx="30" ry="10" fill="none" stroke="#887766" strokeWidth="1.2" />
        {fillLevel > 0 && <ellipse cx="40" cy="72" rx={22 * fillLevel} ry={6 * fillLevel} fill={fillColor} opacity="0.6" />}
        <line x1="55" y1="20" x2="35" y2="65" stroke="#aaa" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="57" cy="18" rx="6" ry="4" fill="#bbb" stroke="#999" strokeWidth="0.8" />
      </svg>;

    case 'gas-syringe':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <rect x="10" y="40" width="55" height="20" rx="3" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1" />
        <rect x="65" y="44" width="10" height="12" rx="1" fill="#888" stroke="#777" strokeWidth="0.8" />
        {[15,22,29,36,43,50,57].map(x => <line key={x} x1={x} y1="40" x2={x} y2="43" stroke="#556" strokeWidth="0.4" />)}
        <rect x="4" y="46" width="8" height="8" rx="2" fill="#888" stroke="#777" strokeWidth="0.6" />
      </svg>;

    case 'gas-collection-trough':
      return <svg width="80" height="110" viewBox="0 0 80 110">{glassDefs}
        <rect x="5" y="60" width="70" height="30" rx="3" fill="#1a2a3a" stroke="#3a5a7a" strokeWidth="1" />
        <rect x="7" y="65" width="66" height="23" rx="2" fill="#2244aa" fillOpacity="0.25" />
        <path d="M45 20 L45 70 Q45 78 52 78 Q59 78 59 70 L59 20" fill={`url(#${glassGrad})`} stroke="#667" strokeWidth="1" />
        <path d="M45 20 L59 20" stroke="#667" strokeWidth="1" />
        <rect x="46" y="30" width="12" height="30" fill="#aaddff" fillOpacity="0.15" />
      </svg>;

    case 'bunsen-burner':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="15" y="95" width="50" height="8" rx="2" fill="#888" stroke="#666" strokeWidth="0.8" />
        <rect x="20" y="88" width="40" height="8" rx="1" fill="#999" stroke="#777" strokeWidth="0.8" />
        <rect x="35" y="30" width="10" height="60" rx="2" fill="#aaa" stroke="#888" strokeWidth="0.8" />
        <rect x="32" y="70" width="16" height="6" rx="1" fill="#777" stroke="#555" strokeWidth="0.6" />
        <circle cx="34" cy="73" r="1.2" fill="#555" />
        <circle cx="46" cy="73" r="1.2" fill="#555" />
        {burnerOn && <>
          <defs>
            <linearGradient id={`fo-${uid}`} x1="0.5" y1="1" x2="0.5" y2="0">
              <stop offset="0%" stopColor="#ff6600" />
              <stop offset="60%" stopColor="#ff9900" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3399ff" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id={`fi-${uid}`} x1="0.5" y1="1" x2="0.5" y2="0">
              <stop offset="0%" stopColor="#3399ff" />
              <stop offset="80%" stopColor="#66ccff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#99ddff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="burner-flame" d="M40 28 Q30 10 33 4 Q38 -4 40 2 Q42 -4 47 4 Q50 10 40 28 Z" fill={`url(#fo-${uid})`} opacity="0.85" />
          <path className="burner-flame burner-flame-inner" d="M40 28 Q35 18 37 12 Q39 8 40 10 Q41 8 43 12 Q45 18 40 28 Z" fill={`url(#fi-${uid})`} opacity="0.9" />
        </>}
      </svg>;

    case 'hot-plate': {
      const on = burnerOn;
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="5" y="70" width="70" height="25" rx="4" fill="#444" stroke="#555" strokeWidth="1" />
        <rect x="10" y="75" width="60" height="15" rx="2" fill="#333" />
        <path d="M15 82 Q25 78 35 82 Q45 86 55 82 Q65 78 65 82" fill="none" stroke={on ? '#ff4422' : '#555'} strokeWidth="1.5" className={on ? 'hot-plate-glow' : ''} />
        <path d="M15 86 Q25 82 35 86 Q45 90 55 86 Q65 82 65 86" fill="none" stroke={on ? '#ff3311' : '#444'} strokeWidth="1.2" className={on ? 'hot-plate-glow' : ''} />
        <circle cx="65" cy="68" r="4" fill="#222" stroke="#555" strokeWidth="0.8" />
        {on && <circle cx="12" cy="68" r="2" fill="#ff4422" opacity="0.9" />}
      </svg>;
    }

    case 'ice-bath':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <ellipse cx="40" cy="88" rx="34" ry="8" fill="#1a2a3a" stroke="#3a5a7a" strokeWidth="1" />
        <path d="M6 60 Q6 90 40 90 Q74 90 74 60" fill="#1a2a3a" stroke="#3a5a7a" strokeWidth="1.2" />
        <ellipse cx="40" cy="60" rx="34" ry="10" fill="none" stroke="#3a5a7a" strokeWidth="1" />
        <path d="M10 62 Q10 85 40 85 Q70 85 70 62" fill="#2244aa" fillOpacity="0.25" />
        <rect className="ice-cubes" x="18" y="65" width="10" height="8" rx="1.5" fill="#aaccff" fillOpacity="0.5" stroke="#88aadd" strokeWidth="0.5" />
        <rect className="ice-cubes" x="35" y="62" width="10" height="8" rx="1.5" fill="#bbddff" fillOpacity="0.45" stroke="#88aadd" strokeWidth="0.5" style={{ animationDelay: '0.5s' }} />
        <rect className="ice-cubes" x="52" y="66" width="10" height="7" rx="1.5" fill="#aaccff" fillOpacity="0.5" stroke="#88aadd" strokeWidth="0.5" style={{ animationDelay: '1s' }} />
      </svg>;

    case 'ph-meter':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="18" y="10" width="44" height="50" rx="4" fill="#222" stroke="#444" strokeWidth="1" />
        <rect x="23" y="15" width="34" height="22" rx="2" fill="#0a1a0a" stroke="#335533" strokeWidth="0.8" />
        <text x="40" y="32" textAnchor="middle" fill="#33ff66" fontSize="12" fontFamily="monospace" fontWeight="bold">--.-</text>
        <text x="40" y="24" textAnchor="middle" fill="#33ff66" fontSize="6" fontFamily="monospace" opacity="0.7">pH</text>
        <circle cx="28" cy="48" r="3" fill="#333" stroke="#555" strokeWidth="0.5" />
        <circle cx="40" cy="48" r="3" fill="#333" stroke="#555" strokeWidth="0.5" />
        <circle cx="52" cy="48" r="3" fill="#333" stroke="#555" strokeWidth="0.5" />
        <path d="M40 60 Q40 70 35 80 Q30 90 32 100" fill="none" stroke="#555" strokeWidth="1.5" />
        <ellipse cx="32" cy="102" rx="3" ry="5" fill="#667" stroke="#555" strokeWidth="0.8" />
      </svg>;

    case 'analytical-balance':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="8" y="80" width="64" height="15" rx="3" fill="#333" stroke="#555" strokeWidth="1" />
        <rect x="15" y="70" width="50" height="12" rx="2" fill="#555" stroke="#666" strokeWidth="0.8" />
        <rect x="20" y="60" width="40" height="12" rx="1" fill="#888" stroke="#777" strokeWidth="0.5" />
        <rect x="20" y="83" width="40" height="9" rx="1" fill="#0a1a0a" stroke="#335533" strokeWidth="0.5" />
        <text x="40" y="90" textAnchor="middle" fill="#335533" fontSize="7" fontFamily="monospace">0.00g</text>
        <path d="M14 40 L14 70 M66 40 L66 70" stroke="#667" strokeWidth="0.8" strokeOpacity="0.5" />
        <path d="M14 40 L66 40" stroke="#667" strokeWidth="0.8" strokeOpacity="0.5" />
      </svg>;

    case 'thermometer':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="37" y="8" width="6" height="80" rx="3" fill="#e8e0d8" fillOpacity="0.2" stroke="#667" strokeWidth="0.8" />
        <circle cx="40" cy="90" r="6" fill="#cc2222" stroke="#aa1111" strokeWidth="0.8" />
        <rect x="38.5" y="50" width="3" height="36" rx="1.5" fill="#cc2222" />
        {[20,30,40,50,60,70].map(y => <g key={y}><line x1="43" y1={y} x2="47" y2={y} stroke="#556" strokeWidth="0.5" /></g>)}
        <rect x="4" y="0" width="30" height="14" rx="3" fill="#111" stroke="#333" strokeWidth="0.6" />
        <text x="19" y="10" textAnchor="middle" fill="#555" fontSize="8" fontFamily="monospace" fontWeight="bold">25°</text>
      </svg>;

    case 'magnetic-stirrer':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="5" y="70" width="70" height="25" rx="4" fill="#444" stroke="#555" strokeWidth="1" />
        <rect x="10" y="75" width="60" height="15" rx="2" fill="#353535" />
        <ellipse cx="40" cy="70" rx="25" ry="6" fill="#3a3a3a" stroke="#555" strokeWidth="0.8" />
        <line x1="28" y1="70" x2="52" y2="70" stroke="#888" strokeWidth="2.5" strokeLinecap="round" className="stir-bar" style={{ transformOrigin: '40px 70px' }} />
        <circle cx="62" cy="68" r="3.5" fill="#222" stroke="#555" strokeWidth="0.6" />
        <circle cx="12" cy="68" r="1.5" fill="#44cc44" opacity="0.8" />
      </svg>;

    case 'condenser':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="28" y="8" width="24" height="85" rx="4" fill="#e0ecff" fillOpacity="0.08" stroke="#667" strokeWidth="1" />
        <rect x="35" y="5" width="10" height="95" rx="3" fill="#e0ecff" fillOpacity="0.06" stroke="#778" strokeWidth="0.8" />
        <path d="M30 20 Q25 25 30 30 Q25 35 30 40 Q25 45 30 50 Q25 55 30 60 Q25 65 30 70 Q25 75 30 80" fill="none" stroke="#4488cc" strokeWidth="1" strokeOpacity="0.6" />
        <path d="M50 20 Q55 25 50 30 Q55 35 50 40 Q55 45 50 50 Q55 55 50 60 Q55 65 50 70 Q55 75 50 80" fill="none" stroke="#4488cc" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="28" y1="25" x2="18" y2="20" stroke="#4488cc" strokeWidth="1.2" />
        <line x1="52" y1="75" x2="62" y2="80" stroke="#4488cc" strokeWidth="1.2" />
      </svg>;

    case 'ring-stand':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="10" y="95" width="60" height="5" rx="1" fill="#666" stroke="#555" strokeWidth="0.8" />
        <rect x="38" y="10" width="4" height="87" fill="#888" stroke="#777" strokeWidth="0.5" />
        <ellipse cx="40" cy="35" rx="20" ry="4" fill="none" stroke="#999" strokeWidth="1.5" />
        <ellipse cx="40" cy="60" rx="18" ry="3.5" fill="none" stroke="#888" strokeWidth="1.2" />
      </svg>;

    case 'wire-gauze':
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="10" y="50" width="60" height="3" rx="0.5" fill="#888" stroke="#777" strokeWidth="0.5" />
        {[52,55,58,61,64,67,70].map(y => <line key={`h${y}`} x1="10" y1={y} x2="70" y2={y} stroke="#666" strokeWidth="0.3" />)}
        {[15,25,35,45,55,65].map(x => <line key={`v${x}`} x1={x} y1="50" x2={x} y2="70" stroke="#666" strokeWidth="0.3" />)}
        <rect x="10" y="50" width="60" height="20" rx="1" fill="none" stroke="#888" strokeWidth="1" />
        <circle cx="40" cy="60" r="10" fill="#555" fillOpacity="0.3" stroke="#777" strokeWidth="0.5" />
      </svg>;

    default:
      return <svg width="80" height="110" viewBox="0 0 80 110">
        <rect x="15" y="25" width="50" height="65" rx="4" fill="#222" stroke="#555" strokeWidth="1" />
        <text x="40" y="62" textAnchor="middle" fill="#667" fontSize="10">{type}</text>
      </svg>;
  }
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Lab() {
  const { lang } = useLang();

  // Core state
  const [chemicals, setChemicals] = useState<Chemical[]>([]);
  const [sidebarTab, setSidebarTab] = useState<'chemicals' | 'equipment'>('chemicals');
  const [searchQuery, setSearchQuery] = useState('');
  const [containers, setContainers] = useState<BenchContainer[]>([]);
  const [selectedContainer, setSelectedContainer] = useState<string | null>(null);
  const [reactionResults, setReactionResults] = useState<ReactionResult[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [burnerActive, setBurnerActive] = useState<Record<string, boolean>>({});
  const [pourOpen, setPourOpen] = useState(false);

  // Lab Notebook
  const [logEntries, setLogEntries] = useState<LogEntry[]>([]);
  const [notebookOpen, setNotebookOpen] = useState(true);
  const [copiedToast, setCopiedToast] = useState(false);

  // Workspaces
  const [workspaces, setWorkspaces] = useState<LabWorkspace[]>(() => {
    try {
      const saved = localStorage.getItem('lab-workspaces');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map((w: LabWorkspace) => ({
          ...w,
          logEntries: (w.logEntries || []).map((e: LogEntry) => ({ ...e, time: new Date(e.time) })),
        }));
      }
    } catch { /* ignore */ }
    return [{ id: 'lab-1', name: 'Lab 1', containers: [], reactionResults: [], logEntries: [] }];
  });
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>(() => {
    try { return localStorage.getItem('lab-active-workspace') || 'lab-1'; }
    catch { return 'lab-1'; }
  });
  const [renamingTabId, setRenamingTabId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [presetsOpen, setPresetsOpen] = useState(false);

  const benchRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ uid: string; offsetX: number; offsetY: number } | null>(null);
  const pendingReactRef = useRef<string | null>(null);
  const containersRef = useRef(containers);
  containersRef.current = containers;
  const reactingRef = useRef(false);

  // ─── Initialization ───────────────────────────────────────────────────
  const initializedRef = useRef(false);
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const active = workspaces.find(w => w.id === activeWorkspaceId);
    if (active && (active.containers.length > 0 || active.logEntries.length > 0)) {
      setContainers(active.containers);
      setReactionResults(active.reactionResults);
      setLogEntries(active.logEntries);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Save to localStorage (debounced)
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      const updated = workspaces.map(w =>
        w.id === activeWorkspaceId ? { ...w, containers, reactionResults, logEntries } : w
      );
      try {
        localStorage.setItem('lab-workspaces', JSON.stringify(updated));
        localStorage.setItem('lab-active-workspace', activeWorkspaceId);
      } catch { /* ignore */ }
    }, 500);
    return () => { if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current); };
  }, [workspaces, containers, reactionResults, logEntries, activeWorkspaceId]);

  // Fetch chemicals
  useEffect(() => {
    api.get('/lab/chemicals').then(r => setChemicals(r.data)).catch(() => {});
  }, []);

  // Auto-react when chemicals are combined
  useEffect(() => {
    const uid = pendingReactRef.current;
    if (!uid || reactingRef.current) return;
    pendingReactRef.current = null;
    const container = containers.find(c => c.uid === uid);
    if (!container || container.contents.length < 2) return;
    const uniqueChems = new Set(container.contents.map(cc => cc.chemicalId));
    if (uniqueChems.size < 2) return;
    performReaction(uid);
  }, [containers]); // eslint-disable-line react-hooks/exhaustive-deps

  // ─── Logging ──────────────────────────────────────────────────────────
  const addLog = useCallback((message: string, isReaction = false) => {
    setLogEntries(prev => [{ time: new Date(), message, isReaction }, ...prev]);
  }, []);

  // ─── Workspace management ─────────────────────────────────────────────
  function switchWorkspace(newId: string) {
    if (newId === activeWorkspaceId) return;
    setWorkspaces(prev => prev.map(w =>
      w.id === activeWorkspaceId ? { ...w, containers, reactionResults, logEntries } : w
    ));
    const target = workspaces.find(w => w.id === newId);
    if (target) {
      setContainers(target.containers);
      setReactionResults(target.reactionResults);
      setLogEntries(target.logEntries);
      setSelectedContainer(null);
      setPourOpen(false);
      setBurnerActive({});
    }
    setActiveWorkspaceId(newId);
  }

  function addWorkspace() {
    if (workspaces.length >= 5) return;
    const newId = `lab-${Date.now()}`;
    setWorkspaces(prev => [
      ...prev.map(w => w.id === activeWorkspaceId ? { ...w, containers, reactionResults, logEntries } : w),
      { id: newId, name: `Lab ${workspaces.length + 1}`, containers: [], reactionResults: [], logEntries: [] },
    ]);
    setContainers([]); setReactionResults([]); setLogEntries([]);
    setSelectedContainer(null); setPourOpen(false); setBurnerActive({});
    setActiveWorkspaceId(newId);
  }

  function removeWorkspace(id: string) {
    if (workspaces.length <= 1) return;
    const remaining = workspaces.filter(w => w.id !== id);
    setWorkspaces(remaining);
    if (activeWorkspaceId === id) {
      const next = remaining[0];
      setContainers(next.containers); setReactionResults(next.reactionResults); setLogEntries(next.logEntries);
      setSelectedContainer(null); setBurnerActive({});
      setActiveWorkspaceId(next.id);
    }
  }

  function renameWorkspace(id: string, newName: string) {
    setWorkspaces(prev => prev.map(w => w.id === id ? { ...w, name: newName || w.name } : w));
    setRenamingTabId(null);
  }

  // ─── Filtered chemicals list ──────────────────────────────────────────
  const filteredChemicals = useMemo(() => {
    const q = searchQuery.toLowerCase();
    if (!q) return chemicals;
    return chemicals.filter(c =>
      c.name.toLowerCase().includes(q) || c.name_de.toLowerCase().includes(q) ||
      c.formula.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
    );
  }, [chemicals, searchQuery]);

  // ─── Derived state ────────────────────────────────────────────────────
  const selectedInfo = containers.find(c => c.uid === selectedContainer) || null;
  const hasBurnerOnBench = containers.some(c =>
    (c.type === 'bunsen-burner' || c.type === 'hot-plate') && burnerActive[c.uid]
  );
  const hasFilterFunnel = containers.some(c => c.type === 'filter-funnel');
  const pourTargets = containers.filter(c => c.uid !== selectedContainer && !isToolOnly(c.type));

  // ─── Container helpers ────────────────────────────────────────────────
  function getContainerColor(container: BenchContainer): string {
    if (container.contents.length === 0) return 'transparent';
    const lastContent = container.contents[container.contents.length - 1];
    if (lastContent?.productColor) return lastContent.productColor;
    const last = chemicals.find(c => c.id === lastContent?.chemicalId);
    return last?.color || '#4488cc';
  }

  function getContentsLabel(container: BenchContainer): string {
    return container.contents
      .map(cc => {
        if (cc.productName) return `${cc.chemicalId} (${cc.amount_ml}mL)`;
        const ch = chemicals.find(c => c.id === cc.chemicalId);
        return ch ? `${ch.formula} (${cc.amount_ml}mL)` : '';
      })
      .filter(Boolean).join(' + ');
  }

  function getContainerHazards(container: BenchContainer): string[] {
    const hazards = new Set<string>();
    for (const cc of container.contents) {
      const chem = chemicals.find(c => c.id === cc.chemicalId);
      if (chem) for (const h of chem.hazard) hazards.add(h);
    }
    return Array.from(hazards);
  }

  // ─── Amount controls ──────────────────────────────────────────────────
  function adjustAmount(containerUid: string, chemicalId: string, delta: number) {
    setContainers(prev => prev.map(c => {
      if (c.uid !== containerUid) return c;
      return { ...c, contents: c.contents.map(cc =>
        cc.chemicalId === chemicalId ? { ...cc, amount_ml: Math.max(1, cc.amount_ml + delta) } : cc
      )};
    }));
    const chem = chemicals.find(c => c.id === chemicalId);
    const cont = containers.find(c => c.uid === containerUid);
    if (chem && cont) addLog(`Adjusted ${chem.formula} ${delta > 0 ? '+' : ''}${delta}mL in ${cont.label}`);
  }

  function setExactAmount(containerUid: string, chemicalId: string, amount: number) {
    const val = Math.max(1, isNaN(amount) ? 1 : amount);
    setContainers(prev => prev.map(c => {
      if (c.uid !== containerUid) return c;
      return { ...c, contents: c.contents.map(cc =>
        cc.chemicalId === chemicalId ? { ...cc, amount_ml: val } : cc
      )};
    }));
  }

  // ─── Pour between containers ──────────────────────────────────────────
  function pourInto(sourceUid: string, destUid: string) {
    const source = containers.find(c => c.uid === sourceUid);
    const dest = containers.find(c => c.uid === destUid);
    if (!source || !dest || source.contents.length === 0) return;

    setContainers(prev => prev.map(c => {
      if (c.uid === sourceUid) return { ...c, contents: [] };
      if (c.uid === destUid) {
        const newContents = [...c.contents];
        for (const sc of source.contents) {
          const existing = newContents.find(cc => cc.chemicalId === sc.chemicalId);
          if (existing) existing.amount_ml += sc.amount_ml;
          else newContents.push({ ...sc });
        }
        return { ...c, contents: newContents };
      }
      return c;
    }));
    addLog(`Poured contents of ${source.label} into ${dest.label}`);
    setPourOpen(false);
    // Auto-react after pouring
    const combinedChemIds = new Set([...dest.contents, ...source.contents].map(cc => cc.chemicalId));
    if (combinedChemIds.size >= 2) {
      pendingReactRef.current = destUid;
    }
  }

  // ─── Add chemical to container ────────────────────────────────────────
  function addChemicalToContainer(containerUid: string, chemId: string) {
    const chem = chemicals.find(c => c.id === chemId);
    if (!chem) return;
    const container = containers.find(c => c.uid === containerUid);
    setContainers(prev => prev.map(c => {
      if (c.uid !== containerUid) return c;
      const existing = c.contents.find(cc => cc.chemicalId === chemId);
      if (existing) {
        return { ...c, contents: c.contents.map(cc =>
          cc.chemicalId === chemId ? { ...cc, amount_ml: cc.amount_ml + 10 } : cc
        )};
      }
      return { ...c, contents: [...c.contents, { chemicalId: chemId, amount_ml: 10, concentration: chem.default_concentration }] };
    }));
    if (container) addLog(`Added 10mL ${chem.formula} to ${container.label}`);
    // Auto-react: if adding a NEW chemical to a container that already has chemicals
    if (container) {
      const existingIds = container.contents.map(cc => cc.chemicalId);
      if (!existingIds.includes(chemId) && existingIds.length >= 1) {
        pendingReactRef.current = containerUid;
      }
    }
  }

  // ─── Hit test ─────────────────────────────────────────────────────────
  function findContainerAt(x: number, y: number): string | null {
    for (const c of containers) {
      if (x >= c.x && x <= c.x + 80 && y >= c.y && y <= c.y + 110) return c.uid;
    }
    return null;
  }

  // ─── Drag from sidebar ────────────────────────────────────────────────
  function onDragStartChemical(e: React.DragEvent, chemId: string) {
    e.dataTransfer.setData('type', 'chemical');
    e.dataTransfer.setData('chemId', chemId);
  }

  function onDragStartEquipment(e: React.DragEvent, equipType: string) {
    e.dataTransfer.setData('type', 'equipment');
    e.dataTransfer.setData('equipType', equipType);
  }

  function onBenchDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const rect = benchRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - 40;
    const y = e.clientY - rect.top - 50;
    const dragType = e.dataTransfer.getData('type');

    if (dragType === 'equipment') {
      const equipType = e.dataTransfer.getData('equipType') as ContainerType;
      const nc = makeContainer(
        equipType,
        Math.max(0, Math.min(x, rect.width - 80)),
        Math.max(0, Math.min(y, rect.height - 120)),
        lang,
      );
      setContainers(prev => [...prev, nc]);
      setSelectedContainer(nc.uid);
      addLog(`Placed ${nc.label} on bench`);
    } else if (dragType === 'chemical') {
      const chemId = e.dataTransfer.getData('chemId');
      const target = findContainerAt(x + 40, y + 50);
      if (target && !isToolOnly(containers.find(c => c.uid === target)!.type)) {
        addChemicalToContainer(target, chemId);
      } else {
        const chem = chemicals.find(c => c.id === chemId);
        const nc = makeContainer('beaker',
          Math.max(0, Math.min(x, rect.width - 80)),
          Math.max(0, Math.min(y, rect.height - 120)),
          lang,
          [{ chemicalId: chemId, amount_ml: 50, concentration: chem?.default_concentration || null }],
        );
        setContainers(prev => [...prev, nc]);
        setSelectedContainer(nc.uid);
        if (chem) addLog(`Added 50mL ${chem.formula} to new ${nc.label}`);
      }
    }
  }

  // ─── Drag containers on bench ─────────────────────────────────────────
  function onContainerMouseDown(e: React.MouseEvent, uid: string) {
    e.stopPropagation();
    setSelectedContainer(uid);
    setPourOpen(false);
    const container = containers.find(c => c.uid === uid);
    if (!container) return;
    const rect = benchRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = {
      uid,
      offsetX: e.clientX - rect.left - container.x,
      offsetY: e.clientY - rect.top - container.y,
    };

    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current || !rect) return;
      const newX = Math.max(0, Math.min(ev.clientX - rect.left - dragRef.current.offsetX, rect.width - 80));
      const newY = Math.max(0, Math.min(ev.clientY - rect.top - dragRef.current.offsetY, rect.height - 120));
      setContainers(prev => prev.map(c =>
        c.uid === dragRef.current!.uid ? { ...c, x: newX, y: newY } : c
      ));
    };

    const onUp = () => {
      const dragUid = dragRef.current?.uid;
      dragRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      // Auto-heat: check if dropped near an active burner/hot-plate
      if (dragUid) {
        const cur = containersRef.current;
        const dragged = cur.find(c => c.uid === dragUid);
        if (dragged && !isToolOnly(dragged.type) && !dragged.heated) {
          const nearHeat = cur.find(c =>
            c.uid !== dragUid &&
            (c.type === 'bunsen-burner' || c.type === 'hot-plate') &&
            burnerActive[c.uid] &&
            Math.abs(c.x - dragged.x) < 80 && Math.abs(c.y - dragged.y) < 80
          );
          if (nearHeat) {
            setContainers(prev => prev.map(c =>
              c.uid === dragUid ? { ...c, heated: true, temperature: Math.min(100, c.temperature + 20) } : c
            ));
            const heatName = nearHeat.type === 'hot-plate'
              ? (lang === 'de' ? 'Heizplatte' : 'hot plate')
              : (lang === 'de' ? 'Bunsenbrenner' : 'Bunsen burner');
            addLog(`${dragged.label} ${lang === 'de' ? 'erhitzt durch' : 'heated by'} ${heatName}`);
            // Re-react with heat if container has 2+ chemicals
            if (dragged.contents.length >= 2) {
              pendingReactRef.current = dragUid;
            }
          }
        }
      }
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  // ─── Bunsen burner / hot plate toggle ─────────────────────────────────
  function toggleBurner(uid: string) {
    const isNowOn = !burnerActive[uid];
    setBurnerActive(prev => ({ ...prev, [uid]: isNowOn }));
    const burner = containers.find(c => c.uid === uid);
    const name = burner?.type === 'hot-plate' ? (lang === 'de' ? 'Heizplatte' : 'Hot plate') : (lang === 'de' ? 'Bunsenbrenner' : 'Bunsen burner');
    addLog(`${name} ${isNowOn ? (lang === 'de' ? 'eingeschaltet' : 'turned ON') : (lang === 'de' ? 'ausgeschaltet' : 'turned OFF')}`);
  }

  // ─── Heat selected container ──────────────────────────────────────────
  function handleHeat() {
    if (!selectedContainer || !hasBurnerOnBench) return;
    const container = containers.find(c => c.uid === selectedContainer);
    if (!container || isToolOnly(container.type)) return;
    setContainers(prev => prev.map(c =>
      c.uid === selectedContainer
        ? { ...c, heated: true, temperature: Math.min(100, c.temperature + 20) }
        : c
    ));
    addLog(`Heated ${container.label} to ${Math.min(100, container.temperature + 20)}°C`);
  }

  // ─── Filter ───────────────────────────────────────────────────────────
  function handleFilter() {
    if (!selectedContainer) return;
    const container = containers.find(c => c.uid === selectedContainer);
    if (!container || isToolOnly(container.type) || !hasFilterFunnel) return;
    const hasPrecipitate = reactionResults.some(r => r.precipitate !== null);
    if (!hasPrecipitate) {
      addLog(`No precipitate to filter in ${container.label}`);
      return;
    }
    const precipResult = reactionResults.find(r => r.precipitate !== null);
    const precipName = precipResult?.precipitate?.name || 'precipitate';
    addLog(`Filtered ${container.label} through filter funnel - ${precipName} caught in filter paper`);
  }

  // ─── Perform Reaction (shared by auto-react and manual Mix) ───────────
  async function performReaction(containerUid: string) {
    const container = containersRef.current.find(c => c.uid === containerUid);
    if (!container || container.contents.length < 2 || reactingRef.current) return;
    reactingRef.current = true;

    try {
      const payload = container.contents.map(cc => ({
        id: cc.chemicalId, amount_ml: cc.amount_ml, concentration: cc.concentration,
      }));
      const reactantIds = container.contents.map(cc => cc.chemicalId);
      const { data } = await api.post('/lab/react', { chemicals: payload, heated: container.heated });

      const resultId = Date.now().toString();
      data._reactantIds = reactantIds;
      data._heated = container.heated;
      data._mechanism = null;
      data._mechanismOpen = false;
      data._resultId = resultId;
      setReactionResults(prev => [data, ...prev]);

      // Build product contents from reaction result
      const isReaction = data.reaction_type && data.reaction_type !== 'no reaction';
      const isCombustionOrGasOnly = data.reaction_type === 'combustion' ||
        (data.gas_produced && (!data.products || data.products.length === 0 ||
          data.products.every((p: { state: string }) => p.state === 'gas')));

      let productContents: BenchContainer['contents'] = [];
      if (isReaction) {
        if (isCombustionOrGasOnly) {
          // Container empties — everything became gas/smoke
          productContents = [];
        } else if (data.products && data.products.length > 0) {
          // Use backend products array
          const totalVol = container.contents.reduce((s, cc) => s + cc.amount_ml, 0);
          const perProduct = Math.round((totalVol / data.products.length) * 10) / 10;
          productContents = data.products
            .filter((p: { state: string }) => p.state !== 'gas')
            .map((p: { formula: string; name: string; color: string; state: string }) => {
              // Check if product exists in chemicals DB
              const dbChem = chemicals.find(c => c.formula === p.formula || c.name === p.name);
              return {
                chemicalId: dbChem?.id || p.formula,
                amount_ml: perProduct,
                concentration: null,
                productColor: dbChem?.color || p.color || '#8899aa',
                productName: dbChem ? undefined : p.name,
              };
            });
        } else {
          // Fallback: parse products from reaction equation "A + B -> C + D"
          const eq = data.reaction_equation || '';
          const arrowIdx = eq.indexOf('->');
          if (arrowIdx > -1) {
            const rhsRaw = eq.slice(arrowIdx + 2).trim();
            const productFormulas = rhsRaw.split('+').map((s: string) => s.trim()).filter(Boolean);
            const totalVol = container.contents.reduce((s, cc) => s + cc.amount_ml, 0);
            const perProduct = Math.round((totalVol / Math.max(productFormulas.length, 1)) * 10) / 10;
            // Derive a color from reaction type
            const fallbackColor =
              data.reaction_type === 'acid-base' ? '#c8dce8' :
              data.reaction_type === 'precipitation' ? (data.precipitate?.color || '#dddddd') :
              data.reaction_type === 'redox' ? '#ccaa66' :
              '#8899aa';
            productContents = productFormulas
              .filter((f: string) => !f.includes('(g)'))
              .map((f: string) => {
                const clean = f.replace(/\(.\)$/, '').trim();
                const dbChem = chemicals.find(c => c.formula === clean);
                return {
                  chemicalId: dbChem?.id || clean,
                  amount_ml: perProduct,
                  concentration: null,
                  productColor: dbChem?.color || fallbackColor,
                  productName: dbChem ? undefined : clean,
                };
              });
          }
        }
      }

      // Update container: temperature, pH, and start reaction animation
      setContainers(prev => prev.map(c => {
        if (c.uid !== containerUid) return c;
        return {
          ...c,
          temperature: c.temperature + (data.temperature_change || 0),
          lastPh: data.ph_after ?? c.lastPh,
          reacting: isReaction ? (
            data.gas_produced ? 'gas' :
            data.precipitate ? 'precipitate' :
            data.thermodynamics?.energy_type === 'exothermic' ? 'exo' :
            data.thermodynamics?.energy_type === 'endothermic' ? 'endo' : 'color'
          ) as BenchContainer['reacting'] : c.reacting,
        };
      }));

      // After animation, swap contents to products and clear animation
      if (isReaction) {
        setTimeout(() => {
          setContainers(prev => prev.map(c =>
            c.uid === containerUid ? { ...c, reacting: null, contents: productContents } : c
          ));
        }, 1500);
      }

      // Log
      const contentsStr = container.contents.map(cc => {
        const ch = chemicals.find(c => c.id === cc.chemicalId);
        return ch ? ch.formula : cc.chemicalId;
      }).join(' + ');
      addLog(`Reaction in ${container.label}: ${contentsStr}`, true);
      if (data.reaction_equation) addLog(`${data.reaction_equation}`, true);

      // Fetch mechanism in background
      if (data.reaction_type && data.reaction_type !== 'no reaction') {
        api.post('/lab/mechanism', {
          reaction_type: data.reaction_type,
          reactant_ids: reactantIds,
          heated: container.heated,
        }).then(res => {
          if (res.data?.steps?.length > 0) {
            setReactionResults(prev => prev.map(r =>
              r._resultId === resultId ? { ...r, _mechanism: res.data } : r
            ));
          }
        }).catch(() => {});
      }
    } catch (e) {
      console.error('Reaction failed', e);
    } finally {
      reactingRef.current = false;
    }
  }

  // ─── Mix / React (manual fallback) ────────────────────────────────────
  function handleMix() {
    if (!selectedContainer) return;
    performReaction(selectedContainer);
  }

  function toggleMechanism(index: number) {
    setReactionResults(prev => prev.map((r, i) =>
      i === index ? { ...r, _mechanismOpen: !r._mechanismOpen } : r
    ));
  }

  // ─── Remove / Clear ───────────────────────────────────────────────────
  function handleRemoveContainer(uid: string) {
    const container = containers.find(c => c.uid === uid);
    setContainers(prev => prev.filter(c => c.uid !== uid));
    if (selectedContainer === uid) setSelectedContainer(null);
    if (container) addLog(`Removed ${container.label} from bench`);
  }

  function handleClearBench() {
    setContainers([]); setSelectedContainer(null); setReactionResults([]);
    setBurnerActive({});
    addLog('Cleared all containers from bench');
  }

  // ─── Presets ──────────────────────────────────────────────────────────
  function loadPreset(preset: Preset) {
    if (containers.length > 0) {
      const msg = lang === 'de' ? 'Das ersetzt dein aktuelles Setup. Fortfahren?' : 'This will replace your current setup. Continue?';
      if (!window.confirm(msg)) return;
    }
    const newContainers: BenchContainer[] = [];
    for (const c of preset.setup.containers) {
      newContainers.push(makeContainer(c.type, c.x, c.y, lang,
        c.contents.map(cc => ({ chemicalId: cc.chemicalId, amount_ml: cc.amount_ml, concentration: cc.concentration ?? null }))
      ));
    }
    for (const eq of preset.setup.equipment) {
      newContainers.push(makeContainer(eq.type, eq.x, eq.y, lang));
    }
    setContainers(newContainers); setReactionResults([]); setSelectedContainer(null); setBurnerActive({});
    addLog(`Loaded preset: ${lang === 'de' ? preset.name_de : preset.name_en}`);
    setPresetsOpen(false);
  }

  // ─── Export notebook ──────────────────────────────────────────────────
  function exportNotebook() {
    const lines = logEntries.slice().reverse().map(e => `[${e.time.toLocaleTimeString()}] ${e.message}`);
    const text = `Lab Notebook Export\n${'='.repeat(40)}\n${lines.join('\n')}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2000);
    });
  }

  // ─── RENDER ───────────────────────────────────────────────────────────
  return (
    <div className="lab-page">
      <h1>{t('lab.title', lang)}</h1>

      {/* ── Workspace tabs ────────────────────────────────────────────── */}
      <div className="lab-workspaces">
        {workspaces.map(w => (
          <div
            key={w.id}
            className={`workspace-tab ${w.id === activeWorkspaceId ? 'active' : ''}`}
            onClick={() => switchWorkspace(w.id)}
            onDoubleClick={() => { setRenamingTabId(w.id); setRenameValue(w.name); }}
          >
            {renamingTabId === w.id ? (
              <input
                className="workspace-tab-input"
                value={renameValue}
                onChange={e => setRenameValue(e.target.value)}
                onBlur={() => renameWorkspace(w.id, renameValue)}
                onKeyDown={e => { if (e.key === 'Enter') renameWorkspace(w.id, renameValue); if (e.key === 'Escape') setRenamingTabId(null); }}
                autoFocus
                onClick={e => e.stopPropagation()}
              />
            ) : <span>{w.name}</span>}
            {workspaces.length > 1 && (
              <span className="tab-close" onClick={e => { e.stopPropagation(); removeWorkspace(w.id); }}>&#x2715;</span>
            )}
          </div>
        ))}
        {workspaces.length < 5 && (
          <button className="workspace-add" onClick={addWorkspace} title={lang === 'de' ? 'Neuer Arbeitsplatz' : 'New workspace'}>+</button>
        )}
        <button className="workspace-presets-btn" onClick={() => setPresetsOpen(true)}>
          {lang === 'de' ? 'Vorlagen' : 'Presets'}
        </button>
      </div>

      <div className="lab-layout">
        {/* ── Sidebar ───────────────────────────────────────────────── */}
        <div className="lab-sidebar">
          <div className="sidebar-tabs">
            <button className={sidebarTab === 'chemicals' ? 'active' : ''} onClick={() => setSidebarTab('chemicals')}>
              {lang === 'de' ? 'Chemikalien' : 'Chemicals'}
            </button>
            <button className={sidebarTab === 'equipment' ? 'active' : ''} onClick={() => setSidebarTab('equipment')}>
              {lang === 'de' ? 'Geraete' : 'Equipment'}
            </button>
          </div>

          {sidebarTab === 'chemicals' && (
            <>
              <div className="sidebar-search">
                <input
                  type="text"
                  placeholder={lang === 'de' ? 'Suchen...' : 'Search...'}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="sidebar-list">
                {CATEGORIES.map(cat => {
                  const chems = filteredChemicals.filter(c => c.category === cat);
                  if (chems.length === 0) return null;
                  return (
                    <div key={cat}>
                      <div className="sidebar-category">
                        {lang === 'de' ? CATEGORY_LABELS[cat]?.de : CATEGORY_LABELS[cat]?.en}
                      </div>
                      {chems.map(chem => (
                        <div
                          key={chem.id}
                          className="sidebar-item"
                          draggable
                          onDragStart={e => onDragStartChemical(e, chem.id)}
                          title={lang === 'de' ? chem.description_de : chem.description_en}
                        >
                          <div className="chem-color-dot" style={{ background: chem.color }} />
                          <span className="sidebar-item-name">{lang === 'de' ? chem.name_de : chem.name}</span>
                          <span className="sidebar-item-formula">{chem.formula}</span>
                          {chem.hazard.length > 0 && <span className="hazard-dot" />}
                          <SDSButton chemicalId={chem.id} chemicalName={lang === 'de' ? chem.name_de : chem.name} chemicalFormula={chem.formula} />
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {sidebarTab === 'equipment' && (
            <div className="sidebar-list">
              {EQUIPMENT_TYPES.map(eq => (
                <div key={eq.type} className="sidebar-item" draggable onDragStart={e => onDragStartEquipment(e, eq.type)}>
                  <span className="equip-icon">{eq.icon}</span>
                  <span className="sidebar-item-name">{lang === 'de' ? eq.de : eq.en}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Workbench ─────────────────────────────────────────────── */}
        <div className="lab-bench" ref={benchRef}>
          <div className="bench-surface" />
          <div className="bench-grid" />
          <div
            className={`bench-drop-zone ${dragOver ? 'drag-over' : ''}`}
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onBenchDrop}
            onClick={() => { setSelectedContainer(null); setPourOpen(false); }}
          >
            {containers.length === 0 && (
              <div className="bench-empty-hint">
                <span className="hint-icon">{'\u2697'}</span>
                {lang === 'de'
                  ? 'Ziehe Geraete und Chemikalien auf die Arbeitsflaeche'
                  : 'Drag equipment & chemicals onto the workbench'}
              </div>
            )}
          </div>

          {/* ── Render containers ─────────────────────────────────── */}
          {containers.map(container => {
            const fillColor = getContainerColor(container);
            const fillLevel = Math.min(container.contents.reduce((s, c) => s + c.amount_ml, 0) / 100, 0.85);
            const isSelected = selectedContainer === container.uid;
            const isBurner = container.type === 'bunsen-burner';
            const isHotPlate = container.type === 'hot-plate';
            const isToggleable = isBurner || isHotPlate;
            const burnerOn = burnerActive[container.uid] || false;

            const reactionClass = container.reacting === 'exo' ? 'reaction-flash-exo'
              : container.reacting === 'endo' ? 'reaction-flash-endo'
              : container.reacting === 'color' ? 'reaction-color-change' : '';

            const classNames = [
              'bench-item',
              isSelected && 'selected',
              container.heated && 'container-heated',
              reactionClass,
            ].filter(Boolean).join(' ');

            return (
              <div
                key={container.uid}
                className={classNames}
                style={{ left: container.x, top: container.y }}
                onMouseDown={e => onContainerMouseDown(e, container.uid)}
                onClick={e => {
                  e.stopPropagation();
                  if (isToggleable) toggleBurner(container.uid);
                  else setSelectedContainer(container.uid);
                }}
                onDragOver={e => e.preventDefault()}
                onDrop={e => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDragOver(false);
                  const chemId = e.dataTransfer.getData('chemId');
                  if (chemId && !isToolOnly(container.type)) addChemicalToContainer(container.uid, chemId);
                }}
              >
                <div className="container-visual">
                  {/* Temperature badge */}
                  {container.temperature !== 25 && (
                    <span className={`temp-badge ${container.temperature > 50 ? 'hot' : container.temperature < 10 ? 'cold' : ''}`}>
                      {container.temperature.toFixed(0)}&deg;C
                    </span>
                  )}

                  <EquipmentSVG type={container.type} fillColor={fillColor} fillLevel={fillLevel} burnerOn={burnerOn} />

                  <span className="container-label">{container.label}</span>

                  {/* Contents label for containers with chemicals */}
                  {!isToolOnly(container.type) && container.contents.length > 0 && (
                    <span className="container-contents-label">{getContentsLabel(container)}</span>
                  )}

                  {/* ON/OFF label for burner/hot plate */}
                  {isToggleable && (
                    <span className="container-contents-label">
                      {burnerOn ? (lang === 'de' ? 'AN' : 'ON') : (lang === 'de' ? 'AUS' : 'OFF')}
                    </span>
                  )}

                  {/* ── Amount controls for selected container ─── */}
                  {isSelected && !isToolOnly(container.type) && container.contents.length > 0 && (
                    <div className="container-amounts" onClick={e => e.stopPropagation()} onMouseDown={e => e.stopPropagation()}>
                      {container.contents.map(cc => {
                        const chem = chemicals.find(c => c.id === cc.chemicalId);
                        return (
                          <div key={cc.chemicalId} className="amount-row">
                            <span className="amount-formula">{chem?.formula || cc.chemicalId}</span>
                            <button className="amount-btn" onClick={() => adjustAmount(container.uid, cc.chemicalId, -5)}>-</button>
                            <input type="number" className="amount-input" value={cc.amount_ml} min={1} step={0.5}
                              onChange={e => setExactAmount(container.uid, cc.chemicalId, +e.target.value)} />
                            <button className="amount-btn" onClick={() => adjustAmount(container.uid, cc.chemicalId, 5)}>+</button>
                            <span className="amount-unit">mL</span>
                            {cc.concentration && <span className="amount-conc">{cc.concentration}M</span>}
                          </div>
                        );
                      })}

                      {/* Pour controls */}
                      {pourTargets.length > 0 && (
                        <div className="pour-controls">
                          <button className="pour-btn" onClick={() => setPourOpen(!pourOpen)}>
                            {lang === 'de' ? 'Umgiessen in...' : 'Pour into...'}
                          </button>
                          {pourOpen && (
                            <div className="pour-dropdown">
                              {pourTargets.map(target => (
                                <div key={target.uid} className="pour-dropdown-item"
                                  onClick={() => pourInto(container.uid, target.uid)}>
                                  {target.label} {target.contents.length > 0 ? `(${target.contents.length} chems)` : '(empty)'}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* ── Container info panel ─── */}
                  {isSelected && !isToolOnly(container.type) && (
                    <div className="container-info-panel" onClick={e => e.stopPropagation()} onMouseDown={e => e.stopPropagation()}>
                      <div className="container-info-title">{container.label}</div>
                      <div className="container-info-row">
                        <span className="container-info-label">{lang === 'de' ? 'Temperatur' : 'Temperature'}</span>
                        <span className="container-info-value">{container.temperature.toFixed(0)}&deg;C</span>
                      </div>
                      <div className="container-info-row">
                        <span className="container-info-label">{lang === 'de' ? 'Gesamtvolumen' : 'Total Volume'}</span>
                        <span className="container-info-value">{container.contents.reduce((s, cc) => s + cc.amount_ml, 0).toFixed(1)} mL</span>
                      </div>
                      {container.lastPh !== null && (
                        <div className="container-info-row">
                          <span className="container-info-label">pH</span>
                          <span className="container-info-value" style={{
                            color: container.lastPh < 5 ? '#ff6b6b' : container.lastPh > 9 ? '#6ba3ff' : '#4caf50'
                          }}>{container.lastPh}</span>
                        </div>
                      )}
                      {container.heated && (
                        <div className="container-info-row">
                          <span className="container-info-label">{lang === 'de' ? 'Erhitzt' : 'Heated'}</span>
                          <span className="container-info-value" style={{ color: '#ff6644' }}>{lang === 'de' ? 'Ja' : 'Yes'}</span>
                        </div>
                      )}
                      {container.contents.length > 0 && (
                        <div className="container-info-contents">
                          {container.contents.map(cc => {
                            const chem = chemicals.find(c => c.id === cc.chemicalId);
                            return (
                              <div key={cc.chemicalId} className="container-info-chem">
                                <span className="container-info-chem-name">{chem ? (lang === 'de' ? chem.name_de : chem.name) : (cc.productName || cc.chemicalId)}</span>
                                <span className="container-info-chem-amount">{cc.amount_ml}mL{cc.concentration ? ` ${cc.concentration}M` : ''}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      {(() => {
                        const hazards = getContainerHazards(container);
                        if (hazards.length === 0) return null;
                        return (
                          <div className="hazard-warnings">
                            {hazards.map(h => <span key={h} className="hazard-tag">{h}</span>)}
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Results Panel ──────────────────────────────────────────── */}
        <div className="lab-results-panel">
          <div className="results-header">
            {lang === 'de' ? 'Beobachtungen' : 'Observations'}
          </div>

          <div className="results-body">
            {reactionResults.length === 0 && (
              <div className="no-results-hint">
                {lang === 'de'
                  ? 'Ziehe Chemikalien in ein Gefaess — Reaktionen starten automatisch!'
                  : 'Drag chemicals into a container — reactions start automatically!'}
              </div>
            )}

            {reactionResults.map((result, ri) => {
              const typeColors: Record<string, { bg: string; fg: string }> = {
                'acid-base': { bg: '#1a1030', fg: '#bb88ff' },
                'precipitation': { bg: '#102010', fg: '#88cc88' },
                'redox': { bg: '#201a10', fg: '#ccaa44' },
                'gas-forming': { bg: '#102020', fg: '#44cccc' },
                'decomposition': { bg: '#201010', fg: '#cc8844' },
                'no reaction': { bg: '#151520', fg: '#666688' },
              };
              const tc = typeColors[result.reaction_type] || typeColors['no reaction'];

              return (
                <div key={ri} className="reaction-result-block">
                  <span className="obs-type-tag" style={{ background: tc.bg, color: tc.fg }}>
                    {result.reaction_type}
                  </span>

                  {result.reaction_equation && (
                    <div className="result-equation">{result.reaction_equation}</div>
                  )}

                  {(lang === 'de' ? result.observations_de : result.observations_en).map((obs, oi) => (
                    <div key={oi} className="observation-item">{obs}</div>
                  ))}

                  {result.gas_produced && (
                    <div className="gas-indicator">
                      <span className="gas-bubbles">
                        <span className="gas-bubble" /><span className="gas-bubble" /><span className="gas-bubble" />
                      </span>
                      {result.gas_produced} {lang === 'de' ? 'entsteht' : 'produced'}
                    </div>
                  )}

                  {result.precipitate && (
                    <div className="precipitate-row">
                      <div className="precipitate-swatch" style={{ background: result.precipitate.color }} />
                      <div>
                        <div className="precipitate-text">
                          {lang === 'de' ? 'Niederschlag' : 'Precipitate'}: {result.precipitate.name}
                        </div>
                        <div className="precipitate-formula">{result.precipitate.formula}</div>
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                    {result.ph_after !== null && (
                      <div className="result-ph">
                        <span className="ph-badge" style={{
                          color: result.ph_after < 5 ? '#ff6b6b' : result.ph_after > 9 ? '#6ba3ff' : '#4caf50',
                        }}>pH {result.ph_after}</span>
                      </div>
                    )}
                    {result.temperature_change !== 0 && (
                      <div className="result-temp">
                        <span className="temp-icon">{result.temperature_change > 0 ? '\u2191' : '\u2193'}</span>
                        {result.temperature_change > 0 ? '+' : ''}{result.temperature_change}&deg;C
                      </div>
                    )}
                  </div>

                  {result.thermodynamics && result.thermodynamics.delta_h !== 0 && (
                    <div className="thermo-block">
                      <div className="thermo-header">
                        <span className={`thermo-badge ${result.thermodynamics.energy_type}`}>
                          {result.thermodynamics.energy_type === 'exothermic' ? '\u2B07' : '\u2B06'} {result.thermodynamics.energy_type}
                        </span>
                        <span className="thermo-dh">{'\u0394'}H = {result.thermodynamics.delta_h} {result.thermodynamics.delta_h_unit}</span>
                      </div>
                      <div className="thermo-energy">
                        {lang === 'de' ? 'Energie' : 'Energy'}: {(result.thermodynamics.energy_released_j / 1000).toFixed(1)} kJ
                      </div>
                      <div className="thermo-comparison">
                        {lang === 'de' ? result.thermodynamics.comparison_de : result.thermodynamics.comparison_en}
                      </div>
                      {result.thermodynamics.requires_heat && (
                        <div className="thermo-heat-note">{lang === 'de' ? 'Erfordert Erwaermung' : 'Requires heating'}</div>
                      )}
                    </div>
                  )}

                  {/* Mechanism */}
                  {result.reaction_type !== 'no reaction' && (
                    <>
                      <button className="show-mechanism-btn" onClick={() => toggleMechanism(ri)}>
                        {result._mechanismOpen
                          ? (lang === 'de' ? 'Mechanismus ausblenden' : 'Hide Mechanism')
                          : (lang === 'de' ? 'Mechanismus anzeigen' : 'Show Mechanism')}
                      </button>

                      {result._mechanismOpen && result._mechanism && result._mechanism.steps.length > 0 && (
                        <div className="mechanism-container">
                          <div className="mech-type-label">
                            {lang === 'de' ? result._mechanism.mechanism_type_de : result._mechanism.mechanism_type_en}
                          </div>
                          {result._mechanism.steps.map((step, si) => (
                            <div key={si} className="mech-step">
                              <div className="mech-step-number">{step.step_number}</div>
                              {si < result._mechanism!.steps.length - 1 && <div className="mech-step-line" />}
                              <div className="mech-step-body">
                                <div className="mech-step-title">
                                  {lang === 'de' ? step.title_de : step.title_en}
                                  {result._mechanism!.rate_determining_step === step.step_number && (
                                    <span className="mech-rds-badge">{lang === 'de' ? 'GESCHW.-BEST.' : 'RATE DET.'}</span>
                                  )}
                                </div>
                                <div className="mech-step-desc">{lang === 'de' ? step.description_de : step.description_en}</div>
                                <div className="mech-step-eq">{step.equation}</div>
                                {step.bond_breaking.length > 0 && (
                                  <div className="mech-bond-break">{lang === 'de' ? 'Bindungsbruch' : 'Bonds broken'}: {step.bond_breaking.join(', ')}</div>
                                )}
                                {step.bond_forming.length > 0 && (
                                  <div className="mech-bond-form">{lang === 'de' ? 'Bindungsbildung' : 'Bonds formed'}: {step.bond_forming.join(', ')}</div>
                                )}
                              </div>
                            </div>
                          ))}
                          {result._mechanism.energy_diagram && result._mechanism.energy_diagram.length > 0 && (
                            <div className="mech-energy-chart">
                              <EnergyDiagram points={result._mechanism.energy_diagram} lang={lang} />
                            </div>
                          )}
                        </div>
                      )}

                      {result._mechanismOpen && (!result._mechanism || result._mechanism.steps.length === 0) && (
                        <div className="mechanism-container" style={{ padding: '12px', color: '#666', fontSize: '0.8rem' }}>
                          {result._mechanism?.message || (lang === 'de' ? 'Kein detaillierter Mechanismus verfuegbar' : 'No detailed mechanism available')}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Lab Notebook ──────────────────────────────────────── */}
          <div className="lab-notebook">
            <div className="notebook-header" onClick={() => setNotebookOpen(!notebookOpen)}>
              <span className="notebook-title">
                {lang === 'de' ? 'Laborbuch' : 'Lab Notebook'}
                <span style={{ fontSize: '0.6rem', color: '#556' }}>({logEntries.length})</span>
              </span>
              <span className={`notebook-toggle ${notebookOpen ? 'open' : ''}`}>&#9660;</span>
            </div>
            {notebookOpen && (
              <>
                <div className="notebook-actions">
                  <button className="notebook-action-btn" onClick={exportNotebook}>
                    {lang === 'de' ? 'Exportieren' : 'Export'}
                  </button>
                  <button className="notebook-action-btn" onClick={() => setLogEntries([])}>
                    {lang === 'de' ? 'Loeschen' : 'Clear Log'}
                  </button>
                </div>
                <div className="notebook-entries">
                  {logEntries.length === 0 && (
                    <div style={{ color: '#333', fontSize: '0.7rem', padding: '8px 0', textAlign: 'center' }}>
                      {lang === 'de' ? 'Noch keine Eintraege' : 'No entries yet'}
                    </div>
                  )}
                  {logEntries.map((entry, i) => (
                    <div key={i} className="notebook-entry">
                      <span className="notebook-time">{entry.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                      <span className={`notebook-msg ${entry.isReaction ? 'reaction-log' : ''}`}>{entry.message}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── Action Buttons ────────────────────────────────────── */}
          <div className="bench-actions">
            <button
              className="bench-action-btn"
              onClick={handleMix}
              disabled={!selectedInfo || selectedInfo.contents.length < 2}
              title={lang === 'de' ? 'Reaktionen starten automatisch beim Hinzufuegen' : 'Reactions trigger automatically when adding chemicals'}
            >
              {lang === 'de' ? 'Nochmal reagieren' : 'Re-react'}
            </button>
            <button
              className="bench-action-btn heat"
              onClick={handleHeat}
              disabled={!selectedInfo || isToolOnly(selectedInfo.type) || !hasBurnerOnBench}
              title={!hasBurnerOnBench ? (lang === 'de' ? 'Bunsenbrenner noetig' : 'Need active burner') : ''}
            >
              {lang === 'de' ? 'Erhitzen' : 'Heat'}
            </button>
            {hasFilterFunnel && (
              <button
                className="bench-action-btn"
                onClick={handleFilter}
                disabled={!selectedContainer || (selectedInfo ? isToolOnly(selectedInfo.type) : true) || !reactionResults.some(r => r.precipitate !== null)}
                style={{ color: '#88cc88', borderColor: '#1a3a1a' }}
              >
                {lang === 'de' ? 'Filtern' : 'Filter'}
              </button>
            )}
            <button
              className="bench-action-btn danger"
              onClick={() => selectedContainer && handleRemoveContainer(selectedContainer)}
              disabled={!selectedContainer}
            >
              {lang === 'de' ? 'Entfernen' : 'Remove'}
            </button>
            <button className="bench-action-btn" onClick={handleClearBench}>
              {lang === 'de' ? 'Alles loeschen' : 'Clear All'}
            </button>
          </div>
        </div>
      </div>

      {/* ── Copied toast ───────────────────────────────────────────────── */}
      {copiedToast && <div className="copied-toast">{lang === 'de' ? 'In Zwischenablage kopiert!' : 'Copied to clipboard!'}</div>}

      {/* ── Presets modal ──────────────────────────────────────────────── */}
      {presetsOpen && (
        <div className="presets-modal-overlay" onClick={() => setPresetsOpen(false)}>
          <div className="presets-modal" onClick={e => e.stopPropagation()}>
            <button className="presets-close-btn" onClick={() => setPresetsOpen(false)}>&times;</button>
            <h2>{lang === 'de' ? 'Experiment-Vorlagen' : 'Experiment Presets'}</h2>
            <div className="presets-grid">
              {PRESETS.map(preset => (
                <div key={preset.id} className="preset-card" onClick={() => loadPreset(preset)}>
                  <div className="preset-name">{lang === 'de' ? preset.name_de : preset.name_en}</div>
                  <div className="preset-desc">{lang === 'de' ? preset.description_de : preset.description_en}</div>
                  <div className="preset-meta">
                    <span className={`preset-badge ${preset.difficulty}`}>{preset.difficulty}</span>
                    <span className="preset-category-tag">{preset.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
