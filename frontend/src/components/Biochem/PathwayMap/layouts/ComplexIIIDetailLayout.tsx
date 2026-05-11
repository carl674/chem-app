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
 * Stage 3 — Complex III (Cytochrome bc₁) close-up.
 * Full symmetric dimer with both monomers detailed (cyt b, cyt c1, Rieske ISP).
 * Q-cycle mechanistic richness: bifurcation, ROS leak, residues, E°' values,
 * inhibitors (stigmatellin, antimycin A, atovaquone, myxothiazol), and an
 * inset Q-cycle flowchart. Schoolbook cream paper aesthetic.
 */
function ComplexIIIDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  const memTop = 240;
  const memBot = 360;

  // Each monomer is a tall body spanning the membrane plus protrusion into IMS.
  // Left monomer (annotated)
  const lX = 250;
  const lW = 230;
  // Right monomer (full mirror — fully detailed!)
  const rX = 620;
  const rW = 230;

  // IMS protrusions
  const protTop = 130;

  // Supernumerary subunit positions (decorative discs around each monomer body)
  // Labels reflect 11-subunit mitochondrial bc1: cyt b, cyt c1, ISP, core1, core2,
  // QPC (UQCR10), UQCR11, UQCR9, UQCRH, UQCRC1, UQCRC2.
  const supernumerary = (cx: number) => [
    { dx: -90, dy: 30, r: 9, label: 'core1' },
    { dx: 110, dy: 30, r: 9, label: 'core2' },
    { dx: -110, dy: 70, r: 7, label: 'UQCRH' },
    { dx: 130, dy: 70, r: 7, label: 'QPC' },
    { dx: -100, dy: 110, r: 6, label: '' },
    { dx: 110, dy: 110, r: 6, label: '' },
    { dx: -88, dy: 150, r: 5, label: '' },
    { dx: 90, dy: 150, r: 5, label: '' },
  ].map(s => ({ ...s, cx: cx + s.dx, cy: protTop + s.dy }));

  return (
    <svg
      className="bio-pw-svg"
      viewBox="0 0 1100 760"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect x="0" y="0" width="1100" height={memTop} className="bio-pw-cm-ims" />
      <rect x="0" y={memBot} width="1100" height={760 - memBot} className="bio-pw-cm-matrix" />

      <g className="bio-pw-inspectable" onClick={inspect('ims')}>
        <text x="20" y="32" className="bio-pw-cm-label">
          {t('Intermembrane space (high H⁺, ΔψM positive)', 'Intermembranraum (hoch H⁺, ΔψM positiv)')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('matrix')}>
        <text x="20" y={memBot + 28} className="bio-pw-cm-label">
          {t('Matrix (low H⁺, ΔψM negative)', 'Matrix (niedrig H⁺, ΔψM negativ)')}
        </text>
      </g>

      {/* Bilayer in gaps — only at far left and far right */}
      <g className="bio-pw-cm-bilayer">
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 18 + i * 18;
          if (x > lX - 12) return null;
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
        {Array.from({ length: 14 }).map((_, i) => {
          const x = (rX + rW) + 12 + i * 16;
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
        {/* Small bilayer strip between the two monomers */}
        {Array.from({ length: 6 }).map((_, i) => {
          const x = lX + lW + 14 + i * 16;
          if (x > rX - 6) return null;
          return (
            <g key={`pmid-${i}`}>
              <circle cx={x} cy={memTop} r="4" className="bio-pw-cm-head" />
              <circle cx={x} cy={memBot} r="4" className="bio-pw-cm-head" />
            </g>
          );
        })}
      </g>

      {/* H+ in IMS (high) */}
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-ims">
        {[
          [60, 130], [180, 110], [260, 90], [820, 110], [900, 90], [980, 130], [1060, 110],
          [120, 90], [1020, 90], [200, 60], [70, 90], [340, 70], [780, 70], [430, 50],
        ].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-matrix">
        {[[80, 700], [400, 720], [600, 720], [900, 700], [180, 730], [1000, 720]].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>

      {/* ============================================================ */}
      {/* === LEFT MONOMER (fully labelled)                         === */}
      {/* ============================================================ */}

      {/* domain shading: matrix-side base */}
      <rect x={lX - 4} y={memTop + (memBot - memTop) * 0.5} width={lW + 8}
            height={(memBot - memTop) * 0.5 + 10} rx="6" className="bio-pw-c3-detail-mod-faint"
            fill="rgba(110,59,31,0.06)" />
      {/* IMS-side head halo */}
      <ellipse cx={lX + lW / 2} cy={protTop + 50} rx={lW / 2 + 28} ry="74"
               className="bio-pw-c3-detail-mod-faint"
               fill="rgba(155,34,38,0.04)" stroke="none" />

      {/* Supernumerary subunit decorative discs around left monomer */}
      <g pointerEvents="none" opacity="0.55">
        {supernumerary(lX + lW / 2).map((s, i) => (
          <g key={`lsn-${i}`}>
            <circle cx={s.cx} cy={s.cy} r={s.r}
                    className="bio-pw-complex-body bio-pw-c3 bio-pw-c3-detail-mod-faint" />
            {s.label ? (
              <text x={s.cx} y={s.cy + s.r + 9} textAnchor="middle"
                    className="bio-pw-cof-label-tiny">{s.label}</text>
            ) : null}
          </g>
        ))}
      </g>

      {/* === Left monomer cyt b === */}
      <g className="bio-pw-inspectable" onClick={inspect('cyt-b')}>
        <rect x={lX} y={memTop - 8} width={lW} height={memBot - memTop + 16} rx="10"
              className="bio-pw-complex-body bio-pw-c3" />
        {/* 8 transmembrane helix hints */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`lhx-${i}`}
                x1={lX + 18 + i * 26} y1={memTop + 6}
                x2={lX + 18 + i * 26} y2={memBot - 6}
                className="bio-pw-c3-detail-mod-faint"
                stroke="rgba(58,46,31,0.18)" strokeWidth="2" strokeDasharray="3 4" />
        ))}
        <text x={lX + lW / 2} y={(memTop + memBot) / 2 - 10} textAnchor="middle"
              className="bio-pw-c3-detail-mod">cyt b</text>
        <text x={lX + lW / 2} y={(memTop + memBot) / 2 + 6} textAnchor="middle"
              className="bio-pw-cof-label-tiny">8 TM helices · MTCYB</text>
      </g>

      {/* Two heme b's in left cyt b — with E°' values */}
      <g className="bio-pw-inspectable" onClick={inspect('heme-b')}>
        <circle cx={lX + lW / 2} cy={memTop + 30} r="7" className="bio-pw-cof-heme" />
        <text x={lX + lW / 2 - 14} y={memTop + 27} textAnchor="end" className="bio-pw-cof-label-tiny" fontSize="9">heme bL</text>
        <text x={lX + lW / 2 - 14} y={memTop + 38} textAnchor="end" className="bio-pw-cof-label-tiny" fontSize="9">−0.10 V</text>
        <circle cx={lX + lW / 2} cy={memBot - 30} r="7" className="bio-pw-cof-heme" />
        <text x={lX + lW / 2 + 14} y={memBot - 32} className="bio-pw-cof-label-tiny" fontSize="9">heme bH</text>
        <text x={lX + lW / 2 + 14} y={memBot - 21} className="bio-pw-cof-label-tiny" fontSize="9">+0.05 V</text>
        {/* Edge-to-edge distance hint between bL and bH */}
        <line x1={lX + lW / 2 + 22} y1={memTop + 44} x2={lX + lW / 2 + 22} y2={memBot - 44}
              stroke="rgba(155,34,38,0.45)" strokeDasharray="2 3" />
        <text x={lX + lW / 2 + 26} y={(memTop + memBot) / 2 + 4}
              className="bio-pw-cof-label-tiny" fontSize="9">~12.4 Å</text>
      </g>

      {/* IMS protrusion: cyt c1 (left) */}
      <g className="bio-pw-inspectable" onClick={inspect('cyt-c1-subunit')}>
        <ellipse cx={lX + 60} cy={protTop + 50} rx="46" ry="42"
                 className="bio-pw-complex-body bio-pw-c3" />
        <text x={lX + 60} y={protTop + 30} textAnchor="middle"
              className="bio-pw-c3-detail-mod">cyt c₁</text>
        <text x={lX + 60} y={protTop + 78} textAnchor="middle"
              className="bio-pw-cof-label-tiny">Lys⁺ pad</text>
        {/* Lysine pad — positive docking residues for cyt c */}
        {[-30, -18, -6, 6, 18, 30].map((dx, i) => (
          <text key={`lyspad-${i}`} x={lX + 60 + dx} y={protTop + 14}
                textAnchor="middle"
                className="bio-pw-cof-label-tiny"
                fill="#4a6b34">+</text>
        ))}
        <line x1={lX + 60} y1={protTop + 92} x2={lX + 60} y2={memTop}
              className="bio-pw-subunit-line" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('heme-c1')}>
        <circle cx={lX + 60} cy={protTop + 56} r="6" className="bio-pw-cof-hemec" />
        <text x={lX + 78} y={protTop + 54} className="bio-pw-cof-label-tiny">heme c₁</text>
        <text x={lX + 78} y={protTop + 66} className="bio-pw-cof-label-tiny">E°' +0.22 V</text>
      </g>

      {/* IMS protrusion: Rieske ISP (right side of left monomer) */}
      <g className="bio-pw-inspectable" onClick={inspect('rieske-protein')}>
        <ellipse cx={lX + lW - 50} cy={protTop + 50} rx="40" ry="36"
                 className="bio-pw-complex-body bio-pw-c3-detail-rieske" />
        <text x={lX + lW - 50} y={protTop + 30} textAnchor="middle"
              className="bio-pw-c3-detail-mod">Rieske ISP</text>
        <text x={lX + lW - 50} y={protTop + 78} textAnchor="middle"
              className="bio-pw-cof-label-tiny">UQCRFS1</text>
        <line x1={lX + lW - 50} y1={protTop + 86} x2={lX + lW - 50} y2={memTop}
              className="bio-pw-subunit-line" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('rieske')}>
        <rect x={lX + lW - 56} y={protTop + 50} width="11" height="11" className="bio-pw-cof-fes" />
        <text x={lX + lW - 38} y={protTop + 58} className="bio-pw-cof-label-tiny" fontSize="9">[2Fe-2S]</text>
        <text x={lX + lW - 38} y={protTop + 68} className="bio-pw-cof-label-tiny" fontSize="9">+0.28 V</text>
      </g>

      {/* Mobile-head swing arc between Qo and cyt c1 — explicit angle annotation */}
      <path
        d={`M ${lX + lW - 50} ${protTop + 86} a 90 64 0 0 0 -110 -36`}
        className="bio-pw-c3-detail-swing"
        fill="none"
      />
      <text x={lX + lW / 2 + 18} y={protTop + 96} className="bio-pw-cm-eminus">⇆</text>
      <text x={lX + lW - 70} y={protTop + 116} textAnchor="end"
            className="bio-pw-cof-label-tiny" fontSize="9">~10 nm · ~3 ms swing</text>

      {/* Qo and Qi sites with residues */}
      <g className="bio-pw-inspectable" onClick={inspect('qo-site')}>
        <ellipse cx={lX + lW - 30} cy={memTop + 8} rx="20" ry="12"
                 className="bio-pw-c3-detail-q-pocket" />
        <text x={lX + lW - 30} y={memTop + 11} textAnchor="middle"
              className="bio-pw-cm-bind-site">Qo</text>
        <text x={lX + lW - 30} y={memTop + 30} textAnchor="middle"
              className="bio-pw-cof-label-tiny">His161 · Glu272</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('qi-site')}>
        <ellipse cx={lX + 30} cy={memBot - 8} rx="20" ry="12"
                 className="bio-pw-c3-detail-q-pocket" />
        <text x={lX + 30} y={memBot - 5} textAnchor="middle"
              className="bio-pw-cm-bind-site">Qi</text>
        <text x={lX + 30} y={memBot - 22} textAnchor="middle"
              className="bio-pw-cof-label-tiny">His201 · Asp228</text>
      </g>

      {/* Q diffusing in / out of Qi (left) */}
      <g className="bio-pw-inspectable" onClick={inspect('ubiquinone')}>
        <circle cx={lX - 18} cy={memBot - 8} r="12" className="bio-pw-cm-carrier-q-fill" />
        <text x={lX - 18} y={memBot - 4} textAnchor="middle"
              className="bio-pw-cm-carrier-q-text">Q</text>
        <circle cx={lX - 38} cy={memTop + 50} r="10" className="bio-pw-cm-carrier-q-fill" />
        <text x={lX - 38} y={memTop + 54} textAnchor="middle"
              className="bio-pw-cm-carrier-q-text">QH₂</text>
      </g>

      {/* Semiquinone radical at Qo + ROS leak (red curved arrow → O₂ → O₂•⁻) */}
      <g pointerEvents="none">
        <text x={lX + lW + 4} y={memTop - 30} textAnchor="start"
              className="bio-pw-cof-label-tiny" fill="#9b2226" fontSize="9">Q•⁻ (semiquinone)</text>
        <path d={`M ${lX + lW - 14} ${memTop - 4} C ${lX + lW + 30} ${memTop - 30}, ${lX + lW + 50} ${memTop - 60}, ${lX + lW + 16} ${memTop - 78}`}
              fill="none" stroke="#9b2226" strokeWidth="1.8" strokeDasharray="4 3" />
        <polygon points={`${lX + lW + 12},${memTop - 74} ${lX + lW + 22},${memTop - 78} ${lX + lW + 16},${memTop - 84}`}
                 fill="#9b2226" />
        <text x={lX + lW + 42} y={memTop - 64} className="bio-pw-cof-label-tiny" fill="#9b2226" fontSize="9">
          O₂ → O₂•⁻
        </text>
        <text x={lX + lW + 42} y={memTop - 52} className="bio-pw-cof-label-tiny" fill="#9b2226" fontSize="9">
          ROS leak
        </text>
      </g>

      {/* ============================================================ */}
      {/* === RIGHT MONOMER (fully detailed mirror, fully labelled) === */}
      {/* ============================================================ */}

      {/* domain shading: matrix-side base */}
      <rect x={rX - 4} y={memTop + (memBot - memTop) * 0.5} width={rW + 8}
            height={(memBot - memTop) * 0.5 + 10} rx="6" className="bio-pw-c3-detail-mod-faint"
            fill="rgba(110,59,31,0.06)" />
      <ellipse cx={rX + rW / 2} cy={protTop + 50} rx={rW / 2 + 28} ry="74"
               className="bio-pw-c3-detail-mod-faint"
               fill="rgba(155,34,38,0.04)" stroke="none" />

      {/* Supernumerary subunit decorative discs around right monomer */}
      <g pointerEvents="none" opacity="0.55">
        {supernumerary(rX + rW / 2).map((s, i) => (
          <g key={`rsn-${i}`}>
            <circle cx={s.cx} cy={s.cy} r={s.r}
                    className="bio-pw-complex-body bio-pw-c3 bio-pw-c3-detail-mod-faint" />
            {s.label ? (
              <text x={s.cx} y={s.cy + s.r + 9} textAnchor="middle"
                    className="bio-pw-cof-label-tiny">{s.label}</text>
            ) : null}
          </g>
        ))}
      </g>

      {/* Right monomer cyt b — MIRRORED orientation (Qi on right side, Qo on left) */}
      <g className="bio-pw-inspectable bio-pw-c3-detail-mirror" onClick={inspect('cyt-b')}>
        <rect x={rX} y={memTop - 8} width={rW} height={memBot - memTop + 16} rx="10"
              className="bio-pw-complex-body bio-pw-c3" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`rhx-${i}`}
                x1={rX + 18 + i * 26} y1={memTop + 6}
                x2={rX + 18 + i * 26} y2={memBot - 6}
                stroke="rgba(58,46,31,0.18)" strokeWidth="2" strokeDasharray="3 4" />
        ))}
        <text x={rX + rW / 2} y={(memTop + memBot) / 2 - 10} textAnchor="middle"
              className="bio-pw-c3-detail-mod">cyt b</text>
        <text x={rX + rW / 2} y={(memTop + memBot) / 2 + 6} textAnchor="middle"
              className="bio-pw-cof-label-tiny">monomer 2</text>
      </g>
      {/* Heme bs of right monomer */}
      <g className="bio-pw-inspectable" onClick={inspect('heme-b')}>
        <circle cx={rX + rW / 2} cy={memTop + 30} r="7" className="bio-pw-cof-heme" />
        <text x={rX + rW / 2 + 14} y={memTop + 27} className="bio-pw-cof-label-tiny">bL</text>
        <circle cx={rX + rW / 2} cy={memBot - 30} r="7" className="bio-pw-cof-heme" />
        <text x={rX + rW / 2 + 14} y={memBot - 22} className="bio-pw-cof-label-tiny">bH</text>
      </g>
      {/* Cyt c1 of right monomer (mirrored: now on the right side) */}
      <g className="bio-pw-inspectable" onClick={inspect('cyt-c1-subunit')}>
        <ellipse cx={rX + rW - 60} cy={protTop + 50} rx="46" ry="42"
                 className="bio-pw-complex-body bio-pw-c3" />
        <text x={rX + rW - 60} y={protTop + 30} textAnchor="middle"
              className="bio-pw-c3-detail-mod">cyt c₁</text>
        <line x1={rX + rW - 60} y1={protTop + 92} x2={rX + rW - 60} y2={memTop}
              className="bio-pw-subunit-line" />
        {[-30, -18, -6, 6, 18, 30].map((dx, i) => (
          <text key={`rlys-${i}`} x={rX + rW - 60 + dx} y={protTop + 14}
                textAnchor="middle"
                className="bio-pw-cof-label-tiny"
                fill="#4a6b34">+</text>
        ))}
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('heme-c1')}>
        <circle cx={rX + rW - 60} cy={protTop + 56} r="6" className="bio-pw-cof-hemec" />
        <text x={rX + rW - 78} y={protTop + 54} textAnchor="end"
              className="bio-pw-cof-label-tiny">heme c₁</text>
      </g>
      {/* Rieske of right monomer (mirrored: on the left side) */}
      <g className="bio-pw-inspectable" onClick={inspect('rieske-protein')}>
        <ellipse cx={rX + 50} cy={protTop + 50} rx="40" ry="36"
                 className="bio-pw-complex-body bio-pw-c3-detail-rieske" />
        <text x={rX + 50} y={protTop + 30} textAnchor="middle"
              className="bio-pw-c3-detail-mod">Rieske ISP</text>
        <line x1={rX + 50} y1={protTop + 86} x2={rX + 50} y2={memTop}
              className="bio-pw-subunit-line" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('rieske')}>
        <rect x={rX + 44} y={protTop + 50} width="11" height="11" className="bio-pw-cof-fes" />
        <text x={rX + 60} y={protTop + 56} className="bio-pw-cof-label-tiny">[2Fe-2S]</text>
      </g>
      {/* Qo and Qi of right monomer (mirrored) */}
      <g className="bio-pw-inspectable" onClick={inspect('qo-site')}>
        <ellipse cx={rX + 30} cy={memTop + 8} rx="20" ry="12"
                 className="bio-pw-c3-detail-q-pocket" />
        <text x={rX + 30} y={memTop + 11} textAnchor="middle"
              className="bio-pw-cm-bind-site">Qo</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('qi-site')}>
        <ellipse cx={rX + rW - 30} cy={memBot - 8} rx="20" ry="12"
                 className="bio-pw-c3-detail-q-pocket" />
        <text x={rX + rW - 30} y={memBot - 5} textAnchor="middle"
              className="bio-pw-cm-bind-site">Qi</text>
      </g>
      {/* Mobile head swing on right monomer */}
      <path d={`M ${rX + 50} ${protTop + 86} a 90 64 0 0 1 110 -36`}
            className="bio-pw-c3-detail-swing" fill="none" />
      <text x={rX + rW / 2 + 30} y={protTop + 102} className="bio-pw-cm-eminus">⇆</text>

      {/* Inter-monomer dimer interface notation */}
      <g pointerEvents="none">
        <line x1={lX + lW + 8} y1={memTop + 30} x2={rX - 8} y2={memTop + 30}
              stroke="#6e3b1f" strokeDasharray="3 5" strokeWidth="1.5" />
        <line x1={lX + lW + 8} y1={memBot - 30} x2={rX - 8} y2={memBot - 30}
              stroke="#6e3b1f" strokeDasharray="3 5" strokeWidth="1.5" />
        <text x={(lX + lW + rX) / 2} y={(memTop + memBot) / 2 - 4} textAnchor="middle"
              className="bio-pw-cof-label-tiny">dimer interface</text>
        <text x={(lX + lW + rX) / 2} y={(memTop + memBot) / 2 + 8} textAnchor="middle"
              className="bio-pw-cof-label-tiny">(obligate)</text>
      </g>
      {/* Trans-dimer Rieske head note: ISP of one monomer feeds cyt c1 of OTHER */}
      <text x={(lX + lW + rX) / 2} y={protTop + 6} textAnchor="middle"
            className="bio-pw-cof-label-tiny" fill="#6e3b1f">
        ISP cross-feeds cyt c₁ of opposite monomer
      </text>

      {/* Cyt c on top, accepting electron from cyt c1 (one above each monomer) */}
      <g className="bio-pw-cm-carrier bio-pw-cm-carrier-cyt">
        <g className="bio-pw-inspectable" onClick={inspect('cyt-c')}>
          <circle cx={lX + 60} cy={protTop - 18} r="16" />
          <text x={lX + 60} y={protTop - 14} textAnchor="middle">cyt c</text>
          <text x={lX + 60} y={protTop - 36} textAnchor="middle"
                className="bio-pw-cof-label-tiny">E°' +0.25 V</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('cyt-c')}>
          <circle cx={rX + rW - 60} cy={protTop - 18} r="16" />
          <text x={rX + rW - 60} y={protTop - 14} textAnchor="middle">cyt c</text>
        </g>
      </g>

      {/* Electron flow arrows on left monomer (high & low potential branches) */}
      <g className="bio-pw-cm-eflow">
        <path d={`M ${lX + lW - 26} ${memTop + 8}
                  C ${lX + lW - 50} ${protTop + 80}, ${lX + 80} ${protTop + 60}, ${lX + 60} ${protTop + 56}`}
              className="bio-pw-cm-arrow-line" fill="none" />
        <path d={`M ${lX + 60} ${protTop + 40} L ${lX + 60} ${protTop - 8}`}
              className="bio-pw-cm-arrow-line" />
        <polygon points={`${lX + 56},${protTop} ${lX + 64},${protTop} ${lX + 60},${protTop - 12}`}
                 className="bio-pw-cm-arrow-head" />
        <text x={lX + lW - 100} y={protTop + 14} className="bio-pw-cm-eminus">e⁻ → cyt c (HIGH)</text>
        <path d={`M ${lX + lW - 30} ${memTop + 18}
                  L ${lX + lW / 2} ${memTop + 30}
                  L ${lX + lW / 2} ${memBot - 30}
                  L ${lX + 40} ${memBot - 8}`}
              className="bio-pw-cm-arrow-line bio-pw-cm-arrow-dotted" fill="none" />
        <text x={lX + lW / 2 + 16} y={(memTop + memBot) / 2 + 4}
              className="bio-pw-cm-eminus">2nd e⁻ (LOW)</text>
      </g>

      {/* Proton release at Qo (left monomer) */}
      <g className="bio-pw-cm-pump">
        <text x={lX + lW - 30} y={memTop - 50} textAnchor="middle">2 H⁺ → IMS</text>
      </g>
      <g className="bio-pw-cm-pump">
        <text x={rX + 30} y={memTop - 50} textAnchor="middle">2 H⁺ → IMS</text>
      </g>

      {/* === Q-cycle text annotation block (left side, below membrane) === */}
      <g transform="translate(30 410)" pointerEvents="none">
        <rect x="-6" y="-22" width="430" height="138" rx="8"
              fill="rgba(155,34,38,0.05)" stroke="#6e3b1f" strokeWidth="1"
              strokeDasharray="2 3" />
        <text x="0" y="-4" className="bio-pw-c3-detail-mod" fontSize="14">
          {t('Q-cycle (two half-cycles)', 'Q-Zyklus (zwei Halbzyklen)')}
        </text>
        <text x="0" y="18" className="bio-pw-cof-label-tiny" fontSize="11">
          {t('1st half: QH₂ at Qo → 1 e⁻ → Rieske → c₁ → cyt c (HIGH-potential)',
             '1. Halbzyklus: QH₂ am Qo → 1 e⁻ → Rieske → c₁ → cyt c (HOCH-Potential)')}
        </text>
        <text x="0" y="34" className="bio-pw-cof-label-tiny" fontSize="11">
          {t('              2nd e⁻ → bL → bH → Qi reduces Q to Q•⁻ (semiquinone)',
             '              2. e⁻ → bL → bH → Qi reduziert Q zu Q•⁻ (Semichinon)')}
        </text>
        <text x="0" y="54" className="bio-pw-cof-label-tiny" fontSize="11">
          {t('2nd half: another QH₂ at Qo, second e⁻ at Qi + 2 H⁺ → QH₂ regenerated',
             '2. Halbzyklus: weiteres QH₂ am Qo, 2. e⁻ am Qi + 2 H⁺ → QH₂ regeneriert')}
        </text>
        <text x="0" y="74" className="bio-pw-cof-label-tiny" fontSize="11" fill="#4a6b34">
          {t('Net: 2 QH₂ + 2 cyt c (Fe³⁺) + 2 H⁺(matrix) → Q + 2 cyt c (Fe²⁺) + 4 H⁺(IMS)',
             'Netto: 2 QH₂ + 2 cyt c (Fe³⁺) + 2 H⁺(Matrix) → Q + 2 cyt c (Fe²⁺) + 4 H⁺(IMS)')}
        </text>
        <text x="0" y="94" className="bio-pw-cof-label-tiny" fontSize="11" fill="#9b2226">
          ΔG ≈ −37 kJ/mol per 2 e⁻
        </text>
        <text x="0" y="108" className="bio-pw-cof-label-tiny" fontSize="10" fill="#6e3b1f">
          {t('Pasteur/Crabtree: anaerobic conditions inhibit bc₁ flux; respiration shuts down.',
             'Pasteur/Crabtree: anaerobe Bedingungen hemmen bc₁; Atmung kommt zum Erliegen.')}
        </text>
      </g>

      {/* === Q-cycle mini-diagram inset (flowchart panel) === */}
      <g transform="translate(490 410)" pointerEvents="none">
        <rect x="0" y="-22" width="320" height="138" rx="8"
              fill="rgba(74,107,52,0.07)" stroke="#4a6b34" strokeWidth="1"
              strokeDasharray="2 3" />
        <text x="160" y="-4" textAnchor="middle"
              className="bio-pw-c3-detail-mod" fontSize="13">
          {t('Bifurcation flowchart', 'Bifurkations-Flussdiagramm')}
        </text>
        {/* QH2 box */}
        <rect x="10" y="14" width="60" height="22" rx="4"
              fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1.2" />
        <text x="40" y="29" textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="11">QH₂@Qo</text>
        {/* Branch labels */}
        <text x="100" y="8" className="bio-pw-cof-label-tiny" fontSize="10" fill="#6e3b1f">e⁻₁ HIGH</text>
        <text x="100" y="74" className="bio-pw-cof-label-tiny" fontSize="10" fill="#6b3a1a">e⁻₂ LOW</text>
        {/* High-path */}
        <path d="M 70 22 L 100 22 L 100 16 L 130 16" fill="none" stroke="#6e3b1f" strokeWidth="1.4" />
        <rect x="130" y="6" width="50" height="22" rx="4" fill="#fbf3e0" stroke="#6e3b1f" />
        <text x="155" y="21" textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="10">Rieske</text>
        <path d="M 180 16 L 200 16" stroke="#6e3b1f" strokeWidth="1.4" />
        <rect x="200" y="6" width="40" height="22" rx="4" fill="#fbf3e0" stroke="#6e3b1f" />
        <text x="220" y="21" textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="10">c₁</text>
        <path d="M 240 16 L 258 16" stroke="#6e3b1f" strokeWidth="1.4" />
        <rect x="258" y="6" width="50" height="22" rx="4" fill="#c1355c" opacity="0.5"
              stroke="#9b2226" />
        <text x="283" y="21" textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="10" fill="#3a2e1f">cyt c</text>
        {/* Low-path */}
        <path d="M 70 30 L 100 30 L 100 60 L 130 60" fill="none"
              stroke="#6b3a1a" strokeWidth="1.4" strokeDasharray="3 3" />
        <rect x="130" y="50" width="50" height="22" rx="4" fill="#fbf3e0" stroke="#6b3a1a" />
        <text x="155" y="65" textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="10">bL→bH</text>
        <path d="M 180 60 L 200 60" stroke="#6b3a1a" strokeWidth="1.4" strokeDasharray="3 3" />
        <rect x="200" y="50" width="40" height="22" rx="4" fill="#fbf3e0" stroke="#6b3a1a" />
        <text x="220" y="65" textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="10">Qi</text>
        <path d="M 240 60 L 258 60" stroke="#6b3a1a" strokeWidth="1.4" strokeDasharray="3 3" />
        <rect x="258" y="50" width="50" height="22" rx="4" fill="#fbf3e0" stroke="#6b3a1a" />
        <text x="283" y="65" textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="10">Q→Q•⁻</text>
        {/* Bottom row: residue & ROS notes */}
        <text x="10" y="92" className="bio-pw-cof-label-tiny" fontSize="9" fill="#3a2e1f">
          {t('Bifurcation enforced by Rieske head movement.',
             'Bifurkation durch Rieske-Kopfbewegung erzwungen.')}
        </text>
        <text x="10" y="105" className="bio-pw-cof-label-tiny" fontSize="9" fill="#9b2226">
          {t('If LOW path stalls → Q•⁻ accumulates → ROS.',
             'Stockt LOW-Pfad → Q•⁻ akkumuliert → ROS.')}
        </text>
      </g>

      {/* === Inhibitor legend / annotation column (right) === */}
      <g transform="translate(840 410)" pointerEvents="none">
        <rect x="-6" y="-22" width="240" height="180" rx="8"
              fill="rgba(155,34,38,0.05)" stroke="#9b2226" strokeWidth="1"
              strokeDasharray="2 3" />
        <text x="0" y="-4" className="bio-pw-c3-detail-mod" fontSize="13">
          {t('Inhibitors', 'Inhibitoren')}
        </text>
        <text x="0" y="14" className="bio-pw-cof-label-tiny" fontSize="10" fill="#9b2226">
          ⊘ Stigmatellin (Qo)
        </text>
        <text x="0" y="26" className="bio-pw-cof-label-tiny" fontSize="9">
          {t('freezes Rieske head out (b-state)', 'fixiert Rieske-Kopf außen (b-Zustand)')}
        </text>
        <text x="0" y="44" className="bio-pw-cof-label-tiny" fontSize="10" fill="#9b2226">
          ⊘ Myxothiazol (Qo)
        </text>
        <text x="0" y="56" className="bio-pw-cof-label-tiny" fontSize="9">
          {t('blocks Qo near heme bL (c-state)', 'blockiert Qo nahe Häm bL (c-Zustand)')}
        </text>
        <text x="0" y="74" className="bio-pw-cof-label-tiny" fontSize="10" fill="#9b2226">
          ⊘ Antimycin A (Qi)
        </text>
        <text x="0" y="86" className="bio-pw-cof-label-tiny" fontSize="9">
          {t('binds Qi pocket, blocks bH → Qi e⁻ transfer',
             'bindet Qi, blockiert bH → Qi e⁻-Transfer')}
        </text>
        <text x="0" y="104" className="bio-pw-cof-label-tiny" fontSize="10" fill="#9b2226">
          ⊘ Atovaquone (Qo)
        </text>
        <text x="0" y="116" className="bio-pw-cof-label-tiny" fontSize="9">
          {t('antimalarial — selective Plasmodium bc₁',
             'Antimalariamittel — selektiv Plasmodium-bc₁')}
        </text>
        <text x="0" y="138" className="bio-pw-cof-label-tiny" fontSize="9" fill="#6e3b1f">
          {t('Bacterial bc₁ — simpler subunit set;',
             'Bakterielles bc₁ — einfacherer Untereinheit-Satz;')}
        </text>
        <text x="0" y="150" className="bio-pw-cof-label-tiny" fontSize="9" fill="#6e3b1f">
          {t('mitochondrial bc₁ — strict obligate dimer.',
             'mitochondriales bc₁ — strikter, obligater Dimer.')}
        </text>
      </g>

      {/* === E°' redox potential ladder (top-left, vertical) === */}
      <g transform="translate(40 80)" pointerEvents="none">
        <text x="0" y="0" className="bio-pw-c3-detail-mod" fontSize="11">E°' ladder</text>
        <line x1="2" y1="6" x2="2" y2="86" stroke="#3a2e1f" strokeWidth="1" />
        <text x="8" y="14" className="bio-pw-cof-label-tiny" fontSize="9">+0.28 [2Fe-2S]</text>
        <text x="8" y="26" className="bio-pw-cof-label-tiny" fontSize="9">+0.25 cyt c</text>
        <text x="8" y="38" className="bio-pw-cof-label-tiny" fontSize="9">+0.22 c₁</text>
        <text x="8" y="50" className="bio-pw-cof-label-tiny" fontSize="9">+0.05 bH</text>
        <text x="8" y="62" className="bio-pw-cof-label-tiny" fontSize="9" fill="#9b2226">−0.10 bL</text>
        <text x="8" y="78" className="bio-pw-cof-label-tiny" fontSize="9">QH₂/Q ≈ +0.08</text>
      </g>

      <g className="bio-pw-inspectable" onClick={inspect('complex-iii')}>
        <text x="550" y="42" textAnchor="middle" className="bio-pw-stage-title-svg">
          {t('Complex III — Cytochrome bc₁ dimer (Q-cycle close-up)',
             'Komplex III — Cytochrom bc₁-Dimer (Q-Zyklus-Detail)')}
        </text>
      </g>

      <MiniMap active="iii" x={880} y={55} />

      <g className="bio-pw-scale-bar" transform="translate(920 730)">
        <line x1="0" y1="0" x2="80" y2="0" />
        <line x1="0" y1="-4" x2="0" y2="4" />
        <line x1="80" y1="-4" x2="80" y2="4" />
        <text x="40" y="-7" textAnchor="middle">5 nm</text>
      </g>

      {/* ===== Inhibitor markers in situ ===== */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        {/* Stigmatellin at Qo (left) */}
        <g transform={`translate(${lX + lW - 30} ${memTop + 8})`}>
          <circle r="13" />
          <text className="inhib-glyph" textAnchor="middle" y="4">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="-26">Stigmatellin</text>
        </g>
        {/* Antimycin A at Qi (left) — with binding pose note */}
        <g transform={`translate(${lX + 30} ${memBot - 8})`}>
          <circle r="13" />
          <text className="inhib-glyph" textAnchor="middle" y="4">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="30">Antimycin A</text>
          <text className="inhib-label" textAnchor="middle" y="44" fontSize="9">
            blocks bH → Qi
          </text>
        </g>
        {/* Atovaquone at Qo (right monomer Qo, mirrored side) */}
        <g transform={`translate(${rX + 30} ${memTop + 8})`}>
          <circle r="13" />
          <text className="inhib-glyph" textAnchor="middle" y="4">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="-26">Atovaquone</text>
        </g>
        {/* Myxothiazol shown as offset marker near Qo (left) */}
        <g transform={`translate(${lX + lW - 56} ${memTop + 24})`}>
          <circle r="10" />
          <text className="inhib-glyph" textAnchor="middle" y="3" fontSize="11">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="22" fontSize="9">Myxothiazol</text>
        </g>
      </g>

      {/* ===== animated Q-cycle bifurcation (left monomer) ===== */}
      <g pointerEvents="none">
        {/* High-potential branch: Qo → Rieske → cyt c1 → cyt c */}
        <path id="ciii-anim-e-hi" className="bio-pw-anim-flow-path"
              d={`M ${lX + lW - 30} ${memTop + 8}
                  L ${lX + lW - 50} ${protTop + 56}
                  L ${lX + 60} ${protTop + 56}
                  L ${lX + 60} ${protTop - 8}`} />
        {/* Low-potential branch: Qo → bL → bH → Qi */}
        <path id="ciii-anim-e-lo" className="bio-pw-anim-flow-path"
              d={`M ${lX + lW - 30} ${memTop + 8}
                  L ${lX + lW / 2} ${memTop + 30}
                  L ${lX + lW / 2} ${memBot - 30}
                  L ${lX + 30} ${memBot - 8}`} />
        {[0, 2.6].map((delay, i) => (
          <circle key={`c3hi${i}`} r="3.6" className="bio-pw-anim-e-particle">
            <animateMotion dur="3.4s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ciii-anim-e-hi" />
            </animateMotion>
          </circle>
        ))}
        {[0.4, 3.0].map((delay, i) => (
          <circle key={`c3lo${i}`} r="3.6" className="bio-pw-anim-e-particle">
            <animateMotion dur="3.4s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ciii-anim-e-lo" />
            </animateMotion>
          </circle>
        ))}
        {/* H+ release into IMS at Qo (left + right) */}
        <path id="ciii-anim-h" className="bio-pw-anim-flow-path"
              d={`M ${lX + lW - 30} ${memTop} L ${lX + lW - 30} ${memTop - 38}`} />
        {[0, 1.0].map((delay, j) => (
          <text key={`c3h${j}`} className="bio-pw-anim-h-particle" textAnchor="middle">
            H⁺
            <animateMotion dur="2.0s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ciii-anim-h" />
            </animateMotion>
          </text>
        ))}
        <path id="ciii-anim-h-r" className="bio-pw-anim-flow-path"
              d={`M ${rX + 30} ${memTop} L ${rX + 30} ${memTop - 38}`} />
        {[0.5, 1.5].map((delay, j) => (
          <text key={`c3hr${j}`} className="bio-pw-anim-h-particle" textAnchor="middle">
            H⁺
            <animateMotion dur="2.0s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ciii-anim-h-r" />
            </animateMotion>
          </text>
        ))}
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(ComplexIIIDetailLayout);
