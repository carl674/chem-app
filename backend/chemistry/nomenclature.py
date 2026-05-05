"""
IUPAC Nomenclature database and quiz engine for organic compounds.
"""

import random
from typing import Optional

NOMENCLATURE_EXAMPLES = [
    # Alkanes
    {"smiles": "C", "iupac_en": "Methane", "iupac_de": "Methan", "common_en": "Methane", "common_de": "Methan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CC", "iupac_en": "Ethane", "iupac_de": "Ethan", "common_en": "Ethane", "common_de": "Ethan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CCC", "iupac_en": "Propane", "iupac_de": "Propan", "common_en": "Propane", "common_de": "Propan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CCCC", "iupac_en": "Butane", "iupac_de": "Butan", "common_en": "Butane", "common_de": "Butan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CC(C)C", "iupac_en": "2-Methylpropane", "iupac_de": "2-Methylpropan", "common_en": "Isobutane", "common_de": "Isobutan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CCCCC", "iupac_en": "Pentane", "iupac_de": "Pentan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CC(C)CC", "iupac_en": "2-Methylbutane", "iupac_de": "2-Methylbutan", "common_en": "Isopentane", "common_de": "Isopentan", "category": "alkane", "difficulty": "intermediate"},
    {"smiles": "CC(CC)CC", "iupac_en": "3-Methylpentane", "iupac_de": "3-Methylpentan", "category": "alkane", "difficulty": "intermediate"},
    {"smiles": "CC(C)(C)C", "iupac_en": "2,2-Dimethylpropane", "iupac_de": "2,2-Dimethylpropan", "common_en": "Neopentane", "common_de": "Neopentan", "category": "alkane", "difficulty": "intermediate"},
    {"smiles": "CCCCCC", "iupac_en": "Hexane", "iupac_de": "Hexan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CCCCCCC", "iupac_en": "Heptane", "iupac_de": "Heptan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CCCCCCCC", "iupac_en": "Octane", "iupac_de": "Octan", "category": "alkane", "difficulty": "beginner"},
    {"smiles": "CC(C)CCCC", "iupac_en": "2-Methylhexane", "iupac_de": "2-Methylhexan", "category": "alkane", "difficulty": "intermediate"},
    {"smiles": "CCC(CC)CC", "iupac_en": "3-Ethylpentane", "iupac_de": "3-Ethylpentan", "category": "alkane", "difficulty": "advanced"},

    # Alkenes
    {"smiles": "C=C", "iupac_en": "Ethene", "iupac_de": "Ethen", "common_en": "Ethylene", "common_de": "Ethylen", "category": "alkene", "difficulty": "beginner"},
    {"smiles": "CC=C", "iupac_en": "Propene", "iupac_de": "Propen", "common_en": "Propylene", "common_de": "Propylen", "category": "alkene", "difficulty": "beginner"},
    {"smiles": "CC=CC", "iupac_en": "But-2-ene", "iupac_de": "But-2-en", "category": "alkene", "difficulty": "intermediate"},
    {"smiles": "C=CC=C", "iupac_en": "Buta-1,3-diene", "iupac_de": "Buta-1,3-dien", "category": "alkene", "difficulty": "intermediate"},
    {"smiles": "CC(=C)C", "iupac_en": "2-Methylpropene", "iupac_de": "2-Methylpropen", "category": "alkene", "difficulty": "intermediate"},
    {"smiles": "C=CCC", "iupac_en": "But-1-ene", "iupac_de": "But-1-en", "category": "alkene", "difficulty": "beginner"},
    {"smiles": "C=CCCC", "iupac_en": "Pent-1-ene", "iupac_de": "Pent-1-en", "category": "alkene", "difficulty": "intermediate"},

    # Alkynes
    {"smiles": "C#C", "iupac_en": "Ethyne", "iupac_de": "Ethin", "common_en": "Acetylene", "common_de": "Acetylen", "category": "alkyne", "difficulty": "beginner"},
    {"smiles": "CC#C", "iupac_en": "Propyne", "iupac_de": "Propin", "category": "alkyne", "difficulty": "beginner"},
    {"smiles": "CC#CC", "iupac_en": "But-2-yne", "iupac_de": "But-2-in", "category": "alkyne", "difficulty": "intermediate"},
    {"smiles": "C#CCCC", "iupac_en": "Pent-1-yne", "iupac_de": "Pent-1-in", "category": "alkyne", "difficulty": "intermediate"},

    # Alcohols
    {"smiles": "CO", "iupac_en": "Methanol", "iupac_de": "Methanol", "category": "alcohol", "difficulty": "beginner"},
    {"smiles": "CCO", "iupac_en": "Ethanol", "iupac_de": "Ethanol", "category": "alcohol", "difficulty": "beginner"},
    {"smiles": "CCCO", "iupac_en": "Propan-1-ol", "iupac_de": "Propan-1-ol", "common_en": "1-Propanol", "common_de": "1-Propanol", "category": "alcohol", "difficulty": "beginner"},
    {"smiles": "CC(O)C", "iupac_en": "Propan-2-ol", "iupac_de": "Propan-2-ol", "common_en": "Isopropanol", "common_de": "Isopropanol", "category": "alcohol", "difficulty": "intermediate"},
    {"smiles": "CC(O)(C)C", "iupac_en": "2-Methylpropan-2-ol", "iupac_de": "2-Methylpropan-2-ol", "common_en": "tert-Butanol", "common_de": "tert-Butanol", "category": "alcohol", "difficulty": "intermediate"},
    {"smiles": "OCC(O)CO", "iupac_en": "Propane-1,2,3-triol", "iupac_de": "Propan-1,2,3-triol", "common_en": "Glycerol", "common_de": "Glycerin", "category": "alcohol", "difficulty": "intermediate"},
    {"smiles": "CCCCO", "iupac_en": "Butan-1-ol", "iupac_de": "Butan-1-ol", "common_en": "1-Butanol", "common_de": "1-Butanol", "category": "alcohol", "difficulty": "beginner"},
    {"smiles": "OCCO", "iupac_en": "Ethane-1,2-diol", "iupac_de": "Ethan-1,2-diol", "common_en": "Ethylene glycol", "common_de": "Ethylenglycol", "category": "alcohol", "difficulty": "intermediate"},

    # Aldehydes
    {"smiles": "C=O", "iupac_en": "Methanal", "iupac_de": "Methanal", "common_en": "Formaldehyde", "common_de": "Formaldehyd", "category": "aldehyde", "difficulty": "beginner"},
    {"smiles": "CC=O", "iupac_en": "Ethanal", "iupac_de": "Ethanal", "common_en": "Acetaldehyde", "common_de": "Acetaldehyd", "category": "aldehyde", "difficulty": "beginner"},
    {"smiles": "CCC=O", "iupac_en": "Propanal", "iupac_de": "Propanal", "category": "aldehyde", "difficulty": "beginner"},
    {"smiles": "CCCC=O", "iupac_en": "Butanal", "iupac_de": "Butanal", "category": "aldehyde", "difficulty": "intermediate"},

    # Ketones
    {"smiles": "CC(=O)C", "iupac_en": "Propan-2-one", "iupac_de": "Propan-2-on", "common_en": "Acetone", "common_de": "Aceton", "category": "ketone", "difficulty": "beginner"},
    {"smiles": "CC(=O)CC", "iupac_en": "Butan-2-one", "iupac_de": "Butan-2-on", "common_en": "Methyl ethyl ketone", "common_de": "Methylethylketon", "category": "ketone", "difficulty": "intermediate"},
    {"smiles": "CC(=O)CCC", "iupac_en": "Pentan-2-one", "iupac_de": "Pentan-2-on", "category": "ketone", "difficulty": "intermediate"},
    {"smiles": "CCC(=O)CC", "iupac_en": "Pentan-3-one", "iupac_de": "Pentan-3-on", "category": "ketone", "difficulty": "intermediate"},

    # Carboxylic Acids
    {"smiles": "OC=O", "iupac_en": "Methanoic acid", "iupac_de": "Methansaeure", "common_en": "Formic acid", "common_de": "Ameisensaeure", "category": "carboxylic_acid", "difficulty": "beginner"},
    {"smiles": "CC(=O)O", "iupac_en": "Ethanoic acid", "iupac_de": "Ethansaeure", "common_en": "Acetic acid", "common_de": "Essigsaeure", "category": "carboxylic_acid", "difficulty": "beginner"},
    {"smiles": "CCC(=O)O", "iupac_en": "Propanoic acid", "iupac_de": "Propansaeure", "common_en": "Propionic acid", "common_de": "Propionsaeure", "category": "carboxylic_acid", "difficulty": "beginner"},
    {"smiles": "OC(=O)CC(=O)O", "iupac_en": "Propanedioic acid", "iupac_de": "Propandisaeure", "common_en": "Malonic acid", "common_de": "Malonsaeure", "category": "carboxylic_acid", "difficulty": "advanced"},
    {"smiles": "OC(=O)c1ccccc1", "iupac_en": "Benzoic acid", "iupac_de": "Benzoesaeure", "category": "carboxylic_acid", "difficulty": "intermediate"},
    {"smiles": "CCCC(=O)O", "iupac_en": "Butanoic acid", "iupac_de": "Butansaeure", "common_en": "Butyric acid", "common_de": "Buttersaeure", "category": "carboxylic_acid", "difficulty": "intermediate"},
    {"smiles": "OC(=O)CCC(=O)O", "iupac_en": "Butanedioic acid", "iupac_de": "Butandisaeure", "common_en": "Succinic acid", "common_de": "Bernsteinsaeure", "category": "carboxylic_acid", "difficulty": "advanced"},

    # Esters
    {"smiles": "CC(=O)OC", "iupac_en": "Methyl ethanoate", "iupac_de": "Methylethanoat", "common_en": "Methyl acetate", "common_de": "Methylacetat", "category": "ester", "difficulty": "intermediate"},
    {"smiles": "CC(=O)OCC", "iupac_en": "Ethyl ethanoate", "iupac_de": "Ethylethanoat", "common_en": "Ethyl acetate", "common_de": "Ethylacetat", "category": "ester", "difficulty": "intermediate"},
    {"smiles": "CCCC(=O)OCC", "iupac_en": "Ethyl butanoate", "iupac_de": "Ethylbutanoat", "common_en": "Ethyl butyrate", "common_de": "Ethylbutyrat", "category": "ester", "difficulty": "advanced"},
    {"smiles": "COC(=O)C", "iupac_en": "Methyl ethanoate", "iupac_de": "Methylethanoat", "category": "ester", "difficulty": "intermediate"},

    # Ethers
    {"smiles": "COC", "iupac_en": "Methoxymethane", "iupac_de": "Methoxymethan", "common_en": "Dimethyl ether", "common_de": "Dimethylether", "category": "ether", "difficulty": "intermediate"},
    {"smiles": "CCOCC", "iupac_en": "Ethoxyethane", "iupac_de": "Ethoxyethan", "common_en": "Diethyl ether", "common_de": "Diethylether", "category": "ether", "difficulty": "intermediate"},
    {"smiles": "COCC", "iupac_en": "Methoxyethane", "iupac_de": "Methoxyethan", "common_en": "Methyl ethyl ether", "common_de": "Methylethylether", "category": "ether", "difficulty": "intermediate"},

    # Amines
    {"smiles": "CN", "iupac_en": "Methanamine", "iupac_de": "Methanamin", "common_en": "Methylamine", "common_de": "Methylamin", "category": "amine", "difficulty": "beginner"},
    {"smiles": "CCN", "iupac_en": "Ethanamine", "iupac_de": "Ethanamin", "common_en": "Ethylamine", "common_de": "Ethylamin", "category": "amine", "difficulty": "beginner"},
    {"smiles": "CC(N)C", "iupac_en": "Propan-2-amine", "iupac_de": "Propan-2-amin", "common_en": "Isopropylamine", "common_de": "Isopropylamin", "category": "amine", "difficulty": "intermediate"},
    {"smiles": "c1ccc(N)cc1", "iupac_en": "Phenylamine", "iupac_de": "Phenylamin", "common_en": "Aniline", "common_de": "Anilin", "category": "amine", "difficulty": "intermediate"},
    {"smiles": "CCCN", "iupac_en": "Propan-1-amine", "iupac_de": "Propan-1-amin", "common_en": "Propylamine", "common_de": "Propylamin", "category": "amine", "difficulty": "beginner"},

    # Amides
    {"smiles": "CC(=O)N", "iupac_en": "Ethanamide", "iupac_de": "Ethanamid", "common_en": "Acetamide", "common_de": "Acetamid", "category": "amide", "difficulty": "intermediate"},
    {"smiles": "NC=O", "iupac_en": "Methanamide", "iupac_de": "Methanamid", "common_en": "Formamide", "common_de": "Formamid", "category": "amide", "difficulty": "intermediate"},

    # Nitriles
    {"smiles": "CC#N", "iupac_en": "Ethanenitrile", "iupac_de": "Ethannitril", "common_en": "Acetonitrile", "common_de": "Acetonitril", "category": "nitrile", "difficulty": "intermediate"},
    {"smiles": "CCC#N", "iupac_en": "Propanenitrile", "iupac_de": "Propannitril", "common_en": "Propionitrile", "common_de": "Propionitril", "category": "nitrile", "difficulty": "intermediate"},

    # Halides
    {"smiles": "CCl", "iupac_en": "Chloromethane", "iupac_de": "Chlormethan", "common_en": "Methyl chloride", "common_de": "Methylchlorid", "category": "halide", "difficulty": "beginner"},
    {"smiles": "CCBr", "iupac_en": "Bromoethane", "iupac_de": "Bromethan", "common_en": "Ethyl bromide", "common_de": "Ethylbromid", "category": "halide", "difficulty": "beginner"},
    {"smiles": "ClC(Cl)(Cl)Cl", "iupac_en": "Tetrachloromethane", "iupac_de": "Tetrachlormethan", "common_en": "Carbon tetrachloride", "common_de": "Tetrachlorkohlenstoff", "category": "halide", "difficulty": "intermediate"},
    {"smiles": "ClC(Cl)=C(Cl)Cl", "iupac_en": "1,1,2,2-Tetrachloroethene", "iupac_de": "1,1,2,2-Tetrachlorethen", "common_en": "Perchloroethylene", "common_de": "Perchlorethylen", "category": "halide", "difficulty": "advanced"},
    {"smiles": "ClC=C", "iupac_en": "Chloroethene", "iupac_de": "Chlorethen", "common_en": "Vinyl chloride", "common_de": "Vinylchlorid", "category": "halide", "difficulty": "intermediate"},
    {"smiles": "FC(F)(F)Cl", "iupac_en": "Chlorotrifluoromethane", "iupac_de": "Chlortrifluormethan", "common_en": "CFC-13", "common_de": "FCKW-13", "category": "halide", "difficulty": "advanced"},

    # Aromatics
    {"smiles": "c1ccccc1", "iupac_en": "Benzene", "iupac_de": "Benzol", "category": "aromatic", "difficulty": "beginner"},
    {"smiles": "Cc1ccccc1", "iupac_en": "Methylbenzene", "iupac_de": "Methylbenzol", "common_en": "Toluene", "common_de": "Toluol", "category": "aromatic", "difficulty": "beginner"},
    {"smiles": "Oc1ccccc1", "iupac_en": "Phenol", "iupac_de": "Phenol", "category": "aromatic", "difficulty": "beginner"},
    {"smiles": "Cc1ccc(C)cc1", "iupac_en": "1,4-Dimethylbenzene", "iupac_de": "1,4-Dimethylbenzol", "common_en": "p-Xylene", "common_de": "p-Xylol", "category": "aromatic", "difficulty": "intermediate"},
    {"smiles": "c1ccc2ccccc2c1", "iupac_en": "Naphthalene", "iupac_de": "Naphthalin", "category": "aromatic", "difficulty": "intermediate"},
    {"smiles": "[O-][N+](=O)c1ccccc1", "iupac_en": "Nitrobenzene", "iupac_de": "Nitrobenzol", "category": "aromatic", "difficulty": "intermediate"},
    {"smiles": "CCc1ccccc1", "iupac_en": "Ethylbenzene", "iupac_de": "Ethylbenzol", "category": "aromatic", "difficulty": "beginner"},
    {"smiles": "C=Cc1ccccc1", "iupac_en": "Ethenylbenzene", "iupac_de": "Ethenylbenzol", "common_en": "Styrene", "common_de": "Styrol", "category": "aromatic", "difficulty": "intermediate"},
]


NOMENCLATURE_RULES = {
    "alkane": {
        "suffix_en": "-ane",
        "suffix_de": "-an",
        "rules_en": [
            "Find the longest continuous carbon chain",
            "Number from the end nearest to the first substituent",
            "Name substituents with position numbers",
            "Alphabetical order for multiple different substituents",
            "Use di-, tri-, tetra- for identical substituents",
        ],
        "rules_de": [
            "Laengste durchgehende Kohlenstoffkette finden",
            "Nummerierung vom Ende, das dem ersten Substituenten am naechsten ist",
            "Substituenten mit Positionsnummern benennen",
            "Alphabetische Reihenfolge bei verschiedenen Substituenten",
            "di-, tri-, tetra- fuer gleiche Substituenten verwenden",
        ],
        "prefixes": {
            "1": "Meth-", "2": "Eth-", "3": "Prop-", "4": "But-",
            "5": "Pent-", "6": "Hex-", "7": "Hept-", "8": "Oct-",
            "9": "Non-", "10": "Dec-",
        },
    },
    "alkene": {
        "suffix_en": "-ene",
        "suffix_de": "-en",
        "rules_en": [
            "Same as alkane but the parent chain must include the double bond",
            "Number to give the double bond the lowest possible number",
            "Indicate position of double bond: e.g. but-2-ene",
            "For multiple double bonds use -diene, -triene etc.",
        ],
        "rules_de": [
            "Wie Alkan, aber die Hauptkette muss die Doppelbindung enthalten",
            "Nummerierung so, dass die Doppelbindung die niedrigste Nummer erhaelt",
            "Position der Doppelbindung angeben: z.B. But-2-en",
            "Bei mehreren Doppelbindungen: -dien, -trien etc.",
        ],
        "prefixes": {
            "1": "Meth-", "2": "Eth-", "3": "Prop-", "4": "But-",
            "5": "Pent-", "6": "Hex-", "7": "Hept-", "8": "Oct-",
            "9": "Non-", "10": "Dec-",
        },
    },
    "alkyne": {
        "suffix_en": "-yne",
        "suffix_de": "-in",
        "rules_en": [
            "Same as alkene rules but for triple bonds",
            "Number to give the triple bond the lowest possible number",
            "Indicate position: e.g. but-2-yne",
        ],
        "rules_de": [
            "Wie bei Alkenen, aber fuer Dreifachbindungen",
            "Nummerierung so, dass die Dreifachbindung die niedrigste Nummer erhaelt",
            "Position angeben: z.B. But-2-in",
        ],
        "prefixes": {
            "1": "Meth-", "2": "Eth-", "3": "Prop-", "4": "But-",
            "5": "Pent-", "6": "Hex-", "7": "Hept-", "8": "Oct-",
            "9": "Non-", "10": "Dec-",
        },
    },
    "alcohol": {
        "suffix_en": "-ol",
        "suffix_de": "-ol",
        "rules_en": [
            "The OH group gets highest priority for numbering",
            "Number the chain to give OH the lowest position",
            "Use -diol, -triol for multiple OH groups",
        ],
        "rules_de": [
            "Die OH-Gruppe erhaelt die hoechste Prioritaet bei der Nummerierung",
            "Kette nummerieren, damit OH die niedrigste Position erhaelt",
            "-diol, -triol fuer mehrere OH-Gruppen verwenden",
        ],
        "prefixes": {
            "1": "Meth-", "2": "Eth-", "3": "Prop-", "4": "But-",
            "5": "Pent-", "6": "Hex-", "7": "Hept-", "8": "Oct-",
            "9": "Non-", "10": "Dec-",
        },
    },
    "aldehyde": {
        "suffix_en": "-al",
        "suffix_de": "-al",
        "rules_en": [
            "The CHO group is always carbon 1",
            "No position number needed for the aldehyde group",
            "Parent chain must include the CHO carbon",
        ],
        "rules_de": [
            "Die CHO-Gruppe ist immer Kohlenstoff 1",
            "Keine Positionsnummer fuer die Aldehydgruppe noetig",
            "Die Hauptkette muss das CHO-Kohlenstoffatom enthalten",
        ],
        "prefixes": {
            "1": "Meth-", "2": "Eth-", "3": "Prop-", "4": "But-",
            "5": "Pent-", "6": "Hex-", "7": "Hept-", "8": "Oct-",
            "9": "Non-", "10": "Dec-",
        },
    },
    "ketone": {
        "suffix_en": "-one",
        "suffix_de": "-on",
        "rules_en": [
            "Number the chain to give C=O the lowest position",
            "Indicate position of the carbonyl: e.g. pentan-2-one",
            "Ketone has higher priority than alkene/alkyne but lower than aldehyde",
        ],
        "rules_de": [
            "Kette nummerieren, damit C=O die niedrigste Position erhaelt",
            "Position der Carbonylgruppe angeben: z.B. Pentan-2-on",
            "Keton hat hoehere Prioritaet als Alken/Alkin, aber niedrigere als Aldehyd",
        ],
        "prefixes": {
            "1": "Meth-", "2": "Eth-", "3": "Prop-", "4": "But-",
            "5": "Pent-", "6": "Hex-", "7": "Hept-", "8": "Oct-",
            "9": "Non-", "10": "Dec-",
        },
    },
    "carboxylic_acid": {
        "suffix_en": "-oic acid",
        "suffix_de": "-saeure",
        "rules_en": [
            "COOH is always carbon 1 (highest priority functional group)",
            "Name the chain including the COOH carbon",
            "Replace -e ending with -oic acid",
            "For dicarboxylic acids: -dioic acid",
        ],
        "rules_de": [
            "COOH ist immer Kohlenstoff 1 (hoechste Prioritaet)",
            "Kette inklusive des COOH-Kohlenstoffs benennen",
            "Endung -saeure (Methansaeure, Ethansaeure...)",
            "Fuer Dicarbonsaeuren: -disaeure",
        ],
        "prefixes": {
            "1": "Methan-", "2": "Ethan-", "3": "Propan-", "4": "Butan-",
            "5": "Pentan-", "6": "Hexan-", "7": "Heptan-", "8": "Octan-",
            "9": "Nonan-", "10": "Decan-",
        },
    },
    "ester": {
        "suffix_en": "-oate",
        "suffix_de": "-oat",
        "rules_en": [
            "Name the alcohol part first (methyl, ethyl...)",
            "Then the acid part with -oate ending",
            "Example: methyl ethanoate (= methyl acetate)",
        ],
        "rules_de": [
            "Zuerst den Alkoholteil benennen (Methyl, Ethyl...)",
            "Dann den Saeureteil mit -oat-Endung",
            "Beispiel: Methylethanoat (= Methylacetat)",
        ],
        "prefixes": {
            "1": "Methan-", "2": "Ethan-", "3": "Propan-", "4": "Butan-",
            "5": "Pentan-", "6": "Hexan-", "7": "Heptan-", "8": "Octan-",
            "9": "Nonan-", "10": "Decan-",
        },
    },
    "ether": {
        "suffix_en": "ether (substitutive: -oxy-)",
        "suffix_de": "ether (substitutiv: -oxy-)",
        "rules_en": [
            "IUPAC: name shorter chain as alkoxy substituent",
            "Longer chain is the parent alkane",
            "Example: methoxyethane (methyl group + ether + ethane)",
        ],
        "rules_de": [
            "IUPAC: kuerzere Kette als Alkoxysubstituent benennen",
            "Laengere Kette ist der Stamm-Alkan",
            "Beispiel: Methoxyethan",
        ],
        "prefixes": {
            "1": "Methoxy-", "2": "Ethoxy-", "3": "Propoxy-", "4": "Butoxy-",
        },
    },
    "amine": {
        "suffix_en": "-amine",
        "suffix_de": "-amin",
        "rules_en": [
            "Name the longest chain containing the NH2 group",
            "Number to give NH2 the lowest position",
            "For secondary/tertiary amines: N-methyl, N-ethyl prefixes",
        ],
        "rules_de": [
            "Laengste Kette benennen, die die NH2-Gruppe enthaelt",
            "Nummerierung so, dass NH2 die niedrigste Position erhaelt",
            "Fuer sekundaere/tertiaere Amine: N-Methyl-, N-Ethyl-Praefix",
        ],
        "prefixes": {
            "1": "Methan-", "2": "Ethan-", "3": "Propan-", "4": "Butan-",
            "5": "Pentan-", "6": "Hexan-", "7": "Heptan-", "8": "Octan-",
            "9": "Nonan-", "10": "Decan-",
        },
    },
    "amide": {
        "suffix_en": "-amide",
        "suffix_de": "-amid",
        "rules_en": [
            "Replace -oic acid with -amide",
            "The C(=O)NH2 carbon is always carbon 1",
        ],
        "rules_de": [
            "-saeure durch -amid ersetzen",
            "Das C(=O)NH2-Kohlenstoff ist immer Kohlenstoff 1",
        ],
        "prefixes": {
            "1": "Methan-", "2": "Ethan-", "3": "Propan-", "4": "Butan-",
        },
    },
    "nitrile": {
        "suffix_en": "-nitrile",
        "suffix_de": "-nitril",
        "rules_en": [
            "The CN carbon is part of the parent chain and is carbon 1",
            "Replace -e with -nitrile",
        ],
        "rules_de": [
            "Das CN-Kohlenstoff gehoert zur Hauptkette und ist Kohlenstoff 1",
            "-nitril an den Stammnamen anhaengen",
        ],
        "prefixes": {
            "1": "Methan-", "2": "Ethan-", "3": "Propan-", "4": "Butan-",
        },
    },
    "halide": {
        "suffix_en": "(prefix only: fluoro-/chloro-/bromo-/iodo-)",
        "suffix_de": "(nur Praefix: Fluor-/Chlor-/Brom-/Iod-)",
        "rules_en": [
            "Halogens are always named as prefixes, never suffixes",
            "Treated as substituents on the parent chain",
            "Use fluoro-, chloro-, bromo-, iodo-",
            "Number to give lowest locants",
        ],
        "rules_de": [
            "Halogene werden immer als Praefixe benannt, nie als Suffixe",
            "Als Substituenten an der Hauptkette behandelt",
            "Fluor-, Chlor-, Brom-, Iod- verwenden",
            "Nummerierung fuer niedrigste Lokanten",
        ],
        "prefixes": {
            "F": "Fluoro-/Fluor-", "Cl": "Chloro-/Chlor-",
            "Br": "Bromo-/Brom-", "I": "Iodo-/Iod-",
        },
    },
    "aromatic": {
        "suffix_en": "-benzene (or retained names)",
        "suffix_de": "-benzol (oder Trivialnamen)",
        "rules_en": [
            "Monosubstituted: substituent + benzene (e.g. methylbenzene)",
            "Disubstituted: use 1,2- / 1,3- / 1,4- (or ortho/meta/para)",
            "Many aromatics retain common names: toluene, phenol, aniline",
        ],
        "rules_de": [
            "Monosubstituiert: Substituent + Benzol (z.B. Methylbenzol)",
            "Disubstituiert: 1,2- / 1,3- / 1,4- (oder ortho/meta/para)",
            "Viele Aromaten behalten Trivialnamen: Toluol, Phenol, Anilin",
        ],
        "prefixes": {},
    },
}


# Priority order for IUPAC naming (highest to lowest)
FUNCTIONAL_GROUP_PRIORITY = [
    {"group_en": "Carboxylic acid", "group_de": "Carbonsaeure", "suffix_en": "-oic acid", "suffix_de": "-saeure"},
    {"group_en": "Ester", "group_de": "Ester", "suffix_en": "-oate", "suffix_de": "-oat"},
    {"group_en": "Amide", "group_de": "Amid", "suffix_en": "-amide", "suffix_de": "-amid"},
    {"group_en": "Nitrile", "group_de": "Nitril", "suffix_en": "-nitrile", "suffix_de": "-nitril"},
    {"group_en": "Aldehyde", "group_de": "Aldehyd", "suffix_en": "-al", "suffix_de": "-al"},
    {"group_en": "Ketone", "group_de": "Keton", "suffix_en": "-one", "suffix_de": "-on"},
    {"group_en": "Alcohol", "group_de": "Alkohol", "suffix_en": "-ol", "suffix_de": "-ol"},
    {"group_en": "Amine", "group_de": "Amin", "suffix_en": "-amine", "suffix_de": "-amin"},
    {"group_en": "Alkene", "group_de": "Alken", "suffix_en": "-ene", "suffix_de": "-en"},
    {"group_en": "Alkyne", "group_de": "Alkin", "suffix_en": "-yne", "suffix_de": "-in"},
    {"group_en": "Halide (prefix only)", "group_de": "Halogenid (nur Praefix)", "suffix_en": "fluoro-/chloro-/bromo-/iodo-", "suffix_de": "Fluor-/Chlor-/Brom-/Iod-"},
    {"group_en": "Alkane", "group_de": "Alkan", "suffix_en": "-ane", "suffix_de": "-an"},
]


def get_all_nomenclature_examples() -> list[dict]:
    """Return all nomenclature examples."""
    return NOMENCLATURE_EXAMPLES


def get_examples_by_category(category: str) -> list[dict]:
    """Return nomenclature examples for a specific category."""
    return [ex for ex in NOMENCLATURE_EXAMPLES if ex["category"] == category]


def get_nomenclature_rules() -> dict:
    """Return all nomenclature rules plus the priority table."""
    return {
        "rules": NOMENCLATURE_RULES,
        "priority_order": FUNCTIONAL_GROUP_PRIORITY,
    }


def get_nomenclature_quiz(
    category: str = "random",
    difficulty: Optional[str] = None,
    count: int = 5,
    mode: str = "name_from_structure",
) -> list[dict]:
    """
    Generate a nomenclature quiz.

    mode:
      - "name_from_structure": given SMILES, type the IUPAC name
      - "structure_from_name": given an IUPAC name, pick the correct SMILES from 4 options
    """
    pool = NOMENCLATURE_EXAMPLES[:]

    if category and category != "random":
        pool = [ex for ex in pool if ex["category"] == category]

    if difficulty:
        pool = [ex for ex in pool if ex["difficulty"] == difficulty]

    if not pool:
        return []

    count = min(count, len(pool))
    selected = random.sample(pool, count)
    questions = []

    for compound in selected:
        if mode == "structure_from_name":
            # Build 4 choices: 1 correct + 3 distractors
            distractors_pool = [
                ex for ex in NOMENCLATURE_EXAMPLES
                if ex["smiles"] != compound["smiles"]
            ]
            num_distractors = min(3, len(distractors_pool))
            distractors = random.sample(distractors_pool, num_distractors)

            options = [compound] + distractors
            random.shuffle(options)
            correct_index = next(
                i for i, o in enumerate(options)
                if o["smiles"] == compound["smiles"]
            )

            questions.append({
                "question_iupac_en": compound["iupac_en"],
                "question_iupac_de": compound["iupac_de"],
                "options": [
                    {"smiles": o["smiles"], "iupac_en": o["iupac_en"], "iupac_de": o["iupac_de"]}
                    for o in options
                ],
                "correct_index": correct_index,
                "category": compound["category"],
                "difficulty": compound["difficulty"],
                "common_en": compound.get("common_en", ""),
                "common_de": compound.get("common_de", ""),
                "mode": "structure_from_name",
            })
        else:
            # name_from_structure
            questions.append({
                "smiles": compound["smiles"],
                "answer_iupac_en": compound["iupac_en"],
                "answer_iupac_de": compound["iupac_de"],
                "common_en": compound.get("common_en", ""),
                "common_de": compound.get("common_de", ""),
                "category": compound["category"],
                "difficulty": compound["difficulty"],
                "mode": "name_from_structure",
            })

    return questions
