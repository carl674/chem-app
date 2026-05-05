import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import LawsTab from './LawsTab';
import PVDiagramTab from './PVDiagramTab';
import HeatEnginesTab from './HeatEnginesTab';
import HeatCapacityTab from './HeatCapacityTab';
import IdealGasTab from './IdealGasTab';
import EntropyTab from './EntropyTab';
import './PhysicsThermodynamics.css';

type Tab = 'laws' | 'pvDiagram' | 'heatEngines' | 'heatCapacity' | 'idealGas' | 'entropy';

export default function PhysicsThermodynamicsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('laws');

  return (
    <div className="phys-thermo-page">
      <h2 className="phys-thermo-title">
        {lang === 'de' ? 'Thermodynamik' : 'Thermodynamics'}
      </h2>
      <p className="phys-thermo-subtitle">
        {lang === 'de'
          ? 'Hauptsaetze, PV-Diagramme, Waermekraftmaschinen, Waermekapazitaet, ideales Gas & Entropie'
          : 'Laws of thermodynamics, PV diagrams, heat engines, heat capacity, ideal gas & entropy'}
      </p>

      <div className="phys-thermo-tabs">
        <button className={tab === 'laws' ? 'active' : ''} onClick={() => setTab('laws')}>
          {lang === 'de' ? 'Hauptsaetze' : 'Laws'}
        </button>
        <button className={tab === 'pvDiagram' ? 'active' : ''} onClick={() => setTab('pvDiagram')}>
          {lang === 'de' ? 'PV-Diagramme' : 'PV Diagrams'}
        </button>
        <button className={tab === 'heatEngines' ? 'active' : ''} onClick={() => setTab('heatEngines')}>
          {lang === 'de' ? 'Waermekraftmaschinen' : 'Heat Engines'}
        </button>
        <button className={tab === 'heatCapacity' ? 'active' : ''} onClick={() => setTab('heatCapacity')}>
          {lang === 'de' ? 'Waermekapazitaet' : 'Heat Capacity'}
        </button>
        <button className={tab === 'idealGas' ? 'active' : ''} onClick={() => setTab('idealGas')}>
          {lang === 'de' ? 'Ideales Gas' : 'Ideal Gas'}
        </button>
        <button className={tab === 'entropy' ? 'active' : ''} onClick={() => setTab('entropy')}>
          {lang === 'de' ? 'Entropie' : 'Entropy'}
        </button>
      </div>

      {tab === 'laws' && <LawsTab />}
      {tab === 'pvDiagram' && <PVDiagramTab />}
      {tab === 'heatEngines' && <HeatEnginesTab />}
      {tab === 'heatCapacity' && <HeatCapacityTab />}
      {tab === 'idealGas' && <IdealGasTab />}
      {tab === 'entropy' && <EntropyTab />}
    </div>
  );
}
