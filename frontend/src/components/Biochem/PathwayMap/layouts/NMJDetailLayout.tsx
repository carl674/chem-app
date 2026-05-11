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
 * Stage — Neuromuscular Junction (NMJ). Schoolbook style with extreme biological detail.
 *
 * Layout:
 *   Left half  : Motor neuron — myelinated axon, Node of Ranvier, terminal Schwann cell,
 *                synaptic bouton with active zones, ACh vesicles, ChAT/vAChT, Cav2.1.
 *   Middle     : Synaptic cleft (~50 nm) with basal lamina, AChE on ColQ tail, ACh diffusing,
 *                ChT recycling choline.
 *   Right half : Motor end-plate — junctional folds, muscle nAChR (α2βεδ pentamer), Nav1.4,
 *                T-tubule with DHPR/RyR1 coupling, SR Ca²⁺ release, sarcomere contraction.
 *   Right pane : CNS-vs-NMJ comparison, drug callouts, disease callouts, EPP/mEPP, quantitative.
 *
 * Wired inspectables: presynaptic-terminal, axon, myelin, node-of-ranvier, active-zone,
 * synaptic-cleft, synaptic-vesicle, snare-complex, acetylcholine, nachr-muscle, m1, m2,
 * cht, vacht, chat, ache, bche, cav-p-q, cav-n, nav-1-6, kv-delayed-rectifier,
 * botulinum-toxin-a, organophosphate-sarin, donepezil, nicotine, atropine,
 * myasthenia-gravis, als, brainstem, dorsal-horn.
 */
function NMJDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ============= GEOMETRY =============
  // Left axon/bouton block
  const axonY = 180;
  const boutonLeft = 160;
  const boutonRight = 660;
  const boutonTop = 240;
  const boutonBot = 540;
  // Synaptic cleft
  const cleftTop = 540;
  const cleftBot = 600;
  // Muscle endplate
  const sarcoTop = 600;
  const sarcoBot = 870;
  // Right info panel
  const panelLeft = 1010;
  const panelRight = 1380;

  // Active zones along the bouton bottom
  const activeZones: Array<{ cx: number }> = [
    { cx: 220 }, { cx: 290 }, { cx: 360 }, { cx: 430 }, { cx: 500 }, { cx: 570 }, { cx: 630 },
  ];

  // Docked vesicles (RRP) above each active zone
  const dockedVesicles: Array<{ cx: number; cy: number; r: number; cls?: string }> = [
    { cx: 218, cy: 510, r: 11 }, { cx: 232, cy: 514, r: 10 },
    { cx: 286, cy: 510, r: 11, cls: 'bio-pw-anim-vesicle-bob' }, { cx: 302, cy: 514, r: 10 },
    { cx: 358, cy: 510, r: 11 }, { cx: 372, cy: 514, r: 10 },
    { cx: 426, cy: 510, r: 11, cls: 'bio-pw-anim-vesicle-bob' }, { cx: 442, cy: 514, r: 10 },
    { cx: 498, cy: 510, r: 11 }, { cx: 512, cy: 514, r: 10 },
    { cx: 568, cy: 510, r: 11, cls: 'bio-pw-anim-vesicle-bob' }, { cx: 584, cy: 514, r: 10 },
    { cx: 628, cy: 510, r: 11 }, { cx: 642, cy: 514, r: 10 },
  ];

  // Reserve pool (deeper)
  const reserveVesicles: Array<{ cx: number; cy: number; r: number }> = [
    { cx: 230, cy: 470, r: 9 }, { cx: 270, cy: 460, r: 9 }, { cx: 310, cy: 470, r: 9 },
    { cx: 350, cy: 458, r: 9 }, { cx: 390, cy: 470, r: 9 }, { cx: 430, cy: 458, r: 9 },
    { cx: 470, cy: 470, r: 9 }, { cx: 510, cy: 458, r: 9 }, { cx: 550, cy: 470, r: 9 },
    { cx: 590, cy: 458, r: 9 }, { cx: 630, cy: 470, r: 9 },
    { cx: 250, cy: 430, r: 8 }, { cx: 300, cy: 422, r: 8 }, { cx: 360, cy: 430, r: 8 },
    { cx: 420, cy: 422, r: 8 }, { cx: 480, cy: 430, r: 8 }, { cx: 540, cy: 422, r: 8 },
    { cx: 600, cy: 430, r: 8 },
    { cx: 320, cy: 390, r: 7 }, { cx: 400, cy: 386, r: 7 }, { cx: 480, cy: 390, r: 7 }, { cx: 560, cy: 386, r: 7 },
  ];

  // ACh in cleft — diffusing
  const cleftACh: Array<{ cx: number; cy: number; cls?: string }> = [
    { cx: 220, cy: 558, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 250, cy: 568 }, { cx: 280, cy: 562, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 310, cy: 572 }, { cx: 340, cy: 562 }, { cx: 370, cy: 574, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 400, cy: 564 }, { cx: 430, cy: 574 }, { cx: 460, cy: 562, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 490, cy: 574 }, { cx: 520, cy: 564 }, { cx: 550, cy: 574, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 580, cy: 562 }, { cx: 610, cy: 574 }, { cx: 640, cy: 564, cls: 'bio-pw-anim-nt-diffuse' },
  ];

  // Junctional folds — pairs of (xLeft, xRight) at the post-synaptic membrane
  // 7 folds aligned roughly under each active zone
  const folds: Array<{ cx: number; w: number }> = [
    { cx: 215, w: 50 }, { cx: 285, w: 50 }, { cx: 355, w: 50 },
    { cx: 425, w: 50 }, { cx: 495, w: 50 }, { cx: 565, w: 50 }, { cx: 635, w: 50 },
  ];

  // ============= ATOMIC GLYPHS =============

  // ACh glyph: a small goldenrod circle with white +N and short ester tail
  const achGlyph = (cx: number, cy: number, scale = 1, key?: string | number) => (
    <g key={key} className="bio-pw-nt-glyph-ach" transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle cx="0" cy="0" r="3.6" />
      <circle cx="-1.5" cy="-1.5" r="0.9" fill="#fff8" />
      <line x1="3" y1="0" x2="6.5" y2="2" stroke="#6b4f08" strokeWidth="0.7" />
      <circle cx="7.5" cy="2.5" r="1.2" fill="#fde68a" stroke="#6b4f08" strokeWidth="0.6" />
      <text x="0" y="1.2" textAnchor="middle" fontSize="3" fill="#fff" fontWeight="bold">N⁺</text>
    </g>
  );

  // Sodium glyph
  const naIon = (cx: number, cy: number, key?: string | number, anim = false) => (
    <g key={key} className={anim ? 'bio-pw-anim-na-influx' : undefined}>
      <circle cx={cx} cy={cy} r="4.2" fill="#fde68a" stroke="#92400e" strokeWidth="0.6" />
      <text x={cx} y={cy + 1.5} textAnchor="middle" fontSize="3.6" fill="#7c2d12" fontWeight="bold">Na⁺</text>
    </g>
  );

  // Calcium glyph
  const caIon = (cx: number, cy: number, key?: string | number, anim = false) => (
    <g key={key} className={anim ? 'bio-pw-anim-ca-influx' : undefined}>
      <circle cx={cx} cy={cy} r="4.2" fill="#fed7aa" stroke="#7c2d12" strokeWidth="0.6" />
      <text x={cx} y={cy + 1.5} textAnchor="middle" fontSize="3.4" fill="#7c2d12" fontWeight="bold">Ca²⁺</text>
    </g>
  );

  // Choline glyph (post-AChE product)
  const chGlyph = (cx: number, cy: number, key?: string | number) => (
    <g key={key}>
      <circle cx={cx} cy={cy} r="3" fill="#fffbe8" stroke="#854d0e" strokeWidth="0.7" />
      <text x={cx} y={cy + 1.2} textAnchor="middle" fontSize="3" fill="#854d0e" fontWeight="bold">Ch</text>
    </g>
  );

  // ============= DRAW =============

  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ============== DEFS ============== */}
      <defs>
        <linearGradient id="nmj-axon-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff7ed" />
          <stop offset="100%" stopColor="#ffe4c8" />
        </linearGradient>
        <linearGradient id="nmj-bouton-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff8eb" />
          <stop offset="100%" stopColor="#fde9c0" />
        </linearGradient>
        <linearGradient id="nmj-myelin-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="50%" stopColor="#fcd34d" />
          <stop offset="100%" stopColor="#d4a017" />
        </linearGradient>
        <linearGradient id="nmj-muscle-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde2e4" />
          <stop offset="100%" stopColor="#fbb6c0" />
        </linearGradient>
        <linearGradient id="nmj-sr-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcfce7" />
          <stop offset="100%" stopColor="#bbf7d0" />
        </linearGradient>
        <radialGradient id="nmj-vesicle-grad" cx="0.35" cy="0.3" r="0.7">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="55%" stopColor="var(--nt-ach, #b8860b)" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#6b4f08" stopOpacity="1" />
        </radialGradient>
        <pattern id="nmj-basal-lamina" width="10" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.8" fill="#a3a3a3" />
          <circle cx="6" cy="3" r="0.8" fill="#a3a3a3" />
          <line x1="0" y1="3" x2="10" y2="3" stroke="#a3a3a3" strokeWidth="0.4" strokeDasharray="2,2" />
        </pattern>
        <pattern id="nmj-sarcomere" width="20" height="22" patternUnits="userSpaceOnUse">
          <line x1="2" y1="0" x2="2" y2="22" stroke="#9b1c1c" strokeWidth="1" />
          <line x1="18" y1="0" x2="18" y2="22" stroke="#9b1c1c" strokeWidth="1" />
          <rect x="4" y="3" width="12" height="3" fill="#dc2626" opacity="0.55" />
          <rect x="4" y="9" width="12" height="3" fill="#1d4ed8" opacity="0.6" />
          <rect x="4" y="15" width="12" height="3" fill="#dc2626" opacity="0.55" />
        </pattern>
        <marker id="nmj-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#444" />
        </marker>
        <marker id="nmj-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#b91c1c" />
        </marker>
        <marker id="nmj-arrow-gold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#b8860b" />
        </marker>
        <marker id="nmj-inhib" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 0 9" stroke="#b91c1c" strokeWidth="2" />
        </marker>
      </defs>

      {/* ============== BACKGROUND + TITLE ============== */}
      <rect x="0" y="0" width="1400" height="900" fill="#fafaf7" />
      <text x="700" y="32" textAnchor="middle" className="bio-pw-stage-title" fontSize="22" fontWeight="bold" fill="#3a2e1f">
        {t('Neuromuscular Junction — Cholinergic Endplate',
          'Neuromuskuläre Endplatte — Cholinerge Synapse')}
      </text>
      <text x="700" y="52" textAnchor="middle" fontSize="11" fill="#6b5d44" fontStyle="italic">
        {t('Motor axon · Active zones · ACh release · nAChR · EPP · Excitation–contraction coupling',
          'Motoraxon · Aktive Zonen · ACh-Freisetzung · nAChR · EPP · Erregungs–Kontraktions-Kopplung')}
      </text>

      {/* ============== UPSTREAM: spinal cord / brainstem origin ============== */}
      <g className="bio-pw-inspectable" onClick={inspect('brainstem')}>
        <rect x="22" y="76" width="120" height="38" rx="6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.2" />
        <text x="82" y="92" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#075985">
          {t('Anterior horn / brainstem', 'Vorderhorn / Hirnstamm')}
        </text>
        <text x="82" y="104" textAnchor="middle" fontSize="7" fill="#075985">
          {t('α-motor neuron soma', 'α-Motoneuron Soma')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('dorsal-horn')}>
        <rect x="22" y="120" width="120" height="22" rx="4" fill="#ede9fe" stroke="#5b21b6" strokeWidth="1" />
        <text x="82" y="135" textAnchor="middle" fontSize="8" fill="#4c1d95">
          {t('(dorsal horn — sensory in)', '(Hinterhorn — sensorisch ein)')}
        </text>
      </g>

      {/* ============== AXON (myelinated) ============== */}
      <g className="bio-pw-inspectable" onClick={inspect('axon')}>
        <rect x="142" y={axonY - 12} width="20" height="24" fill="url(#nmj-axon-grad)" stroke="#9a4031" strokeWidth="1.2" />
        <text x="152" y={axonY - 22} textAnchor="end" fontSize="6" fill="#7a1d12" fontStyle="italic">
          {t('axon hillock', 'Axonhügel')}
        </text>
      </g>

      {/* Myelin segments */}
      <g className="bio-pw-inspectable" onClick={inspect('myelin')}>
        <rect x="162" y={axonY - 16} width="80" height="32" rx="14" fill="url(#nmj-myelin-grad)" stroke="#854d0e" strokeWidth="1.2" />
        <line x1="180" y1={axonY - 14} x2="180" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />
        <line x1="200" y1={axonY - 14} x2="200" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />
        <line x1="220" y1={axonY - 14} x2="220" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />
      </g>

      {/* Node of Ranvier 1 (with Nav1.6) */}
      <g className="bio-pw-inspectable" onClick={inspect('node-of-ranvier')}>
        <rect x="242" y={axonY - 8} width="14" height="16" fill="#fff7ed" stroke="#9a4031" strokeWidth="1.4" />
        <text x="249" y={axonY - 14} textAnchor="middle" fontSize="6.5" fill="#7a1d12" fontStyle="italic">
          {t('Node', 'Ranvier-Knoten')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('nav-1-6')}>
        <rect x="240" y={axonY - 26} width="18" height="14" rx="2" fill="#fde68a" stroke="#92400e" strokeWidth="1" />
        <text x="249" y={axonY - 16} textAnchor="middle" fontSize="6.5" fill="#7c2d12" fontWeight="bold">Nav1.6</text>
      </g>
      {naIon(248, axonY + 24, 'na-node-1', true)}

      <text x="160" y={axonY - 70} fontSize="6.5" fill="#854d0e" fontWeight="bold">
        {t('myelin (Schwann)', 'Myelin (Schwann)')}
      </text>

      {/* Myelin 2 */}
      <rect x="256" y={axonY - 16} width="80" height="32" rx="14" fill="url(#nmj-myelin-grad)" stroke="#854d0e" strokeWidth="1.2" />
      <line x1="276" y1={axonY - 14} x2="276" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />
      <line x1="296" y1={axonY - 14} x2="296" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />
      <line x1="316" y1={axonY - 14} x2="316" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />

      {/* Node 2 */}
      <rect x="336" y={axonY - 8} width="14" height="16" fill="#fff7ed" stroke="#9a4031" strokeWidth="1.4" />
      <g className="bio-pw-inspectable" onClick={inspect('kv-delayed-rectifier')}>
        <rect x="334" y={axonY + 10} width="18" height="12" rx="2" fill="#dbeafe" stroke="#1e40af" strokeWidth="1" />
        <text x="343" y={axonY + 19} textAnchor="middle" fontSize="6" fill="#1e3a8a" fontWeight="bold">Kv</text>
      </g>

      {/* Myelin 3 */}
      <rect x="350" y={axonY - 16} width="80" height="32" rx="14" fill="url(#nmj-myelin-grad)" stroke="#854d0e" strokeWidth="1.2" />
      <line x1="370" y1={axonY - 14} x2="370" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />
      <line x1="390" y1={axonY - 14} x2="390" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />
      <line x1="410" y1={axonY - 14} x2="410" y2={axonY + 14} stroke="#a16207" strokeWidth="0.5" opacity="0.7" />

      {/* Saltatory conduction arrow */}
      <g pointerEvents="none">
        <path d={`M 158 ${axonY - 30} Q 250 ${axonY - 50} 348 ${axonY - 30}`}
          fill="none" stroke="#1d4ed8" strokeWidth="1.4" strokeDasharray="4,3" markerEnd="url(#nmj-arrow)" />
        <text x="252" y={axonY - 56} textAnchor="middle" fontSize="8" fill="#1e40af" fontStyle="italic">
          {t('saltatory conduction (~70 m/s)', 'saltatorische Erregungsleitung (~70 m/s)')}
        </text>
      </g>

      {/* Pre-terminal node (last) */}
      <g className="bio-pw-inspectable" onClick={inspect('node-of-ranvier')}>
        <rect x="430" y={axonY - 8} width="14" height="16" fill="#fff7ed" stroke="#9a4031" strokeWidth="1.4" />
      </g>
      <text x="437" y={axonY - 16} textAnchor="middle" fontSize="6.5" fill="#7a1d12" fontStyle="italic">
        {t('pre-terminal node', 'Endknoten')}
      </text>

      {/* Pre-terminal expanding axon → bouton arborisation */}
      <path
        d={`M 444 ${axonY - 16}
            L 480 ${axonY - 30}
            L 540 ${axonY - 20}
            L 600 ${axonY - 8}
            L 600 ${axonY + 8}
            L 540 ${axonY + 20}
            L 480 ${axonY + 30}
            L 444 ${axonY + 16}
            Z`}
        fill="url(#nmj-axon-grad)" stroke="#9a4031" strokeWidth="1.2"
      />
      <text x="606" y={axonY + 8} textAnchor="start" fontSize="6.5" fill="#7a1d12" fontStyle="italic">
        {t('terminal arborization', 'terminale Verzweigung')}
      </text>

      {/* ============== TERMINAL SCHWANN CELL CAPS ============== */}
      <g pointerEvents="none">
        <ellipse cx="380" cy="220" rx="220" ry="38" fill="#fef3c7" stroke="#854d0e" strokeWidth="1.1" opacity="0.85" />
        <text x="380" y="216" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#7c2d12">
          {t('Terminal Schwann cell (teloglia)', 'Terminale Schwann-Zelle (Teloglia)')}
        </text>
        <text x="380" y="228" textAnchor="middle" fontSize="7" fill="#854d0e" fontStyle="italic">
          {t('caps the bouton, modulates ACh, can sprout in injury',
            'umhüllt das Endknöpfchen, moduliert ACh, sproßt bei Verletzung')}
        </text>
      </g>

      {/* ============== PRESYNAPTIC BOUTON (large NMJ) ============== */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path
          d={`M ${boutonLeft} ${boutonTop + 60}
              Q ${boutonLeft} ${boutonTop} ${boutonLeft + 80} ${boutonTop}
              L ${boutonRight - 80} ${boutonTop}
              Q ${boutonRight} ${boutonTop} ${boutonRight} ${boutonTop + 60}
              L ${boutonRight} ${boutonBot - 20}
              Q ${boutonRight} ${boutonBot} ${boutonRight - 40} ${boutonBot}
              L ${boutonLeft + 40} ${boutonBot}
              Q ${boutonLeft} ${boutonBot} ${boutonLeft} ${boutonBot - 20}
              Z`}
          fill="url(#nmj-bouton-grad)" stroke="#9a4031" strokeWidth="2.5"
        />
        <text x={boutonLeft + 12} y={boutonTop + 22} fontSize="11" fontWeight="bold" fill="#7a1d12">
          {t('PRE-SYNAPTIC BOUTON (motor terminal)', 'PRÄSYNAPTISCHES ENDKNÖPFCHEN (Motorisch)')}
        </text>
        <text x={boutonLeft + 12} y={boutonTop + 36} fontSize="8" fill="#7c2d12" fontStyle="italic">
          {t('large area · multiple active zones · ~50 quanta per AP',
            'große Fläche · mehrere aktive Zonen · ~50 Quanten pro AP')}
        </text>
      </g>

      {/* ChAT — choline acetyltransferase (synthesis) */}
      <g className="bio-pw-inspectable" onClick={inspect('chat')}>
        <rect x={boutonLeft + 12} y={boutonTop + 50} width="68" height="22" rx="3" fill="#fef9c3" stroke="#a16207" strokeWidth="1.2" />
        <text x={boutonLeft + 46} y={boutonTop + 65} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#713f12">ChAT</text>
      </g>
      <text x={boutonLeft + 46} y={boutonTop + 84} textAnchor="middle" fontSize="6.5" fill="#713f12" fontStyle="italic">
        {t('Acetyl-CoA + Choline → ACh + CoA',
          'Acetyl-CoA + Cholin → ACh + CoA')}
      </text>
      <text x={boutonLeft + 46} y={boutonTop + 94} textAnchor="middle" fontSize="6.5" fill="#713f12">
        {t('cytosolic, rate-limiting', 'zytosolisch, geschwindigkeitsbestimmend')}
      </text>

      {/* Mini synthesis arrow into a "free ACh pool" puddle */}
      <path d={`M ${boutonLeft + 86} ${boutonTop + 64} L ${boutonLeft + 130} ${boutonTop + 64}`}
        stroke="#7c2d12" strokeWidth="1.2" markerEnd="url(#nmj-arrow-red)" />
      <g pointerEvents="none">
        {achGlyph(boutonLeft + 142, boutonTop + 60, 0.9)}
        {achGlyph(boutonLeft + 156, boutonTop + 70, 0.9)}
        {achGlyph(boutonLeft + 170, boutonTop + 60, 0.9)}
        {achGlyph(boutonLeft + 184, boutonTop + 70, 0.9)}
      </g>
      <text x={boutonLeft + 162} y={boutonTop + 88} textAnchor="middle" fontSize="7" fill="#7a1d12" fontStyle="italic">
        {t('free cytosolic ACh', 'freies zytosolisches ACh')}
      </text>

      {/* vAChT vesicle loader (top of reserve area) */}
      <g className="bio-pw-inspectable" onClick={inspect('vacht')}>
        <rect x={boutonLeft + 220} y={boutonTop + 54} width="58" height="22" rx="3" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.2" />
        <text x={boutonLeft + 249} y={boutonTop + 69} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1e3a8a">vAChT</text>
      </g>
      <text x={boutonLeft + 249} y={boutonTop + 88} textAnchor="middle" fontSize="6.5" fill="#1e40af" fontStyle="italic">
        {t('H⁺ antiport · packs ~10⁴ ACh/vesicle',
          'H⁺-Antiport · ~10⁴ ACh/Vesikel')}
      </text>
      <path d={`M ${boutonLeft + 280} ${boutonTop + 65} L ${boutonLeft + 320} ${boutonTop + 65}`}
        stroke="#1d4ed8" strokeWidth="1.2" markerEnd="url(#nmj-arrow)" />

      {/* Mitochondrion in bouton (acetyl-CoA source) */}
      <g pointerEvents="none">
        <ellipse cx={boutonLeft + 380} cy={boutonTop + 70} rx="42" ry="22" fill="#fef3c7" stroke="#7c2d12" strokeWidth="1.3" />
        <ellipse cx={boutonLeft + 380} cy={boutonTop + 70} rx="36" ry="16" fill="none" stroke="#7c2d12" strokeWidth="0.5" strokeDasharray="3,2" />
        <path d={`M ${boutonLeft + 350} ${boutonTop + 70} Q ${boutonLeft + 365} ${boutonTop + 60} ${boutonLeft + 380} ${boutonTop + 70} Q ${boutonLeft + 395} ${boutonTop + 80} ${boutonLeft + 410} ${boutonTop + 70}`} fill="none" stroke="#7c2d12" strokeWidth="0.5" />
        <text x={boutonLeft + 380} y={boutonTop + 50} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#7c2d12">
          {t('Mitochondrion', 'Mitochondrium')}
        </text>
        <text x={boutonLeft + 380} y={boutonTop + 100} textAnchor="middle" fontSize="6.5" fill="#7c2d12" fontStyle="italic">
          {t('Acetyl-CoA source', 'Acetyl-CoA-Quelle')}
        </text>
      </g>

      {/* ============== RESERVE / RECYCLING POOLS ============== */}
      <g pointerEvents="none">
        <text x={(boutonLeft + boutonRight) / 2 - 80} y={boutonTop + 110} fontSize="7.5" fill="#7a1d12" fontStyle="italic">
          {t('reserve pool (~22 shown · ~300k/terminal)',
            'Reservepool (~22 gezeigt · ~300k/Endigung)')}
        </text>
        {reserveVesicles.map((v, i) => (
          <g key={`rv-${i}`} className="bio-pw-vesicle-reserve">
            <circle cx={v.cx} cy={v.cy} r={v.r} fill="url(#nmj-vesicle-grad)" stroke="#6b4f08" strokeWidth="0.8" opacity="0.85" />
            <circle cx={v.cx - 2} cy={v.cy - 1} r="1" fill="#fff" opacity="0.7" />
            <circle cx={v.cx + 2} cy={v.cy + 1} r="1" fill="#fff" opacity="0.7" />
          </g>
        ))}
      </g>

      {/* ============== ACTIVE ZONE BAR + DOCKED VESICLES ============== */}
      <g>
        <text x={boutonLeft + 110} y={boutonBot - 60} fontSize="8" fontWeight="bold" fill="#7a1d12">
          {t('Active zones — RRP (~14 docked)', 'Aktive Zonen — RRP (~14 angedockt)')}
        </text>
        <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
          <line x1={boutonLeft + 30} y1={boutonBot - 8} x2={boutonRight - 30} y2={boutonBot - 8}
            stroke="#7c2d12" strokeWidth="2" />
          {/* Active zone "dense projections" */}
          {activeZones.map((z, i) => (
            <rect key={`az-${i}`} x={z.cx - 6} y={boutonBot - 14} width="12" height="6" fill="#7c2d12" opacity="0.7" />
          ))}
        </g>

        {dockedVesicles.map((v, i) => (
          <g key={`dv-${i}`} className={`bio-pw-inspectable bio-pw-vesicle ${v.cls ?? ''}`} onClick={inspect('synaptic-vesicle')}>
            <circle cx={v.cx} cy={v.cy} r={v.r} fill="url(#nmj-vesicle-grad)" stroke="#6b4f08" strokeWidth="1" />
            <circle cx={v.cx - 3} cy={v.cy - 2} r="1.4" fill="#fff" opacity="0.75" />
            <circle cx={v.cx + 3} cy={v.cy + 1} r="1.4" fill="#fff" opacity="0.75" />
            <rect x={v.cx + v.r - 4} y={v.cy - 2} width="6" height="4" rx="1" fill="#1d4ed8" opacity="0.7" />
          </g>
        ))}

        {/* SNARE complex marker on one fusion vesicle (with BoNT block target) */}
        <g className="bio-pw-inspectable" onClick={inspect('snare-complex')}>
          <g className="bio-pw-anim-vesicle-fuse">
            <circle cx="500" cy="528" r="13" fill="url(#nmj-vesicle-grad)" stroke="#6b4f08" strokeWidth="1.2" opacity="0.9" />
            <path d="M 488 536 Q 500 544 512 536" fill="none" stroke="#6b4f08" strokeWidth="1.1" />
            {/* SNARE strands */}
            <line x1="494" y1="540" x2="498" y2="544" stroke="#dc2626" strokeWidth="1" />
            <line x1="500" y1="540" x2="500" y2="544" stroke="#16a34a" strokeWidth="1" />
            <line x1="506" y1="540" x2="502" y2="544" stroke="#1d4ed8" strokeWidth="1" />
          </g>
        </g>
        <text x="500" y="486" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#7a1d12">
          {t('SNARE fusion', 'SNARE-Fusion')}
        </text>
        <text x="500" y="496" textAnchor="middle" fontSize="6.5" fill="#7a1d12" fontStyle="italic">
          {t('VAMP2 · Syntaxin · SNAP-25 + Synaptotagmin (Ca²⁺ sensor)',
            'VAMP2 · Syntaxin · SNAP-25 + Synaptotagmin (Ca²⁺-Sensor)')}
        </text>

        {/* BoNT/A scissor marker on SNAP-25 */}
        <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('botulinum-toxin-a')}>
          <rect x="540" y="500" width="86" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1" />
          <text x="583" y="513" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#7f1d1d">BoNT/A ✂ SNAP-25</text>
        </g>
        <line x1="540" y1="514" x2="514" y2="540" stroke="#b91c1c" strokeWidth="1" markerEnd="url(#nmj-inhib)" />
      </g>

      {/* ============== Cav 2.1 (P/Q) channels at active zones ============== */}
      {activeZones.map((z, i) => (
        <g key={`cav-${i}`} className="bio-pw-inspectable" onClick={inspect('cav-p-q')}>
          <rect x={z.cx - 7} y={boutonBot - 4} width="14" height="14" rx="2" fill="#fef3c7" stroke="#7c2d12" strokeWidth="1" />
          <text x={z.cx} y={boutonBot + 6} textAnchor="middle" fontSize="6" fill="#7c2d12" fontWeight="bold">Cav2.1</text>
        </g>
      ))}
      {/* Ca2+ entering at active zones */}
      {activeZones.map((z, i) => (
        <g key={`ca-${i}`}>
          {caIon(z.cx - 8, boutonBot + 22, `ca-${i}-1`, true)}
          {caIon(z.cx + 8, boutonBot + 26, `ca-${i}-2`, true)}
        </g>
      ))}
      <text x={boutonLeft + 380} y={boutonBot - 60} fontSize="6.5" fill="#7c2d12" fontStyle="italic">
        {t('Ca²⁺ → Synaptotagmin → fusion (~0.2 ms)',
          'Ca²⁺ → Synaptotagmin → Fusion (~0,2 ms)')}
      </text>

      {/* ChT (high-affinity choline transporter) on presyn membrane */}
      <g className="bio-pw-inspectable" onClick={inspect('cht')}>
        <rect x="660" y={boutonBot - 6} width="22" height="14" rx="2" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1" />
        <text x="671" y={boutonBot + 4} textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#1e3a8a">ChT</text>
      </g>
      <text x="690" y={boutonBot + 4} fontSize="5.5" fontStyle="italic" fill="#1e40af">
        {t('choline reuptake (Na⁺-cotransport)',
          'Cholin-Wiederaufnahme (Na⁺-Kotransport)')}
      </text>

      {/* ============== SYNAPTIC CLEFT ============== */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x={boutonLeft - 10} y={cleftTop} width={boutonRight - boutonLeft + 20} height={cleftBot - cleftTop}
          fill="#fffbe8" opacity="0.7" />
        {/* Basal lamina layer */}
        <rect x={boutonLeft - 10} y={cleftTop + 18} width={boutonRight - boutonLeft + 20} height="14"
          fill="url(#nmj-basal-lamina)" stroke="#737373" strokeWidth="0.5" />
      </g>
      <text x={boutonLeft - 6} y={cleftTop + 10} fontSize="7.5" fill="#92400e" fontWeight="bold">
        {t('SYNAPTIC CLEFT (~50 nm — wider than CNS)',
          'SYN. SPALT (~50 nm — breiter als ZNS)')}
      </text>
      <text x={boutonLeft + 380} y={cleftTop + 10} fontSize="6" fill="#737373" fontStyle="italic">
        {t('Basal lamina: laminin · agrin · ColQ · perlecan',
          'Basallamina: Laminin · Agrin · ColQ · Perlecan')}
      </text>

      {/* AChE molecules anchored on ColQ in basal lamina */}
      {[260, 360, 460, 560, 640].map((cx, i) => (
        <g key={`ache-${i}`} className="bio-pw-inspectable" onClick={inspect('ache')}>
          <circle cx={cx} cy={cleftTop + 26} r="6" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1.1" />
          <text x={cx} y={cleftTop + 28} textAnchor="middle" fontSize="6" fontWeight="bold" fill="#7f1d1d">AChE</text>
          {/* ColQ tail */}
          <line x1={cx} y1={cleftTop + 32} x2={cx} y2={cleftTop + 36} stroke="#7c2d12" strokeWidth="1" />
          <line x1={cx - 2} y1={cleftTop + 36} x2={cx + 2} y2={cleftTop + 36} stroke="#7c2d12" strokeWidth="1" />
        </g>
      ))}
      <text x="700" y={cleftTop + 56} fontSize="6" fill="#7f1d1d" fontStyle="italic">
        <tspan x="700" dy="0">{t('ColQ anchors AChE', 'ColQ verankert AChE')}</tspan>
        <tspan x="700" dy="8">{t('kcat ~10⁴/s (diffusion-limited)', 'kcat ~10⁴/s (diffusionsbegrenzt)')}</tspan>
      </text>

      {/* ACh diffusing across cleft */}
      {cleftACh.map((m, i) => achGlyph(m.cx, m.cy, 1, `ach-${i}`))}

      {/* Choline being recycled — arrow back to ChT */}
      {chGlyph(672, cleftTop + 8, 'ch-1')}
      {chGlyph(660, cleftTop + 16, 'ch-2')}
      <path d={`M 672 ${cleftTop + 8} Q 678 ${cleftTop + 0} 671 ${boutonBot - 6}`}
        fill="none" stroke="#1d4ed8" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#nmj-arrow)" />

      {/* Organophosphate / sarin block on AChE */}
      <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('organophosphate-sarin')}>
        <rect x="870" y={cleftTop + 18} width="130" height="14" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1" />
        <text x="935" y={cleftTop + 28} textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#7f1d1d">
          {t('Organophosphate ⊣ AChE',
            'Organophosphat ⊣ AChE')}
        </text>
      </g>

      {/* ============== POST-SYNAPTIC: SARCOLEMMA WITH JUNCTIONAL FOLDS ============== */}
      <text x={boutonLeft - 8} y={sarcoTop + 12} fontSize="11" fontWeight="bold" fill="#9b1c1c">
        {t('MOTOR END-PLATE (sarcolemma)', 'MOTORISCHE ENDPLATTE (Sarkolemm)')}
      </text>
      <text x={boutonLeft - 8} y={sarcoTop + 26} fontSize="7.5" fill="#9b1c1c" fontStyle="italic">
        {t('junctional folds increase membrane area ~10×',
          'junktionale Falten vergrößern die Membranfläche ~10×')}
      </text>

      {/* Sarcolemma membrane base line */}
      <rect x={boutonLeft - 30} y={sarcoTop + 32} width={boutonRight - boutonLeft + 60} height="6"
        fill="#fbb6c0" stroke="#9b1c1c" strokeWidth="1.4" />

      {/* Junctional folds - drawn as deep invaginations */}
      {folds.map((f, i) => {
        const xL = f.cx - f.w / 2;
        const xR = f.cx + f.w / 2;
        const top = sarcoTop + 38;
        const bot = sarcoTop + 90;
        return (
          <g key={`fold-${i}`}>
            {/* Left wall */}
            <path d={`M ${xL} ${top} L ${xL + 8} ${bot} L ${xL + 16} ${bot} L ${xL + 16} ${top} Z`}
              fill="url(#nmj-muscle-grad)" stroke="#9b1c1c" strokeWidth="1.1" />
            {/* Right wall */}
            <path d={`M ${xR} ${top} L ${xR - 8} ${bot} L ${xR - 16} ${bot} L ${xR - 16} ${top} Z`}
              fill="url(#nmj-muscle-grad)" stroke="#9b1c1c" strokeWidth="1.1" />
            {/* Bottom cap (trough) */}
            <path d={`M ${xL + 8} ${bot} L ${xR - 8} ${bot} L ${xR - 8} ${bot + 8} L ${xL + 8} ${bot + 8} Z`}
              fill="url(#nmj-muscle-grad)" stroke="#9b1c1c" strokeWidth="1" />
          </g>
        );
      })}

      {/* nAChR pentamers at fold CRESTS (only on top) */}
      {folds.map((f, i) => {
        // Two nAChRs per fold crest area (left side and right side)
        const positions = [f.cx - f.w / 2 + 4, f.cx - f.w / 2 + 22, f.cx + f.w / 2 - 22, f.cx + f.w / 2 - 4];
        return (
          <g key={`nachr-${i}`}>
            {positions.map((cx, j) => {
              const cy = sarcoTop + 32;
              const opening = (i + j) % 3 === 0;
              return (
                <g key={`nachr-${i}-${j}`} className={`bio-pw-inspectable ${opening ? 'bio-pw-anim-receptor-open' : ''}`}
                   onClick={inspect('nachr-muscle')}>
                  {/* Pentameric nAChR — 5 subunits (α α β ε δ adult) */}
                  <circle cx={cx - 3} cy={cy - 4} r="2.4" fill="#86efac" stroke="#166534" strokeWidth="0.7" />
                  <circle cx={cx + 3} cy={cy - 4} r="2.4" fill="#86efac" stroke="#166534" strokeWidth="0.7" />
                  <circle cx={cx - 4} cy={cy} r="2.4" fill="#bbf7d0" stroke="#166534" strokeWidth="0.7" />
                  <circle cx={cx + 4} cy={cy} r="2.4" fill="#bbf7d0" stroke="#166534" strokeWidth="0.7" />
                  <circle cx={cx} cy={cy + 3} r="2.4" fill="#bbf7d0" stroke="#166534" strokeWidth="0.7" />
                  {/* α subunit ACh-binding marker */}
                  <circle cx={cx - 3} cy={cy - 4} r="0.8" fill="#7c2d12" />
                  <circle cx={cx + 3} cy={cy - 4} r="0.8" fill="#7c2d12" />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Annotation: pentameric nAChR */}
      <g pointerEvents="none">
        <line x1="220" y1={sarcoTop + 24} x2="160" y2={sarcoTop + 4} stroke="#166534" strokeWidth="0.7" />
        <text x="20" y={sarcoTop + 0} fontSize="7" fontWeight="bold" fill="#166534">
          {t('nAChR (α₂βεδ) — 2 ACh sites',
            'nAChR (α₂βεδ) — 2 ACh-Stellen')}
        </text>
        <text x="20" y={sarcoTop + 10} fontSize="6" fill="#166534" fontStyle="italic">
          {t('non-selective cation channel',
            'unselektiver Kationenkanal')}
        </text>
        <text x="20" y={sarcoTop + 19} fontSize="6" fill="#166534" fontStyle="italic">
          {t('opens on 2× ACh · ~28 shown',
            'öffnet bei 2× ACh · ~28 gezeigt')}
        </text>
      </g>

      {/* Nav1.4 at fold troughs (depths) */}
      {folds.map((f, i) => (
        <g key={`nav-${i}`} className="bio-pw-inspectable" onClick={inspect('nav-1-6')}>
          <rect x={f.cx - 8} y={sarcoTop + 92} width="16" height="6" rx="1" fill="#fde68a" stroke="#92400e" strokeWidth="0.9" />
          <text x={f.cx} y={sarcoTop + 105} textAnchor="middle" fontSize="6" fontWeight="bold" fill="#7c2d12">Nav1.4</text>
        </g>
      ))}
      <text x="700" y={sarcoTop + 105} fontSize="7" fill="#7c2d12" fontStyle="italic">
        {t('Nav1.4 at fold depths → propagates muscle AP along sarcolemma',
          'Nav1.4 in Faltentälern → leitet Muskel-AP entlang Sarkolemm')}
      </text>

      {/* Na+ inflow into folds from cleft */}
      {folds.slice(0, 6).map((f, i) => (
        <g key={`naflow-${i}`}>
          {naIon(f.cx - 14, sarcoTop + 22, `na-fl-${i}-1`, true)}
          {naIon(f.cx + 14, sarcoTop + 18, `na-fl-${i}-2`, true)}
        </g>
      ))}

      {/* EPP arrow upward (depolarization) */}
      <g pointerEvents="none">
        <path d={`M 700 ${sarcoTop + 50} L 740 ${sarcoTop + 38}`}
          fill="none" stroke="#dc2626" strokeWidth="1.3" markerEnd="url(#nmj-arrow-red)" />
        <text x="700" y={sarcoTop + 60} fontSize="7.5" fontWeight="bold" fill="#9b1c1c">
          {t('EPP ~30 mV', 'EPP ~30 mV')}
        </text>
      </g>

      {/* ============== T-TUBULE + DHPR + RyR1 + SR ============== */}
      <g>
        {/* T-tubule descends into the muscle fiber */}
        <rect x="780" y={sarcoTop + 30} width="22" height="200" fill="#f8fafc" stroke="#9b1c1c" strokeWidth="1.4" />
        <text x="791" y={sarcoTop + 24} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#9b1c1c">
          {t('T-tubule', 'T-Tubulus')}
        </text>
        <text x="791" y={sarcoTop + 248} textAnchor="middle" fontSize="6.5" fill="#9b1c1c" fontStyle="italic">
          {t('continuous with sarcolemma', 'kontinuierlich mit Sarkolemm')}
        </text>

        {/* DHPR (Cav1.1) on T-tubule wall */}
        <g className="bio-pw-inspectable" onClick={inspect('cav-n')}>
          <rect x="772" y={sarcoTop + 90} width="12" height="20" rx="2" fill="#fef3c7" stroke="#7c2d12" strokeWidth="1" />
          <rect x="800" y={sarcoTop + 90} width="12" height="20" rx="2" fill="#fef3c7" stroke="#7c2d12" strokeWidth="1" />
          <text x="778" y={sarcoTop + 56} textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#7c2d12">DHPR</text>
          <text x="806" y={sarcoTop + 64} textAnchor="middle" fontSize="6" fill="#7c2d12">Cav1.1</text>
        </g>

        {/* SR cisternae — on each side of T-tubule (triad) */}
        <rect x="730" y={sarcoTop + 80} width="34" height="44" rx="4" fill="url(#nmj-sr-grad)" stroke="#166534" strokeWidth="1.2" />
        <rect x="816" y={sarcoTop + 80} width="34" height="44" rx="4" fill="url(#nmj-sr-grad)" stroke="#166534" strokeWidth="1.2" />
        <text x="747" y={sarcoTop + 75} fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#166534">
          {t('SR (terminal cisterna)', 'SR (terminale Zisterne)')}
        </text>
        <text x="833" y={sarcoTop + 75} fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#166534">SR</text>

        {/* RyR1 — coupled to DHPR (foot proteins) */}
        <g pointerEvents="none">
          <rect x="760" y={sarcoTop + 92} width="10" height="16" rx="2" fill="#dcfce7" stroke="#166534" strokeWidth="1.1" />
          <rect x="816" y={sarcoTop + 92} width="10" height="16" rx="2" fill="#dcfce7" stroke="#166534" strokeWidth="1.1" />
          <text x="765" y={sarcoTop + 105} fontSize="5.5" fontWeight="bold" fill="#166534">RyR1</text>
          <text x="821" y={sarcoTop + 105} fontSize="5.5" fontWeight="bold" fill="#166534">RyR1</text>
        </g>

        {/* DHPR–RyR1 mechanical coupling line */}
        <line x1="772" y1={sarcoTop + 100} x2="770" y2={sarcoTop + 100} stroke="#7c2d12" strokeWidth="2" />
        <line x1="812" y1={sarcoTop + 100} x2="816" y2={sarcoTop + 100} stroke="#7c2d12" strokeWidth="2" />

        {/* Ca²⁺ flooding out of SR */}
        {[745, 755, 760].map((cx, i) => caIon(cx, sarcoTop + 140 + i * 6, `ca-sr-l-${i}`, true))}
        {[825, 835, 840].map((cx, i) => caIon(cx, sarcoTop + 140 + i * 6, `ca-sr-r-${i}`, true))}

        <text x="747" y={sarcoTop + 168} textAnchor="middle" fontSize="7" fill="#166534" fontWeight="bold">
          {t('Ca²⁺ release', 'Ca²⁺-Freisetzung')}
        </text>

        {/* Annotation arrow */}
        <path d={`M 791 ${sarcoTop + 110} L 791 ${sarcoTop + 86}`} fill="none" stroke="#7c2d12" strokeWidth="0.8" />
        <text x="855" y={sarcoTop + 100} fontSize="6.5" fill="#7c2d12" fontStyle="italic">
          {t('mechanical coupling (skeletal-type)',
            'mechanische Kopplung (Skelett-Typ)')}
        </text>
      </g>

      {/* ============== SARCOMERE — actin/myosin sliding filament ============== */}
      <g>
        <rect x="700" y={sarcoBot - 30} width="280" height="22" fill="url(#nmj-sarcomere)" stroke="#9b1c1c" strokeWidth="1.2" />
        <text x="840" y={sarcoBot - 36} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#9b1c1c">
          {t('Sarcomere — actin (blue) · myosin (red) sliding',
            'Sarkomer — Aktin (blau) · Myosin (rot) Gleiten')}
        </text>
        <text x="840" y={sarcoBot - 4} textAnchor="middle" fontSize="6.5" fill="#9b1c1c" fontStyle="italic">
          {t('Ca²⁺ → Troponin C → tropomyosin shift → cross-bridge → contraction',
            'Ca²⁺ → Troponin C → Tropomyosin-Verschiebung → Querbrücke → Kontraktion')}
        </text>
      </g>

      {/* Cascade arrow chain (left annotation): ACh → nAChR → Na⁺ → EPP → muscle AP → DHPR → RyR1 → Ca²⁺ → contraction */}
      <g pointerEvents="none">
        <rect x="40" y={sarcoBot - 90} width="640" height="22" rx="4" fill="#fffbe8" stroke="#a16207" strokeWidth="1" strokeDasharray="3,2" />
        <text x="48" y={sarcoBot - 76} fontSize="8" fontWeight="bold" fill="#854d0e">
          {t('Cascade:', 'Kaskade:')}
        </text>
        <text x="92" y={sarcoBot - 76} fontSize="7.5" fill="#7c2d12">
          {t('ACh → nAChR opens → Na⁺ influx → EPP → muscle AP → DHPR → RyR1 → SR Ca²⁺ → troponin → contraction',
            'ACh → nAChR öffnet → Na⁺-Einstrom → EPP → Muskel-AP → DHPR → RyR1 → SR-Ca²⁺ → Troponin → Kontraktion')}
        </text>
      </g>

      {/* ACh inspectable shortcut + nAChR shortcut for legend */}
      <g className="bio-pw-inspectable" onClick={inspect('acetylcholine')}>
        <rect x="40" y={sarcoBot - 64} width="138" height="20" rx="3" fill="#fef3c7" stroke="#a16207" strokeWidth="1" />
        {achGlyph(56, sarcoBot - 54, 1)}
        <text x="78" y={sarcoBot - 50} fontSize="8" fontWeight="bold" fill="#7a1d12">Acetylcholine</text>
      </g>

      {/* ============== RIGHT-SIDE INFO PANEL ============== */}
      <g>
        <rect x={panelLeft} y="76" width={panelRight - panelLeft} height="804" rx="6"
          fill="#ffffff" stroke="#a3a3a3" strokeWidth="1.2" />
        <text x={(panelLeft + panelRight) / 2} y="96" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('Reference panel', 'Referenz-Panel')}
        </text>

        {/* CNS vs NMJ comparison */}
        <g>
          <text x={panelLeft + 14} y="120" fontSize="9.5" fontWeight="bold" fill="#3a2e1f">
            {t('1. CNS synapse vs NMJ', '1. ZNS-Synapse vs. NMJ')}
          </text>
          <rect x={panelLeft + 14} y="128" width={panelRight - panelLeft - 28} height="86" rx="4"
            fill="#fffbe8" stroke="#a16207" strokeWidth="0.9" />
          <text x={panelLeft + 22} y="142" fontSize="7.5" fill="#854d0e" fontWeight="bold">
            {t('CNS synapse', 'ZNS-Synapse')}
          </text>
          <text x={panelLeft + 22} y="154" fontSize="7" fill="#7c2d12">
            {t('• cleft 20–40 nm  • 1 vesicle/AP', '• Spalt 20–40 nm  • 1 Vesikel/AP')}
          </text>
          <text x={panelLeft + 22} y="166" fontSize="7" fill="#7c2d12">
            {t('• needs spatial+temporal summation', '• benötigt räumliche+zeitliche Summation')}
          </text>

          <text x={panelLeft + 22} y="184" fontSize="7.5" fill="#854d0e" fontWeight="bold">NMJ</text>
          <text x={panelLeft + 22} y="196" fontSize="7" fill="#7c2d12">
            {t('• cleft ~50 nm  • ~50–100 vesicles/AP', '• Spalt ~50 nm  • ~50–100 Vesikel/AP')}
          </text>
          <text x={panelLeft + 22} y="208" fontSize="7" fill="#7c2d12">
            {t('• 1 NMJ always triggers contraction (safety factor 3–5×)',
              '• 1 NMJ löst stets Kontraktion aus (Sicherheitsfaktor 3–5×)')}
          </text>
        </g>

        {/* Drug callouts */}
        <g>
          <text x={panelLeft + 14} y="234" fontSize="9.5" fontWeight="bold" fill="#3a2e1f">
            {t('2. Drugs / toxins', '2. Pharmaka / Toxine')}
          </text>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('atropine')}>
            <rect x={panelLeft + 14} y="242" width={panelRight - panelLeft - 28} height="20" rx="3"
              fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="256" fontSize="7.5" fontWeight="bold" fill="#7f1d1d">
              {t('Curare (tubocurarine)', 'Curare (Tubocurarin)')}
            </text>
            <text x={panelLeft + 148} y="256" fontSize="6.5" fill="#7f1d1d">
              {t('— competitive nAChR antagonist',
                '— kompetitiver nAChR-Antagonist')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('nicotine')}>
            <rect x={panelLeft + 14} y="266" width={panelRight - panelLeft - 28} height="20" rx="3"
              fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="280" fontSize="7.5" fontWeight="bold" fill="#7f1d1d">
              {t('Succinylcholine', 'Succinylcholin')}
            </text>
            <text x={panelLeft + 116} y="280" fontSize="6.5" fill="#7f1d1d">
              {t('— depolarising agonist (RSI)',
                '— depolar. Agonist (RSI)')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('atropine')}>
            <rect x={panelLeft + 14} y="290" width={panelRight - panelLeft - 28} height="20" rx="3"
              fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="304" fontSize="7.5" fontWeight="bold" fill="#7f1d1d">
              {t('Rocuronium · Vecuronium · Pancuronium', 'Rocuronium · Vecuronium · Pancuronium')}
            </text>
            <text x={panelLeft + 22} y="313" fontSize="6.5" fill="#7f1d1d">
              {t('— non-depolarising nAChR antagonists (modern anaesthesia)',
                '— nicht-depolarisierende nAChR-Antagonisten (Anästhesie)')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('atropine')}>
            <rect x={panelLeft + 14} y="320" width={panelRight - panelLeft - 28} height="20" rx="3"
              fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="334" fontSize="7.5" fontWeight="bold" fill="#7f1d1d">Sugammadex</text>
            <text x={panelLeft + 96} y="334" fontSize="6.5" fill="#7f1d1d">
              {t('— encapsulates rocuronium → reversal',
                '— umhüllt Rocuronium → Antagonisierung')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('botulinum-toxin-a')}>
            <rect x={panelLeft + 14} y="344" width={panelRight - panelLeft - 28} height="20" rx="3"
              fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="358" fontSize="7.5" fontWeight="bold" fill="#7f1d1d">
              {t('Botulinum toxin (BoNT/A)', 'Botulinumtoxin (BoNT/A)')}
            </text>
            <text x={panelLeft + 22} y="367" fontSize="6.5" fill="#7f1d1d">
              {t('— cleaves SNAP-25 → no ACh release → flaccid paralysis',
                '— spaltet SNAP-25 → keine ACh-Freisetzung → schlaffe Lähmung')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('atropine')}>
            <rect x={panelLeft + 14} y="374" width={panelRight - panelLeft - 28} height="20" rx="3"
              fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="388" fontSize="7.5" fontWeight="bold" fill="#7f1d1d">α-Bungarotoxin</text>
            <text x={panelLeft + 110} y="388" fontSize="6.5" fill="#7f1d1d">
              {t('— irreversible nAChR antagonist',
                '— irreversibler nAChR-Antagonist')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('donepezil')}>
            <rect x={panelLeft + 14} y="398" width={panelRight - panelLeft - 28} height="20" rx="3"
              fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="412" fontSize="7.5" fontWeight="bold" fill="#7f1d1d">
              {t('AChE inhibitors', 'AChE-Hemmer')}
            </text>
            <text x={panelLeft + 22} y="421" fontSize="6" fill="#7f1d1d">
              {t('Neostigmine · Pyridostigmine · Edrophonium · Donepezil',
                'Neostigmin · Pyridostigmin · Edrophonium · Donepezil')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('organophosphate-sarin')}>
            <rect x={panelLeft + 14} y="428" width={panelRight - panelLeft - 28} height="22" rx="3"
              fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="442" fontSize="7.5" fontWeight="bold" fill="#7f1d1d">
              {t('Organophosphates (sarin · parathion · VX)',
                'Organophosphate (Sarin · Parathion · VX)')}
            </text>
            <text x={panelLeft + 22} y="450" fontSize="6.5" fill="#7f1d1d">
              {t('irreversible AChE inhibition → ACh accumulates → depolarisation block + autonomic crisis',
                'irreversible AChE-Hemmung → ACh-Akkumulation → Depolarisationsblock + autonome Krise')}
            </text>
          </g>
        </g>

        {/* Disease callouts */}
        <g>
          <text x={panelLeft + 14} y="476" fontSize="9.5" fontWeight="bold" fill="#3a2e1f">
            {t('3. Diseases', '3. Krankheiten')}
          </text>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('myasthenia-gravis')}>
            <rect x={panelLeft + 14} y="484" width={panelRight - panelLeft - 28} height="40" rx="3"
              fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="497" fontSize="8.5" fontWeight="bold" fill="#1e3a8a">
              {t('Myasthenia gravis', 'Myasthenia gravis')}
            </text>
            <text x={panelLeft + 22} y="508" fontSize="7" fill="#1e3a8a">
              {t('autoimmune anti-nAChR Ab → fatigability, ptosis, diplopia',
                'autoimmun anti-nAChR-AK → Ermüdbarkeit, Ptose, Diplopie')}
            </text>
            <text x={panelLeft + 22} y="518" fontSize="7" fill="#1e3a8a">
              {t('Tx: AChE inhibitors, immunosuppression, thymectomy',
                'Therapie: AChE-Hemmer, Immunsuppression, Thymektomie')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('myasthenia-gravis')}>
            <rect x={panelLeft + 14} y="528" width={panelRight - panelLeft - 28} height="40" rx="3"
              fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="541" fontSize="8.5" fontWeight="bold" fill="#1e3a8a">
              {t('Lambert-Eaton (LEMS)', 'Lambert-Eaton-Syndrom (LEMS)')}
            </text>
            <text x={panelLeft + 22} y="552" fontSize="7" fill="#1e3a8a">
              {t('autoimmune anti-Cav2.1 P/Q → reduced ACh release',
                'autoimmun anti-Cav2.1 P/Q → reduzierte ACh-Freisetzung')}
            </text>
            <text x={panelLeft + 22} y="562" fontSize="7" fill="#1e3a8a">
              {t('paraneoplastic (small-cell lung cancer); proximal weakness',
                'paraneoplastisch (kleinzelliges Bronchial-Ca); proximale Schwäche')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('botulinum-toxin-a')}>
            <rect x={panelLeft + 14} y="572" width={panelRight - panelLeft - 28} height="30" rx="3"
              fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="585" fontSize="8.5" fontWeight="bold" fill="#1e3a8a">
              {t('Botulism', 'Botulismus')}
            </text>
            <text x={panelLeft + 22} y="596" fontSize="7" fill="#1e3a8a">
              {t('BoNT cleaves SNARE → flaccid descending paralysis',
                'BoNT spaltet SNARE → schlaffe absteigende Lähmung')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('myasthenia-gravis')}>
            <rect x={panelLeft + 14} y="606" width={panelRight - panelLeft - 28} height="30" rx="3"
              fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="619" fontSize="8.5" fontWeight="bold" fill="#1e3a8a">
              {t('Tetanus', 'Tetanus')}
            </text>
            <text x={panelLeft + 22} y="630" fontSize="7" fill="#1e3a8a">
              {t('TeNT cleaves SNARE on inhibitory neurons → spastic paralysis',
                'TeNT spaltet SNARE an inhibitorischen Neuronen → spastische Lähmung')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('myasthenia-gravis')}>
            <rect x={panelLeft + 14} y="640" width={panelRight - panelLeft - 28} height="22" rx="3"
              fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="653" fontSize="8" fontWeight="bold" fill="#1e3a8a">
              {t('Congenital myasthenic syndromes', 'Kongenitale myasthene Syndrome')}
            </text>
            <text x={panelLeft + 22} y="660" fontSize="6.5" fill="#1e3a8a">
              {t('genetic (CHRNE, RAPSN, DOK7, COLQ)', 'genetisch (CHRNE, RAPSN, DOK7, COLQ)')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('als')}>
            <rect x={panelLeft + 14} y="666" width={panelRight - panelLeft - 28} height="32" rx="3"
              fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="679" fontSize="8.5" fontWeight="bold" fill="#1e3a8a">
              {t('ALS (motor neuron disease)', 'ALS (Motoneuronerkrankung)')}
            </text>
            <text x={panelLeft + 22} y="690" fontSize="7" fill="#1e3a8a">
              {t('progressive UMN+LMN degeneration; riluzole, edaravone',
                'progressive UMN+LMN-Degeneration; Riluzol, Edaravone')}
            </text>
          </g>
        </g>

        {/* EPP vs mEPP inset */}
        <g>
          <text x={panelLeft + 14} y="716" fontSize="9.5" fontWeight="bold" fill="#3a2e1f">
            {t('4. EPP vs mEPP (quantal release)', '4. EPP vs. mEPP (quantale Freisetzung)')}
          </text>
          <rect x={panelLeft + 14} y="724" width={panelRight - panelLeft - 28} height="92" rx="4"
            fill="#f8fafc" stroke="#475569" strokeWidth="0.9" />

          {/* mEPP trace */}
          <g pointerEvents="none">
            <line x1={panelLeft + 26} y1="800" x2={panelLeft + 138} y2="800" stroke="#475569" strokeWidth="0.7" />
            <path d={`M ${panelLeft + 26} 800 L ${panelLeft + 50} 800 L ${panelLeft + 56} 794 L ${panelLeft + 70} 800 L ${panelLeft + 138} 800`}
              fill="none" stroke="#1e40af" strokeWidth="1.2" />
            <text x={panelLeft + 82} y="815" textAnchor="middle" fontSize="6.5" fill="#1e40af">
              {t('mEPP ~0.5 mV (1 vesicle)', 'mEPP ~0,5 mV (1 Vesikel)')}
            </text>
          </g>
          {/* EPP trace */}
          <g pointerEvents="none">
            <line x1={panelLeft + 162} y1="800" x2={panelLeft + 332} y2="800" stroke="#475569" strokeWidth="0.7" />
            <path d={`M ${panelLeft + 162} 800 L ${panelLeft + 188} 800 L ${panelLeft + 192} 760 L ${panelLeft + 198} 758 L ${panelLeft + 210} 770 L ${panelLeft + 230} 794 L ${panelLeft + 332} 800`}
              fill="none" stroke="#dc2626" strokeWidth="1.4" />
            <text x={panelLeft + 240} y="815" textAnchor="middle" fontSize="6.5" fill="#9b1c1c">
              {t('EPP ~30 mV · supra-threshold',
                'EPP ~30 mV · überschwellig')}
            </text>
          </g>
          <text x={panelLeft + (panelRight - panelLeft) / 2} y="744" textAnchor="middle" fontSize="6.5" fill="#475569" fontStyle="italic">
            {t('quantum content ~50–100 (Katz & Miledi)',
              'Quantengehalt ~50–100 (Katz & Miledi)')}
          </text>
        </g>

        {/* Quantitative summary */}
        <g>
          <text x={panelLeft + 14} y="838" fontSize="9.5" fontWeight="bold" fill="#3a2e1f">
            {t('5. Quantitative', '5. Quantitativ')}
          </text>
          <text x={panelLeft + 14} y="852" fontSize="7" fill="#3a2e1f">
            {t('• ~10⁴ ACh per vesicle (quantum size)',
              '• ~10⁴ ACh pro Vesikel (Quantengröße)')}
          </text>
          <text x={panelLeft + 14} y="862" fontSize="7" fill="#3a2e1f">
            {t('• cleft ACh lifetime ~1 ms · AChE kcat ~10⁴/s',
              '• ACh-Lebensdauer im Spalt ~1 ms · AChE kcat ~10⁴/s')}
          </text>
          <text x={panelLeft + 14} y="872" fontSize="7" fill="#3a2e1f">
            {t('• safety factor ~3–5× · 1 NMJ → guaranteed twitch',
              '• Sicherheitsfaktor ~3–5× · 1 NMJ → Zuckung garantiert')}
          </text>
        </g>
      </g>

      {/* ============== M1 / M2 mini reference (autonomic ACh) ============== */}
      <g>
        <rect x="40" y={sarcoBot - 36} width="180" height="28" rx="4" fill="#fffbe8" stroke="#a16207" strokeWidth="0.9" />
        <text x="48" y={sarcoBot - 22} fontSize="7" fontWeight="bold" fill="#854d0e">
          {t('Autonomic cholinergic (reference)', 'Autonom-cholinerg (Referenz)')}
        </text>
        <g className="bio-pw-inspectable" onClick={inspect('m1')}>
          <rect x="48" y={sarcoBot - 18} width="32" height="10" rx="2" fill="#fef3c7" stroke="#854d0e" strokeWidth="0.7" />
          <text x="64" y={sarcoBot - 11} textAnchor="middle" fontSize="6.5" fill="#7c2d12" fontWeight="bold">M1</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('m2')}>
          <rect x="84" y={sarcoBot - 18} width="32" height="10" rx="2" fill="#fef3c7" stroke="#854d0e" strokeWidth="0.7" />
          <text x="100" y={sarcoBot - 11} textAnchor="middle" fontSize="6.5" fill="#7c2d12" fontWeight="bold">M2</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('bche')}>
          <rect x="120" y={sarcoBot - 18} width="38" height="10" rx="2" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.7" />
          <text x="139" y={sarcoBot - 11} textAnchor="middle" fontSize="6.5" fill="#7f1d1d" fontWeight="bold">BChE</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('cav-n')}>
          <rect x="162" y={sarcoBot - 18} width="38" height="10" rx="2" fill="#fef3c7" stroke="#7c2d12" strokeWidth="0.7" />
          <text x="181" y={sarcoBot - 11} textAnchor="middle" fontSize="6.5" fill="#7c2d12" fontWeight="bold">Cav-N</text>
        </g>
      </g>

      {/* ============== HOTSPOTS ============== */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(NMJDetailLayout);
