# =============================================================================
# PROPRIETARY SOFTWARE — Carl Gutsmann © 2026
# Weitergabe an Dritte strengstens untersagt / Redistribution strictly prohibited
# =============================================================================

from fastapi import APIRouter, HTTPException
from fastapi.responses import Response
from pydantic import BaseModel
from typing import Optional

from chemistry.elements_service import (
    get_all_elements, get_element_by_number, get_element_by_symbol,
    get_elements_by_category, get_elements_by_block, search_elements
)
from chemistry.molecules import (
    analyze_molecule, get_bond_analysis, get_2d_svg, detect_chirality,
    get_3d_molblock, get_2d_svg_explicit_h, get_2d_svg_lewis
)
from chemistry.properties import estimate_properties
from chemistry.electronegativity import analyze_electronegativity
from chemistry.reactions import balance_equation, predict_reaction_type
from chemistry.catalog import (
    search_by_name, search_by_formula, search_by_smiles,
    get_molecule_image_url, filter_results, autocomplete, lookup_names
)

router = APIRouter(prefix="/api")


# --- Request Models ---

class SmilesRequest(BaseModel):
    smiles: str
    width: Optional[int] = 400
    height: Optional[int] = 300
    number_carbons: Optional[bool] = False
    highlight_atoms: Optional[list[int]] = None


class BalanceRequest(BaseModel):
    reactants: list[str]
    products: list[str]


class ReactionTypeRequest(BaseModel):
    reactants: list[str]
    reagents: Optional[list[str]] = None


# --- Element Endpoints ---

@router.get("/elements")
def list_elements():
    return get_all_elements()


@router.get("/elements/search/{query}")
def search_elements_endpoint(query: str):
    results = search_elements(query)
    if not results:
        raise HTTPException(status_code=404, detail="No elements found")
    return results


@router.get("/elements/category/{category}")
def elements_by_category(category: str):
    results = get_elements_by_category(category)
    if not results:
        raise HTTPException(status_code=404, detail=f"No elements in category: {category}")
    return results


@router.get("/elements/block/{block}")
def elements_by_block(block: str):
    if block not in ("s", "p", "d", "f"):
        raise HTTPException(status_code=400, detail="Block must be s, p, d, or f")
    results = get_elements_by_block(block)
    return results


@router.get("/elements/{identifier}")
def get_element(identifier: str):
    # Try as number first
    try:
        n = int(identifier)
        el = get_element_by_number(n)
    except ValueError:
        el = get_element_by_symbol(identifier)

    if el is None:
        raise HTTPException(status_code=404, detail=f"Element not found: {identifier}")
    return el


# --- Molecule Endpoints ---

@router.post("/molecules/analyze")
def analyze_molecule_endpoint(req: SmilesRequest):
    result = analyze_molecule(req.smiles)
    if result is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return result


@router.post("/molecules/bonds")
def bond_analysis_endpoint(req: SmilesRequest):
    result = get_bond_analysis(req.smiles)
    if result is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return result


@router.post("/molecules/chirality")
def chirality_endpoint(req: SmilesRequest):
    result = detect_chirality(req.smiles)
    if result is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return result


@router.post("/molecules/svg")
def svg_endpoint(req: SmilesRequest):
    svg = get_2d_svg(req.smiles, req.width, req.height, req.number_carbons, req.highlight_atoms)
    if svg is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return Response(content=svg, media_type="image/svg+xml")


@router.post("/molecules/3d")
def molblock_3d_endpoint(req: SmilesRequest):
    molblock = get_3d_molblock(req.smiles)
    if molblock is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return Response(content=molblock, media_type="text/plain")


@router.post("/molecules/electronegativity")
def electronegativity_endpoint(req: SmilesRequest):
    result = analyze_electronegativity(req.smiles)
    if result is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return result


@router.post("/molecules/properties")
def properties_endpoint(req: SmilesRequest):
    result = estimate_properties(req.smiles)
    if result is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return result


@router.post("/molecules/svg-explicit-h")
def svg_explicit_h_endpoint(req: SmilesRequest):
    svg = get_2d_svg_explicit_h(req.smiles, req.width, req.height, req.highlight_atoms)
    if svg is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return Response(content=svg, media_type="image/svg+xml")


@router.post("/molecules/svg-lewis")
def svg_lewis_endpoint(req: SmilesRequest):
    svg = get_2d_svg_lewis(req.smiles, req.width, req.height, req.highlight_atoms)
    if svg is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return Response(content=svg, media_type="image/svg+xml")


# --- Reaction Endpoints ---

@router.post("/reactions/balance")
def balance_endpoint(req: BalanceRequest):
    if not req.reactants or not req.products:
        raise HTTPException(status_code=400, detail="Reactants and products are required")
    return balance_equation(req.reactants, req.products)


@router.post("/reactions/type")
def reaction_type_endpoint(req: ReactionTypeRequest):
    if not req.reactants:
        raise HTTPException(status_code=400, detail="Reactants are required")
    return predict_reaction_type(req.reactants, req.reagents)


# --- Catalog Endpoints ---

@router.get("/catalog/autocomplete")
def catalog_autocomplete(q: str = "", limit: int = 8):
    if len(q) < 1:
        return {"suggestions": []}
    return {"suggestions": autocomplete(q, limit)}


class NamesRequest(BaseModel):
    smiles: str
    lang: str = "en"


@router.post("/molecules/names")
def molecule_names_endpoint(req: NamesRequest):
    result = lookup_names(req.smiles, req.lang)
    return result


class CatalogSearchRequest(BaseModel):
    query: str
    search_type: str = "name"  # "name", "formula", "smiles"
    max_results: int = 20
    # Filters
    min_single: Optional[int] = None
    max_single: Optional[int] = None
    min_double: Optional[int] = None
    max_double: Optional[int] = None
    min_triple: Optional[int] = None
    max_triple: Optional[int] = None
    min_aromatic_bonds: Optional[int] = None
    max_aromatic_bonds: Optional[int] = None
    min_rings: Optional[int] = None
    max_rings: Optional[int] = None
    min_chiral: Optional[int] = None
    max_chiral: Optional[int] = None
    min_mw: Optional[float] = None
    max_mw: Optional[float] = None
    min_hbd: Optional[int] = None
    max_hbd: Optional[int] = None
    min_hba: Optional[int] = None
    max_hba: Optional[int] = None
    is_aromatic: Optional[bool] = None
    has_chiral: Optional[bool] = None


@router.post("/catalog/search")
def catalog_search(req: CatalogSearchRequest):
    if not req.query.strip():
        raise HTTPException(status_code=400, detail="Query is required")

    if req.search_type == "formula":
        results = search_by_formula(req.query, req.max_results)
    elif req.search_type == "smiles":
        results = search_by_smiles(req.query, req.max_results)
    else:
        results = search_by_name(req.query, req.max_results)

    if not results:
        return {"results": [], "total": 0}

    # Apply filters
    filtered = filter_results(
        results,
        min_single=req.min_single, max_single=req.max_single,
        min_double=req.min_double, max_double=req.max_double,
        min_triple=req.min_triple, max_triple=req.max_triple,
        min_aromatic=req.min_aromatic_bonds, max_aromatic=req.max_aromatic_bonds,
        min_rings=req.min_rings, max_rings=req.max_rings,
        min_chiral=req.min_chiral, max_chiral=req.max_chiral,
        min_mw=req.min_mw, max_mw=req.max_mw,
        min_hbd=req.min_hbd, max_hbd=req.max_hbd,
        min_hba=req.min_hba, max_hba=req.max_hba,
        is_aromatic=req.is_aromatic,
        has_chiral=req.has_chiral,
    )

    # Add image URLs
    for r in filtered:
        if r.get("cid"):
            r["image_url"] = get_molecule_image_url(r["cid"], 200)

    return {"results": filtered, "total": len(filtered)}


# --- Lab Endpoints ---

@router.get("/lab/chemicals")
def lab_chemicals():
    try:
        from chemistry.lab import get_all_chemicals
        return get_all_chemicals()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/lab/chemicals/{chemical_id}")
def lab_chemical(chemical_id: str):
    try:
        from chemistry.lab import get_chemical
        result = get_chemical(chemical_id)
        if result is None:
            raise HTTPException(status_code=404, detail=f"Chemical not found: {chemical_id}")
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


class LabReactRequest(BaseModel):
    chemicals: list[dict]
    heated: bool = False


@router.post("/lab/react")
def lab_react(req: LabReactRequest):
    try:
        from chemistry.lab import simulate_reaction
        result = simulate_reaction(req.chemicals, heated=req.heated)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


class MechanismRequest(BaseModel):
    reaction_type: str
    reactant_ids: list[str]
    heated: bool = False


@router.post("/lab/mechanism")
def lab_mechanism(req: MechanismRequest):
    from chemistry.mechanisms import get_mechanism
    result = get_mechanism(req.reaction_type, req.reactant_ids, heated=req.heated)
    if result is None:
        return {"steps": [], "message": "No detailed mechanism available for this reaction type"}
    return result


# --- Titration Endpoints ---

class TitrationRequest(BaseModel):
    analyte_id: str
    analyte_conc: float = 0.1
    analyte_vol_ml: float = 25.0
    titrant_id: str
    titrant_conc: float = 0.1
    max_titrant_ml: Optional[float] = None
    steps: int = 200


@router.get("/titration/chemicals")
def titration_chemicals():
    from chemistry.titration import get_titration_chemicals, get_indicators
    return {"chemicals": get_titration_chemicals(), "indicators": get_indicators()}


@router.post("/titration/curve")
def titration_curve(req: TitrationRequest):
    from chemistry.titration import calculate_titration_curve
    result = calculate_titration_curve(
        req.analyte_id, req.analyte_conc, req.analyte_vol_ml,
        req.titrant_id, req.titrant_conc, req.max_titrant_ml, req.steps,
    )
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# --- Solution Calculator ---

class DilutionRequest(BaseModel):
    c1: Optional[float] = None
    v1: Optional[float] = None
    c2: Optional[float] = None
    v2: Optional[float] = None


@router.post("/tools/dilution")
def dilution_calc(req: DilutionRequest):
    from chemistry.lab import calculate_dilution
    return calculate_dilution(req.c1, req.v1, req.c2, req.v2)


class MolarityRequest(BaseModel):
    mass_g: float
    molar_mass: float
    volume_l: float


@router.post("/tools/molarity")
def molarity_calc(req: MolarityRequest):
    from chemistry.lab import calculate_molarity
    return calculate_molarity(req.mass_g, req.molar_mass, req.volume_l)


# --- Stoichiometry / Molar Mass ---

class MolarMassRequest(BaseModel):
    formula: str


@router.post("/tools/molar-mass")
def molar_mass_calc(req: MolarMassRequest):
    from chemistry.stoichiometry import calculate_molar_mass
    result = calculate_molar_mass(req.formula)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


class StoichiometryRequest(BaseModel):
    equation: str
    known_formula: str
    known_amount_g: float


@router.post("/tools/stoichiometry")
def stoichiometry_calc(req: StoichiometryRequest):
    from chemistry.stoichiometry import calculate_stoichiometry
    result = calculate_stoichiometry(req.equation, req.known_formula, req.known_amount_g)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# --- Electrochemistry Endpoints ---

class CellRequest(BaseModel):
    anode_id: str
    cathode_id: str


class NernstRequest(BaseModel):
    e0: float
    n: int
    q: float
    t: float = 298.15


@router.get("/electrochemistry/half-reactions")
def echem_half_reactions():
    from chemistry.electrochemistry import get_all_half_reactions
    return get_all_half_reactions()


@router.post("/electrochemistry/cell")
def echem_cell(req: CellRequest):
    from chemistry.electrochemistry import calculate_cell_potential
    result = calculate_cell_potential(req.anode_id, req.cathode_id)
    if result is None:
        raise HTTPException(status_code=400, detail="Invalid anode or cathode ID")
    return result


@router.post("/electrochemistry/nernst")
def echem_nernst(req: NernstRequest):
    from chemistry.electrochemistry import nernst_equation
    result = nernst_equation(req.e0, req.n, req.q, req.t)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# --- VSEPR Geometry ---

@router.post("/molecules/vsepr")
def vsepr_endpoint(req: SmilesRequest):
    from chemistry.vsepr import predict_vsepr
    result = predict_vsepr(req.smiles)
    if result is None:
        raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
    return result


# --- Spectroscopy ---

@router.post("/molecules/ir")
def ir_endpoint(req: SmilesRequest):
    try:
        from chemistry.spectroscopy import predict_ir
        result = predict_ir(req.smiles)
        if result is None:
            raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
        return result
    except ImportError:
        raise HTTPException(status_code=503, detail="Spectroscopy module not yet available")


@router.post("/molecules/nmr")
def nmr_endpoint(req: SmilesRequest):
    try:
        from chemistry.spectroscopy import predict_nmr
        result = predict_nmr(req.smiles)
        if result is None:
            raise HTTPException(status_code=400, detail=f"Invalid SMILES: {req.smiles}")
        return result
    except ImportError:
        raise HTTPException(status_code=503, detail="Spectroscopy module not yet available")


# --- Reference Data ---

@router.get("/reference/solubility-rules")
def solubility_rules():
    from chemistry.reference_data import get_solubility_rules
    return get_solubility_rules()

@router.get("/reference/activity-series")
def activity_series():
    from chemistry.reference_data import get_activity_series
    return get_activity_series()

@router.get("/reference/polyatomic-ions")
def polyatomic_ions():
    from chemistry.reference_data import get_polyatomic_ions
    return get_polyatomic_ions()


# --- Kinetics ---

class ArrheniusRequest(BaseModel):
    a: float = 1e10
    ea_kj: float = 50.0
    t_kelvin: float = 298.15

class HalfLifeRequest(BaseModel):
    order: int = 1
    k: float = 0.1
    initial_conc: float = 1.0

class KineticsPlotRequest(BaseModel):
    order: int = 1
    k: float = 0.1
    initial_conc: float = 1.0

@router.post("/kinetics/arrhenius")
def kinetics_arrhenius(req: ArrheniusRequest):
    from chemistry.kinetics import arrhenius
    return arrhenius(req.a, req.ea_kj, req.t_kelvin)

@router.post("/kinetics/half-life")
def kinetics_half_life(req: HalfLifeRequest):
    from chemistry.kinetics import half_life
    return half_life(req.order, req.k, req.initial_conc)

@router.post("/kinetics/concentration-plot")
def kinetics_plot(req: KineticsPlotRequest):
    from chemistry.kinetics import concentration_vs_time
    return concentration_vs_time(req.order, req.k, req.initial_conc)


# --- Organic Reactions ---

@router.get("/quiz")
def quiz(category: str = "random", difficulty: str = "medium", count: int = 5):
    from chemistry.quiz import generate_quiz
    return generate_quiz(category, difficulty, count)


@router.get("/quiz/physics")
def physics_quiz(category: str = "random", difficulty: str = "medium", count: int = 5):
    from data.physics_questions import PHYSICS_QUESTIONS
    import random as _random
    if count < 1:
        count = 1
    if count > 50:
        count = 50
    filtered = PHYSICS_QUESTIONS
    if category != "random":
        filtered = [q for q in filtered if q["category"] == category]
    if difficulty != "all":
        filtered = [q for q in filtered if q["difficulty"] == difficulty]
    if not filtered:
        filtered = PHYSICS_QUESTIONS
    selected = _random.sample(filtered, min(count, len(filtered)))
    return selected


@router.get("/organic-reactions")
def organic_reactions_list():
    from chemistry.organic_reactions import get_all_reactions
    return get_all_reactions()


@router.get("/organic-reactions/search")
def organic_reactions_search(q: str = ""):
    from chemistry.organic_reactions import search_reactions
    return search_reactions(q)


@router.get("/organic-reactions/category/{category}")
def organic_reactions_by_category(category: str):
    from chemistry.organic_reactions import get_reactions_by_category
    return get_reactions_by_category(category)


@router.get("/organic-reactions/conversions")
def fg_conversions():
    from chemistry.organic_reactions import get_fg_conversions
    return get_fg_conversions()


@router.get("/organic-reactions/conversions/from/{fg}")
def fg_conversions_from(fg: str):
    from chemistry.organic_reactions import get_conversions_from
    return get_conversions_from(fg)


@router.get("/organic-reactions/conversions/to/{fg}")
def fg_conversions_to(fg: str):
    from chemistry.organic_reactions import get_conversions_to
    return get_conversions_to(fg)


@router.get("/organic-reactions/{reaction_id}")
def organic_reaction_detail(reaction_id: str):
    from chemistry.organic_reactions import get_reaction
    result = get_reaction(reaction_id)
    if result is None:
        raise HTTPException(status_code=404, detail="Reaction not found")
    return result


# --- Safety Data / GHS ---

# --- Emission / Flame Test ---

@router.get("/emission/flame")
def emission_flame_all():
    from chemistry.emission import get_all_flame_colors
    return get_all_flame_colors()


@router.get("/emission/flame/{symbol}")
def emission_flame(symbol: str):
    from chemistry.emission import get_flame_color
    result = get_flame_color(symbol)
    if result is None:
        raise HTTPException(status_code=404, detail=f"No flame color data for: {symbol}")
    return result


@router.get("/emission/spectrum/{symbol}")
def emission_spectrum(symbol: str):
    from chemistry.emission import get_emission_spectrum
    result = get_emission_spectrum(symbol)
    if result is None:
        raise HTTPException(status_code=404, detail=f"No emission spectrum data for: {symbol}")
    return result


@router.get("/safety/pictograms")
def ghs_pictograms():
    from chemistry.safety import GHS_PICTOGRAMS
    return GHS_PICTOGRAMS


@router.get("/safety/{chemical_id}")
def safety_data(chemical_id: str):
    from chemistry.safety import get_safety_data
    result = get_safety_data(chemical_id)
    if result is None:
        raise HTTPException(status_code=404, detail="No safety data")
    return result


# --- Nuclear Chemistry ---

class DecayRequest(BaseModel):
    initial_amount: float
    half_life: float
    time: float
    half_life_unit: str = "years"


class BindingEnergyRequest(BaseModel):
    z: int
    a: int


@router.post("/nuclear/decay")
def nuclear_decay(req: DecayRequest):
    from chemistry.nuclear import calculate_decay
    result = calculate_decay(req.initial_amount, req.half_life, req.time, req.half_life_unit)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/nuclear/isotopes")
def nuclear_isotopes():
    from chemistry.nuclear import get_all_isotopes
    return get_all_isotopes()


@router.get("/nuclear/isotopes/{isotope_id}")
def nuclear_isotope(isotope_id: str):
    from chemistry.nuclear import get_isotope
    result = get_isotope(isotope_id)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Isotope not found: {isotope_id}")
    return result


@router.get("/nuclear/decay-chain/{isotope_id}")
def nuclear_decay_chain(isotope_id: str):
    from chemistry.nuclear import get_decay_chain
    result = get_decay_chain(isotope_id)
    if result is None:
        raise HTTPException(status_code=404, detail=f"No decay chain for: {isotope_id}")
    return result


@router.get("/nuclear/decay-chains")
def nuclear_decay_chains():
    from chemistry.nuclear import get_available_chains
    return get_available_chains()


@router.post("/nuclear/binding-energy")
def nuclear_binding_energy(req: BindingEnergyRequest):
    from chemistry.nuclear import calculate_binding_energy
    result = calculate_binding_energy(req.z, req.a)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/nuclear/be-curve")
def nuclear_be_curve():
    from chemistry.nuclear import get_be_per_nucleon_curve
    return get_be_per_nucleon_curve()


# --- Redox Balancer ---

@router.get("/tools/redox-examples")
def redox_examples():
    from chemistry.redox_balancer import get_redox_examples
    return get_redox_examples()


@router.get("/tools/redox-examples/{example_id}")
def redox_example_detail(example_id: str):
    from chemistry.redox_balancer import get_redox_example
    result = get_redox_example(example_id)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Redox example not found: {example_id}")
    return result


class RedoxBalanceRequest(BaseModel):
    equation: str
    medium: str = "acidic"


@router.post("/tools/balance-redox")
def balance_redox_endpoint(req: RedoxBalanceRequest):
    from chemistry.redox_balancer import balance_redox
    result = balance_redox(req.equation, req.medium)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


# --- Flashcards ---

@router.get("/flashcards/decks")
def flashcard_decks(lang: str = "en"):
    from chemistry.flashcards import get_all_decks
    return get_all_decks(lang)


@router.get("/flashcards/{deck_id}")
def flashcard_deck(deck_id: str, lang: str = "en"):
    from chemistry.flashcards import get_deck
    result = get_deck(deck_id, lang)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Deck not found: {deck_id}")
    return result


# --- Crystal Structures ---

@router.get("/crystals")
def crystals_list():
    from chemistry.crystals import get_all_structures
    return get_all_structures()


@router.get("/crystals/{structure_id}")
def crystal_detail(structure_id: str):
    from chemistry.crystals import get_structure
    result = get_structure(structure_id)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Crystal structure not found: {structure_id}")
    return result


# --- Biochemistry ---

@router.get("/biochem/amino-acids")
def biochem_amino_acids(q: str = ""):
    from chemistry.biochemistry import get_all_amino_acids, search_amino_acids
    if q:
        return search_amino_acids(q)
    return get_all_amino_acids()


@router.get("/biochem/amino-acids/{code}")
def biochem_amino_acid(code: str):
    from chemistry.biochemistry import get_amino_acid
    result = get_amino_acid(code)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Amino acid not found: {code}")
    return result


@router.get("/biochem/nucleobases")
def biochem_nucleobases():
    from chemistry.biochemistry import get_nucleobases
    return get_nucleobases()


@router.get("/biochem/protein-structures")
def biochem_protein_structures():
    from chemistry.biochemistry import get_protein_structures
    return get_protein_structures()


@router.get("/biochem/denaturation")
def biochem_denaturation():
    from chemistry.biochemistry import get_denaturation_info
    return get_denaturation_info()


@router.get("/biochem/proteins")
def biochem_proteins():
    from chemistry.biochemistry import get_important_proteins
    return get_important_proteins()


@router.get("/biochem/enzymes")
def biochem_enzymes():
    from chemistry.biochemistry import get_enzyme_basics
    return get_enzyme_basics()


@router.get("/biochem/metabolites")
def biochem_metabolites():
    """Curated bio-relevant metabolites — list-of-cards view."""
    from chemistry.metabolites import get_metabolite_list
    return get_metabolite_list()


@router.get("/biochem/metabolite/{cid_or_name}")
def biochem_metabolite_detail(cid_or_name: str, lang: str = "en"):
    """Detail for a single metabolite (PubChem properties + RDKit 2D SVG)."""
    from chemistry.metabolites import get_metabolite_detail
    result = get_metabolite_detail(cid_or_name, lang=lang)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Metabolite not found: {cid_or_name}")
    return result


@router.get("/biochem/pdb/{pdb_id}")
def get_pdb_structure(pdb_id: str):
    """Proxy to fetch PDB file from RCSB PDB."""
    import urllib.request, ssl
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    url = f"https://files.rcsb.org/download/{pdb_id.upper()}.pdb"
    try:
        req = urllib.request.Request(url)
        with urllib.request.urlopen(req, timeout=15, context=ctx) as resp:
            pdb_data = resp.read().decode()
        return Response(content=pdb_data, media_type="text/plain")
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"PDB structure not found: {pdb_id}")


# --- AlphaFold (predicted structures) ---

@router.get("/alphafold/search")
async def alphafold_search(q: str = "", limit: int = 5):
    """Search UniProt (reviewed entries) — most have AlphaFold coverage."""
    import httpx
    from chemistry.alphafold import search_proteins
    try:
        return await search_proteins(q, limit)
    except httpx.HTTPError as e:
        raise HTTPException(status_code=502, detail=f"UniProt upstream error: {e}")


@router.get("/alphafold/{uniprot_id}")
async def alphafold_structure(uniprot_id: str):
    """Fetch AlphaFold-predicted structure (metadata + PDB) for a UniProt ID."""
    import httpx
    from chemistry.alphafold import fetch_structure
    try:
        return await fetch_structure(uniprot_id)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except LookupError:
        raise HTTPException(
            status_code=404,
            detail=f"No AlphaFold structure for UniProt ID '{uniprot_id}'",
        )
    except httpx.HTTPError as e:
        raise HTTPException(status_code=502, detail=f"AlphaFold upstream error: {e}")


# --- Nomenclature ---

@router.get("/nomenclature/examples")
def nomenclature_examples(category: str = ""):
    from chemistry.nomenclature import get_all_nomenclature_examples, get_examples_by_category
    if category:
        return get_examples_by_category(category)
    return get_all_nomenclature_examples()


@router.get("/nomenclature/rules")
def nomenclature_rules():
    from chemistry.nomenclature import get_nomenclature_rules
    return get_nomenclature_rules()


# --- Synthesis / Retrosynthesis ---

@router.get("/synthesis/routes")
def synthesis_routes():
    from chemistry.synthesis import get_all_syntheses
    return get_all_syntheses()


@router.get("/synthesis/routes/{route_id}")
def synthesis_route_detail(route_id: str):
    from chemistry.synthesis import get_synthesis
    result = get_synthesis(route_id)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Synthesis route not found: {route_id}")
    return result


@router.get("/synthesis/starting-materials")
def synthesis_starting_materials():
    from chemistry.synthesis import get_starting_materials
    return get_starting_materials()


@router.post("/synthesis/lookup")
async def synthesis_lookup(req: SmilesRequest):
    """Pass 1 — runs only Stages 1-3 (cheap, local). Stages 4+5 (IBM RXN +
    Claude) are deferred to the lookup-extended endpoint to keep this call
    sub-4-second-worst-case."""
    from chemistry.synthesis_providers import find_routes as cascade_find_routes
    from dataclasses import asdict
    result = await cascade_find_routes(req.smiles, stages={1, 2, 3})
    return asdict(result)


@router.post("/synthesis/lookup-extended", status_code=202)
async def synthesis_lookup_extended(req: SmilesRequest):
    """Pass 2 — starts an async background job that runs Stages 4-5 only.
    Returns immediately with a job_id; client polls /synthesis/jobs/{id}."""
    import asyncio
    from chemistry.synthesis_providers.job_store import create_job, run_extended_job
    job_id = create_job(req.smiles)
    asyncio.create_task(run_extended_job(job_id, req.smiles))
    return {"job_id": job_id, "poll_url": f"/api/synthesis/jobs/{job_id}"}


@router.get("/synthesis/jobs/{job_id}")
async def synthesis_job_status(job_id: str):
    from chemistry.synthesis_providers.job_store import get_job
    job = get_job(job_id)
    if job is None:
        raise HTTPException(status_code=404, detail=f"Job not found or expired: {job_id}")
    return job


# --- Polymers ---

@router.get("/polymers/categories")
def polymer_categories():
    from chemistry.polymers import get_polymer_categories
    return get_polymer_categories()


@router.get("/polymers")
def polymers_list():
    from chemistry.polymers import get_all_polymers
    return get_all_polymers()


@router.get("/polymers/{polymer_id}")
def polymer_detail(polymer_id: str):
    from chemistry.polymers import get_polymer
    result = get_polymer(polymer_id)
    if result is None:
        raise HTTPException(status_code=404, detail=f"Polymer not found: {polymer_id}")
    return result


# --- Quantum Chemistry ---

@router.get("/quantum/numbers")
def quantum_numbers():
    from chemistry.quantum import get_quantum_numbers
    return get_quantum_numbers()


@router.get("/quantum/orbitals")
def quantum_orbitals():
    from chemistry.quantum import get_orbital_shapes
    return get_orbital_shapes()


@router.get("/quantum/concepts")
def quantum_concepts():
    from chemistry.quantum import get_quantum_concepts
    return get_quantum_concepts()


@router.get("/quantum/hydrogen")
def quantum_hydrogen():
    from chemistry.quantum import get_hydrogen_levels
    return get_hydrogen_levels()


# --- Equilibrium & Acid-Base Endpoints ---

@router.get("/equilibrium/concepts")
def equilibrium_concepts():
    from chemistry.equilibrium import get_equilibrium_concepts
    return get_equilibrium_concepts()


@router.get("/equilibrium/examples")
def equilibrium_examples():
    from chemistry.equilibrium import get_equilibrium_examples
    return get_equilibrium_examples()


@router.get("/equilibrium/acid-base")
def equilibrium_acid_base():
    from chemistry.equilibrium import get_acid_base_theories
    return get_acid_base_theories()


@router.get("/equilibrium/proton-transfer")
def equilibrium_proton_transfer():
    from chemistry.equilibrium import get_proton_transfer_concepts
    return get_proton_transfer_concepts()


# --- Thermodynamics ---

@router.get("/thermo/enthalpy")
def thermo_enthalpy():
    from chemistry.thermodynamics_concepts import get_enthalpy_concepts
    return get_enthalpy_concepts()


@router.get("/thermo/entropy")
def thermo_entropy():
    from chemistry.thermodynamics_concepts import get_entropy_concepts
    return get_entropy_concepts()


@router.get("/thermo/gibbs")
def thermo_gibbs():
    from chemistry.thermodynamics_concepts import get_gibbs_energy
    return get_gibbs_energy()


@router.get("/nomenclature/quiz")
def nomenclature_quiz(
    category: str = "random",
    difficulty: str = "",
    count: int = 5,
    mode: str = "name_from_structure",
):
    from chemistry.nomenclature import get_nomenclature_quiz
    return get_nomenclature_quiz(
        category=category,
        difficulty=difficulty if difficulty else None,
        count=count,
        mode=mode,
    )


# --- AI Lab ---

class AILabRequest(BaseModel):
    experiment: str

@router.post("/ai-lab/simulate")
def ai_lab_simulate(req: AILabRequest):
    if not req.experiment.strip():
        raise HTTPException(status_code=400, detail="No experiment description provided")
    from chemistry.ai_lab import generate_simulation
    result = generate_simulation(req.experiment)
    if "error" in result:
        raise HTTPException(status_code=500, detail=result["error"])
    from fastapi.responses import HTMLResponse
    return result
