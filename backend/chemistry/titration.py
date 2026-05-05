"""Titration simulator - calculates pH curves for acid-base titrations."""

import math
from typing import Optional


# Common acids/bases for titration
TITRATION_CHEMICALS = {
    "hcl": {"name": "HCl", "name_de": "Salzsaeure", "type": "strong_acid", "pka": -7, "n_protons": 1},
    "h2so4": {"name": "H2SO4", "name_de": "Schwefelsaeure", "type": "strong_acid", "pka": -3, "n_protons": 2},
    "hno3": {"name": "HNO3", "name_de": "Salpetersaeure", "type": "strong_acid", "pka": -1.4, "n_protons": 1},
    "ch3cooh": {"name": "CH3COOH", "name_de": "Essigsaeure", "type": "weak_acid", "pka": 4.76, "n_protons": 1},
    "h3po4": {"name": "H3PO4", "name_de": "Phosphorsaeure", "type": "weak_acid", "pka": 2.15, "n_protons": 1},
    "citric": {"name": "Citric Acid", "name_de": "Zitronensaeure", "type": "weak_acid", "pka": 3.13, "n_protons": 3},
    "oxalic": {"name": "Oxalic Acid", "name_de": "Oxalsaeure", "type": "weak_acid", "pka": 1.25, "n_protons": 2},
    "naoh": {"name": "NaOH", "name_de": "Natriumhydroxid", "type": "strong_base", "pkb": -0.56, "n_protons": 1},
    "koh": {"name": "KOH", "name_de": "Kaliumhydroxid", "type": "strong_base", "pkb": -0.7, "n_protons": 1},
    "nh3": {"name": "NH3", "name_de": "Ammoniak", "type": "weak_base", "pkb": 4.75, "n_protons": 1},
    "caoh2": {"name": "Ca(OH)2", "name_de": "Calciumhydroxid", "type": "strong_base", "pkb": -1.4, "n_protons": 2},
}

# Indicator color ranges
INDICATORS = {
    "phenolphthalein": {
        "name": "Phenolphthalein", "name_de": "Phenolphthalein",
        "low_ph": 8.2, "high_ph": 10.0,
        "color_acid": "#f0f0f0", "color_transition": "#ff88aa", "color_base": "#cc0066",
        "label_acid_en": "Colorless", "label_acid_de": "Farblos",
        "label_base_en": "Pink/Magenta", "label_base_de": "Pink/Magenta",
    },
    "methyl_orange": {
        "name": "Methyl Orange", "name_de": "Methylorange",
        "low_ph": 3.1, "high_ph": 4.4,
        "color_acid": "#ff2200", "color_transition": "#ff8800", "color_base": "#ffcc00",
        "label_acid_en": "Red", "label_acid_de": "Rot",
        "label_base_en": "Yellow", "label_base_de": "Gelb",
    },
    "litmus": {
        "name": "Litmus", "name_de": "Lackmus",
        "low_ph": 4.5, "high_ph": 8.3,
        "color_acid": "#cc2222", "color_transition": "#884488", "color_base": "#2244cc",
        "label_acid_en": "Red", "label_acid_de": "Rot",
        "label_base_en": "Blue", "label_base_de": "Blau",
    },
    "bromothymol": {
        "name": "Bromothymol Blue", "name_de": "Bromthymolblau",
        "low_ph": 6.0, "high_ph": 7.6,
        "color_acid": "#cccc00", "color_transition": "#44aa44", "color_base": "#0066cc",
        "label_acid_en": "Yellow", "label_acid_de": "Gelb",
        "label_base_en": "Blue", "label_base_de": "Blau",
    },
}


def _ph_strong_acid_strong_base(
    acid_conc: float, acid_vol_ml: float,
    base_conc: float, added_base_ml: float,
    n_acid: int = 1, n_base: int = 1,
) -> float:
    """Calculate pH for strong acid titrated with strong base."""
    acid_moles = acid_conc * acid_vol_ml / 1000 * n_acid
    base_moles = base_conc * added_base_ml / 1000 * n_base
    total_vol_l = (acid_vol_ml + added_base_ml) / 1000

    if total_vol_l <= 0:
        return 1.0

    if base_moles < acid_moles * 0.9999:
        # Excess acid
        h_conc = (acid_moles - base_moles) / total_vol_l
        return max(0, -math.log10(max(h_conc, 1e-14)))
    elif base_moles > acid_moles * 1.0001:
        # Excess base
        oh_conc = (base_moles - acid_moles) / total_vol_l
        poh = -math.log10(max(oh_conc, 1e-14))
        return min(14, 14 - poh)
    else:
        return 7.0


def _ph_weak_acid_strong_base(
    acid_conc: float, acid_vol_ml: float, pka: float,
    base_conc: float, added_base_ml: float,
    n_base: int = 1,
) -> float:
    """Calculate pH for weak acid titrated with strong base (Henderson-Hasselbalch)."""
    ka = 10 ** (-pka)
    acid_moles = acid_conc * acid_vol_ml / 1000
    base_moles = base_conc * added_base_ml / 1000 * n_base
    total_vol_l = (acid_vol_ml + added_base_ml) / 1000

    if total_vol_l <= 0:
        return pka

    if base_moles < acid_moles * 0.001:
        # Pure weak acid
        ca = acid_moles / total_vol_l
        h = (-ka + math.sqrt(ka ** 2 + 4 * ka * ca)) / 2
        return max(0, -math.log10(max(h, 1e-14)))
    elif base_moles < acid_moles * 0.9999:
        # Buffer region - Henderson-Hasselbalch
        remaining_acid = acid_moles - base_moles
        conjugate_base = base_moles
        if remaining_acid > 0 and conjugate_base > 0:
            return pka + math.log10(conjugate_base / remaining_acid)
        return pka
    elif base_moles < acid_moles * 1.0001:
        # Equivalence point - hydrolysis of conjugate base
        cb = acid_moles / total_vol_l
        kb = 1e-14 / ka
        oh = math.sqrt(kb * cb)
        poh = -math.log10(max(oh, 1e-14))
        return min(14, 14 - poh)
    else:
        # Excess strong base
        oh_conc = (base_moles - acid_moles) / total_vol_l
        poh = -math.log10(max(oh_conc, 1e-14))
        return min(14, 14 - poh)


def _ph_strong_acid_weak_base(
    base_conc: float, base_vol_ml: float, pkb: float,
    acid_conc: float, added_acid_ml: float,
    n_acid: int = 1,
) -> float:
    """Calculate pH for weak base titrated with strong acid."""
    kb = 10 ** (-pkb)
    base_moles = base_conc * base_vol_ml / 1000
    acid_moles = acid_conc * added_acid_ml / 1000 * n_acid
    total_vol_l = (base_vol_ml + added_acid_ml) / 1000

    if total_vol_l <= 0:
        return 14 - pkb

    if acid_moles < base_moles * 0.001:
        # Pure weak base
        cb = base_moles / total_vol_l
        oh = (-kb + math.sqrt(kb ** 2 + 4 * kb * cb)) / 2
        poh = -math.log10(max(oh, 1e-14))
        return min(14, 14 - poh)
    elif acid_moles < base_moles * 0.9999:
        # Buffer region
        remaining_base = base_moles - acid_moles
        conjugate_acid = acid_moles
        pka_conj = 14 - pkb
        if remaining_base > 0 and conjugate_acid > 0:
            return pka_conj + math.log10(remaining_base / conjugate_acid)
        return pka_conj
    elif acid_moles < base_moles * 1.0001:
        # Equivalence point
        ca = base_moles / total_vol_l
        ka = 1e-14 / kb
        h = math.sqrt(ka * ca)
        return max(0, -math.log10(max(h, 1e-14)))
    else:
        # Excess strong acid
        h_conc = (acid_moles - base_moles) / total_vol_l
        return max(0, -math.log10(max(h_conc, 1e-14)))


def calculate_titration_curve(
    analyte_id: str,
    analyte_conc: float,
    analyte_vol_ml: float,
    titrant_id: str,
    titrant_conc: float,
    max_titrant_ml: Optional[float] = None,
    steps: int = 200,
) -> dict:
    """Calculate the full titration curve."""
    analyte = TITRATION_CHEMICALS.get(analyte_id)
    titrant = TITRATION_CHEMICALS.get(titrant_id)

    if not analyte or not titrant:
        return {"error": "Unknown chemical ID"}

    # Determine the titration type
    analyte_is_acid = "acid" in analyte["type"]
    titrant_is_acid = "acid" in titrant["type"]

    if analyte_is_acid == titrant_is_acid:
        return {"error": "Must titrate acid with base or base with acid"}

    # Calculate equivalence volume
    n_analyte = analyte.get("n_protons", 1)
    n_titrant = titrant.get("n_protons", 1)
    analyte_equiv = analyte_conc * analyte_vol_ml / 1000 * n_analyte
    equiv_vol_ml = (analyte_equiv / (titrant_conc * n_titrant)) * 1000

    if max_titrant_ml is None:
        max_titrant_ml = equiv_vol_ml * 2

    # Generate curve points
    curve = []
    for i in range(steps + 1):
        vol = (i / steps) * max_titrant_ml

        if analyte_is_acid:
            if analyte["type"] == "strong_acid" and titrant["type"] == "strong_base":
                ph = _ph_strong_acid_strong_base(
                    analyte_conc, analyte_vol_ml,
                    titrant_conc, vol, n_analyte, n_titrant)
            elif analyte["type"] == "weak_acid":
                ph = _ph_weak_acid_strong_base(
                    analyte_conc, analyte_vol_ml, analyte["pka"],
                    titrant_conc, vol, n_titrant)
            else:
                ph = _ph_strong_acid_strong_base(
                    analyte_conc, analyte_vol_ml,
                    titrant_conc, vol, n_analyte, n_titrant)
        else:
            if analyte["type"] == "weak_base":
                ph = _ph_strong_acid_weak_base(
                    analyte_conc, analyte_vol_ml, analyte["pkb"],
                    titrant_conc, vol, n_titrant)
            else:
                # Strong base titrated with strong acid - invert
                ph = _ph_strong_acid_strong_base(
                    titrant_conc, vol,
                    analyte_conc, analyte_vol_ml,
                    n_titrant, n_analyte)
                ph = 14 - (14 - ph)  # already correct from the function

        curve.append({"volume_ml": round(vol, 3), "ph": round(ph, 2)})

    # Calculate equivalence pH directly from chemistry (not from curve interpolation)
    if analyte_is_acid:
        if analyte["type"] == "strong_acid" and "strong" in titrant["type"]:
            equiv_ph = 7.0
        elif analyte["type"] == "weak_acid":
            # Hydrolysis of conjugate base at equiv point
            ka = 10 ** (-analyte["pka"])
            cb = analyte_conc * analyte_vol_ml / (analyte_vol_ml + equiv_vol_ml)
            kb = 1e-14 / ka
            oh = math.sqrt(kb * max(cb, 1e-10))
            equiv_ph = round(14 + math.log10(max(oh, 1e-14)), 1)
        else:
            equiv_ph = 7.0
    else:
        if analyte["type"] == "weak_base":
            kb = 10 ** (-analyte["pkb"])
            ca = analyte_conc * analyte_vol_ml / (analyte_vol_ml + equiv_vol_ml)
            ka = 1e-14 / kb
            h = math.sqrt(ka * max(ca, 1e-10))
            equiv_ph = round(-math.log10(max(h, 1e-14)), 1)
        else:
            equiv_ph = 7.0

    indicator_recommendations = []
    for ind_id, ind in INDICATORS.items():
        mid_range = (ind["low_ph"] + ind["high_ph"]) / 2
        distance = abs(equiv_ph - mid_range)
        suitable = distance < 3.0
        indicator_recommendations.append({
            "id": ind_id,
            "name": ind["name"],
            "name_de": ind["name_de"],
            "range": f"pH {ind['low_ph']}-{ind['high_ph']}",
            "suitable": suitable,
            "color_acid": ind["color_acid"],
            "color_base": ind["color_base"],
        })

    indicator_recommendations.sort(key=lambda x: (not x["suitable"], abs(equiv_ph - (INDICATORS[x["id"]]["low_ph"] + INDICATORS[x["id"]]["high_ph"]) / 2)))

    return {
        "curve": curve,
        "equivalence_point": {
            "volume_ml": round(equiv_vol_ml, 2),
            "ph": equiv_ph,
        },
        "half_equivalence": {
            "volume_ml": round(equiv_vol_ml / 2, 2),
            "ph": round(analyte.get("pka", 7), 2) if analyte_is_acid and analyte["type"] == "weak_acid" else None,
        },
        "analyte": analyte,
        "titrant": titrant,
        "indicators": indicator_recommendations,
        "titration_type_en": f"{'Weak' if 'weak' in analyte['type'] else 'Strong'} {'acid' if analyte_is_acid else 'base'} with {'weak' if 'weak' in titrant['type'] else 'strong'} {'acid' if titrant_is_acid else 'base'}",
        "titration_type_de": f"{'Schwache' if 'weak' in analyte['type'] else 'Starke'} {'Saeure' if analyte_is_acid else 'Base'} mit {'schwacher' if 'weak' in titrant['type'] else 'starker'} {'Saeure' if titrant_is_acid else 'Base'}",
    }


def get_titration_chemicals():
    return TITRATION_CHEMICALS


def get_indicators():
    return INDICATORS
