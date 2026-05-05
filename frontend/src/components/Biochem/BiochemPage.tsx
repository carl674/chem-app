import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import AminoAcidsTab from './AminoAcidsTab';
import NucleobasesTab from './NucleobasesTab';
import ProteinsTab from './ProteinsTab';
import ProteinViewer from './ProteinViewer';
import './Biochem.css';

type Tab = 'amino' | 'nucleobases' | 'proteins' | 'viewer3d';

export default function BiochemPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('amino');

  return (
    <div className="bio-page">
      <h2 style={{ color: '#00d4ff', fontSize: '1.5rem', marginBottom: 0 }}>
        {td('bio.title', lang)}
      </h2>

      <div className="bio-tabs">
        <button className={tab === 'amino' ? 'active' : ''} onClick={() => setTab('amino')}>
          {td('bio.tabAmino', lang)}
        </button>
        <button className={tab === 'nucleobases' ? 'active' : ''} onClick={() => setTab('nucleobases')}>
          {td('bio.tabDnaRna', lang)}
        </button>
        <button className={tab === 'proteins' ? 'active' : ''} onClick={() => setTab('proteins')}>
          {td('bio.tabProteins', lang)}
        </button>
        <button className={tab === 'viewer3d' ? 'active' : ''} onClick={() => setTab('viewer3d')}>
          {td('bio.tab3DViewer', lang)}
        </button>
      </div>

      {tab === 'amino' && <AminoAcidsTab />}
      {tab === 'nucleobases' && <NucleobasesTab />}
      {tab === 'proteins' && <ProteinsTab />}
      {tab === 'viewer3d' && <ProteinViewer />}
    </div>
  );
}
