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
 * Glutamate (Glu) detail layout — the brain's MAIN excitatory transmitter
 * (~80% of cortical/hippocampal synapses). Schoolbook-style spread:
 *
 *   • Tripartite synapse: pre-synaptic bouton + cleft + post-synaptic spine,
 *     plus an astrocyte process to the LEFT wrapping the cleft.
 *   • Glu-Gln cycle (astrocyte ↔ neuron) with Glutamine Synthetase + Glutaminase.
 *   • vGlut1/vGlut2 vesicle loading; ~12 burnt-orange vesicles.
 *   • Cav2.1 P/Q (fastest Ca²⁺ channel) at active zone, mGluR2/3 autoreceptor.
 *   • EAAT1/2/3 transporters (EAAT2/GLT-1 dominant on astrocyte ≈ 90% of uptake).
 *   • The post-synaptic "tetrad": AMPA, NMDA (with Mg²⁺ block + Gly site +
 *     ketamine pore-blocker), Kainate, mGluR1/5 (Group I, Gq) + mGluR2/3
 *     (Group II, Gi) + Group III metabotropic.
 *   • LTP cascade: NMDA-Ca²⁺ → CaMKII → AMPA insertion → strengthened synapse
 *     (highlighted with bio-pw-anim-ltp-glow).
 *   • Right-side panels: LTP vs LTD, drug effects, disease panel.
 */
function GlutamateDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ---------- LAYOUT ANCHORS ----------
  // Astrocyte (far left) — wraps cleft
  const astroX = 30;
  const astroY = 130;
  const astroW = 220;
  const astroH = 540;

  // Pre-synaptic bouton
  const preX = 270;
  const preY = 140;
  const preW = 320;
  const preH = 360;

  // Cleft band
  const cleftX = 310;
  const cleftY = preY + preH; // 500
  const cleftW = 540;
  const cleftH = 36;

  // Post-synaptic spine
  const postX = 290;
  const postY = cleftY + cleftH; // 536
  const postW = 580;
  const postH = 270;

  // Right info panels
  const panelX = 900;
  const panelW = 480;

  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ============= TITLE ============= */}
      <text x="700" y="34" textAnchor="middle" className="bio-pw-stage-title-svg">
        {t(
          'Glutamate Synapse — the brain’s main excitatory transmitter',
          'Glutamat-Synapse — der wichtigste erregende Botenstoff des Gehirns'
        )}
      </text>
      <text x="700" y="56" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11"
            fontStyle="italic" fill="#6e3b1f">
        {t(
          'tripartite synapse · Glu-Gln cycle · AMPA / NMDA / Kainate / mGluR · LTP & LTD',
          'tripartite Synapse · Glu-Gln-Zyklus · AMPA / NMDA / Kainat / mGluR · LTP & LTD'
        )}
      </text>

      {/* ============= NT GLYPH KEY (top-left) ============= */}
      <g className="bio-pw-inspectable" onClick={inspect('glutamate')}
         transform="translate(28 70)">
        <rect x="0" y="0" width="170" height="48" rx="6"
              fill="#fbf3e0" stroke="#7a4218" strokeWidth="1.2" />
        <circle cx="18" cy="24" r="9" className="bio-pw-nt-glyph-glu bio-pw-anim-nt-pulse" />
        <text x="34" y="20" fontFamily="Georgia, serif" fontSize="11"
              fontWeight="bold" fill="#3a2e1f">Glu (glutamate)</text>
        <text x="34" y="34" fontFamily="Georgia, serif" fontSize="8"
              fontStyle="italic" fill="#6e3b1f">~80% of synapses</text>
        <text x="34" y="44" fontFamily="Georgia, serif" fontSize="8"
              fontStyle="italic" fill="#6e3b1f">click for details</text>
      </g>

      {/* ============= ASTROCYTE (LEFT) ============= */}
      <g className="bio-pw-inspectable" onClick={inspect('astrocyte')}>
        {/* irregular astrocyte body w/ processes */}
        <path d={`M ${astroX} ${astroY + 60}
                  Q ${astroX - 10} ${astroY + 20}, ${astroX + 40} ${astroY}
                  Q ${astroX + 110} ${astroY - 10}, ${astroX + 180} ${astroY + 30}
                  Q ${astroX + astroW + 10} ${astroY + 80}, ${astroX + astroW - 20} ${astroY + 200}
                  Q ${astroX + astroW + 18} ${astroY + 320}, ${astroX + astroW - 10} ${astroY + 420}
                  Q ${astroX + 160} ${astroY + astroH + 20}, ${astroX + 80} ${astroY + astroH - 30}
                  Q ${astroX - 14} ${astroY + astroH - 80}, ${astroX + 10} ${astroY + 380}
                  Q ${astroX - 14} ${astroY + 240}, ${astroX + 8} ${astroY + 140}
                  Z`}
              fill="#e6dcc1" stroke="#4a6b34" strokeWidth="1.4"
              opacity="0.85" />
        {/* small astrocyte processes wrapping cleft (right-side fingers) */}
        <path d={`M ${astroX + astroW - 14} ${astroY + 350}
                  Q ${astroX + astroW + 30} ${astroY + 360}, ${cleftX - 4} ${cleftY + 4}
                  L ${cleftX - 4} ${cleftY + cleftH - 4}
                  Q ${astroX + astroW + 30} ${astroY + 410}, ${astroX + astroW - 14} ${astroY + 420}`}
              fill="#e6dcc1" stroke="#4a6b34" strokeWidth="1.2" opacity="0.85" />
        {/* nucleus */}
        <ellipse cx={astroX + 110} cy={astroY + 240} rx="34" ry="26"
                 fill="#d4c89a" stroke="#4a6b34" strokeWidth="1" />
        <text x={astroX + 110} y={astroY + 244} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic"
              fill="#4a6b34">nucleus</text>
        <text x={astroX + 170} y={astroY - 22} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="13" fontWeight="bold"
              fill="#4a6b34">{t('Astrocyte', 'Astrozyt')}</text>
        <text x={astroX + 170} y={astroY - 8} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic"
              fill="#6e3b1f">{t('(perisynaptic process)', '(perisynaptischer Fortsatz)')}</text>
      </g>

      {/* Glutamine Synthetase (GS) inside astrocyte */}
      <g className="bio-pw-inspectable" onClick={inspect('glutamine-synthetase')}>
        <rect x={astroX + 30} y={astroY + 90} width="140" height="46" rx="8"
              fill="#cfe0b8" stroke="#4a6b34" strokeWidth="1.4" />
        <text x={astroX + 100} y={astroY + 108} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="11" fontWeight="bold"
              fill="#2a4d1c">GS</text>
        <text x={astroX + 100} y={astroY + 122} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f">{t('Glutamine Synthetase', 'Glutaminsynthetase')}</text>
        <text x={astroX + 100} y={astroY + 132} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">Glu + NH₃ + ATP → Gln</text>
      </g>

      {/* SN1/SN2 (Gln efflux from astrocyte) */}
      <g className="bio-pw-inspectable" onClick={inspect('sn1-sn2')}>
        <rect x={astroX + astroW - 30} y={astroY + 150} width="34" height="44" rx="3"
              fill="#cfe0b8" stroke="#4a6b34" strokeWidth="1.2" />
        <text x={astroX + astroW - 13} y={astroY + 168} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#2a4d1c">SN1</text>
        <text x={astroX + astroW - 13} y={astroY + 178} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#2a4d1c">SN2</text>
        <text x={astroX + astroW - 13} y={astroY + 188} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">Gln→</text>
      </g>

      {/* EAAT2 (GLT-1) — dominant astrocyte glutamate transporter */}
      <g className="bio-pw-inspectable" onClick={inspect('eaat2')}>
        <rect x={astroX + astroW - 38} y={astroY + 360} width="46" height="56" rx="4"
              fill="#9bc079" stroke="#2a4d1c" strokeWidth="1.6" />
        <text x={astroX + astroW - 15} y={astroY + 384} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="11" fontWeight="bold"
              fill="#1a3010">EAAT2</text>
        <text x={astroX + astroW - 15} y={astroY + 397} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#2a4d1c">GLT-1</text>
        <text x={astroX + astroW - 15} y={astroY + 408} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">~90% uptake</text>
      </g>

      {/* EAAT2 ion stoichiometry callout */}
      <g pointerEvents="none">
        <line x1={astroX + astroW - 16} y1={astroY + 416} x2={astroX + 102} y2={astroY + 422}
              stroke="#2a4d1c" strokeWidth="0.8" strokeDasharray="2 2" />
        <rect x={astroX + 14} y={astroY + 422} width="180" height="32" rx="3"
              fill="#fbf3e0" stroke="#2a4d1c" strokeWidth="0.9" />
        <text x={astroX + 104} y={astroY + 434} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fill="#2a4d1c"
              fontWeight="bold">3 Na⁺ + H⁺ + Glu in</text>
        <text x={astroX + 104} y={astroY + 446} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fill="#2a4d1c"
              fontWeight="bold">↔ 1 K⁺ out</text>
      </g>

      {/* EAAT1 callout (Bergmann glia, cerebellum) */}
      <g className="bio-pw-inspectable" onClick={inspect('eaat1')}>
        <rect x={astroX + 12} y={astroY + 460} width="180" height="32" rx="4"
              fill="#cfe0b8" stroke="#4a6b34" strokeWidth="1" />
        <text x={astroX + 102} y={astroY + 474} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold"
              fill="#2a4d1c">EAAT1 (GLAST)</text>
        <text x={astroX + 102} y={astroY + 486} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">{t('Bergmann glia · cerebellum', 'Bergmann-Glia · Kleinhirn')}</text>
      </g>

      {/* Astrocyte-to-bouton glutamine arrow + Glu-Gln cycle label */}
      <g pointerEvents="none">
        <path d={`M ${astroX + astroW + 4} ${astroY + 175}
                  Q ${preX - 30} ${astroY + 100}, ${preX + 30} ${preY + 90}`}
              fill="none" stroke="#4a6b34" strokeWidth="1.6"
              strokeDasharray="4 3" />
        <polygon points={`${preX + 30},${preY + 90}
                          ${preX + 22},${preY + 86}
                          ${preX + 22},${preY + 96}`}
                 fill="#4a6b34" />
        <text x={(astroX + astroW + preX) / 2} y={astroY + 108}
              textAnchor="middle" fontFamily="Georgia, serif" fontSize="9"
              fontStyle="italic" fontWeight="bold" fill="#2a4d1c">Gln</text>
        {/* return arrow Glu astrocyte ← bouton via cleft (loop label) */}
        <path d={`M ${astroX + astroW - 8} ${astroY + 415}
                  Q ${preX - 50} ${astroY + 470}, ${preX + 30} ${preY + 280}`}
              fill="none" stroke="#7a4218" strokeWidth="1.4"
              strokeDasharray="4 3" />
        <polygon points={`${astroX + astroW - 8},${astroY + 415}
                          ${astroX + astroW + 4},${astroY + 411}
                          ${astroX + astroW + 4},${astroY + 421}`}
                 fill="#7a4218" />
        <text x={(astroX + astroW + preX) / 2 + 8} y={astroY + 290}
              textAnchor="middle" fontFamily="Georgia, serif" fontSize="10"
              fontStyle="italic" fontWeight="bold" fill="#7a4218">
          {t('Glu-Gln cycle', 'Glu-Gln-Zyklus')}
        </text>
        <text x={(astroX + astroW + preX) / 2 + 8} y={astroY + 302}
              textAnchor="middle" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          {t('astrocyte ⇄ neuron', 'Astrozyt ⇄ Neuron')}
        </text>
      </g>

      {/* ============= PRE-SYNAPTIC TERMINAL ============= */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path d={`M ${preX} ${preY + 40}
                  Q ${preX - 8} ${preY - 10}, ${preX + 60} ${preY}
                  L ${preX + preW - 60} ${preY}
                  Q ${preX + preW + 12} ${preY - 8}, ${preX + preW - 4} ${preY + 60}
                  L ${preX + preW - 4} ${preY + preH - 16}
                  Q ${preX + preW - 14} ${preY + preH + 8}, ${preX + preW - 80} ${preY + preH}
                  L ${preX + 80} ${preY + preH}
                  Q ${preX + 8} ${preY + preH + 6}, ${preX + 4} ${preY + preH - 30}
                  Z`}
              className="bio-pw-pre-terminal" />
        <text x={preX + preW / 2} y={preY - 16} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="13" fontWeight="bold"
              fill="#7a4218">{t('Pre-synaptic Terminal (bouton)', 'Präsynaptisches Endknöpfchen')}</text>
      </g>

      {/* Mitochondrion in bouton (with Glutaminase) */}
      <g className="bio-pw-inspectable" onClick={inspect('glutaminase')}>
        <ellipse cx={preX + 70} cy={preY + 110} rx="46" ry="26"
                 fill="#f3d9b1" stroke="#7a4218" strokeWidth="1.3" />
        {/* cristae */}
        <path d={`M ${preX + 36} ${preY + 110} q 8 -6 16 0 q 8 6 16 0 q 8 -6 16 0 q 8 6 16 0`}
              fill="none" stroke="#7a4218" strokeWidth="0.8" />
        <text x={preX + 70} y={preY + 90} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic"
              fill="#7a4218">mitochondrion</text>
        <text x={preX + 70} y={preY + 116} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold"
              fill="#7a4218">Glutaminase</text>
        <text x={preX + 70} y={preY + 128} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">Gln → Glu (bulk)</text>
      </g>

      {/* arrow from glutaminase out to vesicle pool */}
      <g pointerEvents="none">
        <path d={`M ${preX + 116} ${preY + 110} Q ${preX + 160} ${preY + 130}, ${preX + 200} ${preY + 170}`}
              fill="none" stroke="#7a4218" strokeWidth="1.2" strokeDasharray="3 3" />
        <polygon points={`${preX + 200},${preY + 170}
                          ${preX + 192},${preY + 164}
                          ${preX + 196},${preY + 178}`}
                 fill="#7a4218" />
        <text x={preX + 156} y={preY + 154} fontFamily="Georgia, serif"
              fontSize="9" fontStyle="italic" fill="#7a4218">Glu</text>
      </g>

      {/* vGlut1 + vGlut2 — vesicle loaders on each vesicle (small badges) */}
      <g className="bio-pw-inspectable" onClick={inspect('vglut1')}>
        <rect x={preX + 130} y={preY + 38} width="56" height="22" rx="4"
              fill="#dccba0" stroke="#7a4218" strokeWidth="1.2" />
        <text x={preX + 158} y={preY + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="10" fontWeight="bold"
              fill="#3a2e1f">vGlut1</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('vglut2')}>
        <rect x={preX + 196} y={preY + 38} width="56" height="22" rx="4"
              fill="#dccba0" stroke="#7a4218" strokeWidth="1.2" />
        <text x={preX + 224} y={preY + 53} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="10" fontWeight="bold"
              fill="#3a2e1f">vGlut2</text>
      </g>
      <text x={preX + 192} y={preY + 32} textAnchor="middle"
            fontFamily="Georgia, serif" fontSize="8" fontStyle="italic"
            fill="#6e3b1f">{t('vesicular Glu loaders', 'vesikuläre Glu-Lader')}</text>

      {/* Vesicle pool — ~12 reserve + RRP */}
      <g>
        {[
          { cx: preX + 200, cy: preY + 175, rrp: false },
          { cx: preX + 232, cy: preY + 165, rrp: false },
          { cx: preX + 262, cy: preY + 175, rrp: false },
          { cx: preX + 200, cy: preY + 210, rrp: false },
          { cx: preX + 232, cy: preY + 200, rrp: false },
          { cx: preX + 262, cy: preY + 210, rrp: false },
          { cx: preX + 200, cy: preY + 245, rrp: false },
          { cx: preX + 232, cy: preY + 235, rrp: false },
          { cx: preX + 262, cy: preY + 248, rrp: false },
          { cx: preX + 168, cy: preY + 198, rrp: false },
          { cx: preX + 168, cy: preY + 234, rrp: false },
          { cx: preX + 152, cy: preY + 220, rrp: false },
          // RRP near active zone
          { cx: preX + 220, cy: preY + 305, rrp: true },
          { cx: preX + 256, cy: preY + 320, rrp: true },
          { cx: preX + 192, cy: preY + 322, rrp: true },
        ].map((v, i) => {
          const isFusing = i === 13; // animate one fusing
          return (
            <g key={`ves-${i}`} className="bio-pw-inspectable"
               onClick={inspect('synaptic-vesicle')}>
              <circle cx={v.cx} cy={v.cy} r="9"
                      className={
                        v.rrp
                          ? 'bio-pw-vesicle bio-pw-anim-vesicle-bob'
                          : 'bio-pw-vesicle-reserve bio-pw-anim-vesicle-bob'
                      } />
              {/* glu cargo */}
              {[0, 1, 2, 3].map((j) => {
                const angle = (j / 4) * Math.PI * 2;
                return (
                  <circle key={j}
                          cx={v.cx + Math.cos(angle) * 3}
                          cy={v.cy + Math.sin(angle) * 3}
                          r="1.6"
                          className="bio-pw-nt-glyph-glu" />
                );
              })}
              {isFusing && (
                <circle cx={v.cx} cy={v.cy} r="9"
                        fill="none" stroke="#d27a3a" strokeWidth="1.2"
                        className="bio-pw-anim-vesicle-fuse" />
              )}
            </g>
          );
        })}
      </g>
      <text x={preX + 215} y={preY + 280} textAnchor="middle"
            fontFamily="Georgia, serif" fontSize="8" fontStyle="italic"
            fill="#6e3b1f">{t('reserve pool', 'Reservepool')}</text>
      <text x={preX + 215} y={preY + preH - 14} textAnchor="middle"
            fontFamily="Georgia, serif" fontSize="8" fontStyle="italic"
            fill="#6e3b1f">RRP / docked</text>

      {/* Active zone */}
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x={preX + 60} y={preY + preH - 8} width={preW - 120} height="6"
              fill="#7a4218" opacity="0.85" />
        <text x={preX + preW / 2} y={preY + preH + 14} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontStyle="italic"
              fill="#7a4218">{t('active zone (RIM·Munc13·RIM-BP)', 'aktive Zone (RIM·Munc13·RIM-BP)')}</text>
      </g>

      {/* Cav2.1 P/Q at active zone */}
      <g className="bio-pw-inspectable" onClick={inspect('cav-p-q')}>
        <rect x={preX + 100} y={preY + preH - 26} width="34" height="30" rx="3"
              fill="#dccba0" stroke="#7a4218" strokeWidth="1.6" />
        <text x={preX + 117} y={preY + preH - 12} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#3a2e1f">Cav2.1</text>
        <text x={preX + 117} y={preY + preH - 2} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">P/Q-type</text>
      </g>
      {/* Ca²⁺ entering Cav */}
      <g pointerEvents="none">
        {[0, 0.4, 0.8].map((d, i) => (
          <circle key={`pre-ca-${i}`} cx={preX + 117} cy={preY + preH - 30}
                  r="3.2" className="bio-pw-ion-ca bio-pw-anim-ca-influx"
                  style={{ animationDelay: `${d}s` }} />
        ))}
        <text x={preX + 117} y={preY + preH - 36} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#2a4d1c">Ca²⁺</text>
      </g>

      {/* Cav2.2 (N-type) — ancillary, less dominant */}
      <g className="bio-pw-inspectable" onClick={inspect('cav-n')}>
        <rect x={preX + preW - 130} y={preY + preH - 24} width="30" height="28" rx="3"
              fill="#e6dcc1" stroke="#8a6a3c" strokeWidth="1.2" />
        <text x={preX + preW - 115} y={preY + preH - 10} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#3a2e1f">Cav2.2</text>
        <text x={preX + preW - 115} y={preY + preH - 2} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">N-type</text>
      </g>

      {/* mGluR2/3 pre-synaptic autoreceptor */}
      <g className="bio-pw-inspectable" onClick={inspect('mglur2')}>
        <ellipse cx={preX + preW - 50} cy={preY + preH - 6} rx="22" ry="14"
                 className="bio-pw-receptor-metabotropic" />
        <text x={preX + preW - 50} y={preY + preH - 4} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold"
              fill="#3a2e1f">mGluR2/3</text>
        <text x={preX + preW - 50} y={preY + preH - 28} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">{t('autoreceptor (Gi)', 'Autorezeptor (Gi)')}</text>
        <text x={preX + preW - 50} y={preY + preH + 14} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">↓ Glu release</text>
      </g>

      {/* SNARE/RRP zoom-in box */}
      <g pointerEvents="none">
        <rect x={preX + 70} y={preY + preH - 78} width="32" height="20" rx="2"
              fill="#fff7e3" stroke="#7a4218" strokeWidth="0.8"
              strokeDasharray="2 2" />
        <text x={preX + 86} y={preY + preH - 64} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">SNARE</text>
      </g>

      {/* ============= SYNAPTIC CLEFT ============= */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x={cleftX} y={cleftY} width={cleftW} height={cleftH}
              className="bio-pw-cleft-bg" />
        <text x={cleftX + cleftW / 2} y={cleftY + cleftH / 2 + 4}
              textAnchor="middle" fontFamily="Georgia, serif" fontSize="9"
              fontStyle="italic" fill="#6e3b1f">
          {t('synaptic cleft (~20 nm)', 'synaptischer Spalt (~20 nm)')}
        </text>
      </g>

      {/* ~15 Glu molecules diffusing in cleft */}
      <g pointerEvents="none">
        {[
          [330, 510], [360, 524], [395, 514], [430, 522], [465, 510],
          [500, 524], [535, 514], [570, 522], [605, 510], [640, 524],
          [675, 514], [710, 522], [745, 510], [780, 524], [815, 514],
        ].map(([cx, cy], i) => (
          <circle key={`cleft-glu-${i}`} cx={cx} cy={cy} r="3.4"
                  className="bio-pw-nt-glyph-glu bio-pw-anim-nt-diffuse"
                  style={{ animationDelay: `${(i * 0.13) % 1.8}s` }} />
        ))}
      </g>

      {/* Glu-uptake arrow into EAAT2 */}
      <g pointerEvents="none">
        <path d={`M ${cleftX + 12} ${cleftY + 18}
                  Q ${cleftX - 30} ${cleftY + 4}, ${astroX + astroW - 12} ${astroY + 380}`}
              fill="none" stroke="#2a4d1c" strokeWidth="1.4" strokeDasharray="3 2" />
        <polygon points={`${astroX + astroW - 12},${astroY + 380}
                          ${astroX + astroW - 4},${astroY + 374}
                          ${astroX + astroW - 2},${astroY + 386}`}
                 fill="#2a4d1c" />
        <text x={cleftX - 20} y={cleftY + 0} fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#2a4d1c">Glu uptake</text>
      </g>

      {/* ============= POST-SYNAPTIC SPINE ============= */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path d={`M ${postX} ${postY}
                  L ${postX + postW} ${postY}
                  L ${postX + postW} ${postY + postH - 30}
                  Q ${postX + postW - 10} ${postY + postH + 10}, ${postX + postW - 100} ${postY + postH}
                  L ${postX + 100} ${postY + postH}
                  Q ${postX + 6} ${postY + postH + 10}, ${postX} ${postY + postH - 30}
                  Z`}
              className="bio-pw-post-spine bio-pw-anim-ltp-glow" />
        <text x={postX + postW / 2} y={postY + postH + 24} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="13" fontWeight="bold"
              fill="#7a4218">{t('Post-synaptic Spine — strengthened (LTP)',
                                 'Postsynaptischer Dorn — verstärkt (LTP)')}</text>
      </g>

      {/* PSD-95 scaffolding band */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x={postX + 30} y={postY + 2} width={postW - 60} height="6"
              fill="#7a4218" opacity="0.7" />
        <text x={postX + postW - 30} y={postY + 20} textAnchor="end"
              fontFamily="Georgia, serif" fontSize="8" fontStyle="italic"
              fill="#7a4218">PSD-95 · Homer · Shank</text>
      </g>

      {/* Spine apparatus (smooth ER) */}
      <g pointerEvents="none">
        <path d={`M ${postX + 250} ${postY + 140}
                  Q ${postX + 280} ${postY + 130}, ${postX + 310} ${postY + 145}
                  Q ${postX + 340} ${postY + 160}, ${postX + 370} ${postY + 145}
                  Q ${postX + 400} ${postY + 130}, ${postX + 430} ${postY + 145}`}
              fill="none" stroke="#7a4218" strokeWidth="1.2" />
        <text x={postX + 340} y={postY + 174} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontStyle="italic"
              fill="#6e3b1f">{t('spine apparatus (smooth ER, Ca²⁺ store)',
                                 'Spine-Apparat (sER, Ca²⁺-Speicher)')}</text>
      </g>

      {/* === AMPA receptor === */}
      <g className="bio-pw-inspectable" onClick={inspect('ampa-glua1')}>
        <rect x={postX + 60} y={postY + 10} width="60" height="44" rx="4"
              className="bio-pw-receptor-ionotropic bio-pw-anim-receptor-open" />
        {/* tetramer subunits as 4 stripes */}
        <line x1={postX + 75} y1={postY + 14} x2={postX + 75} y2={postY + 50}
              stroke="#7a4218" strokeWidth="0.8" />
        <line x1={postX + 90} y1={postY + 14} x2={postX + 90} y2={postY + 50}
              stroke="#7a4218" strokeWidth="0.8" />
        <line x1={postX + 105} y1={postY + 14} x2={postX + 105} y2={postY + 50}
              stroke="#7a4218" strokeWidth="0.8" />
        <text x={postX + 90} y={postY + 32} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="11" fontWeight="bold"
              fill="#3a2e1f">AMPA</text>
        <text x={postX + 90} y={postY + 46} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">GluA1-4</text>
      </g>
      {/* AMPA Na⁺ in / K⁺ out animations */}
      <g pointerEvents="none">
        {[0, 0.3, 0.6].map((d, i) => (
          <circle key={`ampa-na-${i}`} cx={postX + 80} cy={postY + 32}
                  r="2.5" className="bio-pw-ion-na bio-pw-anim-na-influx"
                  style={{ animationDelay: `${d}s` }} />
        ))}
        {[0, 0.4].map((d, i) => (
          <circle key={`ampa-k-${i}`} cx={postX + 100} cy={postY + 32}
                  r="2.5" className="bio-pw-ion-k bio-pw-anim-k-efflux"
                  style={{ animationDelay: `${d}s` }} />
        ))}
        <text x={postX + 80} y={postY + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontWeight="bold"
              fill="#2a4d1c">Na⁺ in</text>
        <text x={postX + 100} y={postY + 70} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontWeight="bold"
              fill="#3d2a5a">K⁺ out</text>
      </g>
      <g pointerEvents="none">
        <text x={postX + 90} y={postY - 4} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontStyle="italic"
              fill="#6e3b1f">{t('FAST excitation', 'schnelle Erregung')}</text>
      </g>
      {/* GluA2 sub-callout */}
      <g className="bio-pw-inspectable" onClick={inspect('ampa-glua2')}>
        <rect x={postX + 8} y={postY + 60} width="50" height="22" rx="3"
              fill="#fff7e3" stroke="#7a4218" strokeWidth="0.9" />
        <text x={postX + 33} y={postY + 73} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#3a2e1f">GluA2 (Q/R)</text>
        <text x={postX + 33} y={postY + 80} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">→ Ca²⁺-impermeable</text>
      </g>

      {/* === NMDA receptor — central, with Mg²⁺ block, Gly site === */}
      <g className="bio-pw-inspectable" onClick={inspect('nmda')}>
        <rect x={postX + 220} y={postY + 8} width="80" height="48" rx="4"
              className="bio-pw-receptor-ionotropic bio-pw-anim-receptor-open" />
        {/* heterotetramer NR1 / NR1 / NR2 / NR2 */}
        <line x1={postX + 240} y1={postY + 12} x2={postX + 240} y2={postY + 52}
              stroke="#7a4218" strokeWidth="0.8" />
        <line x1={postX + 260} y1={postY + 12} x2={postX + 260} y2={postY + 52}
              stroke="#7a4218" strokeWidth="0.8" />
        <line x1={postX + 280} y1={postY + 12} x2={postX + 280} y2={postY + 52}
              stroke="#7a4218" strokeWidth="0.8" />
        <text x={postX + 260} y={postY + 32} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="11" fontWeight="bold"
              fill="#3a2e1f">NMDA</text>
        <text x={postX + 260} y={postY + 48} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">NR1·NR2A-D</text>
      </g>
      {/* NR1 / NR2 click */}
      <g className="bio-pw-inspectable" onClick={inspect('nmda-nr1')}>
        <text x={postX + 230} y={postY + 22} fontFamily="Georgia, serif"
              fontSize="6" fontWeight="bold" fill="#2a4d1c">NR1</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('nmda-nr2a')}>
        <text x={postX + 270} y={postY + 22} fontFamily="Georgia, serif"
              fontSize="6" fontWeight="bold" fill="#2a4d1c">NR2A</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('nmda-nr2b')}>
        <text x={postX + 304} y={postY + 22} fontFamily="Georgia, serif"
              fontSize="6" fontWeight="bold" fill="#2a4d1c">NR2B</text>
      </g>

      {/* Mg²⁺ plug — distinctive teal-green ion blocking the channel */}
      <g pointerEvents="none">
        <circle cx={postX + 260} cy={postY + 32} r="6"
                fill="#3aa68a" stroke="#1c4a40" strokeWidth="1.2" />
        <text x={postX + 260} y={postY + 35} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontWeight="bold"
              fill="#fbf3e0">Mg²⁺</text>
        <line x1={postX + 260} y1={postY + 26} x2={postX + 320} y2={postY + 12}
              stroke="#1c4a40" strokeWidth="0.7" strokeDasharray="2 2" />
        <text x={postX + 322} y={postY + 12}
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#1c4a40">{t('voltage-dependent block', 'spannungsabhängige Blockade')}</text>
      </g>

      {/* Glycine co-agonist site (NR1) */}
      <g pointerEvents="none">
        <circle cx={postX + 232} cy={postY + 8} r="4"
                fill="#cfe0b8" stroke="#2a4d1c" strokeWidth="1" />
        <text x={postX + 232} y={postY + 11} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="5" fontWeight="bold"
              fill="#2a4d1c">Gly</text>
        <line x1={postX + 232} y1={postY + 4} x2={postX + 200} y2={postY - 18}
              stroke="#2a4d1c" strokeWidth="0.7" strokeDasharray="2 2" />
        <text x={postX + 200} y={postY - 22} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#2a4d1c">{t('Gly co-agonist (NR1)', 'Gly-Koagonist (NR1)')}</text>
      </g>

      {/* Coincidence detection callout */}
      <g pointerEvents="none">
        <rect x={postX + 200} y={postY - 50} width="160" height="22" rx="3"
              fill="#fff7e3" stroke="#7a4218" strokeWidth="0.9" />
        <text x={postX + 280} y={postY - 35} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#7a4218">{t('coincidence detector: V + Glu',
                                 'Koinzidenz: V + Glu')}</text>
      </g>

      {/* Ca²⁺ inflow when unblocked */}
      <g pointerEvents="none">
        {[0, 0.3, 0.6, 0.9].map((d, i) => (
          <circle key={`nmda-ca-${i}`} cx={postX + 260} cy={postY + 60}
                  r="3.4" className="bio-pw-ion-ca bio-pw-anim-ca-influx"
                  style={{ animationDelay: `${d}s` }} />
        ))}
        <text x={postX + 290} y={postY + 80} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold"
              fill="#2a4d1c">Ca²⁺</text>
        <text x={postX + 290} y={postY + 92} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#2a4d1c">{t('~5-10% of total current',
                                 '~5-10% des Gesamtstroms')}</text>
      </g>

      {/* Ketamine pore-blocker glyph */}
      <g className="bio-pw-inspectable" onClick={inspect('ketamine')}>
        <circle cx={postX + 260} cy={postY + 14} r="4"
                fill="#b53b2a" stroke="#3a2e1f" strokeWidth="0.9" />
        <text x={postX + 260} y={postY + 17} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="5" fontWeight="bold"
              fill="#fbf3e0">K</text>
        <line x1={postX + 260} y1={postY + 10} x2={postX + 380} y2={postY - 50}
              stroke="#b53b2a" strokeWidth="0.7" strokeDasharray="2 2" />
        <text x={postX + 380} y={postY - 56} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontStyle="italic"
              fill="#b53b2a">{t('ketamine / PCP / memantine',
                                 'Ketamin / PCP / Memantin')}</text>
        <text x={postX + 380} y={postY - 46} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#b53b2a">(open-channel block)</text>
      </g>

      {/* === Kainate receptor === */}
      <g className="bio-pw-inspectable" onClick={inspect('kainate-glu-r5')}>
        <rect x={postX + 340} y={postY + 14} width="56" height="40" rx="4"
              className="bio-pw-receptor-ionotropic" />
        <line x1={postX + 354} y1={postY + 18} x2={postX + 354} y2={postY + 50}
              stroke="#7a4218" strokeWidth="0.8" />
        <line x1={postX + 368} y1={postY + 18} x2={postX + 368} y2={postY + 50}
              stroke="#7a4218" strokeWidth="0.8" />
        <line x1={postX + 382} y1={postY + 18} x2={postX + 382} y2={postY + 50}
              stroke="#7a4218" strokeWidth="0.8" />
        <text x={postX + 368} y={postY + 32} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold"
              fill="#3a2e1f">Kainate</text>
        <text x={postX + 368} y={postY + 46} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">GluK1-5</text>
      </g>
      <text x={postX + 368} y={postY - 4} textAnchor="middle"
            fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
            fill="#6e3b1f">{t('smaller currents', 'kleinere Ströme')}</text>

      {/* === mGluR1 (Group I) === */}
      <g className="bio-pw-inspectable" onClick={inspect('mglur1')}>
        <ellipse cx={postX + 440} cy={postY + 32} rx="28" ry="20"
                 className="bio-pw-receptor-metabotropic" />
        {/* 7-pass GPCR helices hint */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = postX + 416 + i * 7;
          return (
            <line key={`m1h-${i}`} x1={x} y1={postY + 18} x2={x} y2={postY + 46}
                  stroke="#7a4218" strokeWidth="0.6" opacity="0.6" />
          );
        })}
        <text x={postX + 440} y={postY + 35} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold"
              fill="#3a2e1f">mGluR1</text>
      </g>
      <text x={postX + 440} y={postY + 64} textAnchor="middle"
            fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
            fill="#6e3b1f">{t('Group I · Gq · IP₃/DAG', 'Gruppe I · Gq · IP₃/DAG')}</text>

      {/* === mGluR5 === */}
      <g className="bio-pw-inspectable" onClick={inspect('mglur5')}>
        <ellipse cx={postX + 504} cy={postY + 32} rx="28" ry="20"
                 className="bio-pw-receptor-metabotropic" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = postX + 480 + i * 7;
          return (
            <line key={`m5h-${i}`} x1={x} y1={postY + 18} x2={x} y2={postY + 46}
                  stroke="#7a4218" strokeWidth="0.6" opacity="0.6" />
          );
        })}
        <text x={postX + 504} y={postY + 35} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold"
              fill="#3a2e1f">mGluR5</text>
      </g>
      <text x={postX + 504} y={postY + 64} textAnchor="middle"
            fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
            fill="#6e3b1f">{t('Group I (LTD trigger)', 'Gruppe I (LTD-Auslöser)')}</text>

      {/* === mGluR4 (Group III) === */}
      <g className="bio-pw-inspectable" onClick={inspect('mglur4')}>
        <ellipse cx={postX + 552} cy={postY + 26} rx="20" ry="14"
                 className="bio-pw-receptor-metabotropic" />
        <text x={postX + 552} y={postY + 29} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="8" fontWeight="bold"
              fill="#3a2e1f">mGluR4</text>
      </g>
      <text x={postX + 552} y={postY + 50} textAnchor="middle"
            fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
            fill="#6e3b1f">{t('Grp III · Gi', 'Gr. III · Gi')}</text>

      {/* EAAT3 (post-synaptic neuronal Glu transporter) */}
      <g className="bio-pw-inspectable" onClick={inspect('eaat3')}>
        <rect x={postX + postW - 50} y={postY + 80} width="40" height="30" rx="3"
              fill="#dccba0" stroke="#7a4218" strokeWidth="1.2" />
        <text x={postX + postW - 30} y={postY + 94} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fontWeight="bold"
              fill="#3a2e1f">EAAT3</text>
        <text x={postX + postW - 30} y={postY + 104} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">{t('on neurons', 'auf Neuronen')}</text>
      </g>

      {/* ============= LTP CASCADE INSIDE SPINE ============= */}
      <g pointerEvents="none">
        {/* Ca²⁺ → CaMKII */}
        <path d={`M ${postX + 260} ${postY + 78}
                  Q ${postX + 240} ${postY + 110}, ${postX + 220} ${postY + 130}`}
              fill="none" stroke="#2a4d1c" strokeWidth="1.4" />
        <polygon points={`${postX + 220},${postY + 130}
                          ${postX + 226},${postY + 122}
                          ${postX + 232},${postY + 134}`}
                 fill="#2a4d1c" />
        <text x={postX + 245} y={postY + 100} fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#2a4d1c">
          Ca²⁺ → CaM
        </text>
      </g>

      {/* CaMKII enzyme */}
      <g pointerEvents="none">
        <rect x={postX + 175} y={postY + 130} width="90" height="30" rx="6"
              fill="#cfe0b8" stroke="#2a4d1c" strokeWidth="1.5" />
        <text x={postX + 220} y={postY + 148} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="11" fontWeight="bold"
              fill="#2a4d1c">CaMKII</text>
        <text x={postX + 220} y={postY + 158} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fill="#6e3b1f">{t('autophosphorylates @T286', 'autophosphoryliert @T286')}</text>
      </g>

      {/* CaMKII → AMPA insertion arrow */}
      <g pointerEvents="none">
        <path d={`M ${postX + 175} ${postY + 145}
                  Q ${postX + 130} ${postY + 130}, ${postX + 100} ${postY + 60}`}
              fill="none" stroke="#2a4d1c" strokeWidth="1.4" strokeDasharray="3 2" />
        <polygon points={`${postX + 100},${postY + 60}
                          ${postX + 96},${postY + 70}
                          ${postX + 108},${postY + 68}`}
                 fill="#2a4d1c" />
        <text x={postX + 132} y={postY + 110} fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#2a4d1c"
              fontWeight="bold">↑ AMPA insert</text>
      </g>

      {/* Tiny "newly-inserted AMPA" markers (extra dots above PSD) */}
      <g pointerEvents="none">
        {[postX + 150, postX + 165, postX + 180].map((cx, i) => (
          <g key={`new-ampa-${i}`}>
            <rect x={cx} y={postY + 12} width="6" height="8" rx="1"
                  fill="#dccba0" stroke="#2a4d1c" strokeWidth="0.8" />
          </g>
        ))}
        <text x={postX + 180} y={postY - 6} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
              fontWeight="bold" fill="#2a4d1c">
          {t('newly-inserted AMPA', 'neu eingebaute AMPA')}
        </text>
      </g>

      {/* Group I mGluR cascade hint (IP₃ → ER) */}
      <g pointerEvents="none">
        <path d={`M ${postX + 472} ${postY + 56}
                  Q ${postX + 440} ${postY + 100}, ${postX + 400} ${postY + 145}`}
              fill="none" stroke="#7a4218" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x={postX + 420} y={postY + 110} fontFamily="Georgia, serif"
              fontSize="7" fontStyle="italic" fill="#7a4218">
          IP₃ → Ca²⁺ (ER)
        </text>
      </g>

      {/* Strengthened-synapse glow legend */}
      <g pointerEvents="none">
        <rect x={postX + 330} y={postY + 130} width="180" height="40" rx="4"
              fill="#fff7e3" stroke="#2a4d1c" strokeWidth="1.2"
              className="bio-pw-anim-ltp-glow" />
        <text x={postX + 420} y={postY + 148} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="10" fontWeight="bold"
              fill="#2a4d1c">{t('Strengthened synapse', 'Verstärkte Synapse')}</text>
        <text x={postX + 420} y={postY + 162} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7" fontStyle="italic"
              fill="#6e3b1f">{t('LTP: hours → decades', 'LTP: Stunden → Jahrzehnte')}</text>
      </g>

      {/* Stoichiometry / quantitative annotations strip */}
      <g pointerEvents="none">
        <rect x={postX + 30} y={postY + 200} width={postW - 60} height="58" rx="4"
              fill="#fbf3e0" stroke="#7a4218" strokeWidth="0.9" />
        <text x={postX + 50} y={postY + 218} fontFamily="Georgia, serif"
              fontSize="9" fontWeight="bold" fill="#7a4218">
          {t('Quantitative facts', 'Quantitative Daten')}
        </text>
        <text x={postX + 50} y={postY + 232} fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">
          • {t('Most abundant excitatory NT (~80% of synapses)',
                'Häufigster erregender NT (~80% der Synapsen)')}
        </text>
        <text x={postX + 50} y={postY + 244} fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">
          • {t('Astrocytic EAAT2 = ~90% of brain Glu uptake',
                'Astrozytärer EAAT2 = ~90% der zerebralen Glu-Aufnahme')}
        </text>
        <text x={postX + 50} y={postY + 256} fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">
          • {t('NMDA Ca²⁺ permeability ~5-10% of total current; LTP duration: hours → lifetime',
                'NMDA-Ca²⁺-Permeabilität ~5-10% des Gesamtstroms; LTP-Dauer: Stunden → lebenslang')}
        </text>
      </g>

      {/* ============= RIGHT-SIDE PANELS ============= */}
      {/* LTP vs LTD comparison */}
      <g className="bio-pw-inspectable" onClick={inspect('hippocampus-ca1')}>
        <rect x={panelX} y="80" width={panelW} height="180" rx="6"
              className="bio-pw-callout-box" />
        <text x={panelX + panelW / 2} y="100" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="13" fontWeight="bold"
              fill="#7a4218">{t('LTP / LTD — synaptic plasticity',
                                 'LTP / LTD — synaptische Plastizität')}</text>
        {/* LTP column */}
        <text x={panelX + 18} y="124" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#2a4d1c">LTP</text>
        <text x={panelX + 18} y="138" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">• {t('high-freq (100 Hz)', 'hohe Freq (100 Hz)')}</text>
        <text x={panelX + 18} y="150" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">• {t('strong NMDA Ca²⁺', 'starkes NMDA-Ca²⁺')}</text>
        <text x={panelX + 18} y="162" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">• CaMKII → P-AMPA</text>
        <text x={panelX + 18} y="174" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">• {t('↑ AMPA inserted', '↑ AMPA eingebaut')}</text>
        <text x={panelX + 18} y="186" fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#2a4d1c">
          {t('hours → decades · hippocampus', 'Stunden → Jahrzehnte · Hippokampus')}
        </text>

        {/* divider */}
        <line x1={panelX + panelW / 2} y1="112" x2={panelX + panelW / 2} y2="248"
              stroke="#7a4218" strokeWidth="0.8" strokeDasharray="2 2" />

        {/* LTD column */}
        <text x={panelX + panelW / 2 + 18} y="124" fontFamily="Georgia, serif"
              fontSize="11" fontWeight="bold" fill="#8a3a4a">LTD</text>
        <text x={panelX + panelW / 2 + 18} y="138" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">• {t('low-freq (1 Hz)', 'niedrige Freq (1 Hz)')}</text>
        <text x={panelX + panelW / 2 + 18} y="150" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">• {t('weak NMDA Ca²⁺', 'schwaches NMDA-Ca²⁺')}</text>
        <text x={panelX + panelW / 2 + 18} y="162" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">• calcineurin (PP2B)</text>
        <text x={panelX + panelW / 2 + 18} y="174" fontFamily="Georgia, serif"
              fontSize="8" fill="#3a2e1f">• {t('AMPA endocytosis', 'AMPA-Endozytose')}</text>
        <text x={panelX + panelW / 2 + 18} y="186" fontFamily="Georgia, serif"
              fontSize="8" fontStyle="italic" fill="#8a3a4a">
          {t('cerebellum (mGluR5) · hippo', 'Kleinhirn (mGluR5) · Hippo')}
        </text>

        {/* mini Ca²⁺-frequency curve */}
        <g pointerEvents="none">
          <line x1={panelX + 18} y1="240" x2={panelX + panelW - 18} y2="240"
                stroke="#3a2e1f" strokeWidth="0.7" />
          <line x1={panelX + 18} y1="240" x2={panelX + 18} y2="200"
                stroke="#3a2e1f" strokeWidth="0.7" />
          <path d={`M ${panelX + 18} 230
                    Q ${panelX + 80} 234, ${panelX + 130} 230
                    Q ${panelX + 200} 218, ${panelX + 260} 210
                    Q ${panelX + 340} 200, ${panelX + panelW - 24} 204`}
                fill="none" stroke="#7a4218" strokeWidth="1.2" />
          <text x={panelX + 90} y="252" fontFamily="Georgia, serif"
                fontSize="6" fontStyle="italic" fill="#8a3a4a">LTD threshold</text>
          <text x={panelX + 290} y="252" fontFamily="Georgia, serif"
                fontSize="6" fontStyle="italic" fill="#2a4d1c">LTP threshold</text>
          <text x={panelX + panelW / 2} y="216" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="6" fontStyle="italic"
                fill="#3a2e1f">post-syn [Ca²⁺]</text>
        </g>
      </g>

      {/* DRUG PANEL */}
      <g>
        <rect x={panelX} y="280" width={panelW} height="180" rx="6"
              className="bio-pw-callout-drug" />
        <text x={panelX + panelW / 2} y="300" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="13" fontWeight="bold"
              fill="#1a3a5e">{t('Drug Effects', 'Pharmakologie')}</text>

        {/* Each drug — clickable */}
        <g className="bio-pw-inspectable" onClick={inspect('ketamine-as-antidepressant')}>
          <rect x={panelX + 12} y="312" width={panelW - 24} height="22" rx="3"
                fill="#fbf3e0" stroke="#1a3a5e" strokeWidth="0.7" />
          <circle cx={panelX + 24} cy="323" r="5" fill="#b53b2a"
                  stroke="#3a2e1f" strokeWidth="0.7" />
          <text x={panelX + 24} y="326" textAnchor="middle"
                fontFamily="Georgia, serif" fontSize="6" fontWeight="bold"
                fill="#fbf3e0">K</text>
          <text x={panelX + 38} y="320" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">Ketamine</text>
          <text x={panelX + 38} y="330" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('NMDA pore-blocker · sub-anaesth = rapid antidepressant',
               'NMDA-Porenblocker · sub-anästh = schneller Antidepressivum')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('pcp')}>
          <rect x={panelX + 12} y="338" width={(panelW - 30) / 2} height="22" rx="3"
                fill="#fbf3e0" stroke="#1a3a5e" strokeWidth="0.7" />
          <text x={panelX + 24} y="352" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">PCP</text>
          <text x={panelX + 60} y="352" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('NMDA blocker (psychotomimetic)', 'NMDA-Blocker (psychotomimetisch)')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('dxm')}>
          <rect x={panelX + 18 + (panelW - 30) / 2} y="338" width={(panelW - 30) / 2} height="22" rx="3"
                fill="#fbf3e0" stroke="#1a3a5e" strokeWidth="0.7" />
          <text x={panelX + 30 + (panelW - 30) / 2} y="352" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">DXM</text>
          <text x={panelX + 70 + (panelW - 30) / 2} y="352" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('antitussive · NMDA blocker', 'Antitussivum · NMDA-Blocker')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('memantine')}>
          <rect x={panelX + 12} y="364" width={panelW - 24} height="22" rx="3"
                fill="#fbf3e0" stroke="#1a3a5e" strokeWidth="0.7" />
          <text x={panelX + 24} y="378" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">Memantine</text>
          <text x={panelX + 96} y="378" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('low-affinity NMDA blocker · Alzheimer’s',
               'niederaffiner NMDA-Blocker · Alzheimer')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('riluzole')}>
          <rect x={panelX + 12} y="390" width={panelW - 24} height="22" rx="3"
                fill="#fbf3e0" stroke="#1a3a5e" strokeWidth="0.7" />
          <text x={panelX + 24} y="404" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">Riluzole</text>
          <text x={panelX + 78} y="404" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('Glu suppression + Nav block · ALS', 'Glu-Suppression + Nav-Block · ALS')}
          </text>
        </g>

        <g pointerEvents="none">
          <rect x={panelX + 12} y="416" width={panelW - 24} height="34" rx="3"
                fill="#fbf3e0" stroke="#1a3a5e" strokeWidth="0.7" />
          <text x={panelX + 24} y="430" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">
            {t('Toxin tools', 'Toxine als Tools')}
          </text>
          <text x={panelX + 24} y="442" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('Kainate (research toxin) · Domoate (amnesic shellfish poisoning)',
               'Kainat (Forschungstoxin) · Domoat (amnestische Muschelvergiftung)')}
          </text>
        </g>
      </g>

      {/* DISEASE PANEL */}
      <g>
        <rect x={panelX} y="480" width={panelW} height="170" rx="6"
              className="bio-pw-callout-disease" />
        <text x={panelX + panelW / 2} y="500" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="13" fontWeight="bold"
              fill="#6b3a8a">{t('Disease Implications', 'Klinische Bezüge')}</text>

        <g className="bio-pw-inspectable" onClick={inspect('schizophrenia')}>
          <rect x={panelX + 12} y="514" width={panelW - 24} height="22" rx="3"
                fill="#fbf3e0" stroke="#6b3a8a" strokeWidth="0.7" />
          <text x={panelX + 24} y="528" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">
            {t('Schizophrenia', 'Schizophrenie')}
          </text>
          <text x={panelX + 110} y="528" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('NMDA hypofunction hypothesis', 'NMDA-Hypofunktions-Hypothese')}
          </text>
        </g>

        <g pointerEvents="none">
          <rect x={panelX + 12} y="540" width={panelW - 24} height="22" rx="3"
                fill="#fbf3e0" stroke="#6b3a8a" strokeWidth="0.7" />
          <text x={panelX + 24} y="554" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">
            {t('Stroke / ischemia', 'Schlaganfall / Ischämie')}
          </text>
          <text x={panelX + 130} y="554" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('Glu excitotoxicity → cell death', 'Glu-Exzitotoxizität → Zelltod')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('als')}>
          <rect x={panelX + 12} y="566" width={panelW - 24} height="22" rx="3"
                fill="#fbf3e0" stroke="#6b3a8a" strokeWidth="0.7" />
          <text x={panelX + 24} y="580" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">ALS</text>
          <text x={panelX + 60} y="580" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('motor-neuron Glu excitotoxicity', 'Motorneuron-Exzitotoxizität')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('alzheimers')}>
          <rect x={panelX + 12} y="592" width={panelW - 24} height="22" rx="3"
                fill="#fbf3e0" stroke="#6b3a8a" strokeWidth="0.7" />
          <text x={panelX + 24} y="606" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">
            {t('Alzheimer’s', 'Alzheimer')}
          </text>
          <text x={panelX + 92} y="606" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('chronic excitotoxicity → memantine', 'chron. Exzitotox. → Memantin')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('epilepsy-temporal')}>
          <rect x={panelX + 12} y="618" width={panelW - 24} height="22" rx="3"
                fill="#fbf3e0" stroke="#6b3a8a" strokeWidth="0.7" />
          <text x={panelX + 24} y="632" fontFamily="Georgia, serif"
                fontSize="9" fontWeight="bold" fill="#3a2e1f">
            {t('Epilepsy (temporal)', 'Epilepsie (temporal)')}
          </text>
          <text x={panelX + 130} y="632" fontFamily="Georgia, serif"
                fontSize="7" fontStyle="italic" fill="#6e3b1f">
            {t('Glu/GABA imbalance · mossy fibre sprouting',
               'Glu/GABA-Ungleichgewicht · Moosfaser-Sprossung')}
          </text>
        </g>
      </g>

      {/* ============= REGION CHIPS (clickable brain regions) ============= */}
      <g transform="translate(900 670)">
        <text x="0" y="0" fontFamily="Georgia, serif" fontSize="10"
              fontWeight="bold" fill="#7a4218">
          {t('Where Glu dominates →', 'Wo Glu dominiert →')}
        </text>
        <g className="bio-pw-inspectable" onClick={inspect('hippocampus-ca1')}>
          <rect x="0" y="10" width="78" height="20" rx="4"
                fill="#f1e3c1" stroke="#7a4218" strokeWidth="1" />
          <text x="39" y="24" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="8" fontWeight="bold" fill="#3a2e1f">Hippo CA1</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('hippocampus-ca3')}>
          <rect x="84" y="10" width="78" height="20" rx="4"
                fill="#f1e3c1" stroke="#7a4218" strokeWidth="1" />
          <text x="123" y="24" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="8" fontWeight="bold" fill="#3a2e1f">Hippo CA3</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('cerebellum')}>
          <rect x="168" y="10" width="78" height="20" rx="4"
                fill="#f1e3c1" stroke="#7a4218" strokeWidth="1" />
          <text x="207" y="24" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="8" fontWeight="bold" fill="#3a2e1f">Cerebellum</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('dlpfc')}>
          <rect x="252" y="10" width="78" height="20" rx="4"
                fill="#f1e3c1" stroke="#7a4218" strokeWidth="1" />
          <text x="291" y="24" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="8" fontWeight="bold" fill="#3a2e1f">dlPFC</text>
        </g>
        <g className="bio-pw-inspectable" onClick={inspect('mpfc')}>
          <rect x="336" y="10" width="78" height="20" rx="4"
                fill="#f1e3c1" stroke="#7a4218" strokeWidth="1" />
          <text x="375" y="24" textAnchor="middle" fontFamily="Georgia, serif"
                fontSize="8" fontWeight="bold" fill="#3a2e1f">mPFC</text>
        </g>
      </g>

      {/* ============= LEGEND / SCALE BAR ============= */}
      <g className="bio-pw-scale-bar" transform="translate(40 850)">
        <line x1="0" y1="0" x2="80" y2="0" />
        <line x1="0" y1="-4" x2="0" y2="4" />
        <line x1="80" y1="-4" x2="80" y2="4" />
        <text x="40" y="-7" textAnchor="middle">~50 nm</text>
      </g>

      {/* Legend strip */}
      <g transform="translate(160 836)" pointerEvents="none">
        <rect x="0" y="0" width="700" height="40" rx="4"
              fill="#fbf3e0" stroke="#7a4218" strokeWidth="0.8" />
        <circle cx="14" cy="14" r="5" className="bio-pw-nt-glyph-glu" />
        <text x="24" y="17" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">Glu</text>
        <circle cx="60" cy="14" r="5" className="bio-pw-ion-ca" />
        <text x="70" y="17" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">Ca²⁺</text>
        <circle cx="110" cy="14" r="5" fill="#3aa68a" stroke="#1c4a40" strokeWidth="0.8" />
        <text x="120" y="17" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">Mg²⁺ block</text>
        <circle cx="180" cy="14" r="5" className="bio-pw-ion-na" />
        <text x="190" y="17" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">Na⁺</text>
        <circle cx="220" cy="14" r="5" className="bio-pw-ion-k" />
        <text x="230" y="17" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">K⁺</text>
        <rect x="265" y="9" width="14" height="10" className="bio-pw-receptor-ionotropic" />
        <text x="282" y="17" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          {t('ionotropic (channel)', 'ionotrop (Kanal)')}
        </text>
        <ellipse cx="370" cy="14" rx="9" ry="6" className="bio-pw-receptor-metabotropic" />
        <text x="382" y="17" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          {t('metabotropic (GPCR)', 'metabotrop (GPCR)')}
        </text>
        <rect x="475" y="9" width="14" height="10" rx="2"
              fill="#9bc079" stroke="#2a4d1c" strokeWidth="0.8" />
        <text x="492" y="17" fontFamily="Georgia, serif" fontSize="8" fill="#3a2e1f">
          {t('EAAT transporter', 'EAAT-Transporter')}
        </text>
        <text x="14" y="32" fontFamily="Georgia, serif" fontSize="7"
              fontStyle="italic" fill="#6e3b1f">
          {t('animations: vesicle fuse · NT diffusion · receptor open · ion influx · LTP glow',
             'Animationen: Vesikel-Fusion · NT-Diffusion · Rezeptor-Öffnung · Ionen-Einstrom · LTP-Glühen')}
        </text>
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(GlutamateDetailLayout);
