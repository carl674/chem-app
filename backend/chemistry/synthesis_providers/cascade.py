"""
Cascade orchestrator — runs providers strictly in priority order, first hit wins.

Each provider runs under its own timeout (asyncio.wait_for). Exceptions are
caught and recorded in the audit trail; the cascade always returns a well-
formed CascadeResult, never raises.

The cache layer is wired in for P2+ providers but the curated provider does a
direct dict lookup faster than any cache, so its cache_ttl is None and the
cache is bypassed for stage 1.
"""
from __future__ import annotations

import asyncio
import logging
import time
from typing import Optional

from rdkit import Chem
from rdkit.Chem import SaltRemover

from .base import AuditEntry, CascadeResult, SynthesisProvider, SynthesisRoute
from .cache import HIT, NEG_HIT_LONG, get_budget_guard, get_cache
from .curated import CuratedProvider
from .orgsyn import OrgsynProvider
from .uspto import UsptoProvider
from .ibm_rxn import IbmRxnProvider
from .claude_fallback import ClaudeFallbackProvider

log = logging.getLogger(__name__)

# Registry — ordered by priority. Adding a provider here registers it.
_PROVIDERS: list[SynthesisProvider] = [
    CuratedProvider(),
    OrgsynProvider(),
    UsptoProvider(),
    IbmRxnProvider(),
    ClaudeFallbackProvider(),
]

_salt_remover = SaltRemover.SaltRemover()


def _canonicalize(smiles: str) -> Optional[str]:
    """Strip salts and return canonical SMILES, or None if invalid."""
    try:
        mol = Chem.MolFromSmiles(smiles)
        if mol is None:
            return None
        stripped = _salt_remover.StripMol(mol)
        if stripped is None or stripped.GetNumAtoms() == 0:
            stripped = mol
        return Chem.MolToSmiles(stripped, isomericSmiles=True, canonical=True)
    except Exception:
        return None


async def _run_provider(
    provider: SynthesisProvider, canonical: str
) -> tuple[list[SynthesisRoute], AuditEntry]:
    start = time.monotonic()
    try:
        routes = await asyncio.wait_for(
            provider.find_routes(canonical), timeout=provider.timeout_s
        )
    except asyncio.TimeoutError:
        ms = int((time.monotonic() - start) * 1000)
        return [], AuditEntry(
            stage=provider.priority, name=provider.name, status="timeout", ms=ms
        )
    except Exception as e:
        ms = int((time.monotonic() - start) * 1000)
        log.warning("Provider %s raised: %s", provider.name, e)
        return [], AuditEntry(
            stage=provider.priority, name=provider.name, status="error", ms=ms,
            error=str(e)[:200],
        )
    ms = int((time.monotonic() - start) * 1000)
    status = "hit" if routes else "miss"
    return routes, AuditEntry(
        stage=provider.priority, name=provider.name, status=status, ms=ms
    )


async def find_routes(smiles: str) -> CascadeResult:
    """Run the cascade for one SMILES. Always returns a CascadeResult."""
    canonical = _canonicalize(smiles)
    if canonical is None:
        return CascadeResult(
            routes=[],
            source_stage=0,
            tried_stages=[AuditEntry(
                stage=0, name="canonicalize", status="error", ms=0,
                error="invalid SMILES",
            )],
            budget_warnings=[],
        )

    audit: list[AuditEntry] = []
    budget_warnings: list[str] = []
    budget_guard = get_budget_guard()

    for provider in sorted(_PROVIDERS, key=lambda p: p.priority):
        # Budget gate (paid providers only).
        if budget_guard.is_exhausted(provider.name):
            audit.append(AuditEntry(
                stage=provider.priority, name=provider.name,
                status="budget_exhausted", ms=0, reason="daily_limit_reached",
            ))
            budget_warnings.append(f"{provider.name}_daily_exhausted")
            continue

        # Cache gate (only for providers that opt in via cache_ttl).
        cache = None
        if provider.cache_ttl is not None:
            cache = get_cache(provider.name, l2_enabled=provider.name in {"claude", "ibm_rxn"})
            kind, value = cache.get(canonical)
            if kind == HIT:
                audit.append(AuditEntry(
                    stage=provider.priority, name=provider.name, status="hit", ms=0,
                    reason="cache",
                ))
                return CascadeResult(
                    routes=value, source_stage=provider.priority,
                    tried_stages=audit, budget_warnings=budget_warnings,
                )
            if kind == NEG_HIT_LONG:
                audit.append(AuditEntry(
                    stage=provider.priority, name=provider.name, status="miss", ms=0,
                    reason="cache",
                ))
                continue

        routes, entry = await _run_provider(provider, canonical)
        audit.append(entry)

        if routes:
            if cache is not None and provider.cache_ttl is not None:
                cache.set_positive(canonical, routes, provider.cache_ttl)
            budget_guard.charge(provider.name)
            return CascadeResult(
                routes=routes, source_stage=provider.priority,
                tried_stages=audit, budget_warnings=budget_warnings,
            )

        if entry.status == "miss" and cache is not None and provider.cache_ttl is not None:
            # Long negative cache: 24h for IBM RXN, 1h for Claude, default 24h.
            neg_ttl = 3600 if provider.name == "claude" else 24 * 3600
            cache.set_long_negative(canonical, neg_ttl)
        elif entry.status in {"error", "timeout"} and cache is not None:
            cache.set_short_negative(canonical, 300)

    return CascadeResult(
        routes=[], source_stage=0, tried_stages=audit, budget_warnings=budget_warnings,
    )
