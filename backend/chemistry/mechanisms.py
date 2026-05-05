"""
Reaction Mechanism Engine

Generates detailed step-by-step reaction mechanisms for the virtual lab.
Each mechanism includes bilingual descriptions, energy diagrams, bond changes,
and rate-determining step identification.
"""

from __future__ import annotations
from typing import Optional

from chemistry.lab import CHEMICALS


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _is_strong_acid(cid: str) -> bool:
    strong = {"hcl", "h2so4", "hno3", "hbr"}
    return cid in strong


def _is_weak_acid(cid: str) -> bool:
    weak = {"ch3cooh", "h3po4", "citric_acid"}
    return cid in weak


def _is_strong_base(cid: str) -> bool:
    return cid in {"naoh", "koh", "ba_oh_2"}


def _is_weak_base(cid: str) -> bool:
    return cid in {"nh3", "nahco3"}


def _is_acid(cid: str) -> bool:
    return _is_strong_acid(cid) or _is_weak_acid(cid)


def _is_base(cid: str) -> bool:
    return _is_strong_base(cid) or _is_weak_base(cid)


def _is_metal(cid: str) -> bool:
    return cid in {"zn_metal", "fe_metal", "mg_metal", "cu_metal", "al_metal", "na_metal"}


def _is_carbonate(cid: str) -> bool:
    return cid in {"na2co3", "nahco3", "caco3", "k2co3"}


def _is_water(cid: str) -> bool:
    return cid == "water"


# Acid formula -> ion pair helper
_ACID_IONS: dict[str, tuple[str, str]] = {
    "hcl": ("H+", "Cl-"),
    "h2so4": ("2H+", "SO4^2-"),
    "hno3": ("H+", "NO3-"),
    "hbr": ("H+", "Br-"),
    "ch3cooh": ("H+", "CH3COO-"),
    "h3po4": ("H+", "H2PO4-"),
    "citric_acid": ("H+", "C6H7O7-"),
}

_BASE_IONS: dict[str, tuple[str, str]] = {
    "naoh": ("Na+", "OH-"),
    "koh": ("K+", "OH-"),
    "ba_oh_2": ("Ba^2+", "2OH-"),
    "nh3": ("NH4+", "OH-"),
}

_METAL_INFO: dict[str, dict] = {
    "zn_metal": {"symbol": "Zn", "charge": "2+", "e_count": 2},
    "fe_metal": {"symbol": "Fe", "charge": "2+", "e_count": 2},
    "mg_metal": {"symbol": "Mg", "charge": "2+", "e_count": 2},
    "al_metal": {"symbol": "Al", "charge": "3+", "e_count": 3},
    "na_metal": {"symbol": "Na", "charge": "+", "e_count": 1},
    "cu_metal": {"symbol": "Cu", "charge": "2+", "e_count": 2},
}


# ---------------------------------------------------------------------------
# Main entry point
# ---------------------------------------------------------------------------

def get_mechanism(reaction_type: str, reactant_ids: list[str], heated: bool = False) -> Optional[dict]:
    """
    Returns step-by-step mechanism for a reaction.

    Parameters
    ----------
    reaction_type : str
        One of: acid-base, precipitation, redox, gas-forming, decomposition, no reaction
    reactant_ids : list[str]
        List of chemical IDs from the lab database
    heated : bool
        Whether the container is being heated

    Returns None if no mechanism is available.
    """
    reactants = []
    for rid in reactant_ids:
        chem = CHEMICALS.get(rid)
        if chem:
            reactants.append(chem)

    if not reactants or len(reactants) < 2:
        return None

    ids = [r["id"] for r in reactants]

    # Route to the correct mechanism builder
    if reaction_type == "acid-base":
        return _mechanism_acid_base(ids, reactants)
    elif reaction_type == "redox":
        # metal + acid  OR  metal + water
        if any(_is_metal(i) for i in ids) and any(_is_acid(i) for i in ids):
            return _mechanism_metal_acid(ids, reactants)
        if any(_is_metal(i) for i in ids) and "water" in ids:
            return _mechanism_metal_water(ids, reactants, heated)
        return None
    elif reaction_type == "gas-forming":
        if any(_is_carbonate(i) for i in ids):
            return _mechanism_carbonate_acid(ids, reactants)
        return None
    elif reaction_type == "precipitation":
        return _mechanism_precipitation(ids, reactants)
    elif reaction_type == "decomposition":
        return _mechanism_decomposition(ids, reactants, heated)
    else:
        return None


# ---------------------------------------------------------------------------
# ACID-BASE NEUTRALIZATION
# ---------------------------------------------------------------------------

def _mechanism_acid_base(ids: list[str], reactants: list[dict]) -> Optional[dict]:
    acid = None
    base = None
    for r in reactants:
        if _is_acid(r["id"]):
            acid = r
        if _is_base(r["id"]):
            base = r
    if not acid or not base:
        return None

    acid_id = acid["id"]
    base_id = base["id"]
    acid_formula = acid["formula"]
    base_formula = base["formula"]
    h_ion, acid_anion = _ACID_IONS.get(acid_id, ("H+", "A-"))
    cation, oh_ion = _BASE_IONS.get(base_id, ("M+", "OH-"))

    is_strong_acid = _is_strong_acid(acid_id)
    is_weak = _is_weak_acid(acid_id)

    if is_strong_acid and _is_strong_base(base_id):
        # Strong acid + strong base
        steps = [
            {
                "step_number": 1,
                "title_en": "Acid Dissociation",
                "title_de": "Saeure-Dissoziation",
                "description_en": f"{acid_formula} completely dissociates in water, releasing {h_ion} and {acid_anion} ions.",
                "description_de": f"{acid_formula} dissoziiert vollstaendig in Wasser und setzt {h_ion}- und {acid_anion}-Ionen frei.",
                "equation": f"{acid_formula} -> {h_ion} + {acid_anion}",
                "energy_change": "exothermic",
                "bond_breaking": [f"H-{acid_anion.replace('-', '').replace('^2', '')}"],
                "bond_forming": [],
                "intermediates": [h_ion, acid_anion],
                "type": "bond_breaking",
            },
            {
                "step_number": 2,
                "title_en": "Base Dissociation",
                "title_de": "Basen-Dissoziation",
                "description_en": f"{base_formula} dissociates completely, releasing {cation} and {oh_ion} ions.",
                "description_de": f"{base_formula} dissoziiert vollstaendig und setzt {cation}- und {oh_ion}-Ionen frei.",
                "equation": f"{base_formula} -> {cation} + {oh_ion}",
                "energy_change": "exothermic",
                "bond_breaking": [f"{cation.replace('+', '')}-OH"],
                "bond_forming": [],
                "intermediates": [cation, oh_ion],
                "type": "bond_breaking",
            },
            {
                "step_number": 3,
                "title_en": "Proton Transfer",
                "title_de": "Protonenuebertragung",
                "description_en": f"The hydrogen ion (H+) from the acid transfers to the hydroxide ion (OH-) from the base, forming water.",
                "description_de": f"Das Wasserstoffion (H+) der Saeure wird auf das Hydroxidion (OH-) der Base uebertragen und bildet Wasser.",
                "equation": "H+ + OH- -> H2O",
                "energy_change": "exothermic",
                "bond_breaking": [],
                "bond_forming": ["O-H"],
                "intermediates": [],
                "type": "proton_transfer",
            },
            {
                "step_number": 4,
                "title_en": "Spectator Ions",
                "title_de": "Zuschauer-Ionen",
                "description_en": f"The spectator ions {cation} and {acid_anion} remain dissolved in solution, forming the salt.",
                "description_de": f"Die Zuschauer-Ionen {cation} und {acid_anion} bleiben in Loesung und bilden das Salz.",
                "equation": f"{cation} + {acid_anion} (in solution)",
                "energy_change": "none",
                "bond_breaking": [],
                "bond_forming": [],
                "intermediates": [],
                "type": "rearrangement",
            },
        ]
        return {
            "steps": steps,
            "overall_equation": f"{acid_formula} + {base_formula} -> salt + H2O",
            "mechanism_type_en": "Acid-Base Neutralization (Strong + Strong)",
            "mechanism_type_de": "Saeure-Base-Neutralisation (Stark + Stark)",
            "total_steps": len(steps),
            "rate_determining_step": 3,
            "energy_diagram": [
                {"position": 0, "energy": 0, "label_en": "Reactants", "label_de": "Edukte"},
                {"position": 1, "energy": 15, "label_en": "Dissociated Ions", "label_de": "Dissoziierte Ionen"},
                {"position": 2, "energy": 25, "label_en": "Transition State", "label_de": "Uebergangszustand"},
                {"position": 3, "energy": -57, "label_en": "Products", "label_de": "Produkte"},
            ],
        }
    elif is_weak and _is_strong_base(base_id):
        # Weak acid + strong base
        steps = [
            {
                "step_number": 1,
                "title_en": "Partial Acid Dissociation",
                "title_de": "Teilweise Saeure-Dissoziation",
                "description_en": f"{acid_formula} partially dissociates in water. Only a fraction of molecules release H+ ions (Ka is small).",
                "description_de": f"{acid_formula} dissoziiert teilweise in Wasser. Nur ein Bruchteil der Molekuele setzt H+-Ionen frei (Ka ist klein).",
                "equation": f"{acid_formula} <=> {h_ion} + {acid_anion}",
                "energy_change": "endothermic",
                "bond_breaking": [f"O-H (weak acid)"],
                "bond_forming": [],
                "intermediates": [h_ion, acid_anion],
                "type": "bond_breaking",
            },
            {
                "step_number": 2,
                "title_en": "Base Provides OH-",
                "title_de": "Base liefert OH-",
                "description_en": f"{base_formula} fully dissociates, providing a large supply of OH- ions.",
                "description_de": f"{base_formula} dissoziiert vollstaendig und liefert eine grosse Menge OH--Ionen.",
                "equation": f"{base_formula} -> {cation} + OH-",
                "energy_change": "exothermic",
                "bond_breaking": [f"{cation.replace('+', '')}-OH"],
                "bond_forming": [],
                "intermediates": [cation, "OH-"],
                "type": "bond_breaking",
            },
            {
                "step_number": 3,
                "title_en": "OH- Attacks Proton",
                "title_de": "OH- greift Proton an",
                "description_en": "The hydroxide ion reacts with H+, pulling the equilibrium of step 1 to the right (Le Chatelier's principle).",
                "description_de": "Das Hydroxidion reagiert mit H+ und verschiebt das Gleichgewicht von Schritt 1 nach rechts (Le Chateliers Prinzip).",
                "equation": "H+ + OH- -> H2O",
                "energy_change": "exothermic",
                "bond_breaking": [],
                "bond_forming": ["O-H"],
                "intermediates": [],
                "type": "proton_transfer",
            },
            {
                "step_number": 4,
                "title_en": "Conjugate Base Formed",
                "title_de": "Konjugierte Base gebildet",
                "description_en": f"The conjugate base {acid_anion} accumulates in solution. The final solution is slightly basic (pH > 7) due to hydrolysis of the conjugate base.",
                "description_de": f"Die konjugierte Base {acid_anion} reichert sich in der Loesung an. Die endgueltige Loesung ist leicht basisch (pH > 7) aufgrund der Hydrolyse der konjugierten Base.",
                "equation": f"{acid_anion} + H2O <=> {acid_formula} + OH-",
                "energy_change": "endothermic",
                "bond_breaking": [],
                "bond_forming": [],
                "intermediates": [],
                "type": "rearrangement",
            },
        ]
        return {
            "steps": steps,
            "overall_equation": f"{acid_formula} + {base_formula} -> {cation}{acid_anion} + H2O",
            "mechanism_type_en": "Acid-Base Neutralization (Weak Acid + Strong Base)",
            "mechanism_type_de": "Saeure-Base-Neutralisation (Schwache Saeure + Starke Base)",
            "total_steps": len(steps),
            "rate_determining_step": 1,
            "energy_diagram": [
                {"position": 0, "energy": 0, "label_en": "Reactants", "label_de": "Edukte"},
                {"position": 1, "energy": 20, "label_en": "Partial Dissociation", "label_de": "Teilweise Dissoziation"},
                {"position": 2, "energy": 30, "label_en": "Transition State", "label_de": "Uebergangszustand"},
                {"position": 3, "energy": -45, "label_en": "Products", "label_de": "Produkte"},
            ],
        }
    else:
        # Generic acid-base
        steps = [
            {
                "step_number": 1,
                "title_en": "Proton Donation",
                "title_de": "Protonenabgabe",
                "description_en": f"The acid {acid_formula} donates a proton (H+) to the base.",
                "description_de": f"Die Saeure {acid_formula} gibt ein Proton (H+) an die Base ab.",
                "equation": f"{acid_formula} -> H+ + {acid_anion}",
                "energy_change": "varies",
                "bond_breaking": ["O-H or H-X"],
                "bond_forming": [],
                "intermediates": [],
                "type": "proton_transfer",
            },
            {
                "step_number": 2,
                "title_en": "Proton Acceptance",
                "title_de": "Protonenaufnahme",
                "description_en": f"The base {base_formula} accepts the proton, forming its conjugate acid.",
                "description_de": f"Die Base {base_formula} nimmt das Proton auf und bildet ihre konjugierte Saeure.",
                "equation": f"{base_formula} + H+ -> conjugate acid",
                "energy_change": "exothermic",
                "bond_breaking": [],
                "bond_forming": ["N-H or O-H"],
                "intermediates": [],
                "type": "proton_transfer",
            },
        ]
        return {
            "steps": steps,
            "overall_equation": f"{acid_formula} + {base_formula} -> products",
            "mechanism_type_en": "Acid-Base Reaction",
            "mechanism_type_de": "Saeure-Base-Reaktion",
            "total_steps": len(steps),
            "rate_determining_step": None,
            "energy_diagram": [
                {"position": 0, "energy": 0, "label_en": "Reactants", "label_de": "Edukte"},
                {"position": 1, "energy": 20, "label_en": "Transition State", "label_de": "Uebergangszustand"},
                {"position": 2, "energy": -40, "label_en": "Products", "label_de": "Produkte"},
            ],
        }


# ---------------------------------------------------------------------------
# METAL + ACID (Redox)
# ---------------------------------------------------------------------------

def _mechanism_metal_acid(ids: list[str], reactants: list[dict]) -> Optional[dict]:
    metal = None
    acid = None
    for r in reactants:
        if _is_metal(r["id"]):
            metal = r
        if _is_acid(r["id"]):
            acid = r
    if not metal or not acid:
        return None

    mi = _METAL_INFO.get(metal["id"])
    if not mi:
        return None

    sym = mi["symbol"]
    charge = mi["charge"]
    e_count = mi["e_count"]
    acid_formula = acid["formula"]
    h_ion, acid_anion = _ACID_IONS.get(acid["id"], ("H+", "A-"))

    steps = [
        {
            "step_number": 1,
            "title_en": "Metal Oxidation (Electron Loss)",
            "title_de": "Metalloxidation (Elektronenverlust)",
            "description_en": f"The {sym} atom on the metal surface loses {e_count} electron(s), becoming a {sym}{charge} ion that dissolves into solution.",
            "description_de": f"Das {sym}-Atom an der Metalloberflaeche verliert {e_count} Elektron(en) und wird zu einem {sym}{charge}-Ion, das in Loesung geht.",
            "equation": f"{sym} -> {sym}{charge} + {e_count}e-",
            "energy_change": "endothermic",
            "bond_breaking": [f"{sym}-{sym} (metallic bond)"],
            "bond_forming": [],
            "intermediates": [f"{sym}{charge}", f"{e_count}e-"],
            "type": "electron_transfer",
        },
        {
            "step_number": 2,
            "title_en": "Proton Reduction (Electron Gain)",
            "title_de": "Protonenreduktion (Elektronenaufnahme)",
            "description_en": f"The H+ ions from {acid_formula} gain the released electrons, forming hydrogen atoms that combine into H2 gas.",
            "description_de": f"Die H+-Ionen aus {acid_formula} nehmen die freigesetzten Elektronen auf und bilden Wasserstoffatome, die sich zu H2-Gas verbinden.",
            "equation": f"{e_count}H+ + {e_count}e- -> {e_count // 2 if e_count > 1 else ''}H2",
            "energy_change": "exothermic",
            "bond_breaking": [],
            "bond_forming": ["H-H"],
            "intermediates": [],
            "type": "electron_transfer",
        },
        {
            "step_number": 3,
            "title_en": "Hydrogen Gas Evolution",
            "title_de": "Wasserstoffentwicklung",
            "description_en": "Hydrogen atoms combine at the metal surface to form H2 molecules. Bubbles of hydrogen gas rise through the solution.",
            "description_de": "Wasserstoffatome verbinden sich an der Metalloberflaeche zu H2-Molekuelen. Wasserstoffgasblasen steigen durch die Loesung auf.",
            "equation": "2H -> H2 (gas)",
            "energy_change": "exothermic",
            "bond_breaking": [],
            "bond_forming": ["H-H"],
            "intermediates": [],
            "type": "bond_forming",
        },
        {
            "step_number": 4,
            "title_en": "Salt Formation in Solution",
            "title_de": "Salzbildung in Loesung",
            "description_en": f"The dissolved {sym}{charge} ions and {acid_anion} ions remain in solution, effectively forming the dissolved salt.",
            "description_de": f"Die geloesten {sym}{charge}-Ionen und {acid_anion}-Ionen bleiben in Loesung und bilden effektiv das geloeste Salz.",
            "equation": f"{sym}{charge} + {acid_anion} (in solution)",
            "energy_change": "none",
            "bond_breaking": [],
            "bond_forming": [],
            "intermediates": [],
            "type": "rearrangement",
        },
    ]

    return {
        "steps": steps,
        "overall_equation": f"{sym} + {acid_formula} -> {sym}{charge}{acid_anion} + H2",
        "mechanism_type_en": "Single Displacement (Redox)",
        "mechanism_type_de": "Einfache Verdraeaengung (Redox)",
        "total_steps": len(steps),
        "rate_determining_step": 1,
        "energy_diagram": [
            {"position": 0, "energy": 0, "label_en": "Reactants", "label_de": "Edukte"},
            {"position": 1, "energy": 45, "label_en": "Activation Energy", "label_de": "Aktivierungsenergie"},
            {"position": 2, "energy": 10, "label_en": "Intermediate", "label_de": "Zwischenprodukt"},
            {"position": 3, "energy": -65, "label_en": "Products", "label_de": "Produkte"},
        ],
    }


# ---------------------------------------------------------------------------
# PRECIPITATION
# ---------------------------------------------------------------------------

def _mechanism_precipitation(ids: list[str], reactants: list[dict]) -> Optional[dict]:
    if len(reactants) < 2:
        return None

    r1 = reactants[0]
    r2 = reactants[1]

    steps = [
        {
            "step_number": 1,
            "title_en": "Dissolution of Reactants",
            "title_de": "Aufloesung der Edukte",
            "description_en": f"Both {r1['formula']} and {r2['formula']} are dissolved in water. They dissociate into their constituent ions.",
            "description_de": f"Sowohl {r1['formula']} als auch {r2['formula']} sind in Wasser geloest. Sie dissoziieren in ihre Ionen.",
            "equation": f"{r1['formula']} -> cation1 + anion1, {r2['formula']} -> cation2 + anion2",
            "energy_change": "endothermic",
            "bond_breaking": ["ionic bonds"],
            "bond_forming": ["ion-dipole (hydration)"],
            "intermediates": [],
            "type": "bond_breaking",
        },
        {
            "step_number": 2,
            "title_en": "Ion Mixing",
            "title_de": "Ionenmischung",
            "description_en": "All four types of ions are now freely moving in solution. Random collisions occur between all possible ion pairs.",
            "description_de": "Alle vier Ionenarten bewegen sich nun frei in Loesung. Zufaellige Kollisionen treten zwischen allen moeglichen Ionenpaaren auf.",
            "equation": "cation1, anion1, cation2, anion2 (mixed)",
            "energy_change": "none",
            "bond_breaking": [],
            "bond_forming": [],
            "intermediates": ["cation1", "anion1", "cation2", "anion2"],
            "type": "rearrangement",
        },
        {
            "step_number": 3,
            "title_en": "Insoluble Salt Nucleation",
            "title_de": "Keimbildung des unloeslichen Salzes",
            "description_en": "When specific cation-anion pairs collide, they form an insoluble compound. The strong lattice energy of the precipitate exceeds the hydration energy, so the ions leave solution.",
            "description_de": "Wenn bestimmte Kation-Anion-Paare kollidieren, bilden sie eine unloesliche Verbindung. Die starke Gitterenergie des Niederschlags uebersteigt die Hydratationsenergie.",
            "equation": "cation + anion -> precipitate (s)",
            "energy_change": "exothermic",
            "bond_breaking": ["ion-dipole (dehydration)"],
            "bond_forming": ["ionic lattice bonds"],
            "intermediates": [],
            "type": "bond_forming",
        },
        {
            "step_number": 4,
            "title_en": "Precipitate Settles",
            "title_de": "Niederschlag setzt sich ab",
            "description_en": "The solid precipitate particles aggregate and settle to the bottom of the container. Spectator ions remain in solution.",
            "description_de": "Die festen Niederschlagspartikel aggregieren und setzen sich am Boden des Gefaesses ab. Zuschauer-Ionen bleiben in Loesung.",
            "equation": "precipitate (s) settles; spectators remain (aq)",
            "energy_change": "none",
            "bond_breaking": [],
            "bond_forming": [],
            "intermediates": [],
            "type": "rearrangement",
        },
    ]

    return {
        "steps": steps,
        "overall_equation": f"{r1['formula']} + {r2['formula']} -> precipitate + spectator ions",
        "mechanism_type_en": "Double Displacement (Precipitation)",
        "mechanism_type_de": "Doppelte Verdraengung (Faellungsreaktion)",
        "total_steps": len(steps),
        "rate_determining_step": 3,
        "energy_diagram": [
            {"position": 0, "energy": 0, "label_en": "Dissolved Ions", "label_de": "Geloeste Ionen"},
            {"position": 1, "energy": 10, "label_en": "Ion Encounter", "label_de": "Ionenbegegnung"},
            {"position": 2, "energy": 15, "label_en": "Nucleation", "label_de": "Keimbildung"},
            {"position": 3, "energy": -35, "label_en": "Precipitate Formed", "label_de": "Niederschlag gebildet"},
        ],
    }


# ---------------------------------------------------------------------------
# GAS-FORMING (Carbonate + Acid)
# ---------------------------------------------------------------------------

def _mechanism_carbonate_acid(ids: list[str], reactants: list[dict]) -> Optional[dict]:
    acid = None
    carbonate = None
    for r in reactants:
        if _is_acid(r["id"]):
            acid = r
        if _is_carbonate(r["id"]):
            carbonate = r
    if not acid or not carbonate:
        return None

    acid_formula = acid["formula"]
    carb_formula = carbonate["formula"]
    is_bicarbonate = carbonate["id"] in {"nahco3"}

    if is_bicarbonate:
        steps = [
            {
                "step_number": 1,
                "title_en": "Proton Transfer to Bicarbonate",
                "title_de": "Protonenuebertragung auf Bicarbonat",
                "description_en": f"The acid {acid_formula} donates H+ to the bicarbonate ion (HCO3-), forming carbonic acid (H2CO3).",
                "description_de": f"Die Saeure {acid_formula} gibt H+ an das Bicarbonation (HCO3-) ab und bildet Kohlensaeure (H2CO3).",
                "equation": f"HCO3- + H+ -> H2CO3",
                "energy_change": "exothermic",
                "bond_breaking": ["H-X (acid)"],
                "bond_forming": ["O-H (carbonic acid)"],
                "intermediates": ["H2CO3"],
                "type": "proton_transfer",
            },
            {
                "step_number": 2,
                "title_en": "Carbonic Acid Decomposition",
                "title_de": "Kohlensaeurezersetzung",
                "description_en": "Carbonic acid is unstable and spontaneously decomposes into water and carbon dioxide gas.",
                "description_de": "Kohlensaeure ist instabil und zersetzt sich spontan in Wasser und Kohlendioxidgas.",
                "equation": "H2CO3 -> H2O + CO2 (gas)",
                "energy_change": "endothermic",
                "bond_breaking": ["C-O-H", "C-O-H"],
                "bond_forming": ["O-H (water)", "C=O (CO2)"],
                "intermediates": [],
                "type": "bond_breaking",
            },
            {
                "step_number": 3,
                "title_en": "Gas Escape",
                "title_de": "Gasentweichung",
                "description_en": "CO2 gas escapes from the solution as bubbles. This drives the equilibrium forward (Le Chatelier), making the reaction go to completion.",
                "description_de": "CO2-Gas entweicht als Blasen aus der Loesung. Dies treibt das Gleichgewicht vorwaerts (Le Chatelier) und laesst die Reaktion vollstaendig ablaufen.",
                "equation": "CO2 (aq) -> CO2 (gas) ^",
                "energy_change": "endothermic",
                "bond_breaking": ["CO2-H2O (hydration)"],
                "bond_forming": [],
                "intermediates": [],
                "type": "rearrangement",
            },
        ]
    else:
        steps = [
            {
                "step_number": 1,
                "title_en": "First Proton Transfer",
                "title_de": "Erste Protonenuebertragung",
                "description_en": f"The acid {acid_formula} donates the first H+ to the carbonate ion (CO3^2-), forming bicarbonate (HCO3-).",
                "description_de": f"Die Saeure {acid_formula} gibt das erste H+ an das Carbonation (CO3^2-) ab und bildet Hydrogencarbonat (HCO3-).",
                "equation": "CO3^2- + H+ -> HCO3-",
                "energy_change": "exothermic",
                "bond_breaking": ["H-X (acid)"],
                "bond_forming": ["O-H (bicarbonate)"],
                "intermediates": ["HCO3-"],
                "type": "proton_transfer",
            },
            {
                "step_number": 2,
                "title_en": "Second Proton Transfer",
                "title_de": "Zweite Protonenuebertragung",
                "description_en": "A second H+ from the acid reacts with the bicarbonate ion, forming unstable carbonic acid (H2CO3).",
                "description_de": "Ein zweites H+ der Saeure reagiert mit dem Hydrogencarbonat-Ion und bildet instabile Kohlensaeure (H2CO3).",
                "equation": "HCO3- + H+ -> H2CO3",
                "energy_change": "exothermic",
                "bond_breaking": ["H-X (acid)"],
                "bond_forming": ["O-H (carbonic acid)"],
                "intermediates": ["H2CO3"],
                "type": "proton_transfer",
            },
            {
                "step_number": 3,
                "title_en": "Carbonic Acid Decomposition",
                "title_de": "Kohlensaeurezersetzung",
                "description_en": "Carbonic acid is extremely unstable and spontaneously decomposes into water and carbon dioxide.",
                "description_de": "Kohlensaeure ist extrem instabil und zersetzt sich spontan in Wasser und Kohlendioxid.",
                "equation": "H2CO3 -> H2O + CO2",
                "energy_change": "endothermic",
                "bond_breaking": ["C-O-H", "C-O-H"],
                "bond_forming": ["O-H (water)", "C=O (CO2)"],
                "intermediates": [],
                "type": "bond_breaking",
            },
            {
                "step_number": 4,
                "title_en": "CO2 Gas Escape",
                "title_de": "CO2-Gasentweichung",
                "description_en": "CO2 gas escapes from solution as vigorous bubbling (effervescence). This irreversible loss of gas drives the reaction to completion.",
                "description_de": "CO2-Gas entweicht als heftiges Sprudeln (Aufbrausen) aus der Loesung. Dieser irreversible Gasverlust treibt die Reaktion zur Vollstaendigkeit.",
                "equation": "CO2 (aq) -> CO2 (gas) ^",
                "energy_change": "endothermic",
                "bond_breaking": ["CO2-H2O (hydration)"],
                "bond_forming": [],
                "intermediates": [],
                "type": "rearrangement",
            },
        ]

    return {
        "steps": steps,
        "overall_equation": f"{carb_formula} + {acid_formula} -> salt + H2O + CO2",
        "mechanism_type_en": "Gas-Forming (Carbonate Decomposition)",
        "mechanism_type_de": "Gasbildung (Carbonatzersetzung)",
        "total_steps": len(steps),
        "rate_determining_step": len(steps) - 1,
        "energy_diagram": [
            {"position": 0, "energy": 0, "label_en": "Reactants", "label_de": "Edukte"},
            {"position": 1, "energy": -10, "label_en": "Bicarbonate", "label_de": "Hydrogencarbonat"},
            {"position": 2, "energy": 5, "label_en": "H2CO3 (unstable)", "label_de": "H2CO3 (instabil)"},
            {"position": 3, "energy": -30, "label_en": "Products + CO2", "label_de": "Produkte + CO2"},
        ],
    }


# ---------------------------------------------------------------------------
# METAL + WATER
# ---------------------------------------------------------------------------

def _mechanism_metal_water(ids: list[str], reactants: list[dict], heated: bool) -> Optional[dict]:
    metal = None
    for r in reactants:
        if _is_metal(r["id"]):
            metal = r
    if not metal:
        return None

    mi = _METAL_INFO.get(metal["id"])
    if not mi:
        return None

    sym = mi["symbol"]
    charge = mi["charge"]
    e_count = mi["e_count"]

    steps = [
        {
            "step_number": 1,
            "title_en": "Metal Ionization",
            "title_de": "Metallionisierung",
            "description_en": f"The {sym} atom at the metal surface loses {e_count} electron(s), forming {sym}{charge} ions that enter the water.",
            "description_de": f"Das {sym}-Atom an der Metalloberflaeche verliert {e_count} Elektron(en) und bildet {sym}{charge}-Ionen, die ins Wasser uebergehen.",
            "equation": f"{sym} -> {sym}{charge} + {e_count}e-",
            "energy_change": "endothermic",
            "bond_breaking": [f"{sym}-{sym} (metallic bond)"],
            "bond_forming": [],
            "intermediates": [f"{sym}{charge}", f"{e_count}e-"],
            "type": "electron_transfer",
        },
        {
            "step_number": 2,
            "title_en": "Water Accepts Electrons",
            "title_de": "Wasser nimmt Elektronen auf",
            "description_en": f"Water molecules accept the released electrons. The O-H bond in water breaks, producing hydroxide ions (OH-) and hydrogen atoms.",
            "description_de": f"Wassermolekuele nehmen die freigesetzten Elektronen auf. Die O-H-Bindung im Wasser bricht und erzeugt Hydroxidionen (OH-) und Wasserstoffatome.",
            "equation": f"{e_count}H2O + {e_count}e- -> {e_count}OH- + {e_count // 2 if e_count > 1 else '1/2'}H2",
            "energy_change": "exothermic",
            "bond_breaking": ["O-H (water)"],
            "bond_forming": ["H-H"],
            "intermediates": ["OH-"],
            "type": "electron_transfer",
        },
        {
            "step_number": 3,
            "title_en": "Hydrogen Gas Released",
            "title_de": "Wasserstoffgas freigesetzt",
            "description_en": "Hydrogen atoms combine to form H2 gas, which escapes as bubbles from the surface of the metal.",
            "description_de": "Wasserstoffatome verbinden sich zu H2-Gas, das als Blasen von der Metalloberflaeche entweicht.",
            "equation": "2H -> H2 (gas) ^",
            "energy_change": "exothermic",
            "bond_breaking": [],
            "bond_forming": ["H-H"],
            "intermediates": [],
            "type": "bond_forming",
        },
        {
            "step_number": 4,
            "title_en": "Basic Solution Forms",
            "title_de": "Basische Loesung bildet sich",
            "description_en": f"The {sym}{charge} and OH- ions remain in solution, forming the metal hydroxide. The solution becomes strongly basic.",
            "description_de": f"Die {sym}{charge}- und OH--Ionen bleiben in Loesung und bilden das Metallhydroxid. Die Loesung wird stark basisch.",
            "equation": f"{sym}{charge} + OH- -> {sym}OH (aq)",
            "energy_change": "exothermic",
            "bond_breaking": [],
            "bond_forming": ["ionic bond"],
            "intermediates": [],
            "type": "bond_forming",
        },
    ]

    return {
        "steps": steps,
        "overall_equation": f"2{sym} + 2H2O -> 2{sym}OH + H2",
        "mechanism_type_en": "Metal-Water Redox Reaction",
        "mechanism_type_de": "Metall-Wasser-Redoxreaktion",
        "total_steps": len(steps),
        "rate_determining_step": 1,
        "energy_diagram": [
            {"position": 0, "energy": 0, "label_en": "Reactants", "label_de": "Edukte"},
            {"position": 1, "energy": 35 if not heated else 20, "label_en": "Activation Energy", "label_de": "Aktivierungsenergie"},
            {"position": 2, "energy": -20, "label_en": "Intermediate", "label_de": "Zwischenprodukt"},
            {"position": 3, "energy": -90, "label_en": "Products", "label_de": "Produkte"},
        ],
    }


# ---------------------------------------------------------------------------
# DECOMPOSITION (H2O2)
# ---------------------------------------------------------------------------

def _mechanism_decomposition(ids: list[str], reactants: list[dict], heated: bool) -> Optional[dict]:
    if "h2o2" not in ids:
        return None

    has_catalyst = "mno2" in ids

    if has_catalyst:
        steps = [
            {
                "step_number": 1,
                "title_en": "Substrate Binds to Catalyst",
                "title_de": "Substrat bindet an Katalysator",
                "description_en": "H2O2 adsorbs onto the MnO2 catalyst surface. The catalyst provides an alternative reaction pathway with lower activation energy.",
                "description_de": "H2O2 adsorbiert an der MnO2-Katalysatoroberflaeche. Der Katalysator bietet einen alternativen Reaktionsweg mit niedrigerer Aktivierungsenergie.",
                "equation": "H2O2 + MnO2(surface) -> MnO2...H2O2",
                "energy_change": "exothermic",
                "bond_breaking": [],
                "bond_forming": ["Mn-O (surface bond)"],
                "intermediates": ["MnO2...H2O2 complex"],
                "type": "nucleophilic_attack",
            },
            {
                "step_number": 2,
                "title_en": "O-O Bond Cleavage",
                "title_de": "O-O-Bindungsspaltung",
                "description_en": "The weak O-O bond in H2O2 breaks on the catalyst surface. This produces water and an oxygen atom bound to the catalyst.",
                "description_de": "Die schwache O-O-Bindung in H2O2 bricht an der Katalysatoroberflaeche. Dies erzeugt Wasser und ein an den Katalysator gebundenes Sauerstoffatom.",
                "equation": "MnO2...H2O2 -> MnO2...O + H2O",
                "energy_change": "exothermic",
                "bond_breaking": ["O-O (peroxide)"],
                "bond_forming": ["O-H (water)"],
                "intermediates": ["MnO2...O"],
                "type": "bond_breaking",
            },
            {
                "step_number": 3,
                "title_en": "Oxygen Atom Combination",
                "title_de": "Sauerstoffatom-Kombination",
                "description_en": "A second H2O2 molecule reacts with the catalyst-oxygen intermediate. Two oxygen atoms combine to form O2 gas.",
                "description_de": "Ein zweites H2O2-Molekuel reagiert mit dem Katalysator-Sauerstoff-Intermediat. Zwei Sauerstoffatome verbinden sich zu O2-Gas.",
                "equation": "MnO2...O + H2O2 -> MnO2 + H2O + O2",
                "energy_change": "exothermic",
                "bond_breaking": ["O-O (peroxide)", "Mn-O (surface)"],
                "bond_forming": ["O=O (oxygen gas)", "O-H (water)"],
                "intermediates": [],
                "type": "bond_forming",
            },
            {
                "step_number": 4,
                "title_en": "Catalyst Regenerated",
                "title_de": "Katalysator regeneriert",
                "description_en": "MnO2 is regenerated unchanged and ready to catalyze another cycle. The overall reaction is: 2H2O2 -> 2H2O + O2.",
                "description_de": "MnO2 wird unveraendert regeneriert und ist bereit, einen weiteren Zyklus zu katalysieren. Die Gesamtreaktion ist: 2H2O2 -> 2H2O + O2.",
                "equation": "MnO2 regenerated (catalyst cycle complete)",
                "energy_change": "none",
                "bond_breaking": [],
                "bond_forming": [],
                "intermediates": [],
                "type": "rearrangement",
            },
        ]
        ea_value = 35
    else:
        steps = [
            {
                "step_number": 1,
                "title_en": "Thermal Activation",
                "title_de": "Thermische Aktivierung",
                "description_en": "Heat provides the energy needed to overcome the activation barrier. H2O2 molecules gain sufficient kinetic energy.",
                "description_de": "Waerme liefert die Energie, um die Aktivierungsbarriere zu ueberwinden. H2O2-Molekuele gewinnen ausreichend kinetische Energie.",
                "equation": "H2O2 + heat -> H2O2*",
                "energy_change": "endothermic",
                "bond_breaking": [],
                "bond_forming": [],
                "intermediates": ["H2O2* (activated)"],
                "type": "rearrangement",
            },
            {
                "step_number": 2,
                "title_en": "O-O Bond Homolysis",
                "title_de": "O-O-Bindungshomolysis",
                "description_en": "The weak O-O peroxide bond breaks homolytically, producing two hydroxyl radicals (OH*).",
                "description_de": "Die schwache O-O-Peroxidbindung bricht homolytisch und erzeugt zwei Hydroxylradikale (OH*).",
                "equation": "H2O2 -> 2 OH*",
                "energy_change": "endothermic",
                "bond_breaking": ["O-O (peroxide bond)"],
                "bond_forming": [],
                "intermediates": ["OH* (hydroxyl radical)"],
                "type": "bond_breaking",
            },
            {
                "step_number": 3,
                "title_en": "Radical Recombination",
                "title_de": "Radikalrekombination",
                "description_en": "Hydroxyl radicals react with more H2O2 molecules, producing water and oxygen through a chain reaction.",
                "description_de": "Hydroxylradikale reagieren mit weiteren H2O2-Molekuelen und erzeugen durch eine Kettenreaktion Wasser und Sauerstoff.",
                "equation": "OH* + H2O2 -> H2O + HO2* -> H2O + O2",
                "energy_change": "exothermic",
                "bond_breaking": ["O-H (peroxide)"],
                "bond_forming": ["O-H (water)", "O=O"],
                "intermediates": ["HO2*"],
                "type": "bond_forming",
            },
        ]
        ea_value = 75

    return {
        "steps": steps,
        "overall_equation": "2 H2O2 -> 2 H2O + O2",
        "mechanism_type_en": "Catalytic Decomposition" if has_catalyst else "Thermal Decomposition",
        "mechanism_type_de": "Katalytische Zersetzung" if has_catalyst else "Thermische Zersetzung",
        "total_steps": len(steps),
        "rate_determining_step": 2,
        "energy_diagram": [
            {"position": 0, "energy": 0, "label_en": "H2O2", "label_de": "H2O2"},
            {"position": 1, "energy": ea_value, "label_en": "Transition State", "label_de": "Uebergangszustand"},
            {"position": 2, "energy": -10, "label_en": "Intermediate", "label_de": "Zwischenprodukt"},
            {"position": 3, "energy": -98, "label_en": "H2O + O2", "label_de": "H2O + O2"},
        ],
    }
