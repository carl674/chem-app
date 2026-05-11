import type { InspectableRegistry } from '../../types/pathway';

/**
 * Inspectables for neurological & psychiatric diseases, brain regions and
 * neuron-structural elements. Bilingual (EN + DE).
 */
export const NEURO_INSPECTABLES_DISEASES_ANATOMY: InspectableRegistry = {
  // ============================================================
  // ============== Diseases (category: 'disease') ==============
  // ============================================================
  'parkinsons': {
    id: 'parkinsons',
    category: 'disease',
    name: { en: "Parkinson's Disease", de: 'Mb. Parkinson' },
    shortDesc: {
      en: 'Progressive loss of dopaminergic neurons in the SNc → motor symptoms.',
      de: 'Progrediente Degeneration dopaminerger Neurone der Substantia nigra → motorische Symptome.',
    },
    longDesc: {
      en: 'Parkinson\'s disease is a neurodegenerative disorder defined by the loss of dopaminergic neurons in the substantia nigra pars compacta (SNc), which depletes dopamine in the striatum. The resulting striatal DA deficit causes the cardinal motor triad: bradykinesia, rigidity and resting tremor. Pathological hallmark are α-synuclein-rich Lewy bodies. Standard therapy is L-DOPA + DDC inhibitor; later add MAO-B / COMT inhibitors and dopamine agonists.',
      de: 'Mb. Parkinson ist eine neurodegenerative Erkrankung mit Verlust dopaminerger Neurone in der Substantia nigra pars compacta (SNc); dadurch sinkt das Dopamin im Striatum. Der striatale DA-Mangel verursacht die Kardinaltrias: Bradykinese, Rigor und Ruhetremor. Pathologisches Kennzeichen sind α-Synuclein-haltige Lewy-Körperchen. Therapiestandard ist L-DOPA + DDC-Hemmer; spaeter MAO-B-/COMT-Hemmer und Dopamin-Agonisten.',
    },
    function: {
      en: 'Striatal DA depletion → motor symptoms',
      de: 'Striatale DA-Verarmung → motorische Symptome',
    },
    facts: [
      { en: 'Symptoms appear after ~70% SNc DA neuron loss', de: 'Symptome ab ~70% SNc-Neuronenverlust' },
      { en: 'α-synuclein Lewy bodies are pathognomonic', de: 'α-Synuclein-Lewy-Körperchen sind pathognomonisch' },
      { en: 'L-DOPA remains the most effective therapy', de: 'L-DOPA ist nach wie vor wirksamste Therapie' },
    ],
  },

  'alzheimers': {
    id: 'alzheimers',
    category: 'disease',
    name: { en: "Alzheimer's Disease", de: 'Mb. Alzheimer' },
    shortDesc: {
      en: 'Cortical dementia with Aβ plaques, tau tangles and cholinergic NBM loss.',
      de: 'Kortikale Demenz mit Aβ-Plaques, Tau-Fibrillen und Verlust cholinerger NBM-Neurone.',
    },
    longDesc: {
      en: 'Alzheimer\'s disease is the most common cause of dementia. Pathology combines extracellular β-amyloid (Aβ) plaques, intraneuronal hyperphosphorylated tau tangles, and degeneration of cholinergic projection neurons of the nucleus basalis Meynert. Glutamatergic excitotoxicity contributes to neuronal loss. Symptomatic treatment relies on AChE inhibitors (donepezil, rivastigmine, galantamine) and the NMDA antagonist memantine; new disease-modifying anti-Aβ antibodies (lecanemab, donanemab) target plaque clearance.',
      de: 'Mb. Alzheimer ist die haeufigste Demenzursache. Die Pathologie kombiniert extrazellulaere β-Amyloid-Plaques, intraneuronale hyperphosphorylierte Tau-Fibrillen und Degeneration der cholinergen Projektionsneurone des Nucleus basalis Meynert. Glutamaterge Exzitotoxizitaet traegt zum Neuronenverlust bei. Symptomatische Therapie: AChE-Hemmer (Donepezil, Rivastigmin, Galantamin) und der NMDA-Antagonist Memantin; neue krankheitsmodifizierende Anti-Aβ-Antikoerper (Lecanemab, Donanemab) zielen auf Plaque-Clearance.',
    },
    function: {
      en: 'Cortical cholinergic + glutamatergic dysregulation',
      de: 'Kortikale cholinerge + glutamaterge Dysregulation',
    },
    facts: [
      { en: 'Aβ from APP processing by β- and γ-secretase', de: 'Aβ entsteht aus APP via β- und γ-Sekretase' },
      { en: 'Tau hyperphosphorylation forms NFT', de: 'Tau-Hyperphosphorylierung bildet NFT' },
      { en: 'NBM cholinergic neurons degenerate early', de: 'NBM-Cholinerge degenerieren frueh' },
    ],
  },

  'mdd': {
    id: 'mdd',
    category: 'disease',
    name: { en: 'Major Depressive Disorder', de: 'Depression (MDD)' },
    shortDesc: {
      en: 'Persistent low mood / anhedonia; classic monoamine deficit hypothesis.',
      de: 'Persistierende gedrueckte Stimmung / Anhedonie; klassische Monoamin-Mangel-Hypothese.',
    },
    longDesc: {
      en: 'Major depressive disorder is characterised by persistent low mood, anhedonia, cognitive slowing and somatic symptoms. The classic monoamine hypothesis proposes a deficit of 5-HT, NE and/or DA at the synapse — the rationale for SSRIs, SNRIs and TCAs. Newer models emphasise glutamatergic dysfunction (rapid-acting ketamine, esketamine) and neuro-inflammation. Onset of classic antidepressant action is delayed (2-4 weeks) due to required adaptive receptor changes.',
      de: 'Die Depression ist gekennzeichnet durch persistierende gedrueckte Stimmung, Anhedonie, kognitive Verlangsamung und somatische Symptome. Die klassische Monoamin-Hypothese postuliert einen synaptischen Mangel an 5-HT, NE und/oder DA — Grundlage fuer SSRI, SNRI und TZA. Neuere Modelle betonen glutamaterge Dysfunktion (schnell wirksames Ketamin, Esketamin) und Neuroinflammation. Der Wirkeintritt klassischer Antidepressiva ist verzoegert (2-4 Wochen) wegen noetiger Rezeptoradaptation.',
    },
    function: {
      en: '↓ monoamine signalling, glutamatergic / inflammatory contributions',
      de: '↓ Monoamin-Signaling, glutamaterge / inflammatorische Beitraege',
    },
    facts: [
      { en: 'SSRI: classic first-line therapy', de: 'SSRI: klassische Erstlinientherapie' },
      { en: 'Ketamine: NMDA antagonist, rapid effect', de: 'Ketamin: NMDA-Antagonist, schneller Effekt' },
      { en: 'BDNF/neurogenesis hypothesis is complementary', de: 'BDNF-/Neurogenese-Hypothese ist komplementaer' },
    ],
  },

  'schizophrenia': {
    id: 'schizophrenia',
    category: 'disease',
    name: { en: 'Schizophrenia', de: 'Schizophrenie' },
    shortDesc: {
      en: 'Psychotic disorder; mesolimbic DA ↑ + mesocortical Glu/NMDA ↓.',
      de: 'Psychotische Erkrankung; mesolimbisches DA ↑ + mesokortikales Glu/NMDA ↓.',
    },
    longDesc: {
      en: 'Schizophrenia is a chronic psychotic disorder with positive symptoms (hallucinations, delusions), negative symptoms (avolition, flat affect) and cognitive symptoms. The dopamine hypothesis attributes positive symptoms to mesolimbic D2 hyperactivity, while the glutamate / NMDA hypofunction model explains negative + cognitive symptoms via mesocortical hypoactivity. First-generation antipsychotics block D2; atypicals additionally antagonise 5-HT2A, broadening efficacy and reducing extrapyramidal side effects.',
      de: 'Die Schizophrenie ist eine chronische psychotische Erkrankung mit Positivsymptomen (Halluzinationen, Wahn), Negativsymptomen (Antriebsverlust, Affektverflachung) und kognitiven Symptomen. Die Dopamin-Hypothese erklaert die Positivsymptome durch mesolimbische D2-Ueberaktivitaet, das Glutamat-/NMDA-Hypofunktionsmodell die Negativ- und kognitiven Symptome durch mesokortikale Hypoaktivitaet. Typika blockieren D2; Atypika antagonisieren zusaetzlich 5-HT2A, was Wirksamkeit erhoeht und EPS reduziert.',
    },
    function: {
      en: 'Mesolimbic DA ↑ (positive) + mesocortical NMDA ↓ (negative/cognitive)',
      de: 'Mesolimbisches DA ↑ (positiv) + mesokortikales NMDA ↓ (negativ/kognitiv)',
    },
    facts: [
      { en: 'Typicals: D2 block', de: 'Typika: D2-Blockade' },
      { en: 'Atypicals: D2 + 5-HT2A block', de: 'Atypika: D2- + 5-HT2A-Blockade' },
      { en: 'Ketamine reproduces parts of the symptomatology', de: 'Ketamin imitiert Teile der Symptomatik' },
    ],
  },

  'bipolar': {
    id: 'bipolar',
    category: 'disease',
    name: { en: 'Bipolar Disorder', de: 'Bipolare Stoerung' },
    shortDesc: {
      en: 'Mood disorder with manic and depressive episodes; lithium gold standard.',
      de: 'Affektive Stoerung mit manischen und depressiven Episoden; Lithium als Goldstandard.',
    },
    longDesc: {
      en: 'Bipolar disorder cycles between manic / hypomanic and depressive episodes. Pathophysiology involves disturbed intracellular signalling (PI / IMPase pathway), GSK-3β dysregulation, mitochondrial dysfunction and circadian instability. Lithium remains the gold-standard mood stabiliser; its targets include inositol monophosphatase (IMPase) and GSK-3β. Many anticonvulsants (valproate, lamotrigine, carbamazepine) are also effective and reflect overlap with epilepsy circuit dynamics.',
      de: 'Die bipolare Stoerung wechselt zwischen manischen/hypomanischen und depressiven Episoden. Pathophysiologisch sind das intrazellulaere Signaling (PI-/IMPase-Weg), die GSK-3β-Regulation, mitochondriale Funktion und der zirkadiane Rhythmus gestoert. Lithium ist Goldstandard-Phasenprophylaktikum; Targets sind u.a. Inositolmonophosphatase (IMPase) und GSK-3β. Auch viele Antikonvulsiva (Valproat, Lamotrigin, Carbamazepin) sind wirksam — Hinweis auf Ueberlappung mit Epilepsie.',
    },
    function: {
      en: 'Affective oscillation, intracellular signal-cascade dysregulation',
      de: 'Affektive Oszillation, Dysregulation intrazellulaerer Signalkaskaden',
    },
    facts: [
      { en: 'Lithium: IMPase + GSK-3β inhibition', de: 'Lithium: IMPase + GSK-3β-Hemmung' },
      { en: 'Valproate / lamotrigine as alternatives', de: 'Valproat / Lamotrigin als Alternativen' },
      { en: 'High suicide risk if untreated', de: 'Hohes Suizidrisiko ohne Therapie' },
    ],
  },

  'gad': {
    id: 'gad',
    category: 'disease',
    name: { en: 'Generalised Anxiety Disorder', de: 'Generalisierte Angststoerung' },
    shortDesc: {
      en: 'Sustained excessive anxiety; GABA-A hypofunction model.',
      de: 'Anhaltende uebermaessige Angst; GABA-A-Hypofunktionsmodell.',
    },
    longDesc: {
      en: 'Generalised anxiety disorder (GAD) is defined by chronic, free-floating worry with somatic tension. The dominant neurochemical model is GABA-A hypofunction with secondary monoaminergic dysregulation; this is the rationale for benzodiazepines, which are positive allosteric modulators at GABA-A. SSRIs and SNRIs are first-line long-term therapy. Buspirone (5-HT1A partial agonist) is a non-sedating alternative without dependence risk.',
      de: 'Die generalisierte Angststoerung (GAD) ist gepraegt durch chronische, frei-flottierende Sorgen mit somatischer Anspannung. Das dominierende neurochemische Modell ist eine GABA-A-Hypofunktion mit sekundaerer monoaminerger Dysregulation — Grundlage fuer Benzodiazepine als positive allosterische Modulatoren am GABA-A. SSRI und SNRI sind langfristige Erstlinientherapie. Buspiron (5-HT1A-Partialagonist) ist nicht-sedierende Alternative ohne Abhaengigkeitsrisiko.',
    },
    function: {
      en: '↓ GABA-A inhibition → cortical / limbic over-activation',
      de: '↓ GABA-A-Hemmung → kortikal-limbische Ueberaktivierung',
    },
    facts: [
      { en: 'Benzodiazepines: rapid effect, dependence risk', de: 'Benzodiazepine: schnell wirksam, Abhaengigkeitsrisiko' },
      { en: 'SSRI/SNRI: long-term first line', de: 'SSRI/SNRI: langfristig Erstlinie' },
      { en: 'Buspirone: 5-HT1A partial agonist', de: 'Buspiron: 5-HT1A-Partialagonist' },
    ],
  },

  'panic-disorder': {
    id: 'panic-disorder',
    category: 'disease',
    name: { en: 'Panic Disorder', de: 'Panikstoerung' },
    shortDesc: {
      en: 'Recurrent panic attacks; locus coeruleus NE hyperactivity model.',
      de: 'Wiederkehrende Panikattacken; Locus-coeruleus-NE-Hyperaktivitaetsmodell.',
    },
    longDesc: {
      en: 'Panic disorder presents with recurrent unexpected panic attacks: sudden surges of intense fear with autonomic activation. The classic neurobiological model centres on locus coeruleus norepinephrine hyperactivity producing exaggerated sympathetic output. Amygdala and insula are recruited in fear processing. Acute treatment uses benzodiazepines; long-term prophylaxis relies on SSRIs/SNRIs combined with cognitive-behavioural therapy.',
      de: 'Die Panikstoerung zeigt sich mit wiederkehrenden unerwarteten Panikattacken: ploetzlichen Wellen intensiver Angst mit autonomer Aktivierung. Das klassische neurobiologische Modell stellt eine Locus-coeruleus-Noradrenalin-Hyperaktivitaet mit ueberschiessender sympathischer Antwort in den Mittelpunkt. Amygdala und Insula sind in die Angstverarbeitung eingebunden. Akut: Benzodiazepine; langfristig: SSRI/SNRI kombiniert mit kognitiver Verhaltenstherapie.',
    },
    function: {
      en: 'LC NE hyperactivity → sympathetic surge',
      de: 'LC-NE-Hyperaktivitaet → sympathische Aktivierung',
    },
    facts: [
      { en: 'Lactate / CO₂ provocation triggers panic in patients', de: 'Lactat-/CO₂-Provokation triggert Panik' },
      { en: 'SSRI/SNRI: long-term standard', de: 'SSRI/SNRI: langfristiger Standard' },
      { en: 'CBT highly effective', de: 'KVT sehr wirksam' },
    ],
  },

  'ocd': {
    id: 'ocd',
    category: 'disease',
    name: { en: 'Obsessive-Compulsive Disorder', de: 'Zwangsstoerung (OCD)' },
    shortDesc: {
      en: 'Obsessions + compulsions; cortico-striato-thalamo-cortical loop dysfunction.',
      de: 'Zwangsgedanken + Zwangshandlungen; Dysfunktion der kortiko-striato-thalamo-kortikalen Schleife.',
    },
    longDesc: {
      en: 'Obsessive-compulsive disorder is characterised by intrusive obsessions and compulsive behaviours performed to relieve anxiety. Hyperactivity within the cortico-striato-thalamo-cortical (CSTC) loop — orbitofrontal cortex, anterior cingulate, caudate and thalamus — is consistently shown on imaging. Serotonergic dysregulation is implicated; SSRIs (often at higher doses than for depression) plus exposure-and-response-prevention CBT are first line. Refractory cases may benefit from deep brain stimulation of the ventral capsule / ventral striatum.',
      de: 'Die Zwangsstoerung ist gepraegt durch intrusive Zwangsgedanken und Zwangshandlungen zur Angstreduktion. Bildgebend zeigt sich konsistent eine Hyperaktivitaet der kortiko-striato-thalamo-kortikalen (CSTC) Schleife — orbitofrontaler Kortex, ACC, Caudatus und Thalamus. Serotonerge Dysregulation ist beteiligt; SSRI (oft hoeher dosiert als bei Depression) plus Exposition-mit-Reaktionsmanagement-KVT sind Erstlinie. Therapierefraktaere Faelle profitieren ggf. von tiefer Hirnstimulation der ventralen Kapsel / des ventralen Striatums.',
    },
    function: {
      en: 'CSTC-loop hyperactivity, serotonergic dysregulation',
      de: 'CSTC-Schleifen-Hyperaktivitaet, serotonerge Dysregulation',
    },
    facts: [
      { en: 'SSRI doses higher than in depression', de: 'SSRI-Dosen hoeher als bei Depression' },
      { en: 'Exposure-and-response-prevention CBT effective', de: 'Expositions-/Reaktionsmanagement-KVT wirksam' },
      { en: 'DBS for refractory cases', de: 'DBS bei therapierefraktaerer OCD' },
    ],
  },

  'adhd': {
    id: 'adhd',
    category: 'disease',
    name: { en: 'ADHD', de: 'ADHS' },
    shortDesc: {
      en: 'Inattention, hyperactivity, impulsivity; PFC catecholamine hypofunction.',
      de: 'Aufmerksamkeitsstoerung, Hyperaktivitaet, Impulsivitaet; PFC-Katecholamin-Hypofunktion.',
    },
    longDesc: {
      en: 'Attention-deficit / hyperactivity disorder presents with inattention, hyperactivity and impulsivity, often beginning in childhood. The dominant model is hypofunction of catecholaminergic (DA + NE) signalling in the prefrontal cortex, leading to weak top-down control. Psychostimulants (methylphenidate, amphetamines) elevate synaptic DA + NE by blocking / reversing DAT and NET — paradoxically calming because they boost PFC signal-to-noise. Atomoxetine (NET inhibitor) is a non-stimulant alternative.',
      de: 'Die Aufmerksamkeitsdefizit-/Hyperaktivitaetsstoerung (ADHS) zeigt sich mit Aufmerksamkeitsstoerung, Hyperaktivitaet und Impulsivitaet, oft bereits im Kindesalter. Dominantes Modell: Hypofunktion katecholaminerger Signale (DA + NE) im praefrontalen Kortex mit schwacher Top-down-Kontrolle. Psychostimulanzien (Methylphenidat, Amphetamine) erhoehen synaptisches DA + NE ueber DAT-/NET-Blockade bzw. -Umkehr — paradox beruhigend, da sie die PFC-Signal-Rausch-Relation verbessern. Atomoxetin (NET-Hemmer) ist nicht-stimulierende Alternative.',
    },
    function: {
      en: 'PFC DA + NE hypofunction → poor top-down control',
      de: 'PFC-DA + NE-Hypofunktion → mangelhafte Top-down-Kontrolle',
    },
    facts: [
      { en: 'Methylphenidate: DAT/NET inhibitor', de: 'Methylphenidat: DAT-/NET-Hemmer' },
      { en: 'Amphetamine: NET/DAT reverse + VMAT2', de: 'Amphetamin: NET/DAT-Umkehr + VMAT2' },
      { en: 'Atomoxetine: selective NET inhibitor', de: 'Atomoxetin: selektiver NET-Hemmer' },
    ],
  },

  'autism': {
    id: 'autism',
    category: 'disease',
    name: { en: 'Autism Spectrum Disorder', de: 'Autismus-Spektrum-Stoerung' },
    shortDesc: {
      en: 'Neurodevelopmental; social-communication deficits; E/I imbalance hypothesis.',
      de: 'Neuroentwicklungsstoerung; Defizite in sozialer Kommunikation; E/I-Imbalance-Hypothese.',
    },
    longDesc: {
      en: 'Autism spectrum disorder (ASD) is a heterogeneous neurodevelopmental condition with deficits in social communication, restricted interests and repetitive behaviours. Genetic architecture is highly polygenic with rare high-impact variants (e.g., SHANK3, NRXN, FMR1). A leading mechanistic hypothesis is an excitation/inhibition (E/I) imbalance — typically excess Glu / reduced GABA tone in cortical microcircuits. No causal pharmacotherapy exists; symptom-targeted treatments (risperidone, aripiprazole) and behavioural therapies are mainstays.',
      de: 'Die Autismus-Spektrum-Stoerung (ASS) ist eine heterogene Neuroentwicklungsstoerung mit Defiziten der sozialen Kommunikation, eingeschraenkten Interessen und repetitiven Verhaltensweisen. Die genetische Architektur ist hochpolygenisch mit seltenen, stark wirksamen Varianten (z.B. SHANK3, NRXN, FMR1). Mechanistische Leithypothese ist eine Erregungs-/Hemmungs-Imbalance (E/I) — typisch ueberschuessiges Glu / reduzierter GABA-Tonus in kortikalen Mikronetzen. Keine kausale Pharmakotherapie; symptomorientiert Risperidon, Aripiprazol; Verhaltenstherapie ist Hauptpfeiler.',
    },
    function: {
      en: 'Synaptic E/I imbalance, social-cognitive circuits',
      de: 'Synaptische E/I-Imbalance, sozial-kognitive Schaltkreise',
    },
    facts: [
      { en: 'SHANK3 / NRXN / FMR1: synaptic genes', de: 'SHANK3 / NRXN / FMR1: synaptische Gene' },
      { en: 'Symptomatic: risperidone, aripiprazole', de: 'Symptomatisch: Risperidon, Aripiprazol' },
      { en: 'No causal pharmacotherapy', de: 'Keine kausale Pharmakotherapie' },
    ],
  },

  'ms': {
    id: 'ms',
    category: 'disease',
    name: { en: 'Multiple Sclerosis', de: 'Multiple Sklerose' },
    shortDesc: {
      en: 'Immune-mediated demyelination of CNS axons.',
      de: 'Immunvermittelte Demyelinisierung von ZNS-Axonen.',
    },
    longDesc: {
      en: 'Multiple sclerosis is a chronic immune-mediated disease in which T- and B-cells attack CNS myelin, producing demyelinated plaques disseminated in space and time. Loss of myelin slows or blocks saltatory conduction at the nodes of Ranvier; secondary axonal damage drives long-term disability. MRI shows characteristic T2 lesions. Disease-modifying therapies range from interferon-β / glatiramer over S1P modulators (fingolimod) to highly active monoclonal antibodies (natalizumab, ocrelizumab).',
      de: 'Die Multiple Sklerose ist eine chronisch immunvermittelte Erkrankung, bei der T- und B-Zellen ZNS-Myelin angreifen und demyelinisierte Plaques zeitlich und raeumlich disseminiert entstehen. Der Myelinverlust verlangsamt oder blockiert die saltatorische Erregungsleitung an den Ranvierschen Schnuerringen; sekundaerer Axonschaden treibt die Langzeit-Invaliditaet. Im MRT zeigen sich typische T2-Laesionen. Krankheitsmodifizierende Therapien reichen von Interferon-β / Glatirameracetat ueber S1P-Modulatoren (Fingolimod) bis zu hochaktiven monoklonalen Antikoerpern (Natalizumab, Ocrelizumab).',
    },
    function: {
      en: 'Demyelination → ↓ saltatory conduction → axonal damage',
      de: 'Demyelinisierung → ↓ saltatorische Leitung → axonaler Schaden',
    },
    facts: [
      { en: 'MRI: dissemination in time and space', de: 'MRT: zeitliche und raeumliche Dissemination' },
      { en: 'CSF: oligoclonal IgG bands', de: 'Liquor: oligoklonale IgG-Banden' },
      { en: 'Anti-CD20: ocrelizumab highly effective', de: 'Anti-CD20: Ocrelizumab sehr wirksam' },
    ],
  },

  'als': {
    id: 'als',
    category: 'disease',
    name: { en: 'Amyotrophic Lateral Sclerosis', de: 'Amyotrophe Lateralsklerose (ALS)' },
    shortDesc: {
      en: 'Combined upper + lower motor neuron degeneration; Glu excitotoxicity.',
      de: 'Kombinierte Degeneration von 1. + 2. Motoneuron; Glutamat-Exzitotoxizitaet.',
    },
    longDesc: {
      en: 'Amyotrophic lateral sclerosis (ALS) is a fatal neurodegenerative disease combining upper motor neuron (corticospinal) and lower motor neuron (anterior horn / brainstem) degeneration. Patients develop progressive weakness, fasciculations, spasticity and bulbar signs; respiratory failure is the usual cause of death. Pathophysiology involves glutamate excitotoxicity, TDP-43 aggregation, mitochondrial dysfunction and SOD1 mutations in some familial cases. Riluzole (presynaptic Glu modulator) and edaravone (antioxidant) modestly slow progression.',
      de: 'Die amyotrophe Lateralsklerose (ALS) ist eine letale neurodegenerative Erkrankung mit kombinierter Degeneration des 1. (kortikospinal) und 2. Motoneurons (Vorderhorn / Hirnstamm). Patienten entwickeln progrediente Paresen, Faszikulationen, Spastik und bulbaere Zeichen; Todesursache ist meist die respiratorische Insuffizienz. Pathophysiologisch: Glutamat-Exzitotoxizitaet, TDP-43-Aggregation, mitochondriale Dysfunktion, SOD1-Mutationen in manchen familiaeren Faellen. Riluzol (praesynaptischer Glu-Modulator) und Edaravon (Antioxidans) verzoegern die Progression nur gering.',
    },
    function: {
      en: 'Motor neuron loss → progressive paralysis',
      de: 'Motoneuronverlust → progrediente Paralyse',
    },
    facts: [
      { en: 'TDP-43 aggregates in >95% of cases', de: 'TDP-43-Aggregate in >95% der Faelle' },
      { en: 'Riluzole: presynaptic Glu modulator', de: 'Riluzol: praesynaptischer Glu-Modulator' },
      { en: 'SOD1 mutations: ~20% familial ALS', de: 'SOD1-Mutationen: ~20% familiaerer ALS' },
    ],
  },

  'huntingtons': {
    id: 'huntingtons',
    category: 'disease',
    name: { en: "Huntington's Disease", de: 'Chorea Huntington' },
    shortDesc: {
      en: 'Autosomal dominant CAG expansion in HTT; loss of striatal MSNs.',
      de: 'Autosomal dominante CAG-Expansion im HTT; Verlust striataler MSN.',
    },
    longDesc: {
      en: 'Huntington\'s disease is an autosomal-dominant neurodegenerative disorder caused by a CAG-trinucleotide expansion (>36 repeats) in the HTT gene. Mutant huntingtin protein preferentially kills GABAergic medium spiny neurons of the striatum, especially those of the indirect pathway, producing chorea, dystonia, cognitive decline and psychiatric symptoms. Symptomatic management uses VMAT2 inhibitors (tetrabenazine, deutetrabenazine) to dampen choreatic movements. Disease-modifying gene-silencing therapies are in development.',
      de: 'Chorea Huntington ist eine autosomal-dominante neurodegenerative Erkrankung infolge einer CAG-Trinukleotid-Expansion (>36 Wiederholungen) im HTT-Gen. Mutiertes Huntingtin schaedigt bevorzugt GABAerge Medium-Spiny-Neurone des Striatums, besonders die des indirekten Pfads, und fuehrt zu Chorea, Dystonie, kognitivem Abbau und psychiatrischen Symptomen. Symptomatisch: VMAT2-Hemmer (Tetrabenazin, Deutetrabenazin) gegen Hyperkinese. Krankheitsmodifizierende Gen-Silencing-Therapien sind in Entwicklung.',
    },
    function: {
      en: 'Striatal MSN loss → hyperkinesia + cognitive decline',
      de: 'Striataler MSN-Verlust → Hyperkinesie + kognitiver Abbau',
    },
    facts: [
      { en: '>36 CAG repeats: pathological', de: '>36 CAG-Wiederholungen: pathologisch' },
      { en: 'Anticipation: ↑ severity over generations', de: 'Antizipation: ↑ Schwere ueber Generationen' },
      { en: 'Tetrabenazine: VMAT2 inhibition', de: 'Tetrabenazin: VMAT2-Hemmung' },
    ],
  },

  'epilepsy-temporal': {
    id: 'epilepsy-temporal',
    category: 'disease',
    name: { en: 'Temporal Lobe Epilepsy', de: 'Temporallappenepilepsie' },
    shortDesc: {
      en: 'Focal epilepsy with hippocampal sclerosis; GABA / Glu imbalance.',
      de: 'Fokale Epilepsie mit Hippokampussklerose; GABA-/Glu-Imbalance.',
    },
    longDesc: {
      en: 'Temporal lobe epilepsy (TLE) is the most common focal epilepsy in adults. Hippocampal sclerosis (selective neuron loss in CA1/CA3 with gliosis) is the typical pathology. Seizures arise from imbalance between GABAergic inhibition and glutamatergic excitation in the hippocampal-amygdalar network. Anti-seizure drugs target Nav-channels (carbamazepine, lamotrigine, phenytoin), GABA-A (benzodiazepines, barbiturates), or SV2A (levetiracetam). Pharmaco-resistant cases benefit from selective amygdalo-hippocampectomy.',
      de: 'Die Temporallappenepilepsie (TLE) ist die haeufigste fokale Epilepsie des Erwachsenenalters. Typische Pathologie ist die Hippokampussklerose (selektiver Neuronenverlust in CA1/CA3 mit Gliose). Anfaelle entstehen aus einer Imbalance zwischen GABAerger Hemmung und glutamaterger Erregung im hippokampal-amygdalaeren Netzwerk. Antikonvulsiva wirken an Nav-Kanaelen (Carbamazepin, Lamotrigin, Phenytoin), an GABA-A (Benzodiazepine, Barbiturate) oder an SV2A (Levetiracetam). Pharmakoresistente Faelle profitieren von der selektiven Amygdalohippokampektomie.',
    },
    function: {
      en: 'Hippocampal hyperexcitability, GABA/Glu imbalance',
      de: 'Hippokampale Hyperexzitabilitaet, GABA-/Glu-Imbalance',
    },
    facts: [
      { en: 'Hippocampal sclerosis on MRI', de: 'Hippokampussklerose im MRT' },
      { en: 'Levetiracetam: SV2A binding', de: 'Levetiracetam: SV2A-Bindung' },
      { en: 'Surgery effective in pharmaco-resistant TLE', de: 'OP wirksam bei pharmakoresistenter TLE' },
    ],
  },

  'migraine': {
    id: 'migraine',
    category: 'disease',
    name: { en: 'Migraine', de: 'Migraene' },
    shortDesc: {
      en: 'Neurovascular headache; trigeminal CGRP release; 5-HT1B/D triptan target.',
      de: 'Neurovaskulaerer Kopfschmerz; trigeminale CGRP-Freisetzung; 5-HT1B/D-Triptan-Target.',
    },
    longDesc: {
      en: 'Migraine is a primary neurovascular headache disorder featuring unilateral pulsatile pain, photophobia, phonophobia, nausea — sometimes preceded by visual aura (cortical spreading depression). Activation of the trigeminovascular system releases CGRP, causing meningeal vasodilation and neurogenic inflammation. Triptans (5-HT1B/D agonists) constrict cranial vessels and inhibit CGRP release. CGRP-pathway monoclonal antibodies (erenumab, fremanezumab, galcanezumab) and gepants are modern preventives.',
      de: 'Die Migraene ist eine primaere neurovaskulaere Kopfschmerzerkrankung mit einseitigem pulsierenden Schmerz, Photo-, Phonophobie und Uebelkeit — manchmal mit visueller Aura (Cortical Spreading Depression). Die Aktivierung des trigeminovaskulaeren Systems setzt CGRP frei und fuehrt zu meningealer Vasodilatation und neurogener Entzuendung. Triptane (5-HT1B/D-Agonisten) verengen kraniale Gefaesse und hemmen die CGRP-Freisetzung. Anti-CGRP-Antikoerper (Erenumab, Fremanezumab, Galcanezumab) und Gepante sind moderne Prophylaktika.',
    },
    function: {
      en: 'Trigeminovascular activation, CGRP release',
      de: 'Trigeminovaskulaere Aktivierung, CGRP-Freisetzung',
    },
    facts: [
      { en: 'Triptans: 5-HT1B/D agonists', de: 'Triptane: 5-HT1B/D-Agonisten' },
      { en: 'CGRP-mAb: erenumab et al.', de: 'CGRP-mAk: Erenumab u.a.' },
      { en: 'Aura ≈ cortical spreading depression', de: 'Aura ≈ Cortical Spreading Depression' },
    ],
  },

  'myasthenia-gravis': {
    id: 'myasthenia-gravis',
    category: 'disease',
    name: { en: 'Myasthenia Gravis', de: 'Myasthenia gravis' },
    shortDesc: {
      en: 'Auto-Ab against muscle nAChR → fatigability.',
      de: 'Autoantikoerper gegen muskulaeren nAChR → Ermuedbarkeit.',
    },
    longDesc: {
      en: 'Myasthenia gravis is an autoimmune disease in which IgG auto-antibodies target the postsynaptic nicotinic acetylcholine receptor of the neuromuscular junction (or, in some patients, MuSK). Receptor crosslinking, complement activation and endocytosis reduce functional nAChR density, causing fatigable muscle weakness — typical onset with ptosis and diplopia. Therapy combines AChE inhibitors (pyridostigmine), immunosuppressants (corticosteroids, azathioprine), thymectomy, plasmapheresis / IVIG and complement inhibitors (eculizumab) in severe cases.',
      de: 'Die Myasthenia gravis ist eine Autoimmunerkrankung, bei der IgG-Autoantikoerper den postsynaptischen nikotinischen Acetylcholinrezeptor der neuromuskulaeren Endplatte angreifen (bei manchen Patienten MuSK). Receptor-Crosslinking, Komplementaktivierung und Endozytose reduzieren die funktionelle nAChR-Dichte und verursachen ermuedbare Muskelschwaeche — typisch initial Ptosis und Diplopie. Therapie: AChE-Hemmer (Pyridostigmin), Immunsuppression (Steroide, Azathioprin), Thymektomie, Plasmapherese / IVIG, Komplementinhibitoren (Eculizumab) bei schweren Verlaeufen.',
    },
    function: {
      en: 'Endplate nAChR loss → ↓ NMJ transmission',
      de: 'Endplatten-nAChR-Verlust → ↓ NMJ-Uebertragung',
    },
    facts: [
      { en: 'Pyridostigmine: AChE inhibitor', de: 'Pyridostigmin: AChE-Hemmer' },
      { en: 'Anti-AChR-Ab in ~85% of patients', de: 'Anti-AChR-Ak bei ~85% der Patienten' },
      { en: 'Thymoma in ~10-15%', de: 'Thymom bei ~10-15%' },
    ],
  },

  'addiction': {
    id: 'addiction',
    category: 'disease',
    name: { en: 'Addiction (Substance Use Disorder)', de: 'Sucht / Abhaengigkeitserkrankung' },
    shortDesc: {
      en: 'Mesolimbic DA reward + PFC top-down dysfunction.',
      de: 'Mesolimbisches DA-Belohnungssystem + PFC-Top-down-Dysfunktion.',
    },
    longDesc: {
      en: 'Addiction is a chronic relapsing disorder of compulsive substance use despite harm. The mesolimbic dopamine pathway (VTA → NAc) is the common neural substrate of reward; addictive drugs all elevate NAc dopamine acutely. Repeated exposure produces synaptic plasticity that strengthens drug-cue associations and weakens prefrontal top-down control of behaviour. Therapy combines pharmacology (e.g. methadone / buprenorphine for opioids, naltrexone, varenicline) with psychotherapy and harm reduction.',
      de: 'Sucht ist eine chronisch rezidivierende Erkrankung mit zwanghaftem Substanzkonsum trotz Schaden. Das mesolimbische Dopamin-System (VTA → NAc) ist das gemeinsame neuronale Substrat der Belohnung; alle abhaengigkeitserzeugenden Substanzen erhoehen akut das DA im NAc. Wiederholte Exposition fuehrt zu synaptischer Plastizitaet, staerkt Substanz-Reiz-Assoziationen und schwaecht die praefrontale Top-down-Kontrolle. Therapie kombiniert Pharmakologie (z.B. Methadon/Buprenorphin bei Opioid-Abhaengigkeit, Naltrexon, Vareniclin) mit Psychotherapie und Schadensminimierung.',
    },
    function: {
      en: 'Pathological reinforcement learning, ↓ PFC control',
      de: 'Pathologisches Verstaerkungslernen, ↓ PFC-Kontrolle',
    },
    facts: [
      { en: 'NAc DA spike common to all addictive drugs', de: 'NAc-DA-Anstieg allen abhaengigen Substanzen gemein' },
      { en: 'Withdrawal: opponent-process counter-regulation', de: 'Entzug: Opponent-Process-Gegenregulation' },
      { en: 'CRAVING: cue-induced PFC + amygdala activation', de: 'Craving: cue-induzierte PFC- + Amygdala-Aktivierung' },
    ],
  },

  'tourette': {
    id: 'tourette',
    category: 'disease',
    name: { en: 'Tourette Syndrome', de: 'Tourette-Syndrom' },
    shortDesc: {
      en: 'Motor + vocal tics; cortico-striatal dysfunction.',
      de: 'Motorische + vokale Tics; kortiko-striatale Dysfunktion.',
    },
    longDesc: {
      en: 'Tourette syndrome is a childhood-onset neurodevelopmental disorder defined by multiple motor and at least one vocal tic for >1 year. Imaging implicates dysfunction of cortico-striato-thalamo-cortical motor loops, with elevated striatal dopamine activity. Comorbidities (ADHD, OCD) are very common. Mild cases often need no medication; for impairing tics α2-agonists (clonidine, guanfacine), D2 antagonists (haloperidol, aripiprazole) or VMAT2 inhibitors are used; behavioural therapy (CBIT) is first line.',
      de: 'Das Tourette-Syndrom ist eine im Kindesalter beginnende Neuroentwicklungsstoerung mit multiplen motorischen und mindestens einem vokalen Tic >1 Jahr. Die Bildgebung zeigt eine Dysfunktion der kortiko-striato-thalamo-kortikalen motorischen Schleifen mit erhoehter striataler Dopamin-Aktivitaet. Komorbiditaeten (ADHS, Zwangsstoerung) sind haeufig. Leichte Faelle benoetigen oft keine Medikation; bei beeintraechtigenden Tics werden α2-Agonisten (Clonidin, Guanfacin), D2-Antagonisten (Haloperidol, Aripiprazol) oder VMAT2-Hemmer eingesetzt; die Verhaltenstherapie (CBIT) ist Erstlinie.',
    },
    function: {
      en: 'Cortico-striatal motor-loop dysfunction; ↑ striatal DA',
      de: 'Kortiko-striatale Motor-Schleifen-Dysfunktion; ↑ striatales DA',
    },
    facts: [
      { en: 'Onset typically before age 18', de: 'Beginn typischerweise vor 18. Lebensjahr' },
      { en: 'High comorbidity with ADHD + OCD', de: 'Hohe Komorbiditaet mit ADHS + Zwangsstoerung' },
      { en: 'CBIT: behavioural first-line therapy', de: 'CBIT: Erstlinien-Verhaltenstherapie' },
    ],
  },

  // ============================================================
  // ============ Brain regions (category: 'brain-region') ======
  // ============================================================
  'vta': {
    id: 'vta',
    category: 'brain-region',
    name: { en: 'Ventral Tegmental Area (VTA)', de: 'Ventrales Tegmentum (VTA)' },
    shortDesc: {
      en: 'Midbrain DA cell bodies → mesolimbic + mesocortical pathways.',
      de: 'Mittelhirn-DA-Zellkoerper → mesolimbische + mesokortikale Bahnen.',
    },
    longDesc: {
      en: 'The ventral tegmental area is a midbrain nucleus housing dopaminergic neurons that project via the medial forebrain bundle to the nucleus accumbens (mesolimbic pathway, reward / motivation) and to prefrontal cortex (mesocortical pathway, cognition / emotion). VTA neurons fire in two modes — tonic and phasic burst firing — and phasic bursts encode reward-prediction error. Dysregulation contributes to addiction, schizophrenia and depression.',
      de: 'Das ventrale Tegmentum ist ein Mittelhirnkern mit dopaminergen Neuronen, die ueber das mediale Vorderhirnbuendel zum Nucleus accumbens (mesolimbische Bahn, Belohnung/Motivation) und zum praefrontalen Kortex (mesokortikale Bahn, Kognition/Emotion) projizieren. VTA-Neurone feuern tonisch und phasisch (Burst); phasische Bursts kodieren Belohnungsvorhersagefehler. Dysregulation traegt zu Sucht, Schizophrenie und Depression bei.',
    },
    function: {
      en: 'Reward, motivation, reinforcement',
      de: 'Belohnung, Motivation, Verstaerkung',
    },
    facts: [
      { en: 'Origin of mesolimbic + mesocortical DA tracts', de: 'Ursprung mesolimbischer + mesokortikaler DA-Bahnen' },
      { en: 'Phasic bursts encode reward-prediction error', de: 'Phasische Bursts kodieren Belohnungs-Vorhersagefehler' },
      { en: 'Common target of all addictive drugs', de: 'Gemeinsames Target aller abhaengig machenden Substanzen' },
    ],
  },

  'snc': {
    id: 'snc',
    category: 'brain-region',
    name: { en: 'Substantia Nigra pars compacta', de: 'Substantia nigra pars compacta' },
    shortDesc: {
      en: 'DA cells projecting to striatum (nigrostriatal pathway); lost in PD.',
      de: 'DA-Zellen mit Projektion zum Striatum (nigrostriatale Bahn); bei Mb. Parkinson untergehend.',
    },
    longDesc: {
      en: 'The substantia nigra pars compacta (SNc) is a midbrain nucleus densely packed with neuromelanin-containing dopaminergic neurons. They project to the dorsal striatum (caudate / putamen) — the nigrostriatal pathway — and modulate the direct vs indirect basal-ganglia loops controlling movement. Their selective degeneration causes the motor symptoms of Parkinson\'s disease. SNc neurons are intrinsically pacemaking and metabolically vulnerable.',
      de: 'Die Substantia nigra pars compacta (SNc) ist ein Mittelhirnkern mit dicht gepackten, neuromelaninhaltigen dopaminergen Neuronen. Sie projizieren zum dorsalen Striatum (Caudatus/Putamen) — die nigrostriatale Bahn — und modulieren die direkten vs. indirekten Basalganglien-Schleifen der Motorik. Ihre selektive Degeneration verursacht die motorischen Symptome des Mb. Parkinson. SNc-Neurone sind intrinsisch schrittmacher-aktiv und metabolisch verletzlich.',
    },
    function: {
      en: 'Nigrostriatal DA → motor control',
      de: 'Nigrostriatales DA → Motorik-Kontrolle',
    },
    facts: [
      { en: 'Neuromelanin-rich → black appearance', de: 'Neuromelanin-reich → schwarze Faerbung' },
      { en: 'Selective vulnerability in PD', de: 'Selektive Vulnerabilitaet bei Parkinson' },
      { en: 'Intrinsic pacemaker firing ~3-8 Hz', de: 'Intrinsische Schrittmacheraktivitaet ~3-8 Hz' },
    ],
  },

  'nac': {
    id: 'nac',
    category: 'brain-region',
    name: { en: 'Nucleus Accumbens (NAc)', de: 'Nucleus accumbens (NAc)' },
    shortDesc: {
      en: 'Ventral striatum; main reward / addiction hub.',
      de: 'Ventrales Striatum; zentraler Belohnungs- / Suchtknoten.',
    },
    longDesc: {
      en: 'The nucleus accumbens (NAc) — ventral striatum — is the main downstream target of mesolimbic VTA dopamine. It integrates DA-coded motivational salience with glutamatergic input from prefrontal cortex, hippocampus, and amygdala to drive goal-directed behaviour. Core / shell subregions differ functionally: the shell is most strongly implicated in primary reward and addiction, the core in cue-reward associations. Hyperactivity here underlies the rewarding effects of essentially all addictive drugs.',
      de: 'Der Nucleus accumbens (NAc) — ventrales Striatum — ist das wichtigste Zielgebiet des mesolimbischen VTA-Dopamins. Er integriert DA-kodierte motivationale Salienz mit glutamatergem Input aus PFC, Hippokampus und Amygdala zur Steuerung zielgerichteten Verhaltens. Core und Shell unterscheiden sich funktionell: Shell ist v.a. fuer Primaerbelohnung und Sucht relevant, Core fuer Reiz-Belohnungsassoziationen. Hyperaktivitaet hier liegt der belohnenden Wirkung praktisch aller Suchtmittel zugrunde.',
    },
    function: {
      en: 'Reward integration, addiction',
      de: 'Belohnungsintegration, Sucht',
    },
    facts: [
      { en: 'Shell vs core subdivision', de: 'Shell vs. Core-Unterteilung' },
      { en: 'Primary site of mesolimbic DA action', de: 'Primaeres Wirkungsgebiet mesolimbischen DA' },
      { en: 'D1 / D2 MSNs: direct vs indirect output', de: 'D1-/D2-MSN: direkter vs. indirekter Output' },
    ],
  },

  'dlpfc': {
    id: 'dlpfc',
    category: 'brain-region',
    name: { en: 'Dorsolateral Prefrontal Cortex (DLPFC)', de: 'Dorsolateraler Praefrontalkortex (DLPFC)' },
    shortDesc: {
      en: 'Executive function, working memory, cognitive control.',
      de: 'Exekutive Funktionen, Arbeitsgedaechtnis, kognitive Kontrolle.',
    },
    longDesc: {
      en: 'The dorsolateral prefrontal cortex (DLPFC, BA 9/46) is central to executive function — working memory, planning, cognitive flexibility, top-down attention. Persistent firing of layer-III pyramidal cells, sustained by NMDA-mediated recurrent excitation, holds information online during delay periods. DLPFC dysfunction is implicated in schizophrenia (negative / cognitive symptoms), ADHD and depression. It is a common target for therapeutic transcranial magnetic stimulation (rTMS).',
      de: 'Der dorsolaterale Praefrontalkortex (DLPFC, BA 9/46) ist zentral fuer die exekutiven Funktionen — Arbeitsgedaechtnis, Planung, kognitive Flexibilitaet, Top-down-Aufmerksamkeit. Persistierende Aktivitaet pyramidaler Zellen der Schicht III, durch NMDA-vermittelte rekurrente Erregung getragen, haelt Information ueber Verzoegerungsphasen aufrecht. DLPFC-Dysfunktion ist bei Schizophrenie (Negativ-/Kognitive Symptome), ADHS und Depression beteiligt. Haeufiges Zielgebiet therapeutischer transkranieller Magnetstimulation (rTMS).',
    },
    function: {
      en: 'Working memory, executive control',
      de: 'Arbeitsgedaechtnis, exekutive Kontrolle',
    },
    facts: [
      { en: 'Persistent firing depends on NMDA', de: 'Persistierendes Feuern NMDA-abhaengig' },
      { en: 'rTMS-DLPFC: depression therapy', de: 'rTMS-DLPFC: Depressionstherapie' },
      { en: 'Hypoactive in schizophrenia', de: 'Hypoaktiv in Schizophrenie' },
    ],
  },

  'mpfc': {
    id: 'mpfc',
    category: 'brain-region',
    name: { en: 'Medial Prefrontal Cortex (mPFC)', de: 'Medialer Praefrontalkortex (mPFC)' },
    shortDesc: {
      en: 'Emotion regulation, self-referential processing, default mode.',
      de: 'Emotionsregulation, selbstbezogene Verarbeitung, Default-Mode.',
    },
    longDesc: {
      en: 'The medial prefrontal cortex (mPFC) — including ventromedial PFC and anterior cingulate — is a hub for emotional regulation, self-referential thought, social cognition and value coding. It is the core node of the default-mode network (DMN), most active during rest and internal mentation. Strong reciprocal connections with amygdala, hippocampus and NAc give it top-down control over emotional and motivational responses. mPFC hyperconnectivity within the DMN is implicated in rumination and depression.',
      de: 'Der mediale praefrontale Kortex (mPFC) — einschliesslich ventromedialer PFC und vorderem Cingulum — ist ein Knotenpunkt fuer Emotionsregulation, selbstbezogenes Denken, soziale Kognition und Wertkodierung. Er ist Kernknoten des Default-Mode-Netzwerks (DMN), am aktivsten in Ruhe und bei innerer Verarbeitung. Reziproke Verbindungen mit Amygdala, Hippokampus und NAc verleihen ihm Top-down-Kontrolle ueber emotionale und motivationale Reaktionen. Hyperkonnektivitaet des mPFC im DMN ist bei Ruminationen und Depression beteiligt.',
    },
    function: {
      en: 'Emotion regulation, default mode network',
      de: 'Emotionsregulation, Default-Mode-Netzwerk',
    },
    facts: [
      { en: 'Core hub of the DMN', de: 'Kernknoten des DMN' },
      { en: 'mPFC → amygdala: top-down emotion control', de: 'mPFC → Amygdala: Top-down-Emotionsregulation' },
      { en: 'Hyperactive in MDD rumination', de: 'Hyperaktiv bei Depression / Rumination' },
    ],
  },

  'hippocampus-ca1': {
    id: 'hippocampus-ca1',
    category: 'brain-region',
    name: { en: 'Hippocampus CA1', de: 'Hippokampus CA1' },
    shortDesc: {
      en: 'Main hippocampal output region; classical site of LTP.',
      de: 'Hauptausgangsregion des Hippokampus; klassisches LTP-Modell.',
    },
    longDesc: {
      en: 'CA1 is the major output region of the hippocampal trisynaptic loop (DG → CA3 → CA1 → subiculum). Schaffer-collateral synapses onto CA1 pyramidal neurons are the textbook locus of NMDA-receptor-dependent long-term potentiation (LTP) — a leading cellular substrate of declarative memory. CA1 place cells encode spatial location. CA1 is selectively vulnerable in global ischemia and Alzheimer\'s disease.',
      de: 'CA1 ist die Hauptausgangsregion der hippokampalen trisynaptischen Schleife (DG → CA3 → CA1 → Subiculum). Schaffer-Kollateral-Synapsen auf CA1-Pyramidenneurone sind der Lehrbuch-Ort der NMDA-Rezeptor-abhaengigen Langzeitpotenzierung (LTP) — ein zentrales zellulaeres Korrelat des deklarativen Gedaechtnisses. CA1-Place-Cells kodieren raeumliche Position. CA1 ist bei globaler Ischaemie und Mb. Alzheimer selektiv vulnerabel.',
    },
    function: {
      en: 'Memory consolidation, place cells',
      de: 'Gedaechtniskonsolidierung, Place Cells',
    },
    facts: [
      { en: 'Schaffer-collateral LTP textbook example', de: 'Schaffer-Kollateral-LTP Lehrbuchbeispiel' },
      { en: 'Place cells: cognitive map', de: 'Place Cells: kognitive Karte' },
      { en: 'Selective vulnerability to ischaemia', de: 'Selektive Vulnerabilitaet bei Ischaemie' },
    ],
  },

  'hippocampus-ca3': {
    id: 'hippocampus-ca3',
    category: 'brain-region',
    name: { en: 'Hippocampus CA3', de: 'Hippokampus CA3' },
    shortDesc: {
      en: 'Recurrent collaterals; pattern completion / auto-association.',
      de: 'Rekurrente Kollateralen; Mustervervollstaendigung / Autoassoziation.',
    },
    longDesc: {
      en: 'CA3 receives mossy-fibre input from dentate granule cells and is unique for its dense recurrent collateral network — every CA3 pyramidal cell synapses onto many other CA3 neurons. This recurrent architecture realises an attractor / auto-associative memory: it can complete a partial cue ("pattern completion") and store sparse memory representations. CA3 hyperexcitability underlies the seizure susceptibility seen in temporal lobe epilepsy.',
      de: 'CA3 erhaelt Moosfaser-Input aus Dentatus-Koernerzellen und ist einzigartig durch seine dichten rekurrenten Kollateralen — jede CA3-Pyramidenzelle synapsiert auf viele andere CA3-Neurone. Diese rekurrente Architektur implementiert ein Attraktor- / autoassoziatives Gedaechtnis: sie kann partielle Hinweise vervollstaendigen ("Pattern Completion") und sparsame Gedaechtnisrepraesentationen speichern. Die CA3-Hyperexzitabilitaet liegt der Anfallsneigung der Temporallappenepilepsie zugrunde.',
    },
    function: {
      en: 'Pattern completion, auto-associative memory',
      de: 'Pattern Completion, autoassoziatives Gedaechtnis',
    },
    facts: [
      { en: 'Dense recurrent collateral network', de: 'Dichtes rekurrentes Kollateralnetz' },
      { en: 'Mossy-fibre input from DG', de: 'Moosfaser-Input vom Gyrus dentatus' },
      { en: 'Hyperexcitable in TLE', de: 'Hyperexzitabel bei TLE' },
    ],
  },

  'amygdala': {
    id: 'amygdala',
    category: 'brain-region',
    name: { en: 'Amygdala', de: 'Amygdala (Mandelkern)' },
    shortDesc: {
      en: 'Fear conditioning, emotional valence, threat detection.',
      de: 'Furchtkonditionierung, emotionale Valenz, Bedrohungsdetektion.',
    },
    longDesc: {
      en: 'The amygdala is a temporal-lobe almond-shaped complex critical for emotional learning, especially fear conditioning. The lateral nucleus is the input gate (sensory + cortical), while the central nucleus orchestrates autonomic and behavioural fear output via brainstem and hypothalamus. LTP at lateral-amygdala synapses encodes conditioned fear memories. Hyperactivity is implicated in PTSD, anxiety disorders and depression; it is a target of bilateral mPFC top-down control.',
      de: 'Die Amygdala ist ein mandelfoermiger Temporallappen-Komplex, zentral fuer emotionales Lernen, besonders Furchtkonditionierung. Der laterale Kern ist Eingangstor (sensorisch + kortikal), der zentrale Kern orchestriert autonome und Verhaltens-Furchtausgaben ueber Hirnstamm und Hypothalamus. LTP an lateral-amygdalaeren Synapsen kodiert konditionierte Furchtgedaechtnisse. Hyperaktivitaet ist bei PTBS, Angststoerungen und Depression beteiligt; Ziel der Top-down-Kontrolle des mPFC.',
    },
    function: {
      en: 'Fear processing, emotional learning',
      de: 'Furchtverarbeitung, emotionales Lernen',
    },
    facts: [
      { en: 'Lateral nucleus = sensory input', de: 'Lateraler Kern = sensorischer Input' },
      { en: 'Central nucleus = autonomic / behavioural output', de: 'Zentraler Kern = autonomer / Verhaltensausgang' },
      { en: 'Hyperactive in PTSD', de: 'Hyperaktiv bei PTBS' },
    ],
  },

  'locus-coeruleus': {
    id: 'locus-coeruleus',
    category: 'brain-region',
    name: { en: 'Locus Coeruleus (LC)', de: 'Locus coeruleus (LC)' },
    shortDesc: {
      en: '~12 000 NE neurons innervating the entire neocortex.',
      de: '~12 000 NE-Neurone mit Innervation des gesamten Neokortex.',
    },
    longDesc: {
      en: 'The locus coeruleus ("blue spot") is a small pontine nucleus of approximately twelve thousand noradrenergic neurons per side, yet it is the principal source of cortical norepinephrine. Their highly arborised axons project widely to neocortex, hippocampus, cerebellum and spinal cord. Tonic firing controls global arousal / vigilance; phasic bursts gate task-relevant attention. LC hyperactivity contributes to panic and anxiety; LC degeneration is an early feature of Parkinson\'s and Alzheimer\'s disease.',
      de: 'Der Locus coeruleus ("blauer Fleck") ist ein kleiner pontiner Kern aus etwa zwoelftausend noradrenergen Neuronen pro Seite und doch die Hauptquelle des kortikalen Noradrenalins. Seine stark verzweigten Axone projizieren weit in Neokortex, Hippokampus, Kleinhirn und Rueckenmark. Tonisches Feuern steuert globalen Wachheitsgrad/Vigilanz; phasische Bursts gaten aufgabenrelevante Aufmerksamkeit. LC-Hyperaktivitaet ist bei Panik und Angst beteiligt; LC-Degeneration ist Frueh-Befund bei Mb. Parkinson und Mb. Alzheimer.',
    },
    function: {
      en: 'Arousal, vigilance, attention modulation',
      de: 'Wachheit, Vigilanz, Aufmerksamkeitsmodulation',
    },
    facts: [
      { en: '~12 000 neurons innervate whole cortex', de: '~12 000 Neurone innervieren gesamten Kortex' },
      { en: 'Hyperactive in panic disorder', de: 'Hyperaktiv bei Panikstoerung' },
      { en: 'Early degeneration in PD / AD', de: 'Frueh-Degeneration bei Parkinson / Alzheimer' },
    ],
  },

  'raphe-dorsal': {
    id: 'raphe-dorsal',
    category: 'brain-region',
    name: { en: 'Dorsal Raphe Nucleus (DRN)', de: 'Nucleus raphe dorsalis (DRN)' },
    shortDesc: {
      en: 'Main 5-HT source for the forebrain.',
      de: 'Hauptquelle des 5-HT fuer das Vorderhirn.',
    },
    longDesc: {
      en: 'The dorsal raphe nucleus is the largest serotonergic nucleus of the brainstem and the main source of 5-HT for the forebrain — including prefrontal cortex, striatum, amygdala and hippocampus. Its neurons fire tonically during wakefulness, almost stop during REM sleep, and modulate mood, anxiety, impulse control and pain. Reduced DRN function is part of the monoamine hypothesis of depression; SSRIs initially increase synaptic 5-HT but require autoreceptor desensitisation for therapeutic effect.',
      de: 'Der Nucleus raphe dorsalis ist der groesste serotonerge Hirnstammkern und Hauptquelle des 5-HT fuer das Vorderhirn — einschliesslich praefrontalem Kortex, Striatum, Amygdala und Hippokampus. Seine Neurone feuern tonisch im Wachzustand, fast nicht im REM-Schlaf, und modulieren Stimmung, Angst, Impulskontrolle und Schmerz. Eine reduzierte DRN-Funktion ist Teil der Monoamin-Hypothese der Depression; SSRI erhoehen initial das synaptische 5-HT, benoetigen aber eine Autorezeptor-Desensibilisierung fuer den therapeutischen Effekt.',
    },
    function: {
      en: 'Forebrain serotonin supply, mood / arousal modulation',
      de: 'Serotonin-Versorgung Vorderhirn, Stimmungs-/Wachheitsmodulation',
    },
    facts: [
      { en: 'Largest 5-HT nucleus', de: 'Groesster 5-HT-Kern' },
      { en: 'Almost silent during REM sleep', de: 'Fast still im REM-Schlaf' },
      { en: '5-HT1A autoreceptors regulate firing', de: '5-HT1A-Autorezeptoren regulieren Feuerrate' },
    ],
  },

  'raphe-median': {
    id: 'raphe-median',
    category: 'brain-region',
    name: { en: 'Median Raphe Nucleus (MRN)', de: 'Nucleus raphe medianus (MRN)' },
    shortDesc: {
      en: '5-HT projections preferentially to hippocampus + septum.',
      de: '5-HT-Projektionen bevorzugt zu Hippokampus + Septum.',
    },
    longDesc: {
      en: 'The median raphe nucleus lies just rostral to the dorsal raphe and provides serotonergic innervation that is biased toward the hippocampus, septum and medial prefrontal cortex. MRN neurons influence theta-rhythm pacing and behavioural inhibition / coping with stress. Together with DRN they shape the global serotonin tone underlying emotional and cognitive regulation.',
      de: 'Der Nucleus raphe medianus liegt direkt rostral des dorsalen Raphekerns und liefert eine serotonerge Innervation, die bevorzugt Hippokampus, Septum und medialen praefrontalen Kortex erreicht. MRN-Neurone beeinflussen die Theta-Rhythmus-Taktung und Verhaltensinhibition / Stressbewaeltigung. Zusammen mit dem DRN praegen sie den globalen Serotonin-Tonus emotionaler und kognitiver Regulation.',
    },
    function: {
      en: 'Hippocampal 5-HT supply, theta modulation',
      de: 'Hippokampale 5-HT-Versorgung, Theta-Modulation',
    },
    facts: [
      { en: 'Modulates hippocampal theta rhythm', de: 'Moduliert hippokampale Theta-Aktivitaet' },
      { en: 'Complementary to DRN function', de: 'Komplementaer zur DRN-Funktion' },
      { en: 'Septohippocampal target preference', de: 'Bevorzugt septohippokampales Ziel' },
    ],
  },

  'basal-forebrain-nbm': {
    id: 'basal-forebrain-nbm',
    category: 'brain-region',
    name: { en: 'Nucleus Basalis Meynert (NBM)', de: 'Nucleus basalis Meynert (NBM)' },
    shortDesc: {
      en: 'Cholinergic projections to neocortex; degenerates in AD.',
      de: 'Cholinerge Projektionen zum Neokortex; Degeneration bei Mb. Alzheimer.',
    },
    longDesc: {
      en: 'The nucleus basalis Meynert (NBM, basal forebrain) is the major source of cholinergic innervation to the neocortex. Its acetylcholine release boosts cortical signal-to-noise during attention and learning, modulates plasticity, and is essential for cortical activation states. NBM neurons selectively degenerate early in Alzheimer\'s disease — the rationale for AChE inhibitor therapy (donepezil, rivastigmine, galantamine), which raises synaptic ACh levels.',
      de: 'Der Nucleus basalis Meynert (NBM, basales Vorderhirn) ist die Hauptquelle der cholinergen Innervation des Neokortex. Sein Acetylcholin verbessert das kortikale Signal-Rausch-Verhaeltnis bei Aufmerksamkeit und Lernen, moduliert Plastizitaet und ist essentiell fuer kortikale Aktivierungszustaende. NBM-Neurone degenerieren bei Mb. Alzheimer selektiv frueh — Grundlage der AChE-Hemmer-Therapie (Donepezil, Rivastigmin, Galantamin), die synaptisches ACh erhoeht.',
    },
    function: {
      en: 'Cortical ACh tone, attention, plasticity',
      de: 'Kortikaler ACh-Tonus, Aufmerksamkeit, Plastizitaet',
    },
    facts: [
      { en: 'Main cholinergic source for cortex', de: 'Haupt-cholinerge Quelle fuer Kortex' },
      { en: 'Selective early loss in AD', de: 'Selektiver Frueh-Verlust bei Alzheimer' },
      { en: 'Target of AChE-inhibitor therapy', de: 'Ziel der AChE-Hemmer-Therapie' },
    ],
  },

  'striatum': {
    id: 'striatum',
    category: 'brain-region',
    name: { en: 'Striatum (Caudate + Putamen)', de: 'Striatum (Caudatus + Putamen)' },
    shortDesc: {
      en: 'Major basal ganglia input nucleus; hub of DA + Glu + GABA microcircuits.',
      de: 'Haupt-Eingangsstation der Basalganglien; Knoten von DA-, Glu- und GABA-Mikronetzen.',
    },
    longDesc: {
      en: 'The striatum (dorsal: caudate + putamen; ventral: nucleus accumbens) is the principal input station of the basal ganglia. It receives massive glutamatergic input from cortex and thalamus, dopaminergic modulation from SNc / VTA, and consists predominantly of GABAergic medium spiny neurons (MSNs). D1-MSNs form the direct pathway (movement promotion), D2-MSNs the indirect pathway (movement inhibition). Imbalances of these pathways underlie Parkinson\'s, Huntington\'s, OCD and addiction.',
      de: 'Das Striatum (dorsal: Caudatus + Putamen; ventral: Nucleus accumbens) ist die Haupt-Eingangsstation der Basalganglien. Es erhaelt massiven glutamatergen Input aus Kortex und Thalamus, dopaminerge Modulation aus SNc/VTA und besteht vorwiegend aus GABAergen Medium-Spiny-Neuronen (MSN). D1-MSN bilden den direkten Pfad (Bewegungsfoerderung), D2-MSN den indirekten Pfad (Bewegungshemmung). Eine Imbalance dieser Pfade liegt Mb. Parkinson, Chorea Huntington, Zwangsstoerung und Sucht zugrunde.',
    },
    function: {
      en: 'Action selection via direct / indirect pathway balance',
      de: 'Handlungsauswahl ueber Balance direkter / indirekter Pfad',
    },
    facts: [
      { en: 'D1 direct vs D2 indirect MSNs', de: 'D1-direkt vs. D2-indirekt MSN' },
      { en: '~95% MSNs, ~5% interneurons', de: '~95% MSN, ~5% Interneurone' },
      { en: 'Receives nigrostriatal DA', de: 'Empfaengt nigrostriatales DA' },
    ],
  },

  'cerebellum': {
    id: 'cerebellum',
    category: 'brain-region',
    name: { en: 'Cerebellum', de: 'Kleinhirn' },
    shortDesc: {
      en: 'Motor coordination, motor learning; climbing-fibre teaching signal.',
      de: 'Motorische Koordination, motorisches Lernen; Kletterfaser-Lehrsignal.',
    },
    longDesc: {
      en: 'The cerebellum sits behind the brainstem and contains more neurons than the rest of the brain combined, dominated by tiny granule cells. Mossy-fibre and parallel-fibre input drive Purkinje cells, the sole cerebellar cortex output. Climbing fibres from the inferior olive carry an error / teaching signal that adjusts parallel-fibre → Purkinje synapses through long-term depression — the cellular basis of motor learning. Beyond classical motor coordination, the cerebellum participates in cognitive timing and language.',
      de: 'Das Kleinhirn liegt hinter dem Hirnstamm und enthaelt mehr Neurone als der Rest des Gehirns zusammen, dominiert von winzigen Koernerzellen. Moos- und Parallelfaser-Input erregen Purkinje-Zellen, den einzigen Ausgang der Kleinhirnrinde. Kletterfasern aus der unteren Olive liefern ein Fehler-/Lehrsignal, das Parallelfaser-Purkinje-Synapsen durch Langzeitdepression anpasst — zellulaere Grundlage motorischen Lernens. Ueber die klassische Motorik hinaus ist das Kleinhirn an kognitivem Timing und Sprache beteiligt.',
    },
    function: {
      en: 'Coordination, motor learning, internal timing',
      de: 'Koordination, motorisches Lernen, internes Timing',
    },
    facts: [
      { en: '>50% of brain neurons', de: '>50% aller Hirnneurone' },
      { en: 'Climbing fibres = error signal', de: 'Kletterfasern = Fehlersignal' },
      { en: 'LTD at PF→PC synapses underlies motor learning', de: 'LTD an PF→PC-Synapsen kodiert motorisches Lernen' },
    ],
  },

  'hypothalamus-tmn': {
    id: 'hypothalamus-tmn',
    category: 'brain-region',
    name: { en: 'Tuberomammillary Nucleus (TMN)', de: 'Nucleus tuberomammillaris (TMN)' },
    shortDesc: {
      en: 'Histaminergic neurons in posterior hypothalamus → cortex (wakefulness).',
      de: 'Histaminerge Neurone im posterioren Hypothalamus → Kortex (Wachheit).',
    },
    longDesc: {
      en: 'The tuberomammillary nucleus (TMN) of the posterior hypothalamus contains essentially all histaminergic neurons of the brain. Their wide projections to cortex, thalamus and brainstem are crucial for wakefulness; firing is highest during waking and silent during REM sleep. First-generation H1 antihistamines cross the blood-brain barrier and cause sedation by blocking this system. Loss of orexin input from lateral hypothalamus contributes to narcolepsy.',
      de: 'Der Nucleus tuberomammillaris (TMN) des posterioren Hypothalamus beherbergt praktisch alle histaminergen Neurone des Gehirns. Ihre weiten Projektionen zu Kortex, Thalamus und Hirnstamm sind essentiell fuer die Wachheit; das Feuern ist im Wachzustand maximal und im REM-Schlaf still. H1-Antihistaminika der ersten Generation passieren die Blut-Hirn-Schranke und sedieren durch Blockade dieses Systems. Der Verlust von Orexin-Input aus dem lateralen Hypothalamus traegt zur Narkolepsie bei.',
    },
    function: {
      en: 'Histaminergic wakefulness drive',
      de: 'Histaminerger Wachheitstrieb',
    },
    facts: [
      { en: 'All brain histamine neurons', de: 'Alle Histamin-Neurone des Hirns' },
      { en: 'H1 sedation = first-generation antihistamines', de: 'H1-Sedation = Antihistaminika 1. Generation' },
      { en: 'Silent during REM sleep', de: 'Still im REM-Schlaf' },
    ],
  },

  'thalamus': {
    id: 'thalamus',
    category: 'brain-region',
    name: { en: 'Thalamus', de: 'Thalamus' },
    shortDesc: {
      en: 'Sensory + motor relay; T-type Ca²⁺ bursts power sleep spindles.',
      de: 'Sensorisches + motorisches Relais; T-Typ-Ca²⁺-Bursts erzeugen Schlafspindeln.',
    },
    longDesc: {
      en: 'The thalamus is the brain\'s central relay nucleus: nearly all sensory information (except smell) is routed through specific thalamic nuclei to the corresponding cortex, and motor / cognitive loops include thalamic stations as well. Thalamic neurons switch firing modes between tonic relay and rhythmic burst mode driven by T-type (Cav3) calcium channels — bursts during slow-wave sleep generate sleep spindles. Reciprocal thalamo-cortico-thalamic loops are central to attention, consciousness and absence epilepsy.',
      de: 'Der Thalamus ist das zentrale Relais des Gehirns: nahezu alle sensorischen Informationen (ausser dem Riechen) werden ueber spezifische Thalamuskerne zur jeweiligen Kortexregion weitergeleitet, und auch motorische/kognitive Schleifen enthalten thalamische Stationen. Thalamus-Neurone wechseln zwischen tonischem Relais- und rhythmischem Burst-Modus, getrieben durch T-Typ- (Cav3-) Calciumkanaele — Bursts im Tiefschlaf erzeugen Schlafspindeln. Reziproke thalamo-kortiko-thalamische Schleifen sind zentral fuer Aufmerksamkeit, Bewusstsein und Absence-Epilepsie.',
    },
    function: {
      en: 'Relay, gating, rhythmic synchronisation',
      de: 'Relais, Gating, rhythmische Synchronisation',
    },
    facts: [
      { en: 'T-type Cav3 calcium channels drive bursts', de: 'T-Typ-Cav3-Calciumkanaele treiben Bursts' },
      { en: 'Sleep spindles arise here', de: 'Schlafspindeln entstehen hier' },
      { en: 'Reticular nucleus = GABAergic shell', de: 'Reticulaerer Kern = GABAerge Huelle' },
    ],
  },

  'brainstem': {
    id: 'brainstem',
    category: 'brain-region',
    name: { en: 'Brainstem', de: 'Hirnstamm' },
    shortDesc: {
      en: 'Vital functions; cranial-nerve nuclei; respiratory + cardiovascular centres.',
      de: 'Vitale Funktionen; Hirnnervenkerne; Atem- und Kreislaufzentren.',
    },
    longDesc: {
      en: 'The brainstem (midbrain, pons, medulla) houses the cranial-nerve motor and sensory nuclei (III-XII), the reticular formation, and vital centres for respiration, cardiovascular control and arousal. It hosts the major neuromodulatory nuclei — VTA, SN, locus coeruleus, raphe, NBM (basal forebrain projects from there). Lesions here are often lethal because they affect the vital centres or cranial nerves and the descending / ascending fibre tracts that pass through.',
      de: 'Der Hirnstamm (Mittelhirn, Pons, Medulla oblongata) beherbergt die motorischen und sensorischen Hirnnervenkerne (III-XII), die Formatio reticularis sowie die vitalen Zentren fuer Atmung, Kreislauf und Vigilanz. Er enthaelt die wichtigsten neuromodulatorischen Kerne — VTA, SN, Locus coeruleus, Raphe (NBM gehoert ans basale Vorderhirn). Laesionen hier sind oft letal, da vitale Zentren bzw. Hirnnerven und die durchziehenden absteigenden / aufsteigenden Bahnen betroffen sind.',
    },
    function: {
      en: 'Vital homeostasis, cranial-nerve I/O, modulatory hub',
      de: 'Vitale Homoeostase, Hirnnerven-I/O, modulatorischer Knoten',
    },
    facts: [
      { en: 'Cranial nerves III-XII originate here', de: 'Hirnnerven III-XII entspringen hier' },
      { en: 'Pre-Bötzinger complex: respiratory rhythm', de: 'Praeboetzinger-Komplex: Atemrhythmus' },
      { en: 'Hosts most monoaminergic nuclei', de: 'Beherbergt die meisten monoaminergen Kerne' },
    ],
  },

  'dorsal-horn': {
    id: 'dorsal-horn',
    category: 'brain-region',
    name: { en: 'Spinal Cord Dorsal Horn', de: 'Hinterhorn des Rueckenmarks' },
    shortDesc: {
      en: 'Pain processing; opioid + GABA + glycine modulation.',
      de: 'Schmerzverarbeitung; Opioid- + GABA- + Glycin-Modulation.',
    },
    longDesc: {
      en: 'The dorsal horn of the spinal cord is the entry station for somatosensory information, especially nociceptive (pain) signals from primary afferents (Aδ, C fibres). Lamina I and II (substantia gelatinosa) are central for pain modulation: descending serotonergic, noradrenergic and endogenous-opioid pathways, plus local GABA / glycine interneurons, gate transmission to the brain. μ-opioid agonists (morphine) act both pre- and post-synaptically here to inhibit nociceptive transmission.',
      de: 'Das Hinterhorn des Rueckenmarks ist die Eintrittsstation fuer somatosensorische Informationen, insbesondere fuer nozizeptive (schmerzhafte) Signale primaerer Afferenzen (Aδ, C-Fasern). Lamina I und II (Substantia gelatinosa) sind zentral fuer die Schmerzmodulation: absteigende serotonerge, noradrenerge und endogen-opioide Bahnen sowie lokale GABA-/Glycin-Interneurone gaten die Weiterleitung ans Gehirn. μ-Opioid-Agonisten (Morphin) wirken hier prae- und postsynaptisch und hemmen die nozizeptive Uebertragung.',
    },
    function: {
      en: 'Nociceptive gating, descending pain modulation',
      de: 'Nozizeptives Gating, absteigende Schmerzmodulation',
    },
    facts: [
      { en: 'Lamina I/II = substantia gelatinosa', de: 'Lamina I/II = Substantia gelatinosa' },
      { en: 'μ-Opioid hot spot for analgesia', de: 'μ-Opioid-Hotspot der Analgesie' },
      { en: 'Glycine + GABA tonic inhibition', de: 'Glycin + GABA tonische Inhibition' },
    ],
  },

  // ============================================================
  // ====== Neuron structures (category: 'neuron-structure') ====
  // ============================================================
  'presynaptic-terminal': {
    id: 'presynaptic-terminal',
    category: 'neuron-structure',
    name: { en: 'Presynaptic Terminal', de: 'Praesynaptisches Terminal' },
    shortDesc: {
      en: 'Axonal bouton releasing neurotransmitter on Ca²⁺ entry.',
      de: 'Axonaler Endknopf, der bei Ca²⁺-Einstrom Neurotransmitter freisetzt.',
    },
    longDesc: {
      en: 'The presynaptic terminal (bouton) is the axonal swelling where chemical transmission occurs. It contains synaptic vesicles, an active zone with voltage-gated Cav channels, mitochondria for ATP, and the proteins for release, recycling and reuptake. Action potentials open Cav channels; the resulting Ca²⁺ microdomain triggers SNARE-mediated vesicle fusion within microseconds.',
      de: 'Das praesynaptische Terminal (Endknopf) ist die axonale Auftreibung, an der die chemische Uebertragung stattfindet. Es enthaelt synaptische Vesikel, eine aktive Zone mit spannungsabhaengigen Cav-Kanaelen, Mitochondrien fuer ATP sowie Proteine fuer Freisetzung, Recycling und Wiederaufnahme. Aktionspotenziale oeffnen die Cav-Kanaele; die entstehende Ca²⁺-Mikrodomaene triggert die SNARE-vermittelte Vesikelfusion innerhalb von Mikrosekunden.',
    },
    function: {
      en: 'Ca²⁺-triggered transmitter release',
      de: 'Ca²⁺-getriggerte Transmitterfreisetzung',
    },
    facts: [
      { en: '~µs Ca²⁺ → fusion latency', de: '~µs Ca²⁺ → Fusionslatenz' },
      { en: 'Houses active zone + reserve pool', de: 'Beherbergt aktive Zone + Reserve-Pool' },
    ],
  },

  'postsynaptic-spine': {
    id: 'postsynaptic-spine',
    category: 'neuron-structure',
    name: { en: 'Postsynaptic Spine', de: 'Postsynaptischer Dornfortsatz' },
    shortDesc: {
      en: 'Tiny dendritic protrusion bearing receptors at glutamatergic synapses.',
      de: 'Winzige dendritische Ausstuelpung mit Rezeptoren glutamaterger Synapsen.',
    },
    longDesc: {
      en: 'Dendritic spines are micron-sized protrusions on the dendrites of pyramidal and Purkinje neurons. Each spine head holds the postsynaptic density (PSD) of one excitatory synapse, packed with AMPA + NMDA receptors and signalling scaffolds (PSD-95, SHANK). Their narrow neck biochemically isolates the synapse and shapes calcium / signalling compartments; spine plasticity (growth, shrinkage) is the structural basis of LTP / LTD.',
      de: 'Dendritische Dornfortsaetze sind mikrometergrosse Ausstuelpungen an den Dendriten von Pyramiden- und Purkinje-Zellen. Jeder Spine-Kopf traegt die postsynaptische Dichte (PSD) einer erregenden Synapse, dicht gepackt mit AMPA- und NMDA-Rezeptoren sowie Signalgeruesten (PSD-95, SHANK). Ihr enger Hals isoliert die Synapse biochemisch und formt Calcium-/Signal-Kompartimente; Spine-Plastizitaet (Wachstum, Schrumpfung) ist strukturelle Basis von LTP / LTD.',
    },
    function: {
      en: 'Excitatory synapse compartment, plasticity',
      de: 'Kompartiment erregender Synapsen, Plastizitaet',
    },
    facts: [
      { en: 'Holds the PSD with AMPA + NMDA', de: 'Enthaelt PSD mit AMPA + NMDA' },
      { en: 'Spine size correlates with synaptic strength', de: 'Spine-Groesse korreliert mit Synapsenstaerke' },
    ],
  },

  'synaptic-vesicle': {
    id: 'synaptic-vesicle',
    category: 'neuron-structure',
    name: { en: 'Synaptic Vesicle', de: 'Synaptisches Vesikel' },
    shortDesc: {
      en: '~40 nm membrane sac storing neurotransmitter for release.',
      de: '~40 nm Membranblase, speichert Neurotransmitter zur Freisetzung.',
    },
    longDesc: {
      en: 'Synaptic vesicles are ~40 nm spherical membrane organelles in the presynaptic terminal that store neurotransmitter at high concentration. Vesicular transporters (vGlut, vGAT, VMAT2, vAChT) load transmitter using a proton gradient established by a vacuolar H⁺-ATPase. Upon Ca²⁺-triggered fusion, vesicles release their content into the synaptic cleft and are then recycled via clathrin-mediated endocytosis or kiss-and-run.',
      de: 'Synaptische Vesikel sind ~40 nm grosse, kugelfoermige Membranorganellen im praesynaptischen Terminal, die Neurotransmitter in hoher Konzentration speichern. Vesikulaere Transporter (vGlut, vGAT, VMAT2, vAChT) beladen das Vesikel mit Hilfe eines Protonengradienten, den eine vakuolaere H⁺-ATPase aufbaut. Nach Ca²⁺-getriggerter Fusion entlaeren die Vesikel ihren Inhalt in den synaptischen Spalt und werden ueber Clathrin-vermittelte Endozytose oder Kiss-and-Run recycled.',
    },
    function: {
      en: 'Transmitter storage + quantal release',
      de: 'Transmitterspeicherung + quantale Freisetzung',
    },
    facts: [
      { en: '~40 nm diameter', de: '~40 nm Durchmesser' },
      { en: 'Loaded by vesicular transporters via ΔpH', de: 'Beladung ueber vesikulaere Transporter via ΔpH' },
    ],
  },

  'axon': {
    id: 'axon',
    category: 'neuron-structure',
    name: { en: 'Axon', de: 'Axon' },
    shortDesc: {
      en: 'Single neuronal process conducting action potentials.',
      de: 'Einzelner Neuronfortsatz fuer die Aktionspotenzialleitung.',
    },
    longDesc: {
      en: 'The axon is the single, often very long process of a neuron specialised for fast signal transmission. Action potentials are initiated at the axon initial segment (high Nav density) and propagate along the axon — saltatorily in myelinated axons, continuously in unmyelinated ones. Axonal transport via kinesin (anterograde) and dynein (retrograde) on microtubules supplies organelles, vesicles and signalling factors over distances up to a metre.',
      de: 'Das Axon ist der einzelne, oft sehr lange Neuronfortsatz, spezialisiert auf schnelle Signalweiterleitung. Aktionspotenziale werden am Axonhuegel (hohe Nav-Dichte) ausgeloest und entlang des Axons fortgeleitet — saltatorisch bei Myelinisierung, kontinuierlich bei unmyelinisierten Axonen. Axonaler Transport per Kinesin (anterograd) und Dynein (retrograd) auf Mikrotubuli versorgt das Axon ueber Distanzen bis zu einem Meter mit Organellen, Vesikeln und Signalstoffen.',
    },
    function: {
      en: 'Action potential conduction, axonal transport',
      de: 'Aktionspotenzialleitung, axonaler Transport',
    },
    facts: [
      { en: 'AIS: highest Nav density of the neuron', de: 'AIS: hoechste Nav-Dichte des Neurons' },
      { en: 'Conduction speed up to ~120 m/s (myelinated)', de: 'Leitgeschwindigkeit bis ~120 m/s (myelinisiert)' },
    ],
  },

  'dendrite': {
    id: 'dendrite',
    category: 'neuron-structure',
    name: { en: 'Dendrite', de: 'Dendrit' },
    shortDesc: {
      en: 'Branched neuronal process receiving and integrating synaptic input.',
      de: 'Verzweigter Neuronfortsatz, der synaptische Eingaenge empfaengt und integriert.',
    },
    longDesc: {
      en: 'Dendrites are the branched receptive processes of a neuron. They carry the postsynaptic machinery (receptors, signalling complexes), often on dendritic spines, and integrate thousands of EPSPs and IPSPs in space and time. Active dendritic conductances (NMDA spikes, dendritic Na⁺ / Ca²⁺ spikes) make dendrites computational subunits, not just passive cables. Dendritic morphology is plastic and disease-sensitive (e.g. spine loss in schizophrenia).',
      de: 'Dendriten sind die verzweigten, empfangenden Fortsaetze eines Neurons. Sie tragen die postsynaptische Maschinerie (Rezeptoren, Signalkomplexe), oft auf dendritischen Dornfortsaetzen, und integrieren Tausende von EPSPs und IPSPs raeumlich und zeitlich. Aktive dendritische Leitfaehigkeiten (NMDA-Spikes, dendritische Na⁺-/Ca²⁺-Spikes) machen Dendriten zu Recheneinheiten, nicht zu passiven Kabeln. Die dendritische Morphologie ist plastisch und krankheitsempfindlich (z.B. Spine-Verlust bei Schizophrenie).',
    },
    function: {
      en: 'Synaptic input + integration',
      de: 'Synaptischer Input + Integration',
    },
    facts: [
      { en: 'Active conductances → dendritic spikes', de: 'Aktive Leitfaehigkeiten → dendritische Spikes' },
      { en: 'Spine loss in schizophrenia', de: 'Spine-Verlust bei Schizophrenie' },
    ],
  },

  'soma': {
    id: 'soma',
    category: 'neuron-structure',
    name: { en: 'Soma (Cell Body)', de: 'Soma (Zellkoerper)' },
    shortDesc: {
      en: 'Neuronal cell body containing nucleus and biosynthetic machinery.',
      de: 'Neuronaler Zellkoerper mit Zellkern und biosynthetischer Maschinerie.',
    },
    longDesc: {
      en: 'The soma houses the neuron\'s nucleus, rough ER (Nissl bodies), Golgi and most ribosomes — the centre of protein synthesis for the entire cell. Its membrane integrates EPSPs and IPSPs from dendrites; if depolarisation at the axon initial segment crosses threshold, an action potential is fired. Somatic size and Nissl-body density vary with neuronal type (e.g. large in motor neurons).',
      de: 'Das Soma beherbergt den Zellkern, das raue ER (Nissl-Schollen), den Golgi und den Grossteil der Ribosomen — Zentrum der Proteinbiosynthese der gesamten Zelle. Seine Membran integriert EPSPs und IPSPs aus den Dendriten; ueberschreitet die Depolarisation am Axonhuegel die Schwelle, wird ein Aktionspotenzial ausgeloest. Soma-Groesse und Nissl-Schollen-Dichte variieren mit Neuronentyp (z.B. gross bei Motoneuronen).',
    },
    function: {
      en: 'Biosynthesis, signal integration',
      de: 'Biosynthese, Signalintegration',
    },
    facts: [
      { en: 'Nissl bodies = rough ER stacks', de: 'Nissl-Schollen = raue-ER-Stapel' },
      { en: 'Action potentials initiate at axon hillock / AIS', de: 'AP-Initiierung am Axonhuegel / AIS' },
    ],
  },

  'myelin': {
    id: 'myelin',
    category: 'neuron-structure',
    name: { en: 'Myelin Sheath', de: 'Myelinscheide' },
    shortDesc: {
      en: 'Lipid-rich axonal insulation enabling saltatory conduction.',
      de: 'Lipidreiche Axonisolation fuer saltatorische Erregungsleitung.',
    },
    longDesc: {
      en: 'Myelin is a multi-lamellar lipid sheath wrapped around axons by oligodendrocytes (CNS) or Schwann cells (PNS). It increases membrane resistance and decreases capacitance, enabling rapid saltatory conduction between nodes of Ranvier. Demyelination (multiple sclerosis, Guillain-Barré) slows or blocks conduction and can later cause axonal damage.',
      de: 'Myelin ist eine multilamellaere Lipidschicht, die Axone umhuellt — gebildet durch Oligodendrozyten (ZNS) oder Schwann-Zellen (PNS). Sie erhoeht den Membranwiderstand und senkt die Kapazitaet, was eine schnelle saltatorische Erregungsleitung zwischen den Ranvierschen Schnuerringen erlaubt. Demyelinisierung (Multiple Sklerose, Guillain-Barré) verlangsamt oder blockiert die Leitung und schaedigt langfristig das Axon.',
    },
    function: {
      en: 'Electrical insulation, saltatory conduction',
      de: 'Elektrische Isolation, saltatorische Leitung',
    },
    facts: [
      { en: 'CNS: oligodendrocytes / PNS: Schwann cells', de: 'ZNS: Oligodendrozyten / PNS: Schwann-Zellen' },
      { en: 'Demyelination underlies MS', de: 'Demyelinisierung ist Grundlage der MS' },
    ],
  },

  'node-of-ranvier': {
    id: 'node-of-ranvier',
    category: 'neuron-structure',
    name: { en: 'Node of Ranvier', de: 'Ranvierscher Schnuerring' },
    shortDesc: {
      en: 'Unmyelinated axon segment packed with Nav for spike regeneration.',
      de: 'Unmyelinisierter Axonabschnitt, dicht mit Nav fuer AP-Regeneration besetzt.',
    },
    longDesc: {
      en: 'Nodes of Ranvier are short (~1 µm) unmyelinated segments of an axon between successive myelin sheaths. The nodal membrane is densely populated with voltage-gated Na⁺ channels (Nav1.6) — and flanked by Kv7 channels — to regenerate the action potential, while the internodal myelin lets the depolarisation jump (saltatory conduction) at speeds up to ~120 m/s.',
      de: 'Ranviersche Schnuerringe sind kurze (~1 µm) unmyelinisierte Axonabschnitte zwischen aufeinander folgenden Myelinscheiden. Die Knotenmembran ist dicht mit spannungsabhaengigen Na⁺-Kanaelen (Nav1.6) besetzt — und von Kv7-Kanaelen flankiert —, um das Aktionspotenzial zu regenerieren, waehrend das internodale Myelin die Depolarisation springen laesst (saltatorische Leitung) mit bis zu ~120 m/s.',
    },
    function: {
      en: 'AP regeneration site',
      de: 'AP-Regenerationsstelle',
    },
    facts: [
      { en: 'Nav1.6 dominant nodal isoform', de: 'Nav1.6 ist dominante Knoten-Isoform' },
      { en: '~1 µm length', de: '~1 µm Laenge' },
    ],
  },

  'snare-complex': {
    id: 'snare-complex',
    category: 'neuron-structure',
    name: { en: 'SNARE Complex', de: 'SNARE-Komplex' },
    shortDesc: {
      en: 'Four-helix bundle that fuses vesicle and presynaptic membranes.',
      de: 'Vier-Helix-Buendel, das Vesikel- und praesynaptische Membran fusioniert.',
    },
    longDesc: {
      en: 'The SNARE complex is the molecular machine of vesicle fusion. v-SNARE synaptobrevin (on the vesicle) zippers with t-SNAREs syntaxin-1 and SNAP-25 (on the plasma membrane) into a four-helix bundle that pulls the membranes together. Synaptotagmin-1 acts as the Ca²⁺ sensor, triggering fast fusion within microseconds. Botulinum and tetanus toxins are zinc-proteases that cleave SNAREs and block transmitter release.',
      de: 'Der SNARE-Komplex ist die molekulare Fusionsmaschine. Das v-SNARE Synaptobrevin (am Vesikel) reisst mit den t-SNAREs Syntaxin-1 und SNAP-25 (an der Plasmamembran) in ein Vier-Helix-Buendel zusammen, das die Membranen aneinanderzieht. Synaptotagmin-1 fungiert als Ca²⁺-Sensor und triggert die schnelle Fusion innerhalb von Mikrosekunden. Botulinum- und Tetanus-Toxine sind Zink-Proteasen, die SNAREs spalten und die Transmitterfreisetzung blockieren.',
    },
    function: {
      en: 'Membrane fusion → transmitter release',
      de: 'Membranfusion → Transmitterfreisetzung',
    },
    facts: [
      { en: 'Synaptotagmin-1 = Ca²⁺ sensor', de: 'Synaptotagmin-1 = Ca²⁺-Sensor' },
      { en: 'BoNT / TeNT cleave SNAREs', de: 'BoNT / TeNT spalten SNAREs' },
    ],
  },

  'postsynaptic-density': {
    id: 'postsynaptic-density',
    category: 'neuron-structure',
    name: { en: 'Postsynaptic Density (PSD)', de: 'Postsynaptische Dichte (PSD)' },
    shortDesc: {
      en: 'Electron-dense scaffold beneath excitatory postsynaptic membrane.',
      de: 'Elektronendichtes Geruest unter der erregenden postsynaptischen Membran.',
    },
    longDesc: {
      en: 'The postsynaptic density (PSD) is an electron-dense protein scaffold beneath the postsynaptic membrane of excitatory synapses. Its core scaffold proteins (PSD-95, SHANK, Homer) anchor AMPA / NMDA receptors, organise downstream signalling (CaMKII), and control synaptic strength via AMPA receptor trafficking. PSD genes (e.g. SHANK3) are repeatedly implicated in autism spectrum disorders.',
      de: 'Die postsynaptische Dichte (PSD) ist ein elektronendichtes Proteingeruest unter der postsynaptischen Membran erregender Synapsen. Ihre zentralen Geruestproteine (PSD-95, SHANK, Homer) verankern AMPA-/NMDA-Rezeptoren, organisieren das nachgeschaltete Signaling (CaMKII) und steuern die synaptische Staerke ueber AMPA-Rezeptor-Trafficking. PSD-Gene (z.B. SHANK3) sind wiederholt mit der Autismus-Spektrum-Stoerung in Verbindung gebracht worden.',
    },
    function: {
      en: 'Receptor anchoring, signalling integration',
      de: 'Rezeptorverankerung, Signalintegration',
    },
    facts: [
      { en: 'PSD-95: master scaffold', de: 'PSD-95: Master-Geruestprotein' },
      { en: 'SHANK3 → autism', de: 'SHANK3 → Autismus' },
    ],
  },

  'synaptic-cleft': {
    id: 'synaptic-cleft',
    category: 'neuron-structure',
    name: { en: 'Synaptic Cleft', de: 'Synaptischer Spalt' },
    shortDesc: {
      en: '~20-40 nm extracellular gap between pre- and postsynaptic membranes.',
      de: '~20-40 nm extrazellulaerer Spalt zwischen prae- und postsynaptischer Membran.',
    },
    longDesc: {
      en: 'The synaptic cleft is the narrow extracellular space (typically 20-40 nm) separating pre- and postsynaptic membranes. Released neurotransmitter diffuses across it within microseconds and binds postsynaptic receptors. Trans-synaptic adhesion proteins (neurexin-neuroligin, cadherins) bridge the cleft, align pre- and post-synaptic specialisations and organise extracellular components essential for synapse identity.',
      de: 'Der synaptische Spalt ist der schmale extrazellulaere Raum (typisch 20-40 nm) zwischen prae- und postsynaptischer Membran. Freigesetzter Neurotransmitter diffundiert innerhalb von Mikrosekunden hindurch und bindet an postsynaptische Rezeptoren. Trans-synaptische Adhaesionsproteine (Neurexin-Neuroligin, Cadherine) ueberbruecken den Spalt, richten prae- und postsynaptische Spezialisierungen aus und organisieren extrazellulaere Komponenten, die fuer die Synapsenidentitaet essenziell sind.',
    },
    function: {
      en: 'Diffusion gap + alignment scaffold',
      de: 'Diffusionsspalt + Ausrichtungs-Geruest',
    },
    facts: [
      { en: '20-40 nm wide', de: '20-40 nm breit' },
      { en: 'Neurexin-Neuroligin alignment', de: 'Neurexin-Neuroligin-Verbindung' },
    ],
  },

  'active-zone': {
    id: 'active-zone',
    category: 'neuron-structure',
    name: { en: 'Active Zone', de: 'Aktive Zone' },
    shortDesc: {
      en: 'Specialised presynaptic region for vesicle docking + Ca²⁺ entry.',
      de: 'Spezialisierte praesynaptische Region fuer Vesikeldocking + Ca²⁺-Einstrom.',
    },
    longDesc: {
      en: 'The active zone is the precisely organised presynaptic membrane patch where vesicles dock, prime, and fuse. Cytomatrix proteins (RIM, RIM-BP, Munc13, ELKS, bassoon, piccolo) tether vesicles next to clusters of voltage-gated Cav2 channels — putting the Ca²⁺ source within nanometres of the SNARE complex, which makes release fast and tightly Ca²⁺-coupled.',
      de: 'Die aktive Zone ist der praezise organisierte praesynaptische Membranbereich, an dem Vesikel docken, primen und fusionieren. Zytomatrix-Proteine (RIM, RIM-BP, Munc13, ELKS, Bassoon, Piccolo) verankern Vesikel direkt neben Clustern spannungsabhaengiger Cav2-Kanaele — die Ca²⁺-Quelle liegt nur Nanometer vom SNARE-Komplex entfernt, was die Freisetzung schnell und eng Ca²⁺-gekoppelt macht.',
    },
    function: {
      en: 'Vesicle docking + tight Ca²⁺ coupling',
      de: 'Vesikeldocking + enge Ca²⁺-Kopplung',
    },
    facts: [
      { en: 'RIM / Munc13 / Bassoon scaffold', de: 'RIM / Munc13 / Bassoon-Geruest' },
      { en: 'Cav2 channels co-localised', de: 'Cav2-Kanaele kolokalisiert' },
    ],
  },

  'astrocyte': {
    id: 'astrocyte',
    category: 'neuron-structure',
    name: { en: 'Astrocyte', de: 'Astrozyt' },
    shortDesc: {
      en: 'Star-shaped glia: K⁺ buffering, glutamate uptake, BBB.',
      de: 'Sternfoermige Glia: K⁺-Pufferung, Glutamat-Aufnahme, BHS.',
    },
    longDesc: {
      en: 'Astrocytes are the most abundant glial cells of the CNS. Their fine processes ensheath synapses ("tripartite synapse"), buffer extracellular K⁺ via Kir4.1, take up synaptic glutamate via EAAT1/2 (preventing excitotoxicity) and release gliotransmitters (glutamate, ATP, D-serine). Astrocytic endfeet contact capillaries and are key components of the blood-brain barrier and neurovascular coupling.',
      de: 'Astrozyten sind die haeufigsten Gliazellen des ZNS. Ihre feinen Fortsaetze umhuellen Synapsen ("tripartite Synapse"), puffern extrazellulaeres K⁺ ueber Kir4.1, nehmen synaptisches Glutamat ueber EAAT1/2 auf (Schutz vor Exzitotoxizitaet) und setzen Gliotransmitter (Glutamat, ATP, D-Serin) frei. Astrozyten-Endfuesschen kontaktieren Kapillaren und sind Schluesselkomponenten der Blut-Hirn-Schranke und der neurovaskulaeren Kopplung.',
    },
    function: {
      en: 'Homeostasis, glutamate uptake, BBB',
      de: 'Homeostase, Glutamat-Aufnahme, BHS',
    },
    facts: [
      { en: 'EAAT1/2 clear synaptic Glu', de: 'EAAT1/2 entfernen synaptisches Glu' },
      { en: 'Kir4.1: K⁺ buffering', de: 'Kir4.1: K⁺-Pufferung' },
    ],
  },

  'microglia': {
    id: 'microglia',
    category: 'neuron-structure',
    name: { en: 'Microglia', de: 'Mikroglia' },
    shortDesc: {
      en: 'Resident CNS immune cells; surveillance + synaptic pruning.',
      de: 'Residente Immunzellen des ZNS; Ueberwachung + synaptisches Pruning.',
    },
    longDesc: {
      en: 'Microglia are the resident immune cells of the CNS, derived from primitive yolk-sac macrophages. In the healthy brain they continuously survey their territory with motile processes; on infection or injury they become reactive, releasing cytokines and phagocytosing debris. During development and learning, microglia prune unwanted synapses through complement-mediated tagging (C1q / C3). Aberrant pruning is implicated in schizophrenia and Alzheimer\'s disease.',
      de: 'Mikroglia sind die residenten Immunzellen des ZNS, abgeleitet von primitiven Dottersack-Makrophagen. Im gesunden Gehirn ueberwachen sie ihr Territorium kontinuierlich mit beweglichen Fortsaetzen; bei Infektion oder Verletzung werden sie reaktiv, setzen Zytokine frei und phagozytieren Debris. In Entwicklung und Lernen entfernen Mikroglia ueberzaehlige Synapsen ueber Komplement-vermittelte Markierung (C1q / C3). Aberrantes Pruning wird mit Schizophrenie und Mb. Alzheimer in Verbindung gebracht.',
    },
    function: {
      en: 'Immune surveillance, synaptic pruning',
      de: 'Immunueberwachung, synaptisches Pruning',
    },
    facts: [
      { en: 'Yolk-sac origin, distinct from monocytes', de: 'Dottersackursprung, unabhaengig von Monozyten' },
      { en: 'C1q / C3 tag synapses for pruning', de: 'C1q / C3 markieren Synapsen fuer Pruning' },
    ],
  },
};
