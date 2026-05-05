# Architecture

ChemLab is a full-stack web application for chemistry and physics education. The project is split into two independent layers — a Python backend and a React frontend — connected exclusively through an HTTP boundary.

## Project Structure

The backend lives entirely under `backend/`. Its entry point is `backend/main.py`, which creates a FastAPI application, attaches CORS middleware, and registers a single APIRouter defined in `backend/api/routes.py`. All business logic is delegated further to the modules under `backend/chemistry/` and static data under `backend/data/`. When the frontend is built for production, FastAPI also serves the compiled assets from `frontend/dist/` via StaticFiles, making the backend the sole process that needs to run in production.

The frontend lives under `frontend/src/`. It is a React single-page application written in TypeScript and compiled with Vite. Routing is handled client-side. All communication with the backend is centralised in a single file, `frontend/src/api/client.ts`, which uses axios and constructs requests against the `/api` prefix. Type definitions shared across the frontend live in `frontend/src/types/index.ts`. Individual feature areas have their own subdirectory under `frontend/src/components/`.

## The HTTP Boundary

The frontend and backend share no code. The frontend never imports from Python modules, and the backend never reads React components. The only contact point between the two layers is the REST API exposed by `backend/api/routes.py` under the path prefix `/api`. In development the frontend Vite dev server runs on port 5173 while the FastAPI server runs on port 8000; `client.ts` detects the port and constructs the base URL accordingly. In production both are served from port 8000, and the frontend uses relative URLs.

Every API call follows the same pattern: a typed function in `client.ts` issues an HTTP request via axios, and the result is typed using interfaces also defined in `client.ts`. The backend receives the request in a route handler in `routes.py`, calls one or more functions from the relevant chemistry module, and returns a JSON response. Pydantic `BaseModel` subclasses, all defined inline in `routes.py`, validate the incoming request bodies.

## Chemistry Modules

All domain logic lives in `backend/chemistry/`. Each file corresponds to one subject area: `lab.py` for the virtual reaction engine, `molecules.py` for RDKit-based structural analysis, `catalog.py` for PubChem lookups, `electrochemistry.py` for cell potential calculations, `kinetics.py` for rate law and Arrhenius calculations, `nuclear.py` for radioactive decay and binding energy, `spectroscopy.py` for IR and NMR prediction, `titration.py` for pH curve simulation, `stoichiometry.py` for molar mass and yield calculations, `redox_balancer.py` for half-reaction balancing, `equilibrium.py` for acid-base theory, `thermodynamics_concepts.py` for enthalpy, entropy and Gibbs energy reference content, `quantum.py` for quantum numbers and orbitals, `biochemistry.py` for amino acids and nucleobases, `emission.py` for flame test and emission spectra, `organic_reactions.py` for named organic reactions, `flashcards.py` for study decks, `quiz.py` for practice questions, `mechanisms.py` for step-by-step reaction mechanisms, and `ai_lab.py` for pre-built HTML simulations.

Static reference data — the periodic table, reduction potentials, and physics question banks — lives separately in `backend/data/` and is imported by whichever chemistry modules need it.

## Data Flow: User Input to Result

When a user interacts with a frontend component, the following chain executes. First, the component calls a typed function from `client.ts`, for example `analyzeMolecule(smiles)`. That function issues an HTTP POST to `/api/molecules/analyze` with a JSON body. FastAPI deserialises the body into the `SmilesRequest` Pydantic model defined in `routes.py`. The route handler calls `analyze_molecule(smiles)` from `chemistry/molecules.py`, which uses RDKit to compute structural properties. The result is serialised to JSON and returned. Axios delivers the response to the component, which updates its React state and re-renders. The round-trip typically completes in under 200 ms for pure Python calculations and under 500 ms for RDKit operations that generate SVG or 3D coordinates.

The LabAI module (`ai_lab.py`) is the one exception to this pattern: it does not call the Claude API at runtime but instead matches user text against a keyword dictionary of pre-built HTML simulations, making it fully self-contained and instantaneous.
