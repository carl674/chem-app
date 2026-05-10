import { useEffect, useRef, useState } from 'react';
import {
  lookupSynthesis,
  startSynthesisExtended,
  pollSynthesisJob,
  type SynthesisCascadeResult,
  type SynthesisJobStatus,
} from '../../../api/client';

export type AsyncSlot<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'polling'; job: SynthesisJobStatus }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export interface SynthesisLookupState {
  cheap: AsyncSlot<SynthesisCascadeResult>;
  extended: AsyncSlot<SynthesisCascadeResult>;
  retry: () => void;
  triggerExtended: () => void;
}

const POLL_INTERVAL_MS = 1500;

export function useSynthesisLookup(smiles: string): SynthesisLookupState {
  const [cheap, setCheap] = useState<AsyncSlot<SynthesisCascadeResult>>({ status: 'idle' });
  const [extended, setExtended] = useState<AsyncSlot<SynthesisCascadeResult>>({ status: 'idle' });
  const [tick, setTick] = useState(0);
  const cheapAbortRef = useRef<AbortController | null>(null);
  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollAbortRef = useRef<AbortController | null>(null);
  const activeSmilesRef = useRef(smiles);
  activeSmilesRef.current = smiles;

  // Pass 1 — automatic on SMILES change
  useEffect(() => {
    if (!smiles) {
      setCheap({ status: 'idle' });
      setExtended({ status: 'idle' });
      return;
    }
    cheapAbortRef.current?.abort();
    const ctrl = new AbortController();
    cheapAbortRef.current = ctrl;
    setCheap({ status: 'loading' });
    setExtended({ status: 'idle' });
    lookupSynthesis(smiles)
      .then(data => {
        if (!ctrl.signal.aborted) setCheap({ status: 'success', data });
      })
      .catch(err => {
        if (ctrl.signal.aborted) return;
        const message = err?.response?.data?.detail || err?.message || 'Lookup failed';
        setCheap({ status: 'error', message });
      });
    return () => ctrl.abort();
  }, [smiles, tick]);

  // Stop polling + cleanup on unmount / SMILES change
  useEffect(() => {
    return () => {
      if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
      pollAbortRef.current?.abort();
    };
  }, [smiles]);

  function stopPolling() {
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    pollAbortRef.current?.abort();
    pollAbortRef.current = null;
  }

  function schedulePoll(jobId: string, intendedSmiles: string) {
    pollTimerRef.current = setTimeout(async () => {
      if (activeSmilesRef.current !== intendedSmiles) {
        stopPolling();
        return;
      }
      try {
        const job = await pollSynthesisJob(jobId);
        if (activeSmilesRef.current !== intendedSmiles) {
          stopPolling();
          return;
        }
        if (job.status === 'running') {
          setExtended({ status: 'polling', job });
          schedulePoll(jobId, intendedSmiles);
          return;
        }
        if (job.status === 'done') {
          stopPolling();
          if (job.result) {
            setExtended({ status: 'success', data: job.result });
          } else {
            setExtended({ status: 'error', message: 'job completed without result' });
          }
          return;
        }
        stopPolling();
        setExtended({ status: 'error', message: job.error || 'job failed' });
      } catch (err: any) {
        stopPolling();
        const message = err?.response?.data?.detail || err?.message || 'polling failed';
        setExtended({ status: 'error', message });
      }
    }, POLL_INTERVAL_MS);
  }

  async function triggerExtended() {
    if (!smiles) return;
    if (extended.status === 'loading' || extended.status === 'polling') return;
    stopPolling();
    const intendedSmiles = smiles;
    setExtended({ status: 'loading' });
    try {
      const start = await startSynthesisExtended(smiles);
      if (activeSmilesRef.current !== intendedSmiles) {
        stopPolling();
        return;
      }
      schedulePoll(start.job_id, intendedSmiles);
    } catch (err: any) {
      const message = err?.response?.data?.detail || err?.message || 'failed to start extended search';
      setExtended({ status: 'error', message });
    }
  }

  return {
    cheap,
    extended,
    retry: () => setTick(t => t + 1),
    triggerExtended,
  };
}
