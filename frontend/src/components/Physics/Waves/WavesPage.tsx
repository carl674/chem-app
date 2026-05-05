import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import WaveConcepts from './WaveConcepts';
import WaveSimulator from './WaveSimulator';
import EMSpectrumViewer from './EMSpectrumViewer';
import OpticsTab from './OpticsTab';
import './Waves.css';

type Tab = 'concepts' | 'simulator' | 'spectrum' | 'optics';

export default function WavesPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('concepts');

  return (
    <div className="waves-page">
      <h2 className="waves-title">
        {lang === 'de' ? 'Wellen, Optik & Moderne Physik' : 'Waves, Optics & Modern Physics'}
      </h2>
      <p className="waves-subtitle">
        {lang === 'de'
          ? 'Transversale & longitudinale Wellen, elektromagnetisches Spektrum, Brechung, Linsen und mehr'
          : 'Transverse & longitudinal waves, electromagnetic spectrum, refraction, lenses and more'}
      </p>

      <div className="waves-tabs">
        <button className={tab === 'concepts' ? 'active' : ''} onClick={() => setTab('concepts')}>
          {lang === 'de' ? 'Wellenkonzepte' : 'Wave Concepts'}
        </button>
        <button className={tab === 'simulator' ? 'active' : ''} onClick={() => setTab('simulator')}>
          {lang === 'de' ? 'Wellensimulator' : 'Wave Simulator'}
        </button>
        <button className={tab === 'spectrum' ? 'active' : ''} onClick={() => setTab('spectrum')}>
          {lang === 'de' ? 'EM-Spektrum' : 'EM Spectrum'}
        </button>
        <button className={tab === 'optics' ? 'active' : ''} onClick={() => setTab('optics')}>
          {lang === 'de' ? 'Optik' : 'Optics'}
        </button>
      </div>

      {tab === 'concepts' && <WaveConcepts />}
      {tab === 'simulator' && <WaveSimulator />}
      {tab === 'spectrum' && <EMSpectrumViewer />}
      {tab === 'optics' && <OpticsTab />}
    </div>
  );
}
