import { memo } from 'react';
import type { Hotspot, HotspotAction } from '../../../../types/pathway';
import HotspotLayer from '../HotspotLayer';
import { useLang } from '../../../../i18n/LanguageContext';

interface Props {
  hotspots: Hotspot[];
  onHotspotAction: (action: HotspotAction) => void;
  onInspect: (id: string) => void;
}

/**
 * Stage 2 - schoolbook-style detailed view of a SEROTONIN (5-HT) synapse.
 * Olive-green palette via --nt-5ht. Shows pre-synaptic synthesis (TPH2 -> AADC),
 * VMAT2 packaging, vesicle release, post-synaptic receptor zoo (5-HT1A..5-HT7
 * with 5-HT3 highlighted as the lone ionotropic), SERT reuptake, MAO-A
 * degradation, raphe projections, and a drug + disease panel.
 */
function SerotoninDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // Layout reference points
  const preTop = 90;
  const preBot = 470;
  const preLeft = 60;
  const preRight = 760;
  const cleftTop = 470;
  const cleftBot = 530;
  const postTop = 530;
  const postBot = 820;

  // Reserve-pool vesicle positions
  const reserveVesicles: Array<[number, number]> = [
    [240, 220],
    [280, 240],
    [320, 222],
    [260, 260],
    [300, 280],
    [340, 258],
    [380, 240],
  ];

  // Readily-releasable vesicle positions (closer to active zone)
  const readyVesicles: Array<[number, number]> = [
    [410, 330],
    [450, 348],
    [490, 332],
    [530, 350],
    [570, 332],
  ];

  // Cleft 5-HT molecule positions (15 of them)
  const cleftMolecules: Array<[number, number, number]> = [
    [380, 482, 0],
    [420, 495, 0.2],
    [455, 488, 0.4],
    [490, 500, 0.6],
    [525, 484, 0.1],
    [560, 498, 0.3],
    [595, 487, 0.5],
    [625, 502, 0.7],
    [660, 488, 0.2],
    [695, 500, 0.45],
    [340, 498, 0.55],
    [365, 510, 0.15],
    [445, 515, 0.35],
    [580, 512, 0.5],
    [675, 515, 0.25],
  ];

  // GPCR receptor color tones
  // Gi = blue, Gs = green, Gq = red
  const gpr = {
    gi: '#3a4a6a',
    gs: '#2f6a4a',
    gq: '#8a3a3a',
  };

  return (
    <svg
      className="bio-pw-svg bio-pw-neuro-svg"
      viewBox="0 0 1400 900"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* ============================================================== */}
      {/*  TITLE + STAGE LABELS                                           */}
      {/* ============================================================== */}
      <text x="700" y="34" textAnchor="middle" className="bio-pw-stage-title-svg">
        {t('Serotonin (5-HT) Synapse — schoolbook detail',
           'Serotonin (5-HT) Synapse — Lehrbuch-Detail')}
      </text>
      <text x="700" y="54" textAnchor="middle" fontFamily="Georgia, serif"
            fontStyle="italic" fontSize="12" fill="#6e3b1f">
        {t('indolamine · monoamine · ~90% in gut, ~10% in CNS',
           'Indolamin · Monoamin · ~90% im Darm, ~10% im ZNS')}
      </text>

      {/* ============================================================== */}
      {/*  PRE-SYNAPTIC TERMINAL                                          */}
      {/* ============================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path
          className="bio-pw-pre-terminal"
          d={`M ${preLeft} ${preTop + 40}
              C ${preLeft - 10} ${preTop + 200}, ${preLeft + 30} ${preTop + 320},
                ${preLeft + 80} ${preBot}
              L ${preRight - 10} ${preBot}
              C ${preRight + 30} ${preTop + 360}, ${preRight + 50} ${preTop + 200},
                ${preRight - 30} ${preTop + 60}
              C ${preRight - 80} ${preTop + 30}, ${preLeft + 100} ${preTop + 20},
                ${preLeft} ${preTop + 40} Z`}
        />
        <text x="80" y="118" fontFamily="Georgia, serif" fontWeight="700"
              fontStyle="italic" fontSize="13" fill="#3a2e1f">
          {t('Pre-synaptic terminal (raphe neuron)',
             'Praesynaptische Endigung (Raphe-Neuron)')}
        </text>
      </g>

      {/* Membrane line of presynaptic terminal */}
      <line
        x1={preLeft + 80} y1={preBot}
        x2={preRight - 10} y2={preBot}
        stroke="#3a2e1f" strokeWidth="1.6"
      />

      {/* ============================================================== */}
      {/*  TOP-LEFT CHEMISTRY PANEL — 5-HT structure & properties          */}
      {/* ============================================================== */}
      <g transform="translate(20, 70)">
        <rect x="0" y="0" width="200" height="170" rx="6" className="bio-pw-callout-box" />
        <text x="100" y="20" textAnchor="middle" fontFamily="Georgia, serif"
              fontWeight="700" fontSize="13" fill="#3a2e1f">
          5-HT (Serotonin)
        </text>
        <text x="100" y="34" textAnchor="middle" fontFamily="Georgia, serif"
              fontStyle="italic" fontSize="9" fill="#6e3b1f">
          5-hydroxytryptamine
        </text>

        {/* Indole ring (fused 5+6) + ethylamine sketch */}
        <g transform="translate(50, 75)" stroke="#3a2e1f" strokeWidth="1.2"
           fill="none" strokeLinejoin="round">
          {/* 6-membered ring */}
          <polygon points="0,0 14,-8 28,0 28,16 14,24 0,16" />
          {/* 5-membered ring fused on right */}
          <polygon points="28,0 42,-4 48,10 36,18 28,16" />
          {/* N atom in 5-ring */}
          <text x="42" y="0" fontSize="8" fill="#3a2e1f" stroke="none"
                fontFamily="Georgia, serif">N</text>
          <text x="46" y="2" fontSize="6" fill="#3a2e1f" stroke="none">H</text>
          {/* OH on C5 (top-left) */}
          <line x1="0" y1="0" x2="-8" y2="-6" />
          <text x="-22" y="-6" fontSize="8" fill="#c0392b" stroke="none"
                fontFamily="Georgia, serif">HO</text>
          {/* Ethylamine tail off C3 */}
          <line x1="36" y1="18" x2="44" y2="28" />
          <line x1="44" y1="28" x2="58" y2="28" />
          <text x="62" y="32" fontSize="8" fill="#2c5282" stroke="none"
                fontFamily="Georgia, serif">NH₂</text>
        </g>

        <text x="14" y="130" fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">
          MW 176.22 g/mol · pKa 9.8 (NH₃⁺)
        </text>
        <text x="14" y="143" fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">
          {t('Half-life in cleft ~1-2 min', 'HWZ im Spalt ~1-2 min')}
        </text>
        <text x="14" y="156" fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f"
              fontStyle="italic">
          {t('Also peripheral hormone (gut, platelets)',
             'Auch peripheres Hormon (Darm, Thrombozyten)')}
        </text>
      </g>

      {/* ============================================================== */}
      {/*  SYNTHESIS INSET — Trp -> 5-HTP -> 5-HT                         */}
      {/* ============================================================== */}
      <g transform="translate(80, 270)">
        <rect x="0" y="0" width="380" height="60" rx="4"
              fill="#fff7e3" stroke="#3a2e1f" strokeWidth="1"
              strokeDasharray="2 2" />
        <text x="190" y="-6" textAnchor="middle" fontFamily="Georgia, serif"
              fontWeight="700" fontSize="11" fill="#3a2e1f">
          {t('Biosynthesis (in pre-terminal cytosol)',
             'Biosynthese (im praesynaptischen Zytosol)')}
        </text>

        {/* L-Tryptophan box */}
        <g className="bio-pw-inspectable" onClick={inspect('serotonin')}>
          <rect x="6" y="14" width="68" height="36" rx="3"
                fill="#f5ecd9" stroke="#3a2e1f" strokeWidth="1" />
          <text x="40" y="30" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="10" fontWeight="700" fill="#3a2e1f">L-Trp</text>
          <text x="40" y="44" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="8" fill="#6e3b1f">tryptophan</text>
        </g>

        {/* Arrow 1: TPH2 (rate-limiting) */}
        <line x1="78" y1="32" x2="148" y2="32" stroke="#3a2e1f" strokeWidth="1.4"
              markerEnd="url(#arrow-5ht)" />
        <g className="bio-pw-inspectable" onClick={inspect('tph2')}>
          <rect x="80" y="6" width="64" height="14" rx="2"
                fill="#e9eef2" stroke="#3a4a6a" strokeWidth="1" />
          <text x="112" y="16" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="700" fill="#3a4a6a">TPH2</text>
        </g>
        <text x="112" y="46" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fill="#6e3b1f" fontStyle="italic">
          BH₄ · Fe²⁺ · O₂
        </text>
        <text x="112" y="56" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fill="#c0392b" fontWeight="700">
          {t('rate-limiting!', 'geschwindigkeitsbestimmend!')}
        </text>

        {/* 5-HTP intermediate */}
        <g className="bio-pw-inspectable" onClick={inspect('serotonin')}>
          <rect x="148" y="14" width="74" height="36" rx="3"
                fill="#f5ecd9" stroke="#3a2e1f" strokeWidth="1" />
          <text x="185" y="30" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="10" fontWeight="700" fill="#3a2e1f">5-HTP</text>
          <text x="185" y="44" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="8" fill="#6e3b1f">5-OH-Trp</text>
        </g>

        {/* Arrow 2: AADC */}
        <line x1="226" y1="32" x2="296" y2="32" stroke="#3a2e1f" strokeWidth="1.4"
              markerEnd="url(#arrow-5ht)" />
        <g className="bio-pw-inspectable" onClick={inspect('aadc')}>
          <rect x="228" y="6" width="64" height="14" rx="2"
                fill="#e9eef2" stroke="#3a4a6a" strokeWidth="1" />
          <text x="260" y="16" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="700" fill="#3a4a6a">AADC</text>
        </g>
        <text x="260" y="56" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fill="#6e3b1f" fontStyle="italic">
          PLP · -CO₂
        </text>

        {/* 5-HT product */}
        <g className="bio-pw-inspectable" onClick={inspect('serotonin')}>
          <rect x="296" y="14" width="76" height="36" rx="3"
                fill="#e8efe0" stroke="#4a6b34" strokeWidth="1.4" />
          <text x="334" y="30" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="10" fontWeight="700" fill="#2a3d1c">5-HT</text>
          <text x="334" y="44" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="8" fill="#4a6b34">serotonin</text>
        </g>

        {/* Arrow marker definition */}
        <defs>
          <marker id="arrow-5ht" markerWidth="8" markerHeight="8"
                  refX="7" refY="4" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L8,4 L0,8 z" fill="#3a2e1f" />
          </marker>
        </defs>
      </g>

      {/* ============================================================== */}
      {/*  VMAT2 - vesicular packaging                                     */}
      {/* ============================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('vmat2')}>
        <rect x="476" y="285" width="74" height="22" rx="3"
              fill="#f0d8a8" stroke="#3a2e1f" strokeWidth="1.2" />
        <text x="513" y="300" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="10" fontWeight="700" fill="#3a2e1f">VMAT2</text>
        <text x="513" y="318" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#6e3b1f">
          5-HT → vesicle (H⁺ antiport)
        </text>
      </g>
      {/* arrow from 5-HT product into VMAT2 */}
      <path d="M 460 305 Q 470 295 478 295" fill="none" stroke="#4a6b34"
            strokeWidth="1.4" strokeDasharray="3 2" markerEnd="url(#arrow-5ht)" />

      {/* ============================================================== */}
      {/*  RESERVE POOL VESICLES (filled with 5-HT)                        */}
      {/* ============================================================== */}
      <g>
        <text x="240" y="195" fontFamily="Georgia, serif" fontStyle="italic"
              fontSize="10" fill="#6e3b1f">
          {t('Reserve pool', 'Reserve-Pool')}
        </text>
        {reserveVesicles.map(([cx, cy], i) => (
          <g key={`rv-${i}`} className="bio-pw-inspectable bio-pw-vesicle"
             onClick={inspect('synaptic-vesicle')}>
            <circle cx={cx} cy={cy} r="13" className="bio-pw-vesicle-reserve" />
            {/* 5-HT cargo dots inside */}
            <circle cx={cx - 4} cy={cy - 3} r="2" className="bio-pw-nt-glyph-5ht" />
            <circle cx={cx + 3} cy={cy - 4} r="2" className="bio-pw-nt-glyph-5ht" />
            <circle cx={cx - 1} cy={cy + 3} r="2" className="bio-pw-nt-glyph-5ht" />
            <circle cx={cx + 4} cy={cy + 2} r="2" className="bio-pw-nt-glyph-5ht" />
          </g>
        ))}
      </g>

      {/* ============================================================== */}
      {/*  READILY-RELEASABLE VESICLES (docked at active zone)            */}
      {/* ============================================================== */}
      <g>
        <text x="430" y="318" fontFamily="Georgia, serif" fontStyle="italic"
              fontSize="10" fill="#6e3b1f">
          {t('Readily-releasable pool', 'Sofort freisetzbarer Pool')}
        </text>
        {readyVesicles.map(([cx, cy], i) => (
          <g key={`vv-${i}`} className="bio-pw-inspectable bio-pw-vesicle"
             onClick={inspect('synaptic-vesicle')}>
            <circle cx={cx} cy={cy} r="14"
                    fill="#fff4d2" stroke="#4a6b34" strokeWidth="1.2" />
            <circle cx={cx - 4} cy={cy - 3} r="2.2" className="bio-pw-nt-glyph-5ht" />
            <circle cx={cx + 3} cy={cy - 4} r="2.2" className="bio-pw-nt-glyph-5ht" />
            <circle cx={cx - 1} cy={cy + 3} r="2.2" className="bio-pw-nt-glyph-5ht" />
            <circle cx={cx + 4} cy={cy + 2} r="2.2" className="bio-pw-nt-glyph-5ht" />
            <circle cx={cx} cy={cy} r="1.4" className="bio-pw-nt-glyph-5ht" />
          </g>
        ))}
      </g>

      {/* Docked / fusing vesicle at active zone */}
      <g className="bio-pw-inspectable bio-pw-vesicle"
         onClick={inspect('synaptic-vesicle')}>
        <circle cx="490" cy="455" r="13"
                fill="#fff4d2" stroke="#4a6b34" strokeWidth="1.4"
                className="bio-pw-anim-vesicle-dock" />
        <circle cx="486" cy="452" r="2" className="bio-pw-nt-glyph-5ht" />
        <circle cx="494" cy="453" r="2" className="bio-pw-nt-glyph-5ht" />
      </g>
      <g className="bio-pw-inspectable bio-pw-vesicle"
         onClick={inspect('synaptic-vesicle')}>
        <circle cx="540" cy="465" r="9"
                fill="#fff4d2" stroke="#4a6b34" strokeWidth="1.4"
                className="bio-pw-anim-vesicle-fuse" />
      </g>

      {/* ============================================================== */}
      {/*  ACTIVE ZONE + Cav2.2 channels                                   */}
      {/* ============================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x="380" y={preBot - 10} width="280" height="10"
              fill="#d8c69a" stroke="#3a2e1f" strokeWidth="1" />
        <text x="520" y={preBot - 14} textAnchor="middle"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="9"
              fill="#6e3b1f">
          {t('Active zone (RIM/Munc-13/SNAREs)',
             'Aktive Zone (RIM/Munc-13/SNAREs)')}
        </text>
      </g>

      {/* Cav2.2 channels (N-type) at active zone */}
      <g className="bio-pw-inspectable" onClick={inspect('cav-n')}>
        <rect x="408" y={preBot - 14} width="14" height="22" rx="2"
              fill="#3a8a5e" stroke="#1f4a30" strokeWidth="1.2" />
        <text x="415" y={preBot + 4} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fill="#fbf3e0"
              fontWeight="700">
          Cav2.2
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('cav-n')}>
        <rect x="618" y={preBot - 14} width="14" height="22" rx="2"
              fill="#3a8a5e" stroke="#1f4a30" strokeWidth="1.2" />
        <text x="625" y={preBot + 4} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fill="#fbf3e0"
              fontWeight="700">
          Cav2.2
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('cav-p-q')}>
        <rect x="513" y={preBot - 14} width="14" height="22" rx="2"
              fill="#3a8a5e" stroke="#1f4a30" strokeWidth="1.2" />
        <text x="520" y={preBot + 4} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fill="#fbf3e0"
              fontWeight="700">
          Cav2.1
        </text>
      </g>

      {/* Ca2+ ions flowing in */}
      <g pointerEvents="none">
        {[412, 517, 622].map((cx, i) => (
          <g key={`ca-${i}`}>
            <text x={cx} y={preBot - 22} className="bio-pw-ion-ca bio-pw-anim-ca-influx"
                  fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
                  textAnchor="middle">Ca²⁺</text>
            <text x={cx + 3} y={preBot + 38} className="bio-pw-ion-ca bio-pw-anim-ca-influx"
                  style={{ animationDelay: `${i * 0.3}s` }}
                  fontFamily="Georgia, serif" fontSize="8" fontWeight="700"
                  textAnchor="middle">Ca²⁺</text>
          </g>
        ))}
      </g>

      {/* ============================================================== */}
      {/*  5-HT1A SOMATODENDRITIC + PRESYNAPTIC AUTORECEPTOR (Gi)         */}
      {/* ============================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht1a')}>
        <rect x="688" y={preBot - 22} width="20" height="32" rx="3"
              fill={gpr.gi} stroke="#1c2742" strokeWidth="1.4" />
        <text x="698" y={preBot - 38} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#1c2742">5-HT1A</text>
        <text x="698" y={preBot - 28} textAnchor="middle"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="7"
              fill="#3a4a6a">autoreceptor (Gi)</text>
      </g>
      {/* Negative feedback arrow back into terminal */}
      <path d={`M 698 ${preBot - 22} C 720 ${preBot - 80}, 720 ${preBot - 200},
                650 ${preBot - 220}`}
            fill="none" stroke="#3a4a6a" strokeWidth="1.2"
            strokeDasharray="3 3" markerEnd="url(#arrow-5ht)" />
      <text x="730" y={preBot - 130} fontFamily="Georgia, serif"
            fontStyle="italic" fontSize="8" fill="#3a4a6a">
        {t('feedback inhibition', 'negative Rueckkopplung')}
      </text>

      {/* ============================================================== */}
      {/*  SERT - serotonin transporter                                    */}
      {/* ============================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('sert')}>
        <rect x="240" y={preBot - 16} width="22" height="28" rx="3"
              fill="#88527c" stroke="#4f2c47" strokeWidth="1.4" />
        <text x="251" y={preBot - 22} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="10" fontWeight="700"
              fill="#4f2c47">SERT</text>
        <text x="295" y={preBot - 4} textAnchor="start"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="7"
              fill="#4f2c47">Na⁺/Cl⁻ symport</text>
      </g>
      {/* arrow showing 5-HT being recycled back up */}
      <path d="M 245 470 C 240 450, 232 410, 240 370"
            fill="none" stroke="#4f2c47" strokeWidth="1.4"
            strokeDasharray="3 2" markerEnd="url(#arrow-5ht)" />
      <circle cx="244" cy="450" r="2.5" className="bio-pw-nt-glyph-5ht" />
      <circle cx="237" cy="430" r="2.5" className="bio-pw-nt-glyph-5ht" />
      <circle cx="234" cy="408" r="2.5" className="bio-pw-nt-glyph-5ht" />
      <text x="200" y="425" fontFamily="Georgia, serif" fontStyle="italic"
            fontSize="9" fill="#4f2c47">
        {t('reuptake', 'Wiederaufnahme')}
      </text>

      {/* SSRI block marker on SERT */}
      <g pointerEvents="none">
        <circle cx="251" cy={preBot - 2} r="13"
                fill="none" stroke="#b53b2a" strokeWidth="1.6"
                strokeDasharray="3 2" />
        <text x="251" y={preBot + 2} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="10" fontWeight="700"
              fill="#b53b2a">⊘</text>
      </g>
      <text x="174" y={preBot - 4} fontFamily="Georgia, serif" fontSize="8"
            fill="#b53b2a" fontStyle="italic">
        SSRI block
      </text>

      {/* ============================================================== */}
      {/*  MITOCHONDRION + MAO-A                                           */}
      {/* ============================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('mao-a')}>
        <ellipse cx="160" cy="380" rx="56" ry="34"
                 fill="#f4e0a2" stroke="#3a2e1f" strokeWidth="1.4" />
        <path d="M 110 372 Q 160 360, 210 380" fill="none"
              stroke="#6e3b1f" strokeWidth="1" />
        <path d="M 112 388 Q 160 396, 208 392" fill="none"
              stroke="#6e3b1f" strokeWidth="1" />
        <text x="160" y="378" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="9" fontStyle="italic" fill="#6e3b1f">
          mitochondrion
        </text>
        <rect x="138" y="340" width="42" height="14" rx="2"
              fill="#88527c" stroke="#4f2c47" strokeWidth="1.2" />
        <text x="159" y="350" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="9" fontWeight="700" fill="#4f2c47">MAO-A</text>
      </g>
      <text x="160" y="338" textAnchor="middle" fontFamily="Georgia, serif"
            fontSize="7" fontStyle="italic" fill="#4f2c47">
        {t('preferential 5-HT degrader',
           'bevorzugt Serotonin-Abbau')}
      </text>

      {/* MAO-B (also present, less relevant to 5-HT) */}
      <g className="bio-pw-inspectable" onClick={inspect('mao-b')}>
        <rect x="186" y="406" width="36" height="12" rx="2"
              fill="#5a7a8a" stroke="#2f4654" strokeWidth="1" />
        <text x="204" y="415" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="8" fontWeight="700" fill="#2f4654">MAO-B</text>
      </g>

      {/* 5-HIAA metabolite */}
      <g>
        <rect x="78" y="338" width="50" height="22" rx="3"
              fill="#f5ecd9" stroke="#3a2e1f" strokeWidth="1" />
        <text x="103" y="352" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="9" fontWeight="700" fill="#3a2e1f">5-HIAA</text>
        <text x="103" y="372" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fontStyle="italic" fill="#6e3b1f">
          {t('main CSF metabolite', 'Haupt-Liquor-Metabolit')}
        </text>
      </g>
      <line x1="138" y1="346" x2="128" y2="346" stroke="#3a2e1f"
            strokeWidth="1.2" markerEnd="url(#arrow-5ht)" />

      {/* ============================================================== */}
      {/*  CYTOSKELETAL SCAFFOLD HINT                                      */}
      {/* ============================================================== */}
      <g pointerEvents="none">
        <line x1="260" y1="200" x2="640" y2="180" stroke="#b8a075"
              strokeWidth="0.6" strokeDasharray="1 2" />
        <line x1="270" y1="220" x2="660" y2="200" stroke="#b8a075"
              strokeWidth="0.6" strokeDasharray="1 2" />
        <line x1="290" y1="250" x2="680" y2="240" stroke="#b8a075"
              strokeWidth="0.6" strokeDasharray="1 2" />
        <text x="640" y="170" fontFamily="Georgia, serif" fontStyle="italic"
              fontSize="8" fill="#8a7a5a">
          {t('actin / microtubule scaffold', 'Aktin / Mikrotubuli-Geruest')}
        </text>
      </g>

      {/* ============================================================== */}
      {/*  SYNAPTIC CLEFT                                                  */}
      {/* ============================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x="60" y={cleftTop} width="700" height={cleftBot - cleftTop}
              className="bio-pw-cleft-bg" />
        <text x="84" y={cleftTop + 16} fontFamily="Georgia, serif"
              fontStyle="italic" fontSize="10" fill="#6e3b1f">
          {t('Synaptic cleft (~20 nm)', 'Synaptischer Spalt (~20 nm)')}
        </text>
      </g>

      {/* 5-HT molecules in the cleft (15) */}
      <g pointerEvents="none">
        {cleftMolecules.map(([cx, cy, dly], i) => (
          <g key={`cm-${i}`} className="bio-pw-anim-nt-diffuse"
             style={{ animationDelay: `${dly}s` }}>
            <circle cx={cx} cy={cy} r="3.4" className="bio-pw-nt-glyph-5ht" />
            <text x={cx} y={cy + 1.5} textAnchor="middle"
                  fontFamily="Georgia, serif" fontSize="4.5"
                  fontWeight="700" fill="#fbf3e0" stroke="none">5</text>
          </g>
        ))}
      </g>

      {/* Two 5-HT being captured by SERT */}
      <circle cx="258" cy="478" r="3.4" className="bio-pw-nt-glyph-5ht"
              pointerEvents="none" />
      <circle cx="262" cy="495" r="3.4" className="bio-pw-nt-glyph-5ht"
              pointerEvents="none" />

      {/* ============================================================== */}
      {/*  POST-SYNAPTIC SPINE                                             */}
      {/* ============================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path
          className="bio-pw-post-spine"
          d={`M 60 ${postBot}
              L 60 ${postTop + 60}
              C 90 ${postTop + 30}, 200 ${postTop + 5},
                400 ${postTop}
              L 660 ${postTop}
              C 720 ${postTop + 5}, 760 ${postTop + 60},
                760 ${postTop + 90}
              L 760 ${postBot} Z`}
        />
        <text x="755" y={postTop + 160} fontFamily="Georgia, serif"
              fontWeight="700" fontStyle="italic" fontSize="11"
              fill="#3a2e1f" textAnchor="end">
          {t('Post-synaptic spine (cortex / hippocampus)',
             'Postsynaptischer Dorn (Cortex / Hippocampus)')}
        </text>
      </g>

      {/* PSD label */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x="80" y={postTop - 4} width="660" height="6"
              fill="#c9b585" stroke="#6e3b1f" strokeWidth="0.8" />
        <text x="66" y={postTop + 2} fontFamily="Georgia, serif"
              fontStyle="italic" fontSize="7" fill="#6e3b1f">PSD</text>
      </g>

      {/* ============================================================== */}
      {/*  POST-SYNAPTIC RECEPTORS                                         */}
      {/* ============================================================== */}

      {/* Helper: GPCR drawing as a 7-TM bundle (rounded rect with bars) */}
      {/* Helper: render a small G-protein subunit ball next to a receptor */}

      {/* 5-HT1A (Gi) post-synaptic */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht1a')}>
        <rect x="98" y={postTop} width="32" height="36" rx="4"
              fill={gpr.gi} stroke="#1c2742" strokeWidth="1.4"
              className="bio-pw-receptor-metabotropic" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={102 + i * 4} y1={postTop + 4}
                x2={102 + i * 4} y2={postTop + 32}
                stroke="#1c2742" strokeWidth="0.5" />
        ))}
        <text x="114" y={postTop - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#1c2742">5-HT1A</text>
        <circle cx="114" cy={postTop + 50} r="6"
                fill={gpr.gi} stroke="#1c2742" strokeWidth="1"
                className="bio-pw-anim-gprotein-spin" />
        <text x="114" y={postTop + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontWeight="700"
              fill="#fbf3e0">Gi</text>
        <text x="114" y={postTop + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#3a4a6a">↓ cAMP · K⁺ open</text>
      </g>

      {/* 5-HT1B (Gi) */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht1b')}>
        <rect x="170" y={postTop} width="32" height="36" rx="4"
              fill={gpr.gi} stroke="#1c2742" strokeWidth="1.4"
              className="bio-pw-receptor-metabotropic" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={174 + i * 4} y1={postTop + 4}
                x2={174 + i * 4} y2={postTop + 32}
                stroke="#1c2742" strokeWidth="0.5" />
        ))}
        <text x="186" y={postTop - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#1c2742">5-HT1B</text>
        <circle cx="186" cy={postTop + 50} r="6"
                fill={gpr.gi} stroke="#1c2742" strokeWidth="1"
                className="bio-pw-anim-gprotein-spin" />
        <text x="186" y={postTop + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontWeight="700"
              fill="#fbf3e0">Gi</text>
        <text x="186" y={postTop + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#3a4a6a">triptans →</text>
      </g>

      {/* 5-HT2A (Gq) */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht2a')}>
        <rect x="248" y={postTop} width="32" height="36" rx="4"
              fill={gpr.gq} stroke="#5a1a1a" strokeWidth="1.4"
              className="bio-pw-receptor-metabotropic bio-pw-anim-receptor-open" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={252 + i * 4} y1={postTop + 4}
                x2={252 + i * 4} y2={postTop + 32}
                stroke="#5a1a1a" strokeWidth="0.5" />
        ))}
        <text x="264" y={postTop - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#5a1a1a">5-HT2A</text>
        <circle cx="264" cy={postTop + 50} r="6"
                fill={gpr.gq} stroke="#5a1a1a" strokeWidth="1"
                className="bio-pw-anim-gprotein-spin" />
        <text x="264" y={postTop + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontWeight="700"
              fill="#fbf3e0">Gq</text>
        <text x="264" y={postTop + 68} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6.5" fontStyle="italic"
              fill="#5a1a1a">↑ IP₃ · DAG · Ca²⁺</text>
        <text x="264" y={postTop + 78} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6.5" fontStyle="italic"
              fill="#5a1a1a">LSD · psilocybin</text>
      </g>

      {/* 5-HT2C (Gq) */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht2c')}>
        <rect x="320" y={postTop} width="32" height="36" rx="4"
              fill={gpr.gq} stroke="#5a1a1a" strokeWidth="1.4"
              className="bio-pw-receptor-metabotropic" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={324 + i * 4} y1={postTop + 4}
                x2={324 + i * 4} y2={postTop + 32}
                stroke="#5a1a1a" strokeWidth="0.5" />
        ))}
        <text x="336" y={postTop - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#5a1a1a">5-HT2C</text>
        <circle cx="336" cy={postTop + 50} r="6"
                fill={gpr.gq} stroke="#5a1a1a" strokeWidth="1"
                className="bio-pw-anim-gprotein-spin" />
        <text x="336" y={postTop + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontWeight="700"
              fill="#fbf3e0">Gq</text>
        <text x="336" y={postTop + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#5a1a1a">appetite · mood</text>
      </g>

      {/* 5-HT3 — IONOTROPIC! distinct visual: ligand-gated channel */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht3')}>
        <rect x="394" y={postTop - 6} width="40" height="48" rx="3"
              fill="#dccba0" stroke="#6e3b1f" strokeWidth="2.2"
              className="bio-pw-receptor-ionotropic" />
        {/* 5-subunit pentameric channel hint */}
        <line x1="402" y1={postTop} x2="402" y2={postTop + 36}
              stroke="#6e3b1f" strokeWidth="1.2" />
        <line x1="410" y1={postTop} x2="410" y2={postTop + 36}
              stroke="#6e3b1f" strokeWidth="1.2" />
        <line x1="418" y1={postTop} x2="418" y2={postTop + 36}
              stroke="#6e3b1f" strokeWidth="1.2" />
        <line x1="426" y1={postTop} x2="426" y2={postTop + 36}
              stroke="#6e3b1f" strokeWidth="1.2" />
        {/* central pore */}
        <ellipse cx="414" cy={postTop + 18} rx="5" ry="11"
                 fill="#fbf3e0" stroke="#6e3b1f" strokeWidth="1" />
        <text x="414" y={postTop - 16} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#6e3b1f">5-HT3</text>
        <text x="414" y={postTop - 7} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#c0392b" fontWeight="700">IONOTROPIC! (only one)</text>
        <text x="414" y={postTop + 78} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">Na⁺/K⁺ cation channel</text>
        <text x="414" y={postTop + 88} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">ondansetron blocks</text>

        {/* Na+ inrush animation through pore */}
        <text x="414" y={postTop + 8} textAnchor="middle"
              className="bio-pw-ion-na bio-pw-anim-na-influx"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700">
          Na⁺
        </text>
        <text x="414" y={postTop + 30} textAnchor="middle"
              className="bio-pw-ion-na bio-pw-anim-na-influx"
              style={{ animationDelay: '0.4s' }}
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700">
          Na⁺
        </text>
      </g>

      {/* 5-HT4 (Gs) */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht4')}>
        <rect x="460" y={postTop} width="32" height="36" rx="4"
              fill={gpr.gs} stroke="#1f4a30" strokeWidth="1.4"
              className="bio-pw-receptor-metabotropic" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={464 + i * 4} y1={postTop + 4}
                x2={464 + i * 4} y2={postTop + 32}
                stroke="#1f4a30" strokeWidth="0.5" />
        ))}
        <text x="476" y={postTop - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#1f4a30">5-HT4</text>
        <circle cx="476" cy={postTop + 50} r="6"
                fill={gpr.gs} stroke="#1f4a30" strokeWidth="1"
                className="bio-pw-anim-gprotein-spin" />
        <text x="476" y={postTop + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontWeight="700"
              fill="#fbf3e0">Gs</text>
        <text x="476" y={postTop + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#1f4a30">GI motility</text>
      </g>

      {/* 5-HT6 (Gs) */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht6')}>
        <rect x="528" y={postTop} width="32" height="36" rx="4"
              fill={gpr.gs} stroke="#1f4a30" strokeWidth="1.4"
              className="bio-pw-receptor-metabotropic" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={532 + i * 4} y1={postTop + 4}
                x2={532 + i * 4} y2={postTop + 32}
                stroke="#1f4a30" strokeWidth="0.5" />
        ))}
        <text x="544" y={postTop - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#1f4a30">5-HT6</text>
        <circle cx="544" cy={postTop + 50} r="6"
                fill={gpr.gs} stroke="#1f4a30" strokeWidth="1"
                className="bio-pw-anim-gprotein-spin" />
        <text x="544" y={postTop + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontWeight="700"
              fill="#fbf3e0">Gs</text>
        <text x="544" y={postTop + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#1f4a30">cognition (research)</text>
      </g>

      {/* 5-HT7 (Gs) */}
      <g className="bio-pw-inspectable" onClick={inspect('5ht7')}>
        <rect x="600" y={postTop} width="32" height="36" rx="4"
              fill={gpr.gs} stroke="#1f4a30" strokeWidth="1.4"
              className="bio-pw-receptor-metabotropic" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={604 + i * 4} y1={postTop + 4}
                x2={604 + i * 4} y2={postTop + 32}
                stroke="#1f4a30" strokeWidth="0.5" />
        ))}
        <text x="616" y={postTop - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="700"
              fill="#1f4a30">5-HT7</text>
        <circle cx="616" cy={postTop + 50} r="6"
                fill={gpr.gs} stroke="#1f4a30" strokeWidth="1"
                className="bio-pw-anim-gprotein-spin" />
        <text x="616" y={postTop + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontWeight="700"
              fill="#fbf3e0">Gs</text>
        <text x="616" y={postTop + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#1f4a30">circadian · sleep</text>
      </g>

      {/* GPCR vs Ionotropic legend bracket */}
      <g pointerEvents="none">
        <path d={`M 92 ${postTop + 96} L 92 ${postTop + 110}
                  L 386 ${postTop + 110} L 386 ${postTop + 96}`}
              fill="none" stroke="#3a4a6a" strokeWidth="1"
              strokeDasharray="3 2" />
        <text x="240" y={postTop + 124} textAnchor="middle"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="9"
              fill="#3a4a6a">
          {t('GPCRs (metabotropic) — 13 of 14 5-HT receptors',
             'GPCRs (metabotrop) — 13 von 14 5-HT-Rezeptoren')}
        </text>

        <path d={`M 392 ${postTop + 96} L 392 ${postTop + 110}
                  L 436 ${postTop + 110} L 436 ${postTop + 96}`}
              fill="none" stroke="#c0392b" strokeWidth="1.4"
              strokeDasharray="3 2" />
        <text x="414" y={postTop + 124} textAnchor="middle"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="9"
              fill="#c0392b" fontWeight="700">
          {t('5-HT3 — ionotropic', '5-HT3 — ionotrop')}
        </text>

        <path d={`M 442 ${postTop + 96} L 442 ${postTop + 110}
                  L 632 ${postTop + 110} L 632 ${postTop + 96}`}
              fill="none" stroke="#1f4a30" strokeWidth="1"
              strokeDasharray="3 2" />
        <text x="538" y={postTop + 124} textAnchor="middle"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="9"
              fill="#1f4a30">
          {t('Gs-coupled GPCRs', 'Gs-gekoppelte GPCRs')}
        </text>
      </g>

      {/* Downstream effector cartoons (cAMP burst, PLC -> IP3/DAG) */}
      <g pointerEvents="none">
        <circle cx="120" cy={postBot - 30} r="6" fill="none"
                stroke="#3a4a6a" strokeWidth="1"
                className="bio-pw-anim-camp-burst" />
        <text x="120" y={postBot - 14} textAnchor="middle"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="8"
              fill="#3a4a6a">↓ cAMP</text>

        <circle cx="270" cy={postBot - 30} r="6" fill="none"
                stroke="#5a1a1a" strokeWidth="1.2"
                className="bio-pw-anim-camp-burst" />
        <text x="270" y={postBot - 14} textAnchor="middle"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="8"
              fill="#5a1a1a">↑ Ca²⁺ · IP₃</text>

        <circle cx="490" cy={postBot - 30} r="6" fill="none"
                stroke="#1f4a30" strokeWidth="1"
                className="bio-pw-anim-camp-burst" />
        <text x="490" y={postBot - 14} textAnchor="middle"
              fontFamily="Georgia, serif" fontStyle="italic" fontSize="8"
              fill="#1f4a30">↑ cAMP · PKA</text>
      </g>

      {/* Cleft -> receptor binding indicator arrows */}
      <g pointerEvents="none">
        {[114, 186, 264, 336, 414, 476, 544, 616].map((x, i) => (
          <line key={`bind-${i}`} x1={x} y1={cleftBot + 2}
                x2={x} y2={postTop - 2}
                stroke="#4a6b34" strokeWidth="0.6"
                strokeDasharray="1 2" opacity="0.5" />
        ))}
      </g>

      {/* ============================================================== */}
      {/*  RIGHT PANEL — pathways inset (mini-brain)                       */}
      {/* ============================================================== */}
      <g transform="translate(800, 70)">
        <rect x="0" y="0" width="290" height="180" rx="6"
              className="bio-pw-callout-box" />
        <text x="145" y="20" textAnchor="middle" fontFamily="Georgia, serif"
              fontWeight="700" fontSize="12" fill="#3a2e1f">
          {t('5-HT projection pathways', '5-HT-Projektionsbahnen')}
        </text>

        {/* Mini brain outline */}
        <path
          d="M 26 60
             C 26 38, 80 22, 145 26
             C 220 30, 268 50, 268 80
             C 268 118, 230 150, 168 154
             C 110 156, 60 142, 36 118
             C 22 100, 22 80, 26 60 Z"
          fill="#f5ecd9" stroke="#3a2e1f" strokeWidth="1.2"
        />
        {/* Brainstem stub */}
        <ellipse cx="130" cy="156" rx="22" ry="10"
                 fill="#e0c89a" stroke="#3a2e1f" strokeWidth="1" />

        {/* Dorsal raphe nucleus DRN */}
        <g className="bio-pw-inspectable" onClick={inspect('raphe-dorsal')}>
          <circle cx="124" cy="120" r="6"
                  fill="#4a6b34" stroke="#2a3d1c" strokeWidth="1.2" />
          <text x="124" y="138" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="7" fontWeight="700"
                fill="#2a3d1c">DRN</text>
        </g>
        {/* Median raphe MRN */}
        <g className="bio-pw-inspectable" onClick={inspect('raphe-median')}>
          <circle cx="142" cy="138" r="5"
                  fill="#88a23a" stroke="#2a3d1c" strokeWidth="1.2" />
          <text x="142" y="152" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="7" fontWeight="700"
                fill="#2a3d1c">MRN</text>
        </g>

        {/* Targets */}
        <g className="bio-pw-inspectable" onClick={inspect('dlpfc')}>
          <circle cx="60" cy="50" r="6" className="bio-pw-brain-region" />
          <text x="60" y="42" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="7" fill="#3a2e1f">DLPFC</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('mpfc')}>
          <circle cx="100" cy="44" r="6" className="bio-pw-brain-region" />
          <text x="100" y="36" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="7" fill="#3a2e1f">mPFC</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('amygdala')}>
          <circle cx="200" cy="92" r="6" className="bio-pw-brain-region" />
          <text x="200" y="84" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="7" fill="#3a2e1f">amygdala</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('hippocampus-ca1')}>
          <circle cx="220" cy="120" r="6" className="bio-pw-brain-region" />
          <text x="220" y="138" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="7" fill="#3a2e1f">CA1</text>
        </g>

        {/* Projection lines from raphe */}
        <path className="bio-pw-projection-5ht"
              d="M 124 120 C 100 90, 80 70, 60 56" />
        <path className="bio-pw-projection-5ht"
              d="M 124 120 C 110 80, 100 56, 100 50" />
        <path className="bio-pw-projection-5ht"
              d="M 124 120 C 160 110, 190 96, 200 92" />
        <path className="bio-pw-projection-5ht"
              d="M 142 138 C 180 130, 210 124, 220 120" />

        <text x="14" y="174" fontFamily="Georgia, serif" fontStyle="italic"
              fontSize="8" fill="#6e3b1f">
          DRN → forebrain widely
        </text>
        <text x="160" y="174" fontFamily="Georgia, serif" fontStyle="italic"
              fontSize="8" fill="#6e3b1f">
          MRN → hippocampus
        </text>
      </g>

      {/* ============================================================== */}
      {/*  RIGHT PANEL — DRUG EFFECTS                                     */}
      {/* ============================================================== */}
      <g transform="translate(800, 270)">
        <rect x="0" y="0" width="580" height="270" rx="6"
              className="bio-pw-callout-drug" />
        <text x="290" y="20" textAnchor="middle" fontFamily="Georgia, serif"
              fontWeight="700" fontSize="13" fill="#1c2742">
          {t('Pharmacology — drug effects on 5-HT',
             'Pharmakologie — Wirkstoffe an der Serotonin-Synapse')}
        </text>

        {/* Reuptake blockers — SSRI / SNRI / TCA */}
        <g transform="translate(14, 32)">
          <text x="0" y="0" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#3a4a6a">
            {t('Reuptake blockers (SERT)', 'Wiederaufnahme-Hemmer (SERT)')}
          </text>
          {[
            { id: 'fluoxetine', l: 'Fluoxetine (Prozac)', s: 'SSRI', y: 16 },
            { id: 'sertraline', l: 'Sertraline (Zoloft)', s: 'SSRI', y: 30 },
            { id: 'paroxetine', l: 'Paroxetine (Paxil)', s: 'SSRI', y: 44 },
            { id: 'citalopram', l: 'Citalopram', s: 'SSRI', y: 58 },
            { id: 'venlafaxine', l: 'Venlafaxine', s: 'SNRI (5-HT + NE)', y: 72 },
            { id: 'amitriptyline', l: 'Amitriptyline', s: 'TCA (5-HT + NE + off-targets)', y: 86 },
          ].map((d) => (
            <g key={d.id} className="bio-pw-inspectable"
               onClick={inspect(d.id)}>
              <circle cx="-2" cy={d.y - 3} r="3"
                      fill="#3a4a6a" />
              <text x="8" y={d.y} fontFamily="Georgia, serif" fontSize="10"
                    fontWeight="700" fill="#1c2742">{d.l}</text>
              <text x="148" y={d.y} fontFamily="Georgia, serif" fontSize="9"
                    fontStyle="italic" fill="#3a4a6a">— {d.s}</text>
            </g>
          ))}
        </g>

        {/* MAOI block */}
        <g transform="translate(14, 144)">
          <text x="0" y="0" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#4f2c47">
            {t('MAO-A inhibitors', 'MAO-A-Hemmer')}
          </text>
          {[
            { id: 'phenelzine', l: 'Phenelzine', s: 'irreversible non-selective', y: 14 },
            { id: 'selegiline', l: 'Selegiline', s: 'MAO-B (low dose)', y: 28 },
          ].map((d) => (
            <g key={d.id} className="bio-pw-inspectable"
               onClick={inspect(d.id)}>
              <circle cx="-2" cy={d.y - 3} r="3" fill="#88527c" />
              <text x="8" y={d.y} fontFamily="Georgia, serif" fontSize="10"
                    fontWeight="700" fill="#4f2c47">{d.l}</text>
              <text x="92" y={d.y} fontFamily="Georgia, serif" fontSize="9"
                    fontStyle="italic" fill="#4f2c47">— {d.s}</text>
            </g>
          ))}
          <text x="0" y="46" fontFamily="Georgia, serif" fontStyle="italic"
                fontSize="8" fill="#c0392b">
            {t('⚠ tyramine cheese effect with MAO-A',
               '⚠ Tyramin-Kaeseeffekt bei MAO-A')}
          </text>
        </g>

        {/* 2A agonists */}
        <g transform="translate(290, 32)">
          <text x="0" y="0" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#5a1a1a">
            {t('5-HT2A agonists (hallucinogens)',
               '5-HT2A-Agonisten (Halluzinogene)')}
          </text>
          {[
            { id: 'lsd', l: 'LSD', s: 'partial agonist', y: 14 },
            { id: 'psilocybin', l: 'Psilocybin', s: '4-PO-DMT prodrug', y: 28 },
            { id: 'dmt', l: 'DMT', s: 'short-acting', y: 42 },
            { id: 'mescaline', l: 'Mescaline', s: 'phenethylamine', y: 56 },
          ].map((d) => (
            <g key={d.id} className="bio-pw-inspectable"
               onClick={inspect(d.id)}>
              <circle cx="-2" cy={d.y - 3} r="3" fill="#8a3a3a" />
              <text x="8" y={d.y} fontFamily="Georgia, serif" fontSize="10"
                    fontWeight="700" fill="#5a1a1a">{d.l}</text>
              <text x="84" y={d.y} fontFamily="Georgia, serif" fontSize="9"
                    fontStyle="italic" fill="#5a1a1a">— {d.s}</text>
            </g>
          ))}
        </g>

        {/* Releaser */}
        <g transform="translate(290, 100)">
          <text x="0" y="0" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#3a2e1f">
            {t('Monoamine releasers', 'Monoamin-Freisetzer')}
          </text>
          <g className="bio-pw-inspectable" onClick={inspect('mdma')}>
            <circle cx="-2" cy="11" r="3" fill="#c0392b" />
            <text x="8" y="14" fontFamily="Georgia, serif" fontSize="10"
                  fontWeight="700" fill="#3a2e1f">MDMA</text>
            <text x="68" y="14" fontFamily="Georgia, serif" fontSize="9"
                  fontStyle="italic" fill="#6e3b1f">
              — releases 5-HT, DA, NE
            </text>
          </g>
        </g>

        {/* Other targeted agents */}
        <g transform="translate(290, 138)">
          <text x="0" y="0" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#3a2e1f">
            {t('Targeted-receptor agents',
               'Rezeptor-spezifische Mittel')}
          </text>
          <g>
            <text x="0" y="14" fontFamily="Georgia, serif" fontSize="10"
                  fontWeight="700" fill="#3a4a6a">
              Triptans (sumatriptan)
            </text>
            <text x="140" y="14" fontFamily="Georgia, serif" fontSize="9"
                  fontStyle="italic" fill="#3a4a6a">
              — 5-HT1B/D · migraine
            </text>
          </g>
          <g>
            <text x="0" y="28" fontFamily="Georgia, serif" fontSize="10"
                  fontWeight="700" fill="#3a4a6a">
              Buspirone
            </text>
            <text x="70" y="28" fontFamily="Georgia, serif" fontSize="9"
                  fontStyle="italic" fill="#3a4a6a">
              — 5-HT1A partial · anxiolysis
            </text>
          </g>
          <g>
            <text x="0" y="42" fontFamily="Georgia, serif" fontSize="10"
                  fontWeight="700" fill="#3a4a6a">
              Ondansetron
            </text>
            <text x="80" y="42" fontFamily="Georgia, serif" fontSize="9"
                  fontStyle="italic" fill="#3a4a6a">
              — 5-HT3 antag · anti-emetic
            </text>
          </g>
          <g>
            <text x="0" y="56" fontFamily="Georgia, serif" fontSize="9.5"
                  fontWeight="700" fill="#3a4a6a">
              Atypical antipsychotics
            </text>
            <text x="160" y="56" fontFamily="Georgia, serif" fontSize="8.5"
                  fontStyle="italic" fill="#3a4a6a">
              — 5-HT2A inverse-agonist
            </text>
          </g>
          <g>
            <text x="0" y="70" fontFamily="Georgia, serif" fontSize="9.5"
                  fontWeight="700" fill="#3a4a6a">
              Cisapride / mosapride
            </text>
            <text x="158" y="70" fontFamily="Georgia, serif" fontSize="8.5"
                  fontStyle="italic" fill="#3a4a6a">
              — 5-HT4 agonist · GI
            </text>
          </g>
        </g>

        <text x="14" y="248" fontFamily="Georgia, serif" fontStyle="italic"
              fontSize="9" fill="#3a4a6a">
          {t('Click any drug name to inspect (pharmacokinetics, mechanism, side-effects).',
             'Klicke einen Wirkstoff fuer Details (Pharmakokinetik, Mechanismus, Nebenwirkungen).')}
        </text>
        <text x="14" y="260" fontFamily="Georgia, serif" fontStyle="italic"
              fontSize="9" fill="#c0392b">
          ⚠ {t('Combine 2 serotonergic drugs → serotonin syndrome risk.',
                'Zwei serotonerge Wirkstoffe → Serotonin-Syndrom-Risiko.')}
        </text>
      </g>

      {/* ============================================================== */}
      {/*  RIGHT PANEL — DISEASES                                         */}
      {/* ============================================================== */}
      <g transform="translate(800, 560)">
        <rect x="0" y="0" width="580" height="200" rx="6"
              fill="#f6e6e6" stroke="#8a3a4a" strokeWidth="1.2" />
        <text x="290" y="20" textAnchor="middle" fontFamily="Georgia, serif"
              fontWeight="700" fontSize="13" fill="#5a1d2d">
          {t('Disease panel — clinical relevance',
             'Krankheits-Panel — klinische Relevanz')}
        </text>

        {/* MDD */}
        <g className="bio-pw-inspectable" onClick={inspect('mdd')}>
          <rect x="14" y="32" width="180" height="46" rx="3"
                fill="#fbecec" stroke="#8a3a4a" strokeWidth="1" />
          <text x="22" y="48" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#5a1d2d">MDD</text>
          <text x="22" y="60" fontFamily="Georgia, serif" fontSize="8"
                fill="#5a1d2d">major depressive disorder</text>
          <text x="22" y="72" fontFamily="Georgia, serif" fontStyle="italic"
                fontSize="8" fill="#3a4a6a">
            monoamine hypothesis · SSRIs first-line
          </text>
        </g>

        {/* GAD */}
        <g className="bio-pw-inspectable" onClick={inspect('gad')}>
          <rect x="208" y="32" width="180" height="46" rx="3"
                fill="#fbecec" stroke="#8a3a4a" strokeWidth="1" />
          <text x="216" y="48" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#5a1d2d">GAD</text>
          <text x="216" y="60" fontFamily="Georgia, serif" fontSize="8"
                fill="#5a1d2d">generalized anxiety</text>
          <text x="216" y="72" fontFamily="Georgia, serif" fontStyle="italic"
                fontSize="8" fill="#3a4a6a">
            SSRIs · SNRIs · buspirone
          </text>
        </g>

        {/* OCD */}
        <g className="bio-pw-inspectable" onClick={inspect('ocd')}>
          <rect x="402" y="32" width="164" height="46" rx="3"
                fill="#fbecec" stroke="#8a3a4a" strokeWidth="1" />
          <text x="410" y="48" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#5a1d2d">OCD</text>
          <text x="410" y="60" fontFamily="Georgia, serif" fontSize="8"
                fill="#5a1d2d">obsessive-compulsive</text>
          <text x="410" y="72" fontFamily="Georgia, serif" fontStyle="italic"
                fontSize="8" fill="#3a4a6a">
            high-dose SSRIs · CBT
          </text>
        </g>

        {/* Migraine */}
        <g className="bio-pw-inspectable" onClick={inspect('migraine')}>
          <rect x="14" y="86" width="180" height="46" rx="3"
                fill="#fbecec" stroke="#8a3a4a" strokeWidth="1" />
          <text x="22" y="102" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#5a1d2d">Migraine</text>
          <text x="22" y="114" fontFamily="Georgia, serif" fontSize="8"
                fill="#5a1d2d">trigeminovascular</text>
          <text x="22" y="126" fontFamily="Georgia, serif" fontStyle="italic"
                fontSize="8" fill="#3a4a6a">
            triptans (5-HT1B/D agonists)
          </text>
        </g>

        {/* Serotonin syndrome */}
        <g>
          <rect x="208" y="86" width="358" height="46" rx="3"
                fill="#fbecec" stroke="#c0392b" strokeWidth="1.4"
                strokeDasharray="3 2" />
          <text x="216" y="102" fontFamily="Georgia, serif" fontWeight="700"
                fontSize="11" fill="#c0392b">⚠ Serotonin syndrome</text>
          <text x="216" y="114" fontFamily="Georgia, serif" fontSize="8"
                fill="#5a1d2d">
            triad: autonomic + neuromuscular + mental status
          </text>
          <text x="216" y="126" fontFamily="Georgia, serif" fontStyle="italic"
                fontSize="8" fill="#5a1d2d">
            cause: combining serotonergic agents (e.g. SSRI + MAOI)
          </text>
        </g>

        {/* Trivia box: 90% in gut */}
        <g>
          <rect x="14" y="142" width="552" height="42" rx="3"
                fill="#fff7e3" stroke="#6e3b1f" strokeWidth="1"
                strokeDasharray="2 2" />
          <text x="290" y="158" textAnchor="middle" fontFamily="Georgia, serif"
                fontWeight="700" fontSize="10" fill="#6e3b1f">
            {t('Trivia: ~90% of body 5-HT lives in the gut',
               'Trivia: ~90% des Koerper-Serotonins befinden sich im Darm')}
          </text>
          <text x="290" y="172" textAnchor="middle" fontFamily="Georgia, serif"
                fontStyle="italic" fontSize="8" fill="#3a2e1f">
            {t('Enterochromaffin cells release 5-HT to coordinate motility & secretion. Platelets store and dump 5-HT for vasoconstriction.',
               'Enterochromaffin-Zellen setzen 5-HT zur Koordination von Motilitaet & Sekretion frei. Thrombozyten speichern 5-HT fuer Vasokonstriktion.')}
          </text>
        </g>
      </g>

      {/* ============================================================== */}
      {/*  BOTTOM-LEFT — POST-SYNAPTIC NEURON & DOWNSTREAM SUMMARY        */}
      {/* ============================================================== */}
      <g transform="translate(20, 770)">
        <rect x="0" y="0" width="760" height="118" rx="6"
              className="bio-pw-callout-box" />
        <text x="380" y="18" textAnchor="middle" fontFamily="Georgia, serif"
              fontWeight="700" fontSize="12" fill="#3a2e1f">
          {t('Receptor signalling cheat-sheet',
             'Rezeptor-Signalweg-Spickzettel')}
        </text>

        {/* Mini summary table */}
        {[
          { x: 14, name: '5-HT1A/B', g: 'Gi', eff: '↓cAMP · ↑GIRK', col: '#3a4a6a' },
          { x: 138, name: '5-HT2A/C', g: 'Gq', eff: '↑PLC · ↑IP₃ · ↑Ca²⁺', col: '#5a1a1a' },
          { x: 282, name: '5-HT3', g: 'iono', eff: 'Na⁺/K⁺ inrush → EPSP', col: '#c0392b' },
          { x: 418, name: '5-HT4/6/7', g: 'Gs', eff: '↑cAMP · ↑PKA', col: '#1f4a30' },
          { x: 554, name: 'SERT', g: 'sym', eff: 'Na⁺/Cl⁻ in · 5-HT in · K⁺ out', col: '#4f2c47' },
        ].map((row) => (
          <g key={row.name} transform={`translate(${row.x}, 30)`}>
            <rect x="0" y="0" width="120" height="76" rx="4"
                  fill="#fff7e3" stroke={row.col} strokeWidth="1" />
            <text x="60" y="18" textAnchor="middle"
                  fontFamily="Georgia, serif" fontWeight="700" fontSize="10"
                  fill={row.col}>{row.name}</text>
            <text x="60" y="34" textAnchor="middle"
                  fontFamily="Georgia, serif" fontStyle="italic" fontSize="9"
                  fill={row.col}>{row.g}</text>
            <text x="60" y="54" textAnchor="middle"
                  fontFamily="Georgia, serif" fontSize="8"
                  fill="#3a2e1f">{row.eff}</text>
          </g>
        ))}
      </g>

      {/* ============================================================== */}
      {/*  Decorative AP travelling pulse along axon (top)                */}
      {/* ============================================================== */}
      <g pointerEvents="none">
        <line x1="64" y1="100" x2="60" y2="170"
              stroke="#3a2e1f" strokeWidth="2" strokeLinecap="round" />
        <circle cx="62" cy="135" r="4"
                fill="#c0392b" className="bio-pw-anim-ap-travel" />
      </g>

      {/* Cleft -> SERT recapture pull arrow (decorative) */}
      <path d="M 380 510 Q 320 506, 270 502"
            fill="none" stroke="#88527c" strokeWidth="1"
            strokeDasharray="2 2" pointerEvents="none" />

      {/* ============================================================== */}
      {/*  HOTSPOT LAYER (existing pin-style overlays)                    */}
      {/* ============================================================== */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(SerotoninDetailLayout);
