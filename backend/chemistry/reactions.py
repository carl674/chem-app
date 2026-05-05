import re
from collections import defaultdict
from fractions import Fraction

from rdkit import Chem


def _parse_formula(formula: str) -> dict:
    """Parse a chemical formula into element counts."""
    # Handle parentheses
    stack = [defaultdict(int)]
    i = 0
    while i < len(formula):
        if formula[i] == '(':
            stack.append(defaultdict(int))
            i += 1
        elif formula[i] == ')':
            i += 1
            num = ''
            while i < len(formula) and formula[i].isdigit():
                num += formula[i]
                i += 1
            multiplier = int(num) if num else 1
            top = stack.pop()
            for elem, count in top.items():
                stack[-1][elem] += count * multiplier
        elif formula[i].isupper():
            elem = formula[i]
            i += 1
            while i < len(formula) and formula[i].islower():
                elem += formula[i]
                i += 1
            num = ''
            while i < len(formula) and formula[i].isdigit():
                num += formula[i]
                i += 1
            stack[-1][elem] += int(num) if num else 1
        else:
            i += 1
    return dict(stack[0])


def balance_equation(reactants: list, products: list) -> dict:
    """Balance a chemical equation using matrix method."""
    all_formulas = reactants + products
    parsed = [_parse_formula(f) for f in all_formulas]

    # Get all unique elements
    elements = set()
    for p in parsed:
        elements.update(p.keys())
    elements = sorted(elements)

    if not elements:
        return {"error": "No valid elements found", "balanced": False}

    n_compounds = len(all_formulas)
    n_elements = len(elements)

    # Build matrix: each row is an element, each column is a compound
    # Reactants are positive, products are negative
    matrix = []
    for elem in elements:
        row = []
        for j, p in enumerate(parsed):
            val = p.get(elem, 0)
            if j >= len(reactants):
                val = -val
            row.append(val)
        matrix.append(row)

    # Gaussian elimination with fractions for exact arithmetic
    mat = [[Fraction(x) for x in row] for row in matrix]
    rows = len(mat)
    cols = len(mat[0]) if mat else 0

    pivot_row = 0
    for col in range(cols):
        # Find pivot
        found = -1
        for row in range(pivot_row, rows):
            if mat[row][col] != 0:
                found = row
                break
        if found == -1:
            continue
        mat[pivot_row], mat[found] = mat[found], mat[pivot_row]

        # Eliminate
        pivot_val = mat[pivot_row][col]
        for row in range(rows):
            if row != pivot_row and mat[row][col] != 0:
                factor = mat[row][col] / pivot_val
                for c in range(cols):
                    mat[row][c] -= factor * mat[pivot_row][c]
        pivot_row += 1

    # Back-substitute: set free variables to 1
    coefficients = [Fraction(0)] * cols
    # Find pivot columns
    pivot_cols = []
    pr = 0
    for col in range(cols):
        if pr < rows and mat[pr][col] != 0:
            pivot_cols.append(col)
            pr += 1

    free_cols = [c for c in range(cols) if c not in pivot_cols]
    if not free_cols:
        free_cols = [cols - 1]

    for fc in free_cols:
        coefficients[fc] = Fraction(1)

    # Solve for pivot variables
    for i in range(len(pivot_cols) - 1, -1, -1):
        pc = pivot_cols[i]
        s = Fraction(0)
        for c in range(cols):
            if c != pc:
                s += mat[i][c] * coefficients[c]
        if mat[i][pc] != 0:
            coefficients[pc] = -s / mat[i][pc]

    # Make all positive integers
    coefficients = [abs(c) for c in coefficients]

    # Find LCM of denominators
    from math import gcd
    denoms = [c.denominator for c in coefficients if c != 0]
    if not denoms:
        return {"error": "Could not balance equation", "balanced": False}

    lcm = denoms[0]
    for d in denoms[1:]:
        lcm = lcm * d // gcd(lcm, d)

    int_coeffs = [int(c * lcm) for c in coefficients]

    # Reduce by GCD
    overall_gcd = int_coeffs[0]
    for c in int_coeffs[1:]:
        if c > 0:
            overall_gcd = gcd(overall_gcd, c)
    if overall_gcd > 0:
        int_coeffs = [c // overall_gcd for c in int_coeffs]

    # Verify balance
    verification = defaultdict(int)
    for j, p in enumerate(parsed):
        sign = 1 if j < len(reactants) else -1
        for elem, count in p.items():
            verification[elem] += sign * int_coeffs[j] * count

    balanced = all(v == 0 for v in verification.values())

    reactant_coeffs = int_coeffs[:len(reactants)]
    product_coeffs = int_coeffs[len(reactants):]

    # Build equation string
    def format_side(formulas, coeffs):
        parts = []
        for f, c in zip(formulas, coeffs):
            if c == 1:
                parts.append(f)
            else:
                parts.append(f"{c}{f}")
        return " + ".join(parts)

    equation = (
        format_side(reactants, reactant_coeffs)
        + " -> "
        + format_side(products, product_coeffs)
    )

    return {
        "balanced": balanced,
        "reactant_coefficients": dict(zip(reactants, reactant_coeffs)),
        "product_coefficients": dict(zip(products, product_coeffs)),
        "equation": equation,
    }


def predict_reaction_type(reactant_smiles: list, reagent_smiles: list = None):
    """Classify reaction type based on reactant/product analysis."""
    mols = []
    for smi in reactant_smiles:
        mol = Chem.MolFromSmiles(smi)
        if mol is None:
            return {"error": f"Invalid SMILES: {smi}"}
        mols.append(mol)

    if not mols:
        return {"error": "No valid reactants"}

    reagents = []
    if reagent_smiles:
        for smi in reagent_smiles:
            mol = Chem.MolFromSmiles(smi)
            if mol:
                reagents.append(mol)

    # Analyze reactants for clues
    predictions = []

    # Check for acid-base indicators
    acid_patterns = [Chem.MolFromSmarts("[OH]"), Chem.MolFromSmarts("[#1][O,N,S]")]
    base_patterns = [Chem.MolFromSmarts("[NH2]"), Chem.MolFromSmarts("[O-]"), Chem.MolFromSmarts("[N;H2,H1;!$(NC=O)]")]

    has_acid = any(m.HasSubstructMatch(p) for m in mols for p in acid_patterns if p)
    has_base = any(m.HasSubstructMatch(p) for m in mols for p in base_patterns if p)

    if has_acid and has_base:
        predictions.append({"type": "acid-base", "confidence": "high", "description": "Proton transfer between acid and base"})

    # Check for oxidation/reduction reagents
    oxidants = ["[O]", "[Mn]", "[Cr]"]
    reductants = ["[Na][B]", "[Li][Al]", "[H][H]"]

    for smi in (reagent_smiles or []):
        if any(x in smi.upper() for x in ["KMNO4", "CRO3", "K2CR2O7"]):
            predictions.append({"type": "oxidation", "confidence": "medium", "description": "Oxidation by common oxidizing agent"})
        if any(x in smi.upper() for x in ["NABH4", "LIALH4"]):
            predictions.append({"type": "reduction", "confidence": "medium", "description": "Reduction by common reducing agent"})

    # Check for substitution (has leaving group + nucleophile)
    leaving_groups = Chem.MolFromSmarts("[C][F,Cl,Br,I]")
    nucleophiles = Chem.MolFromSmarts("[O-,S-,N;H2,H1]")

    has_leaving = any(m.HasSubstructMatch(leaving_groups) for m in mols if leaving_groups)
    has_nucleophile = any(m.HasSubstructMatch(nucleophiles) for m in mols if nucleophiles)

    if has_leaving and has_nucleophile:
        predictions.append({"type": "nucleophilic substitution", "confidence": "medium", "description": "Nucleophilic substitution (SN1 or SN2)"})
    elif has_leaving and has_base:
        predictions.append({"type": "elimination", "confidence": "medium", "description": "Elimination reaction (E1 or E2)"})

    # Check for addition (has unsaturation)
    alkene = Chem.MolFromSmarts("[C]=[C]")
    alkyne = Chem.MolFromSmarts("[C]#[C]")
    has_unsat = any(m.HasSubstructMatch(alkene) or m.HasSubstructMatch(alkyne) for m in mols)

    if has_unsat and len(mols) > 1:
        predictions.append({"type": "addition", "confidence": "medium", "description": "Addition across multiple bond"})

    if not predictions:
        predictions.append({"type": "unknown", "confidence": "low", "description": "Could not determine reaction type from given reactants"})

    return {"predictions": predictions}
