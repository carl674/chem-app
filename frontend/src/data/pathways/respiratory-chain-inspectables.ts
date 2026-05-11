import type { InspectableRegistry } from '../../types/pathway';

/**
 * Inspectables for the respiratory chain pathway.
 * Each visible element in Stage 1 / Stage 2 maps to an entry here.
 */
export const RESPIRATORY_CHAIN_INSPECTABLES: InspectableRegistry = {
  // ========================== Complexes ==========================
  'complex-i': {
    id: 'complex-i',
    category: 'complex',
    name: { en: 'Complex I (NADH-DH)', de: 'Komplex I (NADH-DH)' },
    shortDesc: {
      en: 'NADH-Ubiquinone-Oxidoreductase. Largest complex of the chain (~45 subunits).',
      de: 'NADH-Ubichinon-Oxidoreduktase. Groesster Komplex der Kette (~45 Untereinheiten).',
    },
    longDesc: {
      en: 'Transfers two electrons from NADH onto ubiquinone (Q → QH₂). The energy of this redox reaction pumps four protons from the matrix to the intermembrane space. L-shaped: a membrane arm and a matrix arm. Inhibitor: rotenone.',
      de: 'Uebertraegt zwei Elektronen vom NADH auf Ubichinon (Q → QH₂). Die Energie dieser Redoxreaktion pumpt vier Protonen aus der Matrix in den Intermembranraum. L-Form: ein Membranarm und ein Matrixarm. Inhibitor: Rotenon.',
    },
    function: {
      en: 'NADH oxidation, Q reduction, 4 H⁺ pumping',
      de: 'NADH-Oxidation, Q-Reduktion, 4 H⁺ pumpen',
    },
    facts: [
      { en: '~45 subunits, ~980 kDa', de: '~45 Untereinheiten, ~980 kDa' },
      { en: 'Pumps 4 H⁺ per 2 e⁻', de: 'Pumpt 4 H⁺ pro 2 e⁻' },
      { en: 'Cofactors: FMN, 8× Fe-S', de: 'Cofaktoren: FMN, 8× Fe-S' },
      { en: 'Inhibitor: Rotenone', de: 'Inhibitor: Rotenon' },
    ],
    uniprotId: 'P28331',  // NDUFS1
    ecNumber: '7.1.1.2',
    detailStageId: 'complex-i-detail',
  },

  'complex-ii': {
    id: 'complex-ii',
    category: 'complex',
    name: { en: 'Complex II (SDH)', de: 'Komplex II (SDH)' },
    shortDesc: {
      en: 'Succinate dehydrogenase. Bridges Krebs cycle and respiratory chain — does NOT pump protons.',
      de: 'Succinat-Dehydrogenase. Verbindet Citratzyklus und Atmungskette — pumpt KEINE Protonen.',
    },
    longDesc: {
      en: 'Catalyses the oxidation of succinate to fumarate in the Krebs cycle, transferring the released electrons via FAD and three Fe-S clusters onto ubiquinone. Membrane-bound, only complex shared between Krebs cycle and respiratory chain. Inhibitor: malonate.',
      de: 'Katalysiert die Oxidation von Succinat zu Fumarat im Citratzyklus und uebertraegt die freigesetzten Elektronen ueber FAD und drei Fe-S-Cluster auf Ubichinon. Membrangebunden, einziger Komplex, der Citratzyklus und Atmungskette teilt. Inhibitor: Malonat.',
    },
    function: {
      en: 'Succinate → Fumarate, FADH₂ → Q',
      de: 'Succinat → Fumarat, FADH₂ → Q',
    },
    facts: [
      { en: '4 subunits', de: '4 Untereinheiten' },
      { en: 'Does NOT pump protons', de: 'Pumpt KEINE Protonen' },
      { en: 'Cofactors: FAD, 3× Fe-S, heme b', de: 'Cofaktoren: FAD, 3× Fe-S, heme b' },
      { en: 'Inhibitor: Malonate', de: 'Inhibitor: Malonat' },
    ],
    uniprotId: 'P31040',  // SDHA
    ecNumber: '1.3.5.1',
    detailStageId: 'complex-ii-detail',
  },

  'complex-iii': {
    id: 'complex-iii',
    category: 'complex',
    name: { en: 'Complex III (cyt bc₁)', de: 'Komplex III (cyt bc₁)' },
    shortDesc: {
      en: 'Cytochrome bc₁ complex. Dimeric. Runs the Q-cycle. Pumps 4 H⁺.',
      de: 'Cytochrom-bc₁-Komplex. Dimerisch. Treibt den Q-Zyklus an. Pumpt 4 H⁺.',
    },
    longDesc: {
      en: 'Transfers electrons from ubiquinol (QH₂) to cytochrome c. Each monomer has two Q binding sites — Qo (outer / IMS-side) and Qi (inner / matrix-side). The Q-cycle effectively doubles the proton pumping per electron. Inhibitor: antimycin A.',
      de: 'Uebertraegt Elektronen von Ubichinol (QH₂) auf Cytochrom c. Jedes Monomer hat zwei Q-Bindestellen — Qo (aussen/IMS-Seite) und Qi (innen/Matrix-Seite). Der Q-Zyklus verdoppelt das Protonenpumpen effektiv pro Elektron. Inhibitor: Antimycin A.',
    },
    function: {
      en: 'QH₂ → cyt c (oxidised), 4 H⁺ pumping',
      de: 'QH₂ → cyt c (oxidiert), 4 H⁺ pumpen',
    },
    facts: [
      { en: 'Dimeric: 2× 11 subunits', de: 'Dimerisch: 2× 11 Untereinheiten' },
      { en: 'Pumps 4 H⁺ per 2 e⁻', de: 'Pumpt 4 H⁺ pro 2 e⁻' },
      { en: 'Cofactors: 2× heme b, heme c₁, Rieske Fe-S', de: 'Cofaktoren: 2× heme b, heme c₁, Rieske Fe-S' },
      { en: 'Inhibitor: Antimycin A', de: 'Inhibitor: Antimycin A' },
    ],
    uniprotId: 'P00156',  // MT-CYB
    ecNumber: '7.1.1.8',
    detailStageId: 'complex-iii-detail',
  },

  'complex-iv': {
    id: 'complex-iv',
    category: 'complex',
    name: { en: 'Complex IV (cyt c-Oxidase)', de: 'Komplex IV (cyt c-Oxidase)' },
    shortDesc: {
      en: 'Cytochrome c oxidase. The terminal oxidase — passes electrons to O₂.',
      de: 'Cytochrom-c-Oxidase. Endoxidase — uebergibt Elektronen an O₂.',
    },
    longDesc: {
      en: 'Collects electrons from four cyt c molecules and reduces ½ O₂ to H₂O. Pumps 2 H⁺ per 2 e⁻. Contains heme centres (a, a₃) and copper centres (CuA, CuB) as electron carriers. Inhibitor: cyanide, carbon monoxide.',
      de: 'Sammelt Elektronen von vier cyt-c-Molekuelen und reduziert ½ O₂ zu H₂O. Pumpt 2 H⁺ pro 2 e⁻. Enthaelt Haemzentren (a, a₃) und Kupferzentren (CuA, CuB) als Elektronenuebertraeger. Inhibitor: Cyanid, Kohlenmonoxid.',
    },
    function: {
      en: 'cyt c → ½ O₂ + 2 H⁺ → H₂O, 2 H⁺ pumping',
      de: 'cyt c → ½ O₂ + 2 H⁺ → H₂O, 2 H⁺ pumpen',
    },
    facts: [
      { en: '13 subunits', de: '13 Untereinheiten' },
      { en: 'Pumps 2 H⁺ per 2 e⁻', de: 'Pumpt 2 H⁺ pro 2 e⁻' },
      { en: 'Cofactors: heme a, heme a₃, CuA, CuB', de: 'Cofaktoren: heme a, heme a₃, CuA, CuB' },
      { en: 'Inhibitor: Cyanide, CO', de: 'Inhibitor: Cyanid, CO' },
    ],
    uniprotId: 'P00395',  // MT-CO1
    ecNumber: '7.1.1.9',
    detailStageId: 'complex-iv-detail',
  },

  'complex-v': {
    id: 'complex-v',
    category: 'complex',
    name: { en: 'Complex V (ATP Synthase)', de: 'Komplex V (ATP-Synthase)' },
    shortDesc: {
      en: 'F₁F₀-ATPase. Uses the proton gradient to make ATP via rotational catalysis.',
      de: 'F₁F₀-ATPase. Nutzt den Protonengradienten, um ATP per Rotationskatalyse zu bilden.',
    },
    longDesc: {
      en: 'Proton flow through F₀ (the membrane part) drives rotation of the γ-subunit, which causes conformational changes in the F₁ head — ADP + Pᵢ are bound, condensed to ATP, and released (binding-change mechanism, Boyer/Walker, Nobel 1997). About 3 H⁺ are needed per ATP. The enzyme is fully reversible.',
      de: 'Der Protonenfluss durch F₀ (membranstaendig) treibt die Rotation der γ-Untereinheit, die im F₁-Kopf Konformationsaenderungen verursacht — ADP + Pᵢ werden gebunden, zu ATP kondensiert und freigesetzt (Bindungswechsel-Mechanismus, Boyer/Walker, Nobel 1997). ~3 H⁺ werden pro ATP gebraucht. Das Enzym ist vollstaendig reversibel.',
    },
    function: {
      en: 'ADP + Pᵢ → ATP (driven by H⁺ flow)',
      de: 'ADP + Pᵢ → ATP (durch H⁺-Fluss)',
    },
    facts: [
      { en: 'F₀: a, b₂, c-ring (8–15 c-subunits)', de: 'F₀: a, b₂, c-Ring (8–15 c-Untereinheiten)' },
      { en: 'F₁: α₃β₃γδε', de: 'F₁: α₃β₃γδε' },
      { en: '~3 H⁺ per ATP', de: '~3 H⁺ pro ATP' },
      { en: 'Inhibitor: Oligomycin (F₀)', de: 'Inhibitor: Oligomycin (F₀)' },
    ],
    uniprotId: 'P25705',  // ATP5F1A
    ecNumber: '7.1.2.2',
    detailStageId: 'complex-v-detail',
  },

  // ========================== Carriers ==========================
  'ubiquinone': {
    id: 'ubiquinone',
    category: 'carrier',
    name: { en: 'Ubiquinone (Q / Coenzyme Q₁₀)', de: 'Ubichinon (Q / Coenzym Q₁₀)' },
    shortDesc: {
      en: 'Small lipid-soluble electron carrier diffusing in the inner membrane.',
      de: 'Kleiner, lipidloeslicher Elektronencarrier, diffundiert in der inneren Membran.',
    },
    longDesc: {
      en: 'Q swims in the lipid bilayer and shuttles electrons from Complexes I and II to Complex III. Reduced form: ubiquinol (QH₂). The number of Q molecules per cell vastly exceeds the number of complexes — they form a "pool".',
      de: 'Q schwimmt in der Lipiddoppelschicht und transportiert Elektronen von Komplex I und II zu Komplex III. Reduzierte Form: Ubichinol (QH₂). Es gibt deutlich mehr Q-Molekuele als Komplexe — sie bilden einen „Pool".',
    },
    facts: [
      { en: 'Lipid-soluble; mobile in membrane', de: 'Lipidloeslich; mobil in der Membran' },
      { en: 'Q (oxidised) ↔ QH₂ (reduced)', de: 'Q (oxidiert) ↔ QH₂ (reduziert)' },
      { en: 'Carries 2 e⁻ per Q', de: 'Traegt 2 e⁻ pro Q' },
    ],
    pubchemCid: '5281915',
  },

  'cyt-c': {
    id: 'cyt-c',
    category: 'carrier',
    name: { en: 'Cytochrome c', de: 'Cytochrom c' },
    shortDesc: {
      en: 'Small soluble heme protein in the IMS — shuttles electrons III → IV.',
      de: 'Kleines, loesliches Haem-Protein im IMS — transportiert e⁻ III → IV.',
    },
    longDesc: {
      en: 'Cyt c is loosely attached to the outer face of the inner membrane. It accepts one electron from Complex III (via heme c₁) and delivers it to Complex IV (CuA). Its release into the cytosol triggers apoptosis — making cyt c a key cell-death signal.',
      de: 'Cyt c haengt lose an der Aussenseite der inneren Membran. Es nimmt ein Elektron von Komplex III (ueber heme c₁) und gibt es an Komplex IV (CuA) ab. Wird es ins Zytosol freigesetzt, loest es die Apoptose aus — cyt c ist ein zentrales Zelltod-Signal.',
    },
    facts: [
      { en: '~104 amino acids, ~12 kDa', de: '~104 Aminosaeuren, ~12 kDa' },
      { en: 'Single heme c (covalently bound)', de: 'Ein heme c (kovalent gebunden)' },
      { en: 'Carries 1 e⁻ per cyt c', de: 'Traegt 1 e⁻ pro cyt c' },
      { en: 'Apoptosis trigger when released', de: 'Apoptose-Ausloeser bei Freisetzung' },
    ],
    uniprotId: 'P99999',  // CYCS
  },

  // ========================== Transporters ==========================
  'vdac': {
    id: 'vdac',
    category: 'transporter',
    name: { en: 'VDAC / Porin', de: 'VDAC / Porin' },
    shortDesc: {
      en: 'Voltage-Dependent Anion Channel — large pore in the outer membrane.',
      de: 'Voltage-Dependent Anion Channel — grosse Pore in der Aussenmembran.',
    },
    longDesc: {
      en: 'A β-barrel channel that lets metabolites up to ~5 kDa cross the outer mitochondrial membrane: ATP, ADP, Pᵢ, NADH, ions, small molecules. VDAC dynamically opens and closes depending on membrane potential — a key gateway for mitochondrial communication with the cytosol.',
      de: 'Ein β-Barrel-Kanal, der Metabolite bis ~5 kDa durch die aeussere Mitochondrienmembran laesst: ATP, ADP, Pᵢ, NADH, Ionen, kleine Molekuele. VDAC oeffnet/schliesst dynamisch je nach Membranpotenzial — Schluesseltor fuer Mitochondrien-Zytosol-Kommunikation.',
    },
    facts: [
      { en: 'β-barrel structure', de: 'β-Barrel-Struktur' },
      { en: 'Pore for molecules up to ~5 kDa', de: 'Pore fuer Molekuele bis ~5 kDa' },
      { en: 'Voltage-gated', de: 'Spannungsgesteuert' },
    ],
    uniprotId: 'P21796',  // VDAC1
  },

  'ant': {
    id: 'ant',
    category: 'transporter',
    name: { en: 'ANT (ADP/ATP exchanger)', de: 'ANT (ADP/ATP-Translokase)' },
    shortDesc: {
      en: 'Adenine Nucleotide Translocase — exchanges ADP into matrix for ATP out.',
      de: 'Adenin-Nucleotid-Translokase — tauscht ADP rein gegen ATP raus.',
    },
    longDesc: {
      en: 'ANT is the most abundant protein in the inner mitochondrial membrane (~10% of total). One ADP³⁻ enters the matrix while one ATP⁴⁻ leaves — the net charge transfer is driven by ΔΨ. Without ANT, ATP synthase has nothing to phosphorylate. Inhibitor: bongkrekic acid, atractyloside.',
      de: 'ANT ist das haeufigste Protein der inneren Mitochondrienmembran (~10% der Gesamtmenge). Ein ADP³⁻ geht in die Matrix, ein ATP⁴⁻ raus — die Netto-Ladungsverschiebung wird von ΔΨ getrieben. Ohne ANT haette die ATP-Synthase nichts zum Phosphorylieren. Inhibitor: Bongkreksaeure, Atractylosid.',
    },
    facts: [
      { en: '6 transmembrane helices', de: '6 Transmembran-Helices' },
      { en: '~10% of inner-membrane protein', de: '~10% des Innermembran-Proteins' },
      { en: 'Electrogenic (1 net negative charge out)', de: 'Elektrogen (1 negative Netto-Ladung raus)' },
    ],
    uniprotId: 'P12235',  // SLC25A4
  },

  'pic': {
    id: 'pic',
    category: 'transporter',
    name: { en: 'PiC (Phosphate carrier)', de: 'PiC (Phosphat-Carrier)' },
    shortDesc: {
      en: 'Phosphate carrier — symports Pᵢ with H⁺ into the matrix.',
      de: 'Phosphat-Carrier — symportiert Pᵢ mit H⁺ in die Matrix.',
    },
    longDesc: {
      en: 'PiC brings inorganic phosphate (Pᵢ) into the matrix together with one H⁺ — necessary because the ATP synthase needs Pᵢ in the matrix. The H⁺ symport "uses up" a proton from the gradient, but is electroneutral.',
      de: 'PiC bringt anorganisches Phosphat (Pᵢ) zusammen mit einem H⁺ in die Matrix — noetig, weil die ATP-Synthase Pᵢ in der Matrix braucht. Der H⁺-Symport „verbraucht" ein Proton aus dem Gradienten, ist aber elektroneutral.',
    },
    facts: [
      { en: 'Pᵢ + H⁺ symport (electroneutral)', de: 'Pᵢ + H⁺ Symport (elektroneutral)' },
      { en: 'Provides Pᵢ for ATP synthase', de: 'Liefert Pᵢ fuer ATP-Synthase' },
    ],
    uniprotId: 'Q00325',  // SLC25A3
  },

  // ========================== Cofactors ==========================
  'fmn': {
    id: 'fmn',
    category: 'cofactor',
    name: { en: 'FMN (Flavin Mononucleotide)', de: 'FMN (Flavinmononukleotid)' },
    shortDesc: {
      en: 'Flavin cofactor — accepts 2 electrons from NADH at Complex I.',
      de: 'Flavin-Cofaktor — nimmt 2 Elektronen vom NADH am Komplex I auf.',
    },
    longDesc: {
      en: 'FMN sits at the matrix-arm tip of Complex I and is the first electron acceptor in the chain. It receives a hydride (2 e⁻ + H⁺) from NADH and passes the electrons one at a time onto the Fe-S clusters.',
      de: 'FMN sitzt an der Spitze des Matrixarms von Komplex I und ist der erste Elektronenakzeptor der Kette. Es empfaengt ein Hydrid (2 e⁻ + H⁺) vom NADH und gibt die Elektronen einzeln an die Fe-S-Cluster ab.',
    },
    facts: [
      { en: 'Derived from riboflavin (vitamin B₂)', de: 'Aus Riboflavin (Vitamin B₂)' },
      { en: 'Carries 2 e⁻ + H⁺', de: 'Traegt 2 e⁻ + H⁺' },
    ],
    pubchemCid: '643976',
  },

  'fad': {
    id: 'fad',
    category: 'cofactor',
    name: { en: 'FAD (Flavin Adenine Dinucleotide)', de: 'FAD (Flavin-Adenin-Dinukleotid)' },
    shortDesc: {
      en: 'Flavin cofactor at Complex II — accepts electrons from succinate.',
      de: 'Flavin-Cofaktor an Komplex II — nimmt Elektronen vom Succinat auf.',
    },
    longDesc: {
      en: 'FAD is covalently bound to Complex II. It accepts 2 e⁻ + 2 H⁺ from succinate (oxidised to fumarate) to become FADH₂, then passes the electrons onto the Fe-S clusters of Complex II.',
      de: 'FAD ist kovalent an Komplex II gebunden. Es nimmt 2 e⁻ + 2 H⁺ vom Succinat (zu Fumarat oxidiert) auf, wird zu FADH₂ und gibt die Elektronen an die Fe-S-Cluster von Komplex II ab.',
    },
    facts: [
      { en: 'Covalently attached to SDHA', de: 'Kovalent an SDHA gebunden' },
      { en: 'Carries 2 e⁻ + 2 H⁺', de: 'Traegt 2 e⁻ + 2 H⁺' },
    ],
    pubchemCid: '643975',
  },

  'fes-cluster': {
    id: 'fes-cluster',
    category: 'cofactor',
    name: { en: 'Fe-S Cluster', de: 'Fe-S-Cluster' },
    shortDesc: {
      en: 'Iron-sulfur clusters — short-distance electron carriers between cofactors.',
      de: 'Eisen-Schwefel-Cluster — Kurzstrecken-Elektronencarrier zwischen Cofaktoren.',
    },
    longDesc: {
      en: 'Fe-S clusters (typically [2Fe-2S] or [4Fe-4S]) carry one electron at a time and span small distances (1–2 nm). Complex I has eight clusters that form an "electron wire" guiding electrons from FMN to ubiquinone. The Rieske Fe-S in Complex III is special — it is the only one with two histidine ligands.',
      de: 'Fe-S-Cluster (meist [2Fe-2S] oder [4Fe-4S]) transportieren ein Elektron pro Mal und ueberbruecken kurze Distanzen (1–2 nm). Komplex I hat acht Cluster, die einen „Elektronendraht" von FMN zu Ubichinon bilden. Der Rieske-Fe-S in Komplex III ist speziell — der einzige mit zwei Histidin-Liganden.',
    },
    facts: [
      { en: 'Common types: [2Fe-2S], [4Fe-4S]', de: 'Haeufige Typen: [2Fe-2S], [4Fe-4S]' },
      { en: 'Carries 1 e⁻ at a time', de: 'Traegt 1 e⁻ pro Mal' },
      { en: 'Sensitive to oxygen damage', de: 'Empfindlich gegen Sauerstoff-Schaedigung' },
    ],
  },

  'heme-b': {
    id: 'heme-b',
    category: 'cofactor',
    name: { en: 'Heme b', de: 'Häm b' },
    shortDesc: {
      en: 'Iron-porphyrin cofactor in Complex II and III. Carries one electron.',
      de: 'Eisen-Porphyrin-Cofaktor in Komplex II und III. Traegt ein Elektron.',
    },
    longDesc: {
      en: 'Two hemes b (bL low-potential, bH high-potential) sit in Complex III and operate the Q-cycle. One heme b is also in Complex II. The iron alternates between Fe²⁺ and Fe³⁺ during electron transfer.',
      de: 'Zwei Haem b (bL niedrig-potentiell, bH hoch-potentiell) sitzen in Komplex III und betreiben den Q-Zyklus. Ein Haem b ist auch in Komplex II. Das Eisen wechselt waehrend des Elektronentransfers zwischen Fe²⁺ und Fe³⁺.',
    },
    facts: [
      { en: 'Non-covalently bound iron-porphyrin', de: 'Nicht-kovalent gebundenes Eisen-Porphyrin' },
      { en: 'Fe²⁺ ↔ Fe³⁺ redox cycle', de: 'Fe²⁺ ↔ Fe³⁺ Redox-Zyklus' },
    ],
  },

  'heme-c1': {
    id: 'heme-c1',
    category: 'cofactor',
    name: { en: 'Heme c₁', de: 'Häm c₁' },
    shortDesc: {
      en: 'Heme c covalently bound — final electron exit of Complex III to cyt c.',
      de: 'Haem c kovalent gebunden — letzter Elektronen-Ausgang von Komplex III zu cyt c.',
    },
    longDesc: {
      en: 'Heme c₁ in Complex III hands the electron to soluble cytochrome c via a transient docking interaction. The covalent thioether linkage (via two cysteines) distinguishes c-type hemes from b-type.',
      de: 'Haem c₁ in Komplex III uebergibt das Elektron an loesliches Cytochrom c ueber eine kurzlebige Andock-Interaktion. Die kovalente Thioether-Bindung (ueber zwei Cysteine) unterscheidet c-Typ-Haeme von b-Typ.',
    },
    facts: [
      { en: 'Covalently bound (2 cysteine thioethers)', de: 'Kovalent gebunden (2 Cystein-Thioether)' },
      { en: 'Electron exit point of Complex III', de: 'Elektronen-Ausgang von Komplex III' },
    ],
  },

  'rieske': {
    id: 'rieske',
    category: 'cofactor',
    name: { en: 'Rieske Fe-S Cluster', de: 'Rieske-Fe-S-Cluster' },
    shortDesc: {
      en: 'Special [2Fe-2S] in Complex III with histidine ligands. Mobile head domain.',
      de: 'Spezieller [2Fe-2S] in Komplex III mit Histidin-Liganden. Beweglicher Kopf.',
    },
    longDesc: {
      en: 'The Rieske Fe-S cluster is unique: instead of four cysteines, it uses two histidines and two cysteines as iron ligands. The whole "Rieske head" subunit physically swings during the Q-cycle, ferrying electrons from QH₂ at the Qo site to heme c₁.',
      de: 'Der Rieske-Fe-S-Cluster ist einzigartig: statt vier Cysteinen nutzt er zwei Histidine und zwei Cysteine als Eisen-Liganden. Die ganze „Rieske-Kopfdomaene" schwingt physisch waehrend des Q-Zyklus und transportiert Elektronen vom QH₂ am Qo-Standort zu heme c₁.',
    },
    facts: [
      { en: '[2Fe-2S] cluster', de: '[2Fe-2S] Cluster' },
      { en: 'Mobile "head" domain swings', de: 'Bewegliche „Kopf"-Domaene schwingt' },
      { en: 'Discovered by John Rieske (1964)', de: 'Entdeckt von John Rieske (1964)' },
    ],
  },

  'heme-a-a3': {
    id: 'heme-a-a3',
    category: 'cofactor',
    name: { en: 'Heme a / Heme a₃', de: 'Häm a / Häm a₃' },
    shortDesc: {
      en: 'Two hemes in Complex IV. heme a₃ is the O₂ binding site.',
      de: 'Zwei Haeme in Komplex IV. heme a₃ ist die O₂-Bindestelle.',
    },
    longDesc: {
      en: 'Heme a transfers electrons from CuA to the binuclear centre. Heme a₃ together with CuB forms that binuclear centre — the active site where O₂ binds and is reduced to H₂O. The "₃" subscript distinguishes a₃ from a (different protein environment, different redox potential).',
      de: 'Haem a transferiert Elektronen von CuA zum binuklearen Zentrum. Haem a₃ bildet zusammen mit CuB dieses binukleare Zentrum — die aktive Stelle, wo O₂ bindet und zu H₂O reduziert wird. Der „₃"-Index unterscheidet a₃ von a (anderes Proteinumfeld, anderes Redoxpotenzial).',
    },
    facts: [
      { en: 'a₃ is the O₂ binding site', de: 'a₃ ist die O₂-Bindestelle' },
      { en: 'Hydroxyfarnesyl side chain', de: 'Hydroxyfarnesyl-Seitenkette' },
    ],
  },

  'cu-centres': {
    id: 'cu-centres',
    category: 'cofactor',
    name: { en: 'CuA / CuB centres', de: 'CuA / CuB Zentren' },
    shortDesc: {
      en: 'Copper centres in Complex IV. CuA is binuclear, CuB pairs with heme a₃.',
      de: 'Kupferzentren in Komplex IV. CuA ist binuklear, CuB paart mit heme a₃.',
    },
    longDesc: {
      en: 'CuA is a binuclear copper centre (Cu-Cu) on the IMS-side, the entry point of electrons from cytochrome c. CuB sits next to heme a₃ in the matrix-side binuclear centre, where O₂ is reduced. Both Cu centres alternate between Cu⁺ and Cu²⁺.',
      de: 'CuA ist ein binukleares Kupferzentrum (Cu-Cu) auf der IMS-Seite, der Eintrittspunkt fuer Elektronen vom Cytochrom c. CuB sitzt neben heme a₃ im matrixseitigen binuklearen Zentrum, wo O₂ reduziert wird. Beide Cu-Zentren wechseln zwischen Cu⁺ und Cu²⁺.',
    },
    facts: [
      { en: 'CuA: binuclear (Cu-Cu)', de: 'CuA: binuklear (Cu-Cu)' },
      { en: 'CuB: paired with heme a₃', de: 'CuB: gepaart mit heme a₃' },
      { en: 'Cu⁺ ↔ Cu²⁺ redox cycle', de: 'Cu⁺ ↔ Cu²⁺ Redox-Zyklus' },
    ],
  },

  // ========================== Membranes & compartments ==========================
  'outer-membrane': {
    id: 'outer-membrane',
    category: 'membrane',
    name: { en: 'Outer mitochondrial membrane', de: 'Aeussere Mitochondrienmembran' },
    shortDesc: {
      en: 'Smooth phospholipid bilayer, freely permeable up to ~5 kDa via VDAC.',
      de: 'Glatte Phospholipid-Doppelschicht, frei durchlaessig bis ~5 kDa via VDAC.',
    },
    longDesc: {
      en: 'The outer membrane has a typical lipid composition (~50% phospholipid, 50% protein). Its main feature is the abundance of VDAC porin channels, which let small metabolites cross freely. It does NOT support a proton gradient.',
      de: 'Die Aussenmembran hat eine typische Lipidkomposition (~50% Phospholipide, 50% Proteine). Hauptmerkmal: viele VDAC-Porin-Kanaele, die kleine Metabolite frei durchlassen. Sie traegt KEINEN Protonengradienten.',
    },
    facts: [
      { en: 'Permeable up to ~5 kDa', de: 'Durchlaessig bis ~5 kDa' },
      { en: 'No proton gradient across it', de: 'Kein Protonengradient ueber ihr' },
    ],
  },

  'inner-membrane': {
    id: 'inner-membrane',
    category: 'membrane',
    name: { en: 'Inner mitochondrial membrane', de: 'Innere Mitochondrienmembran' },
    shortDesc: {
      en: 'Folded into cristae. Hosts the respiratory chain. Highly impermeable.',
      de: 'Gefaltet zu Cristae. Beheimatet die Atmungskette. Sehr undurchlaessig.',
    },
    longDesc: {
      en: 'The inner membrane is much more protein-rich (~75% protein) than typical biological membranes. It contains cardiolipin — a unique phospholipid that stabilises the respiratory chain complexes. It is impermeable to ions and most small molecules; everything must pass through dedicated transporters. This impermeability allows the proton gradient to build up.',
      de: 'Die Innenmembran ist viel protein-reicher (~75% Protein) als typische biologische Membranen. Sie enthaelt Cardiolipin — ein einzigartiges Phospholipid, das die Atmungsketten-Komplexe stabilisiert. Sie ist undurchlaessig fuer Ionen und die meisten kleinen Molekuele; alles muss durch dedizierte Transporter. Diese Undurchlaessigkeit erlaubt den Aufbau des Protonengradienten.',
    },
    facts: [
      { en: '~75% protein, ~25% lipid', de: '~75% Protein, ~25% Lipid' },
      { en: 'Contains cardiolipin', de: 'Enthaelt Cardiolipin' },
      { en: 'Impermeable to ions', de: 'Undurchlaessig fuer Ionen' },
    ],
  },

  'phospholipid-bilayer': {
    id: 'phospholipid-bilayer',
    category: 'membrane',
    name: { en: 'Phospholipid bilayer', de: 'Phospholipid-Doppelschicht' },
    shortDesc: {
      en: 'Two leaflets of phospholipids — hydrophilic heads outside, fatty tails inside.',
      de: 'Zwei Schichten Phospholipide — hydrophile Koepfe aussen, Fettsaeurereste innen.',
    },
    longDesc: {
      en: 'The fundamental architecture of every biological membrane: phospholipid molecules arrange themselves with their hydrophilic head groups facing the aqueous compartments and their hydrophobic fatty-acid tails meeting in the middle. Proteins like the respiratory complexes are embedded in this bilayer.',
      de: 'Die Grundarchitektur jeder biologischen Membran: Phospholipid-Molekuele ordnen sich mit ihren hydrophilen Kopfgruppen zu den waessrigen Kompartimenten und ihren hydrophoben Fettsaeureschwaenzen zur Mitte hin. Proteine wie die Atmungsketten-Komplexe sind in diese Doppelschicht eingebettet.',
    },
    facts: [
      { en: '~5 nm thick', de: '~5 nm dick' },
      { en: 'Self-assembles via the hydrophobic effect', de: 'Bildet sich durch hydrophoben Effekt' },
    ],
  },

  'ims': {
    id: 'ims',
    category: 'compartment',
    name: { en: 'Intermembrane space (IMS)', de: 'Intermembranraum (IMS)' },
    shortDesc: {
      en: 'Narrow gap between outer and inner membrane — high H⁺, positive charge.',
      de: 'Schmaler Spalt zwischen aeusserer und innerer Membran — hoch H⁺, positive Ladung.',
    },
    longDesc: {
      en: 'The IMS holds the protons pumped by Complexes I, III, and IV. ΔpH between IMS and matrix is ~1; ΔΨ across the inner membrane is ~−170 mV (matrix-negative). Cytochrome c lives here. The IMS also stores apoptosis signals.',
      de: 'Der IMS speichert die von Komplex I, III, IV gepumpten Protonen. Der ΔpH zwischen IMS und Matrix ist ~1; der ΔΨ ueber die Innenmembran ~−170 mV (matrixseitig negativ). Cytochrom c lebt hier. Der IMS speichert auch Apoptose-Signale.',
    },
    facts: [
      { en: 'pH ~7.0–7.2 (acidic vs. matrix)', de: 'pH ~7,0–7,2 (sauer vs. Matrix)' },
      { en: 'ΔΨ ≈ −170 mV across inner membrane', de: 'ΔΨ ≈ −170 mV ueber Innenmembran' },
      { en: 'Houses cyt c', de: 'Beherbergt cyt c' },
    ],
  },

  'matrix': {
    id: 'matrix',
    category: 'compartment',
    name: { en: 'Mitochondrial matrix', de: 'Mitochondrienmatrix' },
    shortDesc: {
      en: 'Inner space — hosts Krebs cycle, mtDNA, ribosomes, β-oxidation.',
      de: 'Innenraum — beherbergt Citratzyklus, mtDNA, Ribosomen, β-Oxidation.',
    },
    longDesc: {
      en: 'The matrix is densely packed with enzymes (~500 mg/mL). All Krebs-cycle enzymes are here, plus pyruvate dehydrogenase, β-oxidation enzymes, and the urea cycle starts here. The matrix is alkaline (pH ~7.8–8.0) thanks to proton pumping.',
      de: 'Die Matrix ist dicht gefuellt mit Enzymen (~500 mg/mL). Alle Citratzyklus-Enzyme sitzen hier, plus Pyruvat-Dehydrogenase, β-Oxidation-Enzyme, und der Harnstoff-Zyklus beginnt hier. Die Matrix ist alkalisch (pH ~7,8–8,0) durch das Protonenpumpen.',
    },
    facts: [
      { en: 'pH ~7.8–8.0', de: 'pH ~7,8–8,0' },
      { en: 'Hosts Krebs cycle, β-oxidation', de: 'Citratzyklus, β-Oxidation' },
      { en: 'Contains mtDNA, ribosomes', de: 'Enthaelt mtDNA, Ribosomen' },
    ],
  },

  // ========================== Stage 1 matrix contents ==========================
  'mtdna': {
    id: 'mtdna',
    category: 'matrix-content',
    name: { en: 'Mitochondrial DNA (mtDNA)', de: 'Mitochondrien-DNA (mtDNA)' },
    shortDesc: {
      en: 'Small circular DNA (~16.6 kb in humans) with 37 genes.',
      de: 'Kleine zirkulaere DNA (~16,6 kb beim Menschen) mit 37 Genen.',
    },
    longDesc: {
      en: 'Each mitochondrion has 2–10 copies of the circular mtDNA, encoding 13 protein subunits of the respiratory chain (mostly Complex I, plus parts of III, IV, V), 22 tRNAs and 2 rRNAs. mtDNA is maternally inherited and mutates ~10× faster than nuclear DNA — a major source of mitochondrial diseases.',
      de: 'Jedes Mitochondrium hat 2–10 Kopien der zirkulaeren mtDNA, die 13 Proteinuntereinheiten der Atmungskette (meist Komplex I, plus Teile von III, IV, V) sowie 22 tRNAs und 2 rRNAs codieren. mtDNA wird maternal vererbt und mutiert ~10× schneller als nukleaere DNA — eine Hauptquelle mitochondrialer Erkrankungen.',
    },
    facts: [
      { en: '~16.6 kb circular', de: '~16,6 kb zirkulaer' },
      { en: '37 genes (13 proteins, 22 tRNA, 2 rRNA)', de: '37 Gene (13 Proteine, 22 tRNA, 2 rRNA)' },
      { en: 'Maternally inherited', de: 'Maternal vererbt' },
      { en: 'Mutates ~10× faster than nDNA', de: 'Mutiert ~10× schneller als nDNA' },
    ],
  },

  'mito-ribosome': {
    id: 'mito-ribosome',
    category: 'matrix-content',
    name: { en: 'Mitochondrial Ribosome (55S)', de: 'Mito-Ribosom (55S)' },
    shortDesc: {
      en: 'Specialised ribosome that translates the 13 mtDNA-encoded proteins.',
      de: 'Spezialisiertes Ribosom, das die 13 mtDNA-codierten Proteine translatiert.',
    },
    longDesc: {
      en: 'Mitoribosomes are smaller (55S) than cytosolic ribosomes (80S) and resemble bacterial ribosomes — evidence for the endosymbiotic origin of mitochondria. They are unusually protein-rich. Some antibiotics that target bacterial ribosomes also affect mitoribosomes (side effects).',
      de: 'Mitoribosomen sind kleiner (55S) als zytosolische Ribosomen (80S) und aehneln bakteriellen Ribosomen — Beleg fuer den endosymbiotischen Ursprung der Mitochondrien. Sie sind ungewoehnlich protein-reich. Manche Antibiotika gegen bakterielle Ribosomen treffen auch Mitoribosomen (Nebenwirkungen).',
    },
    facts: [
      { en: '55S (28S + 39S)', de: '55S (28S + 39S)' },
      { en: 'Bacterial-like (endosymbiosis)', de: 'Bakteriell-aehnlich (Endosymbiose)' },
    ],
  },

  'matrix-granule': {
    id: 'matrix-granule',
    category: 'matrix-content',
    name: { en: 'Matrix Granule', de: 'Matrix-Granulum' },
    shortDesc: {
      en: 'Storage particles for Ca²⁺ and inorganic phosphate.',
      de: 'Speicher-Granula fuer Ca²⁺ und anorganisches Phosphat.',
    },
    longDesc: {
      en: 'Dense granules (~30–50 nm) seen in EM images. They buffer matrix Ca²⁺ via calcium phosphate precipitation. Mitochondria are major Ca²⁺ buffers in the cell — important for muscle contraction and signalling.',
      de: 'Dichte Granula (~30–50 nm) in EM-Bildern. Sie puffern Matrix-Ca²⁺ ueber Calciumphosphat-Praezipitation. Mitochondrien sind wichtige Ca²⁺-Puffer der Zelle — wichtig fuer Muskelkontraktion und Signalwege.',
    },
    facts: [
      { en: '~30–50 nm', de: '~30–50 nm' },
      { en: 'Stores Ca²⁺ + Pᵢ', de: 'Speichert Ca²⁺ + Pᵢ' },
    ],
  },

  'krebs-cluster': {
    id: 'krebs-cluster',
    category: 'matrix-content',
    name: { en: 'Krebs cycle enzymes', de: 'Citratzyklus-Enzyme' },
    shortDesc: {
      en: 'The 8 enzymes of the citric acid cycle live in the matrix.',
      de: 'Die 8 Enzyme des Citratzyklus leben in der Matrix.',
    },
    longDesc: {
      en: 'Pyruvate from glycolysis enters the matrix and is converted to acetyl-CoA, which feeds the Krebs cycle. Each turn produces 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ — the NADH/FADH₂ feed directly into the respiratory chain. The cycle enzymes are loosely organised in a "metabolon" for substrate channelling.',
      de: 'Pyruvat aus der Glykolyse kommt in die Matrix und wird zu Acetyl-CoA umgewandelt, das den Citratzyklus antreibt. Jede Runde produziert 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ — die NADH/FADH₂ speisen direkt die Atmungskette. Die Zyklus-Enzyme sind locker als „Metabolon" zur Substratkanalisierung organisiert.',
    },
    facts: [
      { en: 'Per turn: 3 NADH, 1 FADH₂, 1 GTP', de: 'Pro Runde: 3 NADH, 1 FADH₂, 1 GTP' },
      { en: 'Discovered by Hans Krebs (1937, Nobel 1953)', de: 'Entdeckt von Hans Krebs (1937, Nobel 1953)' },
    ],
  },

  'crista-junction': {
    id: 'crista-junction',
    category: 'membrane',
    name: { en: 'Crista junction', de: 'Cristae-Junction' },
    shortDesc: {
      en: 'Narrow neck connecting cristae to the inner boundary membrane.',
      de: 'Schmaler Hals, der Cristae mit der inneren Grenz-Membran verbindet.',
    },
    longDesc: {
      en: 'Crista junctions are tubular constrictions (~25 nm diameter) that physically connect each crista to the inner boundary membrane. They are organised by the MICOS protein complex. The narrow neck restricts diffusion: cyt c stays in cristae, separating the redox-active zone from the rest.',
      de: 'Cristae-Junctions sind tubulaere Verengungen (~25 nm Durchmesser), die jede Crista mit der inneren Grenz-Membran verbinden. Sie werden vom MICOS-Proteinkomplex organisiert. Der schmale Hals limitiert Diffusion: cyt c bleibt in der Crista, was die Redox-aktive Zone vom Rest trennt.',
    },
    facts: [
      { en: '~25 nm diameter', de: '~25 nm Durchmesser' },
      { en: 'Organised by MICOS complex', de: 'Vom MICOS-Komplex organisiert' },
    ],
  },

  // ========================== Complex I subunits ==========================
  'ci-matrix-arm': {
    id: 'ci-matrix-arm',
    category: 'subunit',
    name: { en: 'Matrix arm (N + Q modules)', de: 'Matrixarm (N- + Q-Modul)' },
    shortDesc: {
      en: 'The hydrophilic head sticking into the matrix — receives NADH and shuttles electrons.',
      de: 'Der hydrophile Kopf, der in die Matrix ragt — empfaengt NADH und reicht Elektronen weiter.',
    },
    longDesc: {
      en: 'The matrix arm contains the N-module (NADH binding, FMN) and the Q-module (Fe-S relay leading to the ubiquinone pocket). Core subunits include NDUFV1 (FMN), NDUFV2, NDUFS1 (3 Fe-S clusters), NDUFS7/S8.',
      de: 'Der Matrixarm enthaelt das N-Modul (NADH-Bindung, FMN) und das Q-Modul (Fe-S-Relais zur Ubichinon-Tasche). Kern-Untereinheiten: NDUFV1 (FMN), NDUFV2, NDUFS1 (3 Fe-S-Cluster), NDUFS7/S8.',
    },
    function: {
      en: 'NADH oxidation, electron relay to Q',
      de: 'NADH-Oxidation, Elektronen-Relais zu Q',
    },
    facts: [
      { en: '~14 core subunits', de: '~14 Kern-Untereinheiten' },
      { en: 'Holds FMN + 7 Fe-S clusters', de: 'Beherbergt FMN + 7 Fe-S-Cluster' },
    ],
  },

  'ci-membrane-arm': {
    id: 'ci-membrane-arm',
    category: 'subunit',
    name: { en: 'Membrane arm (P-module)', de: 'Membranarm (P-Modul)' },
    shortDesc: {
      en: 'The proton-pumping module — four antiporter-like subunits push 4 H⁺ per 2 e⁻.',
      de: 'Das Protonenpumpen-Modul — vier antiporter-aehnliche Untereinheiten schieben 4 H⁺ pro 2 e⁻.',
    },
    longDesc: {
      en: 'The membrane arm has four homologous antiporter subunits (ND1/ND2/ND4/ND5) that pump protons via long-range conformational coupling driven by Q reduction in the matrix arm.',
      de: 'Der Membranarm enthaelt vier homologe Antiporter-Untereinheiten (ND1/ND2/ND4/ND5), die Protonen ueber konformationelle Fernkopplung aus der Q-Reduktion im Matrixarm pumpen.',
    },
    function: {
      en: 'Pumps 4 H⁺ per 2 e⁻ across the membrane',
      de: 'Pumpt 4 H⁺ pro 2 e⁻ ueber die Membran',
    },
    facts: [
      { en: '4 antiporter-like subunits (ND1/2/4/5)', de: '4 antiporter-Untereinheiten (ND1/2/4/5)' },
      { en: 'mt-DNA encoded subunits', de: 'mt-DNA codierte Untereinheiten' },
    ],
  },

  'ci-q-pocket': {
    id: 'ci-q-pocket',
    category: 'subunit',
    name: { en: 'Q binding pocket', de: 'Q-Bindungs-Tasche' },
    shortDesc: {
      en: 'Where ubiquinone gets its 2 electrons + 2 H⁺ → ubiquinol.',
      de: 'Hier holt sich Ubichinon 2 Elektronen + 2 H⁺ → Ubichinol.',
    },
    longDesc: {
      en: 'A long, narrow tunnel between the matrix and membrane arms. Q diffuses in from the bilayer; reduction of Q to QH₂ at this site triggers the conformational wave that drives proton pumping in the membrane arm.',
      de: 'Ein langer, schmaler Kanal zwischen Matrix- und Membranarm. Q diffundiert aus der Doppelschicht; die Reduktion von Q zu QH₂ an dieser Stelle loest die Konformationswelle aus, die das Protonenpumpen im Membranarm antreibt.',
    },
    facts: [
      { en: 'Coupling site for proton pumping', de: 'Kopplungsstelle fuers Protonenpumpen' },
      { en: 'Inhibited by rotenone, piericidin', de: 'Gehemmt durch Rotenon, Piericidin' },
    ],
  },

  'nd1': {
    id: 'nd1',
    category: 'subunit',
    name: { en: 'ND1 — proton channel (Q-proximal)', de: 'ND1 — Protonenkanal (Q-nah)' },
    shortDesc: {
      en: 'mt-DNA encoded antiporter-like subunit closest to the Q pocket. Key Glu143 residue.',
      de: 'mt-DNA-codierte Antiporter-Untereinheit nahe der Q-Tasche. Kern-Residuum Glu143.',
    },
    longDesc: {
      en: 'ND1 sits at the joint between matrix and membrane arm. Its rearrangement on Q reduction triggers the conformational wave through ND2/ND4/ND5. Mutations cause LHON (Leber hereditary optic neuropathy).',
      de: 'ND1 sitzt am Knick zwischen Matrix- und Membranarm. Seine Umlagerung bei Q-Reduktion startet die Konformationswelle durch ND2/ND4/ND5. Mutationen verursachen LHON (Leber-Optikusatrophie).',
    },
    function: { en: 'Pumps 1 H⁺; transmits coupling wave', de: 'Pumpt 1 H⁺; leitet Kopplungswelle weiter' },
    facts: [
      { en: 'mt-DNA encoded (MT-ND1)', de: 'mt-DNA-codiert (MT-ND1)' },
      { en: 'LHON mutations: m.3460G>A, m.4160T>C', de: 'LHON-Mutationen: m.3460G>A, m.4160T>C' },
    ],
  },

  'nd2': {
    id: 'nd2',
    category: 'subunit',
    name: { en: 'ND2 — antiporter', de: 'ND2 — Antiporter' },
    shortDesc: {
      en: 'Proton-pumping antiporter subunit. Conserved His143 is the central proton residue.',
      de: 'Protonenpumpende Antiporter-Untereinheit. Konserviertes His143 ist das zentrale Protonen-Residuum.',
    },
    longDesc: {
      en: 'One of three NuoL-type antiporter subunits (ND2/ND4/ND5). 14 transmembrane helices. Conformational changes propagated by the central piston-like helix HL drive proton translocation.',
      de: 'Eine von drei NuoL-typischen Antiporter-Untereinheiten (ND2/ND4/ND5). 14 Transmembranhelices. Eine zentrale Kolben-Helix HL überträgt die Konformationsänderung und treibt das Protonenpumpen.',
    },
    function: { en: 'Pumps 1 H⁺ per turnover', de: 'Pumpt 1 H⁺ pro Umsatz' },
    facts: [{ en: 'mt-DNA encoded (MT-ND2)', de: 'mt-DNA-codiert (MT-ND2)' }],
  },

  'nd4': {
    id: 'nd4',
    category: 'subunit',
    name: { en: 'ND4 — antiporter', de: 'ND4 — Antiporter' },
    shortDesc: {
      en: 'Central antiporter subunit; Glu378 is the broken-helix proton residue.',
      de: 'Zentrale Antiporter-Untereinheit; Glu378 ist das Kernresiduum in der gebrochenen Helix.',
    },
    longDesc: {
      en: 'Middle of the three NuoL paralogs. Sits in the central section of the membrane arm and pumps 1 H⁺ per cycle. Common LHON mutation m.11778G>A maps here.',
      de: 'Mittlere der drei NuoL-Paraloge. Sitzt im Mittelteil des Membranarms und pumpt 1 H⁺ pro Zyklus. Häufigste LHON-Mutation m.11778G>A liegt hier.',
    },
    function: { en: 'Pumps 1 H⁺ per turnover', de: 'Pumpt 1 H⁺ pro Umsatz' },
    facts: [
      { en: 'mt-DNA encoded (MT-ND4)', de: 'mt-DNA-codiert (MT-ND4)' },
      { en: 'LHON: m.11778G>A (~70% of cases)', de: 'LHON: m.11778G>A (~70% der Fälle)' },
    ],
  },

  'nd5': {
    id: 'nd5',
    category: 'subunit',
    name: { en: 'ND5 — distal antiporter', de: 'ND5 — distaler Antiporter' },
    shortDesc: {
      en: 'Furthest antiporter from the Q pocket — pumps the last H⁺ via Lys392.',
      de: 'Antiporter am weitesten entfernt von der Q-Tasche — pumpt das letzte H⁺ via Lys392.',
    },
    longDesc: {
      en: 'The terminal antiporter. The 110-Å-long horizontal HL helix runs across ND2/ND4/ND5 and is thought to be the mechanical link transmitting the conformational wave from the Q site to all three pumping sites.',
      de: 'Der terminale Antiporter. Die 110 Å lange horizontale HL-Helix läuft über ND2/ND4/ND5 und gilt als die mechanische Verbindung, die die Konformationswelle von der Q-Stelle zu allen drei Pumpstellen weiterträgt.',
    },
    function: { en: 'Pumps 1 H⁺; HL-helix anchor', de: 'Pumpt 1 H⁺; Anker der HL-Helix' },
    facts: [{ en: 'mt-DNA encoded (MT-ND5)', de: 'mt-DNA-codiert (MT-ND5)' }],
  },

  'nd6': {
    id: 'nd6',
    category: 'subunit',
    name: { en: 'ND6 — A/D switch', de: 'ND6 — A/D-Schalter' },
    shortDesc: {
      en: 'Small subunit on the matrix side; gates the active (A) ↔ deactive (D) state.',
      de: 'Kleine Untereinheit auf der Matrixseite; schaltet zwischen Aktiv- (A) und Deaktiv-Zustand (D).',
    },
    longDesc: {
      en: 'On standby (D-state, low substrate, ischaemia) ND6 reorganises and disconnects Q-pocket from pumps. Reactivation requires turnover. The D→A switch is thought to limit ROS damage during ischaemia/reperfusion.',
      de: 'Im Ruhezustand (D-State, wenig Substrat, Ischämie) lagert sich ND6 um und entkoppelt Q-Tasche und Pumpen. Reaktivierung erfordert Umsatz. Der D→A-Schalter limitiert vermutlich ROS-Schäden bei Ischämie/Reperfusion.',
    },
    function: { en: 'Active/deactive conformational gate', de: 'Aktiv-/Deaktiv-Konformationsschalter' },
    facts: [{ en: 'mt-DNA encoded (MT-ND6, on light strand)', de: 'mt-DNA-codiert (MT-ND6, am leichten Strang)' }],
  },

  'ndufv1': {
    id: 'ndufv1',
    category: 'subunit',
    name: { en: 'NDUFV1 — FMN binder, NADH entry', de: 'NDUFV1 — FMN-Bindung, NADH-Eingang' },
    shortDesc: {
      en: 'Holds FMN; receives the hydride from NADH at the very tip of the matrix arm.',
      de: 'Bindet FMN; nimmt das Hydrid von NADH an der Spitze des Matrixarms entgegen.',
    },
    longDesc: {
      en: 'NDUFV1 is the catalytic core of the N-module. NADH docks here and transfers a hydride (2 e⁻ + H⁺) onto FMN. The reduced FMNH₂ then hands single electrons to Fe-S cluster N3 in NDUFS1.',
      de: 'NDUFV1 ist der katalytische Kern des N-Moduls. NADH dockt hier an und überträgt ein Hydrid (2 e⁻ + H⁺) auf FMN. Das reduzierte FMNH₂ gibt dann einzelne Elektronen an den Fe-S-Cluster N3 in NDUFS1 weiter.',
    },
    function: { en: 'Catalyses NADH → FMN reduction', de: 'Katalysiert NADH → FMN Reduktion' },
    facts: [
      { en: 'Nuclear-encoded; ~51 kDa', de: 'Kern-codiert; ~51 kDa' },
      { en: 'Mutations: Leigh syndrome', de: 'Mutationen: Leigh-Syndrom' },
    ],
    uniprotId: 'P49821',
  },

  'ndufs1': {
    id: 'ndufs1',
    category: 'subunit',
    name: { en: 'NDUFS1 — Fe-S relay (N3·N4·N5)', de: 'NDUFS1 — Fe-S-Relais (N3·N4·N5)' },
    shortDesc: {
      en: 'Largest hydrophilic subunit — three Fe-S clusters in a row, the main electron wire.',
      de: 'Größte hydrophile Untereinheit — drei Fe-S-Cluster in Reihe, der Haupt-Elektronendraht.',
    },
    longDesc: {
      en: 'NDUFS1 carries [4Fe-4S] cluster N3 (closest to FMN), [4Fe-4S] N4, and [2Fe-2S] N5. Electrons hop ~14 Å between clusters towards the Q-pocket. Together with NDUFS2/S7/S8 it forms the Fe-S electron wire of the matrix arm.',
      de: 'NDUFS1 trägt [4Fe-4S]-Cluster N3 (FMN-nah), [4Fe-4S] N4 und [2Fe-2S] N5. Elektronen springen ~14 Å zwischen Clustern Richtung Q-Tasche. Zusammen mit NDUFS2/S7/S8 bildet es den Fe-S-Elektronendraht des Matrixarms.',
    },
    function: { en: 'Electron wire FMN → Q-pocket', de: 'Elektronendraht FMN → Q-Tasche' },
    facts: [
      { en: 'Nuclear-encoded; ~75 kDa', de: 'Kern-codiert; ~75 kDa' },
      { en: 'Three Fe-S clusters in tandem', de: 'Drei Fe-S-Cluster hintereinander' },
    ],
    uniprotId: 'P28331',
  },

  // ========================== Complex II subunits ==========================
  'sdh-a': {
    id: 'sdh-a',
    category: 'subunit',
    name: { en: 'SDHA — flavoprotein', de: 'SDHA — Flavoprotein' },
    shortDesc: {
      en: 'Catalytic subunit binding FAD; oxidises succinate to fumarate.',
      de: 'Katalytische Untereinheit mit FAD-Bindung; oxidiert Succinat zu Fumarat.',
    },
    longDesc: {
      en: 'The largest subunit (~70 kDa). Holds the FAD covalently and the substrate site for succinate. The two electrons from succinate first reduce FAD → FADH₂.',
      de: 'Die groesste Untereinheit (~70 kDa). Bindet FAD kovalent und enthaelt die Substratbindungsstelle fuer Succinat. Die zwei Elektronen aus dem Succinat reduzieren erst FAD → FADH₂.',
    },
    function: { en: 'Succinate → fumarate; reduces FAD', de: 'Succinat → Fumarat; reduziert FAD' },
    facts: [
      { en: '~70 kDa, FAD covalently attached', de: '~70 kDa, FAD kovalent gebunden' },
      { en: 'Mutations cause paraganglioma', de: 'Mutationen → Paragangliom' },
    ],
    uniprotId: 'P31040',
  },

  'sdh-b': {
    id: 'sdh-b',
    category: 'subunit',
    name: { en: 'SDHB — Fe-S protein', de: 'SDHB — Fe-S-Protein' },
    shortDesc: {
      en: 'Iron-sulfur subunit — three Fe-S clusters relay electrons from SDHA to ubiquinone.',
      de: 'Eisen-Schwefel-Untereinheit — drei Fe-S-Cluster transportieren Elektronen von SDHA zu Ubichinon.',
    },
    longDesc: {
      en: 'Carries [2Fe-2S], [4Fe-4S] and [3Fe-4S] clusters in series. Electrons hop through these clusters from FADH₂ in SDHA towards the Q-binding site in SDHC/D.',
      de: 'Enthaelt [2Fe-2S], [4Fe-4S] und [3Fe-4S] Cluster in Reihe. Elektronen springen ueber diese Cluster vom FADH₂ in SDHA Richtung Q-Bindungsstelle in SDHC/D.',
    },
    function: { en: 'Electron relay (3 Fe-S clusters)', de: 'Elektronen-Relais (3 Fe-S-Cluster)' },
    facts: [
      { en: '3 Fe-S clusters in tandem', de: '3 Fe-S-Cluster hintereinander' },
      { en: 'Mutations cause hereditary tumours', de: 'Mutationen → erbliche Tumoren' },
    ],
    uniprotId: 'P21912',
  },

  'sdh-c': {
    id: 'sdh-c',
    category: 'subunit',
    name: { en: 'SDHC — heme b membrane subunit', de: 'SDHC — Häm-b-Membranuntereinheit' },
    shortDesc: {
      en: 'Membrane subunit holding heme b and one half of the Q binding site.',
      de: 'Membranuntereinheit mit Haem b und einer Haelfte der Q-Bindestelle.',
    },
    longDesc: {
      en: 'Together with SDHD it anchors the catalytic head to the inner membrane and forms the ubiquinone binding pocket. The bound heme b is a quality-control "electron sink" — its physiological role is debated.',
      de: 'Zusammen mit SDHD verankert sie den katalytischen Kopf in der Innenmembran und bildet die Q-Bindungstasche. Das gebundene Haem b dient als „Elektronen-Senke" zur Qualitaetskontrolle — die genaue physiologische Rolle ist umstritten.',
    },
    function: { en: 'Membrane anchor + Q binding (with SDHD)', de: 'Membrananker + Q-Bindung (mit SDHD)' },
    facts: [
      { en: '1 heme b cofactor', de: '1 Haem-b-Cofaktor' },
    ],
    uniprotId: 'Q99643',
  },

  'sdh-d': {
    id: 'sdh-d',
    category: 'subunit',
    name: { en: 'SDHD — membrane anchor', de: 'SDHD — Membrananker' },
    shortDesc: {
      en: 'Small membrane subunit completing the Q binding site.',
      de: 'Kleine Membranuntereinheit, die die Q-Bindungsstelle vervollstaendigt.',
    },
    longDesc: {
      en: 'The smallest subunit. Together with SDHC anchors the soluble head and forms the second half of the Q-binding pocket where electrons reduce ubiquinone to ubiquinol.',
      de: 'Die kleinste Untereinheit. Bildet zusammen mit SDHC den Anker fuer den loeslichen Kopf und die zweite Haelfte der Q-Bindungstasche, wo Elektronen Ubichinon zu Ubichinol reduzieren.',
    },
    function: { en: 'Completes Q binding pocket', de: 'Vervollstaendigt die Q-Bindungstasche' },
    facts: [
      { en: 'Tumour-suppressor — mutations cause paraganglioma', de: 'Tumorsuppressor — Mutationen → Paragangliom' },
    ],
    uniprotId: 'O14521',
  },

  // ========================== Complex III subunits ==========================
  'cyt-b': {
    id: 'cyt-b',
    category: 'subunit',
    name: { en: 'Cytochrome b (MT-CYB)', de: 'Cytochrom b (MT-CYB)' },
    shortDesc: {
      en: 'Membrane subunit with two hemes b — heart of the Q-cycle.',
      de: 'Membranuntereinheit mit zwei Haem b — Herzstueck des Q-Zyklus.',
    },
    longDesc: {
      en: 'Cytochrome b carries two b-type hemes: heme bL near the IMS-side (Qo site) and heme bH near the matrix-side (Qi site). Electrons "bifurcate" at the Qo site — one to Rieske/cyt c₁/cyt c, the other through bL → bH → Qi.',
      de: 'Cytochrom b traegt zwei b-Haeme: Haem bL nahe der IMS-Seite (Qo-Stelle) und Haem bH nahe der Matrix-Seite (Qi-Stelle). Am Qo-Standort „bifurkieren" Elektronen — eines zu Rieske/cyt c₁/cyt c, das andere ueber bL → bH → Qi.',
    },
    function: { en: 'Q-cycle electron bifurcation', de: 'Q-Zyklus Elektronen-Bifurkation' },
    facts: [
      { en: 'mtDNA-encoded', de: 'mtDNA-kodiert' },
      { en: 'Inhibitor: antimycin A (Qi)', de: 'Inhibitor: Antimycin A (Qi)' },
    ],
    uniprotId: 'P00156',
  },

  'cyt-c1-subunit': {
    id: 'cyt-c1-subunit',
    category: 'subunit',
    name: { en: 'Cytochrome c₁', de: 'Cytochrom c₁' },
    shortDesc: {
      en: 'IMS-facing subunit with covalently bound heme c₁ — exit port to cyt c.',
      de: 'IMS-orientierte Untereinheit mit kovalent gebundenem Haem c₁ — Ausgang zu cyt c.',
    },
    longDesc: {
      en: 'Cyt c₁ has a single heme c covalently attached via two cysteines. It receives an electron from the Rieske ISP and hands it off to soluble cytochrome c at a docking interface in the IMS.',
      de: 'Cyt c₁ traegt ein einziges Haem c, kovalent ueber zwei Cysteine gebunden. Es nimmt ein Elektron von der Rieske-ISP auf und uebergibt es an loesliches Cytochrom c an einer Andockstelle im IMS.',
    },
    function: { en: 'Hands electron to cyt c', de: 'Gibt Elektron an cyt c' },
    facts: [
      { en: 'Heme c₁ thioether-linked', de: 'Haem c₁ Thioether-gebunden' },
    ],
    uniprotId: 'P08574',
  },

  'rieske-protein': {
    id: 'rieske-protein',
    category: 'subunit',
    name: { en: 'Rieske ISP (UQCRFS1)', de: 'Rieske-ISP (UQCRFS1)' },
    shortDesc: {
      en: 'Mobile-head subunit with [2Fe-2S] — swings between Qo and cyt c₁.',
      de: 'Beweglicher Kopf mit [2Fe-2S] — pendelt zwischen Qo und cyt c₁.',
    },
    longDesc: {
      en: 'The "head" of the Rieske subunit physically swings during the Q-cycle, picking up an electron from QH₂ at Qo and delivering it to heme c₁. The [2Fe-2S] cluster has unusual histidine ligation.',
      de: 'Der „Kopf" der Rieske-Untereinheit schwingt physisch waehrend des Q-Zyklus, holt ein Elektron vom QH₂ am Qo und liefert es an Haem c₁. Der [2Fe-2S]-Cluster hat ungewoehnliche Histidin-Liganden.',
    },
    function: { en: 'Mobile electron shuttle Qo → c₁', de: 'Beweglicher e⁻-Shuttle Qo → c₁' },
    facts: [
      { en: 'Two histidine ligands (unique)', de: 'Zwei Histidin-Liganden (einzigartig)' },
    ],
    uniprotId: 'P47985',
  },

  'qo-site': {
    id: 'qo-site',
    category: 'subunit',
    name: { en: 'Qo site', de: 'Qo-Stelle' },
    shortDesc: {
      en: 'IMS-side Q binding pocket — where ubiquinol is oxidised.',
      de: 'IMS-seitige Q-Bindetasche — wo Ubichinol oxidiert wird.',
    },
    longDesc: {
      en: 'At Qo, QH₂ donates its first e⁻ to the Rieske ISP (high-potential pathway) and its second e⁻ to heme bL (low-potential pathway). Two H⁺ are released into the IMS.',
      de: 'Am Qo gibt QH₂ sein erstes e⁻ an die Rieske-ISP (Hochpotenzial-Weg) und sein zweites e⁻ an Haem bL (Niedrigpotenzial-Weg) ab. Zwei H⁺ werden in den IMS abgegeben.',
    },
    facts: [
      { en: 'Bifurcation site', de: 'Bifurkations-Standort' },
      { en: 'Inhibitor: stigmatellin, myxothiazol', de: 'Inhibitor: Stigmatellin, Myxothiazol' },
    ],
  },

  'qi-site': {
    id: 'qi-site',
    category: 'subunit',
    name: { en: 'Qi site', de: 'Qi-Stelle' },
    shortDesc: {
      en: 'Matrix-side Q binding pocket — where Q is reduced back to QH₂.',
      de: 'Matrix-seitige Q-Bindetasche — wo Q wieder zu QH₂ reduziert wird.',
    },
    longDesc: {
      en: 'After two Qo turnovers, two electrons (via bL → bH) reduce a Q at Qi to QH₂. Two H⁺ are taken up from the matrix. Net per Q-cycle: 4 H⁺ moved IMS-ward, 2 e⁻ delivered to cyt c.',
      de: 'Nach zwei Qo-Umsaetzen reduzieren zwei Elektronen (ueber bL → bH) ein Q am Qi zu QH₂. Zwei H⁺ werden aus der Matrix aufgenommen. Netto pro Q-Zyklus: 4 H⁺ Richtung IMS, 2 e⁻ an cyt c.',
    },
    facts: [
      { en: 'Inhibitor: antimycin A', de: 'Inhibitor: Antimycin A' },
    ],
  },

  // ========================== Complex IV subunits ==========================
  'cox1': {
    id: 'cox1',
    category: 'subunit',
    name: { en: 'COX1 (subunit I)', de: 'COX1 (Untereinheit I)' },
    shortDesc: {
      en: 'Catalytic core — holds heme a, heme a₃ and CuB; the O₂ reduction site lives here.',
      de: 'Katalytischer Kern — traegt Haem a, Haem a₃ und CuB; hier sitzt die O₂-Reduktion.',
    },
    longDesc: {
      en: 'The largest mt-DNA-encoded subunit (~57 kDa). Forms 12 transmembrane helices. Heme a transfers electrons to the binuclear centre (heme a₃ + CuB) where O₂ is bound and reduced to H₂O.',
      de: 'Die groesste mt-DNA-kodierte Untereinheit (~57 kDa). Bildet 12 Transmembranhelices. Haem a uebertraegt Elektronen ans binukleare Zentrum (Haem a₃ + CuB), wo O₂ gebunden und zu H₂O reduziert wird.',
    },
    function: { en: 'O₂ reduction; proton pumping', de: 'O₂-Reduktion; Protonenpumpen' },
    facts: [
      { en: 'mtDNA-encoded', de: 'mtDNA-kodiert' },
      { en: 'Holds heme a + binuclear centre', de: 'Beherbergt Haem a + binukleares Zentrum' },
    ],
    uniprotId: 'P00395',
  },

  'cox2': {
    id: 'cox2',
    category: 'subunit',
    name: { en: 'COX2 (subunit II)', de: 'COX2 (Untereinheit II)' },
    shortDesc: {
      en: 'IMS-facing subunit with the binuclear CuA centre — entry point for cyt c electrons.',
      de: 'IMS-seitige Untereinheit mit binuklearem CuA-Zentrum — Eintrittspunkt fuer cyt-c-Elektronen.',
    },
    longDesc: {
      en: 'COX2 has two transmembrane helices and a soluble IMS domain holding the CuA dinuclear copper centre. Cyt c docks here and donates an electron to CuA → heme a → binuclear centre.',
      de: 'COX2 hat zwei Transmembranhelices und eine loesliche IMS-Domaene mit dem CuA-Dinuklearzentrum. Cyt c dockt hier an und gibt ein Elektron an CuA → Haem a → binukleares Zentrum ab.',
    },
    function: { en: 'Cyt c docking + CuA electron entry', de: 'cyt c-Andocken + CuA-Elektroneneintritt' },
    facts: [
      { en: 'Binuclear CuA centre', de: 'Binukleares CuA-Zentrum' },
    ],
    uniprotId: 'P00403',
  },

  'cox3': {
    id: 'cox3',
    category: 'subunit',
    name: { en: 'COX3 (subunit III)', de: 'COX3 (Untereinheit III)' },
    shortDesc: {
      en: 'Structural subunit — no cofactors. Helps stabilise the proton channels.',
      de: 'Strukturuntereinheit — keine Cofaktoren. Stabilisiert die Protonenkanaele.',
    },
    longDesc: {
      en: 'COX3 has 7 transmembrane helices and contains no redox cofactors. It is essential for assembly and for keeping the K- and D-pathway proton channels intact.',
      de: 'COX3 hat 7 Transmembranhelices und enthaelt keine Redox-Cofaktoren. Ist essenziell fuer den Zusammenbau und haelt die K- und D-Protonenkanaele intakt.',
    },
    function: { en: 'Structural; proton channel stability', de: 'Strukturell; Stabilitaet der Protonenkanaele' },
    uniprotId: 'P00414',
  },

  'binuclear-centre': {
    id: 'binuclear-centre',
    category: 'subunit',
    name: { en: 'Binuclear centre (heme a₃ + CuB)', de: 'Binukleares Zentrum (heme a₃ + CuB)' },
    shortDesc: {
      en: 'The active site where O₂ binds and is split into 2 H₂O.',
      de: 'Das aktive Zentrum, wo O₂ bindet und zu 2 H₂O gespalten wird.',
    },
    longDesc: {
      en: 'A heme-iron / copper pair only ~5 Å apart. O₂ binds between Fe (heme a₃) and CuB and is reduced in a four-electron, four-proton step to two waters. Cyanide and CO bind here as inhibitors.',
      de: 'Ein Haem-Eisen / Kupfer-Paar in nur ~5 Å Abstand. O₂ bindet zwischen Fe (Haem a₃) und CuB und wird in einer Vier-Elektronen-, Vier-Protonen-Reaktion zu zwei Wassermolekuelen reduziert. Cyanid und CO binden hier als Inhibitoren.',
    },
    function: { en: 'O₂ reduction site', de: 'O₂-Reduktions-Standort' },
    facts: [
      { en: '4 e⁻ + 4 H⁺ + O₂ → 2 H₂O', de: '4 e⁻ + 4 H⁺ + O₂ → 2 H₂O' },
      { en: 'Inhibitor: CN⁻, CO', de: 'Inhibitor: CN⁻, CO' },
    ],
  },

  // ========================== Complex V (ATP synthase) subunits ==========================
  'atp-c-ring': {
    id: 'atp-c-ring',
    category: 'subunit',
    name: { en: 'F₀ c-ring', de: 'F₀ c-Ring' },
    shortDesc: {
      en: 'The rotor — 8 c-subunits in mammals form a ring that rotates with the proton flow.',
      de: 'Der Rotor — 8 c-Untereinheiten beim Saeuger bilden einen Ring, der mit dem Protonenfluss rotiert.',
    },
    longDesc: {
      en: 'Each c-subunit carries an essential glutamate that grabs a proton from the IMS-side half-channel of the a-subunit. After ~360° rotation the proton is released into the matrix-side half-channel. 8 c → 8 H⁺ per full turn → ~3 ATP per turn at 3:1 stoichiometry.',
      de: 'Jede c-Untereinheit traegt ein essenzielles Glutamat, das ein Proton aus der IMS-seitigen Halbkanal-Pore der a-Untereinheit aufnimmt. Nach ~360° Rotation gibt es das Proton in die Matrix-Halbkanal ab. 8 c → 8 H⁺ pro Volldrehung → ~3 ATP pro Drehung bei 3:1.',
    },
    function: { en: 'Rotor — converts H⁺ flow into rotation', de: 'Rotor — wandelt H⁺-Fluss in Rotation um' },
    facts: [
      { en: 'Mammalian c-ring: 8 subunits', de: 'Saeuger-c-Ring: 8 Untereinheiten' },
      { en: 'Inhibitor: oligomycin (binds c-ring)', de: 'Inhibitor: Oligomycin (bindet am c-Ring)' },
    ],
    uniprotId: 'P05496',
  },

  'atp-a-subunit': {
    id: 'atp-a-subunit',
    category: 'subunit',
    name: { en: 'F₀ a-subunit', de: 'F₀ a-Untereinheit' },
    shortDesc: {
      en: 'Stator subunit with two half-channels — guides protons across the c-ring.',
      de: 'Stator-Untereinheit mit zwei Halbkanaelen — leitet Protonen ueber den c-Ring.',
    },
    longDesc: {
      en: 'The a-subunit sits next to the c-ring and contains two non-aligned proton half-channels: one open to the IMS, one to the matrix. A proton enters from the IMS side, rides on a c-subunit through the bilayer, and exits on the matrix side after a full rotation.',
      de: 'Die a-Untereinheit sitzt neben dem c-Ring und enthaelt zwei nicht-fluchtende Protonen-Halbkanaele: einer offen zum IMS, einer zur Matrix. Ein Proton tritt von der IMS-Seite ein, faehrt mit einer c-Untereinheit durch die Doppelschicht und tritt nach einer vollen Umdrehung auf der Matrix-Seite aus.',
    },
    function: { en: 'Two half-channels for proton transit', de: 'Zwei Halbkanaele fuer den Protonen-Transit' },
    facts: [
      { en: 'mtDNA-encoded (MT-ATP6)', de: 'mtDNA-kodiert (MT-ATP6)' },
    ],
    uniprotId: 'P00846',
  },

  'atp-b-stator': {
    id: 'atp-b-stator',
    category: 'subunit',
    name: { en: 'b₂ peripheral stalk', de: 'b₂-Peripherie-Stator' },
    shortDesc: {
      en: 'External "scaffold" that holds α₃β₃ still while γ rotates inside.',
      de: 'Aussenstator, der α₃β₃ festhaelt, waehrend γ im Innern rotiert.',
    },
    longDesc: {
      en: 'Without the stator, the F₁ head would simply spin together with γ and no catalysis would occur. The b-subunits, together with OSCP and F6, link the F₀ a-subunit to the F₁ head and prevent it from rotating.',
      de: 'Ohne Stator wuerde der F₁-Kopf einfach mit γ mitrotieren — keine Katalyse. Die b-Untereinheiten zusammen mit OSCP und F6 verbinden die F₀ a-Untereinheit mit dem F₁-Kopf und verhindern dessen Rotation.',
    },
    function: { en: 'Holds α₃β₃ stationary', de: 'Haelt α₃β₃ stationaer' },
    facts: [
      { en: 'Includes b, OSCP, F6, d', de: 'Umfasst b, OSCP, F6, d' },
    ],
    uniprotId: 'P24539',
  },

  'atp-gamma': {
    id: 'atp-gamma',
    category: 'subunit',
    name: { en: 'γ (gamma) rotor shaft', de: 'γ (Gamma) Rotor-Schaft' },
    shortDesc: {
      en: 'The asymmetric shaft that turns inside the α₃β₃ head — drives catalysis.',
      de: 'Der asymmetrische Schaft, der im α₃β₃-Kopf rotiert — treibt die Katalyse.',
    },
    longDesc: {
      en: 'γ is a coiled-coil that fits asymmetrically inside the α₃β₃ hexamer. Its 120° rotational steps force each β subunit through three conformations: open (no nucleotide), loose (binds ADP+Pᵢ), tight (catalyses ATP formation).',
      de: 'γ ist ein Coiled-Coil, das asymmetrisch im α₃β₃-Hexamer steckt. Seine 120°-Rotationsschritte zwingen jede β-Untereinheit durch drei Konformationen: open (kein Nukleotid), loose (bindet ADP+Pᵢ), tight (katalysiert ATP-Bildung).',
    },
    function: { en: 'Drives binding-change mechanism', de: 'Treibt den Bindungswechsel-Mechanismus' },
    facts: [
      { en: '120° steps; 3 ATPs per full turn', de: '120°-Schritte; 3 ATP pro Volldrehung' },
    ],
    uniprotId: 'P36542',
  },

  'atp-alpha': {
    id: 'atp-alpha',
    category: 'subunit',
    name: { en: 'F₁ α-subunit (×3)', de: 'F₁ α-Untereinheit (×3)' },
    shortDesc: {
      en: 'Regulatory subunit alternating with β in the F₁ head.',
      de: 'Regulatorische Untereinheit, im F₁-Kopf abwechselnd mit β.',
    },
    longDesc: {
      en: 'Three α subunits alternate with three β subunits in the F₁ head (α₃β₃ hexamer). α subunits bind ATP non-catalytically and contribute structurally to each catalytic site, but the actual chemistry happens on β.',
      de: 'Drei α-Untereinheiten wechseln sich mit drei β-Untereinheiten im F₁-Kopf ab (α₃β₃-Hexamer). α-Untereinheiten binden ATP nicht-katalytisch und tragen strukturell zu jeder katalytischen Stelle bei; die eigentliche Chemie laeuft auf β.',
    },
    function: { en: 'Structural / regulatory', de: 'Strukturell / regulatorisch' },
    facts: [
      { en: '3 copies in F₁', de: '3 Kopien in F₁' },
    ],
    uniprotId: 'P25705',
  },

  'atp-beta': {
    id: 'atp-beta',
    category: 'subunit',
    name: { en: 'F₁ β-subunit (×3)', de: 'F₁ β-Untereinheit (×3)' },
    shortDesc: {
      en: 'Catalytic subunit — three copies, each cycling through ADP+Pᵢ → ATP.',
      de: 'Katalytische Untereinheit — drei Kopien, jede durchlaeuft ADP+Pᵢ → ATP.',
    },
    longDesc: {
      en: 'The three β subunits sit in three different conformations at any moment (Boyer\'s binding-change mechanism): one open, one loose with ADP+Pᵢ, one tight with newly formed ATP. A 120° γ rotation cycles each β to the next state.',
      de: 'Die drei β-Untereinheiten liegen jederzeit in drei verschiedenen Konformationen vor (Boyers Bindungswechsel): eine open, eine loose mit ADP+Pᵢ, eine tight mit frisch gebildetem ATP. Eine 120°-Drehung von γ bringt jede β in den naechsten Zustand.',
    },
    function: { en: 'Catalyses ADP + Pᵢ → ATP', de: 'Katalysiert ADP + Pᵢ → ATP' },
    facts: [
      { en: '3 copies; binding-change mechanism', de: '3 Kopien; Bindungswechsel-Mechanismus' },
      { en: 'Boyer/Walker, Nobel 1997', de: 'Boyer/Walker, Nobelpreis 1997' },
    ],
    uniprotId: 'P06576',
  },
};
