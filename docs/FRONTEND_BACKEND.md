# Frontend–Backend Connections

Every frontend component that needs server data imports typed functions from `frontend/src/api/client.ts`. That file is the sole place where HTTP calls are constructed. The mapping below traces each major component through `client.ts` to the route in `backend/api/routes.py` and the chemistry module that handles it.

## Molecule Analyzer

`MoleculeAnalyzer/MoleculeAnalyzer.tsx` is the most API-intensive component in the project. It imports eleven functions from `client.ts` and drives a multi-panel interface for structural chemistry. When a SMILES string is submitted, it calls `analyzeMolecule(smiles)` → `POST /api/molecules/analyze` → `molecules.py:analyze_molecule()`, which returns molecular formula, functional groups, bond counts, and chirality. For 2D structure depiction it calls `getMoleculeSvg(smiles)` → `POST /api/molecules/svg` → `molecules.py:get_2d_svg()`. For Lewis structure display it calls `getMoleculeSvgLewis(smiles)` → `POST /api/molecules/svg-lewis`. For 3D coordinates it calls `get3dMolblock(smiles)` → `POST /api/molecules/3d`. For spectral prediction it calls `predictIR(smiles)` → `POST /api/molecules/ir` → `spectroscopy.py:predict_ir()` and `predictNMR(smiles)` → `POST /api/molecules/nmr` → `spectroscopy.py:predict_nmr()`. Molecular geometry calls `predictVSEPR(smiles)` → `POST /api/molecules/vsepr` → `vsepr.py`. Name resolution calls `lookupMoleculeNames(smiles)` → `POST /api/molecules/names` → `catalog.py:lookup_names()`.

## Catalog

`Catalog/Catalog.tsx` drives the molecule search interface. Autocomplete suggestions are fetched on every keystroke via `autocompleteCatalog(query)` → `GET /api/catalog/autocomplete?q=...` → `catalog.py:autocomplete()`. Full search results are fetched on form submission via `searchCatalog(query, searchType, maxResults, filters)` → `POST /api/catalog/search` → `catalog.py:search_by_name()`, `search_by_formula()`, or `search_by_smiles()` depending on the `search_type` field. The filter parameters (molecular weight range, bond counts, ring counts, aromaticity, chirality) are passed as additional fields in the POST body and applied by `catalog.py:filter_results()` after the PubChem fetch.

## Virtual Lab

`Lab/Lab.tsx` is the one component that does not use `client.ts`. It creates its own axios instance pointing directly at `http://{hostname}:8000/api`. It fetches the chemical database on mount via `GET /api/lab/chemicals` → `lab.py`. When two chemicals are combined in a container, it posts to `POST /api/lab/react` → `lab.py:simulate_reaction()` with the list of chemicals present and a `heated` flag. If the user requests a mechanism explanation, it posts to `POST /api/lab/mechanism` → `mechanisms.py:get_mechanism()`.

## AILab

`AILab/AILabPage.tsx` also bypasses `client.ts` and uses the browser's native `fetch` API to post the user's natural-language description to `POST /api/ai-lab/simulate` → `ai_lab.py`. The response is a complete self-contained HTML document that the component renders inside an iframe.

## Electrochemistry

Three sub-components handle electrochemistry. `GalvanicCellBuilder.tsx` fetches the full half-reaction table via `getHalfReactions()` → `GET /api/electrochemistry/half-reactions` → `electrochemistry.py`, then computes the cell potential for a chosen anode/cathode pair via `calculateCell(anodeId, cathodeId)` → `POST /api/electrochemistry/cell`. `HalfReactionTable.tsx` also calls `getHalfReactions()` to display the sortable reference table. `NernstCalculator.tsx` calls `calculateNernst(e0, n, q, t)` → `POST /api/electrochemistry/nernst`.

## Nuclear Chemistry

`Nuclear/NuclearPage.tsx` hosts four sub-components. `DecayCalculator.tsx` calls `calculateDecay(initialAmount, halfLife, time, unit)` → `POST /api/nuclear/decay` → `nuclear.py`. `IsotopeDatabase.tsx` calls `getNuclearIsotopes()` → `GET /api/nuclear/isotopes`. `DecayChainViewer.tsx` calls `getAvailableDecayChains()` → `GET /api/nuclear/decay-chains` and then `getDecayChain(isotopeId)` → `GET /api/nuclear/decay-chain/{isotope_id}`. `BindingEnergyCalc.tsx` calls `calculateBindingEnergy(z, a)` → `POST /api/nuclear/binding-energy` and `getBECurve()` → `GET /api/nuclear/be-curve`.

## Emission and Flame Tests

`Emission/FlameTestSimulator.tsx` fetches all flame colours at mount via `getAllFlameColors()` → `GET /api/emission/flame` → `emission.py`. `Emission/SpectrumViewer.tsx` fetches element-specific line spectra via `getEmissionSpectrum(symbol)` → `GET /api/emission/spectrum/{symbol}`.

## Tools

Several standalone calculator components each call one or two endpoints. `Tools/EquationBalancer.tsx` calls `balanceEquation(reactants, products)` → `POST /api/reactions/balance` → `reactions.py:balance_equation()`. `Tools/StoichiometryCalc.tsx` calls `calculateMolarMass(formula)` → `POST /api/tools/molar-mass` and `calculateStoichiometry(equation, knownFormula, knownAmountG)` → `POST /api/tools/stoichiometry`, both handled by `stoichiometry.py`. `Tools/RedoxBalancer.tsx` calls `getRedoxExamples()` → `GET /api/tools/redox-examples`, `getRedoxExampleDetail(id)` → `GET /api/tools/redox-examples/{id}`, and `balanceRedox(equation, medium)` → `POST /api/tools/balance-redox`, all handled by `redox_balancer.py`. `Tools/StereochemTool.tsx` calls `getMoleculeSvg(smiles)` and `getChirality(smiles)` → `molecules.py`.

## Flashcards and Quiz

`Flashcards/FlashcardsPage.tsx` calls `getFlashcardDecks(lang)` → `GET /api/flashcards/decks` and `getFlashcardDeck(deckId, lang)` → `GET /api/flashcards/{deck_id}`, both served by `flashcards.py`. The `Quiz/QuizPage.tsx` component fetches questions from `GET /api/quiz` → `quiz.py:generate_quiz()`.

## Periodic Table, Trends, and Games

`PeriodicTable/PeriodicTable.tsx`, `Trends/TrendsPage.tsx`, and `Games/PeriodicTableQuiz.tsx` all call `getAllElements()` → `GET /api/elements` → `elements_service.py:get_all_elements()`, which reads element data from `backend/data/elements.py`.

## Biochemistry, Equilibrium, and Thermodynamics

`Biochem/BiochemPage.tsx` and its sub-tabs call the `/api/biochem/*` routes, all served by `biochemistry.py`. `Equilibrium/EquilibriumPage.tsx` calls `getEquilibriumConcepts()`, `getEquilibriumExamples()`, `getAcidBaseTheories()`, and `getProtonTransferConcepts()` → `/api/equilibrium/*` → `equilibrium.py`. `Thermodynamics/ThermodynamicsPage.tsx` calls `getThermoEnthalpy()`, `getThermoEntropy()`, and `getThermoGibbs()` → `/api/thermo/*` → `thermodynamics_concepts.py`.
