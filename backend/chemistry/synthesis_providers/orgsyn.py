"""
Stage 2 provider — Organic Syntheses (peer-reviewed procedures).

P1 stub: always returns []. P4 will load a static curated JSON index of
target_smiles → orgsyn_url + own-words summary.
"""
from __future__ import annotations

from typing import Optional

from .base import SynthesisRoute


class OrgsynProvider:
    name = "orgsyn"
    priority = 2
    timeout_s = 3.0
    cache_ttl: Optional[int] = 30 * 24 * 3600  # 30 d, will be used from P4

    async def find_routes(self, smiles: str) -> list[SynthesisRoute]:
        return []
