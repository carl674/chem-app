import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import MirrorDiagramsTab from './MirrorDiagramsTab';
import LensDiagramsTab from './LensDiagramsTab';
import DiffractionTab from './DiffractionTab';
import PolarizationTab from './PolarizationTab';
import InstrumentsTab from './InstrumentsTab';
import OpticsCalculatorsTab from './OpticsCalculatorsTab';
import './Optics.css';

type Tab = 'mirrors' | 'lenses' | 'diffraction' | 'polarization' | 'instruments' | 'calculators';

export default function OpticsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('mirrors');

  return (
    <div className="optics-page">
      <h2 className="optics-title">
        {lang === 'de' ? 'Optik' : 'Optics'}
      </h2>
      <p className="optics-subtitle">
        {lang === 'de'
          ? 'Spiegel, Linsen, Beugung, Polarisation, optische Instrumente und Rechner'
          : 'Mirrors, lenses, diffraction, polarization, optical instruments and calculators'}
      </p>

      <div className="optics-tabs">
        <button className={tab === 'mirrors' ? 'active' : ''} onClick={() => setTab('mirrors')}>
          {lang === 'de' ? 'Spiegeldiagramme' : 'Mirror Diagrams'}
        </button>
        <button className={tab === 'lenses' ? 'active' : ''} onClick={() => setTab('lenses')}>
          {lang === 'de' ? 'Linsendiagramme' : 'Lens Diagrams'}
        </button>
        <button className={tab === 'diffraction' ? 'active' : ''} onClick={() => setTab('diffraction')}>
          {lang === 'de' ? 'Beugung' : 'Diffraction'}
        </button>
        <button className={tab === 'polarization' ? 'active' : ''} onClick={() => setTab('polarization')}>
          {lang === 'de' ? 'Polarisation' : 'Polarization'}
        </button>
        <button className={tab === 'instruments' ? 'active' : ''} onClick={() => setTab('instruments')}>
          {lang === 'de' ? 'Optische Instrumente' : 'Optical Instruments'}
        </button>
        <button className={tab === 'calculators' ? 'active' : ''} onClick={() => setTab('calculators')}>
          {lang === 'de' ? 'Rechner' : 'Calculators'}
        </button>
      </div>

      {tab === 'mirrors' && <MirrorDiagramsTab />}
      {tab === 'lenses' && <LensDiagramsTab />}
      {tab === 'diffraction' && <DiffractionTab />}
      {tab === 'polarization' && <PolarizationTab />}
      {tab === 'instruments' && <InstrumentsTab />}
      {tab === 'calculators' && <OpticsCalculatorsTab />}
    </div>
  );
}
