import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import SoundPropertiesTab from './SoundPropertiesTab';
import DopplerTab from './DopplerTab';
import StandingWavesTab from './StandingWavesTab';
import BeatsTab from './BeatsTab';
import DecibelTab from './DecibelTab';
import './Acoustics.css';

type Tab = 'properties' | 'doppler' | 'standing' | 'beats' | 'decibel';

export default function AcousticsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('properties');

  return (
    <div className="acoustics-page">
      <h2 className="acoustics-title">
        {lang === 'de' ? 'Akustik & Schallphysik' : 'Acoustics & Sound Physics'}
      </h2>
      <p className="acoustics-subtitle">
        {lang === 'de'
          ? 'Schalleigenschaften, Dopplereffekt, stehende Wellen, Schwebungen und Dezibel-Skala'
          : 'Sound properties, Doppler effect, standing waves, beats and decibel scale'}
      </p>

      <div className="acoustics-tabs">
        <button className={tab === 'properties' ? 'active' : ''} onClick={() => setTab('properties')}>
          {lang === 'de' ? 'Schalleigenschaften' : 'Sound Properties'}
        </button>
        <button className={tab === 'doppler' ? 'active' : ''} onClick={() => setTab('doppler')}>
          {lang === 'de' ? 'Dopplereffekt' : 'Doppler Effect'}
        </button>
        <button className={tab === 'standing' ? 'active' : ''} onClick={() => setTab('standing')}>
          {lang === 'de' ? 'Stehende Wellen' : 'Standing Waves'}
        </button>
        <button className={tab === 'beats' ? 'active' : ''} onClick={() => setTab('beats')}>
          {lang === 'de' ? 'Schwebungen' : 'Beats'}
        </button>
        <button className={tab === 'decibel' ? 'active' : ''} onClick={() => setTab('decibel')}>
          {lang === 'de' ? 'Dezibel-Skala' : 'Decibel Scale'}
        </button>
      </div>

      {tab === 'properties' && <SoundPropertiesTab />}
      {tab === 'doppler' && <DopplerTab />}
      {tab === 'standing' && <StandingWavesTab />}
      {tab === 'beats' && <BeatsTab />}
      {tab === 'decibel' && <DecibelTab />}
    </div>
  );
}
