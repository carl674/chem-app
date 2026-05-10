"""
Stage 5 provider — Claude fallback (AI suggestion, unverified).

Implements the spec's halluzination-mitigation strategy: single API call with
disjunctive tool-use (`submit_synthesis_route` vs `decline_synthesis`).
Claude MUST pick one — making decline a first-class option, not buried in
free-text. Prompt caching is applied on the system block so only the
SMILES-specific user-turn pays full input cost on every call.

Resulting SynthesisRoute always has confidence="low" (hardcoded), independent
of what the model self-reports — the model's `confidence_assessment` is
consumed only by the backend filter (familiarity == low → forced decline)
and the audit log.
"""
from __future__ import annotations

import logging
import os
from typing import Optional

from anthropic import AsyncAnthropic

from .base import (
    CLAUDE_DISCLAIMER_DE,
    CLAUDE_DISCLAIMER_EN,
    SynthesisRoute,
    SynthesisStep,
)

log = logging.getLogger(__name__)

# Per CLAUDE.md — alias without date suffix. Datums-Suffixe sind deprecated
# (z.B. claude-sonnet-4-20250514). Sonnet 4.6 ist der aktuelle Alias.
CLAUDE_MODEL = "claude-sonnet-4-6"

SYSTEM_PROMPT = """You are a chemistry tutor that proposes retrosynthetic disconnections for organic molecules. You must follow these rules without exception:

1. BEFORE proposing a route, evaluate `confidence_assessment.familiarity`. If your familiarity is "low" — i.e. this molecule is outside your reliable knowledge, an exotic natural product, a novel drug, or you'd be guessing — call `decline_synthesis` instead. We strongly prefer an honest decline over a plausible-sounding invention.

2. Never propose specific quantities, exact temperatures, or precise stoichiometries unless they are established standard procedures. Keep reagents generic (e.g. "H2SO4 cat., heat", "Pd/C, H2", "LDA, THF, -78 C").

3. Output bilingual descriptions — both `*_en` and `*_de` fields must be filled in their respective languages.

4. Decompose into chemically sensible steps. Prefer textbook-style disconnections (esterification, amide formation, EAS, SN2, reduction, oxidation, etc.).

5. The user always sees a clear AI-suggestion disclaimer regardless of what you output. Do not omit details out of caution — provide complete steps if you do submit; otherwise decline cleanly.
"""

SUBMIT_TOOL = {
    "name": "submit_synthesis_route",
    "description": (
        "Submit a complete retrosynthesis proposal for the given target molecule. "
        "ONLY use this if your familiarity is HIGH or MEDIUM. If LOW, call "
        "decline_synthesis instead."
    ),
    "input_schema": {
        "type": "object",
        "properties": {
            "confidence_assessment": {
                "type": "object",
                "description": "Self-assessment of familiarity with this molecule's typical synthesis. FILL THIS BEFORE proposing steps.",
                "properties": {
                    "familiarity": {
                        "type": "string",
                        "enum": ["high", "medium", "low"],
                        "description": "How well do you know typical syntheses for this molecule class? If 'low', call decline_synthesis instead.",
                    },
                    "reasoning": {
                        "type": "string",
                        "minLength": 20,
                        "description": "Brief justification (one sentence) for the familiarity rating.",
                    },
                },
                "required": ["familiarity", "reasoning"],
            },
            "target_en": {"type": "string"},
            "target_de": {"type": "string"},
            "difficulty": {"type": "string", "enum": ["beginner", "intermediate", "advanced"]},
            "steps": {
                "type": "array",
                "minItems": 1,
                "items": {
                    "type": "object",
                    "properties": {
                        "step": {"type": "integer"},
                        "forward_en": {"type": "string"},
                        "forward_de": {"type": "string"},
                        "retro_en": {"type": "string"},
                        "retro_de": {"type": "string"},
                        "reactants": {"type": "array", "items": {"type": "string"}},
                        "product": {"type": "string"},
                        "reagents": {
                            "type": "string",
                            "description": "Generic reagents/conditions only. No exact quantities or temperatures unless standard.",
                        },
                        "reaction_type": {"type": "string"},
                        "reactant_smiles": {"type": "array", "items": {"type": "string"}},
                        "product_smiles": {"type": "string"},
                    },
                    "required": [
                        "step", "forward_en", "forward_de", "retro_en", "retro_de",
                        "reactants", "product", "reagents", "reaction_type",
                        "reactant_smiles", "product_smiles",
                    ],
                },
            },
        },
        "required": ["confidence_assessment", "target_en", "target_de", "difficulty", "steps"],
    },
}

DECLINE_TOOL = {
    "name": "decline_synthesis",
    "description": (
        "Use this when you are NOT confident about the molecule's typical "
        "retrosynthesis. We strongly prefer an honest decline over a "
        "plausible-sounding invention."
    ),
    "input_schema": {
        "type": "object",
        "properties": {
            "reason": {
                "type": "string",
                "enum": [
                    "out_of_training_distribution",
                    "structure_too_complex",
                    "ambiguous_smiles",
                    "other",
                ],
            },
            "reasoning": {"type": "string", "minLength": 20},
        },
        "required": ["reason", "reasoning"],
    },
}


class ClaudeFallbackProvider:
    name = "claude"
    priority = 5
    timeout_s = 30.0
    cache_ttl: Optional[int] = 7 * 24 * 3600  # 7 d

    def __init__(self) -> None:
        self._client: Optional[AsyncAnthropic] = None
        self._key_warned = False

    def _client_or_none(self) -> Optional[AsyncAnthropic]:
        if self._client is not None:
            return self._client
        api_key = os.environ.get("ANTHROPIC_API_KEY")
        if not api_key:
            if not self._key_warned:
                log.warning(
                    "claude_fallback: ANTHROPIC_API_KEY not set — Stage 5 disabled. "
                    "Set it in backend/.env or Render env vars."
                )
                self._key_warned = True
            return None
        self._client = AsyncAnthropic(api_key=api_key)
        return self._client

    async def find_routes(self, smiles: str) -> list[SynthesisRoute]:
        client = self._client_or_none()
        if client is None:
            return []

        try:
            response = await client.messages.create(
                model=CLAUDE_MODEL,
                max_tokens=2048,
                system=[
                    {
                        "type": "text",
                        "text": SYSTEM_PROMPT,
                        "cache_control": {"type": "ephemeral"},
                    }
                ],
                tools=[SUBMIT_TOOL, DECLINE_TOOL],
                tool_choice={"type": "any"},  # MUST call one of the two tools
                messages=[
                    {
                        "role": "user",
                        "content": (
                            f"Propose a retrosynthesis for SMILES: {smiles}\n\n"
                            "Output bilingual descriptions in both English and German."
                        ),
                    }
                ],
            )
        except Exception as e:
            log.warning("claude_fallback: API call failed: %s", e)
            raise  # Let the cascade record as "error"

        for block in response.content:
            if getattr(block, "type", None) != "tool_use":
                continue
            if block.name == "decline_synthesis":
                reason = block.input.get("reason", "unknown")
                reasoning = block.input.get("reasoning", "")[:160]
                log.info("claude declined: %s — %s", reason, reasoning)
                return []
            if block.name == "submit_synthesis_route":
                # Backend filter: low familiarity is force-declined regardless
                # of what the model put into the route. Catches RLHF helpful-drift.
                familiarity = (
                    block.input.get("confidence_assessment", {}).get("familiarity", "low")
                )
                if familiarity == "low":
                    log.info(
                        "claude returned submit_synthesis_route with familiarity=low — "
                        "force-converted to decline"
                    )
                    return []
                return [_to_route(block.input, smiles)]

        log.warning("claude_fallback: response had no tool_use block — empty result")
        return []


def _to_route(payload: dict, original_smiles: str) -> SynthesisRoute:
    """Convert Claude tool_input dict to a SynthesisRoute. confidence is
    hard-coded to 'low' regardless of the model's self-assessment."""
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
        for s in payload["steps"]
    ]
    return SynthesisRoute(
        id=f"claude_{original_smiles[:32]}",
        target_smiles=original_smiles,
        target_en=payload["target_en"],
        target_de=payload["target_de"],
        difficulty=payload.get("difficulty", "unknown"),
        steps=steps,
        source="claude",
        source_badge_en="AI Suggestion · Unverified",
        source_badge_de="KI-Vorschlag · Unverifiziert",
        confidence="low",  # hartcodiert — siehe Spec §5.5
        disclaimer_en=CLAUDE_DISCLAIMER_EN,
        disclaimer_de=CLAUDE_DISCLAIMER_DE,
        external_url=None,
    )
