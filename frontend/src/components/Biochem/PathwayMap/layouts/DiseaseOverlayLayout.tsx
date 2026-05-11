import { memo } from 'react';
import type { Hotspot, HotspotAction } from '../../../../types/pathway';
import HotspotLayer from '../HotspotLayer';
import { useLang } from '../../../../i18n/LanguageContext';

interface Props {
  hotspots: Hotspot[];
  onHotspotAction: (action: HotspotAction) => void;
  onInspect: (id: string) => void;
}

/**
 * Stage — Disease Overlay. Schoolbook cross-reference.
 *
 * Pathology × NT system × therapy. Three columns:
 *   Left   — disease callouts (clickable)
 *   Middle — pathology + neurochemistry panels
 *   Right  — mini-brain insets + cell-type loss + therapy arrows
 *   Bottom — big-picture: cell-type-specific vulnerability,
 *            disease-modifying vs symptomatic, future directions
 *
 * Wired inspectables: diseases, brain regions, NT systems,
 * receptors, key drugs.
 */
function DiseaseOverlayLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ─────────────────────────────────────────────────────────────────
  // Disease registry — ordered by clinical importance / prevalence
  // ─────────────────────────────────────────────────────────────────
  type Disease = {
    id: string;
    abbr: string;
    nameEn: string;
    nameDe: string;
    pathologyEn: string;
    pathologyDe: string;
    ntEn: string;
    ntDe: string;
    region: string; // brain region id (used as inspect target)
    regionEn: string;
    regionDe: string;
    therapyEn: string;
    therapyDe: string;
    drugId: string; // primary therapy id (clickable)
    drugLabel: string;
    ntColor: string; // CSS variable
    arrow: 'up' | 'down' | 'mix';
  };

  const diseases: Disease[] = [
    {
      id: 'parkinsons',
      abbr: 'PD',
      nameEn: "Parkinson's disease",
      nameDe: 'Mb. Parkinson',
      pathologyEn: 'SNc DA neuron loss (>70% before motor sx); α-syn Lewy bodies',
      pathologyDe: 'SNc-DA-Neuronenverlust (>70% vor Symptomen); α-Synuclein-Lewy-Körper',
      ntEn: 'DA ↓↓ (nigrostriatal)',
      ntDe: 'DA ↓↓ (nigrostriatal)',
      region: 'snc',
      regionEn: 'Substantia nigra (SNc)',
      regionDe: 'Substantia nigra (SNc)',
      therapyEn: 'L-DOPA + carbidopa · MAO-B (selegiline) · COMT (tolcapone) · DA agonists',
      therapyDe: 'L-DOPA + Carbidopa · MAO-B (Selegilin) · COMT (Tolcapon) · DA-Agonisten',
      drugId: 'l-dopa',
      drugLabel: 'L-DOPA',
      ntColor: 'var(--nt-da, #c0392b)',
      arrow: 'down',
    },
    {
      id: 'alzheimers',
      abbr: 'AD',
      nameEn: "Alzheimer's disease",
      nameDe: 'Mb. Alzheimer',
      pathologyEn: 'Basal-forebrain ACh loss · β-amyloid plaques · tau tangles',
      pathologyDe: 'Cholinerger Verlust · β-Amyloid-Plaques · Tau-Fibrillen',
      ntEn: 'ACh ↓ · Glu excitotox.',
      ntDe: 'ACh ↓ · Glu-Exzitotox.',
      region: 'basal-forebrain-nbm',
      regionEn: 'Basal forebrain (nucleus basalis Meynert)',
      regionDe: 'Basales Vorderhirn (Nucleus basalis Meynert)',
      therapyEn: 'AChE-i (donepezil, rivastigmine, galantamine) · NMDA blocker (memantine) · anti-Aβ mAbs',
      therapyDe: 'AChE-Hemmer (Donepezil, Rivastigmin, Galantamin) · NMDA-Blocker (Memantin) · anti-Aβ-mAk',
      drugId: 'donepezil',
      drugLabel: 'Donepezil',
      ntColor: 'var(--nt-ach, #16a34a)',
      arrow: 'down',
    },
    {
      id: 'mdd',
      abbr: 'MDD',
      nameEn: 'Major depression (MDD)',
      nameDe: 'Major Depression (MDD)',
      pathologyEn: 'Monoamine deficit · neuroinflammation · ↓ neurogenesis',
      pathologyDe: 'Monoamin-Defizit · Neuroinflammation · ↓ Neurogenese',
      ntEn: '5-HT ↓ · NE ↓ · DA ↓',
      ntDe: '5-HT ↓ · NE ↓ · DA ↓',
      region: 'raphe-dorsal',
      regionEn: 'Dorsal raphe / cortico-limbic',
      regionDe: 'Dorsale Raphe / kortiko-limbisch',
      therapyEn: 'SSRIs (1st-line) · SNRIs · TCAs · MAOIs · ketamine (rapid) · ECT',
      therapyDe: 'SSRIs (1. Wahl) · SNRIs · TZA · MAOIs · Ketamin (rasch) · EKT',
      drugId: 'fluoxetine',
      drugLabel: 'Fluoxetine',
      ntColor: 'var(--nt-5ht, #7e22ce)',
      arrow: 'down',
    },
    {
      id: 'schizophrenia',
      abbr: 'SCZ',
      nameEn: 'Schizophrenia',
      nameDe: 'Schizophrenie',
      pathologyEn: 'Mesolimbic DA ↑ (positive sx) · mesocortical NMDA ↓ (cognitive sx)',
      pathologyDe: 'Mesolimbisches DA ↑ (Positivsymptome) · mesokortikales NMDA ↓ (kognitiv)',
      ntEn: 'DA ↑↓ · Glu (NMDA) ↓',
      ntDe: 'DA ↑↓ · Glu (NMDA) ↓',
      region: 'vta',
      regionEn: 'VTA → mesolimbic + mesocortical',
      regionDe: 'VTA → mesolimbisch + mesokortikal',
      therapyEn: 'D2 antag. (haloperidol) · atypicals (clozapine, olanzapine, risperidone, aripiprazole partial)',
      therapyDe: 'D2-Antag. (Haloperidol) · Atypika (Clozapin, Olanzapin, Risperidon, Aripiprazol partiell)',
      drugId: 'clozapine',
      drugLabel: 'Clozapine',
      ntColor: 'var(--nt-da, #c0392b)',
      arrow: 'mix',
    },
    {
      id: 'bipolar',
      abbr: 'BD',
      nameEn: 'Bipolar disorder',
      nameDe: 'Bipolare Störung',
      pathologyEn: 'Mood swings · monoamine + intracellular signaling instability',
      pathologyDe: 'Stimmungsschwankungen · Monoamine + intrazelluläre Signal-Instabilität',
      ntEn: '5-HT/DA ↑↓ · GSK3β',
      ntDe: '5-HT/DA ↑↓ · GSK3β',
      region: 'dlpfc',
      regionEn: 'Limbic + PFC',
      regionDe: 'Limbisch + PFK',
      therapyEn: 'Lithium (1st-line) · valproate · lamotrigine · atypical antipsychotics',
      therapyDe: 'Lithium (1. Wahl) · Valproat · Lamotrigin · Atypika',
      drugId: 'valproate',
      drugLabel: 'Valproate',
      ntColor: 'var(--nt-5ht, #7e22ce)',
      arrow: 'mix',
    },
    {
      id: 'gad',
      abbr: 'GAD',
      nameEn: 'Generalised anxiety (GAD)',
      nameDe: 'Generalisierte Angststörung (GAD)',
      pathologyEn: 'GABA-A hypofunction · amygdala hyperreactivity',
      pathologyDe: 'GABA-A-Hypofunktion · Amygdala-Hyperreaktivität',
      ntEn: 'GABA ↓ · 5-HT ↓',
      ntDe: 'GABA ↓ · 5-HT ↓',
      region: 'amygdala',
      regionEn: 'Amygdala',
      regionDe: 'Amygdala',
      therapyEn: 'SSRIs/SNRIs (1st-line) · BZDs (short-term) · buspirone (5-HT1A partial)',
      therapyDe: 'SSRIs/SNRIs (1. Wahl) · BZDs (kurz) · Buspiron (5-HT1A partiell)',
      drugId: 'diazepam',
      drugLabel: 'Diazepam',
      ntColor: 'var(--nt-gaba, #2563eb)',
      arrow: 'down',
    },
    {
      id: 'panic-disorder',
      abbr: 'PAN',
      nameEn: 'Panic disorder',
      nameDe: 'Panikstörung',
      pathologyEn: 'Locus coeruleus hyperactivity · CO₂ chemoreceptor trigger',
      pathologyDe: 'Locus-coeruleus-Hyperaktivität · CO₂-Chemorezeptor-Trigger',
      ntEn: 'NE ↑ · GABA ↓',
      ntDe: 'NE ↑ · GABA ↓',
      region: 'locus-coeruleus',
      regionEn: 'Locus coeruleus',
      regionDe: 'Locus coeruleus',
      therapyEn: 'SSRIs · BZDs (short-term acute)',
      therapyDe: 'SSRIs · BZDs (kurzfristig)',
      drugId: 'alprazolam',
      drugLabel: 'Alprazolam',
      ntColor: 'var(--nt-ne, #1d4ed8)',
      arrow: 'mix',
    },
    {
      id: 'ocd',
      abbr: 'OCD',
      nameEn: 'OCD',
      nameDe: 'Zwangsstörung (OCS)',
      pathologyEn: 'Cortico-striato-thalamo-cortical loop dysfunction',
      pathologyDe: 'Kortiko-striato-thalamo-kortikale Schleifendysfunktion',
      ntEn: '5-HT ↓ (high-dose)',
      ntDe: '5-HT ↓ (hochdosiert)',
      region: 'striatum',
      regionEn: 'Striatum + OFC',
      regionDe: 'Striatum + OFK',
      therapyEn: 'High-dose SSRIs · clomipramine · severe: DBS',
      therapyDe: 'Hochdosierte SSRIs · Clomipramin · schwer: THS',
      drugId: 'sertraline',
      drugLabel: 'Sertraline',
      ntColor: 'var(--nt-5ht, #7e22ce)',
      arrow: 'down',
    },
    {
      id: 'adhd',
      abbr: 'ADHD',
      nameEn: 'ADHD',
      nameDe: 'ADHS',
      pathologyEn: 'PFC catecholamine deficit · dysregulated reward signaling',
      pathologyDe: 'PFK-Katecholamin-Defizit · gestörte Belohnungssignalisierung',
      ntEn: 'DA ↓ · NE ↓ (PFC)',
      ntDe: 'DA ↓ · NE ↓ (PFK)',
      region: 'dlpfc',
      regionEn: 'Dorsolateral PFC',
      regionDe: 'Dorsolateraler PFK',
      therapyEn: 'Methylphenidate · amphetamines · atomoxetine · guanfacine',
      therapyDe: 'Methylphenidat · Amphetamine · Atomoxetin · Guanfacin',
      drugId: 'methylphenidate',
      drugLabel: 'Methylphenidate',
      ntColor: 'var(--nt-da, #c0392b)',
      arrow: 'down',
    },
    {
      id: 'ms',
      abbr: 'MS',
      nameEn: 'Multiple sclerosis (MS)',
      nameDe: 'Multiple Sklerose (MS)',
      pathologyEn: 'Immune-mediated demyelination · oligoclonal bands in CSF',
      pathologyDe: 'Immunvermittelte Demyelinisierung · oligoklonale Banden im Liquor',
      ntEn: 'AP conduction ↓',
      ntDe: 'AP-Leitung ↓',
      region: 'brainstem',
      regionEn: 'White matter (multifocal)',
      regionDe: 'Weiße Substanz (multifokal)',
      therapyEn: 'DMTs: IFN-β, glatiramer, fingolimod, natalizumab, ocrelizumab · baclofen for spasticity',
      therapyDe: 'DMTs: IFN-β, Glatiramer, Fingolimod, Natalizumab, Ocrelizumab · Baclofen bei Spastik',
      drugId: 'baclofen',
      drugLabel: 'Baclofen',
      ntColor: '#0891b2',
      arrow: 'down',
    },
    {
      id: 'als',
      abbr: 'ALS',
      nameEn: 'Amyotrophic lateral sclerosis',
      nameDe: 'ALS',
      pathologyEn: 'Motor neuron degeneration · Glu excitotoxicity · TDP-43',
      pathologyDe: 'Motoneuron-Degeneration · Glu-Exzitotoxizität · TDP-43',
      ntEn: 'Glu ↑↑ (toxic)',
      ntDe: 'Glu ↑↑ (toxisch)',
      region: 'brainstem',
      regionEn: 'Motor cortex + spinal cord',
      regionDe: 'Motorischer Kortex + Rückenmark',
      therapyEn: 'Riluzole (Glu suppression) · edaravone (antioxidant)',
      therapyDe: 'Riluzol (Glu-Suppression) · Edaravon (Antioxidans)',
      drugId: 'riluzole',
      drugLabel: 'Riluzole',
      ntColor: 'var(--nt-glu, #ea580c)',
      arrow: 'up',
    },
    {
      id: 'huntingtons',
      abbr: 'HD',
      nameEn: "Huntington's disease",
      nameDe: 'Chorea Huntington',
      pathologyEn: 'CAG expansion in HTT → striatal MSN GABA neuron loss',
      pathologyDe: 'CAG-Expansion im HTT-Gen → Verlust striataler MSN-GABA-Neurone',
      ntEn: 'GABA ↓ (striatal)',
      ntDe: 'GABA ↓ (striatal)',
      region: 'striatum',
      regionEn: 'Striatum (caudate, putamen)',
      regionDe: 'Striatum (Caudatus, Putamen)',
      therapyEn: 'Symptomatic: VMAT2 inhibitor (tetrabenazine, deutetrabenazine) for chorea',
      therapyDe: 'Symptomatisch: VMAT2-Hemmer (Tetrabenazin, Deutetrabenazin) bei Chorea',
      drugId: 'tetrabenazine',
      drugLabel: 'Tetrabenazine',
      ntColor: 'var(--nt-gaba, #2563eb)',
      arrow: 'down',
    },
    {
      id: 'epilepsy-temporal',
      abbr: 'EP',
      nameEn: 'Temporal lobe epilepsy',
      nameDe: 'Temporallappen-Epilepsie',
      pathologyEn: 'Hippocampal sclerosis · GABA/Glu imbalance',
      pathologyDe: 'Hippokampale Sklerose · GABA/Glu-Ungleichgewicht',
      ntEn: 'GABA ↓ · Glu ↑',
      ntDe: 'GABA ↓ · Glu ↑',
      region: 'hippocampus-ca1',
      regionEn: 'Hippocampus (CA1, CA3)',
      regionDe: 'Hippocampus (CA1, CA3)',
      therapyEn: 'AEDs: Na-channel (phenytoin, carbamazepine), GABA (BZDs, vigabatrin), SV2A (levetiracetam)',
      therapyDe: 'AEDs: Na-Kanal (Phenytoin, Carbamazepin), GABA (BZDs, Vigabatrin), SV2A (Levetiracetam)',
      drugId: 'levetiracetam',
      drugLabel: 'Levetiracetam',
      ntColor: 'var(--nt-glu, #ea580c)',
      arrow: 'mix',
    },
    {
      id: 'migraine',
      abbr: 'MIG',
      nameEn: 'Migraine',
      nameDe: 'Migräne',
      pathologyEn: 'Neurovascular · trigeminal CGRP release · cortical spreading depression',
      pathologyDe: 'Neurovaskulär · trigeminale CGRP-Freisetzung · kortikale Spreading-Depression',
      ntEn: '5-HT (1B/D) · CGRP ↑',
      ntDe: '5-HT (1B/D) · CGRP ↑',
      region: 'brainstem',
      regionEn: 'Trigeminovascular system',
      regionDe: 'Trigeminovaskuläres System',
      therapyEn: 'Acute: triptans (5-HT1B/D) · gepants (CGRP-R antag.) · prevention: anti-CGRP mAbs',
      therapyDe: 'Akut: Triptane (5-HT1B/D) · Gepante (CGRP-R-Antag.) · Prophylaxe: anti-CGRP-mAk',
      drugId: 'sumatriptan',
      drugLabel: 'Triptans',
      ntColor: 'var(--nt-5ht, #7e22ce)',
      arrow: 'mix',
    },
    {
      id: 'myasthenia-gravis',
      abbr: 'MG',
      nameEn: 'Myasthenia gravis',
      nameDe: 'Myasthenia gravis',
      pathologyEn: 'Auto-Ab vs muscle nAChR · fluctuating weakness, fatigability',
      pathologyDe: 'Auto-Ak gegen muskuläre nAChR · belastungsabhängige Schwäche',
      ntEn: 'ACh signal ↓ (NMJ)',
      ntDe: 'ACh-Signal ↓ (NMJ)',
      region: 'brainstem',
      regionEn: 'Neuromuscular junction',
      regionDe: 'Neuromuskuläre Endplatte',
      therapyEn: 'AChE-i (pyridostigmine) · steroids · azathioprine · thymectomy',
      therapyDe: 'AChE-Hemmer (Pyridostigmin) · Steroide · Azathioprin · Thymektomie',
      drugId: 'donepezil',
      drugLabel: 'Pyridostigmine',
      ntColor: 'var(--nt-ach, #16a34a)',
      arrow: 'down',
    },
    {
      id: 'addiction',
      abbr: 'ADD',
      nameEn: 'Addiction',
      nameDe: 'Sucht',
      pathologyEn: 'Mesolimbic DA reward + PFC top-down dysfunction',
      pathologyDe: 'Mesolimbische DA-Belohnung + PFK-Top-Down-Dysfunktion',
      ntEn: 'DA ↑ (acute) · ↓ (chronic)',
      ntDe: 'DA ↑ (akut) · ↓ (chron.)',
      region: 'nac',
      regionEn: 'Nucleus accumbens + VTA',
      regionDe: 'Nucleus accumbens + VTA',
      therapyEn: 'Smoking: NRT, varenicline · alcohol: naltrexone, acamprosate · opioid: methadone, buprenorphine',
      therapyDe: 'Rauchen: NET, Vareniclin · Alkohol: Naltrexon, Acamprosat · Opioid: Methadon, Buprenorphin',
      drugId: 'amphetamine',
      drugLabel: 'Naltrexone',
      ntColor: 'var(--nt-da, #c0392b)',
      arrow: 'mix',
    },
    {
      id: 'tourette',
      abbr: 'TS',
      nameEn: 'Tourette syndrome',
      nameDe: 'Tourette-Syndrom',
      pathologyEn: 'Cortico-striatal dysfunction · motor + vocal tics',
      pathologyDe: 'Kortiko-striatale Dysfunktion · motorische + vokale Tics',
      ntEn: 'DA ↑ (striatal)',
      ntDe: 'DA ↑ (striatal)',
      region: 'striatum',
      regionEn: 'Striatum + supplementary motor',
      regionDe: 'Striatum + supplementär-motorisch',
      therapyEn: 'D2 antag. · α2 agonists (clonidine, guanfacine) · CBIT behavioral',
      therapyDe: 'D2-Antag. · α2-Agonisten (Clonidin, Guanfacin) · CBIT-Verhaltenstherapie',
      drugId: 'haloperidol',
      drugLabel: 'Haloperidol',
      ntColor: 'var(--nt-da, #c0392b)',
      arrow: 'up',
    },
  ];

  // Geometry — left column row positions
  // 17 rows must fit between y=100 and y=698 (legend at 712)
  // → 598px / 17 = 35.18, use 34 to leave breathing room
  const ROW_TOP = 100;
  const ROW_HEIGHT = 34;
  const ROW_GAP = 0;
  const rowY = (i: number) => ROW_TOP + i * (ROW_HEIGHT + ROW_GAP);

  // Mini-brain inset — shared simplified silhouette in right column
  const miniBrain = (cx: number, cy: number, scale: number, highlight?: { x: number; y: number; r?: number; color: string }) => (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`} pointerEvents="none">
      <path
        d="M -50 0 C -55 -30 -25 -45 5 -42 C 45 -42 60 -25 60 0 C 62 18 50 32 30 36 C 28 42 22 46 14 46 L 8 50 L -2 50 L -8 46 C -28 44 -45 30 -50 10 Z"
        fill="#f5e9cf"
        stroke="#8a6a3a"
        strokeWidth="1.1"
      />
      {/* cortex sulci */}
      <path d="M -40 -20 Q -30 -28 -20 -22" fill="none" stroke="#8a6a3a" strokeWidth="0.5" />
      <path d="M -10 -34 Q 0 -40 12 -34" fill="none" stroke="#8a6a3a" strokeWidth="0.5" />
      <path d="M 22 -28 Q 32 -32 42 -24" fill="none" stroke="#8a6a3a" strokeWidth="0.5" />
      <path d="M 48 -8 Q 54 -2 50 8" fill="none" stroke="#8a6a3a" strokeWidth="0.5" />
      {/* cerebellum */}
      <ellipse cx="38" cy="34" rx="14" ry="10" fill="#dcc69a" stroke="#8a6a3a" strokeWidth="0.7" />
      <line x1="28" y1="32" x2="48" y2="32" stroke="#8a6a3a" strokeWidth="0.4" />
      <line x1="28" y1="36" x2="48" y2="36" stroke="#8a6a3a" strokeWidth="0.4" />
      {/* brainstem */}
      <path d="M 4 44 L -2 60 L 8 60 L 12 44 Z" fill="#c9a972" stroke="#8a6a3a" strokeWidth="0.7" />
      {highlight && (
        <g>
          <circle
            cx={highlight.x}
            cy={highlight.y}
            r={highlight.r ?? 6}
            fill={highlight.color}
            opacity="0.85"
            stroke="#3a2e1f"
            strokeWidth="0.7"
          />
          <circle
            cx={highlight.x}
            cy={highlight.y}
            r={(highlight.r ?? 6) + 4}
            fill="none"
            stroke={highlight.color}
            strokeWidth="0.6"
            opacity="0.5"
          />
        </g>
      )}
    </g>
  );

  // Coordinates of brain regions on the mini brain (relative to centre)
  const regionCoord: Record<string, { x: number; y: number }> = {
    snc: { x: 16, y: 18 },
    'basal-forebrain-nbm': { x: -8, y: 0 },
    'raphe-dorsal': { x: 8, y: 30 },
    vta: { x: 12, y: 22 },
    dlpfc: { x: -32, y: -18 },
    amygdala: { x: -16, y: 14 },
    'locus-coeruleus': { x: 18, y: 32 },
    striatum: { x: -4, y: 6 },
    brainstem: { x: 6, y: 50 },
    'hippocampus-ca1': { x: 4, y: 18 },
    nac: { x: -10, y: 12 },
  };

  // Up/down arrow glyph
  const ntArrow = (x: number, y: number, kind: 'up' | 'down' | 'mix', color: string) => (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      {kind === 'up' && (
        <path d="M 0 -7 L 5 0 L 2 0 L 2 7 L -2 7 L -2 0 L -5 0 Z" fill={color} stroke="#3a2e1f" strokeWidth="0.4" />
      )}
      {kind === 'down' && (
        <path d="M 0 7 L 5 0 L 2 0 L 2 -7 L -2 -7 L -2 0 L -5 0 Z" fill={color} stroke="#3a2e1f" strokeWidth="0.4" />
      )}
      {kind === 'mix' && (
        <g>
          <path d="M -6 -4 L -2 -8 L -2 -1 L -10 -1 L -10 -4 Z" fill={color} stroke="#3a2e1f" strokeWidth="0.3" />
          <path d="M 6 4 L 2 8 L 2 1 L 10 1 L 10 4 Z" fill={color} stroke="#3a2e1f" strokeWidth="0.3" />
        </g>
      )}
    </g>
  );

  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ============================================================
          DEFS — gradients, filters, arrowheads
          ============================================================ */}
      <defs>
        <linearGradient id="do-bg-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf3e0" />
          <stop offset="100%" stopColor="#f3e7c8" />
        </linearGradient>
        <linearGradient id="do-disease-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#bfdbfe" />
        </linearGradient>
        <linearGradient id="do-therapy-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fee2e2" />
          <stop offset="100%" stopColor="#fecaca" />
        </linearGradient>
        <linearGradient id="do-pathology-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id="do-bottom-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3e7c8" />
          <stop offset="100%" stopColor="#e8d4a0" />
        </linearGradient>
        <marker id="do-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#b91c1c" />
        </marker>
        <marker id="do-arrow-dark" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#3a2e1f" />
        </marker>
        <filter id="do-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" />
          <feColorMatrix values="0 0 0 0 0.92  0 0 0 0 0.86  0 0 0 0 0.7  0 0 0 0.05 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {/* ============================================================
          BACKGROUND
          ============================================================ */}
      <rect x="0" y="0" width="1400" height="900" fill="url(#do-bg-cream)" />
      <rect
        x="0"
        y="0"
        width="1400"
        height="900"
        fill="url(#do-bg-cream)"
        filter="url(#do-paper)"
        opacity="0.5"
        pointerEvents="none"
      />

      {/* ============================================================
          TITLE ROW (y 30-80)
          ============================================================ */}
      <g pointerEvents="none">
        <text x="60" y="56" fontFamily="Georgia, serif" fontSize="26" fill="#3a2e1f" fontWeight="600">
          {t(
            'Neurochemical changes in disease — pathology × NT system × therapy',
            'Neurochemische Veränderungen bei Erkrankungen — Pathologie × NT-System × Therapie',
          )}
        </text>
        <text x="60" y="78" fontFamily="Georgia, serif" fontSize="13" fill="#5a4a30" fontStyle="italic">
          {t(
            'Click any disease, region, NT system, or drug to inspect',
            'Erkrankung, Region, NT-System oder Medikament anklicken zum Untersuchen',
          )}
        </text>
        <line x1="60" y1="88" x2="1340" y2="88" stroke="#8a6a3a" strokeWidth="0.6" strokeDasharray="2 3" />
      </g>

      {/* Column headers */}
      <g pointerEvents="none" fontFamily="Georgia, serif">
        <text x="60" y="98" fontSize="11" fill="#5a4a30" fontStyle="italic">
          {t('Disease', 'Erkrankung')}
        </text>
        <text x="410" y="98" fontSize="11" fill="#5a4a30" fontStyle="italic">
          {t('Pathology · neurochemistry', 'Pathologie · Neurochemie')}
        </text>
        <text x="930" y="98" fontSize="11" fill="#5a4a30" fontStyle="italic">
          {t('Region · cell type · therapy', 'Region · Zelltyp · Therapie')}
        </text>
      </g>

      {/* ============================================================
          DISEASE ROWS — left + middle + right columns
          ============================================================ */}
      {diseases.map((d, i) => {
        const y = rowY(i);
        const coord = regionCoord[d.region] ?? { x: 0, y: 0 };
        const altRow = i % 2 === 0;
        return (
          <g key={d.id}>
            {/* alternating row band (decorative) */}
            <rect
              x="50"
              y={y}
              width="1320"
              height={ROW_HEIGHT}
              fill={altRow ? '#fffaeb' : 'transparent'}
              opacity="0.55"
              pointerEvents="none"
            />

            {/* ─── LEFT COLUMN — disease callout ─── */}
            <g
              className="bio-pw-inspectable bio-pw-callout-disease"
              onClick={inspect(d.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="56"
                y={y + 3}
                width="320"
                height={ROW_HEIGHT - 6}
                rx="4"
                fill="url(#do-disease-fill)"
                stroke="#1e3a8a"
                strokeWidth="1"
              />
              {/* abbreviation badge */}
              <rect
                x="62"
                y={y + 7}
                width="38"
                height={ROW_HEIGHT - 14}
                rx="3"
                fill="#1e3a8a"
                opacity="0.9"
              />
              <text
                x="81"
                y={y + ROW_HEIGHT / 2 + 4}
                textAnchor="middle"
                fontSize="10"
                fill="#fff"
                fontFamily="Georgia, serif"
                fontWeight="700"
              >
                {d.abbr}
              </text>
              {/* name */}
              <text
                x="108"
                y={y + ROW_HEIGHT / 2 - 1}
                fontSize="10.5"
                fill="#1e3a8a"
                fontFamily="Georgia, serif"
                fontWeight="700"
              >
                {t(d.nameEn, d.nameDe)}
              </text>
              {/* primary therapy hint */}
              <text
                x="108"
                y={y + ROW_HEIGHT / 2 + 11}
                fontSize="8"
                fill="#1e40af"
                fontFamily="Georgia, serif"
                fontStyle="italic"
              >
                → {d.drugLabel}
              </text>
              {/* NT color tag */}
              <rect x="362" y={y + 8} width="6" height={ROW_HEIGHT - 16} rx="2" fill={d.ntColor} />
            </g>

            {/* ─── MIDDLE COLUMN — pathology + neurochem ─── */}
            <g>
              <rect
                x="402"
                y={y + 3}
                width="500"
                height={ROW_HEIGHT - 6}
                rx="3"
                fill="url(#do-pathology-fill)"
                stroke="#92400e"
                strokeWidth="0.7"
                opacity="0.85"
                pointerEvents="none"
              />
              {/* pathology text */}
              <text
                x="412"
                y={y + 14}
                fontSize="8.5"
                fill="#3a2e1f"
                fontFamily="Georgia, serif"
              >
                {t(d.pathologyEn, d.pathologyDe)}
              </text>
              {/* NT row */}
              <g
                className="bio-pw-inspectable"
                onClick={inspect(
                  d.ntEn.includes('DA')
                    ? 'dopamine'
                    : d.ntEn.includes('5-HT')
                    ? 'serotonin'
                    : d.ntEn.includes('NE')
                    ? 'norepinephrine'
                    : d.ntEn.includes('ACh')
                    ? 'acetylcholine'
                    : d.ntEn.includes('GABA')
                    ? 'gaba'
                    : d.ntEn.includes('Glu')
                    ? 'glutamate'
                    : 'dopamine',
                )}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="412"
                  y={y + 18}
                  width="180"
                  height={14}
                  rx="2"
                  fill="#fff"
                  stroke={d.ntColor}
                  strokeWidth="0.8"
                />
                <text
                  x="420"
                  y={y + 28}
                  fontSize="8.5"
                  fill="#3a2e1f"
                  fontFamily="Georgia, serif"
                  fontWeight="600"
                >
                  {t(d.ntEn, d.ntDe)}
                </text>
              </g>
              {/* arrow indicator */}
              {ntArrow(610, y + 25, d.arrow, d.ntColor)}
              {/* region label (clickable) */}
              <g
                className="bio-pw-inspectable"
                onClick={inspect(d.region)}
                style={{ cursor: 'pointer' }}
              >
                <text
                  x="635"
                  y={y + 28}
                  fontSize="8"
                  fill="#5b21b6"
                  fontFamily="Georgia, serif"
                  fontStyle="italic"
                  textDecoration="underline"
                >
                  {t(d.regionEn, d.regionDe)}
                </text>
              </g>
            </g>

            {/* ─── RIGHT COLUMN — mini-brain + therapy arrow ─── */}
            <g>
              {/* mini-brain inset */}
              {miniBrain(950, y + ROW_HEIGHT / 2 + 2, 0.24, {
                x: coord.x,
                y: coord.y,
                color: d.ntColor,
                r: 5,
              })}
              {/* therapy callout (red drug box, clickable) */}
              <g
                className="bio-pw-inspectable bio-pw-callout-drug"
                onClick={inspect(d.drugId)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="982"
                  y={y + 5}
                  width="384"
                  height={ROW_HEIGHT - 10}
                  rx="3"
                  fill="url(#do-therapy-fill)"
                  stroke="#b91c1c"
                  strokeWidth="0.9"
                />
                <text
                  x="990"
                  y={y + ROW_HEIGHT / 2 - 1}
                  fontSize="9"
                  fill="#7f1d1d"
                  fontFamily="Georgia, serif"
                  fontWeight="700"
                >
                  Rx · {d.drugLabel}
                </text>
                <text
                  x="990"
                  y={y + ROW_HEIGHT / 2 + 10}
                  fontSize="6.8"
                  fill="#7f1d1d"
                  fontFamily="Georgia, serif"
                >
                  {t(d.therapyEn, d.therapyDe)}
                </text>
              </g>
              {/* arrow from brain → therapy */}
              <line
                x1="976"
                y1={y + ROW_HEIGHT / 2}
                x2="982"
                y2={y + ROW_HEIGHT / 2}
                stroke="#b91c1c"
                strokeWidth="1"
                markerEnd="url(#do-arrow-red)"
                pointerEvents="none"
              />
            </g>
          </g>
        );
      })}

      {/* ============================================================
          NT SYSTEM LEGEND STRIP (above bottom band)
          ============================================================ */}
      <g transform="translate(60, 712)" pointerEvents="none">
        <text x="0" y="0" fontFamily="Georgia, serif" fontSize="10" fontWeight="700" fill="#3a2e1f">
          {t('NT systems (click to inspect):', 'NT-Systeme (anklicken zum Untersuchen):')}
        </text>
      </g>
      <g transform="translate(60, 720)">
        {[
          { id: 'dopamine', label: 'DA', color: 'var(--nt-da, #c0392b)', x: 0 },
          { id: 'serotonin', label: '5-HT', color: 'var(--nt-5ht, #7e22ce)', x: 60 },
          { id: 'norepinephrine', label: 'NE', color: 'var(--nt-ne, #1d4ed8)', x: 130 },
          { id: 'acetylcholine', label: 'ACh', color: 'var(--nt-ach, #16a34a)', x: 190 },
          { id: 'glutamate', label: 'Glu', color: 'var(--nt-glu, #ea580c)', x: 250 },
          { id: 'gaba', label: 'GABA', color: 'var(--nt-gaba, #2563eb)', x: 310 },
          { id: 'histamine', label: 'His', color: 'var(--nt-his, #be185d)', x: 380 },
          { id: 'anandamide', label: 'eCB', color: '#0d9488', x: 440 },
        ].map((nt) => (
          <g
            key={nt.id}
            className="bio-pw-inspectable"
            onClick={inspect(nt.id)}
            style={{ cursor: 'pointer' }}
            transform={`translate(${nt.x}, 0)`}
          >
            <rect x="0" y="0" width="50" height="16" rx="3" fill={nt.color} opacity="0.85" />
            <text x="25" y="11" textAnchor="middle" fontSize="9" fill="#fff" fontWeight="700" fontFamily="Georgia, serif">
              {nt.label}
            </text>
          </g>
        ))}
      </g>

      {/* ============================================================
          BOTTOM BAND (y 750-880) — big-picture comparison
          ============================================================ */}
      <g>
        <rect x="40" y="750" width="1320" height="130" rx="6" fill="url(#do-bottom-band)" stroke="#8a6a3a" strokeWidth="0.8" />

        {/* ── Sub-panel A: cell-type-specific vulnerability ── */}
        <g>
          <text x="60" y="770" fontFamily="Georgia, serif" fontSize="12" fontWeight="700" fill="#3a2e1f">
            {t('Cell-type-specific vulnerability', 'Zelltyp-spezifische Verwundbarkeit')}
          </text>
          <text x="60" y="784" fontFamily="Georgia, serif" fontSize="9" fontStyle="italic" fill="#5a4a30">
            {t(
              'Many neurological diseases ultimately = loss of one cell type in one region',
              'Viele neurologische Erkrankungen = Verlust eines Zelltyps in einer Region',
            )}
          </text>

          {/* PD */}
          <g className="bio-pw-inspectable" onClick={inspect('parkinsons')} style={{ cursor: 'pointer' }}>
            <rect x="60" y="790" width="280" height="14" rx="2" fill="#fff" stroke="#1e3a8a" strokeWidth="0.7" />
            <text x="66" y="800" fontSize="8" fill="#1e3a8a" fontWeight="700" fontFamily="Georgia, serif">
              PD
            </text>
            <text x="86" y="800" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
              {t('SNc dopaminergic neurons', 'SNc-dopaminerge Neurone')}
            </text>
          </g>
          {/* AD */}
          <g className="bio-pw-inspectable" onClick={inspect('alzheimers')} style={{ cursor: 'pointer' }}>
            <rect x="60" y="806" width="280" height="14" rx="2" fill="#fff" stroke="#1e3a8a" strokeWidth="0.7" />
            <text x="66" y="816" fontSize="8" fill="#1e3a8a" fontWeight="700" fontFamily="Georgia, serif">
              AD
            </text>
            <text x="86" y="816" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
              {t('NBM cholinergic (early) → cortex (late)', 'NBM-Cholinerge (früh) → Kortex (spät)')}
            </text>
          </g>
          {/* HD */}
          <g className="bio-pw-inspectable" onClick={inspect('huntingtons')} style={{ cursor: 'pointer' }}>
            <rect x="60" y="822" width="280" height="14" rx="2" fill="#fff" stroke="#1e3a8a" strokeWidth="0.7" />
            <text x="66" y="832" fontSize="8" fill="#1e3a8a" fontWeight="700" fontFamily="Georgia, serif">
              HD
            </text>
            <text x="86" y="832" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
              {t('Striatal MSN GABAergic neurons', 'Striatale MSN-GABAerge Neurone')}
            </text>
          </g>
          {/* ALS */}
          <g className="bio-pw-inspectable" onClick={inspect('als')} style={{ cursor: 'pointer' }}>
            <rect x="60" y="838" width="280" height="14" rx="2" fill="#fff" stroke="#1e3a8a" strokeWidth="0.7" />
            <text x="66" y="848" fontSize="8" fill="#1e3a8a" fontWeight="700" fontFamily="Georgia, serif">
              ALS
            </text>
            <text x="86" y="848" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
              {t('Upper + lower motor neurons', 'Obere + untere Motoneurone')}
            </text>
          </g>
          {/* MS */}
          <g className="bio-pw-inspectable" onClick={inspect('ms')} style={{ cursor: 'pointer' }}>
            <rect x="60" y="854" width="280" height="14" rx="2" fill="#fff" stroke="#1e3a8a" strokeWidth="0.7" />
            <text x="66" y="864" fontSize="8" fill="#1e3a8a" fontWeight="700" fontFamily="Georgia, serif">
              MS
            </text>
            <text x="86" y="864" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
              {t('Oligodendrocytes / myelin', 'Oligodendrozyten / Myelin')}
            </text>
          </g>
        </g>

        {/* ── Sub-panel B: why these neurons ── */}
        <g pointerEvents="none">
          <text x="370" y="770" fontFamily="Georgia, serif" fontSize="12" fontWeight="700" fill="#3a2e1f">
            {t('Why these neurons first?', 'Warum gerade diese Neurone?')}
          </text>
          <text x="370" y="786" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t(
              '1. Long, unmyelinated axons → high energy demand',
              '1. Lange, unmyelinisierte Axone → hoher Energiebedarf',
            )}
          </text>
          <text x="370" y="800" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t(
              '2. Pacemaker firing → Ca²⁺ load, mito stress',
              '2. Schrittmacher-Feuern → Ca²⁺-Last, Mito-Stress',
            )}
          </text>
          <text x="370" y="814" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t(
              '3. Catecholamine oxidation (DA → quinones, neuromelanin)',
              '3. Katecholamin-Oxidation (DA → Chinone, Neuromelanin)',
            )}
          </text>
          <text x="370" y="828" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t(
              '4. Glutamate excitotoxicity (Ca²⁺ overload)',
              '4. Glutamat-Exzitotoxizität (Ca²⁺-Überladung)',
            )}
          </text>
          <text x="370" y="842" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t(
              '5. Selective protein aggregation (α-syn, Aβ, tau, HTT, TDP-43)',
              '5. Selektive Proteinaggregation (α-syn, Aβ, Tau, HTT, TDP-43)',
            )}
          </text>
          <text x="370" y="858" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f" fontStyle="italic">
            {t(
              '→ shared theme: metabolic stress + faulty proteostasis',
              '→ gemeinsames Thema: metabolischer Stress + Proteostase-Defekt',
            )}
          </text>
        </g>

        {/* ── Sub-panel C: disease-modifying vs symptomatic ── */}
        <g>
          <text x="700" y="770" fontFamily="Georgia, serif" fontSize="12" fontWeight="700" fill="#3a2e1f">
            {t('Disease-modifying vs symptomatic', 'Krankheitsmodifizierend vs symptomatisch')}
          </text>

          {/* Symptomatic column */}
          <text x="700" y="786" fontFamily="Georgia, serif" fontSize="9" fontWeight="700" fill="#7f1d1d">
            {t('Symptomatic (most current Rx)', 'Symptomatisch (Großteil)')}
          </text>
          <text x="700" y="800" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f" pointerEvents="none">
            • L-DOPA (PD), AChE-i (AD), SSRIs (MDD)
          </text>
          <text x="700" y="812" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f" pointerEvents="none">
            • {t('Tetrabenazine (HD chorea), riluzole (ALS modest)', 'Tetrabenazin (HD-Chorea), Riluzol (ALS gering)')}
          </text>
          <text x="700" y="824" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f" pointerEvents="none">
            • {t('AEDs (epilepsy), triptans (migraine acute)', 'AEDs (Epilepsie), Triptane (Migräne akut)')}
          </text>

          {/* Disease-modifying column */}
          <text x="700" y="844" fontFamily="Georgia, serif" fontSize="9" fontWeight="700" fill="#166534">
            {t('Disease-modifying (rare, growing)', 'Krankheitsmodifizierend (selten, wachsend)')}
          </text>
          <text x="700" y="858" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f" pointerEvents="none">
            • {t('MS DMTs: ocrelizumab, natalizumab, fingolimod', 'MS-DMTs: Ocrelizumab, Natalizumab, Fingolimod')}
          </text>
          <text x="700" y="870" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f" pointerEvents="none">
            • {t('AD anti-Aβ mAbs: aducanumab, lecanemab, donanemab', 'AD anti-Aβ-mAk: Aducanumab, Lecanemab, Donanemab')}
          </text>
        </g>

        {/* ── Sub-panel D: future directions ── */}
        <g pointerEvents="none">
          <text x="1030" y="770" fontFamily="Georgia, serif" fontSize="12" fontWeight="700" fill="#3a2e1f">
            {t('Future directions', 'Zukünftige Entwicklungen')}
          </text>
          <text x="1030" y="786" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t('• Gene therapy: HD ASOs (tominersen)', '• Gentherapie: HD-ASOs (Tominersen)')}
          </text>
          <text x="1030" y="800" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t('• Anti-amyloid mAbs (lecanemab approved 2023)', '• Anti-Amyloid-mAk (Lecanemab zugel. 2023)')}
          </text>
          <text x="1030" y="814" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t('• α-syn vaccines (PD trials)', '• α-Synuclein-Impfstoffe (PD-Studien)')}
          </text>
          <text x="1030" y="828" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t('• Psychedelic-assisted therapy (MDD, PTSD)', '• Psychedelika-gestützte Therapie (MDD, PTBS)')}
          </text>
          <text x="1030" y="842" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t('• Cell replacement (iPSC-DA grafts in PD)', '• Zellersatz (iPSC-DA-Transplantate bei PD)')}
          </text>
          <text x="1030" y="856" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f">
            {t('• CGRP mAbs (migraine prophylaxis)', '• CGRP-mAk (Migräne-Prophylaxe)')}
          </text>
          <text x="1030" y="870" fontFamily="Georgia, serif" fontSize="8.5" fill="#3a2e1f" fontStyle="italic">
            {t('• Biomarker-guided early intervention', '• Biomarker-gestützte Frühintervention')}
          </text>
        </g>

        {/* divider lines */}
        <line x1="350" y1="760" x2="350" y2="876" stroke="#8a6a3a" strokeWidth="0.5" strokeDasharray="2 3" pointerEvents="none" />
        <line x1="680" y1="760" x2="680" y2="876" stroke="#8a6a3a" strokeWidth="0.5" strokeDasharray="2 3" pointerEvents="none" />
        <line x1="1010" y1="760" x2="1010" y2="876" stroke="#8a6a3a" strokeWidth="0.5" strokeDasharray="2 3" pointerEvents="none" />
      </g>

      {/* ============================================================
          LEGEND — top-right key
          ============================================================ */}
      <g pointerEvents="none" transform="translate(1130, 30)">
        <rect x="0" y="0" width="240" height="58" rx="4" fill="#fff8e7" stroke="#8a6a3a" strokeWidth="0.7" />
        <text x="8" y="13" fontFamily="Georgia, serif" fontSize="9" fontWeight="700" fill="#3a2e1f">
          {t('Legend', 'Legende')}
        </text>
        {/* disease swatch */}
        <rect x="8" y="18" width="14" height="10" rx="2" fill="url(#do-disease-fill)" stroke="#1e3a8a" strokeWidth="0.6" />
        <text x="26" y="27" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          {t('Disease', 'Erkrankung')}
        </text>
        {/* pathology swatch */}
        <rect x="86" y="18" width="14" height="10" rx="2" fill="url(#do-pathology-fill)" stroke="#92400e" strokeWidth="0.6" />
        <text x="104" y="27" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          {t('Pathology', 'Pathologie')}
        </text>
        {/* therapy swatch */}
        <rect x="170" y="18" width="14" height="10" rx="2" fill="url(#do-therapy-fill)" stroke="#b91c1c" strokeWidth="0.6" />
        <text x="188" y="27" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          {t('Therapy', 'Therapie')}
        </text>
        {/* arrow legend */}
        <g transform="translate(8, 36)">
          {ntArrow(8, 8, 'up', '#3a2e1f')}
          <text x="22" y="11" fontFamily="Georgia, serif" fontSize="7.5" fill="#3a2e1f">
            {t('NT ↑', 'NT ↑')}
          </text>
          {ntArrow(70, 8, 'down', '#3a2e1f')}
          <text x="84" y="11" fontFamily="Georgia, serif" fontSize="7.5" fill="#3a2e1f">
            {t('NT ↓', 'NT ↓')}
          </text>
          {ntArrow(132, 8, 'mix', '#3a2e1f')}
          <text x="148" y="11" fontFamily="Georgia, serif" fontSize="7.5" fill="#3a2e1f">
            {t('mixed', 'gemischt')}
          </text>
        </g>
      </g>

      {/* ============================================================
          HOTSPOT LAYER — must remain last
          ============================================================ */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(DiseaseOverlayLayout);
