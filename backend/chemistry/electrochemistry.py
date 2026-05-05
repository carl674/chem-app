"""Electrochemistry service: cell potentials, Nernst equation, electrolysis predictions."""

import math
from data.reduction_potentials import HALF_REACTIONS, HALF_REACTION_MAP

F = 96485  # Faraday constant, C/mol
R = 8.314  # Gas constant, J/(mol·K)


def get_all_half_reactions() -> list[dict]:
    """Return all standard reduction half-reactions."""
    return HALF_REACTIONS


def get_half_reaction(hr_id: str) -> dict | None:
    """Return a single half-reaction by ID."""
    return HALF_REACTION_MAP.get(hr_id)


def calculate_cell_potential(anode_id: str, cathode_id: str) -> dict | None:
    """
    Calculate the standard cell potential for a galvanic cell.
    E°cell = E°cathode - E°anode (both as reduction potentials).
    """
    anode = HALF_REACTION_MAP.get(anode_id)
    cathode = HALF_REACTION_MAP.get(cathode_id)
    if anode is None or cathode is None:
        return None

    e_cell = round(cathode["e0"] - anode["e0"], 4)
    spontaneous = e_cell > 0

    # For balanced overall reaction, find LCM of electrons
    n_a = anode["n_electrons"]
    n_c = cathode["n_electrons"]
    lcm_n = _lcm(n_a, n_c)
    mult_a = lcm_n // n_a
    mult_c = lcm_n // n_c

    # Build reaction strings
    anode_rxn = anode["half_reaction"]
    cathode_rxn = cathode["half_reaction"]

    # Oxidation = reverse of anode reduction
    anode_ox = _reverse_reaction(anode_rxn)

    # Multiply if needed
    anode_display = _multiply_reaction(anode_ox, mult_a) if mult_a > 1 else anode_ox
    cathode_display = _multiply_reaction(cathode_rxn, mult_c) if mult_c > 1 else cathode_rxn

    # delta_G = -nFE° in kJ/mol
    delta_g = round(-lcm_n * F * e_cell / 1000, 2)

    return {
        "e_cell": e_cell,
        "spontaneous": spontaneous,
        "anode": anode,
        "cathode": cathode,
        "anode_reaction": anode_display,
        "cathode_reaction": cathode_display,
        "n_electrons": lcm_n,
        "delta_g_kj": delta_g,
    }


def nernst_equation(e0: float, n: int, q: float, t: float = 298.15) -> dict:
    """
    Apply the Nernst equation: E = E° - (RT / nF) * ln(Q)
    Returns step-by-step intermediate values.
    """
    if q <= 0:
        return {"error": "Q must be positive"}
    if n <= 0:
        return {"error": "n must be positive"}

    rt = R * t
    nf = n * F
    ln_q = math.log(q)
    correction = (rt / nf) * ln_q
    e_cell = e0 - correction

    # Equilibrium constant: K = exp(nFE° / RT)
    try:
        k_eq = math.exp(n * F * e0 / (R * t))
    except OverflowError:
        k_eq = float('inf')

    return {
        "e0": e0,
        "n": n,
        "q": q,
        "t": t,
        "R": R,
        "F": F,
        "rt": round(rt, 4),
        "nf": round(nf, 4),
        "ln_q": round(ln_q, 6),
        "correction": round(correction, 6),
        "e_cell": round(e_cell, 6),
        "k_eq": k_eq if k_eq != float('inf') else "Infinity",
    }


def predict_electrolysis(species_ids: list[str]) -> dict | None:
    """
    Given a list of half-reaction IDs present in solution,
    predict which species gets reduced at cathode (highest E°)
    and which gets oxidized at anode (lowest E°).
    """
    species = [HALF_REACTION_MAP[sid] for sid in species_ids if sid in HALF_REACTION_MAP]
    if len(species) < 2:
        return None

    # Cathode: species with highest reduction potential gets reduced
    cathode = max(species, key=lambda s: s["e0"])
    # Anode: species with lowest reduction potential gets oxidized
    anode = min(species, key=lambda s: s["e0"])

    return {
        "cathode_species": cathode,
        "anode_species": anode,
        "cathode_reaction": cathode["half_reaction"],
        "anode_reaction": _reverse_reaction(anode["half_reaction"]),
    }


# --- Helpers ---

def _gcd(a: int, b: int) -> int:
    while b:
        a, b = b, a % b
    return a


def _lcm(a: int, b: int) -> int:
    return abs(a * b) // _gcd(a, b)


def _reverse_reaction(rxn: str) -> str:
    """Reverse a reaction string: swap left and right of ->."""
    if " -> " in rxn:
        left, right = rxn.split(" -> ", 1)
        return f"{right} -> {left}"
    return rxn


def _multiply_reaction(rxn: str, factor: int) -> str:
    """Prefix the reaction with a multiplier note."""
    if factor == 1:
        return rxn
    return f"{factor} x [{rxn}]"
