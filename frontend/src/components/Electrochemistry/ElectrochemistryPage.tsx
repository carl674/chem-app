import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import HalfReactionTable from './HalfReactionTable';
import GalvanicCellBuilder from './GalvanicCellBuilder';
import NernstCalculator from './NernstCalculator';
import './Electrochemistry.css';

type Tab = 'table' | 'cell' | 'nernst';

export default function ElectrochemistryPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('table');

  return (
    <div className="echem-page">
      <h2 style={{ color: '#00d4ff', fontSize: '1.5rem', marginBottom: 0 }}>
        {td('echem.title', lang)}
      </h2>

      <div className="echem-tabs">
        <button className={tab === 'table' ? 'active' : ''} onClick={() => setTab('table')}>
          {td('echem.tabHalfReactions', lang)}
        </button>
        <button className={tab === 'cell' ? 'active' : ''} onClick={() => setTab('cell')}>
          {td('echem.tabGalvanicCell', lang)}
        </button>
        <button className={tab === 'nernst' ? 'active' : ''} onClick={() => setTab('nernst')}>
          {td('echem.tabNernst', lang)}
        </button>
      </div>

      {tab === 'table' && <HalfReactionTable />}
      {tab === 'cell' && <GalvanicCellBuilder />}
      {tab === 'nernst' && <NernstCalculator />}
    </div>
  );
}
