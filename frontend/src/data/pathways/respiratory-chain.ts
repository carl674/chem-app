import type { PathwayMap } from '../../types/pathway';

export const RESPIRATORY_CHAIN: PathwayMap = {
  id: 'respiratory-chain',
  name: {
    en: 'Respiratory Chain',
    de: 'Atmungskette',
  },
  description: {
    en: 'Where the cell produces ATP — the inner mitochondrial membrane.',
    de: 'Wo die Zelle ATP produziert — an der inneren Mitochondrienmembran.',
  },
  initialStageId: 'overview',
  quickJumps: [
    { stageId: 'overview', label: { en: 'Overview', de: 'Uebersicht' } },
    { stageId: 'cristae', label: { en: 'Cristae membrane', de: 'Cristae-Membran' } },
    { stageId: 'complex-i-detail', label: { en: 'Complex I', de: 'Komplex I' } },
    { stageId: 'complex-ii-detail', label: { en: 'Complex II', de: 'Komplex II' } },
    { stageId: 'complex-iii-detail', label: { en: 'Complex III', de: 'Komplex III' } },
    { stageId: 'complex-iv-detail', label: { en: 'Complex IV', de: 'Komplex IV' } },
    { stageId: 'complex-v-detail', label: { en: 'ATP synthase', de: 'ATP-Synthase' } },
  ],
  stages: {
    overview: {
      id: 'overview',
      title: { en: 'Mitochondrion', de: 'Mitochondrium' },
      subtitle: { en: 'Overview', de: 'Uebersicht' },
      description: {
        en: 'The mitochondrion is the cell’s power plant. The respiratory chain runs along the inner membrane (the cristae).',
        de: 'Das Mitochondrium ist das Kraftwerk der Zelle. Die Atmungskette laeuft an der inneren Membran (den Cristae) ab.',
      },
      viewBox: { x: 0, y: 0, w: 800, h: 500 },
      layout: 'mito-overview',
      hotspots: [
        {
          id: 'enter-cristae',
          x: 400,
          y: 250,
          r: 38,
          label: { en: 'Zoom into the cristae', de: 'In die Cristae reinzoomen' },
          action: { type: 'goto-stage', stageId: 'cristae' },
        },
      ],
    },

    cristae: {
      id: 'cristae',
      parentId: 'overview',
      title: { en: 'Cristae membrane', de: 'Cristae-Membran' },
      subtitle: { en: 'Five complexes', de: 'Fuenf Komplexe' },
      description: {
        en: 'Electrons travel from NADH through Complex I → Q → III → cyt c → IV to oxygen. Complexes I, III, IV pump protons; the ATP synthase uses the gradient to make ATP.',
        de: 'Elektronen wandern von NADH ueber Komplex I → Q → III → cyt c → IV zu Sauerstoff. Komplex I, III, IV pumpen Protonen; die ATP-Synthase nutzt den Gradienten fuer ATP.',
      },
      viewBox: { x: 0, y: 0, w: 1000, h: 500 },
      layout: 'cristae-membrane',
      hotspots: [],
    },

    'complex-i-detail': {
      id: 'complex-i-detail',
      parentId: 'cristae',
      title: { en: 'Complex I — NADH-Dehydrogenase', de: 'Komplex I — NADH-Dehydrogenase' },
      subtitle: { en: 'L-shaped, ~45 subunits', de: 'L-Form, ~45 Untereinheiten' },
      description: {
        en: 'NADH gives 2 e⁻ to FMN. Electrons hop along seven Fe-S clusters to ubiquinone in the membrane arm. The redox energy drives 4 H⁺ across the membrane.',
        de: 'NADH gibt 2 e⁻ an FMN ab. Elektronen springen ueber sieben Fe-S-Cluster zum Ubichinon im Membranarm. Die Redoxenergie pumpt 4 H⁺ ueber die Membran.',
      },
      viewBox: { x: 0, y: 0, w: 1100, h: 800 },
      layout: 'complex-detail',
      layoutProps: { complex: 'i' },
      hotspots: [],
    },

    'complex-ii-detail': {
      id: 'complex-ii-detail',
      parentId: 'cristae',
      title: { en: 'Complex II — Succinate-DH', de: 'Komplex II — Succinat-DH' },
      subtitle: { en: '4 subunits, no proton pumping', de: '4 Untereinheiten, kein Protonenpumpen' },
      description: {
        en: 'Succinate → fumarate gives 2 e⁻ + 2 H⁺ to FAD. They travel along three Fe-S clusters to ubiquinone. Complex II is the only complex shared with the Krebs cycle.',
        de: 'Succinat → Fumarat gibt 2 e⁻ + 2 H⁺ an FAD ab. Diese laufen ueber drei Fe-S-Cluster zu Ubichinon. Komplex II ist der einzige Komplex, der mit dem Citratzyklus geteilt wird.',
      },
      viewBox: { x: 0, y: 0, w: 1000, h: 720 },
      layout: 'complex-detail',
      layoutProps: { complex: 'ii' },
      hotspots: [],
    },

    'complex-iii-detail': {
      id: 'complex-iii-detail',
      parentId: 'cristae',
      title: { en: 'Complex III — Cytochrome bc₁', de: 'Komplex III — Cytochrom bc₁' },
      subtitle: { en: 'Dimer, runs the Q-cycle', de: 'Dimerisch, treibt den Q-Zyklus an' },
      description: {
        en: 'Two Q binding sites: at Qo (IMS-side) ubiquinol is oxidised, one e⁻ goes via Rieske/heme c₁ to cyt c, the second e⁻ goes via heme b to Qi (matrix-side) where it reduces a Q to QH₂. Net: 4 H⁺ released to the IMS.',
        de: 'Zwei Q-Bindestellen: am Qo (IMS-Seite) wird Ubichinol oxidiert, ein e⁻ geht ueber Rieske/heme c₁ an cyt c, das zweite e⁻ via heme b zu Qi (Matrix-Seite), wo es ein Q zu QH₂ reduziert. Netto: 4 H⁺ in den IMS abgegeben.',
      },
      viewBox: { x: 0, y: 0, w: 1100, h: 760 },
      layout: 'complex-detail',
      layoutProps: { complex: 'iii' },
      hotspots: [],
    },

    'complex-iv-detail': {
      id: 'complex-iv-detail',
      parentId: 'cristae',
      title: { en: 'Complex IV — Cytochrome c-Oxidase', de: 'Komplex IV — Cytochrom-c-Oxidase' },
      subtitle: { en: 'The terminal oxidase', de: 'Die Endoxidase' },
      description: {
        en: '4 cyt c hand off 4 e⁻ via CuA → heme a → binuclear centre (heme a₃ + CuB), where O₂ is reduced to 2 H₂O. Pumps 2 H⁺ per 2 e⁻.',
        de: '4 cyt c geben 4 e⁻ ab ueber CuA → heme a → binukleares Zentrum (heme a₃ + CuB), wo O₂ zu 2 H₂O reduziert wird. Pumpt 2 H⁺ pro 2 e⁻.',
      },
      viewBox: { x: 0, y: 0, w: 1000, h: 720 },
      layout: 'complex-detail',
      layoutProps: { complex: 'iv' },
      hotspots: [],
    },

    'complex-v-detail': {
      id: 'complex-v-detail',
      parentId: 'cristae',
      title: { en: 'Complex V — ATP Synthase', de: 'Komplex V — ATP-Synthase' },
      subtitle: { en: 'F₀F₁ rotational catalyst', de: 'F₀F₁ Rotations-Katalysator' },
      description: {
        en: 'Protons flow from IMS through F₀ (a-subunit channel + c-ring rotor). The c-ring drives the γ-shaft, whose rotation imposes conformational changes on three β subunits in F₁ — each β cycles through ADP+Pᵢ → ATP → release. ~3 H⁺ per ATP.',
        de: 'Protonen stroemen aus dem IMS durch F₀ (a-Kanal + c-Ring). Der c-Ring dreht den γ-Schaft, dessen Rotation die drei β-Untereinheiten in F₁ in Konformationswechsel zwingt — jedes β durchlaeuft ADP+Pᵢ → ATP → Freisetzung. ~3 H⁺ pro ATP.',
      },
      viewBox: { x: 0, y: 0, w: 1000, h: 800 },
      layout: 'complex-detail',
      layoutProps: { complex: 'v' },
      hotspots: [],
    },
  },
};
