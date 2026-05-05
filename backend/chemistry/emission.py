"""Emission spectra and flame test data for elements."""


FLAME_COLORS = {
    "Li": {"color": "#cc0033", "description_en": "Crimson red", "description_de": "Karminrot"},
    "Na": {"color": "#ffaa00", "description_en": "Intense yellow", "description_de": "Intensiv gelb"},
    "K": {"color": "#cc88ff", "description_en": "Lilac/violet", "description_de": "Lila/violett"},
    "Rb": {"color": "#ff0066", "description_en": "Red-violet", "description_de": "Rot-violett"},
    "Cs": {"color": "#4444ff", "description_en": "Blue-violet", "description_de": "Blau-violett"},
    "Ca": {"color": "#ff4400", "description_en": "Orange-red", "description_de": "Orange-rot"},
    "Sr": {"color": "#ff0000", "description_en": "Bright red", "description_de": "Leuchtend rot"},
    "Ba": {"color": "#88cc44", "description_en": "Yellow-green", "description_de": "Gelbgruen"},
    "Cu": {"color": "#00cc88", "description_en": "Blue-green", "description_de": "Blaugruen"},
    "B": {"color": "#44cc44", "description_en": "Bright green", "description_de": "Leuchtend gruen"},
    "Pb": {"color": "#aabbcc", "description_en": "Pale blue", "description_de": "Blassblau"},
    "Fe": {"color": "#cc8800", "description_en": "Gold/amber", "description_de": "Gold/bernstein"},
    "Mn": {"color": "#cc88ff", "description_en": "Violet", "description_de": "Violett"},
    "Zn": {"color": "#aaffee", "description_en": "Bluish-white", "description_de": "Blaeulich-weiss"},
    "In": {"color": "#4444ff", "description_en": "Indigo blue", "description_de": "Indigoblau"},
    "Tl": {"color": "#44ff44", "description_en": "Pure green", "description_de": "Reines Gruen"},
    "As": {"color": "#4488ff", "description_en": "Blue", "description_de": "Blau"},
    "Se": {"color": "#0088ff", "description_en": "Azure blue", "description_de": "Azurblau"},
}


EMISSION_LINES = {
    "H": {
        "lines": [
            {"wavelength_nm": 656.3, "color": "#ff0000", "name": "H-alpha", "series": "Balmer"},
            {"wavelength_nm": 486.1, "color": "#00ccff", "name": "H-beta", "series": "Balmer"},
            {"wavelength_nm": 434.0, "color": "#4400cc", "name": "H-gamma", "series": "Balmer"},
            {"wavelength_nm": 410.2, "color": "#440088", "name": "H-delta", "series": "Balmer"},
        ],
    },
    "He": {
        "lines": [
            {"wavelength_nm": 587.6, "color": "#ffcc00", "name": "He I"},
            {"wavelength_nm": 501.6, "color": "#00ff44", "name": "He I"},
            {"wavelength_nm": 667.8, "color": "#cc0000", "name": "He I"},
            {"wavelength_nm": 447.1, "color": "#4444ff", "name": "He I"},
        ],
    },
    "Na": {
        "lines": [
            {"wavelength_nm": 589.0, "color": "#ffaa00", "name": "Na D1-line"},
            {"wavelength_nm": 589.6, "color": "#ffaa00", "name": "Na D2-line doublet"},
        ],
    },
    "Ne": {
        "lines": [
            {"wavelength_nm": 640.2, "color": "#ff3300", "name": "Ne I"},
            {"wavelength_nm": 585.2, "color": "#ff8800", "name": "Ne I"},
            {"wavelength_nm": 614.3, "color": "#ff4400", "name": "Ne I"},
            {"wavelength_nm": 703.2, "color": "#cc0000", "name": "Ne I"},
        ],
    },
    "Hg": {
        "lines": [
            {"wavelength_nm": 253.7, "color": "#8800ff", "name": "Hg UV"},
            {"wavelength_nm": 404.7, "color": "#6600cc", "name": "Hg violet"},
            {"wavelength_nm": 435.8, "color": "#0000ff", "name": "Hg blue"},
            {"wavelength_nm": 546.1, "color": "#00cc00", "name": "Hg green"},
            {"wavelength_nm": 577.0, "color": "#cccc00", "name": "Hg yellow"},
        ],
    },
    "Fe": {
        "lines": [
            {"wavelength_nm": 438.4, "color": "#0000ff", "name": "Fe I"},
            {"wavelength_nm": 489.1, "color": "#00aaff", "name": "Fe I"},
            {"wavelength_nm": 495.8, "color": "#00cccc", "name": "Fe I"},
            {"wavelength_nm": 516.7, "color": "#00cc44", "name": "Fe I"},
            {"wavelength_nm": 526.9, "color": "#44cc00", "name": "Fe I"},
            {"wavelength_nm": 532.8, "color": "#88cc00", "name": "Fe I"},
        ],
    },
    "Ca": {
        "lines": [
            {"wavelength_nm": 422.7, "color": "#4400cc", "name": "Ca I"},
            {"wavelength_nm": 443.5, "color": "#2200ff", "name": "Ca I"},
            {"wavelength_nm": 445.5, "color": "#2200ff", "name": "Ca I"},
            {"wavelength_nm": 616.2, "color": "#ff4400", "name": "Ca I"},
            {"wavelength_nm": 646.3, "color": "#ff2200", "name": "Ca I"},
        ],
    },
    "K": {
        "lines": [
            {"wavelength_nm": 766.5, "color": "#880000", "name": "K I"},
            {"wavelength_nm": 769.9, "color": "#880000", "name": "K I doublet"},
            {"wavelength_nm": 404.4, "color": "#6600cc", "name": "K I"},
        ],
    },
    "Cu": {
        "lines": [
            {"wavelength_nm": 510.6, "color": "#00cc88", "name": "Cu I"},
            {"wavelength_nm": 515.3, "color": "#00cc44", "name": "Cu I"},
            {"wavelength_nm": 521.8, "color": "#44cc00", "name": "Cu I"},
            {"wavelength_nm": 578.2, "color": "#cccc00", "name": "Cu I"},
        ],
    },
    "Li": {
        "lines": [
            {"wavelength_nm": 670.8, "color": "#cc0033", "name": "Li I"},
            {"wavelength_nm": 610.4, "color": "#ff4400", "name": "Li I"},
            {"wavelength_nm": 460.3, "color": "#0044ff", "name": "Li I"},
        ],
    },
    "Sr": {
        "lines": [
            {"wavelength_nm": 460.7, "color": "#0044ff", "name": "Sr I"},
            {"wavelength_nm": 474.2, "color": "#0088ff", "name": "Sr I"},
            {"wavelength_nm": 640.8, "color": "#ff3300", "name": "Sr I"},
            {"wavelength_nm": 687.8, "color": "#cc0000", "name": "Sr I"},
            {"wavelength_nm": 707.0, "color": "#aa0000", "name": "Sr I"},
        ],
    },
    "Ba": {
        "lines": [
            {"wavelength_nm": 553.5, "color": "#88cc00", "name": "Ba I"},
            {"wavelength_nm": 614.2, "color": "#ff4400", "name": "Ba II"},
            {"wavelength_nm": 649.7, "color": "#ff2200", "name": "Ba II"},
            {"wavelength_nm": 493.4, "color": "#00ccaa", "name": "Ba II"},
        ],
    },
    "Ar": {
        "lines": [
            {"wavelength_nm": 696.5, "color": "#cc0000", "name": "Ar I"},
            {"wavelength_nm": 706.7, "color": "#aa0000", "name": "Ar I"},
            {"wavelength_nm": 738.4, "color": "#880000", "name": "Ar I"},
            {"wavelength_nm": 750.4, "color": "#880000", "name": "Ar I"},
            {"wavelength_nm": 763.5, "color": "#880000", "name": "Ar I"},
            {"wavelength_nm": 811.5, "color": "#660000", "name": "Ar I"},
        ],
    },
    "O": {
        "lines": [
            {"wavelength_nm": 777.4, "color": "#880000", "name": "O I triplet"},
            {"wavelength_nm": 615.8, "color": "#ff4400", "name": "O I"},
            {"wavelength_nm": 533.0, "color": "#88cc00", "name": "O I"},
            {"wavelength_nm": 436.8, "color": "#0000ff", "name": "O II"},
        ],
    },
}


def wavelength_to_rgb(wavelength_nm: float) -> str:
    """Convert wavelength in nm to hex color string using CIE approximation."""
    w = wavelength_nm
    if w < 380 or w > 780:
        return "#000000"

    # Compute RGB intensity based on wavelength ranges
    if 380 <= w < 440:
        r = -(w - 440) / (440 - 380)
        g = 0.0
        b = 1.0
    elif 440 <= w < 490:
        r = 0.0
        g = (w - 440) / (490 - 440)
        b = 1.0
    elif 490 <= w < 510:
        r = 0.0
        g = 1.0
        b = -(w - 510) / (510 - 490)
    elif 510 <= w < 580:
        r = (w - 510) / (580 - 510)
        g = 1.0
        b = 0.0
    elif 580 <= w < 645:
        r = 1.0
        g = -(w - 645) / (645 - 580)
        b = 0.0
    elif 645 <= w <= 780:
        r = 1.0
        g = 0.0
        b = 0.0
    else:
        r = g = b = 0.0

    # Intensity falloff at edges of visible spectrum
    if 380 <= w < 420:
        factor = 0.3 + 0.7 * (w - 380) / (420 - 380)
    elif 700 < w <= 780:
        factor = 0.3 + 0.7 * (780 - w) / (780 - 700)
    else:
        factor = 1.0

    # Apply gamma correction
    gamma = 0.80
    ri = int(round(255 * (r * factor) ** gamma))
    gi = int(round(255 * (g * factor) ** gamma))
    bi = int(round(255 * (b * factor) ** gamma))

    ri = max(0, min(255, ri))
    gi = max(0, min(255, gi))
    bi = max(0, min(255, bi))

    return f"#{ri:02x}{gi:02x}{bi:02x}"


def get_flame_color(element_symbol: str) -> dict | None:
    """Return flame test data for an element, or None."""
    return FLAME_COLORS.get(element_symbol)


def get_all_flame_colors() -> dict:
    """Return all flame color data."""
    return FLAME_COLORS


def get_emission_spectrum(element_symbol: str) -> dict | None:
    """Return emission spectrum lines for an element, or None."""
    return EMISSION_LINES.get(element_symbol)
