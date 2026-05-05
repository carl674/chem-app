import { useState, useEffect, useRef, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';


/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface MoleculeVis {
  id: string;
  label: string;
  x: number;
  y: number;
  charge?: string;
  color: string;
}

interface ArrowVis {
  fromId: string;
  toId: string;
  type: 'curved' | 'straight' | 'double';
  label?: string;
  color: string;
}

interface MechanismFrame {
  molecules: MoleculeVis[];
  arrows: ArrowVis[];
  bonds_breaking?: { from: string; to: string }[];
  bonds_forming?: { from: string; to: string }[];
  description_en: string;
  description_de: string;
}

interface ReactionAnimation {
  id: string;
  name_en: string;
  name_de: string;
  frames: MechanismFrame[];
}

/* ------------------------------------------------------------------ */
/*  Pre-built animation data                                           */
/* ------------------------------------------------------------------ */

const REACTIONS: ReactionAnimation[] = [
  /* ---------- SN2 ---------- */
  {
    id: 'sn2',
    name_en: 'SN2 Reaction (OH\u207b + CH\u2083Br)',
    name_de: 'SN2-Reaktion (OH\u207b + CH\u2083Br)',
    frames: [
      {
        molecules: [
          { id: 'oh', label: 'OH\u207b', x: 100, y: 200, charge: '\u2212', color: '#ff6b6b' },
          { id: 'ch3br', label: 'CH\u2083Br', x: 400, y: 200, color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'oh', toId: 'ch3br', type: 'curved', label: 'nucleophilic attack', color: '#ff6b6b' },
        ],
        description_en: 'OH\u207b approaches CH\u2083Br from the back side (opposite to Br).',
        description_de: 'OH\u207b naehert sich CH\u2083Br von der Rueckseite (gegenueber Br).',
      },
      {
        molecules: [
          { id: 'oh', label: 'HO', x: 180, y: 200, color: '#ff6b6b' },
          { id: 'ts', label: 'CH\u2083', x: 300, y: 200, color: '#ffe66d' },
          { id: 'br', label: 'Br', x: 420, y: 200, color: '#4ecdc4' },
        ],
        arrows: [],
        bonds_breaking: [{ from: 'ts', to: 'br' }],
        bonds_forming: [{ from: 'oh', to: 'ts' }],
        description_en: 'Transition state [HO\u00b7\u00b7\u00b7CH\u2083\u00b7\u00b7\u00b7Br]\u2021 \u2014 pentacoordinate carbon.',
        description_de: 'Uebergangszustand [HO\u00b7\u00b7\u00b7CH\u2083\u00b7\u00b7\u00b7Br]\u2021 \u2014 pentakoordinierter Kohlenstoff.',
      },
      {
        molecules: [
          { id: 'ch3oh', label: 'CH\u2083OH', x: 200, y: 200, color: '#a8e6cf' },
          { id: 'br', label: 'Br\u207b', x: 460, y: 200, charge: '\u2212', color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'ch3oh', toId: 'br', type: 'straight', label: 'Br\u207b departing', color: '#4ecdc4' },
        ],
        bonds_breaking: [{ from: 'ch3oh', to: 'br' }],
        description_en: 'Bond to Br fully breaks; CH\u2083OH formed, Br\u207b departs.',
        description_de: 'Bindung zu Br bricht vollstaendig; CH\u2083OH gebildet, Br\u207b geht ab.',
      },
      {
        molecules: [
          { id: 'ch3oh', label: 'CH\u2083OH', x: 200, y: 200, color: '#a8e6cf' },
          { id: 'br', label: 'Br\u207b', x: 480, y: 200, charge: '\u2212', color: '#4ecdc4' },
        ],
        arrows: [],
        description_en: 'Products: CH\u2083OH + Br\u207b. Inversion of configuration (Walden inversion).',
        description_de: 'Produkte: CH\u2083OH + Br\u207b. Inversion der Konfiguration (Walden-Umkehr).',
      },
    ],
  },

  /* ---------- SN1 ---------- */
  {
    id: 'sn1',
    name_en: 'SN1 Reaction',
    name_de: 'SN1-Reaktion',
    frames: [
      {
        molecules: [
          { id: 'rlg', label: 'R\u2013LG', x: 300, y: 200, color: '#4ecdc4' },
        ],
        arrows: [],
        description_en: 'Substrate R\u2013LG with a leaving group attached.',
        description_de: 'Substrat R\u2013LG mit gebundener Abgangsgruppe.',
      },
      {
        molecules: [
          { id: 'r', label: 'R\u207a', x: 220, y: 200, charge: '+', color: '#ffe66d' },
          { id: 'lg', label: 'LG\u207b', x: 430, y: 200, charge: '\u2212', color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'r', toId: 'lg', type: 'straight', label: 'LG departs', color: '#4ecdc4' },
        ],
        bonds_breaking: [{ from: 'r', to: 'lg' }],
        description_en: 'Leaving group departs \u2192 carbocation R\u207a formed (rate-determining step).',
        description_de: 'Abgangsgruppe geht ab \u2192 Carbokation R\u207a gebildet (geschwindigkeitsbestimmender Schritt).',
      },
      {
        molecules: [
          { id: 'nu', label: 'Nu:', x: 100, y: 120, color: '#ff6b6b' },
          { id: 'r', label: 'R\u207a', x: 300, y: 200, charge: '+', color: '#ffe66d' },
          { id: 'nu2', label: 'Nu:', x: 100, y: 280, color: '#ff6b6b' },
        ],
        arrows: [
          { fromId: 'nu', toId: 'r', type: 'curved', label: 'attack (front)', color: '#ff6b6b' },
          { fromId: 'nu2', toId: 'r', type: 'curved', label: 'attack (back)', color: '#ff9ff3' },
        ],
        description_en: 'Nucleophile attacks planar carbocation from either side \u2192 racemisation.',
        description_de: 'Nukleophil greift planares Carbokation von beiden Seiten an \u2192 Racemisierung.',
      },
      {
        molecules: [
          { id: 'prod', label: 'R\u2013Nu', x: 300, y: 200, color: '#a8e6cf' },
        ],
        arrows: [],
        bonds_forming: [{ from: 'prod', to: 'prod' }],
        description_en: 'Product R\u2013Nu formed (mixture of stereoisomers).',
        description_de: 'Produkt R\u2013Nu gebildet (Mischung aus Stereoisomeren).',
      },
    ],
  },

  /* ---------- E2 ---------- */
  {
    id: 'e2',
    name_en: 'E2 Elimination',
    name_de: 'E2-Eliminierung',
    frames: [
      {
        molecules: [
          { id: 'base', label: 'B:\u207b', x: 100, y: 100, charge: '\u2212', color: '#ff6b6b' },
          { id: 'hc', label: 'H\u2013C', x: 250, y: 200, color: '#dfe6e9' },
          { id: 'cc', label: 'C\u2013LG', x: 400, y: 200, color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'base', toId: 'hc', type: 'curved', label: 'abstracts H', color: '#ff6b6b' },
        ],
        description_en: 'Base approaches the \u03b2-hydrogen (anti-periplanar to leaving group).',
        description_de: 'Base naehert sich dem \u03b2-Wasserstoff (anti-periplanar zur Abgangsgruppe).',
      },
      {
        molecules: [
          { id: 'bh', label: 'B\u2013H', x: 120, y: 100, color: '#dfe6e9' },
          { id: 'cc', label: 'C=C', x: 300, y: 200, color: '#a8e6cf' },
          { id: 'lg', label: 'LG\u207b', x: 480, y: 200, charge: '\u2212', color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'bh', toId: 'cc', type: 'straight', label: 'e\u207b pair \u2192 \u03c0 bond', color: '#a8e6cf' },
          { fromId: 'cc', toId: 'lg', type: 'straight', label: 'LG departs', color: '#4ecdc4' },
        ],
        bonds_breaking: [{ from: 'cc', to: 'lg' }],
        bonds_forming: [{ from: 'cc', to: 'cc' }],
        description_en: 'Concerted: base removes H, electron pair forms C=C double bond, LG departs.',
        description_de: 'Konzertiert: Base entfernt H, Elektronenpaar bildet C=C-Doppelbindung, Abgangsgruppe geht ab.',
      },
      {
        molecules: [
          { id: 'bh', label: 'BH', x: 120, y: 100, color: '#dfe6e9' },
          { id: 'alkene', label: 'C=C (Alkene)', x: 300, y: 200, color: '#a8e6cf' },
          { id: 'lg', label: 'LG\u207b', x: 490, y: 280, charge: '\u2212', color: '#4ecdc4' },
        ],
        arrows: [],
        description_en: 'Products: alkene + BH + LG\u207b. One-step mechanism (E2).',
        description_de: 'Produkte: Alken + BH + LG\u207b. Einstufiger Mechanismus (E2).',
      },
    ],
  },

  /* ---------- Electrophilic Addition ---------- */
  {
    id: 'electro_add',
    name_en: 'Electrophilic Addition (HBr to Alkene)',
    name_de: 'Elektrophile Addition (HBr an Alken)',
    frames: [
      {
        molecules: [
          { id: 'alkene', label: 'C=C', x: 300, y: 200, color: '#a8e6cf' },
          { id: 'hbr', label: 'HBr', x: 500, y: 120, color: '#ff6b6b' },
        ],
        arrows: [
          { fromId: 'hbr', toId: 'alkene', type: 'curved', label: 'electrophilic approach', color: '#ff6b6b' },
        ],
        description_en: 'HBr approaches the \u03c0 bond of the alkene.',
        description_de: 'HBr naehert sich der \u03c0-Bindung des Alkens.',
      },
      {
        molecules: [
          { id: 'ch', label: 'C\u2013H', x: 220, y: 200, color: '#dfe6e9' },
          { id: 'cplus', label: 'C\u207a', x: 380, y: 200, charge: '+', color: '#ffe66d' },
          { id: 'br', label: 'Br\u207b', x: 500, y: 120, charge: '\u2212', color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'alkene', toId: 'ch', type: 'straight', label: 'H\u207a adds (Markovnikov)', color: '#dfe6e9' },
        ],
        bonds_forming: [{ from: 'ch', to: 'ch' }],
        description_en: 'H\u207a adds to the less substituted carbon (Markovnikov). Carbocation formed.',
        description_de: 'H\u207a addiert an den weniger substituierten Kohlenstoff (Markovnikov). Carbokation gebildet.',
      },
      {
        molecules: [
          { id: 'ch', label: 'C\u2013H', x: 220, y: 200, color: '#dfe6e9' },
          { id: 'cplus', label: 'C\u207a', x: 380, y: 200, charge: '+', color: '#ffe66d' },
          { id: 'br', label: 'Br\u207b', x: 500, y: 200, charge: '\u2212', color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'br', toId: 'cplus', type: 'curved', label: 'Br\u207b attacks', color: '#4ecdc4' },
        ],
        description_en: 'Br\u207b (nucleophile) attacks the carbocation intermediate.',
        description_de: 'Br\u207b (Nukleophil) greift das Carbokation-Intermediat an.',
      },
      {
        molecules: [
          { id: 'ch', label: 'C\u2013H', x: 220, y: 200, color: '#dfe6e9' },
          { id: 'cbr', label: 'C\u2013Br', x: 400, y: 200, color: '#4ecdc4' },
        ],
        arrows: [],
        bonds_forming: [{ from: 'ch', to: 'cbr' }, { from: 'cbr', to: 'cbr' }],
        description_en: 'Product: alkyl bromide. Addition follows Markovnikov\'s rule.',
        description_de: 'Produkt: Alkylbromid. Addition folgt der Markovnikov-Regel.',
      },
    ],
  },

  /* ---------- Electrophilic Aromatic Substitution ---------- */
  {
    id: 'eas',
    name_en: 'Electrophilic Aromatic Substitution (Bromination)',
    name_de: 'Elektrophile aromatische Substitution (Bromierung)',
    frames: [
      {
        molecules: [
          { id: 'br2', label: 'Br\u2082', x: 150, y: 120, color: '#e17055' },
          { id: 'febr3', label: 'FeBr\u2083', x: 150, y: 280, color: '#fdcb6e' },
        ],
        arrows: [
          { fromId: 'br2', toId: 'febr3', type: 'straight', label: 'Lewis acid activation', color: '#fdcb6e' },
        ],
        description_en: 'Br\u2082 + FeBr\u2083 generates the electrophile Br\u207a (as FeBr\u2084\u207b counterion).',
        description_de: 'Br\u2082 + FeBr\u2083 erzeugt das Elektrophil Br\u207a (mit FeBr\u2084\u207b als Gegenion).',
      },
      {
        molecules: [
          { id: 'brplus', label: 'Br\u207a', x: 150, y: 200, charge: '+', color: '#e17055' },
          { id: 'ring', label: 'C\u2086H\u2086', x: 400, y: 200, color: '#a8e6cf' },
        ],
        arrows: [
          { fromId: 'brplus', toId: 'ring', type: 'curved', label: 'electrophilic attack', color: '#e17055' },
        ],
        description_en: 'Br\u207a attacks the aromatic ring \u2192 arenium ion (\u03c3 complex). Aromaticity temporarily lost.',
        description_de: 'Br\u207a greift den aromatischen Ring an \u2192 Areniumion (\u03c3-Komplex). Aromatizitaet voruebergehend verloren.',
      },
      {
        molecules: [
          { id: 'sigma', label: '[C\u2086H\u2086Br]\u207a', x: 300, y: 200, charge: '+', color: '#ffe66d' },
          { id: 'h', label: 'H\u207a', x: 480, y: 120, charge: '+', color: '#dfe6e9' },
        ],
        arrows: [
          { fromId: 'sigma', toId: 'h', type: 'curved', label: 'loss of H\u207a', color: '#dfe6e9' },
        ],
        bonds_breaking: [{ from: 'sigma', to: 'h' }],
        description_en: 'Loss of H\u207a from the \u03c3 complex restores aromaticity.',
        description_de: 'Abspaltung von H\u207a aus dem \u03c3-Komplex stellt die Aromatizitaet wieder her.',
      },
      {
        molecules: [
          { id: 'product', label: 'C\u2086H\u2085Br', x: 300, y: 200, color: '#a8e6cf' },
          { id: 'hbr', label: 'HBr', x: 500, y: 200, color: '#dfe6e9' },
        ],
        arrows: [],
        description_en: 'Products: bromobenzene + HBr. Aromatic ring preserved.',
        description_de: 'Produkte: Brombenzol + HBr. Aromatischer Ring erhalten.',
      },
    ],
  },

  /* ---------- Grignard ---------- */
  {
    id: 'grignard',
    name_en: 'Grignard Reaction',
    name_de: 'Grignard-Reaktion',
    frames: [
      {
        molecules: [
          { id: 'rmgbr', label: 'RMgBr', x: 140, y: 200, color: '#ff6b6b' },
          { id: 'rcho', label: "R'CHO", x: 460, y: 200, color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'rmgbr', toId: 'rcho', type: 'curved', label: 'R\u207b attacks C=O', color: '#ff6b6b' },
        ],
        description_en: 'Grignard reagent (RMgBr) acts as a nucleophilic R\u207b source. Approaches C=O.',
        description_de: 'Grignard-Reagenz (RMgBr) wirkt als nukleophile R\u207b-Quelle. Naehert sich C=O.',
      },
      {
        molecules: [
          { id: 'r', label: 'R', x: 200, y: 200, color: '#ff6b6b' },
          { id: 'co', label: 'C\u2013O\u207b', x: 370, y: 200, charge: '\u2212', color: '#4ecdc4' },
          { id: 'rp', label: "R'", x: 370, y: 120, color: '#dfe6e9' },
        ],
        arrows: [],
        bonds_forming: [{ from: 'r', to: 'co' }],
        description_en: 'R\u207b attacks the carbonyl carbon. C=O becomes C\u2013O\u207b (alkoxide).',
        description_de: 'R\u207b greift den Carbonyl-Kohlenstoff an. C=O wird zu C\u2013O\u207b (Alkoxid).',
      },
      {
        molecules: [
          { id: 'alkoxide', label: "RR'CH\u2013O\u207b", x: 280, y: 200, charge: '\u2212', color: '#4ecdc4' },
          { id: 'h3o', label: 'H\u2083O\u207a', x: 500, y: 200, charge: '+', color: '#ffe66d' },
        ],
        arrows: [
          { fromId: 'h3o', toId: 'alkoxide', type: 'curved', label: 'acid workup', color: '#ffe66d' },
        ],
        description_en: 'Alkoxide intermediate. Acid workup (H\u2083O\u207a) protonates the oxygen.',
        description_de: 'Alkoxid-Intermediat. Saure Aufarbeitung (H\u2083O\u207a) protoniert den Sauerstoff.',
      },
      {
        molecules: [
          { id: 'alcohol', label: "RR'CH\u2013OH", x: 300, y: 200, color: '#a8e6cf' },
        ],
        arrows: [],
        description_en: 'Product: secondary alcohol. Grignard adds one carbon-carbon bond.',
        description_de: 'Produkt: sekundaerer Alkohol. Grignard bildet eine Kohlenstoff-Kohlenstoff-Bindung.',
      },
    ],
  },

  /* ---------- Aldol Condensation ---------- */
  {
    id: 'aldol',
    name_en: 'Aldol Condensation',
    name_de: 'Aldolkondensation',
    frames: [
      {
        molecules: [
          { id: 'base', label: 'B:\u207b', x: 100, y: 120, charge: '\u2212', color: '#ff6b6b' },
          { id: 'ald', label: 'R\u2013CH\u2082\u2013CHO', x: 350, y: 200, color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'base', toId: 'ald', type: 'curved', label: 'removes \u03b1-H', color: '#ff6b6b' },
        ],
        description_en: 'Base removes the \u03b1-hydrogen to form an enolate.',
        description_de: 'Base entfernt den \u03b1-Wasserstoff zur Bildung eines Enolats.',
      },
      {
        molecules: [
          { id: 'enolate', label: 'R\u2013CH=CH\u2013O\u207b', x: 150, y: 200, charge: '\u2212', color: '#ffe66d' },
          { id: 'ald2', label: "R'\u2013CHO", x: 450, y: 200, color: '#4ecdc4' },
        ],
        arrows: [
          { fromId: 'enolate', toId: 'ald2', type: 'curved', label: 'nucleophilic addition', color: '#ffe66d' },
        ],
        description_en: 'Enolate attacks the carbonyl carbon of another aldehyde molecule.',
        description_de: 'Enolat greift den Carbonyl-Kohlenstoff eines weiteren Aldehyd-Molekuels an.',
      },
      {
        molecules: [
          { id: 'aldol', label: '\u03b2-Hydroxy Aldehyde', x: 300, y: 200, color: '#a8e6cf' },
        ],
        arrows: [],
        bonds_forming: [{ from: 'aldol', to: 'aldol' }],
        description_en: '\u03b2-Hydroxy aldehyde (aldol product) formed.',
        description_de: '\u03b2-Hydroxyaldehyd (Aldolprodukt) gebildet.',
      },
      {
        molecules: [
          { id: 'enone', label: '\u03b1,\u03b2-Unsaturated Aldehyde', x: 250, y: 200, color: '#a8e6cf' },
          { id: 'h2o', label: 'H\u2082O', x: 500, y: 200, color: '#74b9ff' },
        ],
        arrows: [
          { fromId: 'enone', toId: 'h2o', type: 'straight', label: 'dehydration', color: '#74b9ff' },
        ],
        bonds_breaking: [{ from: 'enone', to: 'h2o' }],
        description_en: 'Dehydration gives \u03b1,\u03b2-unsaturated aldehyde + H\u2082O (aldol condensation).',
        description_de: 'Dehydratisierung ergibt \u03b1,\u03b2-ungesaettigten Aldehyd + H\u2082O (Aldolkondensation).',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Helper: compute SVG arrow path between two molecules               */
/* ------------------------------------------------------------------ */

function getMolPos(molecules: MoleculeVis[], id: string): { x: number; y: number } | null {
  const m = molecules.find(mol => mol.id === id);
  return m ? { x: m.x, y: m.y } : null;
}

function arrowPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  type: 'curved' | 'straight' | 'double'
): string {
  if (type === 'straight' || type === 'double') {
    return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  }
  // curved
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2 - 60;
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function MechanismAnimator() {
  const { lang } = useLang();
  const [reactionIdx, setReactionIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(3);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [animKey, setAnimKey] = useState(0); // force re-trigger CSS animations

  const reaction = REACTIONS[reactionIdx];
  const frame = reaction.frames[step];
  const totalSteps = reaction.frames.length;

  const goNext = useCallback(() => {
    setStep(prev => {
      const next = prev + 1;
      if (next >= REACTIONS[reactionIdx].frames.length) {
        setPlaying(false);
        return prev;
      }
      setAnimKey(k => k + 1);
      return next;
    });
  }, [reactionIdx]);

  const goPrev = useCallback(() => {
    setStep(prev => {
      if (prev <= 0) return prev;
      setAnimKey(k => k + 1);
      return prev - 1;
    });
  }, []);

  // Auto-play timer
  useEffect(() => {
    if (playing) {
      timerRef.current = setTimeout(goNext, speed * 1000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [playing, step, speed, goNext]);

  // Reset step when reaction changes
  useEffect(() => {
    setStep(0);
    setPlaying(false);
    setAnimKey(k => k + 1);
  }, [reactionIdx]);

  const breakingSet = new Set(
    (frame.bonds_breaking ?? []).map(b => `${b.from}-${b.to}`)
  );
  const formingSet = new Set(
    (frame.bonds_forming ?? []).map(b => `${b.from}-${b.to}`)
  );

  function isBondBreaking(fromId: string, toId: string) {
    return breakingSet.has(`${fromId}-${toId}`) || breakingSet.has(`${toId}-${fromId}`);
  }
  function isBondForming(fromId: string, toId: string) {
    return formingSet.has(`${fromId}-${toId}`) || formingSet.has(`${toId}-${fromId}`);
  }

  const description = lang === 'de' ? frame.description_de : frame.description_en;

  return (
    <div className="mech-animator">
      {/* Reaction selector */}
      <div className="mech-selector">
        <label>{lang === 'de' ? 'Reaktion:' : 'Reaction:'}</label>
        <select
          value={reactionIdx}
          onChange={e => setReactionIdx(Number(e.target.value))}
        >
          {REACTIONS.map((r, i) => (
            <option key={r.id} value={i}>
              {lang === 'de' ? r.name_de : r.name_en}
            </option>
          ))}
        </select>
      </div>

      {/* SVG animation area */}
      <div className="mech-svg-wrap">
        <svg
          className="mech-svg"
          viewBox="0 0 600 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <marker
              id="arrowhead"
              markerWidth="8"
              markerHeight="6"
              refX="8"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#aab" />
            </marker>
            <marker
              id="arrowhead-red"
              markerWidth="8"
              markerHeight="6"
              refX="8"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#ff6b6b" />
            </marker>
            <marker
              id="arrowhead-green"
              markerWidth="8"
              markerHeight="6"
              refX="8"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#00b894" />
            </marker>
          </defs>

          {/* Bonds (lines between molecules that share arrows or bond relations) */}
          {frame.bonds_breaking?.map((b, i) => {
            const f = getMolPos(frame.molecules, b.from);
            const t = getMolPos(frame.molecules, b.to);
            if (!f || !t) return null;
            return (
              <line
                key={`brk-${i}-${animKey}`}
                x1={f.x} y1={f.y} x2={t.x} y2={t.y}
                stroke="#ff6b6b"
                strokeWidth="3"
                strokeDasharray="8 4"
                className="mech-breaking"
              />
            );
          })}

          {frame.bonds_forming?.map((b, i) => {
            const f = getMolPos(frame.molecules, b.from);
            const t = getMolPos(frame.molecules, b.to);
            if (!f || !t) return null;
            return (
              <line
                key={`frm-${i}-${animKey}`}
                x1={f.x} y1={f.y} x2={t.x} y2={t.y}
                stroke="#00b894"
                strokeWidth="3"
                className="mech-forming"
              />
            );
          })}

          {/* Arrows */}
          {frame.arrows.map((a, i) => {
            const from = getMolPos(frame.molecules, a.fromId);
            const to = getMolPos(frame.molecules, a.toId);
            if (!from || !to) return null;
            const d = arrowPath(from, to, a.type);

            const breaking = isBondBreaking(a.fromId, a.toId);
            const forming = isBondForming(a.fromId, a.toId);
            const markerEnd = breaking
              ? 'url(#arrowhead-red)'
              : forming
                ? 'url(#arrowhead-green)'
                : 'url(#arrowhead)';

            const midX = (from.x + to.x) / 2;
            const midY = a.type === 'curved'
              ? (from.y + to.y) / 2 - 40
              : (from.y + to.y) / 2 - 14;

            return (
              <g key={`arr-${i}-${animKey}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={a.color}
                  strokeWidth="2"
                  markerEnd={markerEnd}
                  className="mech-arrow-path"
                />
                {a.type === 'double' && (
                  <path
                    d={`M ${from.x} ${from.y + 5} L ${to.x} ${to.y + 5}`}
                    fill="none"
                    stroke={a.color}
                    strokeWidth="2"
                    className="mech-arrow-path"
                  />
                )}
                {a.label && (
                  <text
                    x={midX}
                    y={midY}
                    textAnchor="middle"
                    fill="#889"
                    fontSize="11"
                    className="mech-arrow-label"
                  >
                    {a.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Molecules */}
          {frame.molecules.map(mol => (
            <g
              key={`mol-${mol.id}-${animKey}`}
              className="mech-molecule"
              style={{ transform: `translate(${mol.x}px, ${mol.y}px)` }}
            >
              <circle
                cx={0}
                cy={0}
                r={32}
                fill={mol.color + '22'}
                stroke={mol.color}
                strokeWidth="2"
              />
              <text
                x={0}
                y={1}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={mol.color}
                fontSize="13"
                fontWeight="700"
                fontFamily="monospace"
              >
                {mol.label}
              </text>
              {mol.charge && (
                <text
                  x={24}
                  y={-20}
                  fill={mol.charge === '+' ? '#ffe66d' : '#ff6b6b'}
                  fontSize="16"
                  fontWeight="700"
                >
                  {mol.charge}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Step counter */}
      <div className="mech-step-counter">
        {lang === 'de' ? 'Schritt' : 'Step'} {step + 1} {lang === 'de' ? 'von' : 'of'} {totalSteps}
      </div>

      {/* Description */}
      <div className="mech-description">{description}</div>

      {/* Controls */}
      <div className="mech-controls">
        <button
          className="mech-btn"
          onClick={goPrev}
          disabled={step <= 0}
        >
          &#9664; {lang === 'de' ? 'Zurueck' : 'Prev'}
        </button>

        <button
          className="mech-btn mech-play-btn"
          onClick={() => {
            if (step >= totalSteps - 1) {
              setStep(0);
              setAnimKey(k => k + 1);
              setPlaying(true);
            } else {
              setPlaying(p => !p);
            }
          }}
        >
          {playing ? '\u23F8 Pause' : '\u25B6 Play'}
        </button>

        <button
          className="mech-btn"
          onClick={() => { goNext(); }}
          disabled={step >= totalSteps - 1}
        >
          {lang === 'de' ? 'Weiter' : 'Next'} &#9654;
        </button>
      </div>

      {/* Speed slider */}
      <div className="mech-speed">
        <label>{lang === 'de' ? 'Geschwindigkeit' : 'Speed'}: {speed}s</label>
        <input
          type="range"
          min={1}
          max={5}
          step={0.5}
          value={speed}
          onChange={e => setSpeed(Number(e.target.value))}
        />
      </div>

      {/* Legend */}
      <div className="mech-legend">
        <span className="mech-legend-item">
          <span className="mech-legend-swatch" style={{ background: '#ff6b6b' }} />
          {lang === 'de' ? 'Bindung bricht' : 'Bond breaking'}
        </span>
        <span className="mech-legend-item">
          <span className="mech-legend-swatch" style={{ background: '#00b894' }} />
          {lang === 'de' ? 'Bindung bildet sich' : 'Bond forming'}
        </span>
        <span className="mech-legend-item">
          <span className="mech-legend-swatch" style={{ background: '#4ecdc4' }} />
          {lang === 'de' ? 'Elektronenpfeil' : 'Electron arrow'}
        </span>
      </div>
    </div>
  );
}
