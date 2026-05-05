import { useLang } from '../../../i18n/LanguageContext';

interface ForceRow {
  force_en: string;
  force_de: string;
  carrier_en: string;
  carrier_de: string;
  affects_en: string;
  affects_de: string;
  relativeStrength: string;
  range: string;
}

const FORCES: ForceRow[] = [
  {
    force_en: 'Strong', force_de: 'Stark',
    carrier_en: 'Gluon (g)', carrier_de: 'Gluon (g)',
    affects_en: 'Quarks, Gluons', affects_de: 'Quarks, Gluonen',
    relativeStrength: '1', range: '10\u207B\u00B9\u2075 m',
  },
  {
    force_en: 'Electromagnetic', force_de: 'Elektromagnetisch',
    carrier_en: 'Photon (\u03B3)', carrier_de: 'Photon (\u03B3)',
    affects_en: 'All charged particles', affects_de: 'Alle geladenen Teilchen',
    relativeStrength: '1/137', range: '\u221E',
  },
  {
    force_en: 'Weak', force_de: 'Schwach',
    carrier_en: 'W\u00B1, Z\u2070', carrier_de: 'W\u00B1, Z\u2070',
    affects_en: 'All fermions', affects_de: 'Alle Fermionen',
    relativeStrength: '10\u207B\u2076', range: '10\u207B\u00B9\u2078 m',
  },
  {
    force_en: 'Gravity', force_de: 'Gravitation',
    carrier_en: 'Graviton (?)', carrier_de: 'Graviton (?)',
    affects_en: 'All particles', affects_de: 'Alle Teilchen',
    relativeStrength: '10\u207B\u00B3\u2079', range: '\u221E',
  },
];

// Which particles feel which forces: rows = particle types, cols = forces
const INTERACTION_MATRIX: { type_en: string; type_de: string; strong: boolean; em: boolean; weak: boolean; gravity: boolean }[] = [
  { type_en: 'Up-type quarks (u, c, t)', type_de: 'Up-Quarks (u, c, t)', strong: true, em: true, weak: true, gravity: true },
  { type_en: 'Down-type quarks (d, s, b)', type_de: 'Down-Quarks (d, s, b)', strong: true, em: true, weak: true, gravity: true },
  { type_en: 'Charged leptons (e, \u03BC, \u03C4)', type_de: 'Geladene Leptonen (e, \u03BC, \u03C4)', strong: false, em: true, weak: true, gravity: true },
  { type_en: 'Neutrinos (\u03BD\u2091, \u03BD\u03BC, \u03BD\u03C4)', type_de: 'Neutrinos (\u03BD\u2091, \u03BD\u03BC, \u03BD\u03C4)', strong: false, em: false, weak: true, gravity: true },
  { type_en: 'Photon (\u03B3)', type_de: 'Photon (\u03B3)', strong: false, em: false, weak: false, gravity: true },
  { type_en: 'W\u00B1, Z\u2070 bosons', type_de: 'W\u00B1, Z\u2070 Bosonen', strong: false, em: true, weak: true, gravity: true },
  { type_en: 'Gluon (g)', type_de: 'Gluon (g)', strong: true, em: false, weak: false, gravity: true },
  { type_en: 'Higgs (H\u2070)', type_de: 'Higgs (H\u2070)', strong: false, em: false, weak: true, gravity: true },
];

function FeynmanDiagrams() {
  const { lang } = useLang();

  return (
    <div className="feynman-diagrams">
      <h4>{lang === 'de' ? 'Feynman-Diagramme' : 'Feynman Diagrams'}</h4>
      <div className="feynman-grid">
        {/* Electron-electron scattering (photon exchange) */}
        <div className="feynman-card">
          <h5>{lang === 'de' ? 'Elektron-Elektron-Streuung' : 'Electron-Electron Scattering'}</h5>
          <svg viewBox="0 0 200 160" className="feynman-svg">
            {/* incoming e- top-left */}
            <line x1="20" y1="20" x2="80" y2="60" stroke="#4488ff" strokeWidth="2" />
            {/* outgoing e- top-right */}
            <line x1="120" y1="60" x2="180" y2="20" stroke="#4488ff" strokeWidth="2" />
            {/* incoming e- bottom-left */}
            <line x1="20" y1="140" x2="80" y2="100" stroke="#4488ff" strokeWidth="2" />
            {/* outgoing e- bottom-right */}
            <line x1="120" y1="100" x2="180" y2="140" stroke="#4488ff" strokeWidth="2" />
            {/* photon (wavy line approximated with zigzag) */}
            <path d="M80,60 Q90,50 95,60 Q100,70 105,60 Q110,50 115,60 L120,60" fill="none" stroke="#ffff44" strokeWidth="2" />
            <path d="M80,100 Q90,90 95,100 Q100,110 105,100 Q110,90 115,100 L120,100" fill="none" stroke="#ffff44" strokeWidth="2" style={{ display: 'none' }} />
            {/* Vertical photon exchange */}
            <path d="M100,60 Q90,70 100,75 Q110,80 100,85 Q90,90 100,100" fill="none" stroke="#ffff44" strokeWidth="2.5" />
            {/* Labels */}
            <text x="10" y="16" fill="#4488ff" fontSize="11">e⁻</text>
            <text x="168" y="16" fill="#4488ff" fontSize="11">e⁻</text>
            <text x="10" y="152" fill="#4488ff" fontSize="11">e⁻</text>
            <text x="168" y="152" fill="#4488ff" fontSize="11">e⁻</text>
            <text x="108" y="84" fill="#ffff44" fontSize="11">{'\u03B3'}</text>
            {/* Arrows */}
            <polygon points="55,43 50,48 56,48" fill="#4488ff" />
            <polygon points="155,35 150,40 156,40" fill="#4488ff" />
            <polygon points="55,117 50,112 56,112" fill="#4488ff" />
            <polygon points="155,125 150,120 156,120" fill="#4488ff" />
          </svg>
          <p className="feynman-caption">
            {lang === 'de' ? 'Photon-Austausch (elektromagnetisch)' : 'Photon exchange (electromagnetic)'}
          </p>
        </div>

        {/* Beta decay (W boson) */}
        <div className="feynman-card">
          <h5>{lang === 'de' ? 'Beta-Zerfall' : 'Beta Decay'}</h5>
          <svg viewBox="0 0 200 160" className="feynman-svg">
            {/* neutron/down quark incoming */}
            <line x1="20" y1="80" x2="80" y2="80" stroke="#ff4444" strokeWidth="2" />
            {/* up quark outgoing */}
            <line x1="80" y1="80" x2="140" y2="30" stroke="#ff8844" strokeWidth="2" />
            {/* W boson */}
            <path d="M80,80 Q90,95 95,80 Q100,95 105,80 Q110,95 115,80 Q120,95 125,80 L130,100" fill="none" stroke="#44ff88" strokeWidth="2.5" />
            {/* electron */}
            <line x1="130" y1="100" x2="180" y2="80" stroke="#4488ff" strokeWidth="2" />
            {/* anti-neutrino */}
            <line x1="130" y1="100" x2="180" y2="140" stroke="#66aadd" strokeWidth="2" strokeDasharray="4,3" />
            {/* Labels */}
            <text x="8" y="75" fill="#ff4444" fontSize="11">d</text>
            <text x="130" y="25" fill="#ff8844" fontSize="11">u</text>
            <text x="100" y="115" fill="#44ff88" fontSize="11">W⁻</text>
            <text x="168" y="75" fill="#4488ff" fontSize="11">e⁻</text>
            <text x="162" y="150" fill="#66aadd" fontSize="11">{'\u03BD\u0304'}{'\u2091'}</text>
            {/* Arrows */}
            <polygon points="55,80 50,76 50,84" fill="#ff4444" />
          </svg>
          <p className="feynman-caption">
            {lang === 'de' ? 'W-Boson vermittelt schwache Kraft' : 'W boson mediates weak force'}
          </p>
        </div>

        {/* Quark interaction (gluon exchange) */}
        <div className="feynman-card">
          <h5>{lang === 'de' ? 'Quark-Wechselwirkung' : 'Quark Interaction'}</h5>
          <svg viewBox="0 0 200 160" className="feynman-svg">
            {/* incoming quark top */}
            <line x1="20" y1="30" x2="80" y2="50" stroke="#ff4444" strokeWidth="2" />
            {/* outgoing quark top */}
            <line x1="120" y1="50" x2="180" y2="30" stroke="#ff4444" strokeWidth="2" />
            {/* incoming quark bottom */}
            <line x1="20" y1="130" x2="80" y2="110" stroke="#ff8844" strokeWidth="2" />
            {/* outgoing quark bottom */}
            <line x1="120" y1="110" x2="180" y2="130" stroke="#ff8844" strokeWidth="2" />
            {/* gluon (coiled line) */}
            <path d="M100,50 Q85,60 100,65 Q115,70 100,75 Q85,80 100,85 Q115,90 100,95 Q85,100 100,110" fill="none" stroke="#ff44ff" strokeWidth="2.5" />
            {/* Labels */}
            <text x="10" y="26" fill="#ff4444" fontSize="11">q</text>
            <text x="172" y="26" fill="#ff4444" fontSize="11">q</text>
            <text x="10" y="142" fill="#ff8844" fontSize="11">q</text>
            <text x="172" y="142" fill="#ff8844" fontSize="11">q</text>
            <text x="108" y="84" fill="#ff44ff" fontSize="11">g</text>
            {/* Arrows */}
            <polygon points="55,42 50,47 56,47" fill="#ff4444" />
            <polygon points="155,35 150,40 156,40" fill="#ff4444" />
            <polygon points="55,118 50,113 56,113" fill="#ff8844" />
            <polygon points="155,125 150,120 156,120" fill="#ff8844" />
          </svg>
          <p className="feynman-caption">
            {lang === 'de' ? 'Gluon-Austausch (starke Kraft)' : 'Gluon exchange (strong force)'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ForcesInteractions() {
  const { lang } = useLang();

  return (
    <div className="forces-section">
      <h3>{lang === 'de' ? 'Die vier fundamentalen Kraefte' : 'The Four Fundamental Forces'}</h3>

      <div className="forces-table-wrapper">
        <table className="forces-table">
          <thead>
            <tr>
              <th>{lang === 'de' ? 'Kraft' : 'Force'}</th>
              <th>{lang === 'de' ? 'Austauschteilchen' : 'Carrier'}</th>
              <th>{lang === 'de' ? 'Wirkt auf' : 'Affects'}</th>
              <th>{lang === 'de' ? 'Rel. Staerke' : 'Rel. Strength'}</th>
              <th>{lang === 'de' ? 'Reichweite' : 'Range'}</th>
            </tr>
          </thead>
          <tbody>
            {FORCES.map((f, i) => (
              <tr key={i}>
                <td className="force-name">{lang === 'de' ? f.force_de : f.force_en}</td>
                <td>{lang === 'de' ? f.carrier_de : f.carrier_en}</td>
                <td>{lang === 'de' ? f.affects_de : f.affects_en}</td>
                <td className="mono">{f.relativeStrength}</td>
                <td className="mono">{f.range}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>{lang === 'de' ? 'Wechselwirkungsmatrix' : 'Interaction Matrix'}</h3>
      <p className="forces-hint">
        {lang === 'de'
          ? 'Welche Teilchen welche Kraefte spueren'
          : 'Which particles feel which forces'}
      </p>

      <div className="forces-table-wrapper">
        <table className="forces-table interaction-matrix">
          <thead>
            <tr>
              <th>{lang === 'de' ? 'Teilchen' : 'Particle'}</th>
              <th className="force-strong">{lang === 'de' ? 'Stark' : 'Strong'}</th>
              <th className="force-em">{lang === 'de' ? 'EM' : 'EM'}</th>
              <th className="force-weak">{lang === 'de' ? 'Schwach' : 'Weak'}</th>
              <th className="force-gravity">{lang === 'de' ? 'Gravitation' : 'Gravity'}</th>
            </tr>
          </thead>
          <tbody>
            {INTERACTION_MATRIX.map((row, i) => (
              <tr key={i}>
                <td>{lang === 'de' ? row.type_de : row.type_en}</td>
                <td className={row.strong ? 'yes' : 'no'}>{row.strong ? '\u2713' : '\u2717'}</td>
                <td className={row.em ? 'yes' : 'no'}>{row.em ? '\u2713' : '\u2717'}</td>
                <td className={row.weak ? 'yes' : 'no'}>{row.weak ? '\u2713' : '\u2717'}</td>
                <td className={row.gravity ? 'yes' : 'no'}>{row.gravity ? '\u2713' : '\u2717'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FeynmanDiagrams />
    </div>
  );
}
