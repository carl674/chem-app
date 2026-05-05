import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';

/* ---------- types ---------- */
interface ProteinStructure {
  name_en: string; name_de: string;
  description_en: string; description_de: string;
  bonds_en: string; bonds_de: string;
  example_en?: string; example_de?: string;
  examples_en?: string[]; examples_de?: string[];
  subtypes?: Record<string, { name_en: string; name_de: string; description_en: string; description_de: string }>;
}

interface DenaturationCause {
  cause_en: string; cause_de: string;
  mechanism_en: string; mechanism_de: string;
  example_en: string; example_de: string;
  reversible: boolean | string;
  temperature_range?: string;
}

interface DenaturationData {
  definition_en: string; definition_de: string;
  causes: DenaturationCause[];
  everyday_examples_en: string[];
  everyday_examples_de: string[];
}

interface ImportantProtein {
  name: string; name_de: string;
  function_en: string; function_de: string;
  structure: string;
  category: string;
  interesting_en?: string; interesting_de?: string;
}

interface EnzymeConcept {
  name_en: string; name_de: string;
  description_en: string; description_de: string;
}

interface EnzymeData {
  definition_en: string; definition_de: string;
  key_concepts: EnzymeConcept[];
  factors_affecting_en: string[];
  factors_affecting_de: string[];
}

/* ---------- constants ---------- */
const API = `http://${window.location.hostname}:8000/api`;

const STRUCTURE_LEVELS = ['primary', 'secondary', 'tertiary', 'quaternary'] as const;

const STRUCTURE_COLORS: Record<string, string> = {
  primary: '#3b82f6',
  secondary: '#22c55e',
  tertiary: '#f59e0b',
  quaternary: '#ef4444',
};

const CATEGORY_COLORS: Record<string, string> = {
  transport: '#3b82f6',
  structural: '#22c55e',
  enzyme: '#f59e0b',
  hormone: '#a855f7',
  immune: '#ef4444',
  motor: '#ec4899',
};

const REVERSIBLE_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  'true': { bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.4)', text: '#22c55e' },
  'false': { bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.4)', text: '#ef4444' },
  'sometimes': { bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.4)', text: '#f59e0b' },
};

/* ---------- SVG helpers ---------- */
function PrimaryStructureSVG() {
  const colors = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#a855f7', '#3b82f6', '#22c55e', '#f59e0b'];
  return (
    <svg viewBox="0 0 240 50" className="protein-structure-svg">
      {colors.map((c, i) => (
        <g key={i}>
          {i > 0 && <line x1={i * 28 + 6} y1={25} x2={i * 28 + 18} y2={25} stroke="#555" strokeWidth={2} />}
          <circle cx={i * 28 + 20} cy={25} r={8} fill={c} opacity={0.8} />
          <text x={i * 28 + 20} y={29} textAnchor="middle" fill="#fff" fontSize={8} fontWeight={700}>
            {['G', 'A', 'V', 'L', 'I', 'P', 'F', 'W'][i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SecondaryStructureSVG() {
  return (
    <svg viewBox="0 0 240 60" className="protein-structure-svg">
      {/* Alpha helix */}
      <path d="M10,30 C20,10 30,50 40,30 C50,10 60,50 70,30 C80,10 90,50 100,30"
        fill="none" stroke="#22c55e" strokeWidth={3} />
      <text x={55} y={55} textAnchor="middle" fill="#667" fontSize={8}>alpha-helix</text>
      {/* Beta sheet */}
      <line x1={130} y1={15} x2={170} y2={15} stroke="#22c55e" strokeWidth={2} />
      <polygon points="170,10 180,15 170,20" fill="#22c55e" />
      <line x1={180} y1={25} x2={140} y2={25} stroke="#22c55e" strokeWidth={2} />
      <polygon points="140,20 130,25 140,30" fill="#22c55e" />
      <line x1={130} y1={35} x2={170} y2={35} stroke="#22c55e" strokeWidth={2} />
      <polygon points="170,30 180,35 170,40" fill="#22c55e" />
      {[0, 1, 2].map(i => (
        <g key={i}>
          <line x1={150} y1={15 + i * 10 + 2} x2={150} y2={15 + i * 10 + 8}
            stroke="#00d4ff" strokeWidth={1} strokeDasharray="2,2" opacity={0.5} />
        </g>
      ))}
      <text x={155} y={55} textAnchor="middle" fill="#667" fontSize={8}>beta-sheet</text>
    </svg>
  );
}

function TertiaryStructureSVG() {
  return (
    <svg viewBox="0 0 240 70" className="protein-structure-svg">
      <ellipse cx={120} cy={35} rx={70} ry={28} fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth={1.5} />
      {/* Internal bonds */}
      <line x1={80} y1={25} x2={110} y2={45} stroke="#ef4444" strokeWidth={1} strokeDasharray="3,2" />
      <text x={90} y={32} fill="#ef4444" fontSize={6}>S-S</text>
      <line x1={130} y1={20} x2={155} y2={40} stroke="#3b82f6" strokeWidth={1} strokeDasharray="3,2" />
      <text x={148} y={26} fill="#3b82f6" fontSize={6}>ionic</text>
      <line x1={100} y1={38} x2={140} y2={30} stroke="#22c55e" strokeWidth={1} strokeDasharray="3,2" />
      <text x={115} y={48} fill="#22c55e" fontSize={6}>H-bond</text>
      <circle cx={85} cy={42} r={5} fill="rgba(168,85,247,0.3)" stroke="#a855f7" strokeWidth={1} />
      <circle cx={160} cy={35} r={6} fill="rgba(168,85,247,0.3)" stroke="#a855f7" strokeWidth={1} />
      <text x={120} y={65} textAnchor="middle" fill="#667" fontSize={7}>hydrophobic core</text>
    </svg>
  );
}

function QuaternaryStructureSVG() {
  return (
    <svg viewBox="0 0 240 70" className="protein-structure-svg">
      <ellipse cx={90} cy={28} rx={35} ry={18} fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth={1.5} />
      <text x={90} y={31} textAnchor="middle" fill="#ef4444" fontSize={8} fontWeight={600}>alpha</text>
      <ellipse cx={150} cy={28} rx={35} ry={18} fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth={1.5} />
      <text x={150} y={31} textAnchor="middle" fill="#3b82f6" fontSize={8} fontWeight={600}>beta</text>
      <ellipse cx={90} cy={50} rx={35} ry={18} fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth={1.5} />
      <text x={90} y={53} textAnchor="middle" fill="#3b82f6" fontSize={8} fontWeight={600}>beta</text>
      <ellipse cx={150} cy={50} rx={35} ry={18} fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth={1.5} />
      <text x={150} y={53} textAnchor="middle" fill="#ef4444" fontSize={8} fontWeight={600}>alpha</text>
    </svg>
  );
}

const STRUCTURE_SVGS: Record<string, () => JSX.Element> = {
  primary: PrimaryStructureSVG,
  secondary: SecondaryStructureSVG,
  tertiary: TertiaryStructureSVG,
  quaternary: QuaternaryStructureSVG,
};

function DenatureSVG() {
  return (
    <svg viewBox="0 0 400 80" className="denature-svg">
      {/* Folded protein */}
      <ellipse cx={80} cy={40} rx={45} ry={30} fill="rgba(34,197,94,0.15)" stroke="#22c55e" strokeWidth={2} />
      <path d="M55,35 C60,25 70,45 80,30 C90,20 95,40 105,35" fill="none" stroke="#22c55e" strokeWidth={2} />
      <text x={80} y={58} textAnchor="middle" fill="#22c55e" fontSize={9} fontWeight={600}>Folded</text>

      {/* Arrow */}
      <line x1={140} y1={40} x2={250} y2={40} stroke="#f59e0b" strokeWidth={2} />
      <polygon points="250,35 265,40 250,45" fill="#f59e0b" />
      <text x={195} y={30} textAnchor="middle" fill="#f59e0b" fontSize={8}>Heat / pH / etc.</text>

      {/* Unfolded protein */}
      <path d="M280,45 C290,25 300,55 310,35 C320,20 330,50 340,30 C350,20 360,50 370,40"
        fill="none" stroke="#ef4444" strokeWidth={2.5} strokeLinecap="round" />
      <text x={325} y={65} textAnchor="middle" fill="#ef4444" fontSize={9} fontWeight={600}>Denatured</text>
    </svg>
  );
}

function EnzymeReactionSVG() {
  return (
    <svg viewBox="0 0 400 90" className="enzyme-reaction-svg">
      {/* E */}
      <ellipse cx={40} cy={45} rx={25} ry={20} fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth={1.5} />
      <text x={40} y={49} textAnchor="middle" fill="#3b82f6" fontSize={12} fontWeight={700}>E</text>
      <text x={60} y={45} fill="#888" fontSize={14}>+</text>
      {/* S */}
      <rect x={75} y={30} width={30} height={30} rx={4} fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth={1.5} />
      <text x={90} y={49} textAnchor="middle" fill="#f59e0b" fontSize={12} fontWeight={700}>S</text>
      {/* Arrow 1 */}
      <line x1={115} y1={45} x2={140} y2={45} stroke="#667" strokeWidth={1.5} />
      <polygon points="140,41 148,45 140,49" fill="#667" />
      {/* ES */}
      <ellipse cx={180} cy={45} rx={28} ry={22} fill="rgba(34,197,94,0.12)" stroke="#22c55e" strokeWidth={1.5} />
      <rect x={170} y={35} width={20} height={20} rx={3} fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth={1} />
      <text x={180} y={49} textAnchor="middle" fill="#22c55e" fontSize={9} fontWeight={700}>ES</text>
      {/* Arrow 2 */}
      <line x1={212} y1={45} x2={240} y2={45} stroke="#667" strokeWidth={1.5} />
      <polygon points="240,41 248,45 240,49" fill="#667" />
      {/* E again */}
      <ellipse cx={275} cy={45} rx={25} ry={20} fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth={1.5} />
      <text x={275} y={49} textAnchor="middle" fill="#3b82f6" fontSize={12} fontWeight={700}>E</text>
      <text x={296} y={45} fill="#888" fontSize={14}>+</text>
      {/* P */}
      <polygon points="320,30 340,30 345,45 340,60 320,60 315,45" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth={1.5} />
      <text x={330} y={49} textAnchor="middle" fill="#a855f7" fontSize={12} fontWeight={700}>P</text>
      {/* Labels */}
      <text x={40} y={78} textAnchor="middle" fill="#556" fontSize={7}>Enzyme</text>
      <text x={90} y={78} textAnchor="middle" fill="#556" fontSize={7}>Substrate</text>
      <text x={180} y={78} textAnchor="middle" fill="#556" fontSize={7}>Complex</text>
      <text x={275} y={78} textAnchor="middle" fill="#556" fontSize={7}>Enzyme</text>
      <text x={330} y={78} textAnchor="middle" fill="#556" fontSize={7}>Product</text>
    </svg>
  );
}

function TempBellCurveSVG({ lang }: { lang: string }) {
  return (
    <svg viewBox="0 0 220 120" className="enzyme-graph-svg">
      <line x1={30} y1={100} x2={200} y2={100} stroke="#444" strokeWidth={1} />
      <line x1={30} y1={100} x2={30} y2={10} stroke="#444" strokeWidth={1} />
      <path d="M35,95 C50,90 70,80 90,40 C100,20 110,15 115,15 C120,15 130,20 140,50 C160,85 180,95 195,97"
        fill="none" stroke="#22c55e" strokeWidth={2} />
      <line x1={115} y1={15} x2={115} y2={100} stroke="#f59e0b" strokeWidth={1} strokeDasharray="3,3" />
      <text x={115} y={112} textAnchor="middle" fill="#f59e0b" fontSize={7}>37 C</text>
      <text x={115} y={8} textAnchor="middle" fill="#667" fontSize={6}>{lang === 'de' ? 'Optimum' : 'Optimum'}</text>
      <text x={110} y={118} textAnchor="middle" fill="#667" fontSize={7}>
        {lang === 'de' ? 'Temperatur' : 'Temperature'}
      </text>
      <text x={12} y={55} fill="#667" fontSize={7} transform="rotate(-90,12,55)">
        {lang === 'de' ? 'Aktivitaet' : 'Activity'}
      </text>
    </svg>
  );
}

function PHBellCurveSVG({ lang }: { lang: string }) {
  return (
    <svg viewBox="0 0 220 120" className="enzyme-graph-svg">
      <line x1={30} y1={100} x2={200} y2={100} stroke="#444" strokeWidth={1} />
      <line x1={30} y1={100} x2={30} y2={10} stroke="#444" strokeWidth={1} />
      {/* Pepsin curve */}
      <path d="M35,95 C40,60 45,30 55,20 C65,10 70,15 80,50 C90,80 100,95 110,97"
        fill="none" stroke="#ef4444" strokeWidth={1.5} opacity={0.7} />
      <text x={55} y={15} fill="#ef4444" fontSize={6}>Pepsin</text>
      {/* Trypsin curve */}
      <path d="M100,97 C110,90 120,60 140,25 C150,15 155,15 160,20 C170,40 180,80 195,97"
        fill="none" stroke="#3b82f6" strokeWidth={1.5} opacity={0.7} />
      <text x={150} y={15} fill="#3b82f6" fontSize={6}>Trypsin</text>
      {/* pH labels */}
      <text x={35} y={110} fill="#556" fontSize={6}>1</text>
      <text x={80} y={110} fill="#556" fontSize={6}>4</text>
      <text x={115} y={110} fill="#556" fontSize={6}>7</text>
      <text x={155} y={110} fill="#556" fontSize={6}>10</text>
      <text x={190} y={110} fill="#556" fontSize={6}>14</text>
      <text x={110} y={118} textAnchor="middle" fill="#667" fontSize={7}>pH</text>
      <text x={12} y={55} fill="#667" fontSize={7} transform="rotate(-90,12,55)">
        {lang === 'de' ? 'Aktivitaet' : 'Activity'}
      </text>
    </svg>
  );
}

/* ---------- Main component ---------- */
export default function ProteinsTab() {
  const { lang } = useLang();
  const [structures, setStructures] = useState<Record<string, ProteinStructure>>({});
  const [denaturation, setDenaturation] = useState<DenaturationData | null>(null);
  const [proteins, setProteins] = useState<ImportantProtein[]>([]);
  const [enzymes, setEnzymes] = useState<EnzymeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedProtein, setExpandedProtein] = useState<string | null>(null);
  const [expandedConcept, setExpandedConcept] = useState<number | null>(null);
  const [proteinFilter, setProteinFilter] = useState<string>('all');
  const [section, setSection] = useState<'structures' | 'denaturation' | 'proteins' | 'enzymes'>('structures');

  useEffect(() => {
    Promise.all([
      fetch(`${API}/biochem/protein-structures`).then(r => r.json()),
      fetch(`${API}/biochem/denaturation`).then(r => r.json()),
      fetch(`${API}/biochem/proteins`).then(r => r.json()),
      fetch(`${API}/biochem/enzymes`).then(r => r.json()),
    ])
      .then(([s, d, p, e]) => {
        setStructures(s);
        setDenaturation(d);
        setProteins(p);
        setEnzymes(e);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="bio-loading">{td('bio.loading', lang)}</div>;

  const t = (en: string, de: string) => lang === 'de' ? de : en;

  const proteinCategories = ['all', ...Array.from(new Set(proteins.map(p => p.category)))];
  const filteredProteins = proteinFilter === 'all'
    ? proteins
    : proteins.filter(p => p.category === proteinFilter);

  const getReversibleKey = (v: boolean | string): string => {
    if (v === true) return 'true';
    if (v === false) return 'false';
    return 'sometimes';
  };

  const getReversibleLabel = (v: boolean | string): string => {
    if (v === true) return t('Reversible', 'Reversibel');
    if (v === false) return t('Irreversible', 'Irreversibel');
    return t('Sometimes', 'Manchmal');
  };

  return (
    <div className="bio-proteins-tab">
      {/* Section nav */}
      <div className="protein-section-nav">
        <button className={section === 'structures' ? 'active' : ''} onClick={() => setSection('structures')}>
          {t('Structure Levels', 'Strukturebenen')}
        </button>
        <button className={section === 'denaturation' ? 'active' : ''} onClick={() => setSection('denaturation')}>
          {t('Denaturation', 'Denaturierung')}
        </button>
        <button className={section === 'proteins' ? 'active' : ''} onClick={() => setSection('proteins')}>
          {t('Important Proteins', 'Wichtige Proteine')}
        </button>
        <button className={section === 'enzymes' ? 'active' : ''} onClick={() => setSection('enzymes')}>
          {t('Enzyme Basics', 'Enzym-Grundlagen')}
        </button>
      </div>

      {/* ========== PROTEIN STRUCTURE LEVELS ========== */}
      {section === 'structures' && (
        <div className="protein-structures-section">
          <h3 style={{ color: '#00d4ff' }}>{t('Protein Structure Levels', 'Proteinstruktur-Ebenen')}</h3>
          <div className="protein-staircase">
            {STRUCTURE_LEVELS.map((level, i) => {
              const s = structures[level];
              if (!s) return null;
              const color = STRUCTURE_COLORS[level];
              const SvgComponent = STRUCTURE_SVGS[level];
              return (
                <div key={level} className="protein-level-card" style={{
                  borderColor: color,
                  marginLeft: i * 16,
                }}>
                  <div className="protein-level-header">
                    <span className="protein-level-number" style={{ color, borderColor: color }}>
                      {i + 1}
                    </span>
                    <span className="protein-level-name" style={{ color }}>
                      {lang === 'de' ? s.name_de : s.name_en}
                    </span>
                  </div>
                  <div className="protein-level-svg-wrap">
                    <SvgComponent />
                  </div>
                  <p className="protein-level-desc">
                    {lang === 'de' ? s.description_de : s.description_en}
                  </p>
                  <div className="protein-level-bonds">
                    <span className="bio-detail-label">{t('Bonds', 'Bindungen')}</span>
                    <span>{lang === 'de' ? s.bonds_de : s.bonds_en}</span>
                  </div>
                  {s.subtypes && (
                    <div className="protein-subtypes">
                      {Object.values(s.subtypes).map(sub => (
                        <div key={sub.name_en} className="protein-subtype-chip">
                          <strong>{lang === 'de' ? sub.name_de : sub.name_en}</strong>
                          <span>{lang === 'de' ? sub.description_de : sub.description_en}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {s.examples_en && (
                    <div className="protein-level-examples">
                      <span className="bio-detail-label">{t('Examples', 'Beispiele')}</span>
                      <ul>
                        {(lang === 'de' ? s.examples_de! : s.examples_en!).map((ex, j) => (
                          <li key={j}>{ex}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {s.example_en && (
                    <div className="protein-level-example-single">
                      <span className="bio-detail-label">{t('Example', 'Beispiel')}</span>
                      <code>{lang === 'de' ? s.example_de : s.example_en}</code>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========== DENATURATION ========== */}
      {section === 'denaturation' && denaturation && (
        <div className="denaturation-section">
          <h3 style={{ color: '#00d4ff' }}>{t('Protein Denaturation', 'Proteindenaturierung')}</h3>

          {/* Definition box */}
          <div className="denat-definition">
            <p>{lang === 'de' ? denaturation.definition_de : denaturation.definition_en}</p>
          </div>

          {/* Folding SVG */}
          <div className="denat-visual">
            <DenatureSVG />
          </div>

          {/* Causes grid */}
          <h4 className="denat-subtitle">{t('Causes of Denaturation', 'Ursachen der Denaturierung')}</h4>
          <div className="denat-causes-grid">
            {denaturation.causes.map((cause, i) => {
              const rKey = getReversibleKey(cause.reversible);
              const rStyle = REVERSIBLE_COLORS[rKey];
              return (
                <div key={i} className="denat-cause-card" style={{
                  borderColor: rStyle.border,
                }}>
                  <div className="denat-cause-header">
                    <span className="denat-cause-name">
                      {lang === 'de' ? cause.cause_de : cause.cause_en}
                    </span>
                    <span className="denat-reversible-badge" style={{
                      background: rStyle.bg,
                      color: rStyle.text,
                      borderColor: rStyle.border,
                    }}>
                      {getReversibleLabel(cause.reversible)}
                    </span>
                  </div>
                  <div className="denat-cause-mechanism">
                    <span className="bio-detail-label">{t('Mechanism', 'Mechanismus')}</span>
                    <p>{lang === 'de' ? cause.mechanism_de : cause.mechanism_en}</p>
                  </div>
                  <div className="denat-cause-example">
                    <span className="bio-detail-label">{t('Example', 'Beispiel')}</span>
                    <p>{lang === 'de' ? cause.example_de : cause.example_en}</p>
                  </div>
                  {cause.temperature_range && (
                    <div className="denat-cause-temp">
                      <span className="bio-detail-label">{t('Temperature Range', 'Temperaturbereich')}</span>
                      <span>{cause.temperature_range}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Everyday examples */}
          <h4 className="denat-subtitle">{t('Everyday Examples', 'Alltagsbeispiele')}</h4>
          <div className="denat-everyday">
            {(lang === 'de' ? denaturation.everyday_examples_de : denaturation.everyday_examples_en).map((ex, i) => (
              <div key={i} className="denat-everyday-item">
                <span className="denat-everyday-bullet">&#x2022;</span>
                <span>{ex}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========== IMPORTANT PROTEINS ========== */}
      {section === 'proteins' && (
        <div className="proteins-gallery-section">
          <h3 style={{ color: '#00d4ff' }}>{t('Important Proteins', 'Wichtige Proteine')}</h3>

          <div className="protein-filter-row">
            {proteinCategories.map(cat => (
              <button
                key={cat}
                className={`protein-filter-btn ${proteinFilter === cat ? 'active' : ''}`}
                style={cat !== 'all' ? {
                  borderColor: proteinFilter === cat ? CATEGORY_COLORS[cat] : undefined,
                  color: proteinFilter === cat ? CATEGORY_COLORS[cat] : undefined,
                } : undefined}
                onClick={() => setProteinFilter(cat)}
              >
                {cat === 'all' ? t('All', 'Alle') : cat.charAt(0).toUpperCase() + cat.slice(1)}
                {cat !== 'all' && (
                  <span className="bio-filter-dot" style={{ background: CATEGORY_COLORS[cat] || '#888' }} />
                )}
              </button>
            ))}
          </div>

          <div className="proteins-grid">
            {filteredProteins.map(p => {
              const isExp = expandedProtein === p.name;
              const catColor = CATEGORY_COLORS[p.category] || '#888';
              return (
                <div
                  key={p.name}
                  className={`protein-card ${isExp ? 'expanded' : ''}`}
                  style={{ borderColor: catColor }}
                  onClick={() => setExpandedProtein(isExp ? null : p.name)}
                >
                  <div className="protein-card-header">
                    <span className="protein-card-name">{lang === 'de' ? p.name_de : p.name}</span>
                    <span className="protein-card-category" style={{
                      background: `${catColor}20`,
                      color: catColor,
                      borderColor: `${catColor}50`,
                    }}>
                      {p.category}
                    </span>
                  </div>
                  <p className="protein-card-function">
                    {lang === 'de' ? p.function_de : p.function_en}
                  </p>
                  {isExp && (
                    <div className="protein-card-detail" onClick={e => e.stopPropagation()}>
                      <div className="protein-detail-row">
                        <span className="bio-detail-label">{t('Structure', 'Struktur')}</span>
                        <span>{p.structure}</span>
                      </div>
                      {p.interesting_en && (
                        <div className="protein-detail-row protein-interesting">
                          <span>{lang === 'de' ? p.interesting_de : p.interesting_en}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========== ENZYME BASICS ========== */}
      {section === 'enzymes' && enzymes && (
        <div className="enzyme-section">
          <h3 style={{ color: '#00d4ff' }}>{t('Enzyme Basics', 'Enzym-Grundlagen')}</h3>

          <div className="enzyme-definition">
            <p>{lang === 'de' ? enzymes.definition_de : enzymes.definition_en}</p>
          </div>

          {/* Reaction scheme */}
          <div className="enzyme-reaction-visual">
            <EnzymeReactionSVG />
          </div>

          {/* Key concepts accordion */}
          <h4 className="enzyme-subtitle">{t('Key Concepts', 'Schluesselkonzepte')}</h4>
          <div className="enzyme-concepts">
            {enzymes.key_concepts.map((concept, i) => (
              <div
                key={i}
                className={`enzyme-concept-card ${expandedConcept === i ? 'expanded' : ''}`}
                onClick={() => setExpandedConcept(expandedConcept === i ? null : i)}
              >
                <div className="enzyme-concept-header">
                  <span className="enzyme-concept-name">
                    {lang === 'de' ? concept.name_de : concept.name_en}
                  </span>
                  <span className="enzyme-concept-toggle">
                    {expandedConcept === i ? '\u25B2' : '\u25BC'}
                  </span>
                </div>
                {expandedConcept === i && (
                  <p className="enzyme-concept-desc">
                    {lang === 'de' ? concept.description_de : concept.description_en}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Factors with graphs */}
          <h4 className="enzyme-subtitle">{t('Factors Affecting Enzyme Activity', 'Einflussfaktoren auf Enzymaktivitaet')}</h4>
          <div className="enzyme-factors-row">
            <div className="enzyme-graph-card">
              <TempBellCurveSVG lang={lang} />
              <span className="enzyme-graph-label">{t('Temperature Effect', 'Temperatureffekt')}</span>
            </div>
            <div className="enzyme-graph-card">
              <PHBellCurveSVG lang={lang} />
              <span className="enzyme-graph-label">{t('pH Effect', 'pH-Effekt')}</span>
            </div>
          </div>
          <ul className="enzyme-factors-list">
            {(lang === 'de' ? enzymes.factors_affecting_de : enzymes.factors_affecting_en).map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
