import { useLang } from '../../i18n/LanguageContext';

interface Concept {
  id: string;
  name_en: string;
  name_de: string;
  explanation_en: string;
  explanation_de: string;
  analogy_en?: string;
  analogy_de?: string;
  formula?: string;
  difficulty: string;
}

const CONCEPTS: Concept[] = [
  {
    id: 'wave_particle',
    name_en: 'Wave-Particle Duality',
    name_de: 'Welle-Teilchen-Dualismus',
    explanation_en: "Electrons behave BOTH as particles AND as waves. It's weird, but it's how nature works! When we shoot electrons through two slits, they create an interference pattern - just like waves in water. But when we detect them, each electron hits as a single point - like a particle.",
    explanation_de: "Elektronen verhalten sich SOWOHL als Teilchen ALS AUCH als Wellen. Es ist seltsam, aber so funktioniert die Natur! Wenn wir Elektronen durch zwei Spalte schiessen, erzeugen sie ein Interferenzmuster - wie Wellen im Wasser. Aber wenn wir sie messen, trifft jedes Elektron als einzelner Punkt - wie ein Teilchen.",
    analogy_en: "Imagine a cat that's both sitting AND standing at the same time - until you look at it. That's quantum mechanics!",
    analogy_de: 'Stell dir eine Katze vor die gleichzeitig sitzt UND steht - bis du hinschaust. Das ist Quantenmechanik!',
    difficulty: 'beginner',
  },
  {
    id: 'uncertainty',
    name_en: 'Heisenberg Uncertainty Principle',
    name_de: 'Heisenbergsche Unschaerferelation',
    explanation_en: "You can NEVER know both the exact position AND exact speed of an electron at the same time. The more precisely you know where it is, the less you know how fast it's moving, and vice versa. This isn't a limitation of our instruments - it's a fundamental law of nature!",
    explanation_de: 'Du kannst NIEMALS gleichzeitig den genauen Ort UND die genaue Geschwindigkeit eines Elektrons wissen. Je genauer du weisst wo es ist, desto weniger weisst du wie schnell es sich bewegt, und umgekehrt. Das ist keine Beschraenkung unserer Instrumente - es ist ein fundamentales Naturgesetz!',
    analogy_en: 'Try photographing a hummingbird: sharp photo = you know where it is but not its speed. Blurry photo = you know its speed (from the blur) but not its position.',
    analogy_de: 'Versuch einen Kolibri zu fotografieren: scharfes Foto = du weisst wo er ist, aber nicht seine Geschwindigkeit. Unscharfes Foto = du erkennst die Geschwindigkeit (am Blur), aber nicht die Position.',
    difficulty: 'beginner',
  },
  {
    id: 'orbitals_not_orbits',
    name_en: 'Orbitals are NOT Orbits!',
    name_de: 'Orbitale sind KEINE Umlaufbahnen!',
    explanation_en: 'An ORBITAL is NOT a path the electron follows (that\'s an orbit, like a planet around the sun). An orbital is a PROBABILITY CLOUD - it shows WHERE the electron is LIKELY to be found. Think of it as a blurry photo of the electron taken over a long time.',
    explanation_de: 'Ein ORBITAL ist NICHT ein Weg den das Elektron nimmt (das waere eine Umlaufbahn, wie ein Planet um die Sonne). Ein Orbital ist eine WAHRSCHEINLICHKEITSWOLKE - es zeigt WO das Elektron WAHRSCHEINLICH zu finden ist. Stell dir ein unscharfes Langzeitfoto des Elektrons vor.',
    difficulty: 'beginner',
  },
  {
    id: 'electron_cloud',
    name_en: 'Electron Probability Cloud',
    name_de: 'Elektronen-Wahrscheinlichkeitswolke',
    explanation_en: "If you could take millions of snapshots of an electron's position and overlay them all, you'd get a fuzzy cloud. The cloud is dense where the electron spends most of its time, and thin where it rarely goes. This cloud IS the orbital.",
    explanation_de: 'Wenn du Millionen Schnappschuesse der Elektronenposition machen und ueberlagern koenntest, bekaemst du eine unscharfe Wolke. Die Wolke ist dicht wo das Elektron die meiste Zeit verbringt, und duenn wo es selten ist. Diese Wolke IST das Orbital.',
    difficulty: 'beginner',
  },
  {
    id: 'energy_quantization',
    name_en: 'Energy is Quantized',
    name_de: 'Energie ist gequantelt',
    explanation_en: "Electrons can only have SPECIFIC energy values - not anything in between. Like a staircase where you can stand on step 1 or step 2, but not at step 1.5. When an electron jumps between levels, it absorbs or emits a photon of EXACTLY the right energy (= color of light).",
    explanation_de: 'Elektronen koennen nur BESTIMMTE Energiewerte haben - nichts dazwischen. Wie eine Treppe wo du auf Stufe 1 oder Stufe 2 stehen kannst, aber nicht auf Stufe 1,5. Wenn ein Elektron zwischen Ebenen springt, absorbiert oder emittiert es ein Photon mit GENAU der richtigen Energie (= Farbe des Lichts).',
    analogy_en: "Energy levels are like stairs, not a ramp. You can jump from step to step, but you can't hover between steps.",
    analogy_de: 'Energieebenen sind wie Treppenstufen, keine Rampe. Du kannst von Stufe zu Stufe springen, aber nicht zwischen Stufen schweben.',
    difficulty: 'beginner',
  },
  {
    id: 'aufbau',
    name_en: 'Aufbau Principle',
    name_de: 'Aufbauprinzip',
    explanation_en: "Electrons fill orbitals from lowest to highest energy. The filling order: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d... It's like filling seats in a theater - cheapest (lowest energy) seats fill first!",
    explanation_de: 'Elektronen fuellen Orbitale von der niedrigsten zur hoechsten Energie. Reihenfolge: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d... Wie im Theater - die billigsten (niedrigsten Energie) Plaetze fuellen sich zuerst!',
    difficulty: 'beginner',
  },
  {
    id: 'pauli',
    name_en: 'Pauli Exclusion Principle',
    name_de: 'Pauli-Ausschlussprinzip',
    explanation_en: 'No two electrons in an atom can have the same set of 4 quantum numbers. In practice: each orbital holds a MAXIMUM of 2 electrons, and they must have opposite spins (up/down).',
    explanation_de: 'Keine zwei Elektronen in einem Atom koennen die gleichen 4 Quantenzahlen haben. In der Praxis: jedes Orbital fasst MAXIMAL 2 Elektronen, und sie muessen entgegengesetzten Spin haben (hoch/runter).',
    difficulty: 'beginner',
  },
  {
    id: 'hund',
    name_en: "Hund's Rule",
    name_de: 'Hundsche Regel',
    explanation_en: "When filling orbitals of equal energy (like the three 2p orbitals), electrons spread out first before pairing up. Each orbital gets one electron (all spin up) before any gets a second. Electrons are like people on a bus - they prefer empty seats before sitting next to someone!",
    explanation_de: 'Beim Fuellen energiegleicher Orbitale (wie die drei 2p-Orbitale) verteilen sich Elektronen zuerst bevor sie sich paaren. Jedes Orbital bekommt ein Elektron (alle Spin hoch) bevor eines ein zweites bekommt. Elektronen sind wie Busfahrgaeste - sie bevorzugen leere Sitze!',
    difficulty: 'beginner',
  },
];

const ICONS: Record<string, string> = {
  wave_particle: '\u{1F30A}',
  uncertainty: '\u{1F50D}',
  orbitals_not_orbits: '\u{2601}\uFE0F',
  electron_cloud: '\u{1F4F8}',
  energy_quantization: '\u{1FA9C}',
  aufbau: '\u{1F3D7}\uFE0F',
  pauli: '\u{1F6AB}',
  hund: '\u{1F68C}',
};

export default function KeyConcepts() {
  const { lang } = useLang();

  return (
    <div className="quantum-concepts">
      {CONCEPTS.map((c) => (
        <div key={c.id} className="concept-card">
          <div className="concept-header">
            <span className="concept-icon">{ICONS[c.id] || '\u{2728}'}</span>
            <h3 className="concept-title">{lang === 'de' ? c.name_de : c.name_en}</h3>
            <span className="concept-badge">{lang === 'de' ? 'Anfaenger' : 'Beginner'}</span>
          </div>
          <p className="concept-explanation">
            {lang === 'de' ? c.explanation_de : c.explanation_en}
          </p>
          {(c.analogy_en || c.analogy_de) && (
            <div className="concept-analogy">
              <span className="analogy-icon">{'\u{1F4A1}'}</span>
              <span>{lang === 'de' ? c.analogy_de : c.analogy_en}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
