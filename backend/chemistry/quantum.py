"""Quantum Chemistry module — beginner-friendly quantum numbers, orbitals, concepts."""

# ───────────────────────────── Quantum Numbers ─────────────────────────────

QUANTUM_NUMBERS = {
    "n": {
        "name_en": "Principal Quantum Number (n)", "name_de": "Hauptquantenzahl (n)",
        "description_en": "Determines the energy level/shell. Like the floor number in a building. n = 1 is closest to the nucleus (ground floor), n = 2 is the next floor up, etc.",
        "description_de": "Bestimmt die Energieebene/Schale. Wie die Stockwerksnummer in einem Gebaeude. n = 1 ist am naechsten zum Kern (Erdgeschoss), n = 2 das naechste Stockwerk, usw.",
        "values": "1, 2, 3, 4, ...",
        "determines_en": "Size and energy of the orbital",
        "determines_de": "Groesse und Energie des Orbitals",
        "analogy_en": "Think of it as which neighborhood you live in - closer (n=1) or farther (n=4) from downtown (nucleus)",
        "analogy_de": "Stell dir vor, in welchem Stadtteil du wohnst - naeher (n=1) oder weiter (n=4) vom Zentrum (Kern)",
    },
    "l": {
        "name_en": "Angular Momentum Quantum Number (l)", "name_de": "Nebenquantenzahl (l)",
        "description_en": "Determines the SHAPE of the orbital. l=0 is a sphere (s), l=1 is a dumbbell (p), l=2 is a clover (d), l=3 is complex (f).",
        "description_de": "Bestimmt die FORM des Orbitals. l=0 ist eine Kugel (s), l=1 ist eine Hantel (p), l=2 ist ein Kleeblatt (d), l=3 ist komplex (f).",
        "values": "0 to n-1",
        "shapes": {"0": "s (sphere/Kugel)", "1": "p (dumbbell/Hantel)", "2": "d (clover/Kleeblatt)", "3": "f (complex/komplex)"},
        "analogy_en": "Think of it as the shape of your house - round (s), elongated (p), or multi-lobed (d, f)",
        "analogy_de": "Stell dir die Form deines Hauses vor - rund (s), laenglich (p), oder mehrlappig (d, f)",
    },
    "ml": {
        "name_en": "Magnetic Quantum Number (ml)", "name_de": "Magnetische Quantenzahl (ml)",
        "description_en": "Determines the ORIENTATION of the orbital in space. A p orbital can point in x, y, or z direction.",
        "description_de": "Bestimmt die AUSRICHTUNG des Orbitals im Raum. Ein p-Orbital kann in x-, y- oder z-Richtung zeigen.",
        "values": "-l to +l",
        "analogy_en": "Think of it as which direction your house faces - north, south, east, or west",
        "analogy_de": "Stell dir vor, in welche Richtung dein Haus zeigt - Nord, Sued, Ost oder West",
    },
    "ms": {
        "name_en": "Spin Quantum Number (ms)", "name_de": "Spinquantenzahl (ms)",
        "description_en": "The electron's spin - either 'up' (+1/2) or 'down' (-1/2). Two electrons in the same orbital must have opposite spins (Pauli exclusion principle).",
        "description_de": "Der Spin des Elektrons - entweder 'hoch' (+1/2) oder 'runter' (-1/2). Zwei Elektronen im selben Orbital muessen entgegengesetzten Spin haben (Pauli-Prinzip).",
        "values": "+1/2 or -1/2",
        "analogy_en": "Like two people sharing a room - one sleeps on the top bunk (up), one on the bottom (down)",
        "analogy_de": "Wie zwei Personen in einem Zimmer - einer schlaeft oben (hoch), einer unten (runter) im Etagenbett",
    },
}

# ───────────────────────────── Orbital Shapes ─────────────────────────────

ORBITAL_SHAPES = {
    "1s": {"n": 1, "l": 0, "ml": 0, "shape_en": "Sphere", "shape_de": "Kugel", "nodes": 0, "description_en": "Simple sphere centered on nucleus. The electron is most likely found near the nucleus.", "description_de": "Einfache Kugel um den Kern. Das Elektron befindet sich am wahrscheinlichsten nahe dem Kern."},
    "2s": {"n": 2, "l": 0, "ml": 0, "shape_en": "Larger sphere with 1 node", "shape_de": "Groessere Kugel mit 1 Knoten", "nodes": 1, "description_en": "Like 1s but bigger, with a spherical node (region where electron probability = 0).", "description_de": "Wie 1s aber groesser, mit einem kugelfoermigen Knoten (Bereich wo Elektronenwahrscheinlichkeit = 0)."},
    "2px": {"n": 2, "l": 1, "ml": -1, "shape_en": "Dumbbell along x-axis", "shape_de": "Hantel entlang x-Achse", "nodes": 1, "description_en": "Two lobes pointing along the x-axis with a node at the nucleus.", "description_de": "Zwei Keulen entlang der x-Achse mit einem Knoten am Kern."},
    "2py": {"n": 2, "l": 1, "ml": 0, "shape_en": "Dumbbell along y-axis", "shape_de": "Hantel entlang y-Achse", "nodes": 1},
    "2pz": {"n": 2, "l": 1, "ml": 1, "shape_en": "Dumbbell along z-axis", "shape_de": "Hantel entlang z-Achse", "nodes": 1},
    "3s": {"n": 3, "l": 0, "ml": 0, "shape_en": "Even larger sphere with 2 nodes", "shape_de": "Noch groessere Kugel mit 2 Knoten", "nodes": 2},
    "3px": {"n": 3, "l": 1, "ml": -1, "shape_en": "Larger dumbbell along x", "shape_de": "Groessere Hantel entlang x", "nodes": 2},
    "3py": {"n": 3, "l": 1, "ml": 0, "nodes": 2},
    "3pz": {"n": 3, "l": 1, "ml": 1, "nodes": 2},
    "3dxy": {"n": 3, "l": 2, "ml": -2, "shape_en": "4 lobes between x and y axes", "shape_de": "4 Keulen zwischen x- und y-Achse", "nodes": 2},
    "3dxz": {"n": 3, "l": 2, "ml": -1, "nodes": 2},
    "3dyz": {"n": 3, "l": 2, "ml": 0, "nodes": 2},
    "3dx2y2": {"n": 3, "l": 2, "ml": 1, "shape_en": "4 lobes along x and y axes", "shape_de": "4 Keulen entlang x- und y-Achse", "nodes": 2},
    "3dz2": {"n": 3, "l": 2, "ml": 2, "shape_en": "Donut with 2 lobes along z", "shape_de": "Donut mit 2 Keulen entlang z", "nodes": 2},
}

# ───────────────────────────── Key Concepts ─────────────────────────────

QUANTUM_CONCEPTS = [
    {
        "id": "wave_particle",
        "name_en": "Wave-Particle Duality", "name_de": "Welle-Teilchen-Dualismus",
        "explanation_en": "Electrons behave BOTH as particles AND as waves. It's weird, but it's how nature works! When we shoot electrons through two slits, they create an interference pattern - just like waves in water. But when we detect them, each electron hits as a single point - like a particle.",
        "explanation_de": "Elektronen verhalten sich SOWOHL als Teilchen ALS AUCH als Wellen. Es ist seltsam, aber so funktioniert die Natur! Wenn wir Elektronen durch zwei Spalte schiessen, erzeugen sie ein Interferenzmuster - wie Wellen im Wasser. Aber wenn wir sie messen, trifft jedes Elektron als einzelner Punkt - wie ein Teilchen.",
        "analogy_en": "Imagine a cat that's both sitting AND standing at the same time - until you look at it. That's quantum mechanics!",
        "analogy_de": "Stell dir eine Katze vor die gleichzeitig sitzt UND steht - bis du hinschaust. Das ist Quantenmechanik!",
        "difficulty": "beginner",
    },
    {
        "id": "uncertainty",
        "name_en": "Heisenberg Uncertainty Principle", "name_de": "Heisenbergsche Unschaerferelation",
        "explanation_en": "You can NEVER know both the exact position AND exact speed of an electron at the same time. The more precisely you know where it is, the less you know how fast it's moving, and vice versa. This isn't a limitation of our instruments - it's a fundamental law of nature!",
        "explanation_de": "Du kannst NIEMALS gleichzeitig den genauen Ort UND die genaue Geschwindigkeit eines Elektrons wissen. Je genauer du weisst wo es ist, desto weniger weisst du wie schnell es sich bewegt, und umgekehrt. Das ist keine Beschraenkung unserer Instrumente - es ist ein fundamentales Naturgesetz!",
        "formula": "Deltax . Deltap >= h-bar/2",
        "analogy_en": "Try photographing a hummingbird: sharp photo = you know where it is but not its speed. Blurry photo = you know its speed (from the blur) but not its position.",
        "analogy_de": "Versuch einen Kolibri zu fotografieren: scharfes Foto = du weisst wo er ist, aber nicht seine Geschwindigkeit. Unscharfes Foto = du erkennst die Geschwindigkeit (am Blur), aber nicht die Position.",
        "difficulty": "beginner",
    },
    {
        "id": "orbitals_not_orbits",
        "name_en": "Orbitals are not Orbits!", "name_de": "Orbitale sind keine Umlaufbahnen!",
        "explanation_en": "An ORBITAL is NOT a path the electron follows (that's an orbit, like a planet around the sun). An orbital is a PROBABILITY CLOUD - it shows WHERE the electron is LIKELY to be found. Think of it as a blurry photo of the electron taken over a long time.",
        "explanation_de": "Ein ORBITAL ist NICHT ein Weg den das Elektron nimmt (das waere eine Umlaufbahn, wie ein Planet um die Sonne). Ein Orbital ist eine WAHRSCHEINLICHKEITSWOLKE - es zeigt WO das Elektron WAHRSCHEINLICH zu finden ist. Stell dir ein unscharfes Langzeitfoto des Elektrons vor.",
        "difficulty": "beginner",
    },
    {
        "id": "electron_cloud",
        "name_en": "Electron Probability Cloud", "name_de": "Elektronen-Wahrscheinlichkeitswolke",
        "explanation_en": "If you could take millions of snapshots of an electron's position and overlay them all, you'd get a fuzzy cloud. The cloud is dense where the electron spends most of its time, and thin where it rarely goes. This cloud IS the orbital.",
        "explanation_de": "Wenn du Millionen Schnappschuesse der Elektronenposition machen und ueberlagern koenntest, bekaemst du eine unscharfe Wolke. Die Wolke ist dicht wo das Elektron die meiste Zeit verbringt, und duenn wo es selten ist. Diese Wolke IST das Orbital.",
        "difficulty": "beginner",
    },
    {
        "id": "energy_quantization",
        "name_en": "Energy is Quantized", "name_de": "Energie ist gequantelt",
        "explanation_en": "Electrons can only have SPECIFIC energy values - not anything in between. Like a staircase where you can stand on step 1 or step 2, but not at step 1.5. When an electron jumps between levels, it absorbs or emits a photon of EXACTLY the right energy (= color of light).",
        "explanation_de": "Elektronen koennen nur BESTIMMTE Energiewerte haben - nichts dazwischen. Wie eine Treppe wo du auf Stufe 1 oder Stufe 2 stehen kannst, aber nicht auf Stufe 1,5. Wenn ein Elektron zwischen Ebenen springt, absorbiert oder emittiert es ein Photon mit GENAU der richtigen Energie (= Farbe des Lichts).",
        "analogy_en": "Energy levels are like stairs, not a ramp. You can jump from step to step, but you can't hover between steps.",
        "analogy_de": "Energieebenen sind wie Treppenstufen, keine Rampe. Du kannst von Stufe zu Stufe springen, aber nicht zwischen Stufen schweben.",
        "difficulty": "beginner",
    },
    {
        "id": "aufbau",
        "name_en": "Aufbau Principle", "name_de": "Aufbauprinzip",
        "explanation_en": "Electrons fill orbitals from lowest to highest energy. The filling order: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d... It's like filling seats in a theater - cheapest (lowest energy) seats fill first!",
        "explanation_de": "Elektronen fuellen Orbitale von der niedrigsten zur hoechsten Energie. Reihenfolge: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d... Wie im Theater - die billigsten (niedrigsten Energie) Plaetze fuellen sich zuerst!",
        "difficulty": "beginner",
    },
    {
        "id": "pauli",
        "name_en": "Pauli Exclusion Principle", "name_de": "Pauli-Ausschlussprinzip",
        "explanation_en": "No two electrons in an atom can have the same set of 4 quantum numbers. In practice: each orbital holds a MAXIMUM of 2 electrons, and they must have opposite spins (up/down).",
        "explanation_de": "Keine zwei Elektronen in einem Atom koennen die gleichen 4 Quantenzahlen haben. In der Praxis: jedes Orbital fasst MAXIMAL 2 Elektronen, und sie muessen entgegengesetzten Spin haben (hoch/runter).",
        "difficulty": "beginner",
    },
    {
        "id": "hund",
        "name_en": "Hund's Rule", "name_de": "Hundsche Regel",
        "explanation_en": "When filling orbitals of equal energy (like the three 2p orbitals), electrons spread out first before pairing up. Each orbital gets one electron (all spin up) before any gets a second. Electrons are like people on a bus - they prefer empty seats before sitting next to someone!",
        "explanation_de": "Beim Fuellen energiegleicher Orbitale (wie die drei 2p-Orbitale) verteilen sich Elektronen zuerst bevor sie sich paaren. Jedes Orbital bekommt ein Elektron (alle Spin hoch) bevor eines ein zweites bekommt. Elektronen sind wie Busfahrgaeste - sie bevorzugen leere Sitze!",
        "difficulty": "beginner",
    },
]

# ───────────────────────────── Hydrogen Energy Levels ─────────────────────────────

HYDROGEN_LEVELS = [
    {"n": 1, "energy_ev": -13.6, "shell": "K", "max_electrons": 2},
    {"n": 2, "energy_ev": -3.4, "shell": "L", "max_electrons": 8},
    {"n": 3, "energy_ev": -1.51, "shell": "M", "max_electrons": 18},
    {"n": 4, "energy_ev": -0.85, "shell": "N", "max_electrons": 32},
    {"n": 5, "energy_ev": -0.54, "shell": "O", "max_electrons": 50},
    {"n": 6, "energy_ev": -0.38, "shell": "P", "max_electrons": 72},
]

HYDROGEN_TRANSITIONS = [
    {"from_n": 3, "to_n": 2, "wavelength_nm": 656.3, "color": "#ff0000", "name": "H-alpha", "name_de": "H-alpha"},
    {"from_n": 4, "to_n": 2, "wavelength_nm": 486.1, "color": "#00ccff", "name": "H-beta", "name_de": "H-beta"},
    {"from_n": 5, "to_n": 2, "wavelength_nm": 434.0, "color": "#4400cc", "name": "H-gamma", "name_de": "H-gamma"},
    {"from_n": 6, "to_n": 2, "wavelength_nm": 410.2, "color": "#440088", "name": "H-delta", "name_de": "H-delta"},
]

# ───────────────────────────── API Functions ─────────────────────────────

def get_quantum_numbers():
    return QUANTUM_NUMBERS

def get_orbital_shapes():
    return ORBITAL_SHAPES

def get_quantum_concepts():
    return QUANTUM_CONCEPTS

def get_hydrogen_levels():
    return {
        "levels": HYDROGEN_LEVELS,
        "transitions": HYDROGEN_TRANSITIONS,
    }
