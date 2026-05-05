# Data Flow

This document traces how data moves through the system for two representative user interactions: a SMILES string submitted to the Molecule Analyzer, and a molecule name query submitted to the Catalog. These two flows together touch most of the modules in the project and illustrate the general pattern.

## Flow 1: SMILES String from Input to 2D Structure

The user types a SMILES string — for example, `CC(=O)Oc1ccccc1C(=O)O` for aspirin — into the input field of `MoleculeAnalyzer/MoleculeAnalyzer.tsx` and clicks Analyse.

The component calls `analyzeMolecule(smiles)` from `frontend/src/api/client.ts`. That function issues `POST /api/molecules/analyze` with the JSON body `{"smiles": "CC(=O)Oc1ccccc1C(=O)O"}`. Axios attaches the appropriate `Content-Type: application/json` header and sends the request to port 8000.

FastAPI in `backend/main.py` receives the request, matches it to the route registered by `backend/api/routes.py`, and passes the body through Pydantic's `SmilesRequest` model for validation. If the SMILES string contains illegal characters or the field is missing, Pydantic raises a 422 response before the route handler runs.

The route handler calls `analyze_molecule(smiles)` from `backend/chemistry/molecules.py`. RDKit parses the SMILES string with `Chem.MolFromSmiles()`, producing an internal `Mol` graph object. If this returns `None` the handler raises an HTTP 400. On success, `AllChem.Compute2DCoords()` assigns 2D coordinates, `Chem.FindMolChiralCenters()` identifies stereocentres, bond type enumeration populates a `bond_counts` dictionary, and each SMARTS pattern from `FUNCTIONAL_GROUP_SMARTS` is tested with `mol.HasSubstructMatch()`. The result is a Python dictionary of all computed properties.

That dictionary is serialised to JSON by FastAPI's automatic response handling and returned with HTTP 200. Axios delivers the parsed JSON to the component, which stores it in React state and renders the property panel.

Simultaneously the component issues a second request, `getMoleculeSvg(smiles)`, → `POST /api/molecules/svg`. In `molecules.py`, the same `Mol` object is handed to `rdMolDraw2D.MolDraw2DSVG()`, which renders the molecule into an SVG string. FastAPI returns the SVG as `text/plain`. The component inserts the SVG string into the DOM via `dangerouslySetInnerHTML`, displaying the structural diagram. No image file is written to disk at any point; the SVG travels in memory from RDKit through HTTP to the browser.

If the user switches to the IR spectrum tab, the component calls `predictIR(smiles)` → `POST /api/molecules/ir` → `spectroscopy.py:predict_ir()`. There, the same SMARTS functional group matching runs again (this module has its own copy of the SMARTS table), and for each matched group a list of peak (wavenumber, intensity, width) tuples is constructed. Each peak is modelled as a Lorentzian curve using `1 / (1 + ((x - x0) / w)^2)` sampled at 1 cm⁻¹ intervals from 400 to 4000 cm⁻¹. The sampled curve points are returned as a list and rendered by the frontend using a canvas-based chart. No numpy is involved; the arithmetic is pure Python `math`.

If the user switches to the NMR tab, `predictNMR(smiles)` → `POST /api/molecules/nmr` → `spectroscopy.py:predict_nmr()` classifies each hydrogen environment by examining the atom's hybridisation, attached heteroatoms, and ring membership using RDKit atom queries. Each unique environment gets a chemical shift range and a multiplicity based on n+1. The frontend renders this as a stick spectrum.

The shared data object throughout this entire flow is the SMILES string. It leaves the frontend as a plain string, arrives at the backend as a JSON-encoded string, is parsed by RDKit into a `Mol` object, and then flows through `molecules.py`, `spectroscopy.py`, `vsepr.py`, and `catalog.py:lookup_names()` depending on which tabs the user opens. The SMILES string is the common currency that lets otherwise independent modules process the same molecule without sharing state.

## Flow 2: Molecule Name from Catalog Search to Enriched Result

The user types "aspirin" into the search field in `Catalog/Catalog.tsx`. After a debounce delay, the component calls `autocompleteCatalog("aspirin")` → `GET /api/catalog/autocomplete?q=aspirin&limit=8` → `catalog.py:autocomplete()`. That function sends an HTTPS request to `https://pubchem.ncbi.nlm.nih.gov/rest/autocomplete/compound/aspirin/JSON?limit=8` using Python's `urllib.request`. PubChem returns a JSON list of matching compound names. The backend strips the PubChem response envelope and returns only the `suggestions` list. The frontend renders these as a dropdown.

When the user submits the form, the component calls `searchCatalog("aspirin", "name", 20)` → `POST /api/catalog/search` → `catalog.py:search_by_name()`. That function builds a PubChem URL of the form `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/aspirin/property/MolecularFormula,MolecularWeight,IsomericSMILES,IUPACName,.../JSON` and fetches it. PubChem returns a `PropertyTable` JSON structure. For each compound in the result, `catalog.py:_parse_compound()` extracts the relevant fields into a `CatalogResult`-shaped dictionary.

If the user has not disabled RDKit enrichment, `catalog.py:_enrich_with_rdkit()` is then called on each parsed compound. It takes the `IsomericSMILES` field returned by PubChem and runs it through `Chem.MolFromSmiles()` to compute ring count, aromatic ring count, the number of chiral centres, and bond type counts — properties that PubChem's property endpoint does not directly return. This is the key integration point between the PubChem catalog and the RDKit structural analysis capability: the SMILES string fetched from PubChem becomes the input to RDKit.

After enrichment, `catalog.py:filter_results()` applies any structural filters the user has specified — molecular weight range, minimum ring count, aromaticity flag, and so on. The filtered and enriched list is returned to the frontend as a JSON array. The `Catalog.tsx` component renders each result as a card including the PubChem structure image, loaded via the URL returned by `catalog.py:get_molecule_image_url()`, which constructs a PubChem image CDN URL using the compound's CID.

The shared data object in this flow is the SMILES string obtained from PubChem. It arrives at the backend as part of the PubChem API response, is immediately passed to RDKit for enrichment, and is also sent back to the frontend as part of the result so the user can copy it and paste it into the Molecule Analyzer. This is the intended bridge between the two major tools: Catalog provides discovery and the SMILES string, Molecule Analyzer provides deep analysis.

## Common Patterns

Both flows illustrate the same architectural principle: the HTTP boundary is crossed exactly once per user action, at the outermost layer. The backend then orchestrates multiple internal function calls — PubChem fetch, RDKit analysis, filter application — all within a single request/response cycle. The frontend never talks directly to PubChem or RDKit; those dependencies are fully encapsulated behind the `/api` boundary. Adding a new property to the molecule analysis result only requires changing `molecules.py` and potentially `client.ts`; no other file needs to change.
