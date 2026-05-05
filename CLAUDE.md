# Project: ChemLab (Large Chemistry Education App)

## CRITICAL: Scope Awareness
- This is a large existing app with many features (navigation, multiple sections, tools etc.)
- The interactive lab (LabAI) is ONE module/feature within this app
- NEVER touch code outside of the lab module unless explicitly told to
- NEVER restructure the project, rename folders or change global configs
- NEVER change global styles, layout, navbar, or routing

## Context Loading (read these BEFORE coding)

To understand the project quickly without grepping through files, read in this order:

1. `graphify-out/GRAPH_REPORT.md` — knowledge graph audit: god nodes, communities, surprising connections
2. `docs/ARCHITECTURE.md` — overall structure (Frontend TSX + Backend Python/FastAPI)
3. `docs/MODULES.md` — what each backend chemistry module does
4. `docs/FRONTEND_BACKEND.md` — HTTP routes: component → API → backend module mapping
5. `docs/DOMAIN.md` — chemistry concepts (Nernst, SMILES, SMARTS, etc.)
6. `docs/DATA_FLOW.md` — example end-to-end flows

For architectural questions consult the graph first. Only grep through code if these docs don't answer the question.

## Knowledge Graph Paths

- `graphify-out/GRAPH_REPORT.md` — human-readable report
- `graphify-out/graph.json` — structured graph data (queryable)
- `graphify-out/graph.html` — interactive browser visualization

Last full Graphify run: 2026-05-05 (202 files, 280x token reduction)

Update rules:
- After feature changes: `graphify --update` (incremental)
- After structural changes (new modules, refactors): `graphify` (full rebuild)
- After updates to `docs/*.md`: re-run graphify so semantic extraction picks up new prose
- **After any of the above:** `python3 scripts/build-obsidian.py` to refresh `graphify-out/obsidian/` (graphify itself only emits the vault when invoked with `--obsidian`; this script calls graphify's own `to_obsidian` exporter so the format always matches).

## General Rules
- Make surgical changes only - smallest possible diff to achieve the goal
- After every change, list exactly which files were modified
- If a change might affect other parts of the app, warn me first and wait for confirmation
- When in doubt, ask - don't assume

## Code Style
- TypeScript strict mode
- React functional components + hooks only
- Tailwind for styling, no inline styles except dynamic values (positions, colors)
- Components max ~150 lines, split if larger

## Lab Module Architecture
- Keep all new lab code isolated in its own folder (e.g. /components/lab or wherever it currently lives)
- `/lib/claude.ts` → all Claude API calls, never call API directly from components
- `/types/lab.ts` → lab-specific TypeScript interfaces

## Claude API
- Model: `claude-sonnet-4-6`
- Always show loading state while waiting for API response
- Always handle errors visibly in the UI

## When fixing bugs
1. Explain what the bug is and why
2. Fix it
3. Tell me how to verify the fix

## Known Refactor Signals (from Graphify analysis)

Don't fix unprompted — just be aware:
- `backend/api/routes.py` — 122 nodes, low cohesion (0.02). Should be split per domain.
- `backend/chemistry/lab.py` — 6352 lines, 79 nodes, low cohesion (0.05). Should be split into focused sub-modules.
- 238 weakly-connected nodes — likely missing import edges or undocumented connections (PubChem/RDKit utilities).
