"""
Virtual Chemistry Lab - Reaction Engine & Chemical Database

A comprehensive simulation backend for a virtual chemistry laboratory.
Contains ~50 common lab chemicals with real properties, a reaction engine
that handles acid-base, precipitation, redox, gas-forming, and decomposition
reactions, plus utility functions for dilution and molarity calculations.
"""

from __future__ import annotations

import math
from typing import Optional

# ---------------------------------------------------------------------------
# CHEMICALS DATABASE
# ---------------------------------------------------------------------------

CHEMICALS: dict[str, dict] = {
    # ===== ACIDS =====
    "hcl": {
        "id": "hcl",
        "name": "Hydrochloric Acid",
        "name_de": "Salzsaeure",
        "formula": "HCl",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 36.46,
        "density": 1.19,
        "default_concentration": 1.0,
        "pka": -6.3,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A strong mineral acid commonly used in titrations and metal cleaning.",
        "description_de": "Eine starke Mineralsaeure, die haeufig bei Titrationen und Metallreinigung verwendet wird.",
    },
    "h2so4": {
        "id": "h2so4",
        "name": "Sulfuric Acid",
        "name_de": "Schwefelsaeure",
        "formula": "H2SO4",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 98.08,
        "density": 1.84,
        "default_concentration": 1.0,
        "pka": -3.0,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "oxidizer"],
        "description_en": "A strong diprotic acid used widely in industry and laboratories.",
        "description_de": "Eine starke zweiprotonige Saeure, die in Industrie und Labor weit verbreitet ist.",
    },
    "hno3": {
        "id": "hno3",
        "name": "Nitric Acid",
        "name_de": "Salpetersaeure",
        "formula": "HNO3",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 63.01,
        "density": 1.51,
        "default_concentration": 1.0,
        "pka": -1.4,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "oxidizer", "toxic"],
        "description_en": "A strong oxidizing acid used in metallurgy, organic synthesis, and explosives manufacture.",
        "description_de": "Eine stark oxidierende Saeure, die in der Metallurgie, organischen Synthese und Sprengstoffherstellung eingesetzt wird.",
    },
    "ch3cooh": {
        "id": "ch3cooh",
        "name": "Acetic Acid",
        "name_de": "Essigsaeure",
        "formula": "CH3COOH",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 60.05,
        "density": 1.05,
        "default_concentration": 1.0,
        "pka": 4.76,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "flammable"],
        "description_en": "A weak organic acid, the main component of vinegar.",
        "description_de": "Eine schwache organische Saeure, Hauptbestandteil von Essig.",
    },
    "h3po4": {
        "id": "h3po4",
        "name": "Phosphoric Acid",
        "name_de": "Phosphorsaeure",
        "formula": "H3PO4",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 98.00,
        "density": 1.89,
        "default_concentration": 1.0,
        "pka": 2.15,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive"],
        "description_en": "A triprotic acid used in fertilizers, food acidulant (E338), and rust treatment.",
        "description_de": "Eine dreiprotonige Saeure, die in Duengemitteln, als Lebensmittelsaeuerungsmittel (E338) und zur Rostbehandlung eingesetzt wird.",
    },
    "hbr": {
        "id": "hbr",
        "name": "Hydrobromic Acid",
        "name_de": "Bromwasserstoffsaeure",
        "formula": "HBr",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 80.91,
        "density": 1.49,
        "default_concentration": 1.0,
        "pka": -9.0,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A strong acid used in organic synthesis and as a catalyst.",
        "description_de": "Eine starke Saeure, die in der organischen Synthese und als Katalysator verwendet wird.",
    },
    "citric_acid": {
        "id": "citric_acid",
        "name": "Citric Acid",
        "name_de": "Zitronensaeure",
        "formula": "C6H8O7",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "acid",
        "molar_mass": 192.12,
        "density": 1.67,
        "default_concentration": 0.5,
        "pka": 3.13,
        "pkb": None,
        "solubility_g_per_100ml": 73.0,
        "hazard": ["irritant"],
        "description_en": "A weak triprotic organic acid found in citrus fruits, widely used as a food additive.",
        "description_de": "Eine schwache dreiprotonige organische Saeure aus Zitrusfruechten, weit verbreitet als Lebensmittelzusatzstoff.",
    },
    # ===== BASES =====
    "naoh": {
        "id": "naoh",
        "name": "Sodium Hydroxide",
        "name_de": "Natriumhydroxid",
        "formula": "NaOH",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 40.00,
        "density": 2.13,
        "default_concentration": 1.0,
        "pka": None,
        "pkb": -0.56,
        "solubility_g_per_100ml": 111.0,
        "hazard": ["corrosive"],
        "description_en": "A strong base used in soap making, drain cleaners, and chemical synthesis.",
        "description_de": "Eine starke Base, die bei der Seifenherstellung, in Abflussreinigern und der chemischen Synthese verwendet wird.",
    },
    "koh": {
        "id": "koh",
        "name": "Potassium Hydroxide",
        "name_de": "Kaliumhydroxid",
        "formula": "KOH",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 56.11,
        "density": 2.12,
        "default_concentration": 1.0,
        "pka": None,
        "pkb": -0.7,
        "solubility_g_per_100ml": 121.0,
        "hazard": ["corrosive"],
        "description_en": "A strong base used in biodiesel production, soft soap manufacturing, and electrolytes.",
        "description_de": "Eine starke Base, die in der Biodieselherstellung, Schmierseifenproduktion und als Elektrolyt verwendet wird.",
    },
    "nh3": {
        "id": "nh3",
        "name": "Ammonia (aqueous)",
        "name_de": "Ammoniak (waessrig)",
        "formula": "NH3",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "base",
        "molar_mass": 17.03,
        "density": 0.90,
        "default_concentration": 1.0,
        "pka": None,
        "pkb": 4.75,
        "solubility_g_per_100ml": 31.0,
        "hazard": ["corrosive", "toxic", "irritant"],
        "description_en": "A weak base with a pungent smell, used in fertilizers and cleaning products.",
        "description_de": "Eine schwache Base mit stechendem Geruch, verwendet in Duengemitteln und Reinigungsprodukten.",
    },
    "ca_oh_2": {
        "id": "ca_oh_2",
        "name": "Calcium Hydroxide",
        "name_de": "Calciumhydroxid",
        "formula": "Ca(OH)2",
        "state": "aqueous",
        "color": "#f5f5f0",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 74.09,
        "density": 2.21,
        "default_concentration": 0.02,
        "pka": None,
        "pkb": -2.37,
        "solubility_g_per_100ml": 0.17,
        "hazard": ["irritant", "corrosive"],
        "description_en": "Slaked lime, a strong but sparingly soluble base used in construction and water treatment.",
        "description_de": "Loeschkite, eine starke aber schwer loesliche Base, die im Bauwesen und der Wasseraufbereitung verwendet wird.",
    },
    "na2co3": {
        "id": "na2co3",
        "name": "Sodium Carbonate",
        "name_de": "Natriumcarbonat",
        "formula": "Na2CO3",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 105.99,
        "density": 2.54,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": 3.67,
        "solubility_g_per_100ml": 21.5,
        "hazard": ["irritant"],
        "description_en": "Soda ash or washing soda, a mild base used in cleaning, glass making, and water softening.",
        "description_de": "Soda, eine milde Base, die bei der Reinigung, Glasherstellung und Wasserenthaertung eingesetzt wird.",
    },
    "nahco3": {
        "id": "nahco3",
        "name": "Sodium Bicarbonate",
        "name_de": "Natriumhydrogencarbonat",
        "formula": "NaHCO3",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 84.01,
        "density": 2.20,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": 7.65,
        "solubility_g_per_100ml": 9.6,
        "hazard": [],
        "description_en": "Baking soda, a mild base used in cooking, antacids, and as a cleaning agent.",
        "description_de": "Natron, eine milde Base, die beim Backen, als Antazidum und Reinigungsmittel verwendet wird.",
    },
    # ===== SALTS =====
    "nacl": {
        "id": "nacl",
        "name": "Sodium Chloride",
        "name_de": "Natriumchlorid",
        "formula": "NaCl",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 58.44,
        "density": 2.17,
        "default_concentration": 1.0,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 36.0,
        "hazard": [],
        "description_en": "Common table salt, essential for life and widely used in food and industry.",
        "description_de": "Kochsalz, lebenswichtig und weit verbreitet in Lebensmitteln und Industrie.",
    },
    "cuso4": {
        "id": "cuso4",
        "name": "Copper(II) Sulfate",
        "name_de": "Kupfer(II)-sulfat",
        "formula": "CuSO4",
        "state": "solid",
        "color": "#0066cc",
        "color_solid": "#3399ff",
        "category": "salt",
        "molar_mass": 159.61,
        "density": 3.60,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 31.6,
        "hazard": ["irritant", "toxic"],
        "description_en": "A bright blue salt used in electroplating, fungicides, and as a chemistry reagent.",
        "description_de": "Ein leuchtend blaues Salz, das in der Galvanotechnik, als Fungizid und Chemikalie verwendet wird.",
    },
    "agno3": {
        "id": "agno3",
        "name": "Silver Nitrate",
        "name_de": "Silbernitrat",
        "formula": "AgNO3",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#e0e0e0",
        "category": "salt",
        "molar_mass": 169.87,
        "density": 4.35,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 256.0,
        "hazard": ["corrosive", "oxidizer", "toxic"],
        "description_en": "A versatile silver salt used in photography, silver staining, and analytical chemistry.",
        "description_de": "Ein vielseitiges Silbersalz, das in Fotografie, Silberfaerbung und Analytik verwendet wird.",
    },
    "bacl2": {
        "id": "bacl2",
        "name": "Barium Chloride",
        "name_de": "Bariumchlorid",
        "formula": "BaCl2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 208.23,
        "density": 3.86,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 37.5,
        "hazard": ["toxic"],
        "description_en": "A soluble barium salt used as a reagent for sulfate detection.",
        "description_de": "Ein loesliches Bariumsalz, das als Reagenz zum Sulfatnachweis dient.",
    },
    "fecl3": {
        "id": "fecl3",
        "name": "Iron(III) Chloride",
        "name_de": "Eisen(III)-chlorid",
        "formula": "FeCl3",
        "state": "solid",
        "color": "#cc6600",
        "color_solid": "#663300",
        "category": "salt",
        "molar_mass": 162.20,
        "density": 2.90,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 92.0,
        "hazard": ["corrosive", "irritant"],
        "description_en": "A yellow-brown salt used in water treatment, PCB etching, and as a Lewis acid catalyst.",
        "description_de": "Ein gelbbraunes Salz, das in der Wasseraufbereitung, Leiterplatzenentaetzung und als Lewis-Saeure-Katalysator eingesetzt wird.",
    },
    "kmno4": {
        "id": "kmno4",
        "name": "Potassium Permanganate",
        "name_de": "Kaliumpermanganat",
        "formula": "KMnO4",
        "state": "solid",
        "color": "#6600aa",
        "color_solid": "#330066",
        "category": "oxidizer",
        "molar_mass": 158.03,
        "density": 2.70,
        "default_concentration": 0.02,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 7.6,
        "hazard": ["oxidizer", "irritant", "toxic"],
        "description_en": "A powerful oxidizer producing deep purple solutions, used in titrations and water treatment.",
        "description_de": "Ein starkes Oxidationsmittel mit tiefvioletter Loesung, das bei Titrationen und Wasseraufbereitung eingesetzt wird.",
    },
    "na2s": {
        "id": "na2s",
        "name": "Sodium Sulfide",
        "name_de": "Natriumsulfid",
        "formula": "Na2S",
        "state": "solid",
        "color": "#ffffcc",
        "color_solid": "#ffffaa",
        "category": "salt",
        "molar_mass": 78.04,
        "density": 1.86,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": 1.1,
        "solubility_g_per_100ml": 18.6,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A soluble sulfide salt producing alkaline solutions with a rotten-egg smell.",
        "description_de": "Ein loesliches Sulfidsalz, das alkalische Loesungen mit Geruch nach faulen Eiern bildet.",
    },
    "pb_no3_2": {
        "id": "pb_no3_2",
        "name": "Lead(II) Nitrate",
        "name_de": "Blei(II)-nitrat",
        "formula": "Pb(NO3)2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 331.21,
        "density": 4.53,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 56.5,
        "hazard": ["toxic", "oxidizer"],
        "description_en": "A soluble lead salt used in pigment synthesis and as a lead ion source for precipitation tests.",
        "description_de": "Ein loesliches Bleisalz, das in der Pigmentsynthese und als Bleiionenquelle fuer Faellungstests verwendet wird.",
    },
    "k2cro4": {
        "id": "k2cro4",
        "name": "Potassium Chromate",
        "name_de": "Kaliumchromat",
        "formula": "K2CrO4",
        "state": "solid",
        "color": "#ffcc00",
        "color_solid": "#ffaa00",
        "category": "salt",
        "molar_mass": 194.19,
        "density": 2.73,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 65.0,
        "hazard": ["toxic", "oxidizer", "irritant"],
        "description_en": "A bright yellow salt used as an indicator in argentometry (Mohr's method).",
        "description_de": "Ein leuchtend gelbes Salz, das als Indikator in der Argentometrie (Mohr-Methode) verwendet wird.",
    },
    "ki": {
        "id": "ki",
        "name": "Potassium Iodide",
        "name_de": "Kaliumiodid",
        "formula": "KI",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 166.00,
        "density": 3.12,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 148.0,
        "hazard": ["irritant"],
        "description_en": "A soluble iodide salt used in iodometry, photography, and thyroid medication.",
        "description_de": "Ein loesliches Iodidsalz, das in der Iodometrie, Fotografie und als Schilddruesenmedikament verwendet wird.",
    },
    "nabr": {
        "id": "nabr",
        "name": "Sodium Bromide",
        "name_de": "Natriumbromid",
        "formula": "NaBr",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 102.89,
        "density": 3.21,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 94.6,
        "hazard": [],
        "description_en": "A soluble bromide salt formerly used as a sedative and in photography.",
        "description_de": "Ein loesliches Bromidsalz, das frueher als Beruhigungsmittel und in der Fotografie verwendet wurde.",
    },
    "caco3": {
        "id": "caco3",
        "name": "Calcium Carbonate",
        "name_de": "Calciumcarbonat",
        "formula": "CaCO3",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 100.09,
        "density": 2.71,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0013,
        "hazard": [],
        "description_en": "Limestone/chalk, an insoluble carbonate that fizzes with acids producing CO2.",
        "description_de": "Kalkstein/Kreide, ein unloesliches Carbonat, das mit Saeuren unter CO2-Entwicklung aufbraust.",
    },
    "znso4": {
        "id": "znso4",
        "name": "Zinc Sulfate",
        "name_de": "Zinksulfat",
        "formula": "ZnSO4",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 161.47,
        "density": 3.54,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 57.7,
        "hazard": ["irritant", "toxic"],
        "description_en": "A colorless zinc salt used as a dietary supplement and in galvanizing.",
        "description_de": "Ein farbloses Zinksalz, das als Nahrungsergaenzungsmittel und in der Galvanik verwendet wird.",
    },
    # ===== METALS =====
    "na_metal": {
        "id": "na_metal",
        "name": "Sodium (metal)",
        "name_de": "Natrium (Metall)",
        "formula": "Na",
        "state": "solid",
        "color": "#c0c0c0",
        "color_solid": "#c0c0c0",
        "category": "metal",
        "molar_mass": 22.99,
        "density": 0.97,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable", "corrosive"],
        "description_en": "A highly reactive alkali metal that reacts vigorously with water.",
        "description_de": "Ein hochreaktives Alkalimetall, das heftig mit Wasser reagiert.",
    },
    "mg_metal": {
        "id": "mg_metal",
        "name": "Magnesium (metal)",
        "name_de": "Magnesium (Metall)",
        "formula": "Mg",
        "state": "solid",
        "color": "#d0d0d0",
        "color_solid": "#d0d0d0",
        "category": "metal",
        "molar_mass": 24.31,
        "density": 1.74,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable"],
        "description_en": "A light, reactive metal that burns with an intense white flame.",
        "description_de": "Ein leichtes, reaktives Metall, das mit intensiv weisser Flamme brennt.",
    },
    "zn_metal": {
        "id": "zn_metal",
        "name": "Zinc (metal)",
        "name_de": "Zink (Metall)",
        "formula": "Zn",
        "state": "solid",
        "color": "#b0b0b0",
        "color_solid": "#b0b0b0",
        "category": "metal",
        "molar_mass": 65.38,
        "density": 7.13,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable"],
        "description_en": "A bluish-white metal used in galvanizing steel and in batteries.",
        "description_de": "Ein blaeulich-weisses Metall, das zum Verzinken von Stahl und in Batterien verwendet wird.",
    },
    "fe_metal": {
        "id": "fe_metal",
        "name": "Iron (metal)",
        "name_de": "Eisen (Metall)",
        "formula": "Fe",
        "state": "solid",
        "color": "#808080",
        "color_solid": "#808080",
        "category": "metal",
        "molar_mass": 55.85,
        "density": 7.87,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "The most widely used metal, essential for steel production.",
        "description_de": "Das am weitesten verbreitete Metall, unverzichtbar fuer die Stahlproduktion.",
    },
    "cu_metal": {
        "id": "cu_metal",
        "name": "Copper (metal)",
        "name_de": "Kupfer (Metall)",
        "formula": "Cu",
        "state": "solid",
        "color": "#b87333",
        "color_solid": "#b87333",
        "category": "metal",
        "molar_mass": 63.55,
        "density": 8.96,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "A reddish metal with excellent electrical conductivity.",
        "description_de": "Ein roetliches Metall mit hervorragender elektrischer Leitfaehigkeit.",
    },
    "al_metal": {
        "id": "al_metal",
        "name": "Aluminum (metal)",
        "name_de": "Aluminium (Metall)",
        "formula": "Al",
        "state": "solid",
        "color": "#c8c8c8",
        "color_solid": "#c8c8c8",
        "category": "metal",
        "molar_mass": 26.98,
        "density": 2.70,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable"],
        "description_en": "A lightweight, corrosion-resistant metal used in aerospace and packaging.",
        "description_de": "Ein leichtes, korrosionsbestaendiges Metall, das in der Luft- und Raumfahrt und Verpackung verwendet wird.",
    },
    # ===== INDICATORS =====
    "phenolphthalein": {
        "id": "phenolphthalein",
        "name": "Phenolphthalein",
        "name_de": "Phenolphthalein",
        "formula": "C20H14O4",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "indicator",
        "molar_mass": 318.32,
        "density": 1.30,
        "default_concentration": 0.01,
        "pka": 9.4,
        "pkb": None,
        "solubility_g_per_100ml": 0.04,
        "hazard": ["irritant"],
        "description_en": "An acid-base indicator that is colorless in acid and pink/magenta in base (pH 8.2-10).",
        "description_de": "Ein Saeure-Base-Indikator, der in Saeure farblos und in Base pink/magenta ist (pH 8,2-10).",
    },
    "methyl_orange": {
        "id": "methyl_orange",
        "name": "Methyl Orange",
        "name_de": "Methylorange",
        "formula": "C14H14N3NaO3S",
        "state": "aqueous",
        "color": "#ff8800",
        "color_solid": "#ff6600",
        "category": "indicator",
        "molar_mass": 327.33,
        "density": 1.28,
        "default_concentration": 0.001,
        "pka": 3.47,
        "pkb": None,
        "solubility_g_per_100ml": 0.5,
        "hazard": ["irritant"],
        "description_en": "An acid-base indicator that is red below pH 3.1 and yellow above pH 4.4.",
        "description_de": "Ein Saeure-Base-Indikator, der unter pH 3,1 rot und ueber pH 4,4 gelb ist.",
    },
    "litmus": {
        "id": "litmus",
        "name": "Litmus",
        "name_de": "Lackmus",
        "formula": "C9H10NO4",
        "state": "aqueous",
        "color": "#9966cc",
        "color_solid": None,
        "category": "indicator",
        "molar_mass": 3300.0,
        "density": 1.0,
        "default_concentration": 0.005,
        "pka": 6.5,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "A natural pH indicator extracted from lichens, red in acid and blue in base.",
        "description_de": "Ein natuerlicher pH-Indikator aus Flechten, rot in Saeure und blau in Base.",
    },
    "universal_indicator": {
        "id": "universal_indicator",
        "name": "Universal Indicator",
        "name_de": "Universalindikator",
        "formula": "mixture",
        "state": "aqueous",
        "color": "#00aa00",
        "color_solid": None,
        "category": "indicator",
        "molar_mass": 0.0,
        "density": 1.0,
        "default_concentration": 0.01,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable", "irritant"],
        "description_en": "A mixture of indicators giving a continuous color range from red (pH 1) to violet (pH 14).",
        "description_de": "Eine Indikatormischung mit kontinuierlichem Farbverlauf von Rot (pH 1) bis Violett (pH 14).",
    },
    # ===== SOLVENTS =====
    "water": {
        "id": "water",
        "name": "Water",
        "name_de": "Wasser",
        "formula": "H2O",
        "state": "liquid",
        "color": "#e6f2ff",
        "color_solid": None,
        "category": "solvent",
        "molar_mass": 18.02,
        "density": 1.00,
        "default_concentration": None,
        "pka": 15.7,
        "pkb": 15.7,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "The universal solvent, essential for all known life.",
        "description_de": "Das universelle Loesungsmittel, unverzichtbar fuer alles bekannte Leben.",
    },
    "ethanol": {
        "id": "ethanol",
        "name": "Ethanol",
        "name_de": "Ethanol",
        "formula": "C2H5OH",
        "state": "liquid",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "solvent",
        "molar_mass": 46.07,
        "density": 0.789,
        "default_concentration": None,
        "pka": 15.9,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable"],
        "description_en": "A common organic solvent and the active ingredient in alcoholic beverages.",
        "description_de": "Ein gaengiges organisches Loesungsmittel und der Wirkstoff in alkoholischen Getraenken.",
    },
    # ===== OTHER =====
    "h2o2": {
        "id": "h2o2",
        "name": "Hydrogen Peroxide",
        "name_de": "Wasserstoffperoxid",
        "formula": "H2O2",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "oxidizer",
        "molar_mass": 34.01,
        "density": 1.45,
        "default_concentration": 0.88,
        "pka": 11.6,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["oxidizer", "corrosive", "irritant"],
        "description_en": "A strong oxidizer that decomposes into water and oxygen; used as bleach and disinfectant.",
        "description_de": "Ein starkes Oxidationsmittel, das in Wasser und Sauerstoff zerfaellt; als Bleichmittel und Desinfektionsmittel verwendet.",
    },
    "glucose": {
        "id": "glucose",
        "name": "Glucose",
        "name_de": "Glucose",
        "formula": "C6H12O6",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "organic",
        "molar_mass": 180.16,
        "density": 1.54,
        "default_concentration": 0.5,
        "pka": 12.28,
        "pkb": None,
        "solubility_g_per_100ml": 91.0,
        "hazard": [],
        "description_en": "A simple sugar and the primary energy source for cellular metabolism.",
        "description_de": "Ein Einfachzucker und die primaere Energiequelle fuer den Zellstoffwechsel.",
    },
    "starch": {
        "id": "starch",
        "name": "Starch",
        "name_de": "Staerke",
        "formula": "(C6H10O5)n",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "organic",
        "molar_mass": 162.14,
        "density": 1.50,
        "default_concentration": 0.01,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": [],
        "description_en": "A polysaccharide used as indicator for iodine (turns dark blue) and as a food thickener.",
        "description_de": "Ein Polysaccharid, das als Iod-Indikator (faerbt sich dunkelblau) und Lebensmittel-Verdickungsmittel dient.",
    },
    "mno2": {
        "id": "mno2",
        "name": "Manganese Dioxide",
        "name_de": "Mangandioxid",
        "formula": "MnO2",
        "state": "solid",
        "color": "#333333",
        "color_solid": "#333333",
        "category": "oxidizer",
        "molar_mass": 86.94,
        "density": 5.03,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": ["irritant", "oxidizer"],
        "description_en": "A black solid used as a catalyst for H2O2 decomposition and in dry cell batteries.",
        "description_de": "Ein schwarzer Feststoff, der als Katalysator fuer die H2O2-Zersetzung und in Trockenbatterien verwendet wird.",
    },
    "kcl": {
        "id": "kcl",
        "name": "Potassium Chloride",
        "name_de": "Kaliumchlorid",
        "formula": "KCl",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 74.55,
        "density": 1.98,
        "default_concentration": 1.0,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 34.0,
        "hazard": [],
        "description_en": "A soluble potassium salt used as a fertilizer and salt substitute.",
        "description_de": "Ein loesliches Kaliumsalz, das als Duengemittel und Salzersatz verwendet wird.",
    },
    "feso4": {
        "id": "feso4",
        "name": "Iron(II) Sulfate",
        "name_de": "Eisen(II)-sulfat",
        "formula": "FeSO4",
        "state": "solid",
        "color": "#88aa88",
        "color_solid": "#77cc77",
        "category": "salt",
        "molar_mass": 151.91,
        "density": 3.65,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 29.5,
        "hazard": ["irritant"],
        "description_en": "A green salt used as a reducing agent, in iron supplements, and water treatment.",
        "description_de": "Ein gruenes Salz, das als Reduktionsmittel, in Eisenpraeparaten und der Wasseraufbereitung eingesetzt wird.",
    },
    "cucl2": {
        "id": "cucl2",
        "name": "Copper(II) Chloride",
        "name_de": "Kupfer(II)-chlorid",
        "formula": "CuCl2",
        "state": "solid",
        "color": "#009966",
        "color_solid": "#336633",
        "category": "salt",
        "molar_mass": 134.45,
        "density": 3.39,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 75.7,
        "hazard": ["irritant", "toxic"],
        "description_en": "A green-blue salt used in electroplating and as a catalyst.",
        "description_de": "Ein gruenblaues Salz, das in der Galvanik und als Katalysator verwendet wird.",
    },
    "nh4cl": {
        "id": "nh4cl",
        "name": "Ammonium Chloride",
        "name_de": "Ammoniumchlorid",
        "formula": "NH4Cl",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 53.49,
        "density": 1.53,
        "default_concentration": 1.0,
        "pka": 9.25,
        "pkb": None,
        "solubility_g_per_100ml": 37.2,
        "hazard": ["irritant"],
        "description_en": "A slightly acidic ammonium salt used in soldering flux and expectorants.",
        "description_de": "Ein leicht saures Ammoniumsalz, das in Loetflussmitteln und Hustenmitteln verwendet wird.",
    },
    "na2so4": {
        "id": "na2so4",
        "name": "Sodium Sulfate",
        "name_de": "Natriumsulfat",
        "formula": "Na2SO4",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 142.04,
        "density": 2.66,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 19.5,
        "hazard": [],
        "description_en": "Glauber's salt, used as a drying agent in organic chemistry and in detergents.",
        "description_de": "Glaubersalz, das als Trockenmittel in der organischen Chemie und in Waschmitteln verwendet wird.",
    },
    # ===== ADDITIONAL SALTS =====
    "cocl2": {
        "id": "cocl2",
        "name": "Cobalt(II) Chloride",
        "name_de": "Cobalt(II)-chlorid",
        "formula": "CoCl2",
        "state": "solid",
        "color": "#cc3366",
        "color_solid": "#3366cc",
        "category": "salt",
        "molar_mass": 129.84,
        "density": 3.36,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 52.9,
        "hazard": ["toxic", "irritant"],
        "description_en": "A pink salt in hydrated form and blue when anhydrous; used as a humidity indicator and in invisible inks.",
        "description_de": "Ein rosafarbenes Salz in hydratisierter Form und blau im wasserfreien Zustand; verwendet als Feuchtigkeitsindikator und in Geheimtinten.",
    },
    "nicl2": {
        "id": "nicl2",
        "name": "Nickel(II) Chloride",
        "name_de": "Nickel(II)-chlorid",
        "formula": "NiCl2",
        "state": "solid",
        "color": "#44aa44",
        "color_solid": "#ccaa00",
        "category": "salt",
        "molar_mass": 129.60,
        "density": 3.55,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 67.5,
        "hazard": ["toxic", "irritant"],
        "description_en": "A green salt in solution used in electroplating and as a catalyst precursor.",
        "description_de": "Ein in Loesung gruenes Salz, das in der Galvanik und als Katalysatorvorstufe verwendet wird.",
    },
    "crcl3": {
        "id": "crcl3",
        "name": "Chromium(III) Chloride",
        "name_de": "Chrom(III)-chlorid",
        "formula": "CrCl3",
        "state": "solid",
        "color": "#006633",
        "color_solid": "#663399",
        "category": "salt",
        "molar_mass": 158.36,
        "density": 2.87,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 58.5,
        "hazard": ["irritant"],
        "description_en": "A dark green salt used in chrome plating, tanning leather, and as a mordant in dyeing.",
        "description_de": "Ein dunkelgruenes Salz, das in der Verchromung, Ledergerbung und als Beizmittel in der Faerberei eingesetzt wird.",
    },
    "mnso4": {
        "id": "mnso4",
        "name": "Manganese(II) Sulfate",
        "name_de": "Mangan(II)-sulfat",
        "formula": "MnSO4",
        "state": "solid",
        "color": "#ffcccc",
        "color_solid": "#ffcccc",
        "category": "salt",
        "molar_mass": 151.00,
        "density": 3.25,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 52.0,
        "hazard": ["irritant"],
        "description_en": "A pale pink salt used as a micronutrient in fertilizers and in chemical synthesis.",
        "description_de": "Ein blassrosa Salz, das als Spurenelement in Duengemitteln und in der chemischen Synthese verwendet wird.",
    },
    "sncl2": {
        "id": "sncl2",
        "name": "Tin(II) Chloride",
        "name_de": "Zinn(II)-chlorid",
        "formula": "SnCl2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 189.62,
        "density": 3.95,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 83.9,
        "hazard": ["corrosive", "irritant"],
        "description_en": "A strong reducing agent used in tin plating, as a mordant in dyeing, and in analytical chemistry.",
        "description_de": "Ein starkes Reduktionsmittel, das in der Verzinnung, als Beizmittel in der Faerberei und in der Analytik verwendet wird.",
    },
    "bi_no3_3": {
        "id": "bi_no3_3",
        "name": "Bismuth(III) Nitrate",
        "name_de": "Bismut(III)-nitrat",
        "formula": "Bi(NO3)3",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 395.01,
        "density": 2.83,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 30.0,
        "hazard": ["corrosive", "oxidizer"],
        "description_en": "A colorless bismuth salt used in medicine (Pepto-Bismol precursor) and analytical chemistry.",
        "description_de": "Ein farbloses Bismutsalz, das in der Medizin (Pepto-Bismol-Vorstufe) und Analytik verwendet wird.",
    },
    "fecl2": {
        "id": "fecl2",
        "name": "Iron(II) Chloride",
        "name_de": "Eisen(II)-chlorid",
        "formula": "FeCl2",
        "state": "solid",
        "color": "#88cc88",
        "color_solid": "#cccc99",
        "category": "salt",
        "molar_mass": 126.75,
        "density": 3.16,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 64.4,
        "hazard": ["irritant"],
        "description_en": "A pale green salt used as a reducing agent, in water treatment, and in metallurgy.",
        "description_de": "Ein blassgruenes Salz, das als Reduktionsmittel, in der Wasseraufbereitung und Metallurgie eingesetzt wird.",
    },
    # ===== ADDITIONAL ORGANICS =====
    "acetone": {
        "id": "acetone",
        "name": "Acetone",
        "name_de": "Aceton",
        "formula": "CH3COCH3",
        "state": "liquid",
        "color": "#f8f8f0",
        "color_solid": None,
        "category": "solvent",
        "molar_mass": 58.08,
        "density": 0.784,
        "default_concentration": None,
        "pka": 19.3,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable", "irritant"],
        "description_en": "A common organic solvent and the simplest ketone, widely used in cleaning and as a nail polish remover.",
        "description_de": "Ein gaengiges organisches Loesungsmittel und das einfachste Keton, weit verbreitet als Reinigungs- und Nagellackentfernungsmittel.",
    },
    "methanol": {
        "id": "methanol",
        "name": "Methanol",
        "name_de": "Methanol",
        "formula": "CH3OH",
        "state": "liquid",
        "color": "#f8f8f0",
        "color_solid": None,
        "category": "solvent",
        "molar_mass": 32.04,
        "density": 0.792,
        "default_concentration": None,
        "pka": 15.5,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable", "toxic"],
        "description_en": "The simplest alcohol, highly toxic if ingested; used as a solvent, fuel, and chemical feedstock.",
        "description_de": "Der einfachste Alkohol, bei Einnahme hochgiftig; verwendet als Loesungsmittel, Brennstoff und chemischer Rohstoff.",
    },
    "toluene": {
        "id": "toluene",
        "name": "Toluene",
        "name_de": "Toluol",
        "formula": "C7H8",
        "state": "liquid",
        "color": "#f8f8e0",
        "color_solid": None,
        "category": "solvent",
        "molar_mass": 92.14,
        "density": 0.867,
        "default_concentration": None,
        "pka": 41.0,
        "pkb": None,
        "solubility_g_per_100ml": 0.052,
        "hazard": ["flammable", "toxic", "irritant"],
        "description_en": "An aromatic hydrocarbon solvent used in paints, adhesives, and as a chemical feedstock.",
        "description_de": "Ein aromatisches Kohlenwasserstoff-Loesungsmittel, das in Farben, Klebstoffen und als chemischer Rohstoff verwendet wird.",
    },
    "chloroform": {
        "id": "chloroform",
        "name": "Chloroform",
        "name_de": "Chloroform",
        "formula": "CHCl3",
        "state": "liquid",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "solvent",
        "molar_mass": 119.38,
        "density": 1.489,
        "default_concentration": None,
        "pka": 24.0,
        "pkb": None,
        "solubility_g_per_100ml": 0.809,
        "hazard": ["toxic", "irritant"],
        "description_en": "A dense chlorinated solvent formerly used as an anesthetic; now used in organic synthesis and extraction.",
        "description_de": "Ein dichtes chloriertes Loesungsmittel, frueher als Anaesthetikum verwendet; heute in der organischen Synthese und Extraktion eingesetzt.",
    },
    "glycerol": {
        "id": "glycerol",
        "name": "Glycerol",
        "name_de": "Glycerin",
        "formula": "C3H8O3",
        "state": "liquid",
        "color": "#f8f8f8",
        "color_solid": None,
        "category": "organic",
        "molar_mass": 92.09,
        "density": 1.261,
        "default_concentration": None,
        "pka": 14.15,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "A viscous, sweet-tasting polyol used in pharmaceuticals, cosmetics, and as a food additive.",
        "description_de": "Ein zaehfluessiger, suess schmeckender Polyalkohol, der in Pharmazeutika, Kosmetik und als Lebensmittelzusatzstoff verwendet wird.",
    },
    # ===== ADDITIONAL OXIDIZERS / REDUCERS =====
    "kclo3": {
        "id": "kclo3",
        "name": "Potassium Chlorate",
        "name_de": "Kaliumchlorat",
        "formula": "KClO3",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "oxidizer",
        "molar_mass": 122.55,
        "density": 2.32,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 7.3,
        "hazard": ["oxidizer", "toxic", "irritant"],
        "description_en": "A powerful oxidizer used in matches, fireworks, and as a herbicide; decomposes when heated to release O2.",
        "description_de": "Ein starkes Oxidationsmittel, das in Zuendhoelzern, Feuerwerk und als Herbizid verwendet wird; setzt beim Erhitzen O2 frei.",
    },
    "naclo": {
        "id": "naclo",
        "name": "Sodium Hypochlorite",
        "name_de": "Natriumhypochlorit",
        "formula": "NaClO",
        "state": "aqueous",
        "color": "#ffffcc",
        "color_solid": None,
        "category": "oxidizer",
        "molar_mass": 74.44,
        "density": 1.11,
        "default_concentration": 0.8,
        "pka": 7.53,
        "pkb": None,
        "solubility_g_per_100ml": 29.3,
        "hazard": ["corrosive", "oxidizer", "irritant"],
        "description_en": "The active ingredient in household bleach; a strong oxidizer and disinfectant.",
        "description_de": "Der Wirkstoff in Haushaltsbleiche; ein starkes Oxidationsmittel und Desinfektionsmittel.",
    },
    "na2so3": {
        "id": "na2so3",
        "name": "Sodium Sulfite",
        "name_de": "Natriumsulfit",
        "formula": "Na2SO3",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 126.04,
        "density": 2.63,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": 6.62,
        "solubility_g_per_100ml": 27.0,
        "hazard": ["irritant"],
        "description_en": "A reducing agent and preservative (E221), used in photography and water treatment.",
        "description_de": "Ein Reduktionsmittel und Konservierungsstoff (E221), verwendet in der Fotografie und Wasseraufbereitung.",
    },
    "oxalic_acid": {
        "id": "oxalic_acid",
        "name": "Oxalic Acid",
        "name_de": "Oxalsaeure",
        "formula": "C2H2O4",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "acid",
        "molar_mass": 90.03,
        "density": 1.90,
        "default_concentration": 0.5,
        "pka": 1.25,
        "pkb": None,
        "solubility_g_per_100ml": 14.3,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A diprotic organic acid found in many plants; used as a rust remover and bleaching agent.",
        "description_de": "Eine zweiprotonige organische Saeure, die in vielen Pflanzen vorkommt; als Rostentferner und Bleichmittel eingesetzt.",
    },
    # ===== ADDITIONAL COLORFUL SALTS =====
    "mncl2": {
        "id": "mncl2",
        "name": "Manganese(II) Chloride",
        "name_de": "Mangan(II)-chlorid",
        "formula": "MnCl2",
        "state": "solid",
        "color": "#ffcccc",
        "color_solid": "#ffcccc",
        "category": "salt",
        "molar_mass": 125.84,
        "density": 2.98,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 73.9,
        "hazard": ["irritant"],
        "description_en": "A pale pink salt used in organic synthesis and as a precursor to other manganese compounds.",
        "description_de": "Ein blassrosa Salz, das in der organischen Synthese und als Vorstufe fuer andere Manganverbindungen verwendet wird.",
    },
    "cr2_so4_3": {
        "id": "cr2_so4_3",
        "name": "Chromium(III) Sulfate",
        "name_de": "Chrom(III)-sulfat",
        "formula": "Cr2(SO4)3",
        "state": "solid",
        "color": "#336633",
        "color_solid": "#663366",
        "category": "salt",
        "molar_mass": 392.18,
        "density": 3.01,
        "default_concentration": 0.25,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 120.0,
        "hazard": ["irritant"],
        "description_en": "A dark green salt widely used in leather tanning (chrome tanning) and textile dyeing.",
        "description_de": "Ein dunkelgruenes Salz, das in der Ledergerbung (Chromgerbung) und Textilfaerberei weit verbreitet ist.",
    },
    "cu_no3_2": {
        "id": "cu_no3_2",
        "name": "Copper(II) Nitrate",
        "name_de": "Kupfer(II)-nitrat",
        "formula": "Cu(NO3)2",
        "state": "solid",
        "color": "#0088cc",
        "color_solid": "#0066aa",
        "category": "salt",
        "molar_mass": 187.56,
        "density": 3.05,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 145.0,
        "hazard": ["oxidizer", "irritant", "toxic"],
        "description_en": "A blue salt used in electroplating, pyrotechnics (green flames), and as a catalyst.",
        "description_de": "Ein blaues Salz, das in der Galvanik, Pyrotechnik (gruene Flammen) und als Katalysator verwendet wird.",
    },
    "zncl2": {
        "id": "zncl2",
        "name": "Zinc Chloride",
        "name_de": "Zinkchlorid",
        "formula": "ZnCl2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 136.30,
        "density": 2.91,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 432.0,
        "hazard": ["corrosive", "irritant"],
        "description_en": "A highly soluble zinc salt used as a flux in soldering, in dry cell batteries, and as a Lewis acid catalyst.",
        "description_de": "Ein gut loesliches Zinksalz, das als Flussmittel beim Loeten, in Trockenbatterien und als Lewis-Saeure-Katalysator verwendet wird.",
    },
    "alcl3": {
        "id": "alcl3",
        "name": "Aluminum Chloride",
        "name_de": "Aluminiumchlorid",
        "formula": "AlCl3",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 133.34,
        "density": 2.48,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 44.0,
        "hazard": ["corrosive", "irritant"],
        "description_en": "A powerful Lewis acid catalyst widely used in Friedel-Crafts reactions and organic synthesis.",
        "description_de": "Ein starker Lewis-Saeure-Katalysator, der in Friedel-Crafts-Reaktionen und der organischen Synthese weit verbreitet ist.",
    },
    "febr3": {
        "id": "febr3",
        "name": "Iron(III) Bromide",
        "name_de": "Eisen(III)-bromid",
        "formula": "FeBr3",
        "state": "solid",
        "color": "#664400",
        "color_solid": "#553300",
        "category": "salt",
        "molar_mass": 295.56,
        "density": 4.50,
        "default_concentration": 0.25,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 500.0,
        "hazard": ["corrosive", "irritant"],
        "description_en": "A dark brown salt used as a Lewis acid catalyst in bromination reactions of aromatic compounds.",
        "description_de": "Ein dunkelbraunes Salz, das als Lewis-Saeure-Katalysator bei Bromierungsreaktionen aromatischer Verbindungen eingesetzt wird.",
    },
    "cdcl2": {
        "id": "cdcl2",
        "name": "Cadmium Chloride",
        "name_de": "Cadmiumchlorid",
        "formula": "CdCl2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 183.32,
        "density": 4.05,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 135.0,
        "hazard": ["toxic", "irritant"],
        "description_en": "A colorless cadmium salt, highly toxic and carcinogenic; used in electroplating and pigment synthesis.",
        "description_de": "Ein farbloses Cadmiumsalz, hochgiftig und krebserregend; verwendet in der Galvanik und Pigmentsynthese.",
    },
    "hgcl2": {
        "id": "hgcl2",
        "name": "Mercury(II) Chloride",
        "name_de": "Quecksilber(II)-chlorid",
        "formula": "HgCl2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 271.52,
        "density": 5.43,
        "default_concentration": 0.05,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 7.4,
        "hazard": ["toxic", "corrosive"],
        "description_en": "An extremely toxic mercury salt, formerly used as a disinfectant (sublimate); lethal in small doses.",
        "description_de": "Ein aeusserst giftiges Quecksilbersalz, frueher als Desinfektionsmittel (Sublimat) verwendet; in kleinen Dosen toedlich.",
    },
    "sncl4": {
        "id": "sncl4",
        "name": "Tin(IV) Chloride",
        "name_de": "Zinn(IV)-chlorid",
        "formula": "SnCl4",
        "state": "liquid",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 260.52,
        "density": 2.23,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "irritant"],
        "description_en": "A fuming colorless liquid used as a Lewis acid catalyst and in tin plating; fumes in moist air.",
        "description_de": "Eine rauchende farblose Fluessigkeit, die als Lewis-Saeure-Katalysator und in der Verzinnung verwendet wird; raucht an feuchter Luft.",
    },
    "na2cro4": {
        "id": "na2cro4",
        "name": "Sodium Chromate",
        "name_de": "Natriumchromat",
        "formula": "Na2CrO4",
        "state": "solid",
        "color": "#cccc00",
        "color_solid": "#ccaa00",
        "category": "salt",
        "molar_mass": 161.97,
        "density": 2.72,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 87.3,
        "hazard": ["toxic", "oxidizer", "irritant"],
        "description_en": "A bright yellow salt used as a corrosion inhibitor and in analytical chemistry; carcinogenic.",
        "description_de": "Ein leuchtend gelbes Salz, das als Korrosionsinhibitor und in der Analytik verwendet wird; krebserregend.",
    },
    "k2so4": {
        "id": "k2so4",
        "name": "Potassium Sulfate",
        "name_de": "Kaliumsulfat",
        "formula": "K2SO4",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 174.26,
        "density": 2.66,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 12.0,
        "hazard": [],
        "description_en": "A non-hygroscopic potassium salt widely used as a fertilizer (potash) for chloride-sensitive crops.",
        "description_de": "Ein nicht hygroskopisches Kaliumsalz, das als Duengemittel (Kali) fuer chloridempfindliche Pflanzen weit verbreitet ist.",
    },
    "nh4_2so4": {
        "id": "nh4_2so4",
        "name": "Ammonium Sulfate",
        "name_de": "Ammoniumsulfat",
        "formula": "(NH4)2SO4",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 132.14,
        "density": 1.77,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 76.4,
        "hazard": ["irritant"],
        "description_en": "A common nitrogen fertilizer and protein precipitant in biochemistry (salting out).",
        "description_de": "Ein gaengiger Stickstoffduenger und Proteinfaellungsmittel in der Biochemie (Aussalzen).",
    },
    "cabr2": {
        "id": "cabr2",
        "name": "Calcium Bromide",
        "name_de": "Calciumbromid",
        "formula": "CaBr2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 199.89,
        "density": 3.35,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 156.0,
        "hazard": ["irritant"],
        "description_en": "A dense brine salt used in oil drilling fluids and formerly as a sedative.",
        "description_de": "Ein dichtes Solesalz, das in Bohrspuelungen und frueher als Beruhigungsmittel verwendet wurde.",
    },
    "srcl2": {
        "id": "srcl2",
        "name": "Strontium Chloride",
        "name_de": "Strontiumchlorid",
        "formula": "SrCl2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 158.53,
        "density": 3.05,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 53.8,
        "hazard": ["irritant"],
        "description_en": "A colorless salt that produces a brilliant red flame color; used in pyrotechnics and toothpaste for sensitive teeth.",
        "description_de": "Ein farbloses Salz, das eine leuchtend rote Flammenfaerbung erzeugt; verwendet in Pyrotechnik und Zahnpasta fuer empfindliche Zaehne.",
    },
    "na3po4": {
        "id": "na3po4",
        "name": "Trisodium Phosphate",
        "name_de": "Trinatriumphosphat",
        "formula": "Na3PO4",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 163.94,
        "density": 2.54,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": 1.68,
        "solubility_g_per_100ml": 12.1,
        "hazard": ["irritant"],
        "description_en": "A strongly alkaline phosphate salt used as a cleaning agent, degreaser, and food additive (E339iii).",
        "description_de": "Ein stark alkalisches Phosphatsalz, das als Reinigungsmittel, Entfetter und Lebensmittelzusatzstoff (E339iii) verwendet wird.",
    },
    # ===== ADDITIONAL ACIDS =====
    "hf": {
        "id": "hf",
        "name": "Hydrofluoric Acid",
        "name_de": "Flusssaeure",
        "formula": "HF",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 20.01,
        "density": 1.15,
        "default_concentration": 1.0,
        "pka": 3.17,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A weak acid that dissolves glass and is extremely dangerous; causes deep, painful burns and systemic fluoride poisoning.",
        "description_de": "Eine schwache Saeure, die Glas loest und aeusserst gefaehrlich ist; verursacht tiefe, schmerzhafte Veraetzungen und systemische Fluoridvergiftung.",
    },
    "tartaric_acid": {
        "id": "tartaric_acid",
        "name": "Tartaric Acid",
        "name_de": "Weinsaeure",
        "formula": "C4H6O6",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "acid",
        "molar_mass": 150.09,
        "density": 1.79,
        "default_concentration": 0.5,
        "pka": 2.89,
        "pkb": None,
        "solubility_g_per_100ml": 133.0,
        "hazard": ["irritant"],
        "description_en": "A diprotic organic acid found in grapes; used in winemaking, baking powder, and as a food acidulant.",
        "description_de": "Eine zweiprotonige organische Saeure aus Trauben; verwendet in der Weinherstellung, Backpulver und als Lebensmittelsaeuerungsmittel.",
    },
    "benzoic_acid": {
        "id": "benzoic_acid",
        "name": "Benzoic Acid",
        "name_de": "Benzoesaeure",
        "formula": "C7H6O2",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "acid",
        "molar_mass": 122.12,
        "density": 1.27,
        "default_concentration": 0.05,
        "pka": 4.20,
        "pkb": None,
        "solubility_g_per_100ml": 0.34,
        "hazard": ["irritant"],
        "description_en": "A simple aromatic carboxylic acid used as a food preservative (E210) and in organic synthesis.",
        "description_de": "Eine einfache aromatische Carbonsaeure, die als Lebensmittelkonservierungsstoff (E210) und in der organischen Synthese verwendet wird.",
    },
    "salicylic_acid": {
        "id": "salicylic_acid",
        "name": "Salicylic Acid",
        "name_de": "Salicylsaeure",
        "formula": "C7H6O3",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "acid",
        "molar_mass": 138.12,
        "density": 1.44,
        "default_concentration": 0.05,
        "pka": 2.97,
        "pkb": None,
        "solubility_g_per_100ml": 0.22,
        "hazard": ["irritant"],
        "description_en": "A beta hydroxy acid used in acne treatment and as a precursor to aspirin (acetylsalicylic acid).",
        "description_de": "Eine Beta-Hydroxysaeure, die in der Aknebehandlung und als Vorstufe von Aspirin (Acetylsalicylsaeure) verwendet wird.",
    },
    # ===== ADDITIONAL BASES =====
    "lioh": {
        "id": "lioh",
        "name": "Lithium Hydroxide",
        "name_de": "Lithiumhydroxid",
        "formula": "LiOH",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 23.95,
        "density": 1.46,
        "default_concentration": 1.0,
        "pka": None,
        "pkb": -0.36,
        "solubility_g_per_100ml": 12.8,
        "hazard": ["corrosive", "irritant"],
        "description_en": "A strong base used in CO2 scrubbers on spacecraft and submarines, and in lithium grease production.",
        "description_de": "Eine starke Base, die in CO2-Waeschern auf Raumfahrzeugen und U-Booten und in der Lithiumfettherstellung verwendet wird.",
    },
    "ba_oh_2": {
        "id": "ba_oh_2",
        "name": "Barium Hydroxide",
        "name_de": "Bariumhydroxid",
        "formula": "Ba(OH)2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 171.34,
        "density": 4.50,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": -2.02,
        "solubility_g_per_100ml": 5.6,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A strong base used in titrations, sugar refining, and as a reagent for sulfate and carbonate tests.",
        "description_de": "Eine starke Base, die in Titrationen, Zuckerraffination und als Reagenz fuer Sulfat- und Carbonatnachweise verwendet wird.",
    },
    "mg_oh_2": {
        "id": "mg_oh_2",
        "name": "Magnesium Hydroxide",
        "name_de": "Magnesiumhydroxid",
        "formula": "Mg(OH)2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 58.32,
        "density": 2.34,
        "default_concentration": 0.01,
        "pka": None,
        "pkb": 3.36,
        "solubility_g_per_100ml": 0.0012,
        "hazard": [],
        "description_en": "Milk of magnesia, a sparingly soluble weak base used as an antacid and laxative.",
        "description_de": "Magnesiamilch, eine schwer loesliche schwache Base, die als Antazidum und Abfuehrmittel verwendet wird.",
    },
    "naoch3": {
        "id": "naoch3",
        "name": "Sodium Methoxide",
        "name_de": "Natriummethylat",
        "formula": "NaOCH3",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 54.02,
        "density": 1.30,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": -1.0,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "flammable"],
        "description_en": "A powerful non-aqueous base used in biodiesel production and organic synthesis; reacts violently with water.",
        "description_de": "Eine starke nicht-waessrige Base, die in der Biodieselherstellung und organischen Synthese verwendet wird; reagiert heftig mit Wasser.",
    },
    # ===== INTERESTING REACTIVE CHEMICALS =====
    "na2o2": {
        "id": "na2o2",
        "name": "Sodium Peroxide",
        "name_de": "Natriumperoxid",
        "formula": "Na2O2",
        "state": "solid",
        "color": "#ffffaa",
        "color_solid": "#ffffaa",
        "category": "oxidizer",
        "molar_mass": 77.98,
        "density": 2.81,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "oxidizer", "flammable"],
        "description_en": "A yellow powder that reacts violently with water producing NaOH and O2; used in oxygen generators and bleaching.",
        "description_de": "Ein gelbes Pulver, das heftig mit Wasser unter Bildung von NaOH und O2 reagiert; verwendet in Sauerstofferzeugern und zur Bleiche.",
    },
    "cao": {
        "id": "cao",
        "name": "Calcium Oxide",
        "name_de": "Calciumoxid",
        "formula": "CaO",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 56.08,
        "density": 3.34,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 1.19,
        "hazard": ["corrosive", "irritant"],
        "description_en": "Quicklime, reacts exothermically with water to form Ca(OH)2; used in cement, steel making, and water treatment.",
        "description_de": "Branntkalk, reagiert exotherm mit Wasser zu Ca(OH)2; verwendet in Zement, Stahlherstellung und Wasseraufbereitung.",
    },
    "cac2": {
        "id": "cac2",
        "name": "Calcium Carbide",
        "name_de": "Calciumcarbid",
        "formula": "CaC2",
        "state": "solid",
        "color": "#999999",
        "color_solid": "#666666",
        "category": "salt",
        "molar_mass": 64.10,
        "density": 2.22,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable", "corrosive"],
        "description_en": "A grey solid that reacts with water to produce flammable acetylene gas (C2H2); used in welding and carbide lamps.",
        "description_de": "Ein grauer Feststoff, der mit Wasser brennbares Acetylengas (C2H2) bildet; verwendet beim Schweissen und in Karbidlampen.",
    },
    "p2o5": {
        "id": "p2o5",
        "name": "Phosphorus Pentoxide",
        "name_de": "Phosphorpentoxid",
        "formula": "P2O5",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 141.94,
        "density": 2.39,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive"],
        "description_en": "One of the most powerful desiccants known; reacts vigorously with water to form phosphoric acid.",
        "description_de": "Eines der staerksten bekannten Trockenmittel; reagiert heftig mit Wasser unter Bildung von Phosphorsaeure.",
    },
    "socl2": {
        "id": "socl2",
        "name": "Thionyl Chloride",
        "name_de": "Thionylchlorid",
        "formula": "SOCl2",
        "state": "liquid",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 118.97,
        "density": 1.64,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A fuming colorless liquid that reacts with water producing HCl and SO2; used to convert carboxylic acids to acyl chlorides.",
        "description_de": "Eine rauchende farblose Fluessigkeit, die mit Wasser HCl und SO2 bildet; verwendet zur Umwandlung von Carbonsaeuren in Saeurechloride.",
    },
    # ===== MORE ORGANICS =====
    "acetic_anhydride": {
        "id": "acetic_anhydride",
        "name": "Acetic Anhydride",
        "name_de": "Essigsaeureanhydrid",
        "formula": "(CH3CO)2O",
        "state": "liquid",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "organic",
        "molar_mass": 102.09,
        "density": 1.08,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 12.0,
        "hazard": ["corrosive", "flammable"],
        "description_en": "A pungent liquid used in acetylation reactions, production of aspirin, and cellulose acetate manufacture.",
        "description_de": "Eine stechend riechende Fluessigkeit, die in Acetylierungsreaktionen, der Aspirinherstellung und Celluloseacetatproduktion verwendet wird.",
    },
    "diethyl_ether": {
        "id": "diethyl_ether",
        "name": "Diethyl Ether",
        "name_de": "Diethylether",
        "formula": "C4H10O",
        "state": "liquid",
        "color": "#f8f8f0",
        "color_solid": None,
        "category": "solvent",
        "molar_mass": 74.12,
        "density": 0.713,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 6.9,
        "hazard": ["flammable", "irritant"],
        "description_en": "A highly volatile and extremely flammable solvent; formerly used as a general anesthetic; can form explosive peroxides.",
        "description_de": "Ein hoechst fluechiges und extrem entzuendliches Loesungsmittel; frueher als Narkosemittel verwendet; kann explosive Peroxide bilden.",
    },
    "phenol": {
        "id": "phenol",
        "name": "Phenol",
        "name_de": "Phenol",
        "formula": "C6H5OH",
        "state": "solid",
        "color": "#fff0f0",
        "color_solid": "#ffffff",
        "category": "organic",
        "molar_mass": 94.11,
        "density": 1.07,
        "default_concentration": 0.5,
        "pka": 9.95,
        "pkb": None,
        "solubility_g_per_100ml": 8.3,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A weakly acidic aromatic compound (carbolic acid) used in plastics (Bakelite), disinfectants, and pharmaceuticals.",
        "description_de": "Eine schwach saure aromatische Verbindung (Karbolsaeure), die in Kunststoffen (Bakelit), Desinfektionsmitteln und Pharmazeutika verwendet wird.",
    },
    "aniline": {
        "id": "aniline",
        "name": "Aniline",
        "name_de": "Anilin",
        "formula": "C6H5NH2",
        "state": "liquid",
        "color": "#ffffcc",
        "color_solid": None,
        "category": "organic",
        "molar_mass": 93.13,
        "density": 1.02,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": 9.40,
        "solubility_g_per_100ml": 3.6,
        "hazard": ["toxic", "irritant"],
        "description_en": "A yellowish oily liquid and primary aromatic amine; used in dye synthesis, rubber processing, and pharmaceuticals.",
        "description_de": "Eine gelbliche oelige Fluessigkeit und primaeres aromatisches Amin; verwendet in der Farbstoffsynthese, Kautschukverarbeitung und Pharmazeutik.",
    },
    "formaldehyde": {
        "id": "formaldehyde",
        "name": "Formaldehyde (solution)",
        "name_de": "Formaldehyd (Loesung)",
        "formula": "HCHO",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "organic",
        "molar_mass": 30.03,
        "density": 1.09,
        "default_concentration": 1.0,
        "pka": 13.27,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["toxic", "corrosive", "flammable"],
        "description_en": "A pungent gas typically sold as formalin (37% aqueous solution); used in preservation, plastics, and resin manufacture.",
        "description_de": "Ein stechend riechendes Gas, typischerweise als Formalin (37% waessrige Loesung) verkauft; verwendet in der Konservierung, Kunststoff- und Harzherstellung.",
    },
    # ===== GASES (dissolved/available) =====
    "hcl_gas": {
        "id": "hcl_gas",
        "name": "Hydrogen Chloride (gas)",
        "name_de": "Chlorwasserstoff (Gas)",
        "formula": "HCl",
        "state": "gas",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 36.46,
        "density": 1.49,
        "default_concentration": None,
        "pka": -6.3,
        "pkb": None,
        "solubility_g_per_100ml": 82.3,
        "hazard": ["corrosive", "toxic"],
        "description_en": "A colorless, pungent gas that fumes in moist air; dissolves in water to form hydrochloric acid.",
        "description_de": "Ein farbloses, stechend riechendes Gas, das an feuchter Luft raucht; loest sich in Wasser zu Salzsaeure.",
    },
    "nh3_gas": {
        "id": "nh3_gas",
        "name": "Ammonia (gas)",
        "name_de": "Ammoniak (Gas)",
        "formula": "NH3",
        "state": "gas",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "base",
        "molar_mass": 17.03,
        "density": 0.73,
        "default_concentration": None,
        "pka": None,
        "pkb": 4.75,
        "solubility_g_per_100ml": 31.0,
        "hazard": ["corrosive", "toxic", "irritant"],
        "description_en": "A colorless gas with a characteristic pungent smell; dissolves readily in water to form ammonium hydroxide.",
        "description_de": "Ein farbloses Gas mit charakteristisch stechendem Geruch; loest sich leicht in Wasser zu Ammoniumhydroxid.",
    },
    "so2_solution": {
        "id": "so2_solution",
        "name": "Sulfur Dioxide (solution)",
        "name_de": "Schwefeldioxid (Loesung)",
        "formula": "SO2",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 64.07,
        "density": 1.03,
        "default_concentration": 0.5,
        "pka": 1.81,
        "pkb": None,
        "solubility_g_per_100ml": 9.4,
        "hazard": ["toxic", "corrosive", "irritant"],
        "description_en": "Sulfurous acid solution; SO2 dissolved in water forming H2SO3; used as a preservative in winemaking and as a bleaching agent.",
        "description_de": "Schweflige-Saeure-Loesung; SO2 in Wasser geloest zu H2SO3; verwendet als Konservierungsmittel in der Weinherstellung und als Bleichmittel.",
    },
    # ===== ADDITIONAL REAGENTS FOR NEW REACTIONS =====
    "kscn": {
        "id": "kscn",
        "name": "Potassium Thiocyanate",
        "name_de": "Kaliumthiocyanat",
        "formula": "KSCN",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 97.18,
        "density": 1.89,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 217.0,
        "hazard": ["irritant", "toxic"],
        "description_en": "A colorless salt used in qualitative analysis for Fe3+ detection (blood-red color).",
        "description_de": "Ein farbloses Salz, das in der qualitativen Analyse zum Fe3+-Nachweis (blutrot) verwendet wird.",
    },
    "ethyl_acetate": {
        "id": "ethyl_acetate",
        "name": "Ethyl Acetate",
        "name_de": "Ethylacetat",
        "formula": "CH3COOC2H5",
        "state": "liquid",
        "color": "#f8f8f0",
        "color_solid": None,
        "category": "organic",
        "molar_mass": 88.11,
        "density": 0.902,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 8.3,
        "hazard": ["flammable", "irritant"],
        "description_en": "A common ester solvent with a fruity smell, used in nail polish removers and as a flavoring agent.",
        "description_de": "Ein gaengiger Ester-Loesungsmittel mit fruchtigem Geruch, verwendet in Nagellackentfernern und als Aromastoff.",
    },
    "sodium_acetate": {
        "id": "sodium_acetate",
        "name": "Sodium Acetate",
        "name_de": "Natriumacetat",
        "formula": "CH3COONa",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 82.03,
        "density": 1.53,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 46.5,
        "hazard": [],
        "description_en": "A sodium salt of acetic acid used in food preservation, heating pads, and buffer solutions.",
        "description_de": "Ein Natriumsalz der Essigsaeure, verwendet in der Lebensmittelkonservierung, Waermekissen und Pufferloesungen.",
    },
    # ===== BIOCHEMISTRY / FOOD CHEMISTRY =====
    "vitamin_c": {
        "id": "vitamin_c",
        "name": "Vitamin C (Ascorbic Acid)",
        "name_de": "Vitamin C (Ascorbinsaeure)",
        "formula": "C6H8O6",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "organic",
        "molar_mass": 176.12,
        "density": 1.65,
        "default_concentration": 0.5,
        "pka": 4.17,
        "pkb": None,
        "solubility_g_per_100ml": 33.0,
        "hazard": [],
        "description_en": "An essential antioxidant vitamin; turns iodine solution colorless (reducing agent).",
        "description_de": "Ein essentielles antioxidatives Vitamin; entfaerbt Iodloesung (Reduktionsmittel).",
    },
    "casein": {
        "id": "casein",
        "name": "Casein",
        "name_de": "Casein",
        "formula": "protein",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "organic",
        "molar_mass": 23600.0,
        "density": 1.25,
        "default_concentration": 0.01,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.1,
        "hazard": [],
        "description_en": "The main protein in milk, forms curds when acidified.",
        "description_de": "Das Hauptprotein in Milch, bildet bei Ansaeuerung Quark.",
    },
    "sucrose": {
        "id": "sucrose",
        "name": "Sucrose (Table Sugar)",
        "name_de": "Saccharose (Haushaltszucker)",
        "formula": "C12H22O11",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "organic",
        "molar_mass": 342.30,
        "density": 1.55,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 211.5,
        "hazard": [],
        "description_en": "Common table sugar, a non-reducing disaccharide that hydrolyzes with acid into glucose and fructose.",
        "description_de": "Haushaltszucker, ein nicht-reduzierendes Disaccharid, das mit Saeure in Glucose und Fructose hydrolysiert.",
    },
    "lactose": {
        "id": "lactose",
        "name": "Lactose (Milk Sugar)",
        "name_de": "Lactose (Milchzucker)",
        "formula": "C12H22O11",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "organic",
        "molar_mass": 342.30,
        "density": 1.53,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 21.6,
        "hazard": [],
        "description_en": "Milk sugar, a reducing disaccharide that gives a positive Fehling's test.",
        "description_de": "Milchzucker, ein reduzierendes Disaccharid, das einen positiven Fehling-Test ergibt.",
    },
    "gelatin": {
        "id": "gelatin",
        "name": "Gelatin",
        "name_de": "Gelatine",
        "formula": "protein",
        "state": "solid",
        "color": "#ffffcc",
        "color_solid": "#ffffcc",
        "category": "organic",
        "molar_mass": 50000.0,
        "density": 1.27,
        "default_concentration": 0.01,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 10.0,
        "hazard": [],
        "description_en": "A protein derived from collagen; dissolves in warm water, gels on cooling.",
        "description_de": "Ein aus Kollagen gewonnenes Protein; loest sich in warmem Wasser, geliert beim Abkuehlen.",
    },
    "egg_albumin": {
        "id": "egg_albumin",
        "name": "Egg Albumin",
        "name_de": "Eialbumin",
        "formula": "protein",
        "state": "aqueous",
        "color": "#ffffee",
        "color_solid": None,
        "category": "organic",
        "molar_mass": 44287.0,
        "density": 1.03,
        "default_concentration": 0.01,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Protein solution from egg white; denatures with heat or acid, turning white and opaque.",
        "description_de": "Proteinloesung aus Eiweiss; denaturiert mit Hitze oder Saeure, wird weiss und undurchsichtig.",
    },
    "vegetable_oil": {
        "id": "vegetable_oil",
        "name": "Vegetable Oil",
        "name_de": "Pflanzenoel",
        "formula": "triglyceride",
        "state": "liquid",
        "color": "#ccaa00",
        "color_solid": None,
        "category": "organic",
        "molar_mass": 885.0,
        "density": 0.92,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": ["flammable"],
        "description_en": "A triglyceride lipid; saponifies with NaOH to form soap and glycerol.",
        "description_de": "Ein Triglycerid-Lipid; verseift mit NaOH zu Seife und Glycerin.",
    },
    "fehling_a": {
        "id": "fehling_a",
        "name": "Fehling's Solution A",
        "name_de": "Fehling-Loesung A",
        "formula": "CuSO4",
        "state": "aqueous",
        "color": "#0077cc",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 159.61,
        "density": 1.10,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["irritant"],
        "description_en": "Copper(II) sulfate solution, component A of Fehling's reagent for detecting reducing sugars.",
        "description_de": "Kupfer(II)-sulfat-Loesung, Komponente A des Fehling-Reagenz zum Nachweis reduzierender Zucker.",
    },
    "fehling_b": {
        "id": "fehling_b",
        "name": "Fehling's Solution B",
        "name_de": "Fehling-Loesung B",
        "formula": "NaOH/NaKC4H4O6",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "base",
        "molar_mass": 40.00,
        "density": 1.12,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": -0.56,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive"],
        "description_en": "NaOH with sodium potassium tartrate, component B of Fehling's reagent.",
        "description_de": "NaOH mit Natriumkaliumtartrat, Komponente B des Fehling-Reagenz.",
    },
    "benedicts": {
        "id": "benedicts",
        "name": "Benedict's Reagent",
        "name_de": "Benedict-Reagenz",
        "formula": "CuSO4/Na2CO3/Na3C6H5O7",
        "state": "aqueous",
        "color": "#0066bb",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 159.61,
        "density": 1.10,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["irritant"],
        "description_en": "A blue reagent for detecting reducing sugars; turns orange/red when heated with them.",
        "description_de": "Ein blaues Reagenz zum Nachweis reduzierender Zucker; faerbt sich beim Erhitzen orange/rot.",
    },
    "iodine_solution": {
        "id": "iodine_solution",
        "name": "Iodine Solution (Lugol's)",
        "name_de": "Iodloesung (Lugol)",
        "formula": "I2/KI",
        "state": "aqueous",
        "color": "#884400",
        "color_solid": None,
        "category": "indicator",
        "molar_mass": 253.81,
        "density": 1.05,
        "default_concentration": 0.05,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["irritant"],
        "description_en": "Brown iodine/potassium iodide solution; turns blue-black with starch, colorless with Vitamin C.",
        "description_de": "Braune Iod/Kaliumiodid-Loesung; faerbt sich mit Staerke blau-schwarz, mit Vitamin C farblos.",
    },
    "biuret_reagent": {
        "id": "biuret_reagent",
        "name": "Biuret Reagent",
        "name_de": "Biuret-Reagenz",
        "formula": "NaOH/CuSO4",
        "state": "aqueous",
        "color": "#0088cc",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 40.00,
        "density": 1.05,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive"],
        "description_en": "Dilute NaOH + CuSO4 solution for protein detection; turns purple with proteins.",
        "description_de": "Verduennte NaOH + CuSO4-Loesung zum Proteinnachweis; faerbt sich mit Proteinen violett.",
    },
    # ===== ELECTROCHEMISTRY / ELECTROPLATING =====
    "cuso4_conc": {
        "id": "cuso4_conc",
        "name": "Concentrated CuSO4 (1.0M)",
        "name_de": "Konzentriertes CuSO4 (1,0M)",
        "formula": "CuSO4",
        "state": "aqueous",
        "color": "#0055aa",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 159.61,
        "density": 1.16,
        "default_concentration": 1.0,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 31.6,
        "hazard": ["irritant", "toxic"],
        "description_en": "Concentrated copper sulfate solution (1.0 M) for electrochemistry experiments.",
        "description_de": "Konzentrierte Kupfersulfatloesung (1,0 M) fuer Elektrochemie-Experimente.",
    },
    "znso4_conc": {
        "id": "znso4_conc",
        "name": "Concentrated ZnSO4 (1.0M)",
        "name_de": "Konzentriertes ZnSO4 (1,0M)",
        "formula": "ZnSO4",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 161.47,
        "density": 1.13,
        "default_concentration": 1.0,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 57.7,
        "hazard": ["irritant", "toxic"],
        "description_en": "Concentrated zinc sulfate solution (1.0 M) for electrochemistry experiments.",
        "description_de": "Konzentrierte Zinksulfatloesung (1,0 M) fuer Elektrochemie-Experimente.",
    },
    "agno3_conc": {
        "id": "agno3_conc",
        "name": "Concentrated AgNO3 (0.5M)",
        "name_de": "Konzentriertes AgNO3 (0,5M)",
        "formula": "AgNO3",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 169.87,
        "density": 1.08,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 256.0,
        "hazard": ["corrosive", "oxidizer", "toxic"],
        "description_en": "Concentrated silver nitrate solution (0.5 M) for electrochemistry.",
        "description_de": "Konzentrierte Silbernitratloesung (0,5 M) fuer Elektrochemie.",
    },
    "graphite": {
        "id": "graphite",
        "name": "Graphite Electrode",
        "name_de": "Graphitelektrode",
        "formula": "C",
        "state": "solid",
        "color": "#333333",
        "color_solid": "#333333",
        "category": "electrode",
        "molar_mass": 12.01,
        "density": 2.26,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": [],
        "description_en": "An inert carbon electrode for electrolysis and electrochemistry experiments.",
        "description_de": "Eine inerte Kohlenstoffelektrode fuer Elektrolyse und Elektrochemie-Experimente.",
    },
    "copper_electrode": {
        "id": "copper_electrode",
        "name": "Copper Electrode",
        "name_de": "Kupferelektrode",
        "formula": "Cu",
        "state": "solid",
        "color": "#cc6633",
        "color_solid": "#cc6633",
        "category": "electrode",
        "molar_mass": 63.55,
        "density": 8.96,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": [],
        "description_en": "A copper electrode for electroplating and galvanic cell experiments.",
        "description_de": "Eine Kupferelektrode fuer Galvanisierungs- und galvanische Zellen-Experimente.",
    },
    "zinc_electrode": {
        "id": "zinc_electrode",
        "name": "Zinc Electrode",
        "name_de": "Zinkelektrode",
        "formula": "Zn",
        "state": "solid",
        "color": "#b0b0c0",
        "color_solid": "#b0b0c0",
        "category": "electrode",
        "molar_mass": 65.38,
        "density": 7.13,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": [],
        "description_en": "A zinc electrode for galvanic cell and electroplating experiments.",
        "description_de": "Eine Zinkelektrode fuer galvanische Zellen- und Galvanisierungs-Experimente.",
    },
    "iron_electrode": {
        "id": "iron_electrode",
        "name": "Iron Electrode",
        "name_de": "Eisenelektrode",
        "formula": "Fe",
        "state": "solid",
        "color": "#888888",
        "color_solid": "#888888",
        "category": "electrode",
        "molar_mass": 55.85,
        "density": 7.87,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": [],
        "description_en": "An iron electrode for galvanic cell experiments.",
        "description_de": "Eine Eisenelektrode fuer galvanische Zellen-Experimente.",
    },
    # ===== GAS COLLECTION / ATMOSPHERIC =====
    "limewater": {
        "id": "limewater",
        "name": "Limewater",
        "name_de": "Kalkwasser",
        "formula": "Ca(OH)2",
        "state": "aqueous",
        "color": "#f8f8f0",
        "color_solid": None,
        "category": "base",
        "molar_mass": 74.09,
        "density": 1.00,
        "default_concentration": 0.02,
        "pka": None,
        "pkb": -2.37,
        "solubility_g_per_100ml": 0.17,
        "hazard": ["irritant"],
        "description_en": "Very dilute Ca(OH)2 solution; turns milky white when CO2 is bubbled through (CaCO3 precipitate).",
        "description_de": "Sehr verduennte Ca(OH)2-Loesung; wird milchig weiss wenn CO2 durchgeleitet wird (CaCO3-Niederschlag).",
    },
    "barium_hydroxide": {
        "id": "barium_hydroxide",
        "name": "Barium Hydroxide Solution",
        "name_de": "Bariumhydroxid-Loesung",
        "formula": "Ba(OH)2",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "base",
        "molar_mass": 171.34,
        "density": 1.05,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": -2.02,
        "solubility_g_per_100ml": 5.6,
        "hazard": ["corrosive", "toxic"],
        "description_en": "Barium hydroxide solution; turns milky with CO2, used in CO2 detection.",
        "description_de": "Bariumhydroxid-Loesung; wird mit CO2 milchig, verwendet zum CO2-Nachweis.",
    },
    "acidified_kmno4": {
        "id": "acidified_kmno4",
        "name": "Acidified KMnO4",
        "name_de": "Angesaeuertes KMnO4",
        "formula": "KMnO4/H2SO4",
        "state": "aqueous",
        "color": "#6600aa",
        "color_solid": None,
        "category": "oxidizer",
        "molar_mass": 158.03,
        "density": 1.10,
        "default_concentration": 0.02,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["oxidizer", "corrosive"],
        "description_en": "Acidified potassium permanganate solution; decolorized by reducing agents.",
        "description_de": "Angesaeuerte Kaliumpermanganat-Loesung; wird von Reduktionsmitteln entfaerbt.",
    },
    # ===== pH / BUFFER SOLUTIONS =====
    "ph4_buffer": {
        "id": "ph4_buffer",
        "name": "pH 4 Buffer Solution",
        "name_de": "pH-4-Pufferloesung",
        "formula": "CH3COOH/CH3COONa",
        "state": "aqueous",
        "color": "#ffffee",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 60.05,
        "density": 1.01,
        "default_concentration": 0.1,
        "pka": 4.76,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Acetate buffer solution at pH 4 for calibration and experiments.",
        "description_de": "Acetat-Pufferloesung bei pH 4 fuer Kalibrierung und Experimente.",
    },
    "ph7_buffer": {
        "id": "ph7_buffer",
        "name": "pH 7 Buffer Solution",
        "name_de": "pH-7-Pufferloesung",
        "formula": "KH2PO4/Na2HPO4",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 136.09,
        "density": 1.00,
        "default_concentration": 0.1,
        "pka": 7.20,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Phosphate buffer solution at pH 7 for calibration and experiments.",
        "description_de": "Phosphat-Pufferloesung bei pH 7 fuer Kalibrierung und Experimente.",
    },
    "ph10_buffer": {
        "id": "ph10_buffer",
        "name": "pH 10 Buffer Solution",
        "name_de": "pH-10-Pufferloesung",
        "formula": "NH3/NH4Cl",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 17.03,
        "density": 1.00,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": 4.75,
        "solubility_g_per_100ml": None,
        "hazard": ["irritant"],
        "description_en": "Ammonia buffer solution at pH 10 for calibration and experiments.",
        "description_de": "Ammoniak-Pufferloesung bei pH 10 fuer Kalibrierung und Experimente.",
    },
    # ===== QUALITATIVE ANALYSIS REAGENTS =====
    "sodium_hydroxide_dilute": {
        "id": "sodium_hydroxide_dilute",
        "name": "Dilute NaOH (0.1M)",
        "name_de": "Verduennte NaOH (0,1M)",
        "formula": "NaOH",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "base",
        "molar_mass": 40.00,
        "density": 1.01,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": -0.56,
        "solubility_g_per_100ml": 111.0,
        "hazard": ["corrosive"],
        "description_en": "Dilute sodium hydroxide (0.1 M) for qualitative analysis precipitate tests.",
        "description_de": "Verduennte Natriumhydroxidloesung (0,1 M) fuer qualitative Analyse-Faellungstests.",
    },
    "ammonium_hydroxide": {
        "id": "ammonium_hydroxide",
        "name": "Ammonium Hydroxide Solution",
        "name_de": "Ammoniumhydroxid-Loesung",
        "formula": "NH4OH",
        "state": "aqueous",
        "color": "#f0f8ff",
        "color_solid": None,
        "category": "base",
        "molar_mass": 35.05,
        "density": 0.91,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": 4.75,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "irritant"],
        "description_en": "Dilute ammonia solution for qualitative analysis and complex ion tests.",
        "description_de": "Verduennte Ammoniakloesung fuer qualitative Analyse und Komplexionen-Tests.",
    },
    "dilute_hcl": {
        "id": "dilute_hcl",
        "name": "Dilute HCl (0.1M)",
        "name_de": "Verduennte HCl (0,1M)",
        "formula": "HCl",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 36.46,
        "density": 1.00,
        "default_concentration": 0.1,
        "pka": -6.3,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive"],
        "description_en": "Dilute hydrochloric acid (0.1 M) for dissolving precipitates and qualitative tests.",
        "description_de": "Verduennte Salzsaeure (0,1 M) zum Loesen von Niederschlaegen und qualitative Tests.",
    },
    "sodium_carbonate_solution": {
        "id": "sodium_carbonate_solution",
        "name": "Sodium Carbonate Solution (0.5M)",
        "name_de": "Natriumcarbonat-Loesung (0,5M)",
        "formula": "Na2CO3",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "base",
        "molar_mass": 105.99,
        "density": 1.05,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": 3.67,
        "solubility_g_per_100ml": 21.5,
        "hazard": ["irritant"],
        "description_en": "Sodium carbonate solution (0.5 M) for carbonate tests and qualitative analysis.",
        "description_de": "Natriumcarbonat-Loesung (0,5 M) fuer Carbonat-Tests und qualitative Analyse.",
    },
    "lead_acetate": {
        "id": "lead_acetate",
        "name": "Lead(II) Acetate",
        "name_de": "Blei(II)-acetat",
        "formula": "Pb(CH3COO)2",
        "state": "solid",
        "color": "#f0f0f0",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 325.29,
        "density": 3.25,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 44.3,
        "hazard": ["toxic"],
        "description_en": "A soluble lead salt used to test for H2S and sulfides. TOXIC - handle with care.",
        "description_de": "Ein loesliches Bleisalz zum Nachweis von H2S und Sulfiden. GIFTIG - vorsichtig handhaben.",
    },
    # ===== DYE CHEMISTRY =====
    "methylene_blue": {
        "id": "methylene_blue",
        "name": "Methylene Blue",
        "name_de": "Methylenblau",
        "formula": "C16H18ClN3S",
        "state": "aqueous",
        "color": "#000088",
        "color_solid": "#000044",
        "category": "indicator",
        "molar_mass": 319.85,
        "density": 1.0,
        "default_concentration": 0.001,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 4.36,
        "hazard": ["irritant"],
        "description_en": "A dark blue dye used as a redox indicator; decolorized by reducing agents (Blue Bottle experiment).",
        "description_de": "Ein dunkelblauer Farbstoff als Redoxindikator; wird von Reduktionsmitteln entfaerbt (Blaue-Flasche-Experiment).",
    },
    "crystal_violet": {
        "id": "crystal_violet",
        "name": "Crystal Violet",
        "name_de": "Kristallviolett",
        "formula": "C25H30ClN3",
        "state": "aqueous",
        "color": "#440066",
        "color_solid": "#220033",
        "category": "indicator",
        "molar_mass": 407.98,
        "density": 1.0,
        "default_concentration": 0.001,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 1.6,
        "hazard": ["irritant", "toxic"],
        "description_en": "A deep purple dye used in Gram staining; fades with NaOH (kinetics demonstration).",
        "description_de": "Ein tiefvioletter Farbstoff fuer Gram-Faerbung; verblasst mit NaOH (Kinetik-Demonstration).",
    },
    "bromothymol_blue": {
        "id": "bromothymol_blue",
        "name": "Bromothymol Blue",
        "name_de": "Bromthymolblau",
        "formula": "C27H28Br2O5S",
        "state": "aqueous",
        "color": "#008866",
        "color_solid": None,
        "category": "indicator",
        "molar_mass": 624.38,
        "density": 1.0,
        "default_concentration": 0.001,
        "pka": 7.1,
        "pkb": None,
        "solubility_g_per_100ml": 0.1,
        "hazard": ["irritant"],
        "description_en": "A pH indicator: yellow below pH 6.0, green at neutral, blue above pH 7.6.",
        "description_de": "Ein pH-Indikator: gelb unter pH 6,0, gruen bei neutral, blau ueber pH 7,6.",
    },
    "congo_red": {
        "id": "congo_red",
        "name": "Congo Red",
        "name_de": "Kongorot",
        "formula": "C32H22N6Na2O6S2",
        "state": "aqueous",
        "color": "#cc0000",
        "color_solid": "#990000",
        "category": "indicator",
        "molar_mass": 696.66,
        "density": 1.0,
        "default_concentration": 0.001,
        "pka": 4.0,
        "pkb": None,
        "solubility_g_per_100ml": 2.0,
        "hazard": ["irritant"],
        "description_en": "A pH indicator: red in base (pH>5), blue in acid (pH<3). Used in amyloid testing.",
        "description_de": "Ein pH-Indikator: rot in Base (pH>5), blau in Saeure (pH<3). Verwendet bei Amyloid-Tests.",
    },
    "fluorescein": {
        "id": "fluorescein",
        "name": "Fluorescein",
        "name_de": "Fluorescein",
        "formula": "C20H12O5",
        "state": "solid",
        "color": "#88ff00",
        "color_solid": "#ff6600",
        "category": "indicator",
        "molar_mass": 332.31,
        "density": 1.60,
        "default_concentration": 0.001,
        "pka": 6.4,
        "pkb": None,
        "solubility_g_per_100ml": 0.05,
        "hazard": ["irritant"],
        "description_en": "A fluorescent dye that glows bright green under UV light; used as a water tracer.",
        "description_de": "Ein fluoreszierender Farbstoff, der unter UV-Licht leuchtend gruen leuchtet; als Wassertracer verwendet.",
    },
    # ===== CONCENTRATED ACIDS / INDUSTRIAL =====
    "hydrogen_peroxide_30": {
        "id": "hydrogen_peroxide_30",
        "name": "30% Hydrogen Peroxide",
        "name_de": "30% Wasserstoffperoxid",
        "formula": "H2O2",
        "state": "aqueous",
        "color": "#f0f8ff",
        "color_solid": None,
        "category": "oxidizer",
        "molar_mass": 34.01,
        "density": 1.11,
        "default_concentration": 8.82,
        "pka": 11.6,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["oxidizer", "corrosive"],
        "description_en": "Concentrated 30% hydrogen peroxide. DANGEROUS - causes severe burns. Strong oxidizer.",
        "description_de": "Konzentriertes 30% Wasserstoffperoxid. GEFAEHRLICH - verursacht schwere Veraetzungen. Starkes Oxidationsmittel.",
    },
    "sulfuric_acid_conc": {
        "id": "sulfuric_acid_conc",
        "name": "Concentrated Sulfuric Acid",
        "name_de": "Konzentrierte Schwefelsaeure",
        "formula": "H2SO4",
        "state": "liquid",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 98.08,
        "density": 1.84,
        "default_concentration": 18.0,
        "pka": -3.0,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "oxidizer"],
        "description_en": "Concentrated sulfuric acid (18M). EXTREMELY DANGEROUS - highly corrosive, dehydrating agent.",
        "description_de": "Konzentrierte Schwefelsaeure (18M). EXTREM GEFAEHRLICH - stark aetzend, Dehydratisierungsmittel.",
    },
    "nitric_acid_conc": {
        "id": "nitric_acid_conc",
        "name": "Concentrated Nitric Acid",
        "name_de": "Konzentrierte Salpetersaeure",
        "formula": "HNO3",
        "state": "liquid",
        "color": "#ffffdd",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 63.01,
        "density": 1.51,
        "default_concentration": 16.0,
        "pka": -1.4,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["corrosive", "oxidizer", "toxic"],
        "description_en": "Concentrated nitric acid (16M). EXTREMELY DANGEROUS - fuming, strongly oxidizing.",
        "description_de": "Konzentrierte Salpetersaeure (16M). EXTREM GEFAEHRLICH - rauchend, stark oxidierend.",
    },
    # ===== CRYSTALLIZATION =====
    "alum": {
        "id": "alum",
        "name": "Potassium Alum",
        "name_de": "Kaliumalaun",
        "formula": "KAl(SO4)2",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 258.21,
        "density": 1.72,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 14.0,
        "hazard": [],
        "description_en": "Potassium aluminum sulfate; forms beautiful octahedral crystals when grown from solution.",
        "description_de": "Kaliumaluminiumsulfat; bildet schoene oktaedrische Kristalle beim Zuechten aus Loesung.",
    },
    "copper_sulfate_solid": {
        "id": "copper_sulfate_solid",
        "name": "Copper Sulfate Pentahydrate",
        "name_de": "Kupfersulfat-Pentahydrat",
        "formula": "CuSO4*5H2O",
        "state": "solid",
        "color": "#3399ff",
        "color_solid": "#3399ff",
        "category": "salt",
        "molar_mass": 249.69,
        "density": 2.28,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 31.6,
        "hazard": ["irritant", "toxic"],
        "description_en": "Hydrated copper sulfate; vivid blue crystals used for crystal growing and as a fungicide.",
        "description_de": "Hydratisiertes Kupfersulfat; leuchtend blaue Kristalle zum Kristallzuechten und als Fungizid.",
    },
    "sodium_thiosulfate": {
        "id": "sodium_thiosulfate",
        "name": "Sodium Thiosulfate",
        "name_de": "Natriumthiosulfat",
        "formula": "Na2S2O3",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "salt",
        "molar_mass": 158.11,
        "density": 1.67,
        "default_concentration": 0.5,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 70.0,
        "hazard": [],
        "description_en": "Photographer's hypo; supersaturates easily, crystallizes dramatically when seeded.",
        "description_de": "Fixiersalz der Fotografie; uebersaettigt leicht, kristallisiert dramatisch beim Impfen.",
    },
    "potassium_dichromate": {
        "id": "potassium_dichromate",
        "name": "Potassium Dichromate",
        "name_de": "Kaliumdichromat",
        "formula": "K2Cr2O7",
        "state": "solid",
        "color": "#ff6600",
        "color_solid": "#ff6600",
        "category": "oxidizer",
        "molar_mass": 294.18,
        "density": 2.68,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 12.5,
        "hazard": ["toxic", "oxidizer", "irritant"],
        "description_en": "A powerful orange oxidizer; TOXIC and carcinogenic. Used in redox titrations.",
        "description_de": "Ein starkes oranges Oxidationsmittel; GIFTIG und krebserregend. Verwendet in Redox-Titrationen.",
    },
    # ===== POLYMER CHEMISTRY =====
    "sodium_silicate": {
        "id": "sodium_silicate",
        "name": "Sodium Silicate (Water Glass)",
        "name_de": "Natriumsilikat (Wasserglas)",
        "formula": "Na2SiO3",
        "state": "aqueous",
        "color": "#f0f0f0",
        "color_solid": None,
        "category": "salt",
        "molar_mass": 122.06,
        "density": 1.39,
        "default_concentration": 3.0,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["irritant"],
        "description_en": "A viscous alkaline silicate solution; makes silica gel with acid, chemical gardens with metal salts.",
        "description_de": "Eine zaehfluessige alkalische Silikatloesung; bildet mit Saeure Kieselgel, mit Metallsalzen chemische Gaerten.",
    },
    "borax": {
        "id": "borax",
        "name": "Borax",
        "name_de": "Borax",
        "formula": "Na2B4O7",
        "state": "solid",
        "color": "#ffffff",
        "color_solid": "#ffffff",
        "category": "base",
        "molar_mass": 201.22,
        "density": 1.73,
        "default_concentration": 0.1,
        "pka": None,
        "pkb": 4.8,
        "solubility_g_per_100ml": 6.0,
        "hazard": ["irritant"],
        "description_en": "Sodium borate; cross-links with PVA glue to make slime, used in buffer solutions.",
        "description_de": "Natriumborat; vernetzt mit PVA-Kleber zu Schleim, verwendet in Pufferloesungen.",
    },
    "pva_glue": {
        "id": "pva_glue",
        "name": "PVA Glue",
        "name_de": "PVA-Kleber",
        "formula": "(C4H6O2)n",
        "state": "liquid",
        "color": "#ffffff",
        "color_solid": None,
        "category": "organic",
        "molar_mass": 86000.0,
        "density": 1.19,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Polyvinyl acetate glue; cross-links with borax to form stretchy slime.",
        "description_de": "Polyvinylacetat-Kleber; vernetzt mit Borax zu dehnbarem Schleim.",
    },
    "vinegar": {
        "id": "vinegar",
        "name": "Vinegar (5% Acetic Acid)",
        "name_de": "Essig (5% Essigsaeure)",
        "formula": "CH3COOH",
        "state": "aqueous",
        "color": "#f8f8e8",
        "color_solid": None,
        "category": "acid",
        "molar_mass": 60.05,
        "density": 1.01,
        "default_concentration": 0.83,
        "pka": 4.76,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Household vinegar (5% acetic acid); a safe, mild acid for experiments.",
        "description_de": "Haushaltsessig (5% Essigsaeure); eine sichere, milde Saeure fuer Experimente.",
    },
    # ===== THERMITE / ENERGETIC (educational) =====
    "iron_oxide": {
        "id": "iron_oxide",
        "name": "Iron(III) Oxide (Rust)",
        "name_de": "Eisen(III)-oxid (Rost)",
        "formula": "Fe2O3",
        "state": "solid",
        "color": "#884422",
        "color_solid": "#884422",
        "category": "salt",
        "molar_mass": 159.69,
        "density": 5.24,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": [],
        "description_en": "Red-brown iron oxide (rust); thermite component with aluminium powder.",
        "description_de": "Rotbraunes Eisenoxid (Rost); Thermitkomponente mit Aluminiumpulver.",
    },
    "aluminum_powder": {
        "id": "aluminum_powder",
        "name": "Aluminium Powder",
        "name_de": "Aluminiumpulver",
        "formula": "Al",
        "state": "solid",
        "color": "#c0c0c0",
        "color_solid": "#c0c0c0",
        "category": "metal",
        "molar_mass": 26.98,
        "density": 2.70,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": ["flammable"],
        "description_en": "Fine aluminium powder; thermite component, burns brightly. FLAMMABLE.",
        "description_de": "Feines Aluminiumpulver; Thermitkomponente, brennt hell. ENTZUENDLICH.",
    },
    # ===== PURE ELEMENTS - NONMETALS (SOLID) =====
    "sulfur": {
        "id": "sulfur",
        "name": "Sulfur",
        "name_de": "Schwefel",
        "formula": "S8",
        "state": "solid",
        "color": "#cccc00",
        "color_solid": "#cccc00",
        "category": "nonmetal",
        "molar_mass": 256.52,
        "density": 2.07,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": ["flammable"],
        "description_en": "Yellow crystalline solid, burns with blue flame producing SO2.",
        "description_de": "Gelber kristalliner Feststoff, verbrennt mit blauer Flamme zu SO2.",
    },
    "carbon": {
        "id": "carbon",
        "name": "Carbon (graphite)",
        "name_de": "Kohlenstoff (Graphit)",
        "formula": "C",
        "state": "solid",
        "color": "#333333",
        "color_solid": "#333333",
        "category": "nonmetal",
        "molar_mass": 12.01,
        "density": 2.27,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": [],
        "description_en": "Allotrope of carbon, conducts electricity. Used in pencils and electrodes.",
        "description_de": "Kohlenstoff-Allotrop, leitet Strom. Verwendet in Bleistiften und Elektroden.",
    },
    "phosphorus_red": {
        "id": "phosphorus_red",
        "name": "Phosphorus (red)",
        "name_de": "Phosphor (rot)",
        "formula": "P",
        "state": "solid",
        "color": "#cc3333",
        "color_solid": "#cc3333",
        "category": "nonmetal",
        "molar_mass": 30.97,
        "density": 2.34,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": ["flammable"],
        "description_en": "Stable allotrope of phosphorus, used in match heads. Less reactive than white phosphorus.",
        "description_de": "Stabile Phosphor-Modifikation, verwendet in Zuendholzkoepfen. Weniger reaktiv als weisser Phosphor.",
    },
    "iodine_solid": {
        "id": "iodine_solid",
        "name": "Iodine (solid)",
        "name_de": "Iod (fest)",
        "formula": "I2",
        "state": "solid",
        "color": "#330033",
        "color_solid": "#330033",
        "category": "halogen",
        "molar_mass": 253.81,
        "density": 4.93,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.03,
        "hazard": ["irritant", "toxic"],
        "description_en": "Purple-black crystalline solid that sublimes to violet vapor. Antiseptic.",
        "description_de": "Purpur-schwarzer kristalliner Feststoff, sublimiert zu violettem Dampf. Antiseptikum.",
    },
    "silicon": {
        "id": "silicon",
        "name": "Silicon",
        "name_de": "Silicium",
        "formula": "Si",
        "state": "solid",
        "color": "#888899",
        "color_solid": "#888899",
        "category": "metalloid",
        "molar_mass": 28.09,
        "density": 2.33,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.0,
        "hazard": [],
        "description_en": "Semiconductor, second most abundant element in Earth's crust. Basis of computer chips.",
        "description_de": "Halbleiter, zweithaeufigstes Element der Erdkruste. Grundlage von Computerchips.",
    },
    # ===== PURE ELEMENTS - NONMETALS (GAS/LIQUID) =====
    "bromine": {
        "id": "bromine",
        "name": "Bromine",
        "name_de": "Brom",
        "formula": "Br2",
        "state": "liquid",
        "color": "#883300",
        "color_solid": None,
        "category": "halogen",
        "molar_mass": 159.81,
        "density": 3.10,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 3.41,
        "hazard": ["corrosive", "toxic"],
        "description_en": "Red-brown fuming liquid, one of two elements liquid at room temperature. Highly corrosive.",
        "description_de": "Rotbraune rauchende Fluessigkeit, eines von zwei Elementen die bei Raumtemperatur fluessig sind. Stark aetzend.",
    },
    "oxygen_gas": {
        "id": "oxygen_gas",
        "name": "Oxygen (gas)",
        "name_de": "Sauerstoff (Gas)",
        "formula": "O2",
        "state": "gas",
        "color": "#e0e0ff",
        "color_solid": None,
        "category": "nonmetal",
        "molar_mass": 32.00,
        "density": 0.001429,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.004,
        "hazard": ["oxidizer"],
        "description_en": "Colorless gas that supports combustion. Essential for aerobic respiration.",
        "description_de": "Farbloses Gas, das Verbrennung unterstuetzt. Essentiell fuer aerobe Atmung.",
    },
    "hydrogen_gas": {
        "id": "hydrogen_gas",
        "name": "Hydrogen (gas)",
        "name_de": "Wasserstoff (Gas)",
        "formula": "H2",
        "state": "gas",
        "color": "#f0f0ff",
        "color_solid": None,
        "category": "nonmetal",
        "molar_mass": 2.016,
        "density": 0.00008988,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.00016,
        "hazard": ["flammable"],
        "description_en": "Lightest element, explosive when mixed with air. Used in fuel cells.",
        "description_de": "Leichtestes Element, explosiv im Gemisch mit Luft. Verwendet in Brennstoffzellen.",
    },
    "nitrogen_gas": {
        "id": "nitrogen_gas",
        "name": "Nitrogen (gas)",
        "name_de": "Stickstoff (Gas)",
        "formula": "N2",
        "state": "gas",
        "color": "#e0e0e0",
        "color_solid": None,
        "category": "nonmetal",
        "molar_mass": 28.01,
        "density": 0.001251,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.002,
        "hazard": [],
        "description_en": "Inert diatomic gas, makes up 78% of the atmosphere.",
        "description_de": "Inertes zweiatomiges Gas, macht 78% der Atmosphaere aus.",
    },
    "chlorine_gas": {
        "id": "chlorine_gas",
        "name": "Chlorine (gas)",
        "name_de": "Chlor (Gas)",
        "formula": "Cl2",
        "state": "gas",
        "color": "#aabb00",
        "color_solid": None,
        "category": "halogen",
        "molar_mass": 70.91,
        "density": 0.003214,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.729,
        "hazard": ["toxic", "corrosive", "oxidizer"],
        "description_en": "Yellow-green toxic gas with a pungent smell. Used for water purification and in PVC production.",
        "description_de": "Gelbgruenes giftiges Gas mit stechendem Geruch. Verwendet zur Wasseraufbereitung und PVC-Herstellung.",
    },
    "carbon_dioxide": {
        "id": "carbon_dioxide",
        "name": "Carbon Dioxide",
        "name_de": "Kohlenstoffdioxid",
        "formula": "CO2",
        "state": "gas",
        "color": "#e0e0e0",
        "color_solid": None,
        "category": "nonmetal",
        "molar_mass": 44.01,
        "density": 0.001977,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": 0.169,
        "hazard": [],
        "description_en": "Colorless gas, product of combustion and respiration. Turns limewater milky.",
        "description_de": "Farbloses Gas, Produkt von Verbrennung und Atmung. Truebt Kalkwasser.",
    },
    # ===== PURE ELEMENTS - ADDITIONAL METALS =====
    "tin_metal": {
        "id": "tin_metal",
        "name": "Tin (metal)",
        "name_de": "Zinn (Metall)",
        "formula": "Sn",
        "state": "solid",
        "color": "#c0c0c0",
        "color_solid": "#c0c0c0",
        "category": "metal",
        "molar_mass": 118.71,
        "density": 7.31,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "A silvery-white metal, resistant to corrosion. Used in tin cans and soldering alloys.",
        "description_de": "Ein silberweisses Metall, korrosionsbestaendig. Verwendet in Konservendosen und Loetzinn.",
    },
    "lead_metal": {
        "id": "lead_metal",
        "name": "Lead (metal)",
        "name_de": "Blei (Metall)",
        "formula": "Pb",
        "state": "solid",
        "color": "#777777",
        "color_solid": "#777777",
        "category": "metal",
        "molar_mass": 207.20,
        "density": 11.34,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["toxic"],
        "description_en": "A dense, soft grey metal. Toxic - causes lead poisoning. Used in batteries and radiation shielding.",
        "description_de": "Ein dichtes, weiches graues Metall. Giftig - verursacht Bleivergiftung. Verwendet in Batterien und Strahlenschutz.",
    },
    "calcium_metal": {
        "id": "calcium_metal",
        "name": "Calcium (metal)",
        "name_de": "Calcium (Metall)",
        "formula": "Ca",
        "state": "solid",
        "color": "#d0d0d0",
        "color_solid": "#d0d0d0",
        "category": "metal",
        "molar_mass": 40.08,
        "density": 1.55,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable", "corrosive"],
        "description_en": "A reactive alkaline earth metal that reacts with water producing hydrogen gas.",
        "description_de": "Ein reaktives Erdalkalimetall, das mit Wasser unter Wasserstoffbildung reagiert.",
    },
    "lithium_metal": {
        "id": "lithium_metal",
        "name": "Lithium (metal)",
        "name_de": "Lithium (Metall)",
        "formula": "Li",
        "state": "solid",
        "color": "#d8d8d8",
        "color_solid": "#d8d8d8",
        "category": "metal",
        "molar_mass": 6.94,
        "density": 0.534,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable", "corrosive"],
        "description_en": "Lightest metal, reacts with water. Used in rechargeable batteries and mood-stabilising medication.",
        "description_de": "Leichtestes Metall, reagiert mit Wasser. Verwendet in Akkus und stimmungsstabilisierender Medikation.",
    },
    "potassium_metal": {
        "id": "potassium_metal",
        "name": "Potassium (metal)",
        "name_de": "Kalium (Metall)",
        "formula": "K",
        "state": "solid",
        "color": "#c8c8c8",
        "color_solid": "#c8c8c8",
        "category": "metal",
        "molar_mass": 39.10,
        "density": 0.862,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["flammable", "corrosive"],
        "description_en": "Very reactive alkali metal that reacts violently with water, producing lilac flame.",
        "description_de": "Sehr reaktives Alkalimetall, reagiert heftig mit Wasser und erzeugt eine lila Flamme.",
    },
    "manganese_metal": {
        "id": "manganese_metal",
        "name": "Manganese (metal)",
        "name_de": "Mangan (Metall)",
        "formula": "Mn",
        "state": "solid",
        "color": "#888888",
        "color_solid": "#888888",
        "category": "metal",
        "molar_mass": 54.94,
        "density": 7.21,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "A hard, brittle grey metal. Essential trace element, used in steel alloys.",
        "description_de": "Ein hartes, sproedes graues Metall. Essentielles Spurenelement, verwendet in Stahllegierungen.",
    },
    "cobalt_metal": {
        "id": "cobalt_metal",
        "name": "Cobalt (metal)",
        "name_de": "Cobalt (Metall)",
        "formula": "Co",
        "state": "solid",
        "color": "#8888aa",
        "color_solid": "#8888aa",
        "category": "metal",
        "molar_mass": 58.93,
        "density": 8.90,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["toxic"],
        "description_en": "A hard grey metal with a bluish tinge. Used in magnets, batteries, and blue pigments.",
        "description_de": "Ein hartes graues Metall mit blaeulichem Schimmer. Verwendet in Magneten, Batterien und blauen Pigmenten.",
    },
    "nickel_metal": {
        "id": "nickel_metal",
        "name": "Nickel (metal)",
        "name_de": "Nickel (Metall)",
        "formula": "Ni",
        "state": "solid",
        "color": "#aaaaaa",
        "color_solid": "#aaaaaa",
        "category": "metal",
        "molar_mass": 58.69,
        "density": 8.91,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": ["irritant"],
        "description_en": "A silvery-white metal, corrosion-resistant. Used in coins, stainless steel, and nickel plating.",
        "description_de": "Ein silberweisses, korrosionsbestaendiges Metall. Verwendet in Muenzen, Edelstahl und Vernickelung.",
    },
    "chromium_metal": {
        "id": "chromium_metal",
        "name": "Chromium (metal)",
        "name_de": "Chrom (Metall)",
        "formula": "Cr",
        "state": "solid",
        "color": "#bbbbbb",
        "color_solid": "#bbbbbb",
        "category": "metal",
        "molar_mass": 52.00,
        "density": 7.19,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "A hard, lustrous silvery metal. Used in chrome plating and stainless steel.",
        "description_de": "Ein hartes, glaenzendes silbriges Metall. Verwendet in Verchromung und Edelstahl.",
    },
    "tungsten": {
        "id": "tungsten",
        "name": "Tungsten (metal)",
        "name_de": "Wolfram (Metall)",
        "formula": "W",
        "state": "solid",
        "color": "#999999",
        "color_solid": "#999999",
        "category": "metal",
        "molar_mass": 183.84,
        "density": 19.25,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Highest melting point of all elements (3422 C). Used in light bulb filaments and cutting tools.",
        "description_de": "Hoechster Schmelzpunkt aller Elemente (3422 C). Verwendet in Gluehlampen und Schneidwerkzeugen.",
    },
    "titanium": {
        "id": "titanium",
        "name": "Titanium (metal)",
        "name_de": "Titan (Metall)",
        "formula": "Ti",
        "state": "solid",
        "color": "#b0b0c0",
        "color_solid": "#b0b0c0",
        "category": "metal",
        "molar_mass": 47.87,
        "density": 4.51,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Strong, lightweight, corrosion-resistant metal. Used in aerospace, implants, and titanium dioxide pigment.",
        "description_de": "Starkes, leichtes, korrosionsbestaendiges Metall. Verwendet in Luft-/Raumfahrt, Implantaten und Titandioxid-Pigment.",
    },
    "silver_metal": {
        "id": "silver_metal",
        "name": "Silver (metal)",
        "name_de": "Silber (Metall)",
        "formula": "Ag",
        "state": "solid",
        "color": "#c0c0c0",
        "color_solid": "#c0c0c0",
        "category": "metal",
        "molar_mass": 107.87,
        "density": 10.49,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Best conductor of electricity. Used in jewellery, photography, and electronics.",
        "description_de": "Bester elektrischer Leiter. Verwendet in Schmuck, Fotografie und Elektronik.",
    },
    "gold_metal": {
        "id": "gold_metal",
        "name": "Gold (metal)",
        "name_de": "Gold (Metall)",
        "formula": "Au",
        "state": "solid",
        "color": "#ffcc00",
        "color_solid": "#ffcc00",
        "category": "metal",
        "molar_mass": 196.97,
        "density": 19.30,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Noble metal that doesn't react with most chemicals. Dissolved only by aqua regia.",
        "description_de": "Edelmetall, das mit den meisten Chemikalien nicht reagiert. Nur in Koenigswasser loeslich.",
    },
    "platinum_metal": {
        "id": "platinum_metal",
        "name": "Platinum (metal)",
        "name_de": "Platin (Metall)",
        "formula": "Pt",
        "state": "solid",
        "color": "#d0d0d0",
        "color_solid": "#d0d0d0",
        "category": "metal",
        "molar_mass": 195.08,
        "density": 21.45,
        "default_concentration": None,
        "pka": None,
        "pkb": None,
        "solubility_g_per_100ml": None,
        "hazard": [],
        "description_en": "Noble metal, excellent catalyst. Used in catalytic converters, jewellery, and laboratory equipment.",
        "description_de": "Edelmetall, hervorragender Katalysator. Verwendet in Katalysatoren, Schmuck und Laborgeraeten.",
    },
}

# ---------------------------------------------------------------------------
# ION DISSOCIATION TABLE
# Maps chemical id -> {"cation": (formula, charge, count), "anion": (formula, charge, count)}
# ---------------------------------------------------------------------------

_ION_TABLE: dict[str, dict] = {
    "hcl":       {"cation": ("H+", 1, 1),   "anion": ("Cl-", 1, 1)},
    "h2so4":     {"cation": ("H+", 1, 2),   "anion": ("SO4^2-", 2, 1)},
    "hno3":      {"cation": ("H+", 1, 1),   "anion": ("NO3-", 1, 1)},
    "ch3cooh":   {"cation": ("H+", 1, 1),   "anion": ("CH3COO-", 1, 1)},
    "h3po4":     {"cation": ("H+", 1, 3),   "anion": ("PO4^3-", 3, 1)},
    "hbr":       {"cation": ("H+", 1, 1),   "anion": ("Br-", 1, 1)},
    "citric_acid": {"cation": ("H+", 1, 3), "anion": ("C6H5O7^3-", 3, 1)},
    "naoh":      {"cation": ("Na+", 1, 1),  "anion": ("OH-", 1, 1)},
    "koh":       {"cation": ("K+", 1, 1),   "anion": ("OH-", 1, 1)},
    "nh3":       {"cation": ("NH4+", 1, 1), "anion": ("OH-", 1, 1)},
    "ca_oh_2":   {"cation": ("Ca^2+", 2, 1), "anion": ("OH-", 1, 2)},
    "na2co3":    {"cation": ("Na+", 1, 2),  "anion": ("CO3^2-", 2, 1)},
    "nahco3":    {"cation": ("Na+", 1, 1),  "anion": ("HCO3-", 1, 1)},
    "nacl":      {"cation": ("Na+", 1, 1),  "anion": ("Cl-", 1, 1)},
    "cuso4":     {"cation": ("Cu^2+", 2, 1), "anion": ("SO4^2-", 2, 1)},
    "agno3":     {"cation": ("Ag+", 1, 1),  "anion": ("NO3-", 1, 1)},
    "bacl2":     {"cation": ("Ba^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "fecl3":     {"cation": ("Fe^3+", 3, 1), "anion": ("Cl-", 1, 3)},
    "na2s":      {"cation": ("Na+", 1, 2),  "anion": ("S^2-", 2, 1)},
    "pb_no3_2":  {"cation": ("Pb^2+", 2, 1), "anion": ("NO3-", 1, 2)},
    "k2cro4":    {"cation": ("K+", 1, 2),   "anion": ("CrO4^2-", 2, 1)},
    "ki":        {"cation": ("K+", 1, 1),   "anion": ("I-", 1, 1)},
    "nabr":      {"cation": ("Na+", 1, 1),  "anion": ("Br-", 1, 1)},
    "znso4":     {"cation": ("Zn^2+", 2, 1), "anion": ("SO4^2-", 2, 1)},
    "kcl":       {"cation": ("K+", 1, 1),   "anion": ("Cl-", 1, 1)},
    "feso4":     {"cation": ("Fe^2+", 2, 1), "anion": ("SO4^2-", 2, 1)},
    "cucl2":     {"cation": ("Cu^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "nh4cl":     {"cation": ("NH4+", 1, 1), "anion": ("Cl-", 1, 1)},
    "na2so4":    {"cation": ("Na+", 1, 2),  "anion": ("SO4^2-", 2, 1)},
    "caco3":     {"cation": ("Ca^2+", 2, 1), "anion": ("CO3^2-", 2, 1)},
    "kmno4":     {"cation": ("K+", 1, 1),   "anion": ("MnO4-", 1, 1)},
    "cocl2":     {"cation": ("Co^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "nicl2":     {"cation": ("Ni^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "crcl3":     {"cation": ("Cr^3+", 3, 1), "anion": ("Cl-", 1, 3)},
    "mnso4":     {"cation": ("Mn^2+", 2, 1), "anion": ("SO4^2-", 2, 1)},
    "sncl2":     {"cation": ("Sn^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "bi_no3_3":  {"cation": ("Bi^3+", 3, 1), "anion": ("NO3-", 1, 3)},
    "fecl2":     {"cation": ("Fe^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "na2so3":    {"cation": ("Na+", 1, 2),   "anion": ("SO3^2-", 2, 1)},
    "oxalic_acid": {"cation": ("H+", 1, 2),  "anion": ("C2O4^2-", 2, 1)},
    "naclo":     {"cation": ("Na+", 1, 1),   "anion": ("ClO-", 1, 1)},
    "kclo3":     {"cation": ("K+", 1, 1),    "anion": ("ClO3-", 1, 1)},
    # New salts
    "mncl2":     {"cation": ("Mn^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "cr2_so4_3": {"cation": ("Cr^3+", 3, 2), "anion": ("SO4^2-", 2, 3)},
    "cu_no3_2":  {"cation": ("Cu^2+", 2, 1), "anion": ("NO3-", 1, 2)},
    "zncl2":     {"cation": ("Zn^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "alcl3":     {"cation": ("Al^3+", 3, 1), "anion": ("Cl-", 1, 3)},
    "febr3":     {"cation": ("Fe^3+", 3, 1), "anion": ("Br-", 1, 3)},
    "cdcl2":     {"cation": ("Cd^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "hgcl2":     {"cation": ("Hg^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "sncl4":     {"cation": ("Sn^4+", 4, 1), "anion": ("Cl-", 1, 4)},
    "na2cro4":   {"cation": ("Na+", 1, 2),   "anion": ("CrO4^2-", 2, 1)},
    "k2so4":     {"cation": ("K+", 1, 2),    "anion": ("SO4^2-", 2, 1)},
    "nh4_2so4":  {"cation": ("NH4+", 1, 2),  "anion": ("SO4^2-", 2, 1)},
    "cabr2":     {"cation": ("Ca^2+", 2, 1), "anion": ("Br-", 1, 2)},
    "srcl2":     {"cation": ("Sr^2+", 2, 1), "anion": ("Cl-", 1, 2)},
    "na3po4":    {"cation": ("Na+", 1, 3),   "anion": ("PO4^3-", 3, 1)},
    # New acids
    "hf":        {"cation": ("H+", 1, 1),    "anion": ("F-", 1, 1)},
    "tartaric_acid": {"cation": ("H+", 1, 2), "anion": ("C4H4O6^2-", 2, 1)},
    "benzoic_acid":  {"cation": ("H+", 1, 1), "anion": ("C7H5O2-", 1, 1)},
    "salicylic_acid": {"cation": ("H+", 1, 1), "anion": ("C7H5O3-", 1, 1)},
    "so2_solution":  {"cation": ("H+", 1, 2), "anion": ("SO3^2-", 2, 1)},
    # Thiocyanate salt
    "kscn":      {"cation": ("K+", 1, 1),    "anion": ("SCN-", 1, 1)},
    "sodium_acetate": {"cation": ("Na+", 1, 1), "anion": ("CH3COO-", 1, 1)},
    # New bases
    "lioh":      {"cation": ("Li+", 1, 1),   "anion": ("OH-", 1, 1)},
    "ba_oh_2":   {"cation": ("Ba^2+", 2, 1), "anion": ("OH-", 1, 2)},
    "mg_oh_2":   {"cation": ("Mg^2+", 2, 1), "anion": ("OH-", 1, 2)},
    "naoch3":    {"cation": ("Na+", 1, 1),    "anion": ("OCH3-", 1, 1)},
    # New chemicals ion entries
    "fehling_a": {"cation": ("Cu^2+", 2, 1), "anion": ("SO4^2-", 2, 1)},
    "cuso4_conc": {"cation": ("Cu^2+", 2, 1), "anion": ("SO4^2-", 2, 1)},
    "znso4_conc": {"cation": ("Zn^2+", 2, 1), "anion": ("SO4^2-", 2, 1)},
    "agno3_conc": {"cation": ("Ag+", 1, 1), "anion": ("NO3-", 1, 1)},
    "lead_acetate": {"cation": ("Pb^2+", 2, 1), "anion": ("CH3COO-", 1, 2)},
    "sodium_thiosulfate": {"cation": ("Na+", 1, 2), "anion": ("S2O3^2-", 2, 1)},
    "potassium_dichromate": {"cation": ("K+", 1, 2), "anion": ("Cr2O7^2-", 2, 1)},
    "alum": {"cation": ("K+", 1, 1), "anion": ("SO4^2-", 2, 1)},
    "copper_sulfate_solid": {"cation": ("Cu^2+", 2, 1), "anion": ("SO4^2-", 2, 1)},
    "sodium_silicate": {"cation": ("Na+", 1, 2), "anion": ("SiO3^2-", 2, 1)},
    "sodium_carbonate_solution": {"cation": ("Na+", 1, 2), "anion": ("CO3^2-", 2, 1)},
    "dilute_hcl": {"cation": ("H+", 1, 1), "anion": ("Cl-", 1, 1)},
    "vinegar": {"cation": ("H+", 1, 1), "anion": ("CH3COO-", 1, 1)},
    "sulfuric_acid_conc": {"cation": ("H+", 1, 2), "anion": ("SO4^2-", 2, 1)},
    "nitric_acid_conc": {"cation": ("H+", 1, 1), "anion": ("NO3-", 1, 1)},
    "limewater": {"cation": ("Ca^2+", 2, 1), "anion": ("OH-", 1, 2)},
    "barium_hydroxide": {"cation": ("Ba^2+", 2, 1), "anion": ("OH-", 1, 2)},
    "sodium_hydroxide_dilute": {"cation": ("Na+", 1, 1), "anion": ("OH-", 1, 1)},
    "ammonium_hydroxide": {"cation": ("NH4+", 1, 1), "anion": ("OH-", 1, 1)},
    "borax": {"cation": ("Na+", 1, 2), "anion": ("B4O7^2-", 2, 1)},
}


# ---------------------------------------------------------------------------
# ACTIVITY SERIES  (higher index = more reactive)
# ---------------------------------------------------------------------------

ACTIVITY_SERIES: dict[str, int] = {
    "Li": 12, "K": 11, "Ba": 10, "Sr": 9.5, "Ca": 9, "Na": 8,
    "Mg": 7, "Al": 6, "Ti": 5.5, "Mn": 5, "Zn": 4, "Cr": 3, "Fe": 2, "Cd": 1.5, "Co": 1, "Ni": 0,
    "Sn": -1, "Pb": -2, "W": -2.5, "H": -3, "Bi": -4, "Cu": -5, "Hg": -5.5, "Ag": -6,
    "Pt": -7, "Au": -8,
}

# Map metal chemical ids to their element symbol and valence
_METAL_INFO: dict[str, tuple[str, int]] = {
    "na_metal": ("Na", 1),
    "mg_metal": ("Mg", 2),
    "zn_metal": ("Zn", 2),
    "fe_metal": ("Fe", 2),
    "cu_metal": ("Cu", 2),
    "al_metal": ("Al", 3),
    "tin_metal": ("Sn", 2),
    "lead_metal": ("Pb", 2),
    "calcium_metal": ("Ca", 2),
    "lithium_metal": ("Li", 1),
    "potassium_metal": ("K", 1),
    "manganese_metal": ("Mn", 2),
    "cobalt_metal": ("Co", 2),
    "nickel_metal": ("Ni", 2),
    "chromium_metal": ("Cr", 3),
    "titanium": ("Ti", 4),
    "silver_metal": ("Ag", 1),
    "gold_metal": ("Au", 3),
    "platinum_metal": ("Pt", 4),
    "tungsten": ("W", 6),
}


# ---------------------------------------------------------------------------
# SOLUBILITY RULES
# Returns True if the compound is soluble in water.
# ---------------------------------------------------------------------------

def _is_soluble(cation: str, anion: str) -> bool:
    """
    Apply common solubility rules for ionic compounds in water.
    cation/anion are simplified strings like 'Na+', 'Cl-', 'SO4^2-', etc.
    """
    # Rule 1: All alkali metal salts and ammonium salts are soluble.
    if cation in ("Na+", "K+", "Li+", "NH4+", "Rb+", "Cs+"):
        return True

    # Rule 2: All nitrate, acetate, and perchlorate salts are soluble.
    if anion in ("NO3-", "CH3COO-", "ClO4-"):
        return True

    # Rule 3: Most chloride, bromide, and iodide salts are soluble.
    if anion in ("Cl-", "Br-", "I-"):
        if cation in ("Ag+", "Pb^2+", "Hg2^2+"):
            return False
        return True

    # Rule 4: Most sulfate salts are soluble.
    if anion == "SO4^2-":
        if cation in ("Ba^2+", "Pb^2+", "Ca^2+", "Sr^2+", "Hg2^2+"):
            return False
        return True

    # Rule 5: Most hydroxide salts are insoluble.
    if anion == "OH-":
        if cation in ("Na+", "K+", "Li+", "Ba^2+", "Ca^2+", "Sr^2+", "NH4+"):
            return True
        return False

    # Rule 6: Most sulfide salts are insoluble.
    if anion == "S^2-":
        if cation in ("Na+", "K+", "Li+", "NH4+", "Ca^2+", "Ba^2+", "Mg^2+"):
            return True
        return False

    # Rule 7: Most carbonate and phosphate salts are insoluble.
    if anion in ("CO3^2-", "PO4^3-", "HCO3-"):
        if cation in ("Na+", "K+", "Li+", "NH4+"):
            return True
        # HCO3- salts of Ca, Mg are slightly soluble
        if anion == "HCO3-" and cation in ("Ca^2+", "Mg^2+"):
            return True
        return False

    # Rule 8: Most chromate salts are insoluble.
    if anion == "CrO4^2-":
        if cation in ("Na+", "K+", "Li+", "NH4+", "Mg^2+", "Ca^2+"):
            return True
        return False

    # Default: assume soluble
    return True


# ---------------------------------------------------------------------------
# PRECIPITATE COLORS
# ---------------------------------------------------------------------------

_PRECIPITATE_COLORS: dict[str, dict] = {
    # (cation, anion) -> {name, formula, color_hex}
    ("Ag+", "Cl-"):      {"name": "Silver Chloride",      "formula": "AgCl",     "color": "#ffffff"},
    ("Ag+", "Br-"):      {"name": "Silver Bromide",       "formula": "AgBr",     "color": "#ffffcc"},
    ("Ag+", "I-"):       {"name": "Silver Iodide",        "formula": "AgI",      "color": "#ffff66"},
    ("Ag+", "CrO4^2-"):  {"name": "Silver Chromate",      "formula": "Ag2CrO4",  "color": "#993300"},
    ("Ag+", "SO4^2-"):   {"name": "Silver Sulfate",       "formula": "Ag2SO4",   "color": "#ffffff"},
    ("Pb^2+", "Cl-"):    {"name": "Lead(II) Chloride",    "formula": "PbCl2",    "color": "#ffffff"},
    ("Pb^2+", "I-"):     {"name": "Lead(II) Iodide",      "formula": "PbI2",     "color": "#ffcc00"},
    ("Pb^2+", "SO4^2-"): {"name": "Lead(II) Sulfate",     "formula": "PbSO4",    "color": "#ffffff"},
    ("Pb^2+", "S^2-"):   {"name": "Lead(II) Sulfide",     "formula": "PbS",      "color": "#000000"},
    ("Pb^2+", "CrO4^2-"):{"name": "Lead(II) Chromate",    "formula": "PbCrO4",   "color": "#ffcc00"},
    ("Ba^2+", "SO4^2-"): {"name": "Barium Sulfate",       "formula": "BaSO4",    "color": "#ffffff"},
    ("Ba^2+", "CO3^2-"): {"name": "Barium Carbonate",     "formula": "BaCO3",    "color": "#ffffff"},
    ("Ca^2+", "CO3^2-"): {"name": "Calcium Carbonate",    "formula": "CaCO3",    "color": "#ffffff"},
    ("Ca^2+", "SO4^2-"): {"name": "Calcium Sulfate",      "formula": "CaSO4",    "color": "#ffffff"},
    ("Cu^2+", "OH-"):    {"name": "Copper(II) Hydroxide", "formula": "Cu(OH)2",  "color": "#0066ff"},
    ("Cu^2+", "S^2-"):   {"name": "Copper(II) Sulfide",   "formula": "CuS",      "color": "#000000"},
    ("Cu^2+", "CO3^2-"): {"name": "Copper(II) Carbonate", "formula": "CuCO3",    "color": "#009966"},
    ("Fe^2+", "OH-"):    {"name": "Iron(II) Hydroxide",   "formula": "Fe(OH)2",  "color": "#336633"},
    ("Fe^2+", "S^2-"):   {"name": "Iron(II) Sulfide",     "formula": "FeS",      "color": "#000000"},
    ("Fe^3+", "OH-"):    {"name": "Iron(III) Hydroxide",  "formula": "Fe(OH)3",  "color": "#993300"},
    ("Zn^2+", "OH-"):    {"name": "Zinc Hydroxide",       "formula": "Zn(OH)2",  "color": "#ffffff"},
    ("Zn^2+", "S^2-"):   {"name": "Zinc Sulfide",         "formula": "ZnS",      "color": "#ffffff"},
    ("Mg^2+", "OH-"):    {"name": "Magnesium Hydroxide",  "formula": "Mg(OH)2",  "color": "#ffffff"},
    ("Al^3+", "OH-"):    {"name": "Aluminum Hydroxide",   "formula": "Al(OH)3",  "color": "#ffffff"},
    ("Co^2+", "OH-"):    {"name": "Cobalt(II) Hydroxide", "formula": "Co(OH)2",  "color": "#3366cc"},
    ("Co^2+", "S^2-"):   {"name": "Cobalt(II) Sulfide",   "formula": "CoS",      "color": "#111111"},
    ("Ni^2+", "OH-"):    {"name": "Nickel(II) Hydroxide", "formula": "Ni(OH)2",  "color": "#44aa44"},
    ("Ni^2+", "S^2-"):   {"name": "Nickel(II) Sulfide",   "formula": "NiS",      "color": "#111111"},
    ("Mn^2+", "OH-"):    {"name": "Manganese(II) Hydroxide", "formula": "Mn(OH)2", "color": "#ffccdd"},
    ("Mn^2+", "S^2-"):   {"name": "Manganese(II) Sulfide","formula": "MnS",      "color": "#cc9966"},
    ("Sn^2+", "OH-"):    {"name": "Tin(II) Hydroxide",    "formula": "Sn(OH)2",  "color": "#ffffff"},
    ("Sn^2+", "S^2-"):   {"name": "Tin(II) Sulfide",      "formula": "SnS",      "color": "#333300"},
    ("Cr^3+", "OH-"):    {"name": "Chromium(III) Hydroxide", "formula": "Cr(OH)3", "color": "#336633"},
    ("Bi^3+", "OH-"):    {"name": "Bismuth(III) Hydroxide", "formula": "Bi(OH)3", "color": "#ffffff"},
    ("Bi^3+", "S^2-"):   {"name": "Bismuth(III) Sulfide", "formula": "Bi2S3",    "color": "#111111"},
    # New precipitates
    ("Cd^2+", "OH-"):    {"name": "Cadmium Hydroxide",    "formula": "Cd(OH)2",  "color": "#ffffff"},
    ("Cd^2+", "S^2-"):   {"name": "Cadmium Sulfide",      "formula": "CdS",      "color": "#ffcc00"},
    ("Cd^2+", "CO3^2-"): {"name": "Cadmium Carbonate",    "formula": "CdCO3",    "color": "#ffffff"},
    ("Hg^2+", "OH-"):    {"name": "Mercury(II) Oxide",    "formula": "HgO",      "color": "#cc6600"},
    ("Hg^2+", "S^2-"):   {"name": "Mercury(II) Sulfide",  "formula": "HgS",      "color": "#cc0000"},
    ("Hg^2+", "I-"):     {"name": "Mercury(II) Iodide",   "formula": "HgI2",     "color": "#cc0000"},
    ("Sr^2+", "SO4^2-"): {"name": "Strontium Sulfate",    "formula": "SrSO4",    "color": "#ffffff"},
    ("Sr^2+", "CO3^2-"): {"name": "Strontium Carbonate",  "formula": "SrCO3",    "color": "#ffffff"},
    ("Ca^2+", "PO4^3-"): {"name": "Calcium Phosphate",    "formula": "Ca3(PO4)2", "color": "#ffffff"},
    ("Ba^2+", "PO4^3-"): {"name": "Barium Phosphate",     "formula": "Ba3(PO4)2", "color": "#ffffff"},
    ("Pb^2+", "PO4^3-"): {"name": "Lead(II) Phosphate",   "formula": "Pb3(PO4)2", "color": "#ffffff"},
    ("Fe^3+", "PO4^3-"): {"name": "Iron(III) Phosphate",  "formula": "FePO4",    "color": "#ffffcc"},
    ("Sn^4+", "OH-"):    {"name": "Tin(IV) Hydroxide",    "formula": "Sn(OH)4",  "color": "#ffffff"},
    # New precipitates for expanded reactions
    ("Ba^2+", "CrO4^2-"): {"name": "Barium Chromate",    "formula": "BaCrO4",   "color": "#ffcc00"},
    ("Ca^2+", "C2O4^2-"): {"name": "Calcium Oxalate",    "formula": "CaC2O4",   "color": "#ffffff"},
}


# ---------------------------------------------------------------------------
# INDICATOR COLOR FUNCTIONS
# ---------------------------------------------------------------------------

def _indicator_color(indicator_id: str, ph: float) -> dict:
    """Return the color of an indicator at a given pH."""
    if indicator_id == "phenolphthalein":
        if ph < 8.2:
            return {"color": "#f0f0f0", "description_en": "colorless", "description_de": "farblos"}
        elif ph > 10.0:
            return {"color": "#ff66aa", "description_en": "deep pink/magenta", "description_de": "tiefpink/magenta"}
        else:
            return {"color": "#ffaacc", "description_en": "pale pink", "description_de": "blassrosa"}

    elif indicator_id == "methyl_orange":
        if ph < 3.1:
            return {"color": "#ff0000", "description_en": "red", "description_de": "rot"}
        elif ph > 4.4:
            return {"color": "#ffcc00", "description_en": "yellow", "description_de": "gelb"}
        else:
            return {"color": "#ff6600", "description_en": "orange", "description_de": "orange"}

    elif indicator_id == "litmus":
        if ph < 5.0:
            return {"color": "#cc0000", "description_en": "red", "description_de": "rot"}
        elif ph > 8.0:
            return {"color": "#0000cc", "description_en": "blue", "description_de": "blau"}
        else:
            return {"color": "#9966cc", "description_en": "purple", "description_de": "violett"}

    elif indicator_id == "universal_indicator":
        if ph < 2:
            return {"color": "#ff0000", "description_en": "red", "description_de": "rot"}
        elif ph < 4:
            return {"color": "#ff6600", "description_en": "orange", "description_de": "orange"}
        elif ph < 6:
            return {"color": "#ffcc00", "description_en": "yellow", "description_de": "gelb"}
        elif ph < 7.5:
            return {"color": "#00cc00", "description_en": "green", "description_de": "gruen"}
        elif ph < 9:
            return {"color": "#0066cc", "description_en": "blue", "description_de": "blau"}
        elif ph < 11:
            return {"color": "#3300cc", "description_en": "indigo", "description_de": "indigo"}
        else:
            return {"color": "#6600cc", "description_en": "violet", "description_de": "violett"}

    elif indicator_id == "bromothymol_blue":
        if ph < 6.0:
            return {"color": "#cccc00", "description_en": "yellow", "description_de": "gelb"}
        elif ph > 7.6:
            return {"color": "#0000cc", "description_en": "blue", "description_de": "blau"}
        else:
            return {"color": "#00aa00", "description_en": "green", "description_de": "gruen"}

    elif indicator_id == "congo_red":
        if ph < 3.0:
            return {"color": "#0000cc", "description_en": "blue", "description_de": "blau"}
        elif ph > 5.0:
            return {"color": "#cc0000", "description_en": "red", "description_de": "rot"}
        else:
            return {"color": "#663366", "description_en": "violet", "description_de": "violett"}

    elif indicator_id == "fluorescein":
        if ph < 4.0:
            return {"color": "#ff6600", "description_en": "orange (non-fluorescent)", "description_de": "orange (nicht fluoreszierend)"}
        else:
            return {"color": "#88ff00", "description_en": "yellow-green (fluorescent)", "description_de": "gelb-gruen (fluoreszierend)"}

    return {"color": "#f0f0f0", "description_en": "unknown", "description_de": "unbekannt"}


# ---------------------------------------------------------------------------
# STRONG / WEAK CLASSIFICATION
# ---------------------------------------------------------------------------

_STRONG_ACIDS = {"hcl", "h2so4", "hno3", "hbr", "hcl_gas", "dilute_hcl",
                 "sulfuric_acid_conc", "nitric_acid_conc"}
_STRONG_BASES = {"naoh", "koh", "ca_oh_2", "lioh", "ba_oh_2", "naoch3",
                 "sodium_hydroxide_dilute", "limewater", "barium_hydroxide"}
_WEAK_ACIDS = {"ch3cooh", "h3po4", "citric_acid", "oxalic_acid", "hf",
               "tartaric_acid", "benzoic_acid", "salicylic_acid", "so2_solution",
               "phenol", "vinegar", "vitamin_c"}
_WEAK_BASES = {"nh3", "nahco3", "na2co3", "mg_oh_2", "nh3_gas", "aniline",
               "ammonium_hydroxide", "sodium_carbonate_solution", "borax",
               "fehling_b"}

_ACID_IDS = _STRONG_ACIDS | _WEAK_ACIDS
_BASE_IDS = _STRONG_BASES | _WEAK_BASES

# Carbonates and bicarbonates (react with acids to produce CO2)
_CARBONATE_IDS = {"na2co3", "nahco3", "caco3", "sodium_carbonate_solution"}
# Sulfides (react with acids to produce H2S)
_SULFIDE_IDS = {"na2s"}


def _is_acid(chem_id: str) -> bool:
    return chem_id in _ACID_IDS


def _is_base(chem_id: str) -> bool:
    return chem_id in _BASE_IDS


def _is_metal(chem_id: str) -> bool:
    return chem_id in _METAL_INFO


# ---------------------------------------------------------------------------
# pH CALCULATION HELPERS
# ---------------------------------------------------------------------------

def _calc_strong_acid_ph(total_h_mol: float, volume_l: float) -> float:
    if volume_l <= 0:
        return 7.0
    conc = total_h_mol / volume_l
    if conc <= 0:
        return 7.0
    return max(0.0, -math.log10(conc))


def _calc_strong_base_ph(total_oh_mol: float, volume_l: float) -> float:
    if volume_l <= 0:
        return 7.0
    conc = total_oh_mol / volume_l
    if conc <= 0:
        return 7.0
    poh = max(0.0, -math.log10(conc))
    return min(14.0, 14.0 - poh)


def _calc_weak_acid_ph(conc: float, pka: float) -> float:
    if conc <= 0 or pka is None:
        return 7.0
    ka = 10 ** (-pka)
    # Henderson-Hasselbalch: [H+] = sqrt(Ka * C) for weak acid alone
    h = math.sqrt(ka * conc)
    if h <= 0:
        return 7.0
    return max(0.0, -math.log10(h))


def _calc_weak_base_ph(conc: float, pkb: float) -> float:
    if conc <= 0 or pkb is None:
        return 7.0
    kb = 10 ** (-pkb)
    oh = math.sqrt(kb * conc)
    if oh <= 0:
        return 7.0
    poh = max(0.0, -math.log10(oh))
    return min(14.0, 14.0 - poh)


def _estimate_ph(acid_moles: float, base_moles: float, volume_l: float,
                 is_strong_acid: bool = True, is_strong_base: bool = True,
                 pka: Optional[float] = None, pkb: Optional[float] = None) -> float:
    """Estimate the pH after mixing an acid and a base."""
    if volume_l <= 0:
        return 7.0

    excess = acid_moles - base_moles

    if abs(excess) < 1e-10:
        # Equivalence point
        if is_strong_acid and is_strong_base:
            return 7.0
        elif not is_strong_acid and is_strong_base:
            # Conjugate base in solution
            conc_salt = base_moles / volume_l
            if pka is not None:
                kb_conj = 1e-14 / (10 ** (-pka))
                if kb_conj > 0 and conc_salt > 0:
                    oh = math.sqrt(kb_conj * conc_salt)
                    poh = -math.log10(oh) if oh > 0 else 7.0
                    return min(14.0, 14.0 - poh)
            return 8.5  # typical weak acid + strong base equivalence
        elif is_strong_acid and not is_strong_base:
            conc_salt = acid_moles / volume_l
            if pkb is not None:
                ka_conj = 1e-14 / (10 ** (-pkb))
                if ka_conj > 0 and conc_salt > 0:
                    h = math.sqrt(ka_conj * conc_salt)
                    return max(0.0, -math.log10(h)) if h > 0 else 7.0
            return 5.5  # typical strong acid + weak base equivalence
        else:
            return 7.0

    elif excess > 0:
        # Excess acid
        if is_strong_acid:
            return _calc_strong_acid_ph(excess, volume_l)
        else:
            # Buffer region
            if pka is not None and base_moles > 0:
                ratio = (acid_moles - base_moles) / base_moles if base_moles > 0 else 1e6
                return pka + math.log10(1.0 / ratio) if ratio > 0 else pka
            return _calc_weak_acid_ph(excess / volume_l, pka if pka else 4.75)
    else:
        # Excess base
        oh_excess = base_moles - acid_moles
        if is_strong_base:
            return _calc_strong_base_ph(oh_excess, volume_l)
        else:
            if pkb is not None and acid_moles > 0:
                ratio = (base_moles - acid_moles) / acid_moles if acid_moles > 0 else 1e6
                poh = pkb + math.log10(1.0 / ratio) if ratio > 0 else pkb
                return min(14.0, 14.0 - poh)
            return _calc_weak_base_ph(oh_excess / volume_l, pkb if pkb else 4.75)


# ---------------------------------------------------------------------------
# CATALOG ACCESS FUNCTIONS
# ---------------------------------------------------------------------------

def get_all_chemicals() -> list[dict]:
    """Return the full chemical catalog as a list."""
    return list(CHEMICALS.values())


def get_chemical(chem_id: str) -> Optional[dict]:
    """Return a single chemical by its id, or None if not found."""
    return CHEMICALS.get(chem_id)


def get_chemicals_by_category(category: str) -> list[dict]:
    """Return all chemicals belonging to a given category."""
    return [c for c in CHEMICALS.values() if c["category"] == category]


# ---------------------------------------------------------------------------
# UTILITY FUNCTIONS
# ---------------------------------------------------------------------------

def calculate_dilution(
    c1: Optional[float] = None,
    v1: Optional[float] = None,
    c2: Optional[float] = None,
    v2: Optional[float] = None,
) -> dict:
    """
    Solve C1*V1 = C2*V2 for the one missing value.
    Concentrations in mol/L, volumes in mL.
    Exactly one parameter must be None.
    Returns a dict with the solved value and all four values.
    """
    values = [c1, v1, c2, v2]
    none_count = values.count(None)
    if none_count != 1:
        return {"error": "Exactly one of c1, v1, c2, v2 must be None."}

    if c1 is None:
        c1 = (c2 * v2) / v1
    elif v1 is None:
        v1 = (c2 * v2) / c1
    elif c2 is None:
        c2 = (c1 * v1) / v2
    elif v2 is None:
        v2 = (c1 * v1) / c2

    return {"c1": c1, "v1": v1, "c2": c2, "v2": v2}


def calculate_molarity(mass_g: float, molar_mass: float, volume_l: float) -> float:
    """Calculate molarity (mol/L) given mass in grams, molar mass, and volume in liters."""
    if molar_mass <= 0 or volume_l <= 0:
        return 0.0
    return (mass_g / molar_mass) / volume_l


# ---------------------------------------------------------------------------
# MIX SOLUTIONS (convenience wrapper)
# ---------------------------------------------------------------------------

def mix_solutions(
    sol1_id: str,
    sol1_conc: float,
    sol1_vol: float,
    sol2_id: str,
    sol2_conc: float,
    sol2_vol: float,
) -> dict:
    """
    Convenience function: mix two solutions and return reaction results.
    Concentrations in mol/L, volumes in mL.
    """
    chemicals = [
        {"id": sol1_id, "amount_ml": sol1_vol, "concentration": sol1_conc},
        {"id": sol2_id, "amount_ml": sol2_vol, "concentration": sol2_conc},
    ]
    return simulate_reaction(chemicals)


# ---------------------------------------------------------------------------
# REACTION ENGINE
# ---------------------------------------------------------------------------

def _energy_comparison(energy_j: float) -> tuple[str, str]:
    """Pick a fun comparison for energy released/absorbed based on magnitude."""
    abs_e = abs(energy_j)
    abs_kj = abs_e / 1000.0

    if abs_kj < 0.01:
        return ("barely noticeable warmth", "kaum spuerbare Waerme")
    elif abs_kj < 1.0:
        return (
            f"enough to lift a 100 kg person {abs_kj:.1f} meters",
            f"genug, um eine 100-kg-Person {abs_kj:.1f} Meter anzuheben",
        )
    elif abs_kj < 10:
        ml_heated = abs_kj / 4.2
        return (
            f"enough to heat {ml_heated:.0f} mL of water by 1\u00b0C",
            f"genug, um {ml_heated:.0f} mL Wasser um 1\u00b0C zu erwaermen",
        )
    elif abs_kj < 50:
        minutes = abs_kj / 50.0
        return (
            f"enough to power a phone for about {minutes:.1f} minutes",
            f"genug, um ein Handy etwa {minutes:.1f} Minuten zu betreiben",
        )
    elif abs_kj < 420:
        fraction = abs_kj / 420.0
        if fraction < 0.5:
            return (
                f"enough to heat {fraction * 100:.0f} mL of water from 20\u00b0C to 100\u00b0C",
                f"genug, um {fraction * 100:.0f} mL Wasser von 20\u00b0C auf 100\u00b0C zu erhitzen",
            )
        return (
            f"enough to heat about {fraction:.0%} of a cup of tea",
            f"genug, um etwa {fraction:.0%} einer Tasse Tee zu erhitzen",
        )
    elif abs_kj < 1000:
        cups = abs_kj / 420.0
        return (
            f"enough to heat {cups:.1f} cups of tea from 20\u00b0C to boiling",
            f"genug, um {cups:.1f} Tassen Tee von 20\u00b0C zum Kochen zu bringen",
        )
    else:
        cals = abs_kj / 1000.0
        return (
            f"about {cals:.1f} food Calories ({abs_kj:.0f} kJ)",
            f"etwa {cals:.1f} Nahrungskalorien ({abs_kj:.0f} kJ)",
        )


def _make_thermodynamics(delta_h: float, moles_reacted: float,
                         requires_heat: bool = False,
                         activation_energy_est: float | None = None) -> dict:
    """Build the thermodynamics data dict."""
    energy_released_j = abs(delta_h) * moles_reacted * 1000.0
    energy_type = "endothermic" if delta_h > 0 else "exothermic"
    comp_en, comp_de = _energy_comparison(energy_released_j)

    return {
        "delta_h": delta_h,
        "delta_h_unit": "kJ/mol",
        "energy_released_j": round(energy_released_j, 2),
        "energy_type": energy_type,
        "comparison_en": comp_en,
        "comparison_de": comp_de,
        "requires_heat": requires_heat,
        "activation_energy_est": activation_energy_est,
    }


def _calc_temp_change(delta_h: float, moles_reacted: float, total_vol_ml: float) -> float:
    """Calculate temperature change: DeltaT = energy_J / (mass_g * 4.18).
    Assumes density ~ 1 g/mL."""
    if total_vol_ml <= 0:
        return 0.0
    energy_j = delta_h * moles_reacted * 1000.0  # keep sign (negative = exo -> temp rises)
    mass_g = total_vol_ml  # assume density of water
    delta_t = -energy_j / (mass_g * 4.18)  # negative dH -> positive dT
    return round(delta_t, 1)


def _no_reaction(chemicals: list[dict], total_volume_ml: float) -> dict:
    """Return a 'no reaction' result."""
    return {
        "products": [],
        "observations_en": ["No visible reaction occurs."],
        "observations_de": ["Keine sichtbare Reaktion."],
        "reaction_equation": "No reaction",
        "reaction_type": "no reaction",
        "ph_after": 7.0,
        "temperature_change": 0.0,
        "gas_produced": None,
        "precipitate": None,
        "indicator_colors": {},
        "thermodynamics": _make_thermodynamics(0.0, 0.0),
    }


def _get_moles(chem_input: dict, chem_data: dict) -> float:
    """Calculate moles from the input specification."""
    if "amount_ml" in chem_input and chem_input["amount_ml"] is not None:
        vol_ml = chem_input["amount_ml"]
        conc = chem_input.get("concentration", chem_data.get("default_concentration"))
        if conc is not None and conc > 0:
            return conc * (vol_ml / 1000.0)
        else:
            # Pure liquid: use density and molar mass
            density = chem_data.get("density", 1.0)
            mm = chem_data.get("molar_mass", 1.0)
            if mm > 0:
                return (vol_ml * density) / mm
            return 0.0
    elif "amount_g" in chem_input and chem_input["amount_g"] is not None:
        mm = chem_data.get("molar_mass", 1.0)
        if mm > 0:
            return chem_input["amount_g"] / mm
        return 0.0
    return 0.0


def simulate_reaction(chemicals: list[dict], heated: bool = False) -> dict:
    """
    Simulate a chemical reaction between the provided chemicals.

    Each item in ``chemicals`` is a dict with:
      - id: str            (chemical slug from the database)
      - amount_ml: float   (volume in mL, for solutions/liquids)
      - amount_g: float    (mass in grams, for solids/metals)
      - concentration: float (mol/L, optional override)

    heated: whether the container is being heated by a Bunsen burner.

    Returns a dict with products, observations, equation, pH, etc.
    """
    if not chemicals or len(chemicals) < 2:
        return _no_reaction(chemicals, 0)

    # Resolve chemical data
    resolved: list[tuple[dict, dict, float]] = []  # (input, data, moles)
    for c in chemicals:
        data = CHEMICALS.get(c["id"])
        if data is None:
            continue
        moles = _get_moles(c, data)
        resolved.append((c, data, moles))

    if len(resolved) < 2:
        return _no_reaction(chemicals, 0)

    # Total volume
    total_vol_ml = sum(
        c.get("amount_ml", 0) or 0 for c, _, _ in resolved
    )
    if total_vol_ml <= 0:
        total_vol_ml = 50.0  # default assumption
    total_vol_l = total_vol_ml / 1000.0

    ids = [data["id"] for _, data, _ in resolved]

    # Gather indicators present
    indicator_ids = [data["id"] for _, data, _ in resolved if data["category"] == "indicator"]

    # Helper: attach indicator observations to a result
    def _attach_indicator_obs(result: dict) -> dict:
        """Add indicator color observations to any reaction result."""
        result["indicator_colors"] = {i: _indicator_color(i, result["ph_after"]) for i in indicator_ids}
        if indicator_ids and result.get("reaction_type") != "no reaction":
            ph = result["ph_after"]
            for ind_id in indicator_ids:
                ind_data = CHEMICALS.get(ind_id, {})
                ind_name = ind_data.get("name", ind_id)
                ind_name_de = ind_data.get("name_de", ind_id)
                color_info = _indicator_color(ind_id, ph)
                result["observations_en"].append(
                    f"{ind_name} indicator shows {color_info['description_en']} at pH {ph:.1f}."
                )
                result["observations_de"].append(
                    f"{ind_name_de}-Indikator zeigt {color_info['description_de']} bei pH {ph:.1f}."
                )
        return result

    # ----- Try each reaction type in priority order -----

    # 1. DECOMPOSITION: H2O2 + MnO2 catalyst (or heated)
    result = _try_decomposition(resolved, ids, total_vol_ml, total_vol_l, heated)
    if result is not None:
        return _attach_indicator_obs(result)

    # 2. METAL + ACID (redox / gas-forming)
    result = _try_metal_acid(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 3. CARBONATE / BICARBONATE + ACID (gas-forming)
    result = _try_carbonate_acid(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 4. SULFIDE + ACID (gas-forming)
    result = _try_sulfide_acid(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 5. ACID-BASE neutralization
    result = _try_acid_base(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 5b. COMPLEX ION FORMATION (before precipitation, since complexes can dissolve precipitates)
    result = _try_complex_ion(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 6. PRECIPITATION (double displacement)
    result = _try_precipitation(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 6b. METAL + WATER
    result = _try_metal_water(resolved, ids, total_vol_ml, total_vol_l, heated)
    if result is not None:
        return _attach_indicator_obs(result)

    # 8. DISPLACEMENT REACTIONS (activity series)
    result = _try_displacement(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 9. ORGANIC REACTIONS (esterification, saponification)
    result = _try_organic(resolved, ids, total_vol_ml, total_vol_l, heated)
    if result is not None:
        return _attach_indicator_obs(result)

    # 10. COMBUSTION
    result = _try_combustion(resolved, ids, total_vol_ml, total_vol_l, heated)
    if result is not None:
        return _attach_indicator_obs(result)

    # 11. STARCH-IODINE TEST
    result = _try_starch_iodine(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 12. AMPHOTERIC METAL + BASE (Al + NaOH)
    result = _try_amphoteric_base(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 13. SODIUM + ETHANOL
    result = _try_metal_alcohol(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 14. FOOD CHEMISTRY TESTS (Fehling's, Benedict's, Biuret, Vitamin C, etc.)
    result = _try_food_chemistry(resolved, ids, total_vol_ml, total_vol_l, heated)
    if result is not None:
        return _attach_indicator_obs(result)

    # 15. DYE REACTIONS (Methylene blue, Crystal violet)
    result = _try_dye_reactions(resolved, ids, total_vol_ml, total_vol_l, heated)
    if result is not None:
        return _attach_indicator_obs(result)

    # 16. ELECTROPLATING / GALVANIC CELL
    result = _try_electroplating(resolved, ids, total_vol_ml, total_vol_l)
    if result is not None:
        return _attach_indicator_obs(result)

    # 17. POLYMER REACTIONS (slime, silica garden, supersaturation)
    result = _try_polymer_reactions(resolved, ids, total_vol_ml, total_vol_l, heated)
    if result is not None:
        return _attach_indicator_obs(result)

    # 18. THERMITE REACTION
    result = _try_thermite(resolved, ids, total_vol_ml, total_vol_l, heated)
    if result is not None:
        return _attach_indicator_obs(result)

    # LAST. No reaction
    nr = _no_reaction(chemicals, total_vol_ml)
    return _attach_indicator_obs(nr)


# ---------------------------------------------------------------------------
# REACTION TYPE HANDLERS
# ---------------------------------------------------------------------------

def _try_metal_water(resolved, ids, total_vol_ml, total_vol_l, heated: bool = False):
    """Reactive metals + water -> hydroxide + H2."""
    if "water" not in ids:
        return None

    id_set = set(ids)
    # If Al is present with a strong base, skip - amphoteric handler takes priority
    has_strong_base = bool(id_set & {"naoh", "koh", "lioh", "ba_oh_2"})
    # If Na is present with an alcohol, skip - metal+alcohol handler takes priority
    has_alcohol = bool(id_set & {"ethanol", "methanol"})

    # (symbol, product, coeff, ph, delta_h kJ/mol, violent, needs_heat, activation_energy_est)
    reactive_metals_water = {
        "na_metal": ("Na", "NaOH", 2, 13.5, -184.0, True, False, 20.0),
        "mg_metal": ("Mg", "Mg(OH)2", 1, 10.5, -354.0, False, True, 150.0),
        "al_metal": ("Al", "Al(OH)3", 2, 9.0, -420.0, False, True, 180.0),
    }
    for _, data, moles in resolved:
        if data["id"] in reactive_metals_water:
            # Skip Al if strong base present (amphoteric reaction takes priority)
            if data["id"] == "al_metal" and has_strong_base:
                continue
            # Skip Na if alcohol present (metal+alcohol reaction takes priority)
            if data["id"] == "na_metal" and has_alcohol:
                continue

            sym, product, coeff, ph, delta_h, violent, needs_heat, ea = reactive_metals_water[data["id"]]

            # Check heat requirement
            if needs_heat and not heated:
                return {
                    "reaction_equation": "No reaction",
                    "reaction_type": "no reaction",
                    "observations_en": [
                        f"{data['name']} does not react with cold water.",
                        "This reaction requires heating. Use the Bunsen burner.",
                    ],
                    "observations_de": [
                        f"{data['name_de']} reagiert nicht mit kaltem Wasser.",
                        "Diese Reaktion erfordert Erwaermung. Verwende den Bunsenbrenner.",
                    ],
                    "ph_after": 7.0,
                    "temperature_change": 0.0,
                    "gas_produced": None,
                    "precipitate": None,
                    "products": [],
                    "thermodynamics": _make_thermodynamics(delta_h, 0.0, requires_heat=True, activation_energy_est=ea),
                }

            temp_change = _calc_temp_change(delta_h, moles, total_vol_ml)

            obs_en = [
                f"{data['name']} reacts with water producing {product} and hydrogen gas.",
                f"The solution becomes strongly basic (pH ~{ph}).",
            ]
            obs_de = [
                f"{data['name_de']} reagiert mit Wasser unter Bildung von {product} und Wasserstoffgas.",
                f"Die Loesung wird stark basisch (pH ~{ph}).",
            ]
            if violent:
                obs_en.insert(0, "VIOLENT REACTION! The metal skitters across the surface and may ignite!")
                obs_de.insert(0, "HEFTIGE REAKTION! Das Metall gleitet ueber die Oberflaeche und kann sich entzuenden!")

            thermo = _make_thermodynamics(delta_h, moles, requires_heat=needs_heat, activation_energy_est=ea)

            return {
                "reaction_equation": f"{coeff}{sym} + {coeff}H2O -> {coeff}{product} + H2",
                "reaction_type": "redox",
                "observations_en": obs_en,
                "observations_de": obs_de,
                "ph_after": ph,
                "temperature_change": temp_change,
                "gas_produced": "H2",
                "precipitate": None,
                "products": [
                    {"name": product, "formula": product, "state": "aqueous", "color": "#e6f0ff", "amount": f"{moles:.4f} mol"},
                    {"name": "Hydrogen", "formula": "H2", "state": "gas", "color": "#f0f0f0", "amount": f"{moles/coeff:.4f} mol"},
                ],
                "thermodynamics": thermo,
            }
    return None


def _try_decomposition(resolved, ids, total_vol_ml, total_vol_l, heated: bool = False) -> Optional[dict]:
    """H2O2 decomposition, catalyzed by MnO2 or by heating."""
    if "h2o2" not in ids:
        return None

    has_catalyst = "mno2" in ids
    delta_h = -196.0  # kJ/mol for 2 H2O2 -> 2 H2O + O2 (per mol H2O2: -98 kJ)
    delta_h_per_mol = -98.0  # per mol of H2O2

    # Without catalyst, needs heat
    if not has_catalyst and not heated:
        return None  # no reaction without catalyst or heat

    h2o2_moles = 0.0
    for _, data, moles in resolved:
        if data["id"] == "h2o2":
            h2o2_moles = moles

    # 2 H2O2 -> 2 H2O + O2
    o2_moles = h2o2_moles / 2.0
    temp_change = _calc_temp_change(delta_h_per_mol, h2o2_moles, total_vol_ml)

    thermo = _make_thermodynamics(
        delta_h_per_mol, h2o2_moles,
        requires_heat=not has_catalyst,
        activation_energy_est=75.0 if has_catalyst else None,
    )

    if has_catalyst:
        obs_en = [
            "Vigorous bubbling as oxygen gas is released.",
            "The solution foams and the temperature rises.",
            "MnO2 acts as a catalyst and is not consumed.",
        ]
        obs_de = [
            "Heftiges Sprudeln, da Sauerstoffgas freigesetzt wird.",
            "Die Loesung schaeaumt und die Temperatur steigt.",
            "MnO2 wirkt als Katalysator und wird nicht verbraucht.",
        ]
        eq = "2 H2O2 --(MnO2)--> 2 H2O + O2"
    else:
        obs_en = [
            "Upon heating, the hydrogen peroxide decomposes.",
            "Oxygen gas bubbles are released.",
            "The decomposition is exothermic once started.",
        ]
        obs_de = [
            "Beim Erwaermen zersetzt sich das Wasserstoffperoxid.",
            "Sauerstoffgasblasen werden freigesetzt.",
            "Die Zersetzung ist exotherm, sobald sie begonnen hat.",
        ]
        eq = "2 H2O2 --(heat)--> 2 H2O + O2"

    return {
        "products": [
            {"name": "Water", "formula": "H2O", "state": "liquid", "color": "#e6f2ff",
             "amount": f"{h2o2_moles:.4f} mol"},
            {"name": "Oxygen", "formula": "O2", "state": "gas", "color": "#f0f0f0",
             "amount": f"{o2_moles:.4f} mol"},
        ],
        "observations_en": obs_en,
        "observations_de": obs_de,
        "reaction_equation": eq,
        "reaction_type": "decomposition",
        "ph_after": 7.0,
        "temperature_change": temp_change,
        "gas_produced": "O2",
        "precipitate": None,
        "thermodynamics": thermo,
    }


def _try_metal_acid(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Reactive metal + acid -> salt + H2 gas."""
    metal_entry = None
    acid_entry = None
    for inp, data, moles in resolved:
        if _is_metal(data["id"]):
            metal_entry = (inp, data, moles)
        if _is_acid(data["id"]):
            acid_entry = (inp, data, moles)

    if metal_entry is None or acid_entry is None:
        return None

    _, metal_data, metal_moles = metal_entry
    _, acid_data, acid_moles = acid_entry

    metal_symbol, metal_valence = _METAL_INFO[metal_data["id"]]

    # Check activity series: metal must be above hydrogen
    if ACTIVITY_SERIES.get(metal_symbol, -10) <= ACTIVITY_SERIES["H"]:
        return {
            "products": [],
            "observations_en": [
                f"{metal_data['name']} is below hydrogen in the activity series.",
                "No reaction occurs with the acid.",
            ],
            "observations_de": [
                f"{metal_data['name_de']} steht in der Spannungsreihe unter Wasserstoff.",
                "Keine Reaktion mit der Saeure.",
            ],
            "reaction_equation": "No reaction",
            "reaction_type": "no reaction",
            "ph_after": _calc_strong_acid_ph(acid_moles, total_vol_l) if acid_data["id"] in _STRONG_ACIDS
                        else _calc_weak_acid_ph(acid_moles / total_vol_l if total_vol_l > 0 else 0,
                                                acid_data.get("pka", 4.75)),
            "temperature_change": 0.0,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(0.0, 0.0),
        }

    # Determine acid anion for the salt product
    acid_ions = _ION_TABLE.get(acid_data["id"])
    if acid_ions is None:
        return None
    anion_formula = acid_ions["anion"][0].replace("-", "").replace("^", "").rstrip("0123456789")
    anion_charge = acid_ions["anion"][1]

    # Build salt formula
    # Need metal_valence cations and anion_charge anions per formula unit
    from math import gcd as _gcd
    g = _gcd(metal_valence, anion_charge)
    anion_count = metal_valence // g
    cation_count = anion_charge // g

    # Simplified formula strings
    anion_base = acid_ions["anion"][0].replace("-", "").replace("^2", "").replace("^3", "").replace("^", "")
    if cation_count == 1 and anion_count == 1:
        salt_formula = f"{metal_symbol}{anion_base}"
    elif cation_count == 1:
        salt_formula = f"{metal_symbol}({anion_base}){anion_count}" if len(anion_base) > 2 else f"{metal_symbol}{anion_base}{anion_count}"
    else:
        salt_formula = f"{metal_symbol}{cation_count}{anion_base}{anion_count}"

    # Salt name
    _salt_names = {
        "Cl": "chloride", "SO4": "sulfate", "NO3": "nitrate",
        "Br": "bromide", "CH3COO": "acetate", "PO4": "phosphate",
    }
    anion_clean = anion_base.rstrip("0123456789")
    salt_name_suffix = _salt_names.get(anion_clean, "salt")
    salt_name = f"{metal_data['name'].split('(')[0].strip()} {salt_name_suffix}"

    # Stoichiometry: M + n H+ -> M^n+ + n/2 H2
    # Limiting reagent
    h_per_acid = acid_ions["cation"][2]  # number of H+ per formula unit
    acid_h_moles = acid_moles * h_per_acid
    h_needed = metal_moles * metal_valence
    limiting = "metal" if h_needed <= acid_h_moles else "acid"

    if limiting == "metal":
        h2_moles = metal_moles * metal_valence / 2.0
        salt_moles = metal_moles
        leftover_h = acid_h_moles - h_needed
    else:
        reacted_metal = acid_h_moles / metal_valence
        h2_moles = acid_h_moles / 2.0
        salt_moles = reacted_metal
        leftover_h = 0.0

    # pH from leftover acid
    if leftover_h > 0 and total_vol_l > 0:
        ph = _calc_strong_acid_ph(leftover_h, total_vol_l) if acid_data["id"] in _STRONG_ACIDS else 3.0
    else:
        ph = 5.0  # slightly acidic salt solution

    # Build equation string
    acid_formula = acid_data["formula"]
    eq = f"{metal_data['formula']} + {acid_formula} -> {salt_formula} + H2"

    observations_en = [
        f"{metal_data['name']} dissolves in the acid.",
        "Gas bubbles (hydrogen) are observed.",
        "Exothermic reaction - the solution warms up.",
    ]
    observations_de = [
        f"{metal_data['name_de']} loest sich in der Saeure.",
        "Gasblasen (Wasserstoff) werden beobachtet.",
        "Exotherme Reaktion - die Loesung erwaermt sich.",
    ]

    if metal_symbol == "Na":
        observations_en.insert(0, "CAUTION: Sodium reacts vigorously with acid!")
        observations_de.insert(0, "VORSICHT: Natrium reagiert heftig mit Saeure!")

    # Thermodynamic data for metal + acid reactions (kJ/mol of metal reacted)
    _metal_acid_dh: dict[str, float] = {
        "Mg": -462.0,
        "Zn": -153.0,
        "Fe": -89.0,
        "Al": -527.0,
        "Na": -300.0,
    }
    delta_h = _metal_acid_dh.get(metal_symbol, -100.0)
    moles_reacted = salt_moles  # moles of metal that reacted
    temp_change = _calc_temp_change(delta_h, moles_reacted, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, moles_reacted, requires_heat=False, activation_energy_est=40.0)

    return {
        "products": [
            {"name": salt_name, "formula": salt_formula, "state": "aqueous",
             "color": "#f0f0f0", "amount": f"{salt_moles:.4f} mol"},
            {"name": "Hydrogen gas", "formula": "H2", "state": "gas",
             "color": "#f0f0f0", "amount": f"{h2_moles:.4f} mol"},
        ],
        "observations_en": observations_en,
        "observations_de": observations_de,
        "reaction_equation": eq,
        "reaction_type": "redox",
        "ph_after": round(ph, 2),
        "temperature_change": temp_change,
        "gas_produced": "H2",
        "precipitate": None,
        "thermodynamics": thermo,
    }


def _try_carbonate_acid(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Carbonate/bicarbonate + acid -> salt + CO2 + H2O."""
    carb_entry = None
    acid_entry = None
    for inp, data, moles in resolved:
        if data["id"] in _CARBONATE_IDS:
            carb_entry = (inp, data, moles)
        if _is_acid(data["id"]):
            acid_entry = (inp, data, moles)

    if carb_entry is None or acid_entry is None:
        return None

    _, carb_data, carb_moles = carb_entry
    _, acid_data, acid_moles = acid_entry

    is_bicarbonate = carb_data["id"] in ("nahco3",)
    h_per_acid = _ION_TABLE.get(acid_data["id"], {}).get("cation", ("H+", 1, 1))[2]
    acid_h_moles = acid_moles * h_per_acid

    if is_bicarbonate:
        # NaHCO3 + HCl -> NaCl + H2O + CO2
        h_needed = carb_moles  # 1 H+ per HCO3-
    else:
        # Na2CO3 + 2 HCl -> 2 NaCl + H2O + CO2
        # CaCO3 + 2 HCl -> CaCl2 + H2O + CO2
        h_needed = carb_moles * 2

    if acid_h_moles >= h_needed:
        co2_moles = carb_moles
        leftover_h = acid_h_moles - h_needed
    else:
        if is_bicarbonate:
            co2_moles = acid_h_moles
        else:
            co2_moles = acid_h_moles / 2.0
        leftover_h = 0.0

    # Determine salt product
    carb_ions = _ION_TABLE.get(carb_data["id"])
    acid_ions = _ION_TABLE.get(acid_data["id"])
    if carb_ions and acid_ions:
        carb_cation = carb_ions["cation"][0]
        acid_anion = acid_ions["anion"][0]
        salt_formula = _build_salt_formula(carb_cation, acid_anion,
                                            carb_ions["cation"][1], acid_ions["anion"][1])
    else:
        salt_formula = "salt"

    # pH
    if leftover_h > 0 and total_vol_l > 0:
        ph = _calc_strong_acid_ph(leftover_h, total_vol_l) if acid_data["id"] in _STRONG_ACIDS else 4.0
    else:
        ph = 7.0

    carb_formula = carb_data["formula"]
    acid_formula = acid_data["formula"]
    eq = f"{carb_formula} + {acid_formula} -> {salt_formula} + H2O + CO2"

    # Thermodynamic data for carbonate + acid reactions (kJ/mol of carbonate)
    _carb_acid_dh: dict[str, float] = {
        "caco3": -15.0,    # CaCO3 + 2HCl: slightly exothermic
        "nahco3": 12.0,    # NaHCO3 + HCl: endothermic! solution cools down
        "na2co3": -25.0,   # Na2CO3 + 2HCl: exothermic
    }
    delta_h = _carb_acid_dh.get(carb_data["id"], -15.0)
    temp_change = _calc_temp_change(delta_h, co2_moles, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, co2_moles, requires_heat=False, activation_energy_est=None)

    obs_en = [
        "Vigorous fizzing and bubbling as CO2 gas is produced.",
        "The solution effervesces.",
    ]
    obs_de = [
        "Heftiges Sprudeln und Blasenbildung durch CO2-Gasentwicklung.",
        "Die Loesung schaeaumt.",
    ]

    if delta_h > 0:
        obs_en.append("The solution cools down slightly (endothermic reaction).")
        obs_de.append("Die Loesung kuehlt sich leicht ab (endotherme Reaktion).")
    else:
        obs_en.append("Slightly exothermic.")
        obs_de.append("Leicht exotherm.")

    # Limewater test: if limewater or barium_hydroxide is present, add extra observation
    id_set_local = set(data["id"] for _, data, _ in resolved)
    if "limewater" in id_set_local:
        obs_en.append("Limewater turns milky white as CO2 passes through it (CaCO3 precipitate).")
        obs_de.append("Kalkwasser wird milchig weiss, wenn CO2 hindurchgeleitet wird (CaCO3-Niederschlag).")
    if "barium_hydroxide" in id_set_local:
        obs_en.append("Barium hydroxide solution turns milky as CO2 forms BaCO3 precipitate.")
        obs_de.append("Bariumhydroxid-Loesung wird milchig, da CO2 einen BaCO3-Niederschlag bildet.")

    return {
        "products": [
            {"name": "Salt", "formula": salt_formula, "state": "aqueous",
             "color": "#f0f0f0", "amount": f"{co2_moles:.4f} mol"},
            {"name": "Water", "formula": "H2O", "state": "liquid",
             "color": "#e6f2ff", "amount": f"{co2_moles:.4f} mol"},
            {"name": "Carbon Dioxide", "formula": "CO2", "state": "gas",
             "color": "#f0f0f0", "amount": f"{co2_moles:.4f} mol"},
        ],
        "observations_en": obs_en,
        "observations_de": obs_de,
        "reaction_equation": eq,
        "reaction_type": "gas-forming",
        "ph_after": round(ph, 2),
        "temperature_change": temp_change,
        "gas_produced": "CO2",
        "precipitate": None,
        "thermodynamics": thermo,
    }


def _try_sulfide_acid(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Sulfide + acid -> salt + H2S gas."""
    sulfide_entry = None
    acid_entry = None
    for inp, data, moles in resolved:
        if data["id"] in _SULFIDE_IDS:
            sulfide_entry = (inp, data, moles)
        if _is_acid(data["id"]):
            acid_entry = (inp, data, moles)

    if sulfide_entry is None or acid_entry is None:
        return None

    _, sulfide_data, sulfide_moles = sulfide_entry
    _, acid_data, acid_moles = acid_entry

    h_per_acid = _ION_TABLE.get(acid_data["id"], {}).get("cation", ("H+", 1, 1))[2]
    acid_h_moles = acid_moles * h_per_acid

    # Na2S + 2 HCl -> 2 NaCl + H2S
    h_needed = sulfide_moles * 2
    if acid_h_moles >= h_needed:
        h2s_moles = sulfide_moles
        leftover_h = acid_h_moles - h_needed
    else:
        h2s_moles = acid_h_moles / 2.0
        leftover_h = 0.0

    sulfide_ions = _ION_TABLE.get(sulfide_data["id"])
    acid_ions = _ION_TABLE.get(acid_data["id"])
    if sulfide_ions and acid_ions:
        salt_formula = _build_salt_formula(sulfide_ions["cation"][0], acid_ions["anion"][0],
                                            sulfide_ions["cation"][1], acid_ions["anion"][1])
    else:
        salt_formula = "salt"

    if leftover_h > 0 and total_vol_l > 0:
        ph = _calc_strong_acid_ph(leftover_h, total_vol_l) if acid_data["id"] in _STRONG_ACIDS else 4.0
    else:
        ph = 6.0

    eq = f"{sulfide_data['formula']} + {acid_data['formula']} -> {salt_formula} + H2S"

    delta_h = -30.0  # approximate for Na2S + 2HCl
    temp_change = _calc_temp_change(delta_h, h2s_moles, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, h2s_moles, requires_heat=False, activation_energy_est=None)

    return {
        "products": [
            {"name": "Salt", "formula": salt_formula, "state": "aqueous",
             "color": "#f0f0f0", "amount": f"{h2s_moles:.4f} mol"},
            {"name": "Hydrogen Sulfide", "formula": "H2S", "state": "gas",
             "color": "#f0f0f0", "amount": f"{h2s_moles:.4f} mol"},
        ],
        "observations_en": [
            "Rotten egg smell as H2S gas is produced.",
            "CAUTION: H2S is toxic! Work in a fume hood.",
            "Gas bubbles observed in solution.",
        ],
        "observations_de": [
            "Geruch nach faulen Eiern durch H2S-Gasentwicklung.",
            "VORSICHT: H2S ist giftig! Im Abzug arbeiten.",
            "Gasblasen in der Loesung sichtbar.",
        ],
        "reaction_equation": eq,
        "reaction_type": "gas-forming",
        "ph_after": round(ph, 2),
        "temperature_change": temp_change,
        "gas_produced": "H2S",
        "precipitate": None,
        "thermodynamics": thermo,
    }


def _try_acid_base(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Acid-base neutralization."""
    acid_entry = None
    base_entry = None
    for inp, data, moles in resolved:
        if _is_acid(data["id"]) and acid_entry is None:
            acid_entry = (inp, data, moles)
        if _is_base(data["id"]) and base_entry is None:
            base_entry = (inp, data, moles)

    if acid_entry is None or base_entry is None:
        return None

    _, acid_data, acid_moles = acid_entry
    _, base_data, base_moles = base_entry

    acid_ions = _ION_TABLE.get(acid_data["id"])
    base_ions = _ION_TABLE.get(base_data["id"])

    h_per_acid = acid_ions["cation"][2] if acid_ions else 1
    oh_per_base = base_ions["anion"][2] if base_ions else 1

    total_h = acid_moles * h_per_acid
    total_oh = base_moles * oh_per_base

    is_sa = acid_data["id"] in _STRONG_ACIDS
    is_sb = base_data["id"] in _STRONG_BASES

    ph = _estimate_ph(
        total_h, total_oh, total_vol_l,
        is_strong_acid=is_sa, is_strong_base=is_sb,
        pka=acid_data.get("pka"), pkb=base_data.get("pkb"),
    )
    ph = round(max(0.0, min(14.0, ph)), 2)

    # Salt product
    if acid_ions and base_ions:
        salt_formula = _build_salt_formula(
            base_ions["cation"][0], acid_ions["anion"][0],
            base_ions["cation"][1], acid_ions["anion"][1],
        )
    else:
        salt_formula = "salt"

    reacted = min(total_h, total_oh)
    water_moles = reacted

    acid_formula = acid_data["formula"]
    base_formula = base_data["formula"]
    eq = f"{acid_formula} + {base_formula} -> {salt_formula} + H2O"

    # Observations
    obs_en = []
    obs_de = []
    if abs(total_h - total_oh) < 1e-6:
        obs_en.append("The acid and base neutralize completely.")
        obs_de.append("Saeure und Base neutralisieren sich vollstaendig.")
    elif total_h > total_oh:
        obs_en.append("Excess acid remains after neutralization.")
        obs_de.append("Nach der Neutralisation verbleibt ueberschuessige Saeure.")
    else:
        obs_en.append("Excess base remains after neutralization.")
        obs_de.append("Nach der Neutralisation verbleibt ueberschuessige Base.")

    # Thermodynamics for acid-base neutralization
    if is_sa and is_sb:
        delta_h = -57.1  # kJ/mol (strong acid + strong base)
    elif not is_sa and is_sb:
        delta_h = -55.0  # kJ/mol (weak acid + strong base)
    elif is_sa and not is_sb:
        delta_h = -52.0  # kJ/mol (strong acid + weak base)
    else:
        delta_h = -50.0  # kJ/mol (weak acid + weak base)

    temp_change = _calc_temp_change(delta_h, reacted, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, reacted, requires_heat=False, activation_energy_est=None)

    obs_en.append("Exothermic - solution warms up.")
    obs_de.append("Exotherm - die Loesung erwaermt sich.")

    return {
        "products": [
            {"name": "Salt", "formula": salt_formula, "state": "aqueous",
             "color": "#f0f0f0", "amount": f"{reacted:.4f} mol"},
            {"name": "Water", "formula": "H2O", "state": "liquid",
             "color": "#e6f2ff", "amount": f"{water_moles:.4f} mol"},
        ],
        "observations_en": obs_en,
        "observations_de": obs_de,
        "reaction_equation": eq,
        "reaction_type": "acid-base",
        "ph_after": ph,
        "temperature_change": temp_change,
        "gas_produced": None,
        "precipitate": None,
        "thermodynamics": thermo,
    }


def _try_precipitation(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Double displacement / metathesis - check for precipitate formation."""
    # Collect all ions in solution
    ion_sources: list[tuple[str, str, float]] = []  # (cation, anion, moles)
    for inp, data, moles in resolved:
        ions = _ION_TABLE.get(data["id"])
        if ions is None:
            continue
        # Skip pure acids/bases already handled
        if data["category"] in ("acid", "base"):
            # Still provide ions for precipitation check
            pass
        cation = ions["cation"][0]
        anion = ions["anion"][0]
        cat_count = ions["cation"][2]
        an_count = ions["anion"][2]
        ion_sources.append((cation, anion, moles, cat_count, an_count))

    if len(ion_sources) < 2:
        return None

    # Check all cross-combinations for insoluble products
    best_precipitate = None
    for i in range(len(ion_sources)):
        for j in range(i + 1, len(ion_sources)):
            cat_i, an_i, mol_i, cat_i_n, an_i_n = ion_sources[i]
            cat_j, an_j, mol_j, cat_j_n, an_j_n = ion_sources[j]

            # Cross: cation_i + anion_j
            if not _is_soluble(cat_i, an_j):
                ppt_info = _PRECIPITATE_COLORS.get((cat_i, an_j))
                if ppt_info:
                    best_precipitate = (cat_i, an_j, ppt_info, mol_i, mol_j)
                    break

            # Cross: cation_j + anion_i
            if not _is_soluble(cat_j, an_i):
                ppt_info = _PRECIPITATE_COLORS.get((cat_j, an_i))
                if ppt_info:
                    best_precipitate = (cat_j, an_i, ppt_info, mol_j, mol_i)
                    break
        if best_precipitate:
            break

    if best_precipitate is None:
        return None

    cat, an, ppt_info, mol_cat, mol_an = best_precipitate

    # Determine the two reactant formulas
    reactant_formulas = [data["formula"] for _, data, _ in resolved]

    # Build equation
    eq = f"{' + '.join(reactant_formulas)} -> {ppt_info['formula']} (s) + soluble products"

    ppt_amount = min(mol_cat, mol_an)

    _color_names_en = {
        "#ffffff": "white", "#000000": "black", "#0066ff": "blue",
        "#993300": "red-brown", "#ffcc00": "yellow", "#336633": "dark green",
        "#009966": "green", "#ffffcc": "pale yellow",
        "#3366cc": "blue", "#111111": "black", "#44aa44": "green",
        "#ffccdd": "light pink", "#cc9966": "tan", "#333300": "dark brown",
    }
    _color_names_de = {
        "#ffffff": "weiss", "#000000": "schwarz", "#0066ff": "blau",
        "#993300": "rotbraun", "#ffcc00": "gelb", "#336633": "dunkelgruen",
        "#009966": "gruen", "#ffffcc": "blassgelb",
        "#3366cc": "blau", "#111111": "schwarz", "#44aa44": "gruen",
        "#ffccdd": "blassrosa", "#cc9966": "hellbraun", "#333300": "dunkelbraun",
    }

    ppt_color_en = _color_names_en.get(ppt_info["color"], "colored")
    ppt_color_de = _color_names_de.get(ppt_info["color"], "farbig")

    # Precipitation reactions are generally mildly exothermic
    delta_h = -10.0  # approximate kJ/mol for most precipitations
    temp_change = _calc_temp_change(delta_h, ppt_amount, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, ppt_amount, requires_heat=False, activation_energy_est=None)

    return {
        "products": [
            {"name": ppt_info["name"], "formula": ppt_info["formula"],
             "state": "solid", "color": ppt_info["color"],
             "amount": f"{ppt_amount:.4f} mol"},
        ],
        "observations_en": [
            f"A {ppt_color_en} precipitate of {ppt_info['name']} forms.",
            "The precipitate settles to the bottom of the container.",
        ],
        "observations_de": [
            f"Ein {ppt_color_de}er Niederschlag von {ppt_info['name']} bildet sich.",
            "Der Niederschlag setzt sich am Boden des Gefaesses ab.",
        ],
        "reaction_equation": eq,
        "reaction_type": "precipitation",
        "ph_after": 7.0,
        "temperature_change": temp_change,
        "gas_produced": None,
        "precipitate": {
            "name": ppt_info["name"],
            "formula": ppt_info["formula"],
            "color": ppt_info["color"],
        },
        "thermodynamics": thermo,
    }


# ---------------------------------------------------------------------------
# NEW REACTION HANDLERS
# ---------------------------------------------------------------------------


def _try_complex_ion(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Complex ion formation reactions."""
    id_set = set(ids)

    # --- Cu2+ + excess NH3 -> [Cu(NH3)4]2+ (deep blue) ---
    cu_sources = {"cuso4", "cucl2", "cu_no3_2"}
    cu_entry = None
    nh3_entry = None
    for inp, data, moles in resolved:
        if data["id"] in cu_sources and cu_entry is None:
            cu_entry = (inp, data, moles)
        if data["id"] in ("nh3", "nh3_gas") and nh3_entry is None:
            nh3_entry = (inp, data, moles)

    if cu_entry and nh3_entry:
        _, cu_data, cu_moles = cu_entry
        _, nh3_data, nh3_moles = nh3_entry
        # Need 4 mol NH3 per mol Cu2+
        if nh3_moles >= cu_moles * 4:
            complex_moles = cu_moles
        else:
            complex_moles = nh3_moles / 4.0
        delta_h = -90.0  # kJ/mol (approximate)
        temp_change = _calc_temp_change(delta_h, complex_moles, total_vol_ml)
        thermo = _make_thermodynamics(delta_h, complex_moles)
        return {
            "products": [
                {"name": "Tetraamminecopper(II) complex", "formula": "[Cu(NH3)4]^2+",
                 "state": "aqueous", "color": "#0000aa", "amount": f"{complex_moles:.4f} mol"},
            ],
            "observations_en": [
                "Solution turns deep royal blue as the copper-ammonia complex forms.",
                "The tetraamminecopper(II) ion [Cu(NH3)4]2+ gives the intense blue color.",
            ],
            "observations_de": [
                "Die Loesung faerbt sich tiefkoenigsblau durch Bildung des Kupfer-Ammoniak-Komplexes.",
                "Das Tetraamminkupfer(II)-Ion [Cu(NH3)4]2+ erzeugt die intensive Blaufaerbung.",
            ],
            "reaction_equation": f"{cu_data['formula']} + 4 NH3 -> [Cu(NH3)4]^2+ + SO4^2-",
            "reaction_type": "complex ion formation",
            "ph_after": 11.0,
            "temperature_change": temp_change,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": thermo,
        }

    # --- Fe3+ + SCN- -> [Fe(SCN)]2+ (blood red) ---
    fe3_sources = {"fecl3", "febr3"}
    fe3_entry = None
    scn_entry = None
    for inp, data, moles in resolved:
        if data["id"] in fe3_sources and fe3_entry is None:
            fe3_entry = (inp, data, moles)
        if data["id"] == "kscn" and scn_entry is None:
            scn_entry = (inp, data, moles)

    if fe3_entry and scn_entry:
        _, fe3_data, fe3_moles = fe3_entry
        _, scn_data, scn_moles = scn_entry
        complex_moles = min(fe3_moles, scn_moles)
        delta_h = -5.0  # kJ/mol (mildly exothermic)
        temp_change = _calc_temp_change(delta_h, complex_moles, total_vol_ml)
        thermo = _make_thermodynamics(delta_h, complex_moles)
        return {
            "products": [
                {"name": "Iron(III) thiocyanate complex", "formula": "[Fe(SCN)]^2+",
                 "state": "aqueous", "color": "#cc0000", "amount": f"{complex_moles:.4f} mol"},
            ],
            "observations_en": [
                "Solution turns blood red - iron thiocyanate complex.",
                "This is a classic qualitative test for Fe3+ ions.",
            ],
            "observations_de": [
                "Die Loesung faerbt sich blutrot - Eisen(III)-thiocyanat-Komplex.",
                "Dies ist ein klassischer qualitativer Nachweis fuer Fe3+-Ionen.",
            ],
            "reaction_equation": f"{fe3_data['formula']} + KSCN -> [Fe(SCN)]^2+ + KCl",
            "reaction_type": "complex ion formation",
            "ph_after": 3.0,
            "temperature_change": temp_change,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": thermo,
        }

    # --- Ag+ + 2 NH3 -> [Ag(NH3)2]+ (dissolves AgCl) ---
    ag_entry = None
    nh3_entry2 = None
    for inp, data, moles in resolved:
        if data["id"] == "agno3" and ag_entry is None:
            ag_entry = (inp, data, moles)
        if data["id"] in ("nh3", "nh3_gas") and nh3_entry2 is None:
            nh3_entry2 = (inp, data, moles)

    if ag_entry and nh3_entry2:
        _, ag_data, ag_moles = ag_entry
        _, nh3_data2, nh3_moles2 = nh3_entry2
        if nh3_moles2 >= ag_moles * 2:
            complex_moles = ag_moles
        else:
            complex_moles = nh3_moles2 / 2.0
        delta_h = -50.0
        temp_change = _calc_temp_change(delta_h, complex_moles, total_vol_ml)
        thermo = _make_thermodynamics(delta_h, complex_moles)
        return {
            "products": [
                {"name": "Diamminesilver(I) complex", "formula": "[Ag(NH3)2]+",
                 "state": "aqueous", "color": "#f0f0f0", "amount": f"{complex_moles:.4f} mol"},
            ],
            "observations_en": [
                "The white precipitate dissolves as the silver-ammonia complex forms.",
                "Tollens' reagent [Ag(NH3)2]+ is formed - used to test for aldehydes.",
            ],
            "observations_de": [
                "Der weisse Niederschlag loest sich bei Bildung des Silber-Ammoniak-Komplexes.",
                "Tollens-Reagenz [Ag(NH3)2]+ wird gebildet - zum Nachweis von Aldehyden.",
            ],
            "reaction_equation": "AgNO3 + 2 NH3 -> [Ag(NH3)2]+ + NO3-",
            "reaction_type": "complex ion formation",
            "ph_after": 10.0,
            "temperature_change": temp_change,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": thermo,
        }

    return None


def _try_displacement(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Metal displacement reactions using the activity series."""
    # Find a metal and a salt of a less reactive metal
    metal_entry = None
    salt_entry = None
    salt_cation_symbol = None

    # Map salt ids to the metal cation they contain
    _salt_to_metal: dict[str, str] = {
        "cuso4": "Cu", "cucl2": "Cu", "cu_no3_2": "Cu",
        "agno3": "Ag",
        "pb_no3_2": "Pb",
        "feso4": "Fe", "fecl2": "Fe", "fecl3": "Fe",
        "znso4": "Zn", "zncl2": "Zn",
        "nicl2": "Ni",
        "cocl2": "Co",
        "sncl2": "Sn",
        "hgcl2": "Hg",
        "cdcl2": "Cd",
        "mnso4": "Mn", "mncl2": "Mn",
    }

    _salt_metal_valence: dict[str, int] = {
        "Cu": 2, "Ag": 1, "Pb": 2, "Fe": 2, "Zn": 2,
        "Ni": 2, "Co": 2, "Sn": 2, "Hg": 2, "Cd": 2, "Mn": 2,
    }

    for inp, data, moles in resolved:
        if _is_metal(data["id"]):
            metal_entry = (inp, data, moles)
        if data["id"] in _salt_to_metal:
            salt_entry = (inp, data, moles)
            salt_cation_symbol = _salt_to_metal[data["id"]]

    if metal_entry is None or salt_entry is None:
        return None

    _, metal_data, metal_moles = metal_entry
    _, salt_data, salt_moles = salt_entry
    metal_symbol, metal_valence = _METAL_INFO[metal_data["id"]]

    # The metal being added must be MORE reactive than the metal in the salt
    metal_reactivity = ACTIVITY_SERIES.get(metal_symbol, -10)
    salt_metal_reactivity = ACTIVITY_SERIES.get(salt_cation_symbol, -10)

    if metal_reactivity <= salt_metal_reactivity:
        return None  # No reaction - metal is not reactive enough

    # Don't displace the same metal
    if metal_symbol == salt_cation_symbol:
        return None

    salt_metal_valence = _salt_metal_valence.get(salt_cation_symbol, 2)

    # Stoichiometry: metal_valence * salt_metal_valence relationship
    # e.g., Zn + CuSO4 -> ZnSO4 + Cu  (both 2+, so 1:1)
    # Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag (Cu is 2+, Ag is 1+)
    from math import gcd as _gcd
    g = _gcd(metal_valence, salt_metal_valence)
    metal_coeff = salt_metal_valence // g
    salt_coeff = metal_valence // g

    # Limiting reagent
    metal_available = metal_moles / metal_coeff
    salt_available = salt_moles / salt_coeff
    extent = min(metal_available, salt_available)

    displaced_metal_moles = extent * salt_coeff
    new_salt_moles = extent * metal_coeff

    # Determine the new salt formula
    salt_ions = _ION_TABLE.get(salt_data["id"])
    if salt_ions:
        # New salt: metal_symbol cation + same anion
        cat_str = f"{metal_symbol}^{metal_valence}+" if metal_valence > 1 else f"{metal_symbol}+"
        an_str = salt_ions["anion"][0]
        new_salt_formula = _build_salt_formula(cat_str, an_str, metal_valence, salt_ions["anion"][1])
    else:
        new_salt_formula = "salt"

    # Color changes
    _solution_colors: dict[str, tuple[str, str, str]] = {
        "Cu": ("#0066cc", "blue", "blau"),
        "Fe": ("#88aa88", "pale green", "blassgruen"),
        "Zn": ("#f0f0f0", "colorless", "farblos"),
        "Ni": ("#44aa44", "green", "gruen"),
        "Co": ("#cc3366", "pink", "rosa"),
        "Mn": ("#ffcccc", "pale pink", "blassrosa"),
        "Ag": ("#f0f0f0", "colorless", "farblos"),
        "Pb": ("#f0f0f0", "colorless", "farblos"),
    }

    old_color = _solution_colors.get(salt_cation_symbol, ("#f0f0f0", "colored", "farbig"))
    new_color = _solution_colors.get(metal_symbol, ("#f0f0f0", "colored", "farbig"))

    _displaced_metal_names_en: dict[str, str] = {
        "Cu": "copper", "Ag": "silver", "Pb": "lead", "Fe": "iron",
        "Zn": "zinc", "Ni": "nickel", "Co": "cobalt", "Sn": "tin",
        "Hg": "mercury", "Cd": "cadmium", "Mn": "manganese",
    }
    _displaced_metal_names_de: dict[str, str] = {
        "Cu": "Kupfer", "Ag": "Silber", "Pb": "Blei", "Fe": "Eisen",
        "Zn": "Zink", "Ni": "Nickel", "Co": "Cobalt", "Sn": "Zinn",
        "Hg": "Quecksilber", "Cd": "Cadmium", "Mn": "Mangan",
    }

    displaced_en = _displaced_metal_names_en.get(salt_cation_symbol, salt_cation_symbol)
    displaced_de = _displaced_metal_names_de.get(salt_cation_symbol, salt_cation_symbol)
    metal_name_en = metal_data["name"].split("(")[0].strip().lower()
    metal_name_de = metal_data["name_de"].split("(")[0].strip().lower()

    obs_en = [
        f"Solid {displaced_en} deposits on the {metal_name_en}.",
        f"Solution color changes from {old_color[1]} to {new_color[1]}.",
        "A single displacement (redox) reaction occurs.",
    ]
    obs_de = [
        f"Festes {displaced_de} lagert sich am {metal_name_de} ab.",
        f"Die Loesungsfarbe aendert sich von {old_color[2]} zu {new_color[2]}.",
        "Eine Einfach-Verdraengungsreaktion (Redox) findet statt.",
    ]

    if salt_cation_symbol == "Ag":
        obs_en[0] = f"Shiny silver crystals form on the {metal_name_en} surface."
        obs_de[0] = f"Glaenzende Silberkristalle bilden sich auf der {metal_name_de}-Oberflaeche."

    # Thermodynamics
    _displacement_dh: dict[tuple[str, str], float] = {
        ("Zn", "Cu"): -217.0,
        ("Fe", "Cu"): -153.0,
        ("Cu", "Ag"): -147.0,
        ("Zn", "Pb"): -120.0,
        ("Zn", "Fe"): -64.0,
        ("Mg", "Cu"): -390.0,
        ("Al", "Cu"): -350.0,
        ("Zn", "Ag"): -260.0,
        ("Fe", "Ag"): -100.0,
    }
    delta_h = _displacement_dh.get((metal_symbol, salt_cation_symbol), -100.0)
    temp_change = _calc_temp_change(delta_h, extent, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, extent, activation_energy_est=60.0)

    eq = f"{metal_data['formula']} + {salt_data['formula']} -> {new_salt_formula} + {salt_cation_symbol}"

    return {
        "products": [
            {"name": f"{new_salt_formula} (aq)", "formula": new_salt_formula,
             "state": "aqueous", "color": new_color[0], "amount": f"{new_salt_moles:.4f} mol"},
            {"name": f"{displaced_en.capitalize()} (s)", "formula": salt_cation_symbol,
             "state": "solid", "color": "#b87333" if salt_cation_symbol == "Cu" else "#c0c0c0",
             "amount": f"{displaced_metal_moles:.4f} mol"},
        ],
        "observations_en": obs_en,
        "observations_de": obs_de,
        "reaction_equation": eq,
        "reaction_type": "displacement",
        "ph_after": 5.0,
        "temperature_change": temp_change,
        "gas_produced": None,
        "precipitate": None,
        "thermodynamics": thermo,
    }


def _try_organic(resolved, ids, total_vol_ml, total_vol_l, heated: bool = False) -> Optional[dict]:
    """Organic reactions: esterification and saponification."""
    id_set = set(ids)

    # --- ESTERIFICATION: acid + alcohol -> ester + water ---
    # CH3COOH + ethanol -> ethyl acetate + H2O (requires heat + acid catalyst)
    acid_entry = None
    alcohol_entry = None
    has_acid_catalyst = False

    for inp, data, moles in resolved:
        if data["id"] == "ch3cooh":
            acid_entry = (inp, data, moles)
        if data["id"] in ("ethanol", "methanol"):
            alcohol_entry = (inp, data, moles)
        if data["id"] in ("h2so4", "hcl", "h3po4"):
            has_acid_catalyst = True

    if acid_entry and alcohol_entry:
        _, acid_data, acid_moles = acid_entry
        _, alc_data, alc_moles = alcohol_entry

        if not heated:
            return {
                "products": [],
                "observations_en": [
                    "No visible reaction at room temperature.",
                    "Esterification requires heating and an acid catalyst. Use the Bunsen burner.",
                ],
                "observations_de": [
                    "Keine sichtbare Reaktion bei Raumtemperatur.",
                    "Veresterung erfordert Erwaermung und einen Saeurekatalysator. Verwende den Bunsenbrenner.",
                ],
                "reaction_equation": "No reaction (heat required)",
                "reaction_type": "no reaction",
                "ph_after": 4.0,
                "temperature_change": 0.0,
                "gas_produced": None,
                "precipitate": None,
                "thermodynamics": _make_thermodynamics(0.0, 0.0, requires_heat=True, activation_energy_est=75.0),
            }

        ester_moles = min(acid_moles, alc_moles)
        # Equilibrium: only ~67% conversion
        if not has_acid_catalyst:
            ester_moles *= 0.3  # poor yield without catalyst
        else:
            ester_moles *= 0.67

        if alc_data["id"] == "ethanol":
            ester_name = "Ethyl Acetate"
            ester_name_de = "Ethylacetat"
            ester_formula = "CH3COOC2H5"
        else:
            ester_name = "Methyl Acetate"
            ester_name_de = "Methylacetat"
            ester_formula = "CH3COOCH3"

        delta_h = -10.0  # kJ/mol (mildly exothermic equilibrium)
        temp_change = _calc_temp_change(delta_h, ester_moles, total_vol_ml)
        thermo = _make_thermodynamics(delta_h, ester_moles, requires_heat=True, activation_energy_est=75.0)

        obs_en = [
            "A fruity smell is produced (ester formation).",
            f"{ester_name} forms as the esterification reaction proceeds.",
        ]
        obs_de = [
            "Ein fruchtiger Geruch entsteht (Esterbildung).",
            f"{ester_name_de} bildet sich durch die Veresterungsreaktion.",
        ]
        if has_acid_catalyst:
            obs_en.append("The acid catalyst (H2SO4) accelerates the reaction.")
            obs_de.append("Der Saeurekatalysator (H2SO4) beschleunigt die Reaktion.")
        else:
            obs_en.append("Without an acid catalyst, the yield is low.")
            obs_de.append("Ohne Saeurekatalysator ist die Ausbeute gering.")

        return {
            "products": [
                {"name": ester_name, "formula": ester_formula,
                 "state": "liquid", "color": "#f8f8f0", "amount": f"{ester_moles:.4f} mol"},
                {"name": "Water", "formula": "H2O",
                 "state": "liquid", "color": "#e6f2ff", "amount": f"{ester_moles:.4f} mol"},
            ],
            "observations_en": obs_en,
            "observations_de": obs_de,
            "reaction_equation": f"CH3COOH + {alc_data['formula']} -> {ester_formula} + H2O",
            "reaction_type": "esterification",
            "ph_after": 4.5,
            "temperature_change": temp_change,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": thermo,
        }

    # --- SAPONIFICATION: ester + NaOH -> soap (sodium carboxylate) + alcohol ---
    ester_entry = None
    base_entry = None
    for inp, data, moles in resolved:
        if data["id"] == "ethyl_acetate":
            ester_entry = (inp, data, moles)
        if data["id"] in ("naoh", "koh"):
            base_entry = (inp, data, moles)

    if ester_entry and base_entry:
        _, ester_data, ester_moles = ester_entry
        _, base_data, base_moles = base_entry
        soap_moles = min(ester_moles, base_moles)

        if base_data["id"] == "naoh":
            soap_name = "Sodium Acetate"
            soap_name_de = "Natriumacetat"
            soap_formula = "CH3COONa"
        else:
            soap_name = "Potassium Acetate"
            soap_name_de = "Kaliumacetat"
            soap_formula = "CH3COOK"

        delta_h = -49.0  # kJ/mol
        temp_change = _calc_temp_change(delta_h, soap_moles, total_vol_ml)
        thermo = _make_thermodynamics(delta_h, soap_moles)

        # Determine pH (excess NaOH → basic)
        if base_moles > ester_moles:
            excess_oh = base_moles - ester_moles
            ph = _calc_strong_base_ph(excess_oh, total_vol_l)
        else:
            ph = 8.5  # sodium acetate solution is mildly basic

        return {
            "products": [
                {"name": soap_name, "formula": soap_formula,
                 "state": "aqueous", "color": "#f0f0f0", "amount": f"{soap_moles:.4f} mol"},
                {"name": "Ethanol", "formula": "C2H5OH",
                 "state": "liquid", "color": "#f0f0f0", "amount": f"{soap_moles:.4f} mol"},
            ],
            "observations_en": [
                "The solution becomes soapy/foamy.",
                "Saponification: the ester is hydrolyzed by the strong base.",
                f"{soap_name} (a soap) and ethanol are produced.",
            ],
            "observations_de": [
                "Die Loesung wird seifig/schaumig.",
                "Verseifung: Der Ester wird durch die starke Base hydrolysiert.",
                f"{soap_name_de} (eine Seife) und Ethanol werden gebildet.",
            ],
            "reaction_equation": f"CH3COOC2H5 + {base_data['formula']} -> {soap_formula} + C2H5OH",
            "reaction_type": "saponification",
            "ph_after": round(ph, 2),
            "temperature_change": temp_change,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": thermo,
        }

    return None


def _try_combustion(resolved, ids, total_vol_ml, total_vol_l, heated: bool = False) -> Optional[dict]:
    """Combustion of organic solvents when heated (only pure organic, not in aqueous solution)."""
    if not heated:
        return None

    # Don't combust if mixed with aqueous reagents (water, acids, bases, salts in solution)
    id_set = set(ids)
    non_combustible_partners = {"water", "naoh", "koh", "hcl", "h2so4", "nh3"}
    if id_set & non_combustible_partners:
        return None

    # Only combust if there are exactly 2 chemicals and both are organic/solvents,
    # or if there's only the combustible + another organic
    has_aqueous = any(
        data.get("state") == "aqueous" for _, data, _ in resolved
        if data["id"] not in ("ethanol", "methanol", "acetone")
    )
    if has_aqueous:
        return None

    _combustibles: dict[str, dict] = {
        "ethanol": {
            "name": "Ethanol", "name_de": "Ethanol", "formula": "C2H5OH",
            "eq": "C2H5OH + 3 O2 -> 2 CO2 + 3 H2O",
            "flame_en": "blue", "flame_de": "blau",
            "co2_ratio": 2.0, "h2o_ratio": 3.0,
            "delta_h": -1367.0,  # kJ/mol
        },
        "methanol": {
            "name": "Methanol", "name_de": "Methanol", "formula": "CH3OH",
            "eq": "2 CH3OH + 3 O2 -> 2 CO2 + 4 H2O",
            "flame_en": "pale blue (nearly invisible)", "flame_de": "blassblau (fast unsichtbar)",
            "co2_ratio": 1.0, "h2o_ratio": 2.0,
            "delta_h": -726.0,  # kJ/mol
        },
        "acetone": {
            "name": "Acetone", "name_de": "Aceton", "formula": "CH3COCH3",
            "eq": "CH3COCH3 + 4 O2 -> 3 CO2 + 3 H2O",
            "flame_en": "bright yellow", "flame_de": "hellgelb",
            "co2_ratio": 3.0, "h2o_ratio": 3.0,
            "delta_h": -1790.0,  # kJ/mol
        },
    }

    for inp, data, moles in resolved:
        if data["id"] in _combustibles:
            info = _combustibles[data["id"]]
            co2_moles = moles * info["co2_ratio"]
            h2o_moles = moles * info["h2o_ratio"]
            delta_h = info["delta_h"]
            temp_change = _calc_temp_change(delta_h, moles, total_vol_ml)
            thermo = _make_thermodynamics(delta_h, moles, requires_heat=True, activation_energy_est=50.0)

            return {
                "products": [
                    {"name": "Carbon Dioxide", "formula": "CO2",
                     "state": "gas", "color": "#f0f0f0", "amount": f"{co2_moles:.4f} mol"},
                    {"name": "Water", "formula": "H2O",
                     "state": "gas", "color": "#e6f2ff", "amount": f"{h2o_moles:.4f} mol"},
                ],
                "observations_en": [
                    f"The {info['name'].lower()} burns with a {info['flame_en']} flame.",
                    "The combustion is highly exothermic.",
                    "CO2 and water vapor are produced.",
                ],
                "observations_de": [
                    f"Das {info['name_de']} brennt mit einer {info['flame_de']}en Flamme.",
                    "Die Verbrennung ist stark exotherm.",
                    "CO2 und Wasserdampf werden erzeugt.",
                ],
                "reaction_equation": info["eq"],
                "reaction_type": "combustion",
                "ph_after": 7.0,
                "temperature_change": temp_change,
                "gas_produced": "CO2",
                "precipitate": None,
                "thermodynamics": thermo,
            }

    return None


def _try_starch_iodine(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Starch + iodine/KI test -> deep blue-black complex."""
    id_set = set(ids)
    has_starch = "starch" in id_set
    has_iodide = "ki" in id_set

    if not has_starch or not has_iodide:
        return None

    # Need an oxidizer to generate I2 from KI, OR just KI + starch (trace I2 always present)
    oxidizers = {"h2o2", "kmno4", "naclo", "fecl3", "hno3"}
    has_oxidizer = bool(id_set & oxidizers)

    starch_moles = 0.0
    ki_moles = 0.0
    for inp, data, moles in resolved:
        if data["id"] == "starch":
            starch_moles = moles
        if data["id"] == "ki":
            ki_moles = moles

    complex_moles = min(starch_moles, ki_moles * 0.5)

    if has_oxidizer:
        obs_en = [
            "The solution turns deep blue-black - positive starch-iodine test!",
            "The oxidizer converts I- to I2, which forms a complex with starch.",
            "This is a classic food chemistry test for starch.",
        ]
        obs_de = [
            "Die Loesung faerbt sich tiefblau-schwarz - positiver Staerke-Iod-Test!",
            "Das Oxidationsmittel wandelt I- in I2 um, das einen Komplex mit Staerke bildet.",
            "Dies ist ein klassischer lebensmittelchemischer Nachweis fuer Staerke.",
        ]
    else:
        obs_en = [
            "A faint blue-black color appears - weak starch-iodine test.",
            "For a stronger result, add an oxidizer (e.g., H2O2) to generate more I2 from KI.",
        ]
        obs_de = [
            "Eine schwache blau-schwarze Faerbung erscheint - schwacher Staerke-Iod-Test.",
            "Fuer ein staerkeres Ergebnis ein Oxidationsmittel (z.B. H2O2) hinzufuegen, um mehr I2 aus KI zu erzeugen.",
        ]

    delta_h = -5.0  # very mild
    temp_change = _calc_temp_change(delta_h, complex_moles, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, complex_moles)

    return {
        "products": [
            {"name": "Starch-Iodine complex", "formula": "starch-I2",
             "state": "aqueous", "color": "#000033", "amount": f"{complex_moles:.4f} mol"},
        ],
        "observations_en": obs_en,
        "observations_de": obs_de,
        "reaction_equation": "starch + I2 -> starch-I2 complex (deep blue-black)",
        "reaction_type": "starch-iodine test",
        "ph_after": 7.0,
        "temperature_change": temp_change,
        "gas_produced": None,
        "precipitate": None,
        "thermodynamics": thermo,
    }


def _try_amphoteric_base(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Amphoteric metal + strong base: Al + NaOH -> NaAlO2 + H2."""
    id_set = set(ids)
    if "al_metal" not in id_set:
        return None

    base_entry = None
    al_entry = None
    for inp, data, moles in resolved:
        if data["id"] == "al_metal":
            al_entry = (inp, data, moles)
        if data["id"] in ("naoh", "koh"):
            base_entry = (inp, data, moles)

    if al_entry is None or base_entry is None:
        return None

    _, al_data, al_moles = al_entry
    _, base_data, base_moles = base_entry

    # 2 Al + 2 NaOH + 2 H2O -> 2 NaAlO2 + 3 H2
    # Simplified: Al + NaOH -> NaAlO2 + 1.5 H2
    reacted = min(al_moles, base_moles)
    h2_moles = reacted * 1.5
    product_moles = reacted

    if base_data["id"] == "naoh":
        product_formula = "NaAlO2"
        product_name = "Sodium Aluminate"
        product_name_de = "Natriumaluminat"
    else:
        product_formula = "KAlO2"
        product_name = "Potassium Aluminate"
        product_name_de = "Kaliumaluminat"

    delta_h = -420.0  # kJ/mol (strongly exothermic)
    temp_change = _calc_temp_change(delta_h, reacted, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, reacted, activation_energy_est=80.0)

    # pH: strongly basic (excess NaOH likely)
    excess_oh = base_moles - reacted
    if excess_oh > 0 and total_vol_l > 0:
        ph = _calc_strong_base_ph(excess_oh, total_vol_l)
    else:
        ph = 12.0

    return {
        "products": [
            {"name": product_name, "formula": product_formula,
             "state": "aqueous", "color": "#f0f0f0", "amount": f"{product_moles:.4f} mol"},
            {"name": "Hydrogen gas", "formula": "H2",
             "state": "gas", "color": "#f0f0f0", "amount": f"{h2_moles:.4f} mol"},
        ],
        "observations_en": [
            "Aluminium dissolves in the strong base - it's amphoteric!",
            "Hydrogen gas bubbles are produced.",
            f"{product_name} forms in solution.",
        ],
        "observations_de": [
            "Aluminium loest sich in der starken Base - es ist amphoter!",
            "Wasserstoffgasblasen werden erzeugt.",
            f"{product_name_de} bildet sich in Loesung.",
        ],
        "reaction_equation": f"2 Al + 2 {base_data['formula']} + 2 H2O -> 2 {product_formula} + 3 H2",
        "reaction_type": "amphoteric",
        "ph_after": round(ph, 2),
        "temperature_change": temp_change,
        "gas_produced": "H2",
        "precipitate": None,
        "thermodynamics": thermo,
    }


def _try_metal_alcohol(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Sodium + ethanol -> sodium ethoxide + H2."""
    id_set = set(ids)
    if "na_metal" not in id_set:
        return None

    na_entry = None
    alcohol_entry = None
    for inp, data, moles in resolved:
        if data["id"] == "na_metal":
            na_entry = (inp, data, moles)
        if data["id"] in ("ethanol", "methanol"):
            alcohol_entry = (inp, data, moles)

    if na_entry is None or alcohol_entry is None:
        return None

    _, na_data, na_moles = na_entry
    _, alc_data, alc_moles = alcohol_entry

    reacted = min(na_moles, alc_moles)
    h2_moles = reacted / 2.0

    if alc_data["id"] == "ethanol":
        product_name = "Sodium Ethoxide"
        product_name_de = "Natriumethanolat"
        product_formula = "C2H5ONa"
        eq = "2 Na + 2 C2H5OH -> 2 C2H5ONa + H2"
    else:
        product_name = "Sodium Methoxide"
        product_name_de = "Natriummethylat"
        product_formula = "CH3ONa"
        eq = "2 Na + 2 CH3OH -> 2 CH3ONa + H2"

    delta_h = -130.0  # kJ/mol (less vigorous than Na + water)
    temp_change = _calc_temp_change(delta_h, reacted, total_vol_ml)
    thermo = _make_thermodynamics(delta_h, reacted, activation_energy_est=30.0)

    return {
        "products": [
            {"name": product_name, "formula": product_formula,
             "state": "aqueous", "color": "#f0f0f0", "amount": f"{reacted:.4f} mol"},
            {"name": "Hydrogen gas", "formula": "H2",
             "state": "gas", "color": "#f0f0f0", "amount": f"{h2_moles:.4f} mol"},
        ],
        "observations_en": [
            f"Sodium dissolves in the {alc_data['name'].lower()} with gentle effervescence.",
            "Hydrogen gas bubbles are produced (less vigorous than with water).",
            f"{product_name} forms in solution.",
        ],
        "observations_de": [
            f"Natrium loest sich im {alc_data['name_de']} unter leichtem Aufschaumen.",
            "Wasserstoffgasblasen werden erzeugt (weniger heftig als mit Wasser).",
            f"{product_name_de} bildet sich in Loesung.",
        ],
        "reaction_equation": eq,
        "reaction_type": "redox",
        "ph_after": 12.0,
        "temperature_change": temp_change,
        "gas_produced": "H2",
        "precipitate": None,
        "thermodynamics": thermo,
    }


# ---------------------------------------------------------------------------
# NEW EXPERIMENT TYPE HANDLERS (Food Chemistry, Dye, Polymer, Electrochem)
# ---------------------------------------------------------------------------


def _try_food_chemistry(resolved, ids, total_vol_ml, total_vol_l, heated: bool = False) -> Optional[dict]:
    """Food chemistry tests: Fehling's, Benedict's, Biuret, iodine-starch, Vitamin C, saponification."""
    id_set = set(ids)

    # --- FEHLING'S TEST: reducing sugar + Fehling A + B (heated) -> brick-red Cu2O ---
    reducing_sugars = {"glucose", "lactose"}
    has_reducing_sugar = bool(id_set & reducing_sugars)
    has_fehling_a = "fehling_a" in id_set
    has_fehling_b = "fehling_b" in id_set

    if has_reducing_sugar and has_fehling_a and has_fehling_b:
        if not heated:
            return {
                "products": [],
                "observations_en": [
                    "The blue Fehling's solution is mixed with the sugar solution.",
                    "No color change at room temperature - HEAT REQUIRED for this test!",
                ],
                "observations_de": [
                    "Die blaue Fehling-Loesung wird mit der Zuckerloesung gemischt.",
                    "Kein Farbwechsel bei Raumtemperatur - ERWAERMUNG ERFORDERLICH fuer diesen Test!",
                ],
                "reaction_equation": "No reaction (heat required)",
                "reaction_type": "no reaction",
                "ph_after": 12.0,
                "temperature_change": 0.0,
                "gas_produced": None,
                "precipitate": None,
                "thermodynamics": _make_thermodynamics(0.0, 0.0, requires_heat=True),
            }

        sugar_name = "Glucose" if "glucose" in id_set else "Lactose"
        sugar_name_de = "Glucose" if "glucose" in id_set else "Lactose"
        sugar_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] in reducing_sugars:
                sugar_moles = moles
                break
        product_moles = sugar_moles

        return {
            "products": [
                {"name": "Copper(I) Oxide", "formula": "Cu2O",
                 "state": "solid", "color": "#cc4400", "amount": f"{product_moles:.4f} mol"},
            ],
            "observations_en": [
                "The blue solution turns brick-red/orange - positive test for reducing sugars!",
                f"{sugar_name} reduces Cu2+ to Cu+ forming a red precipitate of Cu2O.",
                "Fehling's test is positive - a reducing sugar is present.",
            ],
            "observations_de": [
                "Die blaue Loesung faerbt sich ziegelrot/orange - positiver Test auf reduzierende Zucker!",
                f"{sugar_name_de} reduziert Cu2+ zu Cu+ unter Bildung eines roten Cu2O-Niederschlags.",
                "Fehling-Test ist positiv - ein reduzierender Zucker ist vorhanden.",
            ],
            "reaction_equation": f"{sugar_name} + 2 Cu^2+ + 5 OH- -> Cu2O (red) + {sugar_name} acid + 3 H2O",
            "reaction_type": "fehling test",
            "ph_after": 12.0,
            "temperature_change": _calc_temp_change(-50.0, product_moles, total_vol_ml),
            "gas_produced": None,
            "precipitate": {"name": "Copper(I) Oxide", "formula": "Cu2O", "color": "#cc4400"},
            "thermodynamics": _make_thermodynamics(-50.0, product_moles, requires_heat=True),
        }

    # --- BENEDICT'S TEST: reducing sugar + Benedict's (heated) -> orange/red ---
    has_benedicts = "benedicts" in id_set
    if has_reducing_sugar and has_benedicts:
        if not heated:
            return {
                "products": [],
                "observations_en": [
                    "The blue Benedict's reagent is mixed with the sugar solution.",
                    "No color change at room temperature - HEAT REQUIRED!",
                ],
                "observations_de": [
                    "Das blaue Benedict-Reagenz wird mit der Zuckerloesung gemischt.",
                    "Kein Farbwechsel bei Raumtemperatur - ERWAERMUNG ERFORDERLICH!",
                ],
                "reaction_equation": "No reaction (heat required)",
                "reaction_type": "no reaction",
                "ph_after": 9.0,
                "temperature_change": 0.0,
                "gas_produced": None,
                "precipitate": None,
                "thermodynamics": _make_thermodynamics(0.0, 0.0, requires_heat=True),
            }

        sugar_name = "Glucose" if "glucose" in id_set else "Lactose"
        sugar_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] in reducing_sugars:
                sugar_moles = moles
                break

        return {
            "products": [
                {"name": "Copper(I) Oxide", "formula": "Cu2O",
                 "state": "solid", "color": "#cc4400", "amount": f"{sugar_moles:.4f} mol"},
            ],
            "observations_en": [
                "Color changes from blue through green to orange-red - reducing sugar detected!",
                "Benedict's test is positive. The color intensity indicates the sugar concentration.",
                "Cu2+ is reduced to Cu+ forming the orange-red Cu2O precipitate.",
            ],
            "observations_de": [
                "Farbwechsel von blau ueber gruen zu orange-rot - reduzierender Zucker nachgewiesen!",
                "Benedict-Test ist positiv. Die Farbintensitaet zeigt die Zuckerkonzentration an.",
                "Cu2+ wird zu Cu+ reduziert unter Bildung des orange-roten Cu2O-Niederschlags.",
            ],
            "reaction_equation": f"{sugar_name} + Cu^2+ (Benedict's) -> Cu2O (orange-red) + acid",
            "reaction_type": "benedict test",
            "ph_after": 9.0,
            "temperature_change": _calc_temp_change(-50.0, sugar_moles, total_vol_ml),
            "gas_produced": None,
            "precipitate": {"name": "Copper(I) Oxide", "formula": "Cu2O", "color": "#cc4400"},
            "thermodynamics": _make_thermodynamics(-50.0, sugar_moles, requires_heat=True),
        }

    # --- BIURET TEST: protein + biuret_reagent -> purple ---
    proteins = {"egg_albumin", "casein", "gelatin"}
    has_protein = bool(id_set & proteins)
    has_biuret = "biuret_reagent" in id_set

    if has_protein and has_biuret:
        protein_name = None
        protein_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] in proteins:
                protein_name = data["name"]
                protein_moles = moles
                break

        return {
            "products": [
                {"name": "Cu-protein complex", "formula": "Cu-peptide complex",
                 "state": "aqueous", "color": "#660099", "amount": "trace"},
            ],
            "observations_en": [
                "Solution turns purple/violet - proteins detected!",
                f"{protein_name} contains peptide bonds that complex with Cu2+ ions.",
                "The Biuret test is positive for proteins with two or more peptide bonds.",
            ],
            "observations_de": [
                "Die Loesung faerbt sich violett - Proteine nachgewiesen!",
                f"{protein_name} enthaelt Peptidbindungen, die mit Cu2+-Ionen komplexieren.",
                "Der Biuret-Test ist positiv fuer Proteine mit zwei oder mehr Peptidbindungen.",
            ],
            "reaction_equation": "Protein + Cu^2+ (alkaline) -> violet Cu-peptide complex",
            "reaction_type": "biuret test",
            "ph_after": 13.0,
            "temperature_change": 0.0,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-5.0, protein_moles),
        }

    # --- IODINE-STARCH TEST with iodine_solution ---
    has_starch = "starch" in id_set
    has_iodine_sol = "iodine_solution" in id_set

    if has_starch and has_iodine_sol:
        starch_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "starch":
                starch_moles = moles
                break

        return {
            "products": [
                {"name": "Starch-Iodine complex", "formula": "starch-I2",
                 "state": "aqueous", "color": "#000033", "amount": f"{starch_moles:.4f} mol"},
            ],
            "observations_en": [
                "The solution turns deep blue-black - positive starch-iodine test!",
                "Iodine molecules fit inside the helical structure of starch (amylose).",
                "This is the classic test for starch in food chemistry.",
            ],
            "observations_de": [
                "Die Loesung faerbt sich tiefblau-schwarz - positiver Staerke-Iod-Test!",
                "Iodmolekuele passen in die helikale Struktur der Staerke (Amylose).",
                "Dies ist der klassische Nachweis fuer Staerke in der Lebensmittelchemie.",
            ],
            "reaction_equation": "starch + I2 (Lugol's) -> starch-I2 complex (deep blue-black)",
            "reaction_type": "starch-iodine test",
            "ph_after": 7.0,
            "temperature_change": 0.0,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-5.0, starch_moles),
        }

    # --- VITAMIN C TEST: vitamin_c + iodine_solution -> iodine decolorized ---
    has_vitamin_c = "vitamin_c" in id_set
    if has_vitamin_c and has_iodine_sol:
        vc_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "vitamin_c":
                vc_moles = moles
                break

        return {
            "products": [
                {"name": "Dehydroascorbic acid", "formula": "C6H6O6",
                 "state": "aqueous", "color": "#f0f0f0", "amount": f"{vc_moles:.4f} mol"},
                {"name": "Iodide ions", "formula": "I-",
                 "state": "aqueous", "color": "#f0f0f0", "amount": f"{vc_moles:.4f} mol"},
            ],
            "observations_en": [
                "The brown iodine solution becomes colorless - Vitamin C (ascorbic acid) detected!",
                "Ascorbic acid reduces I2 to I- (colorless iodide ions).",
                "The amount of iodine decolorized is proportional to the Vitamin C content.",
            ],
            "observations_de": [
                "Die braune Iodloesung wird farblos - Vitamin C (Ascorbinsaeure) nachgewiesen!",
                "Ascorbinsaeure reduziert I2 zu I- (farblose Iodid-Ionen).",
                "Die Menge des entfaerbten Iods ist proportional zum Vitamin-C-Gehalt.",
            ],
            "reaction_equation": "C6H8O6 + I2 -> C6H6O6 + 2 HI",
            "reaction_type": "vitamin c test",
            "ph_after": 3.5,
            "temperature_change": 0.0,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-30.0, vc_moles),
        }

    # --- FAT SAPONIFICATION: vegetable_oil + NaOH (heated) -> soap + glycerol ---
    has_oil = "vegetable_oil" in id_set
    base_for_soap = id_set & {"naoh", "koh", "sodium_hydroxide_dilute"}

    if has_oil and base_for_soap:
        if not heated:
            return {
                "products": [],
                "observations_en": [
                    "The oil floats on top of the NaOH solution.",
                    "No reaction at room temperature - HEAT REQUIRED for saponification!",
                ],
                "observations_de": [
                    "Das Oel schwimmt auf der NaOH-Loesung.",
                    "Keine Reaktion bei Raumtemperatur - ERWAERMUNG ERFORDERLICH fuer Verseifung!",
                ],
                "reaction_equation": "No reaction (heat required)",
                "reaction_type": "no reaction",
                "ph_after": 13.0,
                "temperature_change": 0.0,
                "gas_produced": None,
                "precipitate": None,
                "thermodynamics": _make_thermodynamics(0.0, 0.0, requires_heat=True),
            }

        oil_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "vegetable_oil":
                oil_moles = moles
                break
        soap_moles = oil_moles

        return {
            "products": [
                {"name": "Soap (sodium carboxylate)", "formula": "RCOONa",
                 "state": "aqueous", "color": "#ffffff", "amount": f"{soap_moles * 3:.4f} mol"},
                {"name": "Glycerol", "formula": "C3H8O3",
                 "state": "liquid", "color": "#f8f8f8", "amount": f"{soap_moles:.4f} mol"},
            ],
            "observations_en": [
                "The oil layer disappears. A soapy solution forms - saponification!",
                "The triglyceride is hydrolyzed by NaOH into soap (fatty acid salts) and glycerol.",
                "This is how soap has been made for thousands of years.",
            ],
            "observations_de": [
                "Die Oelschicht verschwindet. Eine seifige Loesung bildet sich - Verseifung!",
                "Das Triglycerid wird durch NaOH in Seife (Fettsaeuresalze) und Glycerin hydrolysiert.",
                "So wird seit Jahrtausenden Seife hergestellt.",
            ],
            "reaction_equation": "Triglyceride + 3 NaOH -> 3 RCOONa (soap) + C3H8O3 (glycerol)",
            "reaction_type": "saponification",
            "ph_after": 12.0,
            "temperature_change": _calc_temp_change(-40.0, soap_moles, total_vol_ml),
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-40.0, soap_moles, requires_heat=True),
        }

    return None


def _try_dye_reactions(resolved, ids, total_vol_ml, total_vol_l, heated: bool = False) -> Optional[dict]:
    """Dye chemistry reactions: methylene blue, crystal violet, etc."""
    id_set = set(ids)

    # --- METHYLENE BLUE DECOLORIZATION: methylene_blue + glucose + NaOH (heated) ---
    has_mb = "methylene_blue" in id_set
    has_glucose = "glucose" in id_set
    has_base = bool(id_set & {"naoh", "koh", "sodium_hydroxide_dilute"})

    if has_mb and has_glucose and has_base:
        if not heated:
            return {
                "products": [],
                "observations_en": [
                    "The blue methylene blue solution is mixed with glucose and NaOH.",
                    "No visible change yet - HEAT REQUIRED to start the Blue Bottle reaction!",
                ],
                "observations_de": [
                    "Die blaue Methylenblau-Loesung wird mit Glucose und NaOH gemischt.",
                    "Noch kein sichtbarer Wechsel - ERWAERMUNG ERFORDERLICH fuer die Blaue-Flasche-Reaktion!",
                ],
                "reaction_equation": "No reaction (heat required)",
                "reaction_type": "no reaction",
                "ph_after": 13.0,
                "temperature_change": 0.0,
                "gas_produced": None,
                "precipitate": None,
                "thermodynamics": _make_thermodynamics(0.0, 0.0, requires_heat=True),
            }

        mb_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "methylene_blue":
                mb_moles = moles
                break

        return {
            "products": [
                {"name": "Leucomethylene blue (colorless)", "formula": "C16H19N3S",
                 "state": "aqueous", "color": "#f0f0f0", "amount": f"{mb_moles:.4f} mol"},
            ],
            "observations_en": [
                "The blue color fades to colorless (Blue Bottle experiment!). Shake to re-blue it.",
                "Glucose reduces methylene blue to its colorless leuco form in alkaline solution.",
                "Shaking reintroduces oxygen which re-oxidizes it back to blue - a reversible reaction!",
            ],
            "observations_de": [
                "Die blaue Farbe verblasst zu farblos (Blaue-Flasche-Experiment!). Schuetteln faerbt es wieder blau.",
                "Glucose reduziert Methylenblau in alkalischer Loesung zu seiner farblosen Leuko-Form.",
                "Schuetteln fuehrt Sauerstoff zu, der es wieder zu blau oxidiert - eine reversible Reaktion!",
            ],
            "reaction_equation": "Methylene blue + glucose + NaOH -> leucomethylene blue (colorless)",
            "reaction_type": "blue bottle",
            "ph_after": 13.0,
            "temperature_change": _calc_temp_change(-10.0, mb_moles, total_vol_ml),
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-10.0, mb_moles, requires_heat=True),
        }

    # --- CRYSTAL VIOLET + NaOH -> fading ---
    has_cv = "crystal_violet" in id_set
    if has_cv and has_base:
        cv_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "crystal_violet":
                cv_moles = moles
                break

        return {
            "products": [
                {"name": "Crystal violet carbinol (colorless)", "formula": "CV-OH",
                 "state": "aqueous", "color": "#f0f0f0", "amount": f"{cv_moles:.4f} mol"},
            ],
            "observations_en": [
                "The purple color slowly fades - kinetics demonstration.",
                "OH- attacks the central carbon of crystal violet, breaking the conjugated system.",
                "The rate of fading depends on NaOH concentration - a classic kinetics experiment.",
            ],
            "observations_de": [
                "Die violette Farbe verblasst langsam - Kinetik-Demonstration.",
                "OH- greift den zentralen Kohlenstoff von Kristallviolett an und unterbricht das konjugierte System.",
                "Die Verblassungsrate haengt von der NaOH-Konzentration ab - ein klassisches Kinetik-Experiment.",
            ],
            "reaction_equation": "Crystal violet + OH- -> CV-OH (colorless carbinol)",
            "reaction_type": "kinetics",
            "ph_after": 13.0,
            "temperature_change": 0.0,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-15.0, cv_moles),
        }

    return None


def _try_electroplating(resolved, ids, total_vol_ml, total_vol_l) -> Optional[dict]:
    """Electroplating / galvanic cell conceptual reactions."""
    id_set = set(ids)

    # --- Copper electroplating: copper_electrode + cuso4_conc + zinc_electrode ---
    has_cu_electrode = "copper_electrode" in id_set
    has_zn_electrode = "zinc_electrode" in id_set
    has_cuso4 = bool(id_set & {"cuso4_conc", "cuso4", "copper_sulfate_solid"})

    if has_cu_electrode and has_zn_electrode and has_cuso4:
        zn_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "zinc_electrode":
                zn_moles = moles
                break
        cu_moles = min(zn_moles, 0.01)  # small amount for demo

        return {
            "products": [
                {"name": "Copper deposit", "formula": "Cu",
                 "state": "solid", "color": "#b87333", "amount": f"{cu_moles:.4f} mol"},
                {"name": "Zinc sulfate", "formula": "ZnSO4",
                 "state": "aqueous", "color": "#f0f0f0", "amount": f"{cu_moles:.4f} mol"},
            ],
            "observations_en": [
                "Zinc becomes coated with a layer of copper (reddish-brown deposit).",
                "Zn is more reactive than Cu - it displaces Cu2+ from solution.",
                "This demonstrates the Daniell cell / electrochemical series.",
                "Voltage: ~1.10 V (Zn|Zn2+ || Cu2+|Cu)",
            ],
            "observations_de": [
                "Zink wird mit einer Kupferschicht ueberzogen (rotbrauner Belag).",
                "Zn ist reaktiver als Cu - es verdraengt Cu2+ aus der Loesung.",
                "Dies demonstriert das Daniell-Element / die elektrochemische Spannungsreihe.",
                "Spannung: ~1,10 V (Zn|Zn2+ || Cu2+|Cu)",
            ],
            "reaction_equation": "Zn + CuSO4 -> ZnSO4 + Cu",
            "reaction_type": "electroplating",
            "ph_after": 5.0,
            "temperature_change": _calc_temp_change(-217.0, cu_moles, total_vol_ml),
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-217.0, cu_moles),
        }

    # --- Iron + copper sulfate electroplating ---
    has_fe_electrode = "iron_electrode" in id_set
    if has_fe_electrode and has_cuso4:
        fe_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "iron_electrode":
                fe_moles = moles
                break
        cu_moles = min(fe_moles, 0.01)

        return {
            "products": [
                {"name": "Copper deposit", "formula": "Cu",
                 "state": "solid", "color": "#b87333", "amount": f"{cu_moles:.4f} mol"},
                {"name": "Iron(II) sulfate", "formula": "FeSO4",
                 "state": "aqueous", "color": "#88aa88", "amount": f"{cu_moles:.4f} mol"},
            ],
            "observations_en": [
                "The iron electrode becomes coated with copper (reddish-brown).",
                "Fe is more reactive than Cu, displacing Cu2+ from solution.",
                "The solution color fades from blue to pale green (Fe2+).",
            ],
            "observations_de": [
                "Die Eisenelektrode wird mit Kupfer ueberzogen (rotbraun).",
                "Fe ist reaktiver als Cu und verdraengt Cu2+ aus der Loesung.",
                "Die Loesungsfarbe wechselt von blau zu blassgruen (Fe2+).",
            ],
            "reaction_equation": "Fe + CuSO4 -> FeSO4 + Cu",
            "reaction_type": "electroplating",
            "ph_after": 5.0,
            "temperature_change": _calc_temp_change(-153.0, cu_moles, total_vol_ml),
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-153.0, cu_moles),
        }

    return None


def _try_polymer_reactions(resolved, ids, total_vol_ml, total_vol_l, heated: bool = False) -> Optional[dict]:
    """Polymer chemistry: slime making, silica garden, supersaturation."""
    id_set = set(ids)

    # --- SLIME: PVA glue + borax -> cross-linked polymer ---
    has_pva = "pva_glue" in id_set
    has_borax = "borax" in id_set

    if has_pva and has_borax:
        pva_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "pva_glue":
                pva_moles = moles
                break

        return {
            "products": [
                {"name": "Cross-linked PVA (slime)", "formula": "PVA-borate",
                 "state": "solid", "color": "#ffffff", "amount": "gel"},
            ],
            "observations_en": [
                "The glue thickens into a stretchy slime! (Cross-linked polymer)",
                "Borate ions from borax cross-link the PVA polymer chains.",
                "The slime is a non-Newtonian fluid - it flows slowly but breaks when pulled quickly.",
            ],
            "observations_de": [
                "Der Kleber verdickt sich zu dehnbarem Schleim! (Vernetztes Polymer)",
                "Borat-Ionen aus Borax vernetzen die PVA-Polymerketten.",
                "Der Schleim ist eine nicht-newtonsche Fluessigkeit - fliesst langsam, reisst bei schnellem Ziehen.",
            ],
            "reaction_equation": "PVA + Na2B4O7 -> cross-linked PVA-borate gel (slime)",
            "reaction_type": "polymerization",
            "ph_after": 9.0,
            "temperature_change": 0.0,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(-5.0, pva_moles),
        }

    # --- SILICA GARDEN: sodium_silicate + metal salt -> colored growths ---
    has_silicate = "sodium_silicate" in id_set
    metal_salt_for_garden = id_set & {"cuso4", "fecl3", "cocl2", "nicl2", "cuso4_conc", "copper_sulfate_solid"}

    if has_silicate and metal_salt_for_garden:
        salt_id = next(iter(metal_salt_for_garden))
        salt_data_garden = CHEMICALS.get(salt_id, {})
        salt_name = salt_data_garden.get("name", salt_id)
        salt_color = salt_data_garden.get("color", "#888888")

        _garden_colors = {
            "cuso4": ("blue", "blaue"), "cuso4_conc": ("blue", "blaue"),
            "copper_sulfate_solid": ("blue", "blaue"),
            "fecl3": ("brown-orange", "braun-orange"), "cocl2": ("pink-purple", "rosa-violette"),
            "nicl2": ("green", "gruene"),
        }
        color_en, color_de = _garden_colors.get(salt_id, ("colored", "farbige"))

        return {
            "products": [
                {"name": "Metal silicate growths", "formula": "metal silicate",
                 "state": "solid", "color": salt_color, "amount": "structures"},
            ],
            "observations_en": [
                "Colorful crystalline structures grow upward from the salt - a chemical garden!",
                f"The {salt_name} reacts with sodium silicate to form {color_en} silicate tubes.",
                "Osmotic pressure drives water through the semipermeable silicate membrane, extending the growths.",
            ],
            "observations_de": [
                "Bunte kristalline Strukturen wachsen vom Salz nach oben - ein chemischer Garten!",
                f"Das {salt_name} reagiert mit Natriumsilikat zu {color_de}n Silikatroehren.",
                "Osmotischer Druck treibt Wasser durch die semipermeable Silikatmembran und verlaengert die Wucherungen.",
            ],
            "reaction_equation": f"{salt_name} + Na2SiO3 -> metal silicate (insoluble tubes) + Na salt",
            "reaction_type": "chemical garden",
            "ph_after": 11.0,
            "temperature_change": 0.0,
            "gas_produced": None,
            "precipitate": {"name": "Metal silicate", "formula": "MSiO3", "color": salt_color},
            "thermodynamics": _make_thermodynamics(-10.0, 0.001),
        }

    # --- SUPERSATURATION: sodium_thiosulfate (heated then cooled) ---
    has_thiosulfate = "sodium_thiosulfate" in id_set
    has_water = "water" in id_set

    if has_thiosulfate and has_water and heated:
        thio_moles = 0.0
        for _, data, moles in resolved:
            if data["id"] == "sodium_thiosulfate":
                thio_moles = moles
                break

        return {
            "products": [
                {"name": "Na2S2O3 crystals", "formula": "Na2S2O3",
                 "state": "solid", "color": "#ffffff", "amount": f"{thio_moles:.4f} mol"},
            ],
            "observations_en": [
                "Crystals rapidly form from the supersaturated solution! (Exothermic crystallization)",
                "Heating dissolved more sodium thiosulfate than normally possible.",
                "On cooling/seeding, the excess solute crystallizes dramatically, releasing heat.",
            ],
            "observations_de": [
                "Kristalle bilden sich rasch aus der uebersaettigten Loesung! (Exotherme Kristallisation)",
                "Erwaermung loeste mehr Natriumthiosulfat als normalerweise moeglich.",
                "Beim Abkuehlen/Impfen kristallisiert der ueberschuessige Stoff dramatisch unter Waermeabgabe.",
            ],
            "reaction_equation": "Na2S2O3 (supersaturated) -> Na2S2O3 (crystals) + heat",
            "reaction_type": "crystallization",
            "ph_after": 7.0,
            "temperature_change": _calc_temp_change(-20.0, thio_moles, total_vol_ml),
            "gas_produced": None,
            "precipitate": {"name": "Sodium thiosulfate crystals", "formula": "Na2S2O3", "color": "#ffffff"},
            "thermodynamics": _make_thermodynamics(-20.0, thio_moles),
        }

    return None


def _try_thermite(resolved, ids, total_vol_ml, total_vol_l, heated: bool = False) -> Optional[dict]:
    """Thermite reaction: Fe2O3 + Al (heated) -> Al2O3 + Fe."""
    id_set = set(ids)
    has_iron_oxide = "iron_oxide" in id_set
    has_al_powder = "aluminum_powder" in id_set

    if not has_iron_oxide or not has_al_powder:
        return None

    if not heated:
        return {
            "products": [],
            "observations_en": [
                "The iron oxide and aluminium powder are mixed (thermite mixture).",
                "No reaction at room temperature - requires EXTREME HEAT to ignite (~1500C)!",
                "WARNING: This reaction is extremely exothermic and dangerous in real life.",
            ],
            "observations_de": [
                "Das Eisenoxid und Aluminiumpulver sind gemischt (Thermit-Mischung).",
                "Keine Reaktion bei Raumtemperatur - erfordert EXTREME HITZE zum Zuenden (~1500C)!",
                "WARNUNG: Diese Reaktion ist extrem exotherm und im wirklichen Leben gefaehrlich.",
            ],
            "reaction_equation": "No reaction (extreme heat required)",
            "reaction_type": "no reaction",
            "ph_after": 7.0,
            "temperature_change": 0.0,
            "gas_produced": None,
            "precipitate": None,
            "thermodynamics": _make_thermodynamics(0.0, 0.0, requires_heat=True, activation_energy_est=300.0),
        }

    al_moles = 0.0
    fe2o3_moles = 0.0
    for _, data, moles in resolved:
        if data["id"] == "aluminum_powder":
            al_moles = moles
        if data["id"] == "iron_oxide":
            fe2o3_moles = moles

    # 2 Al + Fe2O3 -> Al2O3 + 2 Fe
    extent = min(al_moles / 2.0, fe2o3_moles)
    fe_moles = extent * 2.0
    delta_h = -851.5  # kJ/mol Fe2O3

    return {
        "products": [
            {"name": "Aluminium Oxide", "formula": "Al2O3",
             "state": "solid", "color": "#ffffff", "amount": f"{extent:.4f} mol"},
            {"name": "Molten Iron", "formula": "Fe",
             "state": "liquid", "color": "#ff4400", "amount": f"{fe_moles:.4f} mol"},
        ],
        "observations_en": [
            "EXTREMELY EXOTHERMIC! Brilliant white sparks and intense heat (~2500C)!",
            "Molten iron forms as aluminium reduces the iron oxide.",
            "The thermite reaction produces temperatures hot enough to weld steel.",
            "WARNING: Never attempt this without proper safety equipment!",
        ],
        "observations_de": [
            "EXTREM EXOTHERM! Gleissend weisse Funken und intensive Hitze (~2500C)!",
            "Fluessiges Eisen bildet sich, da Aluminium das Eisenoxid reduziert.",
            "Die Thermitreaktion erzeugt Temperaturen, die heiss genug zum Schweissen von Stahl sind.",
            "WARNUNG: Niemals ohne entsprechende Sicherheitsausruestung durchfuehren!",
        ],
        "reaction_equation": "2 Al + Fe2O3 -> Al2O3 + 2 Fe + heat (851 kJ)",
        "reaction_type": "thermite",
        "ph_after": 7.0,
        "temperature_change": _calc_temp_change(delta_h, extent, total_vol_ml),
        "gas_produced": None,
        "precipitate": None,
        "thermodynamics": _make_thermodynamics(delta_h, extent, requires_heat=True, activation_energy_est=300.0),
    }


# ---------------------------------------------------------------------------
# HELPER: build a salt formula from cation/anion strings
# ---------------------------------------------------------------------------

def _build_salt_formula(cation: str, anion: str, cat_charge: int, an_charge: int) -> str:
    """Build a simplified salt formula from ion strings and charges."""
    from math import gcd as _gcd

    # Strip charge notation for formula building
    cat_base = (cation.replace("+", "").replace("^2", "").replace("^3", "")
                .replace("^", "").strip())
    an_base = (anion.replace("-", "").replace("^2", "").replace("^3", "")
               .replace("^", "").strip())

    g = _gcd(cat_charge, an_charge) if cat_charge > 0 and an_charge > 0 else 1
    cat_count = an_charge // g
    an_count = cat_charge // g

    if cat_count == 1 and an_count == 1:
        return f"{cat_base}{an_base}"
    elif cat_count == 1:
        if len(an_base) > 3:
            return f"{cat_base}({an_base}){an_count}"
        return f"{cat_base}{an_base}{an_count}"
    elif an_count == 1:
        if len(cat_base) > 3:
            return f"({cat_base}){cat_count}{an_base}"
        return f"{cat_base}{cat_count}{an_base}"
    else:
        return f"{cat_base}{cat_count}{an_base}{an_count}" if len(an_base) <= 3 \
            else f"{cat_base}{cat_count}({an_base}){an_count}"
