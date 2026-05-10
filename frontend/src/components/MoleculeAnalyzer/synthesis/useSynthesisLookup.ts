import { useEffect, useRef, useState } from 'react';
import { lookupSynthesis, type SynthesisCascadeResult } from '../../../api/client';

export type AsyncSlot<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export interface SynthesisLookupState {
  cheap: AsyncSlot<SynthesisCascadeResult>;
  retry: () => void;
}

export function useSynthesisLookup(smiles: string): SynthesisLookupState {
  const [cheap, setCheap] = useState<AsyncSlot<SynthesisCascadeResult>>({ status: 'idle' });
  const [tick, setTick] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!smiles) {
      setCheap({ status: 'idle' });
      return;
    }
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setCheap({ status: 'loading' });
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

  return {
    cheap,
    retry: () => setTick(t => t + 1),
  };
}
