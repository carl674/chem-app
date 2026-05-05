"""Reference data: solubility rules, activity series, polyatomic ions, common acids/bases."""

SOLUBILITY_RULES = [
    {"rule_en": "Most nitrate (NO3-) salts are soluble.", "rule_de": "Die meisten Nitrate (NO3-) sind loeslich.", "soluble": True, "ions": ["NO3-"]},
    {"rule_en": "Most alkali metal (Li+, Na+, K+, Rb+, Cs+) and ammonium (NH4+) salts are soluble.", "rule_de": "Die meisten Alkalimetall- (Li+, Na+, K+) und Ammonium- (NH4+) Salze sind loeslich.", "soluble": True, "ions": ["Li+", "Na+", "K+", "NH4+"]},
    {"rule_en": "Most chloride, bromide, and iodide salts are soluble.", "rule_de": "Die meisten Chloride, Bromide und Iodide sind loeslich.", "soluble": True, "ions": ["Cl-", "Br-", "I-"], "exceptions_en": "Except AgCl, PbCl2, Hg2Cl2, AgBr, PbBr2, AgI, PbI2", "exceptions_de": "Ausser AgCl, PbCl2, Hg2Cl2, AgBr, PbBr2, AgI, PbI2"},
    {"rule_en": "Most sulfate (SO4 2-) salts are soluble.", "rule_de": "Die meisten Sulfate (SO4 2-) sind loeslich.", "soluble": True, "ions": ["SO4 2-"], "exceptions_en": "Except BaSO4, SrSO4, PbSO4, CaSO4", "exceptions_de": "Ausser BaSO4, SrSO4, PbSO4, CaSO4"},
    {"rule_en": "Most hydroxide (OH-) salts are insoluble.", "rule_de": "Die meisten Hydroxide (OH-) sind unloeslich.", "soluble": False, "ions": ["OH-"], "exceptions_en": "Except NaOH, KOH, Ca(OH)2 (slightly), Ba(OH)2", "exceptions_de": "Ausser NaOH, KOH, Ca(OH)2 (wenig), Ba(OH)2"},
    {"rule_en": "Most carbonate (CO3 2-) and phosphate (PO4 3-) salts are insoluble.", "rule_de": "Die meisten Carbonate (CO3 2-) und Phosphate (PO4 3-) sind unloeslich.", "soluble": False, "ions": ["CO3 2-", "PO4 3-"], "exceptions_en": "Except alkali metal and NH4+ salts", "exceptions_de": "Ausser Alkalimetall- und NH4+-Salze"},
    {"rule_en": "Most sulfide (S 2-) salts are insoluble.", "rule_de": "Die meisten Sulfide (S 2-) sind unloeslich.", "soluble": False, "ions": ["S 2-"], "exceptions_en": "Except Na2S, K2S, (NH4)2S, CaS, BaS", "exceptions_de": "Ausser Na2S, K2S, (NH4)2S, CaS, BaS"},
]

ACTIVITY_SERIES = [
    {"symbol": "Li", "name_en": "Lithium", "name_de": "Lithium", "e0": -3.04, "reactivity_en": "Reacts violently with cold water", "reactivity_de": "Reagiert heftig mit kaltem Wasser"},
    {"symbol": "K", "name_en": "Potassium", "name_de": "Kalium", "e0": -2.93, "reactivity_en": "Reacts violently with cold water", "reactivity_de": "Reagiert heftig mit kaltem Wasser"},
    {"symbol": "Ba", "name_en": "Barium", "name_de": "Barium", "e0": -2.91, "reactivity_en": "Reacts with cold water", "reactivity_de": "Reagiert mit kaltem Wasser"},
    {"symbol": "Ca", "name_en": "Calcium", "name_de": "Calcium", "e0": -2.87, "reactivity_en": "Reacts with cold water", "reactivity_de": "Reagiert mit kaltem Wasser"},
    {"symbol": "Na", "name_en": "Sodium", "name_de": "Natrium", "e0": -2.71, "reactivity_en": "Reacts violently with cold water", "reactivity_de": "Reagiert heftig mit kaltem Wasser"},
    {"symbol": "Mg", "name_en": "Magnesium", "name_de": "Magnesium", "e0": -2.37, "reactivity_en": "Reacts with steam/hot water", "reactivity_de": "Reagiert mit Dampf/heissem Wasser"},
    {"symbol": "Al", "name_en": "Aluminium", "name_de": "Aluminium", "e0": -1.66, "reactivity_en": "Reacts with steam", "reactivity_de": "Reagiert mit Dampf"},
    {"symbol": "Zn", "name_en": "Zinc", "name_de": "Zink", "e0": -0.76, "reactivity_en": "Reacts with dilute acids", "reactivity_de": "Reagiert mit verduennten Saeuren"},
    {"symbol": "Fe", "name_en": "Iron", "name_de": "Eisen", "e0": -0.44, "reactivity_en": "Reacts with dilute acids", "reactivity_de": "Reagiert mit verduennten Saeuren"},
    {"symbol": "Ni", "name_en": "Nickel", "name_de": "Nickel", "e0": -0.26, "reactivity_en": "Reacts slowly with dilute acids", "reactivity_de": "Reagiert langsam mit verduennten Saeuren"},
    {"symbol": "Sn", "name_en": "Tin", "name_de": "Zinn", "e0": -0.14, "reactivity_en": "Reacts slowly with dilute acids", "reactivity_de": "Reagiert langsam mit verduennten Saeuren"},
    {"symbol": "Pb", "name_en": "Lead", "name_de": "Blei", "e0": -0.13, "reactivity_en": "Reacts slowly with dilute acids", "reactivity_de": "Reagiert langsam mit verduennten Saeuren"},
    {"symbol": "H2", "name_en": "Hydrogen (reference)", "name_de": "Wasserstoff (Referenz)", "e0": 0.00, "reactivity_en": "--- Reference line ---", "reactivity_de": "--- Referenzlinie ---"},
    {"symbol": "Cu", "name_en": "Copper", "name_de": "Kupfer", "e0": 0.34, "reactivity_en": "Does not react with dilute acids", "reactivity_de": "Reagiert nicht mit verduennten Saeuren"},
    {"symbol": "Ag", "name_en": "Silver", "name_de": "Silber", "e0": 0.80, "reactivity_en": "Does not react with dilute acids", "reactivity_de": "Reagiert nicht mit verduennten Saeuren"},
    {"symbol": "Pt", "name_en": "Platinum", "name_de": "Platin", "e0": 1.18, "reactivity_en": "Very unreactive (noble metal)", "reactivity_de": "Sehr unreaktiv (Edelmetall)"},
    {"symbol": "Au", "name_en": "Gold", "name_de": "Gold", "e0": 1.50, "reactivity_en": "Very unreactive (noble metal)", "reactivity_de": "Sehr unreaktiv (Edelmetall)"},
]

POLYATOMIC_IONS = [
    {"formula": "NH4+", "name_en": "Ammonium", "name_de": "Ammonium", "charge": "+1"},
    {"formula": "NO3-", "name_en": "Nitrate", "name_de": "Nitrat", "charge": "-1"},
    {"formula": "NO2-", "name_en": "Nitrite", "name_de": "Nitrit", "charge": "-1"},
    {"formula": "SO4 2-", "name_en": "Sulfate", "name_de": "Sulfat", "charge": "-2"},
    {"formula": "SO3 2-", "name_en": "Sulfite", "name_de": "Sulfit", "charge": "-2"},
    {"formula": "CO3 2-", "name_en": "Carbonate", "name_de": "Carbonat", "charge": "-2"},
    {"formula": "HCO3-", "name_en": "Bicarbonate", "name_de": "Hydrogencarbonat", "charge": "-1"},
    {"formula": "PO4 3-", "name_en": "Phosphate", "name_de": "Phosphat", "charge": "-3"},
    {"formula": "HPO4 2-", "name_en": "Hydrogen phosphate", "name_de": "Hydrogenphosphat", "charge": "-2"},
    {"formula": "OH-", "name_en": "Hydroxide", "name_de": "Hydroxid", "charge": "-1"},
    {"formula": "ClO3-", "name_en": "Chlorate", "name_de": "Chlorat", "charge": "-1"},
    {"formula": "ClO4-", "name_en": "Perchlorate", "name_de": "Perchlorat", "charge": "-1"},
    {"formula": "ClO-", "name_en": "Hypochlorite", "name_de": "Hypochlorit", "charge": "-1"},
    {"formula": "CrO4 2-", "name_en": "Chromate", "name_de": "Chromat", "charge": "-2"},
    {"formula": "Cr2O7 2-", "name_en": "Dichromate", "name_de": "Dichromat", "charge": "-2"},
    {"formula": "MnO4-", "name_en": "Permanganate", "name_de": "Permanganat", "charge": "-1"},
    {"formula": "C2O4 2-", "name_en": "Oxalate", "name_de": "Oxalat", "charge": "-2"},
    {"formula": "CH3COO-", "name_en": "Acetate", "name_de": "Acetat", "charge": "-1"},
    {"formula": "CN-", "name_en": "Cyanide", "name_de": "Cyanid", "charge": "-1"},
    {"formula": "SCN-", "name_en": "Thiocyanate", "name_de": "Thiocyanat", "charge": "-1"},
    {"formula": "S2O3 2-", "name_en": "Thiosulfate", "name_de": "Thiosulfat", "charge": "-2"},
]


def get_solubility_rules():
    return SOLUBILITY_RULES

def get_activity_series():
    return ACTIVITY_SERIES

def get_polyatomic_ions():
    return POLYATOMIC_IONS
