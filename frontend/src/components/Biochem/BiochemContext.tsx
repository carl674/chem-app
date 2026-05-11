import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import type { EntityRef } from '../../types/biochem';
import { entityRefEquals } from '../../types/biochem';

interface BiochemState {
  focus: EntityRef | null;
  breadcrumb: EntityRef[];
}

type Action =
  | { kind: 'set'; ref: EntityRef | null }
  | { kind: 'back' }
  | { kind: 'reset' };

function reducer(state: BiochemState, action: Action): BiochemState {
  switch (action.kind) {
    case 'set': {
      const next = action.ref;
      const cur = state.focus;
      if (cur && (!next || !entityRefEquals(cur, next))) {
        return { focus: next, breadcrumb: [...state.breadcrumb, cur] };
      }
      return { focus: next, breadcrumb: state.breadcrumb };
    }
    case 'back': {
      if (state.breadcrumb.length === 0) return state;
      const last = state.breadcrumb[state.breadcrumb.length - 1];
      return { focus: last, breadcrumb: state.breadcrumb.slice(0, -1) };
    }
    case 'reset':
      return { focus: null, breadcrumb: [] };
  }
}

interface BiochemContextValue {
  focus: EntityRef | null;
  breadcrumb: EntityRef[];
  setFocus: (ref: EntityRef | null) => void;
  goBack: () => void;
  reset: () => void;
}

const BiochemContext = createContext<BiochemContextValue | null>(null);

export function BiochemProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { focus: null, breadcrumb: [] });

  const value = useMemo<BiochemContextValue>(
    () => ({
      focus: state.focus,
      breadcrumb: state.breadcrumb,
      setFocus: (ref) => dispatch({ kind: 'set', ref }),
      goBack: () => dispatch({ kind: 'back' }),
      reset: () => dispatch({ kind: 'reset' }),
    }),
    [state.focus, state.breadcrumb]
  );

  return <BiochemContext.Provider value={value}>{children}</BiochemContext.Provider>;
}

export function useBiochem(): BiochemContextValue {
  const ctx = useContext(BiochemContext);
  if (!ctx) {
    throw new Error('useBiochem must be used inside BiochemProvider');
  }
  return ctx;
}
