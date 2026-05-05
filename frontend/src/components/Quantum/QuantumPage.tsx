import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import KeyConcepts from './KeyConcepts';
import QuantumNumbers from './QuantumNumbers';
import OrbitalShapes from './OrbitalShapes';
import HydrogenAtom from './HydrogenAtom';
import './Quantum.css';

type Tab = 'concepts' | 'numbers' | 'orbitals' | 'hydrogen';

export default function QuantumPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('concepts');

  return (
    <div className="quantum-page">
      <h2 className="quantum-title">
        {lang === 'de' ? 'Quantenchemie' : 'Quantum Chemistry'}
      </h2>
      <p className="quantum-subtitle">
        {lang === 'de'
          ? 'Die faszinierende Welt der Elektronen, Orbitale und Wahrscheinlichkeitswolken - einfach erklaert!'
          : 'The fascinating world of electrons, orbitals and probability clouds - explained simply!'}
      </p>

      <div className="quantum-tabs">
        <button className={tab === 'concepts' ? 'active' : ''} onClick={() => setTab('concepts')}>
          {lang === 'de' ? 'Grundkonzepte' : 'Key Concepts'}
        </button>
        <button className={tab === 'numbers' ? 'active' : ''} onClick={() => setTab('numbers')}>
          {lang === 'de' ? 'Quantenzahlen' : 'Quantum Numbers'}
        </button>
        <button className={tab === 'orbitals' ? 'active' : ''} onClick={() => setTab('orbitals')}>
          {lang === 'de' ? 'Orbitalformen' : 'Orbital Shapes'}
        </button>
        <button className={tab === 'hydrogen' ? 'active' : ''} onClick={() => setTab('hydrogen')}>
          {lang === 'de' ? 'Wasserstoffatom' : 'Hydrogen Atom'}
        </button>
      </div>

      {tab === 'concepts' && <KeyConcepts />}
      {tab === 'numbers' && <QuantumNumbers />}
      {tab === 'orbitals' && <OrbitalShapes />}
      {tab === 'hydrogen' && <HydrogenAtom />}
    </div>
  );
}
