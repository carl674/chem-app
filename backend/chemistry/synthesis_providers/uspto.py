"""
Stage 3 provider — USPTO patent reactions.

Permanent stub in v1. Lowe dataset is multi-GB raw; even the USPTO-50k subset
(~50 MB SQLite) overlaps in coverage with Stage 4 (IBM RXN was trained on
Lowe), so the engineering cost is disproportional. Kept as a Protocol-
conformant skeleton so it can be unstubbed later without architectural change.
"""
from __future__ import annotations

from typing import Optional

from .base import SynthesisRoute


class UsptoProvider:
    name = "uspto"
    priority = 3
    timeout_s = 0.5
    cache_ttl: Optional[int] = None

    async def find_routes(self, smiles: str) -> list[SynthesisRoute]:
        return []
