import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import FlameTestSimulator from './FlameTestSimulator';
import SpectrumViewer from './SpectrumViewer';
import './Emission.css';

type Tab = 'flame' | 'spectrum';

export default function EmissionPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('flame');

  return (
    <div className="emission-page">
      <h2 className="emission-title">
        {td('em.title', lang)}
      </h2>

      <div className="emission-tabs">
        <button className={tab === 'flame' ? 'active' : ''} onClick={() => setTab('flame')}>
          {td('em.tabFlame', lang)}
        </button>
        <button className={tab === 'spectrum' ? 'active' : ''} onClick={() => setTab('spectrum')}>
          {td('em.tabSpectrum', lang)}
        </button>
      </div>

      {tab === 'flame' && <FlameTestSimulator />}
      {tab === 'spectrum' && <SpectrumViewer />}
    </div>
  );
}
