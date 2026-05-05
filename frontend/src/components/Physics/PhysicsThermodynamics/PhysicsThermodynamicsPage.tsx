import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import LawsTab from './LawsTab';
import PVDiagramTab from './PVDiagramTab';
import HeatEnginesTab from './HeatEnginesTab';
import './PhysicsThermodynamics.css';

type Tab = 'laws' | 'pvDiagram' | 'heatEngines';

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
          ? 'Hauptsaetze, PV-Diagramme & Waermekraftmaschinen'
          : 'Laws of thermodynamics, PV diagrams & heat engines'}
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
      </div>

      {tab === 'laws' && <LawsTab />}
      {tab === 'pvDiagram' && <PVDiagramTab />}
      {tab === 'heatEngines' && <HeatEnginesTab />}
    </div>
  );
}
