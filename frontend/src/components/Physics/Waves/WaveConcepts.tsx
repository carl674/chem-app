import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

interface WaveConcept {
  id: string;
  title_en: string;
  title_de: string;
  explanation_en: string;
  explanation_de: string;
  formula?: string;
  diagram: 'transverse' | 'longitudinal' | 'superposition' | 'standing' | 'doppler' | 'sound' | 'emwave' | 'emspectrum' | 'properties';
}

const CONCEPTS: WaveConcept[] = [
  {
    id: 'what_is_wave',
    title_en: 'What is a Wave?',
    title_de: 'Was ist eine Welle?',
    explanation_en: 'A wave is a disturbance that transfers energy from one place to another WITHOUT transferring matter. There are two main types: TRANSVERSE waves (particles move perpendicular to wave direction, like a rope) and LONGITUDINAL waves (particles move parallel to wave direction, like sound in air with compressions and rarefactions).',
    explanation_de: 'Eine Welle ist eine Stoerung, die Energie von einem Ort zum anderen uebertraegt, OHNE Materie zu transportieren. Es gibt zwei Haupttypen: TRANSVERSALWELLEN (Teilchen bewegen sich senkrecht zur Wellenrichtung, wie ein Seil) und LONGITUDINALWELLEN (Teilchen bewegen sich parallel zur Wellenrichtung, wie Schall in Luft mit Verdichtungen und Verduennungen).',
    diagram: 'transverse',
  },
  {
    id: 'properties',
    title_en: 'Wavelength, Frequency, Amplitude & Period',
    title_de: 'Wellenlaenge, Frequenz, Amplitude & Periode',
    explanation_en: 'WAVELENGTH (lambda): distance between two consecutive identical points (crest to crest). FREQUENCY (f): number of complete waves per second, measured in Hz. AMPLITUDE (A): maximum displacement from equilibrium. PERIOD (T): time for one complete cycle. T = 1/f.',
    explanation_de: 'WELLENLAENGE (Lambda): Abstand zwischen zwei aufeinanderfolgenden identischen Punkten (Wellenberg zu Wellenberg). FREQUENZ (f): Anzahl vollstaendiger Wellen pro Sekunde, gemessen in Hz. AMPLITUDE (A): maximale Auslenkung von der Ruhelage. PERIODE (T): Zeit fuer einen vollstaendigen Zyklus. T = 1/f.',
    formula: 'T = 1/f',
    diagram: 'properties',
  },
  {
    id: 'wave_speed',
    title_en: 'Wave Speed',
    title_de: 'Wellengeschwindigkeit',
    explanation_en: 'The speed of a wave equals its frequency times its wavelength: v = f * lambda. This is the fundamental wave equation. For example, sound in air at 20C travels at about 343 m/s. If a sound wave has frequency 440 Hz (concert A), its wavelength is 343/440 = 0.78 m.',
    explanation_de: 'Die Geschwindigkeit einer Welle ist das Produkt aus Frequenz und Wellenlaenge: v = f * Lambda. Dies ist die fundamentale Wellengleichung. Zum Beispiel breitet sich Schall in Luft bei 20 Grad C mit etwa 343 m/s aus. Hat eine Schallwelle die Frequenz 440 Hz (Kammerton A), ist ihre Wellenlaenge 343/440 = 0,78 m.',
    formula: 'v = f * lambda',
    diagram: 'transverse',
  },
  {
    id: 'superposition',
    title_en: 'Superposition & Interference',
    title_de: 'Superposition & Interferenz',
    explanation_en: 'When two waves meet, their displacements ADD together (principle of superposition). CONSTRUCTIVE interference: waves in phase add up to larger amplitude. DESTRUCTIVE interference: waves out of phase (180 degrees) cancel each other. Noise-cancelling headphones use destructive interference!',
    explanation_de: 'Wenn zwei Wellen aufeinandertreffen, ADDIEREN sich ihre Auslenkungen (Superpositionsprinzip). KONSTRUKTIVE Interferenz: gleichphasige Wellen addieren sich zu groesserer Amplitude. DESTRUKTIVE Interferenz: gegenphasige Wellen (180 Grad) loeschen sich aus. Noise-Cancelling-Kopfhoerer nutzen destruktive Interferenz!',
    diagram: 'superposition',
  },
  {
    id: 'standing',
    title_en: 'Standing Waves & Resonance',
    title_de: 'Stehende Wellen & Resonanz',
    explanation_en: 'When a wave reflects back on itself, it can form a STANDING WAVE - a pattern that appears to stay in place. NODES are points of zero displacement (destructive interference). ANTINODES are points of maximum displacement (constructive interference). Resonance occurs when the driving frequency matches a natural frequency of the system.',
    explanation_de: 'Wenn eine Welle reflektiert wird, kann eine STEHENDE WELLE entstehen - ein Muster, das stationaer erscheint. KNOTEN sind Punkte ohne Auslenkung (destruktive Interferenz). SCHWINGUNGSBAEUCHE sind Punkte maximaler Auslenkung (konstruktive Interferenz). Resonanz tritt auf, wenn die Anregungsfrequenz mit einer Eigenfrequenz des Systems uebereinstimmt.',
    diagram: 'standing',
  },
  {
    id: 'doppler',
    title_en: 'Doppler Effect',
    title_de: 'Dopplereffekt',
    explanation_en: 'When a wave source moves TOWARD you, the waves get compressed (shorter wavelength, higher frequency/pitch). When it moves AWAY, waves get stretched (longer wavelength, lower frequency/pitch). This is why an ambulance siren sounds higher as it approaches and lower as it recedes. It also works with light: redshift (moving away) and blueshift (approaching).',
    explanation_de: 'Wenn sich eine Wellenquelle AUF dich ZU bewegt, werden die Wellen gestaucht (kuerzere Wellenlaenge, hoehere Frequenz/Tonhoehe). Bewegt sie sich WEG, werden die Wellen gestreckt (laengere Wellenlaenge, niedrigere Frequenz/Tonhoehe). Deshalb klingt eine Krankenwagen-Sirene hoeher wenn sie naeher kommt und tiefer wenn sie sich entfernt. Funktioniert auch mit Licht: Rotverschiebung (entfernt sich) und Blauverschiebung (naehert sich).',
    diagram: 'doppler',
  },
  {
    id: 'sound',
    title_en: 'Sound Waves',
    title_de: 'Schallwellen',
    explanation_en: 'Sound is a LONGITUDINAL wave - compressions and rarefactions of air molecules. Speed of sound in air at 20C is about 343 m/s. Sound needs a medium (cannot travel in vacuum). Frequency determines pitch (20 Hz - 20,000 Hz for human hearing). Amplitude determines loudness (measured in decibels, dB).',
    explanation_de: 'Schall ist eine LONGITUDINALWELLE - Verdichtungen und Verduennungen von Luftmolekuelen. Schallgeschwindigkeit in Luft bei 20 Grad C ist etwa 343 m/s. Schall braucht ein Medium (kann sich nicht im Vakuum ausbreiten). Die Frequenz bestimmt die Tonhoehe (20 Hz - 20.000 Hz fuer menschliches Hoeren). Die Amplitude bestimmt die Lautstaerke (gemessen in Dezibel, dB).',
    diagram: 'sound',
  },
  {
    id: 'em_wave',
    title_en: 'Light as Electromagnetic Wave',
    title_de: 'Licht als elektromagnetische Welle',
    explanation_en: 'Light is a TRANSVERSE wave made of oscillating electric and magnetic fields perpendicular to each other and to the direction of travel. It does NOT need a medium - it can travel through vacuum. Speed of light in vacuum: c = 3 x 10^8 m/s. All EM waves travel at speed c in vacuum.',
    explanation_de: 'Licht ist eine TRANSVERSALWELLE aus oszillierenden elektrischen und magnetischen Feldern, die senkrecht zueinander und zur Ausbreitungsrichtung stehen. Es braucht KEIN Medium - es kann sich im Vakuum ausbreiten. Lichtgeschwindigkeit im Vakuum: c = 3 x 10^8 m/s. Alle EM-Wellen bewegen sich im Vakuum mit Geschwindigkeit c.',
    diagram: 'emwave',
  },
  {
    id: 'em_spectrum',
    title_en: 'The Electromagnetic Spectrum',
    title_de: 'Das elektromagnetische Spektrum',
    explanation_en: 'The EM spectrum ranges from radio waves (longest wavelength, lowest frequency/energy) to gamma rays (shortest wavelength, highest frequency/energy). Order: Radio > Microwave > Infrared > Visible Light > Ultraviolet > X-rays > Gamma rays. Visible light is just a tiny sliver (380-700 nm) - from violet (short wavelength) to red (long wavelength).',
    explanation_de: 'Das EM-Spektrum reicht von Radiowellen (laengste Wellenlaenge, niedrigste Frequenz/Energie) bis Gammastrahlen (kuerzeste Wellenlaenge, hoechste Frequenz/Energie). Reihenfolge: Radio > Mikrowelle > Infrarot > Sichtbares Licht > Ultraviolett > Roentgenstrahlen > Gammastrahlen. Sichtbares Licht ist nur ein winziger Ausschnitt (380-700 nm) - von Violett (kurze Wellenlaenge) bis Rot (lange Wellenlaenge).',
    diagram: 'emspectrum',
  },
];

function TransverseDiagram() {
  const w = 500, h = 160, cy = 80, amp = 50, wl = 120;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      <line x1={0} y1={cy} x2={w} y2={cy} stroke="#445" strokeWidth={1} strokeDasharray="4,4" />
      <polyline
        fill="none"
        stroke="#00d4ff"
        strokeWidth={2.5}
        points={Array.from({ length: w }, (_, x) => {
          const y = cy - amp * Math.sin((2 * Math.PI * x) / wl);
          return `${x},${y}`;
        }).join(' ')}
      />
      {/* Arrow showing wave direction */}
      <polygon points={`${w - 20},${cy - 8} ${w},${cy} ${w - 20},${cy + 8}`} fill="#ff6b6b" />
      <text x={w - 60} y={cy - 15} fill="#ff6b6b" fontSize="11">v</text>
      {/* Particle motion arrow */}
      <line x1={60} y1={cy - amp - 10} x2={60} y2={cy + amp + 10} stroke="#ffd93d" strokeWidth={1.5} markerEnd="url(#arrowY)" markerStart="url(#arrowYUp)" />
      <text x={70} y={cy - amp - 5} fill="#ffd93d" fontSize="10">particle motion</text>
      <defs>
        <marker id="arrowY" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#ffd93d" /></marker>
        <marker id="arrowYUp" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse"><path d="M0,0 L6,3 L0,6" fill="#ffd93d" /></marker>
      </defs>
    </svg>
  );
}

function LongitudinalDiagram() {
  const w = 500, h = 80;
  const lines: { x: number; opacity: number }[] = [];
  for (let i = 0; i < 60; i++) {
    const baseX = (i / 60) * w;
    const offset = 12 * Math.sin((2 * Math.PI * i) / 15);
    lines.push({ x: baseX + offset, opacity: 0.4 + 0.6 * (1 - Math.abs(Math.sin((2 * Math.PI * i) / 15))) });
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      {lines.map((l, i) => (
        <line key={i} x1={l.x} y1={10} x2={l.x} y2={70} stroke="#00d4ff" strokeWidth={2} opacity={l.opacity} />
      ))}
      <text x={80} y={75} fill="#ffd93d" fontSize="10">compression</text>
      <text x={220} y={75} fill="#aab" fontSize="10">rarefaction</text>
    </svg>
  );
}

function PropertiesDiagram() {
  const w = 500, h = 200, cy = 100, amp = 60, wl = 150;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      <line x1={0} y1={cy} x2={w} y2={cy} stroke="#445" strokeWidth={1} strokeDasharray="4,4" />
      <polyline
        fill="none"
        stroke="#00d4ff"
        strokeWidth={2.5}
        points={Array.from({ length: w }, (_, x) => {
          const y = cy - amp * Math.sin((2 * Math.PI * x) / wl);
          return `${x},${y}`;
        }).join(' ')}
      />
      {/* Wavelength arrow */}
      <line x1={wl * 0.25} y1={cy - amp - 20} x2={wl * 1.25} y2={cy - amp - 20} stroke="#ff6b6b" strokeWidth={1.5} markerEnd="url(#arrR)" markerStart="url(#arrL)" />
      <text x={wl * 0.55} y={cy - amp - 25} fill="#ff6b6b" fontSize="12" textAnchor="middle">lambda</text>
      {/* Amplitude arrow */}
      <line x1={wl * 0.25} y1={cy} x2={wl * 0.25} y2={cy - amp} stroke="#ffd93d" strokeWidth={1.5} markerEnd="url(#arrU)" />
      <text x={wl * 0.25 + 8} y={cy - amp / 2} fill="#ffd93d" fontSize="11">A</text>
      <defs>
        <marker id="arrR" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#ff6b6b" /></marker>
        <marker id="arrL" markerWidth="6" markerHeight="6" refX="0" refY="3" orient="auto-start-reverse"><path d="M6,0 L0,3 L6,6" fill="#ff6b6b" /></marker>
        <marker id="arrU" markerWidth="6" markerHeight="6" refX="3" refY="0" orient="auto"><path d="M0,6 L3,0 L6,6" fill="#ffd93d" /></marker>
      </defs>
    </svg>
  );
}

function SuperpositionDiagram() {
  const w = 500, h = 200, cy = 100, amp = 30, wl = 100;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      <line x1={0} y1={cy} x2={w} y2={cy} stroke="#445" strokeWidth={1} strokeDasharray="4,4" />
      {/* Wave 1 */}
      <polyline fill="none" stroke="#00d4ff" strokeWidth={1.5} opacity={0.6}
        points={Array.from({ length: w }, (_, x) => `${x},${cy - amp * Math.sin((2 * Math.PI * x) / wl)}`).join(' ')} />
      {/* Wave 2 (in phase) */}
      <polyline fill="none" stroke="#ff6b6b" strokeWidth={1.5} opacity={0.6}
        points={Array.from({ length: w }, (_, x) => `${x},${cy - amp * Math.sin((2 * Math.PI * x) / wl)}`).join(' ')} />
      {/* Resultant (constructive) */}
      <polyline fill="none" stroke="#51cf66" strokeWidth={2.5}
        points={Array.from({ length: w }, (_, x) => `${x},${cy - 2 * amp * Math.sin((2 * Math.PI * x) / wl)}`).join(' ')} />
      <text x={10} y={20} fill="#51cf66" fontSize="11">Constructive: A1 + A2</text>
    </svg>
  );
}

function StandingWaveDiagram() {
  const w = 500, h = 160, cy = 80, amp = 50;
  const n = 4; // number of half-wavelengths
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      <line x1={0} y1={cy} x2={w} y2={cy} stroke="#445" strokeWidth={1} strokeDasharray="4,4" />
      {/* Envelope */}
      <polyline fill="none" stroke="#00d4ff" strokeWidth={2} opacity={0.7}
        points={Array.from({ length: w }, (_, x) => `${x},${cy - amp * Math.abs(Math.sin((n * Math.PI * x) / w))}`).join(' ')} />
      <polyline fill="none" stroke="#00d4ff" strokeWidth={2} opacity={0.7}
        points={Array.from({ length: w }, (_, x) => `${x},${cy + amp * Math.abs(Math.sin((n * Math.PI * x) / w))}`).join(' ')} />
      {/* Nodes */}
      {Array.from({ length: n + 1 }, (_, i) => {
        const nx = (i * w) / n;
        return <g key={i}>
          <circle cx={nx} cy={cy} r={4} fill="#ff6b6b" />
          <text x={nx} y={cy + 20} fill="#ff6b6b" fontSize="9" textAnchor="middle">N</text>
        </g>;
      })}
      {/* Antinodes */}
      {Array.from({ length: n }, (_, i) => {
        const ax = ((i + 0.5) * w) / n;
        return <text key={i} x={ax} y={cy - amp - 5} fill="#ffd93d" fontSize="9" textAnchor="middle">AN</text>;
      })}
      <text x={10} y={15} fill="#aab" fontSize="10">N = Node, AN = Antinode</text>
    </svg>
  );
}

function DopplerDiagram() {
  const w = 500, h = 200, cx = 200, centerY = 100;
  const circles = [20, 45, 70, 95, 120];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      {circles.map((r, i) => (
        <ellipse key={i} cx={cx - i * 8} cy={centerY} rx={r} ry={r} fill="none" stroke="#00d4ff" strokeWidth={1.2} opacity={0.3 + i * 0.12} />
      ))}
      {/* Source */}
      <circle cx={cx} cy={centerY} r={8} fill="#ff6b6b" />
      <polygon points={`${cx + 12},${centerY - 5} ${cx + 25},${centerY} ${cx + 12},${centerY + 5}`} fill="#ff6b6b" />
      <text x={cx + 30} y={centerY + 4} fill="#ff6b6b" fontSize="11">v</text>
      {/* Labels */}
      <text x={30} y={25} fill="#ffd93d" fontSize="11">Compressed (higher f)</text>
      <text x={320} y={25} fill="#8899aa" fontSize="11">Stretched (lower f)</text>
    </svg>
  );
}

function SoundDiagram() {
  const w = 500, h = 100;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      {/* Speaker icon */}
      <rect x={10} y={35} width={20} height={30} rx={2} fill="#8899aa" />
      <polygon points="30,30 55,15 55,85 30,65" fill="#8899aa" />
      {/* Sound waves */}
      {[1, 2, 3, 4].map(i => (
        <path key={i} d={`M ${60 + i * 30},${50 - i * 12} Q ${70 + i * 30},50 ${60 + i * 30},${50 + i * 12}`}
          fill="none" stroke="#00d4ff" strokeWidth={2} opacity={1 - i * 0.2} />
      ))}
      <text x={200} y={30} fill="#aab" fontSize="11">v = 343 m/s (in air at 20 C)</text>
      <text x={200} y={50} fill="#aab" fontSize="11">Human hearing: 20 Hz - 20,000 Hz</text>
      <text x={200} y={70} fill="#aab" fontSize="11">Needs a medium (no sound in vacuum)</text>
    </svg>
  );
}

function EMWaveDiagram() {
  const w = 500, h = 200, cy = 100, amp = 60, wl = 120;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      {/* Direction of propagation */}
      <line x1={0} y1={cy} x2={w} y2={cy} stroke="#445" strokeWidth={1} strokeDasharray="4,4" />
      {/* E field (vertical) */}
      <polyline fill="none" stroke="#00d4ff" strokeWidth={2}
        points={Array.from({ length: w }, (_, x) => `${x},${cy - amp * Math.sin((2 * Math.PI * x) / wl)}`).join(' ')} />
      {/* B field (shown as smaller, offset to suggest depth) */}
      <polyline fill="none" stroke="#ff6b6b" strokeWidth={2} opacity={0.7}
        points={Array.from({ length: w }, (_, x) => `${x},${cy - 0.4 * amp * Math.cos((2 * Math.PI * x) / wl)}`).join(' ')} />
      <text x={10} y={20} fill="#00d4ff" fontSize="11">E field</text>
      <text x={10} y={35} fill="#ff6b6b" fontSize="11">B field</text>
      <text x={350} y={190} fill="#aab" fontSize="11">c = 3 x 10^8 m/s</text>
    </svg>
  );
}

function EMSpectrumMiniDiagram() {
  const w = 500, h = 60;
  const bands = [
    { label: 'Radio', color: '#ff4444', w: 80 },
    { label: 'MW', color: '#ff8844', w: 50 },
    { label: 'IR', color: '#ffaa44', w: 50 },
    { label: 'Vis', color: 'url(#rainbow)', w: 40 },
    { label: 'UV', color: '#8844ff', w: 50 },
    { label: 'X-ray', color: '#4488ff', w: 50 },
    { label: 'Gamma', color: '#44ffaa', w: 60 },
  ];
  let x = 20;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="wave-diagram-svg">
      <defs>
        <linearGradient id="rainbow">
          <stop offset="0%" stopColor="#8b00ff" />
          <stop offset="20%" stopColor="#0000ff" />
          <stop offset="40%" stopColor="#00ff00" />
          <stop offset="60%" stopColor="#ffff00" />
          <stop offset="80%" stopColor="#ff8800" />
          <stop offset="100%" stopColor="#ff0000" />
        </linearGradient>
      </defs>
      {bands.map((b, i) => {
        const bx = x;
        x += b.w + 4;
        return <g key={i}>
          <rect x={bx} y={15} width={b.w} height={25} rx={3} fill={b.color} opacity={0.7} />
          <text x={bx + b.w / 2} y={32} fill="#fff" fontSize="9" textAnchor="middle" fontWeight="bold">{b.label}</text>
        </g>;
      })}
      <text x={20} y={55} fill="#aab" fontSize="9">long wavelength / low energy</text>
      <text x={350} y={55} fill="#aab" fontSize="9">short wavelength / high energy</text>
      <text x={20} y={12} fill="#667" fontSize="9">low frequency</text>
      <text x={370} y={12} fill="#667" fontSize="9">high frequency</text>
    </svg>
  );
}

function getDiagram(type: WaveConcept['diagram']) {
  switch (type) {
    case 'transverse': return <TransverseDiagram />;
    case 'longitudinal': return <LongitudinalDiagram />;
    case 'properties': return <PropertiesDiagram />;
    case 'superposition': return <SuperpositionDiagram />;
    case 'standing': return <StandingWaveDiagram />;
    case 'doppler': return <DopplerDiagram />;
    case 'sound': return <SoundDiagram />;
    case 'emwave': return <EMWaveDiagram />;
    case 'emspectrum': return <EMSpectrumMiniDiagram />;
  }
}

export default function WaveConcepts() {
  const { lang } = useLang();
  const [expanded, setExpanded] = useState<string | null>(CONCEPTS[0].id);

  return (
    <div className="wave-concepts">
      {CONCEPTS.map(c => {
        const isOpen = expanded === c.id;
        return (
          <div key={c.id} className={`wave-concept-card ${isOpen ? 'open' : ''}`}
            onClick={() => setExpanded(isOpen ? null : c.id)}>
            <div className="wave-concept-header">
              <span className="wave-concept-toggle">{isOpen ? '\u25BC' : '\u25B6'}</span>
              <h3>{lang === 'de' ? c.title_de : c.title_en}</h3>
            </div>
            {isOpen && (
              <div className="wave-concept-body">
                <p>{lang === 'de' ? c.explanation_de : c.explanation_en}</p>
                {c.formula && <div className="wave-formula-badge">{c.formula}</div>}
                <div className="wave-diagram-container">
                  {getDiagram(c.diagram)}
                  {c.id === 'what_is_wave' && (
                    <div style={{ marginTop: '0.5rem' }}>
                      <p style={{ color: '#aab', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                        {lang === 'de' ? 'Longitudinalwelle:' : 'Longitudinal wave:'}
                      </p>
                      <LongitudinalDiagram />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
