"""
Synthesis Provider Base — Protocol contract and shared dataclasses.

Every provider (curated DB, OrgSyn, USPTO, IBM RXN, Claude fallback) implements
the SynthesisProvider Protocol and returns SynthesisRoute dataclasses, so the
cascade orchestrator and route handler see a single shape regardless of source.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Optional, Protocol, Literal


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
    difficulty: str
    steps: list[SynthesisStep]
    source: str
    source_badge_en: str
    source_badge_de: str
    confidence: Confidence
    disclaimer_en: Optional[str] = None
    disclaimer_de: Optional[str] = None
    external_url: Optional[str] = None


@dataclass
class AuditEntry:
    stage: int
    name: str
    status: str  # "hit" | "miss" | "error" | "budget_exhausted" | "timeout"
    ms: int
    error: Optional[str] = None
    reason: Optional[str] = None


@dataclass
class CascadeResult:
    routes: list[SynthesisRoute]
    source_stage: int
    tried_stages: list[AuditEntry]
    budget_warnings: list[str] = field(default_factory=list)


class SynthesisProvider(Protocol):
    """Provider contract. Implementations must never raise — catch and log internally."""

    name: str
    priority: int
    timeout_s: float
    cache_ttl: Optional[int]

    async def find_routes(self, smiles: str) -> list[SynthesisRoute]: ...


# Disclaimer constants — sprachsynchron, in einer Datei zentralisiert,
# damit DE/EN nicht auseinanderlaufen können.
CLAUDE_DISCLAIMER_DE = (
    "Diese Synthese wurde von KI vorgeschlagen und ist nicht experimentell "
    "verifiziert. Vor jedem Laboreinsatz von einer Fachperson prüfen lassen."
)
CLAUDE_DISCLAIMER_EN = (
    "This synthesis is an AI suggestion and has not been experimentally "
    "verified. Have a qualified person review before any lab use."
)
