"""Standard reduction potentials for common half-reactions."""

HALF_REACTIONS = [
    # Alkali metals
    {"id": "li", "species": "Li", "half_reaction": "Li+ + e- -> Li", "e0": -3.04, "n_electrons": 1, "category": "alkali"},
    {"id": "k", "species": "K", "half_reaction": "K+ + e- -> K", "e0": -2.93, "n_electrons": 1, "category": "alkali"},
    {"id": "rb", "species": "Rb", "half_reaction": "Rb+ + e- -> Rb", "e0": -2.98, "n_electrons": 1, "category": "alkali"},
    {"id": "cs", "species": "Cs", "half_reaction": "Cs+ + e- -> Cs", "e0": -3.03, "n_electrons": 1, "category": "alkali"},
    {"id": "na", "species": "Na", "half_reaction": "Na+ + e- -> Na", "e0": -2.71, "n_electrons": 1, "category": "alkali"},

    # Alkaline earth metals
    {"id": "ba", "species": "Ba", "half_reaction": "Ba2+ + 2e- -> Ba", "e0": -2.91, "n_electrons": 2, "category": "alkaline_earth"},
    {"id": "ca", "species": "Ca", "half_reaction": "Ca2+ + 2e- -> Ca", "e0": -2.87, "n_electrons": 2, "category": "alkaline_earth"},
    {"id": "mg", "species": "Mg", "half_reaction": "Mg2+ + 2e- -> Mg", "e0": -2.37, "n_electrons": 2, "category": "alkaline_earth"},
    {"id": "be", "species": "Be", "half_reaction": "Be2+ + 2e- -> Be", "e0": -1.85, "n_electrons": 2, "category": "alkaline_earth"},

    # Metals
    {"id": "al", "species": "Al", "half_reaction": "Al3+ + 3e- -> Al", "e0": -1.66, "n_electrons": 3, "category": "metal"},
    {"id": "mn", "species": "Mn", "half_reaction": "Mn2+ + 2e- -> Mn", "e0": -1.18, "n_electrons": 2, "category": "metal"},
    {"id": "zn", "species": "Zn", "half_reaction": "Zn2+ + 2e- -> Zn", "e0": -0.76, "n_electrons": 2, "category": "metal"},
    {"id": "cr", "species": "Cr", "half_reaction": "Cr3+ + 3e- -> Cr", "e0": -0.74, "n_electrons": 3, "category": "metal"},
    {"id": "fe", "species": "Fe", "half_reaction": "Fe2+ + 2e- -> Fe", "e0": -0.44, "n_electrons": 2, "category": "metal"},
    {"id": "cd", "species": "Cd", "half_reaction": "Cd2+ + 2e- -> Cd", "e0": -0.40, "n_electrons": 2, "category": "metal"},
    {"id": "co", "species": "Co", "half_reaction": "Co2+ + 2e- -> Co", "e0": -0.28, "n_electrons": 2, "category": "metal"},
    {"id": "ni", "species": "Ni", "half_reaction": "Ni2+ + 2e- -> Ni", "e0": -0.26, "n_electrons": 2, "category": "metal"},
    {"id": "sn", "species": "Sn", "half_reaction": "Sn2+ + 2e- -> Sn", "e0": -0.14, "n_electrons": 2, "category": "metal"},
    {"id": "pb", "species": "Pb", "half_reaction": "Pb2+ + 2e- -> Pb", "e0": -0.13, "n_electrons": 2, "category": "metal"},
    {"id": "cu2_cu", "species": "Cu", "half_reaction": "Cu2+ + 2e- -> Cu", "e0": 0.34, "n_electrons": 2, "category": "metal"},
    {"id": "cu2_cu1", "species": "Cu+", "half_reaction": "Cu2+ + e- -> Cu+", "e0": 0.15, "n_electrons": 1, "category": "metal"},
    {"id": "cu1_cu", "species": "Cu", "half_reaction": "Cu+ + e- -> Cu", "e0": 0.52, "n_electrons": 1, "category": "metal"},
    {"id": "ag", "species": "Ag", "half_reaction": "Ag+ + e- -> Ag", "e0": 0.80, "n_electrons": 1, "category": "metal"},
    {"id": "hg", "species": "Hg", "half_reaction": "Hg2+ + 2e- -> Hg", "e0": 0.85, "n_electrons": 2, "category": "metal"},
    {"id": "pt", "species": "Pt", "half_reaction": "Pt2+ + 2e- -> Pt", "e0": 1.18, "n_electrons": 2, "category": "metal"},
    {"id": "au3", "species": "Au", "half_reaction": "Au3+ + 3e- -> Au", "e0": 1.50, "n_electrons": 3, "category": "metal"},
    {"id": "au1", "species": "Au+", "half_reaction": "Au+ + e- -> Au", "e0": 1.69, "n_electrons": 1, "category": "metal"},

    # Reference
    {"id": "h2", "species": "H2", "half_reaction": "2H+ + 2e- -> H2", "e0": 0.00, "n_electrons": 2, "category": "reference"},

    # Nonmetals
    {"id": "s", "species": "S", "half_reaction": "S + 2H+ + 2e- -> H2S", "e0": 0.14, "n_electrons": 2, "category": "nonmetal"},
    {"id": "i2", "species": "I2", "half_reaction": "I2 + 2e- -> 2I-", "e0": 0.54, "n_electrons": 2, "category": "nonmetal"},
    {"id": "br2", "species": "Br2", "half_reaction": "Br2 + 2e- -> 2Br-", "e0": 1.07, "n_electrons": 2, "category": "nonmetal"},
    {"id": "cl2", "species": "Cl2", "half_reaction": "Cl2 + 2e- -> 2Cl-", "e0": 1.36, "n_electrons": 2, "category": "nonmetal"},
    {"id": "f2", "species": "F2", "half_reaction": "F2 + 2e- -> 2F-", "e0": 2.87, "n_electrons": 2, "category": "nonmetal"},

    # Complex / multi-species
    {"id": "fe3_fe2", "species": "Fe3+/Fe2+", "half_reaction": "Fe3+ + e- -> Fe2+", "e0": 0.77, "n_electrons": 1, "category": "complex"},
    {"id": "mno4", "species": "MnO4-", "half_reaction": "MnO4- + 8H+ + 5e- -> Mn2+ + 4H2O", "e0": 1.51, "n_electrons": 5, "category": "complex"},
    {"id": "cr2o7", "species": "Cr2O72-", "half_reaction": "Cr2O72- + 14H+ + 6e- -> 2Cr3+ + 7H2O", "e0": 1.33, "n_electrons": 6, "category": "complex"},
    {"id": "h2o2", "species": "H2O2", "half_reaction": "H2O2 + 2H+ + 2e- -> 2H2O", "e0": 1.78, "n_electrons": 2, "category": "complex"},
    {"id": "o2", "species": "O2", "half_reaction": "O2 + 4H+ + 4e- -> 2H2O", "e0": 1.23, "n_electrons": 4, "category": "complex"},
    {"id": "o2_basic", "species": "O2 (basic)", "half_reaction": "O2 + 2H2O + 4e- -> 4OH-", "e0": 0.40, "n_electrons": 4, "category": "complex"},
    {"id": "mno2", "species": "MnO2", "half_reaction": "MnO2 + 4H+ + 2e- -> Mn2+ + 2H2O", "e0": 1.23, "n_electrons": 2, "category": "complex"},
    {"id": "sn4_sn2", "species": "Sn4+/Sn2+", "half_reaction": "Sn4+ + 2e- -> Sn2+", "e0": 0.15, "n_electrons": 2, "category": "complex"},
    {"id": "no3_no", "species": "NO3-", "half_reaction": "NO3- + 4H+ + 3e- -> NO + 2H2O", "e0": 0.96, "n_electrons": 3, "category": "complex"},
    {"id": "so4_so2", "species": "SO42-", "half_reaction": "SO42- + 4H+ + 2e- -> SO2 + 2H2O", "e0": 0.17, "n_electrons": 2, "category": "complex"},
    {"id": "clo3_cl", "species": "ClO3-", "half_reaction": "ClO3- + 6H+ + 6e- -> Cl- + 3H2O", "e0": 1.45, "n_electrons": 6, "category": "complex"},
    {"id": "pbo2", "species": "PbO2", "half_reaction": "PbO2 + 4H+ + 2e- -> Pb2+ + 2H2O", "e0": 1.46, "n_electrons": 2, "category": "complex"},
    {"id": "ce4_ce3", "species": "Ce4+/Ce3+", "half_reaction": "Ce4+ + e- -> Ce3+", "e0": 1.72, "n_electrons": 1, "category": "complex"},
    {"id": "tl", "species": "Tl", "half_reaction": "Tl+ + e- -> Tl", "e0": -0.34, "n_electrons": 1, "category": "metal"},
    {"id": "v2_v", "species": "V", "half_reaction": "V2+ + 2e- -> V", "e0": -1.18, "n_electrons": 2, "category": "metal"},
    {"id": "ti2_ti", "species": "Ti", "half_reaction": "Ti2+ + 2e- -> Ti", "e0": -1.63, "n_electrons": 2, "category": "metal"},
    {"id": "cr2_cr", "species": "Cr2+", "half_reaction": "Cr2+ + 2e- -> Cr", "e0": -0.91, "n_electrons": 2, "category": "metal"},
]

# Build a lookup dict
HALF_REACTION_MAP = {hr["id"]: hr for hr in HALF_REACTIONS}
