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
 * Stage — Generic Chemical Synapse.
 * Schoolbook-style detailed close-up of a generic chemical synapse.
 * Pre-synaptic bouton on top, cleft in middle, post-synaptic spine below.
 * Heavy biological detail. Every salient structure is clickable for inspection.
 */
function SynapseDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);
  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ---------------------------------------------------------------------------
  // Pre-computed positions
  // ---------------------------------------------------------------------------

  // Bouton outline (rounded teardrop / bulb)
  const bouton =
    'M 280 80 ' +
    'C 360 60 520 60 720 70 ' +
    'C 920 80 1060 90 1110 130 ' +
    'C 1160 170 1170 230 1140 290 ' +
    'C 1110 350 1020 380 920 380 ' +
    'L 480 380 ' +
    'C 380 380 300 360 270 310 ' +
    'C 240 260 230 200 240 160 ' +
    'C 245 120 250 95 280 80 Z';

  // Active zone (along the bottom of the bouton, facing the cleft)
  const activeZoneY = 372;

  // Docked vesicle anchor x positions
  const dockedXs = [560, 640, 720, 800];

  // Readily-releasable pool
  const rrpPool: Array<[number, number]> = [
    [500, 320],
    [580, 310],
    [670, 305],
    [750, 310],
    [830, 320],
    [880, 330],
    [430, 320],
  ];

  // Reserve pool (further back, faded)
  const reservePool: Array<[number, number]> = [
    [380, 220],
    [430, 200],
    [490, 180],
    [560, 170],
    [630, 165],
    [700, 170],
    [770, 175],
    [840, 190],
    [910, 210],
    [980, 240],
  ];

  // Ca2+ channels in active zone
  const cavXs = [520, 600, 700, 780, 860];

  // NT diffusing across cleft (generic dots)
  const ntCleft: Array<[number, number, number]> = [
    [560, 410, 0],
    [600, 420, 0.2],
    [640, 415, 0.4],
    [680, 425, 0.1],
    [720, 415, 0.5],
    [760, 425, 0.3],
    [800, 415, 0.7],
    [840, 425, 0.2],
    [880, 410, 0.6],
    [540, 425, 0.8],
    [620, 432, 0.9],
    [700, 432, 0.4],
    [780, 432, 0.5],
    [860, 432, 0.3],
    [580, 408, 0.6],
  ];

  // Spine outline (mushroom shape with neck)
  const spine =
    'M 360 470 ' +
    'C 380 450 460 445 540 450 ' +
    'L 880 450 ' +
    'C 960 445 1040 450 1060 470 ' +
    'C 1080 510 1080 560 1060 600 ' +
    'C 1040 640 980 670 880 680 ' +
    'L 820 680 ' +
    'C 800 680 790 690 790 710 ' +
    'L 790 780 ' +
    'C 790 800 770 815 740 815 ' +
    'L 680 815 ' +
    'C 650 815 630 800 630 780 ' +
    'L 630 710 ' +
    'C 630 690 620 680 600 680 ' +
    'L 540 680 ' +
    'C 440 670 380 640 360 600 ' +
    'C 340 560 340 510 360 470 Z';

  // PSD-95 thick band (inside spine membrane facing cleft)
  const psdY = 462;

  // Ionotropic receptors (left half of PSD)
  const lgicXs = [430, 520];
  // Metabotropic 7TM cluster x-centers (right half of PSD)
  const gpcrXs = [780, 880, 970];

  // Microtubule criss-cross diagonals (faint)
  const microtubules: Array<[number, number, number, number]> = [
    [310, 130, 460, 290],
    [340, 110, 520, 280],
    [380, 100, 600, 260],
    [430, 95, 680, 250],
    [490, 100, 760, 250],
    [560, 110, 840, 270],
    [620, 110, 920, 290],
    [690, 110, 990, 310],
    [770, 105, 1060, 320],
    [840, 105, 1100, 280],
  ];

  // Actin filaments inside spine head
  const actinPaths: string[] = [
    'M 420 510 Q 480 530 540 520 T 660 540 T 780 530 T 920 540',
    'M 410 560 Q 470 580 540 570 T 660 590 T 780 580 T 970 580',
    'M 460 600 Q 520 620 600 615 T 740 625 T 880 620',
    'M 640 720 Q 660 740 680 760 T 720 800',
    'M 690 720 Q 710 760 700 800',
  ];

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid meet" className="bio-pw-svg bio-pw-neuro-svg">
      {/* ===== Defs ===== */}
      <defs>
        <radialGradient id="syn-vesicle-grad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff8d6" />
          <stop offset="55%" stopColor="#f5d96a" />
          <stop offset="100%" stopColor="#a07b14" />
        </radialGradient>
        <radialGradient id="syn-vesicle-grad-reserve" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f7eebd" />
          <stop offset="55%" stopColor="#d8c270" />
          <stop offset="100%" stopColor="#8a7330" />
        </radialGradient>
        <radialGradient id="syn-bouton-grad" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#fef7e6" />
          <stop offset="100%" stopColor="#f3e2b6" />
        </radialGradient>
        <radialGradient id="syn-spine-grad" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#eaf3ff" />
          <stop offset="100%" stopColor="#bcd3ee" />
        </radialGradient>
        <linearGradient id="syn-cleft-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfe8f0" />
          <stop offset="50%" stopColor="#cfdbe6" />
          <stop offset="100%" stopColor="#dfe8f0" />
        </linearGradient>
        <linearGradient id="syn-axon-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7e2c7" />
          <stop offset="100%" stopColor="#d4a866" />
        </linearGradient>
        <radialGradient id="syn-mito-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#ffd6a1" />
          <stop offset="100%" stopColor="#b25515" />
        </radialGradient>
        <pattern id="syn-actin-pattern" width="20" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 3 Q5 0 10 3 T20 3" stroke="#5d8db8" strokeWidth="0.6" fill="none" />
        </pattern>
        <filter id="syn-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
        <marker id="syn-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#444" />
        </marker>
        <marker id="syn-arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#1f4f8a" />
        </marker>
        <marker id="syn-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#a82a2a" />
        </marker>
      </defs>

      {/* ===== Background ===== */}
      <rect x="0" y="0" width="1400" height="900" fill="#fbf8ee" />
      <rect x="0" y="0" width="1400" height="900" fill="url(#syn-actin-pattern)" opacity="0.05" />

      {/* Title */}
      <text x="700" y="32" textAnchor="middle" className="bio-pw-stage-title" fontSize="22" fontWeight="700" fill="#1a1a1a">
        {t('Generic Chemical Synapse — anatomy & timing', 'Allgemeine chemische Synapse — Anatomie & Zeitablauf')}
      </text>
      <text x="700" y="54" textAnchor="middle" fontSize="13" fill="#555">
        {t('axon terminal · synaptic cleft · dendritic spine', 'Axonterminale · synaptischer Spalt · dendritischer Dorn')}
      </text>

      {/* ===== Axon entering bouton (left side) ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('axon')}>
        <path
          d="M 0 130 L 240 130 L 280 160 L 280 230 L 240 260 L 0 260 Z"
          fill="url(#syn-axon-grad)"
          stroke="#7a4a18"
          strokeWidth="1.5"
        />
        <text x="60" y="200" fontSize="13" fill="#5a2c08" fontStyle="italic">
          {t('axon', 'Axon')}
        </text>
        {/* Myelin bands */}
        {[40, 90, 140, 190].map((mx, i) => (
          <rect key={i} x={mx} y="115" width="40" height="160" fill="#f9e8c8" stroke="#a87434" strokeWidth="0.6" opacity="0.55" />
        ))}
      </g>

      {/* Action potential pulse traveling along axon (animated) */}
      <g pointerEvents="none" className="bio-pw-anim-ap-travel">
        <ellipse cx="60" cy="195" rx="22" ry="14" fill="#e0a31c" opacity="0.85">
          <animate attributeName="cx" from="20" to="270" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0.95;0.2" dur="2.2s" repeatCount="indefinite" />
        </ellipse>
        <text x="60" y="200" fontSize="10" fontWeight="700" fill="#fff" textAnchor="middle">
          AP
          <animate attributeName="x" from="20" to="270" dur="2.2s" repeatCount="indefinite" />
        </text>
      </g>
      <text x="20" y="295" fontSize="11" fill="#7a4a18" fontStyle="italic">
        {t('action potential ~100 m/s', 'Aktionspotential ~100 m/s')}
      </text>

      {/* ===== Pre-synaptic bouton ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path d={bouton} fill="url(#syn-bouton-grad)" stroke="#8a6a26" strokeWidth="2.5" className="bio-pw-pre-terminal" />
      </g>
      <text x="290" y="100" fontSize="14" fontWeight="700" fill="#5a3c10">
        {t('PRE-SYNAPTIC TERMINAL', 'PRÄSYNAPTISCHE TERMINALE')}
      </text>
      <text x="290" y="116" fontSize="11" fontStyle="italic" fill="#7a5a20">
        {t('(synaptic bouton)', '(synaptisches Bouton)')}
      </text>

      {/* Microtubule scaffolding (faint criss-cross) */}
      <g pointerEvents="none" opacity="0.25">
        {microtubules.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#7a5a20" strokeWidth="0.7" strokeDasharray="3 3" />
        ))}
      </g>
      <text x="320" y="155" fontSize="9" fontStyle="italic" fill="#7a5a20" opacity="0.65">
        {t('microtubule scaffold', 'Mikrotubuli-Gerüst')}
      </text>

      {/* Mitochondrion in bouton */}
      <g>
        <ellipse cx="360" cy="200" rx="42" ry="22" fill="url(#syn-mito-grad)" stroke="#7a3010" strokeWidth="1.3" />
        {/* Cristae */}
        {[-30, -18, -6, 6, 18, 30].map((dx, i) => (
          <path
            key={i}
            d={`M ${360 + dx} 184 q ${dx > 0 ? -8 : 8} 8 0 16 q ${dx > 0 ? 8 : -8} 8 0 16`}
            stroke="#7a3010"
            strokeWidth="0.9"
            fill="none"
            opacity="0.65"
          />
        ))}
        <text x="360" y="232" textAnchor="middle" fontSize="10" fontStyle="italic" fill="#7a3010">
          {t('mitochondrion (ATP)', 'Mitochondrion (ATP)')}
        </text>
      </g>

      {/* Active zone band */}
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x="470" y={activeZoneY - 4} width="430" height="8" fill="#7a3010" opacity="0.65" />
        <text x="685" y={activeZoneY - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="#7a3010">
          {t('ACTIVE ZONE (RIM · Munc13 · bassoon)', 'AKTIVE ZONE (RIM · Munc13 · Bassoon)')}
        </text>
      </g>

      {/* Cav2.1 P/Q channels in active zone */}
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
      <text x="478" y={activeZoneY - 28} fontSize="9" fill="#1a4f5a" fontStyle="italic">
        {t('Cav2.1 (P/Q)', 'Cav2.1 (P/Q)')}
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
            <text x={x} y={activeZoneY + 9} textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff" pointerEvents="none">
              Ca
              <animate
                attributeName="y"
                from={activeZoneY - 27}
                to={activeZoneY + 15}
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
            </text>
          </g>
        ))}
      </g>

      {/* ===== Synaptic vesicles ===== */}
      {/* Reserve pool (faded) */}
      {reservePool.map(([x, y], i) => (
        <g key={`res-${i}`} className="bio-pw-inspectable bio-pw-vesicle-reserve" onClick={inspect('synaptic-vesicle')} opacity="0.65">
          <circle cx={x} cy={y} r="14" fill="url(#syn-vesicle-grad-reserve)" stroke="#7a5a20" strokeWidth="1" />
          {/* membrane proteins */}
          <circle cx={x - 10} cy={y - 4} r="2" fill="#5a3a10" />
          <circle cx={x + 10} cy={y - 5} r="2" fill="#5a3a10" />
          <circle cx={x - 6} cy={y + 11} r="2" fill="#5a3a10" />
        </g>
      ))}
      <text x="700" y="155" textAnchor="middle" fontSize="10" fill="#7a5a20" fontStyle="italic">
        {t('reserve pool (~100s vesicles)', 'Reservepool (~100e Vesikel)')}
      </text>

      {/* Readily-releasable pool */}
      {rrpPool.map(([x, y], i) => (
        <g key={`rrp-${i}`} className="bio-pw-inspectable bio-pw-vesicle" onClick={inspect('synaptic-vesicle')}>
          <circle cx={x} cy={y} r="15" fill="url(#syn-vesicle-grad)" stroke="#7a5a20" strokeWidth="1.2" filter="url(#syn-soft-shadow)" />
          <circle cx={x - 11} cy={y - 4} r="2.2" fill="#3a2a08" />
          <circle cx={x + 11} cy={y - 5} r="2.2" fill="#3a2a08" />
          <circle cx={x - 6} cy={y + 12} r="2.2" fill="#3a2a08" />
          <circle cx={x + 7} cy={y + 12} r="2.2" fill="#3a2a08" />
          {/* NT cargo dots */}
          {[-4, 0, 4, -2, 2].map((d, j) => (
            <circle key={j} cx={x + d} cy={y + (j % 2 === 0 ? -2 : 3)} r="1.4" fill="#b85a18" opacity="0.8" />
          ))}
        </g>
      ))}
      <text x="700" y="280" textAnchor="middle" fontSize="10" fill="#5a3c10" fontStyle="italic">
        {t('readily-releasable pool (~10–20)', 'sofort freisetzbarer Pool (~10–20)')}
      </text>

      {/* Docked vesicles (touching membrane) */}
      {dockedXs.map((x, i) => (
        <g key={`dock-${i}`} className="bio-pw-inspectable bio-pw-vesicle" onClick={inspect('synaptic-vesicle')}>
          <circle cx={x} cy={activeZoneY - 18} r="16" fill="url(#syn-vesicle-grad)" stroke="#7a3010" strokeWidth="1.5" />
          <circle cx={x - 12} cy={activeZoneY - 22} r="2.2" fill="#3a2a08" />
          <circle cx={x + 12} cy={activeZoneY - 22} r="2.2" fill="#3a2a08" />
          {/* SNARE bundle stub */}
          <line x1={x - 3} y1={activeZoneY - 4} x2={x - 3} y2={activeZoneY + 2} stroke="#a82a2a" strokeWidth="2" />
          <line x1={x} y1={activeZoneY - 4} x2={x} y2={activeZoneY + 2} stroke="#2a8aa2" strokeWidth="2" />
          <line x1={x + 3} y1={activeZoneY - 4} x2={x + 3} y2={activeZoneY + 2} stroke="#3aa642" strokeWidth="2" />
          {/* NT cargo */}
          {[-5, 0, 5, -3, 3].map((d, j) => (
            <circle key={j} cx={x + d} cy={activeZoneY - 18 + (j % 2 === 0 ? -3 : 4)} r="1.5" fill="#b85a18" />
          ))}
        </g>
      ))}

      {/* Vesicle sizing label */}
      <g pointerEvents="none">
        <line x1="450" y1={activeZoneY - 12} x2="450" y2={activeZoneY - 28} stroke="#5a3c10" strokeWidth="0.8" />
        <line x1="446" y1={activeZoneY - 28} x2="454" y2={activeZoneY - 28} stroke="#5a3c10" strokeWidth="0.8" />
        <line x1="446" y1={activeZoneY - 12} x2="454" y2={activeZoneY - 12} stroke="#5a3c10" strokeWidth="0.8" />
        <text x="442" y={activeZoneY - 18} textAnchor="end" fontSize="9" fill="#5a3c10">
          ~40 nm
        </text>
      </g>
      <text x="290" y={activeZoneY - 36} fontSize="9" fill="#5a3c10" fontStyle="italic">
        {t('~1500–2000 NT/vesicle', '~1500–2000 NT/Vesikel')}
      </text>

      {/* ===== One vesicle FUSING (omega figure) ===== */}
      <g className="bio-pw-inspectable bio-pw-anim-vesicle-fuse" onClick={inspect('synaptic-vesicle')}>
        <path
          d={`M ${720 - 14} ${activeZoneY - 2} Q ${720} ${activeZoneY - 30} ${720 + 14} ${activeZoneY - 2}`}
          fill="url(#syn-vesicle-grad)"
          stroke="#7a3010"
          strokeWidth="1.4"
        >
          <animate attributeName="opacity" values="1;1;0.4;1" dur="2.5s" repeatCount="indefinite" />
        </path>
        <text x="720" y={activeZoneY - 36} textAnchor="middle" fontSize="9" fill="#7a3010" fontStyle="italic">
          {t('Ω-fusion', 'Ω-Fusion')}
        </text>
        {/* NT being released into the cleft */}
        {[-6, -2, 2, 6, 0].map((d, i) => (
          <circle key={i} cx={720 + d} cy={activeZoneY + 6} r="2" fill="#b85a18">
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

      {/* ===== Reuptake transporter on bouton membrane (right side) ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('dat')}>
        <rect x="950" y={activeZoneY - 12} width="22" height="20" rx="3" fill="#a44ec0" stroke="#5a2670" strokeWidth="1.2" />
        <line x1="956" y1={activeZoneY - 8} x2="956" y2={activeZoneY + 6} stroke="#fff" strokeWidth="0.7" />
        <line x1="966" y1={activeZoneY - 8} x2="966" y2={activeZoneY + 6} stroke="#fff" strokeWidth="0.7" />
        {/* Recycled NT going up */}
        <circle cx="961" cy={activeZoneY + 12} r="2.3" fill="#b85a18">
          <animate attributeName="cy" from={activeZoneY + 22} to={activeZoneY - 18} dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <text x="961" y={activeZoneY - 22} textAnchor="middle" fontSize="9" fill="#5a2670" fontWeight="700">
          {t('transporter', 'Transporter')}
        </text>
        <text x="961" y={activeZoneY - 33} textAnchor="middle" fontSize="8" fill="#5a2670">
          DAT/SERT/NET…
        </text>
      </g>

      {/* Pre-synaptic auto-receptor (Gi GPCR) */}
      <g className="bio-pw-inspectable" onClick={inspect('m1')}>
        <g transform={`translate(880 ${activeZoneY - 2})`}>
          {[-9, -5, -1, 3, 7, 11, 15].map((dx, i) => (
            <rect key={i} x={dx} y="-12" width="3" height="14" fill="#b75028" stroke="#3a1808" strokeWidth="0.5" />
          ))}
          <circle cx="3" cy="6" r="6" fill="#b75028" stroke="#3a1808" strokeWidth="0.6" />
          <circle cx="-2" cy="11" r="3" fill="#cc8a44" stroke="#3a1808" strokeWidth="0.5" />
          <circle cx="8" cy="11" r="3" fill="#cc8a44" stroke="#3a1808" strokeWidth="0.5" />
          <text x="3" y="-18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5a1808">
            {t('auto-Rc (Gi)', 'Auto-Rc (Gi)')}
          </text>
          <text x="3" y="28" textAnchor="middle" fontSize="8" fill="#5a1808" fontStyle="italic">
            {t('inhibits release', 'hemmt Ausschüttung')}
          </text>
        </g>
      </g>

      {/* VMAT on a vesicle (loading) */}
      <g className="bio-pw-inspectable" onClick={inspect('vmat2')}>
        <circle cx="490" cy="180" r="14" fill="url(#syn-vesicle-grad)" stroke="#7a3010" strokeWidth="1.2" />
        <rect x="486" y="166" width="8" height="6" rx="1.5" fill="#9344c4" stroke="#3a1855" strokeWidth="0.8" />
        <text x="490" y="160" textAnchor="middle" fontSize="8" fontWeight="700" fill="#3a1855">
          VMAT
        </text>
        <line x1="500" y1="170" x2="510" y2="160" stroke="#1a4f5a" strokeWidth="1" markerEnd="url(#syn-arrow-blue)" />
        <text x="514" y="158" fontSize="8" fill="#1a4f5a">
          NT
        </text>
        <line x1="510" y1="178" x2="500" y2="178" stroke="#a82a2a" strokeWidth="1" markerEnd="url(#syn-arrow-red)" />
        <text x="514" y="182" fontSize="8" fill="#a82a2a">
          H⁺
        </text>
      </g>

      {/* SNARE complex zoom inset (top-right of bouton) */}
      <g className="bio-pw-inspectable" onClick={inspect('snare-complex')}>
        <rect x="1190" y="60" width="200" height="170" rx="8" fill="#fff8e7" stroke="#5a3c10" strokeWidth="1.2" />
        <text x="1290" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a3c10">
          {t('SNARE four-helix bundle', 'SNARE-Vier-Helix-Bündel')}
        </text>
        {/* vesicle sphere */}
        <circle cx="1290" cy="105" r="18" fill="url(#syn-vesicle-grad)" stroke="#7a3010" strokeWidth="1" />
        <text x="1290" y="108" textAnchor="middle" fontSize="8" fontWeight="700" fill="#5a3c10">
          {t('vesicle', 'Vesikel')}
        </text>
        {/* helix 1 - synaptobrevin (red) */}
        <path d="M 1280 122 Q 1278 145 1283 165 Q 1288 185 1283 205" stroke="#a82a2a" strokeWidth="3" fill="none" />
        {/* helix 2 - syntaxin (cyan) */}
        <path d="M 1290 122 Q 1292 145 1287 165 Q 1282 185 1290 205" stroke="#2a8aa2" strokeWidth="3" fill="none" />
        {/* helix 3 - SNAP-25 (green) two helices */}
        <path d="M 1300 122 Q 1302 145 1297 165 Q 1292 185 1297 205" stroke="#3aa642" strokeWidth="3" fill="none" />
        <path d="M 1306 122 Q 1308 145 1303 165 Q 1298 185 1303 205" stroke="#67c46f" strokeWidth="3" fill="none" />
        {/* membrane (target) */}
        <rect x="1210" y="205" width="160" height="10" fill="#c8a558" stroke="#5a3c10" strokeWidth="0.8" />
        <text x="1290" y="222" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#5a3c10">
          {t('target membrane', 'Zielmembran')}
        </text>
        {/* legend */}
        <g fontSize="7" fill="#3a1808">
          <line x1="1196" y1="135" x2="1206" y2="135" stroke="#a82a2a" strokeWidth="3" />
          <text x="1209" y="138">synaptobrevin</text>
          <line x1="1196" y1="150" x2="1206" y2="150" stroke="#2a8aa2" strokeWidth="3" />
          <text x="1209" y="153">syntaxin-1</text>
          <line x1="1196" y1="165" x2="1206" y2="165" stroke="#3aa642" strokeWidth="3" />
          <text x="1209" y="168">SNAP-25 (×2)</text>
        </g>
      </g>

      {/* ===== Synaptic cleft ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x="270" y="380" width="900" height="70" fill="url(#syn-cleft-grad)" stroke="#7a8a9a" strokeWidth="1" className="bio-pw-cleft-bg" />
      </g>
      <text x="700" y="395" textAnchor="middle" fontSize="11" fontWeight="700" fill="#384858">
        {t('SYNAPTIC CLEFT', 'SYNAPTISCHER SPALT')}
      </text>
      {/* Width annotation */}
      <g pointerEvents="none">
        <line x1="290" y1="380" x2="290" y2="450" stroke="#384858" strokeWidth="0.8" />
        <line x1="285" y1="380" x2="295" y2="380" stroke="#384858" strokeWidth="0.8" />
        <line x1="285" y1="450" x2="295" y2="450" stroke="#384858" strokeWidth="0.8" />
        <text x="300" y="418" fontSize="10" fill="#384858">
          ~20–40 nm
        </text>
      </g>

      {/* NT diffusing across cleft */}
      {ntCleft.map(([x, y, delay], i) => (
        <g key={`nt-${i}`} className="bio-pw-inspectable bio-pw-anim-nt-diffuse" onClick={inspect('glutamate')}>
          <circle cx={x} cy={y} r="3.4" fill="#b85a18" stroke="#5a2008" strokeWidth="0.5">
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

      {/* Cleft enzymes degrading NT (left edge - AChE-like, right edge - MAO/COMT-like nearby) */}
      <g pointerEvents="none">
        <ellipse cx="320" cy="418" rx="14" ry="9" fill="#f0c476" stroke="#7a3010" strokeWidth="1" />
        <text x="320" y="421" textAnchor="middle" fontSize="8" fontWeight="700" fill="#5a3c10">
          AChE
        </text>
        <text x="320" y="372" textAnchor="middle" fontSize="8" fill="#5a3c10" fontStyle="italic">
          {t('cleft enzyme', 'Spaltenzym')}
        </text>
        {/* degradation product shed */}
        <circle cx="335" cy="418" r="2" fill="#7a3010">
          <animate attributeName="cx" from="332" to="360" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
        </circle>
      </g>
      <g pointerEvents="none">
        <ellipse cx="1130" cy="418" rx="14" ry="9" fill="#f0a4a4" stroke="#7a1010" strokeWidth="1" />
        <text x="1130" y="421" textAnchor="middle" fontSize="8" fontWeight="700" fill="#5a0808">
          MAO
        </text>
        <text x="1130" y="372" textAnchor="middle" fontSize="8" fill="#5a0808" fontStyle="italic">
          {t('peri-cleft', 'Peri-Spalt')}
        </text>
        <circle cx="1145" cy="420" r="2" fill="#7a1010">
          <animate attributeName="cx" from="1142" to="1175" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0" dur="2.2s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* ===== Astrocyte process wrapping right side of cleft ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('astrocyte')}>
        <path
          d="M 1170 380 C 1220 380 1260 400 1280 430 C 1300 460 1290 490 1260 510 C 1240 525 1220 525 1190 520 C 1175 515 1170 500 1170 480 Z"
          fill="#cfeac3"
          stroke="#3a6a28"
          strokeWidth="1.5"
          opacity="0.85"
        />
        <text x="1235" y="455" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2a5a18">
          {t('ASTROCYTE', 'ASTROZYT')}
        </text>
        <text x="1235" y="470" textAnchor="middle" fontSize="9" fill="#2a5a18" fontStyle="italic">
          {t('(tripartite synapse)', '(tripartite Synapse)')}
        </text>
      </g>

      {/* EAAT2 transporter on astrocyte */}
      <g className="bio-pw-inspectable" onClick={inspect('eaat2')}>
        <rect x="1166" y="402" width="14" height="20" rx="2" fill="#3aa64f" stroke="#1a4f24" strokeWidth="1" />
        <text x="1173" y="416" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff">
          E
        </text>
        <text x="1186" y="398" fontSize="9" fill="#1a4f24" fontWeight="700">
          EAAT2
        </text>
        {/* glutamate uptake */}
        <circle cx="1153" cy="430" r="2.5" fill="#b85a18">
          <animate attributeName="cx" from="1153" to="1175" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="cy" from="430" to="412" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* ===== Post-synaptic spine ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path d={spine} fill="url(#syn-spine-grad)" stroke="#1f4f8a" strokeWidth="2.5" className="bio-pw-post-spine" />
      </g>
      <text x="60" y="600" fontSize="13" fontWeight="700" fill="#0c2a4a">
        {t('POST-SYNAPTIC', 'POSTSYNAPTISCHER')}
      </text>
      <text x="60" y="616" fontSize="13" fontWeight="700" fill="#0c2a4a">
        {t('SPINE', 'DORN')}
      </text>
      <text x="60" y="632" fontSize="10" fontStyle="italic" fill="#1f4f8a">
        {t('(spine head + neck)', '(Dorn-Kopf + Hals)')}
      </text>

      {/* Dendrite (below spine neck) */}
      <g className="bio-pw-inspectable" onClick={inspect('dendrite')}>
        <rect x="540" y="815" width="320" height="85" fill="#cfdbe6" stroke="#1f4f8a" strokeWidth="1.6" />
        <text x="700" y="870" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c2a4a">
          {t('dendrite shaft', 'Dendritenschaft')}
        </text>
      </g>

      {/* PSD-95 thick band */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x="380" y={psdY} width="660" height="11" fill="#0c2a4a" opacity="0.8" />
        <rect x="380" y={psdY + 11} width="660" height="3" fill="#1f4f8a" opacity="0.6" />
        <text x="710" y={psdY + 28} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
          {t('POST-SYNAPTIC DENSITY (PSD-95)', 'POSTSYNAPTISCHE DICHTE (PSD-95)')}
        </text>
      </g>

      {/* Spine apparatus / smooth ER */}
      <g pointerEvents="none">
        <path
          d="M 600 600 Q 660 580 720 600 Q 780 620 740 660 Q 700 700 660 680 Q 620 660 600 600 Z"
          fill="none"
          stroke="#1f4f8a"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.7"
        />
        <path d="M 620 615 Q 680 600 740 620" stroke="#1f4f8a" strokeWidth="0.8" fill="none" opacity="0.6" />
        <path d="M 615 640 Q 680 625 745 645" stroke="#1f4f8a" strokeWidth="0.8" fill="none" opacity="0.6" />
        <text x="675" y="690" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#0c2a4a">
          {t('spine apparatus (smooth ER)', 'Dorn-Apparat (glattes ER)')}
        </text>
      </g>

      {/* Actin filaments inside spine */}
      <g pointerEvents="none" opacity="0.55">
        {actinPaths.map((d, i) => (
          <path key={i} d={d} stroke="#3a6c9a" strokeWidth="1.1" fill="none" />
        ))}
      </g>
      <text x="990" y="600" fontSize="9" fontStyle="italic" fill="#1f4f8a" opacity="0.85">
        {t('actin scaffold', 'Aktin-Gerüst')}
      </text>

      {/* ===== Ionotropic receptors (left half of PSD) ===== */}
      {/* OPEN ionotropic with Na+ inflow */}
      <g className="bio-pw-inspectable bio-pw-channel-open" onClick={inspect('nachr-alpha7')}>
        {/* pentameric barrel: 5 small barrels */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i / 5) * 2 * Math.PI - Math.PI / 2;
          const cx = lgicXs[0] + Math.cos(angle) * 9;
          const cy = psdY + 14 + Math.sin(angle) * 3;
          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="5"
              ry="14"
              fill="#3aa642"
              stroke="#1a4a14"
              strokeWidth="1"
            />
          );
        })}
        <ellipse cx={lgicXs[0]} cy={psdY + 14} rx="3" ry="10" fill="#fff8e7" />
        <text x={lgicXs[0]} y={psdY - 6} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1a4a14">
          {t('LGIC (open)', 'LGIC (offen)')}
        </text>
        <text x={lgicXs[0]} y={psdY + 42} textAnchor="middle" fontSize="8" fill="#1a4a14">
          ionotropic
        </text>
      </g>

      {/* Na+ inflow into the spine */}
      <g pointerEvents="none">
        {[0, 1, 2, 3].map((i) => (
          <g key={`na-${i}`} className="bio-pw-anim-na-influx">
            <circle cx={lgicXs[0]} cy={psdY + 28} r="3.6" fill="#e0a31c" className="bio-pw-ion-na" stroke="#7a4a08" strokeWidth="0.5">
              <animate
                attributeName="cy"
                from={psdY - 5}
                to={psdY + 80}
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
            <text
              x={lgicXs[0]}
              y={psdY + 30}
              textAnchor="middle"
              fontSize="6"
              fontWeight="700"
              fill="#fff"
              pointerEvents="none"
            >
              Na
              <animate
                attributeName="y"
                from={psdY - 3}
                to={psdY + 82}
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

      {/* CLOSED ionotropic */}
      <g className="bio-pw-inspectable bio-pw-channel-closed" onClick={inspect('nachr-alpha7')}>
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i / 5) * 2 * Math.PI - Math.PI / 2;
          const cx = lgicXs[1] + Math.cos(angle) * 9;
          const cy = psdY + 14 + Math.sin(angle) * 3;
          return (
            <ellipse key={i} cx={cx} cy={cy} rx="5" ry="14" fill="#88b08a" stroke="#1a4a14" strokeWidth="1" />
          );
        })}
        <ellipse cx={lgicXs[1]} cy={psdY + 14} rx="2" ry="8" fill="#1a4a14" />
        <text x={lgicXs[1]} y={psdY - 6} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1a4a14">
          {t('LGIC (closed)', 'LGIC (zu)')}
        </text>
      </g>

      <text x={(lgicXs[0] + lgicXs[1]) / 2} y={psdY + 60} textAnchor="middle" fontSize="9" fill="#1a4a14" fontStyle="italic">
        {t('ionotropic — fast, ms', 'ionotrop — schnell, ms')}
      </text>

      {/* ===== Metabotropic receptors (right half of PSD) ===== */}
      {gpcrXs.map((cx, idx) => {
        const bound = idx === 1; // middle one has bound NT
        return (
          <g key={`gpcr-${idx}`} className="bio-pw-inspectable" onClick={inspect('m1')}>
            {/* 7 transmembrane helices as small barrels arranged in 3+4 cluster */}
            {[
              [-12, 0],
              [-6, -3],
              [0, -4],
              [6, -3],
              [12, 0],
              [-3, 4],
              [6, 4],
            ].map(([dx, dy], i) => (
              <rect
                key={i}
                x={cx + dx - 2}
                y={psdY + 4 + dy}
                width="4"
                height="14"
                fill={bound ? '#c25a18' : '#b75028'}
                stroke="#3a1808"
                strokeWidth="0.5"
                rx="1"
              />
            ))}
            {/* G-protein α/β/γ on intracellular side */}
            <circle cx={cx - 4} cy={psdY + 28} r="6" fill={bound ? '#e0a31c' : '#9a7a3c'} stroke="#3a1808" strokeWidth="0.7" />
            <text x={cx - 4} y={psdY + 31} textAnchor="middle" fontSize="6" fontWeight="700" fill="#3a1808">
              α
            </text>
            <circle cx={cx + 4} cy={psdY + 30} r="5" fill="#cc8a44" stroke="#3a1808" strokeWidth="0.6" />
            <text x={cx + 4} y={psdY + 33} textAnchor="middle" fontSize="6" fill="#3a1808">
              β
            </text>
            <circle cx={cx + 9} cy={psdY + 36} r="3.4" fill="#cc8a44" stroke="#3a1808" strokeWidth="0.5" />
            <text x={cx + 9} y={psdY + 38} textAnchor="middle" fontSize="5" fill="#3a1808">
              γ
            </text>
            {/* Bound NT */}
            {bound && (
              <circle cx={cx} cy={psdY - 2} r="3" fill="#b85a18" stroke="#5a2008" strokeWidth="0.6" />
            )}
            <text x={cx} y={psdY - 14} textAnchor="middle" fontSize="9" fontWeight="700" fill="#3a1808">
              {t('GPCR (7TM)', 'GPCR (7TM)')}
            </text>
          </g>
        );
      })}

      <text x={gpcrXs[1]} y={psdY + 60} textAnchor="middle" fontSize="9" fill="#3a1808" fontStyle="italic">
        {t('metabotropic — slow, seconds', 'metabotrop — langsam, Sekunden')}
      </text>

      {/* α subunit dissociating with spin animation */}
      <g pointerEvents="none" className="bio-pw-anim-gprotein-spin">
        <circle cx={gpcrXs[1] - 18} cy={psdY + 50} r="6" fill="#e0a31c" stroke="#3a1808" strokeWidth="0.7" opacity="0.9">
          <animate attributeName="cx" values={`${gpcrXs[1] - 4};${gpcrXs[1] - 60}`} dur="3s" repeatCount="indefinite" />
          <animate attributeName="cy" values={`${psdY + 28};${psdY + 90}`} dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" />
        </circle>
        <text x={gpcrXs[1] - 60} y={psdY + 95} fontSize="8" fontStyle="italic" fill="#3a1808">
          α-GTP
        </text>
      </g>

      {/* Downstream cascade: AC → cAMP burst */}
      <g pointerEvents="none">
        <rect x={gpcrXs[2] + 30} y={psdY + 40} width="50" height="20" fill="#fff" opacity="0" />
        {/* Adenylyl cyclase glyph */}
        <ellipse cx={gpcrXs[2] + 55} cy={psdY + 50} rx="22" ry="10" fill="#9a4ac8" stroke="#3a1855" strokeWidth="1" />
        <text x={gpcrXs[2] + 55} y={psdY + 53} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
          AC
        </text>
        <line
          x1={gpcrXs[2] + 30}
          y1={psdY + 50}
          x2={gpcrXs[2] + 18}
          y2={psdY + 36}
          stroke="#3a1855"
          strokeWidth="1"
          markerEnd="url(#syn-arrow)"
        />
        {/* cAMP bursts */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={`camp-${i}`} className="bio-pw-anim-camp-burst">
            <circle
              cx={gpcrXs[2] + 55 + Math.cos((i / 6) * 2 * Math.PI) * 30}
              cy={psdY + 50 + Math.sin((i / 6) * 2 * Math.PI) * 18}
              r="3"
              fill="#c44ec8"
              opacity="0.8"
            >
              <animate
                attributeName="r"
                values="2;6;2"
                dur="2s"
                begin={`${i * 0.2}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;0"
                dur="2s"
                begin={`${i * 0.2}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
        <text x={gpcrXs[2] + 55} y={psdY + 88} textAnchor="middle" fontSize="9" fontStyle="italic" fill="#3a1855">
          cAMP / IP₃ / DAG
        </text>
      </g>

      {/* ===== Voltage trace inset (bottom-left): EPSP sweep ===== */}
      <g>
        <rect x="40" y="700" width="240" height="160" rx="8" fill="#fff8e7" stroke="#5a3c10" strokeWidth="1" />
        <text x="160" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a3c10">
          {t('EPSP in spine head', 'EPSP im Dorn-Kopf')}
        </text>
        {/* axes */}
        <line x1="60" y1="830" x2="270" y2="830" stroke="#5a3c10" strokeWidth="1" />
        <line x1="60" y1="730" x2="60" y2="830" stroke="#5a3c10" strokeWidth="1" />
        <text x="55" y="735" textAnchor="end" fontSize="8" fill="#5a3c10">
          mV
        </text>
        <text x="270" y="845" textAnchor="end" fontSize="8" fill="#5a3c10">
          ms
        </text>
        {/* baseline */}
        <line x1="60" y1="810" x2="270" y2="810" stroke="#a07b14" strokeWidth="0.6" strokeDasharray="2 2" />
        <text x="58" y="813" textAnchor="end" fontSize="7" fill="#a07b14">
          −70
        </text>
        {/* trace */}
        <path
          d="M 60 810 L 110 810 Q 130 810 140 750 Q 150 720 165 730 Q 180 740 200 770 Q 220 800 270 810"
          stroke="#a82a2a"
          strokeWidth="2"
          fill="none"
        />
        {/* sweeping cursor */}
        <line x1="60" y1="730" x2="60" y2="830" stroke="#1a4f8a" strokeWidth="1.4" opacity="0.85">
          <animate attributeName="x1" from="60" to="270" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="x2" from="60" to="270" dur="2.2s" repeatCount="indefinite" />
        </line>
        <text x="160" y="848" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#5a3c10">
          {t('EPSP duration ~5–20 ms', 'EPSP-Dauer ~5–20 ms')}
        </text>
      </g>

      {/* ===== Top-left timing diagram callout ===== */}
      <g>
        <rect x="40" y="80" width="200" height="70" rx="8" fill="#fff" stroke="#384858" strokeWidth="1" opacity="0.92" />
        <text x="140" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0c2a4a">
          {t('TIMING (ms)', 'ZEITABLAUF (ms)')}
        </text>
        <text x="50" y="114" fontSize="8" fill="#0c2a4a">
          {t('AP arrives', 'AP trifft ein')}
        </text>
        <text x="230" y="114" textAnchor="end" fontSize="8" fill="#0c2a4a">
          0.0
        </text>
        <text x="50" y="125" fontSize="8" fill="#0c2a4a">
          Ca²⁺ {t('rise', 'Anstieg')}
        </text>
        <text x="230" y="125" textAnchor="end" fontSize="8" fill="#0c2a4a">
          0.2
        </text>
        <text x="50" y="136" fontSize="8" fill="#0c2a4a">
          {t('fusion → release', 'Fusion → Freisetzung')}
        </text>
        <text x="230" y="136" textAnchor="end" fontSize="8" fill="#0c2a4a">
          0.5
        </text>
        <text x="50" y="146" fontSize="8" fill="#0c2a4a">
          {t('binding → EPSP', 'Bindung → EPSP')}
        </text>
        <text x="230" y="146" textAnchor="end" fontSize="8" fill="#0c2a4a">
          1–2
        </text>
      </g>

      {/* ===== Bottom-right retrograde signalling teaser ===== */}
      <g>
        <rect x="1190" y="510" width="200" height="180" rx="8" fill="#f4eaff" stroke="#5a2670" strokeWidth="1" />
        <text x="1290" y="530" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a2670">
          {t('Retrograde signalling', 'Retrograde Signalgebung')}
        </text>
        <text x="1290" y="545" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#5a2670">
          DSI / DSE
        </text>

        {/* DAGL on post side (intracellular) */}
        <g className="bio-pw-inspectable" onClick={inspect('dagl')}>
          <rect x="1210" y="660" width="14" height="14" fill="#9344c4" stroke="#3a1855" strokeWidth="0.8" />
          <text x="1217" y="688" textAnchor="middle" fontSize="8" fill="#3a1855">
            DAGL
          </text>
        </g>
        {/* 2-AG synthesised post → drifts up */}
        <g className="bio-pw-inspectable bio-pw-anim-retrograde" onClick={inspect('2-ag')}>
          <circle cx="1230" cy="650" r="4" fill="#a44ec0" stroke="#3a1855" strokeWidth="0.8">
            <animate attributeName="cy" from="660" to="555" dur="3.2s" repeatCount="indefinite" />
            <animate attributeName="cx" values="1230;1245;1260;1275" dur="3.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="3.2s" repeatCount="indefinite" />
          </circle>
          <text x="1240" y="640" fontSize="8" fill="#3a1855">
            2-AG
          </text>
        </g>
        {/* CB1 on pre side (top of inset) */}
        <g className="bio-pw-inspectable" onClick={inspect('cb1')}>
          <circle cx="1290" cy="555" r="9" fill="#b75028" stroke="#3a1808" strokeWidth="0.8" />
          {[-6, -3, 0, 3, 6].map((dx, i) => (
            <rect key={i} x={1290 + dx - 1} y={550} width="2" height="10" fill="#3a1808" />
          ))}
          <text x="1290" y="572" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
            CB1
          </text>
        </g>
        {/* MAGL */}
        <g className="bio-pw-inspectable" onClick={inspect('magl')}>
          <rect x="1340" y="660" width="14" height="14" fill="#5a8a4c" stroke="#1a4a14" strokeWidth="0.8" />
          <text x="1347" y="688" textAnchor="middle" fontSize="8" fill="#1a4a14">
            MAGL
          </text>
        </g>
        {/* Anandamide note */}
        <g className="bio-pw-inspectable" onClick={inspect('anandamide')}>
          <text x="1290" y="608" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#5a2670">
            {t('also: anandamide', 'auch: Anandamid')}
          </text>
        </g>
        <text x="1290" y="624" textAnchor="middle" fontSize="7.5" fill="#5a2670">
          <tspan x="1290" dy="0">{t('endocannabinoid → CB1 → Gi', 'Endocannabinoid → CB1 → Gi')}</tspan>
          <tspan x="1290" dy="10">{t('→ ↓ release', '→ ↓ Ausschüttung')}</tspan>
        </text>
      </g>

      {/* ===== Microglia in the corner ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('microglia')}>
        <circle cx="60" cy="500" r="22" fill="#dccef0" stroke="#5a2670" strokeWidth="1.2" />
        {/* spiky processes */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * 2 * Math.PI;
          const x1 = 60 + Math.cos(a) * 22;
          const y1 = 500 + Math.sin(a) * 22;
          const x2 = 60 + Math.cos(a) * 36;
          const y2 = 500 + Math.sin(a) * 36;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5a2670" strokeWidth="1.2" />;
        })}
        <text x="60" y="503" textAnchor="middle" fontSize="8" fontWeight="700" fill="#3a1855">
          {t('microglia', 'Mikroglia')}
        </text>
        <line x1="100" y1="500" x2="350" y2="540" stroke="#5a2670" strokeWidth="0.8" strokeDasharray="2 2" markerEnd="url(#syn-arrow)" />
        <text x="120" y="492" fontSize="8" fontStyle="italic" fill="#5a2670">
          {t('synaptic pruning', 'synaptisches Pruning')}
        </text>
      </g>

      {/* ===== Side annotations / callouts ===== */}

      {/* PSD-95 callout */}
      <g pointerEvents="none">
        <line x1="1080" y1={psdY + 5} x2="1180" y2="490" stroke="#0c2a4a" strokeWidth="0.7" strokeDasharray="2 2" />
        <rect x="1180" y="478" width="146" height="34" rx="4" fill="#fff" stroke="#0c2a4a" strokeWidth="0.8" />
        <text x="1253" y="492" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0c2a4a">
          PSD-95
        </text>
        <text x="1253" y="505" textAnchor="middle" fontSize="8" fill="#0c2a4a">
          {t('scaffold · anchors receptors', 'Gerüst · verankert Rezeptoren')}
        </text>
      </g>

      {/* Active zone callout */}
      <g pointerEvents="none">
        <rect x="40" y="335" width="180" height="34" rx="4" fill="#fff" stroke="#7a3010" strokeWidth="0.8" />
        <text x="130" y="350" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7a3010">
          ACTIVE ZONE
        </text>
        <text x="130" y="362" textAnchor="middle" fontSize="8" fill="#7a3010">
          RIM · Munc13 · bassoon · piccolo
        </text>
        <line x1="220" y1="355" x2="475" y2="372" stroke="#7a3010" strokeWidth="0.7" strokeDasharray="2 2" />
      </g>

      {/* Dotted square showing scale */}
      <g pointerEvents="none">
        <rect x="1080" y="700" width="100" height="100" fill="none" stroke="#384858" strokeWidth="0.8" strokeDasharray="3 3" />
        <text x="1130" y="694" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#384858">
          ZOOM ~1 µm × 1 µm
        </text>
        <line x1="1080" y1="810" x2="1180" y2="810" stroke="#384858" strokeWidth="0.8" />
        <line x1="1080" y1="806" x2="1080" y2="814" stroke="#384858" strokeWidth="0.8" />
        <line x1="1180" y1="806" x2="1180" y2="814" stroke="#384858" strokeWidth="0.8" />
        <text x="1130" y="822" textAnchor="middle" fontSize="9" fill="#384858">
          1 µm
        </text>
      </g>

      {/* Types of synapses panel */}
      <g pointerEvents="none">
        <rect x="290" y="700" width="240" height="160" rx="8" fill="#fff" stroke="#0c2a4a" strokeWidth="1" />
        <text x="410" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c2a4a">
          {t('TYPES OF SYNAPSES', 'SYNAPSEN-TYPEN')}
        </text>
        <text x="304" y="740" fontSize="9" fontWeight="700" fill="#0c2a4a">
          {t('Chemical (this stage)', 'Chemisch (diese Stufe)')}
        </text>
        <text x="314" y="754" fontSize="8" fill="#0c2a4a">
          • {t('excitatory (e.g. Glu)', 'erregend (z. B. Glu)')}
        </text>
        <text x="314" y="767" fontSize="8" fill="#0c2a4a">
          • {t('inhibitory (e.g. GABA, Gly)', 'hemmend (z. B. GABA, Gly)')}
        </text>
        <text x="314" y="780" fontSize="8" fill="#0c2a4a">
          • {t('modulatory (e.g. DA, 5-HT)', 'modulierend (z. B. DA, 5-HT)')}
        </text>
        <text x="304" y="800" fontSize="9" fontWeight="700" fill="#0c2a4a">
          {t('Electrical', 'Elektrisch')}
        </text>
        <text x="314" y="814" fontSize="8" fill="#0c2a4a">
          • {t('gap junctions (connexins)', 'Gap Junctions (Connexine)')}
        </text>
        <text x="314" y="827" fontSize="8" fill="#0c2a4a">
          • {t('fast, bidirectional', 'schnell, bidirektional')}
        </text>
        <text x="314" y="848" fontSize="8" fontStyle="italic" fill="#5a3c10">
          {t('this diagram = chemical', 'dieses Diagramm = chemisch')}
        </text>
      </g>

      {/* Quantitative annotations panel */}
      <g pointerEvents="none">
        <rect x="540" y="700" width="280" height="105" rx="8" fill="#fff8e7" stroke="#5a3c10" strokeWidth="1" />
        <text x="680" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a3c10">
          {t('QUANTITATIVE FACTS', 'QUANTITATIVE FAKTEN')}
        </text>
        <text x="554" y="738" fontSize="9" fill="#5a3c10">
          • 1 AP {t('releases', 'setzt frei')} ~1–10 {t('vesicles', 'Vesikel')}
        </text>
        <text x="554" y="753" fontSize="9" fill="#5a3c10">
          • {t('release latency', 'Freisetzungs-Latenz')} ~0.5 ms
        </text>
        <text x="554" y="768" fontSize="9" fill="#5a3c10">
          • {t('post-synaptic current', 'postsynaptischer Strom')} ~1–100 pA
        </text>
        <text x="554" y="783" fontSize="9" fill="#5a3c10">
          • EPSC {t('duration', 'Dauer')} ~5–20 ms
        </text>
        <text x="554" y="798" fontSize="9" fill="#5a3c10">
          • {t('cleft width', 'Spaltbreite')} ~20–40 nm · {t('vesicle ø', 'Vesikel ø')} ~40 nm
        </text>
      </g>

      {/* Process flow: AP → Ca → fusion → release → diffusion → binding → response */}
      <g pointerEvents="none">
        <rect x="830" y="700" width="240" height="160" rx="8" fill="#fff" stroke="#1a4f8a" strokeWidth="1" />
        <text x="950" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1a4f8a">
          {t('FLOW', 'ABLAUF')}
        </text>
        {[
          [t('AP arrives', 'AP trifft ein'), '0.0 ms'],
          [t('Cav opens · Ca²⁺ in', 'Cav öffnet · Ca²⁺ rein'), '0.2 ms'],
          [t('SNARE → vesicle fuses', 'SNARE → Vesikel fusioniert'), '0.5 ms'],
          [t('NT diffuses across cleft', 'NT diffundiert durch Spalt'), '~0.6 ms'],
          [t('NT binds receptors', 'NT bindet Rezeptoren'), '~0.8 ms'],
          [t('ions flow → EPSP', 'Ionen fließen → EPSP'), '1–2 ms'],
          [t('reuptake / enzyme clear', 'Wiederaufnahme / Enzym'), '~ms'],
        ].map(([label, time], i) => (
          <g key={i}>
            <circle cx="846" cy={736 + i * 17} r="3" fill="#1a4f8a" />
            <text x="855" y={739 + i * 17} fontSize="8.5" fill="#1a4f8a">
              {label}
            </text>
            <text x="1058" y={739 + i * 17} textAnchor="end" fontSize="8" fill="#5a3c10">
              {time}
            </text>
          </g>
        ))}
      </g>

      {/* ===== Cleft Na/Cl ions ambient (decorative) ===== */}
      <g pointerEvents="none" opacity="0.55">
        {[300, 380, 460, 540, 1080, 1140].map((x, i) => (
          <g key={`naion-${i}`}>
            <circle cx={x} cy={415} r="2.4" fill="#e0a31c" stroke="#7a4a08" strokeWidth="0.4" />
            <text x={x} y={417} textAnchor="middle" fontSize="5" fontWeight="700" fill="#fff">
              Na
            </text>
          </g>
        ))}
        {[330, 410, 490, 570, 1100].map((x, i) => (
          <circle key={`clion-${i}`} cx={x} cy={432} r="2.2" fill="#3a8aa6" stroke="#1a4f5a" strokeWidth="0.4" />
        ))}
      </g>

      {/* ===== Membrane bilayer accents (head-tail dots) ===== */}
      <g pointerEvents="none" opacity="0.35">
        {/* Pre-synaptic membrane head dots along active zone */}
        {Array.from({ length: 60 }, (_, i) => 280 + i * 15).filter((x) => x < 1110).map((x, i) => (
          <circle key={`prehead-${i}`} cx={x} cy={378} r="2.2" fill="#7a5a20" />
        ))}
        {/* Post-synaptic membrane head dots */}
        {Array.from({ length: 60 }, (_, i) => 360 + i * 12).filter((x) => x < 1060).map((x, i) => (
          <circle key={`posthead-${i}`} cx={x} cy={452} r="2.2" fill="#1a4f8a" />
        ))}
      </g>

      {/* ===== Hotspot layer (last so hotspots overlay) ===== */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(SynapseDetailLayout);
