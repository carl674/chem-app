import type { InspectableRegistry } from '../../types/pathway';
import { NEURO_INSPECTABLES_NTS_RECEPTORS } from './neuro-inspectables-nts-receptors';
import { NEURO_INSPECTABLES_TRANSPORTERS_ENZYMES_CHANNELS } from './neuro-inspectables-transporters-enzymes-channels';
import { NEURO_INSPECTABLES_DRUGS } from './neuro-inspectables-drugs';
import { NEURO_INSPECTABLES_DISEASES_ANATOMY } from './neuro-inspectables-diseases-anatomy';

/**
 * Master neuro inspectable registry — merges all 4 sub-registries.
 * Sub-files are split by category to keep individual files manageable
 * and to allow parallel authoring.
 */
export const NEURO_INSPECTABLES: InspectableRegistry = {
  ...NEURO_INSPECTABLES_NTS_RECEPTORS,
  ...NEURO_INSPECTABLES_TRANSPORTERS_ENZYMES_CHANNELS,
  ...NEURO_INSPECTABLES_DRUGS,
  ...NEURO_INSPECTABLES_DISEASES_ANATOMY,
};
