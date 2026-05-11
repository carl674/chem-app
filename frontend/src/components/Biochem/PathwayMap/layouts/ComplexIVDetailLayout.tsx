import { memo } from 'react';
import type { Hotspot, HotspotAction } from '../../../../types/pathway';
import HotspotLayer from '../HotspotLayer';
import { useLang } from '../../../../i18n/LanguageContext';
import MiniMap from './MiniMap';

interface Props {
  hotspots: Hotspot[];
  onHotspotAction: (action: HotspotAction) => void;
  onInspect: (id: string) => void;
}

/**
 * Stage 3 — Complex IV (cytochrome c oxidase) close-up. COX1 holds the
 * binuclear centre, COX2 grabs electrons from cyt c via CuA, COX3 is
 * structural. Net: 4 e⁻ + 4 H⁺ + O₂ → 2 H₂O, plus 2 H⁺ pumped per 2 e⁻.
 *
 * Aggressive enhancement: 13-subunit hint, D-/K-pathway residues,
 * O₂ reduction intermediate ladder (A→P→F→O), water exit, Mg²⁺,
 * His-Tyr cross-link, ΔG, E°' ladder, isoform / aa₃ vs ba₃ notes,
 * apoptosis hint, cardiolipin, additional inhibitors (NO, N₃⁻).
 */
function ComplexIVDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  const memTop = 220;
  const memBot = 320;

  // Three subunits side by side in the membrane
  const cox2X = 280;
  const cox2W = 130;
  const cox1X = 410;
  const cox1W = 280;
  const cox3X = 690;
  const cox3W = 130;

  const midY = (memTop + memBot) / 2;

  // 10 nuclear-encoded subunit hint discs scattered around the core
  const nuclearSubunits: { x: number; y: number; r: number; tag: string }[] = [
    { x: cox1X - 10, y: memTop + 12, r: 7, tag: 'Cox4' },
    { x: cox1X - 14, y: midY, r: 7, tag: 'Cox5a' },
    { x: cox1X - 10, y: memBot - 12, r: 6, tag: 'Cox5b' },
    { x: cox1X + 40, y: memBot + 4, r: 6, tag: 'Cox6a' },
    { x: cox1X + 110, y: memBot + 4, r: 6, tag: 'Cox6b' },
    { x: cox1X + 180, y: memBot + 4, r: 6, tag: 'Cox6c' },
    { x: cox1X + cox1W + 10, y: memTop + 14, r: 7, tag: 'Cox7a' },
    { x: cox1X + cox1W + 14, y: midY, r: 7, tag: 'Cox7b' },
    { x: cox1X + cox1W + 10, y: memBot - 14, r: 6, tag: 'Cox7c' },
    { x: cox1X + cox1W / 2, y: memTop - 4, r: 6, tag: 'Cox8' },
  ];

  // O₂ reduction intermediate ladder positions (inset, top-left)
  const ladderX = 30;
  const ladderY = 380;
  const ladderStep = 56;
  const ladder = [
    { label: 'A', formula: 'Fe³⁺–O₂', note: 'oxy' },
    { label: 'P', formula: 'Fe⁴⁺=O · Cu²⁺-OH', note: 'peroxy' },
    { label: 'F', formula: 'Fe⁴⁺=O', note: 'ferryl' },
    { label: 'O', formula: 'Fe³⁺–OH · Cu²⁺-OH', note: 'oxidised' },
  ];

  // Sodium azide and NO additional inhibitor positions clustered at BNC
  const bncX = cox1X + cox1W - 90;

  return (
    <svg
      className="bio-pw-svg"
      viewBox="0 0 1000 720"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect x="0" y="0" width="1000" height={memTop} className="bio-pw-cm-ims" />
      <rect x="0" y={memBot} width="1000" height={720 - memBot} className="bio-pw-cm-matrix" />

      <g className="bio-pw-inspectable" onClick={inspect('ims')}>
        <text x="20" y="32" className="bio-pw-cm-label">
          {t('Intermembrane space', 'Intermembranraum')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('matrix')}>
        <text x="20" y={memBot + 28} className="bio-pw-cm-label">
          {t('Matrix', 'Matrix')}
        </text>
      </g>

      {/* Bilayer in gaps */}
      <g className="bio-pw-cm-bilayer">
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 18 + i * 18;
          if (x > cox2X - 8) return null;
          return (
            <g key={`pl-${i}`}>
              <circle cx={x} cy={memTop} r="5" className="bio-pw-cm-head" />
              <path d={`M ${x - 2} ${memTop + 4} q 1 8 -1 16 q -1 8 1 16`} className="bio-pw-cm-tail" />
              <path d={`M ${x + 2} ${memTop + 4} q -1 8 1 16 q 1 8 -1 16`} className="bio-pw-cm-tail" />
              <circle cx={x} cy={memBot} r="5" className="bio-pw-cm-head" />
              <path d={`M ${x - 2} ${memBot - 4} q 1 -8 -1 -16 q -1 -8 1 -16`} className="bio-pw-cm-tail" />
              <path d={`M ${x + 2} ${memBot - 4} q -1 -8 1 -16 q 1 -8 -1 -16`} className="bio-pw-cm-tail" />
            </g>
          );
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const x = (cox3X + cox3W) + 12 + i * 14;
          if (x > 980) return null;
          return (
            <g key={`pr-${i}`}>
              <circle cx={x} cy={memTop} r="5" className="bio-pw-cm-head" />
              <path d={`M ${x - 2} ${memTop + 4} q 1 8 -1 16 q -1 8 1 16`} className="bio-pw-cm-tail" />
              <path d={`M ${x + 2} ${memTop + 4} q -1 8 1 16 q 1 8 -1 16`} className="bio-pw-cm-tail" />
              <circle cx={x} cy={memBot} r="5" className="bio-pw-cm-head" />
              <path d={`M ${x - 2} ${memBot - 4} q 1 -8 -1 -16 q -1 -8 1 -16`} className="bio-pw-cm-tail" />
              <path d={`M ${x + 2} ${memBot - 4} q -1 -8 1 -16 q 1 -8 -1 -16`} className="bio-pw-cm-tail" />
            </g>
          );
        })}
      </g>

      {/* Cardiolipin binding sites at base of COX1 (4 little tetra-tail glyphs in matrix leaflet) */}
      <g pointerEvents="none" opacity="0.85">
        {[cox1X + 24, cox1X + 86, cox1X + cox1W - 86, cox1X + cox1W - 24].map((cx, i) => (
          <g key={`cl-${i}`} transform={`translate(${cx} ${memBot - 6})`}>
            <circle r="4" fill="#6e3b1f" />
            <path d="M -3 4 q -2 6 0 12 M 0 4 q 0 6 0 12 M 3 4 q 2 6 0 12 M 6 4 q 4 6 2 12"
                  stroke="#6e3b1f" strokeWidth="1" fill="none" />
          </g>
        ))}
        <text x={cox1X + cox1W / 2} y={memBot + 78} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="10" fontStyle="italic" fill="#6e3b1f">
          {t('cardiolipin (CL) binding — stabilises supercomplex',
             'Cardiolipin (CL) Bindung — stabilisiert Superkomplex')}
        </text>
      </g>

      {/* H+ */}
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-ims">
        {[
          [60, 130], [180, 110], [260, 90], [820, 110], [900, 90], [980, 130],
          [120, 90], [140, 60],
        ].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-matrix">
        {[[80, 680], [400, 700], [600, 700], [900, 680]].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>

      {/* === COX2 (with CuA) === */}
      <g className="bio-pw-inspectable" onClick={inspect('cox2')}>
        <rect x={cox2X} y={memTop - 6} width={cox2W} height={memBot - memTop + 12} rx="8"
              className="bio-pw-complex-body bio-pw-c4" />
        {/* IMS-side soluble dome */}
        <ellipse cx={cox2X + cox2W / 2} cy={memTop - 30} rx={cox2W / 2 - 5} ry="32"
                 className="bio-pw-complex-body bio-pw-c4" />
        <text x={cox2X + cox2W / 2} y={memTop - 56} textAnchor="middle" className="bio-pw-c4-detail-mod">
          COX2
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('cu-centres')}>
        <circle cx={cox2X + cox2W / 2 - 6} cy={memTop - 28} r="5" className="bio-pw-cof-cu" />
        <circle cx={cox2X + cox2W / 2 + 6} cy={memTop - 28} r="5" className="bio-pw-cof-cu" />
        {/* tiny bond between the two Cu */}
        <line x1={cox2X + cox2W / 2 - 4} y1={memTop - 28} x2={cox2X + cox2W / 2 + 4} y2={memTop - 28}
              stroke="#4a8aa5" strokeWidth="1.4" />
        <text x={cox2X + cox2W / 2} y={memTop - 8} textAnchor="middle" className="bio-pw-cof-label-tiny">CuA</text>
        <text x={cox2X + cox2W / 2} y={memTop + 4} textAnchor="middle" className="bio-pw-cof-e-badge">
          +0.245 V
        </text>
      </g>

      {/* lysine-ring docking annotation for cyt c on top of CuA dome */}
      <g pointerEvents="none">
        <path d={`M ${cox2X + cox2W / 2 - 30} ${memTop - 70}
                  q 30 -22 60 0`}
              fill="none" stroke="#4a6b34" strokeWidth="1" strokeDasharray="2 2" opacity="0.7" />
        {[-22, -10, 2, 14].map((dx, i) => (
          <text key={`lys-${i}`} x={cox2X + cox2W / 2 + dx} y={memTop - 76} textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="8" fill="#4a6b34" fontStyle="italic">
            K{i === 0 ? '13' : i === 1 ? '72' : i === 2 ? '86' : '87'}⁺
          </text>
        ))}
        <text x={cox2X + cox2W / 2} y={memTop - 102} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic" fill="#3a2e1f">
          {t('cyt c docks via lysine ring at COX2',
             'cyt c dockt über Lysin-Ring an COX2')}
        </text>
      </g>

      {/* === COX1 (catalytic core, holds heme a, heme a3, CuB) === */}
      <g className="bio-pw-inspectable" onClick={inspect('cox1')}>
        <rect x={cox1X} y={memTop - 8} width={cox1W} height={memBot - memTop + 16} rx="10"
              className="bio-pw-complex-body bio-pw-c4" />
        <text x={cox1X + cox1W / 2} y={memTop - 14} textAnchor="middle" className="bio-pw-complex-roman">IV</text>
        <text x={cox1X + cox1W / 2} y={memTop - 32} textAnchor="middle" className="bio-pw-complex-name">
          COX1 (catalytic)
        </text>
      </g>

      {/* heme a (electron handoff) */}
      <g className="bio-pw-inspectable" onClick={inspect('heme-a-a3')}>
        <circle cx={cox1X + 70} cy={midY} r="6" className="bio-pw-cof-heme" />
        <text x={cox1X + 70} y={midY - 12} textAnchor="middle" className="bio-pw-cof-label-tiny">
          heme a
        </text>
        <text x={cox1X + 70} y={midY + 18} textAnchor="middle" className="bio-pw-cof-e-badge">
          +0.21 V
        </text>
      </g>

      {/* Mg²⁺ ion next to heme a */}
      <g pointerEvents="none">
        <circle cx={cox1X + 90} cy={midY - 14} r="4" fill="#4a6b34" stroke="#3a2e1f" strokeWidth="0.8" />
        <text x={cox1X + 100} y={midY - 11}
              fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f" fontStyle="italic">
          Mg²⁺
        </text>
      </g>

      {/* K- and D-pathway proton channels with residue labels */}
      <g pointerEvents="none">
        {/* K-pathway */}
        <line x1={cox1X + 50} y1={memBot} x2={cox1X + 50} y2={memTop} stroke="#9ec5e8"
              strokeWidth="2" strokeDasharray="3 2" opacity="0.6" />
        <text x={cox1X + 50} y={memBot + 22} textAnchor="middle"
              className="bio-pw-cof-label-tiny">K-pathway</text>
        {/* K-pathway residues: Lys319 (entry), Thr316, Tyr244 cross-linked */}
        <g fontFamily="Georgia, serif" fontSize="8" fontStyle="italic" fill="#3a2e1f">
          <circle cx={cox1X + 50} cy={memBot - 10} r="2.5" fill="#4a6b34" />
          <text x={cox1X + 56} y={memBot - 7}>Lys319</text>
          <circle cx={cox1X + 50} cy={midY + 6} r="2.5" fill="#4a6b34" />
          <text x={cox1X + 56} y={midY + 9}>Thr316</text>
          <circle cx={cox1X + 50} cy={memTop + 16} r="2.5" fill="#9b2226" />
          <text x={cox1X + 56} y={memTop + 19}>Tyr244*</text>
        </g>

        {/* D-pathway */}
        <line x1={cox1X + cox1W - 50} y1={memBot} x2={cox1X + cox1W - 50} y2={memTop}
              stroke="#9ec5e8" strokeWidth="2" strokeDasharray="3 2" opacity="0.6" />
        <text x={cox1X + cox1W - 50} y={memBot + 22} textAnchor="middle"
              className="bio-pw-cof-label-tiny">D-pathway</text>
        {/* D-pathway residues: Asp91 (entry), Glu242 (proton-loading) */}
        <g fontFamily="Georgia, serif" fontSize="8" fontStyle="italic" fill="#3a2e1f">
          <circle cx={cox1X + cox1W - 50} cy={memBot - 8} r="2.5" fill="#4a6b34" />
          <text x={cox1X + cox1W - 90} y={memBot - 5} textAnchor="end">Asp91 (entry)</text>
          <circle cx={cox1X + cox1W - 50} cy={midY} r="2.5" fill="#6e3b1f" />
          <text x={cox1X + cox1W - 90} y={midY + 3} textAnchor="end">Glu242 (load)</text>
          {/* tiny up-arrow showing pump residue chain */}
          <path d={`M ${cox1X + cox1W - 50} ${midY - 6} l 0 -22`}
                stroke="#6e3b1f" strokeWidth="1.2" fill="none" markerEnd="" />
          <polygon points={`${cox1X + cox1W - 53},${midY - 26} ${cox1X + cox1W - 47},${midY - 26} ${cox1X + cox1W - 50},${midY - 32}`}
                   fill="#6e3b1f" />
          <text x={cox1X + cox1W - 90} y={midY - 22} textAnchor="end" fill="#6e3b1f">Glu→PLS</text>
        </g>
        {/* legend for crosslink star */}
        <text x={cox1X + 56} y={memTop + 30} fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#9b2226">
          *covalent His240–Tyr244 cross-link
        </text>
      </g>

      {/* Binuclear centre: heme a3 + CuB */}
      <g className="bio-pw-inspectable" onClick={inspect('binuclear-centre')}>
        <ellipse cx={cox1X + cox1W - 90} cy={midY}
                 rx="40" ry="22" className="bio-pw-c4-detail-bnc" />
        <circle cx={cox1X + cox1W - 100} cy={midY} r="6" className="bio-pw-cof-heme" />
        <circle cx={cox1X + cox1W - 80} cy={midY} r="5" className="bio-pw-cof-cu" />
        {/* Fe—Cu bridge */}
        <line x1={cox1X + cox1W - 94} y1={midY} x2={cox1X + cox1W - 84} y2={midY}
              stroke="#3a2e1f" strokeWidth="1" strokeDasharray="1 1.5" />
        <text x={cox1X + cox1W - 90} y={midY - 26} textAnchor="middle"
              className="bio-pw-c4-detail-bnc-label">
          {t('Binuclear centre', 'Binukleares Zentrum')}
        </text>
        <text x={cox1X + cox1W - 90} y={midY + 32} textAnchor="middle"
              className="bio-pw-cof-label-tiny">heme a₃ · CuB</text>
        {/* E°' badges (stacked to avoid overlap) */}
        <text x={cox1X + cox1W - 90} y={midY + 44} textAnchor="middle"
              className="bio-pw-cof-e-badge">a₃ +0.39 V · CuB +0.39 V</text>
        {/* covalent His-Tyr cross-link annotation (lifted to clear inhibitor labels) */}
        <text x={cox1X + cox1W - 90} y={midY - 60} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic" fill="#9b2226">
          {t('covalent His–Tyr (radical site)',
             'kovalent His–Tyr (Radikal-Zentrum)')}
        </text>
      </g>

      {/* Water exit pathway: curved arrow from BNC to matrix */}
      <g pointerEvents="none">
        <path d={`M ${bncX + 10} ${midY + 8}
                  q 30 30 18 70
                  q -10 30 -10 50`}
              fill="none" stroke="#4a8aa5" strokeWidth="1.6" strokeDasharray="4 2" />
        <polygon points={`${bncX + 14},${midY + 130} ${bncX + 22},${midY + 124} ${bncX + 24},${midY + 134}`}
                 fill="#4a8aa5" />
        <text x={bncX + 38} y={midY + 116}
              fontFamily="Georgia, serif" fontSize="11" fill="#4a8aa5">
          2 H₂O
        </text>
        <text x={bncX + 38} y={midY + 128}
              fontFamily="Georgia, serif" fontSize="8" fontStyle="italic" fill="#4a8aa5">
          {t('exit channel', 'Austrittskanal')}
        </text>
      </g>

      {/* === COX3 (structural) === */}
      <g className="bio-pw-inspectable" onClick={inspect('cox3')}>
        <rect x={cox3X} y={memTop - 6} width={cox3W} height={memBot - memTop + 12} rx="8"
              className="bio-pw-complex-body bio-pw-c4" />
        <text x={cox3X + cox3W / 2} y={midY + 4} textAnchor="middle" className="bio-pw-c4-detail-mod">
          COX3
        </text>
      </g>

      {/* 13-subunit hint: 10 nuclear-encoded discs around the catalytic core */}
      <g pointerEvents="none" opacity="0.85">
        {nuclearSubunits.map((s, i) => (
          <g key={`nuc-${i}`}>
            <circle cx={s.x} cy={s.y} r={s.r} fill="#fbf3e0" stroke="#6e3b1f" strokeWidth="1" />
            <text x={s.x} y={s.y + 2} textAnchor="middle"
                  fontFamily="Georgia, serif" fontSize="6.5" fill="#6e3b1f">
              {s.tag}
            </text>
          </g>
        ))}
        <text x={cox1X + cox1W / 2} y={memTop - 50} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic" fill="#6e3b1f">
          {t('13 subunits — 3 mt-DNA (COX1/2/3) + 10 nuclear (Cox4–8)',
             '13 Untereinheiten — 3 mt-DNA (COX1/2/3) + 10 kernkodiert (Cox4–8)')}
        </text>
      </g>

      {/* Cyt c docking on top of COX2 */}
      <g className="bio-pw-cm-carrier bio-pw-cm-carrier-cyt">
        <g className="bio-pw-inspectable" onClick={inspect('cyt-c')}>
          <circle cx={cox2X + cox2W / 2} cy={memTop - 130} r="14" />
          <text x={cox2X + cox2W / 2} y={memTop - 126} textAnchor="middle">cyt c</text>
        </g>
      </g>

      {/* Electron flow arrows: cyt c → CuA → heme a → BNC */}
      <g className="bio-pw-cm-eflow">
        <path d={`M ${cox2X + cox2W / 2} ${memTop - 116}
                  L ${cox2X + cox2W / 2} ${memTop - 38}`}
              className="bio-pw-cm-arrow-line" />
        <polygon points={`${cox2X + cox2W / 2 - 4},${memTop - 42} ${cox2X + cox2W / 2 + 4},${memTop - 42} ${cox2X + cox2W / 2},${memTop - 32}`}
                 className="bio-pw-cm-arrow-head" />
        <path d={`M ${cox2X + cox2W / 2 + 8} ${memTop - 28}
                  L ${cox1X + 60} ${midY - 4}`}
              className="bio-pw-cm-arrow-line" />
        <path d={`M ${cox1X + 80} ${midY}
                  L ${cox1X + cox1W - 120} ${midY}`}
              className="bio-pw-cm-arrow-line" />
        <polygon points={`${cox1X + cox1W - 120},${midY - 4} ${cox1X + cox1W - 110},${midY} ${cox1X + cox1W - 120},${midY + 4}`}
                 className="bio-pw-cm-arrow-head" />
        <text x={cox1X + cox1W / 2 - 30} y={midY - 12} className="bio-pw-cm-eminus">e⁻</text>
      </g>

      {/* O2 in / H2O out at the binuclear centre */}
      <g className="bio-pw-cm-substrate">
        <text x={cox1X + cox1W - 90} y={memBot + 60} textAnchor="middle" className="bio-pw-cm-substrate-text">
          ½ O₂ + 2 H⁺
        </text>
        <line x1={cox1X + cox1W - 90} y1={memBot + 50} x2={cox1X + cox1W - 90} y2={memBot + 6}
              className="bio-pw-cm-arrow-line" />
        <polygon points={`${cox1X + cox1W - 94},${memBot + 10} ${cox1X + cox1W - 86},${memBot + 10} ${cox1X + cox1W - 90},${memBot}`}
                 className="bio-pw-cm-arrow-head" />
        <text x={cox1X + cox1W - 90} y={memBot + 90} textAnchor="middle" className="bio-pw-cm-substrate-acc">
          H₂O
        </text>
      </g>

      {/* Pumped protons: 2 H+ per 2 e- */}
      <g className="bio-pw-cm-pump">
        {[cox1X + 100, cox1X + cox1W - 60].map((x, i) => (
          <g key={i} transform={`translate(${x} 0)`}>
            <line x1="0" y1={memBot + 6} x2="0" y2={memTop - 6} className="bio-pw-cm-arrow-line" />
            <polygon points={`-5,${memTop + 4} 5,${memTop + 4} 0,${memTop - 8}`}
                     className="bio-pw-cm-arrow-head" />
            <text x="0" y={memBot + 24} textAnchor="middle">H⁺</text>
          </g>
        ))}
        <text x={cox1X + cox1W / 2 - 80} y={memBot + 60} textAnchor="middle" className="bio-pw-cm-pump-tally">
          2 H⁺ {t('per 2 e⁻', 'pro 2 e⁻')}
        </text>
      </g>

      {/* === O₂ reduction intermediate ladder (inset) === */}
      <g pointerEvents="none">
        <rect x={ladderX - 8} y={ladderY - 24} width="240" height={ladderStep * 4 + 24}
              fill="#fbf3e0" stroke="#6e3b1f" strokeWidth="1.2" rx="6" opacity="0.96" />
        <text x={ladderX + 112} y={ladderY - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="12" fontWeight="bold" fill="#3a2e1f">
          {t('O₂ reduction intermediates', 'O₂-Reduktion: Zwischenstufen')}
        </text>
        {ladder.map((step, i) => {
          const y = ladderY + i * ladderStep;
          return (
            <g key={`lad-${i}`} transform={`translate(${ladderX} ${y})`}>
              <circle cx="0" cy="0" r="11" fill="#d27a3a" stroke="#3a2e1f" strokeWidth="1.2" />
              <text x="0" y="4" textAnchor="middle"
                    fontFamily="Georgia, serif" fontSize="12" fontWeight="bold" fill="#fbf3e0">
                {step.label}
              </text>
              <text x="20" y="-4"
                    fontFamily="Georgia, serif" fontSize="10" fill="#3a2e1f">
                {step.formula}
              </text>
              <text x="20" y="9"
                    fontFamily="Georgia, serif" fontSize="9" fontStyle="italic" fill="#6e3b1f">
                {step.note}
              </text>
              {i < ladder.length - 1 && (
                <>
                  <line x1="0" y1="12" x2="0" y2={ladderStep - 12}
                        stroke="#3a2e1f" strokeWidth="1.2" />
                  <polygon points={`-3,${ladderStep - 14} 3,${ladderStep - 14} 0,${ladderStep - 8}`}
                           fill="#3a2e1f" />
                </>
              )}
            </g>
          );
        })}
        <text x={ladderX + 112} y={ladderY + ladderStep * 4 - 4} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic" fill="#4a6b34">
          {t('A → P → F → O · 4 e⁻ + 4 H⁺ delivered',
             'A → P → F → O · 4 e⁻ + 4 H⁺ geliefert')}
        </text>
      </g>

      {/* === E°' redox ladder mini-strip (right edge) === */}
      <g pointerEvents="none" transform="translate(900 380)">
        <rect x="-8" y="-22" width="92" height="200" fill="#fbf3e0"
              stroke="#6e3b1f" strokeWidth="1" rx="6" opacity="0.96" />
        <text x="38" y="-6" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="11" fontWeight="bold" fill="#3a2e1f">
          E°' (V)
        </text>
        {[
          { y: 12, label: 'cyt c', v: '+0.25' },
          { y: 40, label: 'CuA', v: '+0.245' },
          { y: 68, label: 'heme a', v: '+0.21' },
          { y: 96, label: 'a₃', v: '+0.39' },
          { y: 124, label: 'CuB', v: '+0.39' },
          { y: 152, label: 'O₂/H₂O', v: '+0.82' },
        ].map((row, i) => (
          <g key={`re-${i}`}>
            <circle cx="0" cy={row.y} r="3" fill="#9b2226" />
            <text x="8" y={row.y + 3}
                  fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">
              {row.label}
            </text>
            <text x="78" y={row.y + 3} textAnchor="end"
                  fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f">
              {row.v}
            </text>
          </g>
        ))}
        <line x1="0" y1="14" x2="0" y2="152" stroke="#9b2226" strokeWidth="0.8" strokeDasharray="2 2" />
      </g>

      {/* ΔG badge */}
      <g pointerEvents="none" transform="translate(900 596)">
        <rect x="-8" y="-18" width="92" height="38" fill="#4a6b34" rx="4" />
        <text x="38" y="-4" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold" fill="#fbf3e0">
          ΔG ≈
        </text>
        <text x="38" y="12" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="11" fontWeight="bold" fill="#fbf3e0">
          −112 kJ/mol
        </text>
        <text x="38" y="22" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic" fill="#fbf3e0">
          per 2 e⁻
        </text>
      </g>

      {/* === Subclass + apoptosis + isoform notes (panel, lower-centre, clear of ladder + complex) === */}
      <g pointerEvents="none" transform="translate(290 580)">
        <rect x="-4" y="-16" width="260" height="116" fill="#fbf3e0"
              stroke="#6e3b1f" strokeWidth="1" rx="6" opacity="0.94" />
        <text x="0" y="0"
              fontFamily="Georgia, serif" fontSize="10" fontWeight="bold" fill="#3a2e1f">
          {t('Sub-class', 'Unterklasse')}:
        </text>
        <text x="0" y="14"
              fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">
          • cyt aa₃-type (mitochondrial, 13 SU)
        </text>
        <text x="0" y="26"
              fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f">
          • ba₃-type (bacterial, 3 SU, low O₂)
        </text>
        <text x="0" y="44"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic" fill="#9b2226">
          {t('cyt c release → caspase-9 → apoptosis',
             'cyt c-Freisetzung → Caspase-9 → Apoptose')}
        </text>
        <text x="0" y="62"
              fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">
          {t('COX4 isoforms tune O₂ affinity',
             'COX4-Isoformen regulieren O₂-Affinität')}
        </text>
        <text x="0" y="74"
              fontFamily="Georgia, serif" fontSize="8" fontStyle="italic" fill="#6e3b1f">
          {t('COX4-1: normoxia · COX4-2: hypoxia / altitude',
             'COX4-1: Normoxie · COX4-2: Hypoxie / Höhe')}
        </text>
        <text x="0" y="92"
              fontFamily="Georgia, serif" fontSize="8" fontStyle="italic" fill="#4a6b34">
          {t('cf. bacterial aa₃ — only 3 subunits',
             'vgl. bakterielles aa₃ — nur 3 Untereinheiten')}
        </text>
      </g>

      {/* Stoichiometry (split into 2 lines so it stays inside the viewBox) */}
      <g className="bio-pw-cm-summary" transform="translate(20 686)">
        <text x="0" y="0">
          <tspan x="0" dy="0">
            {t('4 cyt c + 4 H⁺(matrix) + O₂ → 4 cyt c(ox) + 2 H₂O + 4 H⁺(IMS pumped).',
               '4 cyt c + 4 H⁺(Matrix) + O₂ → 4 cyt c(ox) + 2 H₂O + 4 H⁺(IMS gepumpt).')}
          </tspan>
          <tspan x="0" dy="14">
            {t('Inhibitor: cyanide, CO, N₃⁻, NO.',
               'Inhibitor: Cyanid, CO, N₃⁻, NO.')}
          </tspan>
        </text>
      </g>

      <g className="bio-pw-inspectable" onClick={inspect('complex-iv')}>
        <text x="500" y="40" textAnchor="middle" className="bio-pw-stage-title-svg">
          {t('Complex IV — Cytochrome c-Oxidase (close-up)', 'Komplex IV — Cytochrom-c-Oxidase (Detail)')}
        </text>
      </g>

      <MiniMap active="iv" x={780} y={55} />

      <g className="bio-pw-scale-bar" transform="translate(820 690)">
        <line x1="0" y1="0" x2="80" y2="0" />
        <line x1="0" y1="-4" x2="0" y2="4" />
        <line x1="80" y1="-4" x2="80" y2="4" />
        <text x="40" y="-7" textAnchor="middle">5 nm</text>
      </g>

      {/* ===== Phase 4: inhibitor — CN⁻ / CO / N₃⁻ / NO at binuclear centre ===== */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        <g transform={`translate(${bncX} ${midY})`}>
          <circle r="22" />
          <text className="inhib-glyph" textAnchor="middle" y="4">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="-46">CN⁻ / CO / N₃⁻ / NO</text>
          <text className="inhib-label" textAnchor="middle" y="62">(bind heme a₃ Fe)</text>
        </g>
        {/* tiny tag for sodium azide and nitric oxide nuance */}
        <g transform={`translate(${bncX + 70} ${midY - 78})`}>
          <text fontFamily="Georgia, serif" fontSize="8" fontStyle="italic" fill="#9b2226">
            NaN₃ · NO (reversible)
          </text>
        </g>
      </g>

      {/* ===== Phase 1: animated electron + proton flow ===== */}
      <g pointerEvents="none">
        <path id="civ-anim-e" className="bio-pw-anim-flow-path"
              d={`M ${cox2X + cox2W / 2} ${memTop - 116}
                  L ${cox2X + cox2W / 2} ${memTop - 28}
                  L ${cox1X + 70} ${midY}
                  L ${cox1X + cox1W - 90} ${midY}`} />
        {[0, 1.6, 3.2].map((delay, i) => (
          <circle key={`c4e${i}`} r="3.6" className="bio-pw-anim-e-particle">
            <animateMotion dur="4.4s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#civ-anim-e" />
            </animateMotion>
          </circle>
        ))}
        {/* H+ pumps */}
        {[cox1X + 100, cox1X + cox1W - 60].map((x, i) => {
          const pid = `civ-anim-h${i}`;
          return (
            <g key={pid}>
              <path id={pid} className="bio-pw-anim-flow-path"
                    d={`M ${x} ${memBot + 5} L ${x} ${memTop - 5}`} />
              {[0, 1.0].map((delay, j) => (
                <text key={j} className="bio-pw-anim-h-particle" textAnchor="middle">
                  H⁺
                  <animateMotion dur="2.0s" repeatCount="indefinite" begin={`${delay + i * 0.4}s`}>
                    <mpath href={`#${pid}`} />
                  </animateMotion>
                </text>
              ))}
            </g>
          );
        })}
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(ComplexIVDetailLayout);
