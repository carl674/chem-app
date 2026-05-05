import { useState, useEffect, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Synthesis.css';

const API = `http://${window.location.hostname}:8000`;

/* ===================== Types ===================== */

interface RouteSummary {
  id: string;
  target_en: string;
  target_de: string;
  target_smiles: string;
  difficulty: string;
  num_steps: number;
}

interface SynthStep {
  step: number;
  forward_en: string;
  forward_de: string;
  retro_en: string;
  retro_de: string;
  reactants: string[];
  product: string;
  reagents: string;
  reaction_type: string;
  reactant_smiles?: string[];
  product_smiles?: string;
}

interface RouteDetail {
  id: string;
  target_en: string;
  target_de: string;
  target_smiles: string;
  difficulty: string;
  steps: SynthStep[];
}

/* ===================== SVG cache ===================== */

const svgCache: Record<string, string> = {};

function useMolSvg(smiles: string | undefined, w = 180, h = 130) {
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    if (!smiles) return;
    const key = `${smiles}|${w}|${h}`;
    if (svgCache[key]) {
      setSvg(svgCache[key]);
      return;
    }
    let cancelled = false;
    fetch(`${API}/api/molecules/svg`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ smiles, width: w, height: h }),
    })
      .then((r) => (r.ok ? r.text() : ''))
      .then((text) => {
        if (!cancelled && text) {
          svgCache[key] = text;
          setSvg(text);
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [smiles, w, h]);

  return svg;
}

function MolImg({ smiles, w = 180, h = 130, className }: { smiles?: string; w?: number; h?: number; className?: string }) {
  const svg = useMolSvg(smiles, w, h);
  if (!svg) return <div className={className} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', fontSize: '0.75rem' }}>...</div>;
  return <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
}

/* ===================== Difficulty helpers ===================== */

const DIFFICULTIES = ['all', 'beginner', 'intermediate', 'advanced'] as const;

function difficultyLabel(d: string, lang: string) {
  const map: Record<string, Record<string, string>> = {
    all: { en: 'All', de: 'Alle' },
    beginner: { en: 'Beginner', de: 'Anfaenger' },
    intermediate: { en: 'Intermediate', de: 'Mittel' },
    advanced: { en: 'Advanced', de: 'Fortgeschritten' },
  };
  return map[d]?.[lang] || d;
}

/* ===================== Main Component ===================== */

export default function SynthesisPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<'retro' | 'forward'>('retro');
  const [routes, setRoutes] = useState<RouteSummary[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<RouteDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [difficulty, setDifficulty] = useState('all');
  const [search, setSearch] = useState('');
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set());

  // Load routes list
  useEffect(() => {
    setLoading(true);
    fetch(`${API}/api/synthesis/routes`)
      .then((r) => r.json())
      .then((data) => {
        setRoutes(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Load detail when selected
  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return;
    }
    fetch(`${API}/api/synthesis/routes/${selectedId}`)
      .then((r) => r.json())
      .then((data) => {
        setDetail(data);
        setExpandedSteps(new Set());
      })
      .catch(() => {});
  }, [selectedId]);

  const filtered = routes.filter((r) => {
    if (difficulty !== 'all' && r.difficulty !== difficulty) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const name = lang === 'de' ? r.target_de : r.target_en;
      return name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || (r.target_smiles || '').toLowerCase().includes(q);
    }
    return true;
  });

  const toggleStep = useCallback((n: number) => {
    setExpandedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
  }, []);

  if (loading) return <div className="synthesis-page"><div className="synth-loading">{lang === 'de' ? 'Laden...' : 'Loading...'}</div></div>;

  return (
    <div className="synthesis-page">
      <h1>{lang === 'de' ? 'Syntheseplanung & Retrosynthese' : 'Synthesis Planning & Retrosynthesis'}</h1>
      <p className="synthesis-subtitle">
        {lang === 'de'
          ? 'Synthetische Routen fuer organische Molekuele - vorwaerts und rueckwaerts'
          : 'Synthetic routes for organic molecules - forward and retrosynthetic'}
      </p>

      {/* Tabs */}
      <div className="synth-tabs">
        <button className={`synth-tab${tab === 'retro' ? ' active' : ''}`} onClick={() => setTab('retro')}>
          {lang === 'de' ? 'Retrosynthese' : 'Retrosynthesis'}
        </button>
        <button className={`synth-tab${tab === 'forward' ? ' active' : ''}`} onClick={() => setTab('forward')}>
          {lang === 'de' ? 'Vorwaertssynthese' : 'Forward Synthesis'}
        </button>
      </div>

      {/* Search + Difficulty filter */}
      {!selectedId && (
        <div className="synth-filter-bar">
          <input
            type="text"
            className="synth-search"
            placeholder={lang === 'de' ? 'Synthese suchen... (z.B. Aspirin, Nylon, Ammoniak)' : 'Search synthesis... (e.g. Aspirin, Nylon, Ammonia)'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="synth-diff-btns">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                className={`synth-filter-btn${difficulty === d ? ' active' : ''}`}
                onClick={() => setDifficulty(d)}
              >
                {difficultyLabel(d, lang)}
              </button>
            ))}
          </div>
          <span className="synth-count">{filtered.length} {lang === 'de' ? 'Routen' : 'routes'}</span>
        </div>
      )}

      {/* Detail view */}
      {selectedId && detail ? (
        <>
          <button className="synth-back-btn" onClick={() => setSelectedId(null)}>
            &#8592; {lang === 'de' ? 'Zurueck' : 'Back'}
          </button>

          <div className="synth-detail-header">
            <h2>{lang === 'de' ? detail.target_de : detail.target_en}</h2>
            <span className={`synth-badge ${detail.difficulty}`}>{difficultyLabel(detail.difficulty, lang)}</span>
            <MolImg smiles={detail.target_smiles} w={240} h={170} className="synth-target-img" />
          </div>

          {tab === 'retro' ? (
            <RetroView detail={detail} lang={lang} />
          ) : (
            <ForwardView detail={detail} lang={lang} expandedSteps={expandedSteps} toggleStep={toggleStep} />
          )}
        </>
      ) : (
        /* Route grid */
        <div className="synth-grid">
          {filtered.map((r) => (
            <div key={r.id} className="synth-card" onClick={() => setSelectedId(r.id)}>
              <MolImg smiles={r.target_smiles} w={160} h={110} className="synth-card-img" />
              <div className="synth-card-name">{lang === 'de' ? r.target_de : r.target_en}</div>
              <div className="synth-card-meta">
                <span className={`synth-badge ${r.difficulty}`}>{difficultyLabel(r.difficulty, lang)}</span>
                <span>{r.num_steps} {r.num_steps === 1 ? (lang === 'de' ? 'Schritt' : 'step') : (lang === 'de' ? 'Schritte' : 'steps')}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ===================== Retrosynthesis View ===================== */

function RetroView({ detail, lang }: { detail: RouteDetail; lang: string }) {
  // Show target at top, then work backwards through steps
  // Steps are stored in forward order (step 1 = last retro step),
  // so for retro we show step 1 first (closest to target)
  const steps = detail.steps;

  return (
    <div className="synth-flow">
      {/* Target molecule */}
      <div className="synth-molecule-box target">
        <div className="synth-box-title">{lang === 'de' ? 'Zielmolekuel' : 'Target Molecule'}</div>
        <div className="synth-box-subtitle">{lang === 'de' ? detail.target_de : detail.target_en}</div>
        <div className="synth-box-molecules">
          <MolImg smiles={detail.target_smiles} w={180} h={130} className="synth-box-mol-img" />
        </div>
      </div>

      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <div key={step.step} className="synth-flow-step">
            {/* Retro arrow */}
            <div className="synth-arrow-container">
              <div className="synth-arrow retro">&#x21DA;</div>
              <div className="synth-arrow-label">{lang === 'de' ? step.retro_de : step.retro_en}</div>
            </div>

            {/* Reactants box */}
            <div className={`synth-molecule-box ${isLast ? 'starting' : 'intermediate'}`}>
              <div className="synth-box-title">
                {isLast
                  ? (lang === 'de' ? 'Ausgangsstoffe' : 'Starting Materials')
                  : (lang === 'de' ? 'Zwischenprodukt' : 'Intermediate')}
              </div>
              <div className="synth-box-molecules">
                {step.reactants.map((name, ri) => (
                  <span key={ri} style={{ display: 'contents' }}>
                    {ri > 0 && <span className="synth-plus">+</span>}
                    <div className="synth-box-mol-item">
                      {step.reactant_smiles?.[ri] && (
                        <MolImg smiles={step.reactant_smiles[ri]} w={130} h={95} className="synth-box-mol-img" />
                      )}
                      <span className="synth-box-mol-name">{name}</span>
                    </div>
                  </span>
                ))}
              </div>
              <div className="synth-reagent-label">{lang === 'de' ? 'Reagenzien' : 'Reagents'}: {step.reagents}</div>
              <div className="synth-reaction-type">{step.reaction_type.replace(/_/g, ' ')}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ===================== Forward Synthesis View ===================== */

function ForwardView({
  detail,
  lang,
  expandedSteps,
  toggleStep,
}: {
  detail: RouteDetail;
  lang: string;
  expandedSteps: Set<number>;
  toggleStep: (n: number) => void;
}) {
  // Forward: show steps from last to first (reverse of retro order)
  const steps = [...detail.steps].reverse();

  return (
    <div className="synth-forward-flow">
      {steps.map((step, i) => {
        const expanded = expandedSteps.has(step.step);
        const isLast = i === steps.length - 1;
        return (
          <div key={step.step} className="synth-flow-step">
            <div
              className={`synth-step-card${expanded ? ' expanded' : ''}`}
              onClick={() => toggleStep(step.step)}
            >
              <div className="synth-step-header">
                <div className="synth-step-num">{i + 1}</div>
                <div className="synth-step-title">{lang === 'de' ? step.forward_de : step.forward_en}</div>
                <span className="synth-step-expand-icon">&#9660;</span>
              </div>

              {expanded && (
                <div className="synth-step-detail">
                  <div className="synth-step-reaction">
                    {step.reactant_smiles?.map((smi, ri) => (
                      <span key={ri} style={{ display: 'contents' }}>
                        {ri > 0 && <span className="synth-plus">+</span>}
                        <div className="synth-box-mol-item">
                          <MolImg smiles={smi} w={120} h={85} className="synth-box-mol-img" />
                          <span className="synth-box-mol-name">{step.reactants[ri]}</span>
                        </div>
                      </span>
                    ))}
                    <div className="synth-step-reaction-arrow">&#x2192;</div>
                    {step.product_smiles && (
                      <div className="synth-box-mol-item">
                        <MolImg smiles={step.product_smiles} w={120} h={85} className="synth-box-mol-img" />
                        <span className="synth-box-mol-name">{step.product}</span>
                      </div>
                    )}
                  </div>
                  <div className="synth-step-info">
                    <div className="synth-step-info-item">
                      <strong>{lang === 'de' ? 'Reagenzien:' : 'Reagents:'}</strong> {step.reagents}
                    </div>
                    <div className="synth-step-info-item">
                      <strong>{lang === 'de' ? 'Reaktionstyp:' : 'Reaction type:'}</strong> {step.reaction_type.replace(/_/g, ' ')}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Arrow between steps */}
            {!isLast && (
              <div className="synth-arrow-container">
                <div className="synth-arrow forward">&#x2193;</div>
              </div>
            )}

            {/* Final target after last step */}
            {isLast && (
              <>
                <div className="synth-arrow-container">
                  <div className="synth-arrow forward">&#x2193;</div>
                </div>
                <div className="synth-molecule-box target">
                  <div className="synth-box-title">{lang === 'de' ? 'Zielprodukt' : 'Target Product'}</div>
                  <div className="synth-box-subtitle">{lang === 'de' ? detail.target_de : detail.target_en}</div>
                  <div className="synth-box-molecules">
                    <MolImg smiles={detail.target_smiles} w={180} h={130} className="synth-box-mol-img" />
                  </div>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
