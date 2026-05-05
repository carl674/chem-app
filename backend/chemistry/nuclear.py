"""Nuclear Chemistry module — decay, isotopes, decay chains, binding energy."""

import math
from typing import Optional

# ───────────────────────────── Constants ─────────────────────────────

LN2 = math.log(2)

# Semi-empirical mass formula coefficients (MeV)
_aV = 15.56   # volume
_aS = 17.23   # surface
_aC = 0.7     # Coulomb
_aA = 23.285  # asymmetry
_aP = 12.0    # pairing

# ───────────────────────────── Isotope Database ─────────────────────────────

ISOTOPES: dict[str, dict] = {
    "H-3": {
        "symbol": "H", "name": "Tritium", "atomic_number": 1, "mass_number": 3,
        "half_life": 12.32, "half_life_unit": "years", "decay_mode": "beta_minus",
        "daughter_product": "He-3",
        "uses_en": "Fusion research, luminous watch dials, tracer",
        "uses_de": "Fusionsforschung, leuchtende Uhrzifferblaetter, Tracer",
    },
    "C-14": {
        "symbol": "C", "name": "Carbon-14", "atomic_number": 6, "mass_number": 14,
        "half_life": 5730, "half_life_unit": "years", "decay_mode": "beta_minus",
        "daughter_product": "N-14",
        "uses_en": "Archaeological radiocarbon dating",
        "uses_de": "Archaeologische Radiokarbondatierung",
    },
    "N-14": {
        "symbol": "N", "name": "Nitrogen-14", "atomic_number": 7, "mass_number": 14,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product of C-14 decay",
        "uses_de": "Stabiles Endprodukt des C-14-Zerfalls",
    },
    "P-32": {
        "symbol": "P", "name": "Phosphorus-32", "atomic_number": 15, "mass_number": 32,
        "half_life": 14.3, "half_life_unit": "days", "decay_mode": "beta_minus",
        "daughter_product": "S-32",
        "uses_en": "Molecular biology research, DNA labeling",
        "uses_de": "Molekularbiologische Forschung, DNA-Markierung",
    },
    "S-32": {
        "symbol": "S", "name": "Sulfur-32", "atomic_number": 16, "mass_number": 32,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product",
        "uses_de": "Stabiles Endprodukt",
    },
    "K-40": {
        "symbol": "K", "name": "Potassium-40", "atomic_number": 19, "mass_number": 40,
        "half_life": 1.25e9, "half_life_unit": "years", "decay_mode": "beta_minus/EC",
        "daughter_product": "Ca-40/Ar-40",
        "uses_en": "Geological dating (K-Ar method), natural radioactivity in food",
        "uses_de": "Geologische Datierung (K-Ar-Methode), natuerliche Radioaktivitaet in Nahrung",
    },
    "Ca-40": {
        "symbol": "Ca", "name": "Calcium-40", "atomic_number": 20, "mass_number": 40,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product of K-40 decay",
        "uses_de": "Stabiles Endprodukt des K-40-Zerfalls",
    },
    "Na-24": {
        "symbol": "Na", "name": "Sodium-24", "atomic_number": 11, "mass_number": 24,
        "half_life": 14.96, "half_life_unit": "hours", "decay_mode": "beta_minus",
        "daughter_product": "Mg-24",
        "uses_en": "Medical tracer, blood flow studies",
        "uses_de": "Medizinischer Tracer, Durchblutungsstudien",
    },
    "Fe-55": {
        "symbol": "Fe", "name": "Iron-55", "atomic_number": 26, "mass_number": 55,
        "half_life": 2.74, "half_life_unit": "years", "decay_mode": "EC",
        "daughter_product": "Mn-55",
        "uses_en": "X-ray source for XRF analysis",
        "uses_de": "Roentgenquelle fuer RFA-Analyse",
    },
    "Fe-59": {
        "symbol": "Fe", "name": "Iron-59", "atomic_number": 26, "mass_number": 59,
        "half_life": 44.5, "half_life_unit": "days", "decay_mode": "beta_minus",
        "daughter_product": "Co-59",
        "uses_en": "Iron metabolism tracer",
        "uses_de": "Eisenstoffwechsel-Tracer",
    },
    "Co-60": {
        "symbol": "Co", "name": "Cobalt-60", "atomic_number": 27, "mass_number": 60,
        "half_life": 5.27, "half_life_unit": "years", "decay_mode": "beta_minus/gamma",
        "daughter_product": "Ni-60",
        "uses_en": "Radiotherapy, food irradiation, industrial radiography",
        "uses_de": "Strahlentherapie, Lebensmittelbestrahlung, Industrieradiographie",
    },
    "Ni-60": {
        "symbol": "Ni", "name": "Nickel-60", "atomic_number": 28, "mass_number": 60,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product of Co-60 decay",
        "uses_de": "Stabiles Endprodukt des Co-60-Zerfalls",
    },
    "Sr-90": {
        "symbol": "Sr", "name": "Strontium-90", "atomic_number": 38, "mass_number": 90,
        "half_life": 28.8, "half_life_unit": "years", "decay_mode": "beta_minus",
        "daughter_product": "Y-90",
        "uses_en": "Nuclear fallout marker, RTG power",
        "uses_de": "Kernwaffen-Fallout-Marker, RTG-Energiequelle",
    },
    "Y-90": {
        "symbol": "Y", "name": "Yttrium-90", "atomic_number": 39, "mass_number": 90,
        "half_life": 64.0, "half_life_unit": "hours", "decay_mode": "beta_minus",
        "daughter_product": "Zr-90",
        "uses_en": "Cancer treatment (radioembolization)",
        "uses_de": "Krebsbehandlung (Radioembolisation)",
    },
    "Zr-90": {
        "symbol": "Zr", "name": "Zirconium-90", "atomic_number": 40, "mass_number": 90,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product",
        "uses_de": "Stabiles Endprodukt",
    },
    "Tc-99m": {
        "symbol": "Tc", "name": "Technetium-99m", "atomic_number": 43, "mass_number": 99,
        "half_life": 6.01, "half_life_unit": "hours", "decay_mode": "gamma",
        "daughter_product": "Tc-99",
        "uses_en": "Most widely used medical imaging isotope",
        "uses_de": "Am haeufigsten verwendetes Isotop in der medizinischen Bildgebung",
    },
    "Tc-99": {
        "symbol": "Tc", "name": "Technetium-99", "atomic_number": 43, "mass_number": 99,
        "half_life": 211100, "half_life_unit": "years", "decay_mode": "beta_minus",
        "daughter_product": "Ru-99",
        "uses_en": "Daughter product of Tc-99m",
        "uses_de": "Tochterprodukt von Tc-99m",
    },
    "I-131": {
        "symbol": "I", "name": "Iodine-131", "atomic_number": 53, "mass_number": 131,
        "half_life": 8.02, "half_life_unit": "days", "decay_mode": "beta_minus",
        "daughter_product": "Xe-131",
        "uses_en": "Thyroid cancer treatment, thyroid imaging",
        "uses_de": "Schilddruesenkrebsbehandlung, Schilddruesenbildgebung",
    },
    "Xe-131": {
        "symbol": "Xe", "name": "Xenon-131", "atomic_number": 54, "mass_number": 131,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product of I-131 decay",
        "uses_de": "Stabiles Endprodukt des I-131-Zerfalls",
    },
    "Cs-137": {
        "symbol": "Cs", "name": "Cesium-137", "atomic_number": 55, "mass_number": 137,
        "half_life": 30.17, "half_life_unit": "years", "decay_mode": "beta_minus",
        "daughter_product": "Ba-137",
        "uses_en": "Nuclear fallout, industrial gauges, radiotherapy",
        "uses_de": "Kernwaffen-Fallout, Industriemessgeraete, Strahlentherapie",
    },
    "Ba-137": {
        "symbol": "Ba", "name": "Barium-137", "atomic_number": 56, "mass_number": 137,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product of Cs-137 decay",
        "uses_de": "Stabiles Endprodukt des Cs-137-Zerfalls",
    },
    "Po-210": {
        "symbol": "Po", "name": "Polonium-210", "atomic_number": 84, "mass_number": 210,
        "half_life": 138.4, "half_life_unit": "days", "decay_mode": "alpha",
        "daughter_product": "Pb-206",
        "uses_en": "Static eliminators, historical poisoning cases (Litvinenko)",
        "uses_de": "Statik-Eliminator, historische Vergiftungsfaelle (Litwinenko)",
    },
    "Rn-222": {
        "symbol": "Rn", "name": "Radon-222", "atomic_number": 86, "mass_number": 222,
        "half_life": 3.82, "half_life_unit": "days", "decay_mode": "alpha",
        "daughter_product": "Po-218",
        "uses_en": "Indoor radiation hazard, geological tracing",
        "uses_de": "Radonbelastung in Gebaeuden, geologische Verfolgung",
    },
    "Ra-226": {
        "symbol": "Ra", "name": "Radium-226", "atomic_number": 88, "mass_number": 226,
        "half_life": 1600, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Rn-222",
        "uses_en": "Historical luminous paint, cancer treatment (historical)",
        "uses_de": "Historische Leuchtfarbe, Krebsbehandlung (historisch)",
    },
    "Th-230": {
        "symbol": "Th", "name": "Thorium-230", "atomic_number": 90, "mass_number": 230,
        "half_life": 75380, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Ra-226",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "Th-232": {
        "symbol": "Th", "name": "Thorium-232", "atomic_number": 90, "mass_number": 232,
        "half_life": 1.405e10, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Ra-228",
        "uses_en": "Potential nuclear fuel (thorium cycle), gas mantles",
        "uses_de": "Potentieller Kernbrennstoff (Thoriumzyklus), Gasstruempfe",
    },
    "Th-234": {
        "symbol": "Th", "name": "Thorium-234", "atomic_number": 90, "mass_number": 234,
        "half_life": 24.1, "half_life_unit": "days", "decay_mode": "beta_minus",
        "daughter_product": "Pa-234",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "Pa-234": {
        "symbol": "Pa", "name": "Protactinium-234", "atomic_number": 91, "mass_number": 234,
        "half_life": 6.7, "half_life_unit": "hours", "decay_mode": "beta_minus",
        "daughter_product": "U-234",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "U-234": {
        "symbol": "U", "name": "Uranium-234", "atomic_number": 92, "mass_number": 234,
        "half_life": 245500, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Th-230",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "U-235": {
        "symbol": "U", "name": "Uranium-235", "atomic_number": 92, "mass_number": 235,
        "half_life": 7.04e8, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Th-231",
        "uses_en": "Fissile nuclear fuel, atomic weapons",
        "uses_de": "Spaltbarer Kernbrennstoff, Atomwaffen",
    },
    "U-238": {
        "symbol": "U", "name": "Uranium-238", "atomic_number": 92, "mass_number": 238,
        "half_life": 4.468e9, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Th-234",
        "uses_en": "Nuclear fuel, depleted uranium armor, geological dating",
        "uses_de": "Kernbrennstoff, abgereichertes Uran, geologische Datierung",
    },
    "Pu-239": {
        "symbol": "Pu", "name": "Plutonium-239", "atomic_number": 94, "mass_number": 239,
        "half_life": 24110, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "U-235",
        "uses_en": "Nuclear weapons, MOX fuel, RTG power",
        "uses_de": "Kernwaffen, MOX-Brennstoff, RTG-Energiequelle",
    },
    "Am-241": {
        "symbol": "Am", "name": "Americium-241", "atomic_number": 95, "mass_number": 241,
        "half_life": 432.2, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Np-237",
        "uses_en": "Smoke detectors, industrial gauging",
        "uses_de": "Rauchmelder, Industriemessung",
    },
    # --- Thorium-232 decay chain intermediates ---
    "Ra-228": {
        "symbol": "Ra", "name": "Radium-228", "atomic_number": 88, "mass_number": 228,
        "half_life": 5.75, "half_life_unit": "years", "decay_mode": "beta_minus",
        "daughter_product": "Ac-228",
        "uses_en": "Thorium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe",
    },
    "Ac-228": {
        "symbol": "Ac", "name": "Actinium-228", "atomic_number": 89, "mass_number": 228,
        "half_life": 6.15, "half_life_unit": "hours", "decay_mode": "beta_minus",
        "daughter_product": "Th-228",
        "uses_en": "Thorium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe",
    },
    "Th-228": {
        "symbol": "Th", "name": "Thorium-228", "atomic_number": 90, "mass_number": 228,
        "half_life": 1.912, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Ra-224",
        "uses_en": "Thorium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe",
    },
    "Ra-224": {
        "symbol": "Ra", "name": "Radium-224", "atomic_number": 88, "mass_number": 224,
        "half_life": 3.66, "half_life_unit": "days", "decay_mode": "alpha",
        "daughter_product": "Rn-220",
        "uses_en": "Thorium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe",
    },
    "Rn-220": {
        "symbol": "Rn", "name": "Radon-220", "atomic_number": 86, "mass_number": 220,
        "half_life": 55.6, "half_life_unit": "seconds", "decay_mode": "alpha",
        "daughter_product": "Po-216",
        "uses_en": "Thorium decay chain intermediate (thoron gas)",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe (Thoron)",
    },
    "Po-216": {
        "symbol": "Po", "name": "Polonium-216", "atomic_number": 84, "mass_number": 216,
        "half_life": 0.145, "half_life_unit": "seconds", "decay_mode": "alpha",
        "daughter_product": "Pb-212",
        "uses_en": "Thorium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe",
    },
    "Pb-212": {
        "symbol": "Pb", "name": "Lead-212", "atomic_number": 82, "mass_number": 212,
        "half_life": 10.64, "half_life_unit": "hours", "decay_mode": "beta_minus",
        "daughter_product": "Bi-212",
        "uses_en": "Thorium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe",
    },
    "Bi-212": {
        "symbol": "Bi", "name": "Bismuth-212", "atomic_number": 83, "mass_number": 212,
        "half_life": 60.55, "half_life_unit": "minutes", "decay_mode": "beta_minus/alpha",
        "daughter_product": "Po-212",
        "uses_en": "Thorium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe",
    },
    "Po-212": {
        "symbol": "Po", "name": "Polonium-212", "atomic_number": 84, "mass_number": 212,
        "half_life": 0.299e-6, "half_life_unit": "seconds", "decay_mode": "alpha",
        "daughter_product": "Pb-208",
        "uses_en": "Thorium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Thorium-Zerfallsreihe",
    },
    "Pb-208": {
        "symbol": "Pb", "name": "Lead-208", "atomic_number": 82, "mass_number": 208,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product of Th-232 decay chain",
        "uses_de": "Stabiles Endprodukt der Thorium-232-Zerfallsreihe",
    },
    # --- U-238 decay chain intermediates ---
    "Po-218": {
        "symbol": "Po", "name": "Polonium-218", "atomic_number": 84, "mass_number": 218,
        "half_life": 3.10, "half_life_unit": "minutes", "decay_mode": "alpha",
        "daughter_product": "Pb-214",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "Pb-214": {
        "symbol": "Pb", "name": "Lead-214", "atomic_number": 82, "mass_number": 214,
        "half_life": 26.8, "half_life_unit": "minutes", "decay_mode": "beta_minus",
        "daughter_product": "Bi-214",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "Bi-214": {
        "symbol": "Bi", "name": "Bismuth-214", "atomic_number": 83, "mass_number": 214,
        "half_life": 19.9, "half_life_unit": "minutes", "decay_mode": "beta_minus",
        "daughter_product": "Po-214",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "Po-214": {
        "symbol": "Po", "name": "Polonium-214", "atomic_number": 84, "mass_number": 214,
        "half_life": 164.3e-6, "half_life_unit": "seconds", "decay_mode": "alpha",
        "daughter_product": "Pb-210",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "Pb-210": {
        "symbol": "Pb", "name": "Lead-210", "atomic_number": 82, "mass_number": 210,
        "half_life": 22.2, "half_life_unit": "years", "decay_mode": "beta_minus",
        "daughter_product": "Bi-210",
        "uses_en": "Uranium decay chain intermediate, environmental dating",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe, Umweltdatierung",
    },
    "Bi-210": {
        "symbol": "Bi", "name": "Bismuth-210", "atomic_number": 83, "mass_number": 210,
        "half_life": 5.01, "half_life_unit": "days", "decay_mode": "beta_minus",
        "daughter_product": "Po-210",
        "uses_en": "Uranium decay chain intermediate",
        "uses_de": "Zwischenprodukt der Uran-Zerfallsreihe",
    },
    "Pb-206": {
        "symbol": "Pb", "name": "Lead-206", "atomic_number": 82, "mass_number": 206,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Stable end product of U-238 decay chain",
        "uses_de": "Stabiles Endprodukt der Uran-238-Zerfallsreihe",
    },
    # Np-237 (Am-241 daughter)
    "Np-237": {
        "symbol": "Np", "name": "Neptunium-237", "atomic_number": 93, "mass_number": 237,
        "half_life": 2.144e6, "half_life_unit": "years", "decay_mode": "alpha",
        "daughter_product": "Pa-233",
        "uses_en": "Precursor to Pu-238 production",
        "uses_de": "Vorstufe zur Pu-238-Herstellung",
    },
    "He-3": {
        "symbol": "He", "name": "Helium-3", "atomic_number": 2, "mass_number": 3,
        "half_life": None, "half_life_unit": "stable", "decay_mode": "stable",
        "daughter_product": None,
        "uses_en": "Neutron detection, potential fusion fuel",
        "uses_de": "Neutronendetektion, potentieller Fusionsbrennstoff",
    },
}


# ───────────────────────────── Radioactive Decay Calculator ─────────────────────────────

def calculate_decay(
    initial_amount: float,
    half_life: float,
    time: float,
    half_life_unit: str = "years",
) -> dict:
    """N = N0 * (1/2)^(t / t_half)"""
    if half_life <= 0:
        return {"error": "Half-life must be positive"}
    if initial_amount < 0:
        return {"error": "Initial amount must be non-negative"}
    if time < 0:
        return {"error": "Time must be non-negative"}

    number_of_half_lives = time / half_life
    remaining_amount = initial_amount * (0.5 ** number_of_half_lives)
    fraction_remaining = remaining_amount / initial_amount if initial_amount > 0 else 0
    decay_constant = LN2 / half_life  # lambda = ln2 / t_half

    # Generate decay curve — 200 points up to max(time, 5*half_life)
    max_t = max(time, 5 * half_life)
    n_points = 200
    curve = []
    for i in range(n_points + 1):
        t_i = (i / n_points) * max_t
        amt = initial_amount * (0.5 ** (t_i / half_life))
        curve.append({"time": round(t_i, 6), "amount": round(amt, 6)})

    # Mark half-life points
    half_life_marks = []
    n_marks = min(int(max_t / half_life) + 1, 10)
    for n in range(1, n_marks + 1):
        t_mark = n * half_life
        if t_mark <= max_t:
            amt = initial_amount * (0.5 ** n)
            half_life_marks.append({
                "half_life_number": n,
                "time": round(t_mark, 6),
                "amount": round(amt, 6),
            })

    return {
        "initial_amount": initial_amount,
        "remaining_amount": round(remaining_amount, 6),
        "fraction_remaining": round(fraction_remaining, 6),
        "percent_remaining": round(fraction_remaining * 100, 4),
        "percent_decayed": round((1 - fraction_remaining) * 100, 4),
        "number_of_half_lives": round(number_of_half_lives, 6),
        "decay_constant": round(decay_constant, 10),
        "half_life": half_life,
        "half_life_unit": half_life_unit,
        "time": time,
        "curve": curve,
        "half_life_marks": half_life_marks,
    }


# ───────────────────────────── Identify Decay Type ─────────────────────────────

def identify_decay_type(parent_z: int, parent_a: int, daughter_z: int, daughter_a: int) -> dict:
    """Identify if alpha, beta-minus, beta-plus, or gamma decay."""
    dz = daughter_z - parent_z
    da = daughter_a - parent_a

    if dz == -2 and da == -4:
        return {
            "decay_type": "alpha",
            "symbol": "\u03b1",
            "description_en": "Alpha decay: emits a helium-4 nucleus (2p + 2n)",
            "description_de": "Alphazerfall: sendet einen Helium-4-Kern aus (2p + 2n)",
            "particle": "He-4",
            "delta_z": -2,
            "delta_a": -4,
        }
    elif dz == 1 and da == 0:
        return {
            "decay_type": "beta_minus",
            "symbol": "\u03b2\u207b",
            "description_en": "Beta-minus decay: neutron converts to proton, emitting electron and antineutrino",
            "description_de": "Beta-minus-Zerfall: Neutron wandelt sich in Proton um, sendet Elektron und Antineutrino aus",
            "particle": "e\u207b + \u0305\u03bd_e",
            "delta_z": 1,
            "delta_a": 0,
        }
    elif dz == -1 and da == 0:
        return {
            "decay_type": "beta_plus",
            "symbol": "\u03b2\u207a",
            "description_en": "Beta-plus decay: proton converts to neutron, emitting positron and neutrino",
            "description_de": "Beta-plus-Zerfall: Proton wandelt sich in Neutron um, sendet Positron und Neutrino aus",
            "particle": "e\u207a + \u03bd_e",
            "delta_z": -1,
            "delta_a": 0,
        }
    elif dz == 0 and da == 0:
        return {
            "decay_type": "gamma",
            "symbol": "\u03b3",
            "description_en": "Gamma decay: nucleus releases energy as a high-energy photon",
            "description_de": "Gammazerfall: Kern gibt Energie als hochenergetisches Photon ab",
            "particle": "\u03b3",
            "delta_z": 0,
            "delta_a": 0,
        }
    else:
        return {
            "decay_type": "unknown",
            "symbol": "?",
            "description_en": f"Unknown decay: \u0394Z={dz}, \u0394A={da}",
            "description_de": f"Unbekannter Zerfall: \u0394Z={dz}, \u0394A={da}",
            "particle": "unknown",
            "delta_z": dz,
            "delta_a": da,
        }


# ───────────────────────────── Decay Chains ─────────────────────────────

# Explicit chains mapping: isotope_id -> list of (isotope_id, decay_mode)
_U238_CHAIN = [
    ("U-238", "alpha"),
    ("Th-234", "beta_minus"),
    ("Pa-234", "beta_minus"),
    ("U-234", "alpha"),
    ("Th-230", "alpha"),
    ("Ra-226", "alpha"),
    ("Rn-222", "alpha"),
    ("Po-218", "alpha"),
    ("Pb-214", "beta_minus"),
    ("Bi-214", "beta_minus"),
    ("Po-214", "alpha"),
    ("Pb-210", "beta_minus"),
    ("Bi-210", "beta_minus"),
    ("Po-210", "alpha"),
    ("Pb-206", "stable"),
]

_TH232_CHAIN = [
    ("Th-232", "alpha"),
    ("Ra-228", "beta_minus"),
    ("Ac-228", "beta_minus"),
    ("Th-228", "alpha"),
    ("Ra-224", "alpha"),
    ("Rn-220", "alpha"),
    ("Po-216", "alpha"),
    ("Pb-212", "beta_minus"),
    ("Bi-212", "beta_minus"),
    ("Po-212", "alpha"),
    ("Pb-208", "stable"),
]

DECAY_CHAINS: dict[str, list[tuple[str, str]]] = {
    "U-238": _U238_CHAIN,
    "Th-232": _TH232_CHAIN,
}


def get_decay_chain(isotope_id: str) -> Optional[list[dict]]:
    """Follow the decay chain until a stable isotope is reached."""
    chain_data = DECAY_CHAINS.get(isotope_id)
    if chain_data is None:
        return None

    result = []
    for i, (iso_id, decay_mode) in enumerate(chain_data):
        iso = ISOTOPES.get(iso_id, {})
        entry = {
            "step": i,
            "isotope_id": iso_id,
            "symbol": iso.get("symbol", "?"),
            "name": iso.get("name", iso_id),
            "atomic_number": iso.get("atomic_number"),
            "mass_number": iso.get("mass_number"),
            "half_life": iso.get("half_life"),
            "half_life_unit": iso.get("half_life_unit", ""),
            "decay_mode": decay_mode,
            "is_stable": decay_mode == "stable",
        }
        result.append(entry)

    return result


def get_available_chains() -> list[str]:
    """Return IDs of isotopes that have known decay chains."""
    return list(DECAY_CHAINS.keys())


# ───────────────────────────── Binding Energy ─────────────────────────────

def calculate_binding_energy(z: int, a: int) -> dict:
    """Calculate nuclear binding energy using the semi-empirical mass formula (Weizsaecker)."""
    if a <= 0 or z <= 0 or z > a:
        return {"error": "Invalid Z or A values"}

    n = a - z  # neutron number

    # Volume term
    be_volume = _aV * a

    # Surface term
    be_surface = _aS * (a ** (2.0 / 3.0))

    # Coulomb term
    be_coulomb = _aC * z * (z - 1) / (a ** (1.0 / 3.0))

    # Asymmetry term
    be_asymmetry = _aA * ((a - 2 * z) ** 2) / a

    # Pairing term
    if z % 2 == 0 and n % 2 == 0:
        delta = _aP / (a ** 0.5)  # even-even
    elif z % 2 == 1 and n % 2 == 1:
        delta = -_aP / (a ** 0.5)  # odd-odd
    else:
        delta = 0.0  # even-odd or odd-even

    total_be = be_volume - be_surface - be_coulomb - be_asymmetry + delta
    be_per_nucleon = total_be / a if a > 0 else 0

    # Mass defect in amu (1 amu = 931.494 MeV/c^2)
    mass_defect_mev = total_be
    mass_defect_amu = total_be / 931.494

    return {
        "z": z,
        "a": a,
        "n": n,
        "total_binding_energy_mev": round(total_be, 3),
        "binding_energy_per_nucleon_mev": round(be_per_nucleon, 4),
        "mass_defect_amu": round(mass_defect_amu, 6),
        "mass_defect_mev": round(mass_defect_mev, 3),
        "terms": {
            "volume": round(be_volume, 3),
            "surface": round(-be_surface, 3),
            "coulomb": round(-be_coulomb, 3),
            "asymmetry": round(-be_asymmetry, 3),
            "pairing": round(delta, 3),
        },
    }


def get_be_per_nucleon_curve() -> list[dict]:
    """Generate BE/nucleon vs A for the famous curve (selected stable nuclei)."""
    # Representative stable nuclei (Z, A, name)
    nuclei = [
        (1, 2, "H-2"), (1, 3, "H-3"), (2, 3, "He-3"), (2, 4, "He-4"),
        (3, 6, "Li-6"), (3, 7, "Li-7"), (4, 9, "Be-9"), (5, 10, "B-10"),
        (5, 11, "B-11"), (6, 12, "C-12"), (7, 14, "N-14"), (8, 16, "O-16"),
        (9, 19, "F-19"), (10, 20, "Ne-20"), (11, 23, "Na-23"), (12, 24, "Mg-24"),
        (13, 27, "Al-27"), (14, 28, "Si-28"), (15, 31, "P-31"), (16, 32, "S-32"),
        (17, 35, "Cl-35"), (18, 40, "Ar-40"), (19, 39, "K-39"), (20, 40, "Ca-40"),
        (22, 48, "Ti-48"), (24, 52, "Cr-52"), (25, 55, "Mn-55"), (26, 56, "Fe-56"),
        (27, 59, "Co-59"), (28, 58, "Ni-58"), (29, 63, "Cu-63"), (30, 64, "Zn-64"),
        (32, 74, "Ge-74"), (34, 80, "Se-80"), (36, 84, "Kr-84"), (38, 88, "Sr-88"),
        (40, 90, "Zr-90"), (42, 98, "Mo-98"), (44, 102, "Ru-102"), (46, 106, "Pd-106"),
        (48, 114, "Cd-114"), (50, 120, "Sn-120"), (52, 130, "Te-130"),
        (54, 132, "Xe-132"), (56, 138, "Ba-138"), (58, 140, "Ce-140"),
        (60, 142, "Nd-142"), (62, 152, "Sm-152"), (64, 158, "Gd-158"),
        (66, 164, "Dy-164"), (68, 168, "Er-168"), (70, 174, "Yb-174"),
        (72, 180, "Hf-180"), (74, 184, "W-184"), (76, 192, "Os-192"),
        (78, 195, "Pt-195"), (79, 197, "Au-197"), (80, 202, "Hg-202"),
        (82, 208, "Pb-208"), (83, 209, "Bi-209"), (90, 232, "Th-232"),
        (92, 235, "U-235"), (92, 238, "U-238"),
    ]
    points = []
    for z, a, label in nuclei:
        result = calculate_binding_energy(z, a)
        if "error" not in result:
            points.append({
                "a": a,
                "z": z,
                "label": label,
                "be_per_nucleon": result["binding_energy_per_nucleon_mev"],
            })
    return points


# ───────────────────────────── Isotope Accessors ─────────────────────────────

def get_all_isotopes() -> list[dict]:
    """Return all isotopes with their id."""
    result = []
    for iso_id, iso in ISOTOPES.items():
        entry = {"id": iso_id, **iso}
        result.append(entry)
    return result


def get_isotope(isotope_id: str) -> Optional[dict]:
    """Return a single isotope by id."""
    iso = ISOTOPES.get(isotope_id)
    if iso is None:
        return None
    return {"id": isotope_id, **iso}
