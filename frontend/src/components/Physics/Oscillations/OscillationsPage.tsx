import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import SHMTab from './SHMTab';
import DampedTab from './DampedTab';
import DrivenTab from './DrivenTab';
import EnergyTab from './EnergyTab';
import CoupledTab from './CoupledTab';
import './Oscillations.css';

type Tab = 'shm' | 'damped' | 'driven' | 'energy' | 'coupled';

export default function OscillationsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('shm');

  return (
    <div className="oscillations-page">
      <h2 className="oscillations-title">
        {lang === 'de' ? 'Schwingungen & Harmonische Bewegung' : 'Oscillations & Simple Harmonic Motion'}
      </h2>
      <p className="oscillations-subtitle">
        {lang === 'de'
          ? 'Federschwinger, Pendel, gedaempfte & erzwungene Schwingungen, Energie und gekoppelte Oszillatoren'
          : 'Mass-spring systems, pendulums, damped & driven oscillations, energy exchange and coupled oscillators'}
      </p>

      <div className="oscillations-tabs">
        <button className={tab === 'shm' ? 'active' : ''} onClick={() => setTab('shm')}>
          {lang === 'de' ? 'Harmonische Schwingung' : 'Simple Harmonic Motion'}
        </button>
        <button className={tab === 'damped' ? 'active' : ''} onClick={() => setTab('damped')}>
          {lang === 'de' ? 'Gedaempfte Schwingung' : 'Damped Oscillations'}
        </button>
        <button className={tab === 'driven' ? 'active' : ''} onClick={() => setTab('driven')}>
          {lang === 'de' ? 'Erzwungen & Resonanz' : 'Forced & Resonance'}
        </button>
        <button className={tab === 'energy' ? 'active' : ''} onClick={() => setTab('energy')}>
          {lang === 'de' ? 'Energie in SHM' : 'Energy in SHM'}
        </button>
        <button className={tab === 'coupled' ? 'active' : ''} onClick={() => setTab('coupled')}>
          {lang === 'de' ? 'Gekoppelte Oszillatoren' : 'Coupled Oscillators'}
        </button>
      </div>

      {tab === 'shm' && <SHMTab />}
      {tab === 'damped' && <DampedTab />}
      {tab === 'driven' && <DrivenTab />}
      {tab === 'energy' && <EnergyTab />}
      {tab === 'coupled' && <CoupledTab />}
    </div>
  );
}
