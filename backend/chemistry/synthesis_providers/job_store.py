"""
In-memory job store for the synthesis cascade Pass 2 (lookup-extended).

Holds JobState entries keyed by uuid4 job_id. TTL is 10 min after the job
reaches a terminal state (done/failed); a sweep runs on every create_job
call. State is lost on Render Free-Tier cold start — the frontend handles
404-on-poll by showing "search interrupted, please restart."

The cascade orchestrator is driven via an `on_stage_event` callback that
pushes live AuditEntries into the JobState, so polling clients see actual
stage progress instead of a frozen "running" string.
"""
from __future__ import annotations

import asyncio
import logging
import time
import uuid
from dataclasses import asdict, dataclass, field
from datetime import datetime, timezone
from typing import Optional

from .base import AuditEntry, CascadeResult
from .cascade import find_routes as cascade_find_routes

log = logging.getLogger(__name__)

JOB_TTL_AFTER_FINISH_S = 10 * 60  # 10 minutes


@dataclass
class JobState:
    job_id: str
    smiles: str
    status: str = "running"  # running | done | failed
    current_stage: Optional[int] = None
    current_stage_name: Optional[str] = None
    audit_so_far: list[dict] = field(default_factory=list)
    result: Optional[dict] = None
    started_at: float = field(default_factory=time.time)
    finished_at: Optional[float] = None
    error: Optional[str] = None

    def to_dict(self) -> dict:
        end = self.finished_at if self.finished_at is not None else time.time()
        return {
            "job_id": self.job_id,
            "smiles": self.smiles,
            "status": self.status,
            "current_stage": self.current_stage,
            "current_stage_name": self.current_stage_name,
            "audit_so_far": self.audit_so_far,
            "result": self.result,
            "started_at": datetime.fromtimestamp(
                self.started_at, tz=timezone.utc
            ).isoformat(),
            "finished_at": (
                datetime.fromtimestamp(self.finished_at, tz=timezone.utc).isoformat()
                if self.finished_at is not None else None
            ),
            "elapsed_ms": int((end - self.started_at) * 1000),
            "error": self.error,
        }


_JOBS: dict[str, JobState] = {}


def _cleanup_expired_jobs() -> None:
    now = time.time()
    expired = [
        jid for jid, job in _JOBS.items()
        if job.finished_at is not None
        and (now - job.finished_at) > JOB_TTL_AFTER_FINISH_S
    ]
    for jid in expired:
        del _JOBS[jid]


def create_job(smiles: str) -> str:
    _cleanup_expired_jobs()
    job_id = str(uuid.uuid4())
    _JOBS[job_id] = JobState(job_id=job_id, smiles=smiles)
    return job_id


def get_job(job_id: str) -> Optional[dict]:
    job = _JOBS.get(job_id)
    if job is None:
        return None
    return job.to_dict()


async def run_extended_job(job_id: str, smiles: str) -> None:
    """Drive Pass 2 (stages 4+5) and update the JobState live."""
    job = _JOBS.get(job_id)
    if job is None:
        log.warning("run_extended_job: job %s vanished before start", job_id)
        return

    def on_event(event_type: str, entry: AuditEntry) -> None:
        if event_type == "start":
            job.current_stage = entry.stage
            job.current_stage_name = entry.name
        elif event_type == "end":
            job.audit_so_far.append(asdict(entry))

    try:
        result: CascadeResult = await cascade_find_routes(
            smiles, stages={4, 5}, on_stage_event=on_event,
        )
        job.result = asdict(result)
        # Replace audit_so_far with the canonical final list — keeps idempotency
        # if a stage emitted only a "start" and the job crashed mid-stage.
        job.audit_so_far = [asdict(e) for e in result.tried_stages]
        job.current_stage = result.source_stage if result.source_stage > 0 else None
        job.current_stage_name = None
        job.status = "done"
    except Exception as e:
        log.exception("extended job %s failed", job_id)
        job.status = "failed"
        job.error = str(e)[:200]
    finally:
        job.finished_at = time.time()
