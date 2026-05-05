#!/usr/bin/env python3
"""Generate graphify-out/obsidian/ from graph.json.

Why this exists: `graphify --update` rebuilds graph.json + GRAPH_REPORT.md
but does NOT regenerate the Obsidian vault unless `graphify` is invoked
with the explicit --obsidian flag. This script calls graphify's own
`to_obsidian` exporter so the format always matches what graphify would
produce.

Usage:
    python3 scripts/build-obsidian.py

Run after every `graphify` or `graphify --update`.
"""
from __future__ import annotations

import json
import re
import sys
from collections import defaultdict
from pathlib import Path

from graphify.build import build_from_json
from graphify.cluster import score_all
from graphify.export import to_canvas, to_obsidian

ROOT = Path(__file__).resolve().parent.parent
GRAPH_JSON = ROOT / "graphify-out" / "graph.json"
REPORT_MD = ROOT / "graphify-out" / "GRAPH_REPORT.md"
OUT_DIR = ROOT / "graphify-out" / "obsidian"


def parse_community_labels(report: Path) -> dict[int, str]:
    """Extract community ID -> human label from GRAPH_REPORT.md."""
    text = report.read_text()
    pattern = re.compile(r'^### Community (\d+) - "([^"]+)"', re.MULTILINE)
    return {int(m.group(1)): m.group(2) for m in pattern.finditer(text)}


def main() -> int:
    if not GRAPH_JSON.exists():
        print(f"error: {GRAPH_JSON} not found - run `graphify` first", file=sys.stderr)
        return 1

    extraction = json.loads(GRAPH_JSON.read_text())
    G = build_from_json(extraction)

    # rebuild communities dict {cid: [node_id, ...]} from per-node community attr
    communities: dict[int, list[str]] = defaultdict(list)
    for node_id, data in G.nodes(data=True):
        cid = data.get("community")
        if cid is not None:
            communities[int(cid)].append(node_id)
    communities = dict(communities)

    cohesion = score_all(G, communities)
    labels = parse_community_labels(REPORT_MD) if REPORT_MD.exists() else {}

    # wipe stale .md files so renamed nodes don't leave orphans
    if OUT_DIR.exists():
        for p in OUT_DIR.iterdir():
            if p.is_file():
                p.unlink()

    n = to_obsidian(
        G,
        communities,
        str(OUT_DIR),
        community_labels=labels or None,
        cohesion=cohesion,
    )
    to_canvas(
        G,
        communities,
        str(OUT_DIR / "graph.canvas"),
        community_labels=labels or None,
    )
    print(f"obsidian vault: {n} notes in {OUT_DIR}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
