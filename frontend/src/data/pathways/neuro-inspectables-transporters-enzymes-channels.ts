import type { InspectableRegistry } from '../../types/pathway';

/**
 * Inspectables for neurotransmitter transporters, metabolising enzymes,
 * and ion channels. Used by the synapse / neuron stages of the neuro pathway.
 *
 * Categories used here: 'transporter' | 'enzyme' | 'ion-channel'.
 */
export const NEURO_INSPECTABLES_TRANSPORTERS_ENZYMES_CHANNELS: InspectableRegistry = {
  // ============================================================
  // ============== TRANSPORTERS — plasma membrane ==============
  // ============================================================
  // Plasma-membrane SLC6 NT transporters: Na⁺/Cl⁻-coupled symporters
  // that clear neurotransmitter from the cleft back into the presynapse.

  'dat': {
    id: 'dat',
    category: 'transporter',
    name: { en: 'DAT — Dopamine Transporter', de: 'DAT — Dopamin-Transporter' },
    shortDesc: {
      en: 'Plasma-membrane Na⁺/Cl⁻-coupled symporter that clears dopamine from the cleft.',
      de: 'Plasmamembran-Na⁺/Cl⁻-Symporter, der Dopamin aus dem Spalt entfernt.',
    },
    longDesc: {
      en: 'DAT (SLC6A3) is the main mechanism terminating dopaminergic signalling — it pumps DA back into the presynaptic terminal using the Na⁺ gradient. Highly expressed in striatum and VTA. Cocaine and methylphenidate block DAT (raising synaptic DA); amphetamine reverses it (DA efflux). DAT availability is imaged with [¹²³I]β-CIT/DaTscan in Parkinson diagnostics.',
      de: 'DAT (SLC6A3) ist der wichtigste Abschaltmechanismus dopaminerger Signale — er pumpt DA mithilfe des Na⁺-Gradienten zurueck in die Praesynapse. Stark exprimiert im Striatum und VTA. Kokain und Methylphenidat blockieren DAT (synaptisches DA ↑); Amphetamin kehrt ihn um (DA-Efflux). DAT wird mit [¹²³I]β-CIT/DaTscan in der Parkinson-Diagnostik bildgebend dargestellt.',
    },
    function: {
      en: 'Reuptake of dopamine into the presynapse',
      de: 'Wiederaufnahme von Dopamin in die Praesynapse',
    },
    facts: [
      { en: 'SLC6A3, 12 transmembrane helices', de: 'SLC6A3, 12 Transmembranhelices' },
      { en: 'Cocaine/methylphenidate block; amphetamine reverses', de: 'Kokain/Methylphenidat blockieren; Amphetamin kehrt um' },
      { en: 'DaTscan: in vivo marker of DA neurons', de: 'DaTscan: In-vivo-Marker dopaminerger Neurone' },
    ],
    uniprotId: 'Q01959',
  },

  'sert': {
    id: 'sert',
    category: 'transporter',
    name: { en: 'SERT — Serotonin Transporter', de: 'SERT — Serotonin-Transporter' },
    shortDesc: {
      en: 'SLC6A4 plasma-membrane symporter that clears 5-HT — main SSRI target.',
      de: 'SLC6A4-Plasmamembran-Symporter, der 5-HT entfernt — Haupt-Ziel der SSRI.',
    },
    longDesc: {
      en: 'SERT couples 5-HT reuptake to inward Na⁺ and Cl⁻ flux and outward K⁺. SSRIs (fluoxetine, sertraline, citalopram) competitively block SERT, raising synaptic 5-HT and (after weeks) producing antidepressant effects. MDMA reverses SERT, causing massive 5-HT release. The 5-HTTLPR promoter polymorphism modulates expression and stress reactivity.',
      de: 'SERT koppelt 5-HT-Wiederaufnahme an einwaertsgerichteten Na⁺- und Cl⁻-Fluss und auswaertsgerichteten K⁺. SSRIs (Fluoxetin, Sertralin, Citalopram) blockieren SERT kompetitiv, erhoehen das synaptische 5-HT und wirken (nach Wochen) antidepressiv. MDMA kehrt SERT um und setzt massiv 5-HT frei. Der 5-HTTLPR-Promotor-Polymorphismus moduliert Expression und Stressreaktivitaet.',
    },
    function: {
      en: 'Reuptake of serotonin into the presynapse',
      de: 'Wiederaufnahme von Serotonin in die Praesynapse',
    },
    facts: [
      { en: 'SLC6A4', de: 'SLC6A4' },
      { en: 'SSRIs block; MDMA reverses', de: 'SSRIs blockieren; MDMA kehrt um' },
      { en: '5-HTTLPR polymorphism studied in mood research', de: '5-HTTLPR-Polymorphismus in der Stimmungsforschung untersucht' },
    ],
    uniprotId: 'P31645',
  },

  'net': {
    id: 'net',
    category: 'transporter',
    name: { en: 'NET — Norepinephrine Transporter', de: 'NET — Noradrenalin-Transporter' },
    shortDesc: {
      en: 'SLC6A2 plasma-membrane symporter clearing norepinephrine (and some DA in PFC).',
      de: 'SLC6A2-Plasmamembran-Symporter, entfernt Noradrenalin (und etwas DA im PFC).',
    },
    longDesc: {
      en: 'NET drives reuptake of NE in the locus coeruleus projections and sympathetic nerve terminals. In the prefrontal cortex it also clears dopamine, because DAT is sparse there. Targets include atomoxetine and reboxetine (selective NET blockers), tricyclic antidepressants, and the "S/NRI" class (e.g. venlafaxine, duloxetine).',
      de: 'NET treibt die Wiederaufnahme von NA in den Locus-coeruleus-Projektionen und sympathischen Nervenenden. Im praefrontalen Kortex entfernt er auch Dopamin, da DAT dort kaum exprimiert ist. Angriffspunkt von Atomoxetin und Reboxetin (selektive NET-Blocker), Trizyklika sowie der „S/NRI"-Klasse (z. B. Venlafaxin, Duloxetin).',
    },
    function: {
      en: 'Reuptake of norepinephrine (and PFC dopamine)',
      de: 'Wiederaufnahme von Noradrenalin (und PFC-Dopamin)',
    },
    facts: [
      { en: 'SLC6A2', de: 'SLC6A2' },
      { en: 'Atomoxetine: ADHD therapy', de: 'Atomoxetin: ADHS-Therapie' },
      { en: 'Clears DA in prefrontal cortex', de: 'Entfernt DA im praefrontalen Kortex' },
    ],
    uniprotId: 'P23975',
  },

  'gat1': {
    id: 'gat1',
    category: 'transporter',
    name: { en: 'GAT-1 — GABA Transporter 1', de: 'GAT-1 — GABA-Transporter 1' },
    shortDesc: {
      en: 'Main GABA reuptake transporter, predominantly in glia and neurons near GABAergic synapses.',
      de: 'Wichtigster GABA-Reuptake-Transporter, ueberwiegend in Glia und Neuronen GABAerger Synapsen.',
    },
    longDesc: {
      en: 'GAT-1 (SLC6A1) co-transports GABA with 2 Na⁺ and 1 Cl⁻ into cells, terminating fast inhibition. It is the target of tiagabine, an antiepileptic that prolongs GABA action by blocking reuptake. Loss-of-function variants in SLC6A1 cause myoclonic-atonic epilepsy and intellectual disability.',
      de: 'GAT-1 (SLC6A1) co-transportiert GABA mit 2 Na⁺ und 1 Cl⁻ in die Zelle und beendet die schnelle Inhibition. Angriffspunkt von Tiagabin, einem Antiepileptikum, das durch Reuptake-Block die GABA-Wirkung verlaengert. Loss-of-function-Varianten in SLC6A1 verursachen myoklonisch-astatische Epilepsie und geistige Behinderung.',
    },
    function: {
      en: 'GABA reuptake from synaptic cleft',
      de: 'GABA-Wiederaufnahme aus dem synaptischen Spalt',
    },
    facts: [
      { en: 'SLC6A1', de: 'SLC6A1' },
      { en: 'Target of tiagabine', de: 'Ziel von Tiagabin' },
      { en: '2 Na⁺ + 1 Cl⁻ : 1 GABA', de: '2 Na⁺ + 1 Cl⁻ : 1 GABA' },
    ],
  },

  'gat2': {
    id: 'gat2',
    category: 'transporter',
    name: { en: 'GAT-2 — GABA Transporter 2', de: 'GAT-2 — GABA-Transporter 2' },
    shortDesc: {
      en: 'Minor GABA transporter, expressed in meninges, liver, kidney and developing brain.',
      de: 'Untergeordneter GABA-Transporter, in Meningen, Leber, Niere und sich entwickelndem Gehirn.',
    },
    longDesc: {
      en: 'GAT-2 (SLC6A13) contributes only modestly to brain GABA clearance compared with GAT-1 and GAT-3. It is most prominent in leptomeninges and choroid plexus, where it may regulate GABA homeostasis at the blood–CSF interface. Limited pharmacology — most "GAT inhibitors" target GAT-1.',
      de: 'GAT-2 (SLC6A13) traegt im Gehirn nur wenig zur GABA-Clearance bei, verglichen mit GAT-1 und GAT-3. Am staerksten in Leptomeningen und Plexus choroideus exprimiert, wo er die GABA-Homoeostase an der Blut-Liquor-Schranke mitsteuern koennte. Wenig pharmakologisch ausgenutzt — die meisten „GAT-Inhibitoren" treffen GAT-1.',
    },
    function: {
      en: 'Auxiliary GABA reuptake',
      de: 'Sekundaere GABA-Wiederaufnahme',
    },
    facts: [
      { en: 'SLC6A13', de: 'SLC6A13' },
      { en: 'Meninges, choroid plexus, periphery', de: 'Meningen, Plexus choroideus, Peripherie' },
    ],
  },

  'gat3': {
    id: 'gat3',
    category: 'transporter',
    name: { en: 'GAT-3 — GABA Transporter 3', de: 'GAT-3 — GABA-Transporter 3' },
    shortDesc: {
      en: 'Astrocytic GABA transporter; takes up GABA that escapes the cleft (spillover).',
      de: 'Astrozytaerer GABA-Transporter; nimmt GABA auf, das aus dem Spalt entweicht (Spillover).',
    },
    longDesc: {
      en: 'GAT-3 (SLC6A11) sits on astrocyte processes ensheathing GABAergic synapses. By clearing spillover GABA it limits tonic activation of extrasynaptic GABA-A receptors. Together with GAT-1 it tightly controls the duration of inhibitory tone, and is increasingly studied as a target in epilepsy and absence seizures.',
      de: 'GAT-3 (SLC6A11) sitzt auf astrozytaeren Fortsaetzen, die GABAerge Synapsen umhuellen. Durch Aufnahme von Spillover-GABA begrenzt er die tonische Aktivierung extrasynaptischer GABA-A-Rezeptoren. Zusammen mit GAT-1 kontrolliert er die Dauer inhibitorischer Toni und wird zunehmend als Target bei Epilepsie und Absencen untersucht.',
    },
    function: {
      en: 'Astrocytic GABA uptake (spillover control)',
      de: 'Astrozytaere GABA-Aufnahme (Spillover-Kontrolle)',
    },
    facts: [
      { en: 'SLC6A11', de: 'SLC6A11' },
      { en: 'Limits tonic GABA-A activation', de: 'Begrenzt tonische GABA-A-Aktivierung' },
      { en: 'Studied in absence epilepsy', de: 'Erforscht bei Absencen-Epilepsie' },
    ],
  },

  'eaat1': {
    id: 'eaat1',
    category: 'transporter',
    name: { en: 'EAAT1 (GLAST)', de: 'EAAT1 (GLAST)' },
    shortDesc: {
      en: 'Glial glutamate transporter, dominant in cerebellar Bergmann glia.',
      de: 'Glialer Glutamat-Transporter, dominant in cerebellaerer Bergmann-Glia.',
    },
    longDesc: {
      en: 'EAAT1 (SLC1A3) co-transports Glu with 3 Na⁺ + 1 H⁺ in and 1 K⁺ out, allowing it to concentrate Glu against a 10⁵-fold gradient. In the cerebellum it surrounds parallel-fibre/Purkinje synapses on Bergmann glia. Loss-of-function variants cause episodic ataxia type 6.',
      de: 'EAAT1 (SLC1A3) co-transportiert Glu mit 3 Na⁺ + 1 H⁺ einwaerts und 1 K⁺ auswaerts und kann Glu gegen einen 10⁵-fachen Gradienten anreichern. Im Kleinhirn umhuellt er Parallelfaser/Purkinje-Synapsen auf Bergmann-Glia. Loss-of-function-Varianten verursachen die episodische Ataxie Typ 6.',
    },
    function: {
      en: 'Glial glutamate uptake (cerebellum)',
      de: 'Gliale Glutamat-Aufnahme (Kleinhirn)',
    },
    facts: [
      { en: 'SLC1A3', de: 'SLC1A3' },
      { en: 'Bergmann glia in cerebellum', de: 'Bergmann-Glia im Kleinhirn' },
      { en: 'Episodic ataxia type 6 if mutated', de: 'Episodische Ataxie Typ 6 bei Mutation' },
    ],
  },

  'eaat2': {
    id: 'eaat2',
    category: 'transporter',
    name: { en: 'EAAT2 (GLT-1)', de: 'EAAT2 (GLT-1)' },
    shortDesc: {
      en: 'Main glial glutamate transporter — handles ~90% of brain glutamate uptake.',
      de: 'Wichtigster glialer Glutamat-Transporter — uebernimmt ~90 % der Glutamat-Aufnahme im Gehirn.',
    },
    longDesc: {
      en: 'EAAT2 (SLC1A2) is hugely abundant on astrocytes throughout the cortex, hippocampus and basal ganglia, where it terminates Glu signalling and prevents excitotoxicity. Loss of EAAT2 contributes to motor-neuron death in ALS, and ceftriaxone is studied as an EAAT2 expression-enhancer. Counter-transports 3 Na⁺/1 H⁺ in, 1 K⁺ out.',
      de: 'EAAT2 (SLC1A2) ist auf Astrozyten in Kortex, Hippocampus und Basalganglien massiv exprimiert, beendet die Glu-Signalisierung und verhindert Exzitotoxizitaet. Verlust von EAAT2 traegt bei ALS zum Motoneuron-Tod bei; Ceftriaxon wird als EAAT2-Expressionsverstaerker untersucht. Counter-transportiert 3 Na⁺/1 H⁺ einwaerts, 1 K⁺ auswaerts.',
    },
    function: {
      en: 'Astrocytic glutamate clearance',
      de: 'Astrozytaere Glutamat-Clearance',
    },
    facts: [
      { en: 'SLC1A2', de: 'SLC1A2' },
      { en: '~90% of brain Glu uptake', de: '~90 % der Hirn-Glu-Aufnahme' },
      { en: 'Reduced in ALS', de: 'Bei ALS reduziert' },
    ],
  },

  'eaat3': {
    id: 'eaat3',
    category: 'transporter',
    name: { en: 'EAAT3 (EAAC1)', de: 'EAAT3 (EAAC1)' },
    shortDesc: {
      en: 'Neuronal glutamate transporter — also imports cysteine for glutathione synthesis.',
      de: 'Neuronaler Glutamat-Transporter — importiert auch Cystein fuer die Glutathion-Synthese.',
    },
    longDesc: {
      en: 'EAAT3 (SLC1A1) is expressed on neurons (peri-synaptic dendrites and somata) and contributes to glutamate clearance and to cysteine uptake — a rate-limiting step in neuronal glutathione synthesis (antioxidant defence). Variants are associated with obsessive-compulsive disorder.',
      de: 'EAAT3 (SLC1A1) ist neuronal exprimiert (perisynaptische Dendriten und Somata) und beteiligt sich an Glutamat-Clearance sowie Cystein-Aufnahme — einem geschwindigkeitsbestimmenden Schritt der neuronalen Glutathion-Synthese (Antioxidantienabwehr). Varianten sind mit Zwangsstoerung assoziiert.',
    },
    function: {
      en: 'Neuronal Glu clearance + cysteine import',
      de: 'Neuronale Glu-Clearance + Cystein-Import',
    },
    facts: [
      { en: 'SLC1A1', de: 'SLC1A1' },
      { en: 'Cysteine import → glutathione', de: 'Cystein-Import → Glutathion' },
      { en: 'Variants linked to OCD', de: 'Varianten mit Zwangsstoerung assoziiert' },
    ],
  },

  'cht': {
    id: 'cht',
    category: 'transporter',
    name: { en: 'ChT — Choline Transporter', de: 'ChT — Cholin-Transporter' },
    shortDesc: {
      en: 'High-affinity Na⁺-dependent choline uptake — rate-limiting for ACh synthesis.',
      de: 'Hochaffiner Na⁺-abhaengiger Cholin-Import — geschwindigkeitsbestimmend fuer die ACh-Synthese.',
    },
    longDesc: {
      en: 'ChT1 (SLC5A7) imports choline into cholinergic terminals after AChE has hydrolysed ACh in the cleft. Because ChAT has plenty of capacity, choline supply via ChT1 sets the rate of ACh synthesis. Hemicholinium-3 blocks ChT1 and is a classic experimental tool. Loss-of-function: congenital myasthenic syndrome.',
      de: 'ChT1 (SLC5A7) importiert Cholin nach AChE-Hydrolyse in cholinerge Endigungen. Da ChAT ausreichend Kapazitaet hat, bestimmt der Cholin-Nachschub durch ChT1 die ACh-Syntheserate. Hemicholinium-3 blockiert ChT1 und ist ein klassisches experimentelles Werkzeug. Loss-of-function: kongenitales myasthenes Syndrom.',
    },
    function: {
      en: 'Choline import — rate-limits ACh synthesis',
      de: 'Cholin-Import — limitiert die ACh-Synthese',
    },
    facts: [
      { en: 'SLC5A7', de: 'SLC5A7' },
      { en: 'Blocked by hemicholinium-3', de: 'Durch Hemicholinium-3 blockiert' },
      { en: 'Mutations: congenital myasthenia', de: 'Mutationen: kongenitale Myasthenie' },
    ],
  },

  'oct3': {
    id: 'oct3',
    category: 'transporter',
    name: { en: 'OCT3 — Organic Cation Transporter 3', de: 'OCT3 — Organischer-Kationen-Transporter 3' },
    shortDesc: {
      en: 'Low-affinity, high-capacity "uptake-2" route for monoamines — Na⁺-independent.',
      de: 'Niedrigaffiner, hochkapazitaetiger „Uptake-2"-Weg fuer Monoamine — Na⁺-unabhaengig.',
    },
    longDesc: {
      en: 'OCT3 (SLC22A3) sits on neurons, glia and the BBB. It clears monoamines (DA, NE, 5-HT, histamine) at high concentrations, complementing the high-affinity SLC6 transporters. It is blocked by corticosterone and decynium-22, and contributes to the "uptake-2" mechanism that limits monoamine spillover.',
      de: 'OCT3 (SLC22A3) sitzt auf Neuronen, Glia und der BHS. Es entfernt Monoamine (DA, NE, 5-HT, Histamin) bei hohen Konzentrationen und ergaenzt die hochaffinen SLC6-Transporter. Wird durch Corticosteron und Decynium-22 blockiert und liefert den „Uptake-2"-Mechanismus, der den Monoamin-Spillover begrenzt.',
    },
    function: {
      en: 'Low-affinity monoamine clearance ("uptake-2")',
      de: 'Niedrigaffine Monoamin-Clearance („Uptake-2")',
    },
    facts: [
      { en: 'SLC22A3', de: 'SLC22A3' },
      { en: 'Na⁺-independent, polyspecific', de: 'Na⁺-unabhaengig, polyspezifisch' },
      { en: 'Blocked by corticosterone', de: 'Durch Corticosteron blockiert' },
    ],
  },

  // ============================================================
  // ============== TRANSPORTERS — vesicular (SLC18) ============
  // ============================================================
  // H⁺-antiporter family. Use the V-ATPase H⁺ gradient to load
  // neurotransmitter into synaptic vesicles.

  'vmat2': {
    id: 'vmat2',
    category: 'transporter',
    name: { en: 'VMAT2 — Vesicular Monoamine Transporter 2', de: 'VMAT2 — Vesikulaerer Monoamin-Transporter 2' },
    shortDesc: {
      en: 'Loads dopamine, NE, 5-HT, and histamine into synaptic vesicles via H⁺ antiport.',
      de: 'Laedt Dopamin, NA, 5-HT und Histamin per H⁺-Antiport in synaptische Vesikel.',
    },
    longDesc: {
      en: 'VMAT2 (SLC18A2) exchanges 2 luminal H⁺ for 1 cytosolic monoamine, exploiting the V-ATPase-built proton gradient. It is the target of reserpine (irreversible inhibition → catecholamine depletion → first effective antipsychotic / hypertensive in the 1950s). Tetrabenazine and valbenazine are modern reversible VMAT2 blockers used for chorea and tardive dyskinesia. Vesicular sequestration also protects monoamines from MAO.',
      de: 'VMAT2 (SLC18A2) tauscht 2 luminale H⁺ gegen 1 zytosolisches Monoamin und nutzt den von der V-ATPase aufgebauten Protonengradienten. Angriffspunkt von Reserpin (irreversible Hemmung → Catecholamin-Depletion → erstes wirksames Antipsychotikum/Antihypertonikum der 1950er). Tetrabenazin und Valbenazin sind moderne reversible VMAT2-Blocker bei Chorea und tardiver Dyskinesie. Die vesikulaere Bindung schuetzt Monoamine zudem vor MAO.',
    },
    function: {
      en: 'Vesicle loading of monoamines',
      de: 'Vesikulaeres Beladen mit Monoaminen',
    },
    facts: [
      { en: 'SLC18A2', de: 'SLC18A2' },
      { en: '2 H⁺ : 1 monoamine antiport', de: '2 H⁺ : 1 Monoamin Antiport' },
      { en: 'Reserpine, tetrabenazine, valbenazine', de: 'Reserpin, Tetrabenazin, Valbenazin' },
    ],
  },

  'vgat': {
    id: 'vgat',
    category: 'transporter',
    name: { en: 'VGAT (VIAAT)', de: 'VGAT (VIAAT)' },
    shortDesc: {
      en: 'Loads GABA and glycine into inhibitory synaptic vesicles.',
      de: 'Laedt GABA und Glycin in inhibitorische synaptische Vesikel.',
    },
    longDesc: {
      en: 'VGAT (SLC32A1) is the only vesicular transporter shared by GABAergic and glycinergic neurons — its presence is the molecular hallmark of an inhibitory presynapse. It uses both ΔpH and Δψ of the vesicle, with looser coupling than VMAT2. Selectivity between GABA and glycine is set by the cytosolic content of each transmitter rather than by VGAT itself.',
      de: 'VGAT (SLC32A1) ist der einzige vesikulaere Transporter, den GABAerge und glycinerge Neurone teilen — seine Praesenz ist das molekulare Erkennungsmerkmal einer inhibitorischen Praesynapse. Er nutzt sowohl ΔpH als auch Δψ des Vesikels und ist lockerer gekoppelt als VMAT2. Die Selektivitaet GABA vs. Glycin ergibt sich aus der zytosolischen Verfuegbarkeit, nicht aus VGAT selbst.',
    },
    function: {
      en: 'Vesicle loading of GABA + glycine',
      de: 'Vesikulaeres Beladen von GABA + Glycin',
    },
    facts: [
      { en: 'SLC32A1', de: 'SLC32A1' },
      { en: 'Marker of inhibitory presynapse', de: 'Marker inhibitorischer Praesynapsen' },
    ],
  },

  'vglut1': {
    id: 'vglut1',
    category: 'transporter',
    name: { en: 'VGLUT1', de: 'VGLUT1' },
    shortDesc: {
      en: 'Vesicular glutamate transporter, dominant in cortex and hippocampus.',
      de: 'Vesikulaerer Glutamat-Transporter, dominant in Kortex und Hippocampus.',
    },
    longDesc: {
      en: 'VGLUT1 (SLC17A7) packages Glu into synaptic vesicles, primarily in cortical and hippocampal pyramidal neurons. Loading depends mainly on Δψ across the vesicle membrane and requires Cl⁻. VGLUT presence is the defining marker of glutamatergic synapses and is widely used as an immunohistochemical tag.',
      de: 'VGLUT1 (SLC17A7) verpackt Glu in synaptische Vesikel, vor allem in kortikalen und hippocampalen Pyramidenzellen. Die Beladung haengt vor allem von Δψ der Vesikelmembran ab und benoetigt Cl⁻. VGLUT-Praesenz ist der definierende Marker glutamaterger Synapsen und wird in der Immunhistochemie breit eingesetzt.',
    },
    function: {
      en: 'Glu loading in cortical/hippocampal vesicles',
      de: 'Glu-Beladung kortikaler/hippocampaler Vesikel',
    },
    facts: [
      { en: 'SLC17A7', de: 'SLC17A7' },
      { en: 'Marker of glutamatergic synapse', de: 'Marker glutamaterger Synapsen' },
    ],
  },

  'vglut2': {
    id: 'vglut2',
    category: 'transporter',
    name: { en: 'VGLUT2', de: 'VGLUT2' },
    shortDesc: {
      en: 'Vesicular glutamate transporter, dominant in subcortical Glu neurons.',
      de: 'Vesikulaerer Glutamat-Transporter, dominant in subkortikalen Glu-Neuronen.',
    },
    longDesc: {
      en: 'VGLUT2 (SLC17A6) carries the same Glu-loading function as VGLUT1 but is expressed in subcortical structures (thalamus, brainstem, hypothalamus, deep cerebellar nuclei). Both isoforms are largely non-overlapping during development. VGLUT2 knockout is embryonic-lethal due to abolished excitatory drive in vital brainstem circuits.',
      de: 'VGLUT2 (SLC17A6) erfuellt die gleiche Glu-Beladung wie VGLUT1, ist aber in subkortikalen Strukturen exprimiert (Thalamus, Hirnstamm, Hypothalamus, tiefe Kleinhirnkerne). Beide Isoformen sind entwicklungsbedingt weitgehend nicht ueberlappend. VGLUT2-Knockout ist embryonal letal, da der exzitatorische Antrieb in lebenswichtigen Hirnstammkreisen wegfaellt.',
    },
    function: {
      en: 'Glu loading in subcortical vesicles',
      de: 'Glu-Beladung subkortikaler Vesikel',
    },
    facts: [
      { en: 'SLC17A6', de: 'SLC17A6' },
      { en: 'Knockout: embryonic-lethal', de: 'Knockout: embryonal letal' },
    ],
  },

  'vacht': {
    id: 'vacht',
    category: 'transporter',
    name: { en: 'VAChT — Vesicular ACh Transporter', de: 'VAChT — Vesikulaerer ACh-Transporter' },
    shortDesc: {
      en: 'Loads acetylcholine into synaptic vesicles via H⁺ antiport.',
      de: 'Laedt Acetylcholin per H⁺-Antiport in synaptische Vesikel.',
    },
    longDesc: {
      en: 'VAChT (SLC18A3) imports cytosolic ACh into vesicles in exchange for 2 luminal H⁺. Its gene sits inside the first intron of the ChAT gene — the cholinergic locus — so ChAT and VAChT are co-regulated. Vesamicol is a non-competitive blocker used as a research tool. Reduced VAChT in NMJ disorders impairs neuromuscular transmission.',
      de: 'VAChT (SLC18A3) importiert zytosolisches ACh in Vesikel im Austausch gegen 2 luminale H⁺. Sein Gen liegt im ersten Intron des ChAT-Gens — dem cholinergen Locus — sodass ChAT und VAChT co-reguliert sind. Vesamicol ist ein nicht-kompetitiver Blocker und Forschungswerkzeug. Reduzierter VAChT bei NMJ-Stoerungen beeintraechtigt die neuromuskulaere Uebertragung.',
    },
    function: {
      en: 'Vesicular ACh loading',
      de: 'Vesikulaere ACh-Beladung',
    },
    facts: [
      { en: 'SLC18A3', de: 'SLC18A3' },
      { en: 'Vesamicol = non-competitive blocker', de: 'Vesamicol = nicht-kompetitiver Blocker' },
      { en: 'Located inside ChAT gene locus', de: 'Liegt innerhalb des ChAT-Gen-Locus' },
    ],
  },

  // ============================================================
  // ====================== ENZYMES =============================
  // ============================================================

  'tyrosine-hydroxylase': {
    id: 'tyrosine-hydroxylase',
    category: 'enzyme',
    name: { en: 'Tyrosine Hydroxylase (TH)', de: 'Tyrosin-Hydroxylase (TH)' },
    shortDesc: {
      en: 'Rate-limiting enzyme of catecholamine synthesis: Tyr → L-DOPA.',
      de: 'Geschwindigkeitsbestimmendes Enzym der Catecholamin-Synthese: Tyr → L-DOPA.',
    },
    longDesc: {
      en: 'TH oxidises L-tyrosine to L-DOPA using O₂ and the cofactor tetrahydrobiopterin (BH₄), with non-heme Fe²⁺ at the active site. It is end-product inhibited by DA and NE, and activated by PKA/CaMKII phosphorylation of N-terminal serines. TH is the gold-standard immunohistochemical marker for catecholaminergic neurons (dopamine, NE, adrenaline).',
      de: 'TH oxidiert L-Tyrosin zu L-DOPA mithilfe von O₂ und dem Cofaktor Tetrahydrobiopterin (BH₄) sowie Fe²⁺ im aktiven Zentrum. Endprodukt-Hemmung durch DA und NA; Aktivierung durch PKA/CaMKII-Phosphorylierung N-terminaler Serine. TH ist der Goldstandard-Marker fuer catecholaminerge Neurone (Dopamin, NA, Adrenalin) in der Immunhistochemie.',
    },
    function: {
      en: 'Tyr + O₂ + BH₄ → L-DOPA + BH₂',
      de: 'Tyr + O₂ + BH₄ → L-DOPA + BH₂',
    },
    facts: [
      { en: 'Cofactors: BH₄, Fe²⁺, O₂', de: 'Cofaktoren: BH₄, Fe²⁺, O₂' },
      { en: 'End-product inhibited by DA/NE', de: 'Endprodukt-Hemmung durch DA/NA' },
      { en: 'Marker for catecholaminergic neurons', de: 'Marker catecholaminerger Neurone' },
    ],
    uniprotId: 'P07101',
    ecNumber: '1.14.16.2',
  },

  'aadc': {
    id: 'aadc',
    category: 'enzyme',
    name: { en: 'AADC — Aromatic L-Amino Acid Decarboxylase', de: 'AADC — Aromatische-L-Aminosaeure-Decarboxylase' },
    shortDesc: {
      en: 'Decarboxylates L-DOPA → DA and 5-HTP → 5-HT (a.k.a. DOPA decarboxylase).',
      de: 'Decarboxyliert L-DOPA → DA und 5-HTP → 5-HT (auch DOPA-Decarboxylase).',
    },
    longDesc: {
      en: 'AADC uses pyridoxal-5′-phosphate (PLP, vitamin B6) to decarboxylate aromatic amino acids. It works on both L-DOPA and 5-HTP (and trace amines), and is shared by all monoaminergic neurons. In Parkinson disease, peripheral AADC is selectively blocked by carbidopa or benserazide so that orally given L-DOPA reaches the brain intact. AADC deficiency is a treatable inherited movement disorder.',
      de: 'AADC nutzt Pyridoxal-5′-phosphat (PLP, Vitamin B6) zur Decarboxylierung aromatischer Aminosaeuren. Wirkt sowohl auf L-DOPA als auch 5-HTP (und Spuren-Amine) und wird von allen monoaminergen Neuronen geteilt. Bei der Parkinson-Krankheit wird peripheres AADC selektiv durch Carbidopa oder Benserazid blockiert, damit oral gegebenes L-DOPA das Gehirn intakt erreicht. AADC-Mangel ist eine behandelbare erbliche Bewegungsstoerung.',
    },
    function: {
      en: 'L-DOPA → DA; 5-HTP → 5-HT (PLP-dependent)',
      de: 'L-DOPA → DA; 5-HTP → 5-HT (PLP-abhaengig)',
    },
    facts: [
      { en: 'Cofactor: PLP (vitamin B6)', de: 'Cofaktor: PLP (Vitamin B6)' },
      { en: 'Carbidopa/benserazide block peripheral AADC', de: 'Carbidopa/Benserazid blockieren peripheres AADC' },
      { en: 'Used by DA, 5-HT, NE, His neurons', de: 'Genutzt von DA-, 5-HT-, NA-, His-Neuronen' },
    ],
    uniprotId: 'P20711',
    ecNumber: '4.1.1.28',
  },

  'dbh': {
    id: 'dbh',
    category: 'enzyme',
    name: { en: 'DBH — Dopamine β-Hydroxylase', de: 'DBH — Dopamin-β-Hydroxylase' },
    shortDesc: {
      en: 'Inside the vesicle, hydroxylates DA → norepinephrine (NE-only neurons).',
      de: 'Im Vesikel: Hydroxyliert DA → Noradrenalin (NA-Neurone).',
    },
    longDesc: {
      en: 'DBH is unique among NT-synthesising enzymes — it is bound to the inner face of synaptic vesicles, so noradrenergic neurons must first import DA into the vesicle (via VMAT2) and only then hydroxylate it. DBH uses ascorbate as electron donor and Cu²⁺ at the active site, requires O₂. DBH-deficiency causes severe orthostatic hypotension; disulfiram (anti-alcohol drug) inhibits DBH.',
      de: 'DBH ist unter den NT-synthetisierenden Enzymen einzigartig — es haengt an der Innenseite synaptischer Vesikel, sodass noradrenerge Neurone DA erst per VMAT2 ins Vesikel importieren und dort hydroxylieren. DBH nutzt Ascorbat als Elektronendonor und Cu²⁺ im aktiven Zentrum, benoetigt O₂. DBH-Mangel verursacht schwere orthostatische Hypotonie; Disulfiram (Antabus) hemmt DBH.',
    },
    function: {
      en: 'DA + ascorbate + O₂ → NE (in vesicle)',
      de: 'DA + Ascorbat + O₂ → NA (im Vesikel)',
    },
    facts: [
      { en: 'Cofactors: ascorbate, Cu²⁺, O₂', de: 'Cofaktoren: Ascorbat, Cu²⁺, O₂' },
      { en: 'Localised inside vesicle', de: 'Im Vesikel lokalisiert' },
      { en: 'DBH-deficiency: orthostatic hypotension', de: 'DBH-Mangel: orthostatische Hypotonie' },
    ],
    ecNumber: '1.14.17.1',
  },

  'pnmt': {
    id: 'pnmt',
    category: 'enzyme',
    name: { en: 'PNMT — Phenylethanolamine N-Methyltransferase', de: 'PNMT — Phenylethanolamin-N-Methyltransferase' },
    shortDesc: {
      en: 'Converts norepinephrine to adrenaline (epinephrine), using SAM as methyl donor.',
      de: 'Wandelt Noradrenalin in Adrenalin (Epinephrin) um, mit SAM als Methylgruppendonor.',
    },
    longDesc: {
      en: 'PNMT is mainly expressed in chromaffin cells of the adrenal medulla, with a smaller population of brainstem PNMT⁺ neurons (C1, C2, C3 groups) projecting to autonomic nuclei. It uses S-adenosylmethionine (SAM → SAH) and is induced by glucocorticoids draining from the adrenal cortex — a beautiful example of intra-adrenal hormonal coupling.',
      de: 'PNMT ist vor allem in chromaffinen Zellen des Nebennierenmarks exprimiert; daneben in einer kleineren Population PNMT⁺-Hirnstammneurone (C1-, C2-, C3-Gruppen), die in autonome Kerne projizieren. Es nutzt S-Adenosylmethionin (SAM → SAH) und wird durch Glucocorticoide aus der Nebennierenrinde induziert — ein schoenes Beispiel intra-adrenaler hormoneller Kopplung.',
    },
    function: {
      en: 'NE + SAM → adrenaline + SAH',
      de: 'NA + SAM → Adrenalin + SAH',
    },
    facts: [
      { en: 'Adrenal medulla + brainstem C1/C2/C3', de: 'Nebennierenmark + Hirnstamm-C1/C2/C3' },
      { en: 'Glucocorticoid-induced', de: 'Durch Glucocorticoide induziert' },
      { en: 'Cofactor: SAM', de: 'Cofaktor: SAM' },
    ],
    ecNumber: '2.1.1.28',
  },

  'mao-a': {
    id: 'mao-a',
    category: 'enzyme',
    name: { en: 'MAO-A — Monoamine Oxidase A', de: 'MAO-A — Monoaminoxidase A' },
    shortDesc: {
      en: 'Outer-mitochondrial flavoenzyme; oxidatively deaminates 5-HT and NE preferentially.',
      de: 'Aeussere mitochondriale Flavoprotein-Oxidase; deaminiert bevorzugt 5-HT und NA.',
    },
    longDesc: {
      en: 'MAO-A is a flavin (FAD)-containing enzyme on the outer mitochondrial membrane. It deaminates 5-HT, NE and tyramine, producing H₂O₂ as by-product (reactive oxygen). Selective MAO-A inhibitors (moclobemide) treat depression. Non-selective irreversible MAOIs (tranylcypromine, phenelzine) require strict tyramine-free diet to avoid the "cheese reaction" hypertensive crisis.',
      de: 'MAO-A ist ein FAD-haltiges Enzym auf der aeusseren Mitochondrienmembran. Es deaminiert 5-HT, NA und Tyramin und liefert H₂O₂ (reaktiver Sauerstoff). Selektive MAO-A-Hemmer (Moclobemid) werden gegen Depression eingesetzt. Nicht-selektive, irreversible MAOIs (Tranylcypromin, Phenelzin) erfordern eine tyraminarme Diaet zur Vermeidung der hypertensiven „Kaese-Reaktion".',
    },
    function: {
      en: 'Monoamine + O₂ → aldehyde + NH₃ + H₂O₂',
      de: 'Monoamin + O₂ → Aldehyd + NH₃ + H₂O₂',
    },
    facts: [
      { en: 'Cofactor: FAD', de: 'Cofaktor: FAD' },
      { en: 'Prefers 5-HT, NE, tyramine', de: 'Bevorzugt 5-HT, NA, Tyramin' },
      { en: 'Moclobemide: reversible inhibitor', de: 'Moclobemid: reversibler Hemmer' },
    ],
    uniprotId: 'P21397',
    ecNumber: '1.4.3.4',
  },

  'mao-b': {
    id: 'mao-b',
    category: 'enzyme',
    name: { en: 'MAO-B — Monoamine Oxidase B', de: 'MAO-B — Monoaminoxidase B' },
    shortDesc: {
      en: 'Outer-mitochondrial flavoenzyme; preferentially deaminates DA and PEA.',
      de: 'Aeussere mitochondriale Flavoprotein-Oxidase; deaminiert bevorzugt DA und PEA.',
    },
    longDesc: {
      en: 'MAO-B sits beside MAO-A on the outer mitochondrial membrane and shares its FAD chemistry, but selects for dopamine, β-phenylethylamine and benzylamine. Selegiline and rasagiline are selective irreversible MAO-B inhibitors used in early Parkinson disease to slow DA breakdown. MAO-B activity rises with age and in glia.',
      de: 'MAO-B sitzt neben MAO-A in der aeusseren Mitochondrienmembran und teilt die FAD-Chemie, bevorzugt aber Dopamin, β-Phenylethylamin und Benzylamin. Selegilin und Rasagilin sind selektive, irreversible MAO-B-Hemmer und werden im fruehen Morbus Parkinson zur DA-Schonung eingesetzt. MAO-B-Aktivitaet steigt mit dem Alter und ist in Glia hoch.',
    },
    function: {
      en: 'Monoamine + O₂ → aldehyde + NH₃ + H₂O₂',
      de: 'Monoamin + O₂ → Aldehyd + NH₃ + H₂O₂',
    },
    facts: [
      { en: 'Cofactor: FAD', de: 'Cofaktor: FAD' },
      { en: 'Selegiline, rasagiline target MAO-B', de: 'Selegilin, Rasagilin treffen MAO-B' },
      { en: 'Activity rises with age', de: 'Aktivitaet steigt mit dem Alter' },
    ],
    uniprotId: 'P27338',
    ecNumber: '1.4.3.4',
  },

  'comt': {
    id: 'comt',
    category: 'enzyme',
    name: { en: 'COMT — Catechol-O-Methyltransferase', de: 'COMT — Catechol-O-Methyltransferase' },
    shortDesc: {
      en: 'Methylates the 3-OH of catechols (DA, NE, L-DOPA) using SAM.',
      de: 'Methyliert die 3-OH-Gruppe von Catecholen (DA, NA, L-DOPA) mit SAM.',
    },
    longDesc: {
      en: 'COMT exists in cytosolic (S-COMT) and membrane-bound (MB-COMT) forms. It complements MAO in catecholamine catabolism, particularly in the prefrontal cortex (where DAT is sparse). Tolcapone and entacapone are COMT inhibitors used as adjuncts to L-DOPA in Parkinson disease, prolonging its plasma half-life. The Val158Met polymorphism affects PFC dopamine and cognitive performance.',
      de: 'COMT existiert in zytosolischer (S-COMT) und membrangebundener (MB-COMT) Form. Es ergaenzt MAO im Catecholamin-Abbau, besonders im praefrontalen Kortex (wo DAT kaum vorkommt). Tolcapon und Entacapon sind COMT-Hemmer und Begleitmedikation zu L-DOPA bei Morbus Parkinson; sie verlaengern dessen Plasmahalbwertszeit. Der Val158Met-Polymorphismus beeinflusst PFC-Dopamin und kognitive Leistung.',
    },
    function: {
      en: 'Catechol + SAM → 3-O-methyl-catechol + SAH',
      de: 'Catechol + SAM → 3-O-Methyl-Catechol + SAH',
    },
    facts: [
      { en: 'Cytosolic + membrane forms', de: 'Zytosolische + membrangebundene Form' },
      { en: 'Tolcapone/entacapone in Parkinson', de: 'Tolcapon/Entacapon bei Parkinson' },
      { en: 'Val158Met affects PFC DA', de: 'Val158Met beeinflusst PFC-DA' },
    ],
    ecNumber: '2.1.1.6',
  },

  'chat': {
    id: 'chat',
    category: 'enzyme',
    name: { en: 'ChAT — Choline Acetyltransferase', de: 'ChAT — Cholin-Acetyltransferase' },
    shortDesc: {
      en: 'Cytosolic enzyme that synthesises ACh from choline + acetyl-CoA.',
      de: 'Zytosolisches Enzym, das ACh aus Cholin + Acetyl-CoA bildet.',
    },
    longDesc: {
      en: 'ChAT condenses choline (imported by ChT1) with the acetyl group of acetyl-CoA to make ACh. It is highly abundant — substrate availability (choline) is rate-limiting, not enzyme capacity. ChAT is the gold-standard marker of cholinergic neurons (basal forebrain, striatal interneurons, motor neurons, autonomic ganglia). Loss in basal forebrain cholinergic neurons is a hallmark of Alzheimer disease.',
      de: 'ChAT verbindet Cholin (per ChT1 importiert) mit der Acetylgruppe des Acetyl-CoA zu ACh. Es ist hoch exprimiert — limitierend ist der Substrat-Nachschub (Cholin), nicht die Enzymkapazitaet. ChAT ist der Goldstandard-Marker cholinerger Neurone (Basalvorderhirn, striatale Interneurone, Motoneurone, autonome Ganglien). Sein Verlust im Basalvorderhirn ist ein Markenzeichen der Alzheimer-Krankheit.',
    },
    function: {
      en: 'Choline + acetyl-CoA → ACh + CoA',
      de: 'Cholin + Acetyl-CoA → ACh + CoA',
    },
    facts: [
      { en: 'Cytosolic', de: 'Zytosolisch' },
      { en: 'Marker of cholinergic neurons', de: 'Marker cholinerger Neurone' },
      { en: 'Loss in Alzheimer basal forebrain', de: 'Verlust im Alzheimer-Basalvorderhirn' },
    ],
    uniprotId: 'P28329',
    ecNumber: '2.3.1.6',
  },

  'ache': {
    id: 'ache',
    category: 'enzyme',
    name: { en: 'AChE — Acetylcholinesterase', de: 'AChE — Acetylcholinesterase' },
    shortDesc: {
      en: 'Cleft-resident esterase that hydrolyses ACh — among the fastest enzymes known.',
      de: 'Im Spalt verankerte Esterase, hydrolysiert ACh — eines der schnellsten Enzyme.',
    },
    longDesc: {
      en: 'AChE hydrolyses ACh into choline + acetate at ~10⁴ molecules per second per active site, virtually diffusion-limited. It is anchored in the synaptic basal lamina at the NMJ and on neuronal membranes. Reversible inhibitors (donepezil, rivastigmine, galantamine) treat Alzheimer dementia; irreversible organophosphates (sarin, parathion) cause life-threatening cholinergic crisis. Pyridostigmine is used for myasthenia gravis.',
      de: 'AChE hydrolysiert ACh zu Cholin + Acetat mit ~10⁴ Molekuelen pro Sekunde pro Aktivzentrum — praktisch diffusionsbegrenzt. Verankert in der synaptischen Basallamina an der NMJ und auf neuronalen Membranen. Reversible Hemmer (Donepezil, Rivastigmin, Galantamin) behandeln Alzheimer-Demenz; irreversible Organophosphate (Sarin, Parathion) loesen lebensbedrohliche cholinerge Krisen aus. Pyridostigmin bei Myasthenia gravis.',
    },
    function: {
      en: 'ACh + H₂O → choline + acetate',
      de: 'ACh + H₂O → Cholin + Acetat',
    },
    facts: [
      { en: '~10⁴ ACh per second per site', de: '~10⁴ ACh pro Sekunde pro Stelle' },
      { en: 'Donepezil, rivastigmine: Alzheimer', de: 'Donepezil, Rivastigmin: Alzheimer' },
      { en: 'Organophosphates: irreversible', de: 'Organophosphate: irreversibel' },
    ],
    uniprotId: 'P22303',
    ecNumber: '3.1.1.7',
  },

  'bche': {
    id: 'bche',
    category: 'enzyme',
    name: { en: 'BChE — Butyrylcholinesterase', de: 'BChE — Butyrylcholinesterase' },
    shortDesc: {
      en: 'Plasma + glial cholinesterase with broader substrate specificity than AChE.',
      de: 'Cholinesterase im Plasma und in Glia mit breiterer Substratspezifitaet als AChE.',
    },
    longDesc: {
      en: 'BChE (pseudocholinesterase) hydrolyses a wide range of choline esters and other esters in plasma and glia. It detoxifies many drugs (succinylcholine, cocaine, mivacurium); BChE deficiency causes prolonged paralysis after succinylcholine. In Alzheimer brain BChE rises in plaques while AChE falls, motivating dual-action inhibitors like rivastigmine.',
      de: 'BChE (Pseudocholinesterase) hydrolysiert eine Vielzahl von Cholinestern und anderen Estern in Plasma und Glia. Sie detoxifiziert viele Pharmaka (Succinylcholin, Kokain, Mivacurium); BChE-Mangel fuehrt nach Succinylcholin zu verlaengerter Laehmung. Im Alzheimer-Hirn steigt BChE in Plaques, waehrend AChE faellt — Begruendung fuer dualwirksame Hemmer wie Rivastigmin.',
    },
    function: {
      en: 'Hydrolyses choline esters + drug esters',
      de: 'Hydrolysiert Cholinester + Pharmaka-Ester',
    },
    facts: [
      { en: 'Plasma + glia', de: 'Plasma + Glia' },
      { en: 'BChE-deficiency: succinylcholine apnea', de: 'BChE-Mangel: Succinylcholin-Apnoe' },
      { en: 'Rivastigmine inhibits both AChE+BChE', de: 'Rivastigmin hemmt AChE+BChE' },
    ],
    ecNumber: '3.1.1.8',
  },

  'gad65': {
    id: 'gad65',
    category: 'enzyme',
    name: { en: 'GAD65 — Glutamate Decarboxylase 65', de: 'GAD65 — Glutamat-Decarboxylase 65' },
    shortDesc: {
      en: 'Vesicle-associated GAD isoform; supplies "on-demand" GABA at terminals.',
      de: 'Vesikel-assoziierte GAD-Isoform; liefert GABA „auf Abruf" am Terminal.',
    },
    longDesc: {
      en: 'GAD65 (GAD2) is anchored to synaptic vesicles via palmitoylation, so it makes GABA right next to VGAT, supporting fast vesicle refilling. It is regulated dynamically by binding/release of its PLP cofactor. Anti-GAD65 autoantibodies appear in stiff-person syndrome, autoimmune cerebellar ataxia and a subset of type 1 diabetes.',
      de: 'GAD65 (GAD2) ist palmitoyliert an synaptische Vesikel verankert und produziert GABA direkt neben VGAT, was schnelles Wiederbefuellen der Vesikel ermoeglicht. Es wird dynamisch durch Bindung/Freigabe seines PLP-Cofaktors reguliert. Anti-GAD65-Autoantikoerper treten beim Stiff-Person-Syndrom, der autoimmunen zerebellaeren Ataxie und einer Untergruppe des Typ-1-Diabetes auf.',
    },
    function: {
      en: 'Glu → GABA + CO₂ (vesicle-localised)',
      de: 'Glu → GABA + CO₂ (vesikel-lokalisiert)',
    },
    facts: [
      { en: 'Cofactor: PLP', de: 'Cofaktor: PLP' },
      { en: 'Vesicle-anchored (palmitoyl)', de: 'Palmitoyliert vesikel-verankert' },
      { en: 'Anti-GAD65: stiff-person syndrome', de: 'Anti-GAD65: Stiff-Person-Syndrom' },
    ],
    ecNumber: '4.1.1.15',
  },

  'gad67': {
    id: 'gad67',
    category: 'enzyme',
    name: { en: 'GAD67 — Glutamate Decarboxylase 67', de: 'GAD67 — Glutamat-Decarboxylase 67' },
    shortDesc: {
      en: 'Cytosolic GAD isoform; produces the bulk of "background" GABA.',
      de: 'Zytosolische GAD-Isoform; liefert den Grossteil des „Grund-GABA".',
    },
    longDesc: {
      en: 'GAD67 (GAD1) is mainly cytosolic and constitutively active, providing tonic GABA for general metabolic needs (the GABA shunt) and basal inhibition. Its expression is markedly reduced in prefrontal cortex of patients with schizophrenia, particularly in parvalbumin-positive interneurons — a key piece of the GABAergic-deficit hypothesis.',
      de: 'GAD67 (GAD1) ist ueberwiegend zytosolisch und konstitutiv aktiv und liefert tonisches GABA fuer allgemeine metabolische Aufgaben (GABA-Shunt) und basale Inhibition. Bei Schizophrenie ist seine Expression im praefrontalen Kortex deutlich reduziert, besonders in Parvalbumin-positiven Interneuronen — ein Kernbefund der GABAergen Defizit-Hypothese.',
    },
    function: {
      en: 'Glu → GABA + CO₂ (cytosolic)',
      de: 'Glu → GABA + CO₂ (zytosolisch)',
    },
    facts: [
      { en: 'Cofactor: PLP', de: 'Cofaktor: PLP' },
      { en: 'Constitutively active', de: 'Konstitutiv aktiv' },
      { en: 'Reduced in PFC PV interneurons (schizophrenia)', de: 'Reduziert in PFC-PV-Interneuronen (Schizophrenie)' },
    ],
    ecNumber: '4.1.1.15',
  },

  'gaba-t': {
    id: 'gaba-t',
    category: 'enzyme',
    name: { en: 'GABA-T — GABA Transaminase', de: 'GABA-T — GABA-Transaminase' },
    shortDesc: {
      en: 'Mitochondrial enzyme that degrades GABA to succinic semialdehyde.',
      de: 'Mitochondriales Enzym, das GABA zu Succinatsemialdehyd abbaut.',
    },
    longDesc: {
      en: 'GABA-T transfers the amino group of GABA onto α-ketoglutarate, yielding succinic semialdehyde and Glu — feeding back into the GABA shunt of the Krebs cycle. Vigabatrin is a suicide-substrate (irreversible) inhibitor used in refractory epilepsy and infantile spasms; long-term use can cause peripheral visual-field defects.',
      de: 'GABA-T uebertraegt die Aminogruppe von GABA auf α-Ketoglutarat und liefert Succinatsemialdehyd und Glu — Rueckspeisung in den GABA-Shunt des Citratzyklus. Vigabatrin ist ein Suizid-Substrat (irreversibler Hemmer) und wird bei refraktaerer Epilepsie und West-Syndrom (BNS) eingesetzt; Langzeit-Anwendung kann periphere Gesichtsfelddefekte verursachen.',
    },
    function: {
      en: 'GABA + α-KG → SSA + Glu',
      de: 'GABA + α-KG → SSA + Glu',
    },
    facts: [
      { en: 'Mitochondrial', de: 'Mitochondrial' },
      { en: 'Vigabatrin: irreversible inhibitor', de: 'Vigabatrin: irreversibler Hemmer' },
      { en: 'Cofactor: PLP', de: 'Cofaktor: PLP' },
    ],
    ecNumber: '2.6.1.19',
  },

  'glutamine-synthetase': {
    id: 'glutamine-synthetase',
    category: 'enzyme',
    name: { en: 'Glutamine Synthetase', de: 'Glutamin-Synthetase' },
    shortDesc: {
      en: 'Astrocytic enzyme: Glu + NH₃ + ATP → Gln; closes the Glu–Gln cycle.',
      de: 'Astrozytaeres Enzym: Glu + NH₃ + ATP → Gln; schliesst den Glu–Gln-Zyklus.',
    },
    longDesc: {
      en: 'Glutamine synthetase is essentially astrocyte-restricted in the brain. It detoxifies Glu and ammonia by combining them into Gln, which is then exported to neurons. There, glutaminase regenerates Glu — the Glu–Gln cycle. Loss of GS contributes to hyperammonaemic encephalopathy in liver failure.',
      de: 'Die Glutamin-Synthetase ist im Hirn praktisch auf Astrozyten beschraenkt. Sie detoxifiziert Glu und Ammoniak, indem sie sie zu Gln verknuepft, das dann in Neurone exportiert wird. Dort regeneriert die Glutaminase wieder Glu — der Glu-Gln-Zyklus. Verlust der GS traegt bei Leberversagen zur hyperammonaemischen Enzephalopathie bei.',
    },
    function: {
      en: 'Glu + NH₃ + ATP → Gln + ADP + Pᵢ',
      de: 'Glu + NH₃ + ATP → Gln + ADP + Pᵢ',
    },
    facts: [
      { en: 'Astrocyte-restricted in brain', de: 'Im Hirn auf Astrozyten beschraenkt' },
      { en: 'Closes Glu–Gln cycle', de: 'Schliesst Glu–Gln-Zyklus' },
      { en: 'Detoxifies NH₃', de: 'Detoxifiziert NH₃' },
    ],
    ecNumber: '6.3.1.2',
  },

  'glutaminase': {
    id: 'glutaminase',
    category: 'enzyme',
    name: { en: 'Glutaminase (GLS)', de: 'Glutaminase (GLS)' },
    shortDesc: {
      en: 'Mitochondrial enzyme in neurons: Gln → Glu + NH₃; reopens the Glu–Gln cycle.',
      de: 'Mitochondriales Enzym in Neuronen: Gln → Glu + NH₃; oeffnet den Glu–Gln-Zyklus.',
    },
    longDesc: {
      en: 'Phosphate-activated glutaminase sits on the inner mitochondrial membrane of neurons (especially Glu and GABA neurons). It hydrolyses Gln imported from astrocytes into Glu, which can then be loaded into vesicles by VGLUT or further decarboxylated by GAD. Glutaminase is also a candidate target in cancer metabolism.',
      de: 'Die phosphat-aktivierte Glutaminase sitzt an der inneren Mitochondrienmembran von Neuronen (vor allem Glu- und GABA-Neuronen). Sie hydrolysiert das aus Astrozyten importierte Gln zu Glu, das dann ueber VGLUT in Vesikel verpackt oder von GAD weiter decarboxyliert werden kann. Glutaminase ist auch ein Kandidaten-Target in der Krebs-Stoffwechselforschung.',
    },
    function: {
      en: 'Gln → Glu + NH₃ (in neuron mitochondria)',
      de: 'Gln → Glu + NH₃ (in Neuron-Mitochondrien)',
    },
    facts: [
      { en: 'Inner mitochondrial membrane', de: 'Innere Mitochondrienmembran' },
      { en: 'Phosphate-activated', de: 'Phosphat-aktiviert' },
      { en: 'Re-opens Glu–Gln cycle', de: 'Oeffnet Glu–Gln-Zyklus' },
    ],
    ecNumber: '3.5.1.2',
  },

  'tph2': {
    id: 'tph2',
    category: 'enzyme',
    name: { en: 'TPH2 — Tryptophan Hydroxylase 2', de: 'TPH2 — Tryptophan-Hydroxylase 2' },
    shortDesc: {
      en: 'Brain-specific isoform; rate-limiting enzyme for serotonin synthesis.',
      de: 'Hirnspezifische Isoform; geschwindigkeitsbestimmend fuer die Serotonin-Synthese.',
    },
    longDesc: {
      en: 'TPH2 hydroxylates L-tryptophan to 5-HTP, using O₂, BH₄, and Fe²⁺ — chemistry analogous to TH. It is restricted to raphe nuclei (TPH1 acts in gut/pineal). Variants in TPH2 have been associated with mood disorders and impulsive aggression. AADC then converts 5-HTP to 5-HT.',
      de: 'TPH2 hydroxyliert L-Tryptophan zu 5-HTP, benoetigt O₂, BH₄ und Fe²⁺ — Chemie analog zu TH. Beschraenkt auf die Raphe-Kerne (TPH1 wirkt im Darm/in der Pinealdruese). Varianten in TPH2 sind mit affektiven Stoerungen und impulsiver Aggression assoziiert. AADC setzt 5-HTP anschliessend zu 5-HT um.',
    },
    function: {
      en: 'Trp + O₂ + BH₄ → 5-HTP + BH₂',
      de: 'Trp + O₂ + BH₄ → 5-HTP + BH₂',
    },
    facts: [
      { en: 'Brain isoform (raphe)', de: 'Hirn-Isoform (Raphe)' },
      { en: 'Cofactors: BH₄, Fe²⁺, O₂', de: 'Cofaktoren: BH₄, Fe²⁺, O₂' },
      { en: 'Rate-limiting for 5-HT', de: 'Limitierend fuer 5-HT' },
    ],
    ecNumber: '1.14.16.4',
  },

  'faah': {
    id: 'faah',
    category: 'enzyme',
    name: { en: 'FAAH — Fatty-Acid Amide Hydrolase', de: 'FAAH — Fettsaeure-Amid-Hydrolase' },
    shortDesc: {
      en: 'Membrane enzyme that hydrolyses anandamide and other fatty-acid amides.',
      de: 'Membranenzym, das Anandamid und andere Fettsaeureamide hydrolysiert.',
    },
    longDesc: {
      en: 'FAAH degrades the endocannabinoid anandamide (AEA) and related lipids (oleamide, PEA), generating arachidonic acid and ethanolamine. FAAH inhibition raises anandamide tone and is being trialled for anxiety and pain — though the BIA 10-2474 trial (2016) caused fatal CNS toxicity, raising caution. A common SNP (Pro129Thr) reduces FAAH activity.',
      de: 'FAAH baut das Endocannabinoid Anandamid (AEA) und verwandte Lipide (Oleamid, PEA) ab und liefert Arachidonsaeure und Ethanolamin. FAAH-Hemmung erhoeht den Anandamid-Tonus und wird gegen Angst und Schmerz untersucht — die BIA-10-2474-Studie (2016) verursachte allerdings toedliche ZNS-Toxizitaet und mahnt zur Vorsicht. Ein verbreiteter SNP (Pro129Thr) senkt die FAAH-Aktivitaet.',
    },
    function: {
      en: 'AEA → arachidonic acid + ethanolamine',
      de: 'AEA → Arachidonsaeure + Ethanolamin',
    },
    facts: [
      { en: 'Postsynaptic ER membrane', de: 'Postsynaptische ER-Membran' },
      { en: 'BIA 10-2474 trial: cautionary tale', de: 'BIA-10-2474-Studie: warnendes Beispiel' },
      { en: 'Pro129Thr SNP reduces activity', de: 'Pro129Thr-SNP senkt Aktivitaet' },
    ],
    ecNumber: '3.5.1.99',
  },

  'magl': {
    id: 'magl',
    category: 'enzyme',
    name: { en: 'MAGL — Monoacylglycerol Lipase', de: 'MAGL — Monoacylglycerol-Lipase' },
    shortDesc: {
      en: 'Presynaptic serine hydrolase; degrades 2-arachidonoylglycerol (2-AG).',
      de: 'Praesynaptische Serin-Hydrolase; baut 2-Arachidonoylglycerol (2-AG) ab.',
    },
    longDesc: {
      en: 'MAGL terminates 2-AG signalling at the presynaptic terminal — the most abundant endocannabinoid in the brain — releasing arachidonic acid and glycerol. JZL184 is a selective MAGL inhibitor that boosts 2-AG levels and produces analgesia and anxiolysis in rodents. MAGL also feeds arachidonic acid into prostaglandin synthesis.',
      de: 'MAGL beendet die 2-AG-Signalisierung am praesynaptischen Terminal — 2-AG ist das haeufigste Endocannabinoid im Hirn — und liefert Arachidonsaeure und Glycerol. JZL184 ist ein selektiver MAGL-Hemmer, der 2-AG-Spiegel erhoeht und in Nagern analgetisch/anxiolytisch wirkt. MAGL speist die Arachidonsaeure ausserdem in die Prostaglandin-Synthese ein.',
    },
    function: {
      en: '2-AG → arachidonic acid + glycerol',
      de: '2-AG → Arachidonsaeure + Glycerol',
    },
    facts: [
      { en: 'Presynaptic', de: 'Praesynaptisch' },
      { en: 'Inhibitor: JZL184', de: 'Hemmer: JZL184' },
      { en: 'Feeds AA → prostaglandins', de: 'Speist AA → Prostaglandine' },
    ],
    ecNumber: '3.1.1.23',
  },

  'dagl': {
    id: 'dagl',
    category: 'enzyme',
    name: { en: 'DAGLα — Diacylglycerol Lipase α', de: 'DAGLα — Diacylglycerol-Lipase α' },
    shortDesc: {
      en: 'Postsynaptic enzyme that produces 2-AG on demand from DAG.',
      de: 'Postsynaptisches Enzym, das 2-AG „auf Abruf" aus DAG bildet.',
    },
    longDesc: {
      en: 'DAGLα cleaves diacylglycerol (DAG) at the sn-1 position to liberate 2-AG. It is concentrated in dendritic spines facing presynaptic CB1 receptors — the molecular basis for retrograde endocannabinoid signalling (the postsynapse tells the presynapse to "calm down"). It is activated downstream of mGluR/Gq/PLCβ.',
      de: 'DAGLα spaltet Diacylglycerol (DAG) an der sn-1-Position und setzt 2-AG frei. Konzentriert in dendritischen Spines gegenueber praesynaptischen CB1-Rezeptoren — die molekulare Grundlage retrograder Endocannabinoid-Signalisierung (die Postsynapse sagt der Praesynapse „beruhig dich"). Aktivierung downstream von mGluR/Gq/PLCβ.',
    },
    function: {
      en: 'DAG → 2-AG (postsynaptic, on demand)',
      de: 'DAG → 2-AG (postsynaptisch, auf Abruf)',
    },
    facts: [
      { en: 'Postsynaptic spines', de: 'Postsynaptische Spines' },
      { en: 'Activated by mGluR/Gq/PLCβ', de: 'Durch mGluR/Gq/PLCβ aktiviert' },
      { en: 'Drives retrograde CB1 signalling', de: 'Treibt retrograde CB1-Signalisierung' },
    ],
    ecNumber: '3.1.1.-',
  },

  'nape-pld': {
    id: 'nape-pld',
    category: 'enzyme',
    name: { en: 'NAPE-PLD', de: 'NAPE-PLD' },
    shortDesc: {
      en: 'Phospholipase D that liberates anandamide from membrane NAPE precursors.',
      de: 'Phospholipase D, die Anandamid aus NAPE-Vorlaeufern in der Membran freisetzt.',
    },
    longDesc: {
      en: 'N-acyl-phosphatidylethanolamine-specific phospholipase D produces anandamide (AEA) and other N-acylethanolamines from membrane NAPEs. Unlike vesicular NTs, AEA is synthesised on demand and immediately released — it is not stored. Knockout reduces but does not abolish AEA, indicating parallel pathways.',
      de: 'Die N-Acyl-Phosphatidylethanolamin-spezifische Phospholipase D bildet Anandamid (AEA) und andere N-Acylethanolamine aus membranstaendigen NAPEs. Anders als vesikulaere NTs wird AEA „auf Abruf" hergestellt und direkt freigesetzt — es wird nicht gespeichert. Knockouts senken AEA, hebt es aber nicht auf — Parallelwege existieren.',
    },
    function: {
      en: 'NAPE → anandamide (on demand)',
      de: 'NAPE → Anandamid (auf Abruf)',
    },
    facts: [
      { en: 'On-demand AEA synthesis', de: 'AEA-Synthese auf Abruf' },
      { en: 'Parallel pathways exist', de: 'Parallele Synthesewege existieren' },
    ],
    ecNumber: '3.1.4.54',
  },

  // ============================================================
  // ===================== ION CHANNELS =========================
  // ============================================================

  // ------------- Voltage-gated Na⁺ (Nav, SCN family) ----------

  'nav-1-1': {
    id: 'nav-1-1',
    category: 'ion-channel',
    name: { en: 'Nav1.1 (SCN1A)', de: 'Nav1.1 (SCN1A)' },
    shortDesc: {
      en: 'Voltage-gated Na⁺ channel critical for fast-spiking GABAergic interneurons.',
      de: 'Spannungsgesteuerter Na⁺-Kanal, entscheidend fuer schnell feuernde GABAerge Interneurone.',
    },
    longDesc: {
      en: 'Nav1.1 is highly expressed at the axon initial segment of parvalbumin⁺ fast-spiking interneurons, sustaining their high firing rates. Loss-of-function mutations in SCN1A reduce inhibitory drive and cause Dravet syndrome (severe myoclonic epilepsy of infancy). Sodium-channel blockers (carbamazepine, lamotrigine) can paradoxically worsen Dravet seizures.',
      de: 'Nav1.1 ist stark im axonalen Initialsegment parvalbumin-positiver schnell feuernder Interneurone exprimiert und ermoeglicht deren hohe Feuerraten. Loss-of-function-Mutationen in SCN1A reduzieren den inhibitorischen Antrieb und verursachen das Dravet-Syndrom (schwere myoklonische Epilepsie des Saeuglings). Natriumkanal-Blocker (Carbamazepin, Lamotrigin) koennen Dravet-Anfaelle paradox verschlimmern.',
    },
    function: {
      en: 'Sustains AP firing in fast-spiking GABA cells',
      de: 'Ermoeglicht AP-Feuern schneller GABA-Zellen',
    },
    facts: [
      { en: 'SCN1A', de: 'SCN1A' },
      { en: 'Dravet syndrome (loss-of-function)', de: 'Dravet-Syndrom (Loss-of-function)' },
      { en: 'Avoid carbamazepine in Dravet', de: 'Carbamazepin bei Dravet meiden' },
    ],
  },

  'nav-1-2': {
    id: 'nav-1-2',
    category: 'ion-channel',
    name: { en: 'Nav1.2 (SCN2A)', de: 'Nav1.2 (SCN2A)' },
    shortDesc: {
      en: 'Voltage-gated Na⁺ channel of excitatory neurons; SCN2A is a leading autism gene.',
      de: 'Spannungsgesteuerter Na⁺-Kanal exzitatorischer Neurone; SCN2A ist ein fuehrendes Autismus-Gen.',
    },
    longDesc: {
      en: 'Nav1.2 is highly expressed early in the proximal axon and during development at the AIS of excitatory pyramidal neurons. SCN2A mutations span a wide spectrum: gain-of-function variants cause early-onset epileptic encephalopathy (often responsive to Na⁺-channel blockers), while loss-of-function variants give later-onset autism / intellectual disability without epilepsy.',
      de: 'Nav1.2 ist im proximalen Axon und entwicklungsbedingt am AIS exzitatorischer Pyramidenzellen stark exprimiert. SCN2A-Mutationen decken ein weites Spektrum ab: Gain-of-Function-Varianten verursachen fruehkindliche epileptische Enzephalopathie (oft Na⁺-Kanal-Blocker-sensibel), Loss-of-Function-Varianten ergeben spaeter einsetzenden Autismus / Intelligenzminderung ohne Epilepsie.',
    },
    function: {
      en: 'AP initiation in excitatory neurons (early)',
      de: 'AP-Initiation in exzitatorischen Neuronen (frueh)',
    },
    facts: [
      { en: 'SCN2A', de: 'SCN2A' },
      { en: 'GoF: epileptic encephalopathy', de: 'GoF: epileptische Enzephalopathie' },
      { en: 'LoF: autism / ID', de: 'LoF: Autismus / ID' },
    ],
  },

  'nav-1-6': {
    id: 'nav-1-6',
    category: 'ion-channel',
    name: { en: 'Nav1.6 (SCN8A)', de: 'Nav1.6 (SCN8A)' },
    shortDesc: {
      en: 'Voltage-gated Na⁺ channel at nodes of Ranvier and the AIS of mature neurons.',
      de: 'Spannungsgesteuerter Na⁺-Kanal an Ranvier-Schnuerringen und AIS reifer Neurone.',
    },
    longDesc: {
      en: 'Nav1.6 dominates the nodes of Ranvier in myelinated axons, ensuring fast saltatory conduction, and replaces Nav1.2 at the distal AIS during maturation. Gain-of-function variants in SCN8A cause severe early-onset epileptic encephalopathy with movement disorder; loss-of-function gives ataxia and cognitive impairment.',
      de: 'Nav1.6 dominiert die Ranvier-Schnuerringe in myelinisierten Axonen und sichert die schnelle saltatorische Erregungsleitung; ersetzt im Reifungsverlauf Nav1.2 am distalen AIS. Gain-of-Function-Varianten in SCN8A verursachen schwere fruehkindliche epileptische Enzephalopathie mit Bewegungsstoerung; Loss-of-Function fuehrt zu Ataxie und kognitiven Defiziten.',
    },
    function: {
      en: 'Saltatory conduction at nodes of Ranvier',
      de: 'Saltatorische Leitung an Ranvier-Knoten',
    },
    facts: [
      { en: 'SCN8A', de: 'SCN8A' },
      { en: 'Nodes of Ranvier + distal AIS', de: 'Ranvier-Knoten + distales AIS' },
      { en: 'GoF: SCN8A encephalopathy', de: 'GoF: SCN8A-Enzephalopathie' },
    ],
  },

  'nav-1-7': {
    id: 'nav-1-7',
    category: 'ion-channel',
    name: { en: 'Nav1.7 (SCN9A)', de: 'Nav1.7 (SCN9A)' },
    shortDesc: {
      en: 'Voltage-gated Na⁺ channel of nociceptors — gateway to pain perception.',
      de: 'Spannungsgesteuerter Na⁺-Kanal der Nozizeptoren — Tor zur Schmerzwahrnehmung.',
    },
    longDesc: {
      en: 'Nav1.7 is preferentially expressed in dorsal root ganglion nociceptors and sympathetic neurons. Gain-of-function mutations cause inherited erythromelalgia ("man on fire") and paroxysmal extreme pain disorder; complete loss-of-function (SCN9A null) produces congenital insensitivity to pain — a beautiful natural validation of Nav1.7 as a pain target. Many pharma efforts have aimed at selective Nav1.7 blockers.',
      de: 'Nav1.7 ist bevorzugt in Nozizeptoren der Dorsalwurzelganglien und sympathischen Neuronen exprimiert. Gain-of-Function-Mutationen verursachen die hereditaere Erythromelalgie („man on fire") und die paroxysmale extreme Schmerzstoerung; vollstaendige Loss-of-Function (SCN9A-Null) fuehrt zur kongenitalen Schmerzunempfindlichkeit — eine eindrucksvolle natuerliche Validierung von Nav1.7 als Schmerzziel. Viele Pharmaprojekte zielen auf selektive Nav1.7-Blocker.',
    },
    function: {
      en: 'AP initiation in nociceptors',
      de: 'AP-Initiation in Nozizeptoren',
    },
    facts: [
      { en: 'SCN9A', de: 'SCN9A' },
      { en: 'Null: congenital insensitivity to pain', de: 'Null: kongenitale Schmerzunempfindlichkeit' },
      { en: 'GoF: erythromelalgia / PEPD', de: 'GoF: Erythromelalgie / PEPD' },
    ],
  },

  // -------- Voltage-gated K⁺ (Kv) -----------

  'kv-delayed-rectifier': {
    id: 'kv-delayed-rectifier',
    category: 'ion-channel',
    name: { en: 'Kv (Delayed Rectifier)', de: 'Kv (Verzoegerter Gleichrichter)' },
    shortDesc: {
      en: 'Slow-activating voltage-gated K⁺ channels that repolarise the action potential.',
      de: 'Langsam aktivierende spannungsgesteuerte K⁺-Kanaele, repolarisieren das Aktionspotenzial.',
    },
    longDesc: {
      en: 'Delayed-rectifier Kv channels (Kv1, Kv2, Kv3, KCNQ family) open hundreds of microseconds after the depolarisation, allowing K⁺ efflux that brings the membrane back to rest after each spike. Kv3 channels in particular underlie the brief APs of fast-spiking interneurons. Tetraethylammonium and 4-aminopyridine are classic blockers.',
      de: 'Verzoegerte Gleichrichter Kv (Kv1-, Kv2-, Kv3-, KCNQ-Familie) oeffnen Hunderte Mikrosekunden nach der Depolarisation und ermoeglichen K⁺-Efflux, der die Membran nach jedem Spike repolarisiert. Vor allem Kv3-Kanaele unterstuetzen die kurzen APs schnell feuernder Interneurone. Tetraethylammonium und 4-Aminopyridin sind klassische Blocker.',
    },
    function: {
      en: 'Repolarisation of the AP',
      de: 'Repolarisation des AP',
    },
    facts: [
      { en: 'Kv1/Kv2/Kv3/KCNQ subfamilies', de: 'Kv1/Kv2/Kv3/KCNQ-Subfamilien' },
      { en: 'Blocked by TEA, 4-AP', de: 'Durch TEA, 4-AP blockiert' },
      { en: 'Kv3 → fast-spiking interneurons', de: 'Kv3 → schnell feuernde Interneurone' },
    ],
  },

  'kv-a-type': {
    id: 'kv-a-type',
    category: 'ion-channel',
    name: { en: 'Kv4 — A-type / Transient K⁺', de: 'Kv4 — A-Typ / Transienter K⁺' },
    shortDesc: {
      en: 'Fast-inactivating "A-type" K⁺ current that delays AP firing and shapes dendritic integration.',
      de: 'Schnell inaktivierender „A-Typ"-K⁺-Strom; verzoegert AP-Feuern und formt dendritische Integration.',
    },
    longDesc: {
      en: 'Kv4-family A-type channels (Kv4.2, Kv4.3) inactivate rapidly upon depolarisation. They are abundant in dendrites of pyramidal neurons, where they limit back-propagating action potentials and dendritic excitability. Plasticity of Kv4.2 (e.g. internalisation after LTP) tunes dendritic integration and shapes learning.',
      de: 'Kv4-Familie A-Typ-Kanaele (Kv4.2, Kv4.3) inaktivieren bei Depolarisation rasch. Sie sind reichlich in den Dendriten von Pyramidenzellen vorhanden, begrenzen rueckwaerts laufende Aktionspotenziale und dendritische Erregbarkeit. Plastizitaet von Kv4.2 (z. B. Internalisierung nach LTP) feinjustiert die dendritische Integration und das Lernen.',
    },
    function: {
      en: 'Transient K⁺ current; tunes dendritic excitability',
      de: 'Transienter K⁺-Strom; feinjustiert Dendritenerregbarkeit',
    },
    facts: [
      { en: 'Kv4.2 / Kv4.3', de: 'Kv4.2 / Kv4.3' },
      { en: 'Limits back-propagating APs', de: 'Begrenzt rueckwaerts laufende APs' },
      { en: 'Modulated by LTP', de: 'Durch LTP moduliert' },
    ],
  },

  // -------- Voltage-gated Ca²⁺ ------------

  'cav-l': {
    id: 'cav-l',
    category: 'ion-channel',
    name: { en: 'Cav1.x — L-type Ca²⁺ Channel', de: 'Cav1.x — L-Typ Ca²⁺-Kanal' },
    shortDesc: {
      en: 'Long-lasting, high-threshold Ca²⁺ channel; smooth muscle, heart, and dendrites.',
      de: 'Langanhaltender, hochschwelliger Ca²⁺-Kanal; glatte Muskulatur, Herz, Dendriten.',
    },
    longDesc: {
      en: 'Cav1.1 is the skeletal-muscle L-type, mechanically coupled to RyR1; Cav1.2 is the cardiac/vascular L-type and the target of dihydropyridines (amlodipine, nifedipine), phenylalkylamines (verapamil) and benzothiazepines (diltiazem). In neurons, dendritic Cav1.2/Cav1.3 channels shape Ca²⁺-dependent gene expression (CREB → BDNF) and are implicated in mood and bipolar disorder (CACNA1C is a top GWAS hit).',
      de: 'Cav1.1 ist der L-Typ der Skelettmuskulatur, mechanisch an RyR1 gekoppelt; Cav1.2 der kardiale/vaskulaere L-Typ und Angriffspunkt der Dihydropyridine (Amlodipin, Nifedipin), Phenylalkylamine (Verapamil) und Benzothiazepine (Diltiazem). In Neuronen formen dendritische Cav1.2/Cav1.3-Kanaele die Ca²⁺-abhaengige Genexpression (CREB → BDNF) und sind in affektiven Stoerungen / bipolarer Erkrankung impliziert (CACNA1C ist ein Top-GWAS-Treffer).',
    },
    function: {
      en: 'Cardiac/vascular contraction; dendritic Ca²⁺ → CREB',
      de: 'Kardiale/vaskulaere Kontraktion; dendritisches Ca²⁺ → CREB',
    },
    facts: [
      { en: 'Cav1.1–1.4 (CACNA1S/C/D/F)', de: 'Cav1.1–1.4 (CACNA1S/C/D/F)' },
      { en: 'DHP-sensitive', de: 'DHP-sensibel' },
      { en: 'CACNA1C: bipolar GWAS hit', de: 'CACNA1C: Bipolar-GWAS-Treffer' },
    ],
  },

  'cav-n': {
    id: 'cav-n',
    category: 'ion-channel',
    name: { en: 'Cav2.2 — N-type Ca²⁺ Channel', de: 'Cav2.2 — N-Typ Ca²⁺-Kanal' },
    shortDesc: {
      en: 'Presynaptic Ca²⁺ channel triggering NT release at peripheral and many central synapses.',
      de: 'Praesynaptischer Ca²⁺-Kanal, loest NT-Freisetzung an peripheren und vielen zentralen Synapsen aus.',
    },
    longDesc: {
      en: 'Cav2.2 (CACNA1B) opens with the AP at the active zone and provides the Ca²⁺ microdomain that triggers SNARE-mediated vesicle fusion, especially at autonomic and dorsal-horn synapses. ω-conotoxin GVIA (cone-snail toxin) blocks Cav2.2 selectively. Ziconotide, a synthetic ω-conotoxin MVIIA peptide, is intrathecally used for severe chronic pain.',
      de: 'Cav2.2 (CACNA1B) oeffnet mit dem AP an der aktiven Zone und liefert die Ca²⁺-Mikrodomaene, die die SNARE-vermittelte Vesikelfusion ausloest — besonders an autonomen und Hinterhorn-Synapsen. ω-Conotoxin GVIA (Kegelschnecken-Gift) blockiert Cav2.2 selektiv. Ziconotid, ein synthetisches ω-Conotoxin-MVIIA-Peptid, wird intrathekal bei schwerem chronischem Schmerz eingesetzt.',
    },
    function: {
      en: 'Presynaptic Ca²⁺ → vesicle fusion (peripheral)',
      de: 'Praesynaptisches Ca²⁺ → Vesikelfusion (peripher)',
    },
    facts: [
      { en: 'CACNA1B', de: 'CACNA1B' },
      { en: 'Blocked by ω-conotoxin GVIA', de: 'Durch ω-Conotoxin GVIA blockiert' },
      { en: 'Ziconotide: chronic pain', de: 'Ziconotid: chronischer Schmerz' },
    ],
  },

  'cav-p-q': {
    id: 'cav-p-q',
    category: 'ion-channel',
    name: { en: 'Cav2.1 — P/Q-type Ca²⁺ Channel', de: 'Cav2.1 — P/Q-Typ Ca²⁺-Kanal' },
    shortDesc: {
      en: 'Dominant presynaptic Ca²⁺ channel for fast NT release at central synapses.',
      de: 'Dominanter praesynaptischer Ca²⁺-Kanal fuer schnelle NT-Freisetzung an zentralen Synapsen.',
    },
    longDesc: {
      en: 'Cav2.1 (CACNA1A) sits at the active zone of most fast central synapses and triggers SNARE-mediated fusion within microseconds of an AP. ω-Agatoxin IVA (funnel-web spider) blocks it. Mutations in CACNA1A cause familial hemiplegic migraine type 1, episodic ataxia type 2, and SCA6. Lambert-Eaton syndrome auto-antibodies target presynaptic Cav2.1.',
      de: 'Cav2.1 (CACNA1A) sitzt an der aktiven Zone der meisten schnellen zentralen Synapsen und loest die SNARE-vermittelte Fusion binnen Mikrosekunden nach einem AP aus. ω-Agatoxin IVA (Trichternetzspinne) blockiert ihn. Mutationen in CACNA1A verursachen familiaere hemiplegische Migraene Typ 1, episodische Ataxie Typ 2 und SCA6. Lambert-Eaton-Syndrom-Autoantikoerper richten sich gegen praesynaptisches Cav2.1.',
    },
    function: {
      en: 'Presynaptic Ca²⁺ for fast central NT release',
      de: 'Praesynaptisches Ca²⁺ fuer schnelle zentrale NT-Freisetzung',
    },
    facts: [
      { en: 'CACNA1A', de: 'CACNA1A' },
      { en: 'Blocked by ω-agatoxin IVA', de: 'Durch ω-Agatoxin IVA blockiert' },
      { en: 'FHM1, EA2, SCA6', de: 'FHM1, EA2, SCA6' },
    ],
  },

  'cav-t': {
    id: 'cav-t',
    category: 'ion-channel',
    name: { en: 'Cav3.x — T-type Ca²⁺ Channel', de: 'Cav3.x — T-Typ Ca²⁺-Kanal' },
    shortDesc: {
      en: 'Low-threshold, transient Ca²⁺ channel; thalamic burst firing and pacemaking.',
      de: 'Niederschwelliger, transienter Ca²⁺-Kanal; thalamisches Burst-Feuern und Schrittmachen.',
    },
    longDesc: {
      en: 'Cav3.1/3.2/3.3 activate at relatively hyperpolarised potentials and inactivate quickly, generating low-threshold Ca²⁺ spikes that drive thalamic burst firing during sleep spindles and absence seizures. Ethosuximide (first-line for absence epilepsy) partially blocks T-type channels. Cav3 also contributes to dorsal-root nociceptor pacemaking.',
      de: 'Cav3.1/3.2/3.3 aktivieren bei vergleichsweise hyperpolarisierten Potenzialen und inaktivieren schnell — sie erzeugen niedrigschwellige Ca²⁺-Spikes, die thalamisches Burst-Feuern bei Schlafspindeln und Absencen treiben. Ethosuximid (erste Wahl bei Absencen-Epilepsie) blockiert T-Typ-Kanaele teilweise. Cav3 traegt ausserdem zum Schrittmachen in DRG-Nozizeptoren bei.',
    },
    function: {
      en: 'Low-threshold burst firing (thalamus)',
      de: 'Niederschwelliges Burst-Feuern (Thalamus)',
    },
    facts: [
      { en: 'CACNA1G/H/I', de: 'CACNA1G/H/I' },
      { en: 'Ethosuximide partial blocker', de: 'Ethosuximid teilweiser Blocker' },
      { en: 'Sleep spindles + absence seizures', de: 'Schlafspindeln + Absencen' },
    ],
  },

  // -------- HCN ------------

  'hcn': {
    id: 'hcn',
    category: 'ion-channel',
    name: { en: 'HCN — "Funny" Iₕ Current', de: 'HCN — „Funny"-Iₕ-Strom' },
    shortDesc: {
      en: 'Hyperpolarisation-activated, cyclic-nucleotide-gated cation channel; pacemaker current.',
      de: 'Hyperpolarisations-aktivierter, zyklisch-nukleotid-gesteuerter Kationenkanal; Schrittmacherstrom.',
    },
    longDesc: {
      en: 'HCN1–4 paradoxically open on hyperpolarisation, letting Na⁺ and K⁺ flow inward to depolarise the cell back towards threshold — driving spontaneous rhythmicity in SA-node cardiomyocytes, thalamic relay neurons, and dendrites. cAMP binding shifts activation to more depolarised potentials. Ivabradine selectively blocks cardiac HCN4 to slow heart rate in angina/heart failure.',
      de: 'HCN1–4 oeffnen paradoxerweise bei Hyperpolarisation und lassen Na⁺ und K⁺ einwaerts fliessen, was die Zelle Richtung Schwelle ruecktreibt — dies erzeugt spontane Rhythmik im Sinusknoten, in thalamischen Relais-Neuronen und in Dendriten. cAMP-Bindung verschiebt die Aktivierung in depolarisierte Bereiche. Ivabradin blockiert selektiv kardiales HCN4 und senkt die Herzfrequenz bei Angina/Herzinsuffizienz.',
    },
    function: {
      en: 'Pacemaker / rhythmicity / dendritic integration',
      de: 'Schrittmacher / Rhythmik / dendritische Integration',
    },
    facts: [
      { en: 'HCN1–4', de: 'HCN1–4' },
      { en: 'cAMP shifts activation', de: 'cAMP verschiebt Aktivierung' },
      { en: 'Ivabradine: HCN4 blocker', de: 'Ivabradin: HCN4-Blocker' },
    ],
  },

  // -------- KCNQ (Kv7) ------------

  'kcnq': {
    id: 'kcnq',
    category: 'ion-channel',
    name: { en: 'KCNQ (Kv7) — M-current', de: 'KCNQ (Kv7) — M-Strom' },
    shortDesc: {
      en: 'Slowly activating K⁺ current that dampens repetitive firing — the "M-current".',
      de: 'Langsam aktivierender K⁺-Strom, daempft repetitives Feuern — der „M-Strom".',
    },
    longDesc: {
      en: 'KCNQ2/KCNQ3 heteromers carry the M-current, named because muscarinic ACh receptors suppress it via Gq/PLC → PIP₂ depletion. Open KCNQ keeps neurons quiet; closing them (after muscarinic activation) makes them more excitable. Loss-of-function mutations cause benign familial neonatal seizures and KCNQ2 encephalopathy. Retigabine/ezogabine activates KCNQ to suppress epilepsy.',
      de: 'KCNQ2/KCNQ3-Heteromere tragen den M-Strom; muscarinerge ACh-Rezeptoren unterdruecken ihn ueber Gq/PLC → PIP₂-Abbau (daher „M"). Offenes KCNQ haelt Neurone ruhig; ihr Schliessen (nach muscarinerger Aktivierung) macht sie erregbarer. Loss-of-Function-Mutationen verursachen benigne familiaere Neugeborenenkraempfe und die KCNQ2-Enzephalopathie. Retigabin/Ezogabin oeffnet KCNQ und unterdrueckt Epilepsie.',
    },
    function: {
      en: 'Tonic K⁺ leak; sets neuronal excitability',
      de: 'Tonischer K⁺-Leck; bestimmt Erregbarkeit',
    },
    facts: [
      { en: 'KCNQ2/3 heteromer', de: 'KCNQ2/3-Heteromer' },
      { en: 'Suppressed by muscarinic Gq/PIP₂↓', de: 'Durch muscarinerge Gq/PIP₂↓ unterdrueckt' },
      { en: 'Ezogabine activates', de: 'Ezogabin aktiviert' },
    ],
  },

  'vgcc-presynaptic': {
    id: 'vgcc-presynaptic',
    category: 'ion-channel',
    name: { en: 'Presynaptic VGCC (active zone)', de: 'Praesynaptischer VGCC (aktive Zone)' },
    shortDesc: {
      en: 'Generic voltage-gated Ca²⁺ channel cluster at the active zone — triggers vesicle fusion.',
      de: 'Generischer Cluster spannungsgesteuerter Ca²⁺-Kanaele an der aktiven Zone — loest Vesikelfusion aus.',
    },
    longDesc: {
      en: 'At the presynaptic active zone, P/Q-type (Cav2.1) and N-type (Cav2.2) channels are tethered close to docked vesicles by RIM, RIM-BP and bassoon. An incoming AP opens them for ~0.5 ms, and the resulting Ca²⁺ nanodomain (~10–25 µM) binds synaptotagmin to drive SNARE-mediated fusion. ω-conotoxin and ω-agatoxin block these channels and stop release.',
      de: 'An der praesynaptischen aktiven Zone werden P/Q-Typ- (Cav2.1) und N-Typ-Kanaele (Cav2.2) ueber RIM, RIM-BP und Bassoon nahe an die andockenden Vesikel gebunden. Ein eintreffendes AP oeffnet sie fuer ~0,5 ms, und die resultierende Ca²⁺-Nanodomaene (~10–25 µM) bindet Synaptotagmin und treibt die SNARE-vermittelte Fusion. ω-Conotoxin und ω-Agatoxin blockieren diese Kanaele und stoppen die Freisetzung.',
    },
    function: {
      en: 'Couples APs to vesicle fusion',
      de: 'Koppelt APs an Vesikelfusion',
    },
    facts: [
      { en: 'Cav2.1 + Cav2.2 dominant', de: 'Cav2.1 + Cav2.2 dominant' },
      { en: 'Tethered by RIM/RIM-BP/bassoon', de: 'Durch RIM/RIM-BP/Bassoon verankert' },
      { en: 'Block: ω-conotoxin / ω-agatoxin', de: 'Block: ω-Conotoxin / ω-Agatoxin' },
    ],
  },
};
