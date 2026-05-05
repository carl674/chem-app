"""Crystal structure database for unit cell visualization."""

CRYSTAL_STRUCTURES = {
    "fcc": {
        "name_en": "Face-Centered Cubic (FCC)",
        "name_de": "Kubisch-flaechenzentriert (kfz)",
        "description_en": "Atoms at corners and face centers. Coordination number 12. Packing efficiency 74%.",
        "description_de": "Atome an Ecken und Flaechenmitten. Koordinationszahl 12. Packungsdichte 74%.",
        "examples": ["Cu", "Au", "Ag", "Al", "Ni", "Pb", "Pt"],
        "coordination_number": 12,
        "packing_efficiency": 74.05,
        "atoms_per_unit_cell": 4,
        "atom_positions": [
            [0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]
        ],
        "lattice_type": "cubic",
    },
    "bcc": {
        "name_en": "Body-Centered Cubic (BCC)",
        "name_de": "Kubisch-raumzentriert (krz)",
        "description_en": "Atoms at corners and body center. Coordination number 8. Packing efficiency 68%.",
        "description_de": "Atome an Ecken und Raummitten. Koordinationszahl 8. Packungsdichte 68%.",
        "examples": ["Fe", "Cr", "W", "Mo", "Na", "K", "Ba"],
        "coordination_number": 8,
        "packing_efficiency": 68.02,
        "atoms_per_unit_cell": 2,
        "atom_positions": [
            [0, 0, 0], [0.5, 0.5, 0.5]
        ],
        "lattice_type": "cubic",
    },
    "hcp": {
        "name_en": "Hexagonal Close-Packed (HCP)",
        "name_de": "Hexagonal dichteste Packung (hdp)",
        "description_en": "Hexagonal layers with ABAB stacking. Coordination number 12. Packing efficiency 74%.",
        "description_de": "Hexagonale Schichten mit ABAB-Stapelung. Koordinationszahl 12. Packungsdichte 74%.",
        "examples": ["Mg", "Zn", "Ti", "Co", "Zr"],
        "coordination_number": 12,
        "packing_efficiency": 74.05,
        "atoms_per_unit_cell": 6,
        "atom_positions": [
            [0, 0, 0], [0.333, 0.667, 0.5], [0.667, 0.333, 0.5]
        ],
        "lattice_type": "hexagonal",
    },
    "nacl": {
        "name_en": "Rock Salt (NaCl type)",
        "name_de": "Steinsalz (NaCl-Typ)",
        "description_en": "Two interpenetrating FCC lattices. Each ion surrounded by 6 of opposite charge.",
        "description_de": "Zwei ineinandergreifende kfz-Gitter. Jedes Ion von 6 entgegengesetzten umgeben.",
        "examples": ["NaCl", "KCl", "MgO", "CaO", "FeO"],
        "coordination_number": 6,
        "packing_efficiency": 66.7,
        "atoms_per_unit_cell": 8,
        "cation_positions": [
            [0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]
        ],
        "anion_positions": [
            [0.5, 0, 0], [0, 0.5, 0], [0, 0, 0.5], [0.5, 0.5, 0.5]
        ],
        "lattice_type": "ionic",
    },
    "diamond": {
        "name_en": "Diamond Cubic",
        "name_de": "Diamantstruktur",
        "description_en": "Each atom bonded to 4 others in tetrahedral arrangement. Very hard.",
        "description_de": "Jedes Atom mit 4 anderen tetraedrisch verbunden. Sehr hart.",
        "examples": ["C (diamond)", "Si", "Ge"],
        "coordination_number": 4,
        "packing_efficiency": 34.01,
        "atoms_per_unit_cell": 8,
        "atom_positions": [
            [0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5],
            [0.25, 0.25, 0.25], [0.75, 0.75, 0.25], [0.75, 0.25, 0.75], [0.25, 0.75, 0.75]
        ],
        "lattice_type": "cubic",
    },
    "cscl": {
        "name_en": "Cesium Chloride (CsCl type)",
        "name_de": "Caesiumchlorid (CsCl-Typ)",
        "description_en": "Simple cubic with one ion at center. Coordination number 8.",
        "description_de": "Einfach kubisch mit einem Ion im Zentrum. Koordinationszahl 8.",
        "examples": ["CsCl", "CsBr"],
        "coordination_number": 8,
        "packing_efficiency": 72.9,
        "atoms_per_unit_cell": 2,
        "cation_positions": [[0.5, 0.5, 0.5]],
        "anion_positions": [[0, 0, 0]],
        "lattice_type": "ionic",
    },
    "fluorite": {
        "name_en": "Fluorite (CaF2 type)",
        "name_de": "Fluorit (CaF2-Typ)",
        "description_en": "Cations in FCC, anions in all tetrahedral holes.",
        "description_de": "Kationen im kfz-Gitter, Anionen in allen Tetraederluecken.",
        "examples": ["CaF2", "BaF2", "UO2"],
        "coordination_number": 8,
        "packing_efficiency": 52.4,
        "atoms_per_unit_cell": 12,
        "cation_positions": [
            [0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]
        ],
        "anion_positions": [
            [0.25, 0.25, 0.25], [0.75, 0.75, 0.25], [0.75, 0.25, 0.75], [0.25, 0.75, 0.75],
            [0.25, 0.25, 0.75], [0.75, 0.75, 0.75], [0.75, 0.25, 0.25], [0.25, 0.75, 0.25]
        ],
        "lattice_type": "ionic",
    },
}


def get_all_structures():
    """Return a summary list of all crystal structures."""
    result = []
    for sid, s in CRYSTAL_STRUCTURES.items():
        result.append({
            "id": sid,
            "name_en": s["name_en"],
            "name_de": s["name_de"],
            "examples": s["examples"],
            "coordination_number": s["coordination_number"],
            "packing_efficiency": s["packing_efficiency"],
            "atoms_per_unit_cell": s["atoms_per_unit_cell"],
            "lattice_type": s["lattice_type"],
        })
    return result


def get_structure(structure_id: str):
    """Return full details for a single crystal structure."""
    s = CRYSTAL_STRUCTURES.get(structure_id)
    if s is None:
        return None
    return {"id": structure_id, **s}
