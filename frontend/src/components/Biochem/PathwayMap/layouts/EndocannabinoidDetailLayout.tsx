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
 * Stage — Endocannabinoid System (eCB).
 *
 * Schoolbook-style detailed close-up. Pedagogical hierarchy is FLIPPED to
 * teach the central point: 2-AG and anandamide are RETROGRADE messengers.
 *
 *   TOP HALF       =  POST-SYNAPTIC SPINE  (synthesis on demand)
 *   MIDDLE BAND    =  CLEFT — eCBs travel BACKWARDS, downward
 *   BOTTOM HALF    =  PRE-SYNAPTIC TERMINAL (CB1 site of action)
 *
 * Heavy biological detail. Every salient structure is clickable for inspect.
 */
function EndocannabinoidDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);
  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ---------------------------------------------------------------------------
  // Pre-computed positions
  // ---------------------------------------------------------------------------

  // POST-SYNAPTIC SPINE on TOP (mushroom flipped, neck pointing up).
  // Spine head sits roughly y=80..280, neck rises to y=40.
  const spine =
    'M 360 280 ' +
    'C 340 240 340 200 360 170 ' +
    'C 380 140 440 110 540 100 ' +
    'L 600 100 ' +
    'C 620 100 630 90 630 70 ' +
    'L 630 30 ' +
    'C 630 12 650 2 680 2 ' +
    'L 740 2 ' +
    'C 770 2 790 12 790 30 ' +
    'L 790 70 ' +
    'C 790 90 800 100 820 100 ' +
    'L 880 100 ' +
    'C 980 110 1040 140 1060 170 ' +
    'C 1080 200 1080 240 1060 280 ' +
    'C 1040 320 980 350 880 360 ' +
    'L 540 360 ' +
    'C 440 350 380 320 360 280 Z';

  // PSD lies along the BOTTOM edge of the spine head (faces the cleft below).
  const psdY = 368;

  // Cleft sits between y=380 and y=460 — eCBs drift DOWNWARD here (retrograde).
  const cleftTop = 380;
  const cleftBot = 460;

  // PRE-SYNAPTIC bouton at BOTTOM. Two boutons side-by-side:
  //   left  = glutamatergic  (DSE)
  //   right = GABAergic      (DSI)
  const boutonGlu =
    'M 240 470 ' +
    'C 230 510 240 580 260 620 ' +
    'C 280 660 340 690 420 695 ' +
    'L 620 695 ' +
    'C 660 695 680 680 685 645 ' +
    'L 685 510 ' +
    'C 680 480 660 470 620 470 Z';

  const boutonGaba =
    'M 715 470 ' +
    'L 985 470 ' +
    'C 1025 470 1045 480 1050 510 ' +
    'L 1050 645 ' +
    'C 1055 680 1075 695 1115 695 ' +
    'L 1140 695 ' +
    'C 1170 695 1180 680 1175 645 ' +
    'C 1170 600 1150 540 1130 510 ' +
    'C 1110 480 1080 470 1040 470 Z';

  // Active zones face UP toward the cleft.
  const azGluY = 472;
  const azGabaY = 472;

  // CB1 receptor positions on each bouton membrane (along the active zone).
  const cb1GluXs = [340, 430, 520, 600];
  const cb1GabaXs = [780, 870, 960, 1040];

  // Cav channels — on Glu bouton (P/Q-type) and on GABA bouton (N-type).
  const cavGluXs = [380, 470, 560];
  const cavGabaXs = [820, 910, 1000];

  // Vesicles in each bouton (RRP-style cluster, smaller for clarity).
  const gluVesicles: Array<[number, number]> = [
    [310, 540],
    [360, 555],
    [410, 535],
    [460, 560],
    [510, 540],
    [560, 555],
    [610, 545],
    [340, 590],
    [430, 590],
    [520, 590],
    [600, 590],
    [380, 625],
    [470, 625],
    [560, 625],
  ];
  const gabaVesicles: Array<[number, number]> = [
    [760, 540],
    [810, 555],
    [860, 535],
    [910, 560],
    [960, 540],
    [1010, 555],
    [1060, 545],
    [800, 590],
    [880, 590],
    [960, 590],
    [1040, 590],
    [840, 625],
    [920, 625],
    [1010, 625],
  ];

  // Endocannabinoid molecules drifting DOWNWARD from spine to boutons.
  // Each tuple: [x, y, delay, target ('2ag' | 'aea')]
  const ecbMolecules: Array<[number, number, number, '2ag' | 'aea']> = [
    [430, 360, 0.0, '2ag'],
    [490, 360, 0.4, '2ag'],
    [560, 360, 0.8, 'aea'],
    [640, 360, 0.2, '2ag'],
    [720, 360, 0.6, 'aea'],
    [800, 360, 1.0, '2ag'],
    [870, 360, 0.3, '2ag'],
    [940, 360, 0.7, 'aea'],
    [1000, 360, 0.1, '2ag'],
    [1050, 360, 0.5, '2ag'],
  ];

  // Faint criss-cross actin filaments in spine head (top region).
  const actinPaths: string[] = [
    'M 420 130 Q 480 150 540 140 T 660 160 T 780 150 T 920 160',
    'M 410 180 Q 470 200 540 190 T 660 210 T 780 200 T 970 200',
    'M 460 220 Q 520 240 600 235 T 740 245 T 880 240',
    'M 420 260 Q 500 240 580 250 T 720 260 T 860 255',
  ];

  // Microtubule scaffold inside boutons (faint).
  const microtubules: Array<[number, number, number, number]> = [
    [280, 690, 360, 540],
    [330, 690, 420, 540],
    [380, 690, 480, 540],
    [430, 690, 540, 540],
    [480, 690, 600, 540],
    [770, 690, 850, 540],
    [820, 690, 910, 540],
    [870, 690, 970, 540],
    [920, 690, 1030, 540],
    [970, 690, 1080, 540],
  ];

  // Right-side panel x base
  const panelX = 1190;

  return (
    <svg
      viewBox="0 -60 1400 960"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
    >
      {/* ===== Defs ===== */}
      <defs>
        {/* Endocannabinoid moss-green theme gradients */}
        <radialGradient id="ecb-spine-grad" cx="50%" cy="55%" r="70%">
          <stop offset="0%" stopColor="#eef5dc" />
          <stop offset="100%" stopColor="#bcd09a" />
        </radialGradient>
        <radialGradient id="ecb-bouton-grad" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#fff1d9" />
          <stop offset="100%" stopColor="#e5c89a" />
        </radialGradient>
        <radialGradient id="ecb-bouton-gaba-grad" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#e5f1f0" />
          <stop offset="100%" stopColor="#a3c8c6" />
        </radialGradient>
        <radialGradient id="ecb-vesicle-glu" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff8d6" />
          <stop offset="55%" stopColor="#f5d96a" />
          <stop offset="100%" stopColor="#a07b14" />
        </radialGradient>
        <radialGradient id="ecb-vesicle-gaba" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e2f4f0" />
          <stop offset="55%" stopColor="#7fb8a8" />
          <stop offset="100%" stopColor="#1f5a52" />
        </radialGradient>
        <linearGradient id="ecb-cleft-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfe8f0" />
          <stop offset="50%" stopColor="#cfdbe6" />
          <stop offset="100%" stopColor="#dfe8f0" />
        </linearGradient>
        <radialGradient id="ecb-mito-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#ffd6a1" />
          <stop offset="100%" stopColor="#b25515" />
        </radialGradient>
        <radialGradient id="ecb-molecule-grad" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#cae0a0" />
          <stop offset="100%" stopColor="#5d7a30" />
        </radialGradient>
        <radialGradient id="ecb-cb1-grad" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#a3c270" />
          <stop offset="100%" stopColor="#3d521f" />
        </radialGradient>
        <pattern id="ecb-membrane-pattern" width="14" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.5" fill="#7a5a20" />
          <circle cx="10" cy="3" r="1.5" fill="#7a5a20" />
        </pattern>
        <filter id="ecb-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
        <marker id="ecb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#3d521f" />
        </marker>
        <marker id="ecb-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#a82a2a" />
        </marker>
        <marker id="ecb-arrow-moss" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#6b8e3a" />
        </marker>
      </defs>

      {/* ===== Background ===== */}
      <rect x="0" y="-60" width="1400" height="960" fill="#fbf8ee" />
      <rect x="0" y="-60" width="1400" height="960" fill="url(#ecb-membrane-pattern)" opacity="0.04" />

      {/* Title */}
      <text
        x="700"
        y="-32"
        textAnchor="middle"
        className="bio-pw-stage-title"
        fontSize="22"
        fontWeight="700"
        fill="#3d521f"
      >
        {t(
          'Endocannabinoid System — the retrograde messenger',
          'Endocannabinoid-System — der retrograde Botenstoff'
        )}
      </text>
      <text x="700" y="-10" textAnchor="middle" fontSize="13" fill="#5d7a30" fontStyle="italic">
        {t(
          '2-AG · anandamide · CB1 · DSI / DSE · synthesised on demand',
          '2-AG · Anandamid · CB1 · DSI / DSE · bedarfsabhängig synthetisiert'
        )}
      </text>

      {/* ===== Big retrograde direction arrow (flow indicator) ===== */}
      <g pointerEvents="none">
        <path
          d="M 80 250 C 80 350 80 460 80 580"
          stroke="#6b8e3a"
          strokeWidth="3"
          fill="none"
          strokeDasharray="6 4"
          markerEnd="url(#ecb-arrow-moss)"
          opacity="0.85"
        />
        <text x="92" y="320" fontSize="11" fontWeight="700" fill="#3d521f">
          {t('RETROGRADE', 'RETROGRAD')}
        </text>
        <text x="92" y="338" fontSize="10" fontStyle="italic" fill="#3d521f">
          {t('post → pre', 'post → prä')}
        </text>
        <text x="92" y="354" fontSize="9" fill="#5d7a30">
          {t('eCB flow', 'eCB-Fluss')}
        </text>
      </g>

      {/* =====================================================================
           POST-SYNAPTIC SPINE  (TOP HALF — synthesis site)
         ===================================================================== */}

      <text x="180" y="80" fontSize="14" fontWeight="700" fill="#3d521f">
        {t('POST-SYNAPTIC SPINE', 'POSTSYNAPTISCHER DORN')}
      </text>
      <text x="180" y="96" fontSize="11" fontStyle="italic" fill="#5d7a30">
        {t('— eCB synthesis site (top!)', '— eCB-Syntheseort (oben!)')}
      </text>

      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path
          d={spine}
          fill="url(#ecb-spine-grad)"
          stroke="#3d521f"
          strokeWidth="2.5"
          className="bio-pw-post-spine"
        />
      </g>

      {/* Dendrite shaft (top, feeding into the spine neck) */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <rect x="540" y="0" width="320" height="34" fill="#bcd09a" stroke="#3d521f" strokeWidth="1.6" />
        <text x="700" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3210">
          {t('dendrite shaft', 'Dendritenschaft')}
        </text>
      </g>

      {/* Actin scaffold inside spine */}
      <g pointerEvents="none" opacity="0.45">
        {actinPaths.map((d, i) => (
          <path key={`actin-${i}`} d={d} stroke="#3d521f" strokeWidth="1.0" fill="none" />
        ))}
      </g>
      <text x="430" y="178" fontSize="9" fontStyle="italic" fill="#3d521f" opacity="0.85">
        {t('actin scaffold', 'Aktin-Gerüst')}
      </text>

      {/* Spine apparatus (smooth ER store of Ca2+) */}
      <g pointerEvents="none">
        <path
          d="M 600 220 Q 660 200 720 220 Q 780 240 740 270 Q 700 300 660 285 Q 620 270 600 220 Z"
          fill="none"
          stroke="#3d521f"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.7"
        />
        <path d="M 620 235 Q 680 220 740 240" stroke="#3d521f" strokeWidth="0.8" fill="none" opacity="0.55" />
        <path d="M 615 260 Q 680 245 745 265" stroke="#3d521f" strokeWidth="0.8" fill="none" opacity="0.55" />
        <text x="675" y="312" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#1e3210">
          {t('spine apparatus (Ca²⁺ store)', 'Dorn-Apparat (Ca²⁺-Speicher)')}
        </text>
      </g>

      {/* Mitochondrion in spine */}
      <g>
        <ellipse cx="430" cy="230" rx="32" ry="16" fill="url(#ecb-mito-grad)" stroke="#7a3010" strokeWidth="1.2" />
        {[-22, -12, -2, 8, 18].map((dx, i) => (
          <path
            key={`mito-cri-${i}`}
            d={`M ${430 + dx} 218 q ${dx > 0 ? -6 : 6} 6 0 12 q ${dx > 0 ? 6 : -6} 6 0 12`}
            stroke="#7a3010"
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
        ))}
        <text x="430" y="258" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#7a3010">
          {t('mitochondrion (ATP)', 'Mitochondrion (ATP)')}
        </text>
      </g>

      {/* PSD-95 band along bottom of spine (facing cleft below) */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x="380" y={psdY - 12} width="660" height="11" fill="#1e3210" opacity="0.85" />
        <rect x="380" y={psdY - 1} width="660" height="3" fill="#3d521f" opacity="0.6" />
        <text x="710" y={psdY - 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
          {t('POST-SYNAPTIC DENSITY', 'POSTSYNAPTISCHE DICHTE')}
        </text>
      </g>

      {/* ----- Incoming Glu signal: NMDA + mGluR1/5 trigger Ca2+ rise ----- */}

      {/* NMDA receptor (left of PSD) */}
      <g className="bio-pw-inspectable" onClick={inspect('nmda')}>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i / 4) * 2 * Math.PI - Math.PI / 2;
          const cx = 460 + Math.cos(angle) * 9;
          const cy = psdY - 7 + Math.sin(angle) * 3;
          return (
            <ellipse
              key={`nmda-${i}`}
              cx={cx}
              cy={cy}
              rx="5"
              ry="14"
              fill="#d27a3a"
              stroke="#7a3010"
              strokeWidth="1"
            />
          );
        })}
        <ellipse cx="460" cy={psdY - 7} rx="3" ry="10" fill="#fff8e7" />
        <text x="460" y={psdY - 32} textAnchor="middle" fontSize="9" fontWeight="700" fill="#7a3010">
          NMDA-R
        </text>
        <text x="460" y={psdY + 16} textAnchor="middle" fontSize="8" fill="#7a3010">
          Ca²⁺ {t('influx', 'Einstrom')}
        </text>
      </g>

      {/* mGluR1/5 — metabotropic, triggers PLC */}
      <g className="bio-pw-inspectable" onClick={inspect('mglur1')}>
        <g transform={`translate(560 ${psdY - 6})`}>
          {[-9, -5, -1, 3, 7, 11, 15].map((dx, i) => (
            <rect key={`mglur-tm-${i}`} x={dx} y="-12" width="3" height="14" fill="#a04a18" stroke="#3a1808" strokeWidth="0.5" />
          ))}
          <circle cx="3" cy="6" r="6" fill="#a04a18" stroke="#3a1808" strokeWidth="0.6" />
          <circle cx="-2" cy="11" r="3" fill="#cc8a44" stroke="#3a1808" strokeWidth="0.5" />
          <circle cx="8" cy="11" r="3" fill="#cc8a44" stroke="#3a1808" strokeWidth="0.5" />
          <text x="3" y="-18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5a1808">
            mGluR1/5
          </text>
        </g>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('mglur5')}>
        <g transform={`translate(640 ${psdY - 6})`}>
          {[-9, -5, -1, 3, 7, 11, 15].map((dx, i) => (
            <rect key={`mglur5-tm-${i}`} x={dx} y="-12" width="3" height="14" fill="#a04a18" stroke="#3a1808" strokeWidth="0.5" />
          ))}
          <circle cx="3" cy="6" r="6" fill="#a04a18" stroke="#3a1808" strokeWidth="0.6" />
        </g>
      </g>

      {/* Ca2+ droplets pouring into spine from NMDA */}
      <g pointerEvents="none">
        {[0, 1, 2, 3].map((i) => (
          <g key={`ca-in-${i}`} className="bio-pw-anim-ca-influx">
            <circle cx={460} cy={psdY - 24} r="3.6" fill="#3a8a5e" stroke="#155538" strokeWidth="0.5">
              <animate
                attributeName="cy"
                from={psdY + 4}
                to={psdY - 90}
                dur="1.6s"
                begin={`${i * 0.32}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur="1.6s"
                begin={`${i * 0.32}s`}
                repeatCount="indefinite"
              />
            </circle>
            <text x={460} y={psdY - 22} textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff" pointerEvents="none">
              Ca
              <animate
                attributeName="y"
                from={psdY + 6}
                to={psdY - 88}
                dur="1.6s"
                begin={`${i * 0.32}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur="1.6s"
                begin={`${i * 0.32}s`}
                repeatCount="indefinite"
              />
            </text>
          </g>
        ))}
      </g>

      {/* Ca2+ pool in spine (intracellular cloud) */}
      <g pointerEvents="none">
        <ellipse cx="540" cy="200" rx="120" ry="40" fill="#3a8a5e" opacity="0.12" />
        <text x="540" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#155538">
          ↑ Ca²⁺{t('  rises', '  steigt')}
        </text>
        <text x="540" y="176" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#155538">
          {t('triggers eCB synthesis', 'löst eCB-Synthese aus')}
        </text>
      </g>

      {/* ----- Synthesis machinery: PLC → DAG → DAGL → 2-AG ----- */}

      {/* PLC enzyme — produces DAG from PIP2 */}
      <g className="bio-pw-inspectable" onClick={inspect('mglur5')}>
        <ellipse cx="700" cy={psdY - 50} rx="22" ry="11" fill="#a08acb" stroke="#5a3870" strokeWidth="1.2" />
        <text x="700" y={psdY - 47} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
          PLC
        </text>
        <text x="700" y={psdY - 32} textAnchor="middle" fontSize="7" fontStyle="italic" fill="#5a3870">
          PIP₂ → DAG
        </text>
      </g>

      {/* DAGL enzyme — main 2-AG producer */}
      <g className="bio-pw-inspectable" onClick={inspect('dagl')}>
        <rect x="755" y={psdY - 60} width="44" height="20" rx="3" fill="#6b8e3a" stroke="#3d521f" strokeWidth="1.2" />
        <text x="777" y={psdY - 46} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
          DAGL-α
        </text>
        <text x="777" y={psdY - 65} textAnchor="middle" fontSize="8" fontWeight="700" fill="#3d521f">
          {t('makes 2-AG', 'macht 2-AG')}
        </text>
        <text x="777" y={psdY - 28} textAnchor="middle" fontSize="7" fontStyle="italic" fill="#3d521f">
          DAG → 2-AG
        </text>
      </g>

      {/* NAPE-PLD enzyme — produces anandamide */}
      <g className="bio-pw-inspectable" onClick={inspect('nape-pld')}>
        <rect x="820" y={psdY - 60} width="56" height="20" rx="3" fill="#5d7a30" stroke="#3d521f" strokeWidth="1.2" />
        <text x="848" y={psdY - 46} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
          NAPE-PLD
        </text>
        <text x="848" y={psdY - 65} textAnchor="middle" fontSize="8" fontWeight="700" fill="#3d521f">
          {t('makes AEA', 'macht AEA')}
        </text>
        <text x="848" y={psdY - 28} textAnchor="middle" fontSize="7" fontStyle="italic" fill="#3d521f">
          NAPE → AEA
        </text>
      </g>

      {/* FAAH — degrades AEA, mostly post-synaptic, intracellular */}
      <g className="bio-pw-inspectable" onClick={inspect('faah')}>
        <rect x="895" y={psdY - 60} width="38" height="20" rx="3" fill="#88527c" stroke="#3a1855" strokeWidth="1.2" />
        <text x="914" y={psdY - 46} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
          FAAH
        </text>
        <text x="914" y={psdY - 65} textAnchor="middle" fontSize="8" fontStyle="italic" fill="#5a2670">
          {t('clears AEA', 'baut AEA ab')}
        </text>
        <text x="914" y={psdY - 28} textAnchor="middle" fontSize="7" fontStyle="italic" fill="#5a2670">
          AEA → AA + EA
        </text>
      </g>

      {/* Substrate flow arrows: Ca → DAGL/NAPE-PLD */}
      <g pointerEvents="none">
        <path d="M 540 220 Q 660 240 750 380" stroke="#155538" strokeWidth="1.3" fill="none" strokeDasharray="3 3" markerEnd="url(#ecb-arrow)" />
        <text x="660" y="252" fontSize="9" fontStyle="italic" fill="#155538">
          {t('Ca²⁺ activates DAGL / NAPE-PLD', 'Ca²⁺ aktiviert DAGL / NAPE-PLD')}
        </text>
      </g>

      {/* "On-demand" emphasis bubble */}
      <g pointerEvents="none">
        <rect x="950" y="140" width="240" height="60" rx="8" fill="#eef5dc" stroke="#3d521f" strokeWidth="1.4" />
        <text x="1070" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3d521f">
          {t('SYNTHESISED ON DEMAND', 'BEDARFSABHÄNGIG SYNTHETISIERT')}
        </text>
        <text x="1070" y="176" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#3d521f">
          {t('NOT stored in vesicles!', 'NICHT in Vesikeln gespeichert!')}
        </text>
        <text x="1070" y="190" textAnchor="middle" fontSize="9" fill="#3d521f">
          {t('lipids are made from membrane', 'Lipide aus Membran erzeugt')}
        </text>
      </g>

      {/* ----- 2-AG and AEA molecules at synthesis sites (lipid wavy glyphs) ----- */}
      {/* Anandamide (AEA) — placed in spine, well above enzyme row */}
      <g className="bio-pw-inspectable" onClick={inspect('anandamide')}>
        <g transform="translate(540, 268)">
          {/* polyunsaturated fatty acid tail */}
          <path
            d="M -28 0 Q -22 -5 -16 0 Q -10 5 -4 0 Q 2 -5 8 0 Q 14 5 20 0"
            stroke="#3d521f"
            strokeWidth="1.4"
            fill="none"
            className="bio-pw-nt-glyph-ecb"
          />
          {/* head group (ethanolamine) */}
          <circle cx="24" cy="0" r="4" fill="#6b8e3a" stroke="#3d521f" strokeWidth="1" />
          <text x="24" y="2.5" textAnchor="middle" fontSize="5" fontWeight="700" fill="#fff">N</text>
          <text x="-4" y="-9" textAnchor="middle" fontSize="8" fontWeight="700" fill="#3d521f">
            AEA
          </text>
          <text x="-4" y="14" textAnchor="middle" fontSize="6" fontStyle="italic" fill="#3d521f">
            anandamide
          </text>
        </g>
      </g>

      {/* 2-AG — placed in spine, above enzyme row */}
      <g className="bio-pw-inspectable" onClick={inspect('2-ag')}>
        <g transform="translate(880, 268)">
          <path
            d="M -28 0 Q -22 -5 -16 0 Q -10 5 -4 0 Q 2 -5 8 0 Q 14 5 20 0"
            stroke="#3d521f"
            strokeWidth="1.4"
            fill="none"
            className="bio-pw-nt-glyph-ecb"
          />
          <circle cx="24" cy="0" r="4" fill="#6b8e3a" stroke="#3d521f" strokeWidth="1" />
          <text x="24" y="2.5" textAnchor="middle" fontSize="5" fontWeight="700" fill="#fff">G</text>
          <text x="-4" y="-9" textAnchor="middle" fontSize="8" fontWeight="700" fill="#3d521f">
            2-AG
          </text>
          <text x="-4" y="14" textAnchor="middle" fontSize="6" fontStyle="italic" fill="#3d521f">
            2-arachidonoylglycerol
          </text>
        </g>
      </g>

      {/* =====================================================================
           SYNAPTIC CLEFT  (middle band — eCBs travel BACKWARD)
         ===================================================================== */}

      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect
          x="270"
          y={cleftTop}
          width="900"
          height={cleftBot - cleftTop}
          fill="url(#ecb-cleft-grad)"
          stroke="#7a8a9a"
          strokeWidth="1"
          className="bio-pw-cleft-bg"
        />
      </g>
      <text x="700" y={cleftTop + 14} textAnchor="middle" fontSize="11" fontWeight="700" fill="#384858">
        {t('SYNAPTIC CLEFT', 'SYNAPTISCHER SPALT')}
      </text>
      <text x="700" y={cleftTop + 28} textAnchor="middle" fontSize="9" fontStyle="italic" fill="#384858">
        {t('width ~20–40 nm', 'Breite ~20–40 nm')}
      </text>

      {/* Big retrograde flow arrows in cleft */}
      <g pointerEvents="none">
        {[420, 570, 730, 880, 1020].map((x, i) => (
          <path
            key={`flow-${i}`}
            d={`M ${x} ${cleftTop + 6} L ${x} ${cleftBot - 4}`}
            stroke="#6b8e3a"
            strokeWidth="2.2"
            strokeDasharray="4 3"
            markerEnd="url(#ecb-arrow-moss)"
            opacity="0.75"
          />
        ))}
      </g>
      <text x="700" y={cleftBot - 6} textAnchor="middle" fontSize="10" fontWeight="700" fill="#3d521f">
        {t('eCBs flow BACKWARD: post → pre', 'eCBs fließen RÜCKWÄRTS: post → prä')}
      </text>

      {/* eCB molecules drifting downward */}
      {ecbMolecules.map(([x, y, delay, kind], i) => (
        <g
          key={`ecb-${i}`}
          className="bio-pw-inspectable"
          onClick={inspect(kind === '2ag' ? '2-ag' : 'anandamide')}
        >
          <g transform={`translate(${x} ${y})`}>
            <g className="bio-pw-anim-retrograde">
              <path
                d="M -10 0 Q -7 -3 -4 0 Q -1 3 2 0 Q 5 -3 8 0"
                stroke="#3d521f"
                strokeWidth="1.4"
                fill="none"
                className="bio-pw-nt-glyph-ecb"
              />
              <circle cx="11" cy="0" r="3" fill="#6b8e3a" stroke="#3d521f" strokeWidth="0.7" />
            </g>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              dur="2.6s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              from={`${x} ${y}`}
              to={`${x + (i % 2 === 0 ? 10 : -10)} ${y + 90}`}
              dur="2.6s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </g>
        </g>
      ))}

      {/* Cleft side annotation - lipids diffuse via membrane */}
      <g pointerEvents="none">
        <rect x="290" y={cleftTop - 4} width="180" height="22" rx="4" fill="#fffaf0" stroke="#3d521f" strokeWidth="0.8" />
        <text x="380" y={cleftTop + 11} textAnchor="middle" fontSize="9" fontStyle="italic" fill="#3d521f">
          {t('lipids — no transporter needed', 'Lipide — kein Transporter nötig')}
        </text>
      </g>
      <g pointerEvents="none">
        <rect x="950" y={cleftTop - 4} width="220" height="22" rx="4" fill="#fffaf0" stroke="#3d521f" strokeWidth="0.8" />
        <text x="1060" y={cleftTop + 11} textAnchor="middle" fontSize="9" fontStyle="italic" fill="#3d521f">
          {t('AEA t½ ~5 min · 2-AG faster', 'AEA HWZ ~5 min · 2-AG schneller')}
        </text>
      </g>

      {/* =====================================================================
           PRE-SYNAPTIC TERMINALS  (BOTTOM HALF — site of CB1 action)
         ===================================================================== */}

      {/* ----- LEFT bouton: GLUTAMATERGIC → CB1 → DSE ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path
          d={boutonGlu}
          fill="url(#ecb-bouton-grad)"
          stroke="#5a3c10"
          strokeWidth="2.5"
          className="bio-pw-pre-terminal"
        />
      </g>
      <text x="248" y="685" fontSize="11" fontWeight="700" fill="#5a3c10">
        {t('PRE-SYNAPTIC (Glu)', 'PRÄSYNAPTISCH (Glu)')}
      </text>
      <text x="248" y="697" fontSize="9" fontStyle="italic" fill="#5a3c10">
        {t('CB1 → DSE', 'CB1 → DSE')}
      </text>

      {/* ----- RIGHT bouton: GABAERGIC → CB1 → DSI ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path
          d={boutonGaba}
          fill="url(#ecb-bouton-gaba-grad)"
          stroke="#1f5a52"
          strokeWidth="2.5"
          className="bio-pw-pre-terminal"
        />
      </g>
      <text x="1090" y="685" textAnchor="end" fontSize="11" fontWeight="700" fill="#1f5a52">
        {t('PRE-SYNAPTIC (GABA)', 'PRÄSYNAPTISCH (GABA)')}
      </text>
      <text x="1090" y="697" textAnchor="end" fontSize="9" fontStyle="italic" fill="#1f5a52">
        {t('CB1 → DSI', 'CB1 → DSI')}
      </text>

      {/* Microtubule scaffolding (faint criss-cross in both boutons) */}
      <g pointerEvents="none" opacity="0.22">
        {microtubules.map(([x1, y1, x2, y2], i) => (
          <line key={`mt-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5a3c10" strokeWidth="0.7" strokeDasharray="3 3" />
        ))}
      </g>

      {/* ----- Active zones ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x="290" y={azGluY - 4} width="380" height="8" fill="#5a3c10" opacity="0.65" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x="730" y={azGabaY - 4} width="350" height="8" fill="#1f5a52" opacity="0.65" />
      </g>

      {/* ----- CB1 receptors on Glu bouton ----- */}
      {cb1GluXs.map((x, i) => (
        <g key={`cb1g-${i}`} className="bio-pw-inspectable" onClick={inspect('cb1')}>
          <g transform={`translate(${x} ${azGluY + 6})`}>
            {/* 7 transmembrane helices (7TM GPCR) */}
            {[-12, -8, -4, 0, 4, 8, 12].map((dx, j) => (
              <rect
                key={`cb1g-tm-${j}`}
                x={dx - 1.5}
                y={-12}
                width="3"
                height="14"
                fill="url(#ecb-cb1-grad)"
                stroke="#1e3210"
                strokeWidth="0.5"
                rx="1"
              />
            ))}
            {/* G-protein (Gi) */}
            <circle cx="-4" cy="14" r="6" fill="#88a8d0" stroke="#1e3210" strokeWidth="0.7" />
            <text x="-4" y="17" textAnchor="middle" fontSize="6" fontWeight="700" fill="#1e3210">
              αi
            </text>
            <circle cx="4" cy="16" r="4.5" fill="#cc8a44" stroke="#1e3210" strokeWidth="0.6" />
            <circle cx="9" cy="20" r="3" fill="#cc8a44" stroke="#1e3210" strokeWidth="0.5" />
            <text x="0" y="-16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#3d521f">
              CB1
            </text>
          </g>
        </g>
      ))}

      {/* ----- CB1 receptors on GABA bouton ----- */}
      {cb1GabaXs.map((x, i) => (
        <g key={`cb1ga-${i}`} className="bio-pw-inspectable" onClick={inspect('cb1')}>
          <g transform={`translate(${x} ${azGabaY + 6})`}>
            {[-12, -8, -4, 0, 4, 8, 12].map((dx, j) => (
              <rect
                key={`cb1ga-tm-${j}`}
                x={dx - 1.5}
                y={-12}
                width="3"
                height="14"
                fill="url(#ecb-cb1-grad)"
                stroke="#1e3210"
                strokeWidth="0.5"
                rx="1"
              />
            ))}
            <circle cx="-4" cy="14" r="6" fill="#88a8d0" stroke="#1e3210" strokeWidth="0.7" />
            <text x="-4" y="17" textAnchor="middle" fontSize="6" fontWeight="700" fill="#1e3210">
              αi
            </text>
            <circle cx="4" cy="16" r="4.5" fill="#cc8a44" stroke="#1e3210" strokeWidth="0.6" />
            <circle cx="9" cy="20" r="3" fill="#cc8a44" stroke="#1e3210" strokeWidth="0.5" />
            <text x="0" y="-16" textAnchor="middle" fontSize="9" fontWeight="700" fill="#3d521f">
              CB1
            </text>
          </g>
        </g>
      ))}

      <text x="270" y={azGluY + 64} fontSize="9" fontStyle="italic" fill="#3d521f">
        {t('CB1: most abundant GPCR in CNS · Gi-coupled', 'CB1: häufigster GPCR im ZNS · Gi-gekoppelt')}
      </text>

      {/* ----- Cav channels (P/Q-type on Glu, N-type on GABA) ----- */}
      {cavGluXs.map((x, i) => (
        <g key={`cav-pq-${i}`} className="bio-pw-inspectable" onClick={inspect('cav-p-q')}>
          <rect x={x - 7} y={azGluY - 14} width="14" height="22" rx="2" fill="#3aa6c2" stroke="#1a4f5a" strokeWidth="1" />
          <line x1={x - 3} y1={azGluY - 11} x2={x - 3} y2={azGluY + 5} stroke="#1a4f5a" strokeWidth="0.6" />
          <line x1={x + 3} y1={azGluY - 11} x2={x + 3} y2={azGluY + 5} stroke="#1a4f5a" strokeWidth="0.6" />
          <text x={x} y={azGluY + 18} textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#1a4f5a">
            Cav2.1
          </text>
        </g>
      ))}
      {cavGabaXs.map((x, i) => (
        <g key={`cav-n-${i}`} className="bio-pw-inspectable" onClick={inspect('cav-n')}>
          <rect x={x - 7} y={azGabaY - 14} width="14" height="22" rx="2" fill="#5e87a8" stroke="#1a4f5a" strokeWidth="1" />
          <line x1={x - 3} y1={azGabaY - 11} x2={x - 3} y2={azGabaY + 5} stroke="#1a4f5a" strokeWidth="0.6" />
          <line x1={x + 3} y1={azGabaY - 11} x2={x + 3} y2={azGabaY + 5} stroke="#1a4f5a" strokeWidth="0.6" />
          <text x={x} y={azGabaY + 18} textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#1a4f5a">
            Cav2.2
          </text>
        </g>
      ))}

      {/* ↓ Ca2+ entry inhibited - red X over a Cav */}
      <g pointerEvents="none">
        <line x1={cavGluXs[1] - 12} y1={azGluY - 22} x2={cavGluXs[1] + 12} y2={azGluY - 6} stroke="#a82a2a" strokeWidth="2" />
        <line x1={cavGluXs[1] + 12} y1={azGluY - 22} x2={cavGluXs[1] - 12} y2={azGluY - 6} stroke="#a82a2a" strokeWidth="2" />
        <text x={cavGluXs[1] + 22} y={azGluY + 32} textAnchor="start" fontSize="8" fontWeight="700" fill="#a82a2a">
          ↓ Ca²⁺
        </text>
      </g>

      {/* ----- Glu vesicles ----- */}
      {gluVesicles.map(([x, y], i) => (
        <g key={`vg-${i}`} className="bio-pw-inspectable bio-pw-vesicle" onClick={inspect('synaptic-vesicle')}>
          <circle cx={x} cy={y} r="13" fill="url(#ecb-vesicle-glu)" stroke="#7a5a20" strokeWidth="1" filter="url(#ecb-soft-shadow)" />
          <circle cx={x - 9} cy={y - 4} r="1.8" fill="#3a2a08" />
          <circle cx={x + 9} cy={y - 5} r="1.8" fill="#3a2a08" />
          {[-3, 0, 3].map((d, j) => (
            <circle key={`vg-c-${j}`} cx={x + d} cy={y + (j % 2 === 0 ? -2 : 3)} r="1.2" fill="#b85a18" opacity="0.85" />
          ))}
        </g>
      ))}
      {/* VGLUT1 transporter on a vesicle */}
      <g className="bio-pw-inspectable" onClick={inspect('vglut1')}>
        <rect x="306" y="528" width="8" height="6" rx="1.5" fill="#9344c4" stroke="#3a1855" strokeWidth="0.8" />
        <text x="295" y="520" fontSize="7" fontWeight="700" fill="#3a1855">
          VGLUT1
        </text>
      </g>

      {/* ----- GABA vesicles ----- */}
      {gabaVesicles.map(([x, y], i) => (
        <g key={`vga-${i}`} className="bio-pw-inspectable bio-pw-vesicle" onClick={inspect('synaptic-vesicle')}>
          <circle cx={x} cy={y} r="13" fill="url(#ecb-vesicle-gaba)" stroke="#1f5a52" strokeWidth="1" filter="url(#ecb-soft-shadow)" />
          <circle cx={x - 9} cy={y - 4} r="1.8" fill="#0c2a26" />
          <circle cx={x + 9} cy={y - 5} r="1.8" fill="#0c2a26" />
          {[-3, 0, 3].map((d, j) => (
            <circle key={`vga-c-${j}`} cx={x + d} cy={y + (j % 2 === 0 ? -2 : 3)} r="1.2" fill="#2d6a6a" opacity="0.9" />
          ))}
        </g>
      ))}
      {/* VGAT transporter on a vesicle */}
      <g className="bio-pw-inspectable" onClick={inspect('vgat')}>
        <rect x="756" y="528" width="8" height="6" rx="1.5" fill="#2d6a6a" stroke="#0c2a26" strokeWidth="0.8" />
        <text x="745" y="520" fontSize="7" fontWeight="700" fill="#0c2a26">
          VGAT
        </text>
      </g>

      {/* ----- MAGL on pre-synaptic side (degrades 2-AG) ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('magl')}>
        <ellipse cx="640" cy="640" rx="22" ry="11" fill="#3d521f" stroke="#1e3210" strokeWidth="1.2" />
        <text x="640" y="643" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
          MAGL
        </text>
        <text x="640" y="624" textAnchor="middle" fontSize="7" fontStyle="italic" fill="#3d521f">
          {t('clears 2-AG', 'baut 2-AG ab')}
        </text>
        <text x="640" y="660" textAnchor="middle" fontSize="7" fontStyle="italic" fill="#3d521f">
          2-AG → AA + glycerol
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('magl')}>
        <ellipse cx="900" cy="640" rx="22" ry="11" fill="#3d521f" stroke="#1e3210" strokeWidth="1.2" />
        <text x="900" y="643" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
          MAGL
        </text>
      </g>

      {/* ↓ NT release labels with red X icons over Glu / GABA cleft (suppressed) */}
      <g pointerEvents="none">
        <text x="280" y="556" fontSize="9" fontWeight="700" fill="#a82a2a">
          ↓ Glu (DSE)
        </text>
      </g>
      <g pointerEvents="none">
        <text x="1080" y="556" textAnchor="end" fontSize="9" fontWeight="700" fill="#a82a2a">
          ↓ GABA (DSI)
        </text>
      </g>

      {/* CB1 → Gi → ↓Cav signalling arrow */}
      <g pointerEvents="none">
        <path
          d={`M ${cb1GluXs[2]} ${azGluY + 28} Q ${cb1GluXs[2] + 30} ${azGluY + 50} ${cavGluXs[1] + 4} ${azGluY + 4}`}
          stroke="#a82a2a"
          strokeWidth="1.4"
          strokeDasharray="3 2"
          fill="none"
          markerEnd="url(#ecb-arrow-red)"
        />
        <text x={cb1GluXs[2] + 28} y={azGluY + 64} fontSize="8" fontStyle="italic" fill="#a82a2a">
          {t('Gi inhibits Cav', 'Gi hemmt Cav')}
        </text>
      </g>

      {/* Mitochondrion in each bouton */}
      <g>
        <ellipse cx="460" cy="660" rx="32" ry="14" fill="url(#ecb-mito-grad)" stroke="#7a3010" strokeWidth="1.1" />
        {[-20, -10, 0, 10].map((dx, i) => (
          <path
            key={`mg-${i}`}
            d={`M ${460 + dx} 650 q ${dx > 0 ? -5 : 5} 5 0 10 q ${dx > 0 ? 5 : -5} 5 0 10`}
            stroke="#7a3010"
            strokeWidth="0.7"
            fill="none"
            opacity="0.6"
          />
        ))}
        <text x="460" y="685" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#7a3010">
          mito
        </text>
      </g>
      <g>
        <ellipse cx="970" cy="660" rx="30" ry="13" fill="url(#ecb-mito-grad)" stroke="#7a3010" strokeWidth="1.1" />
        {[-18, -8, 2, 12].map((dx, i) => (
          <path
            key={`mg2-${i}`}
            d={`M ${970 + dx} 651 q ${dx > 0 ? -5 : 5} 5 0 9 q ${dx > 0 ? 5 : -5} 5 0 9`}
            stroke="#7a3010"
            strokeWidth="0.7"
            fill="none"
            opacity="0.6"
          />
        ))}
      </g>

      {/* =====================================================================
           CB2 receptor mini-callout (peripheral / immune)
         ===================================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('cb2')}>
        <rect x="40" y="620" width="180" height="78" rx="6" fill="#fffaf0" stroke="#3d521f" strokeWidth="1.2" />
        <text x="130" y="638" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3d521f">
          CB2 receptor
        </text>
        <g transform="translate(70 660)">
          {[-12, -8, -4, 0, 4, 8, 12].map((dx, j) => (
            <rect
              key={`cb2-tm-${j}`}
              x={dx - 1.5}
              y={-9}
              width="3"
              height="11"
              fill="url(#ecb-cb1-grad)"
              stroke="#1e3210"
              strokeWidth="0.5"
              rx="1"
            />
          ))}
        </g>
        <text x="135" y="666" fontSize="9" fill="#3d521f">
          {t('peripheral · immune', 'peripher · Immunsystem')}
        </text>
        <text x="135" y="680" fontSize="9" fill="#3d521f">
          {t('microglia, B/T cells', 'Mikroglia, B-/T-Zellen')}
        </text>
        <text x="130" y="694" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d521f">
          {t('low brain expression', 'wenig im Gehirn')}
        </text>
      </g>

      {/* =====================================================================
           RIGHT-SIDE PANEL — functions, drugs, diseases
         ===================================================================== */}

      {/* Panel background */}
      <rect x={panelX} y="60" width="200" height="820" rx="8" fill="#fffaf0" stroke="#3d521f" strokeWidth="1.2" />
      <text x={panelX + 100} y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3d521f">
        {t('eCB SYSTEM — atlas', 'eCB-SYSTEM — Atlas')}
      </text>

      {/* Functions sub-panel */}
      <g pointerEvents="none">
        <rect x={panelX + 8} y="92" width="184" height="138" rx="6" fill="#eef5dc" stroke="#3d521f" strokeWidth="0.8" />
        <text x={panelX + 100} y="108" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3d521f">
          {t('FUNCTIONS', 'FUNKTIONEN')}
        </text>
        {[
          t('• retrograde modulation', '• retrograde Modulation'),
          t('• stress / fear extinction', '• Stress / Furchtlöschung'),
          t('• pain modulation', '• Schmerzmodulation'),
          t('• appetite (the "munchies")', '• Appetit ("Munchies")'),
          t('• memory (anterograde ↓)', '• Gedächtnis (anterograd ↓)'),
          t('• mild reward', '• mildes Belohnen'),
          t('• neuroprotection', '• Neuroprotektion'),
        ].map((line, i) => (
          <text key={`fn-${i}`} x={panelX + 16} y={124 + i * 14} fontSize="9" fill="#3d521f">
            {line}
          </text>
        ))}
      </g>

      {/* Drugs sub-panel */}
      <g>
        <rect x={panelX + 8} y="240" width="184" height="290" rx="6" fill="#fff" stroke="#5a2670" strokeWidth="0.8" />
        <text x={panelX + 100} y="256" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5a2670">
          {t('DRUGS', 'PHARMAKA')}
        </text>

        <g className="bio-pw-inspectable" onClick={inspect('thc')}>
          <rect x={panelX + 14} y="264" width="172" height="42" rx="4" fill="#f4eaff" stroke="#5a2670" strokeWidth="0.7" />
          <text x={panelX + 18} y="278" fontSize="9" fontWeight="700" fill="#5a2670">
            Δ⁹-THC
          </text>
          <text x={panelX + 18} y="290" fontSize="8" fill="#5a2670">
            {t('partial CB1/CB2 agonist', 'partieller CB1/CB2-Agonist')}
          </text>
          <text x={panelX + 18} y="301" fontSize="8" fontStyle="italic" fill="#5a2670">
            {t('cannabis · antiemetic · MS', 'Cannabis · Antiemetikum · MS')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('cbd')}>
          <rect x={panelX + 14} y="310" width="172" height="42" rx="4" fill="#f4eaff" stroke="#5a2670" strokeWidth="0.7" />
          <text x={panelX + 18} y="324" fontSize="9" fontWeight="700" fill="#5a2670">
            CBD (cannabidiol)
          </text>
          <text x={panelX + 18} y="336" fontSize="8" fill="#5a2670">
            {t('multi-target · low CB1', 'multitarget · CB1-arm')}
          </text>
          <text x={panelX + 18} y="347" fontSize="8" fontStyle="italic" fill="#5a2670">
            Epidiolex · {t('anti-seizure', 'antikonvulsiv')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('am251')}>
          <rect x={panelX + 14} y="356" width="172" height="42" rx="4" fill="#fdecec" stroke="#a82a2a" strokeWidth="0.7" />
          <text x={panelX + 18} y="370" fontSize="9" fontWeight="700" fill="#a82a2a">
            AM251 / rimonabant
          </text>
          <text x={panelX + 18} y="382" fontSize="8" fill="#a82a2a">
            {t('CB1 inverse agonist', 'CB1-Inversagonist')}
          </text>
          <text x={panelX + 18} y="393" fontSize="8" fontStyle="italic" fill="#a82a2a">
            {t('withdrawn 2008 (suicide risk)', '2008 zurückgezogen (Suizidrisiko)')}
          </text>
        </g>

        <g pointerEvents="none">
          <rect x={panelX + 14} y="402" width="172" height="36" rx="4" fill="#fff8e7" stroke="#5a3c10" strokeWidth="0.7" />
          <text x={panelX + 18} y="416" fontSize="9" fontWeight="700" fill="#5a3c10">
            JWH-018 / "Spice"
          </text>
          <text x={panelX + 18} y="428" fontSize="8" fontStyle="italic" fill="#5a3c10">
            {t('full CB1 agonists · psychosis', 'Voll-CB1-Agonisten · Psychose')}
          </text>
        </g>

        <g pointerEvents="none">
          <rect x={panelX + 14} y="442" width="172" height="36" rx="4" fill="#fff8e7" stroke="#5a3c10" strokeWidth="0.7" />
          <text x={panelX + 18} y="456" fontSize="9" fontWeight="700" fill="#5a3c10">
            Nabilone
          </text>
          <text x={panelX + 18} y="468" fontSize="8" fontStyle="italic" fill="#5a3c10">
            {t('synthetic THC analogue', 'synthetisches THC-Analog')}
          </text>
        </g>

        <g pointerEvents="none">
          <rect x={panelX + 14} y="482" width="172" height="40" rx="4" fill="#f4eaff" stroke="#5a2670" strokeWidth="0.7" />
          <text x={panelX + 18} y="496" fontSize="9" fontWeight="700" fill="#5a2670">
            FAAH inhibitors
          </text>
          <text x={panelX + 18} y="508" fontSize="8" fill="#5a2670">
            PF-04457845 · {t('research', 'Forschung')}
          </text>
          <text x={panelX + 18} y="518" fontSize="8" fontStyle="italic" fill="#a82a2a">
            BIA 10-2474 trial disaster (2016)
          </text>
        </g>
      </g>

      {/* Diseases sub-panel */}
      <g>
        <rect x={panelX + 8} y="540" width="184" height="200" rx="6" fill="#fff" stroke="#a82a2a" strokeWidth="0.8" />
        <text x={panelX + 100} y="556" textAnchor="middle" fontSize="10" fontWeight="700" fill="#a82a2a">
          {t('CLINICAL', 'KLINIK')}
        </text>

        <g pointerEvents="none">
          <rect x={panelX + 14} y="564" width="172" height="36" rx="4" fill="#fdecec" />
          <text x={panelX + 18} y="578" fontSize="9" fontWeight="700" fill="#a82a2a">
            {t('Pain', 'Schmerz')}
          </text>
          <text x={panelX + 18} y="590" fontSize="8" fill="#a82a2a">
            {t('eCB system anti-nociceptive', 'eCB anti-nozizeptiv')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('ms')}>
          <rect x={panelX + 14} y="604" width="172" height="36" rx="4" fill="#fdecec" />
          <text x={panelX + 18} y="618" fontSize="9" fontWeight="700" fill="#a82a2a">
            {t('Multiple Sclerosis', 'Multiple Sklerose')}
          </text>
          <text x={panelX + 18} y="630" fontSize="8" fill="#a82a2a">
            Sativex (THC + CBD) · {t('spasticity', 'Spastik')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('epilepsy-temporal')}>
          <rect x={panelX + 14} y="644" width="172" height="36" rx="4" fill="#fdecec" />
          <text x={panelX + 18} y="658" fontSize="9" fontWeight="700" fill="#a82a2a">
            {t('Childhood epilepsy', 'Kindliche Epilepsie')}
          </text>
          <text x={panelX + 18} y="670" fontSize="8" fill="#a82a2a">
            Epidiolex (CBD) — Dravet · LGS
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('addiction')}>
          <rect x={panelX + 14} y="684" width="172" height="36" rx="4" fill="#fdecec" />
          <text x={panelX + 18} y="698" fontSize="9" fontWeight="700" fill="#a82a2a">
            {t('Cannabis use disorder', 'Cannabis-Abhängigkeit')}
          </text>
          <text x={panelX + 18} y="710" fontSize="8" fill="#a82a2a">
            {t('tolerance · withdrawal', 'Toleranz · Entzug')}
          </text>
        </g>

        <g pointerEvents="none">
          <rect x={panelX + 14} y="724" width="172" height="14" rx="3" fill="#fff" />
          <text x={panelX + 100} y="734" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#a82a2a">
            {t('high-potency THC + youth → psychosis', 'hochpotentes THC + jung → Psychose')}
          </text>
        </g>
      </g>

      {/* Brain region quick links */}
      <g>
        <rect x={panelX + 8} y="750" width="184" height="120" rx="6" fill="#eef5dc" stroke="#3d521f" strokeWidth="0.8" />
        <text x={panelX + 100} y="766" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3d521f">
          {t('CB1-rich regions', 'CB1-reiche Regionen')}
        </text>
        <g className="bio-pw-inspectable" onClick={inspect('hippocampus-ca1')}>
          <text x={panelX + 16} y="784" fontSize="9" fill="#3d521f">
            • {t('Hippocampus CA1', 'Hippocampus CA1')}
          </text>
          <text x={panelX + 24} y="796" fontSize="8" fontStyle="italic" fill="#3d521f">
            {t('memory, DSI/DSE', 'Gedächtnis, DSI/DSE')}
          </text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('hippocampus-ca3')}>
          <text x={panelX + 16} y="810" fontSize="9" fill="#3d521f">
            • Hippocampus CA3
          </text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('cerebellum')}>
          <text x={panelX + 16} y="824" fontSize="9" fill="#3d521f">
            • {t('Cerebellum', 'Kleinhirn')}
          </text>
          <text x={panelX + 24} y="836" fontSize="8" fontStyle="italic" fill="#3d521f">
            {t('motor coordination', 'Bewegungskoordination')}
          </text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('nac')}>
          <text x={panelX + 16} y="850" fontSize="9" fill="#3d521f">
            • {t('Nucleus accumbens', 'Nucleus accumbens')}
          </text>
          <text x={panelX + 24} y="862" fontSize="8" fontStyle="italic" fill="#3d521f">
            {t('reward, "munchies"', 'Belohnung, "Munchies"')}
          </text>
        </g>
      </g>

      {/* =====================================================================
           BOTTOM-LEFT PANEL — DSI / DSE timing diagram
         ===================================================================== */}
      <g>
        <rect x="40" y="730" width="280" height="150" rx="8" fill="#fff8e7" stroke="#5a3c10" strokeWidth="1" />
        <text x="180" y="748" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a3c10">
          {t('DSI / DSE — timing', 'DSI / DSE — Zeitablauf')}
        </text>
        <line x1="60" y1="848" x2="310" y2="848" stroke="#5a3c10" strokeWidth="1" />
        <line x1="60" y1="758" x2="60" y2="848" stroke="#5a3c10" strokeWidth="1" />
        <text x="55" y="763" textAnchor="end" fontSize="8" fill="#5a3c10">
          NT
        </text>
        <text x="310" y="862" textAnchor="end" fontSize="8" fill="#5a3c10">
          s
        </text>
        {/* baseline NT release */}
        <line x1="60" y1="780" x2="120" y2="780" stroke="#3aa642" strokeWidth="1.6" />
        <text x="62" y="775" fontSize="7" fill="#3aa642">
          {t('baseline', 'Basis')}
        </text>
        {/* depolarisation marker */}
        <line x1="120" y1="758" x2="120" y2="848" stroke="#a82a2a" strokeWidth="1" strokeDasharray="2 2" />
        <text x="120" y="753" textAnchor="middle" fontSize="8" fontWeight="700" fill="#a82a2a">
          ↑Ca²⁺
        </text>
        {/* dip after depolarisation */}
        <path d="M 120 780 Q 130 830 160 830 Q 190 830 220 815 Q 260 798 310 782" stroke="#3aa642" strokeWidth="2" fill="none" />
        {/* annotation under the dip */}
        <text x="190" y="848" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3aa642">
          {t('suppression ~10–30 s', 'Suppression ~10–30 s')}
        </text>
        <text x="180" y="876" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#5a3c10">
          {t('post-syn depol → eCB → CB1 → ↓NT', 'postsyn. Depol → eCB → CB1 → ↓NT')}
        </text>
      </g>

      {/* =====================================================================
           BOTTOM-CENTER — process flow callout
         ===================================================================== */}
      <g pointerEvents="none">
        <rect x="340" y="730" width="290" height="150" rx="8" fill="#fff" stroke="#3d521f" strokeWidth="1" />
        <text x="485" y="748" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3d521f">
          {t('FLOW (retrograde)', 'ABLAUF (retrograd)')}
        </text>
        {[
          [t('Glu activates NMDA + mGluR', 'Glu aktiviert NMDA + mGluR'), '0 s'],
          [t('Post Ca²⁺ rises', 'Post Ca²⁺ steigt'), '+0.1'],
          [t('DAGL / NAPE-PLD activated', 'DAGL / NAPE-PLD aktiv'), '+0.5'],
          [t('2-AG / AEA released', '2-AG / AEA freigesetzt'), '+1'],
          [t('Diffuse → pre membrane', 'Diffundieren → prä Membran'), '+1–3'],
          [t('Bind CB1 → Gi', 'Binden CB1 → Gi'), '+3'],
          [t('↓ Cav · ↓ NT release', '↓ Cav · ↓ NT-Freisetzung'), '+5–30'],
          [t('MAGL / FAAH clear eCB', 'MAGL / FAAH bauen eCB ab'), '+30'],
        ].map(([label, time], i) => (
          <g key={`flow-${i}`}>
            <circle cx="356" cy={764 + i * 14} r="3" fill="#3d521f" />
            <text x="365" y={767 + i * 14} fontSize="8.5" fill="#3d521f">
              {label}
            </text>
            <text x="618" y={767 + i * 14} textAnchor="end" fontSize="8" fill="#5d7a30">
              {time}
            </text>
          </g>
        ))}
      </g>

      {/* =====================================================================
           BOTTOM-RIGHT — quantitative facts
         ===================================================================== */}
      <g pointerEvents="none">
        <rect x="650" y="730" width="510" height="150" rx="8" fill="#eef5dc" stroke="#3d521f" strokeWidth="1" />
        <text x="905" y="748" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3d521f">
          {t('QUANTITATIVE FACTS', 'QUANTITATIVE FAKTEN')}
        </text>
        {[
          [
            t('CB1 = most abundant GPCR in CNS', 'CB1 = häufigster GPCR im ZNS'),
            t('densest in hippocampus, cerebellum, BG', 'dichteste Expression im Hippocampus, Kleinhirn, BG'),
          ],
          [
            t('eCBs = lipid signalling — synthesised on demand', 'eCBs = Lipid-Signalstoffe — bedarfsabhängig'),
            t('not packed into vesicles', 'nicht in Vesikeln verpackt'),
          ],
          [
            t('AEA half-life ~5 min', 'AEA HWZ ~5 min'),
            t('2-AG even shorter', '2-AG noch kürzer'),
          ],
          [
            t('DSI / DSE: ~10–30 s suppression', 'DSI / DSE: ~10–30 s Suppression'),
            t('after a brief Ca²⁺ rise', 'nach kurzem Ca²⁺-Anstieg'),
          ],
          [
            t('CB1 — Gi → ↓ cAMP, ↓ Cav, ↑ K⁺', 'CB1 — Gi → ↓ cAMP, ↓ Cav, ↑ K⁺'),
            t('result: ↓ vesicle fusion', 'Ergebnis: ↓ Vesikelfusion'),
          ],
          [
            t('lipids cross membranes — no transporter', 'Lipide diffundieren — kein Transporter'),
            t('cleared intracellularly', 'intrazellulär abgebaut'),
          ],
        ].map(([primary, detail], i) => (
          <g key={`qf-${i}`}>
            <text x="664" y={768 + i * 18} fontSize="9" fontWeight="700" fill="#3d521f">
              • {primary}
            </text>
            <text x="676" y={781 + i * 18} fontSize="8" fontStyle="italic" fill="#3d521f">
              {detail}
            </text>
          </g>
        ))}
      </g>

      {/* =====================================================================
           Side annotation: "post above pre = retrograde"
         ===================================================================== */}
      <g pointerEvents="none">
        <rect x="40" y="370" width="190" height="50" rx="6" fill="#fffaf0" stroke="#a82a2a" strokeWidth="1.2" />
        <text x="135" y="388" textAnchor="middle" fontSize="10" fontWeight="700" fill="#a82a2a">
          {t('NOTE — flipped layout', 'HINWEIS — umgekehrt')}
        </text>
        <text x="135" y="402" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#a82a2a">
          {t('source (post) on TOP', 'Quelle (post) OBEN')}
        </text>
        <text x="135" y="414" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#a82a2a">
          {t('target (pre) on BOTTOM', 'Ziel (prä) UNTEN')}
        </text>
      </g>

      {/* Membrane bilayer dot accents */}
      <g pointerEvents="none" opacity="0.32">
        {/* Bottom of spine head (post-synaptic membrane facing cleft) */}
        {Array.from({ length: 60 }, (_, i) => 360 + i * 12)
          .filter((x) => x < 1060)
          .map((x, i) => (
            <circle key={`spine-mem-${i}`} cx={x} cy={362} r="2" fill="#3d521f" />
          ))}
        {/* Top of Glu bouton (pre-synaptic membrane) */}
        {Array.from({ length: 35 }, (_, i) => 270 + i * 12)
          .filter((x) => x < 690)
          .map((x, i) => (
            <circle key={`glu-mem-${i}`} cx={x} cy={468} r="2" fill="#5a3c10" />
          ))}
        {/* Top of GABA bouton (pre-synaptic membrane) */}
        {Array.from({ length: 35 }, (_, i) => 720 + i * 12)
          .filter((x) => x < 1090)
          .map((x, i) => (
            <circle key={`gaba-mem-${i}`} cx={x} cy={468} r="2" fill="#1f5a52" />
          ))}
      </g>

      {/* Cleft ions ambient (decorative) */}
      <g pointerEvents="none" opacity="0.45">
        {[300, 380, 460, 540, 620, 760, 860, 960, 1080].map((x, i) => (
          <circle key={`naion-${i}`} cx={x} cy={cleftTop + 50} r="2.4" fill="#d6a02b" stroke="#7a4a08" strokeWidth="0.4" />
        ))}
        {[320, 410, 490, 570, 660, 800, 900, 1000].map((x, i) => (
          <circle key={`clion-${i}`} cx={x} cy={cleftTop + 62} r="2.2" fill="#4f7d9a" stroke="#1a4f5a" strokeWidth="0.4" />
        ))}
      </g>

      {/* "On-demand" emphasis — chemical drawing inset (top-right above panel) */}
      <g pointerEvents="none">
        <rect x="940" y="60" width="240" height="76" rx="8" fill="#fffaf0" stroke="#3d521f" strokeWidth="1" />
        <text x="1060" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3d521f">
          {t('Lipid messenger glyph', 'Lipid-Botenstoff-Glyphe')}
        </text>
        <g transform="translate(960 108)">
          <path
            d="M 0 0 Q 8 -8 16 0 Q 24 8 32 0 Q 40 -8 48 0 Q 56 8 64 0 Q 72 -8 80 0 Q 88 8 96 0 Q 104 -8 112 0"
            stroke="#3d521f"
            strokeWidth="1.8"
            fill="none"
            className="bio-pw-nt-glyph-ecb"
          />
          <circle cx="118" cy="0" r="6" fill="#6b8e3a" stroke="#3d521f" strokeWidth="1" />
        </g>
        <text x="1060" y="130" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d521f">
          {t('~20-C polyunsaturated tail + head', '~20-C mehrfach ungesättigt + Kopf')}
        </text>
      </g>

      {/* ===== Hotspot layer (last so hotspots overlay) ===== */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(EndocannabinoidDetailLayout);
