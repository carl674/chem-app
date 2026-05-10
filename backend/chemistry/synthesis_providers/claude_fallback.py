"""
Stage 5 provider — Claude fallback (AI suggestion, unverified).

P1 stub: always returns []. P2 will run a single-call tool-use disjunction
(submit_synthesis_route vs decline_synthesis) against claude-sonnet-4-6 with
prompt caching. The Confidence on the resulting SynthesisRoute is hard-coded
to "low" regardless of model output; the model's own confidence_assessment is
consumed only by the backend filter and audit log.
"""
from __future__ import annotations

from typing import Optional

from .base import SynthesisRoute


class ClaudeFallbackProvider:
    name = "claude"
    priority = 5
    timeout_s = 30.0
    cache_ttl: Optional[int] = 7 * 24 * 3600  # 7 d

    async def find_routes(self, smiles: str) -> list[SynthesisRoute]:
        return []
