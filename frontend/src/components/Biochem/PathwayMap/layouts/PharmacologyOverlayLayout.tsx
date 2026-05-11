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
 * Stage — Pharmacology overlay (drug class × mechanism × NT system × condition).
 *
 * Schoolbook-style cross-reference infographic. Three columns of inspectable
 * boxes with thin color-coded connector lines that walk: drug class → target
 * mechanism → neurotransmitter system → clinical condition. Bottom panel
 * highlights pedagogically critical drug pair contrasts (cocaine vs amphetamine,
 * BoNT vs tetanus, BZD vs barbiturate, etc.).
 *
 * All drugs, mechanisms, NT systems and conditions are wired through
 * `bio-pw-inspectable` so the inspector opens on click.
 */
function PharmacologyOverlayLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ============================================================
  // Column geometry
  // ============================================================
  const drugColLeft = 50;
  const drugColRight = 380;
  const mechColLeft = 410;
  const mechColRight = 880;
  const ntColLeft = 910;
  const ntColRight = 1130;
  const condColLeft = 1150;
  const condColRight = 1370;

  // Drug class clusters (y-anchor center for each cluster)
  type DrugLine = { id: string; label: string };
  type DrugCluster = {
    id: string;
    title: string;
    titleDe: string;
    y: number;
    h: number;
    drugs: DrugLine[];
  };

  const drugClusters: DrugCluster[] = [
    {
      id: 'cluster-stim',
      title: 'Stimulants',
      titleDe: 'Stimulanzien',
      y: 100,
      h: 56,
      drugs: [
        { id: 'cocaine', label: 'cocaine' },
        { id: 'amphetamine', label: 'amphetamine' },
        { id: 'mdma', label: 'MDMA' },
        { id: 'methylphenidate', label: 'methylphenidate' },
        { id: 'modafinil', label: 'modafinil' },
        { id: 'caffeine', label: 'caffeine' },
      ],
    },
    {
      id: 'cluster-ad',
      title: 'Antidepressants',
      titleDe: 'Antidepressiva',
      y: 162,
      h: 74,
      drugs: [
        { id: 'fluoxetine', label: 'fluoxetine (SSRI)' },
        { id: 'sertraline', label: 'sertraline (SSRI)' },
        { id: 'paroxetine', label: 'paroxetine (SSRI)' },
        { id: 'citalopram', label: 'citalopram (SSRI)' },
        { id: 'venlafaxine', label: 'venlafaxine (SNRI)' },
        { id: 'amitriptyline', label: 'amitriptyline (TCA)' },
        { id: 'phenelzine', label: 'phenelzine (MAOI)' },
        { id: 'bupropion', label: 'bupropion (NDRI)' },
      ],
    },
    {
      id: 'cluster-ap',
      title: 'Antipsychotics',
      titleDe: 'Antipsychotika',
      y: 242,
      h: 56,
      drugs: [
        { id: 'haloperidol', label: 'haloperidol (typ.)' },
        { id: 'clozapine', label: 'clozapine (atyp.)' },
        { id: 'olanzapine', label: 'olanzapine (atyp.)' },
        { id: 'risperidone', label: 'risperidone (atyp.)' },
        { id: 'aripiprazole', label: 'aripiprazole (partial)' },
      ],
    },
    {
      id: 'cluster-anx',
      title: 'Anxiolytics / Sedatives',
      titleDe: 'Anxiolytika / Sedativa',
      y: 304,
      h: 60,
      drugs: [
        { id: 'diazepam', label: 'diazepam (BZD)' },
        { id: 'alprazolam', label: 'alprazolam (BZD)' },
        { id: 'lorazepam', label: 'lorazepam (BZD)' },
        { id: 'phenobarbital', label: 'phenobarbital (barb.)' },
        { id: 'ethanol', label: 'ethanol' },
      ],
    },
    {
      id: 'cluster-anaes',
      title: 'Anaesthetics / Dissociatives',
      titleDe: 'Anästhetika / Dissoziativa',
      y: 370,
      h: 56,
      drugs: [
        { id: 'ketamine', label: 'ketamine' },
        { id: 'propofol', label: 'propofol' },
        { id: 'lidocaine', label: 'lidocaine' },
        { id: 'tetrodotoxin', label: 'TTX' },
      ],
    },
    {
      id: 'cluster-opi',
      title: 'Opioids',
      titleDe: 'Opioide',
      y: 432,
      h: 50,
      drugs: [
        { id: 'morphine', label: 'morphine' },
        { id: 'fentanyl', label: 'fentanyl' },
        { id: 'methadone', label: 'methadone' },
        { id: 'naloxone', label: 'naloxone (antag.)' },
      ],
    },
    {
      id: 'cluster-cb',
      title: 'Cannabinoids',
      titleDe: 'Cannabinoide',
      y: 488,
      h: 44,
      drugs: [
        { id: 'thc', label: 'THC' },
        { id: 'cbd', label: 'CBD' },
        { id: 'am251', label: 'AM251 (antag.)' },
      ],
    },
    {
      id: 'cluster-hal',
      title: 'Hallucinogens (5-HT2A)',
      titleDe: 'Halluzinogene (5-HT2A)',
      y: 538,
      h: 44,
      drugs: [
        { id: 'lsd', label: 'LSD' },
        { id: 'psilocybin', label: 'psilocybin' },
        { id: 'dmt', label: 'DMT' },
        { id: 'mescaline', label: 'mescaline' },
      ],
    },
    {
      id: 'cluster-ach',
      title: 'AChE inh. / Cholinergics',
      titleDe: 'AChE-Inh. / Cholinergika',
      y: 588,
      h: 50,
      drugs: [
        { id: 'donepezil', label: 'donepezil' },
        { id: 'rivastigmine', label: 'rivastigmine' },
        { id: 'galantamine', label: 'galantamine' },
        { id: 'nicotine', label: 'nicotine' },
        { id: 'atropine', label: 'atropine (mAChR antag.)' },
      ],
    },
    {
      id: 'cluster-pd',
      title: 'Antiparkinson',
      titleDe: 'Antiparkinson',
      y: 644,
      h: 44,
      drugs: [
        { id: 'l-dopa', label: 'L-DOPA' },
        { id: 'carbidopa', label: 'carbidopa' },
        { id: 'selegiline', label: 'selegiline' },
      ],
    },
    {
      id: 'cluster-ae',
      title: 'Anticonvulsants',
      titleDe: 'Antikonvulsiva',
      y: 694,
      h: 50,
      drugs: [
        { id: 'phenytoin', label: 'phenytoin' },
        { id: 'carbamazepine', label: 'carbamazepine' },
        { id: 'valproate', label: 'valproate' },
        { id: 'levetiracetam', label: 'levetiracetam' },
        { id: 'gabapentin', label: 'gabapentin' },
      ],
    },
    {
      id: 'cluster-nmda',
      title: 'NMDA blockers',
      titleDe: 'NMDA-Blocker',
      y: 750,
      h: 44,
      drugs: [
        { id: 'memantine', label: 'memantine' },
        { id: 'pcp', label: 'PCP' },
        { id: 'dxm', label: 'DXM' },
      ],
    },
    {
      id: 'cluster-tox',
      title: 'Toxins',
      titleDe: 'Toxine',
      y: 800,
      h: 44,
      drugs: [
        { id: 'botulinum-toxin-a', label: 'BoNT-A' },
        { id: 'strychnine', label: 'strychnine' },
        { id: 'organophosphate-sarin', label: 'sarin' },
      ],
    },
  ];

  // ============================================================
  // Mechanism boxes (middle column)
  // ============================================================
  type MechBox = {
    id: string;
    title: string;
    titleDe: string;
    sub: string;
    subDe: string;
    y: number;
    h: number;
    inspectId?: string; // optional inspectable target
  };

  const mechBoxes: MechBox[] = [
    {
      id: 'mech-reuptake',
      title: 'Reuptake inhibitor',
      titleDe: 'Wiederaufnahme-Hemmer',
      sub: 'DAT · SERT · NET',
      subDe: 'DAT · SERT · NET',
      y: 100,
      h: 54,
      inspectId: 'dat',
    },
    {
      id: 'mech-vmat',
      title: 'Vesicular transporter modulator',
      titleDe: 'Vesikulärer Transporter-Modulator',
      sub: 'VMAT2 (reserpine, amphetamine reverses)',
      subDe: 'VMAT2 (Reserpin, Amphetamin invertiert)',
      y: 162,
      h: 38,
      inspectId: 'vmat2',
    },
    {
      id: 'mech-agonist',
      title: 'Receptor agonist',
      titleDe: 'Rezeptor-Agonist',
      sub: 'binds + activates · full / partial',
      subDe: 'bindet + aktiviert · voll / partiell',
      y: 208,
      h: 44,
    },
    {
      id: 'mech-antagonist',
      title: 'Receptor antagonist',
      titleDe: 'Rezeptor-Antagonist',
      sub: 'binds, blocks · competitive / non-comp.',
      subDe: 'bindet, blockiert · kompetitiv / nicht',
      y: 260,
      h: 44,
    },
    {
      id: 'mech-allosteric',
      title: 'Allosteric modulator',
      titleDe: 'Allosterischer Modulator',
      sub: 'BZD @ GABA-A · neurosteroids',
      subDe: 'BZD @ GABA-A · Neurosteroide',
      y: 312,
      h: 44,
    },
    {
      id: 'mech-channel',
      title: 'Channel blocker',
      titleDe: 'Kanal-Blocker',
      sub: 'Naᵥ · Kᵥ · Caᵥ · NMDA pore',
      subDe: 'Naᵥ · Kᵥ · Caᵥ · NMDA-Pore',
      y: 364,
      h: 44,
    },
    {
      id: 'mech-enzyme',
      title: 'Enzyme inhibitor',
      titleDe: 'Enzym-Inhibitor',
      sub: 'MAO · COMT · AChE · FAAH · MAGL',
      subDe: 'MAO · COMT · AChE · FAAH · MAGL',
      y: 416,
      h: 44,
    },
    {
      id: 'mech-snare',
      title: 'SNARE / vesicle-fusion blocker',
      titleDe: 'SNARE-/Vesikelfusions-Blocker',
      sub: 'BoNT cleaves SNAP-25 / VAMP / syntaxin',
      subDe: 'BoNT spaltet SNAP-25 / VAMP / Syntaxin',
      y: 468,
      h: 44,
    },
    {
      id: 'mech-release',
      title: 'Releasing agent',
      titleDe: 'Freisetzer',
      sub: 'amphetamines · MDMA · tyramine',
      subDe: 'Amphetamine · MDMA · Tyramin',
      y: 520,
      h: 44,
    },
    {
      id: 'mech-2nd',
      title: '2nd-messenger modulator',
      titleDe: 'Second-Messenger-Modulator',
      sub: 'cAMP / cGMP / PI3K — caffeine, lithium',
      subDe: 'cAMP / cGMP / PI3K — Koffein, Lithium',
      y: 572,
      h: 44,
    },
    {
      id: 'mech-uptake-rev',
      title: 'Transporter reverser',
      titleDe: 'Transporter-Inverter',
      sub: 'amphetamine — DAT runs backwards',
      subDe: 'Amphetamin — DAT läuft rückwärts',
      y: 624,
      h: 44,
    },
    {
      id: 'mech-glyr',
      title: 'GlyR antagonist',
      titleDe: 'GlyR-Antagonist',
      sub: 'strychnine — disinhibits motor neurons',
      subDe: 'Strychnin — enthemmt Motoneurone',
      y: 676,
      h: 44,
    },
    {
      id: 'mech-prec',
      title: 'Precursor / prodrug',
      titleDe: 'Vorstufe / Prodrug',
      sub: 'L-DOPA → DA via AADC',
      subDe: 'L-DOPA → DA via AADC',
      y: 728,
      h: 44,
    },
  ];

  // ============================================================
  // NT systems (right column)
  // ============================================================
  type NTRow = {
    id: string;
    label: string;
    labelDe: string;
    color: string; // CSS var
    fill: string; // tinted bg
    y: number;
  };

  const ntRows: NTRow[] = [
    { id: 'dopamine', label: 'Dopamine', labelDe: 'Dopamin', color: 'var(--nt-da, #c0392b)', fill: '#fde6e0', y: 100 },
    { id: 'serotonin', label: 'Serotonin', labelDe: 'Serotonin', color: 'var(--nt-5ht, #4a6b34)', fill: '#e6efde', y: 152 },
    { id: 'norepinephrine', label: 'Noradrenaline', labelDe: 'Noradrenalin', color: 'var(--nt-ne, #2c5282)', fill: '#dde6f1', y: 204 },
    { id: 'acetylcholine', label: 'Acetylcholine', labelDe: 'Acetylcholin', color: 'var(--nt-ach, #b8860b)', fill: '#f6ecc6', y: 256 },
    { id: 'glutamate', label: 'Glutamate', labelDe: 'Glutamat', color: 'var(--nt-glu, #d27a3a)', fill: '#fbe7d3', y: 308 },
    { id: 'gaba', label: 'GABA', labelDe: 'GABA', color: 'var(--nt-gaba, #2d6a6a)', fill: '#dceaea', y: 360 },
    { id: 'glycine', label: 'Glycine', labelDe: 'Glycin', color: '#7d6b5d', fill: '#ece4dc', y: 412 },
    { id: 'anandamide', label: 'Endocannabinoid (AEA / 2-AG)', labelDe: 'Endocannabinoid (AEA / 2-AG)', color: '#5c8a4b', fill: '#e1ecd7', y: 464 },
  ];

  // also include opioid system as a faux NT system (shares panel)
  const opioidRow: NTRow = {
    id: 'mu-opioid',
    label: 'Opioid system (μ / κ / δ)',
    labelDe: 'Opioid-System (μ / κ / δ)',
    color: '#7c4a3a',
    fill: '#ecdcd2',
    y: 516,
  };

  // ============================================================
  // Conditions (far right)
  // ============================================================
  type Cond = { id: string; label: string; labelDe: string; y: number };
  const conditions: Cond[] = [
    { id: 'parkinsons', label: "Parkinson's", labelDe: 'Parkinson', y: 100 },
    { id: 'alzheimers', label: "Alzheimer's", labelDe: 'Alzheimer', y: 138 },
    { id: 'mdd', label: 'MDD', labelDe: 'Depression', y: 176 },
    { id: 'schizophrenia', label: 'Schizophrenia', labelDe: 'Schizophrenie', y: 214 },
    { id: 'gad', label: 'Anxiety / GAD', labelDe: 'Angst / GAS', y: 252 },
    { id: 'epilepsy-temporal', label: 'Epilepsy', labelDe: 'Epilepsie', y: 290 },
    { id: 'ocd', label: 'OCD', labelDe: 'Zwangsstörung', y: 328 },
    { id: 'panic-disorder', label: 'Panic', labelDe: 'Panik', y: 366 },
    { id: 'adhd', label: 'ADHD', labelDe: 'ADHS', y: 404 },
    { id: 'addiction', label: 'Addiction', labelDe: 'Sucht', y: 442 },
    { id: 'migraine', label: 'Migraine', labelDe: 'Migräne', y: 480 },
    { id: 'myasthenia-gravis', label: 'Myasthenia gravis', labelDe: 'Myasthenia gravis', y: 518 },
    { id: 'huntingtons', label: "Huntington's", labelDe: 'Chorea Huntington', y: 556 },
    { id: 'als', label: 'ALS', labelDe: 'ALS', y: 594 },
    { id: 'tourette', label: 'Tourette', labelDe: 'Tourette', y: 632 },
  ];

  // ============================================================
  // Connector lines (drugClusterId → mechId → ntId → condId)
  // Each path is animated via bio-pw-anim-flow-path on selected entries
  // ============================================================
  type Connector = { from: string; to: string; nt: string; pulse?: boolean };

  // drug-cluster -> mech
  const drugMech: Connector[] = [
    { from: 'cluster-stim', to: 'mech-reuptake', nt: 'dopamine', pulse: true },
    { from: 'cluster-stim', to: 'mech-release', nt: 'dopamine' },
    { from: 'cluster-stim', to: 'mech-2nd', nt: 'norepinephrine' }, // caffeine
    { from: 'cluster-ad', to: 'mech-reuptake', nt: 'serotonin', pulse: true },
    { from: 'cluster-ad', to: 'mech-enzyme', nt: 'serotonin' }, // MAOIs
    { from: 'cluster-ad', to: 'mech-antagonist', nt: 'serotonin' }, // TCA, atypicals
    { from: 'cluster-ap', to: 'mech-antagonist', nt: 'dopamine', pulse: true },
    { from: 'cluster-anx', to: 'mech-allosteric', nt: 'gaba', pulse: true },
    { from: 'cluster-anx', to: 'mech-agonist', nt: 'gaba' }, // barbiturate at high dose
    { from: 'cluster-anaes', to: 'mech-channel', nt: 'glutamate', pulse: true }, // ketamine NMDA
    { from: 'cluster-anaes', to: 'mech-allosteric', nt: 'gaba' }, // propofol
    { from: 'cluster-anaes', to: 'mech-channel', nt: 'norepinephrine' }, // lidocaine, TTX Nav
    { from: 'cluster-opi', to: 'mech-agonist', nt: 'mu-opioid', pulse: true },
    { from: 'cluster-cb', to: 'mech-agonist', nt: 'anandamide', pulse: true },
    { from: 'cluster-hal', to: 'mech-agonist', nt: 'serotonin', pulse: true },
    { from: 'cluster-ach', to: 'mech-enzyme', nt: 'acetylcholine', pulse: true }, // donepezil etc.
    { from: 'cluster-ach', to: 'mech-agonist', nt: 'acetylcholine' }, // nicotine
    { from: 'cluster-ach', to: 'mech-antagonist', nt: 'acetylcholine' }, // atropine
    { from: 'cluster-pd', to: 'mech-prec', nt: 'dopamine', pulse: true },
    { from: 'cluster-pd', to: 'mech-enzyme', nt: 'dopamine' }, // selegiline
    { from: 'cluster-ae', to: 'mech-channel', nt: 'glutamate' }, // Nav blockers
    { from: 'cluster-ae', to: 'mech-allosteric', nt: 'gaba' }, // valproate, gabapentin enhances GABA
    { from: 'cluster-nmda', to: 'mech-channel', nt: 'glutamate', pulse: true },
    { from: 'cluster-tox', to: 'mech-snare', nt: 'acetylcholine', pulse: true }, // BoNT
    { from: 'cluster-tox', to: 'mech-glyr', nt: 'glycine' }, // strychnine
    { from: 'cluster-tox', to: 'mech-enzyme', nt: 'acetylcholine' }, // sarin
  ];

  // mech -> NT
  const mechNT: Connector[] = [
    { from: 'mech-reuptake', to: 'dopamine', nt: 'dopamine', pulse: true },
    { from: 'mech-reuptake', to: 'serotonin', nt: 'serotonin', pulse: true },
    { from: 'mech-reuptake', to: 'norepinephrine', nt: 'norepinephrine' },
    { from: 'mech-vmat', to: 'dopamine', nt: 'dopamine' },
    { from: 'mech-agonist', to: 'gaba', nt: 'gaba' },
    { from: 'mech-agonist', to: 'mu-opioid', nt: 'mu-opioid', pulse: true },
    { from: 'mech-agonist', to: 'serotonin', nt: 'serotonin' },
    { from: 'mech-agonist', to: 'anandamide', nt: 'anandamide' },
    { from: 'mech-agonist', to: 'acetylcholine', nt: 'acetylcholine' },
    { from: 'mech-antagonist', to: 'dopamine', nt: 'dopamine', pulse: true },
    { from: 'mech-antagonist', to: 'serotonin', nt: 'serotonin' },
    { from: 'mech-antagonist', to: 'acetylcholine', nt: 'acetylcholine' },
    { from: 'mech-allosteric', to: 'gaba', nt: 'gaba', pulse: true },
    { from: 'mech-channel', to: 'glutamate', nt: 'glutamate', pulse: true }, // NMDA pore
    { from: 'mech-channel', to: 'norepinephrine', nt: 'norepinephrine' }, // generic Nav (axon)
    { from: 'mech-enzyme', to: 'acetylcholine', nt: 'acetylcholine', pulse: true },
    { from: 'mech-enzyme', to: 'dopamine', nt: 'dopamine' },
    { from: 'mech-enzyme', to: 'serotonin', nt: 'serotonin' },
    { from: 'mech-snare', to: 'acetylcholine', nt: 'acetylcholine', pulse: true },
    { from: 'mech-release', to: 'dopamine', nt: 'dopamine' },
    { from: 'mech-glyr', to: 'glycine', nt: 'glycine' },
    { from: 'mech-prec', to: 'dopamine', nt: 'dopamine' },
    { from: 'mech-2nd', to: 'norepinephrine', nt: 'norepinephrine' }, // caffeine adenosine, indirect
  ];

  // NT -> condition
  const ntCond: Connector[] = [
    { from: 'dopamine', to: 'parkinsons', nt: 'dopamine', pulse: true },
    { from: 'dopamine', to: 'schizophrenia', nt: 'dopamine', pulse: true },
    { from: 'dopamine', to: 'addiction', nt: 'dopamine' },
    { from: 'dopamine', to: 'adhd', nt: 'dopamine' },
    { from: 'dopamine', to: 'tourette', nt: 'dopamine' },
    { from: 'serotonin', to: 'mdd', nt: 'serotonin', pulse: true },
    { from: 'serotonin', to: 'gad', nt: 'serotonin' },
    { from: 'serotonin', to: 'ocd', nt: 'serotonin' },
    { from: 'serotonin', to: 'panic-disorder', nt: 'serotonin' },
    { from: 'serotonin', to: 'migraine', nt: 'serotonin' },
    { from: 'norepinephrine', to: 'mdd', nt: 'norepinephrine' },
    { from: 'norepinephrine', to: 'adhd', nt: 'norepinephrine' },
    { from: 'acetylcholine', to: 'alzheimers', nt: 'acetylcholine', pulse: true },
    { from: 'acetylcholine', to: 'myasthenia-gravis', nt: 'acetylcholine' },
    { from: 'glutamate', to: 'epilepsy-temporal', nt: 'glutamate', pulse: true },
    { from: 'glutamate', to: 'als', nt: 'glutamate' },
    { from: 'glutamate', to: 'huntingtons', nt: 'glutamate' },
    { from: 'glutamate', to: 'alzheimers', nt: 'glutamate' },
    { from: 'gaba', to: 'epilepsy-temporal', nt: 'gaba', pulse: true },
    { from: 'gaba', to: 'gad', nt: 'gaba' },
    { from: 'gaba', to: 'panic-disorder', nt: 'gaba' },
    { from: 'glycine', to: 'epilepsy-temporal', nt: 'glycine' },
    { from: 'anandamide', to: 'addiction', nt: 'anandamide' },
    { from: 'mu-opioid', to: 'addiction', nt: 'mu-opioid', pulse: true },
  ];

  // ============================================================
  // Helpers — resolve y center for endpoints
  // ============================================================
  const drugClusterCenter = (id: string): number => {
    const c = drugClusters.find((x) => x.id === id);
    return c ? c.y + c.h / 2 : 400;
  };
  const mechCenter = (id: string): number => {
    const m = mechBoxes.find((x) => x.id === id);
    return m ? m.y + m.h / 2 : 400;
  };
  const ntCenter = (id: string): number => {
    if (id === 'mu-opioid') return opioidRow.y + 18;
    const r = ntRows.find((x) => x.id === id);
    return r ? r.y + 18 : 400;
  };
  const condCenter = (id: string): number => {
    const c = conditions.find((x) => x.id === id);
    return c ? c.y + 9 : 400;
  };

  const ntColor = (id: string): string => {
    if (id === 'mu-opioid') return opioidRow.color;
    const r = ntRows.find((x) => x.id === id);
    return r ? r.color : '#888';
  };

  // ============================================================
  // Render
  // ============================================================
  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <marker id="px-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#555" />
        </marker>
        <marker id="px-arrow-inhib" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 0 9" stroke="#7f1d1d" strokeWidth="2" />
        </marker>
        <linearGradient id="px-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf9f2" />
          <stop offset="100%" stopColor="#f4eedc" />
        </linearGradient>
        <pattern id="px-paper-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e6dfca" strokeWidth="0.4" />
        </pattern>
      </defs>

      {/* Background */}
      <rect x="0" y="0" width="1400" height="900" fill="url(#px-bg)" />
      <rect x="0" y="0" width="1400" height="900" fill="url(#px-paper-grid)" />

      {/* ============== Title row ============== */}
      <g pointerEvents="none">
        <text x="700" y="34" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#3a2e1f">
          {t('Neuropharmacology — drug class × mechanism × NT system',
            'Neuropharmakologie — Substanzklasse × Mechanismus × Transmittersystem')}
        </text>
        <text x="700" y="54" textAnchor="middle" fontSize="11" fill="#6b5d44" fontStyle="italic">
          {t('a cross-reference map · click any term to inspect',
            'Querverweis-Karte · jeden Begriff anklicken, um zu inspizieren')}
        </text>
        <line x1="80" y1="68" x2="1320" y2="68" stroke="#a89c7a" strokeWidth="0.7" strokeDasharray="2,3" />
      </g>

      {/* ============== Column headers ============== */}
      <g pointerEvents="none">
        <text x={(drugColLeft + drugColRight) / 2} y="86" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b4327">
          {t('I · Drug class', 'I · Substanzklasse')}
        </text>
        <text x={(mechColLeft + mechColRight) / 2} y="86" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b4327">
          {t('II · Mechanism / target', 'II · Mechanismus / Zielmolekül')}
        </text>
        <text x={(ntColLeft + ntColRight) / 2} y="86" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b4327">
          {t('III · NT system', 'III · Transmittersystem')}
        </text>
        <text x={(condColLeft + condColRight) / 2} y="86" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b4327">
          {t('IV · Clinical', 'IV · Klinik')}
        </text>
      </g>

      {/* ============== CONNECTOR LINES (under boxes) ============== */}
      <g className="bio-pw-pharma-connectors" pointerEvents="none">
        {/* drug -> mech */}
        {drugMech.map((c, i) => {
          const y1 = drugClusterCenter(c.from);
          const y2 = mechCenter(c.to);
          const x1 = drugColRight;
          const x2 = mechColLeft;
          const mid = (x1 + x2) / 2;
          const d = `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
          return (
            <path
              key={`dm-${i}`}
              d={d}
              fill="none"
              stroke={ntColor(c.nt)}
              strokeWidth={c.pulse ? 1.6 : 1}
              strokeOpacity={c.pulse ? 0.65 : 0.32}
              className={c.pulse ? 'bio-pw-anim-flow-path' : undefined}
              strokeDasharray={c.pulse ? undefined : '3,2'}
            />
          );
        })}

        {/* mech -> NT */}
        {mechNT.map((c, i) => {
          const y1 = mechCenter(c.from);
          const y2 = ntCenter(c.to);
          const x1 = mechColRight;
          const x2 = ntColLeft;
          const mid = (x1 + x2) / 2;
          const d = `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
          return (
            <path
              key={`mn-${i}`}
              d={d}
              fill="none"
              stroke={ntColor(c.nt)}
              strokeWidth={c.pulse ? 1.6 : 1}
              strokeOpacity={c.pulse ? 0.7 : 0.34}
              className={c.pulse ? 'bio-pw-anim-flow-path' : undefined}
              strokeDasharray={c.pulse ? undefined : '3,2'}
            />
          );
        })}

        {/* NT -> condition */}
        {ntCond.map((c, i) => {
          const y1 = ntCenter(c.from);
          const y2 = condCenter(c.to);
          const x1 = ntColRight;
          const x2 = condColLeft;
          const mid = (x1 + x2) / 2;
          const d = `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
          return (
            <path
              key={`nc-${i}`}
              d={d}
              fill="none"
              stroke={ntColor(c.nt)}
              strokeWidth={c.pulse ? 1.4 : 0.9}
              strokeOpacity={c.pulse ? 0.65 : 0.3}
              className={c.pulse ? 'bio-pw-anim-flow-path' : undefined}
              strokeDasharray={c.pulse ? undefined : '2,2'}
            />
          );
        })}
      </g>

      {/* ============== LEFT COLUMN — Drug class clusters ============== */}
      {drugClusters.map((cluster) => {
        const x = drugColLeft;
        const y = cluster.y;
        const w = drugColRight - drugColLeft;
        const h = cluster.h;
        return (
          <g key={cluster.id}>
            {/* outer cluster frame */}
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx="6"
              fill="#fff7e8"
              stroke="#9a4031"
              strokeWidth="1.1"
            />
            {/* category title bar */}
            <rect x={x} y={y} width={w} height="14" rx="6" fill="#fee2e2" stroke="none" />
            <rect x={x} y={y + 8} width={w} height="6" fill="#fee2e2" stroke="none" />
            <text x={x + 8} y={y + 11} fontSize="9" fontWeight="bold" fill="#7f1d1d">
              {t(cluster.title, cluster.titleDe)}
            </text>
            {/* drug callouts */}
            {cluster.drugs.map((d, i) => {
              const perRow = 3;
              const col = i % perRow;
              const row = Math.floor(i / perRow);
              const cellW = (w - 12) / perRow;
              const dx = x + 6 + col * cellW;
              const dy = y + 18 + row * 14;
              return (
                <g
                  key={d.id}
                  className="bio-pw-inspectable bio-pw-callout-drug"
                  onClick={inspect(d.id)}
                >
                  <rect x={dx} y={dy} width={cellW - 2} height="12" rx="2" fill="#fef2f2" stroke="#b91c1c" strokeWidth="0.7" />
                  {d.label.length > 17 ? (
                    <text x={dx + (cellW - 2) / 2} y={dy + 9} textAnchor="middle" fontSize="6.2" fill="#7f1d1d" fontWeight="bold" lengthAdjust="spacingAndGlyphs" textLength={cellW - 6}>
                      {d.label}
                    </text>
                  ) : (
                    <text x={dx + (cellW - 2) / 2} y={dy + 9} textAnchor="middle" fontSize="6.2" fill="#7f1d1d" fontWeight="bold">
                      {d.label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}

      {/* ============== MIDDLE COLUMN — Mechanism boxes ============== */}
      {mechBoxes.map((m) => {
        const x = mechColLeft;
        const y = m.y;
        const w = mechColRight - mechColLeft;
        const h = m.h;
        const inner = (
          <>
            <rect x={x} y={y} width={w} height={h} rx="5" fill="#f5f0df" stroke="#5b4327" strokeWidth="1.2" />
            <text x={x + 10} y={y + 16} fontSize="10" fontWeight="bold" fill="#3a2e1f">
              {t(m.title, m.titleDe)}
            </text>
            <text x={x + 10} y={y + 30} fontSize="8" fill="#5b4327" fontStyle="italic">
              {t(m.sub, m.subDe)}
            </text>
          </>
        );
        if (m.inspectId) {
          return (
            <g key={m.id} className="bio-pw-inspectable" onClick={inspect(m.inspectId)}>
              {inner}
            </g>
          );
        }
        return <g key={m.id}>{inner}</g>;
      })}

      {/* ============== RIGHT COLUMN — NT systems ============== */}
      {[...ntRows, opioidRow].map((r) => {
        const x = ntColLeft;
        const y = r.y;
        const w = ntColRight - ntColLeft;
        const h = 36;
        return (
          <g key={r.id} className="bio-pw-inspectable" onClick={inspect(r.id)}>
            <rect x={x} y={y} width={w} height={h} rx="5" fill={r.fill} stroke={r.color} strokeWidth="1.4" />
            <circle cx={x + 12} cy={y + h / 2} r="6" fill={r.color} stroke="#3a2e1f" strokeWidth="0.6" />
            <text x={x + 24} y={y + 16} fontSize="9.5" fontWeight="bold" fill="#3a2e1f">
              {t(r.label, r.labelDe)}
            </text>
            <text x={x + 24} y={y + 28} fontSize="7" fill="#5b4327" fontStyle="italic">
              {t(`system: ${r.id.replace('-', ' ')}`, `System: ${r.id.replace('-', ' ')}`)}
            </text>
          </g>
        );
      })}

      {/* ============== FAR RIGHT — Conditions ============== */}
      <g>
        {conditions.map((c) => {
          const x = condColLeft;
          const y = c.y;
          const w = condColRight - condColLeft;
          const h = 26;
          return (
            <g key={c.id} className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect(c.id)}>
              <rect x={x} y={y} width={w} height={h} rx="4" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="1" />
              <text x={x + w / 2} y={y + 17} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1e3a8a">
                {t(c.label, c.labelDe)}
              </text>
            </g>
          );
        })}
      </g>

      {/* ============== TOP-RIGHT LEGEND ============== */}
      <g>
        <rect x="1148" y="32" width="222" height="40" rx="4" fill="#fffaee" stroke="#a89c7a" strokeWidth="0.8" />
        <text x="1158" y="46" fontSize="8.5" fontWeight="bold" fill="#5b4327">
          {t('NT colour key', 'Transmitter-Farbschlüssel')}
        </text>
        {[
          { c: 'var(--nt-da, #c0392b)', l: 'DA' },
          { c: 'var(--nt-5ht, #4a6b34)', l: '5-HT' },
          { c: 'var(--nt-ne, #2c5282)', l: 'NE' },
          { c: 'var(--nt-ach, #b8860b)', l: 'ACh' },
          { c: 'var(--nt-glu, #d27a3a)', l: 'Glu' },
          { c: 'var(--nt-gaba, #2d6a6a)', l: 'GABA' },
          { c: '#7d6b5d', l: 'Gly' },
          { c: '#5c8a4b', l: 'eCB' },
          { c: '#7c4a3a', l: 'Op' },
        ].map((sw, i) => (
          <g key={i} transform={`translate(${1158 + (i % 5) * 42}, ${52 + Math.floor(i / 5) * 12})`}>
            <rect x="0" y="0" width="10" height="6" rx="1" fill={sw.c} />
            <text x="14" y="6" fontSize="7" fill="#3a2e1f">{sw.l}</text>
          </g>
        ))}
      </g>

      {/* ============== BOTTOM PANEL — Drug pair contrasts ============== */}
      <g>
        <rect x="40" y="848" width="1320" height="48" rx="6" fill="#fffaee" stroke="#7c5d2c" strokeWidth="1.2" />
        <text x="52" y="861" fontSize="9.5" fontWeight="bold" fill="#5b4327">
          {t('Pedagogically critical pairs / contrasts', 'Lehrreich gegenübergestellte Paare')}
        </text>

        {/* Pair 1: Cocaine vs amphetamine */}
        <g transform="translate(52, 866)">
          <rect x="0" y="0" width="200" height="28" rx="3" fill="#fef2f2" stroke="#b91c1c" strokeWidth="0.8" />
          <text x="6" y="11" fontSize="8" fontWeight="bold" fill="#7f1d1d">
            {t('Cocaine vs amphetamine', 'Kokain vs Amphetamin')}
          </text>
          <g className="bio-pw-inspectable" onClick={inspect('cocaine')}>
            <text x="6" y="22" fontSize="6.5" fill="#7f1d1d">cocaine: blocks DAT</text>
          </g>
          <g className="bio-pw-inspectable" onClick={inspect('amphetamine')}>
            <text x="104" y="22" fontSize="6.5" fill="#7f1d1d">amph: reverses DAT</text>
          </g>
        </g>

        {/* Pair 2: Diazepam vs phenobarbital */}
        <g transform="translate(262, 866)">
          <rect x="0" y="0" width="200" height="28" rx="3" fill="#dcfce7" stroke="#166534" strokeWidth="0.8" />
          <text x="6" y="11" fontSize="8" fontWeight="bold" fill="#14532d">
            {t('Diazepam vs phenobarbital', 'Diazepam vs Phenobarbital')}
          </text>
          <g className="bio-pw-inspectable" onClick={inspect('diazepam')}>
            <text x="6" y="22" fontSize="6.5" fill="#14532d">BZD: GABA-A allosteric</text>
          </g>
          <g className="bio-pw-inspectable" onClick={inspect('phenobarbital')}>
            <text x="116" y="22" fontSize="6.5" fill="#14532d">barb: agonist (high)</text>
          </g>
        </g>

        {/* Pair 3: BoNT vs tetanus */}
        <g transform="translate(472, 866)">
          <rect x="0" y="0" width="200" height="28" rx="3" fill="#fef3c7" stroke="#a16207" strokeWidth="0.8" />
          <text x="6" y="11" fontSize="8" fontWeight="bold" fill="#854d0e">
            {t('BoNT vs tetanus', 'BoNT vs Tetanus')}
          </text>
          <g className="bio-pw-inspectable" onClick={inspect('botulinum-toxin-a')}>
            <text x="6" y="22" fontSize="6.5" fill="#854d0e">BoNT: NMJ ACh</text>
          </g>
          <text x="104" y="22" fontSize="6.5" fill="#854d0e">TeNT: spinal Gly</text>
        </g>

        {/* Pair 4: Strychnine vs tetanus */}
        <g transform="translate(682, 866)">
          <rect x="0" y="0" width="200" height="28" rx="3" fill="#ede9fe" stroke="#5b21b6" strokeWidth="0.8" />
          <text x="6" y="11" fontSize="8" fontWeight="bold" fill="#4c1d95">
            {t('Strychnine vs tetanus', 'Strychnin vs Tetanus')}
          </text>
          <g className="bio-pw-inspectable" onClick={inspect('strychnine')}>
            <text x="6" y="22" fontSize="6.5" fill="#4c1d95">Strych: GlyR antag</text>
          </g>
          <text x="104" y="22" fontSize="6.5" fill="#4c1d95">TeNT: SNARE cleave</text>
        </g>

        {/* Pair 5: Selegiline vs phenelzine */}
        <g transform="translate(892, 866)">
          <rect x="0" y="0" width="220" height="28" rx="3" fill="#fee2e2" stroke="#991b1b" strokeWidth="0.8" />
          <text x="6" y="11" fontSize="8" fontWeight="bold" fill="#7f1d1d">
            {t('Selegiline vs phenelzine', 'Selegilin vs Phenelzin')}
          </text>
          <g className="bio-pw-inspectable" onClick={inspect('selegiline')}>
            <text x="6" y="22" fontSize="6.5" fill="#7f1d1d">selegiline: MAO-B</text>
          </g>
          <g className="bio-pw-inspectable" onClick={inspect('phenelzine')}>
            <text x="112" y="22" fontSize="6.5" fill="#7f1d1d">phenelzine: MAO-A/B</text>
          </g>
        </g>

        {/* Pair 6: L-DOPA + carbidopa */}
        <g transform="translate(1122, 866)">
          <rect x="0" y="0" width="220" height="28" rx="3" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.8" />
          <text x="6" y="11" fontSize="8" fontWeight="bold" fill="#1e3a8a">
            {t('L-DOPA + carbidopa', 'L-DOPA + Carbidopa')}
          </text>
          <g className="bio-pw-inspectable" onClick={inspect('l-dopa')}>
            <text x="6" y="22" fontSize="6.5" fill="#1e3a8a">L-DOPA: → DA in CNS</text>
          </g>
          <g className="bio-pw-inspectable" onClick={inspect('carbidopa')}>
            <text x="116" y="22" fontSize="6.5" fill="#1e3a8a">carbi: blocks periph</text>
          </g>
        </g>
      </g>

      {/* ============== Hotspot layer (always last) ============== */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(PharmacologyOverlayLayout);
