"""Electronegativity analysis and pKa/pH estimation for molecules."""

from rdkit import Chem
from rdkit.Chem import rdchem

# Pauling electronegativity values
EN_PAULING = {
    "H": 2.20, "He": 0.0,
    "Li": 0.98, "Be": 1.57, "B": 2.04, "C": 2.55, "N": 3.04, "O": 3.44, "F": 3.98, "Ne": 0.0,
    "Na": 0.93, "Mg": 1.31, "Al": 1.61, "Si": 1.90, "P": 2.19, "S": 2.58, "Cl": 3.16, "Ar": 0.0,
    "K": 0.82, "Ca": 1.00, "Sc": 1.36, "Ti": 1.54, "V": 1.63, "Cr": 1.66, "Mn": 1.55,
    "Fe": 1.83, "Co": 1.88, "Ni": 1.91, "Cu": 1.90, "Zn": 1.65,
    "Ga": 1.81, "Ge": 2.01, "As": 2.18, "Se": 2.55, "Br": 2.96, "Kr": 3.00,
    "Rb": 0.82, "Sr": 0.95, "I": 2.66, "Xe": 2.60,
}

# pKa values for common functional groups (approximate)
PKA_GROUPS = [
    {"name": "sulfonic_acid", "smarts": "[SX4](=O)(=O)[OH]", "pka": -1.0,
     "en": "Sulfonic acid (-SO3H)", "de": "Sulfonsaeure (-SO3H)", "type": "acid"},
    {"name": "carboxylic_acid", "smarts": "[CX3](=O)[OX2H1]", "pka": 4.5,
     "en": "Carboxylic acid (-COOH)", "de": "Carbonsaeure (-COOH)", "type": "acid"},
    {"name": "phosphoric_acid", "smarts": "[PX4](=O)([OH])([OH])[OH]", "pka": 2.1,
     "en": "Phosphoric acid (-PO(OH)3)", "de": "Phosphorsaeure (-PO(OH)3)", "type": "acid"},
    {"name": "phenol", "smarts": "c[OX2H]", "pka": 10.0,
     "en": "Phenol (Ar-OH)", "de": "Phenol (Ar-OH)", "type": "acid"},
    {"name": "thiol", "smarts": "[#6][SX2H]", "pka": 8.5,
     "en": "Thiol (-SH)", "de": "Thiol (-SH)", "type": "acid"},
    {"name": "primary_amine", "smarts": "[NX3H2;!$(NC=O)]", "pka": 10.6,
     "en": "Primary amine (-NH2), pKa of conjugate acid", "de": "Primaeres Amin (-NH2), pKa der konjugierten Saeure", "type": "base"},
    {"name": "secondary_amine", "smarts": "[NX3H1;!$(NC=O)]([#6])[#6]", "pka": 11.0,
     "en": "Secondary amine (-NHR), pKa of conjugate acid", "de": "Sekundaeres Amin (-NHR), pKa der konjugierten Saeure", "type": "base"},
    {"name": "tertiary_amine", "smarts": "[NX3H0;!$(NC=O)]([#6])([#6])[#6]", "pka": 10.0,
     "en": "Tertiary amine (-NR3), pKa of conjugate acid", "de": "Tertiaeres Amin (-NR3), pKa der konjugierten Saeure", "type": "base"},
    {"name": "alcohol", "smarts": "[CX4][OX2H]", "pka": 16.0,
     "en": "Alcohol (-OH)", "de": "Alkohol (-OH)", "type": "acid"},
    {"name": "amide_nh", "smarts": "[NX3H][CX3](=[OX1])", "pka": 15.0,
     "en": "Amide (-CONH-)", "de": "Amid (-CONH-)", "type": "acid"},
    {"name": "imidazole", "smarts": "c1cn[nH]c1", "pka": 7.0,
     "en": "Imidazole (N-H), pKa of conjugate acid", "de": "Imidazol (N-H), pKa der konjugierten Saeure", "type": "base"},
    {"name": "pyridine", "smarts": "c1ccncc1", "pka": 5.25,
     "en": "Pyridine (N), pKa of conjugate acid", "de": "Pyridin (N), pKa der konjugierten Saeure", "type": "base"},
    {"name": "guanidine", "smarts": "[NX3H2]C(=[NH])[NX3H2]", "pka": 13.6,
     "en": "Guanidine, pKa of conjugate acid", "de": "Guanidin, pKa der konjugierten Saeure", "type": "base"},
]


def analyze_electronegativity(smiles: str) -> dict | None:
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    mol_h = Chem.AddHs(mol)

    # Atom electronegativities
    atom_en = []
    unique_elements = {}
    for atom in mol.GetAtoms():
        sym = atom.GetSymbol()
        en = EN_PAULING.get(sym, 0.0)
        if sym not in unique_elements:
            unique_elements[sym] = en
        atom_en.append({"index": atom.GetIdx(), "symbol": sym, "electronegativity": en})

    # Sort unique elements by EN
    elements_sorted = sorted(unique_elements.items(), key=lambda x: x[1], reverse=True)

    # Bond polarity analysis
    polar_bonds = []
    for bond in mol.GetBonds():
        a1 = bond.GetBeginAtom()
        a2 = bond.GetEndAtom()
        en1 = EN_PAULING.get(a1.GetSymbol(), 0.0)
        en2 = EN_PAULING.get(a2.GetSymbol(), 0.0)
        diff = abs(en1 - en2)
        if diff < 0.001:
            continue  # skip nonpolar

        # Classify bond polarity
        if diff < 0.5:
            polarity = "weakly polar"
            polarity_de = "schwach polar"
        elif diff < 1.7:
            polarity = "polar covalent"
            polarity_de = "polar kovalent"
        else:
            polarity = "ionic character"
            polarity_de = "ionischer Charakter"

        # Determine dipole direction (delta+ to delta-)
        if en1 > en2:
            delta_minus = a1.GetSymbol()
            delta_plus = a2.GetSymbol()
        else:
            delta_minus = a2.GetSymbol()
            delta_plus = a1.GetSymbol()

        polar_bonds.append({
            "atom1": a1.GetSymbol(),
            "atom2": a2.GetSymbol(),
            "atom1_idx": a1.GetIdx(),
            "atom2_idx": a2.GetIdx(),
            "en_diff": round(diff, 2),
            "polarity_en": polarity,
            "polarity_de": polarity_de,
            "delta_plus": delta_plus,
            "delta_minus": delta_minus,
        })

    # Sort by EN difference descending
    polar_bonds.sort(key=lambda x: x["en_diff"], reverse=True)

    # Overall molecular polarity assessment
    has_polar = len(polar_bonds) > 0
    max_diff = polar_bonds[0]["en_diff"] if polar_bonds else 0.0

    # pKa analysis
    pka_groups = []
    strongest_acid_pka = None
    strongest_base_pka = None

    for group in PKA_GROUPS:
        pattern = Chem.MolFromSmarts(group["smarts"])
        if pattern and mol.HasSubstructMatch(pattern):
            matches = mol.GetSubstructMatches(pattern)
            pka_groups.append({
                "name": group["name"],
                "label_en": group["en"],
                "label_de": group["de"],
                "pka": group["pka"],
                "type": group["type"],
                "count": len(matches),
                "atom_indices": sorted(set(idx for match in matches for idx in match)),
            })
            if group["type"] == "acid":
                if strongest_acid_pka is None or group["pka"] < strongest_acid_pka:
                    strongest_acid_pka = group["pka"]
            else:
                if strongest_base_pka is None or group["pka"] > strongest_base_pka:
                    strongest_base_pka = group["pka"]

    # Estimate pH of 0.1 M aqueous solution
    ph_estimate = None
    ph_explanation_en = ""
    ph_explanation_de = ""

    if strongest_acid_pka is not None and strongest_base_pka is not None:
        # Amphoteric / zwitterionic
        ph_estimate = round((strongest_acid_pka + strongest_base_pka) / 2, 1)
        ph_explanation_en = f"Amphoteric molecule with acidic (pKa {strongest_acid_pka}) and basic (pKa {strongest_base_pka}) groups. Isoelectric point estimate."
        ph_explanation_de = f"Amphoteres Molekuel mit saurer (pKa {strongest_acid_pka}) und basischer (pKa {strongest_base_pka}) Gruppe. Schaetzung des isoelektrischen Punkts."
    elif strongest_acid_pka is not None:
        # Acidic: pH ≈ 0.5 * (pKa - log(c)), for c = 0.1 M
        ph_estimate = round(0.5 * (strongest_acid_pka + 1), 1)  # -log(0.1) = 1
        ph_estimate = max(0.0, min(7.0, ph_estimate))
        ph_explanation_en = f"Acidic molecule (strongest pKa = {strongest_acid_pka}). pH estimated for ~0.1 M solution using Henderson-Hasselbalch."
        ph_explanation_de = f"Saures Molekuel (staerkster pKa = {strongest_acid_pka}). pH geschaetzt fuer ~0.1 M Loesung mit Henderson-Hasselbalch."
    elif strongest_base_pka is not None:
        # Basic: pH ≈ 14 - 0.5 * (14 - pKa + 1)
        ph_estimate = round(14.0 - 0.5 * (14.0 - strongest_base_pka + 1), 1)
        ph_estimate = max(7.0, min(14.0, ph_estimate))
        ph_explanation_en = f"Basic molecule (conjugate acid pKa = {strongest_base_pka}). pH estimated for ~0.1 M solution."
        ph_explanation_de = f"Basisches Molekuel (konjugierte Saeure pKa = {strongest_base_pka}). pH geschaetzt fuer ~0.1 M Loesung."
    else:
        ph_estimate = 7.0
        ph_explanation_en = "No ionizable groups detected. Assumed neutral (pH 7)."
        ph_explanation_de = "Keine ionisierbaren Gruppen erkannt. Angenommen neutral (pH 7)."

    # Classify
    if ph_estimate < 3:
        ph_class_en, ph_class_de = "strongly acidic", "stark sauer"
    elif ph_estimate < 6:
        ph_class_en, ph_class_de = "weakly acidic", "schwach sauer"
    elif ph_estimate <= 8:
        ph_class_en, ph_class_de = "neutral", "neutral"
    elif ph_estimate < 11:
        ph_class_en, ph_class_de = "weakly basic", "schwach basisch"
    else:
        ph_class_en, ph_class_de = "strongly basic", "stark basisch"

    return {
        "elements": elements_sorted,
        "atom_electronegativities": atom_en,
        "polar_bonds": polar_bonds[:15],  # top 15
        "max_en_diff": max_diff,
        "has_polar_bonds": has_polar,
        "pka_groups": pka_groups,
        "ph_estimate": {
            "value": ph_estimate,
            "concentration": "0.1 M",
            "classification_en": ph_class_en,
            "classification_de": ph_class_de,
            "explanation_en": ph_explanation_en,
            "explanation_de": ph_explanation_de,
        },
    }
