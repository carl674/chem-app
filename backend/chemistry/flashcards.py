"""Flashcard/Study mode: generates decks of flashcards from existing chemistry data."""

from chemistry.reference_data import POLYATOMIC_IONS, SOLUBILITY_RULES, ACTIVITY_SERIES
from chemistry.organic_reactions import NAMED_REACTIONS
from data.reduction_potentials import HALF_REACTIONS
from data.elements import ELEMENTS

# --- German element names ---
_ELEMENT_NAMES_DE = {
    "Hydrogen": "Wasserstoff", "Helium": "Helium", "Lithium": "Lithium",
    "Beryllium": "Beryllium", "Boron": "Bor", "Carbon": "Kohlenstoff",
    "Nitrogen": "Stickstoff", "Oxygen": "Sauerstoff", "Fluorine": "Fluor",
    "Neon": "Neon", "Sodium": "Natrium", "Magnesium": "Magnesium",
    "Aluminium": "Aluminium", "Silicon": "Silizium", "Phosphorus": "Phosphor",
    "Sulfur": "Schwefel", "Chlorine": "Chlor", "Argon": "Argon",
    "Potassium": "Kalium", "Calcium": "Calcium", "Scandium": "Scandium",
    "Titanium": "Titan", "Vanadium": "Vanadium", "Chromium": "Chrom",
    "Manganese": "Mangan", "Iron": "Eisen", "Cobalt": "Cobalt",
    "Nickel": "Nickel", "Copper": "Kupfer", "Zinc": "Zink",
    "Gallium": "Gallium", "Germanium": "Germanium", "Arsenic": "Arsen",
    "Selenium": "Selen", "Bromine": "Brom", "Krypton": "Krypton",
    "Rubidium": "Rubidium", "Strontium": "Strontium", "Yttrium": "Yttrium",
    "Zirconium": "Zirkonium", "Niobium": "Niob", "Molybdenum": "Molybdaen",
    "Technetium": "Technetium", "Ruthenium": "Ruthenium", "Rhodium": "Rhodium",
    "Palladium": "Palladium", "Silver": "Silber", "Cadmium": "Cadmium",
    "Indium": "Indium", "Tin": "Zinn", "Antimony": "Antimon",
    "Tellurium": "Tellur", "Iodine": "Iod", "Xenon": "Xenon",
    "Caesium": "Caesium", "Barium": "Barium", "Gold": "Gold",
    "Platinum": "Platin", "Mercury": "Quecksilber", "Lead": "Blei",
    "Bismuth": "Bismut", "Tungsten": "Wolfram", "Uranium": "Uran",
}

DECKS = {
    "physics_formulas": {
        "name_en": "Physics Formulas",
        "name_de": "Physik-Formeln",
        "description_en": "Key physics formulas across mechanics, electricity, waves, and more",
        "description_de": "Wichtige Physik-Formeln aus Mechanik, Elektrizitaet, Wellen und mehr",
    },
    "physics_constants": {
        "name_en": "Physics Constants",
        "name_de": "Physik-Konstanten",
        "description_en": "Fundamental physical constants and their values",
        "description_de": "Fundamentale physikalische Konstanten und ihre Werte",
    },
    "physics_units": {
        "name_en": "SI Units",
        "name_de": "SI-Einheiten",
        "description_en": "SI units for physical quantities",
        "description_de": "SI-Einheiten fuer physikalische Groessen",
    },
    "element_symbols": {
        "name_en": "Element Symbols",
        "name_de": "Elementsymbole",
        "description_en": "Match elements to their symbols",
        "description_de": "Ordne Elemente ihren Symbolen zu",
    },
    "functional_groups": {
        "name_en": "Functional Groups",
        "name_de": "Funktionelle Gruppen",
        "description_en": "Identify common organic functional groups",
        "description_de": "Erkenne haeufige organische funktionelle Gruppen",
    },
    "polyatomic_ions": {
        "name_en": "Polyatomic Ions",
        "name_de": "Mehratomige Ionen",
        "description_en": "Learn formulas of polyatomic ions",
        "description_de": "Lerne die Formeln mehratomiger Ionen",
    },
    "acid_base": {
        "name_en": "Acids & Bases",
        "name_de": "Saeuren & Basen",
        "description_en": "Common acids and bases with their properties",
        "description_de": "Haeufige Saeuren und Basen mit ihren Eigenschaften",
    },
    "organic_reactions": {
        "name_en": "Named Reactions",
        "name_de": "Namensreaktionen",
        "description_en": "Key organic named reactions and their descriptions",
        "description_de": "Wichtige organische Namensreaktionen und ihre Beschreibungen",
    },
    "solubility_rules": {
        "name_en": "Solubility Rules",
        "name_de": "Loeslichkeitsregeln",
        "description_en": "Predict whether ionic compounds are soluble",
        "description_de": "Sage voraus, ob Ionenverbindungen loeslich sind",
    },
    "electrochemistry": {
        "name_en": "Reduction Potentials",
        "name_de": "Reduktionspotentiale",
        "description_en": "Standard reduction potentials of common half-reactions",
        "description_de": "Standardreduktionspotentiale haeufiger Halbzellreaktionen",
    },
}


def _build_element_symbols(lang: str) -> list[dict]:
    """Generate flashcards for element symbols."""
    cards = []
    # Pick a good subset of commonly tested elements (first 56 + notable heavier ones)
    target_numbers = set(range(1, 57))
    target_numbers.update({74, 78, 79, 80, 82, 83, 92})  # W, Pt, Au, Hg, Pb, Bi, U

    for el in ELEMENTS:
        if el["atomic_number"] not in target_numbers:
            continue
        name = el["name"]
        symbol = el["symbol"]
        de_name = _ELEMENT_NAMES_DE.get(name, name)

        if lang == "de":
            cards.append({
                "front": f"Was ist das Symbol fuer {de_name}?",
                "back": symbol,
                "hint": f"Ordnungszahl: {el['atomic_number']}",
                "category": "element_symbols",
            })
        else:
            cards.append({
                "front": f"What is the symbol for {name}?",
                "back": symbol,
                "hint": f"Atomic number: {el['atomic_number']}",
                "category": "element_symbols",
            })
    return cards


def _build_functional_groups(lang: str) -> list[dict]:
    """Generate flashcards for functional groups."""
    groups = [
        {"group_en": "Hydroxyl", "group_de": "Hydroxyl", "formula": "-OH",
         "desc_en": "Alcohol functional group", "desc_de": "Alkohol-Funktionsgruppe",
         "hint_en": "Found in ethanol", "hint_de": "Kommt in Ethanol vor"},
        {"group_en": "Carboxyl", "group_de": "Carboxyl", "formula": "-COOH",
         "desc_en": "Carboxylic acid group", "desc_de": "Carbonsaeuregruppe",
         "hint_en": "Makes organic acids acidic", "hint_de": "Macht organische Saeuren sauer"},
        {"group_en": "Amino", "group_de": "Amino", "formula": "-NH2",
         "desc_en": "Primary amine group", "desc_de": "Primaere Aminogruppe",
         "hint_en": "Found in amino acids", "hint_de": "Kommt in Aminosaeuren vor"},
        {"group_en": "Carbonyl (Aldehyde)", "group_de": "Carbonyl (Aldehyd)", "formula": "-CHO",
         "desc_en": "Aldehyde group", "desc_de": "Aldehydgruppe",
         "hint_en": "Terminal C=O", "hint_de": "Endstaendiges C=O"},
        {"group_en": "Carbonyl (Ketone)", "group_de": "Carbonyl (Keton)", "formula": "R-CO-R'",
         "desc_en": "Ketone group", "desc_de": "Ketongruppe",
         "hint_en": "C=O between two carbons", "hint_de": "C=O zwischen zwei Kohlenstoffen"},
        {"group_en": "Ester", "group_de": "Ester", "formula": "-COO-R",
         "desc_en": "Ester group", "desc_de": "Estergruppe",
         "hint_en": "Product of acid + alcohol", "hint_de": "Produkt von Saeure + Alkohol"},
        {"group_en": "Ether", "group_de": "Ether", "formula": "R-O-R'",
         "desc_en": "Ether linkage", "desc_de": "Etherbindung",
         "hint_en": "Oxygen between two carbons", "hint_de": "Sauerstoff zwischen zwei Kohlenstoffen"},
        {"group_en": "Amide", "group_de": "Amid", "formula": "-CONH2",
         "desc_en": "Amide group", "desc_de": "Amidgruppe",
         "hint_en": "Peptide bond in proteins", "hint_de": "Peptidbindung in Proteinen"},
        {"group_en": "Nitrile", "group_de": "Nitril", "formula": "-C≡N",
         "desc_en": "Nitrile / Cyano group", "desc_de": "Nitril- / Cyanogruppe",
         "hint_en": "Triple bond to nitrogen", "hint_de": "Dreifachbindung zu Stickstoff"},
        {"group_en": "Nitro", "group_de": "Nitro", "formula": "-NO2",
         "desc_en": "Nitro group", "desc_de": "Nitrogruppe",
         "hint_en": "Found in TNT", "hint_de": "Kommt in TNT vor"},
        {"group_en": "Sulfhydryl / Thiol", "group_de": "Sulfhydryl / Thiol", "formula": "-SH",
         "desc_en": "Thiol group", "desc_de": "Thiolgruppe",
         "hint_en": "Sulfur analog of -OH", "hint_de": "Schwefel-Analogon von -OH"},
        {"group_en": "Phosphate", "group_de": "Phosphat", "formula": "-OPO3 2-",
         "desc_en": "Phosphate ester group", "desc_de": "Phosphatestergruppe",
         "hint_en": "Found in DNA/ATP", "hint_de": "Kommt in DNA/ATP vor"},
    ]
    cards = []
    for g in groups:
        if lang == "de":
            cards.append({
                "front": f"Welche funktionelle Gruppe hat die Formel {g['formula']}?",
                "back": g["group_de"],
                "hint": g["hint_de"],
                "category": "functional_groups",
            })
        else:
            cards.append({
                "front": f"What functional group has the formula {g['formula']}?",
                "back": g["group_en"],
                "hint": g["hint_en"],
                "category": "functional_groups",
            })
    return cards


def _build_polyatomic_ions(lang: str) -> list[dict]:
    """Generate flashcards for polyatomic ions."""
    cards = []
    for ion in POLYATOMIC_IONS:
        name = ion[f"name_{lang}"] if f"name_{lang}" in ion else ion["name_en"]
        formula = ion["formula"]
        charge = ion["charge"]
        if lang == "de":
            cards.append({
                "front": f"Was ist die Formel von {name}?",
                "back": formula,
                "hint": f"Ladung: {charge}",
                "category": "polyatomic_ions",
            })
        else:
            cards.append({
                "front": f"What is the formula of {name}?",
                "back": formula,
                "hint": f"Charge: {charge}",
                "category": "polyatomic_ions",
            })
    return cards


def _build_acid_base(lang: str) -> list[dict]:
    """Generate flashcards for common acids and bases."""
    acids_bases = [
        {"name_en": "Hydrochloric acid", "name_de": "Salzsaeure", "formula": "HCl",
         "type_en": "Strong acid", "type_de": "Starke Saeure",
         "hint_en": "Monoprotic, fully dissociates", "hint_de": "Einprotonig, dissoziiert vollstaendig"},
        {"name_en": "Sulfuric acid", "name_de": "Schwefelsaeure", "formula": "H2SO4",
         "type_en": "Strong acid", "type_de": "Starke Saeure",
         "hint_en": "Diprotic acid", "hint_de": "Zweiprotonige Saeure"},
        {"name_en": "Nitric acid", "name_de": "Salpetersaeure", "formula": "HNO3",
         "type_en": "Strong acid", "type_de": "Starke Saeure",
         "hint_en": "Strong oxidizing acid", "hint_de": "Stark oxidierende Saeure"},
        {"name_en": "Phosphoric acid", "name_de": "Phosphorsaeure", "formula": "H3PO4",
         "type_en": "Weak acid", "type_de": "Schwache Saeure",
         "hint_en": "Triprotic acid", "hint_de": "Dreiprotonige Saeure"},
        {"name_en": "Acetic acid", "name_de": "Essigsaeure", "formula": "CH3COOH",
         "type_en": "Weak acid", "type_de": "Schwache Saeure",
         "hint_en": "Found in vinegar", "hint_de": "Kommt in Essig vor"},
        {"name_en": "Carbonic acid", "name_de": "Kohlensaeure", "formula": "H2CO3",
         "type_en": "Weak acid", "type_de": "Schwache Saeure",
         "hint_en": "CO2 dissolved in water", "hint_de": "CO2 geloest in Wasser"},
        {"name_en": "Sodium hydroxide", "name_de": "Natriumhydroxid", "formula": "NaOH",
         "type_en": "Strong base", "type_de": "Starke Base",
         "hint_en": "Caustic soda / lye", "hint_de": "Aetznatron / Natronlauge"},
        {"name_en": "Potassium hydroxide", "name_de": "Kaliumhydroxid", "formula": "KOH",
         "type_en": "Strong base", "type_de": "Starke Base",
         "hint_en": "Caustic potash", "hint_de": "Aetzkali"},
        {"name_en": "Calcium hydroxide", "name_de": "Calciumhydroxid", "formula": "Ca(OH)2",
         "type_en": "Strong base (slightly soluble)", "type_de": "Starke Base (wenig loeslich)",
         "hint_en": "Slaked lime", "hint_de": "Geloeschter Kalk"},
        {"name_en": "Ammonia", "name_de": "Ammoniak", "formula": "NH3",
         "type_en": "Weak base", "type_de": "Schwache Base",
         "hint_en": "Accepts a proton to form NH4+", "hint_de": "Nimmt ein Proton auf und bildet NH4+"},
        {"name_en": "Hydrobromic acid", "name_de": "Bromwasserstoffsaeure", "formula": "HBr",
         "type_en": "Strong acid", "type_de": "Starke Saeure",
         "hint_en": "Halogen acid", "hint_de": "Halogenwasserstoffsaeure"},
        {"name_en": "Perchloric acid", "name_de": "Perchlorsaeure", "formula": "HClO4",
         "type_en": "Strong acid", "type_de": "Starke Saeure",
         "hint_en": "One of the strongest mineral acids", "hint_de": "Eine der staerksten Mineralsaeuren"},
    ]
    cards = []
    for ab in acids_bases:
        name = ab[f"name_{lang}"]
        atype = ab[f"type_{lang}"]
        hint = ab[f"hint_{lang}"]
        if lang == "de":
            cards.append({
                "front": f"Was ist die Formel von {name}?\n({atype})",
                "back": ab["formula"],
                "hint": hint,
                "category": "acid_base",
            })
        else:
            cards.append({
                "front": f"What is the formula of {name}?\n({atype})",
                "back": ab["formula"],
                "hint": hint,
                "category": "acid_base",
            })
    return cards


def _build_organic_reactions(lang: str) -> list[dict]:
    """Generate flashcards for named organic reactions."""
    cards = []
    for rxn in NAMED_REACTIONS:
        name = rxn.get(f"name_{lang}", rxn["name_en"])
        desc = rxn.get(f"description_{lang}", rxn["description_en"])
        equation = rxn.get("general_equation", "")
        # Truncate description to first sentence for the back
        short_desc = desc.split(". ")[0] + "."
        if lang == "de":
            cards.append({
                "front": f"Was ist die {name}?",
                "back": short_desc,
                "hint": equation if equation else None,
                "category": "organic_reactions",
            })
        else:
            cards.append({
                "front": f"What is the {name}?",
                "back": short_desc,
                "hint": equation if equation else None,
                "category": "organic_reactions",
            })
    return cards


def _build_solubility_rules(lang: str) -> list[dict]:
    """Generate flashcards for solubility rules."""
    cards = []
    for rule in SOLUBILITY_RULES:
        rule_text = rule.get(f"rule_{lang}", rule["rule_en"])
        soluble = rule["soluble"]
        exceptions = rule.get(f"exceptions_{lang}", rule.get("exceptions_en", ""))
        if lang == "de":
            answer = "Loeslich" if soluble else "Unloeslich"
            cards.append({
                "front": rule_text,
                "back": answer,
                "hint": exceptions if exceptions else None,
                "category": "solubility_rules",
            })
        else:
            answer = "Soluble" if soluble else "Insoluble"
            cards.append({
                "front": rule_text,
                "back": answer,
                "hint": exceptions if exceptions else None,
                "category": "solubility_rules",
            })
    return cards


def _build_electrochemistry(lang: str) -> list[dict]:
    """Generate flashcards for reduction potentials."""
    cards = []
    for hr in HALF_REACTIONS:
        species = hr["species"]
        e0 = hr["e0"]
        reaction = hr["half_reaction"]
        if lang == "de":
            cards.append({
                "front": f"Was ist das Standardreduktionspotential von {species}?\n{reaction}",
                "back": f"E0 = {e0:+.2f} V",
                "hint": f"Kategorie: {hr['category']}",
                "category": "electrochemistry",
            })
        else:
            cards.append({
                "front": f"What is the standard reduction potential of {species}?\n{reaction}",
                "back": f"E0 = {e0:+.2f} V",
                "hint": f"Category: {hr['category']}",
                "category": "electrochemistry",
            })
    return cards


def _build_physics_formulas(lang: str) -> list[dict]:
    """Generate flashcards for physics formulas."""
    formulas = [
        {"front_en": "Newton's Second Law", "front_de": "Newtons 2. Gesetz", "back": "F = ma", "hint_en": "Force = mass × acceleration", "hint_de": "Kraft = Masse × Beschleunigung"},
        {"front_en": "Kinetic Energy", "front_de": "Kinetische Energie", "back": "KE = ½mv²", "hint_en": "Energy of motion", "hint_de": "Energie der Bewegung"},
        {"front_en": "Gravitational Potential Energy", "front_de": "Gravitationspotentielle Energie", "back": "PE = mgh", "hint_en": "Near Earth's surface", "hint_de": "Nahe der Erdoberflaeche"},
        {"front_en": "Ohm's Law", "front_de": "Ohmsches Gesetz", "back": "V = IR", "hint_en": "Voltage = Current × Resistance", "hint_de": "Spannung = Strom × Widerstand"},
        {"front_en": "Electric Power", "front_de": "Elektrische Leistung", "back": "P = IV", "hint_en": "Also P = I²R = V²/R", "hint_de": "Auch P = I²R = V²/R"},
        {"front_en": "Coulomb's Law", "front_de": "Coulombsches Gesetz", "back": "F = kq₁q₂/r²", "hint_en": "Electrostatic force", "hint_de": "Elektrostatische Kraft"},
        {"front_en": "Momentum", "front_de": "Impuls", "back": "p = mv", "hint_en": "Conserved in collisions", "hint_de": "Erhalten bei Stoessen"},
        {"front_en": "Work", "front_de": "Arbeit", "back": "W = Fd cos(θ)", "hint_en": "Force × displacement × cos of angle", "hint_de": "Kraft × Verschiebung × cos des Winkels"},
        {"front_en": "Power", "front_de": "Leistung", "back": "P = W/t", "hint_en": "Work per unit time", "hint_de": "Arbeit pro Zeiteinheit"},
        {"front_en": "Impulse-Momentum Theorem", "front_de": "Impuls-Impuls-Satz", "back": "FΔt = mΔv", "hint_en": "Force × time = change in momentum", "hint_de": "Kraft × Zeit = Impulsaenderung"},
        {"front_en": "Centripetal Acceleration", "front_de": "Zentripetalbeschleunigung", "back": "a = v²/r", "hint_en": "Directed toward center", "hint_de": "Zum Zentrum gerichtet"},
        {"front_en": "Universal Gravitation", "front_de": "Gravitationsgesetz", "back": "F = GMm/r²", "hint_en": "Newton's law of gravitation", "hint_de": "Newtons Gravitationsgesetz"},
        {"front_en": "Ideal Gas Law", "front_de": "Ideales Gasgesetz", "back": "PV = nRT", "hint_en": "Pressure × Volume = moles × R × Temperature", "hint_de": "Druck × Volumen = Stoffmenge × R × Temperatur"},
        {"front_en": "Wave Speed", "front_de": "Wellengeschwindigkeit", "back": "v = fλ", "hint_en": "Speed = frequency × wavelength", "hint_de": "Geschwindigkeit = Frequenz × Wellenlaenge"},
        {"front_en": "Snell's Law", "front_de": "Snelliussches Gesetz", "back": "n₁ sin θ₁ = n₂ sin θ₂", "hint_en": "Refraction of light", "hint_de": "Brechung des Lichts"},
        {"front_en": "Photon Energy", "front_de": "Photonenenergie", "back": "E = hf", "hint_en": "Energy = Planck's constant × frequency", "hint_de": "Energie = Plancksche Konstante × Frequenz"},
        {"front_en": "de Broglie Wavelength", "front_de": "de-Broglie-Wellenlaenge", "back": "λ = h/p", "hint_en": "Wave nature of particles", "hint_de": "Wellennatur von Teilchen"},
        {"front_en": "Mass-Energy Equivalence", "front_de": "Masse-Energie-Aequivalenz", "back": "E = mc²", "hint_en": "Einstein's famous equation", "hint_de": "Einsteins beruehmte Gleichung"},
        {"front_en": "Elastic Potential Energy", "front_de": "Elastische potentielle Energie", "back": "PE = ½kx²", "hint_en": "Spring/Hooke's law energy", "hint_de": "Federenergie / Hookesches Gesetz"},
        {"front_en": "Hooke's Law", "front_de": "Hookesches Gesetz", "back": "F = -kx", "hint_en": "Restoring force of a spring", "hint_de": "Rueckstellkraft einer Feder"},
        {"front_en": "Capacitor Energy", "front_de": "Kondensatorenergie", "back": "U = ½CV²", "hint_en": "Energy stored in a capacitor", "hint_de": "Im Kondensator gespeicherte Energie"},
        {"front_en": "Capacitance (parallel plate)", "front_de": "Kapazitaet (Plattenkondensator)", "back": "C = ε₀A/d", "hint_en": "Permittivity × area / separation", "hint_de": "Permittivitaet × Flaeche / Abstand"},
        {"front_en": "Magnetic Force on Charge", "front_de": "Magnetkraft auf Ladung", "back": "F = qvB sin(θ)", "hint_en": "Lorentz force (magnetic part)", "hint_de": "Lorentzkraft (magnetischer Anteil)"},
        {"front_en": "Torque", "front_de": "Drehmoment", "back": "τ = rF sin(θ)", "hint_en": "Rotational analog of force", "hint_de": "Rotationsanalogon der Kraft"},
        {"front_en": "Rotational Kinetic Energy", "front_de": "Rotationsenergie", "back": "KE = ½Iω²", "hint_en": "I = moment of inertia, ω = angular velocity", "hint_de": "I = Traegheitsmoment, ω = Winkelgeschwindigkeit"},
        {"front_en": "Angular Velocity", "front_de": "Winkelgeschwindigkeit", "back": "ω = 2π/T", "hint_en": "Also ω = 2πf", "hint_de": "Auch ω = 2πf"},
        {"front_en": "Heat Transfer", "front_de": "Waermeuebertragung", "back": "Q = mcΔT", "hint_en": "m = mass, c = specific heat, ΔT = temp change", "hint_de": "m = Masse, c = spez. Waerme, ΔT = Temperaturänderung"},
        {"front_en": "First Law of Thermodynamics", "front_de": "1. Hauptsatz der Thermodynamik", "back": "ΔU = Q - W", "hint_en": "Internal energy = heat in - work out", "hint_de": "Innere Energie = Waerme rein - Arbeit raus"},
        {"front_en": "Carnot Efficiency", "front_de": "Carnot-Wirkungsgrad", "back": "η = 1 - T_cold/T_hot", "hint_en": "Maximum possible efficiency", "hint_de": "Maximal moeglicher Wirkungsgrad"},
        {"front_en": "Hydrostatic Pressure", "front_de": "Hydrostatischer Druck", "back": "P = ρgh", "hint_en": "Pressure at depth h in a fluid", "hint_de": "Druck in der Tiefe h einer Fluessigkeit"},
        {"front_en": "Continuity Equation", "front_de": "Kontinuitaetsgleichung", "back": "A₁v₁ = A₂v₂", "hint_en": "Conservation of mass in fluid flow", "hint_de": "Massenerhaltung in Fluiden"},
        {"front_en": "Lorentz Factor", "front_de": "Lorentzfaktor", "back": "γ = 1/√(1-v²/c²)", "hint_en": "Special relativity", "hint_de": "Spezielle Relativitaetstheorie"},
        {"front_en": "Heisenberg Uncertainty", "front_de": "Heisenbergsche Unschaerfe", "back": "ΔxΔp ≥ ℏ/2", "hint_en": "Position-momentum uncertainty", "hint_de": "Ort-Impuls-Unschaerfe"},
        {"front_en": "Kepler's Third Law", "front_de": "Keplers 3. Gesetz", "back": "T² ∝ a³", "hint_en": "Period squared proportional to semi-major axis cubed", "hint_de": "Periode² proportional zur grossen Halbachse³"},
        {"front_en": "Escape Velocity", "front_de": "Fluchtgeschwindigkeit", "back": "v = √(2GM/r)", "hint_en": "Minimum speed to escape gravitational field", "hint_de": "Mindestgeschwindigkeit zum Verlassen des Gravitationsfeldes"},
        {"front_en": "Orbital Velocity", "front_de": "Umlaufgeschwindigkeit", "back": "v = √(GM/r)", "hint_en": "Speed for circular orbit", "hint_de": "Geschwindigkeit fuer Kreisbahn"},
        {"front_en": "Boyle's Law", "front_de": "Gesetz von Boyle", "back": "P₁V₁ = P₂V₂ (at constant T)", "hint_en": "Pressure-volume relationship", "hint_de": "Druck-Volumen-Beziehung"},
        {"front_en": "Charles's Law", "front_de": "Gesetz von Charles", "back": "V₁/T₁ = V₂/T₂ (at constant P)", "hint_en": "Volume-temperature relationship", "hint_de": "Volumen-Temperatur-Beziehung"},
        {"front_en": "Pendulum Period", "front_de": "Pendelperiode", "back": "T = 2π√(L/g)", "hint_en": "For small oscillations", "hint_de": "Fuer kleine Schwingungen"},
        {"front_en": "Radioactive Decay", "front_de": "Radioaktiver Zerfall", "back": "N = N₀(½)^(t/t½)", "hint_en": "Exponential decay with half-life", "hint_de": "Exponentieller Zerfall mit Halbwertszeit"},
        {"front_en": "Electric Field (point charge)", "front_de": "Elektrisches Feld (Punktladung)", "back": "E = kQ/r²", "hint_en": "k = Coulomb constant", "hint_de": "k = Coulomb-Konstante"},
        {"front_en": "Faraday's Law", "front_de": "Faradaysches Gesetz", "back": "EMF = -dΦ/dt", "hint_en": "Induced voltage from changing flux", "hint_de": "Induzierte Spannung durch Flussaenderung"},
    ]
    cards = []
    for f in formulas:
        front = f[f"front_{lang}"] if f"front_{lang}" in f else f["front_en"]
        hint = f.get(f"hint_{lang}", f.get("hint_en", ""))
        if lang == "de":
            cards.append({
                "front": front,
                "back": f["back"],
                "hint": hint,
                "category": "physics_formulas",
            })
        else:
            cards.append({
                "front": front,
                "back": f["back"],
                "hint": hint,
                "category": "physics_formulas",
            })
    return cards


def _build_physics_constants(lang: str) -> list[dict]:
    """Generate flashcards for physics constants."""
    constants = [
        {"front_en": "Speed of light", "front_de": "Lichtgeschwindigkeit", "back": "c = 3 × 10⁸ m/s"},
        {"front_en": "Gravitational constant", "front_de": "Gravitationskonstante", "back": "G = 6.674 × 10⁻¹¹ N·m²/kg²"},
        {"front_en": "Planck's constant", "front_de": "Plancksche Konstante", "back": "h = 6.626 × 10⁻³⁴ J·s"},
        {"front_en": "Reduced Planck's constant", "front_de": "Reduzierte Plancksche Konstante", "back": "ℏ = 1.055 × 10⁻³⁴ J·s"},
        {"front_en": "Boltzmann constant", "front_de": "Boltzmann-Konstante", "back": "k_B = 1.381 × 10⁻²³ J/K"},
        {"front_en": "Elementary charge", "front_de": "Elementarladung", "back": "e = 1.602 × 10⁻¹⁹ C"},
        {"front_en": "Electron mass", "front_de": "Elektronenmasse", "back": "mₑ = 9.109 × 10⁻³¹ kg"},
        {"front_en": "Proton mass", "front_de": "Protonenmasse", "back": "mₚ = 1.673 × 10⁻²⁷ kg"},
        {"front_en": "Neutron mass", "front_de": "Neutronenmasse", "back": "mₙ = 1.675 × 10⁻²⁷ kg"},
        {"front_en": "Avogadro's number", "front_de": "Avogadro-Zahl", "back": "N_A = 6.022 × 10²³ mol⁻¹"},
        {"front_en": "Gas constant", "front_de": "Gaskonstante", "back": "R = 8.314 J/(mol·K)"},
        {"front_en": "Coulomb constant", "front_de": "Coulomb-Konstante", "back": "k = 8.988 × 10⁹ N·m²/C²"},
        {"front_en": "Permittivity of free space", "front_de": "Permittivitaet des Vakuums", "back": "ε₀ = 8.854 × 10⁻¹² F/m"},
        {"front_en": "Permeability of free space", "front_de": "Permeabilitaet des Vakuums", "back": "μ₀ = 4π × 10⁻⁷ T·m/A"},
        {"front_en": "Standard gravity", "front_de": "Normfallbeschleunigung", "back": "g = 9.807 m/s²"},
        {"front_en": "Stefan-Boltzmann constant", "front_de": "Stefan-Boltzmann-Konstante", "back": "σ = 5.670 × 10⁻⁸ W/(m²·K⁴)"},
        {"front_en": "Atomic mass unit", "front_de": "Atomare Masseneinheit", "back": "u = 1.661 × 10⁻²⁷ kg"},
        {"front_en": "Speed of sound in air (20°C)", "front_de": "Schallgeschwindigkeit in Luft (20°C)", "back": "≈ 343 m/s"},
        {"front_en": "Standard atmospheric pressure", "front_de": "Standardatmosphaerischer Druck", "back": "1 atm = 101325 Pa"},
        {"front_en": "Electron volt", "front_de": "Elektronenvolt", "back": "1 eV = 1.602 × 10⁻¹⁹ J"},
        {"front_en": "Specific heat of water", "front_de": "Spezifische Waerme von Wasser", "back": "c = 4186 J/(kg·K)"},
        {"front_en": "Rydberg constant", "front_de": "Rydberg-Konstante", "back": "R∞ = 1.097 × 10⁷ m⁻¹"},
    ]
    cards = []
    for c in constants:
        front = c.get(f"front_{lang}", c["front_en"])
        if lang == "de":
            cards.append({
                "front": f"Was ist der Wert von: {front}?",
                "back": c["back"],
                "hint": None,
                "category": "physics_constants",
            })
        else:
            cards.append({
                "front": f"What is the value of: {front}?",
                "back": c["back"],
                "hint": None,
                "category": "physics_constants",
            })
    return cards


def _build_physics_units(lang: str) -> list[dict]:
    """Generate flashcards for SI units."""
    units = [
        {"front_en": "Unit of force", "front_de": "Einheit der Kraft", "back": "Newton (N) = kg·m/s²"},
        {"front_en": "Unit of energy", "front_de": "Einheit der Energie", "back": "Joule (J) = kg·m²/s²"},
        {"front_en": "Unit of power", "front_de": "Einheit der Leistung", "back": "Watt (W) = J/s = kg·m²/s³"},
        {"front_en": "Unit of pressure", "front_de": "Einheit des Drucks", "back": "Pascal (Pa) = N/m² = kg/(m·s²)"},
        {"front_en": "Unit of electric charge", "front_de": "Einheit der Ladung", "back": "Coulomb (C) = A·s"},
        {"front_en": "Unit of voltage", "front_de": "Einheit der Spannung", "back": "Volt (V) = J/C = kg·m²/(A·s³)"},
        {"front_en": "Unit of resistance", "front_de": "Einheit des Widerstands", "back": "Ohm (Ω) = V/A"},
        {"front_en": "Unit of capacitance", "front_de": "Einheit der Kapazitaet", "back": "Farad (F) = C/V"},
        {"front_en": "Unit of magnetic flux density", "front_de": "Einheit der magnetischen Flussdichte", "back": "Tesla (T) = kg/(A·s²)"},
        {"front_en": "Unit of magnetic flux", "front_de": "Einheit des magnetischen Flusses", "back": "Weber (Wb) = V·s"},
        {"front_en": "Unit of inductance", "front_de": "Einheit der Induktivitaet", "back": "Henry (H) = Wb/A"},
        {"front_en": "Unit of frequency", "front_de": "Einheit der Frequenz", "back": "Hertz (Hz) = 1/s"},
        {"front_en": "Unit of electric current", "front_de": "Einheit des Stroms", "back": "Ampere (A) — SI base unit"},
        {"front_en": "Unit of temperature (SI)", "front_de": "Einheit der Temperatur (SI)", "back": "Kelvin (K) — SI base unit"},
        {"front_en": "Unit of luminous intensity", "front_de": "Einheit der Lichtstaerke", "back": "Candela (cd) — SI base unit"},
        {"front_en": "Unit of amount of substance", "front_de": "Einheit der Stoffmenge", "back": "Mole (mol) — SI base unit"},
        {"front_en": "Unit of angular velocity", "front_de": "Einheit der Winkelgeschwindigkeit", "back": "rad/s (radians per second)"},
        {"front_en": "Unit of momentum", "front_de": "Einheit des Impulses", "back": "kg·m/s (no special name)"},
    ]
    cards = []
    for u in units:
        front = u.get(f"front_{lang}", u["front_en"])
        if lang == "de":
            cards.append({
                "front": f"Was ist die SI-Einheit: {front}?",
                "back": u["back"],
                "hint": None,
                "category": "physics_units",
            })
        else:
            cards.append({
                "front": f"What is the SI unit: {front}?",
                "back": u["back"],
                "hint": None,
                "category": "physics_units",
            })
    return cards


_DECK_BUILDERS = {
    "physics_formulas": _build_physics_formulas,
    "physics_constants": _build_physics_constants,
    "physics_units": _build_physics_units,
    "element_symbols": _build_element_symbols,
    "functional_groups": _build_functional_groups,
    "polyatomic_ions": _build_polyatomic_ions,
    "acid_base": _build_acid_base,
    "organic_reactions": _build_organic_reactions,
    "solubility_rules": _build_solubility_rules,
    "electrochemistry": _build_electrochemistry,
}


def get_all_decks(lang: str = "en") -> list[dict]:
    """Return metadata for all available decks with card counts."""
    result = []
    for deck_id, meta in DECKS.items():
        cards = _DECK_BUILDERS[deck_id](lang)
        result.append({
            "id": deck_id,
            "name": meta.get(f"name_{lang}", meta["name_en"]),
            "description": meta.get(f"description_{lang}", meta["description_en"]),
            "card_count": len(cards),
        })
    return result


def get_deck(deck_id: str, lang: str = "en") -> list[dict] | None:
    """Returns list of {front, back, hint, category} cards for the deck."""
    builder = _DECK_BUILDERS.get(deck_id)
    if builder is None:
        return None
    return builder(lang)
