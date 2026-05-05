import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import StandardModelTable from './StandardModelTable';
import ForcesInteractions from './ForcesInteractions';
import './Particles.css';

type Tab = 'standard-model' | 'forces';

export default function ParticlesPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('standard-model');

  return (
    <div className="particles-page">
      <h2 className="particles-title">
        {lang === 'de' ? 'Teilchenphysik / Standardmodell' : 'Particle Physics / Standard Model'}
      </h2>
      <p className="particles-subtitle">
        {lang === 'de'
          ? 'Die fundamentalen Bausteine der Materie und ihre Wechselwirkungen'
          : 'The fundamental building blocks of matter and their interactions'}
      </p>

      <div className="particles-tabs">
        <button className={tab === 'standard-model' ? 'active' : ''} onClick={() => setTab('standard-model')}>
          {lang === 'de' ? 'Standardmodell' : 'Standard Model'}
        </button>
        <button className={tab === 'forces' ? 'active' : ''} onClick={() => setTab('forces')}>
          {lang === 'de' ? 'Kraefte & Wechselwirkungen' : 'Forces & Interactions'}
        </button>
      </div>

      {tab === 'standard-model' && <StandardModelTable />}
      {tab === 'forces' && <ForcesInteractions />}
    </div>
  );
}
