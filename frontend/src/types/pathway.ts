import type { EntityRef } from './biochem';

export type StageId = string;

export type StageLayout =
  | 'mito-overview'
  | 'cristae-membrane'
  | 'complex-detail'
  | 'glycolysis-flow'
  | 'circular-cycle'
  | 'synapse-cleft'
  | 'brain-overview'
  | 'synapse-detail'
  | 'neurotransmitter-detail'
  | 'action-potential'
  | 'nmj-detail'
  | 'pharmacology-overlay'
  | 'disease-overlay';

export interface Bilingual {
  en: string;
  de: string;
}

export interface PathwayMap {
  id: string;
  name: Bilingual;
  description?: Bilingual;
  initialStageId: StageId;
  stages: Record<StageId, PathwayStage>;
  quickJumps?: QuickJumpTarget[];
}

export interface QuickJumpTarget {
  stageId: StageId;
  label: Bilingual;
}

export interface PathwayStage {
  id: StageId;
  parentId?: StageId;
  title: Bilingual;
  subtitle?: Bilingual;
  description?: Bilingual;
  viewBox: { x: number; y: number; w: number; h: number };
  layout: StageLayout;
  layoutProps?: Record<string, unknown>;
  hotspots: Hotspot[];
  animations?: AnimationSpec[];
}

export interface Hotspot {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  r?: number;
  label: Bilingual;
  action: HotspotAction;
}

export type HotspotAction =
  | { type: 'goto-stage'; stageId: StageId }
  | { type: 'open-entity'; ref: EntityRef }
  | { type: 'show-info'; body: Bilingual };

export interface AnimationSpec {
  id: string;
  type: 'electron-flow' | 'proton-pump' | 'rotation' | 'metabolite-flow';
  pathId?: string;
  targetId?: string;
  duration: number;
  particleCount?: number;
}

export type InspectableCategory =
  | 'complex'         // respiratory chain complex (or other big enzyme)
  | 'subunit'         // a subunit / module within a complex
  | 'cofactor'        // FMN, FAD, Fe-S, heme, Cu...
  | 'carrier'         // mobile electron carriers Q, cyt c
  | 'transporter'     // ANT, PiC, VDAC, DAT, SERT, vGlut...
  | 'membrane'        // outer/inner membrane, bilayer
  | 'compartment'     // matrix, IMS
  | 'matrix-content'  // mtDNA, ribosome, granule, etc.
  // ===== Neuro categories =====
  | 'neurotransmitter' // DA, 5-HT, GABA, Glu, ACh...
  | 'receptor'         // D1-5, NMDA, GABA-A, mGluR, nAChR...
  | 'enzyme'           // TH, MAO, COMT, ChAT, AChE, GAD...
  | 'ion-channel'      // Nav, Kv, Cav, HCN...
  | 'drug'             // cocaine, fluoxetine, diazepam, ketamine, L-DOPA...
  | 'disease'          // Parkinson's, Alzheimer's, MDD, schizophrenia...
  | 'brain-region'     // VTA, SNc, NAc, raphe, locus coeruleus...
  | 'neuron-structure'; // axon, dendrite, vesicle, spine, NMJ...

export interface Inspectable {
  id: string;
  category: InspectableCategory;
  name: Bilingual;
  shortDesc: Bilingual;
  longDesc: Bilingual;
  function?: Bilingual;
  facts?: Bilingual[];
  uniprotId?: string;
  pubchemCid?: string;
  ecNumber?: string;
  // If set, the inspector panel offers a button that zooms into a more detailed
  // sub-stage of this entity (e.g. complex-v → atp-synthase-detail).
  detailStageId?: StageId;
}

export type InspectableRegistry = Record<string, Inspectable>;
