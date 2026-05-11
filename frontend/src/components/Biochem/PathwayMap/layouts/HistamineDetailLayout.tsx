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
 * Stage — Histamine (HA) Synapse.
 * Schoolbook-style detailed close-up of a histaminergic synapse.
 * Pre-synaptic terminal (TMN projection) on top, cleft middle, post-synaptic spine below.
 * Right-side panels: TMN circuitry, drug effects, mast-cell / allergy context.
 * Mauve theme via --nt-his.
 */
function HistamineDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);
  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ---------------------------------------------------------------------------
  // Pre-computed positions
  // ---------------------------------------------------------------------------

  // Pre-synaptic bouton (HA terminal, comes from TMN axon)
  const bouton =
    'M 220 80 ' +
    'C 300 60 470 60 670 70 ' +
    'C 850 80 950 95 990 130 ' +
    'C 1030 170 1035 230 1010 280 ' +
    'C 985 330 905 360 815 360 ' +
    'L 410 360 ' +
    'C 320 360 250 340 220 290 ' +
    'C 195 240 190 185 200 145 ' +
    'C 205 110 205 90 220 80 Z';

  const activeZoneY = 352;

  // HA vesicles (~12 total in pools)
  const dockedXs = [460, 540, 620, 700, 780];

  const rrpPool: Array<[number, number]> = [
    [430, 300],
    [510, 290],
    [590, 285],
    [670, 290],
    [750, 295],
    [830, 305],
    [380, 310],
  ];

  // Cav active zone channels
  const cavXs = [430, 520, 620, 720, 820];

  // HA molecules diffusing in cleft
  const haCleft: Array<[number, number, number]> = [
    [430, 395, 0.0],
    [490, 405, 0.2],
    [550, 400, 0.4],
    [610, 410, 0.1],
    [670, 400, 0.5],
    [730, 410, 0.3],
    [790, 400, 0.6],
    [430, 415, 0.7],
    [510, 418, 0.9],
    [590, 422, 0.4],
    [680, 422, 0.5],
    [770, 418, 0.2],
    [840, 405, 0.8],
    [560, 410, 0.6],
  ];

  // Post-synaptic spine outline
  const spine =
    'M 290 470 ' +
    'C 320 450 410 445 510 450 ' +
    'L 870 450 ' +
    'C 950 445 1020 450 1040 470 ' +
    'C 1060 510 1060 565 1040 605 ' +
    'C 1020 645 970 670 870 680 ' +
    'L 800 680 ' +
    'C 780 680 770 690 770 710 ' +
    'L 770 770 ' +
    'C 770 790 750 805 720 805 ' +
    'L 660 805 ' +
    'C 630 805 610 790 610 770 ' +
    'L 610 710 ' +
    'C 610 690 600 680 580 680 ' +
    'L 510 680 ' +
    'C 410 670 350 640 320 600 ' +
    'C 295 560 290 510 290 470 Z';

  const psdY = 462;

  // Four GPCR positions across PSD (H1 dominant CNS, H2/H3/H4)
  const recXs = [400, 555, 720, 900];
  const recIds = ['h1', 'h2', 'h3', 'h4'] as const;
  const recCoupling = ['Gq', 'Gs', 'Gi', 'Gi'] as const;
  const recDescEn = [
    'wakefulness · allergy',
    'gastric acid · parietal',
    'auto/heteroR · narcolepsy',
    'immune · mast cells',
  ];
  const recDescDe = [
    'Wachheit · Allergie',
    'Magensäure · Parietal',
    'Auto-/HeteroR · Narkolepsie',
    'Immun · Mastzellen',
  ];

  // Microtubules in bouton
  const microtubules: Array<[number, number, number, number]> = [
    [230, 130, 410, 280],
    [260, 105, 470, 270],
    [310, 95, 540, 250],
    [370, 90, 620, 240],
    [430, 90, 710, 240],
    [510, 100, 800, 250],
    [590, 105, 880, 260],
    [670, 105, 950, 280],
    [740, 105, 990, 295],
  ];

  // Actin-like internal scaffold inside spine
  const actinPaths: string[] = [
    'M 360 510 Q 430 530 510 525 T 660 535 T 800 530 T 940 540',
    'M 350 560 Q 420 580 510 570 T 660 590 T 800 580 T 950 580',
    'M 400 605 Q 470 620 560 615 T 720 625 T 880 620',
    'M 620 720 Q 640 740 660 760 T 700 800',
    'M 670 720 Q 690 760 680 800',
  ];

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid meet" className="bio-pw-svg bio-pw-neuro-svg">
      {/* ===== Defs ===== */}
      <defs>
        <radialGradient id="his-vesicle-grad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f4e2ee" />
          <stop offset="55%" stopColor="#c08fb0" />
          <stop offset="100%" stopColor="#5d2c4e" />
        </radialGradient>
        <radialGradient id="his-vesicle-grad-reserve" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ecd9e6" />
          <stop offset="55%" stopColor="#a87898" />
          <stop offset="100%" stopColor="#4f2440" />
        </radialGradient>
        <radialGradient id="his-bouton-grad" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#fbeef5" />
          <stop offset="100%" stopColor="#e9c8da" />
        </radialGradient>
        <radialGradient id="his-spine-grad" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#eaf3ff" />
          <stop offset="100%" stopColor="#bcd3ee" />
        </radialGradient>
        <linearGradient id="his-cleft-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfe8f0" />
          <stop offset="50%" stopColor="#cfdbe6" />
          <stop offset="100%" stopColor="#dfe8f0" />
        </linearGradient>
        <linearGradient id="his-axon-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2dfe9" />
          <stop offset="100%" stopColor="#a87298" />
        </linearGradient>
        <radialGradient id="his-mito-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#ffd6a1" />
          <stop offset="100%" stopColor="#b25515" />
        </radialGradient>
        <radialGradient id="his-mast-grad" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#fff0c5" />
          <stop offset="100%" stopColor="#d6932b" />
        </radialGradient>
        <pattern id="his-bg-pattern" width="22" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 3 Q5.5 0 11 3 T22 3" stroke="#88527c" strokeWidth="0.6" fill="none" />
        </pattern>
        <filter id="his-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
        <marker id="his-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#4f2c47" />
        </marker>
        <marker id="his-arrow-mauve" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#88527c" />
        </marker>
        <marker id="his-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#a82a2a" />
        </marker>
        <marker id="his-arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#1f4f8a" />
        </marker>
      </defs>

      {/* ===== Background ===== */}
      <rect x="0" y="0" width="1400" height="900" fill="#fcf6fa" />
      <rect x="0" y="0" width="1400" height="900" fill="url(#his-bg-pattern)" opacity="0.05" />

      {/* Title */}
      <text x="540" y="32" textAnchor="middle" className="bio-pw-stage-title" fontSize="22" fontWeight="700" fill="#1a1a1a">
        {t('Histamine (HA) — TMN synapse & wakefulness', 'Histamin (HA) — TMN-Synapse & Wachheit')}
      </text>
      <text x="540" y="54" textAnchor="middle" fontSize="13" fill="#5d2c4e">
        {t('mauve = HA · 4 GPCR subtypes (H1–H4) · no high-affinity reuptake — enzymatic clearance',
           'mauve = HA · 4 GPCR-Subtypen (H1–H4) · keine spezifische Wiederaufnahme — enzymatischer Abbau')}
      </text>

      {/* ===== Axon entering bouton ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('axon')}>
        <path
          d="M 0 130 L 180 130 L 220 160 L 220 230 L 180 260 L 0 260 Z"
          fill="url(#his-axon-grad)"
          stroke="#4f2c47"
          strokeWidth="1.5"
        />
        <text x="40" y="200" fontSize="13" fill="#4f2c47" fontStyle="italic">
          {t('TMN axon', 'TMN-Axon')}
        </text>
        {[20, 70, 120, 170].map((mx, i) => (
          <rect key={i} x={mx} y="115" width="40" height="160" fill="#f3dbeb" stroke="#88527c" strokeWidth="0.6" opacity="0.55" />
        ))}
      </g>

      {/* AP travelling */}
      <g pointerEvents="none" className="bio-pw-anim-ap-travel">
        <ellipse cx="40" cy="195" rx="20" ry="13" fill="#88527c" opacity="0.85">
          <animate attributeName="cx" from="10" to="200" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0.95;0.2" dur="2.4s" repeatCount="indefinite" />
        </ellipse>
        <text x="40" y="200" fontSize="10" fontWeight="700" fill="#fff" textAnchor="middle">
          AP
          <animate attributeName="x" from="10" to="200" dur="2.4s" repeatCount="indefinite" />
        </text>
      </g>
      <text x="10" y="105" fontSize="11" fill="#4f2c47" fontStyle="italic">
        {t('from tuberomammillary nucleus (TMN)', 'aus tuberomammillarem Kern (TMN)')}
      </text>

      {/* ===== Pre-synaptic bouton ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path d={bouton} fill="url(#his-bouton-grad)" stroke="#5d2c4e" strokeWidth="2.5" className="bio-pw-pre-terminal" />
      </g>
      <text x="230" y="100" fontSize="14" fontWeight="700" fill="#4f2c47">
        {t('PRE-SYNAPTIC TERMINAL', 'PRÄSYNAPTISCHE TERMINALE')}
      </text>
      <text x="230" y="116" fontSize="11" fontStyle="italic" fill="#88527c">
        {t('histaminergic bouton', 'histaminerges Bouton')}
      </text>

      {/* Microtubules */}
      <g pointerEvents="none" opacity="0.25">
        {microtubules.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5d2c4e" strokeWidth="0.7" strokeDasharray="3 3" />
        ))}
      </g>

      {/* Mitochondrion */}
      <g pointerEvents="none">
        <ellipse cx="290" cy="190" rx="38" ry="20" fill="url(#his-mito-grad)" stroke="#7a3010" strokeWidth="1.3" />
        {[-26, -14, -2, 10, 22].map((dx, i) => (
          <path
            key={i}
            d={`M ${290 + dx} 176 q ${dx > 0 ? -6 : 6} 7 0 14 q ${dx > 0 ? 6 : -6} 7 0 14`}
            stroke="#7a3010"
            strokeWidth="0.9"
            fill="none"
            opacity="0.65"
          />
        ))}
        <text x="290" y="220" textAnchor="middle" fontSize="10" fontStyle="italic" fill="#7a3010">
          {t('mitochondrion', 'Mitochondrion')}
        </text>
      </g>

      {/* ===== HA biosynthesis box ===== */}
      <g pointerEvents="none">
        <rect x="340" y="148" width="220" height="78" rx="6" fill="#fff" stroke="#88527c" strokeWidth="1" opacity="0.92" />
        <text x="450" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4f2c47">
          {t('HA SYNTHESIS', 'HA-SYNTHESE')}
        </text>
        <text x="346" y="180" fontSize="8.5" fill="#4f2c47">
          L-{t('histidine', 'Histidin')}
        </text>
        <line x1="408" y1="178" x2="478" y2="178" stroke="#88527c" strokeWidth="1.2" markerEnd="url(#his-arrow-mauve)" />
        <text x="443" y="172" textAnchor="middle" fontSize="8" fill="#88527c" fontWeight="700">
          HDC
        </text>
        <text x="443" y="190" textAnchor="middle" fontSize="6.5" fill="#88527c" fontStyle="italic">
          {t('PLP cof.', 'PLP-Cof.')}
        </text>
        <text x="486" y="180" fontSize="8.5" fill="#4f2c47">
          {t('histamine', 'Histamin')}
        </text>
        <text x="346" y="206" fontSize="7.5" fontStyle="italic" fill="#88527c">
          {t('histidine decarboxylase', 'Histidin-Decarboxylase')}
        </text>
        <text x="346" y="219" fontSize="7.5" fill="#7a4060">
          –CO₂ → {t('imidazole amine', 'Imidazolamin')}
        </text>
      </g>

      {/* ===== VMAT2 packing HA into vesicles ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('vmat2')}>
        <circle cx="380" cy="280" r="14" fill="url(#his-vesicle-grad)" stroke="#5d2c4e" strokeWidth="1.2" />
        <rect x="376" y="266" width="8" height="6" rx="1.5" fill="#9344c4" stroke="#3a1855" strokeWidth="0.8" />
        <text x="380" y="259" textAnchor="middle" fontSize="8" fontWeight="700" fill="#3a1855">
          VMAT2
        </text>
        <line x1="392" y1="270" x2="402" y2="260" stroke="#88527c" strokeWidth="1" markerEnd="url(#his-arrow-mauve)" />
        <text x="406" y="259" fontSize="8" fill="#88527c">
          HA
        </text>
        <line x1="402" y1="278" x2="392" y2="278" stroke="#a82a2a" strokeWidth="1" markerEnd="url(#his-arrow-red)" />
        <text x="406" y="282" fontSize="8" fill="#a82a2a">
          H⁺
        </text>
      </g>
      <text x="345" y="252" fontSize="9" fill="#5d2c4e" fontStyle="italic">
        {t('vesicular loading', 'vesikuläre Beladung')}
      </text>

      {/* ===== Active zone band ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x="400" y={activeZoneY - 4} width="450" height="8" fill="#5d2c4e" opacity="0.65" />
        <text x="625" y={activeZoneY - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="#5d2c4e">
          {t('ACTIVE ZONE', 'AKTIVE ZONE')}
        </text>
      </g>

      {/* Cav channels */}
      {cavXs.map((x, i) => (
        <g key={`cav-${i}`} className="bio-pw-inspectable" onClick={inspect('cav-p-q')}>
          <rect x={x - 8} y={activeZoneY - 14} width="16" height="22" rx="2" fill="#3aa6c2" stroke="#1a4f5a" strokeWidth="1" />
          <line x1={x - 4} y1={activeZoneY - 11} x2={x - 4} y2={activeZoneY + 5} stroke="#1a4f5a" strokeWidth="0.6" />
          <line x1={x + 4} y1={activeZoneY - 11} x2={x + 4} y2={activeZoneY + 5} stroke="#1a4f5a" strokeWidth="0.6" />
          <text x={x} y={activeZoneY + 19} fontSize="8" textAnchor="middle" fill="#1a4f5a" fontWeight="700">
            Ca²⁺
          </text>
        </g>
      ))}
      <text x="855" y={activeZoneY + 22} fontSize="9" fill="#1a4f5a" fontStyle="italic">
        {t('Cav2.1 / Cav2.2', 'Cav2.1 / Cav2.2')}
      </text>

      {/* Ca2+ influx droplets */}
      <g pointerEvents="none">
        {cavXs.map((x, i) => (
          <g key={`ca-${i}`} className="bio-pw-anim-ca-influx">
            <circle cx={x} cy={activeZoneY + 6} r="4" fill="#2178a8" className="bio-pw-ion-ca">
              <animate
                attributeName="cy"
                from={activeZoneY - 30}
                to={activeZoneY + 12}
                dur="1.4s"
                begin={`${i * 0.18}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur="1.4s"
                begin={`${i * 0.18}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
      </g>

      {/* Reserve / RRP vesicles */}
      {rrpPool.map(([x, y], i) => (
        <g key={`rrp-${i}`} className="bio-pw-inspectable bio-pw-vesicle" onClick={inspect('synaptic-vesicle')}>
          <circle cx={x} cy={y} r="14" fill="url(#his-vesicle-grad)" stroke="#5d2c4e" strokeWidth="1.2" filter="url(#his-soft-shadow)" />
          <circle cx={x - 10} cy={y - 4} r="2" fill="#3a1830" />
          <circle cx={x + 10} cy={y - 5} r="2" fill="#3a1830" />
          <circle cx={x - 6} cy={y + 11} r="2" fill="#3a1830" />
          <circle cx={x + 7} cy={y + 11} r="2" fill="#3a1830" />
          {/* HA cargo dots — mauve */}
          {[-4, 0, 4, -2, 2].map((d, j) => (
            <circle key={j} cx={x + d} cy={y + (j % 2 === 0 ? -2 : 3)} r="1.4" className="bio-pw-nt-glyph-his" />
          ))}
        </g>
      ))}
      <text x="600" y="270" textAnchor="middle" fontSize="10" fill="#4f2c47" fontStyle="italic">
        {t('vesicle pool (~12 visible)', 'Vesikel-Pool (~12 sichtbar)')}
      </text>

      {/* Docked vesicles */}
      {dockedXs.map((x, i) => (
        <g key={`dock-${i}`} className="bio-pw-inspectable bio-pw-vesicle" onClick={inspect('synaptic-vesicle')}>
          <circle cx={x} cy={activeZoneY - 18} r="15" fill="url(#his-vesicle-grad)" stroke="#4f2c47" strokeWidth="1.5" />
          <circle cx={x - 11} cy={activeZoneY - 22} r="2" fill="#3a1830" />
          <circle cx={x + 11} cy={activeZoneY - 22} r="2" fill="#3a1830" />
          {/* SNARE stub */}
          <line x1={x - 3} y1={activeZoneY - 4} x2={x - 3} y2={activeZoneY + 2} stroke="#a82a2a" strokeWidth="2" />
          <line x1={x} y1={activeZoneY - 4} x2={x} y2={activeZoneY + 2} stroke="#2a8aa2" strokeWidth="2" />
          <line x1={x + 3} y1={activeZoneY - 4} x2={x + 3} y2={activeZoneY + 2} stroke="#3aa642" strokeWidth="2" />
          {/* HA cargo */}
          {[-5, 0, 5, -3, 3].map((d, j) => (
            <circle
              key={j}
              cx={x + d}
              cy={activeZoneY - 18 + (j % 2 === 0 ? -3 : 4)}
              r="1.4"
              className="bio-pw-nt-glyph-his"
            />
          ))}
        </g>
      ))}

      {/* ===== Vesicle FUSION (Ω-figure) ===== */}
      <g className="bio-pw-inspectable bio-pw-anim-vesicle-fuse" onClick={inspect('synaptic-vesicle')}>
        <path
          d={`M ${620 - 14} ${activeZoneY - 2} Q ${620} ${activeZoneY - 28} ${620 + 14} ${activeZoneY - 2}`}
          fill="url(#his-vesicle-grad)"
          stroke="#4f2c47"
          strokeWidth="1.4"
        >
          <animate attributeName="opacity" values="1;1;0.4;1" dur="2.5s" repeatCount="indefinite" />
        </path>
        <text x="620" y={activeZoneY - 32} textAnchor="middle" fontSize="9" fill="#4f2c47" fontStyle="italic">
          {t('Ω-fusion', 'Ω-Fusion')}
        </text>
        {[-6, -2, 2, 6, 0].map((d, i) => (
          <circle key={i} cx={620 + d} cy={activeZoneY + 6} r="2" className="bio-pw-nt-glyph-his">
            <animate
              attributeName="cy"
              from={activeZoneY + 4}
              to={activeZoneY + 38}
              dur="1.8s"
              begin={`${i * 0.12}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              dur="1.8s"
              begin={`${i * 0.12}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </g>

      {/* ===== H3 autoreceptor on pre-synaptic membrane ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('h3')}>
        <g transform={`translate(880 ${activeZoneY - 4})`}>
          {[-9, -5, -1, 3, 7, 11, 15].map((dx, i) => (
            <rect key={i} x={dx} y="-12" width="3" height="14" fill="#88527c" stroke="#3a1830" strokeWidth="0.5" />
          ))}
          <circle cx="3" cy="6" r="6" fill="#88527c" stroke="#3a1830" strokeWidth="0.6" />
          <circle cx="-2" cy="11" r="3" fill="#a874a0" stroke="#3a1830" strokeWidth="0.5" />
          <circle cx="8" cy="11" r="3" fill="#a874a0" stroke="#3a1830" strokeWidth="0.5" />
          <text x="3" y="-18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4f2c47">
            H3 (Gi)
          </text>
          <text x="3" y="28" textAnchor="middle" fontSize="8" fill="#4f2c47" fontStyle="italic">
            {t('autoreceptor', 'Autorezeptor')}
          </text>
          <text x="3" y="40" textAnchor="middle" fontSize="7" fill="#4f2c47">
            {t('↓ HA release', '↓ HA-Ausschüttung')}
          </text>
        </g>
      </g>

      {/* OCT3 low-affinity transporter (peri-cleft) */}
      <g className="bio-pw-inspectable" onClick={inspect('oct3')}>
        <rect x="950" y={activeZoneY - 12} width="22" height="20" rx="3" fill="#cc8a44" stroke="#5a3208" strokeWidth="1.2" />
        <line x1="956" y1={activeZoneY - 8} x2="956" y2={activeZoneY + 6} stroke="#fff" strokeWidth="0.7" />
        <line x1="966" y1={activeZoneY - 8} x2="966" y2={activeZoneY + 6} stroke="#fff" strokeWidth="0.7" />
        <text x="961" y={activeZoneY - 22} textAnchor="middle" fontSize="9" fontWeight="700" fill="#5a3208">
          OCT3
        </text>
        <text x="961" y={activeZoneY - 33} textAnchor="middle" fontSize="7" fill="#5a3208" fontStyle="italic">
          {t('low affinity', 'niedrige Affinität')}
        </text>
        <circle cx="961" cy={activeZoneY + 12} r="2.3" className="bio-pw-nt-glyph-his">
          <animate attributeName="cy" from={activeZoneY + 22} to={activeZoneY - 18} dur="3.0s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" dur="3.0s" repeatCount="indefinite" />
        </circle>
      </g>
      <text x="900" y={activeZoneY + 44} fontSize="7.5" fill="#5a3208" fontStyle="italic">
        {t('non-specific cation uptake', 'unspezifische Kation-Aufnahme')}
      </text>

      {/* ===== Synaptic cleft ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x="220" y="360" width="830" height="90" fill="url(#his-cleft-grad)" stroke="#7a8a9a" strokeWidth="1" className="bio-pw-cleft-bg" />
      </g>
      <text x="635" y="378" textAnchor="middle" fontSize="11" fontWeight="700" fill="#384858">
        {t('SYNAPTIC CLEFT', 'SYNAPTISCHER SPALT')}
      </text>
      <text x="635" y="392" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#384858">
        {t('HA half-life ~1 min · enzymatic clearance dominant', 'HA-Halbwertszeit ~1 min · enzymatischer Abbau dominant')}
      </text>

      {/* HA molecules diffusing */}
      {haCleft.map(([x, y, delay], i) => (
        <g key={`ha-${i}`} className="bio-pw-inspectable bio-pw-anim-nt-diffuse" onClick={inspect('histamine')}>
          <circle cx={x} cy={y} r="3.6" className="bio-pw-nt-glyph-his">
            <animate
              attributeName="cy"
              values={`${y - 6};${y + 30};${y - 6}`}
              dur="2.6s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="cx"
              values={`${x};${x + (i % 2 === 0 ? 8 : -8)};${x}`}
              dur="2.6s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}

      {/* Cleft enzymes: HMT (CNS) and DAO (peripheral) */}
      <g pointerEvents="none">
        <ellipse cx="270" cy="408" rx="18" ry="11" fill="#f0c476" stroke="#7a3010" strokeWidth="1" />
        <text x="270" y="411" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5a3c10">
          HMT
        </text>
        <text x="270" y="386" textAnchor="middle" fontSize="8" fill="#5a3c10" fontStyle="italic">
          {t('histamine N-methyltransferase', 'Histamin-N-Methyltransferase')}
        </text>
        <text x="270" y="430" textAnchor="middle" fontSize="7.5" fill="#5a3c10">
          HA → 1-MeHA (CNS)
        </text>
        <circle cx="290" cy="408" r="2" fill="#5a3c10">
          <animate attributeName="cx" from="285" to="320" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0" dur="2.2s" repeatCount="indefinite" />
        </circle>
      </g>
      <g pointerEvents="none">
        <ellipse cx="1010" cy="408" rx="18" ry="11" fill="#f0a4a4" stroke="#7a1010" strokeWidth="1" />
        <text x="1010" y="411" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5a0808">
          DAO
        </text>
        <text x="1010" y="386" textAnchor="middle" fontSize="8" fill="#5a0808" fontStyle="italic">
          {t('diamine oxidase', 'Diaminoxidase')}
        </text>
        <text x="1010" y="430" textAnchor="middle" fontSize="7.5" fill="#5a0808">
          {t('peripheral · oxidative', 'peripher · oxidativ')}
        </text>
        <circle cx="1030" cy="408" r="2" fill="#7a1010">
          <animate attributeName="cx" from="1025" to="1055" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0" dur="2.2s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Cleft width annotation */}
      <g pointerEvents="none">
        <line x1="240" y1="360" x2="240" y2="450" stroke="#384858" strokeWidth="0.8" />
        <line x1="235" y1="360" x2="245" y2="360" stroke="#384858" strokeWidth="0.8" />
        <line x1="235" y1="450" x2="245" y2="450" stroke="#384858" strokeWidth="0.8" />
        <text x="252" y="408" fontSize="9" fill="#384858">
          ~20–40 nm
        </text>
      </g>

      {/* ===== Post-synaptic spine ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path d={spine} fill="url(#his-spine-grad)" stroke="#1f4f8a" strokeWidth="2.5" className="bio-pw-post-spine" />
      </g>
      <text x="300" y="850" fontSize="14" fontWeight="700" fill="#0c2a4a">
        {t('POST-SYNAPTIC NEURON', 'POSTSYNAPTISCHES NEURON')}
      </text>
      <text x="300" y="866" fontSize="11" fontStyle="italic" fill="#1f4f8a">
        {t('cortex / hypothalamus / striatum target', 'Cortex / Hypothalamus / Striatum')}
      </text>

      {/* Dendrite shaft */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <rect x="510" y="805" width="320" height="85" fill="#cfdbe6" stroke="#1f4f8a" strokeWidth="1.6" />
        <text x="670" y="860" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c2a4a">
          {t('dendrite shaft', 'Dendritenschaft')}
        </text>
      </g>

      {/* PSD band */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x="310" y={psdY} width="720" height="11" fill="#0c2a4a" opacity="0.8" />
        <rect x="310" y={psdY + 11} width="720" height="3" fill="#1f4f8a" opacity="0.6" />
        <text x="670" y={psdY + 28} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
          {t('POST-SYNAPTIC DENSITY', 'POSTSYNAPTISCHE DICHTE')}
        </text>
      </g>

      {/* Actin scaffold */}
      <g pointerEvents="none" opacity="0.55">
        {actinPaths.map((d, i) => (
          <path key={i} d={d} stroke="#3a6c9a" strokeWidth="1.1" fill="none" />
        ))}
      </g>

      {/* ===== Four GPCR receptors (H1, H2, H3, H4) all 7TM ===== */}
      {recXs.map((cx, idx) => {
        const id = recIds[idx];
        const coupling = recCoupling[idx];
        const descEn = recDescEn[idx];
        const descDe = recDescDe[idx];
        const isH1 = idx === 0;
        const isBound = idx === 0 || idx === 2;
        return (
          <g key={`gpcr-${idx}`} className="bio-pw-inspectable" onClick={inspect(id)}>
            {/* 7 TM helices */}
            {[
              [-14, 0],
              [-7, -3],
              [0, -4],
              [7, -3],
              [14, 0],
              [-3, 4],
              [7, 4],
            ].map(([dx, dy], i) => (
              <rect
                key={i}
                x={cx + dx - 2.4}
                y={psdY + 4 + dy}
                width="5"
                height="16"
                fill={isH1 ? '#88527c' : isBound ? '#a05e94' : '#a874a0'}
                stroke="#3a1830"
                strokeWidth="0.5"
                rx="1"
              />
            ))}
            {/* G-protein α/β/γ */}
            <circle
              cx={cx - 5}
              cy={psdY + 30}
              r="7"
              fill={coupling === 'Gq' ? '#e0a31c' : coupling === 'Gs' ? '#3aa642' : '#a82a2a'}
              stroke="#3a1830"
              strokeWidth="0.7"
            />
            <text x={cx - 5} y={psdY + 33} textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff">
              α
            </text>
            <text x={cx - 5} y={psdY + 22} textAnchor="middle" fontSize="6.5" fontWeight="700" fill={coupling === 'Gq' ? '#7a5008' : coupling === 'Gs' ? '#1a4a14' : '#5a0808'}>
              {coupling}
            </text>
            <circle cx={cx + 5} cy={psdY + 32} r="5.5" fill="#cc8a44" stroke="#3a1830" strokeWidth="0.6" />
            <text x={cx + 5} y={psdY + 35} textAnchor="middle" fontSize="6" fill="#3a1830">
              β
            </text>
            <circle cx={cx + 11} cy={psdY + 38} r="3.6" fill="#cc8a44" stroke="#3a1830" strokeWidth="0.5" />
            <text x={cx + 11} y={psdY + 40} textAnchor="middle" fontSize="5" fill="#3a1830">
              γ
            </text>
            {/* Bound HA */}
            {isBound && (
              <circle cx={cx} cy={psdY - 2} r="3" className="bio-pw-nt-glyph-his" />
            )}
            {/* Receptor label */}
            <text x={cx} y={psdY - 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f2c47">
              {id.toUpperCase()}
            </text>
            <text x={cx} y={psdY + 60} textAnchor="middle" fontSize="8" fill="#3a1830" fontStyle="italic">
              {t(descEn, descDe)}
            </text>
          </g>
        );
      })}

      <text x="555" y={psdY + 78} textAnchor="middle" fontSize="9" fill="#4f2c47" fontStyle="italic">
        {t('all four = 7-pass GPCRs · no ionotropic histamine receptors',
           'alle vier = 7-pass GPCRs · keine ionotropen Histaminrezeptoren')}
      </text>

      {/* H1 dominance highlight */}
      <g pointerEvents="none">
        <rect x={recXs[0] - 30} y={psdY - 30} width="60" height="100" rx="6" fill="none" stroke="#88527c" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x={recXs[0]} y={psdY - 38} textAnchor="middle" fontSize="9" fontWeight="700" fill="#88527c">
          {t('CNS dominant', 'ZNS dominant')}
        </text>
      </g>

      {/* ===== Downstream cascades brief ===== */}
      <g pointerEvents="none">
        {/* H1 → Gq → PLC → IP3/DAG */}
        <path d={`M ${recXs[0]} ${psdY + 38} Q ${recXs[0] - 24} ${psdY + 80} ${recXs[0] - 30} ${psdY + 110}`} stroke="#e0a31c" strokeWidth="1.3" fill="none" markerEnd="url(#his-arrow)" />
        <text x={recXs[0] - 30} y={psdY + 124} textAnchor="middle" fontSize="8" fill="#7a5008" fontWeight="700">
          PLC → IP₃ / DAG
        </text>
        <text x={recXs[0] - 30} y={psdY + 136} textAnchor="middle" fontSize="7" fill="#7a5008" fontStyle="italic">
          ↑ Ca²⁺ · {t('depolarisation', 'Depolarisation')}
        </text>

        {/* H2 → Gs → AC → cAMP */}
        <path d={`M ${recXs[1]} ${psdY + 38} Q ${recXs[1]} ${psdY + 80} ${recXs[1]} ${psdY + 110}`} stroke="#3aa642" strokeWidth="1.3" fill="none" markerEnd="url(#his-arrow)" />
        <text x={recXs[1]} y={psdY + 124} textAnchor="middle" fontSize="8" fill="#1a4a14" fontWeight="700">
          AC → ↑ cAMP
        </text>
        <text x={recXs[1]} y={psdY + 136} textAnchor="middle" fontSize="7" fill="#1a4a14" fontStyle="italic">
          PKA · {t('parietal H⁺ pump', 'Parietal H⁺-Pumpe')}
        </text>

        {/* H3 → Gi → ↓ AC → ↓cAMP */}
        <path d={`M ${recXs[2]} ${psdY + 38} Q ${recXs[2]} ${psdY + 80} ${recXs[2]} ${psdY + 110}`} stroke="#a82a2a" strokeWidth="1.3" fill="none" markerEnd="url(#his-arrow)" />
        <text x={recXs[2]} y={psdY + 124} textAnchor="middle" fontSize="8" fill="#5a0808" fontWeight="700">
          ↓ AC · ↓ cAMP
        </text>
        <text x={recXs[2]} y={psdY + 136} textAnchor="middle" fontSize="7" fill="#5a0808" fontStyle="italic">
          {t('inhibits release', 'hemmt Ausschüttung')}
        </text>

        {/* H4 → Gi → immune */}
        <path d={`M ${recXs[3]} ${psdY + 38} Q ${recXs[3]} ${psdY + 80} ${recXs[3]} ${psdY + 110}`} stroke="#a82a2a" strokeWidth="1.3" fill="none" markerEnd="url(#his-arrow)" />
        <text x={recXs[3]} y={psdY + 124} textAnchor="middle" fontSize="8" fill="#5a0808" fontWeight="700">
          ↓ cAMP · {t('chemotaxis', 'Chemotaxis')}
        </text>
        <text x={recXs[3]} y={psdY + 136} textAnchor="middle" fontSize="7" fill="#5a0808" fontStyle="italic">
          {t('mast/eosinophil', 'Mast/Eosinophil')}
        </text>
      </g>

      {/* ===== Right-side panel: TMN circuitry ===== */}
      <g pointerEvents="none">
        <rect x="1075" y="80" width="320" height="180" rx="10" fill="#fff" stroke="#88527c" strokeWidth="1.4" />
        <text x="1235" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4f2c47">
          {t('TMN — wakefulness centre', 'TMN — Wachheitszentrum')}
        </text>
        <text x="1235" y="116" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#88527c">
          {t('posterior hypothalamus', 'posteriorer Hypothalamus')}
        </text>
        {/* tiny brain sketch */}
        <path
          d="M 1100 200 C 1100 160 1140 140 1180 142 C 1220 144 1260 138 1300 145 C 1340 152 1370 175 1370 210 C 1370 240 1340 255 1290 250 C 1240 245 1180 240 1140 232 C 1110 226 1100 215 1100 200 Z"
          fill="#fbeef5"
          stroke="#5d2c4e"
          strokeWidth="1.2"
        />
        {/* TMN cluster */}
        <g className="bio-pw-inspectable" onClick={inspect('hypothalamus-tmn')}>
          <circle cx="1240" cy="220" r="14" fill="#88527c" stroke="#3a1830" strokeWidth="1.1" />
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * 2 * Math.PI;
            const r = 6 + (i % 3) * 1.5;
            return (
              <circle
                key={i}
                cx={1240 + Math.cos(a) * r}
                cy={220 + Math.sin(a) * r}
                r="1.4"
                fill="#fff"
                opacity="0.85"
              />
            );
          })}
          <text x="1240" y="244" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4f2c47">
            TMN
          </text>
        </g>
        <text x="1235" y="130" textAnchor="middle" fontSize="8.5" fill="#4f2c47">
          ~64,000 {t('neurons → entire CNS', 'Neuronen → gesamtes ZNS')}
        </text>
        {/* Projection arrows out */}
        {[
          [1240, 220, 1115, 175, t('cortex', 'Cortex')],
          [1240, 220, 1330, 165, t('basal ganglia', 'Basalganglien')],
          [1240, 220, 1115, 245, t('hypothalamus', 'Hypothalamus')],
          [1240, 220, 1340, 245, t('brainstem', 'Hirnstamm')],
        ].map((row, i) => {
          const [x1, y1, x2, y2, label] = row as [number, number, number, number, string];
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#88527c" strokeWidth="1.2" markerEnd="url(#his-arrow-mauve)" />
              <text x={x2} y={y2 - 5} textAnchor="middle" fontSize="8" fill="#4f2c47">
                {label}
              </text>
            </g>
          );
        })}
      </g>

      {/* Wakefulness vs sleep mini-trace */}
      <g pointerEvents="none">
        <rect x="1075" y="270" width="320" height="80" rx="6" fill="#fff8e7" stroke="#5a3c10" strokeWidth="1" />
        <text x="1235" y="288" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5a3c10">
          {t('HA neuron firing — wake vs sleep', 'HA-Neuron-Feuerrate — Wach vs Schlaf')}
        </text>
        {/* Wake firing pattern */}
        <text x="1090" y="306" fontSize="8" fill="#5a3c10">
          {t('wake', 'Wach')}
        </text>
        {[1130, 1140, 1152, 1162, 1175, 1186, 1197, 1208, 1220, 1232, 1244, 1256, 1270].map((x, i) => (
          <line key={`spk-${i}`} x1={x} y1={306} x2={x} y2={295} stroke="#88527c" strokeWidth="1" />
        ))}
        <line x1="1125" y1="306" x2="1280" y2="306" stroke="#88527c" strokeWidth="0.6" />
        <text x="1090" y="328" fontSize="8" fill="#5a3c10">
          NREM
        </text>
        <line x1="1125" y1="328" x2="1280" y2="328" stroke="#3a6c9a" strokeWidth="0.6" />
        <text x="1290" y="318" fontSize="8" fontStyle="italic" fill="#5a3c10">
          {t('silent', 'still')}
        </text>
        <text x="1235" y="345" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#5a3c10">
          {t('antihistamines crossing BBB → drowsy', 'BBB-gängige Antihistaminika → schläfrig')}
        </text>
      </g>

      {/* ===== Drug effects panel ===== */}
      <g pointerEvents="none">
        <rect x="1075" y="360" width="320" height="200" rx="10" fill="#fff" stroke="#5d2c4e" strokeWidth="1.4" />
        <text x="1235" y="380" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4f2c47">
          {t('DRUG EFFECTS', 'PHARMAKOLOGIE')}
        </text>

        <text x="1090" y="398" fontSize="9" fontWeight="700" fill="#88527c">
          1st-gen H1 ({t('cross BBB', 'BBB-gängig')}):
        </text>
        <text x="1098" y="411" fontSize="8" fill="#4f2c47">
          • diphenhydramine, hydroxyzine
        </text>
        <text x="1098" y="423" fontSize="8" fill="#4f2c47">
          • promethazine, chlorpheniramine
        </text>
        <text x="1098" y="435" fontSize="7.5" fontStyle="italic" fill="#88527c">
          → {t('sedation + anticholinergic', 'Sedierung + anticholinerg')}
        </text>

        <text x="1090" y="452" fontSize="9" fontWeight="700" fill="#3aa642">
          2nd-gen H1 ({t('peripheral, low BBB', 'peripher, kaum BBB')}):
        </text>
        <text x="1098" y="465" fontSize="8" fill="#4f2c47">
          • loratadine, cetirizine, fexofenadine
        </text>
        <text x="1098" y="477" fontSize="7.5" fontStyle="italic" fill="#3aa642">
          → {t('non-sedating', 'nicht-sedierend')}
        </text>

        <text x="1090" y="494" fontSize="9" fontWeight="700" fill="#1a4f8a">
          H2 blockers:
        </text>
        <text x="1098" y="507" fontSize="8" fill="#4f2c47">
          • famotidine ({t('replaces ranitidine', 'ersetzt Ranitidin')})
        </text>
        <text x="1098" y="519" fontSize="8" fill="#4f2c47">
          • cimetidine — {t('peptic ulcer / GERD', 'Magengeschwür / GERD')}
        </text>

        <text x="1090" y="536" fontSize="9" fontWeight="700" fill="#a82a2a">
          H3 inv. agonist:
        </text>
        <text x="1098" y="549" fontSize="8" fill="#4f2c47">
          • pitolisant — {t('narcolepsy', 'Narkolepsie')}
        </text>
      </g>

      {/* ===== Mast cell / Allergy panel ===== */}
      <g pointerEvents="none">
        <rect x="1075" y="570" width="320" height="155" rx="10" fill="#fff5e6" stroke="#a8540a" strokeWidth="1.4" />
        <text x="1235" y="590" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7a3010">
          {t('ALLERGY · MAST CELL', 'ALLERGIE · MASTZELLE')}
        </text>

        {/* Mast cell mini-glyph */}
        <g>
          <circle cx="1115" cy="640" r="22" fill="url(#his-mast-grad)" stroke="#7a3010" strokeWidth="1.4" />
          {/* granules */}
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * 2 * Math.PI;
            const r = 10 + (i % 3) * 2;
            return (
              <circle
                key={i}
                cx={1115 + Math.cos(a) * r}
                cy={640 + Math.sin(a) * r}
                r="2.4"
                fill="#88527c"
                stroke="#3a1830"
                strokeWidth="0.4"
              />
            );
          })}
          <text x="1115" y="675" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#7a3010">
            {t('mast cell', 'Mastzelle')}
          </text>
        </g>
        {/* released HA arrows */}
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI - Math.PI / 2;
          const x2 = 1115 + Math.cos(a) * 60;
          const y2 = 640 + Math.sin(a) * 36;
          return (
            <g key={`burst-${i}`} className="bio-pw-anim-mast-burst">
              <circle cx={1115} cy={640} r="2" className="bio-pw-nt-glyph-his">
                <animate attributeName="cx" from={1115} to={x2} dur="2.4s" begin={`${i * 0.18}s`} repeatCount="indefinite" />
                <animate attributeName="cy" from={640} to={y2} dur="2.4s" begin={`${i * 0.18}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0;1;1;0" dur="2.4s" begin={`${i * 0.18}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}

        <text x="1170" y="608" fontSize="8" fontWeight="700" fill="#7a3010">
          {t('degranulation releases:', 'Degranulation setzt frei:')}
        </text>
        <text x="1180" y="620" fontSize="8" fill="#4f2c47">
          • HA · tryptase · leukotrienes
        </text>
        <text x="1180" y="632" fontSize="8" fill="#4f2c47">
          → {t('vasodilation, capillary leak', 'Vasodilatation, Kapillarleck')}
        </text>
        <text x="1180" y="644" fontSize="8" fill="#4f2c47">
          → {t('bronchoconstriction', 'Bronchokonstriktion')}
        </text>

        <text x="1170" y="660" fontSize="9" fontWeight="700" fill="#a82a2a">
          {t('ANAPHYLAXIS', 'ANAPHYLAXIE')}
        </text>
        <text x="1170" y="672" fontSize="7.5" fill="#4f2c47">
          {t('massive HA release → epinephrine', 'massive HA-Ausschüttung → Adrenalin')}
        </text>
        <text x="1170" y="683" fontSize="7" fontStyle="italic" fill="#a82a2a">
          β2: bronchodil. · α1: vasoconstr.
        </text>
        <text x="1090" y="697" fontSize="7.5" fill="#4f2c47">
          {t('mast stabilisers: cromolyn, ketotifen', 'Mast-Stab.: Cromolyn, Ketotifen')}
        </text>
        <text x="1090" y="709" fontSize="7.5" fontStyle="italic" fill="#7a3010">
          {t('H1 antagonists: rhinitis, urticaria', 'H1-Antagonisten: Rhinitis, Urtikaria')}
        </text>
      </g>

      {/* ===== Disease panel (bottom right) ===== */}
      <g pointerEvents="none">
        <rect x="1075" y="735" width="320" height="150" rx="10" fill="#fff" stroke="#1f4f8a" strokeWidth="1.4" />
        <text x="1235" y="755" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0c2a4a">
          {t('CLINICAL', 'KLINIK')}
        </text>
        <text x="1090" y="775" fontSize="9" fontWeight="700" fill="#4f2c47">
          {t('Allergic disease', 'Allergische Erkrankung')}
        </text>
        <text x="1098" y="787" fontSize="8" fill="#4f2c47">
          → H1 {t('antagonists (loratadine…)', 'Antagonisten (Loratadin…)')}
        </text>
        <text x="1090" y="803" fontSize="9" fontWeight="700" fill="#4f2c47">
          {t('Peptic ulcer / GERD', 'Magengeschwür / GERD')}
        </text>
        <text x="1098" y="815" fontSize="8" fill="#4f2c47">
          → H2 {t('antagonists', 'Antagonisten')} · {t('PPIs replaced', 'PPIs ersetzt')}
        </text>
        <text x="1090" y="831" fontSize="9" fontWeight="700" fill="#4f2c47">
          {t('Narcolepsy', 'Narkolepsie')}
        </text>
        <text x="1098" y="843" fontSize="8" fill="#4f2c47">
          → pitolisant ({t('boosts HA + DA', 'erhöht HA + DA')})
        </text>
        <text x="1090" y="859" fontSize="9" fontWeight="700" fill="#4f2c47">
          {t('Insomnia (OTC)', 'Schlafstörung (OTC)')}
        </text>
        <text x="1098" y="871" fontSize="8" fill="#4f2c47">
          → diphenhydramine ({t('off-label', 'off-label')})
        </text>
      </g>

      {/* ===== Quantitative facts panel (bottom left) ===== */}
      <g pointerEvents="none">
        <rect x="40" y="700" width="280" height="160" rx="8" fill="#fff8e7" stroke="#5a3c10" strokeWidth="1" />
        <text x="180" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a3c10">
          {t('QUANTITATIVE FACTS', 'QUANTITATIVE FAKTEN')}
        </text>
        <text x="54" y="738" fontSize="9" fill="#5a3c10">
          • TMN ~64,000 {t('neurons → entire CNS', 'Neuronen → gesamtes ZNS')}
        </text>
        <text x="54" y="753" fontSize="9" fill="#5a3c10">
          • {t('HA half-life in cleft', 'HA-Halbwertszeit im Spalt')} ~1 min
        </text>
        <text x="54" y="768" fontSize="9" fill="#5a3c10">
          • {t('no high-affinity HA transporter', 'keine spezifische HA-Wiederaufnahme')}
        </text>
        <text x="54" y="783" fontSize="9" fill="#5a3c10">
          • {t('clearance:', 'Abbau:')} HMT (CNS), DAO ({t('peripheral', 'peripher')})
        </text>
        <text x="54" y="798" fontSize="9" fill="#5a3c10">
          • {t('all 4 receptors = GPCRs', 'alle 4 Rezeptoren = GPCRs')}
        </text>
        <text x="54" y="813" fontSize="9" fill="#5a3c10">
          • H1 {t('dominant in CNS wakefulness', 'dominant für ZNS-Wachheit')}
        </text>
        <text x="54" y="828" fontSize="9" fill="#5a3c10">
          • 1st-gen {t('antihistamines: sedation', 'Antihistaminika: Sedierung')}
        </text>
        <text x="54" y="843" fontSize="9" fill="#5a3c10">
          • {t('anaphylaxis = mass HA release', 'Anaphylaxie = Massen-HA-Ausschüttung')}
        </text>
        <text x="54" y="855" fontSize="8" fontStyle="italic" fill="#88527c">
          {t('mauve glyphs throughout = histamine', 'mauve Glyphen = Histamin')}
        </text>
      </g>

      {/* ===== Process flow (middle bottom) ===== */}
      <g pointerEvents="none">
        <rect x="340" y="700" width="270" height="160" rx="8" fill="#fff" stroke="#88527c" strokeWidth="1" />
        <text x="475" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f2c47">
          {t('FLOW', 'ABLAUF')}
        </text>
        {[
          [t('AP arrives at TMN bouton', 'AP trifft TMN-Bouton'), '0 ms'],
          [t('Cav opens · Ca²⁺ in', 'Cav öffnet · Ca²⁺ rein'), '0.2 ms'],
          [t('SNARE → Ω-fusion', 'SNARE → Ω-Fusion'), '0.5 ms'],
          [t('HA diffuses (~20–40 nm)', 'HA diffundiert (~20–40 nm)'), '~0.6 ms'],
          [t('HA binds H1–H4 GPCRs', 'HA bindet H1–H4 GPCRs'), '~1 ms'],
          [t('Gq/Gs/Gi cascade · slow', 'Gq/Gs/Gi-Kaskade · langsam'), '100 ms+'],
          [t('HMT/DAO clear (no SLC)', 'HMT/DAO Abbau (kein SLC)'), '~min'],
          [t('H3 auto → ↓ release', 'H3 Auto → ↓ Ausschüttung'), 'feedback'],
        ].map(([label, time], i) => (
          <g key={i}>
            <circle cx="356" cy={736 + i * 15} r="3" fill="#88527c" />
            <text x="365" y={739 + i * 15} fontSize="8.5" fill="#4f2c47">
              {label}
            </text>
            <text x="600" y={739 + i * 15} textAnchor="end" fontSize="8" fill="#7a3010">
              {time}
            </text>
          </g>
        ))}
      </g>

      {/* ===== HA molecule structure inset ===== */}
      <g pointerEvents="none">
        <rect x="630" y="700" width="220" height="160" rx="8" fill="#fff" stroke="#88527c" strokeWidth="1" />
        <text x="740" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f2c47">
          {t('HISTAMINE — structure', 'HISTAMIN — Struktur')}
        </text>
        {/* Imidazole ring (5-member) */}
        <g transform="translate(700, 770)">
          <polygon points="0,-22 21,-7 13,18 -13,18 -21,-7" fill="#fbeef5" stroke="#4f2c47" strokeWidth="1.4" />
          <text x="0" y="-25" textAnchor="middle" fontSize="9" fill="#4f2c47">N</text>
          <text x="-26" y="-9" textAnchor="middle" fontSize="9" fill="#4f2c47">N</text>
          <text x="0" y="2" textAnchor="middle" fontSize="7" fontStyle="italic" fill="#88527c">imidazole</text>
        </g>
        {/* Side chain to NH2 */}
        <line x1="713" y1="788" x2="745" y2="800" stroke="#4f2c47" strokeWidth="1.4" />
        <line x1="745" y1="800" x2="775" y2="788" stroke="#4f2c47" strokeWidth="1.4" />
        <text x="745" y="816" textAnchor="middle" fontSize="9" fill="#4f2c47">CH₂</text>
        <text x="780" y="785" textAnchor="middle" fontSize="9" fill="#4f2c47">CH₂</text>
        <text x="800" y="775" textAnchor="middle" fontSize="9" fontWeight="700" fill="#88527c">NH₂</text>
        <line x1="775" y1="788" x2="795" y2="780" stroke="#4f2c47" strokeWidth="1.4" />

        <text x="740" y="838" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#88527c">
          C₅H₉N₃ · MW 111.15
        </text>
        <text x="740" y="850" textAnchor="middle" fontSize="7.5" fill="#4f2c47">
          {t('biogenic amine · 2-(1H-imidazol-4-yl)ethanamine',
             'biogenes Amin · 2-(1H-Imidazol-4-yl)ethanamin')}
        </text>
      </g>

      {/* ===== TMN/HA brain regions linkage hotspots (small) ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('dlpfc')}>
        <rect x="870" y="700" width="90" height="36" rx="5" fill="#eaf3ff" stroke="#1f4f8a" strokeWidth="1" />
        <text x="915" y="716" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0c2a4a">
          dlPFC
        </text>
        <text x="915" y="728" textAnchor="middle" fontSize="7.5" fill="#1f4f8a" fontStyle="italic">
          {t('attention', 'Aufmerksamkeit')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('mpfc')}>
        <rect x="970" y="700" width="90" height="36" rx="5" fill="#eaf3ff" stroke="#1f4f8a" strokeWidth="1" />
        <text x="1015" y="716" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0c2a4a">
          mPFC
        </text>
        <text x="1015" y="728" textAnchor="middle" fontSize="7.5" fill="#1f4f8a" fontStyle="italic">
          {t('arousal', 'Erregung')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('mdd')}>
        <rect x="870" y="745" width="190" height="32" rx="5" fill="#fff0f0" stroke="#a82a2a" strokeWidth="1" />
        <text x="965" y="760" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5a0808">
          {t('mood disorders link', 'Mood-Disorder-Bezug')}
        </text>
        <text x="965" y="771" textAnchor="middle" fontSize="7.5" fill="#a82a2a" fontStyle="italic">
          {t('HA tone ↔ arousal · MDD', 'HA-Tonus ↔ Antrieb · MDD')}
        </text>
      </g>
      <g pointerEvents="none">
        <text x="965" y="795" textAnchor="middle" fontSize="8" fill="#4f2c47" fontStyle="italic">
          {t('targets of TMN-HA projection', 'Ziele der TMN-HA-Projektion')}
        </text>
      </g>

      {/* ===== Cleft floor membrane bilayer accents ===== */}
      <g pointerEvents="none" opacity="0.35">
        {Array.from({ length: 56 }, (_, i) => 230 + i * 15).filter((x) => x < 1050).map((x, i) => (
          <circle key={`prehead-${i}`} cx={x} cy={358} r="2.2" fill="#88527c" />
        ))}
        {Array.from({ length: 50 }, (_, i) => 310 + i * 15).filter((x) => x < 1030).map((x, i) => (
          <circle key={`posthead-${i}`} cx={x} cy={452} r="2.2" fill="#1f4f8a" />
        ))}
      </g>

      {/* ===== Title strip for receptor row ===== */}
      <text x="650" y={psdY - 50} textAnchor="middle" fontSize="10" fontWeight="700" fill="#4f2c47">
        {t('FOUR HISTAMINE RECEPTOR SUBTYPES (all GPCRs)',
           'VIER HISTAMIN-REZEPTOR-SUBTYPEN (alle GPCRs)')}
      </text>

      {/* Wakefulness vs sleep callout connecting to TMN */}
      <g pointerEvents="none">
        <line x1="1075" y1="220" x2="990" y2="190" stroke="#88527c" strokeWidth="0.7" strokeDasharray="3 3" />
      </g>

      {/* Hotspot layer rendered last */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(HistamineDetailLayout);
