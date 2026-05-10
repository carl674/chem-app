"""
Provider cache layer — in-process TTL (L1) plus optional JSON-on-disk (L2),
and a daily-budget guard for paid providers.

L2 is written only by providers with cache_ttl set; for L1-only providers
(curated, stubs) we skip disk writes. Bump CACHE_GENERATION when the on-disk
shape changes — older files become unreadable and are discarded.

The cache is NOT used in P1 (only the curated provider runs, and it does a
direct dict lookup faster than any cache). It is built now so P2+ providers
can plug in without further infrastructure work.
"""
from __future__ import annotations

import json
import logging
import os
import threading
import time
from dataclasses import dataclass
from datetime import date
from typing import Any, Optional

log = logging.getLogger(__name__)

CACHE_GENERATION = 1
CACHE_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "data", "synthesis_cache"
)

# Sentinel cache statuses
HIT = "hit"
NEG_HIT_SHORT = "neg_short"
NEG_HIT_LONG = "neg_long"
MISS = "miss"


@dataclass
class _CacheEntry:
    value: Any  # list[SynthesisRoute] for positives, None for negatives
    kind: str  # HIT | NEG_HIT_SHORT | NEG_HIT_LONG
    expires_at: float  # epoch seconds


class ProviderCache:
    """Per-provider TTL cache. L1 in-memory, optional L2 JSON-on-disk."""

    def __init__(self, provider_name: str, max_entries: int = 2000, l2_enabled: bool = False):
        self.provider_name = provider_name
        self.max_entries = max_entries
        self.l2_enabled = l2_enabled
        self._l1: dict[str, _CacheEntry] = {}
        self._lock = threading.Lock()
        if l2_enabled:
            self._load_l2()

    def _l2_path(self) -> str:
        return os.path.join(CACHE_DIR, f"{self.provider_name}.json")

    def _load_l2(self) -> None:
        path = self._l2_path()
        if not os.path.isfile(path):
            return
        try:
            with open(path, "r", encoding="utf-8") as f:
                payload = json.load(f)
            if payload.get("generation") != CACHE_GENERATION:
                log.info("Discarding L2 cache for %s: generation mismatch", self.provider_name)
                os.remove(path)
                return
            now = time.time()
            for key, raw in payload.get("entries", {}).items():
                if raw["expires_at"] > now and raw["kind"] == HIT:
                    self._l1[key] = _CacheEntry(
                        value=raw["value"], kind=raw["kind"], expires_at=raw["expires_at"]
                    )
        except (json.JSONDecodeError, KeyError, OSError) as e:
            log.warning("Could not load L2 cache for %s: %s", self.provider_name, e)

    def _flush_l2(self) -> None:
        if not self.l2_enabled:
            return
        os.makedirs(CACHE_DIR, exist_ok=True)
        # Only persist positive hits — negative cache is L1-only by design.
        entries = {
            k: {"value": e.value, "kind": e.kind, "expires_at": e.expires_at}
            for k, e in self._l1.items()
            if e.kind == HIT
        }
        path = self._l2_path()
        tmp = path + ".tmp"
        try:
            with open(tmp, "w", encoding="utf-8") as f:
                json.dump({"generation": CACHE_GENERATION, "entries": entries}, f)
            os.replace(tmp, path)
        except OSError as e:
            log.warning("Could not flush L2 cache for %s: %s", self.provider_name, e)

    def get(self, key: str) -> tuple[str, Any]:
        with self._lock:
            entry = self._l1.get(key)
            if entry is None:
                return (MISS, None)
            if entry.expires_at <= time.time():
                del self._l1[key]
                return (MISS, None)
            return (entry.kind, entry.value)

    def _set(self, key: str, value: Any, kind: str, ttl_s: int) -> None:
        with self._lock:
            if len(self._l1) >= self.max_entries:
                # Drop oldest by expires_at.
                oldest = min(self._l1.items(), key=lambda kv: kv[1].expires_at)[0]
                del self._l1[oldest]
            self._l1[key] = _CacheEntry(
                value=value, kind=kind, expires_at=time.time() + ttl_s
            )
        if kind == HIT:
            self._flush_l2()

    def set_positive(self, key: str, routes: Any, ttl_s: int) -> None:
        self._set(key, routes, HIT, ttl_s)

    def set_short_negative(self, key: str, ttl_s: int = 300) -> None:
        self._set(key, None, NEG_HIT_SHORT, ttl_s)

    def set_long_negative(self, key: str, ttl_s: int) -> None:
        self._set(key, None, NEG_HIT_LONG, ttl_s)


class BudgetGuard:
    """Daily call counter with automatic midnight-UTC reset.

    Used to prevent paid-provider cost drift (Claude) and to honour soft
    rate-limits (IBM RXN). Env vars:
      SYNTHESIS_CLAUDE_DAILY_LIMIT   (default 50)
      SYNTHESIS_IBM_RXN_DAILY_LIMIT  (default 200)
    """

    def __init__(self) -> None:
        self._counts: dict[str, int] = {}
        self._day: date = date.today()
        self._lock = threading.Lock()
        self._limits = {
            "claude": int(os.environ.get("SYNTHESIS_CLAUDE_DAILY_LIMIT", "50")),
            "ibm_rxn": int(os.environ.get("SYNTHESIS_IBM_RXN_DAILY_LIMIT", "200")),
        }

    def _maybe_reset(self) -> None:
        today = date.today()
        if today != self._day:
            self._counts.clear()
            self._day = today

    def is_exhausted(self, provider_name: str) -> bool:
        limit = self._limits.get(provider_name)
        if limit is None:
            return False  # unlimited providers
        with self._lock:
            self._maybe_reset()
            return self._counts.get(provider_name, 0) >= limit

    def charge(self, provider_name: str) -> None:
        if provider_name not in self._limits:
            return
        with self._lock:
            self._maybe_reset()
            self._counts[provider_name] = self._counts.get(provider_name, 0) + 1


# Module-global singletons. Per-process state — survives requests, lost on restart.
_caches: dict[str, ProviderCache] = {}
_budget_guard: Optional[BudgetGuard] = None


def get_cache(provider_name: str, l2_enabled: bool = False) -> ProviderCache:
    if provider_name not in _caches:
        _caches[provider_name] = ProviderCache(provider_name, l2_enabled=l2_enabled)
    return _caches[provider_name]


def get_budget_guard() -> BudgetGuard:
    global _budget_guard
    if _budget_guard is None:
        _budget_guard = BudgetGuard()
    return _budget_guard
