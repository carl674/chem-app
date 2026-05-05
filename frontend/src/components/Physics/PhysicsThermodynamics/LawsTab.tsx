import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const LAWS = [
  {
    id: 'zeroth',
    border: '#ff5544',
    title_en: '0th Law: Thermal Equilibrium',
    title_de: '0. Hauptsatz: Thermisches Gleichgewicht',
    desc_en: 'If system A is in thermal equilibrium with system C, and system B is also in thermal equilibrium with C, then A and B are in thermal equilibrium with each other. This transitivity property is the basis for temperature measurement.',
    desc_de: 'Wenn System A im thermischen Gleichgewicht mit System C ist, und System B ebenfalls im thermischen Gleichgewicht mit C ist, dann sind A und B im thermischen Gleichgewicht miteinander. Diese Transitivitaet ist die Grundlage der Temperaturmessung.',
    eq: 'T_A = T_C and T_B = T_C => T_A = T_B',
    ex_en: 'Example: A thermometer (C) in contact with hot water (A) reads 80 C. Placed in another cup (B), it also reads 80 C. So A and B are at the same temperature.',
    ex_de: 'Beispiel: Ein Thermometer (C) im Kontakt mit heissem Wasser (A) zeigt 80 C. In einer anderen Tasse (B) zeigt es ebenfalls 80 C. Also haben A und B die gleiche Temperatur.',
  },
  {
    id: 'first',
    border: '#ff8844',
    title_en: '1st Law: Energy Conservation',
    title_de: '1. Hauptsatz: Energieerhaltung',
    desc_en: 'The change in internal energy of a system equals the heat added to the system minus the work done by the system. Energy cannot be created or destroyed, only transferred or converted between forms.',
    desc_de: 'Die Aenderung der inneren Energie eines Systems ist gleich der zugefuehrten Waerme minus der vom System verrichteten Arbeit. Energie kann weder erzeugt noch vernichtet, sondern nur uebertragen oder umgewandelt werden.',
    eq: 'dU = Q - W',
    ex_en: 'Example: A gas absorbs 500 J of heat (Q) and does 200 J of work (W) expanding. Its internal energy increases by 300 J.',
    ex_de: 'Beispiel: Ein Gas absorbiert 500 J Waerme (Q) und verrichtet 200 J Arbeit (W) bei der Expansion. Seine innere Energie steigt um 300 J.',
  },
  {
    id: 'second',
    border: '#ffaa44',
    title_en: '2nd Law: Entropy Increase',
    title_de: '2. Hauptsatz: Entropiezunahme',
    desc_en: 'The total entropy of an isolated system can only increase over time. Heat flows spontaneously from hot to cold objects, never the reverse. No heat engine can be 100% efficient. All real processes are irreversible.',
    desc_de: 'Die Gesamtentropie eines isolierten Systems kann mit der Zeit nur zunehmen. Waerme fliesst spontan von heissen zu kalten Koerpern, nie umgekehrt. Keine Waermekraftmaschine kann 100% effizient sein. Alle realen Prozesse sind irreversibel.',
    eq: 'dS >= 0 (isolated system)',
    ex_en: 'Example: An ice cube melts in a warm room. Heat flows from the warm air to the cold ice, increasing total entropy. The reverse never happens spontaneously.',
    ex_de: 'Beispiel: Ein Eiswuerfel schmilzt in einem warmen Raum. Waerme fliesst von der warmen Luft zum kalten Eis und erhoeht die Gesamtentropie. Das Gegenteil passiert nie spontan.',
  },
  {
    id: 'third',
    border: '#ffcc44',
    title_en: '3rd Law: Absolute Zero',
    title_de: '3. Hauptsatz: Absoluter Nullpunkt',
    desc_en: 'As the temperature of a system approaches absolute zero (0 K = -273.15 C), its entropy approaches a minimum value (zero for a perfect crystal). It is impossible to reach absolute zero in a finite number of steps.',
    desc_de: 'Wenn die Temperatur eines Systems sich dem absoluten Nullpunkt naehert (0 K = -273,15 C), naehert sich seine Entropie einem Minimalwert (Null fuer einen perfekten Kristall). Es ist unmoeglich, den absoluten Nullpunkt in endlich vielen Schritten zu erreichen.',
    eq: 'S -> 0 as T -> 0 K',
    ex_en: 'Example: At 0 K, a perfect crystal has exactly one microstate (all atoms perfectly ordered), so S = k_B ln(1) = 0.',
    ex_de: 'Beispiel: Bei 0 K hat ein perfekter Kristall genau einen Mikrozustand (alle Atome perfekt geordnet), also S = k_B ln(1) = 0.',
  },
];

export default function LawsTab() {
  const { lang } = useLang();
  const [expanded, setExpanded] = useState<string | null>('zeroth');

  return (
    <div className="phys-thermo-cards">
      {LAWS.map(law => {
        const isOpen = expanded === law.id;
        return (
          <div
            key={law.id}
            className={`phys-thermo-card ${isOpen ? 'open' : ''}`}
            style={{ borderLeftColor: law.border, borderLeftWidth: 3 }}
            onClick={() => setExpanded(isOpen ? null : law.id)}
          >
            <div className="phys-thermo-card-header">
              <span className="phys-thermo-card-toggle">{isOpen ? '\u25BC' : '\u25B6'}</span>
              <h3>{lang === 'de' ? law.title_de : law.title_en}</h3>
            </div>
            {isOpen && (
              <div className="phys-thermo-card-body">
                <p>{lang === 'de' ? law.desc_de : law.desc_en}</p>
                <div className="phys-thermo-formula">{law.eq}</div>
                <p style={{ color: '#999', fontSize: '0.84rem', fontStyle: 'italic' }}>
                  {lang === 'de' ? law.ex_de : law.ex_en}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
