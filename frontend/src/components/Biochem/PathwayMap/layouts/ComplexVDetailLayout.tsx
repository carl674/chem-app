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
 * Stage 3 — ATP synthase (Complex V) close-up. Side view: F0 sits in the
 * inner membrane, F1 hangs into the matrix, γ shaft + b stator visible.
 *
 * Aggressive biological annotation pass: OSCP, F6, d, ε, δ subunits;
 * Glu58 of c-subunit; H+ water-wire zigzag in a-subunit; 120° rotational
 * step (open · loose · tight); ATP-synthase dimer mirror; IF1 inhibitor;
 * cristae rim curvature; Mg²⁺ at catalytic site; binding-change arrows;
 * P-loop residues (Lys162, Glu188, Thr163); DCCD inhibitor at c-ring;
 * ANT-mediated ATP/ADP exchange; non-catalytic α ATP site; γ phase hint;
 * Boyer/Walker Nobel note; ΔG ≈ +30 kJ/mol caption.
 */
function ComplexVDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // Membrane band coordinates
  const memTop = 220;
  const memBot = 300;

  // F0: a-subunit sits left of the c-ring
  const aX = 320;
  const aW = 60;

  // c-ring: 8 c-subunits drawn as small rectangles in a row
  const cRingX = 410;
  const cRingW = 230;
  const cCount = 8;

  // F1 head: ellipse below the membrane
  const f1Cx = 525;
  const f1Cy = 580;
  const f1Rx = 200;
  const f1Ry = 130;

  // γ rotor connects centre of c-ring to centre of F1 head
  const cRingCx = cRingX + cRingW / 2;

  return (
    <svg
      className="bio-pw-svg"
      viewBox="0 0 1000 800"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Compartment fills */}
      <rect x="0" y="0" width="1000" height={memTop} className="bio-pw-cm-ims" />
      <rect x="0" y={memBot} width="1000" height={800 - memBot} className="bio-pw-cm-matrix" />

      {/* Faint cristae curvature line + label (bg context) */}
      <g className="bio-pw-inspectable" onClick={inspect('complex-v')} opacity="0.55">
        <path
          d="M -20 250 Q 250 215 500 248 T 1020 252"
          fill="none"
          stroke="#6e3b1f"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <text x="640" y="186" fontFamily="Georgia, serif" fontSize="10" fill="#6e3b1f" fontStyle="italic">
          {t(
            'ATP synthase dimers induce cristae rim curvature',
            'ATP-Synthase-Dimere erzwingen Cristae-Randkrümmung',
          )}
        </text>
      </g>

      {/* Compartment labels */}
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

      {/* Phospholipid bilayer in the gaps left/right of the complex */}
      <g className="bio-pw-cm-bilayer">
        {Array.from({ length: 18 }).map((_, i) => {
          const x = 18 + i * 18;
          if (x > 280 && x < 660) return null;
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
        {Array.from({ length: 22 }).map((_, i) => {
          const x = 700 + i * 14;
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

      {/* H+ in IMS */}
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-ims">
        {[
          [60, 140], [110, 100], [180, 130], [240, 90],
          [300, 140], [380, 110], [450, 100], [520, 130],
          [600, 100], [680, 130], [740, 90], [820, 130], [890, 100], [950, 130],
        ].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>
      {/* H+ in matrix (sparse) */}
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-matrix">
        {[[120, 660], [240, 690], [400, 720], [780, 690], [880, 660]].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>

      {/* === Faint mirror outline of partner ATPase (dimerization hint) === */}
      <g className="bio-pw-inspectable" onClick={inspect('complex-v')} opacity="0.28">
        {/* mirrored a + c-ring on the right side of the bilayer */}
        <rect x={760} y={memTop - 4} width={aW} height={memBot - memTop + 8} rx="4"
              fill="none" stroke="#7a5b8a" strokeWidth="1.4" />
        <rect x={830} y={memTop - 4} width={130} height={memBot - memTop + 8} rx="6"
              fill="none" stroke="#7a5b8a" strokeWidth="1.4" />
        {/* mirrored F1 head dangling into matrix */}
        <ellipse cx={895} cy={f1Cy - 30} rx={120} ry={80}
                 fill="none" stroke="#7a5b8a" strokeWidth="1.4" strokeDasharray="2 3" />
        <line x1={895} y1={memBot} x2={895} y2={f1Cy - 30}
              stroke="#7a5b8a" strokeWidth="1.2" strokeDasharray="2 3" />
        <text x={895} y={f1Cy + 78} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fill="#7a5b8a" fontStyle="italic">
          <tspan x={895} dy="0">{t('partner ATP synthase', 'Partner-ATP-Synthase')}</tspan>
          <tspan x={895} dy="11">{t('(dimer)', '(Dimer)')}</tspan>
        </text>
      </g>

      {/* === F0 a-subunit (clickable) === */}
      <g className="bio-pw-inspectable" onClick={inspect('atp-a-subunit')}>
        <rect x={aX} y={memTop - 4} width={aW} height={memBot - memTop + 8}
              rx="4" className="bio-pw-complex-body bio-pw-cATP-a" />
        <text x={aX + aW / 2} y={memTop - 10} textAnchor="middle" className="bio-pw-atp-detail-label">a</text>
        {/* IMS half-channel mouth */}
        <line x1={aX + aW - 6} y1={memTop + 12} x2={aX + aW + 12} y2={memTop + 12} className="bio-pw-cm-arrow-line" />
        <polygon points={`${aX + aW + 12},${memTop + 8} ${aX + aW + 22},${memTop + 12} ${aX + aW + 12},${memTop + 16}`}
                 className="bio-pw-cm-arrow-head" />
        <text x={aX - 4} y={memTop + 17} textAnchor="end" className="bio-pw-atp-channel-label">
          {t('IMS half-channel', 'IMS-Halbkanal')}
        </text>
        {/* Matrix half-channel mouth */}
        <line x1={aX + aW + 12} y1={memBot - 12} x2={aX + aW - 6} y2={memBot - 12} className="bio-pw-cm-arrow-line" />
        <polygon points={`${aX + aW - 6},${memBot - 16} ${aX + aW - 16},${memBot - 12} ${aX + aW - 6},${memBot - 8}`}
                 className="bio-pw-cm-arrow-head" />

        {/* H+-binding water-wire zigzag inside a-subunit (between half-channels) */}
        <polyline
          points={`${aX + 18},${memTop + 16}
                   ${aX + 30},${memTop + 26}
                   ${aX + 18},${memTop + 36}
                   ${aX + 30},${memTop + 46}
                   ${aX + 18},${memTop + 56}
                   ${aX + 30},${memBot - 22}
                   ${aX + 18},${memBot - 12}`}
          fill="none"
          stroke="#3a76a6"
          strokeWidth="1.4"
          strokeDasharray="2 2"
          opacity="0.85"
        />
        <text x={aX - 4} y={memBot + 4} textAnchor="end"
              fontFamily="Georgia, serif" fontSize="9" fill="#3a76a6" fontStyle="italic">
          {t('H₂O wire', 'H₂O-Kette')}
        </text>
        <text x={aX + aW / 2} y={memBot + 16} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f">
          {t('Matrix half-channel', 'Matrix-Halbkanal')}
        </text>
      </g>

      {/* === F0 c-ring (clickable as one group) === */}
      <g className="bio-pw-inspectable bio-pw-atp-cring-group" onClick={inspect('atp-c-ring')}>
        <rect x={cRingX} y={memTop - 4} width={cRingW} height={memBot - memTop + 8}
              rx="6" className="bio-pw-complex-body bio-pw-cATP-cring" />
        {Array.from({ length: cCount }).map((_, i) => {
          const cx = cRingX + (cRingW / cCount) * (i + 0.5);
          return (
            <g key={i}>
              <line x1={cx + (cRingW / cCount) / 2} y1={memTop + 2}
                    x2={cx + (cRingW / cCount) / 2} y2={memBot - 2}
                    className="bio-pw-subunit-line" />
              <text x={cx} y={(memTop + memBot) / 2 + 4} textAnchor="middle"
                    className="bio-pw-atp-detail-c">c</text>
              {/* Glu58 (essential proton-binding carboxylate) — small dot + tag */}
              <circle cx={cx} cy={memBot - 14} r="2.2" fill="#e8576a" />
            </g>
          );
        })}
        {/* one labelled Glu58 above-the-fold */}
        <text x={cRingX + (cRingW / cCount) * 4.5} y={memBot + 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8.5" fontStyle="italic" fill="#e8576a">
          <tspan x={cRingX + (cRingW / cCount) * 4.5} dy="0">Glu58 (·)</tspan>
          <tspan x={cRingX + (cRingW / cCount) * 4.5} dy="10">
            {t('essential carboxylate / c-subunit', 'essentielles Carboxylat / c-UE')}
          </tspan>
        </text>
        <text x={cRingCx} y={memTop - 10} textAnchor="middle" className="bio-pw-atp-detail-label">
          c-ring (8×)
        </text>
      </g>

      {/* === γ rotor (clickable) — 3 phase echoes hint asymmetric rotation === */}
      <g className="bio-pw-inspectable" onClick={inspect('atp-gamma')}>
        <line x1={cRingCx} y1={memBot} x2={f1Cx} y2={f1Cy}
              className="bio-pw-atp-detail-gamma" />
        {/* phase ghosts: γ at 0°, 120°, 240° (faint) */}
        <line x1={cRingCx} y1={memBot} x2={f1Cx - 38} y2={f1Cy + 6}
              stroke="#3a2e1f" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.35" />
        <line x1={cRingCx} y1={memBot} x2={f1Cx + 38} y2={f1Cy + 6}
              stroke="#3a2e1f" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.35" />
        <text x={cRingCx + 10} y={memBot + 50} className="bio-pw-atp-channel-label">γ</text>
        {/* ε regulator clinging to γ at base */}
        <ellipse cx={cRingCx + 6} cy={memBot + 28} rx="14" ry="9"
                 fill="#fbf3e0" stroke="#4a6b34" strokeWidth="1.2" />
        <text x={cRingCx + 6} y={memBot + 31} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="10" fill="#4a6b34" fontStyle="italic">ε</text>
        <text x={cRingCx + 26} y={memBot + 32}
              fontFamily="Georgia, serif" fontSize="9" fill="#4a6b34">
          {t('(regulatory)', '(regulatorisch)')}
        </text>
        {/* δ subunit between γ and F1 */}
        <circle cx={f1Cx - 12} cy={f1Cy + 6} r="6" fill="#fbf3e0" stroke="#6e3b1f" strokeWidth="1.2" />
        <text x={f1Cx - 12} y={f1Cy + 9} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f">δ</text>
      </g>

      {/* === b₂ stator (clickable) — extends to OSCP at top of F1 === */}
      <g className="bio-pw-inspectable" onClick={inspect('atp-b-stator')}>
        <path
          d={`M ${aX + aW / 2} ${memTop - 6}
              C ${aX - 60} ${memTop - 80}, ${f1Cx + f1Rx + 40} ${memTop - 80},
                ${f1Cx + f1Rx + 8} ${f1Cy - 10}`}
          className="bio-pw-atp-detail-stator"
        />
        <text x={aX - 90} y={memTop - 50} className="bio-pw-atp-channel-label">b₂ / OSCP</text>
        {/* F6 + d small annotations along the stator */}
        <text x={aX + 30} y={memTop - 90}
              fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f" fontStyle="italic">F6</text>
        <text x={f1Cx + 80} y={memTop - 90}
              fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f" fontStyle="italic">d</text>
      </g>

      {/* === OSCP cap on top of F1 head connecting to b₂ stator === */}
      <g className="bio-pw-inspectable" onClick={inspect('atp-b-stator')}>
        <ellipse cx={f1Cx + 30} cy={f1Cy - f1Ry - 8} rx="34" ry="11"
                 fill="#fbf3e0" stroke="#6e3b1f" strokeWidth="1.4" />
        <text x={f1Cx + 30} y={f1Cy - f1Ry - 5} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="10" fill="#6e3b1f" fontStyle="italic">
          OSCP
        </text>
        {/* short connector down to F1 ellipse */}
        <line x1={f1Cx + 30} y1={f1Cy - f1Ry + 2} x2={f1Cx + 30} y2={f1Cy - f1Ry + 14}
              stroke="#6e3b1f" strokeWidth="1.2" />
      </g>

      {/* === F1 head (α₃β₃ hexamer) === */}
      <g className="bio-pw-atp-detail-f1">
        <ellipse cx={f1Cx} cy={f1Cy} rx={f1Rx} ry={f1Ry}
                 className="bio-pw-complex-body bio-pw-cATP-f1" />

        {/* 6 α/β subunits arranged in front-back hexagonal layout */}
        {/* Front row (3 visible): α — β — α */}
        <g className="bio-pw-inspectable" onClick={inspect('atp-alpha')}>
          <ellipse cx={f1Cx - 110} cy={f1Cy + 30} rx="62" ry="50" className="bio-pw-atp-detail-alpha" />
          <text x={f1Cx - 110} y={f1Cy + 36} textAnchor="middle" className="bio-pw-atp-sub">α</text>
          {/* non-catalytic ATP site annotation */}
          <text x={f1Cx - 110} y={f1Cy + 56} textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="8" fill="#6e3b1f" fontStyle="italic">
            ATP (non-cat.)
          </text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('atp-beta')}>
          <ellipse cx={f1Cx} cy={f1Cy + 50} rx="65" ry="55"
                   className="bio-pw-atp-detail-beta bio-pw-anim-beta-1" />
          <text x={f1Cx} y={f1Cy + 58} textAnchor="middle" className="bio-pw-atp-sub">β</text>
          <text x={f1Cx} y={f1Cy + 76} textAnchor="middle" className="bio-pw-atp-detail-state">tight</text>
          {/* Mg²⁺ at catalytic site + P-loop residues */}
          <circle cx={f1Cx - 18} cy={f1Cy + 44} r="6" fill="#e8576a" opacity="0.85" />
          <text x={f1Cx - 18} y={f1Cy + 47} textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="8" fill="#fbf3e0" fontWeight="bold">Mg²⁺</text>
          <text x={f1Cx + 32} y={f1Cy + 24} fontFamily="Georgia, serif" fontSize="7" fill="#3a2e1f">Lys162</text>
          <text x={f1Cx + 32} y={f1Cy + 32} fontFamily="Georgia, serif" fontSize="7" fill="#3a2e1f">Glu188</text>
          <text x={f1Cx + 32} y={f1Cy + 40} fontFamily="Georgia, serif" fontSize="7" fill="#3a2e1f">Thr163</text>
          {/* binding-change conformational arrow inside β */}
          <path d={`M ${f1Cx - 36} ${f1Cy + 30} a 20 20 0 1 1 36 8`}
                fill="none" stroke="#4a6b34" strokeWidth="1.1" />
          <polygon points={`${f1Cx},${f1Cy + 36} ${f1Cx + 6},${f1Cy + 40} ${f1Cx - 1},${f1Cy + 44}`}
                   fill="#4a6b34" />
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('atp-alpha')}>
          <ellipse cx={f1Cx + 110} cy={f1Cy + 30} rx="62" ry="50" className="bio-pw-atp-detail-alpha" />
          <text x={f1Cx + 110} y={f1Cy + 36} textAnchor="middle" className="bio-pw-atp-sub">α</text>
        </g>

        {/* Back row (visible from above): β — α — β */}
        <g className="bio-pw-inspectable" onClick={inspect('atp-beta')}>
          <ellipse cx={f1Cx - 80} cy={f1Cy - 50} rx="48" ry="40"
                   className="bio-pw-atp-detail-beta bio-pw-anim-beta-2" />
          <text x={f1Cx - 80} y={f1Cy - 46} textAnchor="middle" className="bio-pw-atp-sub">β</text>
          <text x={f1Cx - 80} y={f1Cy - 30} textAnchor="middle" className="bio-pw-atp-detail-state">loose</text>
          {/* curved binding-change arrow */}
          <path d={`M ${f1Cx - 100} ${f1Cy - 60} q 22 -14 40 0`}
                fill="none" stroke="#4a6b34" strokeWidth="1.1" />
          <polygon points={`${f1Cx - 60},${f1Cy - 60} ${f1Cx - 54},${f1Cy - 56} ${f1Cx - 60},${f1Cy - 52}`}
                   fill="#4a6b34" />
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('atp-alpha')}>
          <ellipse cx={f1Cx} cy={f1Cy - 65} rx="46" ry="38" className="bio-pw-atp-detail-alpha" />
          <text x={f1Cx} y={f1Cy - 60} textAnchor="middle" className="bio-pw-atp-sub">α</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('atp-beta')}>
          <ellipse cx={f1Cx + 80} cy={f1Cy - 50} rx="48" ry="40"
                   className="bio-pw-atp-detail-beta bio-pw-anim-beta-3" />
          <text x={f1Cx + 80} y={f1Cy - 46} textAnchor="middle" className="bio-pw-atp-sub">β</text>
          <text x={f1Cx + 80} y={f1Cy - 30} textAnchor="middle" className="bio-pw-atp-detail-state">open</text>
          {/* curved binding-change arrow */}
          <path d={`M ${f1Cx + 100} ${f1Cy - 60} q -22 -14 -40 0`}
                fill="none" stroke="#4a6b34" strokeWidth="1.1" />
          <polygon points={`${f1Cx + 60},${f1Cy - 60} ${f1Cx + 54},${f1Cy - 56} ${f1Cx + 60},${f1Cy - 52}`}
                   fill="#4a6b34" />
        </g>

        {/* Rotation hint inside F1 */}
        <g className="bio-pw-atp-rotate-hint">
          <path d={`M ${f1Cx - 130} ${f1Cy + 8} a 130 70 0 0 1 260 0`} />
          <polygon points={`${f1Cx + 128},${f1Cy + 5} ${f1Cx + 138},${f1Cy + 10} ${f1Cx + 128},${f1Cy + 15}`} />
          <text x={f1Cx} y={f1Cy + 4} textAnchor="middle" className="bio-pw-atp-detail-rot">⟳ 120° / step</text>
        </g>
      </g>

      {/* === 120° rotational step indicator (binding-change cycle) === */}
      <g className="bio-pw-inspectable" onClick={inspect('complex-v')} transform={`translate(${f1Cx + 280} ${f1Cy})`}>
        <circle r="42" fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="1.2" />
        {/* 0° tick (top) */}
        <line x1="0" y1="-42" x2="0" y2="-50" stroke="#3a2e1f" strokeWidth="1.4" />
        <text x="0" y="-54" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">0°</text>
        <text x="0" y="-66" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f" fontStyle="italic">open</text>
        {/* 120° (bottom-right) */}
        <line x1={Math.cos(Math.PI / 6) * 42} y1={Math.sin(Math.PI / 6) * 42}
              x2={Math.cos(Math.PI / 6) * 50} y2={Math.sin(Math.PI / 6) * 50}
              stroke="#3a2e1f" strokeWidth="1.4" />
        <text x={Math.cos(Math.PI / 6) * 60} y={Math.sin(Math.PI / 6) * 60 + 3}
              textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">120°</text>
        <text x={Math.cos(Math.PI / 6) * 60} y={Math.sin(Math.PI / 6) * 60 + 14}
              textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f" fontStyle="italic">loose</text>
        {/* 240° (bottom-left) */}
        <line x1={-Math.cos(Math.PI / 6) * 42} y1={Math.sin(Math.PI / 6) * 42}
              x2={-Math.cos(Math.PI / 6) * 50} y2={Math.sin(Math.PI / 6) * 50}
              stroke="#3a2e1f" strokeWidth="1.4" />
        <text x={-Math.cos(Math.PI / 6) * 60} y={Math.sin(Math.PI / 6) * 60 + 3}
              textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">240°</text>
        <text x={-Math.cos(Math.PI / 6) * 60} y={Math.sin(Math.PI / 6) * 60 + 14}
              textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f" fontStyle="italic">tight</text>
        {/* circular arrow */}
        <path d="M -28 -10 a 30 30 0 1 0 56 0" fill="none" stroke="#4a6b34" strokeWidth="1.4" />
        <polygon points="28,-10 34,-6 26,-2" fill="#4a6b34" />
        <text x="0" y="6" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">
          binding-
        </text>
        <text x="0" y="17" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f">
          change
        </text>
        <text x="0" y="-86" textAnchor="middle" fontFamily="Georgia, serif" fontSize="10" fill="#6e3b1f" fontWeight="bold">
          {t('120° catalytic cycle', '120°-Katalysezyklus')}
        </text>
      </g>

      {/* === IF1 inhibitor protein hint near F1 (apoptosis defense) === */}
      <g className="bio-pw-inspectable" onClick={inspect('complex-v')}>
        <path d={`M ${f1Cx + 165} ${f1Cy + 90}
                  q 16 -12 30 4
                  q 6 14 -8 26
                  q -18 8 -28 -10
                  q -6 -10 6 -20 z`}
              fill="#e8576a" opacity="0.45" stroke="#6e3b1f" strokeWidth="1.1" />
        <text x={f1Cx + 178} y={f1Cy + 112} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f" fontWeight="bold">IF1</text>
        <text x={f1Cx + 215} y={f1Cy + 132} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8.5" fill="#6e3b1f" fontStyle="italic">
          <tspan x={f1Cx + 215} dy="0">{t('apoptosis defense', 'Apoptose-Schutz')}</tspan>
          <tspan x={f1Cx + 215} dy="11">{t('blocks reverse hydrolysis', 'blockt Rückwärts-Hydrolyse')}</tspan>
        </text>
      </g>

      {/* H+ flow arrow IMS → c-ring → matrix (bidirectional indicator) */}
      <g className="bio-pw-cm-pump bio-pw-cm-pump-down">
        <line x1={cRingCx} y1={memTop - 8} x2={cRingCx} y2={memBot + 8} className="bio-pw-cm-arrow-line" />
        <polygon points={`${cRingCx - 5},${memBot} ${cRingCx + 5},${memBot} ${cRingCx},${memBot + 12}`}
                 className="bio-pw-cm-arrow-head" />
        {/* faint upward arrowhead = reverse hydrolysis direction */}
        <polygon points={`${cRingCx - 5},${memTop} ${cRingCx + 5},${memTop} ${cRingCx},${memTop - 12}`}
                 fill="#6e3b1f" opacity="0.4" />
        <text x={cRingCx + 12} y={memTop + 14} className="bio-pw-cm-pump-label">H⁺</text>
        <text x={cRingCx + 90} y={memTop - 22}
              fontFamily="Georgia, serif" fontSize="8" fill="#6e3b1f" fontStyle="italic">
          {t('synthesis ↓ / hydrolysis ↑', 'Synthese ↓ / Hydrolyse ↑')}
        </text>
      </g>

      {/* Substrate inputs / outputs at the F1 head */}
      <g className="bio-pw-cm-substrate">
        <text x={f1Cx - 250} y={f1Cy + 30} textAnchor="end" className="bio-pw-cm-substrate-text">
          ADP + Pᵢ
        </text>
        <line x1={f1Cx - 245} y1={f1Cy + 26} x2={f1Cx - 175} y2={f1Cy + 26} className="bio-pw-cm-arrow-line" />
        <polygon points={`${f1Cx - 175},${f1Cy + 22} ${f1Cx - 165},${f1Cy + 26} ${f1Cx - 175},${f1Cy + 30}`}
                 className="bio-pw-cm-arrow-head" />

        <text x={f1Cx + 250} y={f1Cy + 30} textAnchor="start" className="bio-pw-cm-substrate-acc">
          ATP
        </text>
        <line x1={f1Cx + 175} y1={f1Cy + 26} x2={f1Cx + 245} y2={f1Cy + 26} className="bio-pw-cm-arrow-line" />
        <polygon points={`${f1Cx + 245},${f1Cy + 22} ${f1Cx + 255},${f1Cy + 26} ${f1Cx + 245},${f1Cy + 30}`}
                 className="bio-pw-cm-arrow-head" />

        {/* ANT — ATP/ADP exchange annotation, matrix-side */}
        <g pointerEvents="none">
          <line x1={f1Cx + 250} y1={f1Cy + 50} x2={f1Cx + 250} y2={f1Cy + 100}
                stroke="#6e3b1f" strokeWidth="1.1" strokeDasharray="3 3" />
          <polygon points={`${f1Cx + 246},${f1Cy + 100} ${f1Cx + 254},${f1Cy + 100} ${f1Cx + 250},${f1Cy + 110}`}
                   fill="#6e3b1f" />
          <text x={f1Cx + 256} y={f1Cy + 76}
                fontFamily="Georgia, serif" fontSize="9" fill="#6e3b1f" fontStyle="italic">
            ANT
          </text>
          <text x={f1Cx + 256} y={f1Cy + 88}
                fontFamily="Georgia, serif" fontSize="8" fill="#6e3b1f">
            {t('ATP/ADP antiport', 'ATP/ADP-Antiport')}
          </text>
          <text x={f1Cx + 256} y={f1Cy + 100}
                fontFamily="Georgia, serif" fontSize="8" fill="#6e3b1f">
            {t('matrix → IMS', 'Matrix → IMS')}
          </text>
        </g>
      </g>

      {/* Stoichiometry caption (clarified math) */}
      <g className="bio-pw-cm-summary" transform="translate(20 760)">
        <text x="0" y="0" fontFamily="Georgia, serif" fontSize="11" fill="#3a2e1f">
          {t(
            '8 c × H⁺ per turn  ÷  3 β × ATP per turn  =  8/3 ≈ 2.67 H⁺ / ATP   |   ΔG ≈ +30 kJ·mol⁻¹ per ATP synthesized',
            '8 c × H⁺ pro Drehung  ÷  3 β × ATP pro Drehung  =  8/3 ≈ 2,67 H⁺ / ATP   |   ΔG ≈ +30 kJ·mol⁻¹ pro ATP-Synthese',
          )}
        </text>
        <text x="0" y="14" fontFamily="Georgia, serif" fontSize="9" fontStyle="italic" fill="#6e3b1f">
          {t(
            'Boyer (binding-change) & Walker (X-ray crystallography of F1) — Nobel Prize, Chemistry 1997',
            'Boyer (Bindungswechsel) & Walker (Röntgenstruktur von F1) — Nobelpreis Chemie 1997',
          )}
        </text>
      </g>

      {/* Title overlay */}
      <text x="500" y="40" textAnchor="middle" className="bio-pw-stage-title-svg">
        {t('Complex V — ATP Synthase (close-up)', 'Komplex V — ATP-Synthase (Detail)')}
      </text>

      {/* Mini-map (you are here) */}
      <MiniMap active="v" x={780} y={55} />

      {/* Scale bar — 5 nm */}
      <g className="bio-pw-scale-bar" transform="translate(820 770)">
        <line x1="0" y1="0" x2="80" y2="0" />
        <line x1="0" y1="-4" x2="0" y2="4" />
        <line x1="80" y1="-4" x2="80" y2="4" />
        <text x="40" y="-7" textAnchor="middle">5 nm</text>
      </g>

      {/* ===== Phase 4: inhibitor — Oligomycin at c-ring ===== */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        <g transform={`translate(${cRingCx} ${(memTop + memBot) / 2})`}>
          <circle r="14" />
          <text className="inhib-glyph" textAnchor="middle" y="4">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="-22">Oligomycin</text>
          <text className="inhib-label" textAnchor="middle" y={memBot - (memTop + memBot) / 2 + 22}>
            (binds c-ring)
          </text>
        </g>
      </g>

      {/* ===== DCCD inhibitor at c-ring (covalent, on Glu58) ===== */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        <g transform={`translate(${cRingX + 24} ${(memTop + memBot) / 2})`}>
          <circle r="11" />
          <text className="inhib-glyph" textAnchor="middle" y="3.5">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="-18">DCCD</text>
          <text className="inhib-label" textAnchor="middle" y="32" fontStyle="italic">
            {t('covalent → Glu58', 'kovalent → Glu58')}
          </text>
          <text className="inhib-label" textAnchor="middle" y="44" fontSize="8">
            {t('DiCyclohexyl-CarbodiImide', 'Dicyclohexylcarbodiimid')}
          </text>
        </g>
      </g>

      {/* ===== Phase 1: animated H⁺ flow through F0 ===== */}
      <g pointerEvents="none">
        <path id="cv-anim-h-f0" className="bio-pw-anim-flow-path"
              d={`M ${aX + aW + 18} ${memTop - 6}
                  L ${aX + aW + 18} ${memTop + 12}
                  L ${aX + aW - 6} ${memTop + 12}
                  L ${aX + aW - 6} ${memBot - 12}
                  L ${aX + aW + 18} ${memBot - 12}
                  L ${aX + aW + 18} ${memBot + 6}`} />
        {[0, 0.7, 1.4].map((delay, j) => (
          <text key={`hf0${j}`} className="bio-pw-anim-h-particle" textAnchor="middle">
            H⁺
            <animateMotion dur="2.1s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#cv-anim-h-f0" />
            </animateMotion>
          </text>
        ))}
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(ComplexVDetailLayout);
