import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import MagneticFieldsTab from './MagneticFieldsTab';
import BiotSavartTab from './BiotSavartTab';
import FaradayTab from './FaradayTab';
import LorentzForceTab from './LorentzForceTab';
import SolenoidTab from './SolenoidTab';
import './Magnetism.css';

type Tab = 'fields' | 'biotSavart' | 'faraday' | 'lorentz' | 'solenoid';

export default function MagnetismPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('fields');

  return (
    <div className="magnetism-page">
      <h2 className="magnetism-title">
        {lang === 'de' ? 'Magnetismus' : 'Magnetism'}
      </h2>
      <p className="magnetism-subtitle">
        {lang === 'de'
          ? 'Magnetfelder, Biot-Savart, Faraday & Lenz, Lorentzkraft und Spulensimulator'
          : 'Magnetic fields, Biot-Savart, Faraday & Lenz, Lorentz force and solenoid simulator'}
      </p>

      <div className="magnetism-tabs">
        <button className={tab === 'fields' ? 'active' : ''} onClick={() => setTab('fields')}>
          {lang === 'de' ? 'Magnetfelder' : 'Magnetic Fields'}
        </button>
        <button className={tab === 'biotSavart' ? 'active' : ''} onClick={() => setTab('biotSavart')}>
          {lang === 'de' ? 'Biot-Savart' : 'Biot-Savart Law'}
        </button>
        <button className={tab === 'faraday' ? 'active' : ''} onClick={() => setTab('faraday')}>
          {lang === 'de' ? 'Faraday & Lenz' : 'Faraday & Lenz'}
        </button>
        <button className={tab === 'lorentz' ? 'active' : ''} onClick={() => setTab('lorentz')}>
          {lang === 'de' ? 'Lorentzkraft' : 'Lorentz Force'}
        </button>
        <button className={tab === 'solenoid' ? 'active' : ''} onClick={() => setTab('solenoid')}>
          {lang === 'de' ? 'Spulensimulator' : 'Solenoid Simulator'}
        </button>
      </div>

      {tab === 'fields' && <MagneticFieldsTab />}
      {tab === 'biotSavart' && <BiotSavartTab />}
      {tab === 'faraday' && <FaradayTab />}
      {tab === 'lorentz' && <LorentzForceTab />}
      {tab === 'solenoid' && <SolenoidTab />}
    </div>
  );
}
