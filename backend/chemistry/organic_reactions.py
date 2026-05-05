"""Database of important named organic reactions with bilingual descriptions."""

NAMED_REACTIONS = [
    # ===== SUBSTITUTION =====
    {
        "id": "sn2",
        "name_en": "SN2 Reaction",
        "name_de": "SN2-Reaktion",
        "category": "substitution",
        "difficulty": "beginner",
        "description_en": "Bimolecular nucleophilic substitution. A nucleophile attacks an electrophilic carbon from the backside, displacing a leaving group in a single concerted step. Results in inversion of stereochemistry (Walden inversion).",
        "description_de": "Bimolekulare nukleophile Substitution. Ein Nukleophil greift ein elektrophiles Kohlenstoffatom von der Rueckseite an und verdraengt eine Abgangsgruppe in einem einzigen konzertierten Schritt. Fuehrt zur Inversion der Stereochemie (Walden-Umkehr).",
        "general_equation": "Nu:- + R-LG -> Nu-R + LG:-",
        "example_smiles": {"reactant": "CCBr", "product": "CCO", "reagent": "[OH-]"},
        "conditions_en": ["Polar aprotic solvent (DMSO, DMF, acetone)", "Strong nucleophile", "Primary or methyl substrate (no steric hindrance)"],
        "conditions_de": ["Polar aprotisches Loesungsmittel (DMSO, DMF, Aceton)", "Starkes Nukleophil", "Primaeres oder Methyl-Substrat (keine sterische Hinderung)"],
        "mechanism_steps_en": [
            "1. Nucleophile approaches from the backside (180 degrees to leaving group)",
            "2. Transition state: pentacoordinate carbon with partial bonds to both Nu and LG",
            "3. Leaving group departs as C-Nu bond fully forms",
            "4. Product has inverted stereochemistry"
        ],
        "mechanism_steps_de": [
            "1. Nukleophil naehert sich von der Rueckseite (180 Grad zur Abgangsgruppe)",
            "2. Uebergangszustand: fuenffach koordinierter Kohlenstoff mit partiellen Bindungen zu Nu und AG",
            "3. Abgangsgruppe verlasst, waehrend sich C-Nu-Bindung vollstaendig bildet",
            "4. Produkt hat invertierte Stereochemie"
        ],
        "keywords": ["nucleophilic", "substitution", "backside attack", "inversion", "Walden", "concerted"],
    },
    {
        "id": "sn1",
        "name_en": "SN1 Reaction",
        "name_de": "SN1-Reaktion",
        "category": "substitution",
        "difficulty": "beginner",
        "description_en": "Unimolecular nucleophilic substitution. The leaving group departs first to form a carbocation intermediate, which is then attacked by the nucleophile. Leads to racemization at the stereocenter.",
        "description_de": "Unimolekulare nukleophile Substitution. Die Abgangsgruppe verlasst zuerst und bildet ein Carbokation-Intermediat, das dann vom Nukleophil angegriffen wird. Fuehrt zur Racemisierung am Stereozentrum.",
        "general_equation": "R-LG -> R+ + LG:- -> Nu-R",
        "example_smiles": {"reactant": "CC(C)(C)Br", "product": "CC(C)(C)O", "reagent": "O"},
        "conditions_en": ["Polar protic solvent (water, alcohols)", "Tertiary or secondary substrate", "Weak nucleophile", "Good leaving group"],
        "conditions_de": ["Polar protisches Loesungsmittel (Wasser, Alkohole)", "Tertiaeres oder sekundaeres Substrat", "Schwaches Nukleophil", "Gute Abgangsgruppe"],
        "mechanism_steps_en": [
            "1. Leaving group departs, forming a planar carbocation",
            "2. Carbocation may rearrange to a more stable form",
            "3. Nucleophile attacks from either face of the planar carbocation",
            "4. Mixture of retention and inversion (racemization)"
        ],
        "mechanism_steps_de": [
            "1. Abgangsgruppe verlasst und bildet ein planares Carbokation",
            "2. Carbokation kann sich zu einer stabileren Form umlagern",
            "3. Nukleophil greift von beiden Seiten des planaren Carbokations an",
            "4. Mischung aus Retention und Inversion (Racemisierung)"
        ],
        "keywords": ["nucleophilic", "substitution", "carbocation", "racemization", "unimolecular"],
    },
    {
        "id": "eas",
        "name_en": "Electrophilic Aromatic Substitution",
        "name_de": "Elektrophile aromatische Substitution",
        "category": "substitution",
        "difficulty": "beginner",
        "description_en": "An electrophile replaces a hydrogen on an aromatic ring. The ring acts as a nucleophile, attacking the electrophile to form a sigma complex (arenium ion), followed by loss of a proton to restore aromaticity.",
        "description_de": "Ein Elektrophil ersetzt ein Wasserstoffatom am aromatischen Ring. Der Ring wirkt als Nukleophil, greift das Elektrophil an und bildet einen Sigma-Komplex (Arenium-Ion), gefolgt von Protonenverlust zur Wiederherstellung der Aromatizitaet.",
        "general_equation": "Ar-H + E+ -> Ar-E + H+",
        "example_smiles": {"reactant": "c1ccccc1", "product": "c1ccc(Br)cc1", "reagent": "Br2, FeBr3"},
        "conditions_en": ["Lewis acid catalyst (FeBr3, AlCl3)", "Electrophile generated in situ", "Mild conditions for activated rings"],
        "conditions_de": ["Lewis-Saeure-Katalysator (FeBr3, AlCl3)", "Elektrophil wird in situ erzeugt", "Milde Bedingungen fuer aktivierte Ringe"],
        "mechanism_steps_en": [
            "1. Lewis acid activates electrophile (e.g., Br2 + FeBr3 -> Br+ + FeBr4-)",
            "2. Pi electrons of aromatic ring attack electrophile, forming sigma complex",
            "3. Arenium ion intermediate (positive charge delocalized over ring)",
            "4. Base removes proton from sp3 carbon, restoring aromaticity"
        ],
        "mechanism_steps_de": [
            "1. Lewis-Saeure aktiviert Elektrophil (z.B. Br2 + FeBr3 -> Br+ + FeBr4-)",
            "2. Pi-Elektronen des aromatischen Rings greifen Elektrophil an, Sigma-Komplex entsteht",
            "3. Arenium-Ion-Intermediat (positive Ladung ueber Ring delokalisiert)",
            "4. Base entfernt Proton vom sp3-Kohlenstoff, Aromatizitaet wird wiederhergestellt"
        ],
        "keywords": ["aromatic", "electrophilic", "substitution", "sigma complex", "arenium"],
    },
    {
        "id": "nucleophilic_acyl_substitution",
        "name_en": "Nucleophilic Acyl Substitution",
        "name_de": "Nukleophile Acylsubstitution",
        "category": "substitution",
        "difficulty": "intermediate",
        "description_en": "A nucleophile attacks the carbonyl carbon of an acyl derivative, forming a tetrahedral intermediate, followed by expulsion of the leaving group. Common for acid chlorides, anhydrides, esters, and amides.",
        "description_de": "Ein Nukleophil greift den Carbonylkohlenstoff eines Acylderivats an und bildet ein tetraedrisches Intermediat, gefolgt von der Abspaltung der Abgangsgruppe. Haeufig bei Saeurehalogeniden, Anhydriden, Estern und Amiden.",
        "general_equation": "R-CO-LG + Nu:- -> R-CO-Nu + LG:-",
        "example_smiles": {"reactant": "CC(=O)Cl", "product": "CC(=O)OCC", "reagent": "CCO"},
        "conditions_en": ["Good leaving group on carbonyl (Cl, OR, OCOR)", "Nucleophile (amine, alcohol, water)", "Sometimes base catalyst"],
        "conditions_de": ["Gute Abgangsgruppe am Carbonyl (Cl, OR, OCOR)", "Nukleophil (Amin, Alkohol, Wasser)", "Manchmal Basenkatalyse"],
        "mechanism_steps_en": [
            "1. Nucleophile attacks carbonyl carbon (addition step)",
            "2. Tetrahedral intermediate forms with negative charge on oxygen",
            "3. Leaving group is expelled as carbonyl reforms (elimination step)",
            "4. Product is a new acyl derivative"
        ],
        "mechanism_steps_de": [
            "1. Nukleophil greift Carbonylkohlenstoff an (Additionsschritt)",
            "2. Tetraedrisches Intermediat entsteht mit negativer Ladung am Sauerstoff",
            "3. Abgangsgruppe wird abgespalten, Carbonyl bildet sich zurueck (Eliminierungsschritt)",
            "4. Produkt ist ein neues Acylderivat"
        ],
        "keywords": ["acyl", "nucleophilic", "tetrahedral intermediate", "carbonyl", "acid chloride"],
    },

    # ===== ELIMINATION =====
    {
        "id": "e2",
        "name_en": "E2 Elimination",
        "name_de": "E2-Eliminierung",
        "category": "elimination",
        "difficulty": "beginner",
        "description_en": "Bimolecular elimination. A strong base abstracts a beta-hydrogen while the leaving group departs simultaneously in a single concerted step. Requires anti-periplanar geometry of H and LG.",
        "description_de": "Bimolekulare Eliminierung. Eine starke Base abstrahiert ein Beta-Wasserstoffatom, waehrend die Abgangsgruppe gleichzeitig in einem konzertierten Schritt abgeht. Erfordert anti-periplanare Geometrie von H und AG.",
        "general_equation": "B:- + H-C-C-LG -> B-H + C=C + LG:-",
        "example_smiles": {"reactant": "CCBr", "product": "C=C", "reagent": "NaOEt"},
        "conditions_en": ["Strong, bulky base (NaOEt, KOtBu)", "Anti-periplanar arrangement of H and LG", "Higher temperature favors elimination over substitution"],
        "conditions_de": ["Starke, sperrige Base (NaOEt, KOtBu)", "Anti-periplanare Anordnung von H und AG", "Hoehere Temperatur beguenstigt Eliminierung gegenueber Substitution"],
        "mechanism_steps_en": [
            "1. Base approaches beta-hydrogen anti-periplanar to leaving group",
            "2. C-H bond breaks, pi bond forms, C-LG bond breaks simultaneously",
            "3. All bond changes occur in a single transition state",
            "4. Alkene product follows Zaitsev's rule (more substituted alkene preferred)"
        ],
        "mechanism_steps_de": [
            "1. Base naehert sich dem Beta-Wasserstoff anti-periplanar zur Abgangsgruppe",
            "2. C-H-Bindung bricht, Pi-Bindung bildet sich, C-AG-Bindung bricht gleichzeitig",
            "3. Alle Bindungsaenderungen erfolgen in einem einzigen Uebergangszustand",
            "4. Alken-Produkt folgt der Zaitsev-Regel (hoeher substituiertes Alken bevorzugt)"
        ],
        "keywords": ["elimination", "bimolecular", "anti-periplanar", "Zaitsev", "concerted", "alkene"],
    },
    {
        "id": "e1",
        "name_en": "E1 Elimination",
        "name_de": "E1-Eliminierung",
        "category": "elimination",
        "difficulty": "beginner",
        "description_en": "Unimolecular elimination. The leaving group departs first to form a carbocation, followed by loss of a proton from an adjacent carbon to form an alkene. Often competes with SN1.",
        "description_de": "Unimolekulare Eliminierung. Die Abgangsgruppe verlasst zuerst und bildet ein Carbokation, gefolgt von Protonenverlust an einem benachbarten Kohlenstoff zur Alkenbildung. Konkurriert oft mit SN1.",
        "general_equation": "R-CH2-CR2-LG -> R-CH=CR2 + H+ + LG:-",
        "example_smiles": {"reactant": "CC(C)(C)Br", "product": "CC(=C)C", "reagent": "EtOH, heat"},
        "conditions_en": ["Polar protic solvent", "Tertiary substrate", "Weak base / high temperature", "Good leaving group"],
        "conditions_de": ["Polar protisches Loesungsmittel", "Tertiaeres Substrat", "Schwache Base / hohe Temperatur", "Gute Abgangsgruppe"],
        "mechanism_steps_en": [
            "1. Leaving group departs to form carbocation (rate-determining step)",
            "2. Carbocation may rearrange to more stable form",
            "3. Base (often solvent) removes beta-proton",
            "4. Electron pair forms pi bond, giving alkene (Zaitsev product)"
        ],
        "mechanism_steps_de": [
            "1. Abgangsgruppe verlasst und bildet Carbokation (geschwindigkeitsbestimmender Schritt)",
            "2. Carbokation kann sich zu stabilerer Form umlagern",
            "3. Base (oft Loesungsmittel) entfernt Beta-Proton",
            "4. Elektronenpaar bildet Pi-Bindung und ergibt Alken (Zaitsev-Produkt)"
        ],
        "keywords": ["elimination", "unimolecular", "carbocation", "Zaitsev", "two-step"],
    },
    {
        "id": "e1cb",
        "name_en": "E1cb Elimination",
        "name_de": "E1cb-Eliminierung",
        "category": "elimination",
        "difficulty": "advanced",
        "description_en": "Elimination unimolecular conjugate base. A base removes a proton first to form a carbanion (stabilized by adjacent electron-withdrawing group), which then expels the leaving group. Common when the beta-hydrogen is acidic.",
        "description_de": "Eliminierung unimolekular konjugierte Base. Eine Base entfernt zuerst ein Proton und bildet ein Carbanion (stabilisiert durch benachbarte elektronenziehende Gruppe), das dann die Abgangsgruppe abspaltet. Haeufig wenn das Beta-Wasserstoffatom acide ist.",
        "general_equation": "B:- + H-C-C(EWG)-LG -> BH + [-C-C(EWG)-LG] -> C=C(EWG) + LG:-",
        "example_smiles": {"reactant": "OC(F)(F)CF", "product": "FC(F)=CF", "reagent": "[OH-]"},
        "conditions_en": ["Poor leaving group", "Acidic beta-hydrogen (adjacent EWG)", "Strong base", "Carbanion intermediate must be stabilized"],
        "conditions_de": ["Schlechte Abgangsgruppe", "Acides Beta-Wasserstoff (benachbarte EWG)", "Starke Base", "Carbanion-Intermediat muss stabilisiert sein"],
        "mechanism_steps_en": [
            "1. Base removes beta-proton to form carbanion (rate-determining step)",
            "2. Carbanion stabilized by adjacent electron-withdrawing group",
            "3. Leaving group departs as pi bond forms",
            "4. Alkene product formed"
        ],
        "mechanism_steps_de": [
            "1. Base entfernt Beta-Proton und bildet Carbanion (geschwindigkeitsbestimmender Schritt)",
            "2. Carbanion durch benachbarte elektronenziehende Gruppe stabilisiert",
            "3. Abgangsgruppe geht ab, Pi-Bindung bildet sich",
            "4. Alken-Produkt entsteht"
        ],
        "keywords": ["elimination", "carbanion", "conjugate base", "electron-withdrawing group", "E1cb"],
    },

    # ===== ADDITION =====
    {
        "id": "electrophilic_addition",
        "name_en": "Electrophilic Addition to Alkenes",
        "name_de": "Elektrophile Addition an Alkene",
        "category": "addition",
        "difficulty": "beginner",
        "description_en": "An electrophile adds across a C=C double bond. The pi electrons attack the electrophile, forming a carbocation or cyclic intermediate, followed by nucleophilic attack. Follows Markovnikov's rule for HX additions.",
        "description_de": "Ein Elektrophil addiert sich an eine C=C-Doppelbindung. Die Pi-Elektronen greifen das Elektrophil an und bilden ein Carbokation oder zyklisches Intermediat, gefolgt von nukleophilem Angriff. Folgt der Markownikow-Regel bei HX-Additionen.",
        "general_equation": "C=C + E-Nu -> E-C-C-Nu",
        "example_smiles": {"reactant": "CC=C", "product": "CC(O)C", "reagent": "H2O, H2SO4"},
        "conditions_en": ["Electrophilic reagent (HBr, HCl, H2O/H+, Br2)", "No peroxides for Markovnikov addition", "Room temperature or mild heating"],
        "conditions_de": ["Elektrophiles Reagenz (HBr, HCl, H2O/H+, Br2)", "Keine Peroxide fuer Markownikow-Addition", "Raumtemperatur oder leichtes Erwaermen"],
        "mechanism_steps_en": [
            "1. Pi electrons of alkene attack electrophile",
            "2. More stable carbocation forms (Markovnikov: on more substituted carbon)",
            "3. Nucleophile attacks carbocation",
            "4. Product has anti-Markovnikov regiochemistry with peroxides (radical pathway)"
        ],
        "mechanism_steps_de": [
            "1. Pi-Elektronen des Alkens greifen Elektrophil an",
            "2. Stabileres Carbokation entsteht (Markownikow: am hoeher substituierten C)",
            "3. Nukleophil greift Carbokation an",
            "4. Produkt hat anti-Markownikow-Regiochemie mit Peroxiden (radikalischer Weg)"
        ],
        "keywords": ["electrophilic", "addition", "alkene", "Markovnikov", "carbocation", "pi bond"],
    },
    {
        "id": "nucleophilic_addition_carbonyl",
        "name_en": "Nucleophilic Addition to Carbonyls",
        "name_de": "Nukleophile Addition an Carbonyle",
        "category": "addition",
        "difficulty": "beginner",
        "description_en": "A nucleophile attacks the electrophilic carbonyl carbon of an aldehyde or ketone. The pi bond breaks and oxygen becomes an alkoxide. Common nucleophiles include hydride, cyanide, and organometallics.",
        "description_de": "Ein Nukleophil greift den elektrophilen Carbonylkohlenstoff eines Aldehyds oder Ketons an. Die Pi-Bindung bricht und der Sauerstoff wird zum Alkoxid. Haeufige Nukleophile sind Hydrid, Cyanid und Organometallverbindungen.",
        "general_equation": "Nu:- + R2C=O -> R2C(Nu)(O-)",
        "example_smiles": {"reactant": "CC=O", "product": "CC(O)C#N", "reagent": "HCN"},
        "conditions_en": ["Aldehyde or ketone substrate", "Nucleophile (NaBH4, RMgBr, HCN, RLi)", "Acidic workup to protonate alkoxide"],
        "conditions_de": ["Aldehyd- oder Keton-Substrat", "Nukleophil (NaBH4, RMgBr, HCN, RLi)", "Saure Aufarbeitung zur Protonierung des Alkoxids"],
        "mechanism_steps_en": [
            "1. Nucleophile attacks electrophilic carbonyl carbon",
            "2. Pi electrons shift to oxygen, forming alkoxide",
            "3. Tetrahedral alkoxide intermediate",
            "4. Protonation gives alcohol product"
        ],
        "mechanism_steps_de": [
            "1. Nukleophil greift elektrophilen Carbonylkohlenstoff an",
            "2. Pi-Elektronen verschieben sich zum Sauerstoff, Alkoxid entsteht",
            "3. Tetraedrisches Alkoxid-Intermediat",
            "4. Protonierung ergibt Alkoholprodukt"
        ],
        "keywords": ["nucleophilic", "addition", "carbonyl", "aldehyde", "ketone", "alkoxide"],
    },
    {
        "id": "1_2_addition",
        "name_en": "1,2-Addition",
        "name_de": "1,2-Addition",
        "category": "addition",
        "difficulty": "intermediate",
        "description_en": "Direct addition of a reagent across the C=O or C=C bond closest to the electrophilic center in a conjugated system. Kinetically favored product. A nucleophile adds to the carbonyl carbon of an alpha,beta-unsaturated carbonyl compound.",
        "description_de": "Direkte Addition eines Reagenzes an die C=O- oder C=C-Bindung naechst dem elektrophilen Zentrum in einem konjugierten System. Kinetisch beguenstigtes Produkt. Ein Nukleophil addiert an den Carbonylkohlenstoff einer alpha,beta-ungesaettigten Carbonylverbindung.",
        "general_equation": "Nu:- + R-CH=CH-C(=O)-R -> R-CH=CH-C(Nu)(O-)-R",
        "example_smiles": {"reactant": "C=CC=O", "product": "C=CC(O)C", "reagent": "CH3MgBr"},
        "conditions_en": ["Low temperature (-78 C)", "Hard nucleophile (RLi, RMgBr)", "Short reaction time (kinetic control)", "Alpha,beta-unsaturated carbonyl"],
        "conditions_de": ["Niedrige Temperatur (-78 C)", "Hartes Nukleophil (RLi, RMgBr)", "Kurze Reaktionszeit (kinetische Kontrolle)", "Alpha,beta-ungesaettigtes Carbonyl"],
        "mechanism_steps_en": [
            "1. Hard nucleophile attacks carbonyl carbon directly",
            "2. Pi electrons of C=O shift to oxygen",
            "3. Alkoxide intermediate forms at C1-C2 position",
            "4. Protonation gives allylic alcohol (1,2-adduct)"
        ],
        "mechanism_steps_de": [
            "1. Hartes Nukleophil greift Carbonylkohlenstoff direkt an",
            "2. Pi-Elektronen der C=O-Bindung verschieben sich zum Sauerstoff",
            "3. Alkoxid-Intermediat bildet sich an C1-C2-Position",
            "4. Protonierung ergibt Allylalkohol (1,2-Addukt)"
        ],
        "keywords": ["1,2-addition", "kinetic", "hard nucleophile", "conjugated", "allylic alcohol"],
    },
    {
        "id": "1_4_conjugate_addition",
        "difficulty": "intermediate",
        "name_en": "1,4-Conjugate Addition (Michael Addition)",
        "name_de": "1,4-Konjugierte Addition (Michael-Addition)",
        "category": "addition",
        "description_en": "Nucleophilic addition at the beta-carbon of an alpha,beta-unsaturated carbonyl compound. The nucleophile adds to C4 and the enolate is protonated at C2, giving the thermodynamically favored 1,4-adduct.",
        "description_de": "Nukleophile Addition am Beta-Kohlenstoff einer alpha,beta-ungesaettigten Carbonylverbindung. Das Nukleophil addiert an C4 und das Enolat wird an C2 protoniert, was das thermodynamisch beguenstigte 1,4-Addukt ergibt.",
        "general_equation": "Nu:- + C=C-C=O -> Nu-C-C=C-O- -> Nu-C-CH-C=O",
        "example_smiles": {"reactant": "C=CC(=O)C", "product": "CC(CC(=O)C)C#N", "reagent": "NaCN, CuI"},
        "conditions_en": ["Soft nucleophile (enolates, cuprates R2CuLi, CN-)", "Higher temperature (thermodynamic control)", "Alpha,beta-unsaturated carbonyl or nitrile"],
        "conditions_de": ["Weiches Nukleophil (Enolate, Cuprate R2CuLi, CN-)", "Hoehere Temperatur (thermodynamische Kontrolle)", "Alpha,beta-ungesaettigtes Carbonyl oder Nitril"],
        "mechanism_steps_en": [
            "1. Soft nucleophile attacks beta-carbon (C4 position)",
            "2. Electrons shift through conjugated system to oxygen",
            "3. Enolate intermediate forms",
            "4. Tautomerization gives 1,4-addition product (ketone restored)"
        ],
        "mechanism_steps_de": [
            "1. Weiches Nukleophil greift Beta-Kohlenstoff an (C4-Position)",
            "2. Elektronen verschieben sich durch konjugiertes System zum Sauerstoff",
            "3. Enolat-Intermediat entsteht",
            "4. Tautomerisierung ergibt 1,4-Additionsprodukt (Keton wiederhergestellt)"
        ],
        "keywords": ["conjugate addition", "Michael", "1,4-addition", "soft nucleophile", "enolate", "thermodynamic"],
    },

    # ===== OXIDATION =====
    {
        "id": "swern_oxidation",
        "name_en": "Swern Oxidation",
        "name_de": "Swern-Oxidation",
        "difficulty": "advanced",
        "category": "oxidation",
        "description_en": "Mild oxidation of primary and secondary alcohols to aldehydes and ketones using oxalyl chloride and DMSO at low temperature. Does not over-oxidize primary alcohols to carboxylic acids.",
        "description_de": "Milde Oxidation von primaeren und sekundaeren Alkoholen zu Aldehyden und Ketonen unter Verwendung von Oxalylchlorid und DMSO bei niedriger Temperatur. Oxidiert primaere Alkohole nicht weiter zu Carbonsaeuren.",
        "general_equation": "R-CH(OH)-R' + (COCl)2/DMSO/Et3N -> R-CO-R'",
        "example_smiles": {"reactant": "CCO", "product": "CC=O", "reagent": "(COCl)2, DMSO, Et3N"},
        "conditions_en": ["-78 C (dry ice/acetone bath)", "Oxalyl chloride activates DMSO", "Triethylamine as base in final step", "Anhydrous conditions"],
        "conditions_de": ["-78 C (Trockeneis/Aceton-Bad)", "Oxalylchlorid aktiviert DMSO", "Triethylamin als Base im letzten Schritt", "Wasserfreie Bedingungen"],
        "mechanism_steps_en": [
            "1. Oxalyl chloride reacts with DMSO to form activated sulfonium salt",
            "2. CO, CO2, and HCl are released",
            "3. Alcohol attacks activated DMSO, forming alkoxysulfonium ion",
            "4. Triethylamine deprotonates alpha-carbon, intramolecular elimination gives carbonyl + DMS"
        ],
        "mechanism_steps_de": [
            "1. Oxalylchlorid reagiert mit DMSO und bildet aktiviertes Sulfoniumsalz",
            "2. CO, CO2 und HCl werden freigesetzt",
            "3. Alkohol greift aktiviertes DMSO an und bildet Alkoxysulfonium-Ion",
            "4. Triethylamin deprotoniert Alpha-Kohlenstoff, intramolekulare Eliminierung ergibt Carbonyl + DMS"
        ],
        "keywords": ["Swern", "oxidation", "DMSO", "oxalyl chloride", "mild", "aldehyde"],
    },
    {
        "id": "jones_oxidation",
        "name_en": "Jones Oxidation",
        "name_de": "Jones-Oxidation",
        "category": "oxidation",
        "difficulty": "intermediate",
        "description_en": "Oxidation using chromium trioxide in aqueous sulfuric acid (Jones reagent). Oxidizes primary alcohols to carboxylic acids and secondary alcohols to ketones. A strong, non-selective oxidant.",
        "description_de": "Oxidation mit Chromtrioxid in waessriger Schwefelsaeure (Jones-Reagenz). Oxidiert primaere Alkohole zu Carbonsaeuren und sekundaere Alkohole zu Ketonen. Ein starkes, nicht-selektives Oxidationsmittel.",
        "general_equation": "R-CH2OH --CrO3/H2SO4--> R-COOH",
        "example_smiles": {"reactant": "CCO", "product": "CC(=O)O", "reagent": "CrO3, H2SO4, H2O"},
        "conditions_en": ["CrO3 in aqueous H2SO4 (Jones reagent)", "Acetone as solvent", "0 C to room temperature", "Oxidizes through aldehyde to carboxylic acid"],
        "conditions_de": ["CrO3 in waessriger H2SO4 (Jones-Reagenz)", "Aceton als Loesungsmittel", "0 C bis Raumtemperatur", "Oxidiert ueber Aldehyd zur Carbonsaeure"],
        "mechanism_steps_en": [
            "1. Alcohol attacks chromium to form chromate ester",
            "2. E2-like elimination: base removes alpha-H, Cr-O bond breaks",
            "3. Cr(VI) reduced to Cr(IV), then to Cr(III) (green color)",
            "4. Primary alcohols: aldehyde hydrated in water, then further oxidized to acid"
        ],
        "mechanism_steps_de": [
            "1. Alkohol greift Chrom an und bildet Chromatester",
            "2. E2-aehnliche Eliminierung: Base entfernt Alpha-H, Cr-O-Bindung bricht",
            "3. Cr(VI) zu Cr(IV) reduziert, dann zu Cr(III) (gruene Farbe)",
            "4. Primaere Alkohole: Aldehyd in Wasser hydratisiert, dann weiter zur Saeure oxidiert"
        ],
        "keywords": ["Jones", "oxidation", "chromium", "CrO3", "carboxylic acid", "strong oxidant"],
    },
    {
        "id": "kmno4_oxidation",
        "name_en": "KMnO4 Oxidation",
        "name_de": "KMnO4-Oxidation",
        "category": "oxidation",
        "difficulty": "beginner",
        "description_en": "Potassium permanganate is a strong, versatile oxidant. Dilute cold KMnO4 syn-dihydroxylates alkenes. Hot acidic KMnO4 cleaves double bonds to give carboxylic acids or ketones.",
        "description_de": "Kaliumpermanganat ist ein starkes, vielseitiges Oxidationsmittel. Verduenntes kaltes KMnO4 syn-dihydroxyliert Alkene. Heisses saures KMnO4 spaltet Doppelbindungen zu Carbonsaeuren oder Ketonen.",
        "general_equation": "R-CH=CH-R' --KMnO4--> R-COOH + R'-COOH (hot) or R-CH(OH)-CH(OH)-R' (cold)",
        "example_smiles": {"reactant": "C=C", "product": "OC(O)O", "reagent": "KMnO4, H2SO4, heat"},
        "conditions_en": ["Cold dilute KMnO4: syn-dihydroxylation (Baeyer test)", "Hot concentrated KMnO4/H+: oxidative cleavage", "Purple to brown (MnO2) color change indicates reaction"],
        "conditions_de": ["Kaltes verduenntes KMnO4: syn-Dihydroxylierung (Baeyer-Test)", "Heisses konzentriertes KMnO4/H+: oxidative Spaltung", "Violett zu braun (MnO2) Farbwechsel zeigt Reaktion an"],
        "mechanism_steps_en": [
            "1. MnO4- attacks alkene in a [3+2] cycloaddition (concerted)",
            "2. Cyclic manganate ester intermediate forms (syn addition)",
            "3. Mild conditions: hydrolysis gives cis-1,2-diol + MnO2",
            "4. Harsh conditions: diol cleaved to carboxylic acids/ketones"
        ],
        "mechanism_steps_de": [
            "1. MnO4- greift Alken in einer [3+2]-Cycloaddition an (konzertiert)",
            "2. Zyklischer Manganatester-Intermediat entsteht (syn-Addition)",
            "3. Milde Bedingungen: Hydrolyse ergibt cis-1,2-Diol + MnO2",
            "4. Harte Bedingungen: Diol zu Carbonsaeuren/Ketonen gespalten"
        ],
        "keywords": ["permanganate", "KMnO4", "oxidation", "dihydroxylation", "cleavage", "Baeyer test"],
    },
    {
        "id": "pcc_oxidation",
        "name_en": "PCC Oxidation",
        "name_de": "PCC-Oxidation",
        "category": "oxidation",
        "difficulty": "intermediate",
        "description_en": "Pyridinium chlorochromate (PCC) selectively oxidizes primary alcohols to aldehydes without over-oxidation to carboxylic acids. Secondary alcohols are oxidized to ketones. Performed in anhydrous DCM.",
        "description_de": "Pyridiniumchlorochromat (PCC) oxidiert selektiv primaere Alkohole zu Aldehyden ohne Ueberoxidation zu Carbonsaeuren. Sekundaere Alkohole werden zu Ketonen oxidiert. Durchfuehrung in wasserfreiem DCM.",
        "general_equation": "R-CH2OH --PCC/DCM--> R-CHO",
        "example_smiles": {"reactant": "CCCO", "product": "CCC=O", "reagent": "PCC, CH2Cl2"},
        "conditions_en": ["PCC (CrO3-pyridine-HCl complex)", "Anhydrous CH2Cl2 as solvent", "Room temperature", "No water present (prevents over-oxidation)"],
        "conditions_de": ["PCC (CrO3-Pyridin-HCl-Komplex)", "Wasserfreies CH2Cl2 als Loesungsmittel", "Raumtemperatur", "Kein Wasser vorhanden (verhindert Ueberoxidation)"],
        "mechanism_steps_en": [
            "1. Alcohol attacks Cr(VI) to form chromate ester",
            "2. E2-like elimination with base removing alpha-hydrogen",
            "3. Cr reduced from Cr(VI) to Cr(IV)",
            "4. Aldehyde formed; no water present so no hydrate, no further oxidation"
        ],
        "mechanism_steps_de": [
            "1. Alkohol greift Cr(VI) an und bildet Chromatester",
            "2. E2-aehnliche Eliminierung, Base entfernt Alpha-Wasserstoff",
            "3. Cr von Cr(VI) zu Cr(IV) reduziert",
            "4. Aldehyd entsteht; kein Wasser vorhanden, daher kein Hydrat, keine weitere Oxidation"
        ],
        "keywords": ["PCC", "oxidation", "chromium", "aldehyde", "selective", "anhydrous"],
    },

    # ===== REDUCTION =====
    {
        "id": "nabh4_reduction",
        "name_en": "NaBH4 Reduction",
        "name_de": "NaBH4-Reduktion",
        "category": "reduction",
        "difficulty": "beginner",
        "description_en": "Sodium borohydride is a mild reducing agent that selectively reduces aldehydes and ketones to alcohols. Does not reduce esters, amides, or carboxylic acids. Can be used in protic solvents.",
        "description_de": "Natriumborhydrid ist ein mildes Reduktionsmittel, das selektiv Aldehyde und Ketone zu Alkoholen reduziert. Reduziert keine Ester, Amide oder Carbonsaeuren. Kann in protischen Loesungsmitteln verwendet werden.",
        "general_equation": "R2C=O + NaBH4 -> R2CH-OH",
        "example_smiles": {"reactant": "CC=O", "product": "CCO", "reagent": "NaBH4, MeOH"},
        "conditions_en": ["NaBH4 in MeOH or EtOH (protic solvent OK)", "0 C to room temperature", "One equivalent BH4- reduces up to 4 carbonyls", "Selective for aldehydes/ketones over esters"],
        "conditions_de": ["NaBH4 in MeOH oder EtOH (protisches Loesungsmittel OK)", "0 C bis Raumtemperatur", "Ein Aequivalent BH4- reduziert bis zu 4 Carbonyle", "Selektiv fuer Aldehyde/Ketone gegenueber Estern"],
        "mechanism_steps_en": [
            "1. Hydride (H-) delivered from BH4- to electrophilic carbonyl carbon",
            "2. Pi electrons shift to oxygen, forming alkoxide",
            "3. Alkoxide protonated by solvent (MeOH)",
            "4. Alcohol product formed; BH3 can deliver more hydrides"
        ],
        "mechanism_steps_de": [
            "1. Hydrid (H-) wird von BH4- zum elektrophilen Carbonylkohlenstoff uebertragen",
            "2. Pi-Elektronen verschieben sich zum Sauerstoff, Alkoxid entsteht",
            "3. Alkoxid wird durch Loesungsmittel (MeOH) protoniert",
            "4. Alkoholprodukt entsteht; BH3 kann weitere Hydride liefern"
        ],
        "keywords": ["NaBH4", "reduction", "mild", "selective", "aldehyde", "ketone", "alcohol"],
    },
    {
        "id": "lialh4_reduction",
        "name_en": "LiAlH4 Reduction",
        "name_de": "LiAlH4-Reduktion",
        "category": "reduction",
        "difficulty": "beginner",
        "description_en": "Lithium aluminium hydride is a powerful reducing agent that reduces aldehydes, ketones, esters, carboxylic acids, amides, and epoxides. Must be used in anhydrous ether solvents. Requires aqueous workup.",
        "description_de": "Lithiumaluminiumhydrid ist ein starkes Reduktionsmittel, das Aldehyde, Ketone, Ester, Carbonsaeuren, Amide und Epoxide reduziert. Muss in wasserfreien Etherloesungsmitteln verwendet werden. Erfordert waessrige Aufarbeitung.",
        "general_equation": "R-COOR' + LiAlH4 -> R-CH2OH + R'OH",
        "example_smiles": {"reactant": "CC(=O)OCC", "product": "CCO.CCO", "reagent": "LiAlH4, Et2O"},
        "conditions_en": ["Anhydrous ether (Et2O or THF)", "0 C to reflux", "Very reactive with water (H2 gas evolved!)", "Aqueous workup (careful addition of water or Rochelle's salt)"],
        "conditions_de": ["Wasserfreier Ether (Et2O oder THF)", "0 C bis Rueckfluss", "Sehr reaktiv mit Wasser (H2-Gasentwicklung!)", "Waessrige Aufarbeitung (vorsichtige Zugabe von Wasser oder Rochelle-Salz)"],
        "mechanism_steps_en": [
            "1. Hydride (H-) attacks electrophilic carbon",
            "2. For esters: first addition gives hemiacetal, which collapses to aldehyde + alkoxide",
            "3. Second hydride delivery reduces aldehyde to alkoxide",
            "4. Aqueous workup protonates all alkoxides to alcohols"
        ],
        "mechanism_steps_de": [
            "1. Hydrid (H-) greift elektrophilen Kohlenstoff an",
            "2. Bei Estern: erste Addition ergibt Halbacetal, das zu Aldehyd + Alkoxid zerfaellt",
            "3. Zweite Hydridlieferung reduziert Aldehyd zum Alkoxid",
            "4. Waessrige Aufarbeitung protoniert alle Alkoxide zu Alkoholen"
        ],
        "keywords": ["LiAlH4", "reduction", "powerful", "ester", "carboxylic acid", "amide", "anhydrous"],
    },
    {
        "id": "catalytic_hydrogenation_orig",
        "name_en": "Catalytic Hydrogenation",
        "name_de": "Katalytische Hydrierung",
        "category": "reduction",
        "difficulty": "beginner",
        "description_en": "Addition of H2 across a multiple bond using a metal catalyst (Pd, Pt, Ni). Syn addition of hydrogen to alkenes and alkynes. Can also reduce aromatic rings under forcing conditions.",
        "description_de": "Addition von H2 an eine Mehrfachbindung unter Verwendung eines Metallkatalysators (Pd, Pt, Ni). Syn-Addition von Wasserstoff an Alkene und Alkine. Kann auch aromatische Ringe unter harschen Bedingungen reduzieren.",
        "general_equation": "C=C + H2 --Pd/C--> C-C (H,H syn)",
        "example_smiles": {"reactant": "C=C", "product": "CC", "reagent": "H2, Pd/C"},
        "conditions_en": ["H2 gas (1-4 atm usually)", "Metal catalyst: Pd/C, PtO2, or Raney Ni", "Room temperature for alkenes", "Syn addition (both H from same face)"],
        "conditions_de": ["H2-Gas (normalerweise 1-4 atm)", "Metallkatalysator: Pd/C, PtO2 oder Raney-Ni", "Raumtemperatur fuer Alkene", "Syn-Addition (beide H von derselben Seite)"],
        "mechanism_steps_en": [
            "1. H2 adsorbs onto metal surface (dissociative adsorption)",
            "2. Alkene coordinates to metal surface",
            "3. Both hydrogen atoms delivered to same face of alkene (syn addition)",
            "4. Alkane product desorbs from catalyst surface"
        ],
        "mechanism_steps_de": [
            "1. H2 adsorbiert an der Metalloberflaeche (dissoziative Adsorption)",
            "2. Alken koordiniert an die Metalloberflaeche",
            "3. Beide Wasserstoffatome werden auf dieselbe Seite des Alkens geliefert (syn-Addition)",
            "4. Alkan-Produkt desorbiert von der Katalysatoroberflaeche"
        ],
        "keywords": ["hydrogenation", "catalytic", "Pd/C", "syn addition", "H2", "alkene", "reduction"],
    },
    {
        "id": "birch_reduction_orig",
        "name_en": "Birch Reduction",
        "name_de": "Birch-Reduktion",
        "category": "reduction",
        "difficulty": "advanced",
        "description_en": "Partial reduction of aromatic rings using alkali metal (Na or Li) in liquid ammonia with an alcohol as proton source. Gives 1,4-cyclohexadiene products. EDG and EWG direct differently.",
        "description_de": "Partielle Reduktion aromatischer Ringe mit Alkalimetall (Na oder Li) in fluessigem Ammoniak mit einem Alkohol als Protonenquelle. Ergibt 1,4-Cyclohexadien-Produkte. EDG und EWG dirigieren unterschiedlich.",
        "general_equation": "Ar-H + Na/NH3(l)/ROH -> 1,4-cyclohexadiene",
        "example_smiles": {"reactant": "c1ccccc1", "product": "C1C=CC=CC1", "reagent": "Na, NH3(l), t-BuOH"},
        "conditions_en": ["Na or Li metal in liquid NH3 (-33 C)", "Alcohol proton source (t-BuOH)", "EDG on ring: unconjugated with EDG (1,4-diene)", "EWG on ring: conjugated with EWG"],
        "conditions_de": ["Na oder Li-Metall in fluessigem NH3 (-33 C)", "Alkohol als Protonenquelle (t-BuOH)", "EDG am Ring: unkonjugiert mit EDG (1,4-Dien)", "EWG am Ring: konjugiert mit EWG"],
        "mechanism_steps_en": [
            "1. Solvated electron (from Na) adds to aromatic ring (radical anion)",
            "2. Alcohol protonates radical anion to give radical",
            "3. Second electron addition gives carbanion (dienyl anion)",
            "4. Second protonation gives 1,4-cyclohexadiene product"
        ],
        "mechanism_steps_de": [
            "1. Solvatisiertes Elektron (von Na) addiert an aromatischen Ring (Radikalanion)",
            "2. Alkohol protoniert Radikalanion zum Radikal",
            "3. Zweite Elektronenaddition ergibt Carbanion (Dienylanion)",
            "4. Zweite Protonierung ergibt 1,4-Cyclohexadien-Produkt"
        ],
        "keywords": ["Birch", "reduction", "aromatic", "dissolving metal", "1,4-cyclohexadiene", "sodium", "ammonia"],
    },

    # ===== REARRANGEMENT =====
    {
        "id": "beckmann_rearrangement",
        "name_en": "Beckmann Rearrangement",
        "name_de": "Beckmann-Umlagerung",
        "category": "rearrangement",
        "difficulty": "advanced",
        "description_en": "Conversion of an oxime to an amide (or lactam from cyclic ketones) under acidic conditions. The group anti to the hydroxyl migrates to nitrogen. Industrial synthesis of caprolactam (nylon-6 precursor) from cyclohexanone oxime.",
        "description_de": "Umwandlung eines Oxims in ein Amid (oder Lactam aus zyklischen Ketonen) unter sauren Bedingungen. Die Gruppe anti zur Hydroxylgruppe wandert zum Stickstoff. Industrielle Synthese von Caprolactam (Nylon-6-Vorstufe) aus Cyclohexanonoxim.",
        "general_equation": "R2C=N-OH --H+/heat--> R-CO-NH-R'",
        "example_smiles": {"reactant": "C1CCC(=NO)CC1", "product": "O=C1CCCCCN1", "reagent": "H2SO4, heat"},
        "conditions_en": ["Strong acid catalyst (H2SO4, PCl5, SOCl2)", "Heat", "Anti group to OH migrates", "Industrial: oleum (fuming H2SO4)"],
        "conditions_de": ["Starke Saeurekatalyse (H2SO4, PCl5, SOCl2)", "Waerme", "Anti-Gruppe zur OH wandert", "Industriell: Oleum (rauchende H2SO4)"],
        "mechanism_steps_en": [
            "1. Hydroxyl group protonated (or converted to better leaving group)",
            "2. 1,2-shift: anti group migrates from carbon to nitrogen with loss of water",
            "3. Nitrilium ion intermediate (or iminol)",
            "4. Water attacks, tautomerization gives amide product"
        ],
        "mechanism_steps_de": [
            "1. Hydroxylgruppe protoniert (oder in bessere Abgangsgruppe umgewandelt)",
            "2. 1,2-Verschiebung: Anti-Gruppe wandert vom Kohlenstoff zum Stickstoff unter Wasserabspaltung",
            "3. Nitrilium-Ion-Intermediat (oder Iminol)",
            "4. Wasserangriff, Tautomerisierung ergibt Amid-Produkt"
        ],
        "keywords": ["Beckmann", "rearrangement", "oxime", "amide", "lactam", "caprolactam", "migration"],
    },
    {
        "id": "claisen_rearrangement",
        "name_en": "Claisen Rearrangement",
        "name_de": "Claisen-Umlagerung",
        "category": "rearrangement",
        "difficulty": "advanced",
        "description_en": "Thermal [3,3]-sigmatropic rearrangement of allyl vinyl ethers to gamma,delta-unsaturated carbonyl compounds. Proceeds through a chair-like transition state. Suprafacial on both components.",
        "description_de": "Thermische [3,3]-sigmatrope Umlagerung von Allylvinylethern zu Gamma,Delta-ungesaettigten Carbonylverbindungen. Verlaeuft ueber einen stuhlaehnlichen Uebergangszustand. Suprafazial auf beiden Komponenten.",
        "general_equation": "CH2=CH-O-CH2-CH=CH2 -> CH2=CH-CH2-CH2-CHO",
        "example_smiles": {"reactant": "C=COC/C=C", "product": "C=CCC(C=C)=O", "reagent": "heat (200 C)"},
        "conditions_en": ["Thermal activation (150-250 C)", "No catalyst needed (pericyclic)", "Chair-like transition state", "[3,3]-sigmatropic shift"],
        "conditions_de": ["Thermische Aktivierung (150-250 C)", "Kein Katalysator noetig (perizyklisch)", "Stuhlaehnlicher Uebergangszustand", "[3,3]-sigmatrope Verschiebung"],
        "mechanism_steps_en": [
            "1. Allyl vinyl ether adopts chair-like conformation",
            "2. Concerted [3,3]-sigmatropic shift through 6-membered transition state",
            "3. C-O bond breaks while C-C bond forms simultaneously",
            "4. Enol tautomerizes to gamma,delta-unsaturated carbonyl"
        ],
        "mechanism_steps_de": [
            "1. Allylvinylether nimmt stuhlaehnliche Konformation ein",
            "2. Konzertierte [3,3]-sigmatrope Verschiebung ueber 6-gliedrigen Uebergangszustand",
            "3. C-O-Bindung bricht, waehrend C-C-Bindung gleichzeitig entsteht",
            "4. Enol tautomerisiert zu Gamma,Delta-ungesaettigtem Carbonyl"
        ],
        "keywords": ["Claisen", "rearrangement", "sigmatropic", "[3,3]", "pericyclic", "allyl vinyl ether"],
    },
    {
        "id": "cope_rearrangement",
        "name_en": "Cope Rearrangement",
        "name_de": "Cope-Umlagerung",
        "category": "rearrangement",
        "difficulty": "advanced",
        "description_en": "Thermal [3,3]-sigmatropic rearrangement of 1,5-dienes. Proceeds through a chair-like transition state. Equilibrium favors the more thermodynamically stable isomer. Oxy-Cope variant involves 3-hydroxy-1,5-dienes.",
        "description_de": "Thermische [3,3]-sigmatrope Umlagerung von 1,5-Dienen. Verlaeuft ueber einen stuhlaehnlichen Uebergangszustand. Gleichgewicht beguenstigt das thermodynamisch stabilere Isomer. Oxy-Cope-Variante betrifft 3-Hydroxy-1,5-Diene.",
        "general_equation": "CH2=CH-CH2-CH2-CH=CH2 -> CH2=CH-CH2-CH2-CH=CH2 (isomer)",
        "example_smiles": {"reactant": "C=CCC/C=C/C", "product": "C/C=C/CCC=C", "reagent": "heat (200-300 C)"},
        "conditions_en": ["Thermal activation (200-300 C)", "Concerted pericyclic mechanism", "Chair-like transition state preferred", "Oxy-Cope: KH base makes it irreversible"],
        "conditions_de": ["Thermische Aktivierung (200-300 C)", "Konzertierter perizyklischer Mechanismus", "Stuhlaehnlicher Uebergangszustand bevorzugt", "Oxy-Cope: KH-Base macht es irreversibel"],
        "mechanism_steps_en": [
            "1. 1,5-Diene adopts chair-like conformation",
            "2. Concerted [3,3]-sigmatropic shift through 6-membered cyclic TS",
            "3. One C-C sigma bond breaks while a new C-C bond forms",
            "4. Product is an isomeric 1,5-diene"
        ],
        "mechanism_steps_de": [
            "1. 1,5-Dien nimmt stuhlaehnliche Konformation ein",
            "2. Konzertierte [3,3]-sigmatrope Verschiebung ueber 6-gliedrigen zyklischen UZ",
            "3. Eine C-C-Sigma-Bindung bricht, waehrend eine neue C-C-Bindung entsteht",
            "4. Produkt ist ein isomeres 1,5-Dien"
        ],
        "keywords": ["Cope", "rearrangement", "sigmatropic", "[3,3]", "1,5-diene", "pericyclic", "thermal"],
    },

    # ===== COUPLING =====
    {
        "id": "grignard_reaction",
        "name_en": "Grignard Reaction",
        "name_de": "Grignard-Reaktion",
        "category": "coupling",
        "difficulty": "beginner",
        "description_en": "Organomagnesium halides (RMgX) act as strong nucleophilic carbon sources, adding to electrophilic carbons. With aldehydes: secondary alcohols. With ketones: tertiary alcohols. With CO2: carboxylic acids. With formaldehyde: primary alcohols.",
        "description_de": "Organomagnesiumhalogenide (RMgX) wirken als starke nukleophile Kohlenstoffquellen und addieren an elektrophile Kohlenstoffe. Mit Aldehyden: sekundaere Alkohole. Mit Ketonen: tertiaere Alkohole. Mit CO2: Carbonsaeuren. Mit Formaldehyd: primaere Alkohole.",
        "general_equation": "RMgX + R'CHO -> R-CH(OH)-R' (after H3O+ workup)",
        "example_smiles": {"reactant": "CC=O", "product": "CCC(C)O", "reagent": "CH3CH2MgBr, then H3O+"},
        "conditions_en": ["Anhydrous ether solvent (Et2O or THF)", "Grignard reagent prepared from R-X + Mg", "Strictly anhydrous conditions", "Aqueous acid workup"],
        "conditions_de": ["Wasserfreies Etherloesungsmittel (Et2O oder THF)", "Grignard-Reagenz hergestellt aus R-X + Mg", "Streng wasserfreie Bedingungen", "Waessrig-saure Aufarbeitung"],
        "mechanism_steps_en": [
            "1. RMgBr acts as carbanion equivalent (R:-)",
            "2. Nucleophilic carbon attacks electrophilic carbonyl carbon",
            "3. Magnesium alkoxide intermediate forms",
            "4. Aqueous acid workup protonates alkoxide to alcohol"
        ],
        "mechanism_steps_de": [
            "1. RMgBr wirkt als Carbanion-Aequivalent (R:-)",
            "2. Nukleophiler Kohlenstoff greift elektrophilen Carbonylkohlenstoff an",
            "3. Magnesiumalkoxid-Intermediat entsteht",
            "4. Waessrig-saure Aufarbeitung protoniert Alkoxid zum Alkohol"
        ],
        "keywords": ["Grignard", "organometallic", "RMgX", "C-C bond formation", "nucleophilic addition"],
    },
    {
        "id": "wittig_reaction",
        "name_en": "Wittig Reaction",
        "name_de": "Wittig-Reaktion",
        "category": "coupling",
        "difficulty": "intermediate",
        "description_en": "Conversion of an aldehyde or ketone to an alkene using a phosphorus ylide (Wittig reagent). Forms a C=C bond with complete control of position. The driving force is formation of the strong P=O bond in triphenylphosphine oxide.",
        "description_de": "Umwandlung eines Aldehyds oder Ketons in ein Alken unter Verwendung eines Phosphorylids (Wittig-Reagenz). Bildet eine C=C-Bindung mit vollstaendiger Positionskontrolle. Triebkraft ist die Bildung der starken P=O-Bindung in Triphenylphosphinoxid.",
        "general_equation": "R2C=O + Ph3P=CHR' -> R2C=CHR' + Ph3P=O",
        "example_smiles": {"reactant": "CC=O", "product": "CC=C", "reagent": "Ph3P=CH2"},
        "conditions_en": ["Wittig reagent from Ph3P + R-CH2-X + base", "THF or Et2O as solvent", "0 C to room temperature", "Non-stabilized ylides give Z-alkene; stabilized ylides give E-alkene"],
        "conditions_de": ["Wittig-Reagenz aus Ph3P + R-CH2-X + Base", "THF oder Et2O als Loesungsmittel", "0 C bis Raumtemperatur", "Nicht-stabilisierte Ylide ergeben Z-Alken; stabilisierte Ylide ergeben E-Alken"],
        "mechanism_steps_en": [
            "1. Ylide carbon (nucleophilic) attacks carbonyl carbon",
            "2. Betaine intermediate forms (zwitterionic)",
            "3. Betaine cyclizes to 4-membered oxaphosphetane ring",
            "4. Retro-[2+2] cycloreversion gives alkene + triphenylphosphine oxide"
        ],
        "mechanism_steps_de": [
            "1. Ylid-Kohlenstoff (nukleophil) greift Carbonylkohlenstoff an",
            "2. Betain-Intermediat entsteht (zwitterionisch)",
            "3. Betain cyclisiert zum 4-gliedrigen Oxaphosphetan-Ring",
            "4. Retro-[2+2]-Cycloreversion ergibt Alken + Triphenylphosphinoxid"
        ],
        "keywords": ["Wittig", "ylide", "phosphorus", "alkene", "C=C formation", "triphenylphosphine"],
    },
    {
        "id": "aldol_condensation",
        "name_en": "Aldol Condensation",
        "name_de": "Aldolkondensation",
        "category": "coupling",
        "difficulty": "intermediate",
        "description_en": "An enolate or enol adds to a carbonyl to form a beta-hydroxy carbonyl (aldol product). Under heating or acidic/basic conditions, dehydration gives the alpha,beta-unsaturated carbonyl (condensation product). Key C-C bond forming reaction.",
        "description_de": "Ein Enolat oder Enol addiert an ein Carbonyl und bildet ein Beta-Hydroxycarbonyl (Aldolprodukt). Unter Erwaermung oder sauren/basischen Bedingungen ergibt Dehydratisierung das Alpha,Beta-ungesaettigte Carbonyl (Kondensationsprodukt). Wichtige C-C-Bindungsbildungsreaktion.",
        "general_equation": "2 R-CH2-CHO --base--> R-CH2-CH(OH)-CH(R)-CHO --heat--> R-CH2-CH=C(R)-CHO",
        "example_smiles": {"reactant": "CC=O", "product": "CC(O)CC=O", "reagent": "NaOH"},
        "conditions_en": ["Base (NaOH, LDA) or acid catalyst", "Low temperature for kinetic aldol", "Heat for condensation (dehydration)", "Crossed aldol: use LDA + one specific enolate"],
        "conditions_de": ["Base (NaOH, LDA) oder Saeurekatalyse", "Niedrige Temperatur fuer kinetisches Aldol", "Waerme fuer Kondensation (Dehydratisierung)", "Gekreuztes Aldol: LDA + ein bestimmtes Enolat verwenden"],
        "mechanism_steps_en": [
            "1. Base deprotonates alpha-carbon to form enolate",
            "2. Enolate attacks electrophilic carbonyl of another molecule",
            "3. Alkoxide protonated to give beta-hydroxy carbonyl (aldol product)",
            "4. Heating: E1cb elimination of water gives alpha,beta-unsaturated carbonyl"
        ],
        "mechanism_steps_de": [
            "1. Base deprotoniert Alpha-Kohlenstoff zum Enolat",
            "2. Enolat greift elektrophiles Carbonyl eines anderen Molekuels an",
            "3. Alkoxid protoniert ergibt Beta-Hydroxycarbonyl (Aldolprodukt)",
            "4. Erwaermen: E1cb-Eliminierung von Wasser ergibt Alpha,Beta-ungesaettigtes Carbonyl"
        ],
        "keywords": ["aldol", "condensation", "enolate", "C-C bond", "beta-hydroxy carbonyl", "dehydration"],
    },
    {
        "id": "diels_alder",
        "name_en": "Diels-Alder Reaction",
        "name_de": "Diels-Alder-Reaktion",
        "category": "coupling",
        "difficulty": "intermediate",
        "description_en": "A [4+2] cycloaddition between a conjugated diene (4 pi electrons) and a dienophile (2 pi electrons) to form a six-membered ring. Concerted, stereospecific (syn addition), and thermally allowed by Woodward-Hoffmann rules.",
        "description_de": "Eine [4+2]-Cycloaddition zwischen einem konjugierten Dien (4 Pi-Elektronen) und einem Dienophil (2 Pi-Elektronen) zur Bildung eines Sechsrings. Konzertiert, stereospezifisch (syn-Addition) und thermisch erlaubt nach Woodward-Hoffmann-Regeln.",
        "general_equation": "diene + dienophile -> cyclohexene",
        "example_smiles": {"reactant": "C=CC=C", "product": "C1CC=CCC1", "reagent": "C=C (ethylene), heat"},
        "conditions_en": ["Electron-rich diene + electron-poor dienophile (normal demand)", "Thermal activation (no UV needed)", "Diene must be in s-cis conformation", "Lewis acid catalyst can lower activation energy"],
        "conditions_de": ["Elektronenreiches Dien + elektronenarmes Dienophil (normaler Bedarf)", "Thermische Aktivierung (kein UV noetig)", "Dien muss in s-cis-Konformation sein", "Lewis-Saeure-Katalysator kann Aktivierungsenergie senken"],
        "mechanism_steps_en": [
            "1. Diene adopts s-cis conformation",
            "2. HOMO of diene interacts with LUMO of dienophile",
            "3. Concerted [4+2] cycloaddition: three bonds rearrange simultaneously",
            "4. Six-membered ring with cis stereochemistry (endo rule for kinetic product)"
        ],
        "mechanism_steps_de": [
            "1. Dien nimmt s-cis-Konformation ein",
            "2. HOMO des Diens interagiert mit LUMO des Dienophils",
            "3. Konzertierte [4+2]-Cycloaddition: drei Bindungen lagern sich gleichzeitig um",
            "4. Sechsring mit cis-Stereochemie (endo-Regel fuer kinetisches Produkt)"
        ],
        "keywords": ["Diels-Alder", "cycloaddition", "[4+2]", "pericyclic", "diene", "dienophile", "concerted"],
    },
    {
        "id": "heck_reaction",
        "name_en": "Heck Reaction",
        "name_de": "Heck-Reaktion",
        "category": "coupling",
        "difficulty": "advanced",
        "description_en": "Palladium-catalyzed cross-coupling of an aryl or vinyl halide with an alkene. Forms a new C-C bond with retention of alkene geometry. One of the most important Pd-catalyzed reactions in organic synthesis.",
        "description_de": "Palladium-katalysierte Kreuzkupplung eines Aryl- oder Vinylhalogenids mit einem Alken. Bildet eine neue C-C-Bindung unter Erhalt der Alken-Geometrie. Eine der wichtigsten Pd-katalysierten Reaktionen in der organischen Synthese.",
        "general_equation": "Ar-X + CH2=CHR --Pd catalyst--> Ar-CH=CHR + HX",
        "example_smiles": {"reactant": "c1ccc(Br)cc1", "product": "C(/C=C/c1ccccc1)", "reagent": "CH2=CH2, Pd(OAc)2, PPh3, Et3N"},
        "conditions_en": ["Pd(0) catalyst (Pd(OAc)2/PPh3 or Pd(PPh3)4)", "Base (Et3N, K2CO3)", "Aryl/vinyl halide (I > Br >> Cl)", "DMF or toluene, 80-150 C"],
        "conditions_de": ["Pd(0)-Katalysator (Pd(OAc)2/PPh3 oder Pd(PPh3)4)", "Base (Et3N, K2CO3)", "Aryl-/Vinylhalogenid (I > Br >> Cl)", "DMF oder Toluol, 80-150 C"],
        "mechanism_steps_en": [
            "1. Oxidative addition: Ar-X adds to Pd(0) giving Ar-Pd(II)-X",
            "2. Syn migratory insertion: alkene inserts into Pd-Ar bond",
            "3. Beta-hydride elimination: Pd-H eliminated to form new alkene",
            "4. Base regenerates Pd(0) by removing HX, completing catalytic cycle"
        ],
        "mechanism_steps_de": [
            "1. Oxidative Addition: Ar-X addiert an Pd(0) und ergibt Ar-Pd(II)-X",
            "2. Syn-Insertionswanderung: Alken inseriert in Pd-Ar-Bindung",
            "3. Beta-Hydrid-Eliminierung: Pd-H wird eliminiert und bildet neues Alken",
            "4. Base regeneriert Pd(0) durch Entfernung von HX, katalytischer Zyklus geschlossen"
        ],
        "keywords": ["Heck", "palladium", "cross-coupling", "catalytic", "aryl halide", "alkene", "Pd(0)"],
    },

    # ===== PROTECTION / FUNCTIONAL GROUP INTERCONVERSION =====
    {
        "id": "fischer_esterification",
        "name_en": "Fischer Esterification",
        "name_de": "Fischer-Veresterung",
        "category": "other",
        "difficulty": "beginner",
        "description_en": "Acid-catalyzed condensation of a carboxylic acid with an alcohol to form an ester and water. Reversible equilibrium reaction driven forward by excess alcohol or removal of water (Le Chatelier's principle).",
        "description_de": "Saeurekatalysierte Kondensation einer Carbonsaeure mit einem Alkohol zu einem Ester und Wasser. Reversible Gleichgewichtsreaktion, die durch Alkoholueberschuss oder Wasserentfernung vorangetrieben wird (Le Chatelier-Prinzip).",
        "general_equation": "R-COOH + R'-OH <--H+--> R-COOR' + H2O",
        "example_smiles": {"reactant": "CC(=O)O", "product": "CC(=O)OCC", "reagent": "EtOH, H2SO4 (cat.)"},
        "conditions_en": ["Acid catalyst (H2SO4, p-TsOH, HCl)", "Excess alcohol or Dean-Stark trap", "Reflux conditions", "Equilibrium reaction - needs driving force"],
        "conditions_de": ["Saeurekatalysator (H2SO4, p-TsOH, HCl)", "Alkoholueberschuss oder Dean-Stark-Falle", "Rueckflussbedingungen", "Gleichgewichtsreaktion - braucht Triebkraft"],
        "mechanism_steps_en": [
            "1. Protonation of carbonyl oxygen activates carbonyl",
            "2. Alcohol attacks protonated carbonyl (nucleophilic addition)",
            "3. Proton transfer, then loss of water (elimination)",
            "4. Loss of proton from catalyst gives ester product"
        ],
        "mechanism_steps_de": [
            "1. Protonierung des Carbonylsauerstoffs aktiviert Carbonyl",
            "2. Alkohol greift protoniertes Carbonyl an (nukleophile Addition)",
            "3. Protonentransfer, dann Wasserabspaltung (Eliminierung)",
            "4. Protonenabgabe vom Katalysator ergibt Esterprodukt"
        ],
        "keywords": ["Fischer", "esterification", "carboxylic acid", "alcohol", "ester", "equilibrium", "condensation"],
    },
    {
        "id": "amide_formation",
        "name_en": "Amide Formation",
        "name_de": "Amidbildung",
        "category": "other",
        "difficulty": "intermediate",
        "description_en": "Formation of an amide bond by reaction of an amine with an activated carboxylic acid derivative (acid chloride, anhydride, or activated ester). Direct coupling of acid + amine requires high temperature or coupling reagents.",
        "description_de": "Bildung einer Amidbindung durch Reaktion eines Amins mit einem aktivierten Carbonsaeurederivat (Saeurehalogenid, Anhydrid oder aktivierter Ester). Direkte Kupplung von Saeure + Amin erfordert hohe Temperatur oder Kupplungsreagenzien.",
        "general_equation": "R-COCl + R'-NH2 -> R-CO-NHR' + HCl",
        "example_smiles": {"reactant": "CC(=O)Cl", "product": "CC(=O)NC", "reagent": "CH3NH2, Et3N"},
        "conditions_en": ["Acid chloride + amine (most common lab method)", "Base to scavenge HCl (Et3N, pyridine)", "Coupling reagents (DCC, EDC, HATU) for direct acid + amine", "0 C to room temperature"],
        "conditions_de": ["Saeurehalogenid + Amin (gaengigste Labormethode)", "Base zum Abfangen von HCl (Et3N, Pyridin)", "Kupplungsreagenzien (DCC, EDC, HATU) fuer direkte Saeure + Amin", "0 C bis Raumtemperatur"],
        "mechanism_steps_en": [
            "1. Amine nitrogen attacks electrophilic carbonyl carbon of acid chloride",
            "2. Tetrahedral intermediate forms",
            "3. Chloride leaves, restoring carbonyl",
            "4. Base deprotonates ammonium to give neutral amide"
        ],
        "mechanism_steps_de": [
            "1. Amin-Stickstoff greift elektrophilen Carbonylkohlenstoff des Saeurehalogenids an",
            "2. Tetraedrisches Intermediat entsteht",
            "3. Chlorid verlasst, Carbonyl wird wiederhergestellt",
            "4. Base deprotoniert Ammonium zum neutralen Amid"
        ],
        "keywords": ["amide", "peptide bond", "acid chloride", "amine", "coupling", "acylation"],
    },
    {
        "id": "acetal_formation",
        "name_en": "Acetal Formation",
        "name_de": "Acetalbildung",
        "category": "other",
        "difficulty": "intermediate",
        "description_en": "Acid-catalyzed reaction of an aldehyde or ketone with two equivalents of alcohol to form an acetal. Commonly used as a protecting group for carbonyls. Reversible: removed by aqueous acid hydrolysis.",
        "description_de": "Saeurekatalysierte Reaktion eines Aldehyds oder Ketons mit zwei Aequivalenten Alkohol zur Bildung eines Acetals. Haeufig als Schutzgruppe fuer Carbonyle verwendet. Reversibel: Entfernung durch waessrig-saure Hydrolyse.",
        "general_equation": "R2C=O + 2 R'OH --H+--> R2C(OR')2 + H2O",
        "example_smiles": {"reactant": "CC=O", "product": "CC(OC)OC", "reagent": "MeOH, H+ (cat.), Dean-Stark"},
        "conditions_en": ["Acid catalyst (p-TsOH, H2SO4)", "Excess alcohol or 1,2-diol (gives cyclic acetal)", "Remove water (Dean-Stark trap)", "Stable to base, nucleophiles, reducing agents"],
        "conditions_de": ["Saeurekatalysator (p-TsOH, H2SO4)", "Alkoholueberschuss oder 1,2-Diol (ergibt zyklisches Acetal)", "Wasser entfernen (Dean-Stark-Falle)", "Stabil gegenueber Basen, Nukleophilen, Reduktionsmitteln"],
        "mechanism_steps_en": [
            "1. Protonation of carbonyl oxygen",
            "2. First alcohol attacks, proton transfer, loss of water -> oxocarbenium ion",
            "3. Second alcohol attacks oxocarbenium ion",
            "4. Loss of proton gives acetal (two OR groups on same carbon)"
        ],
        "mechanism_steps_de": [
            "1. Protonierung des Carbonylsauerstoffs",
            "2. Erster Alkohol greift an, Protonentransfer, Wasserabspaltung -> Oxocarbenium-Ion",
            "3. Zweiter Alkohol greift Oxocarbenium-Ion an",
            "4. Protonenabgabe ergibt Acetal (zwei OR-Gruppen am selben Kohlenstoff)"
        ],
        "keywords": ["acetal", "protecting group", "carbonyl", "hemiacetal", "oxocarbenium", "reversible"],
    },

    # ===== OTHER =====
    {
        "id": "friedel_crafts_alkylation",
        "name_en": "Friedel-Crafts Alkylation",
        "name_de": "Friedel-Crafts-Alkylierung",
        "category": "other",
        "difficulty": "intermediate",
        "description_en": "Lewis acid-catalyzed alkylation of an aromatic ring with an alkyl halide or alkene. Forms a new C-C bond to the ring. Prone to polyalkylation (product more reactive than starting material) and carbocation rearrangements.",
        "description_de": "Lewis-Saeure-katalysierte Alkylierung eines aromatischen Rings mit einem Alkylhalogenid oder Alken. Bildet eine neue C-C-Bindung zum Ring. Neigung zu Polyalkylierung (Produkt reaktiver als Ausgangsmaterial) und Carbokation-Umlagerungen.",
        "general_equation": "Ar-H + R-X --AlCl3--> Ar-R + HX",
        "example_smiles": {"reactant": "c1ccccc1", "product": "CCc1ccccc1", "reagent": "CH3CH2Cl, AlCl3"},
        "conditions_en": ["Lewis acid catalyst (AlCl3, FeCl3, BF3)", "Alkyl halide, alkene, or alcohol as electrophile", "Ring must not be strongly deactivated", "Cannot stop at monoalkylation easily"],
        "conditions_de": ["Lewis-Saeure-Katalysator (AlCl3, FeCl3, BF3)", "Alkylhalogenid, Alken oder Alkohol als Elektrophil", "Ring darf nicht stark deaktiviert sein", "Monoalkylierung schwer zu stoppen"],
        "mechanism_steps_en": [
            "1. Lewis acid generates carbocation from alkyl halide (R-X + AlCl3 -> R+ + AlCl4-)",
            "2. Aromatic pi electrons attack carbocation",
            "3. Sigma complex (arenium ion) intermediate",
            "4. Loss of proton restores aromaticity, AlCl3 regenerated"
        ],
        "mechanism_steps_de": [
            "1. Lewis-Saeure erzeugt Carbokation aus Alkylhalogenid (R-X + AlCl3 -> R+ + AlCl4-)",
            "2. Aromatische Pi-Elektronen greifen Carbokation an",
            "3. Sigma-Komplex (Arenium-Ion)-Intermediat",
            "4. Protonenverlust stellt Aromatizitaet wieder her, AlCl3 regeneriert"
        ],
        "keywords": ["Friedel-Crafts", "alkylation", "Lewis acid", "aromatic", "AlCl3", "carbocation"],
    },
    {
        "id": "friedel_crafts_acylation",
        "name_en": "Friedel-Crafts Acylation",
        "name_de": "Friedel-Crafts-Acylierung",
        "category": "other",
        "difficulty": "intermediate",
        "description_en": "Lewis acid-catalyzed acylation of an aromatic ring with an acyl chloride or anhydride. Forms an aryl ketone. Avoids rearrangement problems of alkylation because the acylium ion is resonance-stabilized. Does not polyacylate.",
        "description_de": "Lewis-Saeure-katalysierte Acylierung eines aromatischen Rings mit einem Acylchlorid oder Anhydrid. Bildet ein Arylketon. Vermeidet Umlagerungsprobleme der Alkylierung, da das Acylium-Ion resonanzstabilisiert ist. Keine Polyacylierung.",
        "general_equation": "Ar-H + R-COCl --AlCl3--> Ar-CO-R + HCl",
        "example_smiles": {"reactant": "c1ccccc1", "product": "O=C(C)c1ccccc1", "reagent": "CH3COCl, AlCl3"},
        "conditions_en": ["AlCl3 (>1 equiv, complexes with product ketone)", "Acyl chloride or anhydride", "No carbocation rearrangement", "Product is deactivated, so no polyacylation"],
        "conditions_de": ["AlCl3 (>1 Aequiv., komplexiert mit Produkt-Keton)", "Acylchlorid oder Anhydrid", "Keine Carbokation-Umlagerung", "Produkt ist deaktiviert, daher keine Polyacylierung"],
        "mechanism_steps_en": [
            "1. AlCl3 reacts with acyl chloride to form acylium ion (R-C=O+)",
            "2. Acylium ion (resonance-stabilized, no rearrangement) is electrophile",
            "3. Aromatic pi electrons attack acylium -> sigma complex",
            "4. Deprotonation restores aromaticity; AlCl3 complexes with product"
        ],
        "mechanism_steps_de": [
            "1. AlCl3 reagiert mit Acylchlorid und bildet Acylium-Ion (R-C=O+)",
            "2. Acylium-Ion (resonanzstabilisiert, keine Umlagerung) ist Elektrophil",
            "3. Aromatische Pi-Elektronen greifen Acylium an -> Sigma-Komplex",
            "4. Deprotonierung stellt Aromatizitaet wieder her; AlCl3 komplexiert mit Produkt"
        ],
        "keywords": ["Friedel-Crafts", "acylation", "acylium", "aryl ketone", "Lewis acid", "no rearrangement"],
    },
    {
        "id": "hofmann_elimination",
        "name_en": "Hofmann Elimination",
        "name_de": "Hofmann-Eliminierung",
        "category": "elimination",
        "difficulty": "intermediate",
        "description_en": "Elimination from a quaternary ammonium salt using a strong base (typically Ag2O/H2O). Gives the less substituted alkene (anti-Zaitsev or Hofmann product) because the bulky -NMe3+ leaving group causes the base to abstract the less hindered proton.",
        "description_de": "Eliminierung aus einem quartaeren Ammoniumsalz unter Verwendung einer starken Base (typischerweise Ag2O/H2O). Ergibt das weniger substituierte Alken (anti-Zaitsev oder Hofmann-Produkt), da die sperrige -NMe3+-Abgangsgruppe die Base veranlasst, das weniger gehinderte Proton zu abstrahieren.",
        "general_equation": "R-CH2-CH(NMe3+)-R' --Ag2O/heat--> R-CH=CH2 + NMe3 (less substituted alkene)",
        "example_smiles": {"reactant": "CCC([N+](C)(C)C)C", "product": "C=CC(C)C", "reagent": "Ag2O, H2O, heat"},
        "conditions_en": ["Quaternary ammonium salt (exhaustive methylation)", "Ag2O in water (generates OH-)", "Heat", "Gives Hofmann (less substituted) product"],
        "conditions_de": ["Quartaeres Ammoniumsalz (erschoepfende Methylierung)", "Ag2O in Wasser (erzeugt OH-)", "Waerme", "Ergibt Hofmann-Produkt (weniger substituiert)"],
        "mechanism_steps_en": [
            "1. Amine exhaustively methylated to quaternary ammonium salt",
            "2. Ag2O provides hydroxide as base",
            "3. Base abstracts less hindered beta-proton (away from bulky NMe3+)",
            "4. E2 elimination gives less substituted alkene (Hofmann product)"
        ],
        "mechanism_steps_de": [
            "1. Amin erschoepfend methyliert zum quartaeren Ammoniumsalz",
            "2. Ag2O liefert Hydroxid als Base",
            "3. Base abstrahiert weniger gehindertes Beta-Proton (weg vom sperrigen NMe3+)",
            "4. E2-Eliminierung ergibt weniger substituiertes Alken (Hofmann-Produkt)"
        ],
        "keywords": ["Hofmann", "elimination", "anti-Zaitsev", "quaternary ammonium", "less substituted alkene"],
    },

    # ===== SUBSTITUTION (additional) =====
    {
        "id": "finkelstein",
        "name_en": "Finkelstein Reaction",
        "name_de": "Finkelstein-Reaktion",
        "category": "substitution",
        "difficulty": "intermediate",
        "description_en": "Halide exchange reaction where an alkyl chloride or bromide is converted to an alkyl iodide by treatment with NaI in acetone. Driven by the precipitation of NaCl or NaBr, which are insoluble in acetone (Le Chatelier's principle).",
        "description_de": "Halogenidaustauschreaktion, bei der ein Alkylchlorid oder -bromid durch Behandlung mit NaI in Aceton in ein Alkyliodid umgewandelt wird. Angetrieben durch die Faellung von NaCl oder NaBr, die in Aceton unloeslich sind (Le-Chatelier-Prinzip).",
        "general_equation": "R-Cl(Br) + NaI --acetone--> R-I + NaCl(NaBr) (precipitate)",
        "example_smiles": {"reactant": "CCBr", "product": "CCI", "reagent": "NaI, acetone"},
        "conditions_en": ["NaI in acetone (dry)", "SN2 mechanism", "Primary or secondary alkyl halides", "NaCl/NaBr precipitate drives equilibrium"],
        "conditions_de": ["NaI in Aceton (trocken)", "SN2-Mechanismus", "Primaere oder sekundaere Alkylhalogenide", "NaCl/NaBr-Niederschlag treibt Gleichgewicht"],
        "mechanism_steps_en": [
            "1. Iodide ion acts as nucleophile in SN2 reaction",
            "2. Backside attack on electrophilic carbon bearing Cl or Br",
            "3. Leaving group (Cl- or Br-) departs",
            "4. NaCl or NaBr precipitates from acetone, driving equilibrium forward"
        ],
        "mechanism_steps_de": [
            "1. Iodid-Ion wirkt als Nukleophil in SN2-Reaktion",
            "2. Rueckseitiger Angriff auf elektrophiles Kohlenstoffatom mit Cl oder Br",
            "3. Abgangsgruppe (Cl- oder Br-) verlasst",
            "4. NaCl oder NaBr faellt aus Aceton aus, treibt Gleichgewicht voran"
        ],
        "keywords": ["Finkelstein", "halide exchange", "SN2", "NaI", "acetone", "precipitation"],
    },
    {
        "id": "gabriel_synthesis",
        "name_en": "Gabriel Synthesis",
        "name_de": "Gabriel-Synthese",
        "category": "substitution",
        "difficulty": "intermediate",
        "description_en": "Synthesis of primary amines from potassium phthalimide and an alkyl halide via SN2, followed by hydrazinolysis to release the free amine. Avoids over-alkylation problems of direct NH3 alkylation.",
        "description_de": "Synthese primaerer Amine aus Kaliumphthalimid und einem Alkylhalogenid ueber SN2, gefolgt von Hydrazinolyse zur Freisetzung des freien Amins. Vermeidet Ueberalkylierungsprobleme der direkten NH3-Alkylierung.",
        "general_equation": "Phthalimide-K+ + R-X -> Phthalimide-R --N2H4--> R-NH2 + phthalhydrazide",
        "example_smiles": {"reactant": "O=C1c2ccccc2C(=O)N1[K]", "product": "CCN", "reagent": "1. CH3CH2Br, 2. N2H4"},
        "conditions_en": ["Potassium phthalimide as nitrogen nucleophile", "SN2 with primary alkyl halide", "Hydrazinolysis (Ing-Manske) to release amine", "Yields primary amines exclusively"],
        "conditions_de": ["Kaliumphthalimid als Stickstoff-Nukleophil", "SN2 mit primaeren Alkylhalogenid", "Hydrazinolyse (Ing-Manske) zur Freisetzung des Amins", "Ergibt ausschliesslich primaere Amine"],
        "mechanism_steps_en": [
            "1. Phthalimide anion attacks alkyl halide in SN2 reaction",
            "2. N-alkylphthalimide product forms",
            "3. Treatment with hydrazine (N2H4) cleaves both C-N bonds to imide",
            "4. Free primary amine released, phthalhydrazide byproduct"
        ],
        "mechanism_steps_de": [
            "1. Phthalimid-Anion greift Alkylhalogenid in SN2-Reaktion an",
            "2. N-Alkylphthalimid-Produkt entsteht",
            "3. Behandlung mit Hydrazin (N2H4) spaltet beide C-N-Bindungen zum Imid",
            "4. Freies primaeres Amin freigesetzt, Phthalhydrazid als Nebenprodukt"
        ],
        "keywords": ["Gabriel", "phthalimide", "primary amine", "SN2", "hydrazinolysis"],
    },
    {
        "id": "williamson_ether",
        "name_en": "Williamson Ether Synthesis",
        "name_de": "Williamson-Ethersynthese",
        "category": "substitution",
        "difficulty": "beginner",
        "description_en": "Formation of an ether by SN2 reaction of an alkoxide ion with a primary alkyl halide or tosylate. The alkoxide is generated by deprotonation of an alcohol with NaH or Na metal. Best with primary substrates to avoid E2.",
        "description_de": "Bildung eines Ethers durch SN2-Reaktion eines Alkoxid-Ions mit einem primaeren Alkylhalogenid oder Tosylat. Das Alkoxid wird durch Deprotonierung eines Alkohols mit NaH oder Na-Metall erzeugt. Am besten mit primaeren Substraten, um E2 zu vermeiden.",
        "general_equation": "R-O(-) + R'-X -> R-O-R' + X(-)",
        "example_smiles": {"reactant": "[O-]CC", "product": "CCOCC", "reagent": "CH3CH2Br"},
        "conditions_en": ["NaH or Na to generate alkoxide", "Primary alkyl halide or tosylate (SN2)", "Avoid secondary/tertiary substrates (E2 dominates)", "THF or DMF as solvent"],
        "conditions_de": ["NaH oder Na zur Erzeugung des Alkoxids", "Primaeres Alkylhalogenid oder Tosylat (SN2)", "Sekundaere/tertiaere Substrate vermeiden (E2 dominiert)", "THF oder DMF als Loesungsmittel"],
        "mechanism_steps_en": [
            "1. Strong base (NaH) deprotonates alcohol to form alkoxide",
            "2. Alkoxide acts as nucleophile in SN2 reaction",
            "3. Backside attack on primary alkyl halide",
            "4. Ether product forms with inversion at electrophilic carbon"
        ],
        "mechanism_steps_de": [
            "1. Starke Base (NaH) deprotoniert Alkohol zum Alkoxid",
            "2. Alkoxid wirkt als Nukleophil in SN2-Reaktion",
            "3. Rueckseitiger Angriff auf primaeres Alkylhalogenid",
            "4. Etherprodukt entsteht mit Inversion am elektrophilen Kohlenstoff"
        ],
        "keywords": ["Williamson", "ether", "alkoxide", "SN2", "primary halide"],
    },

    # ===== ELIMINATION (additional) =====
    {
        "id": "zaitsev_elimination",
        "name_en": "Zaitsev Elimination",
        "name_de": "Zaitsev-Eliminierung",
        "category": "elimination",
        "difficulty": "beginner",
        "description_en": "E2 elimination that gives the more substituted (thermodynamically more stable) alkene as the major product. The base abstracts the proton from the beta-carbon with fewer hydrogens, leading to the more substituted double bond.",
        "description_de": "E2-Eliminierung, die das hoeher substituierte (thermodynamisch stabilere) Alken als Hauptprodukt ergibt. Die Base abstrahiert das Proton vom Beta-Kohlenstoff mit weniger Wasserstoffatomen, was zur hoeher substituierten Doppelbindung fuehrt.",
        "general_equation": "R-CHX-CH(R)-CH3 + Base -> R-CH=C(R)-CH3 (more substituted, major) + R-CH2-C(R)=CH2 (minor)",
        "example_smiles": {"reactant": "CCC(C)Br", "product": "CC=CC", "reagent": "NaOEt, EtOH, heat"},
        "conditions_en": ["Strong, small base (NaOEt, NaOH)", "E2 mechanism", "Anti-periplanar geometry required", "More substituted alkene is major product"],
        "conditions_de": ["Starke, kleine Base (NaOEt, NaOH)", "E2-Mechanismus", "Anti-periplanare Geometrie erforderlich", "Hoeher substituiertes Alken ist Hauptprodukt"],
        "mechanism_steps_en": [
            "1. Base approaches beta-proton anti-periplanar to leaving group",
            "2. Proton abstracted from carbon bearing fewer H atoms",
            "3. Concerted: C-H breaks, C=C forms, C-X breaks simultaneously",
            "4. More substituted alkene (Zaitsev product) is thermodynamically favored"
        ],
        "mechanism_steps_de": [
            "1. Base naehert sich dem Beta-Proton anti-periplanar zur Abgangsgruppe",
            "2. Proton wird vom Kohlenstoff mit weniger H-Atomen abstrahiert",
            "3. Konzertiert: C-H bricht, C=C bildet sich, C-X bricht gleichzeitig",
            "4. Hoeher substituiertes Alken (Zaitsev-Produkt) ist thermodynamisch beguenstigt"
        ],
        "keywords": ["Zaitsev", "Saytzeff", "elimination", "E2", "more substituted alkene", "thermodynamic"],
    },
    {
        "id": "dehydration_alcohols",
        "name_en": "Dehydration of Alcohols",
        "name_de": "Dehydratisierung von Alkoholen",
        "category": "elimination",
        "difficulty": "beginner",
        "description_en": "Acid-catalyzed elimination of water from an alcohol to form an alkene. Tertiary alcohols react fastest (E1), primary alcohols require harsh conditions (E2). Follows Zaitsev's rule. Concentrated H2SO4 or H3PO4 at elevated temperature.",
        "description_de": "Saeurekatalysierte Eliminierung von Wasser aus einem Alkohol zur Bildung eines Alkens. Tertiaere Alkohole reagieren am schnellsten (E1), primaere Alkohole erfordern harte Bedingungen (E2). Folgt der Zaitsev-Regel. Konzentrierte H2SO4 oder H3PO4 bei erhoehter Temperatur.",
        "general_equation": "R-CH(OH)-CHR'2 --H2SO4, heat--> R-CH=CR'2 + H2O",
        "example_smiles": {"reactant": "CC(O)C", "product": "CC=C", "reagent": "H2SO4, heat"},
        "conditions_en": ["Concentrated H2SO4 or H3PO4", "Heat (typically 170 C for primary, lower for tertiary)", "Tertiary > secondary > primary reactivity", "Zaitsev product predominates"],
        "conditions_de": ["Konzentrierte H2SO4 oder H3PO4", "Waerme (typisch 170 C fuer primaer, niedriger fuer tertiaer)", "Tertiaer > sekundaer > primaer Reaktivitaet", "Zaitsev-Produkt ueberwiegt"],
        "mechanism_steps_en": [
            "1. Protonation of hydroxyl group by acid catalyst",
            "2. Water leaves to form carbocation (E1 for 3/2 degree) or concerted E2 (1 degree)",
            "3. Loss of beta-proton forms alkene",
            "4. More substituted alkene is major product (Zaitsev)"
        ],
        "mechanism_steps_de": [
            "1. Protonierung der Hydroxylgruppe durch Saeurekatalysator",
            "2. Wasser verlasst und bildet Carbokation (E1 bei 3./2. Grad) oder konzertierte E2 (1. Grad)",
            "3. Verlust des Beta-Protons bildet Alken",
            "4. Hoeher substituiertes Alken ist Hauptprodukt (Zaitsev)"
        ],
        "keywords": ["dehydration", "alcohol", "elimination", "Zaitsev", "H2SO4", "E1", "alkene"],
    },

    # ===== ADDITION (additional) =====
    {
        "id": "markovnikov_addition",
        "name_en": "Markovnikov Addition",
        "name_de": "Markownikow-Addition",
        "category": "addition",
        "difficulty": "beginner",
        "description_en": "Addition of HX (HCl, HBr, HI) to an alkene following Markovnikov's rule: the hydrogen adds to the less substituted carbon and the halide to the more substituted carbon, proceeding through the more stable carbocation intermediate.",
        "description_de": "Addition von HX (HCl, HBr, HI) an ein Alken nach der Markownikow-Regel: der Wasserstoff addiert sich an den weniger substituierten Kohlenstoff und das Halogenid an den hoeher substituierten, ueber das stabilere Carbokation-Intermediat.",
        "general_equation": "R-CH=CH2 + HX -> R-CHX-CH3 (Markovnikov product)",
        "example_smiles": {"reactant": "CC=C", "product": "CC(Br)C", "reagent": "HBr"},
        "conditions_en": ["HCl, HBr, or HI", "No peroxides present", "Room temperature or mild conditions", "Carbocation intermediate"],
        "conditions_de": ["HCl, HBr oder HI", "Keine Peroxide vorhanden", "Raumtemperatur oder milde Bedingungen", "Carbokation-Intermediat"],
        "mechanism_steps_en": [
            "1. Pi electrons of alkene attack proton of HX",
            "2. More stable carbocation forms on more substituted carbon (Markovnikov)",
            "3. Halide ion attacks carbocation",
            "4. Product: X on more substituted carbon, H on less substituted"
        ],
        "mechanism_steps_de": [
            "1. Pi-Elektronen des Alkens greifen Proton von HX an",
            "2. Stabileres Carbokation bildet sich am hoeher substituierten Kohlenstoff (Markownikow)",
            "3. Halogenid-Ion greift Carbokation an",
            "4. Produkt: X am hoeher substituierten Kohlenstoff, H am weniger substituierten"
        ],
        "keywords": ["Markovnikov", "HX", "addition", "alkene", "carbocation", "regioselectivity"],
    },
    {
        "id": "anti_markovnikov_addition",
        "name_en": "Anti-Markovnikov Addition",
        "name_de": "Anti-Markownikow-Addition",
        "category": "addition",
        "difficulty": "intermediate",
        "description_en": "Radical addition of HBr to an alkene in the presence of peroxides (ROOR). The bromine adds to the less substituted carbon (anti-Markovnikov). Only works with HBr (not HCl or HI). Proceeds via radical chain mechanism.",
        "description_de": "Radikalische Addition von HBr an ein Alken in Gegenwart von Peroxiden (ROOR). Das Brom addiert sich an den weniger substituierten Kohlenstoff (anti-Markownikow). Funktioniert nur mit HBr (nicht HCl oder HI). Verlaeuft ueber radikalischen Kettenmechanismus.",
        "general_equation": "R-CH=CH2 + HBr --ROOR--> R-CH2-CH2Br (anti-Markovnikov)",
        "example_smiles": {"reactant": "CC=C", "product": "CCCBr", "reagent": "HBr, ROOR (peroxide)"},
        "conditions_en": ["HBr only (not HCl or HI)", "Peroxide initiator (ROOR, or light)", "Radical chain mechanism", "Br adds to less substituted carbon"],
        "conditions_de": ["Nur HBr (nicht HCl oder HI)", "Peroxid-Initiator (ROOR, oder Licht)", "Radikalischer Kettenmechanismus", "Br addiert an weniger substituierten Kohlenstoff"],
        "mechanism_steps_en": [
            "1. Initiation: peroxide homolyzes to radicals, RO radical abstracts H from HBr -> Br radical",
            "2. Propagation: Br radical adds to less substituted carbon of alkene (more stable radical forms)",
            "3. Carbon radical abstracts H from HBr -> product + new Br radical",
            "4. Chain continues; termination by radical-radical combination"
        ],
        "mechanism_steps_de": [
            "1. Initiierung: Peroxid homolysiert zu Radikalen, RO-Radikal abstrahiert H von HBr -> Br-Radikal",
            "2. Kettenwachstum: Br-Radikal addiert an weniger substituierten Kohlenstoff (stabileres Radikal entsteht)",
            "3. Kohlenstoff-Radikal abstrahiert H von HBr -> Produkt + neues Br-Radikal",
            "4. Kette laeuft weiter; Abbruch durch Radikal-Radikal-Kombination"
        ],
        "keywords": ["anti-Markovnikov", "radical", "HBr", "peroxide", "chain mechanism", "regioselectivity"],
    },
    {
        "id": "hydroboration_oxidation",
        "name_en": "Hydroboration-Oxidation",
        "name_de": "Hydroborierung-Oxidation",
        "category": "addition",
        "difficulty": "intermediate",
        "description_en": "Two-step reaction: hydroboration of an alkene with BH3 (syn addition, anti-Markovnikov), followed by oxidation with H2O2/NaOH to give the alcohol. Gives anti-Markovnikov, syn addition product. Stereospecific.",
        "description_de": "Zweistufige Reaktion: Hydroborierung eines Alkens mit BH3 (syn-Addition, anti-Markownikow), gefolgt von Oxidation mit H2O2/NaOH zum Alkohol. Ergibt anti-Markownikow-, syn-Additionsprodukt. Stereospezifisch.",
        "general_equation": "R-CH=CH2 --1. BH3/THF, 2. H2O2/NaOH--> R-CH2-CH2OH (anti-Markovnikov)",
        "example_smiles": {"reactant": "CC=C", "product": "CCCO", "reagent": "1. BH3-THF, 2. H2O2/NaOH"},
        "conditions_en": ["BH3-THF or 9-BBN (step 1)", "H2O2, NaOH (step 2)", "Syn addition (both H and OH add to same face)", "Anti-Markovnikov: OH goes to less substituted carbon"],
        "conditions_de": ["BH3-THF oder 9-BBN (Schritt 1)", "H2O2, NaOH (Schritt 2)", "Syn-Addition (H und OH addieren an gleiche Seite)", "Anti-Markownikow: OH geht an weniger substituierten Kohlenstoff"],
        "mechanism_steps_en": [
            "1. BH3 adds across double bond in single concerted step (four-membered TS)",
            "2. B adds to less substituted C, H to more substituted C (anti-Markovnikov, syn)",
            "3. Oxidation: H2O2/NaOH converts C-B bond to C-OH with retention of configuration",
            "4. Net: syn addition of H and OH, anti-Markovnikov regiochemistry"
        ],
        "mechanism_steps_de": [
            "1. BH3 addiert an Doppelbindung in einem konzertierten Schritt (viergliedriger UZ)",
            "2. B addiert an weniger substituiertes C, H an hoeher substituiertes C (anti-Markownikow, syn)",
            "3. Oxidation: H2O2/NaOH wandelt C-B-Bindung in C-OH mit Konfigurationserhalt um",
            "4. Netto: syn-Addition von H und OH, anti-Markownikow-Regiochemie"
        ],
        "keywords": ["hydroboration", "oxidation", "BH3", "anti-Markovnikov", "syn addition", "alcohol"],
    },
    {
        "id": "epoxidation",
        "name_en": "Epoxidation (mCPBA)",
        "name_de": "Epoxidierung (mCPBA)",
        "category": "addition",
        "difficulty": "intermediate",
        "description_en": "Reaction of an alkene with a peroxyacid (typically mCPBA) to form an epoxide (oxirane). Concerted syn addition of oxygen across the double bond. Stereospecific: cis-alkene gives cis-epoxide.",
        "description_de": "Reaktion eines Alkens mit einer Persaeure (typischerweise mCPBA) zur Bildung eines Epoxids (Oxiran). Konzertierte syn-Addition von Sauerstoff an die Doppelbindung. Stereospezifisch: cis-Alken ergibt cis-Epoxid.",
        "general_equation": "C=C + mCPBA -> epoxide (oxirane) + mCBA",
        "example_smiles": {"reactant": "CC=CC", "product": "CC1OC1C", "reagent": "mCPBA, CH2Cl2"},
        "conditions_en": ["mCPBA (meta-chloroperoxybenzoic acid)", "CH2Cl2 as solvent, 0 C to RT", "Concerted mechanism (butterfly transition state)", "More electron-rich alkenes react faster"],
        "conditions_de": ["mCPBA (meta-Chlorperbenzoesaeure)", "CH2Cl2 als Loesungsmittel, 0 C bis RT", "Konzertierter Mechanismus (Schmetterlings-Uebergangszustand)", "Elektronenreichere Alkene reagieren schneller"],
        "mechanism_steps_en": [
            "1. Peroxyacid approaches alkene in butterfly-like transition state",
            "2. Concerted: O transfers from peracid to both carbons of C=C simultaneously",
            "3. Three-membered epoxide ring forms with retention of alkene stereochemistry",
            "4. Carboxylic acid (mCBA) is byproduct"
        ],
        "mechanism_steps_de": [
            "1. Persaeure naehert sich dem Alken im schmetterlingsartigen Uebergangszustand",
            "2. Konzertiert: O wird von Persaeure auf beide Kohlenstoffe der C=C gleichzeitig uebertragen",
            "3. Dreigliedriger Epoxidring entsteht unter Erhalt der Alken-Stereochemie",
            "4. Carbonsaeure (mCBA) ist Nebenprodukt"
        ],
        "keywords": ["epoxidation", "mCPBA", "peracid", "oxirane", "concerted", "stereospecific"],
    },
    {
        "id": "ozonolysis",
        "name_en": "Ozonolysis",
        "name_de": "Ozonolyse",
        "category": "addition",
        "difficulty": "intermediate",
        "description_en": "Cleavage of a C=C double bond using ozone (O3), followed by reductive (Zn, DMS, or PPh3) or oxidative (H2O2) workup. Reductive workup gives aldehydes/ketones; oxidative workup gives carboxylic acids/ketones. Useful for structure determination.",
        "description_de": "Spaltung einer C=C-Doppelbindung mit Ozon (O3), gefolgt von reduktiver (Zn, DMS oder PPh3) oder oxidativer (H2O2) Aufarbeitung. Reduktive Aufarbeitung ergibt Aldehyde/Ketone; oxidative Aufarbeitung ergibt Carbonsaeuren/Ketone. Nuetzlich zur Strukturaufklaerung.",
        "general_equation": "R2C=CR'2 --1. O3, 2. Zn or DMS--> R2C=O + O=CR'2",
        "example_smiles": {"reactant": "CC=CC", "product": "CC=O", "reagent": "1. O3, 2. Zn/AcOH"},
        "conditions_en": ["O3 bubbled through solution at -78 C", "Reductive workup: Zn/AcOH, DMS, or PPh3 (gives aldehydes)", "Oxidative workup: H2O2 (gives carboxylic acids)", "Each C=C carbon becomes a carbonyl"],
        "conditions_de": ["O3 durch Loesung bei -78 C geleitet", "Reduktive Aufarbeitung: Zn/AcOH, DMS oder PPh3 (ergibt Aldehyde)", "Oxidative Aufarbeitung: H2O2 (ergibt Carbonsaeuren)", "Jedes C=C-Kohlenstoffatom wird zur Carbonylgruppe"],
        "mechanism_steps_en": [
            "1. Ozone undergoes [3+2] cycloaddition with alkene to form molozonide",
            "2. Molozonide rearranges to ozonide (1,2,3-trioxolane)",
            "3. Reductive workup: Zn/DMS reduces ozonide to two carbonyl fragments",
            "4. Products: aldehydes and/or ketones (or acids with oxidative workup)"
        ],
        "mechanism_steps_de": [
            "1. Ozon untergeht [3+2]-Cycloaddition mit Alken zum Molozonid",
            "2. Molozonid lagert sich zum Ozonid (1,2,3-Trioxolan) um",
            "3. Reduktive Aufarbeitung: Zn/DMS reduziert Ozonid zu zwei Carbonylfragmenten",
            "4. Produkte: Aldehyde und/oder Ketone (oder Saeuren bei oxidativer Aufarbeitung)"
        ],
        "keywords": ["ozonolysis", "ozone", "cleavage", "double bond", "aldehyde", "ketone", "structure determination"],
    },
    {
        "id": "catalytic_hydrogenation",
        "name_en": "Catalytic Hydrogenation",
        "name_de": "Katalytische Hydrierung",
        "category": "addition",
        "difficulty": "beginner",
        "description_en": "Addition of H2 across a double or triple bond using a heterogeneous metal catalyst (Pd/C, Pt, Ni). Syn addition: both hydrogens add to the same face of the alkene. Reduces C=C to C-C, and with excess H2 also C triple bond C to C-C.",
        "description_de": "Addition von H2 an eine Doppel- oder Dreifachbindung mit heterogenem Metallkatalysator (Pd/C, Pt, Ni). Syn-Addition: beide Wasserstoffe addieren an die gleiche Seite des Alkens. Reduziert C=C zu C-C, und mit ueberschuessigem H2 auch Dreifachbindung zu C-C.",
        "general_equation": "C=C + H2 --Pd/C--> C-C (alkane)",
        "example_smiles": {"reactant": "CC=CC", "product": "CCCC", "reagent": "H2, Pd/C"},
        "conditions_en": ["H2 gas, 1-4 atm pressure", "Pd/C, PtO2, or Raney Ni catalyst", "Syn addition (cis addition of H2)", "EtOH or EtOAc as solvent"],
        "conditions_de": ["H2-Gas, 1-4 atm Druck", "Pd/C, PtO2 oder Raney-Ni Katalysator", "Syn-Addition (cis-Addition von H2)", "EtOH oder EtOAc als Loesungsmittel"],
        "mechanism_steps_en": [
            "1. H2 and alkene adsorb onto metal catalyst surface",
            "2. H-H bond breaks on catalyst surface (heterolytic or homolytic)",
            "3. Both H atoms delivered to same face of alkene (syn addition)",
            "4. Alkane product desorbs from catalyst surface"
        ],
        "mechanism_steps_de": [
            "1. H2 und Alken adsorbieren an Metallkatalysator-Oberflaeche",
            "2. H-H-Bindung bricht auf Katalysatoroberflaeche (heterolytisch oder homolytisch)",
            "3. Beide H-Atome werden auf gleiche Seite des Alkens uebertragen (syn-Addition)",
            "4. Alkan-Produkt desorbiert von Katalysatoroberflaeche"
        ],
        "keywords": ["hydrogenation", "H2", "Pd/C", "platinum", "syn addition", "reduction", "alkane"],
    },
    {
        "id": "acid_catalyzed_hydration",
        "name_en": "Acid-Catalyzed Hydration of Alkenes",
        "name_de": "Saeurekatalysierte Hydratisierung von Alkenen",
        "category": "addition",
        "difficulty": "beginner",
        "description_en": "Addition of water to an alkene in the presence of an acid catalyst (H2SO4, H3PO4). Follows Markovnikov's rule: OH goes to more substituted carbon via the more stable carbocation intermediate. Reverse of dehydration.",
        "description_de": "Addition von Wasser an ein Alken in Gegenwart eines Saeurekatalysators (H2SO4, H3PO4). Folgt der Markownikow-Regel: OH geht an den hoeher substituierten Kohlenstoff ueber das stabilere Carbokation-Intermediat. Umkehrung der Dehydratisierung.",
        "general_equation": "R-CH=CH2 + H2O --H3O+--> R-CH(OH)-CH3 (Markovnikov)",
        "example_smiles": {"reactant": "CC=C", "product": "CC(O)C", "reagent": "H2O, H2SO4"},
        "conditions_en": ["Dilute H2SO4 or H3PO4", "Water as nucleophile", "Markovnikov regiochemistry", "Carbocation intermediates may rearrange"],
        "conditions_de": ["Verduennte H2SO4 oder H3PO4", "Wasser als Nukleophil", "Markownikow-Regiochemie", "Carbokation-Intermediate koennen umlagern"],
        "mechanism_steps_en": [
            "1. Proton from acid adds to less substituted carbon of alkene",
            "2. More stable carbocation forms on more substituted carbon",
            "3. Water attacks carbocation as nucleophile",
            "4. Loss of proton gives Markovnikov alcohol product"
        ],
        "mechanism_steps_de": [
            "1. Proton der Saeure addiert an weniger substituierten Kohlenstoff des Alkens",
            "2. Stabileres Carbokation entsteht am hoeher substituierten Kohlenstoff",
            "3. Wasser greift Carbokation als Nukleophil an",
            "4. Protonenabgabe ergibt Markownikow-Alkoholprodukt"
        ],
        "keywords": ["hydration", "Markovnikov", "alkene", "acid-catalyzed", "alcohol", "carbocation"],
    },

    # ===== OXIDATION (additional) =====
    {
        "id": "baeyer_villiger",
        "name_en": "Baeyer-Villiger Oxidation",
        "name_de": "Baeyer-Villiger-Oxidation",
        "category": "oxidation",
        "difficulty": "advanced",
        "description_en": "Oxidation of a ketone to an ester (or lactone from cyclic ketones) using a peroxyacid (mCPBA, trifluoroperacetic acid). The more substituted group migrates preferentially. Migratory aptitude: tert-alkyl > sec-alkyl > phenyl > prim-alkyl > methyl.",
        "description_de": "Oxidation eines Ketons zu einem Ester (oder Lacton aus zyklischen Ketonen) mit einer Persaeure (mCPBA, Trifluorperessigsaeure). Die hoeher substituierte Gruppe wandert bevorzugt. Wanderungsneigung: tert-Alkyl > sek-Alkyl > Phenyl > prim-Alkyl > Methyl.",
        "general_equation": "R-CO-R' + mCPBA -> R-COO-R' (ester) or R'-COO-R",
        "example_smiles": {"reactant": "CC(=O)C1CCCCC1", "product": "CC(=O)OC1CCCCC1", "reagent": "mCPBA, CH2Cl2"},
        "conditions_en": ["mCPBA or CF3CO3H as oxidant", "CH2Cl2 solvent", "More substituted group migrates to oxygen", "Cyclic ketones give lactones"],
        "conditions_de": ["mCPBA oder CF3CO3H als Oxidationsmittel", "CH2Cl2 als Loesungsmittel", "Hoeher substituierte Gruppe wandert zum Sauerstoff", "Zyklische Ketone ergeben Lactone"],
        "mechanism_steps_en": [
            "1. Peroxyacid attacks ketone carbonyl (nucleophilic addition to C=O)",
            "2. Criegee intermediate forms (tetrahedral, with -OO-COR' on carbon)",
            "3. Migration: more substituted group migrates from C to O with loss of carboxylate",
            "4. Ester (or lactone) product formed with retention at migrating group"
        ],
        "mechanism_steps_de": [
            "1. Persaeure greift Keton-Carbonyl an (nukleophile Addition an C=O)",
            "2. Criegee-Intermediat entsteht (tetraedrisch, mit -OO-COR' am Kohlenstoff)",
            "3. Wanderung: hoeher substituierte Gruppe wandert von C zu O unter Verlust des Carboxylats",
            "4. Ester- (oder Lacton-) Produkt entsteht mit Retention an der wandernden Gruppe"
        ],
        "keywords": ["Baeyer-Villiger", "oxidation", "ketone", "ester", "lactone", "peracid", "migration"],
    },
    {
        "id": "tollens_test",
        "name_en": "Tollens Test (Silver Mirror)",
        "name_de": "Tollens-Probe (Silberspiegel)",
        "category": "oxidation",
        "difficulty": "beginner",
        "description_en": "Qualitative test for aldehydes using Tollens' reagent (Ag(NH3)2+). Aldehydes reduce Ag+ to metallic silver (mirror), while being oxidized to carboxylate. Ketones do not react. Classic distinction between aldehydes and ketones.",
        "description_de": "Qualitativer Nachweis von Aldehyden mit Tollens-Reagenz (Ag(NH3)2+). Aldehyde reduzieren Ag+ zu metallischem Silber (Spiegel), waehrend sie zur Carbonsaeure oxidiert werden. Ketone reagieren nicht. Klassische Unterscheidung zwischen Aldehyden und Ketonen.",
        "general_equation": "R-CHO + 2 Ag(NH3)2+ + 2 OH- -> R-COO- + 2 Ag (mirror) + 4 NH3 + H2O",
        "example_smiles": {"reactant": "CC=O", "product": "CC(=O)[O-]", "reagent": "Ag(NH3)2+, NaOH"},
        "conditions_en": ["Tollens' reagent: AgNO3 + NH3 (ammoniacal silver)", "Warm water bath", "Positive test: silver mirror on glass", "Only aldehydes react (not ketones)"],
        "conditions_de": ["Tollens-Reagenz: AgNO3 + NH3 (ammoniakalisches Silber)", "Warmes Wasserbad", "Positiver Test: Silberspiegel am Glas", "Nur Aldehyde reagieren (nicht Ketone)"],
        "mechanism_steps_en": [
            "1. Aldehyde acts as reducing agent, donating electrons",
            "2. Ag+ is reduced to Ag(0) metallic silver",
            "3. Aldehyde is oxidized to carboxylate (deprotonated carboxylic acid)",
            "4. Metallic silver deposits as mirror on glass surface"
        ],
        "mechanism_steps_de": [
            "1. Aldehyd wirkt als Reduktionsmittel und gibt Elektronen ab",
            "2. Ag+ wird zu Ag(0) metallischem Silber reduziert",
            "3. Aldehyd wird zum Carboxylat oxidiert (deprotonierte Carbonsaeure)",
            "4. Metallisches Silber lagert sich als Spiegel an Glasoberflaeche ab"
        ],
        "keywords": ["Tollens", "silver mirror", "aldehyde", "test", "Ag+", "oxidation", "qualitative"],
    },
    {
        "id": "dess_martin",
        "name_en": "Dess-Martin Oxidation",
        "name_de": "Dess-Martin-Oxidation",
        "category": "oxidation",
        "difficulty": "advanced",
        "description_en": "Mild and selective oxidation of primary alcohols to aldehydes and secondary alcohols to ketones using Dess-Martin periodinane (DMP). Does not over-oxidize primary alcohols to carboxylic acids. Operates under mild, neutral conditions.",
        "description_de": "Milde und selektive Oxidation primaerer Alkohole zu Aldehyden und sekundaerer Alkohole zu Ketonen mit Dess-Martin-Periodinan (DMP). Ueberoxidiert primaere Alkohole nicht zu Carbonsaeuren. Arbeitet unter milden, neutralen Bedingungen.",
        "general_equation": "R-CH2OH + DMP -> R-CHO (or R2CHOH -> R2C=O)",
        "example_smiles": {"reactant": "CCO", "product": "CC=O", "reagent": "Dess-Martin periodinane, CH2Cl2"},
        "conditions_en": ["Dess-Martin periodinane (1.1 equiv)", "CH2Cl2 at room temperature", "Primary alcohol -> aldehyde (no over-oxidation)", "Secondary alcohol -> ketone", "Mild, neutral, functional group tolerant"],
        "conditions_de": ["Dess-Martin-Periodinan (1,1 Aequiv.)", "CH2Cl2 bei Raumtemperatur", "Primaerer Alkohol -> Aldehyd (keine Ueberoxidation)", "Sekundaerer Alkohol -> Keton", "Mild, neutral, funktionelle Gruppen tolerant"],
        "mechanism_steps_en": [
            "1. Alcohol ligand exchanges with acetate on DMP (hypervalent iodine)",
            "2. Iodine(V) species with alcohol now bound",
            "3. Beta-elimination: base removes alpha-H, I(V)->I(III), C=O forms",
            "4. Aldehyde or ketone product, acetoxyiodinane byproduct"
        ],
        "mechanism_steps_de": [
            "1. Alkohol-Ligand tauscht mit Acetat am DMP (hypervalentes Iod)",
            "2. Iod(V)-Spezies mit gebundenem Alkohol",
            "3. Beta-Eliminierung: Base entfernt alpha-H, I(V)->I(III), C=O bildet sich",
            "4. Aldehyd- oder Ketonprodukt, Acetoxyiodinan-Nebenprodukt"
        ],
        "keywords": ["Dess-Martin", "periodinane", "oxidation", "aldehyde", "mild", "selective", "hypervalent iodine"],
    },
    {
        "id": "jones_oxidation_chromic",
        "name_en": "Jones Oxidation (Chromic Acid)",
        "name_de": "Jones-Oxidation (Chromsaeure)",
        "category": "oxidation",
        "difficulty": "intermediate",
        "description_en": "Strong oxidation using Jones reagent (CrO3 in H2SO4/acetone). Oxidizes primary alcohols all the way to carboxylic acids, secondary alcohols to ketones. Cannot stop at aldehyde stage. Classic but uses toxic Cr(VI).",
        "description_de": "Starke Oxidation mit Jones-Reagenz (CrO3 in H2SO4/Aceton). Oxidiert primaere Alkohole vollstaendig zu Carbonsaeuren, sekundaere Alkohole zu Ketonen. Kann nicht auf der Aldehyd-Stufe gestoppt werden. Klassisch, aber verwendet giftiges Cr(VI).",
        "general_equation": "R-CH2OH --CrO3/H2SO4--> R-COOH (primary) or R2CHOH -> R2C=O (secondary)",
        "example_smiles": {"reactant": "CCCO", "product": "CCC(=O)O", "reagent": "CrO3, H2SO4, acetone"},
        "conditions_en": ["Jones reagent: CrO3 in aqueous H2SO4/acetone", "Primary alcohols -> carboxylic acids", "Secondary alcohols -> ketones", "Tertiary alcohols do not react", "Cr(VI) -> Cr(III), green color change"],
        "conditions_de": ["Jones-Reagenz: CrO3 in waessriger H2SO4/Aceton", "Primaere Alkohole -> Carbonsaeuren", "Sekundaere Alkohole -> Ketone", "Tertiaere Alkohole reagieren nicht", "Cr(VI) -> Cr(III), gruene Farbveraenderung"],
        "mechanism_steps_en": [
            "1. Alcohol reacts with chromate to form chromate ester",
            "2. E2-like elimination: base removes alpha-H, Cr(VI)->Cr(IV)",
            "3. Aldehyde intermediate forms (but immediately hydrated in aqueous medium)",
            "4. Hydrate is oxidized again to carboxylic acid (for primary alcohols)"
        ],
        "mechanism_steps_de": [
            "1. Alkohol reagiert mit Chromat zum Chromatester",
            "2. E2-artige Eliminierung: Base entfernt alpha-H, Cr(VI)->Cr(IV)",
            "3. Aldehyd-Intermediat entsteht (aber sofort hydratisiert im waessrigen Medium)",
            "4. Hydrat wird erneut zur Carbonsaeure oxidiert (bei primaeren Alkoholen)"
        ],
        "keywords": ["Jones", "chromic acid", "CrO3", "oxidation", "carboxylic acid", "ketone", "strong oxidant"],
    },

    # ===== REDUCTION (additional) =====
    {
        "id": "wolff_kishner",
        "name_en": "Wolff-Kishner Reduction",
        "name_de": "Wolff-Kishner-Reduktion",
        "category": "reduction",
        "difficulty": "intermediate",
        "description_en": "Reduction of a carbonyl group (C=O) to a methylene (CH2) using hydrazine and a strong base (KOH) at high temperature. Complementary to Clemmensen reduction (which uses acidic conditions). Works via a hydrazone intermediate.",
        "description_de": "Reduktion einer Carbonylgruppe (C=O) zu einer Methylengruppe (CH2) mit Hydrazin und einer starken Base (KOH) bei hoher Temperatur. Komplementaer zur Clemmensen-Reduktion (die saure Bedingungen verwendet). Verlaeuft ueber ein Hydrazon-Intermediat.",
        "general_equation": "R2C=O + N2H4, KOH, heat -> R2CH2 + N2 + H2O",
        "example_smiles": {"reactant": "CC(=O)c1ccccc1", "product": "CCc1ccccc1", "reagent": "N2H4, KOH, ethylene glycol, 200 C"},
        "conditions_en": ["Hydrazine (N2H4) to form hydrazone", "KOH or NaOH, high boiling solvent (ethylene glycol, diethylene glycol)", "200 C, strongly basic conditions", "Huang-Minlon modification: one-pot"],
        "conditions_de": ["Hydrazin (N2H4) zur Bildung des Hydrazons", "KOH oder NaOH, hochsiedendes Loesungsmittel (Ethylenglykol, Diethylenglykol)", "200 C, stark basische Bedingungen", "Huang-Minlon-Modifikation: Eintopf"],
        "mechanism_steps_en": [
            "1. Hydrazine attacks carbonyl to form hydrazone (C=N-NH2)",
            "2. Base deprotonates N-H of hydrazone",
            "3. Double bond shifts: proton migrates from carbon, nitrogen leaves as N2",
            "4. Carbanion protonated to give methylene product + N2 gas"
        ],
        "mechanism_steps_de": [
            "1. Hydrazin greift Carbonyl an und bildet Hydrazon (C=N-NH2)",
            "2. Base deprotoniert N-H des Hydrazons",
            "3. Doppelbindung verschiebt sich: Proton wandert vom Kohlenstoff, Stickstoff verlasst als N2",
            "4. Carbanion wird protoniert zum Methylenprodukt + N2-Gas"
        ],
        "keywords": ["Wolff-Kishner", "reduction", "hydrazine", "carbonyl", "methylene", "basic conditions"],
    },
    {
        "id": "clemmensen_reduction",
        "name_en": "Clemmensen Reduction",
        "name_de": "Clemmensen-Reduktion",
        "category": "reduction",
        "difficulty": "intermediate",
        "description_en": "Reduction of a carbonyl group (C=O) to a methylene (CH2) using zinc amalgam (Zn-Hg) and concentrated HCl. Complementary to Wolff-Kishner (which uses basic conditions). Best for substrates stable under strongly acidic conditions.",
        "description_de": "Reduktion einer Carbonylgruppe (C=O) zu einer Methylengruppe (CH2) mit Zinkamalgam (Zn-Hg) und konzentrierter HCl. Komplementaer zur Wolff-Kishner-Reduktion (die basische Bedingungen verwendet). Am besten fuer Substrate, die unter stark sauren Bedingungen stabil sind.",
        "general_equation": "R2C=O + Zn(Hg), HCl -> R2CH2",
        "example_smiles": {"reactant": "O=Cc1ccccc1", "product": "Cc1ccccc1", "reagent": "Zn(Hg), conc. HCl, reflux"},
        "conditions_en": ["Zinc amalgam (Zn-Hg)", "Concentrated HCl, reflux", "Heterogeneous reaction on metal surface", "Strongly acidic, complementary to Wolff-Kishner (basic)"],
        "conditions_de": ["Zinkamalgam (Zn-Hg)", "Konzentrierte HCl, Rueckfluss", "Heterogene Reaktion auf Metalloberflaeche", "Stark sauer, komplementaer zur Wolff-Kishner (basisch)"],
        "mechanism_steps_en": [
            "1. Reaction occurs on zinc surface (heterogeneous mechanism)",
            "2. Carbonyl is reduced stepwise via organozinc intermediates",
            "3. Exact mechanism debated: may involve carbenoid intermediates",
            "4. Net result: C=O converted to CH2"
        ],
        "mechanism_steps_de": [
            "1. Reaktion findet auf Zinkoberflaeche statt (heterogener Mechanismus)",
            "2. Carbonyl wird schrittweise ueber Organozink-Intermediate reduziert",
            "3. Genauer Mechanismus umstritten: moeglicherweise Carbenoid-Intermediate",
            "4. Nettoergebnis: C=O wird zu CH2 umgewandelt"
        ],
        "keywords": ["Clemmensen", "reduction", "zinc amalgam", "HCl", "carbonyl", "methylene", "acidic"],
    },
    {
        "id": "meerwein_ponndorf_verley",
        "name_en": "Meerwein-Ponndorf-Verley Reduction",
        "name_de": "Meerwein-Ponndorf-Verley-Reduktion",
        "category": "reduction",
        "difficulty": "advanced",
        "description_en": "Selective reduction of ketones and aldehydes to alcohols using aluminum isopropoxide (Al(OiPr)3) and isopropanol as hydride donor. Transfer hydrogenation via a six-membered cyclic transition state. Reverse reaction is Oppenauer oxidation.",
        "description_de": "Selektive Reduktion von Ketonen und Aldehyden zu Alkoholen mit Aluminiumisopropoxid (Al(OiPr)3) und Isopropanol als Hydriddonor. Transferhydrierung ueber einen sechsgliedrigen zyklischen Uebergangszustand. Umkehrreaktion ist die Oppenauer-Oxidation.",
        "general_equation": "R2C=O + Al(OiPr)3, iPrOH -> R2CHOH + acetone",
        "example_smiles": {"reactant": "CC(=O)c1ccccc1", "product": "CC(O)c1ccccc1", "reagent": "Al(OiPr)3, iPrOH"},
        "conditions_en": ["Al(OiPr)3 catalyst/reagent", "Isopropanol as solvent and hydride source", "Six-membered cyclic transition state", "Selective: does not reduce esters, acids, or C=C"],
        "conditions_de": ["Al(OiPr)3 als Katalysator/Reagenz", "Isopropanol als Loesungsmittel und Hydridquelle", "Sechsgliedriger zyklischer Uebergangszustand", "Selektiv: reduziert keine Ester, Saeuren oder C=C"],
        "mechanism_steps_en": [
            "1. Ketone coordinates to aluminum center",
            "2. Six-membered cyclic transition state: hydride transfers from isopropoxide to ketone",
            "3. Aluminum now bound to new alkoxide (product) and acetone",
            "4. Ligand exchange releases product alcohol, regenerates Al(OiPr)3"
        ],
        "mechanism_steps_de": [
            "1. Keton koordiniert am Aluminium-Zentrum",
            "2. Sechsgliedriger zyklischer Uebergangszustand: Hydrid wird von Isopropoxid zum Keton uebertragen",
            "3. Aluminium nun an neues Alkoxid (Produkt) und Aceton gebunden",
            "4. Ligandenaustausch setzt Produktalkohol frei, regeneriert Al(OiPr)3"
        ],
        "keywords": ["Meerwein-Ponndorf-Verley", "MPV", "transfer hydrogenation", "aluminum isopropoxide", "selective reduction"],
    },

    # ===== COUPLING / C-C BOND FORMATION =====
    {
        "id": "suzuki_coupling",
        "name_en": "Suzuki Coupling",
        "name_de": "Suzuki-Kupplung",
        "category": "coupling",
        "difficulty": "intermediate",
        "description_en": "Palladium-catalyzed cross-coupling of an aryl/vinyl boronic acid with an aryl/vinyl halide to form a new C-C bond. Nobel Prize 2010 (Suzuki). Mild conditions, tolerates many functional groups. Boronic acids are stable and easy to handle.",
        "description_de": "Palladium-katalysierte Kreuzkupplung einer Aryl/Vinyl-Boronsaeure mit einem Aryl/Vinyl-Halogenid zur Bildung einer neuen C-C-Bindung. Nobelpreis 2010 (Suzuki). Milde Bedingungen, toleriert viele funktionelle Gruppen. Boronsaeuren sind stabil und leicht handhabbar.",
        "general_equation": "Ar-X + Ar'-B(OH)2 --Pd(0), base--> Ar-Ar' + X-B(OH)2",
        "example_smiles": {"reactant": "Brc1ccccc1", "product": "c1ccc(-c2ccccc2)cc1", "reagent": "PhB(OH)2, Pd(PPh3)4, Na2CO3"},
        "conditions_en": ["Pd(0) catalyst (Pd(PPh3)4, Pd(dppf)Cl2)", "Base required (Na2CO3, K2CO3, CsF)", "Aryl/vinyl halide or triflate + aryl/vinyl boronic acid", "Aqueous conditions tolerated"],
        "conditions_de": ["Pd(0)-Katalysator (Pd(PPh3)4, Pd(dppf)Cl2)", "Base erforderlich (Na2CO3, K2CO3, CsF)", "Aryl/Vinyl-Halogenid oder Triflat + Aryl/Vinyl-Boronsaeure", "Waessrige Bedingungen toleriert"],
        "mechanism_steps_en": [
            "1. Oxidative addition: Pd(0) inserts into Ar-X bond -> Ar-Pd(II)-X",
            "2. Transmetalation: boronic acid transfers Ar' to Pd (with base activation)",
            "3. Ar-Pd(II)-Ar' complex",
            "4. Reductive elimination: Pd(0) regenerated, Ar-Ar' product released"
        ],
        "mechanism_steps_de": [
            "1. Oxidative Addition: Pd(0) schiebt sich in Ar-X-Bindung ein -> Ar-Pd(II)-X",
            "2. Transmetallierung: Boronsaeure uebertraegt Ar' auf Pd (mit Basenaktivierung)",
            "3. Ar-Pd(II)-Ar'-Komplex",
            "4. Reduktive Eliminierung: Pd(0) regeneriert, Ar-Ar'-Produkt freigesetzt"
        ],
        "keywords": ["Suzuki", "coupling", "palladium", "boronic acid", "cross-coupling", "Nobel Prize"],
    },
    {
        "id": "sonogashira_coupling",
        "name_en": "Sonogashira Coupling",
        "name_de": "Sonogashira-Kupplung",
        "category": "coupling",
        "difficulty": "advanced",
        "description_en": "Palladium/copper co-catalyzed coupling of a terminal alkyne with an aryl or vinyl halide. Forms sp-sp2 C-C bond. Cu(I) activates the terminal alkyne via copper acetylide intermediate. Amine base (Et3N, iPr2NH) serves as solvent.",
        "description_de": "Palladium/Kupfer-kokatalysierte Kupplung eines terminalen Alkins mit einem Aryl- oder Vinylhalogenid. Bildet sp-sp2 C-C-Bindung. Cu(I) aktiviert das terminale Alkin ueber ein Kupferacetylid-Intermediat. Aminbase (Et3N, iPr2NH) dient als Loesungsmittel.",
        "general_equation": "Ar-X + HC≡C-R --Pd/Cu, amine base--> Ar-C≡C-R",
        "example_smiles": {"reactant": "Brc1ccccc1", "product": "C(#Cc1ccccc1)C", "reagent": "propyne, Pd(PPh3)2Cl2, CuI, Et3N"},
        "conditions_en": ["Pd(PPh3)2Cl2 or Pd(PPh3)4 + CuI co-catalyst", "Amine base (Et3N, iPr2NH) as solvent/base", "Terminal alkyne (sp C-H)", "Aryl/vinyl halide or triflate"],
        "conditions_de": ["Pd(PPh3)2Cl2 oder Pd(PPh3)4 + CuI als Co-Katalysator", "Aminbase (Et3N, iPr2NH) als Loesungsmittel/Base", "Terminales Alkin (sp C-H)", "Aryl/Vinyl-Halogenid oder Triflat"],
        "mechanism_steps_en": [
            "1. Pd cycle: oxidative addition of Ar-X to Pd(0)",
            "2. Cu cycle: CuI deprotonates terminal alkyne with base -> copper acetylide",
            "3. Transmetalation: copper acetylide transfers to Pd",
            "4. Reductive elimination from Pd gives Ar-C≡C-R, regenerates Pd(0)"
        ],
        "mechanism_steps_de": [
            "1. Pd-Zyklus: Oxidative Addition von Ar-X an Pd(0)",
            "2. Cu-Zyklus: CuI deprotoniert terminales Alkin mit Base -> Kupferacetylid",
            "3. Transmetallierung: Kupferacetylid wird auf Pd uebertragen",
            "4. Reduktive Eliminierung von Pd ergibt Ar-C≡C-R, regeneriert Pd(0)"
        ],
        "keywords": ["Sonogashira", "coupling", "palladium", "copper", "alkyne", "cross-coupling"],
    },
    {
        "id": "claisen_condensation",
        "name_en": "Claisen Condensation",
        "name_de": "Claisen-Kondensation",
        "category": "coupling",
        "difficulty": "intermediate",
        "description_en": "Base-catalyzed condensation of two ester molecules to form a beta-keto ester. The alpha-carbon of one ester is deprotonated to form an enolate, which attacks the carbonyl of another ester. Analogous to aldol but with esters.",
        "description_de": "Basenkatalysierte Kondensation zweier Estermolekuele zu einem Beta-Ketoester. Der Alpha-Kohlenstoff eines Esters wird deprotoniert zum Enolat, das das Carbonyl eines anderen Esters angreift. Analog zur Aldolreaktion, aber mit Estern.",
        "general_equation": "2 R-CH2-COOR' --NaOR'--> R-CH2-CO-CHR-COOR' (beta-keto ester)",
        "example_smiles": {"reactant": "CCOC(=O)C", "product": "CCOC(=O)CC(=O)C", "reagent": "NaOEt, EtOH, then H3O+"},
        "conditions_en": ["Alkoxide base matching ester (NaOEt for ethyl esters)", "Ester must have alpha-hydrogens", "Requires full equiv of base (product pKa driven)", "Dieckmann: intramolecular version for cyclic beta-keto esters"],
        "conditions_de": ["Alkoxid-Base passend zum Ester (NaOEt fuer Ethylester)", "Ester muss Alpha-Wasserstoffe haben", "Benoetigt volle Aequivalente Base (pKa-getrieben)", "Dieckmann: intramolekulare Version fuer zyklische Beta-Ketoester"],
        "mechanism_steps_en": [
            "1. Base deprotonates alpha-carbon of ester -> enolate",
            "2. Enolate attacks carbonyl of second ester molecule (nucleophilic acyl substitution)",
            "3. Tetrahedral intermediate, then alkoxide leaves",
            "4. Beta-keto ester product deprotonated by base (drives equilibrium)"
        ],
        "mechanism_steps_de": [
            "1. Base deprotoniert Alpha-Kohlenstoff des Esters -> Enolat",
            "2. Enolat greift Carbonyl des zweiten Estermolekuels an (nukleophile Acylsubstitution)",
            "3. Tetraedrisches Intermediat, dann verlasst Alkoxid",
            "4. Beta-Ketoester-Produkt wird durch Base deprotoniert (treibt Gleichgewicht)"
        ],
        "keywords": ["Claisen", "condensation", "beta-keto ester", "enolate", "ester", "Dieckmann"],
    },
    {
        "id": "michael_addition",
        "name_en": "Michael Addition",
        "name_de": "Michael-Addition",
        "category": "coupling",
        "difficulty": "intermediate",
        "description_en": "1,4-Conjugate addition of a stabilized carbanion (Michael donor) to an alpha,beta-unsaturated carbonyl compound (Michael acceptor). Forms a new C-C bond at the beta-position. Key step in Robinson annulation.",
        "description_de": "1,4-Konjugierte Addition eines stabilisierten Carbanions (Michael-Donor) an eine Alpha,Beta-ungesaettigte Carbonylverbindung (Michael-Akzeptor). Bildet eine neue C-C-Bindung an der Beta-Position. Schluesselschritt in der Robinson-Anellierung.",
        "general_equation": "R-CH2-EWG + CH2=CH-CO-R' --base--> R-CH(EWG)-CH2-CH2-CO-R'",
        "example_smiles": {"reactant": "O=C(OCC)CC(=O)OCC", "product": "O=C(OCC)C(CC=O)C(=O)OCC", "reagent": "CH2=CHCHO, NaOEt"},
        "conditions_en": ["Base catalyst (NaOEt, NaOH, DBU)", "Michael donor: malonate, beta-keto ester, nitroalkane", "Michael acceptor: enone, enal, nitroalkene", "1,4-addition (conjugate), not 1,2-addition"],
        "conditions_de": ["Basenkatalysator (NaOEt, NaOH, DBU)", "Michael-Donor: Malonat, Beta-Ketoester, Nitroalkan", "Michael-Akzeptor: Enon, Enal, Nitroalken", "1,4-Addition (konjugiert), nicht 1,2-Addition"],
        "mechanism_steps_en": [
            "1. Base deprotonates Michael donor to form stabilized enolate/carbanion",
            "2. Enolate attacks beta-carbon of Michael acceptor (1,4-addition)",
            "3. Enolate intermediate forms on acceptor oxygen",
            "4. Protonation gives 1,5-dicarbonyl product"
        ],
        "mechanism_steps_de": [
            "1. Base deprotoniert Michael-Donor zum stabilisierten Enolat/Carbanion",
            "2. Enolat greift Beta-Kohlenstoff des Michael-Akzeptors an (1,4-Addition)",
            "3. Enolat-Intermediat bildet sich am Akzeptor-Sauerstoff",
            "4. Protonierung ergibt 1,5-Dicarbonylprodukt"
        ],
        "keywords": ["Michael", "conjugate addition", "1,4-addition", "enolate", "enone", "Robinson"],
    },
    {
        "id": "mannich_reaction",
        "name_en": "Mannich Reaction",
        "name_de": "Mannich-Reaktion",
        "category": "coupling",
        "difficulty": "advanced",
        "description_en": "Three-component condensation of a non-enolizable aldehyde (formaldehyde), a primary or secondary amine, and a CH-acidic compound (ketone). Produces a beta-amino carbonyl (Mannich base). The amine and aldehyde first form an iminium ion.",
        "description_de": "Dreikomponenten-Kondensation eines nicht enolisierbaren Aldehyds (Formaldehyd), eines primaeren oder sekundaeren Amins und einer CH-aciden Verbindung (Keton). Erzeugt ein Beta-Aminocarbonyl (Mannich-Base). Amin und Aldehyd bilden zuerst ein Iminium-Ion.",
        "general_equation": "R2NH + CH2O + R'-CO-CH2-R'' -> R'-CO-CH(R'')-CH2-NR2 + H2O",
        "example_smiles": {"reactant": "CC(=O)C", "product": "CC(=O)CCN(C)C", "reagent": "CH2O, Me2NH, AcOH"},
        "conditions_en": ["Formaldehyde + secondary amine -> iminium ion", "Enolizable ketone or other CH-acidic compound", "Acid catalyst (AcOH)", "Forms beta-amino ketone (Mannich base)"],
        "conditions_de": ["Formaldehyd + sekundaeres Amin -> Iminium-Ion", "Enolisierbares Keton oder andere CH-acide Verbindung", "Saeurekatalysator (AcOH)", "Bildet Beta-Aminoketon (Mannich-Base)"],
        "mechanism_steps_en": [
            "1. Amine reacts with formaldehyde to form hemiaminal, then iminium ion",
            "2. Ketone tautomerizes to enol (or enolate)",
            "3. Enol attacks electrophilic carbon of iminium ion",
            "4. Beta-amino ketone (Mannich base) product formed"
        ],
        "mechanism_steps_de": [
            "1. Amin reagiert mit Formaldehyd zum Hemiaminal, dann Iminium-Ion",
            "2. Keton tautomerisiert zum Enol (oder Enolat)",
            "3. Enol greift elektrophilen Kohlenstoff des Iminium-Ions an",
            "4. Beta-Aminoketon (Mannich-Base) als Produkt gebildet"
        ],
        "keywords": ["Mannich", "three-component", "iminium", "beta-amino ketone", "enol", "condensation"],
    },
    {
        "id": "reformatsky_reaction",
        "name_en": "Reformatsky Reaction",
        "name_de": "Reformatsky-Reaktion",
        "category": "coupling",
        "difficulty": "advanced",
        "description_en": "Zinc-mediated addition of an alpha-bromo ester to an aldehyde or ketone to give a beta-hydroxy ester. The zinc enolate of the ester (Reformatsky enolate) is less reactive than Grignard, allowing selective C-C bond formation with the carbonyl.",
        "description_de": "Zink-vermittelte Addition eines Alpha-Bromoesters an einen Aldehyd oder ein Keton zu einem Beta-Hydroxyester. Das Zink-Enolat des Esters (Reformatsky-Enolat) ist weniger reaktiv als Grignard, was selektive C-C-Bindungsbildung mit dem Carbonyl ermoeglicht.",
        "general_equation": "BrCH2COOR + Zn -> [ZnBr-CH2COOR] + R'CHO -> R'CH(OH)-CH2COOR",
        "example_smiles": {"reactant": "BrCC(=O)OCC", "product": "OC(CC(=O)OCC)c1ccccc1", "reagent": "Zn, PhCHO, THF"},
        "conditions_en": ["Alpha-bromo ester + zinc metal", "Aldehyde or ketone as electrophile", "THF or ether as solvent", "Zinc enolate less basic than lithium enolate"],
        "conditions_de": ["Alpha-Bromoester + Zink-Metall", "Aldehyd oder Keton als Elektrophil", "THF oder Ether als Loesungsmittel", "Zink-Enolat weniger basisch als Lithium-Enolat"],
        "mechanism_steps_en": [
            "1. Zinc inserts into C-Br bond of alpha-bromo ester (oxidative addition)",
            "2. Zinc enolate forms (Reformatsky enolate)",
            "3. Enolate attacks aldehyde/ketone carbonyl",
            "4. Aqueous workup gives beta-hydroxy ester product"
        ],
        "mechanism_steps_de": [
            "1. Zink schiebt sich in C-Br-Bindung des Alpha-Bromoesters ein (oxidative Addition)",
            "2. Zink-Enolat entsteht (Reformatsky-Enolat)",
            "3. Enolat greift Aldehyd/Keton-Carbonyl an",
            "4. Waessrige Aufarbeitung ergibt Beta-Hydroxyester-Produkt"
        ],
        "keywords": ["Reformatsky", "zinc", "alpha-bromo ester", "beta-hydroxy ester", "enolate"],
    },
    {
        "id": "stetter_reaction",
        "name_en": "Stetter Reaction",
        "name_de": "Stetter-Reaktion",
        "category": "coupling",
        "difficulty": "advanced",
        "description_en": "Conjugate addition of an aldehyde to a Michael acceptor catalyzed by an N-heterocyclic carbene (NHC, e.g., thiazolium salt). Umpolung of the aldehyde: normally electrophilic carbon becomes nucleophilic (acyl anion equivalent, Breslow intermediate).",
        "description_de": "Konjugierte Addition eines Aldehyds an einen Michael-Akzeptor, katalysiert durch ein N-heterozyklisches Carben (NHC, z.B. Thiazoliumsalz). Umpolung des Aldehyds: normalerweise elektrophiler Kohlenstoff wird nukleophil (Acylanion-Aequivalent, Breslow-Intermediat).",
        "general_equation": "R-CHO + CH2=CH-COR' --NHC cat.--> R-CO-CH2-CH2-COR' (1,4-diketone)",
        "example_smiles": {"reactant": "CC=O", "product": "CC(=O)CCC(=O)C", "reagent": "CH2=CHCOCH3, thiazolium salt, Et3N"},
        "conditions_en": ["NHC catalyst (thiazolium or triazolium salt)", "Base (Et3N, DBU)", "Aldehyde as acyl anion equivalent via Breslow intermediate", "Michael acceptor (enone, enal, nitroolefin)"],
        "conditions_de": ["NHC-Katalysator (Thiazolium- oder Triazoliumsalz)", "Base (Et3N, DBU)", "Aldehyd als Acylanion-Aequivalent ueber Breslow-Intermediat", "Michael-Akzeptor (Enon, Enal, Nitroolefin)"],
        "mechanism_steps_en": [
            "1. NHC attacks aldehyde carbonyl to form tetrahedral intermediate",
            "2. Proton transfer gives Breslow intermediate (enaminol = acyl anion equivalent)",
            "3. Breslow intermediate attacks Michael acceptor at beta-carbon (1,4-addition)",
            "4. NHC eliminated, regenerating catalyst; 1,4-dicarbonyl product formed"
        ],
        "mechanism_steps_de": [
            "1. NHC greift Aldehyd-Carbonyl an und bildet tetraedrisches Intermediat",
            "2. Protonentransfer ergibt Breslow-Intermediat (Enaminol = Acylanion-Aequivalent)",
            "3. Breslow-Intermediat greift Michael-Akzeptor am Beta-Kohlenstoff an (1,4-Addition)",
            "4. NHC wird eliminiert und regeneriert Katalysator; 1,4-Dicarbonylprodukt entsteht"
        ],
        "keywords": ["Stetter", "NHC", "Breslow intermediate", "umpolung", "acyl anion", "conjugate addition"],
    },
    {
        "id": "olefin_metathesis",
        "name_en": "Olefin Metathesis",
        "name_de": "Olefinmetathese",
        "category": "coupling",
        "difficulty": "advanced",
        "description_en": "Exchange of substituents between two alkenes catalyzed by a metal carbene (Grubbs or Schrock catalyst). Includes ring-closing metathesis (RCM), cross-metathesis (CM), and ring-opening metathesis polymerization (ROMP). Nobel Prize 2005.",
        "description_de": "Austausch von Substituenten zwischen zwei Alkenen, katalysiert durch ein Metallcarben (Grubbs- oder Schrock-Katalysator). Umfasst Ringschlussmetathese (RCM), Kreuzmetathese (CM) und ringoeeffnende Metathesepolymerisation (ROMP). Nobelpreis 2005.",
        "general_equation": "R-CH=CH-R' + R''-CH=CH-R''' <--Grubbs cat.--> R-CH=CH-R'' + R'-CH=CH-R'''",
        "example_smiles": {"reactant": "C=CCCC=C", "product": "C1=CCCC1", "reagent": "Grubbs II catalyst, CH2Cl2"},
        "conditions_en": ["Grubbs catalyst (Ru=CHPh) or Schrock catalyst (Mo)", "CH2Cl2 or toluene solvent", "RCM: diene -> cyclic alkene + ethylene", "Mild conditions, functional group tolerant"],
        "conditions_de": ["Grubbs-Katalysator (Ru=CHPh) oder Schrock-Katalysator (Mo)", "CH2Cl2 oder Toluol als Loesungsmittel", "RCM: Dien -> zyklisches Alken + Ethylen", "Milde Bedingungen, funktionelle Gruppen tolerant"],
        "mechanism_steps_en": [
            "1. Metal carbene undergoes [2+2] cycloaddition with alkene -> metallacyclobutane",
            "2. Metallacyclobutane undergoes retro [2+2] cycloreversion",
            "3. New alkene and new metal carbene formed",
            "4. Catalytic cycle continues; ethylene lost drives equilibrium (for RCM)"
        ],
        "mechanism_steps_de": [
            "1. Metallcarben untergeht [2+2]-Cycloaddition mit Alken -> Metallacyclobutan",
            "2. Metallacyclobutan untergeht Retro-[2+2]-Cycloreversion",
            "3. Neues Alken und neues Metallcarben gebildet",
            "4. Katalytischer Zyklus laeuft weiter; Ethylen-Verlust treibt Gleichgewicht (bei RCM)"
        ],
        "keywords": ["metathesis", "Grubbs", "carbene", "RCM", "ROMP", "Nobel Prize", "ruthenium"],
    },

    # ===== REARRANGEMENT (additional) =====
    {
        "id": "pinacol_rearrangement",
        "name_en": "Pinacol Rearrangement",
        "name_de": "Pinakol-Umlagerung",
        "category": "rearrangement",
        "difficulty": "intermediate",
        "description_en": "Acid-catalyzed rearrangement of a 1,2-diol (pinacol) to a ketone (pinacolone). One hydroxyl is protonated and lost as water, forming a carbocation, then a 1,2-alkyl or aryl shift gives a more stable oxocarbenium ion which is deprotonated to the ketone.",
        "description_de": "Saeurekatalysierte Umlagerung eines 1,2-Diols (Pinakol) zu einem Keton (Pinakolon). Eine Hydroxylgruppe wird protoniert und als Wasser abgespalten, ein Carbokation entsteht, dann ergibt eine 1,2-Alkyl- oder Aryl-Wanderung ein stabileres Oxocarbenium-Ion, das zum Keton deprotoniert wird.",
        "general_equation": "R2C(OH)-C(OH)R2 --H+--> R2C(=O)-CR3 + H2O",
        "example_smiles": {"reactant": "CC(O)(C)C(O)(C)C", "product": "CC(=O)C(C)(C)C", "reagent": "H2SO4, heat"},
        "conditions_en": ["Strong acid catalyst (H2SO4, HCl)", "Heat", "1,2-diol substrate (vicinal diol)", "1,2-shift of alkyl or aryl group"],
        "conditions_de": ["Starker Saeurekatalysator (H2SO4, HCl)", "Waerme", "1,2-Diol-Substrat (vicinales Diol)", "1,2-Verschiebung einer Alkyl- oder Arylgruppe"],
        "mechanism_steps_en": [
            "1. One hydroxyl group protonated by acid",
            "2. Water leaves to form carbocation on adjacent carbon",
            "3. 1,2-shift: alkyl/aryl group migrates to carbocation center -> more stable oxocarbenium",
            "4. Loss of proton from oxygen gives ketone product"
        ],
        "mechanism_steps_de": [
            "1. Eine Hydroxylgruppe wird durch Saeure protoniert",
            "2. Wasser verlasst und bildet Carbokation am benachbarten Kohlenstoff",
            "3. 1,2-Verschiebung: Alkyl/Aryl-Gruppe wandert zum Carbokation-Zentrum -> stabileres Oxocarbenium",
            "4. Protonenabgabe vom Sauerstoff ergibt Keton-Produkt"
        ],
        "keywords": ["pinacol", "rearrangement", "1,2-diol", "1,2-shift", "carbocation", "pinacolone"],
    },
    {
        "id": "wagner_meerwein",
        "name_en": "Wagner-Meerwein Rearrangement",
        "name_de": "Wagner-Meerwein-Umlagerung",
        "category": "rearrangement",
        "difficulty": "intermediate",
        "description_en": "1,2-shift of an alkyl group, aryl group, or hydrogen to an adjacent carbocation center to form a more stable carbocation. Very common side reaction in SN1, E1, and electrophilic additions. Drives to form tertiary from secondary carbocations.",
        "description_de": "1,2-Verschiebung einer Alkylgruppe, Arylgruppe oder eines Wasserstoffs zu einem benachbarten Carbokation-Zentrum zur Bildung eines stabileren Carbokations. Sehr haeufige Nebenreaktion bei SN1, E1 und elektrophilen Additionen. Treibt die Bildung von tertiaeren aus sekundaeren Carbokationen.",
        "general_equation": "R-CH(+)-CR'2H -> R-CH2-CR'2(+) (1,2-hydride/alkyl shift)",
        "example_smiles": {"reactant": "CC(C)CCl", "product": "CC(C)(Cl)C", "reagent": "SN1 conditions"},
        "conditions_en": ["Occurs whenever carbocation forms (SN1, E1, acid-catalyzed)", "1,2-hydride shift or 1,2-methyl shift", "Always shifts to more stable carbocation", "Can involve ring expansions/contractions"],
        "conditions_de": ["Tritt auf, wann immer ein Carbokation entsteht (SN1, E1, saeurekatalysiert)", "1,2-Hydrid-Verschiebung oder 1,2-Methyl-Verschiebung", "Verschiebt immer zum stabileren Carbokation", "Kann Ringerweiterungen/-verengungen beinhalten"],
        "mechanism_steps_en": [
            "1. Carbocation forms via leaving group departure or protonation",
            "2. Adjacent C-H or C-R bond aligns with empty p-orbital of carbocation",
            "3. 1,2-shift: hydride or alkyl migrates to carbocation center",
            "4. New, more stable carbocation forms; reaction continues (substitution/elimination)"
        ],
        "mechanism_steps_de": [
            "1. Carbokation entsteht durch Abgangsgruppen-Abspaltung oder Protonierung",
            "2. Benachbarte C-H- oder C-R-Bindung richtet sich mit leerem p-Orbital des Carbokations aus",
            "3. 1,2-Verschiebung: Hydrid oder Alkyl wandert zum Carbokation-Zentrum",
            "4. Neues, stabileres Carbokation entsteht; Reaktion geht weiter (Substitution/Eliminierung)"
        ],
        "keywords": ["Wagner-Meerwein", "rearrangement", "1,2-shift", "carbocation", "hydride shift", "methyl shift"],
    },
    {
        "id": "curtius_rearrangement",
        "name_en": "Curtius Rearrangement",
        "name_de": "Curtius-Umlagerung",
        "category": "rearrangement",
        "difficulty": "advanced",
        "description_en": "Thermal decomposition of an acyl azide to an isocyanate with loss of N2, followed by reaction with water to give a primary amine (via carbamic acid), or with alcohol to give a carbamate (urethane). Used for converting RCOOH to RNH2 (one carbon less).",
        "description_de": "Thermische Zersetzung eines Acylazids zu einem Isocyanat unter N2-Verlust, gefolgt von Reaktion mit Wasser zum primaeren Amin (ueber Carbamidsaeure) oder mit Alkohol zum Carbamat (Urethan). Wird zur Umwandlung von RCOOH zu RNH2 (ein Kohlenstoff weniger) verwendet.",
        "general_equation": "R-CON3 --heat--> R-N=C=O + N2 --H2O--> R-NH2 + CO2",
        "example_smiles": {"reactant": "CC(=O)N=[N+]=[N-]", "product": "CN", "reagent": "heat, then H2O"},
        "conditions_en": ["Acyl azide from acid chloride + NaN3 (or DPPA)", "Heat (60-100 C) triggers Curtius rearrangement", "Isocyanate trapped by H2O -> amine, ROH -> carbamate", "Retention of configuration at migrating carbon"],
        "conditions_de": ["Acylazid aus Saeurechlorid + NaN3 (oder DPPA)", "Waerme (60-100 C) loest Curtius-Umlagerung aus", "Isocyanat abgefangen durch H2O -> Amin, ROH -> Carbamat", "Retention der Konfiguration am wandernden Kohlenstoff"],
        "mechanism_steps_en": [
            "1. Acyl azide heated: concerted loss of N2 with 1,2-shift of R group to nitrogen",
            "2. Isocyanate (R-N=C=O) formed",
            "3. Water attacks isocyanate -> carbamic acid (unstable)",
            "4. Carbamic acid decomposes to amine + CO2"
        ],
        "mechanism_steps_de": [
            "1. Acylazid erhitzt: konzertierter Verlust von N2 mit 1,2-Wanderung der R-Gruppe zum Stickstoff",
            "2. Isocyanat (R-N=C=O) entsteht",
            "3. Wasser greift Isocyanat an -> Carbamidsaeure (instabil)",
            "4. Carbamidsaeure zersetzt sich zu Amin + CO2"
        ],
        "keywords": ["Curtius", "rearrangement", "acyl azide", "isocyanate", "amine", "N2 loss"],
    },
    {
        "id": "wolff_rearrangement",
        "name_en": "Wolff Rearrangement",
        "name_de": "Wolff-Umlagerung",
        "category": "rearrangement",
        "difficulty": "advanced",
        "description_en": "Rearrangement of an alpha-diazo ketone to a ketene with loss of N2, typically initiated by heat, light, or silver catalysis. The ketene can be trapped by nucleophiles (water, alcohols, amines). Part of the Arndt-Eistert homologation (RCOOH -> RCH2COOH).",
        "description_de": "Umlagerung eines Alpha-Diazoketons zu einem Keten unter N2-Verlust, typischerweise durch Waerme, Licht oder Silberkatalyse initiiert. Das Keten kann von Nukleophilen (Wasser, Alkohole, Amine) abgefangen werden. Teil der Arndt-Eistert-Homologisierung (RCOOH -> RCH2COOH).",
        "general_equation": "R-CO-CHN2 --hv or Ag+--> R-CH=C=O (ketene) + N2",
        "example_smiles": {"reactant": "CC(=O)C=[N+]=[N-]", "product": "CCC(=O)O", "reagent": "Ag2O, H2O, dioxane"},
        "conditions_en": ["Alpha-diazo ketone substrate (from acid chloride + diazomethane)", "UV light, heat, or Ag2O/AgBzO catalyst", "Ketene trapped by H2O -> homologated acid", "Trapped by ROH -> ester, RNH2 -> amide"],
        "conditions_de": ["Alpha-Diazoketon-Substrat (aus Saeurechlorid + Diazomethan)", "UV-Licht, Waerme oder Ag2O/AgBzO-Katalysator", "Keten abgefangen durch H2O -> homologisierte Saeure", "Abgefangen durch ROH -> Ester, RNH2 -> Amid"],
        "mechanism_steps_en": [
            "1. Loss of N2 from diazo ketone (photolytic, thermal, or Ag-catalyzed)",
            "2. 1,2-shift of R group to electron-deficient carbon -> ketene",
            "3. Ketene is highly electrophilic and reacts with nucleophile",
            "4. H2O addition gives homologated carboxylic acid (Arndt-Eistert product)"
        ],
        "mechanism_steps_de": [
            "1. Verlust von N2 aus Diazoketon (photolytisch, thermisch oder Ag-katalysiert)",
            "2. 1,2-Verschiebung der R-Gruppe zum elektronendefizienten Kohlenstoff -> Keten",
            "3. Keten ist hochelektrophil und reagiert mit Nukleophil",
            "4. H2O-Addition ergibt homologisierte Carbonsaeure (Arndt-Eistert-Produkt)"
        ],
        "keywords": ["Wolff", "rearrangement", "diazo ketone", "ketene", "Arndt-Eistert", "homologation"],
    },

    # ===== PROTECTION =====
    {
        "id": "acetalization",
        "name_en": "Acetalization (Carbonyl Protection)",
        "name_de": "Acetalisierung (Carbonyl-Schutz)",
        "category": "other",
        "difficulty": "beginner",
        "description_en": "Acid-catalyzed protection of an aldehyde or ketone as a cyclic acetal using a 1,2- or 1,3-diol (ethylene glycol or 1,3-propanediol). The acetal is stable to bases, nucleophiles, and reducing agents. Removed by aqueous acid.",
        "description_de": "Saeurekatalysierter Schutz eines Aldehyds oder Ketons als zyklisches Acetal mit einem 1,2- oder 1,3-Diol (Ethylenglykol oder 1,3-Propandiol). Das Acetal ist stabil gegenueber Basen, Nukleophilen und Reduktionsmitteln. Entfernung durch waessrige Saeure.",
        "general_equation": "R2C=O + HOCH2CH2OH --H+, Dean-Stark--> R2C(OCH2CH2O) + H2O",
        "example_smiles": {"reactant": "CC=O", "product": "CC1OCCO1", "reagent": "HOCH2CH2OH, p-TsOH, Dean-Stark"},
        "conditions_en": ["1,2-diol or 1,3-diol", "Acid catalyst (p-TsOH, BF3-OEt2)", "Dean-Stark trap to remove water", "Stable to base, LiAlH4, Grignard; removed by H3O+"],
        "conditions_de": ["1,2-Diol oder 1,3-Diol", "Saeurekatalysator (p-TsOH, BF3-OEt2)", "Dean-Stark-Falle zur Wasserentfernung", "Stabil gegenueber Base, LiAlH4, Grignard; Entfernung durch H3O+"],
        "mechanism_steps_en": [
            "1. Acid protonates carbonyl oxygen",
            "2. First OH of diol attacks -> hemiacetal, water lost -> oxocarbenium",
            "3. Second OH attacks oxocarbenium intramolecularly",
            "4. Cyclic acetal (1,3-dioxolane or 1,3-dioxane) formed"
        ],
        "mechanism_steps_de": [
            "1. Saeure protoniert Carbonyl-Sauerstoff",
            "2. Erstes OH des Diols greift an -> Halbacetal, Wasser abgespalten -> Oxocarbenium",
            "3. Zweites OH greift Oxocarbenium intramolekular an",
            "4. Zyklisches Acetal (1,3-Dioxolan oder 1,3-Dioxan) gebildet"
        ],
        "keywords": ["acetal", "protection", "diol", "1,3-dioxolane", "carbonyl", "Dean-Stark"],
    },
    {
        "id": "boc_protection",
        "name_en": "Boc Protection of Amines",
        "name_de": "Boc-Schutz von Aminen",
        "category": "other",
        "difficulty": "intermediate",
        "description_en": "Protection of primary or secondary amines as tert-butyloxycarbonyl (Boc) carbamates using Boc2O (di-tert-butyl dicarbonate). Removed by strong acid (TFA or HCl in dioxane). Widely used in peptide synthesis.",
        "description_de": "Schutz primaerer oder sekundaerer Amine als tert-Butyloxycarbonyl (Boc)-Carbamate mit Boc2O (Di-tert-butyldicarbonat). Entfernung durch starke Saeure (TFA oder HCl in Dioxan). Weit verbreitet in der Peptidsynthese.",
        "general_equation": "R-NH2 + Boc2O --base--> R-NH-Boc + tBuOH + CO2",
        "example_smiles": {"reactant": "NCC(=O)O", "product": "CC(C)(C)OC(=O)NCC(=O)O", "reagent": "Boc2O, NaOH or Et3N"},
        "conditions_en": ["Boc2O (di-tert-butyl dicarbonate)", "Base (Et3N, NaOH, DMAP catalyst)", "Aqueous or organic conditions", "Removal: TFA (25%) or 4M HCl/dioxane"],
        "conditions_de": ["Boc2O (Di-tert-butyldicarbonat)", "Base (Et3N, NaOH, DMAP-Katalysator)", "Waessrige oder organische Bedingungen", "Entfernung: TFA (25%) oder 4M HCl/Dioxan"],
        "mechanism_steps_en": [
            "1. Amine nitrogen attacks electrophilic carbonyl of Boc2O",
            "2. Tetrahedral intermediate collapses, releasing tBuO-CO2- (-> tBuOH + CO2)",
            "3. Boc-carbamate product (R-NHBoc) formed",
            "4. Deprotection: TFA protonates, tBu cation lost, CO2 lost, free amine regenerated"
        ],
        "mechanism_steps_de": [
            "1. Amin-Stickstoff greift elektrophiles Carbonyl von Boc2O an",
            "2. Tetraedrisches Intermediat kollabiert und setzt tBuO-CO2- frei (-> tBuOH + CO2)",
            "3. Boc-Carbamat-Produkt (R-NHBoc) entsteht",
            "4. Entschuetzung: TFA protoniert, tBu-Kation verloren, CO2 verloren, freies Amin regeneriert"
        ],
        "keywords": ["Boc", "protection", "amine", "carbamate", "peptide synthesis", "TFA", "deprotection"],
    },
    {
        "id": "cbz_protection",
        "name_en": "Cbz Protection of Amines",
        "name_de": "Cbz-Schutz von Aminen",
        "category": "other",
        "difficulty": "intermediate",
        "description_en": "Protection of amines as benzyloxycarbonyl (Cbz, Z) carbamates using CbzCl (benzyl chloroformate). Removed by catalytic hydrogenolysis (H2/Pd) or HBr/AcOH. Orthogonal to Boc protection. Commonly used in peptide chemistry.",
        "description_de": "Schutz von Aminen als Benzyloxycarbonyl (Cbz, Z)-Carbamate mit CbzCl (Benzylchlorformiat). Entfernung durch katalytische Hydrogenolyse (H2/Pd) oder HBr/AcOH. Orthogonal zum Boc-Schutz. Haeufig in der Peptidchemie verwendet.",
        "general_equation": "R-NH2 + CbzCl --base--> R-NH-Cbz + HCl",
        "example_smiles": {"reactant": "NCC(=O)O", "product": "O=C(NCC(=O)O)OCc1ccccc1", "reagent": "CbzCl, NaOH"},
        "conditions_en": ["CbzCl (benzyl chloroformate, PhCH2OCOCl)", "Aqueous base (NaOH, Na2CO3) or Et3N", "Removal: H2/Pd/C (hydrogenolysis) or HBr/AcOH", "Orthogonal to Boc (acid-labile) and Fmoc (base-labile)"],
        "conditions_de": ["CbzCl (Benzylchlorformiat, PhCH2OCOCl)", "Waessrige Base (NaOH, Na2CO3) oder Et3N", "Entfernung: H2/Pd/C (Hydrogenolyse) oder HBr/AcOH", "Orthogonal zu Boc (saeurelabil) und Fmoc (basenlabil)"],
        "mechanism_steps_en": [
            "1. Amine attacks electrophilic carbonyl carbon of CbzCl",
            "2. Chloride displaced in nucleophilic acyl substitution",
            "3. Cbz-carbamate product formed",
            "4. Deprotection: H2/Pd reduces benzyl C-O bond, liberating toluene + CO2 + free amine"
        ],
        "mechanism_steps_de": [
            "1. Amin greift elektrophilen Carbonyl-Kohlenstoff von CbzCl an",
            "2. Chlorid wird in nukleophiler Acylsubstitution verdraengt",
            "3. Cbz-Carbamat-Produkt entsteht",
            "4. Entschuetzung: H2/Pd reduziert Benzyl-C-O-Bindung, setzt Toluol + CO2 + freies Amin frei"
        ],
        "keywords": ["Cbz", "Z", "protection", "amine", "benzyloxycarbonyl", "hydrogenolysis", "peptide"],
    },

    # ===== AROMATIC (additional) =====
    {
        "id": "birch_reduction",
        "name_en": "Birch Reduction",
        "name_de": "Birch-Reduktion",
        "category": "reduction",
        "difficulty": "advanced",
        "description_en": "Partial reduction of aromatic rings using dissolving metal conditions (Na or Li in liquid NH3 with an alcohol as proton source). Gives 1,4-cyclohexadienes. Electron-donating groups end up on the double bond; electron-withdrawing groups end up off the double bond.",
        "description_de": "Partielle Reduktion aromatischer Ringe unter Verwendung von aufloesenden Metallbedingungen (Na oder Li in fluessigem NH3 mit einem Alkohol als Protonenquelle). Ergibt 1,4-Cyclohexadiene. Elektronenliefernde Gruppen landen auf der Doppelbindung; elektronenziehende Gruppen landen abseits der Doppelbindung.",
        "general_equation": "Ar-H + Na, NH3(l), ROH -> 1,4-cyclohexadiene",
        "example_smiles": {"reactant": "c1ccccc1", "product": "C1=CCC=CC1", "reagent": "Na, NH3(l), tBuOH"},
        "conditions_en": ["Na or Li metal in liquid NH3 (-33 C)", "tBuOH or iPrOH as proton source", "EDG on ring: remain on residual double bond", "EWG on ring: end up on sp3 carbon"],
        "conditions_de": ["Na oder Li in fluessigem NH3 (-33 C)", "tBuOH oder iPrOH als Protonenquelle", "EDG am Ring: bleiben auf restlicher Doppelbindung", "EWG am Ring: landen auf sp3-Kohlenstoff"],
        "mechanism_steps_en": [
            "1. Na donates electron to aromatic ring -> radical anion",
            "2. Radical anion protonated by alcohol -> radical (cyclohexadienyl)",
            "3. Second electron transfer from Na -> anion",
            "4. Second protonation gives 1,4-cyclohexadiene product"
        ],
        "mechanism_steps_de": [
            "1. Na gibt Elektron an aromatischen Ring ab -> Radikalanion",
            "2. Radikalanion durch Alkohol protoniert -> Radikal (Cyclohexadienyl)",
            "3. Zweiter Elektronentransfer von Na -> Anion",
            "4. Zweite Protonierung ergibt 1,4-Cyclohexadien-Produkt"
        ],
        "keywords": ["Birch", "reduction", "dissolving metal", "Na/NH3", "1,4-cyclohexadiene", "aromatic"],
    },
    {
        "id": "sandmeyer_reaction",
        "name_en": "Sandmeyer Reaction",
        "name_de": "Sandmeyer-Reaktion",
        "category": "substitution",
        "difficulty": "intermediate",
        "description_en": "Conversion of an aryl diazonium salt to an aryl halide (Cl, Br, CN) using copper(I) salts (CuCl, CuBr, CuCN). The diazonium salt is prepared from an aryl amine via diazotization with NaNO2/HCl at 0 C.",
        "description_de": "Umwandlung eines Aryldiazoniumsalzes in ein Arylhalogenid (Cl, Br, CN) mit Kupfer(I)-Salzen (CuCl, CuBr, CuCN). Das Diazoniumsalz wird aus einem Arylamin durch Diazotierung mit NaNO2/HCl bei 0 C hergestellt.",
        "general_equation": "Ar-N2+ + CuX -> Ar-X + N2 (X = Cl, Br, CN)",
        "example_smiles": {"reactant": "Nc1ccccc1", "product": "Clc1ccccc1", "reagent": "1. NaNO2/HCl/0C, 2. CuCl"},
        "conditions_en": ["Diazotization: ArNH2 + NaNO2 + HCl at 0 C", "CuCl -> ArCl, CuBr -> ArBr, CuCN -> ArCN", "Keep cold (diazonium salts unstable)", "Radical or SET mechanism via Cu(I)"],
        "conditions_de": ["Diazotierung: ArNH2 + NaNO2 + HCl bei 0 C", "CuCl -> ArCl, CuBr -> ArBr, CuCN -> ArCN", "Kalt halten (Diazoniumsalze instabil)", "Radikal- oder SET-Mechanismus ueber Cu(I)"],
        "mechanism_steps_en": [
            "1. ArNH2 diazotized with NaNO2/HCl at 0 C -> ArN2+ diazonium salt",
            "2. Cu(I) donates electron to ArN2+ (SET mechanism)",
            "3. Aryl radical formed + N2 lost + Cu(II)",
            "4. Aryl radical combines with X from Cu(II)X -> ArX product"
        ],
        "mechanism_steps_de": [
            "1. ArNH2 diazotiert mit NaNO2/HCl bei 0 C -> ArN2+ Diazoniumsalz",
            "2. Cu(I) gibt Elektron an ArN2+ ab (SET-Mechanismus)",
            "3. Aryl-Radikal gebildet + N2 verloren + Cu(II)",
            "4. Aryl-Radikal kombiniert mit X von Cu(II)X -> ArX-Produkt"
        ],
        "keywords": ["Sandmeyer", "diazonium", "CuCl", "CuBr", "CuCN", "aryl halide", "diazotization"],
    },
    {
        "id": "balz_schiemann",
        "name_en": "Balz-Schiemann Reaction",
        "name_de": "Balz-Schiemann-Reaktion",
        "category": "substitution",
        "difficulty": "advanced",
        "description_en": "Conversion of an aryl diazonium salt to an aryl fluoride via thermal decomposition of the aryl diazonium tetrafluoroborate. The diazonium salt is precipitated as the BF4- salt, then heated to give ArF + N2 + BF3.",
        "description_de": "Umwandlung eines Aryldiazoniumsalzes in ein Arylfluorid durch thermische Zersetzung des Aryldiazonium-Tetrafluoroborats. Das Diazoniumsalz wird als BF4--Salz ausgefaellt und dann erhitzt zu ArF + N2 + BF3.",
        "general_equation": "Ar-N2+ BF4- --heat--> Ar-F + N2 + BF3",
        "example_smiles": {"reactant": "Nc1ccccc1", "product": "Fc1ccccc1", "reagent": "1. NaNO2/HCl, 2. HBF4, 3. heat"},
        "conditions_en": ["Diazotization with NaNO2/HCl at 0 C", "Add HBF4 to precipitate ArN2+BF4-", "Dry the solid, then heat gently", "ArF + N2 + BF3"],
        "conditions_de": ["Diazotierung mit NaNO2/HCl bei 0 C", "HBF4 zugeben um ArN2+BF4- auszufaellen", "Feststoff trocknen, dann vorsichtig erhitzen", "ArF + N2 + BF3"],
        "mechanism_steps_en": [
            "1. ArNH2 diazotized to ArN2+ using NaNO2/HCl",
            "2. HBF4 added, precipitates ArN2+BF4- (stable, isolable solid)",
            "3. Heating causes loss of N2, generating aryl cation",
            "4. Fluoride from BF4- attacks aryl cation -> ArF + BF3"
        ],
        "mechanism_steps_de": [
            "1. ArNH2 diazotiert zu ArN2+ mit NaNO2/HCl",
            "2. HBF4 zugegeben, faellt ArN2+BF4- aus (stabiler, isolierbarer Feststoff)",
            "3. Erhitzen bewirkt N2-Verlust und erzeugt Arylkation",
            "4. Fluorid von BF4- greift Arylkation an -> ArF + BF3"
        ],
        "keywords": ["Balz-Schiemann", "diazonium", "fluoride", "BF4", "aryl fluoride", "thermal decomposition"],
    },
    {
        "id": "kolbe_schmitt",
        "name_en": "Kolbe-Schmitt Reaction",
        "name_de": "Kolbe-Schmitt-Reaktion",
        "category": "other",
        "difficulty": "intermediate",
        "description_en": "Carboxylation of sodium phenoxide with CO2 under pressure and heat to give sodium salicylate (ortho-hydroxybenzoic acid). Industrially important for aspirin synthesis. Sodium salt gives ortho product; potassium salt favors para product.",
        "description_de": "Carboxylierung von Natriumphenolat mit CO2 unter Druck und Waerme zu Natriumsalicylat (ortho-Hydroxybenzoesaeure). Industriell wichtig fuer die Aspirin-Synthese. Natriumsalz ergibt ortho-Produkt; Kaliumsalz beguenstigt para-Produkt.",
        "general_equation": "PhO-Na+ + CO2 --pressure, 125C--> o-HO-C6H4-COO-Na+ (sodium salicylate)",
        "example_smiles": {"reactant": "[O-]c1ccccc1", "product": "OC1=CC=CC=C1C(=O)[O-]", "reagent": "CO2, 125C, 100 atm"},
        "conditions_en": ["Sodium phenoxide (dry)", "CO2 at high pressure (100 atm), 125 C", "Na+ gives ortho product, K+ gives para product", "Acidification gives salicylic acid (precursor to aspirin)"],
        "conditions_de": ["Natriumphenolat (trocken)", "CO2 bei hohem Druck (100 atm), 125 C", "Na+ ergibt ortho-Produkt, K+ ergibt para-Produkt", "Ansaeuerung ergibt Salicylsaeure (Vorstufe von Aspirin)"],
        "mechanism_steps_en": [
            "1. CO2 coordinates to phenoxide (electrophilic aromatic substitution-like)",
            "2. Carboxylation occurs at ortho position (chelation with Na+ directs)",
            "3. Keto tautomer of cyclohexadienone intermediate",
            "4. Tautomerization restores aromaticity -> sodium salicylate"
        ],
        "mechanism_steps_de": [
            "1. CO2 koordiniert am Phenolat (elektrophile aromatische Substitution-artig)",
            "2. Carboxylierung erfolgt an ortho-Position (Chelatisierung mit Na+ dirigiert)",
            "3. Keto-Tautomer des Cyclohexadienon-Intermediats",
            "4. Tautomerisierung stellt Aromatizitaet wieder her -> Natriumsalicylat"
        ],
        "keywords": ["Kolbe-Schmitt", "carboxylation", "phenoxide", "salicylate", "aspirin", "CO2"],
    },
    {
        "id": "reimer_tiemann",
        "name_en": "Reimer-Tiemann Reaction",
        "name_de": "Reimer-Tiemann-Reaktion",
        "category": "other",
        "difficulty": "advanced",
        "description_en": "Formylation of phenol at the ortho position using chloroform and aqueous NaOH. Generates dichlorocarbene (:CCl2) in situ, which is the electrophile. After hydrolysis of the initial dichloromethyl group, salicylaldehyde is obtained.",
        "description_de": "Formylierung von Phenol an der ortho-Position mit Chloroform und waessrigem NaOH. Erzeugt Dichlorkarbene (:CCl2) in situ als Elektrophil. Nach Hydrolyse der anfaenglichen Dichlormethylgruppe wird Salicylaldehyd erhalten.",
        "general_equation": "PhOH + CHCl3 + NaOH -> o-HO-C6H4-CHO (salicylaldehyde)",
        "example_smiles": {"reactant": "Oc1ccccc1", "product": "OC1=CC=CC=C1C=O", "reagent": "CHCl3, NaOH, H2O, reflux"},
        "conditions_en": ["CHCl3 + aqueous NaOH (70 C, reflux)", "Generates :CCl2 (dichlorocarbene) in situ", "Ortho-formylation of phenol", "Low yield (typically 30-50%), side product: para-isomer"],
        "conditions_de": ["CHCl3 + waessriges NaOH (70 C, Rueckfluss)", "Erzeugt :CCl2 (Dichlorkarbene) in situ", "Ortho-Formylierung von Phenol", "Niedrige Ausbeute (typisch 30-50%), Nebenprodukt: para-Isomer"],
        "mechanism_steps_en": [
            "1. NaOH deprotonates CHCl3 -> :CCl2 (dichlorocarbene) + Cl-",
            "2. Phenoxide attacks :CCl2 (electrophilic aromatic substitution at ortho)",
            "3. Dichloromethyl phenol intermediate forms",
            "4. Alkaline hydrolysis of -CHCl2 -> -CHO (salicylaldehyde)"
        ],
        "mechanism_steps_de": [
            "1. NaOH deprotoniert CHCl3 -> :CCl2 (Dichlorkarbene) + Cl-",
            "2. Phenolat greift :CCl2 an (elektrophile aromatische Substitution an ortho)",
            "3. Dichlormethylphenol-Intermediat entsteht",
            "4. Alkalische Hydrolyse von -CHCl2 -> -CHO (Salicylaldehyd)"
        ],
        "keywords": ["Reimer-Tiemann", "formylation", "dichlorocarbene", "phenol", "salicylaldehyde", "CHCl3"],
    },
]


def get_all_reactions() -> list:
    """Return all named reactions."""
    return NAMED_REACTIONS


def get_reaction(reaction_id: str) -> dict | None:
    """Return a single reaction by its id, or None."""
    for r in NAMED_REACTIONS:
        if r["id"] == reaction_id:
            return r
    return None


def search_reactions(query: str) -> list:
    """Search reactions by name, category, keywords, or description."""
    if not query.strip():
        return NAMED_REACTIONS
    q = query.lower().strip()
    results = []
    for r in NAMED_REACTIONS:
        searchable = " ".join([
            r["name_en"].lower(),
            r["name_de"].lower(),
            r["category"].lower(),
            r["description_en"].lower(),
            r["description_de"].lower(),
            r["general_equation"].lower(),
            " ".join(r["keywords"]).lower(),
        ])
        if q in searchable:
            results.append(r)
    return results


def get_reactions_by_category(category: str) -> list:
    """Return reactions filtered by category."""
    cat = category.lower().strip()
    return [r for r in NAMED_REACTIONS if r["category"] == cat]


# ===== FUNCTIONAL GROUP INTERCONVERSION CHART =====

FUNCTIONAL_GROUP_CONVERSIONS = [
    {"from": "alkane", "to": "alkyl halide", "reagent": "X2, hv or heat", "reaction": "Free radical halogenation"},
    {"from": "alkene", "to": "alkane", "reagent": "H2, Pd/C", "reaction": "Catalytic hydrogenation"},
    {"from": "alkene", "to": "alcohol", "reagent": "1. BH3 2. H2O2/NaOH", "reaction": "Hydroboration-oxidation"},
    {"from": "alkene", "to": "alcohol", "reagent": "H2O, H2SO4", "reaction": "Acid-catalyzed hydration"},
    {"from": "alkene", "to": "diol", "reagent": "OsO4, then NMO", "reaction": "Dihydroxylation"},
    {"from": "alkene", "to": "epoxide", "reagent": "mCPBA", "reaction": "Epoxidation"},
    {"from": "alkene", "to": "alkyl halide", "reagent": "HX", "reaction": "Hydrohalogenation"},
    {"from": "alcohol", "to": "alkene", "reagent": "H2SO4, heat", "reaction": "Dehydration"},
    {"from": "alcohol", "to": "aldehyde", "reagent": "PCC", "reaction": "Oxidation (primary, mild)"},
    {"from": "alcohol", "to": "carboxylic acid", "reagent": "KMnO4 or CrO3", "reaction": "Oxidation (primary, strong)"},
    {"from": "alcohol", "to": "ketone", "reagent": "PCC or Jones", "reaction": "Oxidation (secondary)"},
    {"from": "alcohol", "to": "alkyl halide", "reagent": "SOCl2 or PBr3", "reaction": "Halogenation"},
    {"from": "alcohol", "to": "ester", "reagent": "RCOOH, H2SO4 cat.", "reaction": "Fischer esterification"},
    {"from": "alcohol", "to": "ether", "reagent": "NaH then R-X", "reaction": "Williamson synthesis"},
    {"from": "aldehyde", "to": "alcohol", "reagent": "NaBH4 or LiAlH4", "reaction": "Reduction"},
    {"from": "aldehyde", "to": "carboxylic acid", "reagent": "KMnO4 or CrO3", "reaction": "Oxidation"},
    {"from": "ketone", "to": "alcohol", "reagent": "NaBH4 or LiAlH4", "reaction": "Reduction"},
    {"from": "carboxylic acid", "to": "alcohol", "reagent": "LiAlH4", "reaction": "Reduction"},
    {"from": "carboxylic acid", "to": "ester", "reagent": "ROH, H2SO4", "reaction": "Fischer esterification"},
    {"from": "carboxylic acid", "to": "amide", "reagent": "RNH2, heat or DCC", "reaction": "Amide formation"},
    {"from": "carboxylic acid", "to": "acyl chloride", "reagent": "SOCl2", "reaction": "Acid chloride formation"},
    {"from": "ester", "to": "carboxylic acid", "reagent": "NaOH, then H3O+", "reaction": "Saponification/hydrolysis"},
    {"from": "ester", "to": "alcohol", "reagent": "LiAlH4", "reaction": "Reduction"},
    {"from": "amide", "to": "amine", "reagent": "LiAlH4", "reaction": "Reduction"},
    {"from": "nitrile", "to": "carboxylic acid", "reagent": "H3O+, heat", "reaction": "Hydrolysis"},
    {"from": "nitrile", "to": "amine", "reagent": "LiAlH4", "reaction": "Reduction"},
    {"from": "alkyl halide", "to": "alcohol", "reagent": "NaOH or H2O", "reaction": "SN1/SN2"},
    {"from": "alkyl halide", "to": "alkene", "reagent": "Strong base, heat", "reaction": "E2 elimination"},
    {"from": "alkyl halide", "to": "amine", "reagent": "excess NH3", "reaction": "Amination"},
    {"from": "alkyl halide", "to": "nitrile", "reagent": "NaCN", "reaction": "SN2 with cyanide"},
    {"from": "alkyl halide", "to": "Grignard", "reagent": "Mg, ether", "reaction": "Grignard formation"},
]


def get_fg_conversions():
    """Return all functional group conversions."""
    return FUNCTIONAL_GROUP_CONVERSIONS


def get_conversions_from(fg: str):
    """Return conversions from a given functional group."""
    return [c for c in FUNCTIONAL_GROUP_CONVERSIONS if c["from"].lower() == fg.lower()]


def get_conversions_to(fg: str):
    """Return conversions to a given functional group."""
    return [c for c in FUNCTIONAL_GROUP_CONVERSIONS if c["to"].lower() == fg.lower()]
