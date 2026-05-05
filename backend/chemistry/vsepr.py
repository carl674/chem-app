"""VSEPR molecular geometry prediction using RDKit."""

from rdkit import Chem
from rdkit.Chem import AllChem, rdchem

# VSEPR geometry lookup: (bonding_pairs, lone_pairs) -> geometry info
VSEPR_TABLE = {
    (2, 0): {"geometry_en": "Linear", "geometry_de": "Linear", "bond_angle": 180.0, "electron_geometry": "Linear"},
    (2, 1): {"geometry_en": "Bent", "geometry_de": "Gewinkelt", "bond_angle": 120.0, "electron_geometry": "Trigonal planar"},
    (2, 2): {"geometry_en": "Bent", "geometry_de": "Gewinkelt", "bond_angle": 104.5, "electron_geometry": "Tetrahedral"},
    (2, 3): {"geometry_en": "Linear", "geometry_de": "Linear", "bond_angle": 180.0, "electron_geometry": "Trigonal bipyramidal"},
    (3, 0): {"geometry_en": "Trigonal planar", "geometry_de": "Trigonal planar", "bond_angle": 120.0, "electron_geometry": "Trigonal planar"},
    (3, 1): {"geometry_en": "Trigonal pyramidal", "geometry_de": "Trigonal pyramidal", "bond_angle": 107.0, "electron_geometry": "Tetrahedral"},
    (3, 2): {"geometry_en": "T-shaped", "geometry_de": "T-foermig", "bond_angle": 90.0, "electron_geometry": "Trigonal bipyramidal"},
    (4, 0): {"geometry_en": "Tetrahedral", "geometry_de": "Tetraedrisch", "bond_angle": 109.5, "electron_geometry": "Tetrahedral"},
    (4, 1): {"geometry_en": "Seesaw", "geometry_de": "Wippenfoermig", "bond_angle": 90.0, "electron_geometry": "Trigonal bipyramidal"},
    (4, 2): {"geometry_en": "Square planar", "geometry_de": "Quadratisch planar", "bond_angle": 90.0, "electron_geometry": "Octahedral"},
    (5, 0): {"geometry_en": "Trigonal bipyramidal", "geometry_de": "Trigonal bipyramidal", "bond_angle": 90.0, "electron_geometry": "Trigonal bipyramidal"},
    (5, 1): {"geometry_en": "Square pyramidal", "geometry_de": "Quadratisch pyramidal", "bond_angle": 90.0, "electron_geometry": "Octahedral"},
    (6, 0): {"geometry_en": "Octahedral", "geometry_de": "Oktaedrisch", "bond_angle": 90.0, "electron_geometry": "Octahedral"},
    (1, 0): {"geometry_en": "Terminal", "geometry_de": "Terminal", "bond_angle": None, "electron_geometry": "N/A"},
    (1, 1): {"geometry_en": "Terminal", "geometry_de": "Terminal", "bond_angle": None, "electron_geometry": "N/A"},
    (1, 2): {"geometry_en": "Terminal", "geometry_de": "Terminal", "bond_angle": None, "electron_geometry": "N/A"},
    (1, 3): {"geometry_en": "Terminal", "geometry_de": "Terminal", "bond_angle": None, "electron_geometry": "N/A"},
}

VALENCE_ELECTRONS = {
    "H": 1, "He": 2, "C": 4, "N": 5, "O": 6, "F": 7, "S": 6, "P": 5,
    "Cl": 7, "Br": 7, "I": 7, "Se": 6, "B": 3, "Si": 4, "Al": 3,
    "Be": 2, "Mg": 2, "Na": 1, "K": 1, "Ca": 2, "Xe": 8,
}

HYBRIDIZATION_MAP = {
    rdchem.HybridizationType.SP: {"name": "sp", "geometry_en": "Linear", "geometry_de": "Linear"},
    rdchem.HybridizationType.SP2: {"name": "sp2", "geometry_en": "Trigonal planar", "geometry_de": "Trigonal planar"},
    rdchem.HybridizationType.SP3: {"name": "sp3", "geometry_en": "Tetrahedral", "geometry_de": "Tetraedrisch"},
    rdchem.HybridizationType.SP3D: {"name": "sp3d", "geometry_en": "Trigonal bipyramidal", "geometry_de": "Trigonal bipyramidal"},
    rdchem.HybridizationType.SP3D2: {"name": "sp3d2", "geometry_en": "Octahedral", "geometry_de": "Oktaedrisch"},
}


def predict_vsepr(smiles: str) -> dict | None:
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    mol = Chem.AddHs(mol)

    atoms_info = []
    for atom in mol.GetAtoms():
        sym = atom.GetSymbol()
        if sym == "H":
            continue

        idx = atom.GetIdx()
        valence_e = VALENCE_ELECTRONS.get(sym)

        # Count bonding domains (each neighbor = 1 bonding domain, regardless of bond order)
        neighbors = atom.GetNeighbors()
        bonding_pairs = len(neighbors)

        # Calculate lone pairs
        if valence_e is not None:
            total_bond_order = sum(b.GetBondTypeAsDouble() for b in atom.GetBonds())
            formal_charge = atom.GetFormalCharge()
            non_bonding_e = valence_e - total_bond_order - formal_charge
            lone_pairs = max(0, int(non_bonding_e / 2))
        else:
            lone_pairs = 0

        total_domains = bonding_pairs + lone_pairs

        # Look up geometry
        key = (bonding_pairs, lone_pairs)
        vsepr = VSEPR_TABLE.get(key, {
            "geometry_en": "Unknown",
            "geometry_de": "Unbekannt",
            "bond_angle": None,
            "electron_geometry": f"{total_domains} electron domains",
        })

        # Get RDKit hybridization
        hyb = atom.GetHybridization()
        hyb_info = HYBRIDIZATION_MAP.get(hyb, {"name": str(hyb), "geometry_en": "Unknown", "geometry_de": "Unbekannt"})

        neighbor_symbols = [n.GetSymbol() for n in neighbors]

        atoms_info.append({
            "atom_index": idx,
            "symbol": sym,
            "bonding_pairs": bonding_pairs,
            "lone_pairs": lone_pairs,
            "total_electron_domains": total_domains,
            "molecular_geometry_en": vsepr["geometry_en"],
            "molecular_geometry_de": vsepr["geometry_de"],
            "electron_geometry": vsepr["electron_geometry"],
            "ideal_bond_angle": vsepr["bond_angle"],
            "hybridization": hyb_info["name"],
            "neighbors": neighbor_symbols,
            "formal_charge": atom.GetFormalCharge(),
        })

    # Overall molecular shape (based on central atom or heaviest non-H atom)
    if atoms_info:
        # Find the atom with most bonds (likely the central atom)
        central = max(atoms_info, key=lambda a: a["bonding_pairs"])
    else:
        central = None

    return {
        "atoms": atoms_info,
        "central_atom": central,
        "total_atoms": len(atoms_info),
    }
