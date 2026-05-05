"""
Chemical Equilibrium & Proton Transfer (Acid-Base Theory) module.
"""

EQUILIBRIUM_CONCEPTS = [
    {
        "id": "what_is_equilibrium",
        "name_en": "What is Chemical Equilibrium?",
        "name_de": "Was ist chemisches Gleichgewicht?",
        "explanation_en": "A reversible reaction reaches equilibrium when the rate of the forward reaction equals the rate of the reverse reaction. The concentrations stop changing — but both reactions are still happening! It's a DYNAMIC balance, not static.",
        "explanation_de": "Eine umkehrbare Reaktion erreicht das Gleichgewicht, wenn die Geschwindigkeit der Hinreaktion gleich der Geschwindigkeit der Rueckreaktion ist. Die Konzentrationen aendern sich nicht mehr — aber beide Reaktionen laufen weiter! Es ist ein DYNAMISCHES Gleichgewicht, nicht statisch.",
        "analogy_en": "Like a swimming pool where water flows in and out at the same rate — the water level stays constant even though water is constantly moving.",
        "analogy_de": "Wie ein Schwimmbecken wo Wasser mit gleicher Rate rein- und rausfliesst — der Wasserstand bleibt konstant, obwohl Wasser staendig fliesst.",
    },
    {
        "id": "equilibrium_constant",
        "name_en": "Equilibrium Constant (K)",
        "name_de": "Gleichgewichtskonstante (K)",
        "explanation_en": "K tells you which side of the reaction is favored at equilibrium. For: aA + bB ⇌ cC + dD, K = [C]^c * [D]^d / [A]^a * [B]^b. If K >> 1: products favored (reaction goes mostly forward). If K << 1: reactants favored (not much product). If K ≈ 1: both sides roughly equal.",
        "explanation_de": "K sagt dir, welche Seite der Reaktion im Gleichgewicht bevorzugt ist. Fuer: aA + bB ⇌ cC + dD, K = [C]^c * [D]^d / [A]^a * [B]^b. Wenn K >> 1: Produkte bevorzugt. Wenn K << 1: Edukte bevorzugt. Wenn K ≈ 1: beide Seiten etwa gleich.",
        "formula": "K = [Products] / [Reactants]",
    },
    {
        "id": "le_chatelier",
        "name_en": "Le Chatelier's Principle",
        "name_de": "Prinzip von Le Chatelier",
        "explanation_en": "If you disturb an equilibrium, it will shift to counteract the change. Add more reactant → equilibrium shifts RIGHT (makes more product). Remove product → shifts RIGHT. Increase temperature for exothermic → shifts LEFT. Increase pressure → shifts toward FEWER gas molecules.",
        "explanation_de": "Wenn du ein Gleichgewicht stoerst, verschiebt es sich um der Aenderung entgegenzuwirken. Mehr Edukt zugeben → Gleichgewicht verschiebt sich nach RECHTS (mehr Produkt). Produkt entfernen → verschiebt sich nach RECHTS. Temperatur erhoehen bei exotherm → verschiebt sich nach LINKS. Druck erhoehen → verschiebt sich zur Seite mit WENIGER Gasmolekuelen.",
        "disturbances": [
            {"change_en": "Add reactant", "change_de": "Edukt zugeben", "shift_en": "→ Right (more product)", "shift_de": "→ Rechts (mehr Produkt)"},
            {"change_en": "Remove product", "change_de": "Produkt entfernen", "shift_en": "→ Right (more product)", "shift_de": "→ Rechts (mehr Produkt)"},
            {"change_en": "Add product", "change_de": "Produkt zugeben", "shift_en": "← Left (more reactant)", "shift_de": "← Links (mehr Edukt)"},
            {"change_en": "Increase temperature (exothermic)", "change_de": "Temperatur erhoehen (exotherm)", "shift_en": "← Left (K decreases)", "shift_de": "← Links (K sinkt)"},
            {"change_en": "Increase temperature (endothermic)", "change_de": "Temperatur erhoehen (endotherm)", "shift_en": "→ Right (K increases)", "shift_de": "→ Rechts (K steigt)"},
            {"change_en": "Increase pressure", "change_de": "Druck erhoehen", "shift_en": "→ Toward fewer gas moles", "shift_de": "→ Zur Seite mit weniger Gasmolen"},
            {"change_en": "Add catalyst", "change_de": "Katalysator zugeben", "shift_en": "No shift! (reaches equilibrium faster)", "shift_de": "Keine Verschiebung! (erreicht Gleichgewicht schneller)"},
        ],
    },
    {
        "id": "reaction_quotient",
        "name_en": "Reaction Quotient (Q)",
        "name_de": "Reaktionsquotient (Q)",
        "explanation_en": "Q has the same formula as K, but calculated at ANY point (not just equilibrium). Compare Q to K: If Q < K → reaction goes forward (need more products). If Q > K → reaction goes backward (need more reactants). If Q = K → at equilibrium!",
        "explanation_de": "Q hat die gleiche Formel wie K, wird aber zu JEDEM Zeitpunkt berechnet (nicht nur im Gleichgewicht). Vergleiche Q mit K: Wenn Q < K → Reaktion laeuft vorwaerts. Wenn Q > K → Reaktion laeuft rueckwaerts. Wenn Q = K → im Gleichgewicht!",
    },
    {
        "id": "kp_kc",
        "name_en": "Kp vs Kc",
        "name_de": "Kp vs Kc",
        "explanation_en": "Kc uses concentrations [mol/L]. Kp uses partial pressures [atm] for gas reactions. They're related: Kp = Kc * (RT)^Δn, where Δn = moles of gas products - moles of gas reactants.",
        "explanation_de": "Kc verwendet Konzentrationen [mol/L]. Kp verwendet Partialdrucke [atm] fuer Gasreaktionen. Sie sind verwandt: Kp = Kc * (RT)^Δn, wobei Δn = Mol gasfoermiger Produkte - Mol gasfoermiger Edukte.",
        "formula": "Kp = Kc * (RT)^Δn",
    },
]

EQUILIBRIUM_EXAMPLES = [
    {
        "id": "n2o4_no2",
        "equation": "N2O4(g) ⇌ 2 NO2(g)",
        "name_en": "Dinitrogen tetroxide decomposition",
        "name_de": "Distickstofftetroxid-Zersetzung",
        "description_en": "Colorless N2O4 ⇌ brown NO2. You can SEE the equilibrium shift! Heat it → more brown (more NO2). Cool it → more colorless (more N2O4). Endothermic forward reaction.",
        "description_de": "Farbloses N2O4 ⇌ braunes NO2. Man kann die Gleichgewichtsverschiebung SEHEN! Erhitzen → brauner (mehr NO2). Kuehlen → farbloser (mehr N2O4). Endotherme Hinreaktion.",
        "k_expression": "K = [NO2]² / [N2O4]",
        "k_value": 4.63e-3,
        "temperature": 298,
        "delta_h": 57.2,
        "type": "endothermic",
    },
    {
        "id": "haber",
        "equation": "N2(g) + 3H2(g) ⇌ 2NH3(g)",
        "name_en": "Haber Process (ammonia synthesis)",
        "name_de": "Haber-Verfahren (Ammoniaksynthese)",
        "description_en": "The most important industrial reaction! Produces fertilizer. Exothermic: ΔH = -92 kJ/mol. Le Chatelier: high pressure (4 moles → 2 moles) and moderate temperature (compromise between rate and equilibrium) with Fe catalyst.",
        "description_de": "Die wichtigste industrielle Reaktion! Produziert Duenger. Exotherm: ΔH = -92 kJ/mol. Le Chatelier: hoher Druck (4 Mol → 2 Mol) und moderate Temperatur (Kompromiss zwischen Geschwindigkeit und Gleichgewicht) mit Fe-Katalysator.",
        "k_expression": "K = [NH3]² / ([N2] * [H2]³)",
        "delta_h": -92.0,
        "type": "exothermic",
    },
    {
        "id": "ester",
        "equation": "CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O",
        "name_en": "Fischer Esterification",
        "name_de": "Fischer-Veresterung",
        "description_en": "Acetic acid + ethanol ⇌ ethyl acetate + water. K ≈ 4. To get more ester: use excess alcohol or remove water (Dean-Stark trap).",
        "description_de": "Essigsaeure + Ethanol ⇌ Ethylacetat + Wasser. K ≈ 4. Fuer mehr Ester: Ueberschuss Alkohol oder Wasser entfernen (Dean-Stark-Falle).",
        "k_value": 4.0,
        "delta_h": -10.0,
        "type": "exothermic",
    },
    {
        "id": "water_autoionization",
        "equation": "2 H2O(l) ⇌ H3O+(aq) + OH-(aq)",
        "name_en": "Water Autoionization",
        "name_de": "Autoprotolyse des Wassers",
        "description_en": "Water can act as both acid AND base! Two water molecules transfer a proton. Kw = [H3O+][OH-] = 10⁻¹⁴ at 25°C. This is why pure water has pH 7. Endothermic: heating water increases Kw.",
        "description_de": "Wasser kann sowohl als Saeure ALS AUCH als Base wirken! Zwei Wassermolekuele uebertragen ein Proton. Kw = [H3O+][OH-] = 10⁻¹⁴ bei 25°C. Deshalb hat reines Wasser pH 7. Endotherm: Erwaermung erhoeht Kw.",
        "k_expression": "Kw = [H3O+] * [OH-]",
        "k_value": 1.0e-14,
        "temperature": 298,
        "delta_h": 55.8,
        "type": "endothermic",
    },
    {
        "id": "co2_h2o",
        "equation": "CO2(g) + H2O(l) ⇌ H2CO3(aq)",
        "name_en": "CO2 dissolving in water",
        "name_de": "CO2-Loesung in Wasser",
        "description_en": "CO2 dissolves in water to form carbonic acid. This is why carbonated drinks are slightly acidic (pH ~3-4). Opening the bottle releases CO2, shifting equilibrium LEFT. Ocean acidification: more atmospheric CO2 → more H2CO3 in oceans.",
        "description_de": "CO2 loest sich in Wasser und bildet Kohlensaeure. Deshalb sind kohlensaeurehaltige Getraenke leicht sauer (pH ~3-4). Flasche oeffnen setzt CO2 frei, Gleichgewicht verschiebt sich nach LINKS. Ozeanversauerung: mehr atmosphaerisches CO2 → mehr H2CO3 in Ozeanen.",
        "k_expression": "K = [H2CO3] / [CO2]",
        "k_value": 1.7e-3,
        "temperature": 298,
        "delta_h": -20.0,
        "type": "exothermic",
    },
    {
        "id": "caco3_solubility",
        "equation": "CaCO3(s) ⇌ Ca²+(aq) + CO3²-(aq)",
        "name_en": "Calcium carbonate solubility",
        "name_de": "Calciumcarbonat-Loeslichkeit",
        "description_en": "Limestone/chalk dissolving. Ksp = 3.4 x 10⁻⁹ (very insoluble!). Add acid → removes CO3²- (forms CO2) → shifts RIGHT → limestone dissolves. This is how caves form! Also how antacids work.",
        "description_de": "Kalkstein/Kreide loest sich. Ksp = 3.4 x 10⁻⁹ (sehr schwerloeslich!). Saeure zugeben → entfernt CO3²- (bildet CO2) → verschiebt sich nach RECHTS → Kalkstein loest sich. So entstehen Hoehlen! So funktionieren auch Antazida.",
        "k_expression": "Ksp = [Ca²+] * [CO3²-]",
        "k_value": 3.4e-9,
        "temperature": 298,
        "delta_h": -12.0,
        "type": "exothermic",
    },
    {
        "id": "chromate_dichromate",
        "equation": "2 CrO4²-(aq) + 2 H+(aq) ⇌ Cr2O7²-(aq) + H2O(l)",
        "name_en": "Chromate/Dichromate equilibrium",
        "name_de": "Chromat/Dichromat-Gleichgewicht",
        "description_en": "Yellow chromate (CrO4²-) ⇌ orange dichromate (Cr2O7²-). Add acid (H+) → shifts RIGHT → turns orange. Add base (OH- removes H+) → shifts LEFT → turns yellow. A beautiful visible equilibrium!",
        "description_de": "Gelbes Chromat (CrO4²-) ⇌ oranges Dichromat (Cr2O7²-). Saeure zugeben (H+) → verschiebt sich nach RECHTS → wird orange. Base zugeben (OH- entfernt H+) → verschiebt sich nach LINKS → wird gelb. Ein wunderbar sichtbares Gleichgewicht!",
        "k_expression": "K = [Cr2O7²-] / ([CrO4²-]² * [H+]²)",
        "k_value": 3.2e14,
        "type": "exothermic",
    },
    {
        "id": "cobalt_chloride",
        "equation": "[Co(H2O)6]²+(aq) + 4 Cl-(aq) ⇌ [CoCl4]²-(aq) + 6 H2O(l)",
        "name_en": "Cobalt chloride color change",
        "name_de": "Cobaltchlorid-Farbwechsel",
        "description_en": "Pink [Co(H2O)6]²+ ⇌ blue [CoCl4]²-. Endothermic forward. Heat → blue. Cool → pink. Add water → pink. Add Cl- → blue. Used in humidity indicator paper (blue=dry, pink=wet)!",
        "description_de": "Rosa [Co(H2O)6]²+ ⇌ blaues [CoCl4]²-. Endotherme Hinreaktion. Erwaermen → blau. Kuehlen → rosa. Wasser zugeben → rosa. Cl- zugeben → blau. Wird als Feuchtindikatorpapier verwendet (blau=trocken, rosa=feucht)!",
        "k_expression": "K = [CoCl4²-] / ([Co(H2O)6²+] * [Cl-]⁴)",
        "delta_h": 50.0,
        "type": "endothermic",
    },
]

ACID_BASE_THEORIES = {
    "arrhenius": {
        "name_en": "Arrhenius Theory (1884)",
        "name_de": "Arrhenius-Theorie (1884)",
        "acid_en": "Acid = produces H+ ions in water",
        "acid_de": "Saeure = erzeugt H+-Ionen in Wasser",
        "base_en": "Base = produces OH- ions in water",
        "base_de": "Base = erzeugt OH--Ionen in Wasser",
        "limitation_en": "Only works in water! Can't explain NH3 as a base (no OH in formula).",
        "limitation_de": "Funktioniert nur in Wasser! Kann NH3 als Base nicht erklaeren (kein OH in der Formel).",
        "example_en": "HCl → H+ + Cl- (acid) | NaOH → Na+ + OH- (base)",
    },
    "bronsted_lowry": {
        "name_en": "Bronsted-Lowry Theory (1923)",
        "name_de": "Bronsted-Lowry-Theorie (1923)",
        "acid_en": "Acid = PROTON DONOR (gives away H+)",
        "acid_de": "Saeure = PROTONENDONOR (gibt H+ ab)",
        "base_en": "Base = PROTON ACCEPTOR (takes H+)",
        "base_de": "Base = PROTONENAKZEPTOR (nimmt H+ auf)",
        "key_concept_en": "Every acid-base reaction is a PROTON TRANSFER. The proton (H+) moves from the acid to the base.",
        "key_concept_de": "Jede Saeure-Base-Reaktion ist ein PROTONENUEBERGANG. Das Proton (H+) wandert von der Saeure zur Base.",
        "conjugate_pairs_en": "Every acid has a conjugate base (what's left after losing H+). Every base has a conjugate acid (what forms after gaining H+).",
        "conjugate_pairs_de": "Jede Saeure hat eine konjugierte Base (was uebrig bleibt nach H+-Abgabe). Jede Base hat eine konjugierte Saeure (was nach H+-Aufnahme entsteht).",
        "examples": [
            {
                "reaction": "HCl + H2O → Cl- + H3O+",
                "acid": "HCl", "base": "H2O",
                "conj_base": "Cl-", "conj_acid": "H3O+",
                "explanation_en": "HCl DONATES a proton to water. HCl/Cl- is one conjugate pair. H2O/H3O+ is the other.",
                "explanation_de": "HCl UEBERTRAEGT ein Proton an Wasser. HCl/Cl- ist ein konjugiertes Paar. H2O/H3O+ ist das andere.",
            },
            {
                "reaction": "NH3 + H2O ⇌ NH4+ + OH-",
                "acid": "H2O", "base": "NH3",
                "conj_acid": "NH4+", "conj_base": "OH-",
                "explanation_en": "Water DONATES a proton to ammonia. Here water acts as the ACID! (amphoteric)",
                "explanation_de": "Wasser UEBERTRAEGT ein Proton an Ammoniak. Hier wirkt Wasser als SAEURE! (amphoter)",
            },
            {
                "reaction": "CH3COOH + H2O ⇌ CH3COO- + H3O+",
                "acid": "CH3COOH", "base": "H2O",
                "conj_base": "CH3COO-", "conj_acid": "H3O+",
                "explanation_en": "Acetic acid donates a proton to water. Weak acid: equilibrium lies LEFT.",
                "explanation_de": "Essigsaeure gibt ein Proton an Wasser ab. Schwache Saeure: Gleichgewicht liegt LINKS.",
            },
            {
                "reaction": "HCO3- + H2O ⇌ H2CO3 + OH-",
                "acid": "H2O", "base": "HCO3-",
                "conj_acid": "H2CO3", "conj_base": "OH-",
                "explanation_en": "Bicarbonate acts as a BASE here, accepting a proton from water.",
                "explanation_de": "Hydrogencarbonat wirkt hier als BASE und nimmt ein Proton vom Wasser auf.",
            },
            {
                "reaction": "HCO3- + H2O ⇌ CO3²- + H3O+",
                "acid": "HCO3-", "base": "H2O",
                "conj_base": "CO3²-", "conj_acid": "H3O+",
                "explanation_en": "Bicarbonate acts as an ACID here! It's amphoteric - can be both acid and base.",
                "explanation_de": "Hydrogencarbonat wirkt hier als SAEURE! Es ist amphoter - kann beides sein.",
            },
        ],
    },
    "lewis": {
        "name_en": "Lewis Theory (1923)",
        "name_de": "Lewis-Theorie (1923)",
        "acid_en": "Acid = ELECTRON PAIR ACCEPTOR",
        "acid_de": "Saeure = ELEKTRONENPAARAKZEPTOR",
        "base_en": "Base = ELECTRON PAIR DONOR",
        "base_de": "Base = ELEKTRONENPAARDONOR",
        "key_concept_en": "Broadest definition! Includes metal ions (Fe3+, Cu2+) as acids and ligands (NH3, Cl-) as bases. Explains coordination chemistry.",
        "key_concept_de": "Breiteste Definition! Schliesst Metallionen (Fe3+, Cu2+) als Saeuren und Liganden (NH3, Cl-) als Basen ein. Erklaert Koordinationschemie.",
        "examples": [
            {
                "reaction": "BF3 + NH3 → F3B-NH3",
                "acid": "BF3 (empty orbital)", "base": "NH3 (lone pair)",
                "explanation_en": "BF3 accepts an electron pair from NH3's lone pair. No protons involved!",
                "explanation_de": "BF3 akzeptiert ein Elektronenpaar vom freien Elektronenpaar des NH3. Keine Protonen beteiligt!",
            },
            {
                "reaction": "Fe3+ + 6H2O → [Fe(H2O)6]3+",
                "acid": "Fe3+", "base": "H2O (lone pairs)",
                "explanation_en": "Metal ion accepts electron pairs from water molecules.",
                "explanation_de": "Metallion akzeptiert Elektronenpaare von Wassermolekuelen.",
            },
        ],
    },
}

STRONG_WEAK_COMPARISON = {
    "strong_acids": {
        "description_en": "Completely dissociate in water. 100% of molecules donate their proton. The reaction goes fully to the RIGHT (→). Conjugate base is very weak.",
        "description_de": "Dissoziieren vollstaendig in Wasser. 100% der Molekuele geben ihr Proton ab. Die Reaktion geht vollstaendig nach RECHTS (→). Konjugierte Base ist sehr schwach.",
        "examples": ["HCl", "HBr", "HI", "HNO3", "H2SO4", "HClO4"],
        "visual_en": "HCl + H2O → H3O+ + Cl- (one-way arrow, complete)",
    },
    "weak_acids": {
        "description_en": "Only PARTIALLY dissociate. Equilibrium lies to the LEFT (⇌). Most molecules stay intact. Ka tells you how much dissociates.",
        "description_de": "Dissoziieren nur TEILWEISE. Gleichgewicht liegt LINKS (⇌). Die meisten Molekuele bleiben intakt. Ka sagt wie viel dissoziiert.",
        "examples": ["CH3COOH (Ka=1.8e-5)", "HF (Ka=6.8e-4)", "H2CO3 (Ka1=4.3e-7)", "HCN (Ka=6.2e-10)"],
        "visual_en": "CH3COOH + H2O ⇌ H3O+ + CH3COO- (double arrow, mostly left)",
    },
    "strong_bases": {
        "description_en": "Completely dissociate in water. 100% release OH-.",
        "description_de": "Dissoziieren vollstaendig in Wasser. 100% setzen OH- frei.",
        "examples": ["NaOH", "KOH", "Ca(OH)2", "Ba(OH)2"],
    },
    "weak_bases": {
        "description_en": "Only partially accept protons. Kb tells you how much.",
        "description_de": "Akzeptieren nur teilweise Protonen. Kb sagt wie viel.",
        "examples": ["NH3 (Kb=1.8e-5)", "CH3NH2 (Kb=4.4e-4)", "C5H5N/pyridine (Kb=1.7e-9)"],
    },
}

PROTON_TRANSFER_CONCEPTS = [
    {
        "id": "conjugate_pairs",
        "name_en": "Conjugate Acid-Base Pairs",
        "name_de": "Konjugierte Saeure-Base-Paare",
        "explanation_en": "When an acid loses H+, what remains is its CONJUGATE BASE. When a base gains H+, what forms is its CONJUGATE ACID. Ka * Kb = Kw = 10⁻¹⁴. Strong acid → weak conjugate base. Weak acid → strong conjugate base.",
        "explanation_de": "Wenn eine Saeure H+ abgibt, bleibt ihre KONJUGIERTE BASE. Wenn eine Base H+ aufnimmt, entsteht ihre KONJUGIERTE SAEURE. Ka * Kb = Kw = 10⁻¹⁴. Starke Saeure → schwache konjugierte Base. Schwache Saeure → starke konjugierte Base.",
        "pairs": [
            {"acid": "HCl", "conj_base": "Cl-", "strength": "strong/very weak"},
            {"acid": "CH3COOH", "conj_base": "CH3COO-", "strength": "weak/weak"},
            {"acid": "H2O", "conj_base": "OH-", "strength": "very weak/strong"},
            {"acid": "NH4+", "conj_base": "NH3", "strength": "weak/weak"},
            {"acid": "H2CO3", "conj_base": "HCO3-", "strength": "weak/weak"},
            {"acid": "HCO3-", "conj_base": "CO3²-", "strength": "very weak/moderate"},
        ],
    },
    {
        "id": "amphoteric",
        "name_en": "Amphoteric Substances",
        "name_de": "Amphotere Stoffe",
        "explanation_en": "Some substances can act as BOTH acid and base! Water is the classic example: it can donate OR accept a proton. HCO3- (bicarbonate) is another - it can lose or gain H+. Amino acids are amphoteric too (zwitterions).",
        "explanation_de": "Manche Stoffe koennen SOWOHL als Saeure ALS AUCH als Base wirken! Wasser ist das klassische Beispiel: es kann ein Proton abgeben ODER aufnehmen. HCO3- (Hydrogencarbonat) ist ein weiteres - kann H+ verlieren oder aufnehmen. Aminosaeuren sind auch amphoter (Zwitterionen).",
    },
    {
        "id": "buffer_systems",
        "name_en": "Buffer Systems (Equilibrium in Action)",
        "name_de": "Puffersysteme (Gleichgewicht in Aktion)",
        "explanation_en": "A buffer resists pH changes by using equilibrium! It contains a weak acid AND its conjugate base. Add H+ → conjugate base absorbs it. Add OH- → weak acid neutralizes it. Example: blood buffer (H2CO3/HCO3-) keeps blood pH at 7.4.",
        "explanation_de": "Ein Puffer widersteht pH-Aenderungen durch Gleichgewicht! Er enthaelt eine schwache Saeure UND ihre konjugierte Base. H+ zugeben → konjugierte Base absorbiert es. OH- zugeben → schwache Saeure neutralisiert es. Beispiel: Blutpuffer (H2CO3/HCO3-) haelt Blut-pH bei 7,4.",
    },
]

# pH scale data for visualization
PH_SCALE = [
    {"ph": 0, "substance_en": "Battery acid", "substance_de": "Batteriesaeure", "color": "#ff0000"},
    {"ph": 1, "substance_en": "Stomach acid", "substance_de": "Magensaeure", "color": "#ff2200"},
    {"ph": 2, "substance_en": "Lemon juice", "substance_de": "Zitronensaft", "color": "#ff4400"},
    {"ph": 3, "substance_en": "Vinegar", "substance_de": "Essig", "color": "#ff6600"},
    {"ph": 4, "substance_en": "Tomato juice", "substance_de": "Tomatensaft", "color": "#ff8800"},
    {"ph": 5, "substance_en": "Black coffee", "substance_de": "Schwarzer Kaffee", "color": "#ffaa00"},
    {"ph": 6, "substance_en": "Milk", "substance_de": "Milch", "color": "#cccc00"},
    {"ph": 7, "substance_en": "Pure water", "substance_de": "Reines Wasser", "color": "#00cc00"},
    {"ph": 8, "substance_en": "Seawater", "substance_de": "Meerwasser", "color": "#00cccc"},
    {"ph": 9, "substance_en": "Baking soda", "substance_de": "Natron", "color": "#0088ff"},
    {"ph": 10, "substance_en": "Milk of magnesia", "substance_de": "Magnesiamilch", "color": "#0044ff"},
    {"ph": 11, "substance_en": "Ammonia solution", "substance_de": "Ammoniaklosung", "color": "#2200ff"},
    {"ph": 12, "substance_en": "Soapy water", "substance_de": "Seifenwasser", "color": "#4400ff"},
    {"ph": 13, "substance_en": "Bleach", "substance_de": "Bleiche", "color": "#6600ff"},
    {"ph": 14, "substance_en": "Drain cleaner", "substance_de": "Rohrreiniger", "color": "#8800ff"},
]


def get_equilibrium_concepts():
    return EQUILIBRIUM_CONCEPTS


def get_equilibrium_examples():
    return EQUILIBRIUM_EXAMPLES


def get_acid_base_theories():
    return {
        "theories": ACID_BASE_THEORIES,
        "strong_weak": STRONG_WEAK_COMPARISON,
    }


def get_proton_transfer_concepts():
    return {
        "concepts": PROTON_TRANSFER_CONCEPTS,
        "ph_scale": PH_SCALE,
    }
