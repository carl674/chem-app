import { useCallback, useReducer, useState } from 'react';
import type { HotspotAction, PathwayMap, InspectableRegistry } from '../../../types/pathway';
import { RESPIRATORY_CHAIN_INSPECTABLES } from '../../../data/pathways/respiratory-chain-inspectables';
import { NEURO_INSPECTABLES } from '../../../data/pathways/neuro-inspectables';
import PanZoomCanvas from './PanZoomCanvas';
import StageHUD from './StageHUD';
import MitoOverviewLayout from './layouts/MitoOverviewLayout';
import CristaeMembraneLayout from './layouts/CristaeMembraneLayout';
import ComplexIDetailLayout from './layouts/ComplexIDetailLayout';
import ComplexIIDetailLayout from './layouts/ComplexIIDetailLayout';
import ComplexIIIDetailLayout from './layouts/ComplexIIIDetailLayout';
import ComplexIVDetailLayout from './layouts/ComplexIVDetailLayout';
import ComplexVDetailLayout from './layouts/ComplexVDetailLayout';
import BrainOverviewLayout from './layouts/BrainOverviewLayout';
import SynapseDetailLayout from './layouts/SynapseDetailLayout';
import ActionPotentialLayout from './layouts/ActionPotentialLayout';
import DopamineDetailLayout from './layouts/DopamineDetailLayout';
import SerotoninDetailLayout from './layouts/SerotoninDetailLayout';
import NorepinephrineDetailLayout from './layouts/NorepinephrineDetailLayout';
import AcetylcholineDetailLayout from './layouts/AcetylcholineDetailLayout';
import GlutamateDetailLayout from './layouts/GlutamateDetailLayout';
import GabaDetailLayout from './layouts/GabaDetailLayout';
import GlycineDetailLayout from './layouts/GlycineDetailLayout';
import HistamineDetailLayout from './layouts/HistamineDetailLayout';
import EndocannabinoidDetailLayout from './layouts/EndocannabinoidDetailLayout';
import NMJDetailLayout from './layouts/NMJDetailLayout';
import PharmacologyOverlayLayout from './layouts/PharmacologyOverlayLayout';
import DiseaseOverlayLayout from './layouts/DiseaseOverlayLayout';
import InspectorPanel from './InspectorPanel';

interface Props {
  pathway: PathwayMap;
  onClose: () => void;
}

interface NavState {
  stageId: string;
  history: string[];
}

type NavAction =
  | { kind: 'goto'; stageId: string }
  | { kind: 'jump'; stageId: string };

function reducer(state: NavState, a: NavAction): NavState {
  switch (a.kind) {
    case 'goto': {
      if (a.stageId === state.stageId) return state;
      return { stageId: a.stageId, history: [...state.history, state.stageId] };
    }
    case 'jump': {
      const idx = state.history.indexOf(a.stageId);
      if (idx >= 0) {
        return { stageId: a.stageId, history: state.history.slice(0, idx) };
      }
      if (a.stageId === state.stageId) return state;
      return { stageId: a.stageId, history: [...state.history, state.stageId] };
    }
  }
}

const REGISTRIES: Record<string, InspectableRegistry> = {
  'respiratory-chain': RESPIRATORY_CHAIN_INSPECTABLES,
  'neuro': NEURO_INSPECTABLES,
};

export default function PathwayMapView({ pathway, onClose }: Props) {
  const [nav, dispatch] = useReducer(reducer, {
    stageId: pathway.initialStageId,
    history: [],
  });
  const [inspectedId, setInspectedId] = useState<string | null>(null);

  const stage = pathway.stages[nav.stageId];
  if (!stage) return null;

  const registry = REGISTRIES[pathway.id] ?? {};
  const inspectable = inspectedId ? registry[inspectedId] : null;

  const handleHotspot = useCallback((action: HotspotAction) => {
    if (action.type === 'goto-stage') {
      const target = pathway.stages[action.stageId];
      if (target) {
        setInspectedId(null);
        dispatch({ kind: 'goto', stageId: action.stageId });
      }
    }
  }, [pathway.stages]);

  const handleInspect = useCallback((id: string) => {
    if (registry[id]) {
      setInspectedId(id);
    }
  }, [registry]);

  function renderLayout() {
    const common = {
      hotspots: stage.hotspots,
      onHotspotAction: handleHotspot,
      onInspect: handleInspect,
    };
    switch (stage.layout) {
      case 'mito-overview':
        return <MitoOverviewLayout {...common} />;
      case 'cristae-membrane':
        return <CristaeMembraneLayout {...common} />;
      case 'complex-detail': {
        const which = (stage.layoutProps?.complex as string) || '';
        switch (which) {
          case 'i':
            return <ComplexIDetailLayout {...common} />;
          case 'ii':
            return <ComplexIIDetailLayout {...common} />;
          case 'iii':
            return <ComplexIIIDetailLayout {...common} />;
          case 'iv':
            return <ComplexIVDetailLayout {...common} />;
          case 'v':
            return <ComplexVDetailLayout {...common} />;
        }
        return (
          <svg viewBox="0 0 400 200" className="bio-pw-svg">
            <text x="200" y="100" textAnchor="middle" className="bio-pw-stage-todo">
              Unknown complex-detail variant.
            </text>
          </svg>
        );
      }
      case 'brain-overview':
        return <BrainOverviewLayout {...common} />;
      case 'synapse-detail':
        return <SynapseDetailLayout {...common} />;
      case 'action-potential':
        return <ActionPotentialLayout {...common} />;
      case 'neurotransmitter-detail': {
        const which = (stage.layoutProps?.transmitter as string) || '';
        switch (which) {
          case 'dopamine':
            return <DopamineDetailLayout {...common} />;
          case 'serotonin':
            return <SerotoninDetailLayout {...common} />;
          case 'norepinephrine':
            return <NorepinephrineDetailLayout {...common} />;
          case 'acetylcholine':
            return <AcetylcholineDetailLayout {...common} />;
          case 'glutamate':
            return <GlutamateDetailLayout {...common} />;
          case 'gaba':
            return <GabaDetailLayout {...common} />;
          case 'glycine':
            return <GlycineDetailLayout {...common} />;
          case 'histamine':
            return <HistamineDetailLayout {...common} />;
          case 'endocannabinoid':
            return <EndocannabinoidDetailLayout {...common} />;
        }
        return (
          <svg viewBox="0 0 400 200" className="bio-pw-svg">
            <text x="200" y="100" textAnchor="middle" className="bio-pw-stage-todo">
              Unknown neurotransmitter variant.
            </text>
          </svg>
        );
      }
      case 'nmj-detail':
        return <NMJDetailLayout {...common} />;
      case 'pharmacology-overlay':
        return <PharmacologyOverlayLayout {...common} />;
      case 'disease-overlay':
        return <DiseaseOverlayLayout {...common} />;
      default:
        return (
          <svg viewBox="0 0 400 200" className="bio-pw-svg">
            <text x="200" y="100" textAnchor="middle" className="bio-pw-stage-todo">
              Layout «{stage.layout}» — folgt in einer spaeteren Phase.
            </text>
          </svg>
        );
    }
  }

  function gotoStage(stageId: string) {
    if (pathway.stages[stageId]) {
      setInspectedId(null);
      dispatch({ kind: 'goto', stageId });
    }
  }

  return (
    <div className="bio-pw-mapview">
      <StageHUD
        pathway={pathway}
        stage={stage}
        history={nav.history}
        onJumpTo={(sid) => {
          setInspectedId(null);
          dispatch({ kind: 'jump', stageId: sid });
        }}
        onClose={onClose}
      />
      <PanZoomCanvas resetKey={stage.id}>{renderLayout()}</PanZoomCanvas>
      {inspectable && (
        <InspectorPanel
          inspectable={inspectable}
          onClose={() => setInspectedId(null)}
          onGotoStage={gotoStage}
        />
      )}
    </div>
  );
}
