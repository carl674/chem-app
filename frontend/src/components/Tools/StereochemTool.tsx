import { useState, useEffect, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { getMoleculeSvg, getChirality } from '../../api/client';
import type { ChiralityInfo } from '../../types';

/* ══════════════════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════════════════ */

interface IsomerPair {
  a_smiles: string;
  a_name: string;
  b_smiles: string;
  b_name: string;
  formula: string;
}

interface IsomerType {
  type: string;
  type_en: string;
  type_de: string;
  definition_en: string;
  definition_de: string;
  identify_en: string;
  identify_de: string;
  pairs: IsomerPair[];
}

const ISOMER_EXAMPLES: IsomerType[] = [
  {
    type: 'chain',
    type_en: 'Chain Isomers',
    type_de: 'Kettenisomere',
    definition_en: 'Same molecular formula but different carbon chain arrangement.',
    definition_de: 'Gleiche Summenformel aber unterschiedliche Kohlenstoffkettenanordnung.',
    identify_en: 'Look for the same formula with different branching patterns in the carbon skeleton.',
    identify_de: 'Suche nach gleicher Formel mit unterschiedlichen Verzweigungsmustern im Kohlenstoffgeruest.',
    pairs: [
      { a_smiles: 'CCCC', a_name: 'Butane', b_smiles: 'CC(C)C', b_name: 'Isobutane', formula: 'C4H10' },
      { a_smiles: 'CCCCC', a_name: 'Pentane', b_smiles: 'CC(C)CC', b_name: 'Isopentane', formula: 'C5H12' },
    ],
  },
  {
    type: 'position',
    type_en: 'Position Isomers',
    type_de: 'Stellungsisomere',
    definition_en: 'Same functional group on different positions of the carbon chain.',
    definition_de: 'Gleiche funktionelle Gruppe an verschiedenen Positionen der Kette.',
    identify_en: 'Same functional group and carbon chain, but the group is attached at a different carbon.',
    identify_de: 'Gleiche funktionelle Gruppe und Kohlenstoffkette, aber die Gruppe ist an einem anderen Kohlenstoff befestigt.',
    pairs: [
      { a_smiles: 'CCCO', a_name: '1-Propanol', b_smiles: 'CC(O)C', b_name: '2-Propanol', formula: 'C3H8O' },
      { a_smiles: 'ClCCCC', a_name: '1-Chlorobutane', b_smiles: 'CC(Cl)CC', b_name: '2-Chlorobutane', formula: 'C4H9Cl' },
    ],
  },
  {
    type: 'functional',
    type_en: 'Functional Group Isomers',
    type_de: 'Funktionsgruppenisomere',
    definition_en: 'Same formula but different functional groups entirely.',
    definition_de: 'Gleiche Formel aber voellig verschiedene funktionelle Gruppen.',
    identify_en: 'Same molecular formula, but the atoms are connected to form different functional groups (e.g. alcohol vs ether).',
    identify_de: 'Gleiche Summenformel, aber die Atome sind zu verschiedenen funktionellen Gruppen verbunden (z.B. Alkohol vs. Ether).',
    pairs: [
      { a_smiles: 'CCO', a_name: 'Ethanol (alcohol)', b_smiles: 'COC', b_name: 'Dimethyl ether', formula: 'C2H6O' },
      { a_smiles: 'CCC=O', a_name: 'Propanal (aldehyde)', b_smiles: 'CC(=O)C', b_name: 'Acetone (ketone)', formula: 'C3H6O' },
    ],
  },
  {
    type: 'geometric',
    type_en: 'Geometric (cis/trans) Isomers',
    type_de: 'Geometrische (cis/trans) Isomere',
    definition_en: 'Same connectivity but different arrangement around a double bond or ring.',
    definition_de: 'Gleiche Verknuepfung aber verschiedene Anordnung um eine Doppelbindung oder Ring.',
    identify_en: 'Look for a C=C double bond with two different groups on each carbon. Check if higher-priority groups are on the same side (Z/cis) or opposite sides (E/trans).',
    identify_de: 'Suche nach einer C=C-Doppelbindung mit zwei verschiedenen Gruppen an jedem Kohlenstoff. Pruefe ob die hoeher priorisierten Gruppen auf derselben Seite (Z/cis) oder auf gegenueberliegenden Seiten (E/trans) sind.',
    pairs: [
      { a_smiles: 'C/C=C/C', a_name: '(E)-But-2-ene (trans)', b_smiles: 'C/C=C\\C', b_name: '(Z)-But-2-ene (cis)', formula: 'C4H8' },
    ],
  },
  {
    type: 'optical',
    type_en: 'Optical (R/S) Isomers',
    type_de: 'Optische (R/S) Isomere',
    definition_en: 'Non-superimposable mirror images (enantiomers) due to chiral centers.',
    definition_de: 'Nicht deckungsgleiche Spiegelbilder (Enantiomere) durch chirale Zentren.',
    identify_en: 'Look for a carbon atom bonded to four different groups. The two enantiomers rotate plane-polarized light in opposite directions.',
    identify_de: 'Suche nach einem Kohlenstoffatom, das an vier verschiedene Gruppen gebunden ist. Die beiden Enantiomere drehen polarisiertes Licht in entgegengesetzte Richtungen.',
    pairs: [
      { a_smiles: 'C[C@@H](N)C(=O)O', a_name: 'L-Alanine (S)', b_smiles: 'C[C@H](N)C(=O)O', b_name: 'D-Alanine (R)', formula: 'C3H7NO2' },
    ],
  },
];

const CIP_STEPS_EN = [
  { step: 1, title: 'Identify substituents', desc: 'Find the 4 different groups attached to the chiral center (the carbon with 4 different substituents).' },
  { step: 2, title: 'Rank by atomic number', desc: 'Assign priorities 1-4 based on atomic number of the directly attached atom. Highest atomic number = priority 1, lowest = priority 4. If tied, move to the next atom outward.' },
  { step: 3, title: 'Orient the molecule', desc: 'Orient the molecule so that the group with priority 4 (lowest) points away from you.' },
  { step: 4, title: 'Determine R or S', desc: 'Trace a path from priority 1 to 2 to 3. If the path is clockwise, the configuration is R (rectus). If counterclockwise, it is S (sinister).' },
];

const CIP_STEPS_DE = [
  { step: 1, title: 'Substituenten identifizieren', desc: 'Finde die 4 verschiedenen Gruppen, die am chiralen Zentrum gebunden sind (dem Kohlenstoff mit 4 verschiedenen Substituenten).' },
  { step: 2, title: 'Nach Ordnungszahl ordnen', desc: 'Weise Prioritaeten 1-4 basierend auf der Ordnungszahl des direkt gebundenen Atoms zu. Hoechste Ordnungszahl = Prioritaet 1, niedrigste = Prioritaet 4. Bei Gleichheit zum naechsten Atom weitergehen.' },
  { step: 3, title: 'Molekuel ausrichten', desc: 'Richte das Molekuel so aus, dass die Gruppe mit Prioritaet 4 (niedrigste) von dir weg zeigt.' },
  { step: 4, title: 'R oder S bestimmen', desc: 'Verfolge einen Pfad von Prioritaet 1 zu 2 zu 3. Wenn der Pfad im Uhrzeigersinn verlaeuft, ist die Konfiguration R (rectus). Wenn gegen den Uhrzeigersinn, ist es S (sinister).' },
];

const EZ_STEPS_EN = [
  { step: 1, title: 'Find the double bond', desc: 'Identify the C=C double bond. Each carbon of the double bond has two substituents.' },
  { step: 2, title: 'Rank substituents on each carbon', desc: 'For each carbon of C=C, rank its two substituents by CIP priority (higher atomic number = higher priority).' },
  { step: 3, title: 'Compare positions', desc: 'Look at where the higher-priority group on each carbon lies relative to the double bond.' },
  { step: 4, title: 'Assign E or Z', desc: 'If the two higher-priority groups are on the same side: Z (zusammen = together). If on opposite sides: E (entgegen = opposite).' },
];

const EZ_STEPS_DE = [
  { step: 1, title: 'Doppelbindung finden', desc: 'Identifiziere die C=C-Doppelbindung. Jedes Kohlenstoffatom der Doppelbindung hat zwei Substituenten.' },
  { step: 2, title: 'Substituenten an jedem C ordnen', desc: 'Ordne fuer jedes C der C=C-Bindung die zwei Substituenten nach CIP-Prioritaet (hoehere Ordnungszahl = hoehere Prioritaet).' },
  { step: 3, title: 'Positionen vergleichen', desc: 'Schaue wo die hoeher priorisierte Gruppe an jedem Kohlenstoff relativ zur Doppelbindung liegt.' },
  { step: 4, title: 'E oder Z zuordnen', desc: 'Wenn die beiden hoeherprioren Gruppen auf derselben Seite sind: Z (zusammen). Wenn auf gegenueberliegenden Seiten: E (entgegen).' },
];

interface QuizQuestion {
  smiles: string;
  name: string;
  question_en: string;
  question_de: string;
  options: string[];
  answer: number; // index
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  { smiles: 'C[C@@H](O)CC', name: '(S)-2-Butanol', question_en: 'What is the configuration of the chiral center?', question_de: 'Welche Konfiguration hat das chirale Zentrum?', options: ['R', 'S', 'No chiral center', 'Meso'], answer: 1 },
  { smiles: 'C[C@H](O)CC', name: '(R)-2-Butanol', question_en: 'What is the configuration of the chiral center?', question_de: 'Welche Konfiguration hat das chirale Zentrum?', options: ['R', 'S', 'No chiral center', 'Meso'], answer: 0 },
  { smiles: 'C[C@@H](N)C(=O)O', name: 'L-Alanine', question_en: 'What is the R/S configuration?', question_de: 'Welche R/S-Konfiguration liegt vor?', options: ['R', 'S'], answer: 1 },
  { smiles: 'C[C@H](N)C(=O)O', name: 'D-Alanine', question_en: 'What is the R/S configuration?', question_de: 'Welche R/S-Konfiguration liegt vor?', options: ['R', 'S'], answer: 0 },
  { smiles: 'O[C@@H](Cl)F', name: 'Chlorofluoromethanol', question_en: 'How many stereocenters are present?', question_de: 'Wie viele Stereozentren sind vorhanden?', options: ['0', '1', '2', '3'], answer: 1 },
  { smiles: 'C/C=C/C', name: '(E)-2-Butene', question_en: 'Is this the E or Z isomer?', question_de: 'Ist dies das E- oder Z-Isomer?', options: ['E (trans)', 'Z (cis)'], answer: 0 },
  { smiles: 'C/C=C\\C', name: '(Z)-2-Butene', question_en: 'Is this the E or Z isomer?', question_de: 'Ist dies das E- oder Z-Isomer?', options: ['E (trans)', 'Z (cis)'], answer: 1 },
  { smiles: 'ClC=CCl', name: '1,2-Dichloroethene', question_en: 'Can this molecule show geometric (E/Z) isomerism?', question_de: 'Kann dieses Molekuel geometrische (E/Z) Isomerie zeigen?', options: ['Yes', 'No'], answer: 0 },
  { smiles: 'CC(C)C', name: 'Isobutane', question_en: 'How many stereocenters are present?', question_de: 'Wie viele Stereozentren sind vorhanden?', options: ['0', '1', '2', '3'], answer: 0 },
  { smiles: 'O[C@H]1CCCC[C@@H]1O', name: 'trans-1,2-Cyclohexanediol', question_en: 'How many stereocenters are present?', question_de: 'Wie viele Stereozentren sind vorhanden?', options: ['0', '1', '2', '3'], answer: 2 },
  { smiles: 'C[C@H](Br)[C@@H](Br)C', name: '2,3-Dibromobutane', question_en: 'How many stereocenters does this molecule have?', question_de: 'Wie viele Stereozentren hat dieses Molekuel?', options: ['0', '1', '2', '3'], answer: 2 },
  { smiles: 'C[C@@H](F)Cl', name: '(S)-1-Chloro-1-fluoroethane', question_en: 'What is the configuration?', question_de: 'Welche Konfiguration liegt vor?', options: ['R', 'S'], answer: 1 },
  { smiles: 'C[C@H](F)Cl', name: '(R)-1-Chloro-1-fluoroethane', question_en: 'What is the configuration?', question_de: 'Welche Konfiguration liegt vor?', options: ['R', 'S'], answer: 0 },
  { smiles: 'OC(=O)[C@@H](N)CC(=O)O', name: 'L-Aspartic acid', question_en: 'What is the R/S configuration of the chiral center?', question_de: 'Welche R/S-Konfiguration hat das chirale Zentrum?', options: ['R', 'S'], answer: 1 },
  { smiles: 'C(=C\\Cl)/Cl', name: 'cis-1,2-Dichloroethene', question_en: 'Is this E or Z?', question_de: 'Ist dies E oder Z?', options: ['E (trans)', 'Z (cis)'], answer: 1 },
  { smiles: 'CC=CC', name: '2-Butene (no stereo)', question_en: 'Does this SMILES specify a definite geometric isomer?', question_de: 'Gibt dieses SMILES ein bestimmtes geometrisches Isomer an?', options: ['Yes', 'No'], answer: 1 },
];

interface FischerExample {
  name_en: string;
  name_de: string;
  smiles: string;
  fischer_lines: string[];
  explanation_en: string;
  explanation_de: string;
}

const FISCHER_EXAMPLES: FischerExample[] = [
  {
    name_en: 'D-Alanine',
    name_de: 'D-Alanin',
    smiles: 'C[C@H](N)C(=O)O',
    fischer_lines: [
      '    COOH',
      '     |',
      'H2N-C-H',
      '     |',
      '    CH3',
    ],
    explanation_en: 'In Fischer projection, the horizontal bonds (NH2, H) come toward the viewer, while vertical bonds (COOH, CH3) go away. The amino group is on the left for D-alanine.',
    explanation_de: 'In der Fischer-Projektion zeigen die horizontalen Bindungen (NH2, H) zum Betrachter, waehrend die vertikalen Bindungen (COOH, CH3) weg zeigen. Die Aminogruppe ist links fuer D-Alanin.',
  },
  {
    name_en: 'L-Alanine',
    name_de: 'L-Alanin',
    smiles: 'C[C@@H](N)C(=O)O',
    fischer_lines: [
      '    COOH',
      '     |',
      '  H-C-NH2',
      '     |',
      '    CH3',
    ],
    explanation_en: 'L-Alanine is the mirror image of D-Alanine. The amino group is on the right in the Fischer projection.',
    explanation_de: 'L-Alanin ist das Spiegelbild von D-Alanin. Die Aminogruppe ist in der Fischer-Projektion rechts.',
  },
  {
    name_en: 'D-Glucose',
    name_de: 'D-Glucose',
    smiles: 'OC[C@@H](O)[C@H](O)[C@@H](O)[C@H](O)C=O',
    fischer_lines: [
      '      CHO',
      '       |',
      '  H ---C--- OH',
      '       |',
      ' HO ---C--- H',
      '       |',
      '  H ---C--- OH',
      '       |',
      '  H ---C--- OH',
      '       |',
      '     CH2OH',
    ],
    explanation_en: 'D-Glucose has the OH group on the right at the bottom-most chiral center (C5). This is the defining feature of D-sugars in Fischer projections.',
    explanation_de: 'D-Glucose hat die OH-Gruppe am untersten chiralen Zentrum (C5) rechts. Dies ist das definierende Merkmal von D-Zuckern in Fischer-Projektionen.',
  },
  {
    name_en: 'L-Glucose',
    name_de: 'L-Glucose',
    smiles: 'OC[C@H](O)[C@@H](O)[C@H](O)[C@@H](O)C=O',
    fischer_lines: [
      '      CHO',
      '       |',
      ' HO ---C--- H',
      '       |',
      '  H ---C--- OH',
      '       |',
      ' HO ---C--- H',
      '       |',
      ' HO ---C--- H',
      '       |',
      '     CH2OH',
    ],
    explanation_en: 'L-Glucose is the mirror image of D-Glucose. The OH at C5 is on the left, making it an L-sugar.',
    explanation_de: 'L-Glucose ist das Spiegelbild von D-Glucose. Die OH-Gruppe an C5 ist links, was sie zu einem L-Zucker macht.',
  },
];

/* ══════════════════════════════════════════════════════════
   STYLES
   ══════════════════════════════════════════════════════════ */

const s: Record<string, React.CSSProperties> = {
  container: { maxWidth: 960 },
  heading: { color: '#00d4ff', fontSize: '1.5rem', marginBottom: 16 },
  tabs: { display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' },
  tab: {
    background: '#101024', border: '1px solid #1c1c38', color: '#888',
    padding: '7px 16px', borderRadius: 6, fontSize: '0.82rem', fontWeight: 600,
    cursor: 'pointer', transition: 'all 0.12s',
  },
  tabActive: { color: '#00d4ff', borderColor: '#00d4ff', background: '#0a0a20' },
  panel: {
    background: '#101024', border: '1px solid #1c1c38', borderRadius: 10, padding: 20,
  },
  card: {
    background: '#080814', border: '1px solid #1a1a30', borderRadius: 10,
    padding: 16, marginBottom: 16,
  },
  cardTitle: { color: '#00d4ff', fontSize: '1.05rem', fontWeight: 700, marginBottom: 6 },
  cardDef: { color: '#aab', fontSize: '0.85rem', lineHeight: 1.5, marginBottom: 10 },
  cardIdentify: { color: '#778', fontSize: '0.78rem', fontStyle: 'italic', marginBottom: 12 },
  pairRow: {
    display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' as const,
    justifyContent: 'center',
  },
  pairBox: {
    background: '#0a0a1a', border: '1px solid #1a1a30', borderRadius: 8,
    padding: 12, textAlign: 'center' as const, minWidth: 180, flex: '1 1 200px', maxWidth: 300,
  },
  pairName: { color: '#ccc', fontSize: '0.88rem', fontWeight: 600, marginBottom: 4 },
  pairSmiles: { color: '#556', fontSize: '0.72rem', fontFamily: 'monospace', marginBottom: 8 },
  formulaBadge: {
    display: 'inline-block', background: '#1a1a34', color: '#00d4ff',
    padding: '2px 10px', borderRadius: 12, fontSize: '0.75rem', fontFamily: 'monospace',
    fontWeight: 700, marginBottom: 8,
  },
  vs: { color: '#556', fontWeight: 700, fontSize: '1.2rem', alignSelf: 'center' },
  svgWrap: {
    background: '#fff', borderRadius: 6, display: 'inline-block', padding: 4,
    minHeight: 120, minWidth: 160,
  },
  input: {
    background: '#080814', border: '1px solid #222244', borderRadius: 6,
    color: '#e0e0e0', padding: '8px 14px', fontSize: '0.9rem', outline: 'none',
    width: '100%', boxSizing: 'border-box' as const, fontFamily: 'monospace',
  },
  btn: {
    background: '#00d4ff', color: '#060610', border: 'none', borderRadius: 6,
    padding: '8px 20px', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem',
    transition: 'all 0.15s',
  },
  btnOutline: {
    background: '#1a1a34', border: '1px solid #222244', color: '#00d4ff',
    borderRadius: 6, padding: '8px 20px', fontWeight: 700, cursor: 'pointer',
    fontSize: '0.85rem', transition: 'all 0.12s',
  },
  stepCard: {
    background: '#0a0a1a', border: '1px solid #1a1a30', borderRadius: 8,
    padding: '12px 16px', marginBottom: 8,
  },
  stepNum: {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: 26, height: 26, borderRadius: '50%', background: '#00d4ff', color: '#060610',
    fontWeight: 800, fontSize: '0.82rem', marginRight: 10, flexShrink: 0,
  },
  stepTitle: { color: '#ccc', fontWeight: 700, fontSize: '0.88rem' },
  stepDesc: { color: '#889', fontSize: '0.82rem', marginTop: 4, lineHeight: 1.5 },
  resultBox: {
    background: '#0a1a10', border: '1px solid #1a3a1a', borderRadius: 6,
    padding: '12px 16px', marginTop: 14,
  },
  resultLabel: {
    color: '#667', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
  },
  resultVal: { color: '#00d4ff', fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 700 },
  errorBox: {
    background: '#1a0a0a', border: '1px solid #3a1a1a', borderRadius: 6,
    padding: '10px 16px', marginTop: 10, color: '#ff6b6b', fontSize: '0.85rem',
  },
  quizOption: {
    background: '#0a0a1a', border: '1px solid #222244', borderRadius: 6,
    padding: '10px 16px', cursor: 'pointer', color: '#ccc', fontSize: '0.88rem',
    fontWeight: 600, transition: 'all 0.12s', width: '100%', textAlign: 'left' as const,
  },
  quizCorrect: { borderColor: '#4caf50', background: '#0a1a10', color: '#4caf50' },
  quizWrong: { borderColor: '#ff6b6b', background: '#1a0a0a', color: '#ff6b6b' },
  quizScore: {
    background: '#1a1a34', borderRadius: 8, padding: '8px 16px', display: 'inline-flex',
    alignItems: 'center', gap: 8, fontSize: '0.88rem', color: '#ccc', marginBottom: 14,
  },
  fischerPre: {
    fontFamily: 'monospace', fontSize: '0.95rem', color: '#e0e0e0', lineHeight: 1.6,
    background: '#0a0a1a', padding: 16, borderRadius: 8, border: '1px solid #1a1a30',
    whiteSpace: 'pre' as const, overflowX: 'auto' as const,
  },
  treeNode: {
    background: '#0a0a1a', border: '1px solid #1a1a30', borderRadius: 8,
    padding: '6px 14px', fontSize: '0.8rem', color: '#ccc', fontWeight: 600,
    display: 'inline-block', textAlign: 'center' as const,
  },
  treeNodeHighlight: {
    background: '#0a1428', border: '1px solid #00d4ff40', borderRadius: 8,
    padding: '6px 14px', fontSize: '0.8rem', color: '#00d4ff', fontWeight: 700,
    display: 'inline-block', textAlign: 'center' as const,
  },
};

/* ══════════════════════════════════════════════════════════
   SVG CACHE HOOK
   ══════════════════════════════════════════════════════════ */

function useSvgCache() {
  const [cache, setCache] = useState<Record<string, string>>({});

  const fetchSvg = useCallback((smiles: string) => {
    if (cache[smiles]) return;
    getMoleculeSvg(smiles, 260, 180)
      .then(svg => setCache(prev => ({ ...prev, [smiles]: svg })))
      .catch(() => setCache(prev => ({ ...prev, [smiles]: '' })));
  }, [cache]);

  return { cache, fetchSvg };
}

/* ══════════════════════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════════════════════ */

type SubTab = 'isomers' | 'rs' | 'ez' | 'quiz' | 'fischer';

export default function StereochemTool() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [subTab, setSubTab] = useState<SubTab>('isomers');

  const subTabs: { id: SubTab; en: string; de: string }[] = [
    { id: 'isomers', en: 'Isomer Types', de: 'Isomertypen' },
    { id: 'rs', en: 'R/S Configuration', de: 'R/S-Konfiguration' },
    { id: 'ez', en: 'E/Z Configuration', de: 'E/Z-Konfiguration' },
    { id: 'quiz', en: 'Chirality Quiz', de: 'Chiralitaets-Quiz' },
    { id: 'fischer', en: 'Fischer Projections', de: 'Fischer-Projektionen' },
  ];

  return (
    <div style={s.container}>
      <h2 style={s.heading}>{de ? 'Stereochemie & Isomere' : 'Stereochemistry & Isomers'}</h2>
      <div style={s.tabs}>
        {subTabs.map(t => (
          <button
            key={t.id}
            style={{ ...s.tab, ...(subTab === t.id ? s.tabActive : {}) }}
            onClick={() => setSubTab(t.id)}
          >
            {de ? t.de : t.en}
          </button>
        ))}
      </div>
      <div style={s.panel}>
        {subTab === 'isomers' && <IsomerTypesSection />}
        {subTab === 'rs' && <RSSection />}
        {subTab === 'ez' && <EZSection />}
        {subTab === 'quiz' && <QuizSection />}
        {subTab === 'fischer' && <FischerSection />}
      </div>
    </div>
  );
}

/* ── 1. Isomer Types Reference ── */
function IsomerTypesSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const { cache, fetchSvg } = useSvgCache();
  const [expandedType, setExpandedType] = useState<string | null>('chain');

  // Preload SVGs for expanded type
  useEffect(() => {
    if (!expandedType) return;
    const iso = ISOMER_EXAMPLES.find(i => i.type === expandedType);
    if (!iso) return;
    for (const pair of iso.pairs) {
      fetchSvg(pair.a_smiles);
      fetchSvg(pair.b_smiles);
    }
  }, [expandedType, fetchSvg]);

  return (
    <div>
      {/* Classification tree */}
      <div style={{ marginBottom: 20, textAlign: 'center' }}>
        <div style={{ marginBottom: 8 }}>
          <span style={s.treeNodeHighlight}>{de ? 'Isomere' : 'Isomers'}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginBottom: 4 }}>
          <div style={{ borderLeft: '2px solid #333', height: 20, marginLeft: 'auto', marginRight: 'auto' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <span style={s.treeNode}>{de ? 'Konstitutions-isomere' : 'Structural Isomers'}</span>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              {['chain', 'position', 'functional'].map(t => {
                const iso = ISOMER_EXAMPLES.find(i => i.type === t)!;
                return (
                  <button
                    key={t}
                    onClick={() => setExpandedType(expandedType === t ? null : t)}
                    style={{
                      ...(expandedType === t ? s.treeNodeHighlight : s.treeNode),
                      cursor: 'pointer', border: expandedType === t ? '1px solid #00d4ff' : '1px solid #1a1a30',
                      fontSize: '0.72rem',
                    }}
                  >
                    {de ? iso.type_de : iso.type_en}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <span style={s.treeNode}>{de ? 'Stereoisomere' : 'Stereoisomers'}</span>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              {['geometric', 'optical'].map(t => {
                const iso = ISOMER_EXAMPLES.find(i => i.type === t)!;
                return (
                  <button
                    key={t}
                    onClick={() => setExpandedType(expandedType === t ? null : t)}
                    style={{
                      ...(expandedType === t ? s.treeNodeHighlight : s.treeNode),
                      cursor: 'pointer', border: expandedType === t ? '1px solid #00d4ff' : '1px solid #1a1a30',
                      fontSize: '0.72rem',
                    }}
                  >
                    {de ? iso.type_de : iso.type_en}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Expanded isomer type detail */}
      {expandedType && (() => {
        const iso = ISOMER_EXAMPLES.find(i => i.type === expandedType);
        if (!iso) return null;
        return (
          <div style={s.card}>
            <div style={s.cardTitle}>{de ? iso.type_de : iso.type_en}</div>
            <div style={s.cardDef}>{de ? iso.definition_de : iso.definition_en}</div>
            <div style={s.cardIdentify}>
              <strong>{de ? 'Erkennung: ' : 'How to identify: '}</strong>
              {de ? iso.identify_de : iso.identify_en}
            </div>
            {iso.pairs.map((pair, pi) => (
              <div key={pi} style={{ marginBottom: pi < iso.pairs.length - 1 ? 16 : 0 }}>
                <div style={{ textAlign: 'center', marginBottom: 8 }}>
                  <span style={s.formulaBadge}>{pair.formula}</span>
                </div>
                <div style={s.pairRow}>
                  <div style={s.pairBox}>
                    <div style={s.pairName}>{pair.a_name}</div>
                    <div style={s.pairSmiles}>{pair.a_smiles}</div>
                    <div style={s.svgWrap}>
                      {cache[pair.a_smiles]
                        ? <div dangerouslySetInnerHTML={{ __html: cache[pair.a_smiles] }} />
                        : <div style={{ color: '#889', fontSize: '0.78rem', padding: 20 }}>Loading...</div>}
                    </div>
                  </div>
                  <span style={s.vs}>vs</span>
                  <div style={s.pairBox}>
                    <div style={s.pairName}>{pair.b_name}</div>
                    <div style={s.pairSmiles}>{pair.b_smiles}</div>
                    <div style={s.svgWrap}>
                      {cache[pair.b_smiles]
                        ? <div dangerouslySetInnerHTML={{ __html: cache[pair.b_smiles] }} />
                        : <div style={{ color: '#889', fontSize: '0.78rem', padding: 20 }}>Loading...</div>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      })()}

      {/* All types as collapsed cards */}
      {!expandedType && (
        <div style={{ color: '#667', fontSize: '0.85rem', textAlign: 'center', padding: 20 }}>
          {de ? 'Klicke auf einen Isomertyp im Diagramm oben, um Details und Beispiele zu sehen.' : 'Click an isomer type in the diagram above to see details and examples.'}
        </div>
      )}
    </div>
  );
}

/* ── 2. R/S Configuration Determiner ── */
function RSSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [smiles, setSmiles] = useState('C[C@@H](O)CC');
  const [result, setResult] = useState<ChiralityInfo | null>(null);
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const steps = de ? CIP_STEPS_DE : CIP_STEPS_EN;

  const analyze = useCallback(async () => {
    if (!smiles.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    setSvg('');
    try {
      const [chiral, svgData] = await Promise.all([
        getChirality(smiles.trim()),
        getMoleculeSvg(smiles.trim(), 350, 260,
          false,
          undefined),
      ]);
      setResult(chiral);
      setSvg(svgData);

      // If chirality centers found, re-fetch SVG with highlight
      if (chiral.centers.length > 0) {
        const highlightAtoms = chiral.centers.map(c => c.atom_index);
        const highlightedSvg = await getMoleculeSvg(smiles.trim(), 350, 260, false, highlightAtoms);
        setSvg(highlightedSvg);
      }
    } catch {
      setError(de ? 'Fehler bei der Analyse. Bitte SMILES ueberpruefen.' : 'Error analyzing molecule. Please check SMILES.');
    }
    setLoading(false);
  }, [smiles, de]);

  return (
    <div>
      <div style={{ marginBottom: 14, fontSize: '0.85rem', color: '#889' }}>
        {de
          ? 'Gib einen SMILES-String mit einem chiralen Zentrum ein, um die R/S-Konfiguration zu bestimmen.'
          : 'Enter a SMILES string with a chiral center to determine R/S configuration.'}
      </div>

      {/* CIP steps reference */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: '#aab', fontSize: '0.88rem', fontWeight: 700, marginBottom: 10 }}>
          {de ? 'Cahn-Ingold-Prelog (CIP) Regeln:' : 'Cahn-Ingold-Prelog (CIP) Rules:'}
        </div>
        {steps.map(st => (
          <div key={st.step} style={s.stepCard}>
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <span style={s.stepNum}>{st.step}</span>
              <div>
                <div style={s.stepTitle}>{st.title}</div>
                <div style={s.stepDesc}>{st.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <input
          style={{ ...s.input, flex: 1, minWidth: 200 }}
          value={smiles}
          onChange={e => setSmiles(e.target.value)}
          placeholder="e.g. C[C@@H](O)CC"
          onKeyDown={e => e.key === 'Enter' && analyze()}
        />
        <button style={{ ...s.btn, opacity: loading ? 0.5 : 1 }} onClick={analyze} disabled={loading}>
          {loading ? (de ? 'Analyse...' : 'Analyzing...') : (de ? 'Analysieren' : 'Analyze')}
        </button>
      </div>

      {error && <div style={s.errorBox}>{error}</div>}

      {result && (
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          {/* SVG */}
          {svg && (
            <div style={{ ...s.svgWrap, padding: 8 }}>
              <div dangerouslySetInnerHTML={{ __html: svg }} />
            </div>
          )}

          {/* Results */}
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={s.resultBox}>
              <div style={s.resultLabel}>{de ? 'Chirale Zentren' : 'Chiral Centers'}</div>
              <div style={s.resultVal}>{result.num_chiral_centers}</div>
            </div>
            {result.centers.map((c, ci) => (
              <div key={ci} style={{ ...s.resultBox, marginTop: 10 }}>
                <div style={s.resultLabel}>
                  {de ? `Zentrum ${ci + 1}: ${c.atom_label}` : `Center ${ci + 1}: ${c.atom_label}`}
                </div>
                <div style={{ ...s.resultVal, fontSize: '1.4rem' }}>{c.configuration}</div>
                {c.neighbors.length > 0 && (
                  <div style={{ marginTop: 6, fontSize: '0.82rem', color: '#889' }}>
                    <strong>{de ? 'Nachbarn: ' : 'Neighbors: '}</strong>
                    {c.neighbors.map(n => n.label).join(', ')}
                  </div>
                )}
              </div>
            ))}
            {result.is_meso && (
              <div style={{ ...s.resultBox, borderColor: '#3a3a1a', background: '#1a1a0a', marginTop: 10 }}>
                <span style={{ color: '#ffb74d', fontWeight: 700 }}>
                  {de ? 'Meso-Verbindung erkannt' : 'Meso compound detected'}
                </span>
                <div style={{ color: '#889', fontSize: '0.82rem', marginTop: 4 }}>
                  {de
                    ? 'Diese Verbindung hat chirale Zentren, aber eine interne Spiegelebene macht sie optisch inaktiv.'
                    : 'This compound has chiral centers but an internal mirror plane makes it optically inactive.'}
                </div>
              </div>
            )}
            <div style={{ ...s.resultBox, marginTop: 10 }}>
              <div style={s.resultLabel}>{de ? 'Optische Aktivitaet' : 'Optical Activity'}</div>
              <div style={{ color: result.has_optical_activity ? '#4caf50' : '#ff6b6b', fontWeight: 700 }}>
                {result.has_optical_activity
                  ? (de ? 'Ja - optisch aktiv' : 'Yes - optically active')
                  : (de ? 'Nein - optisch inaktiv' : 'No - optically inactive')}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── 3. E/Z Configuration Determiner ── */
function EZSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const { cache, fetchSvg } = useSvgCache();

  const steps = de ? EZ_STEPS_DE : EZ_STEPS_EN;

  // E/Z examples
  const examples = [
    { smiles: 'C/C=C/C', name: de ? '(E)-2-Buten (trans)' : '(E)-2-Butene (trans)', label: 'E' },
    { smiles: 'C/C=C\\C', name: de ? '(Z)-2-Buten (cis)' : '(Z)-2-Butene (cis)', label: 'Z' },
    { smiles: '/C=C\\Cl', name: de ? '(Z)-1-Chlorpropen' : '(Z)-1-Chloropropene', label: 'Z' },
    { smiles: '/C=C/Cl', name: de ? '(E)-1-Chlorpropen' : '(E)-1-Chloropropene', label: 'E' },
  ];

  useEffect(() => {
    for (const ex of examples) {
      fetchSvg(ex.smiles);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div style={{ marginBottom: 14, fontSize: '0.85rem', color: '#889' }}>
        {de
          ? 'Die E/Z-Nomenklatur beschreibt die Konfiguration um eine Doppelbindung nach CIP-Prioritaet.'
          : 'E/Z nomenclature describes configuration around a double bond using CIP priority rules.'}
      </div>

      {/* E/Z steps */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: '#aab', fontSize: '0.88rem', fontWeight: 700, marginBottom: 10 }}>
          {de ? 'Schritte zur E/Z-Bestimmung:' : 'Steps to Determine E/Z:'}
        </div>
        {steps.map(st => (
          <div key={st.step} style={s.stepCard}>
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <span style={s.stepNum}>{st.step}</span>
              <div>
                <div style={s.stepTitle}>{st.title}</div>
                <div style={s.stepDesc}>{st.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Key difference box */}
      <div style={{ ...s.card, display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ flex: 1, minWidth: 200, textAlign: 'center' }}>
          <div style={{ color: '#4caf50', fontWeight: 800, fontSize: '1.2rem', marginBottom: 4 }}>Z (zusammen)</div>
          <div style={{ color: '#889', fontSize: '0.82rem' }}>
            {de ? 'Hoehere Prioritaet auf gleicher Seite' : 'Higher priority on same side'}
          </div>
          <div style={{ fontSize: '2rem', marginTop: 8 }}>
            <span style={{ color: '#00d4ff' }}>H</span>
            <span style={{ color: '#556' }}>\</span>
            <span style={{ color: '#889' }}>/</span>
            <span style={{ color: '#ff8a65' }}>CH3</span>
          </div>
          <div style={{ color: '#556', fontSize: '0.9rem' }}>C=C</div>
          <div style={{ fontSize: '2rem' }}>
            <span style={{ color: '#ff8a65' }}>CH3</span>
            <span style={{ color: '#556' }}>/</span>
            <span style={{ color: '#889' }}>\</span>
            <span style={{ color: '#00d4ff' }}>H</span>
          </div>
        </div>
        <div style={{ color: '#556', fontSize: '1.4rem', fontWeight: 700, alignSelf: 'center' }}>vs</div>
        <div style={{ flex: 1, minWidth: 200, textAlign: 'center' }}>
          <div style={{ color: '#ff8a65', fontWeight: 800, fontSize: '1.2rem', marginBottom: 4 }}>E (entgegen)</div>
          <div style={{ color: '#889', fontSize: '0.82rem' }}>
            {de ? 'Hoehere Prioritaet auf gegenueberliegender Seite' : 'Higher priority on opposite sides'}
          </div>
          <div style={{ fontSize: '2rem', marginTop: 8 }}>
            <span style={{ color: '#ff8a65' }}>CH3</span>
            <span style={{ color: '#556' }}>\</span>
            <span style={{ color: '#889' }}>/</span>
            <span style={{ color: '#ff8a65' }}>CH3</span>
          </div>
          <div style={{ color: '#556', fontSize: '0.9rem' }}>C=C</div>
          <div style={{ fontSize: '2rem' }}>
            <span style={{ color: '#00d4ff' }}>H</span>
            <span style={{ color: '#556' }}>/</span>
            <span style={{ color: '#889' }}>\</span>
            <span style={{ color: '#00d4ff' }}>H</span>
          </div>
        </div>
      </div>

      {/* Example molecules */}
      <div style={{ marginTop: 16 }}>
        <div style={{ color: '#aab', fontSize: '0.88rem', fontWeight: 700, marginBottom: 10 }}>
          {de ? 'Beispiele:' : 'Examples:'}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
          {examples.map((ex, i) => (
            <div key={i} style={s.pairBox}>
              <div style={{
                display: 'inline-block',
                background: ex.label === 'Z' ? '#0a1a10' : '#1a0a0a',
                color: ex.label === 'Z' ? '#4caf50' : '#ff8a65',
                padding: '2px 10px', borderRadius: 12, fontSize: '0.75rem', fontWeight: 800, marginBottom: 6,
              }}>
                {ex.label}
              </div>
              <div style={s.pairName}>{ex.name}</div>
              <div style={s.pairSmiles}>{ex.smiles}</div>
              <div style={s.svgWrap}>
                {cache[ex.smiles]
                  ? <div dangerouslySetInnerHTML={{ __html: cache[ex.smiles] }} />
                  : <div style={{ color: '#889', fontSize: '0.78rem', padding: 20 }}>Loading...</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 4. Chirality Practice Quiz ── */
function QuizSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const { cache, fetchSvg } = useSvgCache();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [questionOrder, setQuestionOrder] = useState<number[]>(() =>
    Array.from({ length: QUIZ_QUESTIONS.length }, (_, i) => i).sort(() => Math.random() - 0.5)
  );

  const q = QUIZ_QUESTIONS[questionOrder[currentIdx]];

  useEffect(() => {
    if (q) fetchSvg(q.smiles);
  }, [currentIdx, q, fetchSvg]);

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    setAnswered(prev => prev + 1);
    if (optIdx === q.answer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx + 1 >= questionOrder.length) {
      // Reset quiz
      setQuestionOrder(Array.from({ length: QUIZ_QUESTIONS.length }, (_, i) => i).sort(() => Math.random() - 0.5));
      setCurrentIdx(0);
      setScore(0);
      setAnswered(0);
    } else {
      setCurrentIdx(prev => prev + 1);
    }
    setSelected(null);
  };

  if (!q) return null;

  return (
    <div>
      {/* Score bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
        <div style={s.quizScore}>
          <span style={{ color: '#667' }}>{de ? 'Punkte:' : 'Score:'}</span>
          <span style={{ color: '#00d4ff', fontWeight: 800, fontSize: '1.05rem' }}>{score}/{answered}</span>
          <span style={{ color: '#556', fontSize: '0.78rem' }}>
            ({answered > 0 ? Math.round(score / answered * 100) : 0}%)
          </span>
        </div>
        <div style={{ color: '#556', fontSize: '0.82rem' }}>
          {de ? `Frage ${currentIdx + 1} von ${questionOrder.length}` : `Question ${currentIdx + 1} of ${questionOrder.length}`}
        </div>
      </div>

      {/* Molecule display */}
      <div style={{ ...s.card, textAlign: 'center' }}>
        <div style={{ marginBottom: 8 }}>
          <span style={{ color: '#ccc', fontWeight: 700 }}>{q.name}</span>
          <span style={{ color: '#556', fontSize: '0.78rem', marginLeft: 10, fontFamily: 'monospace' }}>{q.smiles}</span>
        </div>
        <div style={s.svgWrap}>
          {cache[q.smiles]
            ? <div dangerouslySetInnerHTML={{ __html: cache[q.smiles] }} />
            : <div style={{ color: '#889', fontSize: '0.78rem', padding: 30 }}>Loading...</div>}
        </div>
      </div>

      {/* Question */}
      <div style={{ margin: '14px 0', color: '#ccc', fontWeight: 700, fontSize: '1rem' }}>
        {de ? q.question_de : q.question_en}
      </div>

      {/* Options */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 8, marginBottom: 14 }}>
        {q.options.map((opt, oi) => {
          let optStyle = { ...s.quizOption };
          if (selected !== null) {
            if (oi === q.answer) {
              optStyle = { ...optStyle, ...s.quizCorrect };
            } else if (oi === selected && oi !== q.answer) {
              optStyle = { ...optStyle, ...s.quizWrong };
            }
          }
          return (
            <button key={oi} style={optStyle} onClick={() => handleSelect(oi)}>
              {opt}
            </button>
          );
        })}
      </div>

      {/* Feedback + next */}
      {selected !== null && (
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '0.92rem', fontWeight: 700, color: selected === q.answer ? '#4caf50' : '#ff6b6b' }}>
            {selected === q.answer
              ? (de ? 'Richtig!' : 'Correct!')
              : (de ? `Falsch! Die Antwort ist: ${q.options[q.answer]}` : `Wrong! The answer is: ${q.options[q.answer]}`)}
          </div>
          <button style={s.btn} onClick={nextQuestion}>
            {currentIdx + 1 >= questionOrder.length
              ? (de ? 'Quiz neu starten' : 'Restart Quiz')
              : (de ? 'Naechste Frage' : 'Next Question')}
          </button>
        </div>
      )}
    </div>
  );
}

/* ── 5. Fischer Projection Helper ── */
function FischerSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const { cache, fetchSvg } = useSvgCache();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const ex = FISCHER_EXAMPLES[selectedIdx];

  useEffect(() => {
    if (ex) fetchSvg(ex.smiles);
  }, [ex, fetchSvg]);

  return (
    <div>
      {/* Explanation */}
      <div style={{ ...s.card, marginBottom: 20 }}>
        <div style={s.cardTitle}>{de ? 'Was sind Fischer-Projektionen?' : 'What are Fischer Projections?'}</div>
        <div style={s.cardDef}>
          {de
            ? 'Fischer-Projektionen sind eine 2D-Darstellung von 3D-Molekuelen, besonders fuer Zucker und Aminosaeuren. Die Konventionen sind:'
            : 'Fischer projections are a 2D representation of 3D molecules, especially for sugars and amino acids. The conventions are:'}
        </div>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginTop: 10 }}>
          <div style={{ ...s.stepCard, flex: 1, minWidth: 200 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: '#00d4ff', fontSize: '1.2rem', fontWeight: 800 }}>{'\u2194'}</span>
              <div>
                <div style={s.stepTitle}>{de ? 'Horizontale Bindungen' : 'Horizontal bonds'}</div>
                <div style={s.stepDesc}>
                  {de ? 'Zeigen zum Betrachter (Keilstrich)' : 'Come toward the viewer (wedge bonds)'}
                </div>
              </div>
            </div>
          </div>
          <div style={{ ...s.stepCard, flex: 1, minWidth: 200 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: '#ff8a65', fontSize: '1.2rem', fontWeight: 800 }}>{'\u2195'}</span>
              <div>
                <div style={s.stepTitle}>{de ? 'Vertikale Bindungen' : 'Vertical bonds'}</div>
                <div style={s.stepDesc}>
                  {de ? 'Zeigen vom Betrachter weg (gestrichelte Bindungen)' : 'Go away from the viewer (dash bonds)'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Example selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {FISCHER_EXAMPLES.map((f, i) => (
          <button
            key={i}
            style={{ ...s.tab, ...(selectedIdx === i ? s.tabActive : {}) }}
            onClick={() => setSelectedIdx(i)}
          >
            {de ? f.name_de : f.name_en}
          </button>
        ))}
      </div>

      {/* Display: Fischer + 2D structure side by side */}
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* Fischer projection */}
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ color: '#aab', fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
            {de ? 'Fischer-Projektion' : 'Fischer Projection'}
          </div>
          <pre style={s.fischerPre}>
            {ex.fischer_lines.join('\n')}
          </pre>
        </div>

        {/* 2D structure */}
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ color: '#aab', fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
            {de ? '2D-Struktur (Keilstrich-Darstellung)' : '2D Structure (Wedge-Dash)'}
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={s.svgWrap}>
              {cache[ex.smiles]
                ? <div dangerouslySetInnerHTML={{ __html: cache[ex.smiles] }} />
                : <div style={{ color: '#889', fontSize: '0.78rem', padding: 30 }}>Loading...</div>}
            </div>
          </div>
          <div style={{ color: '#556', fontSize: '0.72rem', fontFamily: 'monospace', textAlign: 'center', marginTop: 4 }}>
            {ex.smiles}
          </div>
        </div>
      </div>

      {/* Explanation for this example */}
      <div style={{ ...s.stepCard, marginTop: 16 }}>
        <div style={s.stepDesc}>{de ? ex.explanation_de : ex.explanation_en}</div>
      </div>
    </div>
  );
}
