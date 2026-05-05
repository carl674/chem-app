import { useState, useMemo } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import OrbitalSvg from './OrbitalSvg';

const SHAPE_LETTERS = ['s', 'p', 'd', 'f'] as const;

const QN_INFO = {
  n: {
    name_en: 'Principal Quantum Number (n)',
    name_de: 'Hauptquantenzahl (n)',
    desc_en: 'Determines the energy level/shell. Like the floor number in a building.',
    desc_de: 'Bestimmt die Energieebene/Schale. Wie die Stockwerksnummer.',
    analogy_en: 'Which neighborhood you live in - closer (n=1) or farther (n=4) from downtown (nucleus)',
    analogy_de: 'In welchem Stadtteil du wohnst - naeher (n=1) oder weiter (n=4) vom Zentrum (Kern)',
    determines_en: 'Size and energy of the orbital',
    determines_de: 'Groesse und Energie des Orbitals',
  },
  l: {
    name_en: 'Angular Momentum Quantum Number (l)',
    name_de: 'Nebenquantenzahl (l)',
    desc_en: 'Determines the SHAPE of the orbital. l=0 is a sphere (s), l=1 is a dumbbell (p), l=2 is a clover (d).',
    desc_de: 'Bestimmt die FORM des Orbitals. l=0 ist eine Kugel (s), l=1 ist eine Hantel (p), l=2 ist ein Kleeblatt (d).',
    analogy_en: 'The shape of your house - round (s), elongated (p), or multi-lobed (d, f)',
    analogy_de: 'Die Form deines Hauses - rund (s), laenglich (p), oder mehrlappig (d, f)',
    determines_en: 'Shape of the orbital',
    determines_de: 'Form des Orbitals',
  },
  ml: {
    name_en: 'Magnetic Quantum Number (ml)',
    name_de: 'Magnetische Quantenzahl (ml)',
    desc_en: 'Determines the ORIENTATION of the orbital in space.',
    desc_de: 'Bestimmt die AUSRICHTUNG des Orbitals im Raum.',
    analogy_en: 'Which direction your house faces - north, south, east, or west',
    analogy_de: 'In welche Richtung dein Haus zeigt - Nord, Sued, Ost oder West',
    determines_en: 'Orientation in space',
    determines_de: 'Ausrichtung im Raum',
  },
  ms: {
    name_en: 'Spin Quantum Number (ms)',
    name_de: 'Spinquantenzahl (ms)',
    desc_en: "The electron's spin - either 'up' (+1/2) or 'down' (-1/2).",
    desc_de: "Der Spin des Elektrons - entweder 'hoch' (+1/2) oder 'runter' (-1/2).",
    analogy_en: 'Like two people sharing a room - one on the top bunk (up), one on the bottom (down)',
    analogy_de: 'Wie zwei Personen in einem Zimmer - einer oben (hoch), einer unten (runter) im Etagenbett',
    determines_en: 'Spin direction',
    determines_de: 'Spinrichtung',
  },
};

function getOrbitalName(n: number, l: number, ml: number): string {
  const letter = SHAPE_LETTERS[l] || '?';
  if (l === 0) return `${n}${letter}`;
  if (l === 1) {
    const sub = ['y', 'z', 'x'];
    return `${n}p${sub[ml + 1] || ''}`;
  }
  if (l === 2) {
    const sub = ['xy', 'xz', 'yz', 'x\u00B2-y\u00B2', 'z\u00B2'];
    return `${n}d${sub[ml + 2] || ''}`;
  }
  return `${n}${letter}`;
}

function getOrbitalSvgType(l: number): 's' | 'p' | 'd' {
  if (l === 0) return 's';
  if (l === 1) return 'p';
  return 'd';
}

function getOrbitalVariant(l: number, ml: number): '' | 'x' | 'y' | 'z' | 'xy' | 'xz' | 'yz' | 'x2y2' | 'z2' {
  if (l === 1) {
    if (ml === -1) return 'x';
    if (ml === 0) return 'y';
    return 'z';
  }
  if (l === 2) {
    const variants = ['xy', 'xz', 'yz', 'x2y2', 'z2'] as const;
    return variants[ml + 2] || '';
  }
  return '';
}

export default function QuantumNumbers() {
  const { lang } = useLang();
  const [n, setN] = useState(2);
  const [l, setL] = useState(1);
  const [ml, setMl] = useState(0);
  const [ms, setMs] = useState(0.5);

  // Ensure l is valid when n changes
  const maxL = n - 1;
  const effectiveL = Math.min(l, maxL);

  // Ensure ml is valid
  const effectiveMl = Math.max(-effectiveL, Math.min(ml, effectiveL));

  const orbitalName = useMemo(() => getOrbitalName(n, effectiveL, effectiveMl), [n, effectiveL, effectiveMl]);
  const svgType = getOrbitalSvgType(effectiveL);
  const svgVariant = getOrbitalVariant(effectiveL, effectiveMl);

  const handleNChange = (newN: number) => {
    setN(newN);
    if (l >= newN) setL(newN - 1);
    const newMaxL = newN - 1;
    const newL = Math.min(l, newMaxL);
    if (Math.abs(ml) > newL) setMl(0);
  };

  const handleLChange = (newL: number) => {
    setL(newL);
    if (Math.abs(ml) > newL) setMl(0);
  };

  return (
    <div className="quantum-numbers">
      <div className="qn-intro">
        <p>
          {lang === 'de'
            ? 'Jedes Elektron in einem Atom wird durch 4 Quantenzahlen beschrieben - wie eine eindeutige Adresse. Spiel mit den Reglern, um zu sehen, was passiert!'
            : 'Every electron in an atom is described by 4 quantum numbers - like a unique address. Play with the sliders below to see what happens!'}
        </p>
      </div>

      <div className="qn-explorer">
        <div className="qn-controls">
          {/* n selector */}
          <div className="qn-control-group">
            <div className="qn-label">
              <strong>n</strong> = {n}
              <span className="qn-sublabel">{lang === 'de' ? QN_INFO.n.name_de : QN_INFO.n.name_en}</span>
            </div>
            <input
              type="range" min={1} max={4} value={n} step={1}
              onChange={(e) => handleNChange(Number(e.target.value))}
              className="qn-slider qn-slider-n"
            />
            <div className="qn-range-labels">
              {[1, 2, 3, 4].map((v) => (
                <span key={v} className={v === n ? 'active' : ''}>{v}</span>
              ))}
            </div>
          </div>

          {/* l selector */}
          <div className="qn-control-group">
            <div className="qn-label">
              <strong>l</strong> = {effectiveL}
              <span className="qn-sublabel">
                {SHAPE_LETTERS[effectiveL]} {lang === 'de' ? 'Orbital' : 'orbital'}
              </span>
            </div>
            <input
              type="range" min={0} max={maxL} value={effectiveL} step={1}
              onChange={(e) => handleLChange(Number(e.target.value))}
              className="qn-slider qn-slider-l"
            />
            <div className="qn-range-labels">
              {Array.from({ length: maxL + 1 }, (_, i) => (
                <span key={i} className={i === effectiveL ? 'active' : ''}>
                  {i} ({SHAPE_LETTERS[i]})
                </span>
              ))}
            </div>
          </div>

          {/* ml selector */}
          <div className="qn-control-group">
            <div className="qn-label">
              <strong>m<sub>l</sub></strong> = {effectiveMl}
              <span className="qn-sublabel">{lang === 'de' ? QN_INFO.ml.name_de : QN_INFO.ml.name_en}</span>
            </div>
            <input
              type="range" min={-effectiveL} max={effectiveL} value={effectiveMl} step={1}
              onChange={(e) => setMl(Number(e.target.value))}
              className="qn-slider qn-slider-ml"
              disabled={effectiveL === 0}
            />
            <div className="qn-range-labels">
              {Array.from({ length: 2 * effectiveL + 1 }, (_, i) => {
                const val = -effectiveL + i;
                return (
                  <span key={val} className={val === effectiveMl ? 'active' : ''}>
                    {val >= 0 ? `+${val}` : val}
                  </span>
                );
              })}
            </div>
          </div>

          {/* ms selector */}
          <div className="qn-control-group">
            <div className="qn-label">
              <strong>m<sub>s</sub></strong> = {ms > 0 ? '+1/2' : '-1/2'}
              <span className="qn-sublabel">{lang === 'de' ? QN_INFO.ms.name_de : QN_INFO.ms.name_en}</span>
            </div>
            <div className="qn-spin-toggle">
              <button
                className={ms > 0 ? 'active spin-up' : 'spin-up'}
                onClick={() => setMs(0.5)}
              >
                {'\u2191'} +1/2
              </button>
              <button
                className={ms < 0 ? 'active spin-down' : 'spin-down'}
                onClick={() => setMs(-0.5)}
              >
                {'\u2193'} -1/2
              </button>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="qn-visualization">
          <div className="qn-orbital-display">
            <OrbitalSvg type={svgType} name={orbitalName} size={200} variant={svgVariant} nodes={n - effectiveL - 1} />
            <div className="qn-orbital-name">{orbitalName}</div>
            <div className="qn-orbital-shape">
              {effectiveL === 0 && (lang === 'de' ? 'Kugelform' : 'Sphere shape')}
              {effectiveL === 1 && (lang === 'de' ? 'Hantelform' : 'Dumbbell shape')}
              {effectiveL === 2 && (lang === 'de' ? 'Kleeblattform' : 'Clover shape')}
              {effectiveL === 3 && (lang === 'de' ? 'Komplexe Form' : 'Complex shape')}
            </div>
            <div className="qn-address-card">
              <div className="qn-address-title">
                {lang === 'de' ? 'Elektronen-Adresse' : 'Electron Address'}
              </div>
              <div className="qn-address-values">
                <span className="qn-addr n">n={n}</span>
                <span className="qn-addr l">l={effectiveL}</span>
                <span className="qn-addr ml">m<sub>l</sub>={effectiveMl}</span>
                <span className="qn-addr ms">m<sub>s</sub>={ms > 0 ? '+1/2' : '-1/2'}</span>
              </div>
              <div className="qn-address-meaning">
                {lang === 'de'
                  ? `Schale ${n}, ${SHAPE_LETTERS[effectiveL]}-Orbital, Spin ${ms > 0 ? 'hoch' : 'runter'}`
                  : `Shell ${n}, ${SHAPE_LETTERS[effectiveL]} orbital, spin ${ms > 0 ? 'up' : 'down'}`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info cards for each quantum number */}
      <div className="qn-info-cards">
        {(Object.keys(QN_INFO) as Array<keyof typeof QN_INFO>).map((key) => {
          const info = QN_INFO[key];
          return (
            <div key={key} className={`qn-info-card qn-info-${key}`}>
              <h4>{lang === 'de' ? info.name_de : info.name_en}</h4>
              <p>{lang === 'de' ? info.desc_de : info.desc_en}</p>
              <div className="qn-info-determines">
                <strong>{lang === 'de' ? 'Bestimmt: ' : 'Determines: '}</strong>
                {lang === 'de' ? info.determines_de : info.determines_en}
              </div>
              <div className="concept-analogy">
                <span className="analogy-icon">{'\u{1F4A1}'}</span>
                <span>{lang === 'de' ? info.analogy_de : info.analogy_en}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
