"""
IR and 1H-NMR spectrum prediction from SMILES using RDKit.

Provides:
    predict_ir(smiles)  – Infrared spectrum prediction
    predict_nmr(smiles) – Proton NMR spectrum prediction

Uses only RDKit and the math standard-library module (no numpy).
"""

import math
from rdkit import Chem
from rdkit.Chem import AllChem, rdmolops


# ---------------------------------------------------------------------------
# IR: functional-group SMARTS patterns and their characteristic absorptions
# ---------------------------------------------------------------------------

IR_FUNCTIONAL_GROUPS = [
    {
        "name_en": "O-H stretch (alcohol)",
        "name_de": "O-H-Streckschwingung (Alkohol)",
        "smarts": "[OX2H][CX4]",
        "range": (3200, 3550),
        "shape": "broad",
        "intensity": "strong",
        "intensity_value": 0.85,
        "width": 120,
    },
    {
        "name_en": "O-H stretch (carboxylic acid)",
        "name_de": "O-H-Streckschwingung (Carbonsaeure)",
        "smarts": "[OX2H][CX3]=[OX1]",
        "range": (2500, 3300),
        "shape": "very broad",
        "intensity": "strong",
        "intensity_value": 0.90,
        "width": 250,
    },
    {
        "name_en": "N-H stretch (amine)",
        "name_de": "N-H-Streckschwingung (Amin)",
        "smarts": "[NX3;H1,H2;!$(NC=O)]",
        "range": (3300, 3500),
        "shape": "medium",
        "intensity": "medium",
        "intensity_value": 0.55,
        "width": 60,
    },
    {
        "name_en": "C-H stretch (sp3)",
        "name_de": "C-H-Streckschwingung (sp3)",
        "smarts": "[CX4H]",
        "range": (2850, 2960),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.80,
        "width": 30,
    },
    {
        "name_en": "C-H stretch (sp2)",
        "name_de": "C-H-Streckschwingung (sp2)",
        "smarts": "[CX3H]",
        "range": (3020, 3100),
        "shape": "sharp",
        "intensity": "medium",
        "intensity_value": 0.50,
        "width": 25,
    },
    {
        "name_en": "C-H stretch (aldehyde)",
        "name_de": "C-H-Streckschwingung (Aldehyd)",
        "smarts": "[CX3H1](=O)",
        "range": (2700, 2850),
        "shape": "medium",
        "intensity": "medium",
        "intensity_value": 0.50,
        "width": 35,
    },
    {
        "name_en": "C=O stretch (ketone)",
        "name_de": "C=O-Streckschwingung (Keton)",
        "smarts": "[#6][CX3](=O)[#6]",
        "range": (1705, 1720),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.95,
        "width": 15,
    },
    {
        "name_en": "C=O stretch (aldehyde)",
        "name_de": "C=O-Streckschwingung (Aldehyd)",
        "smarts": "[CX3H1](=O)[#6]",
        "range": (1720, 1740),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.95,
        "width": 15,
    },
    {
        "name_en": "C=O stretch (carboxylic acid)",
        "name_de": "C=O-Streckschwingung (Carbonsaeure)",
        "smarts": "[CX3](=O)[OX2H1]",
        "range": (1700, 1725),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.95,
        "width": 15,
    },
    {
        "name_en": "C=O stretch (ester)",
        "name_de": "C=O-Streckschwingung (Ester)",
        "smarts": "[CX3](=O)[OX2][#6]",
        "range": (1735, 1750),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.95,
        "width": 15,
    },
    {
        "name_en": "C=O stretch (amide)",
        "name_de": "C=O-Streckschwingung (Amid)",
        "smarts": "[NX3][CX3](=[OX1])",
        "range": (1630, 1690),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.90,
        "width": 20,
    },
    {
        "name_en": "C=C stretch (alkene)",
        "name_de": "C=C-Streckschwingung (Alken)",
        "smarts": "[CX3]=[CX3]",
        "range": (1620, 1680),
        "shape": "sharp",
        "intensity": "medium",
        "intensity_value": 0.50,
        "width": 20,
    },
    {
        "name_en": "C=C stretch (aromatic)",
        "name_de": "C=C-Streckschwingung (Aromat)",
        "smarts": "c1ccccc1",
        "range": (1450, 1600),
        "shape": "sharp",
        "intensity": "medium",
        "intensity_value": 0.55,
        "width": 25,
    },
    {
        "name_en": "C-O stretch (alcohol/ether)",
        "name_de": "C-O-Streckschwingung (Alkohol/Ether)",
        "smarts": "[CX4][OX2]",
        "range": (1000, 1260),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.80,
        "width": 30,
    },
    {
        "name_en": "C-N stretch",
        "name_de": "C-N-Streckschwingung",
        "smarts": "[CX4][NX3]",
        "range": (1180, 1360),
        "shape": "sharp",
        "intensity": "medium",
        "intensity_value": 0.50,
        "width": 30,
    },
    {
        "name_en": "N-H bend (amine)",
        "name_de": "N-H-Deformationsschwingung (Amin)",
        "smarts": "[NX3;H1,H2;!$(NC=O)]",
        "range": (1550, 1640),
        "shape": "sharp",
        "intensity": "medium",
        "intensity_value": 0.55,
        "width": 25,
    },
    {
        "name_en": "C-Cl stretch",
        "name_de": "C-Cl-Streckschwingung",
        "smarts": "[CX4][Cl]",
        "range": (600, 800),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.75,
        "width": 30,
    },
    {
        "name_en": "C-Br stretch",
        "name_de": "C-Br-Streckschwingung",
        "smarts": "[CX4][Br]",
        "range": (500, 680),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.70,
        "width": 30,
    },
    {
        "name_en": "C≡C stretch (alkyne)",
        "name_de": "C≡C-Streckschwingung (Alkin)",
        "smarts": "[CX2]#[CX2]",
        "range": (2100, 2260),
        "shape": "sharp",
        "intensity": "weak",
        "intensity_value": 0.30,
        "width": 20,
    },
    {
        "name_en": "C≡N stretch (nitrile)",
        "name_de": "C≡N-Streckschwingung (Nitril)",
        "smarts": "[CX2]#[NX1]",
        "range": (2210, 2260),
        "shape": "sharp",
        "intensity": "medium",
        "intensity_value": 0.60,
        "width": 20,
    },
    {
        "name_en": "S-H stretch (thiol)",
        "name_de": "S-H-Streckschwingung (Thiol)",
        "smarts": "[SX2H]",
        "range": (2550, 2600),
        "shape": "sharp",
        "intensity": "weak",
        "intensity_value": 0.25,
        "width": 20,
    },
    {
        "name_en": "N-O stretch (nitro)",
        "name_de": "N-O-Streckschwingung (Nitro)",
        "smarts": "[$([NX3](=O)=O),$([NX3+](=O)[O-])]",
        "range": (1500, 1570),
        "shape": "sharp",
        "intensity": "strong",
        "intensity_value": 0.85,
        "width": 20,
        "extra_peak": {"range": (1290, 1370), "intensity_value": 0.75, "width": 20},
    },
]


def _gaussian(x, center, amplitude, width):
    """Gaussian peak shape using math module only."""
    return amplitude * math.exp(-0.5 * ((x - center) / width) ** 2)


def predict_ir(smiles: str):
    """
    Predict an IR spectrum from a SMILES string.

    Returns a dict with peaks, plottable spectrum_data, and bilingual summaries,
    or None if the SMILES is invalid.
    """
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    mol = Chem.AddHs(mol)

    detected_peaks = []

    for group in IR_FUNCTIONAL_GROUPS:
        pattern = Chem.MolFromSmarts(group["smarts"])
        if pattern is None:
            continue
        matches = mol.GetSubstructMatches(pattern)
        if not matches:
            continue

        low, high = group["range"]
        center = (low + high) / 2.0

        peak_info = {
            "group_en": group["name_en"],
            "group_de": group["name_de"],
            "wavenumber_range": f"{low}-{high}",
            "center_cm1": round(center, 1),
            "shape": group.get("shape", "sharp"),
            "intensity": group["intensity"],
            "count": len(matches),
        }
        detected_peaks.append(peak_info)

        # If there is an extra peak (e.g. nitro symmetric stretch)
        if "extra_peak" in group:
            ep = group["extra_peak"]
            ep_low, ep_high = ep["range"]
            ep_center = (ep_low + ep_high) / 2.0
            detected_peaks.append({
                "group_en": group["name_en"] + " (symmetric)",
                "group_de": group["name_de"] + " (symmetrisch)",
                "wavenumber_range": f"{ep_low}-{ep_high}",
                "center_cm1": round(ep_center, 1),
                "shape": "sharp",
                "intensity": group["intensity"],
                "count": len(matches),
            })

    # ---- Generate plottable spectrum (4000 → 400 cm-1, step 2) ----
    spectrum_data = []
    wavenumbers = []
    wn = 4000
    while wn >= 400:
        wavenumbers.append(wn)
        wn -= 2

    for wn in wavenumbers:
        absorbance = 0.0
        for group in IR_FUNCTIONAL_GROUPS:
            pattern = Chem.MolFromSmarts(group["smarts"])
            if pattern is None:
                continue
            matches = mol.GetSubstructMatches(pattern)
            if not matches:
                continue

            low, high = group["range"]
            center = (low + high) / 2.0
            amp = group["intensity_value"]
            w = group["width"]
            # Scale slightly with match count (diminishing returns)
            scale = 1.0 + 0.15 * (len(matches) - 1)
            absorbance += _gaussian(wn, center, amp * scale, w)

            if "extra_peak" in group:
                ep = group["extra_peak"]
                ep_center = (ep["range"][0] + ep["range"][1]) / 2.0
                absorbance += _gaussian(wn, ep_center,
                                        ep["intensity_value"] * scale,
                                        ep["width"])

        spectrum_data.append({
            "wavenumber": wn,
            "absorbance": round(absorbance, 5),
        })

    # ---- Bilingual summaries ----
    if detected_peaks:
        lines_en = ["Detected functional groups:"]
        lines_de = ["Erkannte funktionelle Gruppen:"]
        seen_en = set()
        for p in detected_peaks:
            label = p["group_en"]
            if label in seen_en:
                continue
            seen_en.add(label)
            lines_en.append(
                f"  - {p['group_en']}: {p['wavenumber_range']} cm\u207b\u00b9 "
                f"({p['intensity']}, {p['shape']})"
            )
            lines_de.append(
                f"  - {p['group_de']}: {p['wavenumber_range']} cm\u207b\u00b9 "
                f"({p['intensity']}, {p['shape']})"
            )
        summary_en = "\n".join(lines_en)
        summary_de = "\n".join(lines_de)
    else:
        summary_en = "No characteristic IR absorptions detected."
        summary_de = "Keine charakteristischen IR-Absorptionen erkannt."

    return {
        "peaks": detected_peaks,
        "spectrum_data": spectrum_data,
        "summary_en": summary_en,
        "summary_de": summary_de,
    }


# ---------------------------------------------------------------------------
# 1H-NMR prediction
# ---------------------------------------------------------------------------

_MULTIPLICITY_NAMES = {
    1: ("singlet", "Singulett", "s"),
    2: ("doublet", "Dublett", "d"),
    3: ("triplet", "Triplett", "t"),
    4: ("quartet", "Quartett", "q"),
}


def _multiplicity_label(n_neighbors):
    """Return (name_en, name_de, short) from n+1 rule."""
    n_plus_1 = n_neighbors + 1
    if n_plus_1 in _MULTIPLICITY_NAMES:
        return _MULTIPLICITY_NAMES[n_plus_1]
    return ("multiplet", "Multiplett", "m")


def _lorentzian(x, center, amplitude, width=0.02):
    """Lorentzian line shape using math module only."""
    return amplitude / (1.0 + ((x - center) / width) ** 2)


def _classify_hydrogen(atom, mol):
    """
    Determine the approximate chemical shift and assignment for an H atom
    based on its bonding environment.

    Returns (shift_ppm, assignment_en, assignment_de).
    """
    # The H atom should be bonded to exactly one heavy atom
    neighbors = atom.GetNeighbors()
    if not neighbors:
        return (1.0, "CH", "CH")

    parent = neighbors[0]  # the heavy atom this H is attached to
    parent_symbol = parent.GetSymbol()
    parent_idx = parent.GetIdx()

    # --- H on oxygen ---
    if parent_symbol == "O":
        # Check if O is part of carboxylic acid: O-H where O's neighbor is C=O
        for nb in parent.GetNeighbors():
            if nb.GetIdx() == atom.GetIdx():
                continue
            if nb.GetSymbol() == "C":
                for bond in nb.GetBonds():
                    other = bond.GetOtherAtom(nb)
                    if (other.GetSymbol() == "O"
                            and bond.GetBondTypeAsDouble() == 2.0):
                        return (11.0, "O-H (carboxylic acid)",
                                "O-H (Carbonsaeure)")
        return (3.5, "O-H (alcohol)", "O-H (Alkohol)")

    # --- H on nitrogen ---
    if parent_symbol == "N":
        return (3.0, "N-H", "N-H")

    # --- H on sulfur ---
    if parent_symbol == "S":
        return (1.6, "S-H (thiol)", "S-H (Thiol)")

    # --- H on carbon ---
    if parent_symbol == "C":
        # Aromatic H
        if parent.GetIsAromatic():
            return (7.25, "aromatic C-H", "aromatisches C-H")

        # Aldehyde H: C(=O)H
        for bond in parent.GetBonds():
            other = bond.GetOtherAtom(parent)
            if (other.GetSymbol() == "O"
                    and bond.GetBondTypeAsDouble() == 2.0
                    and parent.GetTotalNumHs() >= 1):
                return (9.7, "aldehyde C-H", "Aldehyd-C-H")

        # Vinyl H (sp2 C not aromatic)
        if parent.GetHybridization().name == "SP2":
            return (5.25, "vinyl C-H", "Vinyl-C-H")

        # sp3 carbon – check neighbors of the parent carbon
        next_to_carbonyl = False
        next_to_oxygen = False
        next_to_nitrogen = False

        for nb in parent.GetNeighbors():
            if nb.GetIdx() == atom.GetIdx():
                continue
            sym = nb.GetSymbol()
            if sym == "O":
                # Distinguish C=O vs C-O
                bond = mol.GetBondBetweenAtoms(parent_idx, nb.GetIdx())
                if bond and bond.GetBondTypeAsDouble() == 2.0:
                    next_to_carbonyl = True
                else:
                    next_to_oxygen = True
            if sym == "N":
                next_to_nitrogen = True
            if sym == "C":
                # Check if this neighbor C has a C=O
                for b2 in nb.GetBonds():
                    o2 = b2.GetOtherAtom(nb)
                    if (o2.GetSymbol() == "O"
                            and b2.GetBondTypeAsDouble() == 2.0):
                        next_to_carbonyl = True

        if next_to_carbonyl:
            return (2.3, "C-H next to C=O", "C-H neben C=O")
        if next_to_oxygen:
            return (3.6, "C-H next to O", "C-H neben O")
        if next_to_nitrogen:
            return (2.6, "C-H next to N", "C-H neben N")

        # Plain alkyl
        num_h = parent.GetTotalNumHs()
        if num_h >= 3:
            return (0.9, "CH3 (methyl)", "CH3 (Methyl)")
        elif num_h == 2:
            return (1.3, "CH2 (methylene)", "CH2 (Methylen)")
        else:
            return (1.5, "CH (methine)", "CH (Methin)")

    # Fallback
    return (2.0, f"H on {parent_symbol}", f"H an {parent_symbol}")


def _count_h_neighbors(h_atom, mol):
    """
    Count hydrogen atoms on carbons adjacent to the parent atom of this H.
    Used for the n+1 splitting rule.
    """
    neighbors = h_atom.GetNeighbors()
    if not neighbors:
        return 0
    parent = neighbors[0]
    if parent.GetSymbol() != "C":
        return 0  # splitting rule mainly applies to C-H

    h_count = 0
    for nb in parent.GetNeighbors():
        if nb.GetIdx() == h_atom.GetIdx():
            continue
        if nb.GetSymbol() == "C":
            # Count H on this neighboring carbon
            h_count += nb.GetTotalNumHs()
    return h_count


def predict_nmr(smiles: str):
    """
    Predict a 1H-NMR spectrum from a SMILES string.

    Returns a dict with signals, plottable spectrum_data, total hydrogen count,
    and bilingual summaries, or None if the SMILES is invalid.
    """
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None

    mol = Chem.AddHs(mol)
    AllChem.EmbedMolecule(mol, randomSeed=42)

    # Canonical ranking for equivalence grouping
    ranks = Chem.CanonicalRankAtoms(mol, breakTies=False)

    # Collect data per H atom
    h_data = {}  # rank -> list of (shift, assignment_en, assignment_de, h_atom)
    for atom in mol.GetAtoms():
        if atom.GetAtomicNum() != 1:
            continue
        rank = ranks[atom.GetIdx()]
        shift, asgn_en, asgn_de = _classify_hydrogen(atom, mol)
        h_data.setdefault(rank, []).append(
            (shift, asgn_en, asgn_de, atom)
        )

    total_hydrogens = sum(len(v) for v in h_data.values())

    # Build signals by equivalent-H groups
    signals = []
    for rank in sorted(h_data.keys()):
        group = h_data[rank]
        avg_shift = sum(g[0] for g in group) / len(group)
        integration = len(group)
        asgn_en = group[0][1]
        asgn_de = group[0][2]

        # Multiplicity from n+1 rule (use first H as representative)
        representative_h = group[0][3]
        n_h_neighbors = _count_h_neighbors(representative_h, mol)
        mult_en, mult_de, mult_short = _multiplicity_label(n_h_neighbors)

        signals.append({
            "shift_ppm": round(avg_shift, 2),
            "integration": integration,
            "multiplicity": mult_en,
            "multiplicity_short": mult_short,
            "coupling_constant_hz": 7.0 if mult_short != "s" else None,
            "assignment_en": asgn_en,
            "assignment_de": asgn_de,
        })

    # Sort signals by chemical shift
    signals.sort(key=lambda s: s["shift_ppm"])

    # ---- Generate plottable spectrum (0 → 14 ppm, step 0.02) ----
    spectrum_data = []
    ppm = 0.0
    ppm_values = []
    while ppm <= 14.005:
        ppm_values.append(round(ppm, 2))
        ppm += 0.02

    for p in ppm_values:
        intensity = 0.0
        for sig in signals:
            # Each signal contributes a Lorentzian; amplitude ~ integration
            intensity += _lorentzian(
                p, sig["shift_ppm"],
                amplitude=sig["integration"],
                width=0.02,
            )
        spectrum_data.append({
            "ppm": p,
            "intensity": round(intensity, 5),
        })

    # ---- Bilingual summaries ----
    if signals:
        lines_en = [f"1H-NMR prediction ({total_hydrogens} total H):"]
        lines_de = [f"1H-NMR-Vorhersage ({total_hydrogens} H gesamt):"]
        for sig in signals:
            coupling_str = (f", J = {sig['coupling_constant_hz']} Hz"
                            if sig['coupling_constant_hz'] else "")
            lines_en.append(
                f"  - {sig['shift_ppm']:.2f} ppm: {sig['integration']}H, "
                f"{sig['multiplicity']} ({sig['multiplicity_short']}){coupling_str} "
                f"— {sig['assignment_en']}"
            )
            lines_de.append(
                f"  - {sig['shift_ppm']:.2f} ppm: {sig['integration']}H, "
                f"{sig['multiplicity']} ({sig['multiplicity_short']}){coupling_str} "
                f"— {sig['assignment_de']}"
            )
        summary_en = "\n".join(lines_en)
        summary_de = "\n".join(lines_de)
    else:
        summary_en = "No hydrogen atoms detected in this molecule."
        summary_de = "Keine Wasserstoffatome in diesem Molekuel erkannt."

    return {
        "signals": signals,
        "spectrum_data": spectrum_data,
        "total_hydrogens": total_hydrogens,
        "summary_en": summary_en,
        "summary_de": summary_de,
    }
