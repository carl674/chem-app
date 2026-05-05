import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import HRDiagramTab from './HRDiagramTab';
import StellarEvolutionTab from './StellarEvolutionTab';
import BlackHolesTab from './BlackHolesTab';
import CosmicDistanceTab from './CosmicDistanceTab';
import HubbleTab from './HubbleTab';
import './Astrophysics.css';

type Tab = 'hrDiagram' | 'stellarEvolution' | 'blackHoles' | 'cosmicDistance' | 'hubble';

export default function AstrophysicsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('hrDiagram');

  return (
    <div className="astrophysics-page">
      <h2 className="astrophysics-title">
        {lang === 'de' ? 'Astrophysik' : 'Astrophysics'}
      </h2>
      <p className="astrophysics-subtitle">
        {lang === 'de'
          ? 'HR-Diagramm, Sternentwicklung, Schwarze Loecher, kosmische Entfernungen und Hubble-Gesetz'
          : 'HR diagram, stellar evolution, black holes, cosmic distances and Hubble\'s law'}
      </p>

      <div className="astrophysics-tabs">
        <button className={tab === 'hrDiagram' ? 'active' : ''} onClick={() => setTab('hrDiagram')}>
          {lang === 'de' ? 'HR-Diagramm' : 'HR Diagram'}
        </button>
        <button className={tab === 'stellarEvolution' ? 'active' : ''} onClick={() => setTab('stellarEvolution')}>
          {lang === 'de' ? 'Sternentwicklung' : 'Stellar Evolution'}
        </button>
        <button className={tab === 'blackHoles' ? 'active' : ''} onClick={() => setTab('blackHoles')}>
          {lang === 'de' ? 'Schwarze Loecher' : 'Black Holes'}
        </button>
        <button className={tab === 'cosmicDistance' ? 'active' : ''} onClick={() => setTab('cosmicDistance')}>
          {lang === 'de' ? 'Kosmische Entfernungen' : 'Cosmic Distances'}
        </button>
        <button className={tab === 'hubble' ? 'active' : ''} onClick={() => setTab('hubble')}>
          {lang === 'de' ? 'Hubble-Gesetz' : "Hubble's Law"}
        </button>
      </div>

      {tab === 'hrDiagram' && <HRDiagramTab />}
      {tab === 'stellarEvolution' && <StellarEvolutionTab />}
      {tab === 'blackHoles' && <BlackHolesTab />}
      {tab === 'cosmicDistance' && <CosmicDistanceTab />}
      {tab === 'hubble' && <HubbleTab />}
    </div>
  );
}
