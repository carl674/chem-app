import { useState, useEffect, useRef, useCallback } from 'react';
import * as $3Dmol from '3dmol';
import { useLang } from '../../i18n/LanguageContext';

/* ---------- data ---------- */

const API = `http://${window.location.hostname}:8000/api`;

interface ProteinEntry {
  pdb: string;
  name_en: string;
  name_de: string;
  description_en: string;
  description_de: string;
}

const PROTEIN_PDB: ProteinEntry[] = [
  { pdb: '1HHO', name_en: 'Hemoglobin', name_de: 'Haemoglobin', description_en: 'Oxygen transport, 4 subunits with heme groups', description_de: 'Sauerstofftransport, 4 Untereinheiten mit Haem-Gruppen' },
  { pdb: '4INS', name_en: 'Insulin', name_de: 'Insulin', description_en: 'Blood sugar regulation hormone', description_de: 'Blutzuckerregulierendes Hormon' },
  { pdb: '1COL', name_en: 'Collagen', name_de: 'Kollagen', description_en: 'Triple helix structural protein', description_de: 'Tripelhelix-Strukturprotein' },
  { pdb: '1LYZ', name_en: 'Lysozyme', name_de: 'Lysozym', description_en: 'Antibacterial enzyme, well-studied', description_de: 'Antibakterielles Enzym, gut erforscht' },
  { pdb: '1IGT', name_en: 'Antibody (IgG)', name_de: 'Antikoerper (IgG)', description_en: 'Immune system Y-shaped protein', description_de: 'Y-foermiges Immunsystem-Protein' },
  { pdb: '2HHB', name_en: 'Deoxyhemoglobin', name_de: 'Deoxyhaemoglobin', description_en: 'Hemoglobin without oxygen', description_de: 'Haemoglobin ohne Sauerstoff' },
  { pdb: '1BNA', name_en: 'DNA Double Helix', name_de: 'DNA-Doppelhelix', description_en: 'B-form DNA dodecamer', description_de: 'B-Form DNA-Dodekamer' },
  { pdb: '3J3Q', name_en: 'Ribosome', name_de: 'Ribosom', description_en: 'Protein synthesis machine', description_de: 'Proteinsynthese-Maschine' },
  { pdb: '1MBN', name_en: 'Myoglobin', name_de: 'Myoglobin', description_en: 'Oxygen storage in muscles', description_de: 'Sauerstoffspeicher in Muskeln' },
  { pdb: '1TIM', name_en: 'Triosephosphate Isomerase', name_de: 'Triosephosphat-Isomerase', description_en: 'Perfect enzyme (TIM barrel fold)', description_de: 'Perfektes Enzym (TIM-Barrel-Faltung)' },
  { pdb: '1GFL', name_en: 'Green Fluorescent Protein', name_de: 'Gruen fluoreszierendes Protein', description_en: 'GFP - Nobel Prize winning protein', description_de: 'GFP - Nobelpreis-Protein' },
  { pdb: '1CRN', name_en: 'Crambin', name_de: 'Crambin', description_en: 'Small plant protein, great for learning', description_de: 'Kleines Pflanzenprotein, ideal zum Lernen' },
  { pdb: '5T89', name_en: 'CRISPR-Cas9', name_de: 'CRISPR-Cas9', description_en: 'Gene editing enzyme', description_de: 'Gen-Editing-Enzym' },
  { pdb: '6LU7', name_en: 'SARS-CoV-2 Main Protease', name_de: 'SARS-CoV-2 Hauptprotease', description_en: 'COVID-19 drug target', description_de: 'COVID-19 Wirkstoffziel' },
  { pdb: '1ATP', name_en: 'ATP Synthase (F1)', name_de: 'ATP-Synthase (F1)', description_en: 'Molecular motor that makes ATP', description_de: 'Molekularer Motor der ATP herstellt' },
];

type DisplayMode = 'cartoon' | 'ballstick' | 'surface' | 'ribbon' | 'wireframe';
type ColorMode = 'spectrum' | 'chain' | 'ss' | 'residueType' | 'element' | 'hydrophobicity' | 'bfactor';
type StructureLevel = 'full' | 'primary' | 'secondary' | 'tertiary' | 'quaternary';

interface AtomInfo {
  resn: string;
  resi: number;
  chain: string;
  atom: string;
  ss: string;
  b: number;
}

interface ProteinStats {
  totalResidues: number;
  chains: string[];
  helixCount: number;
  sheetCount: number;
  coilCount: number;
  ligands: string[];
  estimatedMW: number;
}

/* ---------- helpers ---------- */

function parseProteinStats(pdbData: string): ProteinStats {
  const lines = pdbData.split('\n');
  const residueSet = new Set<string>();
  const chainSet = new Set<string>();
  const ligandSet = new Set<string>();
  let helixCount = 0;
  let sheetCount = 0;

  for (const line of lines) {
    if (line.startsWith('ATOM')) {
      const chain = line.substring(21, 22).trim();
      const resi = line.substring(22, 26).trim();
      if (chain) chainSet.add(chain);
      residueSet.add(`${chain}:${resi}`);
    } else if (line.startsWith('HETATM')) {
      const resn = line.substring(17, 20).trim();
      if (resn !== 'HOH') ligandSet.add(resn);
    } else if (line.startsWith('HELIX')) {
      helixCount++;
    } else if (line.startsWith('SHEET')) {
      sheetCount++;
    }
  }

  const totalResidues = residueSet.size;
  const estimatedMW = totalResidues * 110; // avg amino acid MW

  return {
    totalResidues,
    chains: Array.from(chainSet).sort(),
    helixCount,
    sheetCount,
    coilCount: Math.max(0, totalResidues - helixCount * 5 - sheetCount * 4),
    ligands: Array.from(ligandSet),
    estimatedMW,
  };
}

/* ---------- component ---------- */

export default function ProteinViewer() {
  const { lang } = useLang();
  const t = (en: string, de: string) => lang === 'de' ? de : en;

  const [pdbData, setPdbData] = useState('');
  const [selectedProtein, setSelectedProtein] = useState<ProteinEntry>(PROTEIN_PDB[0]);
  const [customPdb, setCustomPdb] = useState('');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('cartoon');
  const [colorMode, setColorMode] = useState<ColorMode>('spectrum');
  const [showHelices, setShowHelices] = useState(false);
  const [showSheets, setShowSheets] = useState(false);
  const [showLigands, setShowLigands] = useState(true);
  const [showWater, setShowWater] = useState(false);
  const [showDisulfides, setShowDisulfides] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hoveredAtom, setHoveredAtom] = useState<AtomInfo | null>(null);
  const [proteinStats, setProteinStats] = useState<ProteinStats | null>(null);
  const [spinning, setSpinning] = useState(true);
  const [structureLevel, setStructureLevel] = useState<StructureLevel>('full');

  const viewerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  /* --- load PDB --- */
  const loadProtein = useCallback(async (pdbId: string) => {
    setLoading(true);
    setError('');
    setPdbData('');
    setHoveredAtom(null);
    setProteinStats(null);
    try {
      const resp = await fetch(`${API}/biochem/pdb/${pdbId}`);
      if (!resp.ok) throw new Error(`PDB not found: ${pdbId}`);
      const data = await resp.text();
      setPdbData(data);
      setProteinStats(parseProteinStats(data));
    } catch (e: any) {
      setError(e.message || 'Failed to load PDB');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load initial protein
  useEffect(() => {
    loadProtein(selectedProtein.pdb);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* --- create/update viewer --- */
  useEffect(() => {
    if (!containerRef.current || !pdbData) return;

    // Clear previous viewer
    containerRef.current.innerHTML = '';

    const viewer = $3Dmol.createViewer(containerRef.current, {
      backgroundColor: '#080814',
      antialias: true,
    });
    viewerRef.current = viewer;

    viewer.addModel(pdbData, 'pdb');
    if (structureLevel === 'full') {
      applyStyles(viewer);
    } else {
      applyStructureLevel(viewer, structureLevel);
    }
    viewer.zoomTo();
    viewer.render();
    if (spinning) viewer.spin('y', 0.4);

    // Hover callback
    viewer.setHoverable(
      {},
      true,
      (atom: any) => {
        if (atom) {
          setHoveredAtom({
            resn: atom.resn || '',
            resi: atom.resi || 0,
            chain: atom.chain || '',
            atom: atom.atom || '',
            ss: atom.ss || 'c',
            b: atom.b || 0,
          });
        }
      },
      () => setHoveredAtom(null),
    );

    return () => {
      if (viewerRef.current) {
        viewerRef.current.clear();
      }
    };
  }, [pdbData]); // eslint-disable-line react-hooks/exhaustive-deps

  /* --- re-apply styles when options change --- */
  useEffect(() => {
    if (!viewerRef.current || !pdbData) return;
    if (structureLevel === 'full') {
      applyStyles(viewerRef.current);
    } else {
      applyStructureLevel(viewerRef.current, structureLevel);
    }
    viewerRef.current.render();
  }, [displayMode, colorMode, showHelices, showSheets, showLigands, showWater, showDisulfides, structureLevel]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!viewerRef.current) return;
    if (spinning) {
      viewerRef.current.spin('y', 0.4);
    } else {
      viewerRef.current.spin(false);
    }
  }, [spinning]);

  function applyStyles(viewer: any) {
    // Remove all surfaces first
    viewer.removeAllSurfaces();
    // Clear all styles
    viewer.setStyle({}, {});

    // Base display mode
    if (displayMode === 'cartoon') {
      applyColorToCartoon(viewer);
    } else if (displayMode === 'ballstick') {
      if (colorMode === 'element') {
        viewer.setStyle({}, { stick: { colorscheme: 'Jmol' }, sphere: { scale: 0.3, colorscheme: 'Jmol' } });
      } else if (colorMode === 'chain') {
        viewer.setStyle({}, { stick: { color: 'chain' }, sphere: { scale: 0.3, color: 'chain' } });
      } else {
        viewer.setStyle({}, { stick: {}, sphere: { scale: 0.3 } });
      }
    } else if (displayMode === 'surface') {
      viewer.setStyle({}, { cartoon: { opacity: 0.3, color: 'spectrum' } });
      viewer.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.8, colorscheme: 'whiteCarbon' });
    } else if (displayMode === 'ribbon') {
      if (colorMode === 'chain') {
        viewer.setStyle({}, { cartoon: { style: 'ribbon', color: 'chain' } });
      } else if (colorMode === 'ss') {
        viewer.setStyle({ ss: 'h' }, { cartoon: { style: 'ribbon', color: 'red' } });
        viewer.setStyle({ ss: 's' }, { cartoon: { style: 'ribbon', color: '#4488ff' } });
        viewer.setStyle({ ss: 'c' }, { cartoon: { style: 'ribbon', color: '#cccccc' } });
      } else {
        viewer.setStyle({}, { cartoon: { style: 'ribbon', color: 'spectrum' } });
      }
    } else if (displayMode === 'wireframe') {
      viewer.setStyle({}, { line: {} });
    }

    // Overlay highlights
    if (showHelices) {
      viewer.setStyle({ ss: 'h' }, { cartoon: { color: '#ff4444', thickness: 1.5 } });
    }
    if (showSheets) {
      viewer.setStyle({ ss: 's' }, { cartoon: { color: '#ffcc00', arrows: true, thickness: 1.2 } });
    }
    if (showDisulfides) {
      viewer.setStyle({ resn: 'CYS', atom: 'SG' }, { sphere: { radius: 0.5, color: 'yellow' } });
    }
    if (showLigands) {
      viewer.setStyle({ hetflag: true, resn: { $ne: 'HOH' } }, { stick: { colorscheme: 'greenCarbon' }, sphere: { scale: 0.3 } });
    }
    if (showWater) {
      viewer.setStyle({ resn: 'HOH' }, { sphere: { radius: 0.3, color: 'cyan' } });
    } else {
      viewer.setStyle({ resn: 'HOH' }, {});
    }
  }

  function applyColorToCartoon(viewer: any) {
    switch (colorMode) {
      case 'spectrum':
        viewer.setStyle({}, { cartoon: { color: 'spectrum' } });
        break;
      case 'chain':
        viewer.setStyle({}, { cartoon: { color: 'chain' } });
        break;
      case 'ss':
        viewer.setStyle({ ss: 'h' }, { cartoon: { color: '#ff4444' } });
        viewer.setStyle({ ss: 's' }, { cartoon: { color: '#4488ff' } });
        viewer.setStyle({ ss: 'c' }, { cartoon: { color: '#cccccc' } });
        break;
      case 'residueType':
        // Hydrophobic
        viewer.setStyle({ resn: ['ALA', 'VAL', 'LEU', 'ILE', 'PHE', 'TRP', 'MET', 'PRO'] }, { cartoon: { color: '#ccaa00' } });
        // Polar
        viewer.setStyle({ resn: ['SER', 'THR', 'ASN', 'GLN', 'TYR', 'CYS'] }, { cartoon: { color: '#00cc44' } });
        // Positive
        viewer.setStyle({ resn: ['LYS', 'ARG', 'HIS'] }, { cartoon: { color: '#4488ff' } });
        // Negative
        viewer.setStyle({ resn: ['ASP', 'GLU'] }, { cartoon: { color: '#ff4444' } });
        // Glycine (special)
        viewer.setStyle({ resn: ['GLY'] }, { cartoon: { color: '#aaaaaa' } });
        break;
      case 'element':
        viewer.setStyle({}, { cartoon: { color: 'spectrum' } });
        break;
      case 'hydrophobicity':
        // Hydrophobic = red, hydrophilic = blue
        viewer.setStyle({ resn: ['ALA', 'VAL', 'LEU', 'ILE', 'PHE', 'TRP', 'MET', 'PRO'] }, { cartoon: { color: '#ff4444' } });
        viewer.setStyle({ resn: ['SER', 'THR', 'ASN', 'GLN', 'TYR', 'CYS', 'GLY'] }, { cartoon: { color: '#4488ff' } });
        viewer.setStyle({ resn: ['LYS', 'ARG', 'HIS', 'ASP', 'GLU'] }, { cartoon: { color: '#2266dd' } });
        break;
      case 'bfactor':
        viewer.setStyle({}, { cartoon: { color: 'b', colorscheme: { prop: 'b', gradient: 'rwb', min: 0, max: 80 } } });
        break;
      default:
        viewer.setStyle({}, { cartoon: { color: 'spectrum' } });
    }
  }

  function applyStructureLevel(viewer: any, level: StructureLevel) {
    viewer.removeAllSurfaces();
    viewer.removeAllLabels();
    viewer.setStyle({}, {});

    const atoms = viewer.getModel().selectedAtoms({});
    const chains = Array.from(new Set(atoms.map((a: any) => a.chain).filter(Boolean))) as string[];
    const firstChain = chains[0] || 'A';

    if (level === 'primary') {
      // Backbone trace colored by spectrum
      viewer.setStyle({}, { line: { color: 'spectrum' } });
      // CA atoms as small spheres
      viewer.setStyle({ atom: 'CA' }, { sphere: { scale: 0.4, colorscheme: 'Jmol' } });
      // Add residue labels for first 20 CA atoms
      const caAtoms = viewer.getModel().selectedAtoms({ atom: 'CA', chain: firstChain });
      const count = Math.min(20, caAtoms.length);
      for (let i = 0; i < count; i++) {
        const a = caAtoms[i];
        viewer.addLabel(a.resn, {
          position: { x: a.x, y: a.y, z: a.z },
          backgroundColor: 'transparent',
          fontColor: 'white',
          fontSize: 10,
        });
      }
      // Zoom to first ~30 residues
      if (caAtoms.length > 0) {
        const maxResi = caAtoms.length >= 30 ? caAtoms[29].resi : caAtoms[caAtoms.length - 1].resi;
        viewer.zoomTo({ chain: firstChain, resi: { $lte: maxResi }, atom: 'CA' });
      }
    } else if (level === 'secondary') {
      // Cartoon with SS coloring
      viewer.setStyle({}, { cartoon: { color: 'white' } });
      viewer.setStyle({ ss: 'h' }, { cartoon: { color: 'red', thickness: 0.4 } });
      viewer.setStyle({ ss: 's' }, { cartoon: { color: '#ffcc00', arrows: true, thickness: 0.3 } });
      viewer.zoomTo();
    } else if (level === 'tertiary') {
      // Show only first chain with hydrophobicity coloring
      // Hide other chains
      if (chains.length > 1) {
        for (let i = 1; i < chains.length; i++) {
          viewer.setStyle({ chain: chains[i] }, {});
        }
      }
      viewer.setStyle({ chain: firstChain }, { cartoon: { color: 'white', opacity: 0.5 } });
      // Color by residue type (hydrophobicity)
      viewer.setStyle({ chain: firstChain, resn: ['ALA', 'VAL', 'LEU', 'ILE', 'PHE', 'TRP', 'MET', 'PRO'] }, { cartoon: { color: '#ccaa00' } });
      viewer.setStyle({ chain: firstChain, resn: ['SER', 'THR', 'ASN', 'GLN', 'TYR', 'CYS'] }, { cartoon: { color: '#00cc44' } });
      viewer.setStyle({ chain: firstChain, resn: ['LYS', 'ARG', 'HIS'] }, { cartoon: { color: '#4488ff' } });
      viewer.setStyle({ chain: firstChain, resn: ['ASP', 'GLU'] }, { cartoon: { color: '#ff4444' } });
      // Disulfide bonds
      viewer.setStyle({ chain: firstChain, resn: 'CYS', atom: 'SG' }, { sphere: { radius: 0.6, color: 'yellow' } });
      // Semi-transparent surface
      viewer.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.3, color: 'white' }, { chain: firstChain });
      viewer.zoomTo({ chain: firstChain });
    } else if (level === 'quaternary') {
      const chainColors = ['#ff4444', '#4488ff', '#44cc44', '#ffaa00', '#cc44ff', '#44ffcc'];
      // Color each chain differently with cartoon
      chains.forEach((chain, i) => {
        viewer.setStyle({ chain }, { cartoon: { color: chainColors[i % chainColors.length] } });
      });
      // Add surface per chain
      chains.forEach((chain, i) => {
        viewer.addSurface($3Dmol.SurfaceType.VDW, { opacity: 0.4, color: chainColors[i % chainColors.length] }, { chain });
      });
      // Label each chain
      chains.forEach((chain) => {
        const chainAtoms = viewer.getModel().selectedAtoms({ chain, atom: 'CA' });
        if (chainAtoms.length > 0) {
          // Pick middle CA atom for label position
          const mid = chainAtoms[Math.floor(chainAtoms.length / 2)];
          viewer.addLabel(`Chain ${chain}`, {
            position: { x: mid.x, y: mid.y, z: mid.z },
            backgroundColor: 'rgba(0,0,0,0.6)',
            fontColor: 'white',
            fontSize: 14,
            fontOpacity: 1,
          });
        }
      });
      viewer.zoomTo();
    }
  }

  function getLevelInfo(): { title: string; description: string; bonds: string } | null {
    if (structureLevel === 'full') return null;
    const infos = {
      primary: {
        title: t('Primary Structure', 'Primaerstruktur'),
        description: t(
          'The primary structure is the linear amino acid sequence. This is determined by the DNA/gene.',
          'Die Primaerstruktur ist die lineare Aminosaeure-Sequenz. Diese wird durch die DNA/das Gen bestimmt.'
        ),
        bonds: t(
          'Held together by peptide bonds (covalent) between amino acids.',
          'Zusammengehalten durch Peptidbindungen (kovalent) zwischen Aminosaeuren.'
        ),
      },
      secondary: {
        title: t('Secondary Structure', 'Sekundaerstruktur'),
        description: t(
          'Secondary structure = local folding patterns. Alpha helices (red spirals) and beta sheets (yellow arrows) are held together by hydrogen bonds between backbone NH and C=O.',
          'Sekundaerstruktur = lokale Faltungsmuster. Alpha-Helices (rote Spiralen) und Beta-Faltblaetter (gelbe Pfeile) werden durch Wasserstoffbruecken zwischen Rueckgrat-NH und C=O zusammengehalten.'
        ),
        bonds: t(
          'Stabilized by backbone hydrogen bonds (N-H...O=C).',
          'Stabilisiert durch Rueckgrat-Wasserstoffbruecken (N-H...O=C).'
        ),
      },
      tertiary: {
        title: t('Tertiary Structure', 'Tertiaerstruktur'),
        description: t(
          'Tertiary structure = the overall 3D shape of one polypeptide chain. Driven by: hydrophobic core formation, disulfide bonds (S-S), ionic interactions, hydrogen bonds between R-groups.',
          'Tertiaerstruktur = die gesamte 3D-Form einer Polypeptidkette. Angetrieben durch: hydrophoben Kern, Disulfidbindungen (S-S), ionische Wechselwirkungen, Wasserstoffbruecken zwischen R-Gruppen.'
        ),
        bonds: t(
          'Yellow = hydrophobic, Green = polar, Blue = positive, Red = negative. Yellow spheres = disulfide bonds.',
          'Gelb = hydrophob, Gruen = polar, Blau = positiv, Rot = negativ. Gelbe Kugeln = Disulfidbindungen.'
        ),
      },
      quaternary: {
        title: t('Quaternary Structure', 'Quartaerstruktur'),
        description: t(
          'Quaternary structure = arrangement of multiple polypeptide chains (subunits) into a functional protein complex. Example: Hemoglobin has 2 alpha and 2 beta subunits.',
          'Quartaerstruktur = Anordnung mehrerer Polypeptidketten (Untereinheiten) zu einem funktionellen Proteinkomplex. Beispiel: Haemoglobin hat 2 Alpha- und 2 Beta-Untereinheiten.'
        ),
        bonds: t(
          'Subunits held together by non-covalent interactions (hydrophobic, ionic, H-bonds) and sometimes disulfide bridges.',
          'Untereinheiten werden durch nicht-kovalente Wechselwirkungen (hydrophob, ionisch, H-Bruecken) und manchmal Disulfidbindungen zusammengehalten.'
        ),
      },
    };
    return infos[structureLevel];
  }

  function handleSelectProtein(p: ProteinEntry) {
    setSelectedProtein(p);
    loadProtein(p.pdb);
  }

  function handleLoadCustom() {
    const id = customPdb.trim().toUpperCase();
    if (id.length === 4) {
      setSelectedProtein({ pdb: id, name_en: id, name_de: id, description_en: 'Custom PDB', description_de: 'Benutzerdefinierte PDB' });
      loadProtein(id);
    }
  }

  function getSsLabel(ss: string): string {
    if (ss === 'h') return t('Alpha Helix', 'Alpha-Helix');
    if (ss === 's') return t('Beta Sheet', 'Beta-Faltblatt');
    return t('Coil / Loop', 'Schleife / Loop');
  }

  const DISPLAY_MODES: { key: DisplayMode; en: string; de: string }[] = [
    { key: 'cartoon', en: 'Cartoon', de: 'Cartoon' },
    { key: 'ballstick', en: 'Ball & Stick', de: 'Kugel-Stab' },
    { key: 'surface', en: 'Surface', de: 'Oberflaeche' },
    { key: 'ribbon', en: 'Ribbon', de: 'Band' },
    { key: 'wireframe', en: 'Wireframe', de: 'Drahtgitter' },
  ];

  const COLOR_MODES: { key: ColorMode; en: string; de: string }[] = [
    { key: 'spectrum', en: 'Rainbow', de: 'Regenbogen' },
    { key: 'chain', en: 'By Chain', de: 'Nach Kette' },
    { key: 'ss', en: 'Secondary Structure', de: 'Sekundaerstruktur' },
    { key: 'residueType', en: 'Residue Type', de: 'Aminosaeure-Typ' },
    { key: 'element', en: 'By Element (CPK)', de: 'Nach Element (CPK)' },
    { key: 'hydrophobicity', en: 'Hydrophobicity', de: 'Hydrophobizitaet' },
    { key: 'bfactor', en: 'B-factor (Flexibility)', de: 'B-Faktor (Flexibilitaet)' },
  ];

  return (
    <div className="pv-wrapper">
      <h3 style={{ color: '#00d4ff', fontSize: '1rem', marginBottom: 8 }}>
        {t('3D Protein Structure Viewer', '3D-Proteinstruktur-Betrachter')}
      </h3>

      <div className="protein-viewer-container">
        {/* Left controls */}
        <div className="pv-controls">
          {/* Protein list */}
          <div className="pv-section-label">{t('Select Protein', 'Protein waehlen')}</div>
          <div className="pv-protein-select">
            {PROTEIN_PDB.map(p => (
              <div
                key={p.pdb}
                className={`pv-protein-item ${selectedProtein.pdb === p.pdb ? 'active' : ''}`}
                onClick={() => handleSelectProtein(p)}
                title={lang === 'de' ? p.description_de : p.description_en}
              >
                <span className="pv-protein-pdb">{p.pdb}</span>{' '}
                {lang === 'de' ? p.name_de : p.name_en}
              </div>
            ))}
          </div>

          {/* Custom PDB */}
          <div className="pv-custom-row">
            <input
              className="pv-custom-input"
              placeholder={t('Custom PDB ID...', 'PDB-ID eingeben...')}
              value={customPdb}
              onChange={e => setCustomPdb(e.target.value.toUpperCase())}
              onKeyDown={e => e.key === 'Enter' && handleLoadCustom()}
              maxLength={4}
            />
            <button className="pv-load-btn" onClick={handleLoadCustom}>
              {t('Load', 'Laden')}
            </button>
          </div>

          {/* Display mode */}
          <div className="pv-section-label">{t('Display Mode', 'Anzeigemodus')}</div>
          <div className="pv-mode-btns">
            {DISPLAY_MODES.map(m => (
              <button
                key={m.key}
                className={`pv-mode-btn ${displayMode === m.key ? 'active' : ''}`}
                onClick={() => setDisplayMode(m.key)}
              >
                {lang === 'de' ? m.de : m.en}
              </button>
            ))}
          </div>

          {/* Color mode */}
          <div className="pv-section-label">{t('Coloring', 'Faerbung')}</div>
          <select
            className="pv-color-select"
            value={colorMode}
            onChange={e => setColorMode(e.target.value as ColorMode)}
          >
            {COLOR_MODES.map(c => (
              <option key={c.key} value={c.key}>{lang === 'de' ? c.de : c.en}</option>
            ))}
          </select>

          {/* Highlights */}
          <div className="pv-section-label">{t('Highlights', 'Hervorhebungen')}</div>
          <label className="pv-checkbox">
            <input type="checkbox" checked={showHelices} onChange={e => setShowHelices(e.target.checked)} />
            {t('Alpha Helices (red)', 'Alpha-Helices (rot)')}
          </label>
          <label className="pv-checkbox">
            <input type="checkbox" checked={showSheets} onChange={e => setShowSheets(e.target.checked)} />
            {t('Beta Sheets (yellow)', 'Beta-Faltblaetter (gelb)')}
          </label>
          <label className="pv-checkbox">
            <input type="checkbox" checked={showDisulfides} onChange={e => setShowDisulfides(e.target.checked)} />
            {t('Disulfide Bonds', 'Disulfidbindungen')}
          </label>
          <label className="pv-checkbox">
            <input type="checkbox" checked={showLigands} onChange={e => setShowLigands(e.target.checked)} />
            {t('Ligands / Cofactors', 'Liganden / Cofaktoren')}
          </label>
          <label className="pv-checkbox">
            <input type="checkbox" checked={showWater} onChange={e => setShowWater(e.target.checked)} />
            {t('Water Molecules', 'Wassermolekuele')}
          </label>
          <label className="pv-checkbox">
            <input type="checkbox" checked={spinning} onChange={e => setSpinning(e.target.checked)} />
            {t('Spin', 'Drehen')}
          </label>
        </div>

        {/* Viewer area */}
        <div className="pv-main">
          {/* Structure level selector */}
          <div className="pv-structure-levels">
            <button className={structureLevel === 'full' ? 'active' : ''} onClick={() => setStructureLevel('full')}>
              {t('Full View', 'Vollansicht')}
            </button>
            <button className={structureLevel === 'primary' ? 'active' : ''} onClick={() => setStructureLevel('primary')}>
              {t('Primary', 'Primaer')}
            </button>
            <button className={structureLevel === 'secondary' ? 'active' : ''} onClick={() => setStructureLevel('secondary')}>
              {t('Secondary', 'Sekundaer')}
            </button>
            <button className={structureLevel === 'tertiary' ? 'active' : ''} onClick={() => setStructureLevel('tertiary')}>
              {t('Tertiary', 'Tertiaer')}
            </button>
            <button className={structureLevel === 'quaternary' ? 'active' : ''} onClick={() => setStructureLevel('quaternary')}>
              {t('Quaternary', 'Quartaer')}
            </button>
          </div>

          <div className="pv-viewer-wrap">
            {loading && <div className="pv-loading">{t('Loading structure...', 'Lade Struktur...')}</div>}
            {error && <div className="pv-error">{error}</div>}
            <div
              ref={containerRef}
              className="pv-viewer"
              style={{ display: loading || error ? 'none' : 'block' }}
            />
          </div>

          {/* Info panel below viewer */}
          <div className="pv-info-row">
            {/* Hovered atom info */}
            <div className="pv-info-panel">
              <div className="pv-info-title">{t('Atom Info', 'Atom-Info')}</div>
              {hoveredAtom ? (
                <div className="pv-info-grid">
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Residue', 'Aminosaeure')}</span>
                    <span className="pv-info-value">{hoveredAtom.resn} {hoveredAtom.resi}</span>
                  </div>
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Chain', 'Kette')}</span>
                    <span className="pv-info-value">{hoveredAtom.chain || '-'}</span>
                  </div>
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Atom', 'Atom')}</span>
                    <span className="pv-info-value">{hoveredAtom.atom}</span>
                  </div>
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Structure', 'Struktur')}</span>
                    <span className="pv-info-value">{getSsLabel(hoveredAtom.ss)}</span>
                  </div>
                  <div className="pv-info-item">
                    <span className="pv-info-label">B-{t('factor', 'Faktor')}</span>
                    <span className="pv-info-value">{hoveredAtom.b.toFixed(1)}</span>
                  </div>
                </div>
              ) : (
                <div className="pv-info-hint">{t('Hover over the structure to see atom details', 'Fahre ueber die Struktur um Atom-Details zu sehen')}</div>
              )}
            </div>

            {/* Protein stats */}
            {proteinStats && (
              <div className="pv-info-panel">
                <div className="pv-info-title">
                  {lang === 'de' ? selectedProtein.name_de : selectedProtein.name_en}
                  <span className="pv-info-pdb">{selectedProtein.pdb}</span>
                </div>
                <div className="pv-info-desc">
                  {lang === 'de' ? selectedProtein.description_de : selectedProtein.description_en}
                </div>
                <div className="pv-info-grid">
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Residues', 'Reste')}</span>
                    <span className="pv-info-value">{proteinStats.totalResidues.toLocaleString()}</span>
                  </div>
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Chains', 'Ketten')}</span>
                    <span className="pv-info-value">{proteinStats.chains.join(', ') || '-'}</span>
                  </div>
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Est. MW', 'Gesch. MW')}</span>
                    <span className="pv-info-value">{(proteinStats.estimatedMW / 1000).toFixed(1)} kDa</span>
                  </div>
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Helices', 'Helices')}</span>
                    <span className="pv-info-value">{proteinStats.helixCount}</span>
                  </div>
                  <div className="pv-info-item">
                    <span className="pv-info-label">{t('Sheets', 'Faltblaetter')}</span>
                    <span className="pv-info-value">{proteinStats.sheetCount}</span>
                  </div>
                  {proteinStats.ligands.length > 0 && (
                    <div className="pv-info-item" style={{ gridColumn: 'span 2' }}>
                      <span className="pv-info-label">{t('Ligands', 'Liganden')}</span>
                      <span className="pv-info-value">{proteinStats.ligands.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Color legend */}
          {colorMode === 'residueType' && (
            <div className="pv-legend">
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#ccaa00' }} />{t('Hydrophobic', 'Hydrophob')}</span>
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#00cc44' }} />{t('Polar', 'Polar')}</span>
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#4488ff' }} />{t('Positive', 'Positiv')}</span>
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#ff4444' }} />{t('Negative', 'Negativ')}</span>
            </div>
          )}
          {colorMode === 'hydrophobicity' && (
            <div className="pv-legend">
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#ff4444' }} />{t('Hydrophobic', 'Hydrophob')}</span>
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#4488ff' }} />{t('Hydrophilic', 'Hydrophil')}</span>
            </div>
          )}
          {colorMode === 'ss' && (
            <div className="pv-legend">
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#ff4444' }} />{t('Helix', 'Helix')}</span>
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#4488ff' }} />{t('Sheet', 'Faltblatt')}</span>
              <span className="pv-legend-item"><span className="pv-legend-dot" style={{ background: '#cccccc' }} />{t('Coil', 'Schleife')}</span>
            </div>
          )}

          {/* Structure level info box */}
          {getLevelInfo() && (
            <div className="pv-level-info">
              <h4>{getLevelInfo()!.title}</h4>
              <p>{getLevelInfo()!.description}</p>
              <p className="pv-level-bonds">{getLevelInfo()!.bonds}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
