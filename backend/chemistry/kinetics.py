"""Chemical kinetics calculators: rate laws, Arrhenius equation, half-life."""

import math


def arrhenius(a: float, ea_kj: float, t_kelvin: float) -> dict:
    """
    Arrhenius equation: k = A * exp(-Ea / RT)
    a: pre-exponential factor (frequency factor)
    ea_kj: activation energy in kJ/mol
    t_kelvin: temperature in Kelvin
    """
    R = 8.314  # J/(mol·K)
    ea_j = ea_kj * 1000
    exponent = -ea_j / (R * t_kelvin)
    k = a * math.exp(exponent)
    return {
        "k": k,
        "a": a,
        "ea_kj": ea_kj,
        "t_kelvin": t_kelvin,
        "exponent": round(exponent, 4),
        "formula": f"k = {a} × exp({round(exponent, 2)}) = {k:.6g}",
    }


def arrhenius_two_temps(ea_kj: float, k1: float, t1: float, t2: float) -> dict:
    """
    Find k2 at temperature T2 given k1 at T1.
    ln(k2/k1) = -(Ea/R)(1/T2 - 1/T1)
    """
    R = 8.314
    ea_j = ea_kj * 1000
    ln_ratio = -(ea_j / R) * (1/t2 - 1/t1)
    k2 = k1 * math.exp(ln_ratio)
    ratio = k2 / k1
    return {
        "k1": k1, "t1": t1,
        "k2": k2, "t2": t2,
        "ea_kj": ea_kj,
        "ratio": round(ratio, 4),
        "explanation_en": f"At {t2}K, the rate constant is {ratio:.2f}x {'faster' if ratio > 1 else 'slower'} than at {t1}K.",
        "explanation_de": f"Bei {t2}K ist die Geschwindigkeitskonstante {ratio:.2f}x {'schneller' if ratio > 1 else 'langsamer'} als bei {t1}K.",
    }


def half_life(order: int, k: float, initial_conc: float = 1.0) -> dict:
    """
    Calculate half-life for different reaction orders.
    0th order: t1/2 = [A]0 / (2k)
    1st order: t1/2 = ln(2) / k
    2nd order: t1/2 = 1 / (k * [A]0)
    """
    if order == 0:
        t_half = initial_conc / (2 * k) if k > 0 else None
        formula = f"t½ = [A]₀ / 2k = {initial_conc} / (2 × {k})"
        note_en = "Half-life depends on initial concentration (decreases as reaction proceeds)"
        note_de = "Halbwertszeit haengt von der Anfangskonzentration ab (nimmt ab)"
    elif order == 1:
        t_half = math.log(2) / k if k > 0 else None
        formula = f"t½ = ln(2) / k = 0.693 / {k}"
        note_en = "Half-life is constant (independent of concentration)"
        note_de = "Halbwertszeit ist konstant (konzentrationsunabhaengig)"
    elif order == 2:
        t_half = 1 / (k * initial_conc) if k > 0 and initial_conc > 0 else None
        formula = f"t½ = 1 / (k × [A]₀) = 1 / ({k} × {initial_conc})"
        note_en = "Half-life increases as reaction proceeds (inversely proportional to concentration)"
        note_de = "Halbwertszeit nimmt zu (umgekehrt proportional zur Konzentration)"
    else:
        return {"error": "Only orders 0, 1, 2 are supported"}

    return {
        "order": order,
        "k": k,
        "initial_concentration": initial_conc,
        "half_life": round(t_half, 6) if t_half else None,
        "formula": formula,
        "note_en": note_en,
        "note_de": note_de,
    }


def rate_law_calc(order: int, k: float, concentrations: list[float]) -> dict:
    """
    Calculate reaction rate from rate law.
    rate = k * [A]^order (for single reactant)
    rate = k * [A]^a * [B]^b (for multiple reactants with orders)
    """
    if not concentrations:
        return {"error": "At least one concentration required"}

    if len(concentrations) == 1:
        rate = k * (concentrations[0] ** order)
        formula = f"rate = k[A]^{order} = {k} × {concentrations[0]}^{order}"
    else:
        # Assume each reactant is first order
        rate = k
        parts = []
        for i, c in enumerate(concentrations):
            rate *= c
            parts.append(f"[{chr(65+i)}]")
        formula = f"rate = k × {'×'.join(parts)} = {k} × {'×'.join(str(c) for c in concentrations)}"

    return {
        "rate": rate,
        "k": k,
        "order": order,
        "concentrations": concentrations,
        "formula": formula,
        "unit_en": "mol/(L·s)",
        "unit_de": "mol/(L·s)",
    }


def concentration_vs_time(order: int, k: float, initial_conc: float, time_points: int = 50, max_time: float = None) -> dict:
    """Generate concentration vs time data for plotting."""
    if max_time is None:
        # Estimate reasonable max time from half-life
        if order == 0:
            max_time = initial_conc / k if k > 0 else 100
        elif order == 1:
            max_time = 5 * math.log(2) / k if k > 0 else 100
        elif order == 2:
            max_time = 5 / (k * initial_conc) if k > 0 and initial_conc > 0 else 100
        else:
            max_time = 100

    points = []
    for i in range(time_points + 1):
        t = (i / time_points) * max_time
        if order == 0:
            conc = max(0, initial_conc - k * t)
        elif order == 1:
            conc = initial_conc * math.exp(-k * t)
        elif order == 2:
            denom = 1 + k * initial_conc * t
            conc = initial_conc / denom if denom > 0 else 0
        else:
            conc = initial_conc
        points.append({"time": round(t, 4), "concentration": round(conc, 6)})

    return {
        "order": order,
        "k": k,
        "initial_concentration": initial_conc,
        "data": points,
    }
