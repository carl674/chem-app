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
 * Action Potential — schoolbook spread (1400 × 900).
 *
 * Layout:
 *   • Top band  (y  40 –  380): cross-section of a myelinated axon, 5 sheaths
 *     and 4 nodes of Ranvier. Saltatory conduction shown with hopping arrows;
 *     leftmost node depolarising (Na⁺ inrush), middle node repolarising
 *     (K⁺ efflux), right nodes resting.
 *   • Mid band  (y 400 – 650): voltage trace coordinate plot. Time 0–10 ms
 *     vs voltage −90 to +50 mV. Threshold (−55), peak (+30), Nernst E_Na/E_K
 *     reference lines. Channel-state inset glyphs above each phase, refractory
 *     bands, all-or-nothing sub-threshold dashed trace, strength-duration mini.
 *   • Low band  (y 670 – 870): zoomed node of Ranvier with Nav1.6 (4 domains,
 *     S4 sensors, ball-and-chain inactivation gate) and Kv (4 subunits)
 *     channel models, kinetic state diagrams, TTX/TEA/4-AP/lidocaine markers.
 *   • Right rail (x 1050 – 1380): Hodgkin-Huxley equations, conduction
 *     velocity table, refractory and all-or-nothing notes, cable theory.
 */
function ActionPotentialLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);
  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ---------- Top band geometry: myelinated axon ----------
  const axonY = 220;          // axon centerline
  const axonHalf = 36;        // half-height of axon tube
  const axonTop = axonY - axonHalf;
  const axonBot = axonY + axonHalf;
  const axonLeft = 60;
  const axonRight = 1020;

  // 5 myelin sheaths separated by 4 nodes of Ranvier
  const sheathW = 160;
  const nodeW = 30;
  const sheaths: Array<{ x: number; w: number }> = [];
  const nodes: Array<{ x: number; cx: number }> = [];
  {
    let cursor = axonLeft;
    for (let i = 0; i < 5; i++) {
      sheaths.push({ x: cursor, w: sheathW });
      cursor += sheathW;
      if (i < 4) {
        nodes.push({ x: cursor, cx: cursor + nodeW / 2 });
        cursor += nodeW;
      }
    }
    // make right edge align
  }

  // Phase per node (left → right): depolarisation, repolarisation, resting, resting
  type NodePhase = 'depol' | 'repol' | 'rest';
  const nodePhases: NodePhase[] = ['depol', 'repol', 'rest', 'rest'];

  // ---------- Voltage-trace coordinate frame ----------
  const plotX0 = 80;        // x of t=0 ms
  const plotX1 = 880;       // x of t=10 ms
  const plotW = plotX1 - plotX0;
  const plotY0 = 410;       // top edge of plot (corresponds to +50 mV)
  const plotY1 = 640;       // bottom edge (corresponds to -90 mV)
  const plotH = plotY1 - plotY0;

  // mV → y
  const mv2y = (mv: number) => plotY0 + ((50 - mv) / 140) * plotH;
  // ms → x
  const ms2x = (ms: number) => plotX0 + (ms / 10) * plotW;

  // Voltage waveform sample points (resting → stim → peak → repol → undershoot → return)
  // These are crafted to read like a textbook AP, not a real H-H simulation.
  const apSamples: Array<[number, number]> = [
    [0.0, -70], [0.5, -70], [0.9, -70], [1.0, -68],   // resting + stimulus arrival
    [1.2, -60], [1.4, -55],                            // approaching threshold
    [1.55, -50], [1.7, -35], [1.85, -10], [2.0, 18],   // rapid depolarisation
    [2.15, 30],                                        // peak
    [2.3, 25], [2.5, 10], [2.7, -10], [2.9, -30],
    [3.1, -50], [3.3, -65], [3.5, -72],                // repolarisation
    [3.8, -78], [4.2, -80], [4.6, -78], [5.0, -76],    // hyperpolarisation undershoot
    [5.6, -73], [6.2, -71], [7.0, -70], [8.0, -70], [10.0, -70],
  ];
  const apPath = apSamples
    .map(([ms, mv], i) => `${i === 0 ? 'M' : 'L'} ${ms2x(ms).toFixed(2)} ${mv2y(mv).toFixed(2)}`)
    .join(' ');

  // Sub-threshold dashed (all-or-nothing demonstration): stimulus barely lifts trace
  const subSamples: Array<[number, number]> = [
    [0.0, -70], [0.9, -70], [1.0, -68], [1.2, -64], [1.4, -60],
    [1.6, -62], [1.9, -66], [2.3, -69], [3.0, -70], [10.0, -70],
  ];
  const subPath = subSamples
    .map(([ms, mv], i) => `${i === 0 ? 'M' : 'L'} ${ms2x(ms).toFixed(2)} ${mv2y(mv).toFixed(2)}`)
    .join(' ');

  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ===================== Page title ===================== */}
      <text x="700" y="28" textAnchor="middle" className="bio-pw-stage-title-svg">
        {t('Action Potential — propagation, voltage trace & ion channels',
           'Aktionspotential — Fortleitung, Spannungsverlauf & Ionenkanäle')}
      </text>
      <text x="700" y="46" textAnchor="middle"
            fontFamily="Georgia, serif" fontStyle="italic" fontSize="11" fill="#6e3b1f">
        {t('Hodgkin & Huxley · saltatory conduction · all-or-nothing principle',
           'Hodgkin & Huxley · saltatorische Erregungsleitung · Alles-oder-Nichts-Prinzip')}
      </text>

      {/* Decorative thin horizontal rule under title */}
      <line x1="60" y1="58" x2="1340" y2="58" stroke="#6e3b1f" strokeWidth="0.6"
            strokeDasharray="2 3" opacity="0.55" />

      {/* ============================================================
       *  TOP BAND — myelinated axon cross-section
       * ============================================================ */}
      <text x="80" y="80" fontFamily="Georgia, serif" fontStyle="italic"
            fontSize="11" fill="#3a2e1f" fontWeight="bold">
        1 · {t('Myelinated axon — saltatory conduction',
                'Myelinisiertes Axon — saltatorische Leitung')}
      </text>

      {/* Axon membrane: two horizontal ink lines */}
      <g className="bio-pw-inspectable" onClick={inspect('axon')}>
        <rect x={axonLeft} y={axonTop} width={axonRight - axonLeft} height={axonBot - axonTop}
              fill="#fdf3d6" stroke="none" />
        <line x1={axonLeft} y1={axonTop} x2={axonRight} y2={axonTop}
              stroke="#3a2e1f" strokeWidth="1.6" />
        <line x1={axonLeft} y1={axonBot} x2={axonRight} y2={axonBot}
              stroke="#3a2e1f" strokeWidth="1.6" />
        <text x={axonLeft - 6} y={axonY + 3} textAnchor="end"
              fontFamily="Georgia, serif" fontSize="10" fontStyle="italic"
              fill="#3a2e1f">axon</text>
      </g>

      {/* Pulse-zone glow around the active (depolarising) node */}
      <g pointerEvents="none">
        <ellipse cx={nodes[0].cx} cy={axonY} rx="48" ry={axonHalf + 14}
                 className="bio-pw-axon-pulse-zone" />
      </g>

      {/* Myelin sheaths */}
      {sheaths.map((s, i) => {
        const cx = s.x + s.w / 2;
        const sheathTop = axonTop - 22;
        const sheathBot = axonBot + 22;
        return (
          <g key={`sheath-${i}`} className="bio-pw-inspectable" onClick={inspect('myelin')}>
            {/* outer wrap */}
            <rect x={s.x} y={sheathTop} width={s.w} height={sheathBot - sheathTop}
                  rx="22" ry={axonHalf + 22} className="bio-pw-myelin" />
            {/* concentric inner wrap lines (Schwann cell layers) */}
            {[0.65, 0.8, 0.9].map((f, j) => (
              <rect
                key={`wrap-${j}`}
                x={s.x + (1 - f) * s.w * 0.5}
                y={axonY - axonHalf - (axonHalf + 22) * f * 0.6}
                width={s.w * f}
                height={(axonHalf + 22) * f * 1.2}
                rx={axonHalf * f}
                fill="none" stroke="#b8b09a" strokeWidth="0.6" opacity="0.55"
              />
            ))}
            {/* Schwann cell nucleus bump on every other sheath */}
            {i % 2 === 0 && (
              <ellipse cx={cx} cy={sheathTop + 8} rx="10" ry="5"
                       fill="#e3d3a8" stroke="#8a7a5a" strokeWidth="0.6" />
            )}
            {i === 0 && (
              <text x={cx} y={sheathTop - 6} textAnchor="middle"
                    fontFamily="Georgia, serif" fontSize="9" fontStyle="italic"
                    fill="#6e3b1f">
                {t('myelin sheath (Schwann cell)', 'Myelinscheide (Schwann-Zelle)')}
              </text>
            )}
          </g>
        );
      })}

      {/* Nodes of Ranvier — each with phase-specific channel cluster */}
      {nodes.map((n, i) => {
        const phase = nodePhases[i];
        const phaseLabel =
          phase === 'depol'
            ? t('depolarisation', 'Depolarisation')
            : phase === 'repol'
              ? t('repolarisation', 'Repolarisation')
              : t('resting / after-hyperpolarisation', 'Ruhe / Nachhyperpolarisation');
        return (
          <g key={`node-${i}`}>
            {/* Node membrane segment (gap in myelin) */}
            <g className="bio-pw-inspectable" onClick={inspect('node-of-ranvier')}>
              <rect x={n.x} y={axonTop - 4} width={nodeW} height={(axonBot + 4) - (axonTop - 4)}
                    fill="#f6e0c9" stroke="none" opacity="0.7" />
              <line x1={n.x} y1={axonTop} x2={n.x + nodeW} y2={axonTop}
                    stroke="#3a2e1f" strokeWidth="1.6" />
              <line x1={n.x} y1={axonBot} x2={n.x + nodeW} y2={axonBot}
                    stroke="#3a2e1f" strokeWidth="1.6" />
              {/* Ranvier brackets */}
              <line x1={n.x} y1={axonTop - 18} x2={n.x} y2={axonTop - 4}
                    className="bio-pw-node-ranvier" strokeDasharray="1 2" />
              <line x1={n.x + nodeW} y1={axonTop - 18} x2={n.x + nodeW} y2={axonTop - 4}
                    className="bio-pw-node-ranvier" strokeDasharray="1 2" />
              <text x={n.cx} y={axonTop - 22} textAnchor="middle"
                    fontFamily="Georgia, serif" fontSize="9" fontStyle="italic"
                    fill="#6e3b1f">node #{i + 1}</text>
            </g>

            {/* Channel cluster: Nav1.6 barrels + a few Kv */}
            <g>
              {[0, 1, 2].map((k) => {
                const cx = n.x + 6 + k * 9;
                return (
                  <g key={`nav-${i}-${k}`} className="bio-pw-inspectable" onClick={inspect('nav-1-6')}>
                    {/* barrel: small rect on membrane */}
                    <rect x={cx - 3} y={axonTop - 6} width="6" height="14"
                          rx="1.2" fill="#dcc7a0" stroke="#6e3b1f" strokeWidth="0.8" />
                    <rect x={cx - 3} y={axonBot - 8} width="6" height="14"
                          rx="1.2" fill="#dcc7a0" stroke="#6e3b1f" strokeWidth="0.8" />
                  </g>
                );
              })}
              {/* Kv channel — different shape (oval) */}
              <g className="bio-pw-inspectable" onClick={inspect('kv-delayed-rectifier')}>
                <ellipse cx={n.x + 6 + 3 * 9 + 2} cy={axonTop - 1} rx="3.2" ry="6"
                         fill="#cfc0a0" stroke="#3d2a5a" strokeWidth="0.8" />
                <ellipse cx={n.x + 6 + 3 * 9 + 2} cy={axonBot + 1} rx="3.2" ry="6"
                         fill="#cfc0a0" stroke="#3d2a5a" strokeWidth="0.8" />
              </g>
            </g>

            {/* Phase label below node */}
            <text x={n.cx} y={axonBot + 36} textAnchor="middle"
                  fontFamily="Georgia, serif" fontSize="9.5" fontWeight="bold"
                  fill={phase === 'depol' ? '#b53b2a' : phase === 'repol' ? '#3d2a5a' : '#6e3b1f'}>
              {phaseLabel}
            </text>

            {/* Phase-specific ion-flux animation glyph */}
            {phase === 'depol' && (
              <g pointerEvents="none">
                {[0, 1, 2].map((k) => (
                  <text
                    key={`nain-${k}`}
                    x={n.x + 6 + k * 9}
                    y={axonY + 4}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="bold"
                    fill="#d6a02b"
                    className={`bio-pw-anim-na-influx bio-pw-anim-delay-${(k % 5) + 1}`}
                  >
                    Na⁺
                  </text>
                ))}
              </g>
            )}
            {phase === 'repol' && (
              <g pointerEvents="none">
                {[0, 1, 2].map((k) => (
                  <text
                    key={`kout-${k}`}
                    x={n.x + 8 + k * 7}
                    y={axonY + 2}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="bold"
                    fill="#7a5cb0"
                    className={`bio-pw-anim-k-efflux bio-pw-anim-delay-${(k % 5) + 1}`}
                  >
                    K⁺
                  </text>
                ))}
              </g>
            )}
          </g>
        );
      })}

      {/* Saltatory hopping arrows: node → node */}
      <g pointerEvents="none">
        {nodes.slice(0, -1).map((n, i) => {
          const next = nodes[i + 1];
          const x0 = n.cx + 14;
          const x1 = next.cx - 14;
          const midX = (x0 + x1) / 2;
          const hopY = axonTop - 38;
          return (
            <g key={`hop-${i}`} className="bio-pw-anim-ap-travel" style={{ animationDelay: `${i * 0.6}s` }}>
              <path
                d={`M ${x0} ${axonTop - 6} Q ${midX} ${hopY} ${x1} ${axonTop - 6}`}
                fill="none" stroke="#b53b2a" strokeWidth="1.6" strokeLinecap="round"
                opacity="0.85"
              />
              <polygon
                points={`${x1},${axonTop - 6} ${x1 - 7},${axonTop - 12} ${x1 - 7},${axonTop - 0}`}
                fill="#b53b2a" opacity="0.9"
              />
            </g>
          );
        })}
        <text x={nodes[1].cx} y={axonTop - 50} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic"
              fill="#6e3b1f">
          {t('saltatory conduction (jumps node-to-node)',
             'saltatorische Erregungsleitung (Sprung von Knoten zu Knoten)')}
        </text>
      </g>

      {/* Velocity annotation */}
      <g pointerEvents="none">
        <rect x="780" y="98" width="220" height="36" rx="3"
              className="bio-pw-callout-box" />
        <text x="890" y="113" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="9" fontWeight="bold" fill="#3a2e1f">
          {t('~120 m/s in heavily myelinated motor axons',
             '~120 m/s in stark myelinisierten Motoraxonen')}
        </text>
        <text x="890" y="126" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#6e3b1f">
          {t('cf. ~1 m/s in unmyelinated C fibres',
             'vgl. ~1 m/s in unmyelinisierten C-Fasern')}
        </text>
      </g>

      {/* Direction-of-travel arrow under the axon */}
      <g pointerEvents="none">
        <line x1={axonLeft + 6} y1={axonBot + 56} x2={axonRight - 6} y2={axonBot + 56}
              stroke="#3a2e1f" strokeWidth="1" strokeDasharray="3 3" />
        <polygon points={`${axonRight - 6},${axonBot + 56} ${axonRight - 18},${axonBot + 50} ${axonRight - 18},${axonBot + 62}`}
                 fill="#3a2e1f" />
        <text x={(axonLeft + axonRight) / 2} y={axonBot + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic"
              fill="#3a2e1f">
          {t('propagation: soma → axon terminal',
             'Fortleitung: Soma → Axonende')}
        </text>
      </g>

      {/* Soma stub at far left */}
      <g className="bio-pw-inspectable" onClick={inspect('soma')}>
        <ellipse cx="38" cy={axonY} rx="22" ry="28" fill="#f0d8a8"
                 stroke="#3a2e1f" strokeWidth="1.4" />
        <text x="38" y={axonY - 36} textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="9" fontStyle="italic" fill="#6e3b1f">soma</text>
        {/* dendrite hint */}
        <g className="bio-pw-inspectable" onClick={inspect('dendrite')}>
          <path d="M 18 200 q -8 -10 -14 -22 M 22 240 q -10 8 -16 22 M 14 220 q -12 -2 -14 -8"
                fill="none" stroke="#3a2e1f" strokeWidth="1" />
        </g>
      </g>

      {/* Axon-terminal stub at far right */}
      <g pointerEvents="none">
        <path d={`M ${axonRight} ${axonTop} q 10 -18 28 -10 q 14 6 22 -8 M ${axonRight} ${axonBot} q 10 18 28 10 q 14 -6 22 8`}
              fill="none" stroke="#3a2e1f" strokeWidth="1.4" />
        <text x={axonRight + 30} y={axonY - 22} fontFamily="Georgia, serif"
              fontSize="9" fontStyle="italic" fill="#6e3b1f">terminal</text>
      </g>

      {/* Section divider before middle band */}
      <line x1="60" y1="380" x2="1340" y2="380" stroke="#6e3b1f"
            strokeWidth="0.6" strokeDasharray="2 4" opacity="0.5" />

      {/* ============================================================
       *  MIDDLE BAND — voltage trace plot
       * ============================================================ */}
      <text x="80" y="392" fontFamily="Georgia, serif" fontStyle="italic"
            fontSize="11" fill="#3a2e1f" fontWeight="bold">
        2 · {t('Membrane voltage vs time — the action potential',
                'Membranspannung über Zeit — das Aktionspotential')}
      </text>

      {/* Plot background paper */}
      <rect x={plotX0 - 30} y={plotY0 - 14} width={plotW + 60} height={plotH + 40}
            fill="#fdf6df" stroke="#6e3b1f" strokeWidth="0.6" rx="3" />

      {/* Grid */}
      <g pointerEvents="none">
        {/* vertical grid every 1 ms */}
        {Array.from({ length: 11 }).map((_, i) => {
          const x = ms2x(i);
          return (
            <line key={`vg-${i}`} x1={x} y1={plotY0} x2={x} y2={plotY1}
                  stroke="#d8c89a" strokeWidth="0.4" />
          );
        })}
        {/* horizontal grid every 20 mV from -90 to +50 */}
        {[-90, -70, -50, -30, -10, 10, 30, 50].map((mv) => (
          <line key={`hg-${mv}`} x1={plotX0} y1={mv2y(mv)} x2={plotX1} y2={mv2y(mv)}
                stroke="#d8c89a" strokeWidth="0.4" />
        ))}
      </g>

      {/* Axes */}
      <g pointerEvents="none" fontFamily="Georgia, serif" fill="#3a2e1f">
        {/* x-axis at 0 mV */}
        <line x1={plotX0} y1={mv2y(0)} x2={plotX1} y2={mv2y(0)}
              stroke="#3a2e1f" strokeWidth="0.8" />
        {/* y-axis */}
        <line x1={plotX0} y1={plotY0} x2={plotX0} y2={plotY1}
              stroke="#3a2e1f" strokeWidth="1" />
        {/* x-axis bottom */}
        <line x1={plotX0} y1={plotY1} x2={plotX1} y2={plotY1}
              stroke="#3a2e1f" strokeWidth="1" />

        {/* x ticks/labels */}
        {Array.from({ length: 11 }).map((_, i) => (
          <g key={`xt-${i}`}>
            <line x1={ms2x(i)} y1={plotY1} x2={ms2x(i)} y2={plotY1 + 4}
                  stroke="#3a2e1f" strokeWidth="0.8" />
            <text x={ms2x(i)} y={plotY1 + 14} textAnchor="middle" fontSize="8">{i}</text>
          </g>
        ))}
        <text x={(plotX0 + plotX1) / 2} y={plotY1 + 26} textAnchor="middle"
              fontSize="9" fontStyle="italic">
          {t('time (ms)', 'Zeit (ms)')}
        </text>

        {/* y ticks/labels */}
        {[-90, -70, -50, -30, -10, 10, 30, 50].map((mv) => (
          <g key={`yt-${mv}`}>
            <line x1={plotX0 - 4} y1={mv2y(mv)} x2={plotX0} y2={mv2y(mv)}
                  stroke="#3a2e1f" strokeWidth="0.8" />
            <text x={plotX0 - 7} y={mv2y(mv) + 3} textAnchor="end" fontSize="8">{mv}</text>
          </g>
        ))}
        <text x={plotX0 - 36} y={(plotY0 + plotY1) / 2} textAnchor="middle"
              fontSize="9" fontStyle="italic"
              transform={`rotate(-90 ${plotX0 - 36} ${(plotY0 + plotY1) / 2})`}>
          {t('membrane potential V_m (mV)', 'Membranpotential V_m (mV)')}
        </text>
      </g>

      {/* Reference lines: threshold (-55), peak (+30), Nernst E_Na/E_K */}
      <g pointerEvents="none" fontFamily="Georgia, serif">
        {/* Threshold dashed at -55 mV */}
        <line x1={plotX0} y1={mv2y(-55)} x2={plotX1} y2={mv2y(-55)}
              stroke="#b53b2a" strokeWidth="0.8" strokeDasharray="4 3" opacity="0.85" />
        <text x={plotX1 + 4} y={mv2y(-55) + 3} fontSize="8" fill="#b53b2a"
              fontStyle="italic">threshold −55</text>

        {/* Peak +30 mV horizontal hint */}
        <line x1={plotX0} y1={mv2y(30)} x2={plotX1} y2={mv2y(30)}
              stroke="#6e3b1f" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.6" />
        <text x={plotX1 + 4} y={mv2y(30) + 3} fontSize="8" fill="#6e3b1f"
              fontStyle="italic">peak +30</text>

        {/* E_Na = +60 mV (line clipped to plot interior, label inside top-right) */}
        <line x1={plotX0} y1={plotY0 + 2} x2={plotX1} y2={plotY0 + 2}
              stroke="#d6a02b" strokeWidth="0.6" strokeDasharray="1 3" opacity="0.7" />
        <text x={plotX1 - 4} y={plotY0 + 10} textAnchor="end" fontSize="7" fill="#d6a02b"
              fontStyle="italic">E_Na ≈ +60 (above frame)</text>

        {/* E_K = -90 mV — label inside plot to avoid axis-tick collision */}
        <line x1={plotX0} y1={mv2y(-90)} x2={plotX1} y2={mv2y(-90)}
              stroke="#7a5cb0" strokeWidth="0.6" strokeDasharray="1 3" opacity="0.7" />
        <text x={plotX1 + 4} y={mv2y(-90) - 2} fontSize="8" fill="#7a5cb0"
              fontStyle="italic">E_K −90</text>

        {/* Resting -70 hint */}
        <text x={plotX0 + 6} y={mv2y(-70) - 3} fontSize="8" fontStyle="italic"
              fill="#3a2e1f">resting −70 mV</text>
      </g>

      {/* Refractory period bands */}
      <g pointerEvents="none">
        <rect x={ms2x(1.5)} y={plotY0} width={ms2x(3.5) - ms2x(1.5)} height={plotH}
              fill="#b53b2a" opacity="0.06" />
        <text x={(ms2x(1.5) + ms2x(3.5)) / 2} y={plotY0 + 12} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fill="#b53b2a"
              fontStyle="italic" fontWeight="bold">
          ARP {t('absolute', 'absolut')}
        </text>
        <rect x={ms2x(3.5)} y={plotY0} width={ms2x(5.5) - ms2x(3.5)} height={plotH}
              fill="#7a5cb0" opacity="0.05" />
        <text x={(ms2x(3.5) + ms2x(5.5)) / 2} y={plotY0 + 12} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fill="#7a5cb0"
              fontStyle="italic" fontWeight="bold">
          RRP {t('relative', 'relativ')}
        </text>
      </g>

      {/* Sub-threshold dashed waveform — all-or-nothing demo */}
      <g pointerEvents="none">
        <path d={subPath} fill="none" stroke="#6e3b1f" strokeWidth="1"
              strokeDasharray="3 3" opacity="0.65" />
        <text x={ms2x(2.4)} y={mv2y(-62) - 4} fontFamily="Georgia, serif"
              fontSize="8" fill="#6e3b1f" fontStyle="italic">
          {t('sub-threshold (no AP) — all-or-nothing',
             'unterschwellig (kein AP) — alles oder nichts')}
        </text>
      </g>

      {/* The AP trace itself — animated draw-in */}
      <path
        d={apPath}
        className="bio-pw-voltage-trace bio-pw-anim-membrane-potential-trace"
      />

      {/* Stimulus arrow at t = 1 ms — label moved off the x-axis to the side */}
      <g pointerEvents="none">
        <line x1={ms2x(1)} y1={mv2y(-92)} x2={ms2x(1)} y2={mv2y(-72)}
              stroke="#b53b2a" strokeWidth="1.4" />
        <polygon
          points={`${ms2x(1)},${mv2y(-72)} ${ms2x(1) - 4},${mv2y(-78)} ${ms2x(1) + 4},${mv2y(-78)}`}
          fill="#b53b2a"
        />
        <text x={ms2x(1) - 6} y={mv2y(-86)} textAnchor="end"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#b53b2a">
          {t('stimulus', 'Reiz')}
        </text>
      </g>

      {/* Phase annotations along the trace */}
      <g pointerEvents="none" fontFamily="Georgia, serif">
        {/* Depolarisation arrow */}
        <text x={ms2x(1.55)} y={mv2y(-22)} textAnchor="end" fontSize="8"
              fontStyle="italic" fill="#b53b2a">
          {t('depolarisation', 'Depolarisation')}
        </text>
        {/* Peak label */}
        <text x={ms2x(2.15)} y={mv2y(30) - 6} textAnchor="middle" fontSize="8"
              fontWeight="bold" fill="#3a2e1f">
          peak
        </text>
        {/* Repolarisation */}
        <text x={ms2x(3.0)} y={mv2y(-15)} fontSize="8"
              fontStyle="italic" fill="#3d2a5a">
          {t('repolarisation', 'Repolarisation')}
        </text>
        {/* Hyperpolarisation — placed below the trough but above the x-axis baseline */}
        <text x={ms2x(4.4)} y={mv2y(-86)} fontSize="7.5"
              fontStyle="italic" fill="#7a5cb0">
          {t('after-hyperpolarisation', 'Nachhyperpolarisation')}
        </text>
      </g>

      {/* Channel-state inset glyphs above each phase — shrunk + staggered to avoid overlap */}
      <g pointerEvents="none">
        {/* helper: small Na (filled gold) + K (filled violet) circles with state ring */}
        {[
          { ms: 0.5, label: t('resting', 'Ruhe'), na: 'closed', k: 'closed', tier: 0 },
          { ms: 1.7, label: t('depolarising', 'Depolarisierend'), na: 'opening', k: 'closed', tier: 0 },
          { ms: 2.15, label: 'peak', na: 'inactivating', k: 'opening', tier: 1 },
          { ms: 3.1, label: t('repolarising', 'Repolarisierend'), na: 'inactivated', k: 'open', tier: 0 },
          { ms: 4.6, label: t('hyperpol.', 'Hyperpol.'), na: 'recovering', k: 'open→closing', tier: 0 },
        ].map((p, i) => {
          const cx = ms2x(p.ms);
          // tier 0 = lower row (just inside plot top), tier 1 = upper row to dodge ms 1.7 overlap
          const cy = plotY0 + 18 + (p.tier === 1 ? -22 : 0);
          // Note: tier 1 (cy=-4) is above plot rect top (396) but below section title (394)
          // tier 0 (cy=428) sits inside top of plot above the +30 mV peak line
          const stateColor = (s: string) =>
            s === 'open' || s === 'opening' ? '#4a6b34'
              : s === 'inactivating' || s === 'inactivated' ? '#b53b2a'
                : s === 'recovering' ? '#d6a02b'
                  : s === 'open→closing' ? '#7a5cb0'
                    : '#8a7a5a';
          return (
            <g key={`csi-${i}`} transform={`translate(${cx} ${cy})`}>
              {/* tiny boxed inset — narrower so adjacent insets do not overlap */}
              <rect x="-24" y="-12" width="48" height="22" rx="3"
                    fill="#fff7e3" stroke="#6e3b1f" strokeWidth="0.6" opacity="0.95" />
              {/* Na glyph */}
              <circle cx="-13" cy="-3" r="3.6" fill="#d6a02b"
                      stroke="#6b4f10" strokeWidth="0.6" />
              <text x="-13" y="-1" textAnchor="middle" fontSize="5"
                    fontFamily="Georgia, serif" fontWeight="bold" fill="#3a2e1f">Na</text>
              <circle cx="-13" cy="-3" r="6" fill="none"
                      stroke={stateColor(p.na)} strokeWidth="0.8" strokeDasharray="2 1" />
              <text x="-13" y="7" textAnchor="middle" fontSize="4.5"
                    fontFamily="Georgia, serif" fill={stateColor(p.na)}
                    fontStyle="italic">{p.na}</text>
              {/* K glyph */}
              <circle cx="11" cy="-3" r="3.6" fill="#7a5cb0"
                      stroke="#3d2a5a" strokeWidth="0.6" />
              <text x="11" y="-1" textAnchor="middle" fontSize="5"
                    fontFamily="Georgia, serif" fontWeight="bold" fill="#fff">K</text>
              <circle cx="11" cy="-3" r="6" fill="none"
                      stroke={stateColor(p.k)} strokeWidth="0.8" strokeDasharray="2 1" />
              <text x="11" y="7" textAnchor="middle" fontSize="4.5"
                    fontFamily="Georgia, serif" fill={stateColor(p.k)}
                    fontStyle="italic">{p.k}</text>
              {/* phase tick (downward to plot interior) */}
              <line x1="0" y1="10" x2="0" y2="16" stroke="#3a2e1f" strokeWidth="0.6" />
              <text x="0" y="22" textAnchor="middle" fontSize="6"
                    fontFamily="Georgia, serif" fontStyle="italic" fill="#3a2e1f">
                {p.label}
              </text>
            </g>
          );
        })}
      </g>

      {/* Strength-duration mini-inset (right of plot) */}
      <g pointerEvents="none" transform="translate(900 540)">
        <rect x="0" y="0" width="140" height="90" rx="3"
              fill="#fff7e3" stroke="#6e3b1f" strokeWidth="0.6" />
        <text x="70" y="13" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="9" fontWeight="bold" fill="#3a2e1f">
          {t('strength-duration curve', 'Strom-Zeit-Kurve')}
        </text>
        {/* axes */}
        <line x1="20" y1="78" x2="130" y2="78" stroke="#3a2e1f" strokeWidth="0.8" />
        <line x1="20" y1="22" x2="20" y2="78" stroke="#3a2e1f" strokeWidth="0.8" />
        {/* hyperbolic-ish curve I = rheobase·(1 + chronaxie/t) */}
        <path d="M 22 26 Q 30 32 40 42 Q 55 56 75 64 Q 100 72 128 75"
              fill="none" stroke="#b53b2a" strokeWidth="1.4" />
        {/* rheobase asymptote */}
        <line x1="20" y1="72" x2="130" y2="72" stroke="#6e3b1f"
              strokeWidth="0.6" strokeDasharray="2 2" />
        <text x="124" y="70" textAnchor="end" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">rheobase</text>
        {/* chronaxie marker */}
        <line x1="50" y1="78" x2="50" y2="72" stroke="#3a2e1f" strokeWidth="0.6"
              strokeDasharray="1 1" />
        <text x="50" y="86" textAnchor="middle" fontSize="7" fontStyle="italic"
              fill="#3a2e1f">chronaxie</text>
        <text x="20" y="90" fontSize="7" fontStyle="italic" fill="#3a2e1f">
          {t('duration →', 'Dauer →')}
        </text>
        <text x="3" y="50" fontSize="7" fontStyle="italic" fill="#3a2e1f"
              transform="rotate(-90 3 50)">
          {t('current', 'Strom')}
        </text>
      </g>

      {/* Section divider before bottom band */}
      <line x1="60" y1="660" x2="1340" y2="660" stroke="#6e3b1f"
            strokeWidth="0.6" strokeDasharray="2 4" opacity="0.5" />

      {/* ============================================================
       *  BOTTOM BAND — ion channel detail
       * ============================================================ */}
      <text x="80" y="682" fontFamily="Georgia, serif" fontStyle="italic"
            fontSize="11" fill="#3a2e1f" fontWeight="bold">
        3 · {t('Voltage-gated ion channels at the node of Ranvier',
                'Spannungsgesteuerte Ionenkanäle am Ranvier-Knoten')}
      </text>

      {/* Membrane bilayer strip across the bottom panel */}
      <g pointerEvents="none">
        <rect x="60" y="780" width="930" height="6" fill="#f6e0c9"
              stroke="#6e3b1f" strokeWidth="0.5" />
        <rect x="60" y="820" width="930" height="6" fill="#f6e0c9"
              stroke="#6e3b1f" strokeWidth="0.5" />
        {/* lipid heads */}
        {Array.from({ length: 70 }).map((_, i) => {
          const x = 70 + i * 13;
          if (x > 985) return null;
          return (
            <g key={`bl-${i}`}>
              <circle cx={x} cy="780" r="2.5" fill="#f0d8a8"
                      stroke="#6e3b1f" strokeWidth="0.4" />
              <circle cx={x} cy="826" r="2.5" fill="#f0d8a8"
                      stroke="#6e3b1f" strokeWidth="0.4" />
              <line x1={x} y1="784" x2={x} y2="822" stroke="#a8895a"
                    strokeWidth="0.5" />
            </g>
          );
        })}
        <text x="68" y="772" fontFamily="Georgia, serif" fontSize="8"
              fontStyle="italic" fill="#6e3b1f">extracellular</text>
        <text x="68" y="845" fontFamily="Georgia, serif" fontSize="8"
              fontStyle="italic" fill="#6e3b1f">intracellular (axoplasm)</text>
      </g>

      {/* ---------- Nav1.6 channel model (left) ---------- */}
      <g className="bio-pw-inspectable" onClick={inspect('nav-1-6')}>
        {/* central pore wall */}
        <rect x="180" y="770" width="120" height="60" rx="6"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="1.4"
              className="bio-pw-anim-receptor-open" />
        {/* 4 domain partitions */}
        {[210, 240, 270].map((x, i) => (
          <line key={`navd-${i}`} x1={x} y1="772" x2={x} y2="828"
                stroke="#6e3b1f" strokeWidth="0.7" />
        ))}
        {/* Domain labels DI-DIV */}
        {['DI', 'DII', 'DIII', 'DIV'].map((lab, i) => (
          <text key={`navlab-${i}`} x={195 + i * 30} y="775" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="7" fontWeight="bold"
                fill="#3a2e1f">{lab}</text>
        ))}
        {/* S4 voltage-sensor arrows in each domain — moving up under depol */}
        {[195, 225, 255, 285].map((x, i) => (
          <g key={`s4-${i}`} className="bio-pw-anim-na-influx"
             style={{ animationDelay: `${i * 0.1}s` }}>
            <line x1={x} y1="820" x2={x} y2="790"
                  stroke="#b53b2a" strokeWidth="1.2" />
            <polygon points={`${x},${790} ${x - 3},${795} ${x + 3},${795}`}
                     fill="#b53b2a" />
            <text x={x + 6} y="796" fontFamily="Georgia, serif" fontSize="6"
                  fill="#b53b2a" fontStyle="italic">S4⁺⁺⁺⁺</text>
          </g>
        ))}
        {/* central ion-conducting pore (open) */}
        <rect x="232" y="800" width="16" height="6" fill="#fff7e3"
              stroke="#3a2e1f" strokeWidth="0.6" />
        {/* Na+ ion travelling through */}
        <g pointerEvents="none">
          <circle cx="240" cy="810" r="4.5" fill="#d6a02b"
                  stroke="#6b4f10" strokeWidth="0.7"
                  className="bio-pw-anim-na-influx" />
          <text x="240" y="813" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="6" fontWeight="bold" fill="#3a2e1f">Na⁺</text>
        </g>
        {/* Inactivation gate — ball-and-chain on intracellular side */}
        <g pointerEvents="none">
          <line x1="260" y1="828" x2="278" y2="852"
                stroke="#6e3b1f" strokeWidth="1.2" />
          <line x1="278" y1="852" x2="290" y2="846"
                stroke="#6e3b1f" strokeWidth="1.2" />
          <circle cx="294" cy="844" r="6" fill="#b53b2a"
                  stroke="#3a2e1f" strokeWidth="1" />
          <text x="294" y="847" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="6" fontWeight="bold" fill="#fff7e3">IFM</text>
          <text x="310" y="848" fontFamily="Georgia, serif" fontSize="7"
                fontStyle="italic" fill="#6e3b1f">
            {t('inactivation gate (ball & chain)',
               'Inaktivierungs-Gatter (Ball & Kette)')}
          </text>
        </g>
        {/* selectivity filter DEKA marker */}
        <text x="240" y="788" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="6" fill="#4a6b34" fontStyle="italic">DEKA</text>
      </g>

      {/* Nav header & legend */}
      <g pointerEvents="none">
        <text x="240" y="694" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('Voltage-gated Na⁺ channel — Nav1.6',
             'Spannungsgesteuerter Na⁺-Kanal — Nav1.6')}
        </text>
        <text x="240" y="708" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#6e3b1f">
          α-subunit, 4 domains × 6 TM helices, S4 = voltage sensor
        </text>
      </g>

      {/* Nav kinetic state diagram (Closed → Open → Inactivated) — shifted right
          so it does not overlap phenytoin/carbamazepine callouts at x=105-195 */}
      <g pointerEvents="none" transform="translate(220 870)">
        {[
          { x: 0, label: 'C', color: '#8a7a5a' },
          { x: 60, label: 'O', color: '#4a6b34' },
          { x: 120, label: 'I', color: '#b53b2a' },
        ].map((s, i) => (
          <g key={`navst-${i}`}>
            <circle cx={s.x} cy="0" r="9" fill="#fff7e3"
                    stroke={s.color} strokeWidth="1.4" />
            <text x={s.x} y="3" textAnchor="middle" fontFamily="Georgia, serif"
                  fontSize="9" fontWeight="bold" fill={s.color}>{s.label}</text>
          </g>
        ))}
        {/* arrows */}
        <line x1="10" y1="0" x2="50" y2="0" stroke="#3a2e1f" strokeWidth="0.8" />
        <polygon points="50,0 44,-3 44,3" fill="#3a2e1f" />
        <line x1="70" y1="0" x2="110" y2="0" stroke="#3a2e1f" strokeWidth="0.8" />
        <polygon points="110,0 104,-3 104,3" fill="#3a2e1f" />
        {/* recovery arrow (I → C) */}
        <path d="M 120 8 Q 60 24 0 8" fill="none"
              stroke="#3a2e1f" strokeWidth="0.7" strokeDasharray="2 2" />
        <polygon points="0,8 6,4 6,12" fill="#3a2e1f" />
        <text x="60" y="22" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="6" fontStyle="italic" fill="#6e3b1f">recovery</text>
        <text x="60" y="-14" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fontStyle="italic" fill="#3a2e1f">
          C → O → I
        </text>
      </g>

      {/* TTX block on Nav (extracellular pore) */}
      <g className="bio-pw-inspectable" onClick={inspect('tetrodotoxin')}>
        <circle cx="240" cy="765" r="9" className="bio-pw-drug-marker"
                fill="#fbe0db" />
        <text x="240" y="768" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fontWeight="bold" fill="#b53b2a">TTX</text>
        <text x="280" y="763" textAnchor="start" fontFamily="Georgia, serif"
              fontSize="7" fontStyle="italic" fill="#b53b2a">
          {t('tetrodotoxin', 'Tetrodotoxin')}
        </text>
        <text x="280" y="772" textAnchor="start" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          {t('blocks Nav, no AP', 'blockiert Nav, kein AP')}
        </text>
      </g>

      {/* Lidocaine — use-dependent block on inactivated Nav */}
      <g className="bio-pw-inspectable" onClick={inspect('lidocaine')}>
        <circle cx="312" cy="836" r="8" className="bio-pw-drug-marker"
                fill="#fbe0db" />
        <text x="312" y="839" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="6" fontWeight="bold" fill="#b53b2a">LID</text>
        <text x="338" y="838" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#b53b2a">lidocaine</text>
        <text x="338" y="847" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          {t('use-dependent (binds inactivated)',
             'use-dependent (bindet inaktiviert)')}
        </text>
      </g>

      {/* Phenytoin / carbamazepine — anti-epileptic Nav blockers, side note */}
      <g className="bio-pw-inspectable" onClick={inspect('phenytoin')}>
        <rect x="105" y="868" width="90" height="14" rx="2"
              className="bio-pw-callout-drug" />
        <text x="150" y="878" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7.5" fontWeight="bold" fill="#3a4a6a">phenytoin</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('carbamazepine')}>
        <rect x="105" y="884" width="90" height="14" rx="2"
              className="bio-pw-callout-drug" />
        <text x="150" y="894" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7.5" fontWeight="bold" fill="#3a4a6a">carbamazepine</text>
      </g>

      {/* Other Nav isoforms — clickable side-stack */}
      <g pointerEvents="none">
        <text x="60" y="745" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">isoforms:</text>
      </g>
      {(['nav-1-1', 'nav-1-2', 'nav-1-7'] as const).map((id, i) => (
        <g key={id} className="bio-pw-inspectable" onClick={inspect(id)}>
          <rect x={60 + i * 36} y="748" width="32" height="14" rx="2"
                fill="#fff4d2" stroke="#6e3b1f" strokeWidth="0.7" />
          <text x={76 + i * 36} y="758" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="7" fontWeight="bold"
                fill="#3a2e1f">{id.replace('nav-', 'Nav').replace('-', '.')}</text>
        </g>
      ))}

      {/* ---------- Kv channel model (right) ---------- */}
      <g className="bio-pw-inspectable" onClick={inspect('kv-delayed-rectifier')}>
        {/* 4 subunit barrels */}
        <rect x="510" y="770" width="120" height="60" rx="6"
              fill="#cfc0a0" stroke="#3d2a5a" strokeWidth="1.4" />
        {[540, 570, 600].map((x, i) => (
          <line key={`kvd-${i}`} x1={x} y1="772" x2={x} y2="828"
                stroke="#3d2a5a" strokeWidth="0.7" />
        ))}
        {['α₁', 'α₂', 'α₃', 'α₄'].map((lab, i) => (
          <text key={`kvlab-${i}`} x={525 + i * 30} y="775" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="7" fontWeight="bold"
                fill="#3d2a5a">{lab}</text>
        ))}
        {/* S4 sensors (slower) */}
        {[525, 555, 585, 615].map((x, i) => (
          <g key={`kvs4-${i}`}>
            <line x1={x} y1="820" x2={x} y2="800"
                  stroke="#7a5cb0" strokeWidth="1" />
            <polygon points={`${x},${800} ${x - 2.5},${804} ${x + 2.5},${804}`}
                     fill="#7a5cb0" />
            <text x={x + 6} y="806" fontFamily="Georgia, serif" fontSize="6"
                  fill="#7a5cb0" fontStyle="italic">S4</text>
          </g>
        ))}
        {/* selectivity filter TVGYG signature */}
        <text x="570" y="788" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="6" fill="#4a6b34" fontStyle="italic">TVGYG</text>
        {/* central pore */}
        <rect x="562" y="800" width="16" height="6" fill="#fff7e3"
              stroke="#3d2a5a" strokeWidth="0.6" />
        {/* K+ ion exiting upward */}
        <g pointerEvents="none">
          <circle cx="570" cy="794" r="4.5" fill="#7a5cb0"
                  stroke="#3d2a5a" strokeWidth="0.7"
                  className="bio-pw-anim-k-efflux" />
          <text x="570" y="797" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="6" fontWeight="bold" fill="#fff">K⁺</text>
        </g>
        {/* T1 tetramerization domain hint */}
        <rect x="540" y="836" width="60" height="10" rx="2"
              fill="#cfc0a0" stroke="#3d2a5a" strokeWidth="0.8" />
        <text x="570" y="843" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="6" fill="#3d2a5a" fontStyle="italic">T1 domain</text>
      </g>

      <g pointerEvents="none">
        <text x="570" y="694" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('Voltage-gated K⁺ channel — Kv (delayed rectifier)',
             'Spannungsgesteuerter K⁺-Kanal — Kv (verzögerter Gleichrichter)')}
        </text>
        <text x="570" y="708" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#6e3b1f">
          4 α-subunits, 6 TM each, S4 sensor — slower opening than Nav
        </text>
      </g>

      {/* Kv kinetic state diagram (Closed ↔ Open) */}
      <g pointerEvents="none" transform="translate(510 870)">
        {[
          { x: 0, label: 'C', color: '#8a7a5a' },
          { x: 60, label: 'O', color: '#4a6b34' },
        ].map((s, i) => (
          <g key={`kvst-${i}`}>
            <circle cx={s.x} cy="0" r="9" fill="#fff7e3"
                    stroke={s.color} strokeWidth="1.4" />
            <text x={s.x} y="3" textAnchor="middle" fontFamily="Georgia, serif"
                  fontSize="9" fontWeight="bold" fill={s.color}>{s.label}</text>
          </g>
        ))}
        <line x1="10" y1="-2" x2="50" y2="-2" stroke="#3a2e1f" strokeWidth="0.8" />
        <polygon points="50,-2 44,-5 44,1" fill="#3a2e1f" />
        <line x1="50" y1="3" x2="10" y2="3" stroke="#3a2e1f" strokeWidth="0.8" />
        <polygon points="10,3 16,0 16,6" fill="#3a2e1f" />
        <text x="30" y="-12" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fontStyle="italic" fill="#3a2e1f">
          C ↔ O (no inactivation)
        </text>
      </g>

      {/* TEA blocker on Kv — annotations stacked to the right to dodge the Nav variants row */}
      <g className="bio-pw-inspectable" onClick={inspect('tetraethylammonium')}>
        <circle cx="570" cy="765" r="9" className="bio-pw-drug-marker"
                fill="#fbe0db" />
        <text x="570" y="768" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fontWeight="bold" fill="#b53b2a">TEA</text>
        <text x="610" y="763" textAnchor="start" fontFamily="Georgia, serif"
              fontSize="7" fontStyle="italic" fill="#b53b2a">
          tetraethylammonium
        </text>
        <text x="610" y="772" textAnchor="start" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          {t('K⁺ channel blocker', 'K⁺-Kanal-Blocker')}
        </text>
      </g>

      {/* 4-AP marker (also Kv blocker) */}
      <g pointerEvents="none">
        <circle cx="640" cy="836" r="8" className="bio-pw-drug-marker"
                fill="#fbe0db" />
        <text x="640" y="839" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="6.5" fontWeight="bold" fill="#b53b2a">4-AP</text>
        <text x="666" y="838" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#b53b2a">4-aminopyridine</text>
        <text x="666" y="847" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          {t('Kv blocker (used in MS)', 'Kv-Blocker (eingesetzt bei MS)')}
        </text>
      </g>

      {/* Kv variants stack */}
      <g pointerEvents="none">
        <text x="510" y="745" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">other Kv:</text>
      </g>
      {(['kv-a-type', 'kcnq'] as const).map((id, i) => (
        <g key={id} className="bio-pw-inspectable" onClick={inspect(id)}>
          <rect x={510 + i * 60} y="748" width="56" height="14" rx="2"
                fill="#fff4d2" stroke="#6e3b1f" strokeWidth="0.7" />
          <text x={538 + i * 60} y="758" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="7" fontWeight="bold"
                fill="#3a2e1f">
            {id === 'kv-a-type' ? 'Kv A-type' : 'KCNQ'}
          </text>
        </g>
      ))}

      {/* Cav side-list (calcium channels — listed for completeness) */}
      <g pointerEvents="none">
        <text x="730" y="745" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">also voltage-gated:</text>
      </g>
      {(['cav-l', 'cav-n', 'cav-p-q', 'cav-t', 'hcn'] as const).map((id, i) => (
        <g key={id} className="bio-pw-inspectable" onClick={inspect(id)}>
          <rect x={730 + i * 50} y="748" width="46" height="14" rx="2"
                fill="#e6f1e0" stroke="#4a6b34" strokeWidth="0.7" />
          <text x={753 + i * 50} y="758" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="7" fontWeight="bold"
                fill="#3a2e1f">
            {id === 'cav-p-q' ? 'Cav P/Q' : id.replace('cav-', 'Cav').replace('hcn', 'HCN').toUpperCase()}
          </text>
        </g>
      ))}

      {/* Currents legend below the channel models */}
      <g pointerEvents="none" transform="translate(750 780)">
        <rect x="0" y="0" width="230" height="56" rx="3"
              fill="#fff7e3" stroke="#6e3b1f" strokeWidth="0.6" />
        <text x="8" y="13" fontFamily="Georgia, serif" fontSize="9"
              fontWeight="bold" fill="#3a2e1f">
          {t('currents at the node', 'Ströme am Knoten')}
        </text>
        <line x1="10" y1="22" x2="30" y2="22" stroke="#d6a02b" strokeWidth="2" />
        <text x="36" y="25" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          I_Na (fast, inward)
        </text>
        <line x1="10" y1="36" x2="30" y2="36" stroke="#7a5cb0" strokeWidth="2" />
        <text x="36" y="39" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          I_K (delayed, outward)
        </text>
        <line x1="10" y1="50" x2="30" y2="50" stroke="#4a6b34" strokeWidth="2"
              strokeDasharray="2 2" />
        <text x="36" y="53" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          I_leak (passive)
        </text>
      </g>

      {/* ============================================================
       *  RIGHT SIDE PANEL (x 1050 – 1380)
       * ============================================================ */}
      {/* Hodgkin-Huxley callout */}
      <g pointerEvents="none">
        <rect x="1060" y="80" width="320" height="170" rx="4"
              className="bio-pw-callout-box" />
        <text x="1220" y="98" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('Hodgkin-Huxley equations', 'Hodgkin-Huxley-Gleichungen')}
        </text>
        <text x="1220" y="111" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#6e3b1f">
          (Nobel Prize 1963)
        </text>

        <text x="1075" y="134" fontFamily="Georgia, serif" fontSize="9.5"
              fill="#3a2e1f">
          I_ion = ḡ_Na · m³h · (V − E_Na)
        </text>
        <text x="1100" y="148" fontFamily="Georgia, serif" fontSize="9.5"
              fill="#3a2e1f">
          + ḡ_K · n⁴ · (V − E_K)
        </text>
        <text x="1100" y="162" fontFamily="Georgia, serif" fontSize="9.5"
              fill="#3a2e1f">
          + ḡ_L · (V − E_L)
        </text>

        <line x1="1075" y1="170" x2="1365" y2="170"
              stroke="#6e3b1f" strokeWidth="0.4" strokeDasharray="2 2" />

        <text x="1075" y="184" fontFamily="Georgia, serif" fontSize="9.5"
              fill="#3a2e1f">
          C_m · dV/dt = − I_ion + I_stim
        </text>

        <text x="1075" y="204" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          m: Na activation (fast, → 1 on depol.)
        </text>
        <text x="1075" y="216" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          h: Na inactivation (slow, → 0 on depol.)
        </text>
        <text x="1075" y="228" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          n: K activation (slow, → 1 on depol.)
        </text>
        <text x="1075" y="242" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          dx/dt = α_x(V)(1 − x) − β_x(V) x   (x ∈ {'{m, h, n}'})
        </text>
      </g>

      {/* Conduction velocity table */}
      <g pointerEvents="none">
        <rect x="1060" y="270" width="320" height="118" rx="4"
              className="bio-pw-callout-box" />
        <text x="1220" y="288" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('Conduction velocity', 'Leitungsgeschwindigkeit')}
        </text>
        <line x1="1075" y1="295" x2="1365" y2="295" stroke="#6e3b1f"
              strokeWidth="0.5" />
        {[
          ['Aα', '13–20 μm', '80–120 m/s', 'motor, proprio.'],
          ['Aβ', '6–12 μm', '35–75 m/s', 'touch, pressure'],
          ['Aγ', '5–8 μm', '15–40 m/s', 'muscle spindle'],
          ['Aδ', '1–5 μm', '5–35 m/s', 'fast pain, cold'],
          ['B', '<3 μm', '3–15 m/s', 'autonomic pre'],
          ['C', '0.4–1.2 μm', '0.5–2 m/s', 'slow pain — UNMYELINATED'],
        ].map((row, i) => {
          const y = 308 + i * 13;
          const isC = row[0] === 'C';
          return (
            <g key={`cv-${i}`}>
              <text x="1080" y={y} fontFamily="Georgia, serif" fontSize="8"
                    fontWeight="bold" fill={isC ? '#b53b2a' : '#3a2e1f'}>{row[0]}</text>
              <text x="1110" y={y} fontFamily="Georgia, serif" fontSize="8"
                    fill="#3a2e1f">{row[1]}</text>
              <text x="1180" y={y} fontFamily="Georgia, serif" fontSize="8"
                    fontWeight="bold" fill={isC ? '#b53b2a' : '#3a2e1f'}>{row[2]}</text>
              <text x="1245" y={y} fontFamily="Georgia, serif" fontSize="7"
                    fontStyle="italic" fill="#6e3b1f">{row[3]}</text>
            </g>
          );
        })}
      </g>

      {/* Refractory periods explanation */}
      <g pointerEvents="none">
        <rect x="1060" y="406" width="320" height="84" rx="4"
              className="bio-pw-callout-box" />
        <text x="1220" y="424" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('Refractory periods', 'Refraktärzeiten')}
        </text>
        <text x="1075" y="442" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          <tspan x="1075" dy="0" fontWeight="bold" fill="#b53b2a">ARP</tspan>
          <tspan> — Na channels inactivated; no second AP possible at any</tspan>
          <tspan x="1075" dy="10"> stimulus strength. Sets max firing rate.</tspan>
        </text>
        <text x="1075" y="468" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          <tspan x="1075" dy="0" fontWeight="bold" fill="#7a5cb0">RRP</tspan>
          <tspan> — some Na recovered; AP possible only with stronger</tspan>
          <tspan x="1075" dy="10"> stimulus (threshold elevated by open Kv).</tspan>
        </text>
      </g>

      {/* All-or-nothing principle box */}
      <g pointerEvents="none">
        <rect x="1060" y="506" width="320" height="76" rx="4"
              className="bio-pw-callout-box" />
        <text x="1220" y="524" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('All-or-nothing principle', 'Alles-oder-Nichts-Prinzip')}
        </text>
        <text x="1075" y="542" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          {t('Once V_m crosses threshold (~−55 mV), the AP fires with',
             'Erreicht V_m die Schwelle (~−55 mV), läuft das AP mit')}
        </text>
        <text x="1075" y="554" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          {t('a fixed shape & amplitude — independent of stimulus size.',
             'fixer Form & Amplitude ab — reizunabhängig.')}
        </text>
        <text x="1075" y="568" fontFamily="Georgia, serif" fontSize="8"
              fontStyle="italic" fill="#6e3b1f">
          {t('Information is encoded as firing FREQUENCY, not amplitude.',
             'Information codiert in der FREQUENZ, nicht der Amplitude.')}
        </text>
      </g>

      {/* Cable theory */}
      <g pointerEvents="none">
        <rect x="1060" y="598" width="320" height="100" rx="4"
              className="bio-pw-callout-box" />
        <text x="1220" y="616" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('Cable theory — passive vs active',
             'Kabeltheorie — passiv vs aktiv')}
        </text>
        <text x="1075" y="634" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          λ = √(r_m / r_i)   {t('— length constant',  '— Längenkonstante')}
        </text>
        <text x="1075" y="646" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          τ = r_m · c_m       {t('— membrane time constant',
                                   '— Membranzeitkonstante')}
        </text>
        <text x="1075" y="664" fontFamily="Georgia, serif" fontSize="8"
              fontStyle="italic" fill="#6e3b1f">
          {t('Passive: signal decays exponentially over distance.',
             'Passiv: Signal zerfällt exponentiell mit der Distanz.')}
        </text>
        <text x="1075" y="676" fontFamily="Georgia, serif" fontSize="8"
              fontStyle="italic" fill="#6e3b1f">
          {t('Active: regenerated at each node — no decrement.',
             'Aktiv: an jedem Knoten regeneriert — verlustfrei.')}
        </text>
        <text x="1075" y="690" fontFamily="Georgia, serif" fontSize="7"
              fill="#6e3b1f">
          {t('Myelin ↑ r_m, ↓ c_m  →  ↑ λ, ↓ τ  →  faster.',
             'Myelin ↑ r_m, ↓ c_m  →  ↑ λ, ↓ τ  →  schneller.')}
        </text>
      </g>

      {/* Disease links — MS (myelin) and epilepsy (Nav) */}
      <g className="bio-pw-inspectable" onClick={inspect('ms')}>
        <rect x="1060" y="714" width="155" height="66" rx="4"
              className="bio-pw-callout-disease" />
        <text x="1138" y="731" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="10" fontWeight="bold" fill="#8a3a4a">
          {t('Multiple sclerosis', 'Multiple Sklerose')}
        </text>
        <text x="1068" y="746" fontFamily="Georgia, serif" fontSize="7.5"
              fill="#3a2e1f">
          {t('Demyelination → λ ↓, τ ↑',
             'Demyelinisierung → λ ↓, τ ↑')}
        </text>
        <text x="1068" y="757" fontFamily="Georgia, serif" fontSize="7.5"
              fill="#3a2e1f">
          {t('AP fails to jump nodes;',
             'AP springt nicht mehr;')}
        </text>
        <text x="1068" y="768" fontFamily="Georgia, serif" fontSize="7.5"
              fill="#3a2e1f">
          {t('conduction block.', 'Leitungsblock.')}
        </text>
        <text x="1068" y="778" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          → 4-AP therapy
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('epilepsy-temporal')}>
        <rect x="1225" y="714" width="155" height="66" rx="4"
              className="bio-pw-callout-disease" />
        <text x="1303" y="731" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="10" fontWeight="bold" fill="#8a3a4a">
          {t('Epilepsy (temporal)', 'Epilepsie (temporal)')}
        </text>
        <text x="1233" y="746" fontFamily="Georgia, serif" fontSize="7.5"
              fill="#3a2e1f">
          {t('Hyperexcitable Nav →', 'Hyperexcitable Nav →')}
        </text>
        <text x="1233" y="757" fontFamily="Georgia, serif" fontSize="7.5"
              fill="#3a2e1f">
          {t('runaway AP firing.', 'überschießende AP-Salven.')}
        </text>
        <text x="1233" y="768" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          → phenytoin, carbamazepine
        </text>
        <text x="1233" y="778" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          (use-dependent Nav block)
        </text>
      </g>

      {/* Nernst equation mini-callout */}
      <g pointerEvents="none">
        <rect x="1060" y="790" width="320" height="86" rx="4"
              className="bio-pw-callout-box" />
        <text x="1220" y="806" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#3a2e1f">
          {t('Nernst & GHK equations', 'Nernst- & GHK-Gleichungen')}
        </text>
        <text x="1075" y="824" fontFamily="Georgia, serif" fontSize="9"
              fill="#3a2e1f">
          E_ion = (RT/zF) · ln([ion]_o / [ion]_i)
        </text>
        <text x="1075" y="838" fontFamily="Georgia, serif" fontSize="8"
              fontStyle="italic" fill="#6e3b1f">
          E_Na ≈ +60 mV   |   E_K ≈ −90 mV   |   E_Cl ≈ −65 mV
        </text>
        <text x="1075" y="854" fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">
          V_rest ≈ −70 mV (mostly K-permeable, GHK weighted)
        </text>
        <text x="1075" y="868" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          {t('Na/K ATPase maintains gradients (3 Na out / 2 K in).',
             'Na/K-ATPase erhält Gradienten (3 Na raus / 2 K rein).')}
        </text>
      </g>

      {/* Scale-bar / footer */}
      <g pointerEvents="none" transform="translate(60 882)">
        <line x1="0" y1="0" x2="60" y2="0" stroke="#3a2e1f" strokeWidth="1" />
        <line x1="0" y1="-3" x2="0" y2="3" stroke="#3a2e1f" strokeWidth="1" />
        <line x1="60" y1="-3" x2="60" y2="3" stroke="#3a2e1f" strokeWidth="1" />
        <text x="30" y="-5" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">~1 μm (node)</text>
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(ActionPotentialLayout);
