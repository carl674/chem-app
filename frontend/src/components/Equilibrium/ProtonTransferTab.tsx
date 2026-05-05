import { useState, useEffect, useRef } from 'react';
import type { Lang } from '../../i18n/translations';

interface Props {
  acidBase: any;
  lang: Lang;
}

// Proton transfer animation reactions
const PROTON_REACTIONS = [
  {
    id: 'hcl_h2o',
    label: 'HCl + H2O → Cl⁻ + H3O⁺',
    acid: 'HCl', base: 'H2O',
    conjBase: 'Cl⁻', conjAcid: 'H3O⁺',
    leftFormula: 'H-Cl', rightFormula: 'H2O',
    resultLeft: 'Cl⁻', resultRight: 'H3O⁺',
    note_en: 'HCl donates its H⁺ to water. Strong acid: complete transfer.',
    note_de: 'HCl gibt sein H⁺ an Wasser ab. Starke Saeure: vollstaendiger Transfer.',
  },
  {
    id: 'nh3_h2o',
    label: 'NH3 + H2O ⇌ NH4⁺ + OH⁻',
    acid: 'H2O', base: 'NH3',
    conjBase: 'OH⁻', conjAcid: 'NH4⁺',
    leftFormula: 'H2O', rightFormula: 'NH3',
    resultLeft: 'OH⁻', resultRight: 'NH4⁺',
    note_en: 'Water donates H⁺ to ammonia. Here water acts as the ACID!',
    note_de: 'Wasser gibt H⁺ an Ammoniak ab. Hier wirkt Wasser als SAEURE!',
  },
  {
    id: 'ch3cooh_h2o',
    label: 'CH3COOH + H2O ⇌ CH3COO⁻ + H3O⁺',
    acid: 'CH3COOH', base: 'H2O',
    conjBase: 'CH3COO⁻', conjAcid: 'H3O⁺',
    leftFormula: 'CH3COOH', rightFormula: 'H2O',
    resultLeft: 'CH3COO⁻', resultRight: 'H3O⁺',
    note_en: 'Acetic acid donates H⁺ to water. Weak acid: mostly stays intact.',
    note_de: 'Essigsaeure gibt H⁺ an Wasser ab. Schwache Saeure: bleibt groesstenteils intakt.',
  },
  {
    id: 'hco3_acid',
    label: 'HCO3⁻ + H2O ⇌ CO3²⁻ + H3O⁺',
    acid: 'HCO3⁻', base: 'H2O',
    conjBase: 'CO3²⁻', conjAcid: 'H3O⁺',
    leftFormula: 'HCO3⁻', rightFormula: 'H2O',
    resultLeft: 'CO3²⁻', resultRight: 'H3O⁺',
    note_en: 'Bicarbonate acts as ACID here, donating H⁺. It is amphoteric!',
    note_de: 'Hydrogencarbonat wirkt hier als SAEURE und gibt H⁺ ab. Es ist amphoter!',
  },
  {
    id: 'hco3_base',
    label: 'HCO3⁻ + H2O ⇌ H2CO3 + OH⁻',
    acid: 'H2O', base: 'HCO3⁻',
    conjBase: 'OH⁻', conjAcid: 'H2CO3',
    leftFormula: 'H2O', rightFormula: 'HCO3⁻',
    resultLeft: 'OH⁻', resultRight: 'H2CO3',
    note_en: 'Now bicarbonate acts as BASE, accepting H⁺ from water. Amphoteric!',
    note_de: 'Jetzt wirkt Hydrogencarbonat als BASE und nimmt H⁺ vom Wasser auf. Amphoter!',
  },
];

function ProtonAnimationSVG({ reaction, playing }: { reaction: typeof PROTON_REACTIONS[0]; playing: boolean }) {
  const protonRef = useRef<SVGCircleElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!playing) { setPhase(0); return; }
    setPhase(1);
    const t1 = setTimeout(() => setPhase(2), 800);
    const t2 = setTimeout(() => setPhase(3), 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [playing]);

  const protonX = phase === 0 ? 160 : phase === 1 ? 220 : phase >= 2 ? 310 : 160;
  const protonOpacity = phase === 0 ? 0.6 : 1;

  return (
    <svg viewBox="0 0 500 140" className="eq-proton-svg">
      {/* Acid (left) */}
      <rect x="40" y="30" width="140" height="50" rx="10"
        fill={phase >= 2 ? '#ff634722' : '#ff634733'}
        stroke={phase >= 2 ? '#ff634488' : '#ff6347'}
        strokeWidth="1.5"
      />
      <text x="110" y="52" textAnchor="middle" fill={phase >= 2 ? '#ff8866' : '#ff6347'} fontSize="14" fontWeight="bold">
        {phase >= 2 ? reaction.resultLeft : reaction.leftFormula}
      </text>
      <text x="110" y="70" textAnchor="middle" fill="#8899aa" fontSize="10">
        {phase >= 2 ? 'Conjugate base' : 'Acid (donor)'}
      </text>

      {/* Base (right) */}
      <rect x="320" y="30" width="140" height="50" rx="10"
        fill={phase >= 2 ? '#4488ff22' : '#4488ff33'}
        stroke={phase >= 2 ? '#4488ff88' : '#4488ff'}
        strokeWidth="1.5"
      />
      <text x="390" y="52" textAnchor="middle" fill={phase >= 2 ? '#6699ff' : '#4488ff'} fontSize="14" fontWeight="bold">
        {phase >= 2 ? reaction.resultRight : reaction.rightFormula}
      </text>
      <text x="390" y="70" textAnchor="middle" fill="#8899aa" fontSize="10">
        {phase >= 2 ? 'Conjugate acid' : 'Base (acceptor)'}
      </text>

      {/* Proton H+ */}
      <circle
        ref={protonRef}
        cx={protonX}
        cy="55"
        r="14"
        fill="#00e5ff"
        opacity={protonOpacity}
        style={{ transition: 'cx 0.7s ease-in-out, opacity 0.3s' }}
      />
      <text
        x={protonX}
        y="59"
        textAnchor="middle"
        fill="#000"
        fontSize="11"
        fontWeight="bold"
        style={{ transition: 'x 0.7s ease-in-out', pointerEvents: 'none' }}
      >
        H⁺
      </text>

      {/* Arrow showing direction */}
      <line x1="195" y1="100" x2="305" y2="100" stroke="#ffd700" strokeWidth="2" markerEnd="url(#ptArrow)" />
      <text x="250" y="125" textAnchor="middle" fill="#ffd700" fontSize="11">
        Proton transfer
      </text>

      <defs>
        <marker id="ptArrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#ffd700" />
        </marker>
      </defs>
    </svg>
  );
}

export default function ProtonTransferTab({ acidBase, lang }: Props) {
  const en = lang === 'en';
  const [selectedReaction, setSelectedReaction] = useState(0);
  const [playing, setPlaying] = useState(false);

  const theories = acidBase?.theories;
  const strongWeak = acidBase?.strong_weak;

  const playAnimation = () => {
    setPlaying(false);
    setTimeout(() => setPlaying(true), 50);
  };

  // Conjugate pairs from theories
  const bronsted = theories?.bronsted_lowry;

  return (
    <div>
      {/* Three Theories */}
      <div className="eq-theories-grid">
        {theories?.arrhenius && (
          <div className="eq-theory-card">
            <h3 className="arrhenius">{theories.arrhenius[`name_${lang}`] || theories.arrhenius.name_en}</h3>
            <div className="eq-theory-def">
              <div className="eq-theory-acid">{theories.arrhenius[`acid_${lang}`] || theories.arrhenius.acid_en}</div>
              <div className="eq-theory-base">{theories.arrhenius[`base_${lang}`] || theories.arrhenius.base_en}</div>
            </div>
            <div className="eq-theory-limitation">{theories.arrhenius[`limitation_${lang}`] || theories.arrhenius.limitation_en}</div>
            {theories.arrhenius.example_en && (
              <div className="eq-theory-example">
                <div className="reaction">{theories.arrhenius.example_en}</div>
              </div>
            )}
          </div>
        )}

        {bronsted && (
          <div className="eq-theory-card prominent">
            <h3 className="bronsted">{bronsted[`name_${lang}`] || bronsted.name_en}</h3>
            <div className="eq-theory-def">
              <div className="eq-theory-acid">{bronsted[`acid_${lang}`] || bronsted.acid_en}</div>
              <div className="eq-theory-base">{bronsted[`base_${lang}`] || bronsted.base_en}</div>
            </div>
            <div className="eq-theory-key">{bronsted[`key_concept_${lang}`] || bronsted.key_concept_en}</div>
            <p style={{ color: '#c8d6e5', fontSize: '0.85rem' }}>{bronsted[`conjugate_pairs_${lang}`] || bronsted.conjugate_pairs_en}</p>
            {bronsted.examples?.slice(0, 3).map((ex: any, i: number) => (
              <div key={i} className="eq-theory-example">
                <div className="reaction">{ex.reaction}</div>
                <div style={{ color: '#aabbcc', fontSize: '0.8rem' }}>
                  {ex[`explanation_${lang}`] || ex.explanation_en || ''}
                </div>
              </div>
            ))}
          </div>
        )}

        {theories?.lewis && (
          <div className="eq-theory-card">
            <h3 className="lewis">{theories.lewis[`name_${lang}`] || theories.lewis.name_en}</h3>
            <div className="eq-theory-def">
              <div className="eq-theory-acid">{theories.lewis[`acid_${lang}`] || theories.lewis.acid_en}</div>
              <div className="eq-theory-base">{theories.lewis[`base_${lang}`] || theories.lewis.base_en}</div>
            </div>
            <div className="eq-theory-key">{theories.lewis[`key_concept_${lang}`] || theories.lewis.key_concept_en}</div>
            {theories.lewis.examples?.map((ex: any, i: number) => (
              <div key={i} className="eq-theory-example">
                <div className="reaction">{ex.reaction}</div>
                <div style={{ color: '#aabbcc', fontSize: '0.8rem' }}>
                  {ex[`explanation_${lang}`] || ex.explanation_en}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Proton Transfer Visualizer */}
      <div className="eq-proton-viz">
        <h3>{en ? 'Proton Transfer Visualizer' : 'Protonentransfer-Visualisierer'}</h3>
        <select
          className="eq-proton-select"
          value={selectedReaction}
          onChange={e => { setSelectedReaction(Number(e.target.value)); setPlaying(false); }}
        >
          {PROTON_REACTIONS.map((r, i) => (
            <option key={r.id} value={i}>{r.label}</option>
          ))}
        </select>

        <div className="eq-proton-animation">
          <ProtonAnimationSVG reaction={PROTON_REACTIONS[selectedReaction]} playing={playing} />
          <button className="eq-sim-btn" onClick={playAnimation} style={{ marginTop: '0.5rem' }}>
            {en ? '▶ Play Transfer' : '▶ Transfer abspielen'}
          </button>
        </div>

        <div className="eq-proton-label">
          {PROTON_REACTIONS[selectedReaction][`note_${lang}` as keyof typeof PROTON_REACTIONS[0]] as string
            || PROTON_REACTIONS[selectedReaction].note_en}
        </div>

        {/* Conjugate pairs */}
        <div className="eq-proton-pairs">
          <div className="eq-conj-pair">
            <div className="pair-label">{en ? 'Conjugate Pair 1' : 'Konjugiertes Paar 1'}</div>
            <div className="pair-items">
              <span className="acid-item">{PROTON_REACTIONS[selectedReaction].acid}</span>
              <span className="pair-arrow">/</span>
              <span className="base-item">{PROTON_REACTIONS[selectedReaction].conjBase}</span>
            </div>
          </div>
          <div className="eq-conj-pair">
            <div className="pair-label">{en ? 'Conjugate Pair 2' : 'Konjugiertes Paar 2'}</div>
            <div className="pair-items">
              <span className="base-item">{PROTON_REACTIONS[selectedReaction].base}</span>
              <span className="pair-arrow">/</span>
              <span className="acid-item">{PROTON_REACTIONS[selectedReaction].conjAcid}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Strong vs Weak Comparison */}
      {strongWeak && (
        <>
          <h3 style={{ color: '#00d4ff', fontSize: '1.1rem', marginBottom: '0.8rem' }}>
            {en ? 'Strong vs Weak: Dissociation Visual' : 'Stark vs Schwach: Dissoziations-Visualisierung'}
          </h3>
          <div className="eq-strength-comparison">
            <div className="eq-strength-card">
              <h4 className="strong">{en ? 'Strong Acids' : 'Starke Saeuren'}</h4>
              <p>{strongWeak.strong_acids?.[`description_${lang}`] || strongWeak.strong_acids?.description_en}</p>
              <div className="eq-molecule-dots">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className="eq-dot dissociated" />
                ))}
              </div>
              <div style={{ color: '#ff8866', fontSize: '0.78rem', margin: '0.3rem 0' }}>
                {en ? '100% dissociated — all molecules donate H⁺' : '100% dissoziiert — alle Molekuele geben H⁺ ab'}
              </div>
              <div className="eq-examples-list">
                {strongWeak.strong_acids?.examples?.map((ex: string) => (
                  <span key={ex} className="eq-example-tag">{ex}</span>
                ))}
              </div>
            </div>

            <div className="eq-strength-card">
              <h4 className="weak">{en ? 'Weak Acids' : 'Schwache Saeuren'}</h4>
              <p>{strongWeak.weak_acids?.[`description_${lang}`] || strongWeak.weak_acids?.description_en}</p>
              <div className="eq-molecule-dots">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className={`eq-dot ${i < 2 ? 'dissociated' : 'intact'}`} />
                ))}
              </div>
              <div style={{ color: '#ffa500', fontSize: '0.78rem', margin: '0.3rem 0' }}>
                {en ? '~5% dissociated — most molecules stay intact' : '~5% dissoziiert — die meisten Molekuele bleiben intakt'}
              </div>
              <div className="eq-examples-list">
                {strongWeak.weak_acids?.examples?.map((ex: string) => (
                  <span key={ex} className="eq-example-tag">{ex}</span>
                ))}
              </div>
            </div>

            <div className="eq-strength-card">
              <h4 className="s-base">{en ? 'Strong Bases' : 'Starke Basen'}</h4>
              <p>{strongWeak.strong_bases?.[`description_${lang}`] || strongWeak.strong_bases?.description_en}</p>
              <div className="eq-molecule-dots">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className="eq-dot dissociated-base" />
                ))}
              </div>
              <div style={{ color: '#4488ff', fontSize: '0.78rem', margin: '0.3rem 0' }}>
                {en ? '100% dissociated — all release OH⁻' : '100% dissoziiert — alle setzen OH⁻ frei'}
              </div>
              <div className="eq-examples-list">
                {strongWeak.strong_bases?.examples?.map((ex: string) => (
                  <span key={ex} className="eq-example-tag">{ex}</span>
                ))}
              </div>
            </div>

            <div className="eq-strength-card">
              <h4 className="w-base">{en ? 'Weak Bases' : 'Schwache Basen'}</h4>
              <p>{strongWeak.weak_bases?.[`description_${lang}`] || strongWeak.weak_bases?.description_en}</p>
              <div className="eq-molecule-dots">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className={`eq-dot ${i < 2 ? 'dissociated-base' : 'intact'}`} />
                ))}
              </div>
              <div style={{ color: '#66aaff', fontSize: '0.78rem', margin: '0.3rem 0' }}>
                {en ? '~5% accept protons' : '~5% akzeptieren Protonen'}
              </div>
              <div className="eq-examples-list">
                {strongWeak.weak_bases?.examples?.map((ex: string) => (
                  <span key={ex} className="eq-example-tag">{ex}</span>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Conjugate Pairs Table */}
      {bronsted?.examples && (
        <>
          <h3 style={{ color: '#00d4ff', fontSize: '1.1rem', marginBottom: '0.8rem' }}>
            {en ? 'Conjugate Acid-Base Pairs' : 'Konjugierte Saeure-Base-Paare'}
          </h3>
          <table className="eq-pairs-table">
            <thead>
              <tr>
                <th>{en ? 'Reaction' : 'Reaktion'}</th>
                <th>{en ? 'Acid' : 'Saeure'}</th>
                <th>{en ? 'Base' : 'Base'}</th>
                <th>{en ? 'Conj. Base' : 'Konj. Base'}</th>
                <th>{en ? 'Conj. Acid' : 'Konj. Saeure'}</th>
              </tr>
            </thead>
            <tbody>
              {bronsted.examples.map((ex: any, i: number) => (
                <tr key={i}>
                  <td style={{ fontFamily: "'Courier New', monospace", color: '#ffd700', fontSize: '0.8rem' }}>{ex.reaction}</td>
                  <td className="acid-col">{ex.acid}</td>
                  <td className="base-col">{ex.base}</td>
                  <td className="base-col">{ex.conj_base || '-'}</td>
                  <td className="acid-col">{ex.conj_acid || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
