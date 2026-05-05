import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import SpecialRelativity from './SpecialRelativity';
import PhotoelectricEffect from './PhotoelectricEffect';
import BlackbodyRadiation from './BlackbodyRadiation';
import DeBroglieWavelength from './DeBroglieWavelength';
import './ModernPhysics.css';

type Tab = 'relativity' | 'photoelectric' | 'blackbody' | 'debroglie';

export default function ModernPhysicsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('relativity');

  return (
    <div className="modern-physics-page">
      <h2 className="modern-physics-title">
        {lang === 'de' ? 'Moderne Physik' : 'Modern Physics'}
      </h2>
      <p className="modern-physics-subtitle">
        {lang === 'de'
          ? 'Spezielle Relativitaet, Photoeffekt, Schwarzkoerperstrahlung und de-Broglie-Wellenlaenge'
          : 'Special relativity, photoelectric effect, blackbody radiation, and de Broglie wavelength'}
      </p>

      <div className="modern-tabs">
        <button className={tab === 'relativity' ? 'active' : ''} onClick={() => setTab('relativity')}>
          {lang === 'de' ? 'Spez. Relativitaet' : 'Special Relativity'}
        </button>
        <button className={tab === 'photoelectric' ? 'active' : ''} onClick={() => setTab('photoelectric')}>
          {lang === 'de' ? 'Photoeffekt' : 'Photoelectric Effect'}
        </button>
        <button className={tab === 'blackbody' ? 'active' : ''} onClick={() => setTab('blackbody')}>
          {lang === 'de' ? 'Schwarzkoerperstrahlung' : 'Blackbody Radiation'}
        </button>
        <button className={tab === 'debroglie' ? 'active' : ''} onClick={() => setTab('debroglie')}>
          {lang === 'de' ? 'de-Broglie-Wellenlaenge' : 'de Broglie Wavelength'}
        </button>
      </div>

      {tab === 'relativity' && <SpecialRelativity />}
      {tab === 'photoelectric' && <PhotoelectricEffect />}
      {tab === 'blackbody' && <BlackbodyRadiation />}
      {tab === 'debroglie' && <DeBroglieWavelength />}
    </div>
  );
}
