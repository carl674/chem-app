import type { PathwayMap } from '../../types/pathway';

/**
 * Neurotransmission pathway — 15 stages, from whole-brain overview down to
 * individual neurotransmitter systems, action-potential mechanics, NMJ, plus
 * pharmacology and disease overlays. Schoolbook aesthetic, schoolbook palette.
 */
export const NEURO_PATHWAY: PathwayMap = {
  id: 'neuro',
  name: {
    en: 'Neurotransmission',
    de: 'Neurotransmission',
  },
  description: {
    en: 'How neurons talk: brain-wide systems → synapse mechanics → individual neurotransmitters → drugs and disease.',
    de: 'Wie Neuronen miteinander sprechen: gehirnweite Systeme → Synapsen-Mechanik → einzelne Neurotransmitter → Wirkstoffe und Krankheiten.',
  },
  initialStageId: 'brain-overview',
  quickJumps: [
    { stageId: 'brain-overview', label: { en: 'Brain', de: 'Gehirn' } },
    { stageId: 'synapse-detail', label: { en: 'Synapse', de: 'Synapse' } },
    { stageId: 'action-potential', label: { en: 'Action potential', de: 'Aktionspotential' } },
    { stageId: 'dopamine-detail', label: { en: 'Dopamine', de: 'Dopamin' } },
    { stageId: 'serotonin-detail', label: { en: 'Serotonin', de: 'Serotonin' } },
    { stageId: 'norepinephrine-detail', label: { en: 'Noradrenaline', de: 'Noradrenalin' } },
    { stageId: 'acetylcholine-detail', label: { en: 'ACh', de: 'ACh' } },
    { stageId: 'glutamate-detail', label: { en: 'Glutamate', de: 'Glutamat' } },
    { stageId: 'gaba-detail', label: { en: 'GABA', de: 'GABA' } },
    { stageId: 'glycine-detail', label: { en: 'Glycine', de: 'Glycin' } },
    { stageId: 'histamine-detail', label: { en: 'Histamine', de: 'Histamin' } },
    { stageId: 'endocannabinoid-detail', label: { en: 'eCB', de: 'eCB' } },
    { stageId: 'nmj-detail', label: { en: 'NMJ', de: 'Motorische Endplatte' } },
    { stageId: 'pharmacology-overlay', label: { en: 'Drugs', de: 'Wirkstoffe' } },
    { stageId: 'disease-overlay', label: { en: 'Diseases', de: 'Erkrankungen' } },
  ],
  stages: {
    'brain-overview': {
      id: 'brain-overview',
      title: { en: 'Brain — neurotransmitter systems', de: 'Gehirn — Neurotransmittersysteme' },
      subtitle: { en: 'Sagittal view, ascending projections', de: 'Sagittalansicht, aufsteigende Projektionen' },
      description: {
        en: 'Each neurotransmitter system has a small home (a few thousand neurons) but projects across the whole brain. Click a region or a colored projection to dive in.',
        de: 'Jedes Neurotransmittersystem hat ein kleines Heimatkerngebiet (wenige tausend Neuronen), projiziert aber über das ganze Gehirn. Klicke eine Region oder eine farbige Projektion an, um einzutauchen.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'brain-overview',
      hotspots: [],
    },

    'synapse-detail': {
      id: 'synapse-detail',
      parentId: 'brain-overview',
      title: { en: 'Chemical synapse — close-up', de: 'Chemische Synapse — Nahaufnahme' },
      subtitle: { en: 'Pre-synaptic terminal · cleft · post-synaptic spine', de: 'Präsynaptisches Terminal · Spalt · postsynaptischer Dornfortsatz' },
      description: {
        en: 'A generic chemical synapse — vesicle docking, Ca²⁺-triggered exocytosis, transmitter diffusion, ionotropic + metabotropic receptors, reuptake and enzymatic clearance, retrograde signalling.',
        de: 'Eine generische chemische Synapse — Vesikel-Andocken, Ca²⁺-getriggerte Exozytose, Transmitter-Diffusion, ionotrope + metabotrope Rezeptoren, Wiederaufnahme und enzymatische Inaktivierung, retrograde Signalgebung.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'synapse-detail',
      hotspots: [],
    },

    'action-potential': {
      id: 'action-potential',
      parentId: 'brain-overview',
      title: { en: 'Action potential — ion channels along the axon', de: 'Aktionspotential — Ionenkanäle entlang des Axons' },
      subtitle: { en: 'Hodgkin-Huxley · saltatory conduction · refractory period', de: 'Hodgkin-Huxley · saltatorische Leitung · Refraktärzeit' },
      description: {
        en: 'Voltage-gated Na⁺ channels open above threshold (depolarisation), then inactivate; voltage-gated K⁺ channels open later and repolarise. Myelination + nodes of Ranvier speed conduction up to ~120 m/s.',
        de: 'Spannungsgesteuerte Na⁺-Kanäle öffnen oberhalb der Schwelle (Depolarisation) und inaktivieren danach; spannungsgesteuerte K⁺-Kanäle öffnen verzögert und repolarisieren. Myelinisierung + Ranviersche Schnürringe beschleunigen die Leitung auf bis zu ~120 m/s.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'action-potential',
      hotspots: [],
    },

    'dopamine-detail': {
      id: 'dopamine-detail',
      parentId: 'brain-overview',
      title: { en: 'Dopamine — DA synapse', de: 'Dopamin — DA-Synapse' },
      subtitle: { en: 'Tyr → DOPA → DA · D1-D5 · DAT · MAO-B · COMT', de: 'Tyr → DOPA → DA · D1-D5 · DAT · MAO-B · COMT' },
      description: {
        en: 'Dopamine drives reward learning (mesolimbic), motor control (nigrostriatal), prefrontal cognition (mesocortical) and prolactin inhibition (tuberoinfundibular). Loss of SNc DA neurons → Parkinson\'s disease.',
        de: 'Dopamin treibt Belohnungslernen (mesolimbisch), Motorik (nigrostriatal), präfrontale Kognition (mesokortikal) und Prolaktinhemmung (tuberoinfundibular). Verlust der SNc-DA-Neurone → Morbus Parkinson.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'dopamine' },
      hotspots: [],
    },

    'serotonin-detail': {
      id: 'serotonin-detail',
      parentId: 'brain-overview',
      title: { en: 'Serotonin — 5-HT synapse', de: 'Serotonin — 5-HT-Synapse' },
      subtitle: { en: 'Trp → 5-HTP → 5-HT · 14 receptor subtypes · SERT · MAO-A', de: 'Trp → 5-HTP → 5-HT · 14 Rezeptor-Subtypen · SERT · MAO-A' },
      description: {
        en: 'Serotonin tunes mood, sleep, appetite and pain. Synthesised in raphe nuclei from tryptophan; the only ionotropic receptor is 5-HT₃ — all others are GPCRs. SSRIs block SERT; psychedelics agonise 5-HT₂ₐ.',
        de: 'Serotonin reguliert Stimmung, Schlaf, Appetit und Schmerz. Synthese in den Raphe-Kernen aus Tryptophan; der einzige ionotrope Rezeptor ist 5-HT₃ — alle anderen sind GPCRs. SSRIs blockieren SERT; Psychedelika sind 5-HT₂ₐ-Agonisten.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'serotonin' },
      hotspots: [],
    },

    'norepinephrine-detail': {
      id: 'norepinephrine-detail',
      parentId: 'brain-overview',
      title: { en: 'Noradrenaline — NE synapse', de: 'Noradrenalin — NE-Synapse' },
      subtitle: { en: 'Tyr → DOPA → DA → NE · α/β receptors · NET', de: 'Tyr → DOPA → DA → NE · α/β-Rezeptoren · NET' },
      description: {
        en: 'Noradrenaline is the brain\'s arousal/vigilance system, originating mostly in the locus coeruleus. NE is also the workhorse sympathetic transmitter. Receptors split into α₁ (Gq), α₂ (Gi auto), β₁ (heart), β₂ (lung/smooth muscle), β₃ (adipose).',
        de: 'Noradrenalin ist das Wach-/Aufmerksamkeitssystem, hauptsächlich aus dem Locus coeruleus. NE ist auch der wichtigste sympathische Transmitter. Rezeptoren: α₁ (Gq), α₂ (Gi, Autorezeptor), β₁ (Herz), β₂ (Lunge/glatte Muskulatur), β₃ (Fettgewebe).',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'norepinephrine' },
      hotspots: [],
    },

    'acetylcholine-detail': {
      id: 'acetylcholine-detail',
      parentId: 'brain-overview',
      title: { en: 'Acetylcholine — ACh synapse', de: 'Acetylcholin — ACh-Synapse' },
      subtitle: { en: 'Choline + AcCoA → ACh · nAChR · M1-M5 · AChE', de: 'Cholin + AcCoA → ACh · nAChR · M1-M5 · AChE' },
      description: {
        en: 'ACh acts on nicotinic (ionotropic, fast) and muscarinic (metabotropic, slow) receptors. AChE in the cleft is one of the fastest enzymes ever measured (~10⁴ ACh / s). Loss of NBM cholinergic neurons → Alzheimer\'s symptoms.',
        de: 'ACh wirkt auf nikotinische (ionotrop, schnell) und muskarinische (metabotrop, langsam) Rezeptoren. AChE im Spalt ist eines der schnellsten je gemessenen Enzyme (~10⁴ ACh / s). Verlust cholinerger Neurone im Nucleus basalis Meynert → Alzheimer-Symptomatik.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'acetylcholine' },
      hotspots: [],
    },

    'glutamate-detail': {
      id: 'glutamate-detail',
      parentId: 'brain-overview',
      title: { en: 'Glutamate — Glu synapse', de: 'Glutamat — Glu-Synapse' },
      subtitle: { en: 'NMDA · AMPA · Kainate · mGluR · LTP · glutamine cycle', de: 'NMDA · AMPA · Kainat · mGluR · LTP · Glutamin-Zyklus' },
      description: {
        en: 'Glutamate is the brain\'s main excitatory transmitter (~80% of synapses). Co-activation of NMDA + AMPA at the same synapse is the molecular basis of LTP — long-term potentiation, the cellular substrate of learning. Excitotoxic in stroke / ALS.',
        de: 'Glutamat ist der wichtigste exzitatorische Transmitter im Gehirn (~80% der Synapsen). Die Ko-Aktivierung von NMDA + AMPA an derselben Synapse ist die molekulare Grundlage der LTP — Langzeitpotenzierung, des zellulären Substrats des Lernens. Exzitotoxisch bei Schlaganfall / ALS.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'glutamate' },
      hotspots: [],
    },

    'gaba-detail': {
      id: 'gaba-detail',
      parentId: 'brain-overview',
      title: { en: 'GABA synapse — main inhibitor', de: 'GABA-Synapse — wichtigster Hemmstoff' },
      subtitle: { en: 'Glu → GABA via GAD · GABA-A (Cl⁻) · GABA-B (Gi)', de: 'Glu → GABA via GAD · GABA-A (Cl⁻) · GABA-B (Gi)' },
      description: {
        en: 'GABA is the brain\'s main inhibitory transmitter (~20% of synapses). The pentameric GABA-A receptor is a Cl⁻ channel with allosteric sites for benzodiazepines, barbiturates, neurosteroids, ethanol, propofol — almost all sedatives.',
        de: 'GABA ist der wichtigste hemmende Transmitter im Gehirn (~20% der Synapsen). Der pentamere GABA-A-Rezeptor ist ein Cl⁻-Kanal mit allosterischen Bindungsstellen für Benzodiazepine, Barbiturate, Neurosteroide, Ethanol, Propofol — fast alle Sedativa.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'gaba' },
      hotspots: [],
    },

    'glycine-detail': {
      id: 'glycine-detail',
      parentId: 'brain-overview',
      title: { en: 'Glycine — spinal inhibitor', de: 'Glycin — spinaler Hemmstoff' },
      subtitle: { en: 'GlyR Cl⁻ channel · strychnine · brainstem + spinal cord', de: 'GlyR Cl⁻-Kanal · Strychnin · Hirnstamm + Rückenmark' },
      description: {
        en: 'Glycine is the main inhibitory transmitter below the diencephalon. Glycine receptors (GlyR) are pentameric Cl⁻ channels, structurally cousins of GABA-A. Strychnine selectively blocks GlyR — hence its tetanic poisoning syndrome.',
        de: 'Glycin ist der wichtigste hemmende Transmitter unterhalb des Zwischenhirns. Glycin-Rezeptoren (GlyR) sind pentamere Cl⁻-Kanäle, strukturelle Verwandte des GABA-A. Strychnin blockiert selektiv GlyR — daher das tetanische Vergiftungsbild.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'glycine' },
      hotspots: [],
    },

    'histamine-detail': {
      id: 'histamine-detail',
      parentId: 'brain-overview',
      title: { en: 'Histamine — wakefulness system', de: 'Histamin — Wachheitssystem' },
      subtitle: { en: 'TMN → cortex · H1-H4 · 1st-gen antihistamines', de: 'TMN → Cortex · H1-H4 · Antihistaminika 1. Gen.' },
      description: {
        en: 'Brain histamine arises from the tuberomammillary nucleus (TMN) and promotes wakefulness. H₁ blockers cross the BBB → drowsiness (the classic side effect of 1st-generation antihistamines).',
        de: 'Histaminerge Neurone entspringen dem Nucleus tuberomamillaris (TMN) und fördern Wachheit. H₁-Blocker passieren die Blut-Hirn-Schranke → Müdigkeit (der klassische Nebeneffekt der Antihistaminika der 1. Generation).',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'histamine' },
      hotspots: [],
    },

    'endocannabinoid-detail': {
      id: 'endocannabinoid-detail',
      parentId: 'brain-overview',
      title: { en: 'Endocannabinoids — retrograde messengers', de: 'Endocannabinoide — retrograde Botenstoffe' },
      subtitle: { en: 'AEA / 2-AG · CB1 (pre-synaptic) · DSI / DSE', de: 'AEA / 2-AG · CB1 (präsynaptisch) · DSI / DSE' },
      description: {
        en: 'Anandamide and 2-AG are synthesised on demand from membrane lipids in the post-synaptic cell, then drift backwards across the cleft to activate pre-synaptic CB1 — turning DOWN further transmitter release. This retrograde inhibition is depolarisation-induced suppression of inhibition (DSI) or excitation (DSE).',
        de: 'Anandamid und 2-AG werden bei Bedarf aus Membranlipiden in der postsynaptischen Zelle synthetisiert und diffundieren rückwärts über den Spalt, um präsynaptische CB1-Rezeptoren zu aktivieren — und so weitere Transmitterfreisetzung zu drosseln. Diese retrograde Hemmung heißt DSI (depolarisationsinduzierte Suppression der Inhibition) oder DSE (der Exzitation).',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'neurotransmitter-detail',
      layoutProps: { transmitter: 'endocannabinoid' },
      hotspots: [],
    },

    'nmj-detail': {
      id: 'nmj-detail',
      parentId: 'brain-overview',
      title: { en: 'Neuromuscular junction', de: 'Motorische Endplatte' },
      subtitle: { en: 'Motor neuron · ACh · muscle nAChR · contraction', de: 'Motoneuron · ACh · Muskel-nAChR · Kontraktion' },
      description: {
        en: 'A specialised cholinergic synapse where one motor axon controls a muscle fibre. ACh opens muscle nAChR (α₁₂β₁γδ or α₁₂β₁εδ) → endplate potential → T-tubule → SR Ca²⁺ release → contraction. AChE in the basal lamina terminates signalling.',
        de: 'Eine spezialisierte cholinerge Synapse, an der eine Motoraxone eine Muskelfaser steuert. ACh öffnet Muskel-nAChR (α₁₂β₁γδ oder α₁₂β₁εδ) → Endplattenpotential → T-Tubuli → SR-Ca²⁺-Freisetzung → Kontraktion. AChE in der Basalmembran terminiert das Signal.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'nmj-detail',
      hotspots: [],
    },

    'pharmacology-overlay': {
      id: 'pharmacology-overlay',
      parentId: 'brain-overview',
      title: { en: 'Pharmacology — drug map', de: 'Pharmakologie — Wirkstoff-Karte' },
      subtitle: { en: 'Drug class → mechanism → NT system', de: 'Wirkstoffklasse → Mechanismus → NT-System' },
      description: {
        en: 'Cross-reference of common neuro-active drugs by class, molecular target and affected neurotransmitter system. Click any drug to read its inspector entry and where it acts.',
        de: 'Querverweis gängiger neuro-aktiver Wirkstoffe nach Klasse, molekularem Angriffspunkt und betroffenem Transmitter-System. Klicke einen Wirkstoff für seinen Inspector-Eintrag und seinen Wirkort.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'pharmacology-overlay',
      hotspots: [],
    },

    'disease-overlay': {
      id: 'disease-overlay',
      parentId: 'brain-overview',
      title: { en: 'Diseases — neurochemical changes', de: 'Erkrankungen — neurochemische Veränderungen' },
      subtitle: { en: 'PD · AD · MDD · schizophrenia · epilepsy · MS · ALS · HD', de: 'PD · AD · MDD · Schizophrenie · Epilepsie · MS · ALS · HD' },
      description: {
        en: 'What changes neurochemically in major neurological / psychiatric disease, and which neurotransmitter system is the leverage point for current therapy.',
        de: 'Welche neurochemischen Veränderungen liegen großen neurologischen / psychiatrischen Erkrankungen zugrunde, und welches Transmittersystem ist heute Ansatzpunkt der Therapie.',
      },
      viewBox: { x: 0, y: 0, w: 1400, h: 900 },
      layout: 'disease-overlay',
      hotspots: [],
    },
  },
};
