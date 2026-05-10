"""
Stage 1 provider — wraps the curated RETROSYNTHESIS_ROUTES from chemistry.synthesis.

The wrapper never mutates the source data. It builds a canonical-SMILES index
lazily on first call (sub-millisecond for ~dozens of routes) so cold startup
pays nothing if the synthesis tab is never opened.
"""
from __future__ import annotations

import logging
from typing import Optional

from rdkit import Chem

from chemistry import synthesis as _curated_db
from .base import SynthesisProvider, SynthesisRoute, SynthesisStep

log = logging.getLogger(__name__)

_index_by_smiles: Optional[dict[str, dict]] = None


def _canon(smiles: str) -> Optional[str]:
    try:
        canon = Chem.CanonSmiles(smiles)
        return canon or None
    except Exception:
        return None


def _build_index() -> None:
    global _index_by_smiles
    idx: dict[str, dict] = {}
    for raw in _curated_db.RETROSYNTHESIS_ROUTES:
        canon = _canon(raw.get("target_smiles", ""))
        if canon is None:
            log.warning(
                "synthesis_providers.curated: malformed target_smiles in route id=%s — skipping",
                raw.get("id", "<unknown>"),
            )
            continue
        # Duplicate target_smiles: last one wins (current data has none).
        idx[canon] = raw
    _index_by_smiles = idx


def _to_route(raw: dict) -> SynthesisRoute:
    steps = [
        SynthesisStep(
            step=s["step"],
            forward_en=s["forward_en"],
            forward_de=s["forward_de"],
            retro_en=s["retro_en"],
            retro_de=s["retro_de"],
            reactants=list(s["reactants"]),
            product=s["product"],
            reagents=s["reagents"],
            reaction_type=s["reaction_type"],
            reactant_smiles=list(s["reactant_smiles"]),
            product_smiles=s["product_smiles"],
        )
        for s in raw["steps"]
    ]
    return SynthesisRoute(
        id=raw["id"],
        target_smiles=raw["target_smiles"],
        target_en=raw["target_en"],
        target_de=raw["target_de"],
        difficulty=raw.get("difficulty", "unknown"),
        steps=steps,
        source="curated",
        source_badge_en="Verified · Textbook",
        source_badge_de="Verifiziert · Lehrbuch",
        confidence="verified",
        disclaimer_en=None,
        disclaimer_de=None,
        external_url=None,
    )


class CuratedProvider:
    name = "curated"
    priority = 1
    timeout_s = 0.1
    cache_ttl: Optional[int] = None  # direct dict lookup is faster than any cache

    async def find_routes(self, smiles: str) -> list[SynthesisRoute]:
        if _index_by_smiles is None:
            _build_index()
        assert _index_by_smiles is not None  # for type checkers
        canon = _canon(smiles)
        if canon is None:
            return []
        raw = _index_by_smiles.get(canon)
        if raw is None:
            return []
        return [_to_route(raw)]


def _invalidate_index_for_tests() -> None:
    """Reset the lazy index. Test-only helper."""
    global _index_by_smiles
    _index_by_smiles = None
