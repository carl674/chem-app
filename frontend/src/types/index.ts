export interface Element {
  atomic_number: number;
  symbol: string;
  name: string;
  atomic_mass: number;
  category: string;
  electron_configuration: string;
  electronegativity: number | null;
  density: number | null;
  melting_point: number | null;
  boiling_point: number | null;
  discovery_year: number | null;
  group: number | null;
  period: number;
  block: string;
  oxidation_states: number[];
  electron_affinity: number | null;
  ionization_energy: number | null;
  atomic_radius: number | null;
  phase_at_stp: string;
  cpk_hex_color: string | null;
  summary: string;
}

export interface FunctionalGroup {
  name: string;
  count: number;
  atom_indices: number[];
}

export interface ChiralCenter {
  atom_index: number;
  configuration: string;
}

export interface MoleculeAnalysis {
  molecular_formula: string;
  molecular_weight: number;
  num_atoms: number;
  num_heavy_atoms: number;
  num_bonds: number;
  num_rings: number;
  is_aromatic: boolean;
  aromatic_atom_indices: number[];
  chirality_centers: ChiralCenter[];
  bond_types: { single: number; double: number; triple: number; aromatic: number };
  bond_type_atoms: { single: number[]; double: number[]; triple: number[]; aromatic: number[] };
  functional_groups: FunctionalGroup[];
  hydrogen_bond_donors: number;
  hydrogen_bond_donor_atoms: number[];
  hydrogen_bond_acceptors: number;
  hydrogen_bond_acceptor_atoms: number[];
  logP: number;
  tpsa: number;
  rotatable_bonds: number;
  rotatable_bond_atoms: number[];
  formal_charge: number;
  smiles: string;
  inchi: string;
  inchi_key: string;
}

export interface BondInfo {
  atom1: { index: number; symbol: string };
  atom2: { index: number; symbol: string };
  bond_type: string;
  bond_length: number | null;
  is_conjugated: boolean;
  is_in_ring: boolean;
}

export interface ForceDetail {
  name: string;
  present: boolean;
  reason_en: string;
  reason_de: string;
  responsible_groups: string[];
}

export interface BondAnalysis {
  bonds: BondInfo[];
  total_bonds: number;
  intermolecular_forces: string[];
  forces_detailed: ForceDetail[];
  polarity_indicators: {
    has_polar_bonds: boolean;
    hydrogen_bond_donors: number;
    hydrogen_bond_acceptors: number;
    formal_charge: number;
    molecular_weight: number;
  };
}

export interface ChiralityCenter {
  atom_index: number;
  atom_symbol: string;
  atom_label: string;
  configuration: string;
  neighbors: { index: number; symbol: string; label: string }[];
}

export interface ChiralityInfo {
  num_chiral_centers: number;
  centers: ChiralityCenter[];
  is_meso: boolean;
  has_optical_activity: boolean;
}

export interface ReactionResult {
  balanced: boolean;
  reactant_coefficients: Record<string, number>;
  product_coefficients: Record<string, number>;
  equation: string;
  error?: string;
}
