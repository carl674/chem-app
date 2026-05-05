import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import DecayCalculator from './DecayCalculator';
import IsotopeDatabase from './IsotopeDatabase';
import DecayChainViewer from './DecayChainViewer';
import BindingEnergyCalc from './BindingEnergyCalc';
import './Nuclear.css';

type Tab = 'decay' | 'isotopes' | 'chains' | 'binding';

export default function NuclearPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('decay');

  return (
    <div className="nuc-page">
      <h2 style={{ color: '#00d4ff', fontSize: '1.5rem', marginBottom: 0 }}>
        {td('nuc.title', lang)}
      </h2>

      <div className="nuc-tabs">
        <button className={tab === 'decay' ? 'active' : ''} onClick={() => setTab('decay')}>
          {td('nuc.tabDecay', lang)}
        </button>
        <button className={tab === 'isotopes' ? 'active' : ''} onClick={() => setTab('isotopes')}>
          {td('nuc.tabIsotopes', lang)}
        </button>
        <button className={tab === 'chains' ? 'active' : ''} onClick={() => setTab('chains')}>
          {td('nuc.tabChains', lang)}
        </button>
        <button className={tab === 'binding' ? 'active' : ''} onClick={() => setTab('binding')}>
          {td('nuc.tabBinding', lang)}
        </button>
      </div>

      {tab === 'decay' && <DecayCalculator />}
      {tab === 'isotopes' && <IsotopeDatabase />}
      {tab === 'chains' && <DecayChainViewer />}
      {tab === 'binding' && <BindingEnergyCalc />}
    </div>
  );
}
