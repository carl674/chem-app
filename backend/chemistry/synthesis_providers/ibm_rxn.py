"""
Stage 4 provider — IBM RXN for Chemistry (ML retrosynthesis).

P1/P2 stub: always returns []. P3 will run the async submit-and-poll pattern
against https://rxn.res.ibm.com via httpx.AsyncClient. Requires env vars
IBM_RXN_API_KEY and IBM_RXN_PROJECT_ID.
"""
from __future__ import annotations

from typing import Optional

from .base import SynthesisRoute


class IbmRxnProvider:
    name = "ibm_rxn"
    priority = 4
    timeout_s = 300.0  # server-side ceiling for job pattern (P2+)
    cache_ttl: Optional[int] = 30 * 24 * 3600  # 30 d

    async def find_routes(self, smiles: str) -> list[SynthesisRoute]:
        return []
