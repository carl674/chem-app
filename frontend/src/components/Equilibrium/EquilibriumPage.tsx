import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getEquilibriumConcepts, getEquilibriumExamples, getAcidBaseTheories, getProtonTransferConcepts } from '../../api/client';
import EquilibriumTab from './EquilibriumTab';
import ProtonTransferTab from './ProtonTransferTab';
import BufferTab from './BufferTab';
import './Equilibrium.css';

type Tab = 'equilibrium' | 'proton' | 'buffer';

export default function EquilibriumPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('equilibrium');
  const [concepts, setConcepts] = useState<any[]>([]);
  const [examples, setExamples] = useState<any[]>([]);
  const [acidBase, setAcidBase] = useState<any>(null);
  const [protonData, setProtonData] = useState<any>(null);

  useEffect(() => {
    getEquilibriumConcepts().then(setConcepts).catch(() => {});
    getEquilibriumExamples().then(setExamples).catch(() => {});
    getAcidBaseTheories().then(setAcidBase).catch(() => {});
    getProtonTransferConcepts().then(setProtonData).catch(() => {});
  }, []);

  return (
    <div className="eq-page">
      <h2>{td('eq.title', lang)}</h2>
      <p className="eq-subtitle">{td('eq.subtitle', lang)}</p>

      <div className="eq-tabs">
        <button className={tab === 'equilibrium' ? 'active' : ''} onClick={() => setTab('equilibrium')}>
          {td('eq.tabEquilibrium', lang)}
        </button>
        <button className={tab === 'proton' ? 'active' : ''} onClick={() => setTab('proton')}>
          {td('eq.tabProton', lang)}
        </button>
        <button className={tab === 'buffer' ? 'active' : ''} onClick={() => setTab('buffer')}>
          {td('eq.tabBuffer', lang)}
        </button>
      </div>

      {tab === 'equilibrium' && (
        <EquilibriumTab concepts={concepts} examples={examples} lang={lang} />
      )}
      {tab === 'proton' && (
        <ProtonTransferTab acidBase={acidBase} lang={lang} />
      )}
      {tab === 'buffer' && (
        <BufferTab protonData={protonData} lang={lang} />
      )}
    </div>
  );
}
