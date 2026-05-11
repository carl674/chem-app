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
 * Stage 3 — Complex I (NADH-DH) close-up. L-shaped: membrane arm horizontal,
 * matrix arm hanging into the matrix, joint at the Q binding pocket.
 *
 * Aggressively annotated: 14 core subunits (NDUFV1/V2, NDUFS1-S8, ND1-ND6, ND4L),
 * NADH/NAD+ structural glyphs, isoprenoid Q-tail, Q-tunnel channel, pump residues,
 * conformational coupling wave, piericidin inhibitor, redox potentials, A/D state,
 * accessory subunits, cardiolipin sites, bacterial/mammalian comparison note.
 */
function ComplexIDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  const memTop = 220;
  const memBot = 300;

  // Membrane arm: long rect along the inner membrane
  const memArmX = 220;
  const memArmW = 720;

  // Matrix arm: hangs from the right end of the membrane arm
  const matArmX = 740;
  const matArmW = 200;
  const matArmTop = memBot;
  const matArmBot = 640;

  // Antiporter-like sub-modules in the membrane arm — now ALL 7 ND subunits
  // ND2, ND4, ND5 are the proton-pumping antiporters; ND1, ND3, ND4L, ND6 are smaller
  const ndModules: Array<{
    name: string;
    x: number;
    w: number;
    pumps: boolean;
    residue: string;
    inspectId?: string;
  }> = [
    { name: 'ND5', x: memArmX + 60, w: 130, pumps: true, residue: 'Lys392', inspectId: 'nd5' },
    { name: 'ND4', x: memArmX + 200, w: 130, pumps: true, residue: 'Glu378', inspectId: 'nd4' },
    { name: 'ND2', x: memArmX + 340, w: 130, pumps: true, residue: 'His143', inspectId: 'nd2' },
    { name: 'ND1', x: memArmX + 480, w: 110, pumps: true, residue: 'Glu143', inspectId: 'nd1' },
  ];
  // Smaller ND subunits squeezed in between or above
  const ndSmall: Array<{ name: string; x: number; y: number; hint: string; inspectId?: string }> = [
    { name: 'ND4L', x: memArmX + 270, y: memTop + 16, hint: '(coupling helix)' },
    { name: 'ND3', x: memArmX + 600, y: memTop + 16, hint: '(loop near Q)' },
    { name: 'ND6', x: memArmX + 410, y: memBot - 8, hint: '(A/D switch)', inspectId: 'nd6' },
  ];

  // Fe-S cluster relay positions (vertical chain in the matrix arm)
  const fesYs = [375, 408, 435, 465, 495, 525, 555];
  const fesNames = ['N3', 'N1b', 'N4', 'N5', 'N6a', 'N6b', 'N2'];
  const fesE = ['−0.25', '−0.27', '−0.27', '−0.27', '−0.27', '−0.18', '−0.10'];

  // Matrix-arm subunit zones (vertical bands)
  // NDUFV1 (FMN), NDUFV2 (N1a), NDUFS1 (N3,N4,N5 band), NDUFS2/S3/S7/S8 (Q module)
  const matArmCx = matArmX + matArmW / 2;
  const matArmRight = matArmX + matArmW;

  // Mid-x of membrane arm for coupling-wave start
  const memMidY = (memTop + memBot) / 2;

  return (
    <svg
      className="bio-pw-svg"
      viewBox="0 0 1100 800"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect x="0" y="0" width="1100" height={memTop} className="bio-pw-cm-ims" />
      <rect x="0" y={memBot} width="1100" height={800 - memBot} className="bio-pw-cm-matrix" />

      <g className="bio-pw-inspectable" onClick={inspect('ims')}>
        <text x="20" y="32" className="bio-pw-cm-label">
          {t('Intermembrane space (high H⁺, +)', 'Intermembranraum (hoch H⁺, +)')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('matrix')}>
        <text x="20" y={memBot + 28} className="bio-pw-cm-label">
          {t('Matrix (low H⁺, −)', 'Matrix (niedrig H⁺, −)')}
        </text>
      </g>

      {/* Bilayer in gaps left/right of the complex */}
      <g className="bio-pw-cm-bilayer">
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 18 + i * 18;
          if (x > memArmX - 8) return null;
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
          const x = (memArmX + memArmW) + 12 + i * 14;
          if (x > 1080) return null;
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

      {/* H+ in IMS */}
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-ims">
        {[
          [60, 130], [180, 110], [320, 130], [460, 110], [600, 130],
          [740, 110], [880, 130], [1020, 110], [120, 90], [400, 90], [680, 90], [960, 90],
        ].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-matrix">
        {[[80, 700], [400, 720], [600, 720], [900, 700], [1020, 720]].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>

      {/* === Membrane arm (clickable as one module) === */}
      <g className="bio-pw-inspectable" onClick={inspect('ci-membrane-arm')}>
        <rect x={memArmX} y={memTop - 6} width={memArmW} height={memBot - memTop + 12}
              rx="8" className="bio-pw-complex-body bio-pw-c1" />
        {ndModules.map((m, i) => {
          const inner = (
            <>
              {i > 0 && (
                <line x1={m.x} y1={memTop} x2={m.x} y2={memBot}
                      className="bio-pw-subunit-line bio-pw-subunit-strong" />
              )}
              <text x={m.x + m.w / 2} y={(memTop + memBot) / 2 + 4} textAnchor="middle"
                    className="bio-pw-c1-detail-mod">{m.name}</text>
              {/* Pump residue annotation — small text above each ND module */}
              <text x={m.x + m.w / 2} y={memTop + 8} textAnchor="middle"
                    className="bio-pw-cof-label-tiny" fontSize="8" fill="#6e3b1f"
                    fontStyle="italic">{m.residue}</text>
            </>
          );
          if (m.inspectId) {
            return (
              <g key={m.name} className="bio-pw-inspectable" onClick={inspect(m.inspectId)}>
                {inner}
              </g>
            );
          }
          return <g key={m.name}>{inner}</g>;
        })}
        {/* Smaller ND subunits as inline labels */}
        {ndSmall.map((s) => {
          const inner = (
            <>
              <text x={s.x} y={s.y} textAnchor="middle"
                    className="bio-pw-cof-label-tiny" fontSize="9" fill="#3a2e1f"
                    fontWeight="bold">{s.name}</text>
              <text x={s.x} y={s.y + 9} textAnchor="middle"
                    className="bio-pw-cof-label-tiny" fontSize="7" fill="#6e3b1f"
                    fontStyle="italic">{s.hint}</text>
            </>
          );
          if (s.inspectId) {
            return (
              <g key={s.name} className="bio-pw-inspectable" onClick={inspect(s.inspectId)}>
                {inner}
              </g>
            );
          }
          return <g key={s.name}>{inner}</g>;
        })}
        <text x={memArmX + memArmW / 2} y={memTop - 56} textAnchor="middle" className="bio-pw-complex-roman">
          {t('Membrane arm (P-module) — ND1·ND2·ND3·ND4·ND4L·ND5·ND6',
             'Membranarm (P-Modul) — ND1·ND2·ND3·ND4·ND4L·ND5·ND6')}
        </text>
      </g>

      {/* Cardiolipin binding sites at base of membrane arm (lipid annulus) */}
      <g pointerEvents="none">
        {[memArmX + 80, memArmX + 240, memArmX + 400, memArmX + 560, memArmX + 660].map((cx, i) => (
          <g key={`cl-${i}`} transform={`translate(${cx} ${memBot + 4})`}>
            {/* glycerol-phosphate head */}
            <circle r="3" fill="#9b2226" stroke="#3a2e1f" strokeWidth="0.6" />
            <circle cx="-3" cy="3" r="2" fill="#9b2226" stroke="#3a2e1f" strokeWidth="0.6" />
            <circle cx="3" cy="3" r="2" fill="#9b2226" stroke="#3a2e1f" strokeWidth="0.6" />
            {/* 4 acyl tails */}
            <path d="M -4 5 q -1 6 1 12 q -1 6 1 10" stroke="#6e3b1f" strokeWidth="0.7" fill="none" />
            <path d="M -1 5 q 1 6 -1 12 q 1 6 -1 10" stroke="#6e3b1f" strokeWidth="0.7" fill="none" />
            <path d="M 1 5 q -1 6 1 12 q -1 6 1 10" stroke="#6e3b1f" strokeWidth="0.7" fill="none" />
            <path d="M 4 5 q 1 6 -1 12 q 1 6 -1 10" stroke="#6e3b1f" strokeWidth="0.7" fill="none" />
          </g>
        ))}
        <text x={memArmX + 660 + 18} y={memBot + 26} fontSize="8" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">cardiolipin (CL) sites</text>
      </g>

      {/* === Matrix arm === */}
      <g className="bio-pw-inspectable" onClick={inspect('ci-matrix-arm')}>
        <rect x={matArmX} y={matArmTop} width={matArmW} height={matArmBot - matArmTop}
              rx="10" className="bio-pw-complex-body bio-pw-c1" />
        <text x={matArmX + matArmW / 2} y={matArmBot + 22} textAnchor="middle" className="bio-pw-complex-name">
          {t('Matrix arm (N + Q)', 'Matrixarm (N + Q)')}
        </text>
      </g>

      {/* Matrix-arm core subunit zones — labeled bands on the right edge */}
      <g fontFamily="Georgia, serif">
        {/* NDUFV1 (FMN binder) — clickable */}
        <g className="bio-pw-inspectable" onClick={inspect('ndufv1')}>
          <line x1={matArmRight + 4} y1={matArmTop + 14} x2={matArmRight + 4} y2={matArmTop + 60}
                stroke="#4a6b34" strokeWidth="1.4" />
          <text x={matArmRight + 10} y={matArmTop + 36} fontSize="9" fill="#4a6b34"
                fontWeight="bold">NDUFV1</text>
          <text x={matArmRight + 10} y={matArmTop + 47} fontSize="7" fill="#6e3b1f"
                fontStyle="italic">FMN-binder, NADH</text>
        </g>

        {/* NDUFV2 (N1a — sequestered cluster, not on main path) */}
        <g pointerEvents="none">
          <line x1={matArmRight + 4} y1={matArmTop + 65} x2={matArmRight + 4} y2={matArmTop + 95}
                stroke="#4a6b34" strokeWidth="1.4" />
          <text x={matArmRight + 10} y={matArmTop + 82} fontSize="9" fill="#4a6b34"
                fontWeight="bold">NDUFV2</text>
          <text x={matArmRight + 10} y={matArmTop + 92} fontSize="7" fill="#6e3b1f"
                fontStyle="italic">Fe-S N1a (off-path)</text>
        </g>

        {/* NDUFS1 — three Fe-S clusters N3/N4/N5 — clickable */}
        <g className="bio-pw-inspectable" onClick={inspect('ndufs1')}>
          <line x1={matArmRight + 4} y1={matArmTop + 100} x2={matArmRight + 4} y2={matArmTop + 200}
                stroke="#4a6b34" strokeWidth="1.4" />
          <text x={matArmRight + 10} y={matArmTop + 145} fontSize="9" fill="#4a6b34"
                fontWeight="bold">NDUFS1</text>
          <text x={matArmRight + 10} y={matArmTop + 156} fontSize="7" fill="#6e3b1f"
                fontStyle="italic">3× Fe-S (N3·N4·N5)</text>
        </g>

        {/* NDUFS2/S3/S7/S8 — Q module */}
        <g pointerEvents="none">
          <line x1={matArmRight + 4} y1={matArmTop + 210} x2={matArmRight + 4} y2={matArmTop + 310}
                stroke="#4a6b34" strokeWidth="1.4" />
          <text x={matArmRight + 10} y={matArmTop + 250} fontSize="9" fill="#4a6b34"
                fontWeight="bold">NDUFS2·S3</text>
          <text x={matArmRight + 10} y={matArmTop + 261} fontSize="9" fill="#4a6b34"
                fontWeight="bold">NDUFS7·S8</text>
          <text x={matArmRight + 10} y={matArmTop + 272} fontSize="7" fill="#6e3b1f"
                fontStyle="italic">Q module / N2</text>
        </g>
      </g>

      {/* Accessory subunits — small dots on flanks (hint at ~30 accessory subunits) */}
      <g pointerEvents="none">
        {Array.from({ length: 14 }).map((_, i) => {
          const cy = matArmTop + 50 + i * 22;
          return (
            <g key={`acc-l-${i}`}>
              <circle cx={matArmX - 5} cy={cy} r="2.2" fill="#fbf3e0"
                      stroke="#6e3b1f" strokeWidth="0.6" />
            </g>
          );
        })}
        {Array.from({ length: 14 }).map((_, i) => {
          const cy = matArmTop + 60 + i * 18;
          if (cy > matArmTop + 310) return null;
          return (
            <g key={`acc-r-${i}`}>
              <circle cx={matArmX + matArmW - 2} cy={cy} r="1.8" fill="#fbf3e0"
                      stroke="#6e3b1f" strokeWidth="0.5" />
            </g>
          );
        })}
        <text x={matArmX - 8} y={matArmTop + 350} textAnchor="end" fontSize="7"
              fill="#6e3b1f" fontStyle="italic" fontFamily="Georgia, serif">
          ~30 accessory subunits
        </text>
      </g>

      {/* FMN at top of matrix arm */}
      <g className="bio-pw-inspectable" onClick={inspect('fmn')}>
        <circle cx={matArmCx} cy={matArmTop + 30} r="9" className="bio-pw-cof-fmn" />
        {/* mini isoalloxazine triple-ring hint */}
        <g pointerEvents="none" stroke="#3a2e1f" strokeWidth="0.5" fill="none">
          <rect x={matArmCx - 6} y={matArmTop + 26} width="4" height="8" />
          <rect x={matArmCx - 2} y={matArmTop + 26} width="4" height="8" />
          <rect x={matArmCx + 2} y={matArmTop + 26} width="4" height="8" />
        </g>
        <text x={matArmCx + 16} y={matArmTop + 28} className="bio-pw-cof-label">FMN</text>
        <text x={matArmCx + 16} y={matArmTop + 40} className="bio-pw-cof-e-badge">
          E°′ −0.30 V
        </text>
      </g>

      {/* N1a sequestered cluster — off-path, on NDUFV2 */}
      <g pointerEvents="none">
        <rect x={matArmCx - 22} y={matArmTop + 50} width="6" height="6"
              className="bio-pw-cof-fes" />
        <text x={matArmCx - 30} y={matArmTop + 56} textAnchor="end" fontSize="8"
              fill="#3a2e1f" fontFamily="Georgia, serif">N1a</text>
        <text x={matArmCx - 30} y={matArmTop + 65} textAnchor="end" fontSize="7"
              fill="#6e3b1f" fontStyle="italic" fontFamily="Georgia, serif">off-path</text>
      </g>

      {/* Fe-S relay (chain) — 7 named clusters with E°' values */}
      <g className="bio-pw-inspectable" onClick={inspect('fes-cluster')}>
        {fesYs.map((cy, i) => (
          <g key={cy}>
            <rect x={matArmCx - 4} y={cy} width="8" height="8"
                  className="bio-pw-cof-fes" />
            {/* tiny [Fe-S] cube hint inside */}
            <circle cx={matArmCx - 2} cy={cy + 2} r="0.7" fill="#3a2e1f" />
            <circle cx={matArmCx + 2} cy={cy + 2} r="0.7" fill="#3a2e1f" />
            <circle cx={matArmCx - 2} cy={cy + 6} r="0.7" fill="#3a2e1f" />
            <circle cx={matArmCx + 2} cy={cy + 6} r="0.7" fill="#3a2e1f" />
            <text x={matArmCx + 16} y={cy + 7}
                  className="bio-pw-cof-label-tiny">{fesNames[i]}</text>
            <text x={matArmCx + 36} y={cy + 7} fontSize="7" fill="#6e3b1f"
                  fontFamily="Georgia, serif" fontStyle="italic">{fesE[i]} V</text>
          </g>
        ))}
        <text x={matArmCx - 14} y={fesYs[3] + 6} textAnchor="end"
              className="bio-pw-cof-label">Fe-S (×7)</text>
        <text x={matArmCx - 14} y={fesYs[3] + 18} textAnchor="end"
              className="bio-pw-cof-e-badge">E°′ −0.40 → +0.05 V</text>
      </g>

      {/* Q pocket at junction (clickable) */}
      <g className="bio-pw-inspectable" onClick={inspect('ci-q-pocket')}>
        <ellipse cx={matArmX + 12} cy={matArmTop + 12} rx="22" ry="14" className="bio-pw-c1-detail-qpocket" />
        <text x={matArmX + 12} y={matArmTop + 16} textAnchor="middle" className="bio-pw-cm-bind-site">Q</text>
      </g>

      {/* Q-tunnel: 30 Å channel from Q-pocket along the membrane-arm interface */}
      <g pointerEvents="none">
        <path d={`M ${matArmX + 12} ${matArmTop + 12}
                  C ${matArmX - 40} ${memMidY},
                    ${memArmX + 580} ${memMidY + 4},
                    ${memArmX + 500} ${memMidY}`}
              fill="none" stroke="#6e3b1f" strokeWidth="1.4"
              strokeDasharray="3 3" opacity="0.7" />
        <text x={memArmX + 540} y={memMidY + 18} fontSize="8" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">Q-tunnel ~30 Å</text>
      </g>

      {/* Ubiquinone (Q) with isoprenoid tail — long zigzag */}
      <g className="bio-pw-inspectable" onClick={inspect('ubiquinone')}>
        <circle cx={matArmX - 30} cy={matArmTop - 4} r="11" className="bio-pw-cm-carrier-q-fill" />
        <text x={matArmX - 30} y={matArmTop} textAnchor="middle" className="bio-pw-cm-carrier-q-text">Q</text>
        <text x={matArmX - 30} y={matArmTop + 18} textAnchor="middle" className="bio-pw-cof-e-badge">
          +0.04 V
        </text>
        {/* isoprenoid tail (10 units, zigzag) */}
        <g pointerEvents="none" stroke="#6e3b1f" strokeWidth="1.2" fill="none">
          <path d={`M ${matArmX - 41} ${matArmTop - 4}
                    l -10 6 l -10 -6 l -10 6 l -10 -6 l -10 6
                    l -10 -6 l -10 6 l -10 -6 l -10 6 l -10 -6
                    l -10 6 l -10 -6 l -10 6 l -10 -6 l -10 6 l -10 -6 l -10 6 l -10 -6 l -10 6`} />
          {/* methyl branches */}
          {Array.from({ length: 9 }).map((_, i) => {
            const x0 = matArmX - 41 - 20 * (i + 1);
            return <line key={`me-${i}`} x1={x0} y1={matArmTop - 4} x2={x0} y2={matArmTop - 12} />;
          })}
        </g>
        <text x={matArmX - 200} y={matArmTop - 18} fontSize="7" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">isoprenoid tail (10×)</text>
      </g>

      {/* NADH structural glyph at entry — nicotinamide ring + ribose + 2 phosphates + adenine ring */}
      <g pointerEvents="none" className="bio-pw-mol-glyph"
         transform={`translate(${matArmRight + 100} ${matArmTop + 18}) scale(0.78 0.92)`}
         fontFamily="Georgia, serif">
        {/* nicotinamide ring (hexagon with N and CONH2) */}
        <polygon points="0,0 8,-5 16,0 16,10 8,15 0,10"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1.1" />
        <text x="8" y="9" textAnchor="middle" fontSize="7" fill="#3a2e1f">N</text>
        <text x="20" y="-2" fontSize="6" fill="#6e3b1f">CONH₂</text>
        {/* ribose (pentagon) */}
        <polygon points="-2,-3 -10,-2 -14,5 -10,12 -2,11"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1" />
        <text x="-9" y="7" textAnchor="middle" fontSize="5" fill="#6e3b1f">rib</text>
        {/* phosphate 1 */}
        <circle cx="-22" cy="3" r="3.5" fill="#f4d35e" stroke="#3a2e1f" strokeWidth="0.7" />
        <text x="-22" y="5" textAnchor="middle" fontSize="5" fill="#3a2e1f">P</text>
        {/* phosphate 2 */}
        <circle cx="-32" cy="6" r="3.5" fill="#f4d35e" stroke="#3a2e1f" strokeWidth="0.7" />
        <text x="-32" y="8" textAnchor="middle" fontSize="5" fill="#3a2e1f">P</text>
        {/* ribose 2 */}
        <polygon points="-44,4 -52,3 -56,10 -52,17 -44,16"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1" />
        {/* adenine (fused 6-5 ring) */}
        <polygon points="-62,8 -70,5 -78,8 -78,14 -70,17 -62,14"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1.1" />
        <polygon points="-78,8 -86,11 -78,14"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1.1" />
        <text x="-72" y="13" textAnchor="middle" fontSize="6" fill="#3a2e1f">A</text>
        {/* H- hydride hint above nicotinamide */}
        <text x="8" y="-12" textAnchor="middle" fontSize="9" fill="#b53f3f"
              fontWeight="bold">H⁻</text>
        <text x="8" y="28" textAnchor="middle" fontSize="9" fill="#3a2e1f"
              fontWeight="bold">NADH</text>
      </g>

      {/* NAD+ glyph (oxidized) at exit — pyridinium ring (no H- shown), positive charge */}
      <g pointerEvents="none" className="bio-pw-mol-glyph"
         transform={`translate(${matArmRight + 100} ${matArmTop + 78}) scale(0.78 0.92)`}
         fontFamily="Georgia, serif">
        <polygon points="0,0 8,-5 16,0 16,10 8,15 0,10"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1.1" />
        <text x="8" y="9" textAnchor="middle" fontSize="7" fill="#b53f3f"
              fontWeight="bold">N⁺</text>
        <text x="20" y="-2" fontSize="6" fill="#6e3b1f">CONH₂</text>
        <polygon points="-2,-3 -10,-2 -14,5 -10,12 -2,11"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1" />
        <circle cx="-22" cy="3" r="3.5" fill="#f4d35e" stroke="#3a2e1f" strokeWidth="0.7" />
        <circle cx="-32" cy="6" r="3.5" fill="#f4d35e" stroke="#3a2e1f" strokeWidth="0.7" />
        <polygon points="-44,4 -52,3 -56,10 -52,17 -44,16"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1" />
        <polygon points="-62,8 -70,5 -78,8 -78,14 -70,17 -62,14"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1.1" />
        <polygon points="-78,8 -86,11 -78,14"
                 fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1.1" />
        <text x="-72" y="13" textAnchor="middle" fontSize="6" fill="#3a2e1f">A</text>
        <text x="8" y="28" textAnchor="middle" fontSize="9" fill="#3a2e1f"
              fontWeight="bold">NAD⁺</text>
      </g>

      {/* Substrate flow arrow */}
      <g className="bio-pw-cm-substrate">
        <text x={matArmX + matArmW + 20} y={matArmTop + 30} textAnchor="start" className="bio-pw-cm-substrate-text">
          NADH + H⁺
        </text>
        <line x1={matArmX + matArmW + 14} y1={matArmTop + 26} x2={matArmX + matArmW - 4} y2={matArmTop + 26}
              className="bio-pw-cm-arrow-line" />
        <polygon points={`${matArmX + matArmW - 4},${matArmTop + 22} ${matArmX + matArmW - 14},${matArmTop + 26} ${matArmX + matArmW - 4},${matArmTop + 30}`}
                 className="bio-pw-cm-arrow-head" />

        <text x={matArmX + matArmW + 20} y={matArmTop + 56} textAnchor="start" className="bio-pw-cm-substrate-acc">
          NAD⁺
        </text>
      </g>

      {/* Proton pumps in membrane arm — 4 H+ */}
      <g className="bio-pw-cm-pump">
        {ndModules.map((m, i) => {
          const x = m.x + m.w / 2;
          return (
            <g key={i} transform={`translate(${x} 0)`}>
              <line x1="0" y1={memBot + 6} x2="0" y2={memTop - 6} className="bio-pw-cm-arrow-line" />
              <polygon points={`-5,${memTop + 4} 5,${memTop + 4} 0,${memTop - 8}`}
                       className="bio-pw-cm-arrow-head" />
              <text x="0" y={memBot + 24} textAnchor="middle">H⁺</text>
            </g>
          );
        })}
        <text x={memArmX + memArmW / 2} y={memBot + 50} textAnchor="middle" className="bio-pw-cm-pump-tally">
          4 H⁺ {t('per 2 e⁻', 'pro 2 e⁻')}
        </text>
      </g>

      {/* Conformational coupling wave — wavy arrow from Q-pocket along membrane arm */}
      <g pointerEvents="none">
        <path d={`M ${matArmX + 12} ${matArmTop + 12}
                  q -40 -16 -80 -2
                  q -40 14 -80 -2
                  q -40 -16 -80 2
                  q -40 14 -80 -2
                  q -40 -16 -80 2
                  q -40 14 -80 -2
                  q -40 -16 -80 2`}
              fill="none" stroke="#6e3b1f" strokeWidth="1.6"
              opacity="0.8" />
        <polygon points={`${memArmX + 12},${memMidY - 8}
                          ${memArmX + 28},${memMidY - 2}
                          ${memArmX + 12},${memMidY + 4}`}
                 fill="#6e3b1f" opacity="0.85" />
        <text x={memArmX + 260} y={memMidY - 16} fontSize="8" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          <tspan x={memArmX + 260} dy="0">conformational coupling wave</tspan>
          <tspan x={memArmX + 260} dy="9">(Q-reduction → pump cycle)</tspan>
        </text>
      </g>

      {/* L-shape geometry annotation arrow */}
      <g pointerEvents="none" fontFamily="Georgia, serif">
        <path d={`M ${matArmX - 60} ${matArmTop + 80}
                  q -30 -10 -40 -50
                  q -10 -30 -10 -60`}
              fill="none" stroke="#4a6b34" strokeWidth="1"
              strokeDasharray="2 2" />
        <text x={matArmX - 200} y={matArmTop + 60} fontSize="8" fill="#4a6b34"
              fontStyle="italic">L-shape geometry</text>
        <text x={matArmX - 200} y={matArmTop + 70} fontSize="7" fill="#6e3b1f"
              fontStyle="italic">arms ≈ 90° angle</text>
        {/* angle marker */}
        <path d={`M ${matArmX - 4} ${matArmTop - 4}
                  l -16 0
                  M ${matArmX - 4} ${matArmTop - 4}
                  l 0 16`}
              stroke="#4a6b34" strokeWidth="1.2" fill="none" />
        <path d={`M ${matArmX - 14} ${matArmTop - 4}
                  a 10 10 0 0 1 10 10`}
              stroke="#4a6b34" strokeWidth="0.8" fill="none" />
      </g>

      {/* Electron flow path — keeps existing eflow visual */}
      <g className="bio-pw-cm-eflow">
        <path
          d={`M ${matArmCx} ${matArmTop + 30}
              C ${matArmCx} ${matArmTop + 80},
                ${matArmCx} ${matArmTop + 200},
                ${matArmX + 12} ${matArmTop + 12}`}
          className="bio-pw-cm-arrow-line"
        />
        <text x={matArmCx - 50} y={matArmTop + 200} className="bio-pw-cm-eminus">2 e⁻</text>
      </g>

      {/* Stoichiometry */}
      <g className="bio-pw-cm-summary" transform="translate(20 760)">
        <text x="0" y="0">
          <tspan x="0" dy="0">
            {t('Per NADH (2 e⁻): 4 H⁺ pumped. ΔG ≈ −69 kJ/mol.',
               'Pro NADH (2 e⁻): 4 H⁺ gepumpt. ΔG ≈ −69 kJ/mol.')}
          </tspan>
          <tspan x="0" dy="14">
            {t('Inhibitors: rotenone, piericidin (Q pocket).',
               'Inhibitoren: Rotenon, Piericidin (Q-Tasche).')}
          </tspan>
        </text>
      </g>

      {/* ΔG badge — top-left of complex */}
      <g pointerEvents="none" fontFamily="Georgia, serif"
         transform={`translate(${memArmX + 8} ${memTop - 32})`}>
        <rect x="0" y="-10" width="160" height="22" rx="3"
              fill="#fbf3e0" stroke="#4a6b34" strokeWidth="1" />
        <text x="80" y="4" textAnchor="middle" fontSize="9" fill="#3a2e1f"
              fontWeight="bold">ΔG ≈ −69 kJ/mol per 2 e⁻</text>
      </g>

      {/* Bacterial vs mammalian comparison note */}
      <g pointerEvents="none" fontFamily="Georgia, serif"
         transform={`translate(${memArmX + 180} ${memTop - 32})`}>
        <rect x="0" y="-10" width="220" height="22" rx="3"
              fill="#fbf3e0" stroke="#6e3b1f" strokeWidth="1" />
        <text x="110" y="4" textAnchor="middle" fontSize="9" fill="#6e3b1f"
              fontStyle="italic">bacterial: 14 subunits ↔ mammalian: 45</text>
      </g>

      {/* Active / Deactive (A/D) state toggle indicator */}
      <g pointerEvents="none" fontFamily="Georgia, serif"
         transform={`translate(${memArmX + 420} ${memTop - 32})`}>
        <rect x="0" y="-10" width="120" height="22" rx="3"
              fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1" />
        <circle cx="14" cy="1" r="5" fill="#4a6b34" stroke="#3a2e1f" strokeWidth="0.8" />
        <text x="14" y="4" textAnchor="middle" fontSize="7" fill="#fbf3e0"
              fontWeight="bold">A</text>
        <circle cx="32" cy="1" r="5" fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="0.8" />
        <text x="32" y="4" textAnchor="middle" fontSize="7" fill="#3a2e1f"
              fontWeight="bold">D</text>
        <text x="80" y="4" textAnchor="middle" fontSize="8" fill="#3a2e1f">A/D state</text>
      </g>

      <text x="550" y="40" textAnchor="middle" className="bio-pw-stage-title-svg">
        {t('Complex I — NADH-Dehydrogenase (close-up)', 'Komplex I — NADH-Dehydrogenase (Detail)')}
      </text>

      <MiniMap active="i" x={880} y={55} />

      <g className="bio-pw-scale-bar" transform="translate(920 770)">
        <line x1="0" y1="0" x2="80" y2="0" />
        <line x1="0" y1="-4" x2="0" y2="4" />
        <line x1="80" y1="-4" x2="80" y2="4" />
        <text x="40" y="-7" textAnchor="middle">5 nm</text>
      </g>

      {/* ===== Phase 4: inhibitors — Rotenone + Piericidin at Q pocket ===== */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        <g transform={`translate(${matArmX + 12} ${matArmTop + 12})`}>
          <circle r="14" />
          <text className="inhib-glyph" textAnchor="middle" y="4">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="-22">Rotenon</text>
          <text className="inhib-label" textAnchor="middle" y="32">(blocks Q reduction)</text>
        </g>
        {/* Piericidin A — second inhibitor, terracotta, offset above */}
        <g transform={`translate(${matArmX - 12} ${matArmTop - 26})`}>
          <circle r="11" fill="#6e3b1f" stroke="#3a2e1f" strokeWidth="1.2" opacity="0.85" />
          <text textAnchor="middle" y="3" fontSize="11" fill="#fbf3e0"
                fontFamily="Georgia, serif" fontWeight="bold">⊘</text>
          <text textAnchor="middle" y="-16" fontSize="8" fill="#6e3b1f"
                fontFamily="Georgia, serif" fontWeight="bold">Piericidin A</text>
          <text textAnchor="middle" y="22" fontSize="7" fill="#6e3b1f"
                fontFamily="Georgia, serif" fontStyle="italic">Q-site competitor</text>
        </g>
      </g>

      {/* ===== Phase 1: animated electron + proton flow ===== */}
      <g pointerEvents="none">
        <path id="ci-anim-e" className="bio-pw-anim-flow-path"
              d={`M ${matArmX + matArmW + 14} ${matArmTop + 26}
                  L ${matArmCx} ${matArmTop + 30}
                  L ${matArmCx} ${fesYs[0] + 4}
                  L ${matArmCx} ${fesYs[fesYs.length - 1] + 4}
                  L ${matArmX + 12} ${matArmTop + 12}
                  L ${matArmX - 30} ${matArmTop - 4}`} />
        {[0, 1.4, 2.8].map((delay, i) => (
          <circle key={`cie${i}`} r="3.6" className="bio-pw-anim-e-particle">
            <animateMotion dur="4.2s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ci-anim-e" />
            </animateMotion>
          </circle>
        ))}
        {/* H+ pumps in membrane arm */}
        {ndModules.map((m, i) => {
          const x = m.x + m.w / 2;
          const pid = `ci-anim-h${i}`;
          return (
            <g key={pid}>
              <path id={pid} className="bio-pw-anim-flow-path"
                    d={`M ${x} ${memBot + 5} L ${x} ${memTop - 5}`} />
              {[0, 0.9].map((delay, j) => (
                <text key={j} className="bio-pw-anim-h-particle" textAnchor="middle">
                  H⁺
                  <animateMotion dur="2.1s" repeatCount="indefinite" begin={`${delay + i * 0.2}s`}>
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

export default memo(ComplexIDetailLayout);
