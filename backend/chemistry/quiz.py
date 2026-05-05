"""Quiz/Practice mode: generate random chemistry quiz questions."""

import random
import uuid
from data.elements import ELEMENTS
from data.reduction_potentials import HALF_REACTIONS


# --- Helpers ---

def _uid() -> str:
    return uuid.uuid4().hex[:8]


def _nearby_ints(correct: int, spread: int = 4, count: int = 3) -> list[int]:
    """Generate plausible wrong integer answers near the correct value."""
    pool = list(range(max(1, correct - spread), correct + spread + 1))
    pool = [v for v in pool if v != correct]
    random.shuffle(pool)
    return pool[:count]


def _nearby_floats(correct: float, spread: float = 0.5, count: int = 3) -> list[str]:
    """Generate plausible wrong float answers near the correct value."""
    results: list[str] = []
    attempts = 0
    while len(results) < count and attempts < 50:
        offset = random.uniform(-spread, spread)
        val = round(correct + offset, 2)
        s = str(val)
        if val != correct and s not in results and val > 0:
            results.append(s)
        attempts += 1
    while len(results) < count:
        results.append(str(round(correct + random.choice([-1, 1]) * random.uniform(0.1, spread), 2)))
    return results


def _shuffle_options(correct: str, wrong: list[str]) -> tuple[list[str], int]:
    """Combine correct + wrong answers, shuffle, return (options, correct_index)."""
    options = [correct] + wrong[:3]
    # Ensure exactly 4
    while len(options) < 4:
        options.append("N/A")
    random.shuffle(options)
    return options, options.index(correct)


# ----------- ELEMENT QUESTIONS -----------

# Only use elements with valid data (first 86 or so)
_GOOD_ELEMENTS = [e for e in ELEMENTS if e["atomic_number"] <= 86]
_NAMED_ELEMENTS = [e for e in _GOOD_ELEMENTS if e.get("electronegativity") is not None]


def _q_atomic_number() -> dict:
    """What element has atomic number X?"""
    el = random.choice(_GOOD_ELEMENTS)
    correct = el["name"]
    wrong = random.sample([e["name"] for e in _GOOD_ELEMENTS if e["name"] != correct], 3)
    options, ci = _shuffle_options(correct, wrong)
    return {
        "id": _uid(),
        "category": "element",
        "difficulty": "easy",
        "question_en": f"What element has atomic number {el['atomic_number']}?",
        "question_de": f"Welches Element hat die Ordnungszahl {el['atomic_number']}?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{el['name']} ({el['symbol']}) has atomic number {el['atomic_number']}.",
        "explanation_de": f"{el['name']} ({el['symbol']}) hat die Ordnungszahl {el['atomic_number']}.",
    }


def _q_symbol() -> dict:
    """What is the symbol of element X?"""
    el = random.choice(_GOOD_ELEMENTS)
    correct = el["symbol"]
    wrong = random.sample([e["symbol"] for e in _GOOD_ELEMENTS if e["symbol"] != correct], 3)
    options, ci = _shuffle_options(correct, wrong)
    return {
        "id": _uid(),
        "category": "element",
        "difficulty": "easy",
        "question_en": f"What is the chemical symbol for {el['name']}?",
        "question_de": f"Was ist das chemische Symbol fuer {el['name']}?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"The symbol for {el['name']} is {el['symbol']}.",
        "explanation_de": f"Das Symbol fuer {el['name']} ist {el['symbol']}.",
    }


def _q_electron_config() -> dict:
    """What is the electron configuration of X?"""
    candidates = [e for e in _GOOD_ELEMENTS if e["atomic_number"] <= 36]
    el = random.choice(candidates)
    correct = el["electron_configuration"]
    wrong = random.sample(
        [e["electron_configuration"] for e in candidates if e["electron_configuration"] != correct],
        3,
    )
    options, ci = _shuffle_options(correct, wrong)
    return {
        "id": _uid(),
        "category": "element",
        "difficulty": "medium",
        "question_en": f"What is the electron configuration of {el['name']}?",
        "question_de": f"Was ist die Elektronenkonfiguration von {el['name']}?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{el['name']} ({el['symbol']}) has electron configuration {correct}.",
        "explanation_de": f"{el['name']} ({el['symbol']}) hat die Elektronenkonfiguration {correct}.",
    }


def _q_electronegativity() -> dict:
    """Which element has electronegativity X?"""
    el = random.choice(_NAMED_ELEMENTS)
    correct = el["name"]
    wrong = random.sample([e["name"] for e in _NAMED_ELEMENTS if e["name"] != correct], 3)
    options, ci = _shuffle_options(correct, wrong)
    return {
        "id": _uid(),
        "category": "element",
        "difficulty": "hard",
        "question_en": f"Which element has an electronegativity of {el['electronegativity']} (Pauling scale)?",
        "question_de": f"Welches Element hat eine Elektronegativitaet von {el['electronegativity']} (Pauling-Skala)?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{el['name']} ({el['symbol']}) has electronegativity {el['electronegativity']}.",
        "explanation_de": f"{el['name']} ({el['symbol']}) hat die Elektronegativitaet {el['electronegativity']}.",
    }


def _q_block() -> dict:
    """What block is element X in?"""
    el = random.choice(_GOOD_ELEMENTS)
    correct = el["block"]
    wrong = [b for b in ["s", "p", "d", "f"] if b != correct]
    options, ci = _shuffle_options(correct, wrong)
    return {
        "id": _uid(),
        "category": "element",
        "difficulty": "medium",
        "question_en": f"What block of the periodic table is {el['name']} in?",
        "question_de": f"In welchem Block des Periodensystems befindet sich {el['name']}?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{el['name']} is in the {correct}-block (electron configuration: {el['electron_configuration']}).",
        "explanation_de": f"{el['name']} befindet sich im {correct}-Block (Elektronenkonfiguration: {el['electron_configuration']}).",
    }


def _q_category() -> dict:
    """What category is element X?"""
    categories = list(set(e["category"] for e in _GOOD_ELEMENTS))
    el = random.choice(_GOOD_ELEMENTS)
    correct = el["category"]
    wrong = [c for c in categories if c != correct]
    random.shuffle(wrong)
    options, ci = _shuffle_options(correct, wrong[:3])
    return {
        "id": _uid(),
        "category": "element",
        "difficulty": "medium",
        "question_en": f"What category does {el['name']} ({el['symbol']}) belong to?",
        "question_de": f"Zu welcher Kategorie gehoert {el['name']} ({el['symbol']})?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{el['name']} is classified as a {correct}.",
        "explanation_de": f"{el['name']} wird als {correct} klassifiziert.",
    }


def _q_period() -> dict:
    """What period is element X in?"""
    el = random.choice(_GOOD_ELEMENTS)
    correct = str(el["period"])
    wrong = [str(p) for p in range(1, 8) if str(p) != correct]
    random.shuffle(wrong)
    options, ci = _shuffle_options(correct, wrong[:3])
    return {
        "id": _uid(),
        "category": "element",
        "difficulty": "easy",
        "question_en": f"In which period of the periodic table is {el['name']} ({el['symbol']})?",
        "question_de": f"In welcher Periode des Periodensystems ist {el['name']} ({el['symbol']})?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{el['name']} is in period {correct}.",
        "explanation_de": f"{el['name']} befindet sich in Periode {correct}.",
    }


# ----------- MOLECULE QUESTIONS -----------

_MOLECULE_DATA = [
    {"smiles": "CCO", "name_en": "Ethanol", "name_de": "Ethanol", "chiral_centers": 0, "aromatic": False, "hbd": 1, "hba": 1, "fg_en": ["Hydroxyl"], "fg_de": ["Hydroxyl"]},
    {"smiles": "CC(=O)O", "name_en": "Acetic acid", "name_de": "Essigsaeure", "chiral_centers": 0, "aromatic": False, "hbd": 1, "hba": 2, "fg_en": ["Carboxyl"], "fg_de": ["Carboxyl"]},
    {"smiles": "c1ccccc1", "name_en": "Benzene", "name_de": "Benzol", "chiral_centers": 0, "aromatic": True, "hbd": 0, "hba": 0, "fg_en": ["Aromatic Ring"], "fg_de": ["Aromatischer Ring"]},
    {"smiles": "CC(=O)C", "name_en": "Acetone", "name_de": "Aceton", "chiral_centers": 0, "aromatic": False, "hbd": 0, "hba": 1, "fg_en": ["Ketone"], "fg_de": ["Keton"]},
    {"smiles": "CC=O", "name_en": "Acetaldehyde", "name_de": "Acetaldehyd", "chiral_centers": 0, "aromatic": False, "hbd": 0, "hba": 1, "fg_en": ["Aldehyde"], "fg_de": ["Aldehyd"]},
    {"smiles": "CCN", "name_en": "Ethylamine", "name_de": "Ethylamin", "chiral_centers": 0, "aromatic": False, "hbd": 1, "hba": 1, "fg_en": ["Amine"], "fg_de": ["Amin"]},
    {"smiles": "CC(O)CC", "name_en": "2-Butanol", "name_de": "2-Butanol", "chiral_centers": 1, "aromatic": False, "hbd": 1, "hba": 1, "fg_en": ["Hydroxyl"], "fg_de": ["Hydroxyl"]},
    {"smiles": "OC(=O)c1ccccc1", "name_en": "Benzoic acid", "name_de": "Benzoesaeure", "chiral_centers": 0, "aromatic": True, "hbd": 1, "hba": 2, "fg_en": ["Carboxyl", "Aromatic Ring"], "fg_de": ["Carboxyl", "Aromatischer Ring"]},
    {"smiles": "C(=O)N", "name_en": "Formamide", "name_de": "Formamid", "chiral_centers": 0, "aromatic": False, "hbd": 1, "hba": 1, "fg_en": ["Amide"], "fg_de": ["Amid"]},
    {"smiles": "CCOC(=O)C", "name_en": "Ethyl acetate", "name_de": "Ethylacetat", "chiral_centers": 0, "aromatic": False, "hbd": 0, "hba": 2, "fg_en": ["Ester"], "fg_de": ["Ester"]},
    {"smiles": "CCOCC", "name_en": "Diethyl ether", "name_de": "Diethylether", "chiral_centers": 0, "aromatic": False, "hbd": 0, "hba": 1, "fg_en": ["Ether"], "fg_de": ["Ether"]},
    {"smiles": "C#N", "name_en": "Hydrogen cyanide", "name_de": "Blausaeure", "chiral_centers": 0, "aromatic": False, "hbd": 0, "hba": 1, "fg_en": ["Nitrile"], "fg_de": ["Nitril"]},
    {"smiles": "C[C@@H](O)CC", "name_en": "(R)-2-Butanol", "name_de": "(R)-2-Butanol", "chiral_centers": 1, "aromatic": False, "hbd": 1, "hba": 1, "fg_en": ["Hydroxyl"], "fg_de": ["Hydroxyl"]},
    {"smiles": "OC[C@H]1OC(O)[C@@H](O)[C@@H](O)[C@@H]1O", "name_en": "Glucose", "name_de": "Glucose", "chiral_centers": 4, "aromatic": False, "hbd": 5, "hba": 6, "fg_en": ["Hydroxyl"], "fg_de": ["Hydroxyl"]},
    {"smiles": "CC(=O)Oc1ccccc1C(=O)O", "name_en": "Aspirin", "name_de": "Aspirin", "chiral_centers": 0, "aromatic": True, "hbd": 1, "hba": 4, "fg_en": ["Ester", "Carboxyl", "Aromatic Ring"], "fg_de": ["Ester", "Carboxyl", "Aromatischer Ring"]},
]


def _q_chiral_centers() -> dict:
    mol = random.choice(_MOLECULE_DATA)
    correct = str(mol["chiral_centers"])
    wrong = [str(v) for v in [0, 1, 2, 3, 4] if str(v) != correct]
    random.shuffle(wrong)
    options, ci = _shuffle_options(correct, wrong[:3])
    return {
        "id": _uid(),
        "category": "molecule",
        "difficulty": "medium",
        "question_en": f"How many chiral centers does {mol['name_en']} ({mol['smiles']}) have?",
        "question_de": f"Wie viele chirale Zentren hat {mol['name_de']} ({mol['smiles']})?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{mol['name_en']} has {mol['chiral_centers']} chiral center(s).",
        "explanation_de": f"{mol['name_de']} hat {mol['chiral_centers']} chirale(s) Zentrum/Zentren.",
    }


def _q_aromatic() -> dict:
    mol = random.choice(_MOLECULE_DATA)
    correct = "Yes" if mol["aromatic"] else "No"
    options = ["Yes", "No", "Only partially", "Cannot be determined"]
    random.shuffle(options)
    ci = options.index(correct)
    return {
        "id": _uid(),
        "category": "molecule",
        "difficulty": "easy",
        "question_en": f"Is {mol['name_en']} ({mol['smiles']}) aromatic?",
        "question_de": f"Ist {mol['name_de']} ({mol['smiles']}) aromatisch?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{mol['name_en']} is {'aromatic' if mol['aromatic'] else 'not aromatic'}.",
        "explanation_de": f"{mol['name_de']} ist {'aromatisch' if mol['aromatic'] else 'nicht aromatisch'}.",
    }


def _q_hbond_donors() -> dict:
    mol = random.choice(_MOLECULE_DATA)
    correct = str(mol["hbd"])
    wrong = [str(v) for v in range(0, 6) if str(v) != correct]
    random.shuffle(wrong)
    options, ci = _shuffle_options(correct, wrong[:3])
    return {
        "id": _uid(),
        "category": "molecule",
        "difficulty": "medium",
        "question_en": f"How many hydrogen bond donors does {mol['name_en']} ({mol['smiles']}) have?",
        "question_de": f"Wie viele Wasserstoffbrueckendonoren hat {mol['name_de']} ({mol['smiles']})?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{mol['name_en']} has {mol['hbd']} H-bond donor(s).",
        "explanation_de": f"{mol['name_de']} hat {mol['hbd']} H-Brueckendonor(en).",
    }


def _q_functional_groups() -> dict:
    mols_with_fg = [m for m in _MOLECULE_DATA if m["fg_en"]]
    mol = random.choice(mols_with_fg)
    correct = ", ".join(mol["fg_en"])
    all_fgs = ["Hydroxyl", "Carboxyl", "Amine", "Amide", "Ester", "Ether", "Aldehyde", "Ketone", "Nitrile", "Aromatic Ring"]
    wrong_options: list[str] = []
    attempts = 0
    while len(wrong_options) < 3 and attempts < 50:
        n = random.randint(1, min(3, len(all_fgs)))
        combo = ", ".join(random.sample(all_fgs, n))
        if combo != correct and combo not in wrong_options:
            wrong_options.append(combo)
        attempts += 1
    options, ci = _shuffle_options(correct, wrong_options)
    return {
        "id": _uid(),
        "category": "molecule",
        "difficulty": "hard",
        "question_en": f"What functional groups are present in {mol['name_en']} ({mol['smiles']})?",
        "question_de": f"Welche funktionellen Gruppen sind in {mol['name_de']} ({mol['smiles']}) vorhanden?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{mol['name_en']} contains: {correct}.",
        "explanation_de": f"{mol['name_de']} enthaelt: {', '.join(mol['fg_de'])}.",
    }


# ----------- REACTION QUESTIONS -----------

_REACTION_QS = [
    {
        "question_en": "What type of reaction is: 2Mg + O2 -> 2MgO?",
        "question_de": "Welcher Reaktionstyp ist: 2Mg + O2 -> 2MgO?",
        "correct": "Synthesis (Combination)",
        "wrong": ["Decomposition", "Single Replacement", "Double Replacement"],
        "explanation_en": "Two elements combine to form a compound — this is a synthesis reaction.",
        "explanation_de": "Zwei Elemente verbinden sich zu einer Verbindung — dies ist eine Synthesereaktion.",
        "difficulty": "easy",
    },
    {
        "question_en": "What type of reaction is: 2H2O -> 2H2 + O2?",
        "question_de": "Welcher Reaktionstyp ist: 2H2O -> 2H2 + O2?",
        "correct": "Decomposition",
        "wrong": ["Synthesis", "Combustion", "Single Replacement"],
        "explanation_en": "A single compound breaks down into simpler substances — decomposition.",
        "explanation_de": "Eine Verbindung zerfaellt in einfachere Stoffe — Zersetzung.",
        "difficulty": "easy",
    },
    {
        "question_en": "What type of reaction is: Zn + CuSO4 -> ZnSO4 + Cu?",
        "question_de": "Welcher Reaktionstyp ist: Zn + CuSO4 -> ZnSO4 + Cu?",
        "correct": "Single Replacement",
        "wrong": ["Double Replacement", "Synthesis", "Decomposition"],
        "explanation_en": "An element replaces another in a compound — single replacement.",
        "explanation_de": "Ein Element ersetzt ein anderes in einer Verbindung — einfache Substitution.",
        "difficulty": "medium",
    },
    {
        "question_en": "What gas is produced when CaCO3 reacts with HCl?",
        "question_de": "Welches Gas entsteht, wenn CaCO3 mit HCl reagiert?",
        "correct": "CO2",
        "wrong": ["O2", "H2", "Cl2"],
        "explanation_en": "CaCO3 + 2HCl -> CaCl2 + H2O + CO2. Carbon dioxide is released.",
        "explanation_de": "CaCO3 + 2HCl -> CaCl2 + H2O + CO2. Kohlenstoffdioxid wird freigesetzt.",
        "difficulty": "medium",
    },
    {
        "question_en": "What are the correct coefficients to balance: _H2 + _O2 -> _H2O?",
        "question_de": "Was sind die richtigen Koeffizienten: _H2 + _O2 -> _H2O?",
        "correct": "2, 1, 2",
        "wrong": ["1, 1, 1", "2, 2, 2", "1, 2, 2"],
        "explanation_en": "2H2 + O2 -> 2H2O (4 H and 2 O on each side).",
        "explanation_de": "2H2 + O2 -> 2H2O (4 H und 2 O auf jeder Seite).",
        "difficulty": "easy",
    },
    {
        "question_en": "What are the correct coefficients to balance: _Fe + _O2 -> _Fe2O3?",
        "question_de": "Was sind die richtigen Koeffizienten: _Fe + _O2 -> _Fe2O3?",
        "correct": "4, 3, 2",
        "wrong": ["2, 3, 1", "2, 1, 1", "3, 2, 1"],
        "explanation_en": "4Fe + 3O2 -> 2Fe2O3.",
        "explanation_de": "4Fe + 3O2 -> 2Fe2O3.",
        "difficulty": "hard",
    },
    {
        "question_en": "What gas is produced when Zn reacts with HCl?",
        "question_de": "Welches Gas entsteht, wenn Zn mit HCl reagiert?",
        "correct": "H2",
        "wrong": ["Cl2", "O2", "ZnCl2"],
        "explanation_en": "Zn + 2HCl -> ZnCl2 + H2. Hydrogen gas is released.",
        "explanation_de": "Zn + 2HCl -> ZnCl2 + H2. Wasserstoff wird freigesetzt.",
        "difficulty": "easy",
    },
    {
        "question_en": "What type of reaction is: CH4 + 2O2 -> CO2 + 2H2O?",
        "question_de": "Welcher Reaktionstyp ist: CH4 + 2O2 -> CO2 + 2H2O?",
        "correct": "Combustion",
        "wrong": ["Synthesis", "Decomposition", "Single Replacement"],
        "explanation_en": "A hydrocarbon reacts with oxygen producing CO2 and H2O — combustion.",
        "explanation_de": "Ein Kohlenwasserstoff reagiert mit Sauerstoff zu CO2 und H2O — Verbrennung.",
        "difficulty": "easy",
    },
    {
        "question_en": "What type of reaction is: NaOH + HCl -> NaCl + H2O?",
        "question_de": "Welcher Reaktionstyp ist: NaOH + HCl -> NaCl + H2O?",
        "correct": "Neutralization (Double Replacement)",
        "wrong": ["Single Replacement", "Decomposition", "Combustion"],
        "explanation_en": "An acid reacts with a base to form salt and water — neutralization.",
        "explanation_de": "Eine Saeure reagiert mit einer Base zu Salz und Wasser — Neutralisation.",
        "difficulty": "medium",
    },
    {
        "question_en": "What are the products of NaOH + H2SO4?",
        "question_de": "Was sind die Produkte von NaOH + H2SO4?",
        "correct": "Na2SO4 + H2O",
        "wrong": ["NaSO4 + H2O", "Na2S + H2O2", "NaH + SO3"],
        "explanation_en": "2NaOH + H2SO4 -> Na2SO4 + 2H2O — an acid-base neutralization.",
        "explanation_de": "2NaOH + H2SO4 -> Na2SO4 + 2H2O — eine Saeure-Base-Neutralisation.",
        "difficulty": "medium",
    },
]


def _q_reaction() -> dict:
    q = random.choice(_REACTION_QS)
    options, ci = _shuffle_options(q["correct"], q["wrong"])
    return {
        "id": _uid(),
        "category": "reaction",
        "difficulty": q["difficulty"],
        "question_en": q["question_en"],
        "question_de": q["question_de"],
        "options": options,
        "correct_index": ci,
        "explanation_en": q["explanation_en"],
        "explanation_de": q["explanation_de"],
    }


# ----------- ELECTROCHEMISTRY QUESTIONS -----------

# Build metal pairs for reactivity questions
_METALS = [hr for hr in HALF_REACTIONS if hr["category"] in ("metal", "alkali", "alkaline_earth")]


def _q_more_reactive() -> dict:
    pair = random.sample(_METALS, 2)
    # More reactive = lower (more negative) E°
    if pair[0]["e0"] < pair[1]["e0"]:
        more_reactive = pair[0]
        less_reactive = pair[1]
    else:
        more_reactive = pair[1]
        less_reactive = pair[0]
    correct = more_reactive["species"]
    # Pick 3 wrong from other metals
    others = [m["species"] for m in _METALS if m["species"] not in (pair[0]["species"], pair[1]["species"])]
    random.shuffle(others)
    wrong = [less_reactive["species"]] + others[:2]
    options, ci = _shuffle_options(correct, wrong)
    return {
        "id": _uid(),
        "category": "electrochemistry",
        "difficulty": "medium",
        "question_en": f"Which is more reactive (stronger reducing agent): {pair[0]['species']} or {pair[1]['species']}?",
        "question_de": f"Welches ist reaktiver (staerkeres Reduktionsmittel): {pair[0]['species']} oder {pair[1]['species']}?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"{more_reactive['species']} (E° = {more_reactive['e0']} V) is more reactive than {less_reactive['species']} (E° = {less_reactive['e0']} V). Lower E° means stronger reducing agent.",
        "explanation_de": f"{more_reactive['species']} (E° = {more_reactive['e0']} V) ist reaktiver als {less_reactive['species']} (E° = {less_reactive['e0']} V). Niedrigeres E° bedeutet staerkeres Reduktionsmittel.",
    }


def _q_cell_potential() -> dict:
    pair = random.sample(_METALS, 2)
    # Anode = lower E°, Cathode = higher E°
    if pair[0]["e0"] < pair[1]["e0"]:
        anode, cathode = pair[0], pair[1]
    else:
        anode, cathode = pair[1], pair[0]
    e_cell = round(cathode["e0"] - anode["e0"], 2)
    correct = f"{e_cell} V"
    wrong_vals = _nearby_floats(e_cell, spread=0.6, count=3)
    wrong = [f"{v} V" for v in wrong_vals]
    options, ci = _shuffle_options(correct, wrong)
    return {
        "id": _uid(),
        "category": "electrochemistry",
        "difficulty": "hard",
        "question_en": f"What is E° for the galvanic cell with {anode['species']} anode and {cathode['species']} cathode?",
        "question_de": f"Was ist E° fuer die galvanische Zelle mit {anode['species']}-Anode und {cathode['species']}-Kathode?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"E°cell = E°cathode - E°anode = {cathode['e0']} - ({anode['e0']}) = {e_cell} V.",
        "explanation_de": f"E°Zelle = E°Kathode - E°Anode = {cathode['e0']} - ({anode['e0']}) = {e_cell} V.",
    }


def _q_spontaneous() -> dict:
    pair = random.sample(_METALS, 2)
    if pair[0]["e0"] < pair[1]["e0"]:
        anode, cathode = pair[0], pair[1]
    else:
        anode, cathode = pair[1], pair[0]
    e_cell = round(cathode["e0"] - anode["e0"], 2)
    spontaneous = e_cell > 0
    correct = "Yes, spontaneous" if spontaneous else "No, not spontaneous"
    options = ["Yes, spontaneous", "No, not spontaneous", "Only at high temperature", "Cannot be determined"]
    random.shuffle(options)
    ci = options.index(correct)
    return {
        "id": _uid(),
        "category": "electrochemistry",
        "difficulty": "medium",
        "question_en": f"Is a cell with {anode['species']} anode and {cathode['species']} cathode spontaneous under standard conditions?",
        "question_de": f"Ist eine Zelle mit {anode['species']}-Anode und {cathode['species']}-Kathode unter Standardbedingungen spontan?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"E°cell = {e_cell} V. {'Positive E° means spontaneous.' if spontaneous else 'Negative E° means not spontaneous.'}",
        "explanation_de": f"E°Zelle = {e_cell} V. {'Positives E° bedeutet spontan.' if spontaneous else 'Negatives E° bedeutet nicht spontan.'}",
    }


def _q_reduction_potential() -> dict:
    """What is the standard reduction potential of X?"""
    hr = random.choice(_METALS)
    correct = f"{hr['e0']} V"
    wrong_vals = _nearby_floats(hr["e0"], spread=0.5, count=3)
    wrong = [f"{v} V" for v in wrong_vals]
    options, ci = _shuffle_options(correct, wrong)
    return {
        "id": _uid(),
        "category": "electrochemistry",
        "difficulty": "hard",
        "question_en": f"What is the standard reduction potential (E°) of {hr['species']}?",
        "question_de": f"Was ist das Standardreduktionspotential (E°) von {hr['species']}?",
        "options": options,
        "correct_index": ci,
        "explanation_en": f"The standard reduction potential of {hr['species']} is {hr['e0']} V. ({hr['half_reaction']})",
        "explanation_de": f"Das Standardreduktionspotential von {hr['species']} ist {hr['e0']} V. ({hr['half_reaction']})",
    }


# ----------- GENERATOR REGISTRY -----------

_GENERATORS = {
    "element": [_q_atomic_number, _q_symbol, _q_electron_config, _q_electronegativity, _q_block, _q_category, _q_period],
    "molecule": [_q_chiral_centers, _q_aromatic, _q_hbond_donors, _q_functional_groups],
    "reaction": [_q_reaction],
    "electrochemistry": [_q_more_reactive, _q_cell_potential, _q_spontaneous, _q_reduction_potential],
}

_DIFFICULTY_ORDER = {"easy": 0, "medium": 1, "hard": 2}


def generate_quiz(category: str = "random", difficulty: str = "medium", count: int = 5) -> list[dict]:
    """
    Generate quiz questions.

    Args:
        category: "element", "molecule", "reaction", "electrochemistry", or "random"
        difficulty: "easy", "medium", "hard" (filters questions to this difficulty or below)
        count: number of questions to generate

    Returns:
        List of question dicts with id, category, difficulty, question_en/de,
        options, correct_index, explanation_en/de.
    """
    if count < 1:
        count = 1
    if count > 50:
        count = 50

    if category == "random" or category not in _GENERATORS:
        generators = []
        for gens in _GENERATORS.values():
            generators.extend(gens)
    else:
        generators = _GENERATORS[category]

    diff_level = _DIFFICULTY_ORDER.get(difficulty, 1)

    questions: list[dict] = []
    attempts = 0
    max_attempts = count * 10

    while len(questions) < count and attempts < max_attempts:
        gen = random.choice(generators)
        q = gen()
        q_level = _DIFFICULTY_ORDER.get(q["difficulty"], 1)
        if q_level <= diff_level or difficulty == "hard":
            questions.append(q)
        attempts += 1

    # If we couldn't generate enough with difficulty filter, fill with any
    while len(questions) < count:
        gen = random.choice(generators)
        questions.append(gen())

    return questions[:count]
