"""Stoichiometry calculator: molar mass and theoretical yield calculations."""

from collections import defaultdict
from chemistry.reactions import _parse_formula

# Build element mass lookup from data/elements.py
_ELEMENT_MASSES: dict[str, float] = {}


def _get_element_masses() -> dict[str, float]:
    """Lazy-load element masses from data.elements."""
    if not _ELEMENT_MASSES:
        from data.elements import ELEMENTS
        for el in ELEMENTS:
            _ELEMENT_MASSES[el["symbol"]] = el["atomic_mass"]
    return _ELEMENT_MASSES


def calculate_molar_mass(formula: str) -> dict:
    """
    Parse a chemical formula and return molar mass + element composition.

    Returns:
        {"formula": str, "molar_mass": float,
         "composition": {"H": 2, "O": 1, ...},
         "mass_contributions": {"H": 2.016, "O": 15.999, ...}}
    """
    masses = _get_element_masses()
    composition = _parse_formula(formula)

    if not composition:
        return {"error": f"Could not parse formula: {formula}"}

    mass_contributions: dict[str, float] = {}
    total_mass = 0.0

    for element, count in composition.items():
        if element not in masses:
            return {"error": f"Unknown element: {element}"}
        contrib = masses[element] * count
        mass_contributions[element] = round(contrib, 4)
        total_mass += contrib

    return {
        "formula": formula,
        "molar_mass": round(total_mass, 4),
        "composition": composition,
        "mass_contributions": mass_contributions,
    }


def _parse_equation(equation_str: str) -> tuple[list[tuple[int, str]], list[tuple[int, str]]]:
    """
    Parse an equation string like '2H2 + O2 -> 2H2O' into
    lists of (coefficient, formula) tuples for reactants and products.
    """
    # Split on -> or =
    sides = equation_str.replace("=", "->").split("->")
    if len(sides) != 2:
        raise ValueError("Equation must have exactly one '->' or '='")

    def parse_side(side: str) -> list[tuple[int, str]]:
        terms = [t.strip() for t in side.split("+")]
        result = []
        for term in terms:
            if not term:
                continue
            # Extract leading coefficient
            coeff = ""
            i = 0
            while i < len(term) and (term[i].isdigit() or term[i] == '.'):
                coeff += term[i]
                i += 1
            formula = term[i:].strip()
            if not formula:
                continue
            c = int(coeff) if coeff else 1
            result.append((c, formula))
        return result

    reactants = parse_side(sides[0])
    products = parse_side(sides[1])
    return reactants, products


def calculate_stoichiometry(equation_str: str, known_formula: str, known_amount_g: float) -> dict:
    """
    Given a balanced equation, a known substance and its mass in grams,
    calculate theoretical yields for all substances.

    equation_str: e.g. "2H2 + O2 -> 2H2O"
    known_formula: e.g. "H2"
    known_amount_g: e.g. 4.0

    Returns dict with results for each substance.
    """
    try:
        reactants, products = _parse_equation(equation_str)
    except ValueError as e:
        return {"error": str(e)}

    all_substances = reactants + products
    formulas = [f for _, f in all_substances]
    coefficients = [c for c, _ in all_substances]

    # Calculate molar masses
    molar_masses: dict[str, float] = {}
    for formula in formulas:
        mm = calculate_molar_mass(formula)
        if "error" in mm:
            return {"error": f"Error parsing {formula}: {mm['error']}"}
        molar_masses[formula] = mm["molar_mass"]

    if known_formula not in molar_masses:
        return {"error": f"Known substance '{known_formula}' not found in equation"}

    # Find the coefficient of the known substance
    known_coeff = None
    for c, f in all_substances:
        if f == known_formula:
            known_coeff = c
            break

    if known_coeff is None:
        return {"error": f"Known substance '{known_formula}' not found in equation"}

    known_mm = molar_masses[known_formula]
    known_moles = known_amount_g / known_mm

    # Calculate for each substance
    results = []
    for c, f in all_substances:
        moles = known_moles * (c / known_coeff)
        mass_g = moles * molar_masses[f]
        is_reactant = any(rf == f for _, rf in reactants)
        results.append({
            "formula": f,
            "coefficient": c,
            "molar_mass": round(molar_masses[f], 4),
            "moles": round(moles, 6),
            "mass_g": round(mass_g, 4),
            "role": "reactant" if is_reactant else "product",
        })

    return {
        "equation": equation_str,
        "known_substance": known_formula,
        "known_mass_g": known_amount_g,
        "known_moles": round(known_moles, 6),
        "substances": results,
    }
