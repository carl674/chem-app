ENTHALPY_CONCEPTS = {
    "definition": {
        "name_en": "What is Enthalpy (H)?", "name_de": "Was ist Enthalpie (H)?",
        "explanation_en": "Enthalpy is the total heat content of a system at constant pressure. We can't measure H directly, but we CAN measure the CHANGE in enthalpy (\u0394H) during a reaction. \u0394H tells us: did the reaction release heat (exothermic) or absorb heat (endothermic)?",
        "explanation_de": "Enthalpie ist der gesamte Waermeinhalt eines Systems bei konstantem Druck. Wir koennen H nicht direkt messen, aber wir KOENNEN die AENDERUNG der Enthalpie (\u0394H) waehrend einer Reaktion messen. \u0394H sagt uns: hat die Reaktion Waerme abgegeben (exotherm) oder aufgenommen (endotherm)?",
        "formula": "\u0394H = H_products - H_reactants",
        "analogy_en": "Think of enthalpy like a bank account for heat energy. \u0394H negative = you withdrew energy (exothermic, feels warm). \u0394H positive = you deposited energy (endothermic, feels cold).",
        "analogy_de": "Stell dir Enthalpie wie ein Bankkonto fuer Waermeenergie vor. \u0394H negativ = du hast Energie abgehoben (exotherm, fuehlt sich warm an). \u0394H positiv = du hast Energie eingezahlt (endotherm, fuehlt sich kalt an).",
    },
    "exothermic": {
        "name_en": "Exothermic Reactions (\u0394H < 0)", "name_de": "Exotherme Reaktionen (\u0394H < 0)",
        "explanation_en": "The products have LESS energy than the reactants. The extra energy is released as HEAT to the surroundings. The reaction vessel gets WARM. \u0394H is NEGATIVE.",
        "explanation_de": "Die Produkte haben WENIGER Energie als die Edukte. Die ueberschuessige Energie wird als WAERME an die Umgebung abgegeben. Das Reaktionsgefaess wird WARM. \u0394H ist NEGATIV.",
        "examples": [
            {"reaction": "CH4 + 2O2 \u2192 CO2 + 2H2O", "delta_h": -890.4, "name_en": "Combustion of methane (burning natural gas)", "name_de": "Verbrennung von Methan (Erdgasverbrennung)"},
            {"reaction": "2H2 + O2 \u2192 2H2O", "delta_h": -571.6, "name_en": "Hydrogen combustion (rocket fuel!)", "name_de": "Wasserstoffverbrennung (Raketentreibstoff!)"},
            {"reaction": "HCl + NaOH \u2192 NaCl + H2O", "delta_h": -57.1, "name_en": "Neutralization (acid + base)", "name_de": "Neutralisation (Saeure + Base)"},
            {"reaction": "C + O2 \u2192 CO2", "delta_h": -393.5, "name_en": "Burning coal", "name_de": "Kohleverbrennung"},
            {"reaction": "Fe2O3 + 2Al \u2192 Al2O3 + 2Fe", "delta_h": -851.5, "name_en": "Thermite reaction (so hot it melts iron!)", "name_de": "Thermitreaktion (so heiss dass Eisen schmilzt!)"},
            {"reaction": "Na + H2O \u2192 NaOH + \u00bdH2", "delta_h": -184.0, "name_en": "Sodium in water (explosive!)", "name_de": "Natrium in Wasser (explosiv!)"},
            {"reaction": "CaO + H2O \u2192 Ca(OH)2", "delta_h": -65.2, "name_en": "Quicklime + water (very hot!)", "name_de": "Branntkalk + Wasser (sehr heiss!)"},
        ],
        "everyday_en": ["Hand warmers (iron oxidation)", "Burning wood/gas/candles", "Instant hot packs (CaCl2 + water)", "Your body digesting food", "Concrete setting"],
        "everyday_de": ["Handwaermer (Eisenoxidation)", "Holz/Gas/Kerzen verbrennen", "Sofort-Waermepackungen (CaCl2 + Wasser)", "Koerper verdaut Nahrung", "Beton aushaerten"],
    },
    "endothermic": {
        "name_en": "Endothermic Reactions (\u0394H > 0)", "name_de": "Endotherme Reaktionen (\u0394H > 0)",
        "explanation_en": "The products have MORE energy than the reactants. Energy is ABSORBED from the surroundings as heat. The reaction vessel gets COLD. \u0394H is POSITIVE.",
        "explanation_de": "Die Produkte haben MEHR Energie als die Edukte. Energie wird aus der Umgebung als Waerme AUFGENOMMEN. Das Reaktionsgefaess wird KALT. \u0394H ist POSITIV.",
        "examples": [
            {"reaction": "NaHCO3 + citric acid \u2192 ...", "delta_h": 20.0, "name_en": "Baking soda + citric acid (cold fizzy reaction!)", "name_de": "Backpulver + Zitronensaeure (kalte sprudelnde Reaktion!)"},
            {"reaction": "Ba(OH)2 + 2NH4SCN \u2192 Ba(SCN)2 + 2H2O + 2NH3", "delta_h": 170.0, "name_en": "Barium hydroxide + ammonium thiocyanate (freezes water on the beaker!)", "name_de": "Bariumhydroxid + Ammoniumthiocyanat (friert Wasser am Becherglas ein!)"},
            {"reaction": "H2O(l) \u2192 H2O(g)", "delta_h": 44.0, "name_en": "Evaporation of water", "name_de": "Verdampfung von Wasser"},
            {"reaction": "2H2O \u2192 2H2 + O2", "delta_h": 571.6, "name_en": "Electrolysis of water", "name_de": "Elektrolyse von Wasser"},
            {"reaction": "CaCO3 \u2192 CaO + CO2", "delta_h": 178.0, "name_en": "Decomposition of limestone (needs kiln heat)", "name_de": "Zersetzung von Kalkstein (braucht Ofenhitze)"},
            {"reaction": "6CO2 + 6H2O \u2192 C6H12O6 + 6O2", "delta_h": 2803.0, "name_en": "Photosynthesis (energy from sunlight!)", "name_de": "Photosynthese (Energie vom Sonnenlicht!)"},
        ],
        "everyday_en": ["Instant cold packs (NH4NO3 + water)", "Cooking an egg (needs heat input)", "Melting ice", "Photosynthesis in plants", "Charging a battery"],
        "everyday_de": ["Sofort-Kaeltepackungen (NH4NO3 + Wasser)", "Ei kochen (braucht Waermezufuhr)", "Eis schmelzen", "Photosynthese in Pflanzen", "Akku laden"],
    },
    "energy_diagrams": {
        "name_en": "Energy Diagrams", "name_de": "Energiediagramme",
        "explanation_en": "An energy diagram shows the energy of reactants and products, plus the activation energy (Ea) hump in between. Exothermic: products lower than reactants. Endothermic: products higher than reactants. The hump (transition state) is always above both - that's why reactions need activation energy to start!",
        "explanation_de": "Ein Energiediagramm zeigt die Energie von Edukten und Produkten, plus den Aktivierungsenergie-Berg (Ea) dazwischen. Exotherm: Produkte tiefer als Edukte. Endotherm: Produkte hoeher als Edukte. Der Berg (Uebergangszustand) ist immer ueber beiden - deshalb brauchen Reaktionen Aktivierungsenergie zum Starten!",
    },
    "bond_energies": {
        "name_en": "Bond Energies & \u0394H", "name_de": "Bindungsenergien & \u0394H",
        "explanation_en": "Breaking bonds COSTS energy (endothermic). Making bonds RELEASES energy (exothermic). \u0394H = Energy to break bonds in reactants - Energy released from bonds in products. If more energy released than consumed \u2192 exothermic (\u0394H < 0).",
        "explanation_de": "Bindungen brechen KOSTET Energie (endotherm). Bindungen bilden GIBT Energie frei (exotherm). \u0394H = Energie zum Brechen der Edukbindungen - Energie aus Produktbindungen. Wenn mehr Energie frei wird als verbraucht \u2192 exotherm (\u0394H < 0).",
        "common_bond_energies": [
            {"bond": "C-H", "energy_kj": 413}, {"bond": "C-C", "energy_kj": 348}, {"bond": "C=C", "energy_kj": 614},
            {"bond": "C\u2261C", "energy_kj": 839}, {"bond": "C-O", "energy_kj": 360}, {"bond": "C=O", "energy_kj": 743},
            {"bond": "O-H", "energy_kj": 463}, {"bond": "O=O", "energy_kj": 498}, {"bond": "H-H", "energy_kj": 436},
            {"bond": "N-H", "energy_kj": 391}, {"bond": "N\u2261N", "energy_kj": 941}, {"bond": "C-N", "energy_kj": 305},
            {"bond": "C-Cl", "energy_kj": 339}, {"bond": "H-Cl", "energy_kj": 431}, {"bond": "H-Br", "energy_kj": 366},
            {"bond": "C-F", "energy_kj": 485}, {"bond": "H-F", "energy_kj": 567}, {"bond": "S-H", "energy_kj": 347},
        ],
    },
}

ENTROPY_CONCEPTS = {
    "definition": {
        "name_en": "What is Entropy (S)?", "name_de": "Was ist Entropie (S)?",
        "explanation_en": "Entropy measures DISORDER or RANDOMNESS in a system. More disorder = higher entropy. The universe ALWAYS tends toward more disorder (2nd law of thermodynamics). Think of it: your room naturally gets messy (high entropy) - you need to put in WORK to tidy it (lower entropy).",
        "explanation_de": "Entropie misst UNORDNUNG oder ZUFAELLIGKEIT in einem System. Mehr Unordnung = hoehere Entropie. Das Universum strebt IMMER zu mehr Unordnung (2. Hauptsatz der Thermodynamik). Denk dran: dein Zimmer wird von selbst unordentlich (hohe Entropie) - du musst ARBEIT reinstecken um es aufzuraeumen (niedrige Entropie).",
        "formula": "\u0394S = S_products - S_reactants",
        "analogy_en": "Entropy is like a deck of cards. A new deck (ordered: all suits sorted) has LOW entropy. After shuffling, it's random (HIGH entropy). It's easy to shuffle (increase entropy) but very hard to unshuffle (decrease entropy)!",
        "analogy_de": "Entropie ist wie ein Kartendeck. Ein neues Deck (geordnet: alle Farben sortiert) hat NIEDRIGE Entropie. Nach dem Mischen ist es zufaellig (HOHE Entropie). Mischen ist leicht (Entropie erhoehen), aber Ent-Mischen ist sehr schwer (Entropie verringern)!",
    },
    "factors": {
        "name_en": "What Increases Entropy?", "name_de": "Was erhoeht die Entropie?",
        "factors": [
            {"factor_en": "Solid \u2192 Liquid \u2192 Gas", "factor_de": "Fest \u2192 Fluessig \u2192 Gas", "explanation_en": "Gases have highest entropy (molecules fly freely). Solids have lowest (fixed positions). Melting and boiling INCREASE entropy.", "explanation_de": "Gase haben hoechste Entropie (Molekuele fliegen frei). Feststoffe haben niedrigste (feste Positionen). Schmelzen und Sieden ERHOEHEN die Entropie.", "delta_s_en": "\u0394S > 0 (positive)", "example_en": "Ice melting: H2O(s) \u2192 H2O(l), \u0394S = +22 J/(mol\u00b7K)"},
            {"factor_en": "More molecules of gas", "factor_de": "Mehr Gasmolekuele", "explanation_en": "If a reaction produces MORE gas molecules, entropy increases.", "delta_s_en": "\u0394S > 0", "example_en": "CaCO3(s) \u2192 CaO(s) + CO2(g) \u2014 solid breaks down, gas escapes = more disorder"},
            {"factor_en": "Dissolving a solid", "factor_de": "Feststoff loesen", "explanation_en": "When a crystal dissolves, the ordered lattice breaks apart into freely moving ions/molecules.", "delta_s_en": "\u0394S > 0 (usually)", "example_en": "NaCl(s) \u2192 Na+(aq) + Cl-(aq) \u2014 ordered crystal \u2192 scattered ions"},
            {"factor_en": "Increasing temperature", "factor_de": "Temperatur erhoehen", "explanation_en": "Higher temperature = molecules move faster = more disorder.", "delta_s_en": "\u0394S increases with T"},
            {"factor_en": "More complex molecules", "factor_de": "Komplexere Molekuele", "explanation_en": "Larger molecules with more atoms have more ways to vibrate = higher entropy.", "delta_s_en": "Large molecules > small molecules"},
            {"factor_en": "Mixing different substances", "factor_de": "Verschiedene Stoffe mischen", "explanation_en": "Mixing always increases entropy (more arrangements possible).", "delta_s_en": "\u0394S_mixing > 0 always", "example_en": "Mixing red and blue paint \u2014 easy to mix, impossible to unmix!"},
        ],
    },
    "second_law": {
        "name_en": "2nd Law of Thermodynamics", "name_de": "2. Hauptsatz der Thermodynamik",
        "explanation_en": "The TOTAL entropy of the universe always INCREASES for spontaneous processes. \u0394S_universe = \u0394S_system + \u0394S_surroundings > 0. A reaction can DECREASE entropy of the system if it INCREASES entropy of the surroundings by even more (e.g., exothermic freezing).",
        "explanation_de": "Die GESAMTE Entropie des Universums NIMMT IMMER ZU bei spontanen Prozessen. \u0394S_Universum = \u0394S_System + \u0394S_Umgebung > 0. Eine Reaktion kann die Entropie des Systems VERRINGERN, wenn sie die Entropie der Umgebung um noch mehr ERHOEHT (z.B. exothermes Gefrieren).",
    },
    "third_law": {
        "name_en": "3rd Law of Thermodynamics", "name_de": "3. Hauptsatz der Thermodynamik",
        "explanation_en": "At absolute zero (0 K = -273.15\u00b0C), a perfect crystal has ZERO entropy. Everything is perfectly ordered, no thermal motion. This gives us a starting point to measure absolute entropy values.",
        "explanation_de": "Am absoluten Nullpunkt (0 K = -273,15\u00b0C) hat ein perfekter Kristall NULL Entropie. Alles ist perfekt geordnet, keine Waermebewegung. Das gibt uns einen Startpunkt um absolute Entropiewerte zu messen.",
    },
}

GIBBS_FREE_ENERGY = {
    "definition": {
        "name_en": "Gibbs Free Energy \u2014 The Master Equation", "name_de": "Gibbs-Energie \u2014 Die Hauptgleichung",
        "explanation_en": "\u0394G = \u0394H - T\u0394S. This ONE equation tells you if a reaction will happen spontaneously! \u0394G < 0 \u2192 SPONTANEOUS (reaction goes forward). \u0394G > 0 \u2192 NON-SPONTANEOUS (needs energy input). \u0394G = 0 \u2192 AT EQUILIBRIUM.",
        "explanation_de": "\u0394G = \u0394H - T\u0394S. Diese EINE Gleichung sagt dir ob eine Reaktion spontan ablaeuft! \u0394G < 0 \u2192 SPONTAN (Reaktion laeuft vorwaerts). \u0394G > 0 \u2192 NICHT SPONTAN (braucht Energiezufuhr). \u0394G = 0 \u2192 IM GLEICHGEWICHT.",
        "formula": "\u0394G = \u0394H - T\u0394S",
    },
    "four_cases": [
        {"dh_sign": "-", "ds_sign": "+", "spontaneous_en": "ALWAYS spontaneous (at all temperatures)", "spontaneous_de": "IMMER spontan (bei allen Temperaturen)", "dg_en": "\u0394G always < 0 (both terms favor spontaneity)", "example_en": "Combustion: exothermic + more gas = always goes!", "example_de": "Verbrennung: exotherm + mehr Gas = geht immer!"},
        {"dh_sign": "+", "ds_sign": "-", "spontaneous_en": "NEVER spontaneous (at all temperatures)", "spontaneous_de": "NIE spontan (bei allen Temperaturen)", "dg_en": "\u0394G always > 0 (both terms oppose)", "example_en": "Reverse of combustion: nonspontaneous!", "example_de": "Umkehr der Verbrennung: nicht spontan!"},
        {"dh_sign": "-", "ds_sign": "-", "spontaneous_en": "Spontaneous at LOW temperature", "spontaneous_de": "Spontan bei NIEDRIGER Temperatur", "dg_en": "\u0394G < 0 when T is low (\u0394H dominates)", "example_en": "Freezing water: exothermic but less entropy \u2192 only below 0\u00b0C", "example_de": "Wasser gefrieren: exotherm aber weniger Entropie \u2192 nur unter 0\u00b0C"},
        {"dh_sign": "+", "ds_sign": "+", "spontaneous_en": "Spontaneous at HIGH temperature", "spontaneous_de": "Spontan bei HOHER Temperatur", "dg_en": "\u0394G < 0 when T is high (T\u0394S dominates)", "example_en": "Melting ice: endothermic but more entropy \u2192 only above 0\u00b0C", "example_de": "Eis schmelzen: endotherm aber mehr Entropie \u2192 nur ueber 0\u00b0C"},
    ],
}


def get_enthalpy_concepts():
    return ENTHALPY_CONCEPTS


def get_entropy_concepts():
    return ENTROPY_CONCEPTS


def get_gibbs_energy():
    return GIBBS_FREE_ENERGY
