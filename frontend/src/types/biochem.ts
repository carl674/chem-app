export type EntityType = 'protein' | 'metabolite' | 'reaction' | 'pathway';

export interface EntityRef {
  type: EntityType;
  id: string;
  label?: string;
}

export interface LinkedRefs {
  proteins?: EntityRef[];
  metabolites?: EntityRef[];
  reactions?: EntityRef[];
  pathways?: EntityRef[];
}

export interface ProteinDetail {
  type: 'protein';
  id: string;
  name: string;
  gene?: string;
  organism?: string;
  uniprotId: string;
  alphafoldPdbUrl?: string;
  sequence?: string;
  length?: number;
  function?: string;
  ecNumber?: string;
  linked?: LinkedRefs;
}

export interface MetaboliteDetail {
  type: 'metabolite';
  id: string;
  name: string;
  pubchemCid: string;
  smiles?: string;
  formula?: string;
  molecularWeight?: number;
  role?: string;
  svg2d?: string;
  linked?: LinkedRefs;
}

export interface ReactionDetail {
  type: 'reaction';
  id: string;
  name?: string;
  rheaId?: string;
  ecNumber?: string;
  reversible?: boolean;
  substrates: EntityRef[];
  products: EntityRef[];
  enzyme?: EntityRef;
  equation?: string;
  linked?: LinkedRefs;
}

export type PathwaySource = 'reactome' | 'kegg';

export interface PathwayDetail {
  type: 'pathway';
  id: string;
  name: string;
  source: PathwaySource;
  diagramUrl?: string;
  reactions: EntityRef[];
  proteins?: EntityRef[];
  description?: string;
  linked?: LinkedRefs;
}

export type EntityDetail =
  | ProteinDetail
  | MetaboliteDetail
  | ReactionDetail
  | PathwayDetail;

export function entityRefEquals(a: EntityRef, b: EntityRef): boolean {
  return a.type === b.type && a.id === b.id;
}

export function entityRefKey(ref: EntityRef): string {
  return `${ref.type}:${ref.id}`;
}
