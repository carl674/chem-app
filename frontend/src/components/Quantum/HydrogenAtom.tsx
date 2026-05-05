import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';

interface Level {
  n: number;
  energy_ev: number;
  shell: string;
  max_electrons: number;
}

interface Transition {
  from_n: number;
  to_n: number;
  wavelength_nm: number;
  color: string;
  name: string;
  name_de: string;
}

const LEVELS: Level[] = [
  { n: 1, energy_ev: -13.6, shell: 'K', max_electrons: 2 },
  { n: 2, energy_ev: -3.4, shell: 'L', max_electrons: 8 },
  { n: 3, energy_ev: -1.51, shell: 'M', max_electrons: 18 },
  { n: 4, energy_ev: -0.85, shell: 'N', max_electrons: 32 },
  { n: 5, energy_ev: -0.54, shell: 'O', max_electrons: 50 },
  { n: 6, energy_ev: -0.38, shell: 'P', max_electrons: 72 },
];

const TRANSITIONS: Transition[] = [
  { from_n: 3, to_n: 2, wavelength_nm: 656.3, color: '#ff0000', name: 'H-alpha', name_de: 'H-alpha' },
  { from_n: 4, to_n: 2, wavelength_nm: 486.1, color: '#00ccff', name: 'H-beta', name_de: 'H-beta' },
  { from_n: 5, to_n: 2, wavelength_nm: 434.0, color: '#4400cc', name: 'H-gamma', name_de: 'H-gamma' },
  { from_n: 6, to_n: 2, wavelength_nm: 410.2, color: '#440088', name: 'H-delta', name_de: 'H-delta' },
];

// Map energy to Y coordinate in SVG. More negative = lower on diagram.
function energyToY(ev: number): number {
  // Range: -13.6 to 0, map to y range 380 (bottom) to 40 (top)
  const minE = -14;
  const maxE = 0;
  const minY = 40;
  const maxY = 380;
  return maxY - ((ev - minE) / (maxE - minE)) * (maxY - minY);
}

export default function HydrogenAtom() {
  const { lang } = useLang();
  const [activeTransition, setActiveTransition] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);

  const handleTransitionClick = (idx: number) => {
    setActiveTransition(idx);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 1200);
  };

  const svgWidth = 600;
  const svgHeight = 430;
  const levelX1 = 120;
  const levelX2 = 380;

  return (
    <div className="hydrogen-atom">
      <div className="hydrogen-intro">
        <p>
          {lang === 'de'
            ? 'Das Wasserstoffatom hat die einfachste Elektronenstruktur: nur 1 Elektron! Die Energieebenen sind wie Treppenstufen - und wenn das Elektron "springt", wird Licht ausgesendet.'
            : 'The hydrogen atom has the simplest electron structure: just 1 electron! The energy levels are like stair steps - and when the electron "jumps" down, light is emitted.'}
        </p>
      </div>

      <div className="hydrogen-layout">
        <div className="hydrogen-diagram">
          <svg width={svgWidth} height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="hydrogen-svg">
            {/* Y-axis label */}
            <text x="15" y={svgHeight / 2} transform={`rotate(-90 15 ${svgHeight / 2})`} textAnchor="middle" fill="#888" fontSize="13">
              {lang === 'de' ? 'Energie (eV)' : 'Energy (eV)'}
            </text>

            {/* Energy levels */}
            {LEVELS.map((lev) => {
              const y = energyToY(lev.energy_ev);
              return (
                <g key={lev.n}>
                  <line x1={levelX1} y1={y} x2={levelX2} y2={y} stroke="#445" strokeWidth="2" />
                  {/* n label */}
                  <text x={levelX1 - 10} y={y + 5} textAnchor="end" fill="#00d4ff" fontSize="14" fontWeight="bold">
                    n={lev.n}
                  </text>
                  {/* Energy value */}
                  <text x={levelX2 + 10} y={y + 5} textAnchor="start" fill="#aaa" fontSize="12">
                    {lev.energy_ev} eV
                  </text>
                  {/* Shell name */}
                  <text x={levelX2 + 80} y={y + 5} textAnchor="start" fill="#666" fontSize="11">
                    ({lev.shell})
                  </text>
                </g>
              );
            })}

            {/* Active transition arrow */}
            {activeTransition !== null && (() => {
              const tr = TRANSITIONS[activeTransition];
              const fromY = energyToY(LEVELS.find((l) => l.n === tr.from_n)!.energy_ev);
              const toY = energyToY(LEVELS.find((l) => l.n === tr.to_n)!.energy_ev);
              const midX = (levelX1 + levelX2) / 2;
              return (
                <g>
                  {/* Arrow line */}
                  <line
                    x1={midX}
                    y1={fromY}
                    x2={midX}
                    y2={toY}
                    stroke={tr.color}
                    strokeWidth="3"
                    className={animating ? 'hydrogen-arrow-anim' : ''}
                    markerEnd="url(#arrowhead)"
                  />
                  {/* Photon squiggle */}
                  <g className={animating ? 'photon-anim' : ''}>
                    <text
                      x={midX + 30}
                      y={(fromY + toY) / 2}
                      fill={tr.color}
                      fontSize="22"
                      className="photon-wave"
                    >
                      {'~'}
                    </text>
                    <text
                      x={midX + 48}
                      y={(fromY + toY) / 2 + 5}
                      fill={tr.color}
                      fontSize="11"
                      fontWeight="bold"
                    >
                      {tr.wavelength_nm} nm
                    </text>
                  </g>
                  {/* Arrowhead definition */}
                  <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill={tr.color} />
                    </marker>
                  </defs>
                </g>
              );
            })()}

            {/* Ionization label at top */}
            <text x={(levelX1 + levelX2) / 2} y="25" textAnchor="middle" fill="#555" fontSize="11">
              {lang === 'de' ? '0 eV = Ionisation (Elektron frei)' : '0 eV = Ionization (electron free)'}
            </text>
            <line x1={levelX1} y1={energyToY(0)} x2={levelX2} y2={energyToY(0)} stroke="#333" strokeWidth="1" strokeDasharray="6 4" />
          </svg>
        </div>

        {/* Transition buttons */}
        <div className="hydrogen-transitions">
          <h4>
            {lang === 'de' ? 'Balmer-Serie (sichtbares Licht)' : 'Balmer Series (visible light)'}
          </h4>
          <p className="hydrogen-trans-hint">
            {lang === 'de'
              ? 'Klicke auf einen Uebergang, um zu sehen, welches Licht ausgesendet wird!'
              : 'Click a transition to see what color of light is emitted!'}
          </p>
          {TRANSITIONS.map((tr, idx) => (
            <button
              key={idx}
              className={`hydrogen-trans-btn ${activeTransition === idx ? 'active' : ''}`}
              onClick={() => handleTransitionClick(idx)}
              style={{ '--trans-color': tr.color } as React.CSSProperties}
            >
              <span className="trans-arrow">n={tr.from_n} {'\u2192'} n={tr.to_n}</span>
              <span className="trans-name">{lang === 'de' ? tr.name_de : tr.name}</span>
              <span className="trans-wavelength">{tr.wavelength_nm} nm</span>
              <span className="trans-color-dot" style={{ background: tr.color }} />
            </button>
          ))}

          {activeTransition !== null && (
            <div className="hydrogen-trans-info">
              <div
                className="trans-color-swatch"
                style={{ background: TRANSITIONS[activeTransition].color }}
              />
              <p>
                {lang === 'de'
                  ? `Wenn das Elektron von n=${TRANSITIONS[activeTransition].from_n} auf n=${TRANSITIONS[activeTransition].to_n} faellt, wird ein Photon mit ${TRANSITIONS[activeTransition].wavelength_nm} nm Wellenlaenge ausgesendet.`
                  : `When the electron falls from n=${TRANSITIONS[activeTransition].from_n} to n=${TRANSITIONS[activeTransition].to_n}, a photon with wavelength ${TRANSITIONS[activeTransition].wavelength_nm} nm is emitted.`}
              </p>
              <p className="trans-fun-fact">
                {lang === 'de'
                  ? 'Das ist genau die Farbe, die du siehst, wenn du durch ein Prisma auf leuchtendes Wasserstoffgas schaust!'
                  : "That's exactly the color you see when looking at glowing hydrogen gas through a prism!"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
