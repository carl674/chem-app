# Synthesis Cascade — Phase 0 Design Spec

**Datum:** 2026-05-10
**Feature:** Synthese-Sektion im MoleculeAnalyzer mit mehrstufigem Provider-Cascade
**Status:** Phase 0 abgeschlossen, freigegeben für Phase 1

---

## 1. Ziel und Scope

Der MoleculeAnalyzer wird um eine Synthese-Sektion erweitert, die für möglichst jedes eingegebene Molekül eine Syntheseroute liefert. Die Architektur ist ein Cascade-Lookup mit transparenter Quellen- und Verifikationsgrad-Kennzeichnung von verifiziert (Lehrbuch) bis unverifiziert (KI-Vorschlag).

### Funktionsumfang

- Neue Synthese-Sektion (Tab) im bestehenden MoleculeAnalyzer.
- Cascade aus fünf Provider-Stufen mit klarer UI-Kennzeichnung des Verifikationsgrades pro Treffer.
- Zwei-Pass-Architektur: günstige Quellen (Stages 1–3) automatisch, teure Quellen (Stages 4–5) auf User-Trigger.
- Job-basiertes Pattern für lange Pass-2-Operationen mit Frontend-Polling.
- Lokale und persistierte Caches pro Provider mit explizitem Cost-Budget-Guard für bezahlte Stufen.

### Nicht im Scope (v1)

- Auto-Übersetzung englischer Stage-4-Ergebnisse ins Deutsche.
- USPTO-Patentliteratur (Stage 3 bleibt permanenter Stub in v1).
- Integration in BiochemContext / Biochem-Sektion.
- Persistente L3-Speicherung (Render Postgres / Upstash Redis) — dokumentierter Upgrade-Pfad, kein Bau in v1.
- SSE / Chunked-Streaming.
- Multi-Step-Reaction-Projects bei IBM RXN.

### Bestehendes, das nicht angetastet wird

- `backend/chemistry/synthesis.py` (5260 Zeilen, kuratierte DB) bleibt byte-für-byte unverändert.
- Bestehende Endpoints `GET /api/synthesis/routes`, `GET /api/synthesis/routes/{id}`, `GET /api/synthesis/starting-materials` bleiben in Schema und Verhalten erhalten.
- Aminosäuren, DNA/RNA, AlphaFold-Pipeline, BiochemContext, PathwayMapView, Metaboliten-Tab — keine Änderungen.

---

## 2. Cascade-Architektur

### 2.1 Provider-Stufen und Verifikationsgrade

| Stufe | Quelle | Badge (DE / EN) | Confidence |
|---|---|---|---|
| 1 | Kuratierte DB (`synthesis.py`) | Verifiziert · Lehrbuch / Verified · Textbook | verified |
| 2 | Organic Syntheses (statischer Index) | Verifiziert · Peer-reviewed / Verified · Peer-reviewed | verified |
| 3 | USPTO Reactions — **deferred / Stub in v1** | Patentliteratur / Patent Literature | high |
| 4 | IBM RXN for Chemistry (ML) | KI-Retrosynthese (IBM) / AI Retrosynthesis (IBM) | medium |
| 5 | Claude-Fallback (Sonnet 4.6) | KI-Vorschlag · Unverifiziert / AI Suggestion · Unverified | low |

### 2.2 Provider-Interface

`SynthesisProvider` ist ein `typing.Protocol`, kein ABC. Vorteile: existierende kuratierte Daten müssen nichts erben, Tests mocken trivial, neue Provider sind pluggable ohne Import-Graph-Kopplung.

```python
# backend/chemistry/synthesis_providers/base.py  (Vertrag)

Confidence = Literal["verified", "high", "medium", "low"]

@dataclass
class SynthesisStep:
    step: int
    forward_en: str
    forward_de: str
    retro_en: str
    retro_de: str
    reactants: list[str]
    product: str
    reagents: str
    reaction_type: str
    reactant_smiles: list[str]
    product_smiles: str

@dataclass
class SynthesisRoute:
    id: str
    target_smiles: str
    target_en: str
    target_de: str
    difficulty: str                     # beginner | intermediate | advanced | unknown
    steps: list[SynthesisStep]
    source: str                         # "curated" | "orgsyn" | "uspto" | "ibm_rxn" | "claude"
    source_badge_en: str
    source_badge_de: str
    confidence: Confidence
    disclaimer_en: Optional[str]
    disclaimer_de: Optional[str]
    external_url: Optional[str] = None

class SynthesisProvider(Protocol):
    name: str
    priority: int                       # 1..5, ascending = Cascade-Reihenfolge
    timeout_s: float
    cache_ttl: Optional[int]

    async def find_routes(self, smiles: str) -> list[SynthesisRoute]:
        """[] bei No-Hit. NIE Exception nach außen — intern fangen & loggen."""
```

Design-Entscheidungen:

- **`async def` auch für synchrone Provider:** Stage 1 und Stage 3 (Stub) returnen synchron-gelesene Daten in async-Form. Erlaubt zukünftige Parallelisierung ohne Schema-Änderung.
- **Dataclass am Boundary:** Shape-Drift wird beim Provider gefangen. Konvertierung zu Dict für JSON-Response via `asdict()` exakt einmal im Route-Handler.
- **`source_badge` als Provider-Property, nicht im Orchestrator hartkodiert:** neue Provider bringen eigene Badges mit, ohne Orchestrator-Patch.

### 2.3 Cascade-Orchestrator

```python
# backend/chemistry/synthesis_providers/cascade.py

@dataclass
class CascadeResult:
    routes: list[SynthesisRoute]        # Routen der GEWINNENDEN Stufe
    source_stage: int                   # 0 wenn keine Treffer, sonst 1..5
    tried_stages: list[AuditEntry]      # vollständiger Audit-Trail
    budget_warnings: list[str]          # z.B. ["claude_daily_exhausted"]
```

**Ausführung strikt sequenziell**, geordnet nach `priority`. Pseudocode:

```
canonical = Chem.CanonSmiles(input_smiles)
for provider in sorted(providers, key=lambda p: p.priority):
    if budget_guard.is_exhausted(provider.name):
        audit.append({stage, name, status: "budget_exhausted", ms: 0})
        continue
    cached = cache.get(provider.name, canonical)
    if cached == HIT:           return cached
    if cached == NEG_HIT_LONG:  continue
    try:
        with timeout(provider.timeout_s):
            routes = await provider.find_routes(canonical)
    except (Timeout, Exception) as e:
        cache.set_short_negative(...)
        audit.append({stage, name, status: "error", error: str(e)})
        continue
    if routes:
        cache.set_positive(...)
        budget_guard.charge(provider.name)
        return CascadeResult(routes, provider.priority, audit, warnings)
    cache.set_long_negative(...)
    audit.append({stage, name, status: "miss"})
return CascadeResult([], 0, audit, warnings)
```

**Begründung sequenziell statt parallel-mit-Merge:**

| Kriterium | Sequenziell (gewählt) | Parallel-Merge (verworfen) |
|---|---|---|
| Kosten bei Stage-1-Hit | nur Stage 1 läuft | alle Stages laufen, Stage 4/5 kosten |
| Editoriale Vertrauensreihenfolge | natürlich durch Early-Return | als Merge-Regel rekonstruiert |
| Worst-Case-Latenz (alles miss) | kumuliert | Max der Stages |
| Komplexität | linear | Cancellation, Merge-Konflikte |

Stages 1–3 sind schnell genug, dass die kumulierte Worst-Case-Latenz (~3,6 s) akzeptabel ist. Stages 4–5 sind teuer und werden ohnehin nicht parallel gefahren, weil ein Stage-4-Hit den Stage-5-Call vermeiden soll.

### 2.4 Per-Stage-Timeout-Budget

| Stage | Provider | Timeout |
|---|---|---|
| 1 | Curated | 100 ms |
| 2 | OrgSyn | 3 s |
| 3 | USPTO (Stub) | 500 ms |
| 4 | IBM RXN | **300 s Ceiling** (Job-Pattern, kein Hard-Timeout am Client) |
| 5 | Claude | 30 s |

### 2.5 SMILES-Canonicalization

Vor jedem Cache-Lookup und jedem Provider-Call wird der Input via `Chem.CanonSmiles(smiles, useChiral=True)` normalisiert. So treffen `CC(=O)Oc1ccccc1C(=O)O` und `O=C(C)Oc1ccccc1C(O)=O` denselben Cache-Key. Salze werden via `SaltRemover` vor dem Lookup gestrippt. Tautomere bleiben unbehandelt (v2-Erweiterung).

---

## 3. Latenz-Architektur: Two-Pass mit Job-Pattern

### 3.1 Begründung

Naives synchrones Cascade-POST würde bei vollem Miss bis 5+ Minuten blockieren. Auf Render Free Tier (1 uvicorn-Worker, 0,5 vCPU shared) wäre der Server nach wenigen parallelen Pass-2-Calls saturiert (~5 Thread-Pool-Slots).

### 3.2 Pass 1 — automatisch beim Tab-Open

```
POST /api/synthesis/lookup
Body: { "smiles": "<SMILES>" }
Response: CascadeResult (Stages 1+2+3 ausgeführt)
```

Worst-Case-Latenz: 100 ms + 3 s + 500 ms ≈ 3,6 s. Im 99-%-Fall sub-Sekunde durch Stage-1-Hit.

### 3.3 Pass 2 — User-Trigger via Job-Pattern

```
POST /api/synthesis/lookup-extended
Body: { "smiles": "<SMILES>" }
Response: 202 Accepted, { "job_id": "...", "poll_url": "/api/synthesis/jobs/<id>" }

GET /api/synthesis/jobs/{job_id}
Response: {
  "status": "running" | "done" | "failed",
  "current_stage": int | null,
  "audit_so_far": [...],
  "result": CascadeResult | null,
  "started_at": iso8601,
  "elapsed_ms": int
}
```

Frontend pollt alle 2 s, zeigt echten Stage-Status (kein ETA-Fake).

### 3.4 Job-Store

- **In-Memory** `dict[str, JobState]` im uvicorn-Prozess.
- **TTL** 10 min nach `done`/`failed`, dann garbage-collected.
- Memory-Footprint: ~5 MB selbst bei moderatem Traffic.
- **Cold-Start-Verhalten**: aktive Jobs gehen verloren, Frontend bekommt 404 auf Poll → zeigt "Suche wurde unterbrochen. Bitte neu starten."
- **Begründet akzeptiert**: Pass-2-Dauer typisch ~60–120 s; Render-Free-Sleep-Trigger erst nach 15 min Idle und resettet durch Poll-Requests. Cold-Start-mitten-im-Job ist extrem selten.

### 3.5 uvicorn-Konfiguration für Render Free

```
uvicorn backend.main:app \
  --workers 1 \
  --limit-concurrency 50 \
  --timeout-keep-alive 5
```

- `--workers 1` ist erzwungen durch RAM-Budget (RDKit ~100–150 MB, FastAPI-Baseline ~50–80 MB, 512 MB Free-Tier-Cap).
- `--limit-concurrency 50` schützt gegen Thundering Herd, ist aber für Edu-Last großzügig dimensioniert.
- Alle Provider-HTTP-Calls (IBM RXN, ggf. Claude) laufen über `httpx.AsyncClient` — kein Blocking-IO im Event-Loop.

### 3.6 IBM-RXN-Polling

- Eigene `httpx`-basierte async Implementation, **kein** `rxn4chemistry`-Wrapper (der ist `requests`-basiert und würde den Event-Loop blockieren).
- Polling-Intervall am IBM-Backend mit Exponential Backoff: 5 s → 10 s → 15 s.
- Server-Side Ceiling: 300 s. Danach Job-Status `failed` mit Grund `stage_4_timeout`, Cascade fällt zu Stage 5 weiter.

---

## 4. Caching

### 4.1 Zwei-Tier-Cache pro Provider

| Tier | Wo | Was | Persistenz |
|---|---|---|---|
| L1 | `cachetools.TTLCache` in-process | alle Hits + recent Negatives | Process-Lifetime |
| L2 | `backend/data/synthesis_cache/{provider}.json` | nur Positive von Stages 4/5 | Innerhalb Instance-Lifecycle; verloren bei Render-Sleep/Redeploy |

### 4.2 TTLs

| Stage | Positive | Short-Negative (Error) | Long-Negative (echter Miss) |
|---|---|---|---|
| 1 Curated | forever | n/a | forever |
| 2 OrgSyn | 30 d | 5 min | 7 d |
| 3 USPTO | forever | n/a | forever |
| 4 IBM RXN | 30 d | 5 min | 24 h |
| 5 Claude | 7 d | 5 min | 1 h |

Negative-Cache-Trennung: ein transienter 503 darf eine SMILES nicht für 24 h blacklisten.

### 4.3 L1-Sizing

- 2000 Einträge pro Provider × 5 Provider × ~5 KB pro Eintrag ≈ 50 MB RAM.
- Im 512-MB-Budget komfortabel.

### 4.4 Cold-Start-Resilienz — bewusst akzeptiert in v1

- **Stage 1:** lokales Dict, kein Cache-Loss-Issue.
- **Stage 4 (IBM RXN):** Free-Tier API ohne $-Kosten pro Call. Cold Start = erneute API-Calls = keine Geld-, nur Rate-Limit-Belastung.
- **Stage 5 (Claude):** $0,012–0,015 pro Call mit Prompt Caching. Bei 1000 einzigartigen Misses/Monat ≈ $15. Cost-Budget-Guard (siehe 4.5) verhindert Drift.

**Upgrade-Pfad falls Kosten driften:**
1. **Upstash Redis Free Tier** (10k Commands/Tag persistent, REST-API, eine env-var). `cache.py` ist ein File, Backend-Tausch ein Tagesjob.
2. **Render Postgres** ($7/Monat) erst, wenn weitere DB-Use-Cases auftauchen — keine alleinige Cache-Persistenz.

### 4.5 Cost-Budget-Guard

- In-Memory Counter pro Provider, täglich reset (Key: `date.today()`).
- Konfigurierbar via env vars, Defaults:
  - `SYNTHESIS_CLAUDE_DAILY_LIMIT=50` (≈ $0,75 Hard-Cap)
  - `SYNTHESIS_IBM_RXN_DAILY_LIMIT=200` (Schutz gegen Rate-Limit-Driss, kein $-Risiko)
- Bei Überschreitung skipt der Orchestrator die Stufe und schreibt einen `budget_exhausted`-Audit-Eintrag.

### 4.6 Schema-Migration

Konstante `CACHE_GENERATION = 1` in `cache.py`. Bumping löscht L2-Files beim Startup. Wird bei jeder Änderung des `SynthesisRoute`-Schemas inkrementiert.

---

## 5. Provider-Details

### 5.1 Stage 1 — Curated (`curated.py`)

`backend/chemistry/synthesis.py` bleibt unverändert. Wrapper-Modul liest `RETROSYNTHESIS_ROUTES` read-only, baut beim ersten Call einen `canonical_smiles → raw_route_dict`-Index auf (lazy, sub-Millisekunde) und übersetzt die existierenden Dict-Strukturen in `SynthesisRoute`-Dataclasses.

Bei malformed `target_smiles` (CanonSmiles → None) wird der Eintrag mit einer einmaligen Warn-Log-Zeile übersprungen.

Bestehende Endpoints (`GET /api/synthesis/routes` etc.) lesen weiterhin direkt `RETROSYNTHESIS_ROUTES` und liefern das alte Dict-Schema. Cascade-Endpoint ist additiv.

### 5.2 Stage 2 — OrgSyn (`orgsyn.py`)

**Lizenzlage:** OrgSyn-Copyright-Notice referenziert §107/§108 US Copyright Act (Fair Use, Library Copying). Keine offene CC-Lizenz, keine offizielle API.

**Konsequenz fürs Backend:**
- Kein Vollscraping in Produktion.
- Statischer kuratierter Index: ~50 prominente Procedures als JSON im Repo (~10 KB), Inhalt: `target_smiles → { external_url, summary_de_eigene_worte, summary_en_eigene_worte, reagents_list }`.
- Provider macht reines Dict-Lookup, keinerlei Live-HTTP.
- UI zeigt: eigene 1-Zeilen-Summary + Link zur Originalseite. Kein Original-Text, keine Original-Bilder.
- Vor Public-Release: Anwalt-Check der Fair-Use-Annahme.

### 5.3 Stage 3 — USPTO (`uspto.py`) — DEFERRED

In v1 bleibt es bei einem Stub, der `[]` returnt.

**Begründung:**
- Lowe-Roh-Dataset (figshare 5104873.v1): ~1,8 M Reaktionen, mehrere GB. Nicht auf Render Free deploybar.
- USPTO-50k-Subset (~50 MB SQLite) wäre deploybar, aber Coverage überlappt mit Stage 4 (IBM RXN wurde auf Lowe trainiert).
- Engineering-Aufwand (Data Curation, Index-Build, Tests) disproportional zum inkrementellen Wert.
- Stub bleibt für Architektur-Sauberkeit. Falls später gebraucht: USPTO-50k SQLite-Subset, gefetcht aus GitHub Release zur Build-Zeit oder als LFS-File.

### 5.4 Stage 4 — IBM RXN (`ibm_rxn.py`)

**Auth:** API-Key über persönliches Profil auf rxn.res.ibm.com → "Api Key" im User-Settings. Persistiert in env var `IBM_RXN_API_KEY`. Project-ID einmalig in Web-UI angelegt ("ChemLab"), in env var `IBM_RXN_PROJECT_ID`.

**API-Pattern (asynchron):**
1. `POST /api/api/v1/projects/{project_id}/retrosynthesis` mit `{product: smiles}` → `prediction_id`
2. Backend pollt intern `GET /api/api/v1/predictions/{prediction_id}` bis Status komplett.

**Latenz:**
| Molekül-Komplexität | Median | P95 |
|---|---|---|
| Aspirin-class (1–2 Disconnections) | 30–60 s | 90–120 s |
| Paracetamol-class (3–4 Steps) | 60–120 s | 180 s |
| Komplex (>5 Steps) | 120–240 s | >360 s |
| Doku-Mittelwert | ~2 min | — |

**Server-Side Ceiling:** 300 s. Backoff-Intervalle 5/10/15 s.

**Bilingual:** v1 zeigt EN-only mit UI-Hinweis "🌐 Originaltext: Englisch". Auto-Translate ist v2-Pfad via separatem Endpoint.

**Rate-Limits:** Doku nennt "fair usage", keine harte Zahl. Aggressives Caching (30 d Positive TTL) + Cost-Budget-Guard (200 Calls/Tag).

### 5.5 Stage 5 — Claude Fallback (`claude_fallback.py`)

**Modell:** `claude-sonnet-4-6` per CLAUDE.md, über `anthropic`-Python-SDK (Backend-seitig, nicht über frontend `/lib/claude.ts`).

**Halluzinations-Mitigation: Single-Call mit disjunktivem Tool-Use.**

Claude bekommt zwei Tools und muss genau eins aufrufen:

```
Tool A: submit_synthesis_route
  Schema:
    confidence_assessment:
      familiarity: "high" | "medium" | "low"     # PFLICHTFELD, muss zuerst evaluiert werden
      reasoning: str (min 20 Zeichen)
    target_en: str, target_de: str
    steps: list[SynthesisStep] (min 1)

Tool B: decline_synthesis
  Schema:
    reason: "out_of_training_distribution"
          | "structure_too_complex"
          | "ambiguous_smiles"
          | "other"
    reasoning: str
```

System-Prompt-Kernklausel:
> "Bevor du `submit_synthesis_route` aufrufst, fülle `confidence_assessment.familiarity` aus. Wenn `low`, rufe stattdessen `decline_synthesis` auf. Wir bevorzugen ein ehrliches Nein über eine plausibel klingende Erfindung. Schlage **niemals** spezifische Mengenangaben oder exakte Temperaturen vor, wenn das keine etablierte Standardprozedur ist."

**Backend-Filter:** Wenn Claude `submit_synthesis_route` mit `familiarity == "low"` aufruft, konvertiert das Backend das automatisch zu `decline_synthesis`. Fängt RLHF-Helpful-Drift hart ab.

**Begründung gegen Two-Step-Call:**
- Verdoppelt API-Roundtrip-Latenz (Stage 5 ist am Slow-Path-Ende).
- Effektiver Token-Aufwand ~1,3–1,5×, nicht 2× (System-Prompt-Kontext).
- RLHF-Bias wirkt im Pre-Call genauso ("Kennst du das?" → "Ja gerne!").
- Tool-Use-Disjunktion erzwingt das Schema auf API-Ebene, ist sauberer.

**Prompt Caching:** Rolle & Constraints + Schema-Definition werden gecached (~75 % Input-Rabatt). User-Turn ist nicht gecached.

**Disclaimer:** Immer gesetzt, sprachsynchron:
- DE: "Diese Synthese wurde von KI vorgeschlagen und ist **nicht** experimentell verifiziert. Vor jedem Laboreinsatz von einer Fachperson prüfen lassen."
- EN: "This synthesis is an AI suggestion and has **not** been experimentally verified. Have a qualified person review before any lab use."

**`confidence`-Feld der resultierenden `SynthesisRoute`:** wird **immer hartcodiert auf `"low"`** gesetzt, unabhängig vom Modell-Output. Das `confidence_assessment`-Objekt aus dem Tool-Call wird ausschließlich vom Backend-Filter konsumiert (familiarity-Check, Audit-Log) und nicht in die `SynthesisRoute` übernommen — die Confidence-Achse im UI ist Quellen-bezogen, nicht Modell-self-reported.

**Audit-Logging:** alle Stage-5-Outputs werden mit `familiarity`-Wert + Decline-Flag lokal geloggt (`backend/data/synthesis_audit.log`). Nach 2 Wochen Use manuell durchschauen — fundierte v2-Entscheidung über Two-Step.

---

## 6. Frontend-Integration

### 6.1 Tab-Position

Neuer Tab "Synthese" / "Synthesis" am Ende der bestehenden Tab-Liste im MoleculeAnalyzer (Analyse / 2D / 3D / IR / NMR / VSEPR / Lewis / Names / **Synthese**). MoleculeAnalyzer.tsx selbst bekommt ~5 Zeilen Änderung (Tab-Konstante erweitern, neue Komponente einbinden).

### 6.2 Komponenten-Aufteilung

```
frontend/src/components/MoleculeAnalyzer/
  MoleculeAnalyzer.tsx          ← bestehend, +1 Tab-Eintrag
  MoleculeAnalyzer.css          ← bestehend
  synthesis/                    ← NEU
    SynthesisPanel.tsx          ← Tab-Container, State-Orchestration (~130 LoC)
    SynthesisRouteCard.tsx      ← eine Route inkl. Badge & Disclaimer (~80 LoC)
    SynthesisStepCard.tsx       ← ein Schritt mit Reagenzien & SMILES (~60 LoC)
    SourceBadge.tsx             ← 5 Source-Varianten farbcodiert (~30 LoC)
    AuditTrailView.tsx          ← einklappbarer Audit-Trail (~60 LoC)
    BudgetExhaustedNotice.tsx   ← spezieller UI-State (~40 LoC)
    useSynthesisLookup.ts       ← Hook, kapselt beide Pass-Calls (~120 LoC)
```

Jede Datei ≤ 150 LoC entsprechend CLAUDE.md-Vorgabe.

### 6.3 Route-Card-Layout

```
┌─────────────────────────────────────────────────────────────┐
│ [Source-Badge farbcodiert]    [Difficulty-Badge]            │
│ Aspirin (Acetylsalicylsäure)                                │
│ CC(=O)OC1=CC=CC=C1C(=O)O                                    │
│                                                             │
│ [🌐 Originaltext: Englisch — nur wenn Stage 4]              │
│ [Disclaimer-Banner — nur wenn confidence ≤ "medium"]        │
│                                                             │
│ ─── Schritt 1 ─────────────────────────────────────────────│
│  Forward: Veresterung von Salicylsäure mit Essigsäureanhyd. │
│  Retro:   Esterbindung trennen → Salicylsäure + Anhydrid    │
│  Reagenzien: H2SO4 cat., heat                               │
│  Edukte → Produkt: [SMILES-SVGs nebeneinander]              │
│ ─── Schritt 2 ─────────────────────────────────────────────│
│  …                                                          │
│                                                             │
│ [Link "Zur Originalquelle" wenn external_url]               │
└─────────────────────────────────────────────────────────────┘
```

### 6.4 Source-Badge-Farbcodierung (Tailwind)

| Source | Badge-Farbe |
|---|---|
| `curated` (Stage 1) | emerald |
| `orgsyn` (Stage 2) | teal |
| `uspto` (Stage 3) | blue |
| `ibm_rxn` (Stage 4) | violet |
| `claude` (Stage 5) | amber + Disclaimer-Banner |

### 6.5 State-Pattern

```typescript
type AsyncSlot<T> =
  | { status: 'idle' }
  | { status: 'loading'; stageLabel: string }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

type SynthesisState = {
  cheap: AsyncSlot<CascadeResult>;       // Pass 1: läuft beim Tab-Mount
  extended: AsyncSlot<CascadeResult>;    // Pass 2: läuft erst beim User-Klick
  jobId: string | null;                  // gesetzt während Pass-2-Polling
  shownRoutes: SynthesisRoute[];         // derived: extended ?? cheap
};
```

`useSynthesisLookup(smiles)`:
- Bei Mount/SMILES-Wechsel: Pass 1 → fetch `POST /api/synthesis/lookup`.
- Wenn `cheap.success` und `routes.length === 0`: UI bietet Button "Erweitert suchen (kann 1–2 Min dauern)" an.
- Bei Button-Klick: Pass 2 → `POST /api/synthesis/lookup-extended` → erhalte `job_id` → starte Polling `GET /api/synthesis/jobs/{job_id}` alle 2 s, bis `status !== "running"`.
- Cleanup: AbortController + Stop-Polling bei Tab-Wechsel.

### 6.6 Stage-5-Budget-Exhaustion-UX

Wenn `result.budget_warnings` `claude_daily_exhausted` enthält und `routes.length === 0`, rendert `BudgetExhaustedNotice.tsx`:

```
┌────────────────────────────────────────────────────────────┐
│ Keine Synthese gefunden                                    │
│                                                            │
│ Was wurde versucht:                                        │
│   ✓ Lehrbuch-Datenbank (kuratiert)  — kein Treffer         │
│   ✓ OrgSyn  — kein Treffer                                 │
│   ✓ IBM RXN (ML-Vorhersage)  — kein Treffer                │
│   ⊘ KI-Vorschlag (Claude)  — Tagesbudget erreicht          │
│      Verfügbar wieder ab: morgen 00:00 UTC                 │
│                                                            │
│ Was du tun kannst:                                         │
│  • Morgen erneut versuchen                                 │
│  • Im Catalog nach ähnlichen Strukturen suchen             │
│  • SMILES vereinfachen (Substituenten weglassen)           │
│  • Lehrer:in fragen                                        │
└────────────────────────────────────────────────────────────┘
```

### 6.7 BiochemContext-Integration

**Nein in v1.** SynthesisPanel ist komplett lokaler React-State. MoleculeAnalyzer ist Top-Level-Tool-Sektion, nicht Biochem-Kind. `SynthesisRouteCard` ist daten-getrieben und exportierbar — v2 kann sie aus einer neuen Biochem-Komponente (z. B. "Biosynthese eines Metaboliten") wiederverwenden, ohne Context-Coupling.

### 6.8 client.ts-Erweiterung

Drei neue Funktionen + Interfaces neben den bestehenden Molecule-Definitionen:

```typescript
export async function lookupSynthesis(smiles: string): Promise<CascadeResult>;
export async function startSynthesisExtended(smiles: string): Promise<{ jobId: string }>;
export async function pollSynthesisJob(jobId: string): Promise<SynthesisJob>;
```

---

## 7. File-Layout Summary

```
backend/chemistry/
  synthesis.py                          ← UNVERÄNDERT
  synthesis_providers/                  ← NEUES Subpaket
    __init__.py                         ← Registry & DI
    base.py                             ← Protocol + Dataclasses (~80 LoC)
    cascade.py                          ← Orchestrator (~120 LoC)
    cache.py                            ← TTLCache + JSON L2 + Budget-Guard (~150 LoC)
    job_store.py                        ← In-Memory Job-State (~80 LoC)
    curated.py                          ← Stage 1 (~60 LoC)
    orgsyn.py                           ← Stage 2 — Stub in P1, scharf in P4
    uspto.py                            ← Stage 3 — Permanenter Stub
    ibm_rxn.py                          ← Stage 4 — Stub in P1/P2, scharf in P3
    claude_fallback.py                  ← Stage 5 — Stub in P1, scharf in P2

backend/api/routes.py
  + POST /api/synthesis/lookup          ← NEU
  + POST /api/synthesis/lookup-extended ← NEU (P2+)
  + GET  /api/synthesis/jobs/{job_id}   ← NEU (P2+)
    KEEP GET /api/synthesis/routes
    KEEP GET /api/synthesis/routes/{id}
    KEEP GET /api/synthesis/starting-materials

backend/data/synthesis_cache/           ← NEU (gitignored, L2)
backend/data/synthesis_audit.log        ← NEU (gitignored, Stage 5 Audit)

frontend/src/components/MoleculeAnalyzer/synthesis/
  SynthesisPanel.tsx
  SynthesisRouteCard.tsx
  SynthesisStepCard.tsx
  SourceBadge.tsx
  AuditTrailView.tsx
  BudgetExhaustedNotice.tsx
  useSynthesisLookup.ts
```

---

## 8. Phasen-Roadmap

| Phase | Inhalt | User-Wert-Delta |
|---|---|---|
| **P1: Foundation** | Provider-Abstraction, Cascade-Orchestrator, Cache + Budget-Guard, CuratedProvider (Stage 1 live), Endpoint `POST /api/synthesis/lookup`, Frontend-Tab + Panel + RouteCard + Hook. Alle anderen Provider als `return []`-Stubs. **Kein Job-Pattern noch.** | sehr hoch (95 % der Klicks liefern brauchbares Ergebnis) |
| **P2: Stage 5 + Job-Pattern** | Job-Store, `lookup-extended`-Endpoint, `jobs/{id}`-Endpoint, `claude_fallback.py` scharf mit Tool-Use, Disclaimer-UI, Cost-Budget-Guard für Claude. Pass 2 wird zum ersten Mal nutzbar. | hoch (>99 % Coverage via Fallback) |
| **P3: Stage 4 (IBM RXN)** | `ibm_rxn.py` mit eigenem httpx-Async-Client, Polling-Loop, env vars, EN-only-Bilingual-Behandlung. Stage 4 übernimmt automatisch Vorrang vor Stage 5. | mittel (Qualitäts-Upgrade des Stage-5-Pfads) |
| **P4: Stage 2 (OrgSyn)** | Statischer JSON-Index, Provider macht reines Lookup. Lizenz-Check vor Public-Release. | klein-mittel (Trust + externe Referenzen) |
| **P5: Stage 3 (USPTO) — DEFERRED** | Stub bleibt | unklar / vermutlich klein |

**Begründung Reihenfolge:** Folgt Engineering-Aufwand × User-Wert, nicht Cascade-Priorität. P2 vor P3 (Stage 5 vor Stage 4), weil Stage-4-Integration mehr externe Auth + Polling braucht. Stub-Stage-4 schadet nichts — Cascade fällt zu Stage 5 weiter. Sobald P3 nachzieht, übernimmt Stage 4 die Priorität automatisch durch das Protocol.

**Phase-Übergangskriterien**: pro Phase TypeScript Exit 0, Vite-Build grün, manueller Smoke-Test im UI mit drei Beispiel-SMILES.

---

## 9. Risiken-Sammelliste

| # | Risiko | W'keit | Impact | Mitigation |
|---|---|---|---|---|
| 1 | Stage-5-Halluzinationen | hoch | mittel | Tool-Use-Disjunktion, hartcodiertes `confidence: "low"`, UI-Badge, Disclaimer, Backend-Filter bei `familiarity == low` |
| 2 | OrgSyn-Lizenz unklar | mittel | mittel | Nur eigene Summaries + Links, vor Public-Release Anwalt-Check |
| 3 | IBM RXN Rate/Cost-Drift | mittel | mittel | 30-d-Cache, Budget-Guard 200 Calls/Tag, Fallback auf Stage 5 |
| 4 | Claude API Cost-Drift | niedrig | mittel | Budget-Guard 50 Calls/Tag, Prompt Caching ~75 % Rabatt |
| 5 | Render Cold Starts entwerten L2 | hoch | klein | Akzeptiert in v1, Upstash-Upgrade-Pfad dokumentiert |
| 6 | USPTO Disk-Aufwand auf Render Free | hoch | hoch | Stage 3 permanenter Stub in v1 |
| 7 | Provider-Schema-Drift | mittel | niedrig | Pflichtfelder im Dataclass, Default-Werte in `_to_route()` |
| 8 | Cascade-Lock bei Multi-Provider-Outage | niedrig | mittel | Stage 1 lokal, deckt Hauptpfad |
| 9 | Cache-Poisoning bei Schema-Änderung | mittel | niedrig | `CACHE_GENERATION`-Bump löscht L2 |
| 10 | Bilingual-Drift bei IBM RXN | hoch | klein | EN-only in v1 mit UI-Hinweis, Auto-Translate als v2 |
| 11 | MoleculeAnalyzer.tsx-Overflow | hoch | mittel | Synthese in eigenes Subverzeichnis, Hook isoliert State |
| 12 | SMILES-Canonicalization-Edge-Cases | mittel | klein | `Chem.CanonSmiles(useChiral=True)` + `SaltRemover` |
| 13 | Polling-Backend blockiert HTTP-Worker | mittel | mittel | Job-Pattern + `httpx.AsyncClient`, `--limit-concurrency 50` |
| 14 | Disclaimer-Übersetzungs-Drift | niedrig | klein | Disclaimers als Konstanten in `base.py` |
| 15 | synthesis.py-Datenfehler malformed | niedrig | klein | `_build_index` skippt + warn-log, baut Rest |
| 16 | Job-Store-Verlust bei Cold Start | niedrig | klein | UI zeigt "Suche unterbrochen, bitte neu starten" |
| 17 | RLHF-Bias schwächt Tool-Use-Decline | mittel | mittel | Backend-Filter `familiarity == low` → forced decline, Audit-Log für v2-Re-Evaluation |
| 18 | IBM-RXN-Latenz-Tail >300 s | niedrig | klein | Ceiling 300 s, danach Job `failed` mit Cascade-Fallback zu Stage 5 |

---

## 10. Offene Punkte (vor Public-Release)

- OrgSyn Fair-Use-Annahme rechtlich klären.
- Stage-5-Audit-Log nach 2 Wochen produktiver Nutzung auswerten → v2-Entscheidung über Two-Step.
- Telemetrie für Cache-Hitrate pro Provider einrichten (für v2-Upstash-Migrations-Entscheidung).

---

## 11. Glossar

- **Cascade**: sequenzielle Provider-Kette, geordnet nach Vertrauensgrad. Erster Treffer gewinnt.
- **Stage**: einzelner Provider innerhalb der Cascade. Priority 1 (verified) bis 5 (low confidence).
- **Pass 1**: schneller Lookup (Stages 1+2+3), automatisch beim Tab-Open. Worst-Case ~3,6 s.
- **Pass 2**: opt-in Lookup (Stages 4+5), Job-basiert mit Frontend-Polling. Worst-Case 300 s + 30 s.
- **L1**: in-process TTLCache, Process-Lifetime.
- **L2**: JSON-Files auf Disk, Instance-Lifecycle.
- **Budget-Guard**: tägliches Hard-Cap pro bezahltem Provider gegen Cost-Drift.
- **Audit-Trail**: `tried_stages`-Liste in `CascadeResult` — was wurde versucht, mit welchem Ergebnis und welcher Latenz.
- **Tool-Use-Disjunktion**: Claude muss eines von zwei Tools (`submit_synthesis_route` oder `decline_synthesis`) aufrufen. Macht Decline zur erstklassigen Option.
