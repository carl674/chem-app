import { useState, useEffect, useMemo, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import type { Lang } from '../../i18n/translations';
import './OrganicReactions.css';

interface ReactionExample {
  reactant: string;
  product: string;
  reagent: string;
}

interface Reaction {
  id: string;
  name_en: string;
  name_de: string;
  category: string;
  difficulty?: string;
  description_en: string;
  description_de: string;
  general_equation: string;
  example_smiles: ReactionExample;
  conditions_en: string[];
  conditions_de: string[];
  mechanism_steps_en: string[];
  mechanism_steps_de: string[];
  keywords: string[];
}

interface FGConversion {
  from: string;
  to: string;
  reagent: string;
  reaction: string;
}

const CATEGORIES = [
  'all', 'substitution', 'elimination', 'addition', 'oxidation',
  'reduction', 'rearrangement', 'coupling', 'other'
];

const DIFFICULTIES = ['all', 'beginner', 'intermediate', 'advanced'];

function getCategoryLabel(cat: string, lang: Lang): string {
  if (cat === 'all') return td('org.all', lang);
  const labels: Record<string, Record<string, string>> = {
    substitution: { en: 'Substitution', de: 'Substitution' },
    elimination: { en: 'Elimination', de: 'Eliminierung' },
    addition: { en: 'Addition', de: 'Addition' },
    oxidation: { en: 'Oxidation', de: 'Oxidation' },
    reduction: { en: 'Reduction', de: 'Reduktion' },
    rearrangement: { en: 'Rearrangement', de: 'Umlagerung' },
    coupling: { en: 'Coupling', de: 'Kupplung' },
    other: { en: 'Other', de: 'Sonstige' },
  };
  return labels[cat]?.[lang] ?? cat;
}

function getDifficultyLabel(diff: string, lang: Lang): string {
  if (diff === 'all') return td('org.allDifficulties', lang);
  const labels: Record<string, Record<string, string>> = {
    beginner: { en: 'Beginner', de: 'Anfaenger' },
    intermediate: { en: 'Intermediate', de: 'Mittel' },
    advanced: { en: 'Advanced', de: 'Fortgeschritten' },
  };
  return labels[diff]?.[lang] ?? diff;
}

function getName(r: Reaction, lang: Lang) {
  return lang === 'de' ? r.name_de : r.name_en;
}
function getDesc(r: Reaction, lang: Lang) {
  return lang === 'de' ? r.description_de : r.description_en;
}
function getConditions(r: Reaction, lang: Lang) {
  return lang === 'de' ? r.conditions_de : r.conditions_en;
}
function getMechanism(r: Reaction, lang: Lang) {
  return lang === 'de' ? r.mechanism_steps_de : r.mechanism_steps_en;
}

function firstSentence(text: string): string {
  const m = text.match(/^[^.]+\./);
  return m ? m[0] : text;
}

// ===== Conversion Map Node Positions =====
interface NodePos { x: number; y: number; color: string }

const FG_NODES: Record<string, NodePos> = {
  'alkane':          { x: 400, y: 40,  color: '#6b7280' },
  'alkene':          { x: 600, y: 120, color: '#10b981' },
  'alkyne':          { x: 780, y: 120, color: '#059669' },
  'alkyl halide':    { x: 200, y: 120, color: '#f59e0b' },
  'alcohol':         { x: 400, y: 220, color: '#3b82f6' },
  'epoxide':         { x: 680, y: 220, color: '#8b5cf6' },
  'diol':            { x: 780, y: 220, color: '#6366f1' },
  'ether':           { x: 200, y: 320, color: '#14b8a6' },
  'aldehyde':        { x: 400, y: 340, color: '#ef4444' },
  'ketone':          { x: 600, y: 340, color: '#f97316' },
  'amine':           { x: 80,  y: 220, color: '#ec4899' },
  'nitrile':         { x: 80,  y: 340, color: '#a855f7' },
  'carboxylic acid': { x: 400, y: 460, color: '#dc2626' },
  'ester':           { x: 250, y: 540, color: '#ea580c' },
  'amide':           { x: 400, y: 560, color: '#d946ef' },
  'acyl chloride':   { x: 560, y: 540, color: '#eab308' },
  'Grignard':        { x: 80,  y: 120, color: '#78716c' },
};

function ConversionMap({ conversions, lang }: { conversions: FGConversion[]; lang: Lang }) {
  const [selectedFG, setSelectedFG] = useState<string | null>(null);
  const [hoveredArrow, setHoveredArrow] = useState<number | null>(null);

  const highlighted = useMemo(() => {
    if (!selectedFG) return conversions;
    return conversions.filter(c => c.from === selectedFG || c.to === selectedFG);
  }, [selectedFG, conversions]);

  const nodeWidth = 110;
  const nodeHeight = 32;

  const getCenter = useCallback((name: string) => {
    const n = FG_NODES[name];
    if (!n) return { cx: 0, cy: 0 };
    return { cx: n.x + nodeWidth / 2, cy: n.y + nodeHeight / 2 };
  }, []);

  const getEdgePoint = useCallback((fromName: string, toName: string, isStart: boolean) => {
    const a = getCenter(fromName);
    const b = getCenter(toName);
    const node = isStart ? FG_NODES[fromName] : FG_NODES[toName];
    if (!node) return { x: 0, y: 0 };
    const cx = node.x + nodeWidth / 2;
    const cy = node.y + nodeHeight / 2;
    const dx = isStart ? (b.cx - a.cx) : (a.cx - b.cx);
    const dy = isStart ? (b.cy - a.cy) : (a.cy - b.cy);
    if (dx === 0 && dy === 0) return { x: cx, y: cy };
    const angle = Math.atan2(dy, dx);
    const hw = nodeWidth / 2 + 4;
    const hh = nodeHeight / 2 + 4;
    const tanA = Math.abs(Math.tan(angle));
    let ex: number, ey: number;
    if (tanA * hw > hh) {
      ey = cy + (dy > 0 ? hh : -hh);
      ex = cx + (dy > 0 ? hh : -hh) / Math.tan(angle);
    } else {
      ex = cx + (dx > 0 ? hw : -hw);
      ey = cy + (dx > 0 ? hw : -hw) * Math.tan(angle);
    }
    return { x: ex, y: ey };
  }, [getCenter]);

  return (
    <div className="org-conversion-map">
      <p className="org-conversion-hint">{td('org.clickNode', lang)}</p>
      <div className="org-conversion-svg-wrapper">
        <svg viewBox="0 0 900 620" className="org-conversion-svg">
          <defs>
            <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="#00d4ff" />
            </marker>
            <marker id="arrowhead-dim" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="#334" />
            </marker>
          </defs>

          {conversions.map((conv, i) => {
            if (!FG_NODES[conv.from] || !FG_NODES[conv.to]) return null;
            const isHL = !selectedFG || conv.from === selectedFG || conv.to === selectedFG;
            const start = getEdgePoint(conv.from, conv.to, true);
            const end = getEdgePoint(conv.from, conv.to, false);
            const offset = (i % 5) * 2 - 4;
            return (
              <g key={i}
                 onMouseEnter={() => setHoveredArrow(i)}
                 onMouseLeave={() => setHoveredArrow(null)}
                 style={{ cursor: 'pointer' }}>
                <line
                  x1={start.x} y1={start.y + offset}
                  x2={end.x} y2={end.y + offset}
                  stroke={isHL ? '#00d4ff' : '#222'}
                  strokeWidth={hoveredArrow === i ? 2.5 : 1.2}
                  opacity={isHL ? 0.7 : 0.15}
                  markerEnd={isHL ? 'url(#arrowhead)' : 'url(#arrowhead-dim)'}
                />
                {hoveredArrow === i && (
                  <text
                    x={(start.x + end.x) / 2}
                    y={(start.y + end.y) / 2 - 8 + offset}
                    fill="#fff"
                    fontSize="9"
                    textAnchor="middle"
                    className="org-arrow-label"
                  >
                    {conv.reagent}
                  </text>
                )}
              </g>
            );
          })}

          {Object.entries(FG_NODES).map(([name, pos]) => {
            const isSelected = selectedFG === name;
            const isConnected = !selectedFG || highlighted.some(c => c.from === name || c.to === name);
            return (
              <g key={name}
                 onClick={() => setSelectedFG(selectedFG === name ? null : name)}
                 style={{ cursor: 'pointer' }}>
                <rect
                  x={pos.x} y={pos.y}
                  width={nodeWidth} height={nodeHeight}
                  rx={6} ry={6}
                  fill={isSelected ? pos.color : '#101024'}
                  stroke={isSelected ? '#fff' : (isConnected ? pos.color : '#222')}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                  opacity={isConnected ? 1 : 0.3}
                />
                <text
                  x={pos.x + nodeWidth / 2}
                  y={pos.y + nodeHeight / 2 + 4}
                  fill={isSelected ? '#fff' : (isConnected ? pos.color : '#444')}
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {selectedFG && (
        <div className="org-conversion-table">
          <h3 className="org-conversion-table-title">
            {selectedFG.charAt(0).toUpperCase() + selectedFG.slice(1)} - {td('org.reaction', lang)}s
          </h3>
          <table>
            <thead>
              <tr>
                <th>{td('org.from', lang)}</th>
                <th>{td('org.to', lang)}</th>
                <th>{td('org.reagent', lang)}</th>
                <th>{td('org.reaction', lang)}</th>
              </tr>
            </thead>
            <tbody>
              {highlighted.map((c, i) => (
                <tr key={i}>
                  <td>{c.from}</td>
                  <td>{c.to}</td>
                  <td className="org-conv-reagent">{c.reagent}</td>
                  <td>{c.reaction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function getRelatedReactions(reaction: Reaction, allReactions: Reaction[]): Reaction[] {
  const related: Reaction[] = [];
  const keywords = new Set(reaction.keywords.map(k => k.toLowerCase()));
  for (const r of allReactions) {
    if (r.id === reaction.id) continue;
    const overlap = r.keywords.filter(k => keywords.has(k.toLowerCase())).length;
    if (r.category === reaction.category || overlap >= 2) {
      related.push(r);
    }
    if (related.length >= 5) break;
  }
  return related;
}

export default function OrganicReactionsPage() {
  const { lang } = useLang();
  const [reactions, setReactions] = useState<Reaction[]>([]);
  const [conversions, setConversions] = useState<FGConversion[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'reactions' | 'conversions'>('reactions');

  useEffect(() => {
    const base = `http://${window.location.hostname}:8000/api`;
    Promise.all([
      fetch(`${base}/organic-reactions`).then(r => r.json()),
      fetch(`${base}/organic-reactions/conversions`).then(r => r.json()).catch(() => []),
    ]).then(([rxns, convs]) => {
      setReactions(rxns);
      setConversions(convs);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = reactions;
    if (category !== 'all') {
      list = list.filter(r => r.category === category);
    }
    if (difficulty !== 'all') {
      list = list.filter(r => r.difficulty === difficulty);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(r => {
        const hay = [
          r.name_en, r.name_de, r.category, r.description_en,
          r.description_de, r.general_equation, ...r.keywords,
          ...r.conditions_en, ...r.conditions_de,
          ...(r.mechanism_steps_en || []), ...(r.mechanism_steps_de || []),
          r.difficulty || '',
        ].join(' ').toLowerCase();
        return hay.includes(q);
      });
    }
    return list;
  }, [reactions, search, category, difficulty]);

  const handleCardClick = useCallback((id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  }, []);

  if (loading) {
    return <div className="org-page"><p style={{ color: '#889' }}>Loading...</p></div>;
  }

  return (
    <div className="org-page">
      <h2>{td('org.title', lang)}</h2>

      <div className="org-tabs">
        <button
          className={activeTab === 'reactions' ? 'active' : ''}
          onClick={() => setActiveTab('reactions')}
        >
          {td('org.namedReactions', lang)}
        </button>
        <button
          className={activeTab === 'conversions' ? 'active' : ''}
          onClick={() => setActiveTab('conversions')}
        >
          {td('org.conversionMap', lang)}
        </button>
      </div>

      {activeTab === 'reactions' && (
        <>
          <div className="org-search">
            <input
              type="text"
              placeholder={td('org.searchPlaceholder', lang)}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="org-filters-row">
            <div className="org-categories">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={category === cat ? 'active' : ''}
                  onClick={() => setCategory(cat)}
                >
                  {getCategoryLabel(cat, lang)}
                </button>
              ))}
            </div>
            <div className="org-difficulty-filter">
              {DIFFICULTIES.map(d => (
                <button
                  key={d}
                  className={`org-diff-btn${difficulty === d ? ' active' : ''} org-diff-${d}`}
                  onClick={() => setDifficulty(d)}
                >
                  {getDifficultyLabel(d, lang)}
                </button>
              ))}
            </div>
          </div>

          <div className="org-results-count">
            {filtered.length} {lang === 'de' ? 'Reaktionen' : 'reactions'}
          </div>

          {filtered.length === 0 ? (
            <div className="org-no-results">
              {lang === 'de' ? 'Keine Reaktionen gefunden.' : 'No reactions found.'}
            </div>
          ) : (
            <div className="org-grid">
              {filtered.map(r => {
                const isExpanded = expandedId === r.id;
                return (
                  <div
                    key={r.id}
                    className={`org-card${isExpanded ? ' expanded' : ''}`}
                    onClick={() => !isExpanded && handleCardClick(r.id)}
                  >
                    <div className="org-card-header">
                      <span className="org-card-name">{getName(r, lang)}</span>
                      <div className="org-card-badges">
                        {r.difficulty && (
                          <span className={`org-diff-badge org-diff-badge-${r.difficulty}`}>
                            {getDifficultyLabel(r.difficulty, lang)}
                          </span>
                        )}
                        <span className={`org-badge org-badge-${r.category}`}>
                          {getCategoryLabel(r.category, lang)}
                        </span>
                      </div>
                    </div>

                    <div className="org-equation-prominent">{r.general_equation}</div>

                    {!isExpanded && (
                      <>
                        <div className="org-desc-short">
                          {firstSentence(getDesc(r, lang))}
                        </div>
                        <div className="org-expand-hint">
                          {lang === 'de' ? 'Klicken fuer Details' : 'Click for details'}
                        </div>
                      </>
                    )}

                    {isExpanded && (
                      <div className="org-details">
                        <div className="org-detail-section">
                          <div className="org-full-desc">{getDesc(r, lang)}</div>
                        </div>

                        <div className="org-detail-section">
                          <h4>{td('org.conditions', lang)}</h4>
                          <ul className="org-conditions">
                            {getConditions(r, lang).map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="org-detail-section">
                          <h4>{td('org.mechanism', lang)}</h4>
                          <ul className="org-mechanism">
                            {getMechanism(r, lang).map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="org-detail-section">
                          <h4>{td('org.example', lang)}</h4>
                          <div className="org-example">
                            <div className="org-example-item">
                              <span className="org-example-label">
                                {lang === 'de' ? 'Reaktant' : 'Reactant'}
                              </span>
                              {r.example_smiles.reactant}
                            </div>
                            <span className="org-example-arrow">+</span>
                            <div className="org-example-item">
                              <span className="org-example-label">
                                {lang === 'de' ? 'Reagenz' : 'Reagent'}
                              </span>
                              {r.example_smiles.reagent}
                            </div>
                            <span className="org-example-arrow">&rarr;</span>
                            <div className="org-example-item">
                              <span className="org-example-label">
                                {lang === 'de' ? 'Produkt' : 'Product'}
                              </span>
                              {r.example_smiles.product}
                            </div>
                          </div>
                        </div>

                        <div className="org-detail-section">
                          <h4>Keywords</h4>
                          <div className="org-keywords">
                            {r.keywords.map((kw, i) => (
                              <span key={i} className="org-keyword">{kw}</span>
                            ))}
                          </div>
                        </div>

                        <div className="org-detail-section">
                          <h4>{td('org.relatedReactions', lang)}</h4>
                          <div className="org-related">
                            {getRelatedReactions(r, reactions).map(rel => (
                              <button
                                key={rel.id}
                                className="org-related-btn"
                                onClick={e => { e.stopPropagation(); setExpandedId(rel.id); }}
                              >
                                {getName(rel, lang)}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <button
                            className="org-close-btn"
                            onClick={e => { e.stopPropagation(); setExpandedId(null); }}
                          >
                            {lang === 'de' ? 'Schliessen' : 'Close'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {activeTab === 'conversions' && (
        <ConversionMap conversions={conversions} lang={lang} />
      )}
    </div>
  );
}
