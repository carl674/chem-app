"""Molecule catalog using PubChem REST API."""

import urllib.request
import urllib.parse
import json
import ssl
from typing import Optional

from rdkit import Chem
from rdkit.Chem import AllChem, Descriptors, rdMolDescriptors, rdchem

PUBCHEM_BASE = "https://pubchem.ncbi.nlm.nih.gov/rest/pug"

# Create an SSL context that doesn't verify certificates (for environments
# where system certificates aren't configured properly)
_ssl_ctx = ssl.create_default_context()
_ssl_ctx.check_hostname = False
_ssl_ctx.verify_mode = ssl.CERT_NONE

PROPERTIES = (
    "MolecularFormula,MolecularWeight,CanonicalSMILES,IsomericSMILES,"
    "IUPACName,Title,HBondDonorCount,HBondAcceptorCount,"
    "RotatableBondCount,Complexity,XLogP,TPSA"
)


def _fetch_json(url: str, timeout: int = 10):
    """Fetch JSON from URL."""
    try:
        req = urllib.request.Request(url, headers={"Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=timeout, context=_ssl_ctx) as resp:
            return json.loads(resp.read().decode())
    except Exception as e:
        print(f"[catalog] fetch error for {url[:80]}: {e}")
        return None


def _enrich_with_rdkit(smiles: str) -> dict:
    """Compute extra properties from SMILES using RDKit."""
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return {}

    bond_counts = {"single": 0, "double": 0, "triple": 0, "aromatic": 0}
    for bond in mol.GetBonds():
        bt = bond.GetBondType()
        if bt == rdchem.BondType.SINGLE:
            bond_counts["single"] += 1
        elif bt == rdchem.BondType.DOUBLE:
            bond_counts["double"] += 1
        elif bt == rdchem.BondType.TRIPLE:
            bond_counts["triple"] += 1
        elif bt == rdchem.BondType.AROMATIC:
            bond_counts["aromatic"] += 1

    Chem.AssignStereochemistry(mol, cleanIt=True, force=True)
    chiral = Chem.FindMolChiralCenters(mol, includeUnassigned=True)

    return {
        "num_rings": rdMolDescriptors.CalcNumRings(mol),
        "num_aromatic_rings": rdMolDescriptors.CalcNumAromaticRings(mol),
        "is_aromatic": any(a.GetIsAromatic() for a in mol.GetAtoms()),
        "num_chiral_centers": len(chiral),
        "num_atoms": mol.GetNumAtoms(),
        "num_heavy_atoms": mol.GetNumHeavyAtoms(),
        "bond_counts": bond_counts,
        "formal_charge": Chem.GetFormalCharge(mol),
    }


def _parse_compound(prop: dict) -> dict:
    """Parse a PubChem compound property dict into our format."""
    smiles = prop.get("CanonicalSMILES", "") or prop.get("SMILES", "") or prop.get("ConnectivitySMILES", "")
    iso_smiles = prop.get("IsomericSMILES", "") or smiles
    rdkit_data = _enrich_with_rdkit(iso_smiles or smiles)

    return {
        "cid": prop.get("CID"),
        "name": prop.get("Title", prop.get("IUPACName", "")),
        "iupac_name": prop.get("IUPACName", ""),
        "molecular_formula": prop.get("MolecularFormula", ""),
        "molecular_weight": prop.get("MolecularWeight", 0),
        "smiles": smiles,
        "isomeric_smiles": iso_smiles,
        "hbd": prop.get("HBondDonorCount", 0),
        "hba": prop.get("HBondAcceptorCount", 0),
        "rotatable_bonds": prop.get("RotatableBondCount", 0),
        "xlogp": prop.get("XLogP"),
        "tpsa": prop.get("TPSA", 0),
        "complexity": prop.get("Complexity", 0),
        **rdkit_data,
    }


# Common German trivial names for well-known compounds (PubChem CID -> German name)
_GERMAN_TRIVIAL = {
    702: "Ethanol",
    962: "Wasser",
    2244: "Aspirin",
    2519: "Koffein",
    5793: "D-Glukose",
    241: "Benzol",
    5950: "L-Alanin",
    71080: "D-Alanin",
    602: "L-Threonin",
    5951: "L-Serin",
    176: "Essigsaeure",
    702: "Ethanol",
    6274: "Propan-1-ol",
    887: "Methanol",
    6344: "Aceton",
    7501: "Glycerin",
    3672: "Ibuprofen",
    1983: "Paracetamol",
    2244: "Aspirin",
    5988: "Saccharose",
    6251: "Isopropanol",
    6560: "Toluol",
    8857: "Harnstoff",
    5462310: "Natriumchlorid",
    297: "Ameisensaeure",
    7849: "Schwefelsaeure",
    313: "Salzsaeure",
    6326: "Salpetersaeure",
    1032: "Phosphorsaeure",
    5862: "L-Cystein",
    5961: "L-Glutaminsaeure",
    6106: "L-Leucin",
    6306: "L-Phenylalanin",
    6305: "L-Tryptophan",
    6287: "L-Valin",
    750: "Glycin",
    145742: "D-Fruktose",
    6036: "D-Galaktose",
}


def _iupac_to_german(iupac: str) -> str:
    """Translate an English IUPAC name to German IUPAC conventions."""
    if not iupac:
        return ""
    name = iupac

    # acid -> saeure (must be done carefully)
    # "...oic acid" -> "...onsaeure"  (e.g., propanoic acid -> Propansaeure)
    # But "benzoic acid" -> "Benzoesaeure"
    import re

    # Special full-word replacements
    name = re.sub(r'\boxidane\b', 'Wasser', name, flags=re.IGNORECASE)
    name = re.sub(r'\bmethane\b', 'Methan', name, flags=re.IGNORECASE)
    name = re.sub(r'\bethane\b', 'Ethan', name, flags=re.IGNORECASE)
    name = re.sub(r'\bpropane\b', 'Propan', name, flags=re.IGNORECASE)
    name = re.sub(r'\bbutane\b', 'Butan', name, flags=re.IGNORECASE)
    name = re.sub(r'\bbenzene\b', 'Benzol', name, flags=re.IGNORECASE)
    name = re.sub(r'\btoluene\b', 'Toluol', name, flags=re.IGNORECASE)

    # Handle "X acid" patterns
    name = re.sub(r'benzoic acid', 'benzoesaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'acetic acid', 'Essigsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'formic acid', 'Ameisensaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'sulfuric acid', 'Schwefelsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'hydrochloric acid', 'Salzsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'nitric acid', 'Salpetersaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'phosphoric acid', 'Phosphorsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'citric acid', 'Zitronensaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'lactic acid', 'Milchsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'carbonic acid', 'Kohlensaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'oxalic acid', 'Oxalsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'tartaric acid', 'Weinsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'butyric acid', 'Buttersaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'stearic acid', 'Stearinsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'palmitic acid', 'Palmitinsaeure', name, flags=re.IGNORECASE)
    name = re.sub(r'oleic acid', 'Oelsaeure', name, flags=re.IGNORECASE)

    # Systematic: "...anoic acid" -> "...ansaeure"
    name = re.sub(r'anoic acid', 'ansaeure', name)
    # "...enoic acid" -> "...ensaeure"
    name = re.sub(r'enoic acid', 'ensaeure', name)
    # "...ynoic acid" -> "...insaeure"
    name = re.sub(r'ynoic acid', 'insaeure', name)
    # "...oic acid" (generic fallback) -> "saeure"
    name = re.sub(r'oic acid', 'saeure', name)
    # "...ic acid" -> "saeure"
    name = re.sub(r'ic acid', 'saeure', name)
    # Any remaining "acid" -> "saeure"
    name = re.sub(r' acid', 'saeure', name, flags=re.IGNORECASE)

    # "-dione" -> "-dion", "-one" -> "-on" (ketones)
    name = re.sub(r'dione\b', 'dion', name)
    name = re.sub(r'(\d)-one\b', r'\1-on', name)
    name = re.sub(r'(?<=[a-z])one\b', 'on', name)

    # "-amine" -> "-amin"
    name = re.sub(r'amine\b', 'amin', name)

    # "-amide" -> "-amid"
    name = re.sub(r'amide\b', 'amid', name)

    # "oxide" -> "oxid"
    name = re.sub(r'oxide\b', 'oxid', name)
    # "hydroxide" -> "hydroxid"
    name = re.sub(r'hydroxide\b', 'hydroxid', name)
    # "chloride" -> "chlorid"
    name = re.sub(r'chloride\b', 'chlorid', name)
    # "bromide" -> "bromid"
    name = re.sub(r'bromide\b', 'bromid', name)
    # "fluoride" -> "fluorid"
    name = re.sub(r'fluoride\b', 'fluorid', name)
    # "iodide" -> "iodid"
    name = re.sub(r'iodide\b', 'iodid', name)
    # "sulfide" -> "sulfid"
    name = re.sub(r'sulfide\b', 'sulfid', name)

    # "sulfate" -> "sulfat"
    name = re.sub(r'sulfate\b', 'sulfat', name)
    # "nitrate" -> "nitrat"
    name = re.sub(r'nitrate\b', 'nitrat', name)
    # "phosphate" -> "phosphat"
    name = re.sub(r'phosphate\b', 'phosphat', name)
    # "carbonate" -> "carbonat"
    name = re.sub(r'carbonate\b', 'carbonat', name)

    # "ether" -> "ether" (stays the same)
    # "ester" -> "ester" (stays the same)
    # "aldehyde" -> "aldehyd"
    name = re.sub(r'aldehyde\b', 'aldehyd', name)

    return name


def lookup_names(smiles: str, lang: str = "en") -> dict:
    """Look up trivial name and IUPAC name for a SMILES via PubChem."""
    encoded = urllib.parse.quote(smiles)
    url = f"{PUBCHEM_BASE}/compound/smiles/{encoded}/property/IUPACName,Title/JSON"
    data = _fetch_json(url, timeout=8)

    trivial_name = ""
    iupac_name = ""
    cid = None

    if data and "PropertyTable" in data:
        props = data["PropertyTable"].get("Properties", [])
        if props:
            p = props[0]
            trivial_name = p.get("Title", "")
            iupac_name = p.get("IUPACName", "")
            cid = p.get("CID")

    if lang == "de":
        # Try German trivial name from our dictionary
        if cid and cid in _GERMAN_TRIVIAL:
            trivial_name = _GERMAN_TRIVIAL[cid]
        # Translate IUPAC to German conventions
        iupac_name = _iupac_to_german(iupac_name)

    return {
        "trivial_name": trivial_name,
        "iupac_name": iupac_name,
        "cid": cid,
    }


def autocomplete(query: str, max_results: int = 10) -> list[str]:
    """Fast autocomplete using PubChem autocomplete API. Returns name suggestions."""
    if len(query) < 2:
        return []
    encoded = urllib.parse.quote(query)
    url = f"https://pubchem.ncbi.nlm.nih.gov/rest/autocomplete/compound/{encoded}/json?limit={max_results}"
    data = _fetch_json(url, timeout=5)
    if not data:
        return []
    return data.get("dictionary_terms", {}).get("compound", [])


def search_by_name(name: str, max_results: int = 20) -> list[dict]:
    """Search PubChem by compound name."""
    encoded = urllib.parse.quote(name)
    # First try exact name match
    url = f"{PUBCHEM_BASE}/compound/name/{encoded}/property/{PROPERTIES}/JSON"
    data = _fetch_json(url)

    if data and "PropertyTable" in data:
        props = data["PropertyTable"].get("Properties", [])
        results = [_parse_compound(p) for p in props[:max_results]]
        return [r for r in results if r.get("smiles")]

    # If exact match fails, try autocomplete + lookup
    auto_url = f"https://pubchem.ncbi.nlm.nih.gov/rest/autocomplete/compound/{encoded}/json?limit={max_results}"
    auto_data = _fetch_json(auto_url)
    if not auto_data:
        return []

    suggestions = auto_data.get("dictionary_terms", {}).get("compound", [])
    if not suggestions:
        return []

    # Fetch properties for each suggestion (batch by CID if possible)
    results = []
    for suggestion in suggestions[:max_results]:
        encoded_s = urllib.parse.quote(suggestion)
        url = f"{PUBCHEM_BASE}/compound/name/{encoded_s}/property/{PROPERTIES}/JSON"
        data = _fetch_json(url)
        if data and "PropertyTable" in data:
            props = data["PropertyTable"].get("Properties", [])
            for p in props[:1]:  # Take first match per name
                parsed = _parse_compound(p)
                if parsed.get("smiles"):
                    parsed["matched_name"] = suggestion
                    results.append(parsed)
        if len(results) >= max_results:
            break

    return results


def search_by_formula(formula: str, max_results: int = 20) -> list[dict]:
    """Search PubChem by molecular formula."""
    encoded = urllib.parse.quote(formula)
    url = f"{PUBCHEM_BASE}/compound/fastformula/{encoded}/property/{PROPERTIES}/JSON?MaxRecords={max_results}"
    data = _fetch_json(url, timeout=15)

    if not data or "PropertyTable" not in data:
        return []

    props = data["PropertyTable"].get("Properties", [])
    results = [_parse_compound(p) for p in props[:max_results]]
    return [r for r in results if r.get("smiles")]


def search_by_smiles(smiles: str, max_results: int = 20) -> list[dict]:
    """Search PubChem by SMILES (find similar or exact)."""
    encoded = urllib.parse.quote(smiles)
    # Try exact match first
    url = f"{PUBCHEM_BASE}/compound/smiles/{encoded}/property/{PROPERTIES}/JSON"
    data = _fetch_json(url)

    if data and "PropertyTable" in data:
        props = data["PropertyTable"].get("Properties", [])
        results = [_parse_compound(p) for p in props[:max_results]]
        return [r for r in results if r.get("smiles")]

    return []


def get_molecule_image_url(cid: int, size: int = 200) -> str:
    """Get PubChem 2D image URL for a compound."""
    return f"https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/{cid}/PNG?image_size={size}x{size}"


def filter_results(
    results: list[dict],
    min_single: Optional[int] = None,
    max_single: Optional[int] = None,
    min_double: Optional[int] = None,
    max_double: Optional[int] = None,
    min_triple: Optional[int] = None,
    max_triple: Optional[int] = None,
    min_aromatic: Optional[int] = None,
    max_aromatic: Optional[int] = None,
    min_rings: Optional[int] = None,
    max_rings: Optional[int] = None,
    min_chiral: Optional[int] = None,
    max_chiral: Optional[int] = None,
    min_mw: Optional[float] = None,
    max_mw: Optional[float] = None,
    min_hbd: Optional[int] = None,
    max_hbd: Optional[int] = None,
    min_hba: Optional[int] = None,
    max_hba: Optional[int] = None,
    is_aromatic: Optional[bool] = None,
    has_chiral: Optional[bool] = None,
) -> list[dict]:
    """Apply filters to search results."""
    filtered = []
    for r in results:
        bc = r.get("bond_counts", {})

        if min_single is not None and bc.get("single", 0) < min_single:
            continue
        if max_single is not None and bc.get("single", 0) > max_single:
            continue
        if min_double is not None and bc.get("double", 0) < min_double:
            continue
        if max_double is not None and bc.get("double", 0) > max_double:
            continue
        if min_triple is not None and bc.get("triple", 0) < min_triple:
            continue
        if max_triple is not None and bc.get("triple", 0) > max_triple:
            continue
        if min_aromatic is not None and bc.get("aromatic", 0) < min_aromatic:
            continue
        if max_aromatic is not None and bc.get("aromatic", 0) > max_aromatic:
            continue
        if min_rings is not None and r.get("num_rings", 0) < min_rings:
            continue
        if max_rings is not None and r.get("num_rings", 0) > max_rings:
            continue
        if min_chiral is not None and r.get("num_chiral_centers", 0) < min_chiral:
            continue
        if max_chiral is not None and r.get("num_chiral_centers", 0) > max_chiral:
            continue
        if min_mw is not None and float(r.get("molecular_weight", 0)) < min_mw:
            continue
        if max_mw is not None and float(r.get("molecular_weight", 0)) > max_mw:
            continue
        if min_hbd is not None and r.get("hbd", 0) < min_hbd:
            continue
        if max_hbd is not None and r.get("hbd", 0) > max_hbd:
            continue
        if min_hba is not None and r.get("hba", 0) < min_hba:
            continue
        if max_hba is not None and r.get("hba", 0) > max_hba:
            continue
        if is_aromatic is not None and r.get("is_aromatic") != is_aromatic:
            continue
        if has_chiral is not None:
            has = r.get("num_chiral_centers", 0) > 0
            if has != has_chiral:
                continue

        filtered.append(r)

    return filtered
