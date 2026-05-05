# Backend Modules

Each file under `backend/chemistry/` is a self-contained Python module that handles one subject area. `backend/api/routes.py` imports functions from these modules and wires them to HTTP endpoints; the modules themselves have no knowledge of FastAPI or HTTP.

## catalog.py — Molecule Catalog via PubChem

`catalog.py` provides full-text molecule search backed by the PubChem REST API. Given a query string, it fetches compound records from PubChem's `/compound/name/` and `/compound/formula/` endpoints using Python's standard `urllib`, parses the returned JSON into a normalised result structure, and optionally enriches each hit with RDKit-computed descriptors such as ring count, aromaticity, hydrogen bond donors and acceptors, and chiral centre count. A secondary function, `autocomplete()`, returns name suggestions for prefix queries. The routes exposed in `api_routes.py` are `GET /api/catalog/autocomplete` and `POST /api/catalog/search`.

## molecules.py — Structural Analysis via RDKit

`molecules.py` is the heaviest RDKit consumer in the project. It accepts a SMILES string and can return a comprehensive property analysis (molecular formula, molecular weight, functional group detection using SMARTS patterns, chirality via `Chem.FindMolChiralCenters`, bond statistics), a 2D SVG rendering via `rdMolDraw2D`, a Lewis-style SVG with explicit hydrogens, a 3D molblock computed with `AllChem.EmbedMolecule` and the ETKDG conformer generator, and a partial charge and electronegativity breakdown. Routes: `POST /api/molecules/analyze`, `POST /api/molecules/svg`, `POST /api/molecules/svg-explicit-h`, `POST /api/molecules/svg-lewis`, `POST /api/molecules/3d`, `POST /api/molecules/bonds`, `POST /api/molecules/chirality`, `POST /api/molecules/properties`, `POST /api/molecules/electronegativity`, `POST /api/molecules/names`.

## spectroscopy.py — IR and NMR Prediction via RDKit

`spectroscopy.py` predicts infrared and proton NMR spectra from a SMILES string using only RDKit and the Python standard library — no numpy or external spectrum databases are required. For IR, it matches SMARTS functional group patterns against the molecule and assigns characteristic absorption peaks based on functional group type; the peak shape is modelled with Lorentzian and Gaussian functions to produce a continuous spectrum. For 1H NMR, it classifies each chemically distinct hydrogen environment, assigns a chemical shift range based on neighbouring atoms and hybridisation, and computes multiplicity using the n+1 rule. Routes: `POST /api/molecules/ir`, `POST /api/molecules/nmr`.

## electrochemistry.py — Cell Potentials and Nernst Equation

`electrochemistry.py` calculates standard cell potentials and Nernst-corrected potentials for electrochemical cells. It reads half-reaction data from `backend/data/reduction_potentials.py`, computes the standard cell potential as E°_cell = E°_cathode − E°_anode, and applies the Nernst equation E = E° − (RT/nF) ln Q using the Faraday constant F = 96485 C/mol and the universal gas constant R = 8.314 J/(mol·K). Routes: `GET /api/electrochemistry/half-reactions`, `POST /api/electrochemistry/cell`, `POST /api/electrochemistry/nernst`.

## kinetics.py — Rate Laws and Arrhenius Equation

`kinetics.py` provides calculators for chemical reaction rate laws using only the Python standard library `math` module. It implements the Arrhenius equation k = A·exp(−Ea/RT) to compute rate constants at a given temperature, the two-temperature form to extract activation energy from two (k, T) pairs, integrated rate law expressions for zero-, first-, and second-order reactions to produce concentration-versus-time curves, and half-life formulas for first-order processes. Routes: `POST /api/kinetics/arrhenius`, `POST /api/kinetics/half-life`, `POST /api/kinetics/concentration-plot`.

## nuclear.py — Radioactive Decay, Isotopes, Binding Energy

`nuclear.py` is the largest pure-Python chemistry module. It contains a hand-curated database of isotopes with decay modes, half-lives, and decay chains, implements the radioactive decay law N(t) = N₀·exp(−λt) where λ = ln2/t½, and calculates nuclear binding energy using the semi-empirical Bethe-Weizsäcker mass formula. The binding-energy-per-nucleon curve across the chart of nuclides is precomputed and returned as a dataset for frontend charting. Routes: `GET /api/nuclear/isotopes`, `GET /api/nuclear/isotopes/{isotope_id}`, `GET /api/nuclear/decay-chain/{isotope_id}`, `GET /api/nuclear/decay-chains`, `POST /api/nuclear/decay`, `POST /api/nuclear/binding-energy`, `GET /api/nuclear/be-curve`.

## titration.py — pH Curve Simulation

`titration.py` simulates acid-base titration curves using the `math` standard library. It handles strong acid/strong base, strong acid/weak base, weak acid/strong base, and diprotic and triprotic acid titrations. For strong-strong systems the pH is computed directly from the excess concentration of acid or base. For weak-acid systems the Henderson-Hasselbalch equation is applied in the buffer region and charge balance is used at and beyond the equivalence point. Routes: `GET /api/titration/chemicals`, `POST /api/titration/curve`.

## stoichiometry.py — Molar Mass and Theoretical Yield

`stoichiometry.py` parses chemical formulae into element maps using a recursive regex, looks up atomic masses from `backend/data/elements.py`, and computes molar mass and mass-percent composition. A second function accepts a balanced equation string and a known mass, applies mole-ratio arithmetic to compute theoretical yields for every species in the equation. Routes: `POST /api/tools/molar-mass`, `POST /api/tools/stoichiometry`.

## redox_balancer.py — Half-Reaction Method

`redox_balancer.py` balances redox equations step by step using the half-reaction method for both acidic and basic media. Each example in its database stores the unbalanced equation, the separated half-reactions, the balanced full equation, oxidation number changes for each element, and a bilingual step-by-step explanation of the balancing procedure. Routes: `GET /api/tools/redox-examples`, `GET /api/tools/redox-examples/{example_id}`, `POST /api/tools/balance-redox`.

## lab.py — Virtual Reaction Engine

`lab.py` is the largest module at over 6000 lines. It contains a database of approximately 50 common lab chemicals with physical properties, hazard data, and visual appearance, and a reaction engine that matches pairs of chemicals against a rule set covering acid-base neutralisation, precipitation, gas-forming reactions, redox, and thermal decomposition. The engine returns a bilingual reaction description, the product list, a colour and phase observation, and optionally a gas name. Routes: `GET /api/lab/chemicals`, `GET /api/lab/chemicals/{chemical_id}`, `POST /api/lab/react`.

## mechanisms.py — Step-by-Step Reaction Mechanisms

`mechanisms.py` generates detailed mechanistic descriptions for the reactions that `lab.py` identifies. Each mechanism includes the reaction type classification, individual steps with IUPAC arrow-pushing descriptions in English and German, bond changes per step, the rate-determining step, and an energy profile with approximate activation energies. Route: `POST /api/lab/mechanism`.

## equilibrium.py — Chemical Equilibrium and Acid-Base Theory

`equilibrium.py` is a pure reference-data module containing structured explanations of chemical equilibrium, the law of mass action, Le Chatelier's principle, and acid-base theories including Brønsted-Lowry and Lewis definitions. It also provides proton-transfer concept explanations and example equilibrium systems with Kc and Kp values. Routes: `GET /api/equilibrium/concepts`, `GET /api/equilibrium/examples`, `GET /api/equilibrium/acid-base`, `GET /api/equilibrium/proton-transfer`.

## biochemistry.py — Amino Acids, Nucleobases, Proteins

`biochemistry.py` is a structured reference database for the twenty standard amino acids, the five nucleobases of DNA and RNA, secondary and tertiary protein structure types, protein denaturation, key enzymes, and important proteins. It exposes individual lookup by three-letter or one-letter code and supports fetching 3D structure data from the RCSB PDB API by PDB ID. Routes: `GET /api/biochem/amino-acids`, `GET /api/biochem/amino-acids/{code}`, `GET /api/biochem/nucleobases`, `GET /api/biochem/protein-structures`, `GET /api/biochem/denaturation`, `GET /api/biochem/proteins`, `GET /api/biochem/enzymes`, `GET /api/biochem/pdb/{pdb_id}`.

## emission.py — Flame Tests and Emission Spectra

`emission.py` stores flame test colours for alkali and alkaline earth metals as hex colour codes with bilingual descriptions, and stores characteristic emission line wavelengths for common elements. It supports per-element flame colour lookup and returns emission spectra as lists of (wavelength, colour, series) tuples suitable for direct frontend rendering. Routes: `GET /api/emission/flame`, `GET /api/emission/flame/{symbol}`, `GET /api/emission/spectrum/{symbol}`.

## quantum.py — Quantum Numbers and Orbitals

`quantum.py` provides structured reference content on the four quantum numbers (n, l, m_l, m_s), orbital naming conventions, Pauli exclusion principle, Hund's rule, and the Aufbau principle. It also contains a hydrogen atom energy level model with transition energies and wavelengths computed from the Rydberg formula. Routes: `GET /api/quantum/numbers`, `GET /api/quantum/orbitals`, `GET /api/quantum/concepts`, `GET /api/quantum/hydrogen`.

## organic_reactions.py, nomenclature.py, synthesis.py, polymers.py

These modules are structured databases rather than calculators. `organic_reactions.py` stores named organic reactions (SN2, SN1, E2, aldol condensation, Diels-Alder, etc.) with reagents, conditions, mechanism type, and functional group conversion tables. `nomenclature.py` provides IUPAC naming rules and practice examples for systematic nomenclature of alkanes, alkenes, and functional-group-containing compounds. `synthesis.py` stores multi-step synthesis routes from starting material to target molecule. `polymers.py` contains a database of common addition and condensation polymers with structure, properties, and applications. Routes: `/api/organic-reactions/*`, `/api/nomenclature/*`, `/api/synthesis/*`, `/api/polymers/*`.

## ai_lab.py — Pre-Built HTML Simulations

`ai_lab.py` maps user text queries to a dictionary of self-contained HTML simulations using keyword matching. Simulations include burning magnesium, electrolysis of water, flame tests, and others. No external API call is made at runtime; the HTML is returned directly. Route: `POST /api/ai-lab/simulate`.
