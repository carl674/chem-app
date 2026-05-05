export interface Particle {
  name: string;
  name_de: string;
  symbol: string;
  mass: string;
  charge: string;
  spin: string;
  type: 'quark' | 'lepton' | 'boson';
  generation?: number;
  force?: string;
  color: string;
}

export const PARTICLES: Particle[] = [
  // Quarks
  { name: 'Up', name_de: 'Up', symbol: 'u', mass: '2.2 MeV/c\u00B2', charge: '+2/3', spin: '1/2', type: 'quark', generation: 1, color: '#ff4444' },
  { name: 'Down', name_de: 'Down', symbol: 'd', mass: '4.7 MeV/c\u00B2', charge: '-1/3', spin: '1/2', type: 'quark', generation: 1, color: '#ff6666' },
  { name: 'Charm', name_de: 'Charm', symbol: 'c', mass: '1.28 GeV/c\u00B2', charge: '+2/3', spin: '1/2', type: 'quark', generation: 2, color: '#ff8844' },
  { name: 'Strange', name_de: 'Strange', symbol: 's', mass: '96 MeV/c\u00B2', charge: '-1/3', spin: '1/2', type: 'quark', generation: 2, color: '#ffaa66' },
  { name: 'Top', name_de: 'Top', symbol: 't', mass: '173 GeV/c\u00B2', charge: '+2/3', spin: '1/2', type: 'quark', generation: 3, color: '#ffcc44' },
  { name: 'Bottom', name_de: 'Bottom', symbol: 'b', mass: '4.18 GeV/c\u00B2', charge: '-1/3', spin: '1/2', type: 'quark', generation: 3, color: '#ffee66' },
  // Leptons
  { name: 'Electron', name_de: 'Elektron', symbol: 'e\u207B', mass: '0.511 MeV/c\u00B2', charge: '-1', spin: '1/2', type: 'lepton', generation: 1, color: '#4488ff' },
  { name: 'Electron Neutrino', name_de: 'Elektron-Neutrino', symbol: '\u03BD\u2091', mass: '< 2 eV/c\u00B2', charge: '0', spin: '1/2', type: 'lepton', generation: 1, color: '#6688dd' },
  { name: 'Muon', name_de: 'Myon', symbol: '\u03BC\u207B', mass: '105.7 MeV/c\u00B2', charge: '-1', spin: '1/2', type: 'lepton', generation: 2, color: '#44aaff' },
  { name: 'Muon Neutrino', name_de: 'Myon-Neutrino', symbol: '\u03BD\u03BC', mass: '< 0.17 MeV/c\u00B2', charge: '0', spin: '1/2', type: 'lepton', generation: 2, color: '#66aadd' },
  { name: 'Tau', name_de: 'Tau', symbol: '\u03C4\u207B', mass: '1.777 GeV/c\u00B2', charge: '-1', spin: '1/2', type: 'lepton', generation: 3, color: '#44ccff' },
  { name: 'Tau Neutrino', name_de: 'Tau-Neutrino', symbol: '\u03BD\u03C4', mass: '< 18.2 MeV/c\u00B2', charge: '0', spin: '1/2', type: 'lepton', generation: 3, color: '#66ccdd' },
  // Gauge Bosons
  { name: 'Photon', name_de: 'Photon', symbol: '\u03B3', mass: '0', charge: '0', spin: '1', type: 'boson', force: 'Electromagnetic', color: '#ffff44' },
  { name: 'W Boson', name_de: 'W-Boson', symbol: 'W\u00B1', mass: '80.4 GeV/c\u00B2', charge: '\u00B11', spin: '1', type: 'boson', force: 'Weak', color: '#44ff88' },
  { name: 'Z Boson', name_de: 'Z-Boson', symbol: 'Z\u2070', mass: '91.2 GeV/c\u00B2', charge: '0', spin: '1', type: 'boson', force: 'Weak', color: '#44ffaa' },
  { name: 'Gluon', name_de: 'Gluon', symbol: 'g', mass: '0', charge: '0', spin: '1', type: 'boson', force: 'Strong', color: '#ff44ff' },
  { name: 'Higgs Boson', name_de: 'Higgs-Boson', symbol: 'H\u2070', mass: '125.1 GeV/c\u00B2', charge: '0', spin: '0', type: 'boson', force: 'Mass', color: '#ffffff' },
];
