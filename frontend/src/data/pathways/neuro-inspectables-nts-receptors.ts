import type { InspectableRegistry } from '../../types/pathway';

/**
 * Inspectables for neuro pathways: neurotransmitters and their receptors.
 * Bilingual (EN/DE), schoolbook level — accurate but accessible.
 */
export const NEURO_INSPECTABLES_NTS_RECEPTORS: InspectableRegistry = {
  // ============================================================
  // ============== NEUROTRANSMITTERS ===========================
  // ============================================================

  'dopamine': {
    id: 'dopamine',
    category: 'neurotransmitter',
    name: { en: 'Dopamine', de: 'Dopamin' },
    shortDesc: {
      en: 'Catecholamine NT — reward, motivation, motor control.',
      de: 'Catecholamin-Neurotransmitter — Belohnung, Motivation, Motorik.',
    },
    longDesc: {
      en: 'Synthesised from L-tyrosine via L-DOPA by the rate-limiting enzyme tyrosine hydroxylase (TH). Released from VTA, SNc and arcuate nucleus neurons; acts on D1–D5 GPCRs. Loss of nigrostriatal DA neurons causes Parkinson\'s disease; hyperactive mesolimbic DA is linked to schizophrenia and addiction.',
      de: 'Wird aus L-Tyrosin über L-DOPA gebildet — geschwindigkeitsbestimmend ist die Tyrosinhydroxylase (TH). Freisetzung aus VTA-, SNc- und Nucleus-arcuatus-Neuronen; wirkt an den GPCRs D1–D5. Der Verlust nigrostriataler DA-Neurone verursacht Morbus Parkinson; hyperaktives mesolimbisches DA wird mit Schizophrenie und Sucht in Verbindung gebracht.',
    },
    function: {
      en: 'Reward signal, fine motor control, prolactin inhibition',
      de: 'Belohnungssignal, Feinmotorik, Prolaktinhemmung',
    },
    facts: [
      { en: 'Precursor: L-tyrosine → L-DOPA → DA', de: 'Vorstufe: L-Tyrosin → L-DOPA → DA' },
      { en: 'Degraded by MAO and COMT', de: 'Abbau durch MAO und COMT' },
      { en: 'Reuptake via DAT (cocaine target)', de: 'Wiederaufnahme über DAT (Kokain-Ziel)' },
    ],
    pubchemCid: '681',
  },

  'serotonin': {
    id: 'serotonin',
    category: 'neurotransmitter',
    name: { en: 'Serotonin (5-HT)', de: 'Serotonin (5-HT)' },
    shortDesc: {
      en: 'Indolamine NT — mood, sleep, appetite, gut motility.',
      de: 'Indolamin-Neurotransmitter — Stimmung, Schlaf, Appetit, Darmperistaltik.',
    },
    longDesc: {
      en: 'Made from L-tryptophan via tryptophan hydroxylase (TPH); central 5-HT comes from raphe nuclei, but ~90 % of body 5-HT lies in enterochromaffin cells of the gut. Acts on 14 receptor subtypes — 13 GPCRs and one ligand-gated cation channel (5-HT₃). SSRIs (fluoxetine) treat depression by blocking SERT.',
      de: 'Aus L-Tryptophan durch die Tryptophanhydroxylase (TPH) gebildet; das zentrale 5-HT stammt aus den Raphe-Kernen, ca. 90 % des Körper-Serotonins liegt jedoch in enterochromaffinen Darmzellen. Wirkt an 14 Rezeptor-Subtypen — 13 GPCRs und einem ligandengesteuerten Kationenkanal (5-HT₃). SSRIs (Fluoxetin) hemmen SERT und behandeln Depressionen.',
    },
    function: {
      en: 'Mood, sleep–wake, GI motility, vasoconstriction',
      de: 'Stimmung, Schlaf–Wach, GI-Motilität, Vasokonstriktion',
    },
    facts: [
      { en: 'Precursor: L-tryptophan', de: 'Vorstufe: L-Tryptophan' },
      { en: '~90 % is in the gut, not the brain', de: '~90 % liegt im Darm, nicht im Gehirn' },
      { en: 'Reuptake via SERT (SSRI target)', de: 'Wiederaufnahme über SERT (SSRI-Ziel)' },
    ],
    pubchemCid: '5202',
  },

  'norepinephrine': {
    id: 'norepinephrine',
    category: 'neurotransmitter',
    name: { en: 'Norepinephrine (NE)', de: 'Noradrenalin (NA)' },
    shortDesc: {
      en: 'Catecholamine — alertness, fight-or-flight, attention.',
      de: 'Catecholamin — Wachheit, Kampf-oder-Flucht, Aufmerksamkeit.',
    },
    longDesc: {
      en: 'One step downstream of dopamine — synthesised by dopamine β-hydroxylase (DBH) inside vesicles. Central NE comes mainly from the locus coeruleus; in the periphery it is the postganglionic sympathetic transmitter. Acts on α₁, α₂, β₁–β₃ adrenergic GPCRs. SNRIs (venlafaxine) and tricyclics modulate NET-mediated reuptake.',
      de: 'Liegt einen Schritt hinter Dopamin — Dopamin-β-Hydroxylase (DBH) bildet es in den Vesikeln. Zentrales NA stammt v. a. aus dem Locus coeruleus; peripher ist es der postganglionäre sympathische Transmitter. Wirkt an α₁-, α₂-, β₁–β₃-adrenergen GPCRs. SNRIs (Venlafaxin) und Trizyklika modulieren die NET-Wiederaufnahme.',
    },
    function: {
      en: 'Arousal, sympathetic activation, vigilance',
      de: 'Erregung, Sympathikus-Aktivierung, Vigilanz',
    },
    facts: [
      { en: 'Made from DA by DBH', de: 'Bildung aus DA durch DBH' },
      { en: 'Locus coeruleus → cortex, hippocampus', de: 'Locus coeruleus → Cortex, Hippocampus' },
      { en: 'Reuptake via NET', de: 'Wiederaufnahme über NET' },
    ],
    pubchemCid: '439260',
  },

  'epinephrine': {
    id: 'epinephrine',
    category: 'neurotransmitter',
    name: { en: 'Epinephrine (Adrenaline)', de: 'Adrenalin' },
    shortDesc: {
      en: 'Catecholamine hormone/NT — acute stress response.',
      de: 'Catecholamin-Hormon/Neurotransmitter — akute Stressreaktion.',
    },
    longDesc: {
      en: 'Made from norepinephrine by phenylethanolamine N-methyltransferase (PNMT) — mainly in the adrenal medulla but also in some brainstem neurons. Acts on the same α/β-adrenergic GPCRs as NE, but with stronger β₂ activity. Released into the bloodstream during fight-or-flight; therapeutically used in anaphylaxis and cardiac arrest.',
      de: 'Aus Noradrenalin durch Phenylethanolamin-N-Methyltransferase (PNMT) gebildet — vor allem im Nebennierenmark, aber auch in einigen Hirnstammneuronen. Wirkt an denselben α-/β-adrenergen GPCRs wie NA, jedoch mit stärkerer β₂-Aktivität. Wird bei Kampf-oder-Flucht ins Blut ausgeschüttet; therapeutisch bei Anaphylaxie und Herzstillstand.',
    },
    function: {
      en: 'Systemic stress hormone, ↑ heart rate, bronchodilation',
      de: 'Systemisches Stresshormon, ↑ Herzfrequenz, Bronchodilatation',
    },
    facts: [
      { en: 'Made from NE by PNMT', de: 'Bildung aus NA durch PNMT' },
      { en: 'Released by adrenal medulla', de: 'Freisetzung aus dem Nebennierenmark' },
      { en: 'EpiPen for anaphylaxis', de: 'EpiPen bei Anaphylaxie' },
    ],
    pubchemCid: '5816',
  },

  'acetylcholine': {
    id: 'acetylcholine',
    category: 'neurotransmitter',
    name: { en: 'Acetylcholine (ACh)', de: 'Acetylcholin (ACh)' },
    shortDesc: {
      en: 'Quaternary amine — NMJ transmitter, attention, parasympathetic.',
      de: 'Quartäres Amin — NMJ-Transmitter, Aufmerksamkeit, Parasympathikus.',
    },
    longDesc: {
      en: 'Synthesised from acetyl-CoA + choline by choline acetyltransferase (ChAT). The transmitter at the neuromuscular junction (acting on muscle nAChRs) and at all autonomic ganglia. Centrally it comes from the basal forebrain (memory) and brainstem (REM). Hydrolysed by acetylcholinesterase (AChE); AChE inhibitors are used in Alzheimer\'s disease.',
      de: 'Aus Acetyl-CoA und Cholin durch Cholin-Acetyltransferase (ChAT) synthetisiert. Transmitter an der motorischen Endplatte (Muskel-nAChR) und in allen vegetativen Ganglien. Zentral aus dem basalen Vorderhirn (Gedächtnis) und Hirnstamm (REM). Abbau durch Acetylcholinesterase (AChE); AChE-Hemmer dienen der Alzheimer-Therapie.',
    },
    function: {
      en: 'NMJ contraction, parasympathetic effector, attention',
      de: 'NMJ-Kontraktion, parasympathischer Effektor, Aufmerksamkeit',
    },
    facts: [
      { en: 'Precursors: acetyl-CoA + choline', de: 'Vorstufen: Acetyl-CoA + Cholin' },
      { en: 'Hydrolysed by AChE in the cleft', de: 'Hydrolyse durch AChE im Spalt' },
      { en: 'Two receptor families: nicotinic + muscarinic', de: 'Zwei Rezeptorfamilien: nikotinisch + muskarinisch' },
    ],
    pubchemCid: '187',
  },

  'glutamate': {
    id: 'glutamate',
    category: 'neurotransmitter',
    name: { en: 'Glutamate (Glu)', de: 'Glutamat (Glu)' },
    shortDesc: {
      en: 'Main excitatory NT of the CNS — non-essential amino acid.',
      de: 'Wichtigster erregender Transmitter des ZNS — nicht-essenzielle Aminosäure.',
    },
    longDesc: {
      en: 'The dominant excitatory transmitter of the mammalian brain — used by ~80 % of cortical neurons. Made from α-ketoglutarate (Krebs cycle) or from glutamine by glutaminase, packed into vesicles by vGluT. Acts on ionotropic NMDA, AMPA and kainate receptors plus eight metabotropic mGluRs. Excess glutamate causes excitotoxicity (stroke, ALS).',
      de: 'Der wichtigste erregende Transmitter im Säugetiergehirn — etwa 80 % der kortikalen Neurone benutzen ihn. Aus α-Ketoglutarat (Citratzyklus) oder aus Glutamin durch Glutaminase gebildet, durch vGluT in Vesikel gepackt. Wirkt an ionotropen NMDA-, AMPA- und Kainat-Rezeptoren sowie an acht metabotropen mGluRs. Überschuss verursacht Exzitotoxizität (Schlaganfall, ALS).',
    },
    function: {
      en: 'Fast excitation, LTP, learning and memory',
      de: 'Schnelle Erregung, LTP, Lernen und Gedächtnis',
    },
    facts: [
      { en: '~80 % of cortical synapses are glutamatergic', de: '~80 % kortikaler Synapsen sind glutamaterg' },
      { en: 'Vesicular loading via vGluT', de: 'Vesikuläre Beladung durch vGluT' },
      { en: 'Excess → excitotoxicity', de: 'Überschuss → Exzitotoxizität' },
    ],
    pubchemCid: '33032',
  },

  'gaba': {
    id: 'gaba',
    category: 'neurotransmitter',
    name: { en: 'GABA (γ-aminobutyric acid)', de: 'GABA (γ-Aminobuttersäure)' },
    shortDesc: {
      en: 'Main inhibitory NT of the adult CNS.',
      de: 'Wichtigster hemmender Transmitter des adulten ZNS.',
    },
    longDesc: {
      en: 'Synthesised from glutamate by glutamate decarboxylase (GAD) using PLP as cofactor. Acts on ionotropic GABA-A (Cl⁻ channel) and metabotropic GABA-B (Gi) receptors. Drugs that potentiate GABA — benzodiazepines, barbiturates, ethanol — produce sedation, anxiolysis and anticonvulsant effects. Loss of GABAergic tone underlies epilepsy.',
      de: 'Aus Glutamat durch die Glutamat-Decarboxylase (GAD) mit PLP-Cofaktor gebildet. Wirkt an ionotropen GABA-A- (Cl⁻-Kanal) und metabotropen GABA-B-Rezeptoren (Gi). Substanzen, die GABA verstärken — Benzodiazepine, Barbiturate, Ethanol — wirken sedierend, anxiolytisch und antikonvulsiv. GABA-Mangel führt zu Epilepsie.',
    },
    function: {
      en: 'Fast inhibition (Cl⁻ influx), tonic inhibition',
      de: 'Schnelle Hemmung (Cl⁻-Einstrom), tonische Inhibition',
    },
    facts: [
      { en: 'Made from glutamate by GAD', de: 'Aus Glutamat durch GAD' },
      { en: 'Two receptor classes: GABA-A and GABA-B', de: 'Zwei Rezeptorklassen: GABA-A und GABA-B' },
      { en: 'Target of benzodiazepines, alcohol', de: 'Ziel von Benzodiazepinen, Alkohol' },
    ],
    pubchemCid: '119',
  },

  'glycine': {
    id: 'glycine',
    category: 'neurotransmitter',
    name: { en: 'Glycine', de: 'Glycin' },
    shortDesc: {
      en: 'Inhibitory NT of brainstem and spinal cord; NMDA co-agonist.',
      de: 'Hemmender Transmitter in Hirnstamm und Rückenmark; NMDA-Coagonist.',
    },
    longDesc: {
      en: 'Smallest amino acid — produced from serine by serine hydroxymethyltransferase (SHMT). Acts on glycine receptors (GlyR), pentameric Cl⁻ channels concentrated in the brainstem and spinal cord. Also a mandatory co-agonist at the NMDA receptor (binds the NR1 subunit). Strychnine blocks GlyR — causing convulsive death by uncontrolled motoneuron firing.',
      de: 'Kleinste Aminosäure — aus Serin durch die Serin-Hydroxymethyltransferase (SHMT) gebildet. Wirkt am Glycin-Rezeptor (GlyR), einem pentameren Cl⁻-Kanal, besonders in Hirnstamm und Rückenmark. Außerdem obligater Co-Agonist am NMDA-Rezeptor (NR1-Untereinheit). Strychnin blockiert GlyR — krampfartiger Tod durch unkontrolliertes Feuern der Motoneurone.',
    },
    function: {
      en: 'Inhibition in spinal cord, NMDA co-agonist',
      de: 'Hemmung im Rückenmark, NMDA-Coagonist',
    },
    facts: [
      { en: 'Both inhibitory and excitatory roles', de: 'Sowohl hemmend als auch erregend' },
      { en: 'Antagonist: strychnine', de: 'Antagonist: Strychnin' },
      { en: 'Required for NMDA gating', de: 'Notwendig für NMDA-Aktivierung' },
    ],
    pubchemCid: '750',
  },

  'histamine': {
    id: 'histamine',
    category: 'neurotransmitter',
    name: { en: 'Histamine', de: 'Histamin' },
    shortDesc: {
      en: 'Biogenic amine — wakefulness in CNS, allergy in periphery.',
      de: 'Biogenes Amin — Wachheit im ZNS, Allergie peripher.',
    },
    longDesc: {
      en: 'Made from L-histidine by histidine decarboxylase (HDC). Central histaminergic neurons cluster in the tuberomammillary nucleus and project widely to maintain arousal. Peripheral histamine drives mast-cell allergic reactions and gastric acid secretion. Antihistamines that cross the BBB (H₁ blockers) cause drowsiness; H₂ blockers (ranitidine) treat ulcers.',
      de: 'Aus L-Histidin durch die Histidin-Decarboxylase (HDC) gebildet. Zentrale histaminerge Neurone liegen im Nucleus tuberomamillaris und projizieren breit, um Wachheit zu sichern. Peripher steuert Histamin Mastzellreaktionen und die Magensäuresekretion. ZNS-gängige H₁-Antihistaminika machen müde; H₂-Blocker (Ranitidin) behandeln Ulzera.',
    },
    function: {
      en: 'Wakefulness, allergy, gastric acid',
      de: 'Wachheit, Allergie, Magensäure',
    },
    facts: [
      { en: 'Made from L-histidine by HDC', de: 'Aus L-Histidin durch HDC' },
      { en: 'Tuberomammillary nucleus → cortex', de: 'Nucleus tuberomamillaris → Cortex' },
      { en: 'Four receptor types: H₁–H₄', de: 'Vier Rezeptortypen: H₁–H₄' },
    ],
    pubchemCid: '774',
  },

  'anandamide': {
    id: 'anandamide',
    category: 'neurotransmitter',
    name: { en: 'Anandamide (AEA)', de: 'Anandamid (AEA)' },
    shortDesc: {
      en: 'Endocannabinoid — fatty acid amide, partial CB1 agonist.',
      de: 'Endocannabinoid — Fettsäureamid, partieller CB1-Agonist.',
    },
    longDesc: {
      en: 'Arachidonoyl-ethanolamide — synthesised on demand from membrane phospholipids by NAPE-PLD. Acts as a retrograde messenger: released from the post-synapse, diffuses back to pre-synaptic CB1 receptors and dampens transmitter release. Degraded by fatty acid amide hydrolase (FAAH). Its name comes from Sanskrit "ananda" (bliss).',
      de: 'Arachidonoyl-Ethanolamid — wird bedarfsgesteuert aus Membran-Phospholipiden durch NAPE-PLD synthetisiert. Wirkt als retrograder Botenstoff: aus der Postsynapse freigesetzt, diffundiert zur Präsynapse und hemmt dort über CB1 die Transmitterfreisetzung. Abbau durch Fettsäureamid-Hydrolase (FAAH). Name aus dem Sanskrit "ananda" (Glückseligkeit).',
    },
    function: {
      en: 'Retrograde signal, mood, appetite, pain',
      de: 'Retrogrades Signal, Stimmung, Appetit, Schmerz',
    },
    facts: [
      { en: 'Lipid NT — not stored in vesicles', de: 'Lipidtransmitter — nicht vesikulär gespeichert' },
      { en: 'Degraded by FAAH', de: 'Abbau durch FAAH' },
      { en: 'Partial CB1 agonist', de: 'Partieller CB1-Agonist' },
    ],
    pubchemCid: '5281969',
  },

  '2-ag': {
    id: '2-ag',
    category: 'neurotransmitter',
    name: { en: '2-Arachidonoylglycerol (2-AG)', de: '2-Arachidonoylglycerol (2-AG)' },
    shortDesc: {
      en: 'Endocannabinoid — full CB1/CB2 agonist, most abundant in brain.',
      de: 'Endocannabinoid — voller CB1/CB2-Agonist, häufigster im Gehirn.',
    },
    longDesc: {
      en: 'Made from diacylglycerol by DAG-lipase α/β. Like anandamide it acts as a retrograde lipid messenger, binding pre-synaptic CB1 receptors after release from depolarised post-synaptic neurons (DSI/DSE). 2-AG is ~200× more abundant in brain tissue than anandamide and is a full CB1 agonist. Degraded by monoacylglycerol lipase (MAGL).',
      de: 'Aus Diacylglycerol durch DAG-Lipase α/β gebildet. Wirkt wie Anandamid als retrograder Lipid-Botenstoff: bindet nach Freisetzung aus depolarisierten postsynaptischen Neuronen präsynaptisches CB1 (DSI/DSE). 2-AG kommt im Gehirn ~200× häufiger vor als Anandamid und ist voller CB1-Agonist. Abbau durch Monoacylglycerol-Lipase (MAGL).',
    },
    function: {
      en: 'Retrograde inhibition (DSI/DSE)',
      de: 'Retrograde Hemmung (DSI/DSE)',
    },
    facts: [
      { en: 'Most abundant brain endocannabinoid', de: 'Häufigstes Endocannabinoid im Gehirn' },
      { en: 'Degraded by MAGL', de: 'Abbau durch MAGL' },
      { en: 'Full CB1 agonist', de: 'Voller CB1-Agonist' },
    ],
    pubchemCid: '5282280',
  },

  'adenosine': {
    id: 'adenosine',
    category: 'neurotransmitter',
    name: { en: 'Adenosine', de: 'Adenosin' },
    shortDesc: {
      en: 'Purine neuromodulator — sleep pressure, vasodilation.',
      de: 'Purin-Neuromodulator — Schlafdruck, Vasodilatation.',
    },
    longDesc: {
      en: 'Builds up in the brain in proportion to neuronal activity (mostly from extracellular ATP breakdown by ecto-nucleotidases or from intracellular adenosine efflux). Acts on four GPCRs (A1, A2A, A2B, A3); A1 inhibition slows neurons, A2A activation in basal ganglia opposes dopamine. Caffeine produces wakefulness by blocking A1/A2A.',
      de: 'Reichert sich im Gehirn proportional zur neuronalen Aktivität an (meist aus extrazellulärem ATP via Ekto-Nukleotidasen oder aus intrazellulärem Adenosin). Wirkt an vier GPCRs (A1, A2A, A2B, A3); A1 hemmt Neurone, A2A wirkt in den Basalganglien Dopamin entgegen. Koffein macht wach, indem es A1/A2A blockiert.',
    },
    function: {
      en: 'Sleep homeostasis, neuroprotection, vasodilation',
      de: 'Schlafhomöostase, Neuroprotektion, Vasodilatation',
    },
    facts: [
      { en: 'Caffeine = adenosine antagonist', de: 'Koffein = Adenosin-Antagonist' },
      { en: 'Builds up during waking', de: 'Akkumuliert im Wachzustand' },
      { en: 'Therapeutic in SVT (IV bolus)', de: 'Therapeutisch bei SVT (IV-Bolus)' },
    ],
    pubchemCid: '60961',
  },

  'atp-purinergic': {
    id: 'atp-purinergic',
    category: 'neurotransmitter',
    name: { en: 'ATP (purinergic)', de: 'ATP (purinerg)' },
    shortDesc: {
      en: 'Co-transmitter at many synapses; acts on P2X/P2Y.',
      de: 'Cotransmitter an vielen Synapsen; wirkt an P2X/P2Y.',
    },
    longDesc: {
      en: 'Beyond its metabolic role, ATP is co-released from many neurons (sympathetic, sensory, central) along with classical transmitters. It acts on ionotropic P2X channels (Ca²⁺/Na⁺ permeable) and metabotropic P2Y GPCRs. Once released it is rapidly broken down to ADP, AMP and adenosine by ecto-nucleotidases — generating a parallel adenosine signal.',
      de: 'Neben seiner metabolischen Rolle wird ATP aus vielen Neuronen (sympathisch, sensorisch, zentral) gemeinsam mit klassischen Transmittern ausgeschüttet. Wirkt an ionotropen P2X-Kanälen (Ca²⁺/Na⁺-permeabel) und metabotropen P2Y-GPCRs. Nach Freisetzung schneller Abbau zu ADP, AMP und Adenosin durch Ekto-Nukleotidasen — erzeugt parallel ein Adenosin-Signal.',
    },
    function: {
      en: 'Fast purinergic signalling, pain, autonomic',
      de: 'Schnelle purinerge Signalgebung, Schmerz, Autonomes',
    },
    facts: [
      { en: 'Co-released with NE, GABA, ACh', de: 'Cofreisetzung mit NA, GABA, ACh' },
      { en: 'Two receptor families: P2X, P2Y', de: 'Zwei Rezeptorfamilien: P2X, P2Y' },
      { en: 'Important in sensory pain pathways', de: 'Wichtig in sensorischen Schmerzbahnen' },
    ],
    pubchemCid: '5957',
  },

  'substance-p': {
    id: 'substance-p',
    category: 'neurotransmitter',
    name: { en: 'Substance P', de: 'Substanz P' },
    shortDesc: {
      en: 'Tachykinin neuropeptide — pain, inflammation, emesis.',
      de: 'Tachykinin-Neuropeptid — Schmerz, Entzündung, Erbrechen.',
    },
    longDesc: {
      en: 'An 11-amino-acid peptide of the tachykinin family, released from C-fibre nociceptors and central neurons. Acts on the NK1 receptor (Gq). Co-released with glutamate at sensory afferents in the dorsal horn — slow, lingering pain signal. NK1 antagonists (aprepitant) are used as antiemetics for chemotherapy-induced nausea.',
      de: 'Ein 11-Aminosäuren-Peptid aus der Tachykinin-Familie, freigesetzt aus C-Faser-Nozizeptoren und zentralen Neuronen. Wirkt am NK1-Rezeptor (Gq). Cofreisetzung mit Glutamat an sensorischen Afferenzen im Hinterhorn — langsames, anhaltendes Schmerzsignal. NK1-Antagonisten (Aprepitant) wirken antiemetisch bei chemotherapieinduzierter Übelkeit.',
    },
    function: {
      en: 'Slow nociceptive transmission, neurogenic inflammation',
      de: 'Langsame Schmerzweiterleitung, neurogene Entzündung',
    },
    facts: [
      { en: 'Peptide — 11 amino acids', de: 'Peptid — 11 Aminosäuren' },
      { en: 'Receptor: NK1 (Gq)', de: 'Rezeptor: NK1 (Gq)' },
      { en: 'Aprepitant blocks NK1', de: 'Aprepitant blockiert NK1' },
    ],
  },

  'no-gas': {
    id: 'no-gas',
    category: 'neurotransmitter',
    name: { en: 'Nitric Oxide (NO)', de: 'Stickstoffmonoxid (NO)' },
    shortDesc: {
      en: 'Gaseous retrograde messenger — diffuses across membranes.',
      de: 'Gasförmiger retrograder Botenstoff — diffundiert durch Membranen.',
    },
    longDesc: {
      en: 'Made from L-arginine and O₂ by nitric oxide synthase (NOS — neuronal nNOS, endothelial eNOS, inducible iNOS). Not packaged in vesicles — it diffuses freely across membranes and acts intracellularly by activating soluble guanylate cyclase (sGC) → cGMP. Vasodilator (nitroglycerin), retrograde LTP messenger, and the basis of penile erection.',
      de: 'Aus L-Arginin und O₂ durch die NO-Synthase (NOS — neuronal nNOS, endothelial eNOS, induzierbar iNOS) gebildet. Nicht vesikulär gespeichert — diffundiert frei durch Membranen und aktiviert intrazellulär die lösliche Guanylylcyclase (sGC) → cGMP. Vasodilatator (Nitroglycerin), retrograder LTP-Botenstoff und Grundlage der Erektion.',
    },
    function: {
      en: 'Vasodilation, LTP retrograde signal, immune defence',
      de: 'Vasodilatation, LTP-Retrograd, Immunabwehr',
    },
    facts: [
      { en: 'Made by NOS from L-arginine', de: 'Bildung durch NOS aus L-Arginin' },
      { en: 'Activates sGC → cGMP', de: 'Aktiviert sGC → cGMP' },
      { en: 'Nitroglycerin = NO donor', de: 'Nitroglycerin = NO-Donor' },
    ],
    pubchemCid: '145068',
  },

  // ============================================================
  // ============== RECEPTORS ===================================
  // ============================================================

  // ----- Dopamine receptors -----

  'd1': {
    id: 'd1',
    category: 'receptor',
    name: { en: 'D1 dopamine receptor', de: 'D1-Dopaminrezeptor' },
    shortDesc: {
      en: 'Gs-coupled DA receptor — striatum, cortex; "D1-like".',
      de: 'Gs-gekoppelter DA-Rezeptor — Striatum, Cortex; "D1-artig".',
    },
    longDesc: {
      en: 'Most abundant dopamine receptor in the brain. Couples to Gs/Golf → ↑ adenylyl cyclase → ↑ cAMP → PKA. In the striatum it sits on the direct-pathway medium spiny neurons (D1-MSNs) and promotes movement initiation. Excessive D1 signalling is implicated in dyskinesia from chronic L-DOPA therapy.',
      de: 'Häufigster Dopaminrezeptor im Gehirn. Koppelt an Gs/Golf → ↑ Adenylyl-Cyclase → ↑ cAMP → PKA. Im Striatum sitzt er auf den Mittelspine-Neuronen des direkten Pfades (D1-MSNs) und fördert Bewegungsinitiierung. Übermäßige D1-Aktivität ist an L-DOPA-induzierten Dyskinesien beteiligt.',
    },
    function: {
      en: 'Excitatory (Gs) — direct pathway facilitation',
      de: 'Erregend (Gs) — Bahnung des direkten Pfades',
    },
    facts: [
      { en: '"D1-like" with D5', de: '"D1-artig" mit D5' },
      { en: 'Direct-pathway MSNs', de: 'MSNs des direkten Pfades' },
      { en: 'Couples to Gs/Golf', de: 'Koppelt an Gs/Golf' },
    ],
    uniprotId: 'P21728',
  },

  'd2': {
    id: 'd2',
    category: 'receptor',
    name: { en: 'D2 dopamine receptor', de: 'D2-Dopaminrezeptor' },
    shortDesc: {
      en: 'Gi-coupled DA receptor; pre-synaptic autoreceptor + main APD target.',
      de: 'Gi-gekoppelter DA-Rezeptor; präsynaptischer Autorezeptor + zentraler Antipsychotika-Angriffspunkt.',
    },
    longDesc: {
      en: 'Couples to Gi/o → ↓ cAMP, opens GIRK K⁺ channels → hyperpolarisation. Two splice variants: post-synaptic D2-Long (indirect-pathway MSNs) and pre-synaptic D2-Short (autoreceptor — feedback inhibition of DA release). Blockade of D2 in the mesolimbic system is the central mechanism of all classical antipsychotics (haloperidol, risperidone).',
      de: 'Koppelt an Gi/o → ↓ cAMP, öffnet GIRK-K⁺-Kanäle → Hyperpolarisation. Zwei Spleißvarianten: postsynaptisches D2-Long (MSNs des indirekten Pfades) und präsynaptisches D2-Short (Autorezeptor — Rückkopplungshemmung der DA-Freisetzung). Die D2-Blockade im mesolimbischen System ist der zentrale Mechanismus aller klassischen Antipsychotika (Haloperidol, Risperidon).',
    },
    function: {
      en: 'Inhibitory (Gi); autoreceptor on DA terminals',
      de: 'Hemmend (Gi); Autorezeptor an DA-Endigungen',
    },
    facts: [
      { en: 'Two isoforms: D2L (post) + D2S (auto)', de: 'Zwei Isoformen: D2L (post) + D2S (auto)' },
      { en: 'Indirect-pathway MSNs', de: 'MSNs des indirekten Pfades' },
      { en: 'Target of all antipsychotics', de: 'Ziel aller Antipsychotika' },
    ],
    uniprotId: 'P14416',
  },

  'd3': {
    id: 'd3',
    category: 'receptor',
    name: { en: 'D3 dopamine receptor', de: 'D3-Dopaminrezeptor' },
    shortDesc: {
      en: 'Gi-coupled, mainly limbic — addiction, reward.',
      de: 'Gi-gekoppelt, überwiegend limbisch — Sucht, Belohnung.',
    },
    longDesc: {
      en: 'D2-like receptor with restricted expression in the limbic system, especially nucleus accumbens, islands of Calleja and olfactory tubercle. Couples to Gi/o. High affinity for dopamine — possibly autoreceptor at low DA levels. Targeted in research on addiction and Parkinson\'s impulse-control disorders. Pramipexole and ropinirole are partly D3-preferring.',
      de: 'D2-artiger Rezeptor mit begrenzter Expression im limbischen System, v. a. Nucleus accumbens, Inseln von Calleja, Tuberculum olfactorium. Koppelt an Gi/o. Hohe DA-Affinität — möglicherweise Autorezeptor bei niedrigem DA-Spiegel. Forschungsziel bei Sucht und Parkinson-Impulskontrollstörungen. Pramipexol und Ropinirol sind teilweise D3-präferent.',
    },
    function: {
      en: 'Limbic DA modulation, motivation',
      de: 'Limbische DA-Modulation, Motivation',
    },
    facts: [
      { en: '"D2-like" — Gi/o coupled', de: '"D2-artig" — Gi/o-gekoppelt' },
      { en: 'Limbic enrichment', de: 'Limbische Anreicherung' },
      { en: 'Pramipexole D3-preferring', de: 'Pramipexol D3-bevorzugt' },
    ],
  },

  'd4': {
    id: 'd4',
    category: 'receptor',
    name: { en: 'D4 dopamine receptor', de: 'D4-Dopaminrezeptor' },
    shortDesc: {
      en: 'Gi-coupled, prefrontal cortex — attention, novelty seeking.',
      de: 'Gi-gekoppelt, präfrontaler Cortex — Aufmerksamkeit, Neugier.',
    },
    longDesc: {
      en: 'D2-like, Gi-coupled receptor with notable polymorphic variants in the third intracellular loop (DRD4 7-repeat allele linked to ADHD and novelty-seeking). Highly enriched in prefrontal cortex and amygdala. Atypical antipsychotic clozapine has high D4 affinity, although the clinical relevance of D4 selectivity is debated.',
      de: 'D2-artiger, Gi-gekoppelter Rezeptor mit bemerkenswerten Polymorphismen in der dritten intrazellulären Schleife (DRD4-7R-Allel mit ADHS und Neugierverhalten assoziiert). Stark angereichert im präfrontalen Cortex und in der Amygdala. Das Atypikum Clozapin hat hohe D4-Affinität — die klinische Bedeutung der D4-Selektivität bleibt umstritten.',
    },
    function: {
      en: 'Prefrontal modulation of attention',
      de: 'Präfrontale Modulation der Aufmerksamkeit',
    },
    facts: [
      { en: '"D2-like"', de: '"D2-artig"' },
      { en: '7-repeat allele linked to ADHD', de: '7R-Allel mit ADHS assoziiert' },
      { en: 'Clozapine high D4 affinity', de: 'Clozapin hohe D4-Affinität' },
    ],
  },

  'd5': {
    id: 'd5',
    category: 'receptor',
    name: { en: 'D5 dopamine receptor', de: 'D5-Dopaminrezeptor' },
    shortDesc: {
      en: 'Gs-coupled "D1-like"; high constitutive activity.',
      de: 'Gs-gekoppelt, "D1-artig"; hohe konstitutive Aktivität.',
    },
    longDesc: {
      en: 'D1-like receptor with ~10× higher dopamine affinity than D1, but expressed at much lower levels (hippocampus, hypothalamus, dentate gyrus). Couples to Gs → ↑ cAMP. Shows considerable constitutive activity even without agonist. Less is known about its specific behavioural roles compared with D1.',
      de: 'D1-artiger Rezeptor mit ~10× höherer DA-Affinität als D1, aber deutlich geringerer Expression (Hippocampus, Hypothalamus, Gyrus dentatus). Koppelt an Gs → ↑ cAMP. Zeigt erhebliche konstitutive Aktivität auch ohne Agonist. Spezifische Verhaltensrollen sind weniger gut charakterisiert als bei D1.',
    },
    function: {
      en: 'Excitatory (Gs); hippocampal modulation',
      de: 'Erregend (Gs); hippocampale Modulation',
    },
    facts: [
      { en: '"D1-like"', de: '"D1-artig"' },
      { en: '10× higher DA affinity than D1', de: '10× höhere DA-Affinität als D1' },
      { en: 'Constitutively active', de: 'Konstitutiv aktiv' },
    ],
  },

  // ----- Serotonin receptors -----

  '5ht1a': {
    id: '5ht1a',
    category: 'receptor',
    name: { en: '5-HT₁A receptor', de: '5-HT₁A-Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled — somatodendritic raphe autoreceptor + post-synaptic.',
      de: 'Gi-gekoppelt — somatodendritischer Raphe-Autorezeptor + postsynaptisch.',
    },
    longDesc: {
      en: 'On raphe nucleus serotonin neurons it acts as somatodendritic autoreceptor: 5-HT released locally activates 5-HT₁A → GIRK opening → hyperpolarisation → ↓ raphe firing. Also expressed post-synaptically in hippocampus and cortex. Buspirone is a partial 5-HT₁A agonist used for anxiety; the slow desensitisation of the autoreceptor is thought to underlie the SSRI delay-of-onset.',
      de: 'Auf Serotoninneuronen der Raphe-Kerne wirkt er als somatodendritischer Autorezeptor: lokal freigesetztes 5-HT aktiviert 5-HT₁A → GIRK-Öffnung → Hyperpolarisation → ↓ Raphe-Feuerrate. Auch postsynaptisch in Hippocampus und Cortex. Buspiron ist Partialagonist und wirkt anxiolytisch; die langsame Desensibilisierung des Autorezeptors erklärt vermutlich die SSRI-Wirklatenz.',
    },
    function: {
      en: 'Inhibitory (Gi); raphe autoreceptor',
      de: 'Hemmend (Gi); Raphe-Autorezeptor',
    },
    facts: [
      { en: 'Somatodendritic autoreceptor', de: 'Somatodendritischer Autorezeptor' },
      { en: 'Buspirone partial agonist', de: 'Buspiron Partialagonist' },
      { en: 'Coupled to GIRK', de: 'GIRK-gekoppelt' },
    ],
    uniprotId: 'P08908',
  },

  '5ht1b': {
    id: '5ht1b',
    category: 'receptor',
    name: { en: '5-HT₁B receptor', de: '5-HT₁B-Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled — pre-synaptic terminal autoreceptor; triptan target.',
      de: 'Gi-gekoppelt — präsynaptischer Endigungs-Autorezeptor; Triptan-Ziel.',
    },
    longDesc: {
      en: 'Pre-synaptic terminal autoreceptor on 5-HT axons — when activated, ↓ 5-HT release. Also on cerebral blood vessels. Couples to Gi/o. Triptans (sumatriptan) are 5-HT₁B/1D agonists that constrict cranial blood vessels and inhibit pro-inflammatory peptide release from trigeminal terminals — abortive treatment of migraine.',
      de: 'Präsynaptischer Endigungs-Autorezeptor auf 5-HT-Axonen — Aktivierung senkt 5-HT-Freisetzung. Auch auf zerebralen Gefäßen. Koppelt an Gi/o. Triptane (Sumatriptan) sind 5-HT₁B/1D-Agonisten — Vasokonstriktion kranialer Gefäße und Hemmung trigeminaler Peptidfreisetzung — Abortivtherapie der Migräne.',
    },
    function: {
      en: 'Pre-synaptic ↓ 5-HT release; vasoconstriction',
      de: 'Präsynaptisch ↓ 5-HT-Freisetzung; Vasokonstriktion',
    },
    facts: [
      { en: 'Triptans target this receptor', de: 'Triptane wirken hier' },
      { en: 'Migraine relief', de: 'Migränetherapie' },
      { en: 'Pre-synaptic autoreceptor', de: 'Präsynaptischer Autorezeptor' },
    ],
  },

  '5ht2a': {
    id: '5ht2a',
    category: 'receptor',
    name: { en: '5-HT₂A receptor', de: '5-HT₂A-Rezeptor' },
    shortDesc: {
      en: 'Gq-coupled cortical 5-HT receptor — psychedelic target.',
      de: 'Gq-gekoppelter kortikaler 5-HT-Rezeptor — Psychedelika-Ziel.',
    },
    longDesc: {
      en: 'Couples to Gq → PLC → IP₃/DAG → ↑ Ca²⁺ and PKC. Densely expressed on cortical pyramidal neurons (layer V). Activation by LSD, psilocin or DMT produces classical psychedelic effects. Atypical antipsychotics (e.g. clozapine, risperidone) are 5-HT₂A antagonists, contributing to their broader profile and lower extrapyramidal side-effects.',
      de: 'Koppelt an Gq → PLC → IP₃/DAG → ↑ Ca²⁺ und PKC. Dicht auf kortikalen Pyramidenneuronen (Schicht V) exprimiert. Aktivierung durch LSD, Psilocin oder DMT erzeugt klassische psychedelische Effekte. Atypische Antipsychotika (z. B. Clozapin, Risperidon) sind 5-HT₂A-Antagonisten — breiteres Profil und weniger EPMS.',
    },
    function: {
      en: 'Excitatory (Gq); psychedelic effects',
      de: 'Erregend (Gq); psychedelische Wirkung',
    },
    facts: [
      { en: 'LSD, psilocin agonists', de: 'LSD, Psilocin Agonisten' },
      { en: 'Atypical APD antagonist target', de: 'Ziel atypischer Antipsychotika' },
      { en: 'Cortical layer V', de: 'Kortikale Schicht V' },
    ],
  },

  '5ht2c': {
    id: '5ht2c',
    category: 'receptor',
    name: { en: '5-HT₂C receptor', de: '5-HT₂C-Rezeptor' },
    shortDesc: {
      en: 'Gq-coupled — appetite, mood, choroid plexus.',
      de: 'Gq-gekoppelt — Appetit, Stimmung, Plexus choroideus.',
    },
    longDesc: {
      en: 'Gq-coupled — like 5-HT₂A but with distinct distribution: highly expressed in choroid plexus, hypothalamus and limbic regions. Modulates appetite — agonism reduces food intake (lorcaserin was approved as anti-obesity drug, later withdrawn). Subject to extensive RNA editing, generating multiple isoforms with different signalling properties.',
      de: 'Gq-gekoppelt — wie 5-HT₂A, aber andere Verteilung: stark im Plexus choroideus, Hypothalamus und limbischen System. Moduliert Appetit — Agonismus senkt Nahrungsaufnahme (Lorcaserin als Antiadipositum zugelassen, später zurückgezogen). Wird umfangreich RNA-editiert — mehrere Isoformen mit unterschiedlichen Signaleigenschaften.',
    },
    function: {
      en: 'Excitatory (Gq); appetite modulation',
      de: 'Erregend (Gq); Appetitmodulation',
    },
    facts: [
      { en: 'High in choroid plexus', de: 'Hoch im Plexus choroideus' },
      { en: 'Lorcaserin agonist (withdrawn)', de: 'Lorcaserin-Agonist (zurückgezogen)' },
      { en: 'RNA-edited isoforms', de: 'RNA-editierte Isoformen' },
    ],
  },

  '5ht3': {
    id: '5ht3',
    category: 'receptor',
    name: { en: '5-HT₃ receptor', de: '5-HT₃-Rezeptor' },
    shortDesc: {
      en: 'Ligand-gated cation channel — only ionotropic 5-HT receptor.',
      de: 'Ligandengesteuerter Kationenkanal — einziger ionotroper 5-HT-Rezeptor.',
    },
    longDesc: {
      en: 'Pentameric Cys-loop ligand-gated channel permeable to Na⁺/K⁺/Ca²⁺ — like nAChR. Found in the area postrema (chemoreceptor trigger zone) and on vagal afferents — its activation triggers vomiting. Setrons (ondansetron, granisetron) are 5-HT₃ antagonists used as antiemetics for chemotherapy-induced nausea. The only non-GPCR serotonin receptor.',
      de: 'Pentamerer Cys-loop-ligandengesteuerter Kanal, permeabel für Na⁺/K⁺/Ca²⁺ — wie nAChR. Vorkommen in der Area postrema (Chemorezeptor-Triggerzone) und auf vagalen Afferenzen — Aktivierung löst Erbrechen aus. Setrone (Ondansetron, Granisetron) sind 5-HT₃-Antagonisten — Antiemetika bei chemotherapieinduzierter Übelkeit. Einziger Nicht-GPCR-Serotoninrezeptor.',
    },
    function: {
      en: 'Fast cation influx → emesis trigger',
      de: 'Schneller Kationen-Einstrom → Erbrechen-Trigger',
    },
    facts: [
      { en: 'Ionotropic — pentameric Cys-loop', de: 'Ionotrop — pentamerer Cys-loop' },
      { en: 'Setrons block it', de: 'Setrone blockieren ihn' },
      { en: 'Mediates vomiting', de: 'Vermittelt Erbrechen' },
    ],
  },

  '5ht4': {
    id: '5ht4',
    category: 'receptor',
    name: { en: '5-HT₄ receptor', de: '5-HT₄-Rezeptor' },
    shortDesc: {
      en: 'Gs-coupled — gut motility, hippocampus, cognition.',
      de: 'Gs-gekoppelt — Darmmotilität, Hippocampus, Kognition.',
    },
    longDesc: {
      en: 'Gs-coupled → ↑ cAMP → PKA. In the gut, agonism enhances ACh release from enteric neurons → ↑ peristalsis (prucalopride for constipation). Also expressed on hippocampal pyramidal neurons where it facilitates LTP and is a candidate procognitive target for Alzheimer\'s research.',
      de: 'Gs-gekoppelt → ↑ cAMP → PKA. Im Darm fördert Agonismus die ACh-Freisetzung enterischer Neurone → ↑ Peristaltik (Prucaloprid bei Obstipation). Auch auf hippocampalen Pyramidenneuronen — fördert LTP und gilt als prokognitives Forschungsziel bei Alzheimer.',
    },
    function: {
      en: 'Excitatory (Gs); pro-motility, pro-LTP',
      de: 'Erregend (Gs); promotorisch, pro-LTP',
    },
    facts: [
      { en: 'Prucalopride agonist for IBS-C', de: 'Prucaloprid-Agonist bei IBS-C' },
      { en: 'Enhances LTP', de: 'Fördert LTP' },
      { en: 'Gs-coupled', de: 'Gs-gekoppelt' },
    ],
  },

  '5ht6': {
    id: '5ht6',
    category: 'receptor',
    name: { en: '5-HT₆ receptor', de: '5-HT₆-Rezeptor' },
    shortDesc: {
      en: 'Gs-coupled — striatum, cortex; cognitive target in dementia.',
      de: 'Gs-gekoppelt — Striatum, Cortex; kognitives Forschungsziel bei Demenz.',
    },
    longDesc: {
      en: 'Almost exclusively expressed in the CNS — striatum, nucleus accumbens, hippocampus and cortex. Couples to Gs → ↑ cAMP. Many atypical antipsychotics and tricyclic antidepressants have high 5-HT₆ affinity. Selective antagonists were investigated as procognitive agents in Alzheimer\'s disease, but Phase III trials were largely negative.',
      de: 'Fast ausschließlich im ZNS — Striatum, Nucleus accumbens, Hippocampus, Cortex. Koppelt an Gs → ↑ cAMP. Viele atypische Antipsychotika und Trizyklika haben hohe 5-HT₆-Affinität. Selektive Antagonisten wurden als prokognitive Substanzen bei Alzheimer geprüft — Phase-III-Studien waren weitgehend negativ.',
    },
    function: {
      en: 'Excitatory (Gs); cognition, mood',
      de: 'Erregend (Gs); Kognition, Stimmung',
    },
    facts: [
      { en: 'CNS-only expression', de: 'Nur im ZNS exprimiert' },
      { en: 'Many APDs bind it', de: 'Viele APD binden hier' },
      { en: 'Cognitive trials largely negative', de: 'Kognitive Studien meist negativ' },
    ],
  },

  '5ht7': {
    id: '5ht7',
    category: 'receptor',
    name: { en: '5-HT₇ receptor', de: '5-HT₇-Rezeptor' },
    shortDesc: {
      en: 'Gs-coupled — circadian rhythm, mood, sleep.',
      de: 'Gs-gekoppelt — circadianer Rhythmus, Stimmung, Schlaf.',
    },
    longDesc: {
      en: 'The most recently identified serotonin receptor (1993). Couples to Gs → ↑ cAMP. Highly expressed in the suprachiasmatic nucleus (SCN) — modulates circadian rhythm and sleep — and in the thalamus. Antagonism contributes to the antidepressant profile of vortioxetine and the atypical actions of amisulpride.',
      de: 'Der zuletzt entdeckte Serotoninrezeptor (1993). Koppelt an Gs → ↑ cAMP. Stark im Nucleus suprachiasmaticus (SCN) — moduliert circadianen Rhythmus und Schlaf — und im Thalamus. Antagonismus trägt zum antidepressiven Profil von Vortioxetin und zur atypischen Wirkung von Amisulprid bei.',
    },
    function: {
      en: 'Excitatory (Gs); circadian/sleep modulation',
      de: 'Erregend (Gs); Circadian-/Schlaf-Modulation',
    },
    facts: [
      { en: 'High in SCN', de: 'Hoch im SCN' },
      { en: 'Vortioxetine antagonist', de: 'Vortioxetin-Antagonist' },
      { en: 'Discovered 1993', de: '1993 entdeckt' },
    ],
  },

  // ----- Adrenergic receptors -----

  'alpha1': {
    id: 'alpha1',
    category: 'receptor',
    name: { en: 'α₁-adrenoceptor', de: 'α₁-Adrenozeptor' },
    shortDesc: {
      en: 'Gq-coupled — vasoconstriction, smooth muscle contraction.',
      de: 'Gq-gekoppelt — Vasokonstriktion, Glattmuskelkontraktion.',
    },
    longDesc: {
      en: 'Three subtypes (α₁A, α₁B, α₁D). All couple to Gq → PLC → IP₃/DAG → ↑ Ca²⁺. Mediate vasoconstriction in arterioles, contraction of bladder/prostate smooth muscle, mydriasis. α₁ blockers (prazosin, tamsulosin) treat hypertension and BPH. Phenylephrine is a selective α₁ agonist used as a decongestant.',
      de: 'Drei Subtypen (α₁A, α₁B, α₁D). Alle koppeln an Gq → PLC → IP₃/DAG → ↑ Ca²⁺. Vermitteln arterioläre Vasokonstriktion, Kontraktion von Blase/Prostata-Glattmuskulatur, Mydriasis. α₁-Blocker (Prazosin, Tamsulosin) behandeln Hypertonie und BPH. Phenylephrin ist selektiver α₁-Agonist und Dekongestivum.',
    },
    function: {
      en: 'Smooth muscle contraction (vasoconstriction)',
      de: 'Glattmuskelkontraktion (Vasokonstriktion)',
    },
    facts: [
      { en: 'Three subtypes: α₁A, α₁B, α₁D', de: 'Drei Subtypen: α₁A, α₁B, α₁D' },
      { en: 'Gq → ↑ Ca²⁺', de: 'Gq → ↑ Ca²⁺' },
      { en: 'Tamsulosin α₁A-selective', de: 'Tamsulosin α₁A-selektiv' },
    ],
  },

  'alpha2': {
    id: 'alpha2',
    category: 'receptor',
    name: { en: 'α₂-adrenoceptor', de: 'α₂-Adrenozeptor' },
    shortDesc: {
      en: 'Gi-coupled — pre-synaptic NE autoreceptor; clonidine target.',
      de: 'Gi-gekoppelt — präsynaptischer NA-Autorezeptor; Clonidin-Ziel.',
    },
    longDesc: {
      en: 'Couples to Gi/o → ↓ cAMP, opens GIRK, closes voltage-gated Ca²⁺ channels. Acts as pre-synaptic autoreceptor on noradrenergic terminals — feedback inhibition of NE release. Centrally active α₂ agonists (clonidine, dexmedetomidine) lower sympathetic outflow → antihypertensive and sedative effects. α₂ antagonist mirtazapine is an antidepressant.',
      de: 'Koppelt an Gi/o → ↓ cAMP, öffnet GIRK, schließt spannungsabhängige Ca²⁺-Kanäle. Präsynaptischer Autorezeptor auf noradrenergen Endigungen — Rückkopplungshemmung der NA-Freisetzung. Zentral wirksame α₂-Agonisten (Clonidin, Dexmedetomidin) senken den Sympathikotonus → antihypertensiv, sedativ. α₂-Antagonist Mirtazapin ist Antidepressivum.',
    },
    function: {
      en: 'Pre-synaptic ↓ NE release; ↓ sympathetic tone',
      de: 'Präsynaptisch ↓ NA-Freisetzung; ↓ Sympathikotonus',
    },
    facts: [
      { en: 'Three subtypes: α₂A/B/C', de: 'Drei Subtypen: α₂A/B/C' },
      { en: 'Clonidine agonist', de: 'Clonidin-Agonist' },
      { en: 'Mirtazapine antagonist', de: 'Mirtazapin-Antagonist' },
    ],
  },

  'beta1': {
    id: 'beta1',
    category: 'receptor',
    name: { en: 'β₁-adrenoceptor', de: 'β₁-Adrenozeptor' },
    shortDesc: {
      en: 'Gs-coupled — heart muscle: ↑ rate + ↑ force.',
      de: 'Gs-gekoppelt — Herzmuskel: ↑ Frequenz + ↑ Kontraktilität.',
    },
    longDesc: {
      en: 'Couples to Gs → ↑ adenylyl cyclase → ↑ cAMP → PKA → phosphorylation of L-type Ca²⁺ channels and phospholamban. Net effect: ↑ heart rate (chronotropy), ↑ contractility (inotropy), ↑ AV conduction. Selective β₁ blockers (metoprolol, bisoprolol) — cornerstone therapy for hypertension, angina, heart failure and arrhythmias.',
      de: 'Koppelt an Gs → ↑ Adenylyl-Cyclase → ↑ cAMP → PKA → Phosphorylierung von L-Typ-Ca²⁺-Kanälen und Phospholamban. Nettoeffekt: ↑ Herzfrequenz (Chronotropie), ↑ Kontraktilität (Inotropie), ↑ AV-Überleitung. Selektive β₁-Blocker (Metoprolol, Bisoprolol) — Eckpfeiler bei Hypertonie, Angina, Herzinsuffizienz und Arrhythmien.',
    },
    function: {
      en: 'Cardiac stimulation: ↑ HR, ↑ contractility',
      de: 'Herzstimulation: ↑ HF, ↑ Kontraktilität',
    },
    facts: [
      { en: 'Cardio-selective: heart > kidney', de: 'Kardioselektiv: Herz > Niere' },
      { en: 'Metoprolol blocker', de: 'Metoprolol-Blocker' },
      { en: 'Gs → cAMP → PKA', de: 'Gs → cAMP → PKA' },
    ],
  },

  'beta2': {
    id: 'beta2',
    category: 'receptor',
    name: { en: 'β₂-adrenoceptor', de: 'β₂-Adrenozeptor' },
    shortDesc: {
      en: 'Gs-coupled — bronchodilation, smooth muscle relaxation.',
      de: 'Gs-gekoppelt — Bronchodilatation, Glattmuskelrelaxation.',
    },
    longDesc: {
      en: 'Gs-coupled — but in smooth muscle the cAMP/PKA cascade phosphorylates myosin light chain kinase (inactivating it) → relaxation. Found on bronchial smooth muscle, vascular smooth muscle (arterioles in skeletal muscle) and uterus. Selective β₂ agonists (salbutamol, formoterol) are first-line bronchodilators for asthma and COPD. Tocolytic in preterm labour.',
      de: 'Gs-gekoppelt — in der glatten Muskulatur phosphoryliert die cAMP/PKA-Kaskade die Myosin-Leichtketten-Kinase (inaktiviert sie) → Relaxation. Vorkommen in Bronchial-, Gefäß- (Skelettmuskel-Arteriolen) und Uterus-Glattmuskulatur. Selektive β₂-Agonisten (Salbutamol, Formoterol) sind Erstlinien-Bronchodilatatoren bei Asthma und COPD. Tokolytikum bei Frühgeburt.',
    },
    function: {
      en: 'Smooth muscle relaxation (bronchodilation)',
      de: 'Glattmuskelrelaxation (Bronchodilatation)',
    },
    facts: [
      { en: 'Salbutamol agonist', de: 'Salbutamol-Agonist' },
      { en: 'First-line in asthma', de: 'Erstlinie bei Asthma' },
      { en: 'Also relaxes uterus', de: 'Relaxiert auch Uterus' },
    ],
  },

  'beta3': {
    id: 'beta3',
    category: 'receptor',
    name: { en: 'β₃-adrenoceptor', de: 'β₃-Adrenozeptor' },
    shortDesc: {
      en: 'Gs-coupled — adipose tissue lipolysis, bladder relaxation.',
      de: 'Gs-gekoppelt — Lipolyse im Fettgewebe, Blasenrelaxation.',
    },
    longDesc: {
      en: 'Predominantly expressed in white and brown adipose tissue and on detrusor smooth muscle of the urinary bladder. In brown adipose tissue β₃ activation drives lipolysis and uncoupling-protein-1-mediated thermogenesis (cold-induced heat). Mirabegron is a β₃ agonist approved for overactive bladder.',
      de: 'Vor allem in weißem und braunem Fettgewebe sowie auf Detrusor-Glattmuskulatur der Harnblase exprimiert. Im braunen Fettgewebe steuert β₃ Lipolyse und UCP1-vermittelte Thermogenese (Kälte-Wärme). Mirabegron ist β₃-Agonist und zugelassen bei überaktiver Blase.',
    },
    function: {
      en: 'Lipolysis, thermogenesis, bladder relaxation',
      de: 'Lipolyse, Thermogenese, Blasenrelaxation',
    },
    facts: [
      { en: 'Mirabegron agonist', de: 'Mirabegron-Agonist' },
      { en: 'Drives BAT thermogenesis', de: 'Treibt BAT-Thermogenese' },
      { en: 'Resistant to typical β-blockers', de: 'Wenig durch β-Blocker beeinflusst' },
    ],
  },

  // ----- Muscarinic receptors -----

  'm1': {
    id: 'm1',
    category: 'receptor',
    name: { en: 'M₁ muscarinic receptor', de: 'M₁-muskarinischer Rezeptor' },
    shortDesc: {
      en: 'Gq-coupled — cortex, hippocampus; cognition.',
      de: 'Gq-gekoppelt — Cortex, Hippocampus; Kognition.',
    },
    longDesc: {
      en: 'Gq-coupled (M₁/M₃/M₅ are the "odd" Gq family) → PLC → IP₃/DAG → ↑ Ca²⁺. Highly expressed in cerebral cortex, hippocampus and striatum. Important for higher cognitive function and memory — M₁ deficits contribute to Alzheimer\'s symptoms. Blockade by anticholinergic drugs causes confusion, memory loss ("anticholinergic burden" in elderly).',
      de: 'Gq-gekoppelt (M₁/M₃/M₅ ist die "ungerade" Gq-Familie) → PLC → IP₃/DAG → ↑ Ca²⁺. Stark in Cortex, Hippocampus und Striatum. Wichtig für höhere kognitive Funktion und Gedächtnis — M₁-Defizite tragen zu Alzheimer-Symptomen bei. Anticholinerge Blockade führt zu Verwirrung, Gedächtnisverlust ("anticholinergic burden" im Alter).',
    },
    function: {
      en: 'Excitatory (Gq); cognition, memory',
      de: 'Erregend (Gq); Kognition, Gedächtnis',
    },
    facts: [
      { en: 'Cortex/hippocampus', de: 'Cortex/Hippocampus' },
      { en: 'Lost in Alzheimer\'s', de: 'Verlust bei Alzheimer' },
      { en: 'Gq-coupled', de: 'Gq-gekoppelt' },
    ],
  },

  'm2': {
    id: 'm2',
    category: 'receptor',
    name: { en: 'M₂ muscarinic receptor', de: 'M₂-muskarinischer Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled — slows the heart (vagal effect).',
      de: 'Gi-gekoppelt — verlangsamt das Herz (Vagus-Effekt).',
    },
    longDesc: {
      en: 'Gi/o-coupled (M₂/M₄ are "even" Gi family) → ↓ cAMP and direct Gβγ-mediated GIRK channel opening. Dominant cardiac muscarinic receptor: vagal acetylcholine slows heart rate and AV conduction by activating M₂ on SA/AV node cells. Atropine (M-blocker) raises heart rate by removing this brake — used in bradycardia.',
      de: 'Gi/o-gekoppelt (M₂/M₄ "gerade" Gi-Familie) → ↓ cAMP und direkte Gβγ-vermittelte GIRK-Öffnung. Dominanter kardialer Muskarinrezeptor: vagales Acetylcholin senkt Herzfrequenz und AV-Überleitung über M₂ an SA-/AV-Knotenzellen. Atropin (M-Blocker) erhöht die Herzfrequenz durch Aufhebung dieses Bremseffekts — bei Bradykardie.',
    },
    function: {
      en: 'Inhibitory (Gi); ↓ heart rate',
      de: 'Hemmend (Gi); ↓ Herzfrequenz',
    },
    facts: [
      { en: 'Cardiac muscarinic', de: 'Kardialer Muskarinrezeptor' },
      { en: 'Atropine blocks it', de: 'Atropin blockiert ihn' },
      { en: 'GIRK-coupled', de: 'GIRK-gekoppelt' },
    ],
  },

  'm3': {
    id: 'm3',
    category: 'receptor',
    name: { en: 'M₃ muscarinic receptor', de: 'M₃-muskarinischer Rezeptor' },
    shortDesc: {
      en: 'Gq-coupled — smooth muscle contraction, glandular secretion.',
      de: 'Gq-gekoppelt — Glattmuskelkontraktion, Drüsensekretion.',
    },
    longDesc: {
      en: 'Gq-coupled → Ca²⁺ rise → smooth muscle contraction in bronchi, gut, bladder; ↑ secretion from salivary, lacrimal, sweat and gastric glands. Tiotropium (long-acting M₃ antagonist) is a key COPD bronchodilator. Selective M₃ agonist pilocarpine is used in glaucoma to constrict the pupil and open the trabecular meshwork.',
      de: 'Gq-gekoppelt → Ca²⁺-Anstieg → Glattmuskelkontraktion in Bronchien, Darm, Blase; ↑ Sekretion aus Speichel-, Tränen-, Schweiß- und Magendrüsen. Tiotropium (langwirksamer M₃-Antagonist) ist zentraler COPD-Bronchodilatator. Pilocarpin (selektiver M₃-Agonist) wird beim Glaukom zur Pupillenverengung und Trabekulärerweiterung eingesetzt.',
    },
    function: {
      en: 'Smooth muscle contraction, secretion',
      de: 'Glattmuskelkontraktion, Sekretion',
    },
    facts: [
      { en: 'Tiotropium antagonist', de: 'Tiotropium-Antagonist' },
      { en: 'Pilocarpine agonist', de: 'Pilocarpin-Agonist' },
      { en: 'Glands + smooth muscle', de: 'Drüsen + Glattmuskel' },
    ],
  },

  'm4': {
    id: 'm4',
    category: 'receptor',
    name: { en: 'M₄ muscarinic receptor', de: 'M₄-muskarinischer Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled — striatum, modulates dopamine signalling.',
      de: 'Gi-gekoppelt — Striatum, moduliert Dopamin-Signalisierung.',
    },
    longDesc: {
      en: 'Gi/o-coupled, highly expressed on striatal direct-pathway MSNs where it dampens dopamine D1 signalling. Loss of M₄ tone is implicated in dystonia and the cognitive deficits of schizophrenia. The novel antipsychotic xanomeline-trospium activates M₁/M₄ in the brain — a non-D2 mechanism for treating schizophrenia.',
      de: 'Gi/o-gekoppelt, stark auf MSNs des direkten Pfades — dämpft dort die D1-Signalisierung. Verlust des M₄-Tonus ist an Dystonie und kognitiven Defiziten der Schizophrenie beteiligt. Das neue Antipsychotikum Xanomelin-Trospium aktiviert zerebral M₁/M₄ — ein Nicht-D2-Mechanismus gegen Schizophrenie.',
    },
    function: {
      en: 'Inhibitory (Gi); striatal DA modulation',
      de: 'Hemmend (Gi); striatale DA-Modulation',
    },
    facts: [
      { en: 'Striatal MSNs', de: 'Striatale MSNs' },
      { en: 'Xanomeline target', de: 'Xanomelin-Ziel' },
      { en: 'Modulates D1', de: 'Moduliert D1' },
    ],
  },

  'm5': {
    id: 'm5',
    category: 'receptor',
    name: { en: 'M₅ muscarinic receptor', de: 'M₅-muskarinischer Rezeptor' },
    shortDesc: {
      en: 'Gq-coupled — VTA/SNc; gates dopamine release.',
      de: 'Gq-gekoppelt — VTA/SNc; steuert Dopamin-Freisetzung.',
    },
    longDesc: {
      en: 'Lowest-abundance muscarinic receptor — but uniquely expressed on dopamine neurons of the VTA and SNc. ACh from pedunculopontine input activates M₅ → enhances dopamine release in striatum and NAc. Implicated in addiction-related plasticity. Negative allosteric modulators are being investigated for substance use disorders.',
      de: 'Am wenigsten vorkommender Muskarinrezeptor — einzigartig auf Dopaminneuronen von VTA und SNc exprimiert. ACh aus pedunkulopontinen Eingängen aktiviert M₅ → verstärkt Dopamin-Freisetzung in Striatum und NAc. Beteiligt an suchtassoziierter Plastizität. Negative allosterische Modulatoren werden bei Suchterkrankungen erforscht.',
    },
    function: {
      en: 'Excitatory (Gq); ↑ DA release',
      de: 'Erregend (Gq); ↑ DA-Freisetzung',
    },
    facts: [
      { en: 'On DA neurons (VTA/SNc)', de: 'Auf DA-Neuronen (VTA/SNc)' },
      { en: 'Lowest brain expression', de: 'Geringste ZNS-Expression' },
      { en: 'Addiction research target', de: 'Forschungsziel bei Sucht' },
    ],
  },

  // ----- Nicotinic receptors -----

  'nachr-muscle': {
    id: 'nachr-muscle',
    category: 'receptor',
    name: { en: 'Muscle nAChR (α₁₂β₁γδ)', de: 'Muskel-nAChR (α₁₂β₁γδ)' },
    shortDesc: {
      en: 'NMJ pentamer — fast cation channel; tubocurarine target.',
      de: 'NMJ-Pentamer — schneller Kationenkanal; Tubocurarin-Ziel.',
    },
    longDesc: {
      en: 'Pentameric Cys-loop ligand-gated cation channel of stoichiometry (α₁)₂β₁γδ in foetus or (α₁)₂β₁εδ in adult. ACh binding at the two α₁/non-α interfaces opens the pore — Na⁺ influx depolarises the endplate → end-plate potential → muscle contraction. Tubocurarine and rocuronium are competitive antagonists (non-depolarising muscle relaxants); succinylcholine is a depolarising agonist.',
      de: 'Pentamerer Cys-loop-ligandengesteuerter Kationenkanal mit Stöchiometrie (α₁)₂β₁γδ fetal oder (α₁)₂β₁εδ adult. ACh-Bindung an den beiden α₁/Nicht-α-Schnittstellen öffnet die Pore — Na⁺-Einstrom depolarisiert die Endplatte → Endplattenpotential → Muskelkontraktion. Tubocurarin und Rocuronium sind kompetitive Antagonisten (nicht-depolarisierende Muskelrelaxantien); Succinylcholin ist depolarisierender Agonist.',
    },
    function: {
      en: 'Excitatory (Na⁺/K⁺/Ca²⁺ channel); muscle contraction',
      de: 'Erregend (Na⁺/K⁺/Ca²⁺-Kanal); Muskelkontraktion',
    },
    facts: [
      { en: 'Pentamer (α₁)₂β₁γδ / εδ', de: 'Pentamer (α₁)₂β₁γδ / εδ' },
      { en: 'Tubocurarine antagonist', de: 'Tubocurarin-Antagonist' },
      { en: 'Target of myasthenia auto-antibodies', de: 'Ziel der Myasthenie-Autoantikörper' },
    ],
  },

  'nachr-alpha7': {
    id: 'nachr-alpha7',
    category: 'receptor',
    name: { en: 'Neuronal nAChR α₇ (homopentamer)', de: 'Neuronaler nAChR α₇ (Homopentamer)' },
    shortDesc: {
      en: 'Fast-desensitising, high Ca²⁺ permeability; hippocampus.',
      de: 'Schnell desensibilisierend, hohe Ca²⁺-Permeabilität; Hippocampus.',
    },
    longDesc: {
      en: 'Homopentameric (α₇)₅ nAChR with high Ca²⁺ permeability — almost glutamate-like in its post-synaptic effects. Densely expressed in the hippocampus and on inhibitory interneurons. Desensitises within milliseconds. Implicated in cognition and the inflammatory reflex (cholinergic anti-inflammatory pathway). α₇ agonists are studied in schizophrenia and Alzheimer\'s.',
      de: 'Homopentamerer (α₇)₅-nAChR mit hoher Ca²⁺-Permeabilität — postsynaptisch fast glutamat-ähnlich. Stark im Hippocampus und auf hemmenden Interneuronen exprimiert. Desensibilisiert innerhalb von Millisekunden. Beteiligt an Kognition und am cholinergen anti-inflammatorischen Reflex. α₇-Agonisten werden bei Schizophrenie und Alzheimer untersucht.',
    },
    function: {
      en: 'Fast cation channel; high Ca²⁺ permeability',
      de: 'Schneller Kationenkanal; hohe Ca²⁺-Permeabilität',
    },
    facts: [
      { en: 'Homopentamer (α₇)₅', de: 'Homopentamer (α₇)₅' },
      { en: 'Fast desensitisation', de: 'Schnelle Desensibilisierung' },
      { en: 'Cholinergic anti-inflammatory', de: 'Cholinerg-antiinflammatorisch' },
    ],
  },

  'nachr-alpha4beta2': {
    id: 'nachr-alpha4beta2',
    category: 'receptor',
    name: { en: 'Neuronal nAChR (α₄)₂(β₂)₃', de: 'Neuronaler nAChR (α₄)₂(β₂)₃' },
    shortDesc: {
      en: 'Dominant brain nAChR — main target of nicotine.',
      de: 'Dominanter ZNS-nAChR — Hauptziel von Nikotin.',
    },
    longDesc: {
      en: 'The most abundant nicotinic receptor in the mammalian brain — heteropentamer (α₄)₂(β₂)₃. Expressed pre-synaptically on dopamine, GABA and glutamate terminals — facilitates transmitter release. Nicotine acts here to drive VTA dopamine release → reward and addiction. Varenicline is a partial α₄β₂ agonist that supports smoking cessation.',
      de: 'Häufigster nikotinischer Rezeptor im Säugetiergehirn — Heteropentamer (α₄)₂(β₂)₃. Präsynaptisch auf Dopamin-, GABA- und Glutamat-Endigungen — erleichtert die Transmitterfreisetzung. Nikotin treibt hier die VTA-Dopamin-Freisetzung an → Belohnung und Sucht. Vareniclin ist Partialagonist und unterstützt die Raucherentwöhnung.',
    },
    function: {
      en: 'Pre-synaptic facilitation; reward circuitry',
      de: 'Präsynaptische Bahnung; Belohnungsschaltkreis',
    },
    facts: [
      { en: '(α₄)₂(β₂)₃ heteropentamer', de: '(α₄)₂(β₂)₃-Heteropentamer' },
      { en: 'Main brain nAChR', de: 'Wichtigster ZNS-nAChR' },
      { en: 'Varenicline partial agonist', de: 'Vareniclin Partialagonist' },
    ],
    uniprotId: 'P43681',
  },

  // ----- GABA receptors -----

  'gaba-a': {
    id: 'gaba-a',
    category: 'receptor',
    name: { en: 'GABA-A receptor (overview)', de: 'GABA-A-Rezeptor (Überblick)' },
    shortDesc: {
      en: 'Pentameric Cl⁻ channel — fast inhibition.',
      de: 'Pentamerer Cl⁻-Kanal — schnelle Hemmung.',
    },
    longDesc: {
      en: 'Pentameric Cys-loop ligand-gated chloride channel — typical stoichiometry 2α + 2β + γ. GABA binding opens the central pore → Cl⁻ influx → hyperpolarisation. Multiple α and β subunit isoforms generate different pharmacological profiles. Major drug target: benzodiazepines, barbiturates, neurosteroids, ethanol, propofol all act as positive allosteric modulators here.',
      de: 'Pentamerer Cys-loop-ligandengesteuerter Chloridkanal — typische Stöchiometrie 2α + 2β + γ. GABA-Bindung öffnet die zentrale Pore → Cl⁻-Einstrom → Hyperpolarisation. Verschiedene α- und β-Subuntergruppen ergeben unterschiedliche pharmakologische Profile. Wichtiges Medikamentenziel: Benzodiazepine, Barbiturate, Neurosteroide, Ethanol, Propofol wirken hier als positive allosterische Modulatoren.',
    },
    function: {
      en: 'Fast inhibitory Cl⁻ influx',
      de: 'Schneller hemmender Cl⁻-Einstrom',
    },
    facts: [
      { en: 'Pentamer 2α + 2β + γ', de: 'Pentamer 2α + 2β + γ' },
      { en: 'Cl⁻ permeable', de: 'Cl⁻-permeabel' },
      { en: 'BZD, ethanol, barbiturate site', de: 'BZD-, Ethanol-, Barbiturat-Stelle' },
    ],
  },

  'gaba-a-alpha1': {
    id: 'gaba-a-alpha1',
    category: 'subunit',
    name: { en: 'GABA-A α₁ subunit', de: 'GABA-A α₁-Untereinheit' },
    shortDesc: {
      en: 'Mediates sedation, sleep, amnesia of BZDs.',
      de: 'Vermittelt Sedierung, Schlaf, Amnesie der BZD.',
    },
    longDesc: {
      en: 'The most common α subunit in adult cortex. α₁-containing receptors (α₁β₂γ₂) underlie most fast inhibitory currents and mediate the sedative, hypnotic and anterograde amnestic effects of benzodiazepines. Zolpidem is an α₁-preferring "Z-drug" hypnotic — sedating with less anxiolysis than classic BZDs.',
      de: 'Die häufigste α-Untereinheit im adulten Cortex. α₁-haltige Rezeptoren (α₁β₂γ₂) tragen die meisten schnellen Hemmströme und vermitteln sedierende, hypnotische und anterograd-amnestische BZD-Effekte. Zolpidem ist ein α₁-bevorzugendes "Z-drug"-Hypnotikum — sedierend, weniger anxiolytisch als klassische BZD.',
    },
    function: {
      en: 'Sedation, hypnosis, anterograde amnesia',
      de: 'Sedierung, Hypnose, anterograde Amnesie',
    },
    facts: [
      { en: 'Most common α subunit', de: 'Häufigste α-Untereinheit' },
      { en: 'Zolpidem α₁-preferring', de: 'Zolpidem α₁-bevorzugt' },
      { en: 'Sedation pathway', de: 'Sedationsweg' },
    ],
    uniprotId: 'P14867',
  },

  'gaba-a-alpha2': {
    id: 'gaba-a-alpha2',
    category: 'subunit',
    name: { en: 'GABA-A α₂ subunit', de: 'GABA-A α₂-Untereinheit' },
    shortDesc: {
      en: 'Mediates anxiolytic effect of BZDs.',
      de: 'Vermittelt anxiolytische BZD-Wirkung.',
    },
    longDesc: {
      en: 'α₂ subunit is enriched in the limbic system (amygdala, hippocampus). Mouse genetics with point mutations in α₂ vs α₁ showed that α₂-containing receptors mediate the anxiolytic effect of diazepam, while α₁ mediates sedation. Drives interest in α₂-selective non-sedating anxiolytics (still investigational).',
      de: 'Die α₂-Untereinheit ist im limbischen System (Amygdala, Hippocampus) angereichert. Mausgenetik mit Punktmutationen in α₂ vs. α₁ zeigte: α₂-haltige Rezeptoren vermitteln die anxiolytische Wirkung von Diazepam, α₁ die Sedierung. Daraus Interesse an α₂-selektiven, nicht sedierenden Anxiolytika (noch experimentell).',
    },
    function: {
      en: 'Anxiolysis (BZD anti-anxiety effect)',
      de: 'Anxiolyse (BZD-Angst-Wirkung)',
    },
    facts: [
      { en: 'Limbic enrichment', de: 'Limbisch angereichert' },
      { en: 'Anxiolysis subtype', de: 'Anxiolyse-Subtyp' },
      { en: 'Knock-in mouse evidence', de: 'Knock-in-Maus-Belege' },
    ],
  },

  'gaba-a-bzd-site': {
    id: 'gaba-a-bzd-site',
    category: 'receptor',
    name: { en: 'GABA-A BZD allosteric site', de: 'GABA-A-BZD-Allostere-Stelle' },
    shortDesc: {
      en: 'Allosteric pocket between α and γ subunits.',
      de: 'Allosterische Tasche zwischen α- und γ-Untereinheit.',
    },
    longDesc: {
      en: 'The benzodiazepine binding site is an allosteric pocket at the α–γ subunit interface — distinct from the GABA orthosteric site (β–α interface). BZDs (diazepam, lorazepam) act as positive allosteric modulators: they do not open the channel themselves, but increase the frequency of GABA-induced openings. Flumazenil is a competitive BZD-site antagonist used to reverse overdose.',
      de: 'Die Benzodiazepin-Bindungsstelle ist eine allosterische Tasche an der α-γ-Schnittstelle — getrennt von der orthosterischen GABA-Stelle (β-α-Schnittstelle). BZD (Diazepam, Lorazepam) wirken als positive allosterische Modulatoren: sie öffnen den Kanal nicht selbst, sondern erhöhen die Frequenz der GABA-induzierten Öffnungen. Flumazenil ist kompetitiver BZD-Antagonist zur Überdosis-Reversion.',
    },
    function: {
      en: 'Allosteric ↑ of GABA-induced opening frequency',
      de: 'Allosterisches ↑ der GABA-Öffnungsfrequenz',
    },
    facts: [
      { en: 'α–γ interface', de: 'α-γ-Schnittstelle' },
      { en: 'Diazepam binds here', de: 'Diazepam bindet hier' },
      { en: 'Flumazenil reverses BZD', de: 'Flumazenil hebt BZD auf' },
    ],
  },

  'gaba-b': {
    id: 'gaba-b',
    category: 'receptor',
    name: { en: 'GABA-B receptor', de: 'GABA-B-Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled metabotropic GABA receptor; baclofen target.',
      de: 'Gi-gekoppelter metabotroper GABA-Rezeptor; Baclofen-Ziel.',
    },
    longDesc: {
      en: 'Obligate heterodimer of GABA-B1 + GABA-B2 subunits — GABA binds B1, B2 couples to Gi/o. Activation closes pre-synaptic Ca²⁺ channels (reducing transmitter release) and opens post-synaptic GIRK K⁺ channels (slow IPSPs). Baclofen is a GABA-B agonist used for spasticity and refractory hiccups; γ-hydroxybutyrate (GHB) is a weaker agonist.',
      de: 'Obligater Heterodimer aus GABA-B1- und GABA-B2-Untereinheiten — GABA bindet B1, B2 koppelt an Gi/o. Aktivierung schließt präsynaptische Ca²⁺-Kanäle (↓ Transmitterfreisetzung) und öffnet postsynaptische GIRK-K⁺-Kanäle (langsame IPSPs). Baclofen ist GABA-B-Agonist bei Spastik und therapierefraktärem Schluckauf; γ-Hydroxybutyrat (GHB) ist schwächerer Agonist.',
    },
    function: {
      en: 'Slow inhibition; pre + post synaptic',
      de: 'Langsame Hemmung; prä + postsynaptisch',
    },
    facts: [
      { en: 'B1 + B2 heterodimer', de: 'B1 + B2 Heterodimer' },
      { en: 'Baclofen agonist', de: 'Baclofen-Agonist' },
      { en: 'GIRK + Ca²⁺ channel control', de: 'GIRK + Ca²⁺-Kanal-Steuerung' },
    ],
  },

  // ----- Glutamate receptors -----

  'nmda': {
    id: 'nmda',
    category: 'receptor',
    name: { en: 'NMDA receptor (overview)', de: 'NMDA-Rezeptor (Überblick)' },
    shortDesc: {
      en: 'Coincidence-detector cation channel — Mg²⁺-blocked at rest.',
      de: 'Koinzidenz-Detektor-Kationenkanal — bei Ruhe Mg²⁺-blockiert.',
    },
    longDesc: {
      en: 'Heterotetrameric ionotropic glutamate receptor — typically two NR1 + two NR2 subunits. Requires both glutamate (NR2) AND glycine/D-serine co-agonist (NR1) PLUS post-synaptic depolarisation (to expel a Mg²⁺ block). When all three coincide it opens to Na⁺/K⁺/Ca²⁺ — the Ca²⁺ influx triggers LTP. Ketamine and PCP are non-competitive channel blockers; memantine is a low-affinity blocker used in Alzheimer\'s.',
      de: 'Heterotetramerer ionotroper Glutamatrezeptor — typisch zwei NR1 + zwei NR2 Untereinheiten. Benötigt sowohl Glutamat (NR2) als auch den Glycin/D-Serin-Coagonisten (NR1) plus postsynaptische Depolarisation (um einen Mg²⁺-Block zu entfernen). Treffen alle drei zusammen, öffnet er für Na⁺/K⁺/Ca²⁺ — der Ca²⁺-Einstrom löst LTP aus. Ketamin und PCP sind nicht-kompetitive Kanalblocker; Memantin ist niederaffiner Blocker bei Alzheimer.',
    },
    function: {
      en: 'Coincidence detection, Ca²⁺ influx, LTP induction',
      de: 'Koinzidenzdetektion, Ca²⁺-Einstrom, LTP-Induktion',
    },
    facts: [
      { en: 'Heterotetramer 2× NR1 + 2× NR2', de: 'Heterotetramer 2× NR1 + 2× NR2' },
      { en: 'Mg²⁺ block at rest', de: 'Mg²⁺-Block in Ruhe' },
      { en: 'Ketamine open-channel blocker', de: 'Ketamin Open-Channel-Blocker' },
    ],
  },

  'nmda-nr1': {
    id: 'nmda-nr1',
    category: 'subunit',
    name: { en: 'NMDA NR1 subunit', de: 'NMDA-NR1-Untereinheit' },
    shortDesc: {
      en: 'Obligatory subunit; binds glycine/D-serine co-agonist.',
      de: 'Obligate Untereinheit; bindet Glycin/D-Serin-Coagonist.',
    },
    longDesc: {
      en: 'NR1 (GluN1) is the obligatory subunit of every NMDA receptor — present in two copies. It carries the glycine/D-serine binding site, which acts as a mandatory co-agonist (no glycine = no opening, even with glutamate present). D-serine is supplied by astrocytes — a key example of glia-driven synaptic gating. Anti-NR1 autoantibodies cause anti-NMDAR encephalitis.',
      de: 'NR1 (GluN1) ist die obligate Untereinheit jedes NMDA-Rezeptors — in zwei Kopien vorhanden. Sie trägt die Glycin/D-Serin-Bindungsstelle, ein notwendiger Coagonist (ohne Glycin keine Öffnung — auch nicht bei Glutamat-Anwesenheit). D-Serin wird von Astrozyten geliefert — Schlüsselbeispiel für gliale Synapsensteuerung. Anti-NR1-Autoantikörper verursachen die Anti-NMDA-Rezeptor-Enzephalitis.',
    },
    function: {
      en: 'Glycine/D-serine co-agonist site (gating)',
      de: 'Glycin/D-Serin-Coagonisten-Stelle (Gating)',
    },
    facts: [
      { en: 'Obligatory subunit', de: 'Obligate Untereinheit' },
      { en: 'Glycine binding', de: 'Glycin-Bindungsstelle' },
      { en: 'Anti-NR1 encephalitis', de: 'Anti-NR1-Enzephalitis' },
    ],
    uniprotId: 'Q05586',
  },

  'nmda-nr2a': {
    id: 'nmda-nr2a',
    category: 'subunit',
    name: { en: 'NMDA NR2A subunit', de: 'NMDA-NR2A-Untereinheit' },
    shortDesc: {
      en: 'Adult, fast-kinetics regulatory subunit.',
      de: 'Adulte, schnellkinetische Regulator-Untereinheit.',
    },
    longDesc: {
      en: 'NR2A (GluN2A) is one of four NR2 subunits — binds the glutamate agonist itself. Predominates in the adult forebrain. NR2A-containing NMDARs have faster decay kinetics than NR2B and are concentrated at the synapse. Activity-dependent NR2B → NR2A switch during development is a key marker of synapse maturation.',
      de: 'NR2A (GluN2A) ist eine der vier NR2-Untereinheiten — bindet den Glutamat-Agonisten. Überwiegt im adulten Vorderhirn. NR2A-haltige NMDARs haben schnellere Abklingkinetik als NR2B und sind synaptisch konzentriert. Der aktivitätsabhängige NR2B → NR2A-Wechsel während der Entwicklung ist ein Schlüsselmarker der Synapsenreifung.',
    },
    function: {
      en: 'Glutamate binding; fast EPSC',
      de: 'Glutamat-Bindung; schnelle EPSC',
    },
    facts: [
      { en: 'Adult-dominant', de: 'Adult dominant' },
      { en: 'Fast kinetics', de: 'Schnelle Kinetik' },
      { en: 'Synaptic enrichment', de: 'Synaptische Anreicherung' },
    ],
  },

  'nmda-nr2b': {
    id: 'nmda-nr2b',
    category: 'subunit',
    name: { en: 'NMDA NR2B subunit', de: 'NMDA-NR2B-Untereinheit' },
    shortDesc: {
      en: 'Developmental, slow-kinetics; extrasynaptic.',
      de: 'Entwicklungsbedingt, langsam; extrasynaptisch.',
    },
    longDesc: {
      en: 'NR2B (GluN2B) dominates in the developing brain and gives a slow, long-lasting EPSC — important for plasticity windows in early life. In the adult it is enriched at extrasynaptic sites, where chronic activation has been linked to excitotoxicity. NR2B-selective antagonists (ifenprodil, traxoprodil) are studied for stroke neuroprotection and depression.',
      de: 'NR2B (GluN2B) dominiert im sich entwickelnden Gehirn und liefert lange, langsame EPSCs — wichtig für frühkindliche Plastizitätsfenster. Im Erwachsenenalter angereichert an extrasynaptischen Stellen — chronische Aktivierung wird mit Exzitotoxizität verknüpft. NR2B-selektive Antagonisten (Ifenprodil, Traxoprodil) werden bei Schlaganfall-Neuroprotektion und Depression erforscht.',
    },
    function: {
      en: 'Slow EPSC, developmental plasticity',
      de: 'Langsame EPSC, Entwicklungsplastizität',
    },
    facts: [
      { en: 'Developmental', de: 'Entwicklungsbedingt' },
      { en: 'Extrasynaptic in adult', de: 'Adult extrasynaptisch' },
      { en: 'Ifenprodil-sensitive', de: 'Ifenprodil-sensitiv' },
    ],
  },

  'ampa-glua1': {
    id: 'ampa-glua1',
    category: 'subunit',
    name: { en: 'AMPA GluA1 subunit', de: 'AMPA-GluA1-Untereinheit' },
    shortDesc: {
      en: 'Key LTP subunit; trafficked into synapse during plasticity.',
      de: 'Schlüssel-LTP-Untereinheit; bei Plastizität in Synapse eingebaut.',
    },
    longDesc: {
      en: 'AMPA receptors are heterotetrameric ionotropic glutamate channels that mediate the bulk of fast excitatory transmission. GluA1 (GluR1) is critical for synaptic plasticity: phosphorylation of its C-terminus (by CaMKII at S831, by PKA at S845) drives insertion of GluA1-containing AMPARs into the post-synaptic density during LTP — the molecular basis of memory formation.',
      de: 'AMPA-Rezeptoren sind heterotetramere ionotrope Glutamatkanäle und tragen den Großteil der schnellen erregenden Übertragung. GluA1 (GluR1) ist entscheidend für die synaptische Plastizität: Die Phosphorylierung des C-Terminus (CaMKII an S831, PKA an S845) treibt den Einbau GluA1-haltiger AMPARs in die postsynaptische Dichte während LTP — molekulare Grundlage der Gedächtnisbildung.',
    },
    function: {
      en: 'Fast Na⁺ EPSC; LTP-driven trafficking',
      de: 'Schnelle Na⁺-EPSC; LTP-getriebener Einbau',
    },
    facts: [
      { en: 'CaMKII phospho at S831', de: 'CaMKII-Phospho an S831' },
      { en: 'Inserted during LTP', de: 'Einbau bei LTP' },
      { en: 'Heterotetramer with GluA2', de: 'Heterotetramer mit GluA2' },
    ],
    uniprotId: 'P42261',
  },

  'ampa-glua2': {
    id: 'ampa-glua2',
    category: 'subunit',
    name: { en: 'AMPA GluA2 subunit', de: 'AMPA-GluA2-Untereinheit' },
    shortDesc: {
      en: 'Q/R RNA editing makes AMPA Ca²⁺-impermeable.',
      de: 'Q/R-RNA-Editierung macht AMPA Ca²⁺-impermeabel.',
    },
    longDesc: {
      en: 'GluA2 (GluR2) carries a uniquely critical RNA-editing site: a glutamine (Q) codon in the genomic sequence is edited to arginine (R) in the channel pore by the ADAR2 enzyme. The resulting positive charge in the pore strongly excludes Ca²⁺. AMPARs containing edited GluA2 are therefore Ca²⁺-impermeable, while GluA2-lacking AMPARs (e.g. on some interneurons) are Ca²⁺-permeable. Loss of editing is implicated in ALS.',
      de: 'GluA2 (GluR2) trägt eine einzigartig kritische RNA-Editierstelle: ein genomisches Glutamin-Codon (Q) wird durch das ADAR2-Enzym in der Kanalpore zu Arginin (R) editiert. Die positive Ladung in der Pore schließt Ca²⁺ stark aus. AMPARs mit editiertem GluA2 sind daher Ca²⁺-impermeabel, GluA2-freie AMPARs (z. B. auf manchen Interneuronen) sind Ca²⁺-permeabel. Verlust der Editierung wird mit ALS in Verbindung gebracht.',
    },
    function: {
      en: 'Determines Ca²⁺ permeability of AMPAR',
      de: 'Bestimmt Ca²⁺-Permeabilität des AMPAR',
    },
    facts: [
      { en: 'Q→R RNA editing', de: 'Q→R-RNA-Editierung' },
      { en: 'Edited GluA2 = Ca²⁺-impermeable', de: 'Editiertes GluA2 = Ca²⁺-impermeabel' },
      { en: 'Loss-of-editing in ALS', de: 'Editierverlust bei ALS' },
    ],
  },

  'kainate-glu-r5': {
    id: 'kainate-glu-r5',
    category: 'receptor',
    name: { en: 'Kainate receptor (GluK1/2)', de: 'Kainat-Rezeptor (GluK1/2)' },
    shortDesc: {
      en: 'Ionotropic Glu receptor — modulates release pre-synaptically.',
      de: 'Ionotroper Glu-Rezeptor — moduliert Ausschüttung präsynaptisch.',
    },
    longDesc: {
      en: 'The third class of ionotropic glutamate receptors — heterotetramers of GluK1–5 subunits. Smaller and slower than AMPA, often pre-synaptic where they regulate transmitter release. Strongly expressed in mossy fibre–CA3 synapses of the hippocampus. Domoic acid (a kainate-like toxin from algae) caused the famous Prince Edward Island shellfish poisoning of 1987 (amnesic shellfish poisoning).',
      de: 'Die dritte Klasse ionotroper Glutamatrezeptoren — Heterotetramere aus GluK1–5-Untereinheiten. Kleiner und langsamer als AMPA, häufig präsynaptisch — regulieren die Transmitterfreisetzung. Stark in Moosfaser-CA3-Synapsen des Hippocampus exprimiert. Domoinsäure (ein kainatähnliches Algentoxin) verursachte die berühmte amnestische Muschelvergiftung von 1987 auf Prince Edward Island.',
    },
    function: {
      en: 'Pre/post-synaptic glutamate signalling',
      de: 'Prä-/postsynaptische Glutamat-Signalisierung',
    },
    facts: [
      { en: 'GluK1–5 subunits', de: 'GluK1–5-Untereinheiten' },
      { en: 'Mossy fibre–CA3 enrichment', de: 'Moosfaser-CA3-Anreicherung' },
      { en: 'Domoic acid toxin', de: 'Domoinsäure-Toxin' },
    ],
  },

  'mglur1': {
    id: 'mglur1',
    category: 'receptor',
    name: { en: 'mGluR1', de: 'mGluR1' },
    shortDesc: {
      en: 'Group I metabotropic — Gq-coupled, post-synaptic.',
      de: 'Gruppe-I-metabotrop — Gq-gekoppelt, postsynaptisch.',
    },
    longDesc: {
      en: 'Group I metabotropic glutamate receptor — Gq-coupled → PLC → IP₃/DAG → ↑ Ca²⁺ and PKC. Post-synaptic, perisynaptic, especially abundant on cerebellar Purkinje neurons where it is essential for cerebellar LTD and motor learning. Also implicated in fragile X syndrome (mGluR theory of fragile X).',
      de: 'Gruppe-I-metabotroper Glutamatrezeptor — Gq-gekoppelt → PLC → IP₃/DAG → ↑ Ca²⁺ und PKC. Postsynaptisch, perisynaptisch, besonders zahlreich auf Purkinjezellen des Kleinhirns — essenziell für zerebelläre LTD und motorisches Lernen. Beteiligt am Fragilen-X-Syndrom (mGluR-Theorie).',
    },
    function: {
      en: 'Excitatory modulation, cerebellar LTD',
      de: 'Erregende Modulation, zerebelläre LTD',
    },
    facts: [
      { en: 'Group I, Gq', de: 'Gruppe I, Gq' },
      { en: 'Cerebellar Purkinje cells', de: 'Kleinhirn-Purkinjezellen' },
      { en: 'Fragile X link', de: 'Fragile-X-Bezug' },
    ],
  },

  'mglur2': {
    id: 'mglur2',
    category: 'receptor',
    name: { en: 'mGluR2', de: 'mGluR2' },
    shortDesc: {
      en: 'Group II metabotropic — Gi-coupled pre-synaptic autoreceptor.',
      de: 'Gruppe-II-metabotrop — Gi-gekoppelter präsynaptischer Autorezeptor.',
    },
    longDesc: {
      en: 'Group II mGluR — Gi/o-coupled → ↓ cAMP. Located pre-synaptically on glutamatergic terminals where it acts as autoreceptor: high glutamate spillover activates mGluR2 → ↓ further glutamate release. Selective mGluR2/3 agonists were studied in schizophrenia and anxiety, with mixed results.',
      de: 'Gruppe-II-mGluR — Gi/o-gekoppelt → ↓ cAMP. Präsynaptisch an glutamatergen Endigungen — wirkt als Autorezeptor: hoher Glutamat-Überlauf aktiviert mGluR2 → ↓ weitere Glutamat-Freisetzung. Selektive mGluR2/3-Agonisten wurden bei Schizophrenie und Angst geprüft — mit gemischten Ergebnissen.',
    },
    function: {
      en: 'Pre-synaptic ↓ glutamate release',
      de: 'Präsynaptisch ↓ Glutamat-Freisetzung',
    },
    facts: [
      { en: 'Group II, Gi', de: 'Gruppe II, Gi' },
      { en: 'Pre-synaptic autoreceptor', de: 'Präsynaptischer Autorezeptor' },
      { en: 'Schizophrenia trials mixed', de: 'Schizophrenie-Studien gemischt' },
    ],
  },

  'mglur5': {
    id: 'mglur5',
    category: 'receptor',
    name: { en: 'mGluR5', de: 'mGluR5' },
    shortDesc: {
      en: 'Group I metabotropic — Gq, post-synaptic; fragile X target.',
      de: 'Gruppe-I-metabotrop — Gq, postsynaptisch; Fragile-X-Ziel.',
    },
    longDesc: {
      en: 'Group I, Gq-coupled — like mGluR1. Highly expressed throughout the forebrain on post-synaptic densities. Couples physically and functionally to NMDA receptors via the Homer/Shank scaffold. Negative allosteric modulators (mavoglurant, basimglurant) were trialled for fragile X syndrome and tested in addiction and L-DOPA-induced dyskinesia.',
      de: 'Gruppe I, Gq-gekoppelt — wie mGluR1. Stark im Vorderhirn an postsynaptischen Dichten exprimiert. Gekoppelt physisch und funktionell an NMDA-Rezeptoren über das Homer/Shank-Gerüst. Negative allosterische Modulatoren (Mavoglurant, Basimglurant) wurden bei Fragilem X erprobt und bei Sucht und L-DOPA-Dyskinesie getestet.',
    },
    function: {
      en: 'Excitatory modulation, NMDA partner',
      de: 'Erregende Modulation, NMDA-Partner',
    },
    facts: [
      { en: 'Group I, Gq', de: 'Gruppe I, Gq' },
      { en: 'Couples to NMDA via Homer', de: 'Über Homer an NMDA gekoppelt' },
      { en: 'Fragile X target', de: 'Fragile-X-Ziel' },
    ],
  },

  'mglur4': {
    id: 'mglur4',
    category: 'receptor',
    name: { en: 'mGluR4', de: 'mGluR4' },
    shortDesc: {
      en: 'Group III metabotropic — Gi-coupled.',
      de: 'Gruppe-III-metabotrop — Gi-gekoppelt.',
    },
    longDesc: {
      en: 'Group III mGluR (mGluR4/6/7/8) — Gi/o-coupled, mostly pre-synaptic. mGluR4 is enriched in the basal ganglia, particularly on cortico-striatal terminals and at the striato-pallidal synapse. mGluR4 positive allosteric modulators are studied as non-dopaminergic anti-Parkinson agents — they restore basal ganglia balance without typical dyskinesias.',
      de: 'Gruppe-III-mGluR (mGluR4/6/7/8) — Gi/o-gekoppelt, überwiegend präsynaptisch. mGluR4 ist in den Basalganglien angereichert, v. a. an kortikostriatalen Endigungen und an der striatopallidalen Synapse. mGluR4 positive allosterische Modulatoren werden als nicht-dopaminerge Antiparkinson-Substanzen erforscht — Wiederherstellung des Basalganglien-Gleichgewichts ohne typische Dyskinesien.',
    },
    function: {
      en: 'Pre-synaptic Gi modulation in basal ganglia',
      de: 'Präsynaptische Gi-Modulation in Basalganglien',
    },
    facts: [
      { en: 'Group III, Gi', de: 'Gruppe III, Gi' },
      { en: 'Basal ganglia enrichment', de: 'Basalganglien-Anreicherung' },
      { en: 'Anti-Parkinson research target', de: 'Antiparkinson-Forschungsziel' },
    ],
  },

  // ----- Glycine receptor -----

  'glyr': {
    id: 'glyr',
    category: 'receptor',
    name: { en: 'Glycine receptor (GlyR)', de: 'Glycin-Rezeptor (GlyR)' },
    shortDesc: {
      en: 'Pentameric Cl⁻ channel — strychnine target.',
      de: 'Pentamerer Cl⁻-Kanal — Strychnin-Ziel.',
    },
    longDesc: {
      en: 'Pentameric Cys-loop ligand-gated chloride channel — typical stoichiometry 3α + 2β. Glycine binding opens the pore → Cl⁻ influx → hyperpolarisation. Concentrated in the spinal cord and brainstem where it provides fast inhibition of motoneurons. Strychnine is a competitive antagonist — its blockade causes lethal convulsions from disinhibited motor output. Mutations cause hyperekplexia (startle disease).',
      de: 'Pentamerer Cys-loop-ligandengesteuerter Chloridkanal — Stöchiometrie typisch 3α + 2β. Glycin-Bindung öffnet die Pore → Cl⁻-Einstrom → Hyperpolarisation. Konzentriert in Rückenmark und Hirnstamm — schnelle Hemmung der Motoneurone. Strychnin ist kompetitiver Antagonist — die Blockade führt zu tödlichen Krämpfen durch enthemmten Motorik-Output. Mutationen verursachen Hyperekplexie (Startle-Krankheit).',
    },
    function: {
      en: 'Fast inhibitory Cl⁻ channel; spinal motor control',
      de: 'Schneller hemmender Cl⁻-Kanal; spinale Motorkontrolle',
    },
    facts: [
      { en: 'Stoichiometry 3α + 2β', de: 'Stöchiometrie 3α + 2β' },
      { en: 'Strychnine antagonist', de: 'Strychnin-Antagonist' },
      { en: 'Mutations → hyperekplexia', de: 'Mutationen → Hyperekplexie' },
    ],
  },

  // ----- Histamine receptors -----

  'h1': {
    id: 'h1',
    category: 'receptor',
    name: { en: 'H₁ histamine receptor', de: 'H₁-Histamin-Rezeptor' },
    shortDesc: {
      en: 'Gq-coupled — allergy, sleep regulation.',
      de: 'Gq-gekoppelt — Allergie, Schlafregulation.',
    },
    longDesc: {
      en: 'Gq-coupled → PLC → IP₃/DAG. Mediates classical allergic reactions: vasodilation, increased vascular permeability, smooth muscle contraction. In the brain it promotes wakefulness — first-generation H₁ antagonists (diphenhydramine, hydroxyzine) cross the BBB → drowsiness. Second-generation antihistamines (loratadine, cetirizine) are non-sedating because they don\'t cross.',
      de: 'Gq-gekoppelt → PLC → IP₃/DAG. Vermittelt klassische Allergiereaktionen: Vasodilatation, erhöhte Gefäßpermeabilität, Glattmuskelkontraktion. Im Gehirn fördert er Wachheit — Erstgenerations-H₁-Antagonisten (Diphenhydramin, Hydroxyzin) überwinden die BHS → Müdigkeit. Zweitgenerations-Antihistaminika (Loratadin, Cetirizin) sind nicht sedierend (passieren nicht).',
    },
    function: {
      en: 'Allergic response, wakefulness',
      de: 'Allergische Reaktion, Wachheit',
    },
    facts: [
      { en: 'Gq-coupled', de: 'Gq-gekoppelt' },
      { en: '1st-gen antihistamines sedate', de: '1.-Gen.-Antihistaminika sedieren' },
      { en: 'Loratadine non-sedating', de: 'Loratadin nicht sedierend' },
    ],
  },

  'h2': {
    id: 'h2',
    category: 'receptor',
    name: { en: 'H₂ histamine receptor', de: 'H₂-Histamin-Rezeptor' },
    shortDesc: {
      en: 'Gs-coupled — gastric acid secretion.',
      de: 'Gs-gekoppelt — Magensäuresekretion.',
    },
    longDesc: {
      en: 'Gs-coupled → ↑ cAMP. Expressed on gastric parietal cells, where histamine release from local enterochromaffin-like (ECL) cells is the major positive driver of HCl secretion. H₂ antagonists (cimetidine, ranitidine, famotidine) were the first effective treatment for peptic ulcer disease and gastroesophageal reflux — now mostly replaced by proton pump inhibitors.',
      de: 'Gs-gekoppelt → ↑ cAMP. Auf parietalen Magenzellen exprimiert — die Histamin-Freisetzung aus lokalen enterochromaffinähnlichen (ECL) Zellen ist der wichtigste Treiber der HCl-Sekretion. H₂-Antagonisten (Cimetidin, Ranitidin, Famotidin) waren die erste effektive Therapie bei Ulkus und Reflux — heute meist durch Protonenpumpenhemmer ersetzt.',
    },
    function: {
      en: 'Gastric acid secretion',
      de: 'Magensäuresekretion',
    },
    facts: [
      { en: 'Gs-coupled', de: 'Gs-gekoppelt' },
      { en: 'Famotidine antagonist', de: 'Famotidin-Antagonist' },
      { en: 'On parietal cells', de: 'Auf Parietalzellen' },
    ],
  },

  'h3': {
    id: 'h3',
    category: 'receptor',
    name: { en: 'H₃ histamine receptor', de: 'H₃-Histamin-Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled — pre-synaptic autoreceptor; arousal control.',
      de: 'Gi-gekoppelt — präsynaptischer Autorezeptor; Wachheit-Kontrolle.',
    },
    longDesc: {
      en: 'Gi-coupled, almost exclusively pre-synaptic on histaminergic and other neuronal terminals — autoreceptor / heteroreceptor that ↓ neurotransmitter release. Inverse agonists / antagonists (pitolisant) ↑ histamine release in the brain and are used to treat narcolepsy. Constitutively active.',
      de: 'Gi-gekoppelt, fast ausschließlich präsynaptisch auf histaminergen und anderen neuronalen Endigungen — Auto-/Heterorezeptor, ↓ Transmitterfreisetzung. Inverse Agonisten/Antagonisten (Pitolisant) ↑ Histamin-Freisetzung im Gehirn — Therapie der Narkolepsie. Konstitutiv aktiv.',
    },
    function: {
      en: 'Pre-synaptic ↓ histamine release',
      de: 'Präsynaptisch ↓ Histamin-Freisetzung',
    },
    facts: [
      { en: 'Pre-synaptic autoreceptor', de: 'Präsynaptischer Autorezeptor' },
      { en: 'Pitolisant for narcolepsy', de: 'Pitolisant bei Narkolepsie' },
      { en: 'Constitutively active', de: 'Konstitutiv aktiv' },
    ],
  },

  'h4': {
    id: 'h4',
    category: 'receptor',
    name: { en: 'H₄ histamine receptor', de: 'H₄-Histamin-Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled — immune cells, chemotaxis.',
      de: 'Gi-gekoppelt — Immunzellen, Chemotaxis.',
    },
    longDesc: {
      en: 'Most recently identified histamine receptor (2000). Gi-coupled, expressed mainly on haematopoietic cells (eosinophils, mast cells, dendritic cells, T cells). Mediates chemotaxis and cytokine release in allergic inflammation. H₄ antagonists are being investigated for atopic dermatitis, asthma and pruritus. Limited CNS expression.',
      de: 'Zuletzt identifizierter Histaminrezeptor (2000). Gi-gekoppelt, vor allem auf hämatopoetischen Zellen (Eosinophile, Mastzellen, dendritische Zellen, T-Zellen). Vermittelt Chemotaxis und Zytokinfreisetzung bei allergischer Entzündung. H₄-Antagonisten werden bei atopischer Dermatitis, Asthma und Pruritus erforscht. Geringe ZNS-Expression.',
    },
    function: {
      en: 'Immune cell chemotaxis, cytokine release',
      de: 'Immunzell-Chemotaxis, Zytokinfreisetzung',
    },
    facts: [
      { en: 'On immune cells', de: 'Auf Immunzellen' },
      { en: 'Gi-coupled', de: 'Gi-gekoppelt' },
      { en: 'Allergic inflammation target', de: 'Ziel bei Allergie-Entzündung' },
    ],
  },

  // ----- Cannabinoid receptors -----

  'cb1': {
    id: 'cb1',
    category: 'receptor',
    name: { en: 'CB1 receptor', de: 'CB1-Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled — most abundant GPCR in CNS; THC target.',
      de: 'Gi-gekoppelt — häufigster GPCR im ZNS; THC-Ziel.',
    },
    longDesc: {
      en: 'The most abundant G-protein-coupled receptor in the mammalian CNS. Gi/o-coupled — closes pre-synaptic Ca²⁺ channels, opens GIRK K⁺ channels → ↓ neurotransmitter release. Located on pre-synaptic terminals where it mediates retrograde inhibition by 2-AG and anandamide. Δ⁹-THC is a partial CB1 agonist responsible for cannabis psychoactivity. CB1 antagonist rimonabant was withdrawn for psychiatric side effects.',
      de: 'Häufigster G-Protein-gekoppelter Rezeptor im ZNS der Säuger. Gi/o-gekoppelt — schließt präsynaptische Ca²⁺-Kanäle, öffnet GIRK-K⁺-Kanäle → ↓ Transmitterfreisetzung. Auf präsynaptischen Endigungen lokalisiert — vermittelt retrograde Hemmung durch 2-AG und Anandamid. Δ⁹-THC ist Partialagonist und verantwortlich für die psychoaktive Wirkung von Cannabis. CB1-Antagonist Rimonabant wurde wegen psychiatrischer Nebenwirkungen vom Markt genommen.',
    },
    function: {
      en: 'Pre-synaptic ↓ transmitter release; retrograde signal',
      de: 'Präsynaptisch ↓ Transmitterfreisetzung; retrogrades Signal',
    },
    facts: [
      { en: 'Most abundant CNS GPCR', de: 'Häufigster ZNS-GPCR' },
      { en: 'Δ⁹-THC partial agonist', de: 'Δ⁹-THC Partialagonist' },
      { en: 'Rimonabant withdrawn', de: 'Rimonabant zurückgezogen' },
    ],
    uniprotId: 'P21554',
  },

  'cb2': {
    id: 'cb2',
    category: 'receptor',
    name: { en: 'CB2 receptor', de: 'CB2-Rezeptor' },
    shortDesc: {
      en: 'Gi-coupled — immune system, microglia.',
      de: 'Gi-gekoppelt — Immunsystem, Mikroglia.',
    },
    longDesc: {
      en: 'Gi/o-coupled — predominantly on immune cells (B cells, macrophages, microglia). Activation modulates cytokine release and limits inflammation. Low constitutive expression in most CNS neurons but upregulated in microglia in neuroinflammatory states. CB2-selective agonists are being developed as anti-inflammatory and analgesic agents without the psychoactive side effects of CB1 activation.',
      de: 'Gi/o-gekoppelt — überwiegend auf Immunzellen (B-Zellen, Makrophagen, Mikroglia). Aktivierung moduliert Zytokin-Freisetzung und dämpft Entzündung. Niedrige konstitutive Expression in den meisten ZNS-Neuronen, aber Hochregulation in Mikroglia bei Neuroinflammation. CB2-selektive Agonisten werden als entzündungshemmende und analgetische Mittel ohne psychoaktive CB1-Nebenwirkungen entwickelt.',
    },
    function: {
      en: 'Immunomodulation, anti-inflammatory',
      de: 'Immunmodulation, antiinflammatorisch',
    },
    facts: [
      { en: 'Immune cell expression', de: 'Auf Immunzellen' },
      { en: 'Microglia upregulation', de: 'Mikroglia-Hochregulation' },
      { en: 'Non-psychoactive target', de: 'Nicht-psychoaktives Ziel' },
    ],
  },

  // ----- Opioid receptors -----

  'mu-opioid': {
    id: 'mu-opioid',
    category: 'receptor',
    name: { en: 'μ-opioid receptor (MOR)', de: 'μ-Opioid-Rezeptor (MOR)' },
    shortDesc: {
      en: 'Gi-coupled — analgesia + respiratory depression; morphine target.',
      de: 'Gi-gekoppelt — Analgesie + Atemdepression; Morphin-Ziel.',
    },
    longDesc: {
      en: 'Gi/o-coupled — closes pre-synaptic Ca²⁺ channels, opens GIRK K⁺ channels, ↓ cAMP. Endogenous ligands: β-endorphin, endomorphins. Activation in the periaqueductal grey, dorsal horn and other pain pathways produces analgesia. Activation in the brainstem (pre-Bötzinger complex) causes respiratory depression — the leading cause of opioid overdose death. Naloxone is a high-affinity competitive antagonist used for overdose reversal.',
      de: 'Gi/o-gekoppelt — schließt präsynaptische Ca²⁺-Kanäle, öffnet GIRK-K⁺-Kanäle, ↓ cAMP. Endogene Liganden: β-Endorphin, Endomorphine. Aktivierung im periaquäduktalen Grau, Hinterhorn und anderen Schmerzbahnen erzeugt Analgesie. Aktivierung im Hirnstamm (prä-Bötzinger-Komplex) verursacht Atemdepression — Haupttodesursache bei Überdosierung. Naloxon ist hochaffiner kompetitiver Antagonist zur Überdosis-Reversion.',
    },
    function: {
      en: 'Analgesia, euphoria; respiratory depression',
      de: 'Analgesie, Euphorie; Atemdepression',
    },
    facts: [
      { en: 'Morphine, fentanyl agonists', de: 'Morphin, Fentanyl Agonisten' },
      { en: 'Naloxone reverses overdose', de: 'Naloxon hebt Überdosis auf' },
      { en: 'Pre-Bötzinger respiratory effect', de: 'Prä-Bötzinger-Atemeffekt' },
    ],
    uniprotId: 'P35372',
  },

  'delta-opioid': {
    id: 'delta-opioid',
    category: 'receptor',
    name: { en: 'δ-opioid receptor (DOR)', de: 'δ-Opioid-Rezeptor (DOR)' },
    shortDesc: {
      en: 'Gi-coupled — analgesia + mood; less respiratory depression.',
      de: 'Gi-gekoppelt — Analgesie + Stimmung; weniger Atemdepression.',
    },
    longDesc: {
      en: 'Gi/o-coupled — same downstream effects as μ-opioid (close Ca²⁺, open GIRK, ↓ cAMP). Endogenous ligand: enkephalins. Causes analgesia and antidepressant-like effects in animal models, with less respiratory depression and dependence than μ. δ-selective agonists are an active area of research, but high doses can cause seizures.',
      de: 'Gi/o-gekoppelt — gleiche nachgeschaltete Effekte wie μ-Opioid (schließt Ca²⁺, öffnet GIRK, ↓ cAMP). Endogene Liganden: Enkephaline. Bewirkt Analgesie und antidepressivumartige Effekte im Tiermodell, mit weniger Atemdepression und Abhängigkeit als μ. δ-selektive Agonisten sind ein aktives Forschungsfeld, hohe Dosen können jedoch Krampfanfälle auslösen.',
    },
    function: {
      en: 'Analgesia, antidepressant-like effects',
      de: 'Analgesie, antidepressivumartige Effekte',
    },
    facts: [
      { en: 'Enkephalins endogenous ligands', de: 'Enkephaline endogene Liganden' },
      { en: 'Less respiratory depression', de: 'Weniger Atemdepression' },
      { en: 'Pro-convulsant at high dose', de: 'Pro-konvulsiv in hohen Dosen' },
    ],
  },

  'kappa-opioid': {
    id: 'kappa-opioid',
    category: 'receptor',
    name: { en: 'κ-opioid receptor (KOR)', de: 'κ-Opioid-Rezeptor (KOR)' },
    shortDesc: {
      en: 'Gi-coupled — analgesia + dysphoria + diuresis.',
      de: 'Gi-gekoppelt — Analgesie + Dysphorie + Diurese.',
    },
    longDesc: {
      en: 'Gi/o-coupled — same canonical opioid signalling. Endogenous ligand: dynorphin. Activation gives analgesia but also dysphoria and hallucinations — the opposite affective valence to μ-receptor activation. Salvinorin A from the plant Salvia divinorum is a potent KOR agonist responsible for its dissociative psychoactivity. Peripheral KOR agonists are studied for itch and pain without the abuse potential of μ-agonists.',
      de: 'Gi/o-gekoppelt — gleiche kanonische Opioid-Signalisierung. Endogener Ligand: Dynorphin. Aktivierung bewirkt Analgesie, aber auch Dysphorie und Halluzinationen — die gegensätzliche affektive Valenz zur μ-Aktivierung. Salvinorin A aus Salvia divinorum ist ein potenter KOR-Agonist, verantwortlich für die dissoziative Psychoaktivität. Periphere KOR-Agonisten werden bei Pruritus und Schmerz erforscht — ohne das Suchtpotenzial der μ-Agonisten.',
    },
    function: {
      en: 'Analgesia, dysphoria, diuresis',
      de: 'Analgesie, Dysphorie, Diurese',
    },
    facts: [
      { en: 'Dynorphin endogenous ligand', de: 'Dynorphin endogener Ligand' },
      { en: 'Salvinorin A potent agonist', de: 'Salvinorin A potenter Agonist' },
      { en: 'Dysphoria, not euphoria', de: 'Dysphorie, nicht Euphorie' },
    ],
  },

  // ----- Other -----

  'trpv1': {
    id: 'trpv1',
    category: 'receptor',
    name: { en: 'TRPV1 (capsaicin/heat sensor)', de: 'TRPV1 (Capsaicin-/Hitzesensor)' },
    shortDesc: {
      en: 'Ionotropic — heat (>43 °C), capsaicin, low pH.',
      de: 'Ionotrop — Hitze (>43 °C), Capsaicin, niedriger pH.',
    },
    longDesc: {
      en: 'Tetrameric non-selective cation channel of the TRP family — particularly Ca²⁺-permeable. Gated polymodally by noxious heat (>43 °C), low pH, capsaicin (the burning compound in chilli peppers) and lipid metabolites. Sits on peripheral C-fibre nociceptors → key transducer of pain and inflammatory hyperalgesia. Topical capsaicin first activates and then desensitises TRPV1 — clinical use in neuropathic pain.',
      de: 'Tetramerer nichtselektiver Kationenkanal aus der TRP-Familie — besonders Ca²⁺-permeabel. Polymodal aktiviert durch noxische Hitze (>43 °C), niedrigen pH, Capsaicin (Schärfestoff von Chili) und Lipidmetabolite. Auf peripheren C-Faser-Nozizeptoren → Schlüsseltransduktor für Schmerz und Entzündungshyperalgesie. Topisches Capsaicin aktiviert und desensibilisiert TRPV1 — klinisch bei neuropathischen Schmerzen.',
    },
    function: {
      en: 'Heat/capsaicin transduction → pain',
      de: 'Hitze-/Capsaicin-Transduktion → Schmerz',
    },
    facts: [
      { en: 'Capsaicin sensor', de: 'Capsaicin-Sensor' },
      { en: 'Heat threshold ~43 °C', de: 'Hitzeschwelle ~43 °C' },
      { en: 'Topical desensitisation in pain', de: 'Topische Desensibilisierung bei Schmerz' },
    ],
  },

  'p2x': {
    id: 'p2x',
    category: 'receptor',
    name: { en: 'P2X receptor (ATP-gated)', de: 'P2X-Rezeptor (ATP-gesteuert)' },
    shortDesc: {
      en: 'Ionotropic ATP receptor — fast purinergic signalling.',
      de: 'Ionotroper ATP-Rezeptor — schnelle purinerge Signalisierung.',
    },
    longDesc: {
      en: 'Trimeric ligand-gated cation channels (subtypes P2X1–P2X7) — gated by extracellular ATP. Permeable to Na⁺, K⁺ and Ca²⁺. Important in pain (P2X3 on sensory nerves), autonomic transmission (P2X1 in vas deferens, bladder), and immune-cell activation / inflammasome assembly (P2X7). P2X3 antagonists (gefapixant) are clinically tested for chronic cough.',
      de: 'Trimere ligandengesteuerte Kationenkanäle (Subtypen P2X1–P2X7) — durch extrazelluläres ATP aktiviert. Permeabel für Na⁺, K⁺ und Ca²⁺. Wichtig bei Schmerz (P2X3 auf sensorischen Nerven), autonomer Übertragung (P2X1 in Vas deferens, Blase) und Immunzellaktivierung/Inflammasom (P2X7). P2X3-Antagonisten (Gefapixant) werden bei chronischem Husten klinisch geprüft.',
    },
    function: {
      en: 'Fast ATP-gated cation channel',
      de: 'Schneller ATP-gesteuerter Kationenkanal',
    },
    facts: [
      { en: 'Trimeric channel', de: 'Trimerer Kanal' },
      { en: 'P2X3 in chronic cough', de: 'P2X3 bei chronischem Husten' },
      { en: 'P2X7 in inflammasome', de: 'P2X7 im Inflammasom' },
    ],
  },
};
