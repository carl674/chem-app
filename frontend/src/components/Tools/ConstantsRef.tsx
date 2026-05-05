import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

interface PhysicalConstant {
  name: string;
  name_de: string;
  symbol: string;
  value: string;
  numericValue: number;
  unit: string;
  description_en: string;
  description_de: string;
}

const constants: PhysicalConstant[] = [
  {
    name: "Avogadro's number",
    name_de: 'Avogadro-Zahl',
    symbol: 'N\u2090',
    value: '6.022 \u00D7 10\u00B2\u00B3',
    numericValue: 6.02214076e23,
    unit: 'mol\u207B\u00B9',
    description_en: 'The number of constituent particles (atoms, molecules, ions) per mole of substance.',
    description_de: 'Die Anzahl der Teilchen (Atome, Molekuele, Ionen) pro Mol einer Substanz.',
  },
  {
    name: 'Gas constant',
    name_de: 'Gaskonstante',
    symbol: 'R',
    value: '8.314',
    numericValue: 8.314462618,
    unit: 'J/(mol\u00B7K)',
    description_en: 'The molar gas constant. Also equal to 0.08206 L\u00B7atm/(mol\u00B7K).',
    description_de: 'Die molare Gaskonstante. Auch gleich 0,08206 L\u00B7atm/(mol\u00B7K).',
  },
  {
    name: 'Boltzmann constant',
    name_de: 'Boltzmann-Konstante',
    symbol: 'k\u0042',
    value: '1.381 \u00D7 10\u207B\u00B2\u00B3',
    numericValue: 1.380649e-23,
    unit: 'J/K',
    description_en: 'Relates the average kinetic energy of particles in a gas to the thermodynamic temperature.',
    description_de: 'Verknuepft die mittlere kinetische Energie von Gasteilchen mit der thermodynamischen Temperatur.',
  },
  {
    name: "Planck's constant",
    name_de: 'Planck-Konstante',
    symbol: 'h',
    value: '6.626 \u00D7 10\u207B\u00B3\u2074',
    numericValue: 6.62607015e-34,
    unit: 'J\u00B7s',
    description_en: 'Relates the energy of a photon to its frequency (E = h\u03BD).',
    description_de: 'Verknuepft die Energie eines Photons mit seiner Frequenz (E = h\u03BD).',
  },
  {
    name: 'Speed of light',
    name_de: 'Lichtgeschwindigkeit',
    symbol: 'c',
    value: '2.998 \u00D7 10\u2078',
    numericValue: 2.99792458e8,
    unit: 'm/s',
    description_en: 'The speed of electromagnetic radiation in vacuum.',
    description_de: 'Die Geschwindigkeit elektromagnetischer Strahlung im Vakuum.',
  },
  {
    name: 'Faraday constant',
    name_de: 'Faraday-Konstante',
    symbol: 'F',
    value: '96,485',
    numericValue: 96485.33212,
    unit: 'C/mol',
    description_en: 'The electric charge per mole of electrons. Used in electrochemistry.',
    description_de: 'Die elektrische Ladung pro Mol Elektronen. Wird in der Elektrochemie verwendet.',
  },
  {
    name: 'Electron mass',
    name_de: 'Elektronenmasse',
    symbol: 'm\u2091',
    value: '9.109 \u00D7 10\u207B\u00B3\u00B9',
    numericValue: 9.1093837015e-31,
    unit: 'kg',
    description_en: 'The rest mass of an electron.',
    description_de: 'Die Ruhemasse eines Elektrons.',
  },
  {
    name: 'Proton mass',
    name_de: 'Protonenmasse',
    symbol: 'm\u209A',
    value: '1.673 \u00D7 10\u207B\u00B2\u2077',
    numericValue: 1.67262192369e-27,
    unit: 'kg',
    description_en: 'The rest mass of a proton.',
    description_de: 'Die Ruhemasse eines Protons.',
  },
  {
    name: 'Elementary charge',
    name_de: 'Elementarladung',
    symbol: 'e',
    value: '1.602 \u00D7 10\u207B\u00B9\u2079',
    numericValue: 1.602176634e-19,
    unit: 'C',
    description_en: 'The magnitude of the electric charge carried by a single proton.',
    description_de: 'Der Betrag der elektrischen Ladung eines einzelnen Protons.',
  },
  {
    name: 'Vacuum permittivity',
    name_de: 'Elektrische Feldkonstante',
    symbol: '\u03B5\u2080',
    value: '8.854 \u00D7 10\u207B\u00B9\u00B2',
    numericValue: 8.8541878128e-12,
    unit: 'F/m',
    description_en: 'The permittivity of free space, appears in Coulomb\'s law.',
    description_de: 'Die Permittivitaet des Vakuums, erscheint im Coulomb-Gesetz.',
  },
  {
    name: 'Standard pressure',
    name_de: 'Standarddruck',
    symbol: 'p\u00B0',
    value: '101,325',
    numericValue: 101325,
    unit: 'Pa',
    description_en: 'Standard atmospheric pressure, defined as exactly 101,325 Pa = 1 atm.',
    description_de: 'Standardatmosphaerischer Druck, definiert als genau 101.325 Pa = 1 atm.',
  },
  {
    name: 'Standard temperature',
    name_de: 'Standardtemperatur',
    symbol: 'T\u00B0',
    value: '273.15',
    numericValue: 273.15,
    unit: 'K',
    description_en: 'Standard temperature (0 \u00B0C) used in STP conditions.',
    description_de: 'Standardtemperatur (0 \u00B0C) fuer STP-Bedingungen.',
  },
  {
    name: 'Bohr radius',
    name_de: 'Bohr-Radius',
    symbol: 'a\u2080',
    value: '5.292 \u00D7 10\u207B\u00B9\u00B9',
    numericValue: 5.29177210903e-11,
    unit: 'm',
    description_en: 'The most probable distance between the nucleus and the electron in a hydrogen atom in its ground state.',
    description_de: 'Der wahrscheinlichste Abstand zwischen Kern und Elektron im Wasserstoffatom im Grundzustand.',
  },
  {
    name: 'Rydberg constant',
    name_de: 'Rydberg-Konstante',
    symbol: 'R\u221E',
    value: '1.097 \u00D7 10\u2077',
    numericValue: 1.0973731568160e7,
    unit: 'm\u207B\u00B9',
    description_en: 'Relates to the wavelengths of spectral lines of hydrogen and hydrogen-like elements.',
    description_de: 'Steht im Zusammenhang mit den Wellenlaengen der Spektrallinien von Wasserstoff.',
  },
  {
    name: 'Molar volume (STP)',
    name_de: 'Molares Volumen (STP)',
    symbol: 'V\u2098',
    value: '22.414',
    numericValue: 22.41396,
    unit: 'L/mol',
    description_en: 'The volume occupied by one mole of an ideal gas at STP (0 \u00B0C, 1 atm).',
    description_de: 'Das Volumen, das ein Mol eines idealen Gases bei STP (0 \u00B0C, 1 atm) einnimmt.',
  },
  {
    name: 'Water ion product',
    name_de: 'Ionenprodukt des Wassers',
    symbol: 'K\u0077',
    value: '1.0 \u00D7 10\u207B\u00B9\u2074',
    numericValue: 1.0e-14,
    unit: 'mol\u00B2/L\u00B2',
    description_en: 'The equilibrium constant for the autoionization of water at 25 \u00B0C.',
    description_de: 'Die Gleichgewichtskonstante fuer die Autoprotolyse des Wassers bei 25 \u00B0C.',
  },
  {
    name: 'Specific heat of water',
    name_de: 'Spezifische Waermekapazitaet von Wasser',
    symbol: 'c\u0077',
    value: '4.184',
    numericValue: 4.184,
    unit: 'J/(g\u00B7K)',
    description_en: 'The amount of energy required to raise the temperature of 1 g of water by 1 K.',
    description_de: 'Die Energiemenge, die benoetigt wird, um 1 g Wasser um 1 K zu erwaermen.',
  },
];

export default function ConstantsRef() {
  const { lang } = useLang();
  const [search, setSearch] = useState('');
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const filtered = constants.filter((c) => {
    if (!search) return true;
    const s = search.toLowerCase();
    const name = lang === 'de' ? c.name_de : c.name;
    return (
      name.toLowerCase().includes(s) ||
      c.symbol.toLowerCase().includes(s) ||
      c.unit.toLowerCase().includes(s)
    );
  });

  const copyValue = (idx: number, val: number) => {
    navigator.clipboard.writeText(val.toString()).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    });
  };

  return (
    <div className="constants-ref">
      <h2>{lang === 'de' ? 'Physikalische Konstanten' : 'Physical Constants'}</h2>

      <input
        className="cr-search"
        type="text"
        placeholder={lang === 'de' ? 'Suche nach Name oder Symbol...' : 'Search by name or symbol...'}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="cr-table">
        <div className="cr-header">
          <span className="cr-col-symbol">{lang === 'de' ? 'Symbol' : 'Symbol'}</span>
          <span className="cr-col-name">{lang === 'de' ? 'Name' : 'Name'}</span>
          <span className="cr-col-value">{lang === 'de' ? 'Wert' : 'Value'}</span>
          <span className="cr-col-unit">{lang === 'de' ? 'Einheit' : 'Unit'}</span>
        </div>

        {filtered.map((c) => {
          const realIdx = constants.indexOf(c);
          const isExpanded = expandedIdx === realIdx;
          return (
            <div key={realIdx}>
              <div
                className={`cr-row ${isExpanded ? 'expanded' : ''}`}
                onClick={() => setExpandedIdx(isExpanded ? null : realIdx)}
              >
                <span className="cr-col-symbol">{c.symbol}</span>
                <span className="cr-col-name">{lang === 'de' ? c.name_de : c.name}</span>
                <span
                  className="cr-col-value"
                  onClick={(e) => { e.stopPropagation(); copyValue(realIdx, c.numericValue); }}
                  title={lang === 'de' ? 'Klicken zum Kopieren' : 'Click to copy'}
                >
                  {c.value}
                  {copiedIdx === realIdx && <span className="cr-copied">{lang === 'de' ? ' Kopiert!' : ' Copied!'}</span>}
                </span>
                <span className="cr-col-unit">{c.unit}</span>
              </div>
              {isExpanded && (
                <div className="cr-desc">
                  {lang === 'de' ? c.description_de : c.description_en}
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="cr-empty">
            {lang === 'de' ? 'Keine Konstanten gefunden.' : 'No constants found.'}
          </div>
        )}
      </div>
    </div>
  );
}
