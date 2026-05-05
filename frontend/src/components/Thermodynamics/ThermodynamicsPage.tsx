import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getThermoEnthalpy, getThermoEntropy, getThermoGibbs } from '../../api/client';
import EnthalpyTab from './EnthalpyTab';
import EntropyTab from './EntropyTab';
import GibbsTab from './GibbsTab';
import './Thermodynamics.css';

type Tab = 'enthalpy' | 'entropy' | 'gibbs';

export default function ThermodynamicsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('enthalpy');
  const [enthalpyData, setEnthalpyData] = useState<any>(null);
  const [entropyData, setEntropyData] = useState<any>(null);
  const [gibbsData, setGibbsData] = useState<any>(null);

  useEffect(() => {
    getThermoEnthalpy().then(setEnthalpyData).catch(() => {});
    getThermoEntropy().then(setEntropyData).catch(() => {});
    getThermoGibbs().then(setGibbsData).catch(() => {});
  }, []);

  return (
    <div className="thermo-page">
      <h2>{td('thermo.title', lang)}</h2>
      <p className="thermo-subtitle">{td('thermo.subtitle', lang)}</p>

      <div className="thermo-tabs">
        <button className={tab === 'enthalpy' ? 'active' : ''} onClick={() => setTab('enthalpy')}>
          {td('thermo.tabEnthalpy', lang)}
        </button>
        <button className={tab === 'entropy' ? 'active' : ''} onClick={() => setTab('entropy')}>
          {td('thermo.tabEntropy', lang)}
        </button>
        <button className={tab === 'gibbs' ? 'active' : ''} onClick={() => setTab('gibbs')}>
          {td('thermo.tabGibbs', lang)}
        </button>
      </div>

      {tab === 'enthalpy' && <EnthalpyTab data={enthalpyData} lang={lang} />}
      {tab === 'entropy' && <EntropyTab data={entropyData} lang={lang} />}
      {tab === 'gibbs' && <GibbsTab data={gibbsData} lang={lang} />}
    </div>
  );
}
