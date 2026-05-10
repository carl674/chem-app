import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { analyzeMolecule, getBondAnalysis, getChirality, getMoleculeSvg, getMoleculeSvgLewis, get3dMolblock, lookupMoleculeNames, estimateProperties, analyzeElectronegativity, predictIR, predictNMR, predictVSEPR, type MoleculeNames } from '../../api/client';
import Viewer3D from './Viewer3D';
import type { MoleculeAnalysis, BondAnalysis, ChiralityInfo, ForceDetail } from '../../types';
import { useLang } from '../../i18n/LanguageContext';
import { useAnalyzerSettings } from '../../settings/AnalyzerSettings';
import { t, td } from '../../i18n/translations';
import SettingsPanel from './SettingsPanel';
import SynthesisPanel from './synthesis/SynthesisPanel';
import './MoleculeAnalyzer.css';

const EXAMPLES: { en: string; de: string; smiles: string }[] = [
  { en: 'Water', de: 'Wasser', smiles: 'O' },
  { en: 'Ethanol', de: 'Ethanol', smiles: 'CCO' },
  { en: 'Aspirin', de: 'Aspirin', smiles: 'CC(=O)OC1=CC=CC=C1C(=O)O' },
  { en: 'Caffeine', de: 'Koffein', smiles: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C' },
  { en: 'Glucose', de: 'Glukose', smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O' },
  { en: 'Benzene', de: 'Benzol', smiles: 'c1ccccc1' },
  { en: 'Alanine', de: 'Alanin', smiles: 'C[C@@H](N)C(=O)O' },
  { en: 'Acetic Acid', de: 'Essigsaeure', smiles: 'CC(=O)O' },
];

// A unique key for what's currently highlighted
type HighlightSource = string | null;

// --- SVG Spectrum helpers ---
function buildIRPath(spectrumData: { wavenumber: number; absorbance: number }[]): string {
  if (!spectrumData || spectrumData.length === 0) return '';
  const chartW = 480;
  const chartH = 140;
  const padL = 10;
  const padT = 5;
  const maxAbs = Math.max(...spectrumData.map(d => d.absorbance), 0.001);
  return spectrumData.map((d, i) => {
    const x = padL + ((4000 - d.wavenumber) / 3600) * chartW;
    const y = padT + (1 - d.absorbance / maxAbs) * chartH;
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
}

function buildNMRPath(spectrumData: { ppm: number; intensity: number }[]): string {
  if (!spectrumData || spectrumData.length === 0) return '';
  const chartW = 480;
  const chartH = 140;
  const padL = 10;
  const padT = 5;
  const maxInt = Math.max(...spectrumData.map(d => d.intensity), 0.001);
  return spectrumData.map((d, i) => {
    const x = padL + ((14 - d.ppm) / 14) * chartW;
    const y = padT + (1 - d.intensity / maxInt) * chartH;
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
}

function buildFillPath(linePath: string, chartH: number, padT: number, padL: number, chartW: number): string {
  if (!linePath) return '';
  // Close the path along the bottom to create a fill area
  return linePath + ` L${(padL + chartW).toFixed(1)},${(padT + chartH).toFixed(1)} L${padL.toFixed(1)},${(padT + chartH).toFixed(1)} Z`;
}

export default function MoleculeAnalyzer() {
  const { lang } = useLang();
  const { cards } = useAnalyzerSettings();
  const [searchParams, setSearchParams] = useSearchParams();
  const [smiles, setSmiles] = useState('');
  const autoAnalyzeRef = useRef(false);
  const [analysis, setAnalysis] = useState<MoleculeAnalysis | null>(null);
  const [bonds, setBonds] = useState<BondAnalysis | null>(null);
  const [chirality, setChirality] = useState<ChiralityInfo | null>(null);
  const [svg, setSvg] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [numberCarbons, setNumberCarbons] = useState(false);
  const [expandedForce, setExpandedForce] = useState<string | null>(null);
  const [activeHighlight, setActiveHighlight] = useState<HighlightSource>(null);
  const [names, setNames] = useState<MoleculeNames | null>(null);
  const [namesLoading, setNamesLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'skeletal' | 'lewis' | '3d-ball-stick' | '3d-stick' | '3d-spacefill'>('skeletal');
  const [svgLewis, setSvgLewis] = useState('');
  const [molblock3d, setMolblock3d] = useState('');
  const [highlightAtomIndices, setHighlightAtomIndices] = useState<number[] | undefined>(undefined);
  const [properties, setProperties] = useState<any>(null);
  const [propsLoading, setPropsLoading] = useState(false);
  const [enData, setEnData] = useState<any>(null);
  const [irData, setIrData] = useState<any>(null);
  const [nmrData, setNmrData] = useState<any>(null);
  const [vseprData, setVseprData] = useState<any>(null);

  // Re-fetch names when language changes
  useEffect(() => {
    if (analysis && smiles) {
      setNamesLoading(true);
      lookupMoleculeNames(smiles, lang)
        .then(n => setNames(n))
        .catch(() => {})
        .finally(() => setNamesLoading(false));
    }
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-analyze if SMILES comes from URL (e.g., from catalog)
  useEffect(() => {
    const urlSmiles = searchParams.get('smiles');
    if (urlSmiles && !autoAnalyzeRef.current) {
      autoAnalyzeRef.current = true;
      setSmiles(urlSmiles);
      // Clear the URL param so it doesn't re-trigger
      setSearchParams({}, { replace: true });
      // Trigger analysis after state settles
      setTimeout(() => {
        document.getElementById('analyze-btn')?.click();
      }, 100);
    }
  }, [searchParams, setSearchParams]);

  const fetchSvg = useCallback(async (
    smi: string,
    numC: boolean,
    highlight?: number[],
  ) => {
    return getMoleculeSvg(smi, 400, 300, numC, highlight);
  }, []);

  // Memoised SVG paths for spectra
  const irPath = useMemo(() => irData?.spectrum_data ? buildIRPath(irData.spectrum_data) : '', [irData]);
  const irFill = useMemo(() => irPath ? buildFillPath(irPath, 140, 5, 10, 480) : '', [irPath]);
  const nmrPath = useMemo(() => nmrData?.spectrum_data ? buildNMRPath(nmrData.spectrum_data) : '', [nmrData]);
  const nmrFill = useMemo(() => nmrPath ? buildFillPath(nmrPath, 140, 5, 10, 480) : '', [nmrPath]);

  async function handleAnalyze() {
    if (!smiles.trim()) return;
    setLoading(true);
    setError('');
    setAnalysis(null);
    setBonds(null);
    setChirality(null);
    setSvg('');
    setNames(null);
    setExpandedForce(null);
    setActiveHighlight(null);
    setViewMode('skeletal');
    setSvgLewis('');
    setMolblock3d('');
    setHighlightAtomIndices(undefined);
    setProperties(null);
    setEnData(null);
    setIrData(null);
    setNmrData(null);
    setVseprData(null);

    try {
      const [a, b, c, s] = await Promise.all([
        analyzeMolecule(smiles),
        getBondAnalysis(smiles),
        getChirality(smiles),
        fetchSvg(smiles, numberCarbons),
      ]);
      setAnalysis(a);
      setBonds(b);
      setChirality(c);
      setSvg(s);

      // Fetch names and properties in background (non-blocking)
      setNamesLoading(true);
      lookupMoleculeNames(smiles, lang)
        .then(n => setNames(n))
        .catch(() => setNames(null))
        .finally(() => setNamesLoading(false));

      setPropsLoading(true);
      estimateProperties(smiles)
        .then(p => setProperties(p))
        .catch(() => setProperties(null))
        .finally(() => setPropsLoading(false));

      analyzeElectronegativity(smiles)
        .then(d => setEnData(d))
        .catch(() => setEnData(null));

      predictIR(smiles)
        .then(d => setIrData(d))
        .catch(() => setIrData(null));

      predictNMR(smiles)
        .then(d => setNmrData(d))
        .catch(() => setNmrData(null));

      predictVSEPR(smiles)
        .then(d => setVseprData(d))
        .catch(() => setVseprData(null));
    } catch (e: any) {
      setError(e.response?.data?.detail || t('mol.error', lang));
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleCarbons() {
    const newVal = !numberCarbons;
    setNumberCarbons(newVal);
    if (smiles) {
      try {
        const s = await fetchSvg(smiles, newVal);
        setSvg(s);
        setActiveHighlight(null);
      } catch {}
    }
  }

  // Refresh ALL cached 2D SVGs with the given highlight atoms
  async function refreshAllSvgs(highlight?: number[]) {
    if (!smiles) return;
    // Always refresh the active skeletal view
    try { setSvg(await fetchSvg(smiles, numberCarbons, highlight)); } catch {}
    // Clear cached 2D views so they re-fetch with new highlight on switch
    setSvgLewis('');
    // Re-fetch the currently visible 2D view immediately
    if (viewMode === 'lewis') {
      try { setSvgLewis(await getMoleculeSvgLewis(smiles, 500, 400, highlight)); } catch {}
    }
  }

  // Generic highlight toggle: if same key is clicked again, deselect
  async function toggleHighlight(key: string, atomIndices: number[]) {
    if (!smiles) return;
    if (activeHighlight === key) {
      setActiveHighlight(null);
      setHighlightAtomIndices(undefined);
      await refreshAllSvgs(undefined);
    } else {
      setActiveHighlight(key);
      setHighlightAtomIndices(atomIndices);
      await refreshAllSvgs(atomIndices);
    }
  }

  async function handleViewMode(mode: typeof viewMode) {
    setViewMode(mode);
    if (!smiles) return;
    const hl = highlightAtomIndices;
    // Lazy load data for the selected mode
    if (mode === 'lewis' && !svgLewis) {
      try { setSvgLewis(await getMoleculeSvgLewis(smiles, 500, 400, hl)); } catch {}
    }
    if ((mode === '3d-ball-stick' || mode === '3d-stick' || mode === '3d-spacefill') && !molblock3d) {
      try { setMolblock3d(await get3dMolblock(smiles)); } catch {}
    }
  }

  function toggleForce(name: string) {
    setExpandedForce(expandedForce === name ? null : name);
  }

  const hi = (key: string) => activeHighlight === key ? 'highlighted' : 'highlightable';

  return (
    <div className="molecule-page">
      <h1>{t('mol.title', lang)}</h1>

      <div className="smiles-input-section">
        <div className="smiles-input-row">
          <input
            type="text"
            value={smiles}
            onChange={e => setSmiles(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAnalyze()}
            placeholder={t('mol.placeholder', lang)}
          />
          <button id="analyze-btn" onClick={handleAnalyze} disabled={loading || !smiles.trim()}>
            {loading ? t('mol.analyzing', lang) : t('mol.analyze', lang)}
          </button>
        </div>
        <div className="example-buttons">
          <span>{t('mol.examples', lang)}</span>
          {EXAMPLES.map(ex => (
            <button key={ex.smiles} onClick={() => setSmiles(ex.smiles)}>
              {lang === 'de' ? ex.de : ex.en}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="error-msg">{error}</div>}
      {loading && <div className="loading-msg">{t('mol.analyzing', lang)}</div>}

      {analysis && (
        <>
        {/* Molecule name header */}
        <div className="molecule-name-header">
          {namesLoading && <span className="names-loading">{t('mol.namesLoading', lang)}</span>}
          {names && names.trivial_name && (
            <h2 className="molecule-trivial-name">{names.trivial_name}</h2>
          )}
          {names && names.iupac_name && (
            <p className="molecule-iupac-name">{names.iupac_name}</p>
          )}
        </div>

        <SettingsPanel />

        <div className="results-grid">
          {/* Structure with view modes */}
          {cards.structure && <div className="result-card structure-card-wrapper">
            <h3>{t('mol.structure', lang)}</h3>
            <div className="view-mode-tabs">
              {([
                ['skeletal', 'mol.viewSkeletal'],
                ['lewis', 'mol.viewLewis'],
                ['3d-ball-stick', 'mol.viewBallStick'],
                ['3d-spacefill', 'mol.viewSpacefill'],
                ['3d-stick', 'mol.viewStick'],
              ] as const).map(([mode, key]) => (
                <button
                  key={mode}
                  className={viewMode === mode ? 'active' : ''}
                  onClick={() => handleViewMode(mode as typeof viewMode)}
                >{t(key, lang)}</button>
              ))}
            </div>
            {viewMode === 'skeletal' && (
              <div className="structure-controls">
                <label className="toggle-label">
                  <input type="checkbox" checked={numberCarbons} onChange={handleToggleCarbons} />
                  {t('mol.numberCarbons', lang)}
                </label>
              </div>
            )}
            <div className="structure-display">
              {viewMode === 'skeletal' && (
                svg ? <div dangerouslySetInnerHTML={{ __html: svg }} />
                  : <span style={{ color: '#666' }}>{t('mol.noStructure', lang)}</span>
              )}
              {viewMode === 'lewis' && (
                svgLewis ? <div dangerouslySetInnerHTML={{ __html: svgLewis }} />
                  : <span style={{ color: '#666' }}>Loading...</span>
              )}
              {(viewMode === '3d-ball-stick' || viewMode === '3d-stick') && (
                molblock3d ? (
                  <>
                    <Viewer3D molblock={molblock3d} style={viewMode} highlightAtoms={highlightAtomIndices} />
                    <p className="view-3d-hint">{t('mol.view3dHint', lang)}</p>
                  </>
                ) : <span style={{ color: '#666' }}>Loading 3D...</span>
              )}
              {viewMode === '3d-spacefill' && (
                molblock3d ? (
                  <>
                    <Viewer3D molblock={molblock3d} style={viewMode} />
                    <p className="view-3d-hint">{t('mol.view3dHint', lang)}</p>
                  </>
                ) : <span style={{ color: '#666' }}>Loading 3D...</span>
              )}
            </div>
          </div>}

          {/* Basic Info */}
          {cards.basicInfo && <div className="result-card">
            <h3>{t('mol.basicInfo', lang)}</h3>
            <div className="result-row"><span className="label">{t('mol.formula', lang)}</span><span className="value">{analysis.molecular_formula}</span></div>
            <div className="result-row"><span className="label">{t('mol.molecularWeight', lang)}</span><span className="value">{analysis.molecular_weight} g/mol</span></div>
            <div className="result-row"><span className="label">{t('mol.canonicalSmiles', lang)}</span><span className="value">{analysis.smiles}</span></div>
            <div className="result-row"><span className="label">InChI Key</span><span className="value">{analysis.inchi_key}</span></div>
            <div className="result-row"><span className="label">{t('mol.atoms', lang)}</span><span className="value">{analysis.num_atoms} ({analysis.num_heavy_atoms} {t('mol.heavy', lang)})</span></div>
            <div className="result-row"><span className="label">{t('mol.bonds', lang)}</span><span className="value">{analysis.num_bonds}</span></div>
            <div className="result-row"><span className="label">{t('mol.rings', lang)}</span><span className="value">{analysis.num_rings}</span></div>
            <div
              className={`result-row ${analysis.aromatic_atom_indices.length > 0 ? hi('aromatic-flag') : ''}`}
              onClick={() => analysis.aromatic_atom_indices.length > 0 && toggleHighlight('aromatic-flag', analysis.aromatic_atom_indices)}
            >
              <span className="label">{t('mol.aromatic', lang)}</span>
              <span className="value">{analysis.is_aromatic ? t('mol.yes', lang) : t('mol.no', lang)}</span>
            </div>
            <div className="result-row"><span className="label">{t('mol.formalCharge', lang)}</span><span className="value">{analysis.formal_charge}</span></div>
          </div>}

          {/* Bond Types - each clickable */}
          {cards.bondTypes && <div className="result-card">
            <h3>{t('mol.bondTypes', lang)}</h3>
            {(['single', 'double', 'triple', 'aromatic'] as const).map(bt => (
              <div
                key={bt}
                className={`result-row ${analysis.bond_type_atoms[bt].length > 0 ? hi(`bond-${bt}`) : ''}`}
                onClick={() => analysis.bond_type_atoms[bt].length > 0 && toggleHighlight(`bond-${bt}`, analysis.bond_type_atoms[bt])}
              >
                <span className="label">
                  {bt === 'single' ? t('mol.single', lang) :
                   bt === 'double' ? t('mol.double', lang) :
                   bt === 'triple' ? t('mol.triple', lang) :
                   t('mol.aromatic', lang)}
                </span>
                <span className="value">{analysis.bond_types[bt]}</span>
              </div>
            ))}
          </div>}

          {/* Physical Properties - donors/acceptors/rotatable clickable */}
          {cards.physicalProps && <div className="result-card">
            <h3>{t('mol.physicalProperties', lang)}</h3>
            <div className="result-row"><span className="label">LogP</span><span className="value">{analysis.logP}</span></div>
            <div className="result-row"><span className="label">TPSA</span><span className="value">{analysis.tpsa} A²</span></div>
            <div
              className={`result-row ${analysis.hydrogen_bond_donor_atoms.length > 0 ? hi('hbd') : ''}`}
              onClick={() => analysis.hydrogen_bond_donor_atoms.length > 0 && toggleHighlight('hbd', analysis.hydrogen_bond_donor_atoms)}
            >
              <span className="label">{t('mol.hBondDonors', lang)}</span>
              <span className="value">{analysis.hydrogen_bond_donors}</span>
            </div>
            <div
              className={`result-row ${analysis.hydrogen_bond_acceptor_atoms.length > 0 ? hi('hba') : ''}`}
              onClick={() => analysis.hydrogen_bond_acceptor_atoms.length > 0 && toggleHighlight('hba', analysis.hydrogen_bond_acceptor_atoms)}
            >
              <span className="label">{t('mol.hBondAcceptors', lang)}</span>
              <span className="value">{analysis.hydrogen_bond_acceptors}</span>
            </div>
            <div
              className={`result-row ${analysis.rotatable_bond_atoms.length > 0 ? hi('rotatable') : ''}`}
              onClick={() => analysis.rotatable_bond_atoms.length > 0 && toggleHighlight('rotatable', analysis.rotatable_bond_atoms)}
            >
              <span className="label">{t('mol.rotatableBonds', lang)}</span>
              <span className="value">{analysis.rotatable_bonds}</span>
            </div>
          </div>}

          {/* Electronegativity & Polarity */}
          {cards.electronegativity && enData && (
            <div className="result-card">
              <h3>{t('en.title', lang)}</h3>
              <div className="en-elements">
                {enData.elements.map(([sym, en]: [string, number]) => (
                  <div key={sym} className="en-element-row">
                    <span className="en-symbol">{sym}</span>
                    <div className="en-bar-bg">
                      <div className="en-bar" style={{ width: `${(en / 4.0) * 100}%` }} />
                    </div>
                    <span className="en-value">{en.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              {enData.polar_bonds.length > 0 && (
                <>
                  <div className="en-section-label">{t('en.polarBonds', lang)}</div>
                  {enData.polar_bonds.slice(0, 6).map((b: any, i: number) => (
                    <div
                      key={i}
                      className={`result-row highlightable`}
                      onClick={() => toggleHighlight(`polar-${i}`, [b.atom1_idx, b.atom2_idx])}
                    >
                      <span className="label">
                        {b.delta_plus}<sup>+</sup>-{b.delta_minus}<sup>-</sup>
                      </span>
                      <span className="value">
                        {b.en_diff} ({lang === 'de' ? b.polarity_de : b.polarity_en})
                      </span>
                    </div>
                  ))}
                </>
              )}
              {enData.polar_bonds.length === 0 && (
                <div className="result-row"><span className="label">{t('en.noPolar', lang)}</span></div>
              )}
            </div>
          )}

          {/* Acid-Base / pH */}
          {cards.acidBase && enData && (
            <div className="result-card">
              <h3>{t('ph.title', lang)}</h3>
              <div className="ph-display">
                <div className="ph-value-row">
                  <span className="ph-number" style={{
                    color: enData.ph_estimate.value < 6 ? '#ff6b6b' :
                           enData.ph_estimate.value > 8 ? '#6ba3ff' : '#4caf50'
                  }}>
                    pH {enData.ph_estimate.value}
                  </span>
                  <span className="ph-class">
                    {lang === 'de' ? enData.ph_estimate.classification_de : enData.ph_estimate.classification_en}
                  </span>
                </div>
                <div className="ph-scale">
                  <div className="ph-scale-bar" />
                  <div className="ph-indicator" style={{ left: `${(enData.ph_estimate.value / 14) * 100}%` }} />
                  <div className="ph-scale-labels">
                    <span>0</span><span>7</span><span>14</span>
                  </div>
                </div>
                <p className="ph-explanation">
                  {lang === 'de' ? enData.ph_estimate.explanation_de : enData.ph_estimate.explanation_en}
                </p>
              </div>
              {enData.pka_groups.length > 0 && (
                <>
                  <div className="en-section-label">{t('ph.pkaGroups', lang)}</div>
                  {enData.pka_groups.map((g: any, i: number) => (
                    <div
                      key={i}
                      className={`result-row ${g.atom_indices?.length > 0 ? hi(`pka-${i}`) : ''}`}
                      onClick={() => g.atom_indices?.length > 0 && toggleHighlight(`pka-${i}`, g.atom_indices)}
                    >
                      <span className="label">{lang === 'de' ? g.label_de : g.label_en}</span>
                      <span className="value">
                        pKa {g.pka} <span className={g.type === 'acid' ? 'pka-acid' : 'pka-base'}>
                          ({g.type === 'acid' ? (lang === 'de' ? 'sauer' : 'acidic') : (lang === 'de' ? 'basisch' : 'basic')})
                        </span>
                      </span>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}

          {/* Functional Groups - each clickable */}
          {cards.functionalGroups && analysis.functional_groups.length > 0 && (
            <div className="result-card">
              <h3>{t('mol.functionalGroups', lang)}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {analysis.functional_groups.map(fg => (
                  <span
                    key={fg.name}
                    className={`group-tag ${hi(`fg-${fg.name}`)}`}
                    onClick={() => toggleHighlight(`fg-${fg.name}`, fg.atom_indices)}
                  >
                    {td(`fg.${fg.name}`, lang)} ({fg.count})
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Intermolecular Forces */}
          {cards.intermolecularForces && bonds && (
            <div className="result-card forces-card">
              <h3>{t('mol.intermolecularForces', lang)}</h3>
              <p className="force-hint">{t('mol.clickForceInfo', lang)}</p>
              <div className="forces-list">
                {bonds.forces_detailed.map((force: ForceDetail) => (
                  <div key={force.name} className={`force-item ${expandedForce === force.name ? 'expanded' : ''}`}>
                    <button
                      className="force-toggle"
                      onClick={() => toggleForce(force.name)}
                    >
                      <span className="force-name">{force.name}</span>
                      <span className="force-arrow">{expandedForce === force.name ? '\u25B2' : '\u25BC'}</span>
                    </button>
                    {expandedForce === force.name && (
                      <div className="force-detail">
                        <p className="force-reason">
                          {lang === 'de' ? force.reason_de : force.reason_en}
                        </p>
                        {force.responsible_groups.length > 0 && (
                          <div className="force-groups">
                            <span className="force-groups-label">
                              {lang === 'de' ? 'Verantwortlich:' : 'Responsible:'}
                            </span>
                            {force.responsible_groups.map((g, i) => (
                              <span key={i} className="group-tag">{g}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 12 }}>
                <div className="result-row">
                  <span className="label">{t('mol.polarBonds', lang)}</span>
                  <span className="value">{bonds.polarity_indicators.has_polar_bonds ? t('mol.yes', lang) : t('mol.no', lang)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Chirality */}
          {cards.chirality && chirality && chirality.num_chiral_centers > 0 && (
            <div className="result-card">
              <h3>{t('mol.chirality', lang)}</h3>
              <div className="result-row"><span className="label">{t('mol.chiralCenters', lang)}</span><span className="value">{chirality.num_chiral_centers}</span></div>
              <div className="result-row"><span className="label">{t('mol.meso', lang)}</span><span className="value">{chirality.is_meso ? t('mol.yes', lang) : t('mol.no', lang)}</span></div>
              <div className="result-row"><span className="label">{t('mol.opticalActivity', lang)}</span><span className="value">{chirality.has_optical_activity ? t('mol.yes', lang) : t('mol.no', lang)}</span></div>
              <p className="chiral-hint">
                {lang === 'de' ? 'Klicke auf ein Zentrum um es hervorzuheben' : 'Click a center to highlight it'}
              </p>
              {chirality.centers.map((c, i) => {
                const chiralKey = `chiral-${c.atom_index}`;
                const chiralAtoms = [c.atom_index, ...c.neighbors.map(n => n.index)];
                return (
                  <div
                    key={i}
                    className={`chiral-center-block clickable ${activeHighlight === chiralKey ? 'selected' : ''}`}
                    onClick={() => toggleHighlight(chiralKey, chiralAtoms)}
                  >
                    <div className="result-row">
                      <span className="label">{c.atom_label}</span>
                      <span className="value">
                        {c.configuration === 'not specified' ? (
                          <span className="chiral-unspecified">{t('chiral.notSpecified', lang)}</span>
                        ) : (
                          <span className="chiral-config">{c.configuration}</span>
                        )}
                      </span>
                    </div>
                    <div className="chiral-neighbors">
                      <span className="label">{t('chiral.neighbors', lang)}:</span>
                      {c.neighbors.map((n, j) => (
                        <span key={j} className="group-tag">{n.label}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Estimated Physical Properties */}
          {cards.estimatedProperties && (properties || propsLoading) && (
            <div className="result-card properties-card">
              <h3>{t('prop.title', lang)}</h3>
              <p className="prop-disclaimer">{t('prop.disclaimer', lang)}</p>
              {propsLoading && <span className="names-loading">Loading...</span>}
              {properties && (
                <>
                  <div className="result-row"><span className="label">{t('prop.boilingPoint', lang)}</span><span className="value">{properties.boiling_point.value_c}°C ({properties.boiling_point.value_k} K)</span></div>
                  <div className="result-row"><span className="label">{t('prop.meltingPoint', lang)}</span><span className="value">{properties.melting_point.value_c}°C ({properties.melting_point.value_k} K)</span></div>
                  {properties.density.value_g_cm3 && (
                    <div className="result-row"><span className="label">{t('prop.density', lang)}</span><span className="value">{properties.density.value_g_cm3} g/cm³</span></div>
                  )}
                  <div className="result-row">
                    <span className="label">{t('prop.solubility', lang)}</span>
                    <span className="value">
                      LogS {properties.water_solubility.log_s} ({lang === 'de' ? properties.water_solubility.classification_de : properties.water_solubility.classification_en})
                    </span>
                  </div>
                  <div className="result-row"><span className="label">{t('prop.vaporPressure', lang)}</span><span className="value">{properties.vapor_pressure_25c.value_mmhg} mmHg</span></div>
                  {properties.flash_point.value_c !== null && (
                    <div className="result-row"><span className="label">{t('prop.flashPoint', lang)}</span><span className="value">{properties.flash_point.value_c}°C</span></div>
                  )}
                  <div className="result-row"><span className="label">{t('prop.heatVaporization', lang)}</span><span className="value">{properties.heat_of_vaporization.value_kj_mol} kJ/mol</span></div>
                  <div className="result-row"><span className="label">{t('prop.surfaceTension', lang)}</span><span className="value">{properties.surface_tension.value_mn_m} mN/m</span></div>
                  <div className="result-row"><span className="label">{t('prop.viscosity', lang)}</span><span className="value">{properties.viscosity_25c.value_cp} cP</span></div>
                  {properties.refractive_index.value && (
                    <div className="result-row"><span className="label">{t('prop.refractiveIndex', lang)}</span><span className="value">{properties.refractive_index.value}</span></div>
                  )}
                  {properties.heat_of_combustion.value_kj_mol && (
                    <div className="result-row"><span className="label">{t('prop.heatCombustion', lang)}</span><span className="value">{properties.heat_of_combustion.value_kj_mol} kJ/mol</span></div>
                  )}
                  <div className="result-row"><span className="label">{t('prop.criticalTemp', lang)}</span><span className="value">{properties.critical_temperature.value_k} K</span></div>
                  <div className="result-row"><span className="label">{t('prop.criticalPressure', lang)}</span><span className="value">{properties.critical_pressure.value_bar} bar</span></div>
                  <div className="prop-divider" />
                  <div className="result-row">
                    <span className="label">{t('prop.drugLikeness', lang)}</span>
                    <span className={`value ${properties.drug_likeness.drug_like ? 'prop-pass' : 'prop-fail'}`}>
                      {properties.drug_likeness.drug_like ? t('prop.pass', lang) : t('prop.fail', lang)} ({properties.drug_likeness.lipinski_violations} {t('prop.violations', lang)})
                    </span>
                  </div>
                </>
              )}
            </div>
          )}

          {/* IR Spectrum */}
          {cards.spectroscopy && irData && (
            <div className="result-card spec-card">
              <h3>{t('spec.irTitle', lang)}</h3>
              <svg width="100%" height="160" viewBox="0 0 500 160" className="spec-chart" preserveAspectRatio="xMidYMid meet">
                {/* Grid lines */}
                <line x1="10" y1="145" x2="490" y2="145" stroke="#1a1a30" strokeWidth="0.5" />
                <line x1="10" y1="5" x2="10" y2="145" stroke="#1a1a30" strokeWidth="0.5" />
                {[4000, 3000, 2000, 1000].map(wn => {
                  const x = 10 + ((4000 - wn) / 3600) * 480;
                  return (
                    <g key={wn}>
                      <line x1={x} y1="5" x2={x} y2="145" stroke="#1a1a30" strokeWidth="0.3" strokeDasharray="2,4" />
                      <text x={x} y="156" fill="#555" fontSize="8" textAnchor="middle">{wn}</text>
                    </g>
                  );
                })}
                <text x="250" y="156" fill="#555" fontSize="7" textAnchor="middle" dy="0">cm⁻¹</text>
                {/* Spectrum fill */}
                {irFill && <path d={irFill} fill="#00d4ff" fillOpacity="0.08" />}
                {/* Spectrum line */}
                {irPath && <path d={irPath} fill="none" stroke="#00d4ff" strokeWidth="1.2" />}
              </svg>
              <div className="spec-peaks">
                {irData.peaks && irData.peaks.map((peak: any, i: number) => (
                  <div className="spec-peak-row" key={i}>
                    <span>{peak.center_cm1 || peak.wavenumber_range} cm⁻¹</span>
                    <span>{peak.intensity}</span>
                    <span>{lang === 'de' ? peak.group_de : peak.group_en}</span>
                  </div>
                ))}
              </div>
              {irData.summary_en && (
                <p className="spec-summary">{lang === 'de' ? irData.summary_de : irData.summary_en}</p>
              )}
            </div>
          )}

          {/* NMR Spectrum */}
          {cards.spectroscopy && nmrData && (
            <div className="result-card spec-card">
              <h3>{t('spec.nmrTitle', lang)} ({nmrData.total_hydrogens}H)</h3>
              <svg width="100%" height="160" viewBox="0 0 500 160" className="spec-chart" preserveAspectRatio="xMidYMid meet">
                {/* Grid lines */}
                <line x1="10" y1="145" x2="490" y2="145" stroke="#1a1a30" strokeWidth="0.5" />
                <line x1="10" y1="5" x2="10" y2="145" stroke="#1a1a30" strokeWidth="0.5" />
                {[12, 10, 8, 6, 4, 2, 0].map(ppm => {
                  const x = 10 + ((14 - ppm) / 14) * 480;
                  return (
                    <g key={ppm}>
                      <line x1={x} y1="5" x2={x} y2="145" stroke="#1a1a30" strokeWidth="0.3" strokeDasharray="2,4" />
                      <text x={x} y="156" fill="#555" fontSize="8" textAnchor="middle">{ppm}</text>
                    </g>
                  );
                })}
                <text x="490" y="156" fill="#555" fontSize="7" textAnchor="end">ppm</text>
                {/* Spectrum fill */}
                {nmrFill && <path d={nmrFill} fill="#44cc88" fillOpacity="0.08" />}
                {/* Spectrum line */}
                {nmrPath && <path d={nmrPath} fill="none" stroke="#44cc88" strokeWidth="1.2" />}
              </svg>
              <div className="spec-peaks">
                {nmrData.signals && nmrData.signals.map((sig: any, i: number) => (
                  <div className="spec-signal-row" key={i}>
                    <span>{sig.shift_ppm} ppm</span>
                    <span>{sig.multiplicity_short} ({sig.integration}H)</span>
                    <span>{lang === 'de' ? sig.assignment_de : sig.assignment_en}</span>
                  </div>
                ))}
              </div>
              {nmrData.summary_en && (
                <p className="spec-summary">{lang === 'de' ? nmrData.summary_de : nmrData.summary_en}</p>
              )}
            </div>
          )}

          {/* VSEPR Geometry */}
          {cards.vsepr && vseprData && (
            <div className="result-card">
              <h3>{t('vsepr.title', lang)}</h3>
              {vseprData.central_atom && (
                <div className="vsepr-central">
                  <span className="vsepr-central-label">{t('vsepr.centralAtom', lang)}:</span>
                  <span className="vsepr-central-value">
                    {vseprData.central_atom.symbol} -{' '}
                    {lang === 'de' ? vseprData.central_atom.molecular_geometry_de : vseprData.central_atom.molecular_geometry_en}
                    {' '}({vseprData.central_atom.hybridization})
                  </span>
                </div>
              )}
              {vseprData.atoms && vseprData.atoms.map((atom: any) => (
                <div className="result-row" key={atom.atom_index}>
                  <span className="label">{atom.symbol} ({atom.hybridization})</span>
                  <span className="value">
                    {lang === 'de' ? atom.molecular_geometry_de : atom.molecular_geometry_en}
                    {atom.ideal_bond_angle ? ` ${atom.ideal_bond_angle}\u00B0` : ''}
                    {atom.lone_pairs > 0 ? ` (${atom.lone_pairs} LP)` : ''}
                  </span>
                </div>
              ))}
            </div>
          )}

          {cards.synthesis && (
            <div className="result-card" style={{ gridColumn: '1 / -1' }}>
              <h3>{t('synthLookup.title', lang)}</h3>
              <SynthesisPanel smiles={analysis.smiles} />
            </div>
          )}
        </div>
        </>
      )}
    </div>
  );
}
