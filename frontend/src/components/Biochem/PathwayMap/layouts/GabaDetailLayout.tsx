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
 * Stage 2 — schoolbook spread of a GABAergic synapse.
 *
 * Layout (1400 x 900):
 *   - left  : pre-synaptic terminal with GAD65/GAD67 synthesis inset, vGAT-loaded
 *             vesicles, Cav2.2 active zone, Ca²⁺ influx, fusion -> cleft
 *   - mid   : synaptic cleft with diffusing GABA, GAT1/2/3 reuptake, astrocytic
 *             GABA-T (GABA-shunt) and the glutamine cycle back to the neuron
 *   - right : postsynaptic spine split into a pentameric GABA-A (Cl⁻) channel
 *             on the LEFT half and a GABA-B GPCR + heteroreceptor on the RIGHT
 *   - bottom: drug panel (BZDs, barbiturates, Z-drugs, neurosteroids, baclofen,
 *             tiagabine, vigabatrin, etc.) + disease panel (GAD, epilepsy,
 *             insomnia, alcohol withdrawal, stiff person, postpartum depression)
 *             + tiny GABA-shunt cycle bypass diagram
 */
function GabaDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ----- core geometry -----
  const preLeft = 60;
  const preRight = 540;
  const preTop = 90;
  const preBot = 430;

  const cleftLeft = preRight;
  const cleftRight = 800;
  const cleftTop = 380;
  const cleftBot = 470;

  const spineLeft = cleftRight;
  const spineRight = 1340;
  const spineTop = 380;
  const spineBot = 720;

  // pre-synaptic membrane line
  const preMemY = cleftTop;
  // post-synaptic membrane line
  const postMemY = cleftBot;

  // active zone (where vesicles fuse)
  const azStart = 240;
  const azEnd = 460;

  // GABA-A (left half of post spine)
  const gabaAxC = 920;
  const gabaAyC = 540;

  // GABA-B (right half of post spine)
  const gabaBxC = 1180;
  const gabaByC = 540;

  // small util — vesicle positions
  const vesicles: Array<{ cx: number; cy: number; r: number; pool: 'rrp' | 'reserve' | 'docked' }> = [
    // docked / readily releasable on active zone
    { cx: 270, cy: 360, r: 13, pool: 'docked' },
    { cx: 320, cy: 358, r: 13, pool: 'docked' },
    { cx: 380, cy: 360, r: 13, pool: 'docked' },
    { cx: 430, cy: 360, r: 13, pool: 'docked' },
    // RRP
    { cx: 250, cy: 320, r: 12, pool: 'rrp' },
    { cx: 310, cy: 318, r: 12, pool: 'rrp' },
    { cx: 370, cy: 320, r: 12, pool: 'rrp' },
    { cx: 430, cy: 320, r: 12, pool: 'rrp' },
    // reserve pool further back
    { cx: 220, cy: 270, r: 11, pool: 'reserve' },
    { cx: 270, cy: 260, r: 11, pool: 'reserve' },
    { cx: 330, cy: 264, r: 11, pool: 'reserve' },
    { cx: 390, cy: 258, r: 11, pool: 'reserve' },
    { cx: 450, cy: 270, r: 11, pool: 'reserve' },
  ];

  // GABA glyph (small teal hexagon used everywhere in the cleft)
  const gabaGlyph = (cx: number, cy: number, r: number, key: string, animClass?: string) => (
    <g key={key} className={animClass} transform={`translate(${cx} ${cy})`}>
      <polygon
        points={`0,${-r} ${r * 0.87},${-r * 0.5} ${r * 0.87},${r * 0.5} 0,${r} ${-r * 0.87},${r * 0.5} ${-r * 0.87},${-r * 0.5}`}
        className="bio-pw-nt-glyph-gaba"
      />
    </g>
  );

  // free-cleft GABA after release (a cloud)
  const cleftGaba: Array<[number, number]> = [
    [560, 410], [600, 425], [640, 415], [680, 430], [720, 410], [760, 420],
    [580, 440], [620, 445], [660, 438], [700, 450], [740, 442], [780, 440],
    [610, 425], [690, 420], [730, 430],
  ];

  // GABA-A pentamer subunit positions (5 around a centre)
  const pentR = 44;
  const pentSubs: Array<{ name: string; angle: number; full: string; id?: string }> = [
    { name: 'α₁', angle: -90, full: 'α1 (GABA-A α₁)', id: 'gaba-a-alpha1' },
    { name: 'β₂', angle: -18, full: 'β2', id: 'gaba-a' },
    { name: 'α₂', angle: 54,  full: 'α2 (anxiolysis)', id: 'gaba-a-alpha2' },
    { name: 'γ₂', angle: 126, full: 'γ2 (BZD site)', id: 'gaba-a-bzd-site' },
    { name: 'β₂', angle: 198, full: 'β2', id: 'gaba-a' },
  ];

  // Drug panel slots — bottom strip (y = 760-880)
  const drugRow = [
    { id: 'diazepam',     label: 'Diazepam',     hint: t('BZD α₁/α₂ PAM', 'BZD α₁/α₂ PAM'),       x: 30,   color: '#3a4a6a' },
    { id: 'alprazolam',   label: 'Alprazolam',   hint: t('BZD anxiolytic', 'BZD anxiolytisch'),     x: 145,  color: '#3a4a6a' },
    { id: 'lorazepam',    label: 'Lorazepam',    hint: t('BZD anxiolytic', 'BZD anxiolytisch'),     x: 260,  color: '#3a4a6a' },
    { id: 'phenobarbital',label: 'Phenobarbital',hint: t('barbiturate', 'Barbiturat'),              x: 375,  color: '#5a4a3a' },
    { id: 'propofol',     label: 'Propofol',     hint: t('IV anaesthetic', 'IV-Anästhetikum'),      x: 490,  color: '#4a5a4a' },
    { id: 'ethanol',      label: 'Ethanol',      hint: t('multi-site PAM', 'Mehrfach-PAM'),         x: 605,  color: '#7a5a3a' },
    { id: 'baclofen',     label: 'Baclofen',     hint: t('GABA-B agonist', 'GABA-B-Agonist'),       x: 720,  color: '#4a6b34' },
    { id: 'gabapentin',   label: 'Gabapentin',   hint: t('Cav α₂δ binder', 'Cav-α₂δ-Binder'),       x: 835,  color: '#6e3b1f' },
    { id: 'valproate',    label: 'Valproate',    hint: t('GABA-T inhibitor', 'GABA-T-Hemmer'),      x: 950,  color: '#8a3a4a' },
    { id: 'levetiracetam',label: 'Levetiracetam',hint: t('SV2A modulator', 'SV2A-Modulator'),       x: 1065, color: '#3a4a6a' },
  ];

  return (
    <svg
      className="bio-pw-svg bio-pw-neuro-svg"
      viewBox="0 0 1400 900"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* ============ Title & subtitle ============ */}
      <text x="700" y="32" textAnchor="middle" className="bio-pw-stage-title-svg">
        {t('GABA Synapse — main inhibitory neurotransmitter (~20% of synapses)',
           'GABA-Synapse — Hauptsächlicher inhibitorischer Neurotransmitter (~20% der Synapsen)')}
      </text>
      <text x="700" y="52" textAnchor="middle" className="bio-pw-cm-label-sub">
        {t('Almost every clinical sedative, anaesthetic and many anticonvulsants act here',
           'Fast jedes klinische Sedativum, Anästhetikum und viele Antikonvulsiva wirken hier')}
      </text>

      {/* ============ PRE-SYNAPTIC TERMINAL ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path
          d={`M ${preLeft} ${preTop + 40}
              Q ${preLeft - 8} ${preTop - 10} ${preLeft + 60} ${preTop - 6}
              L ${preRight - 30} ${preTop}
              Q ${preRight + 18} ${preTop + 30} ${preRight + 4} ${preMemY}
              L ${preLeft + 30} ${preMemY}
              Q ${preLeft - 16} ${preMemY - 30} ${preLeft} ${preTop + 40} Z`}
          className="bio-pw-pre-terminal"
        />
        <text x="80" y="80" className="bio-pw-cm-label" fontSize="13" fontWeight="bold">
          {t('Pre-synaptic terminal (GABAergic)', 'Präsynaptischer Terminal (GABAerg)')}
        </text>
      </g>

      {/* ----- Synthesis inset (top-left) — Glu -> GABA via GAD65/GAD67 ----- */}
      <g className="bio-pw-callout-box bio-pw-inspectable" onClick={inspect('gad65')}>
        <rect x="80" y="105" width="280" height="135" rx="6" />
      </g>
      <text x="92" y="122" fontSize="10" fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">
        {t('Synthesis: Glu → GABA', 'Synthese: Glu → GABA')}
      </text>

      {/* glutamine arrow in (from astrocyte) */}
      <g pointerEvents="none">
        <text x="92" y="138" fontSize="8" fill="#6e3b1f" fontStyle="italic" fontFamily="Georgia, serif">
          {t('from astrocyte: Gln', 'vom Astrozyt: Gln')}
        </text>
        <path d="M 130 142 L 160 142" stroke="#6e3b1f" strokeWidth="1.2" />
        <polygon points="160,140 166,142 160,144" fill="#6e3b1f" />
      </g>

      {/* Glu hexagon */}
      <g className="bio-pw-inspectable" onClick={inspect('glutamate')}>
        <polygon points="170,142 180,138 190,142 190,152 180,156 170,152"
                 className="bio-pw-nt-glyph-glu" />
        <text x="180" y="151" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontWeight="bold">Glu</text>
      </g>

      {/* arrow Glu -> GABA over GAD65/67 */}
      <path d="M 196 148 L 244 148" stroke="#3a2e1f" strokeWidth="1.2" />
      <polygon points="244,145 252,148 244,151" fill="#3a2e1f" />

      {/* GAD enzymes */}
      <g className="bio-pw-inspectable" onClick={inspect('gad65')}>
        <rect x="200" y="158" width="44" height="18" rx="3"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="1" />
        <text x="222" y="171" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2e1f">GAD65</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('gad67')}>
        <rect x="200" y="180" width="44" height="18" rx="3"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="1" strokeDasharray="2 2" />
        <text x="222" y="193" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2e1f">GAD67</text>
      </g>
      <text x="248" y="171" fontSize="7" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('vesicle-bound', 'vesikelgebunden')}
      </text>
      <text x="248" y="193" fontSize="7" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('cytosolic', 'zytosolisch')}
      </text>
      {/* PLP cofactor */}
      <g pointerEvents="none">
        <circle cx="222" cy="212" r="6" fill="#f4d35e" stroke="#6e3b1f" strokeWidth="0.8" />
        <text x="222" y="215" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#3a2e1f">PLP</text>
        <text x="234" y="216" fontSize="7" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
          {t('B6 cofactor', 'B6-Cofaktor')}
        </text>
      </g>

      {/* GABA hexagon (product) */}
      <g className="bio-pw-inspectable" onClick={inspect('gaba')}>
        <polygon points="276,142 290,136 304,142 304,156 290,162 276,156"
                 className="bio-pw-nt-glyph-gaba" />
        <text x="290" y="153" textAnchor="middle" fontSize="9" fill="#fbf3e0" fontWeight="bold">GABA</text>
      </g>
      <text x="290" y="178" textAnchor="middle" fontSize="7" fill="#6e3b1f"
            fontStyle="italic" fontFamily="Georgia, serif">
        {t('decarboxylation: Glu → GABA + CO₂', 'Decarboxylierung: Glu → GABA + CO₂')}
      </text>

      {/* GABA-shunt micro-arrow back to TCA */}
      <text x="92" y="232" fontSize="7" fill="#6e3b1f" fontStyle="italic" fontFamily="Georgia, serif">
        {t('GABA-shunt: bypasses α-KG → succinate', 'GABA-Shunt: umgeht α-KG → Succinat')}
      </text>

      {/* ----- vGAT vesicle loader on representative vesicles ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('vgat')}>
        <rect x="478" y="298" width="40" height="14" rx="3" fill="#e3d7b9" stroke="#3a2e1f" strokeWidth="1" />
        <text x="498" y="309" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2e1f">vGAT</text>
        <text x="498" y="322" textAnchor="middle" fontSize="6" fontStyle="italic" fill="#6e3b1f"
              fontFamily="Georgia, serif">{t('packs GABA+Gly', 'packt GABA+Gly')}</text>
        <line x1="478" y1="305" x2="462" y2="318" stroke="#3a2e1f" strokeWidth="0.8" />
      </g>

      {/* ----- Vesicle pools ----- */}
      <g>
        {vesicles.map((v, i) => {
          const cls = v.pool === 'reserve' ? 'bio-pw-vesicle-reserve' : 'bio-pw-vesicle';
          const animCls = v.pool === 'reserve' ? 'bio-pw-anim-vesicle-bob' : '';
          return (
            <g key={`ves-${i}`}
               className={`bio-pw-inspectable bio-pw-vesicle ${animCls}`}
               onClick={inspect('synaptic-vesicle')}>
              <circle cx={v.cx} cy={v.cy} r={v.r} className={cls} />
              {/* GABA cargo dots inside */}
              <circle cx={v.cx - 3} cy={v.cy - 2} r="1.6" fill="#2d6a6a" />
              <circle cx={v.cx + 3} cy={v.cy - 1} r="1.6" fill="#2d6a6a" />
              <circle cx={v.cx} cy={v.cy + 3} r="1.6" fill="#2d6a6a" />
              {/* tiny vGAT decoration on docked */}
              {v.pool === 'docked' && (
                <rect x={v.cx - 4} y={v.cy + v.r - 1} width="8" height="3"
                      fill="#dccba0" stroke="#3a2e1f" strokeWidth="0.4" />
              )}
            </g>
          );
        })}
      </g>
      <text x="350" y="298" fontSize="8" fill="#6e3b1f" fontStyle="italic" fontFamily="Georgia, serif">
        {t('reserve pool', 'Reserve-Pool')}
      </text>
      <text x="350" y="338" fontSize="8" fill="#6e3b1f" fontStyle="italic" fontFamily="Georgia, serif">
        {t('readily-releasable (RRP)', 'sofort verfügbar (RRP)')}
      </text>

      {/* ----- Pre-synaptic membrane ----- */}
      <line x1={preLeft + 30} y1={preMemY} x2={preRight + 4} y2={preMemY}
            stroke="#3a2e1f" strokeWidth="1.6" />

      {/* ----- Active zone ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x={azStart} y={preMemY - 3} width={azEnd - azStart} height="6"
              fill="#6e3b1f" opacity="0.45" />
        <text x={(azStart + azEnd) / 2} y={preMemY - 8} textAnchor="middle"
              fontSize="9" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
          {t('active zone', 'aktive Zone')}
        </text>
      </g>

      {/* ----- Cav2.2 channel + Ca²⁺ influx ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('cav-n')}>
        <rect x="475" y={preMemY - 16} width="22" height="32" rx="3"
              className="bio-pw-channel-open" />
        <text x="486" y={preMemY + 5} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#3a2e1f">
          Cav2.2
        </text>
        <text x="486" y={preMemY - 22} textAnchor="middle" fontSize="7" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          (N-type)
        </text>
      </g>
      {/* Ca²⁺ entering through Cav2.2 — animated */}
      <g pointerEvents="none">
        {[0, 1, 2].map((i) => (
          <g key={`ca-${i}`} className="bio-pw-anim-ca-influx" style={{ animationDelay: `${-i * 0.45}s` }}>
            <circle cx="486" cy={preMemY - 4 + i * 6} r="3.4" className="bio-pw-ion-ca" />
            <text x="486" y={preMemY - 1 + i * 6} textAnchor="middle" fontSize="5"
                  fontWeight="bold" fill="#fbf3e0">Ca</text>
          </g>
        ))}
      </g>

      {/* second Cav2.2 closer to az */}
      <g className="bio-pw-inspectable" onClick={inspect('cav-n')}>
        <rect x="222" y={preMemY - 16} width="22" height="32" rx="3"
              className="bio-pw-channel-open" />
        <text x="233" y={preMemY + 5} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#3a2e1f">
          Cav2.2
        </text>
      </g>
      <g pointerEvents="none">
        {[0, 1, 2].map((i) => (
          <g key={`ca2-${i}`} className="bio-pw-anim-ca-influx" style={{ animationDelay: `${-i * 0.5 - 0.2}s` }}>
            <circle cx="233" cy={preMemY - 4 + i * 6} r="3.4" className="bio-pw-ion-ca" />
            <text x="233" y={preMemY - 1 + i * 6} textAnchor="middle" fontSize="5"
                  fontWeight="bold" fill="#fbf3e0">Ca</text>
          </g>
        ))}
      </g>

      {/* ----- Vesicle fusion event animation (one of the docked) ----- */}
      <g pointerEvents="none">
        <g className="bio-pw-anim-vesicle-fuse" transform="translate(380 360)">
          <circle r="13" className="bio-pw-vesicle" opacity="0.85" />
        </g>
      </g>

      {/* ============ SYNAPTIC CLEFT ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x={preLeft + 30} y={cleftTop} width={cleftRight - preLeft - 30}
              height={cleftBot - cleftTop} className="bio-pw-cleft-bg" />
      </g>
      <text x={(preLeft + cleftRight) / 2} y="478" textAnchor="middle"
            fontSize="9" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('synaptic cleft (~20 nm). GABA lifetime ~ms, fast diffusion + GAT clearance',
           'synaptischer Spalt (~20 nm). GABA-Lebensdauer ~ms, schnelle Diffusion + GAT-Clearance')}
      </text>

      {/* GABA molecules diffusing across cleft (animated) */}
      <g pointerEvents="none">
        {cleftGaba.map(([x, y], i) => (
          <g key={`cgaba-${i}`} className="bio-pw-anim-nt-diffuse"
             style={{ animationDelay: `${-(i % 6) * 0.3}s` }}>
            <polygon
              points={`${x},${y - 6} ${x + 5},${y - 3} ${x + 5},${y + 3} ${x},${y + 6} ${x - 5},${y + 3} ${x - 5},${y - 3}`}
              className="bio-pw-nt-glyph-gaba"
            />
          </g>
        ))}
      </g>

      {/* ----- GAT1 (neuronal reuptake) ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('gat1')}>
        <rect x="100" y={preMemY - 4} width="26" height="14" rx="3"
              fill="#e3d7b9" stroke="#3a2e1f" strokeWidth="1.2" />
        <text x="113" y={preMemY + 6} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#3a2e1f">GAT1</text>
        <text x="113" y={preMemY - 8} textAnchor="middle" fontSize="6" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          {t('neuronal · cortex', 'neuronal · Cortex')}
        </text>
      </g>
      {/* tiagabine red marker on GAT1 */}
      <g pointerEvents="none">
        <circle cx="113" cy={preMemY + 18} r="9" fill="none" stroke="#b53b2a"
                strokeWidth="1.8" strokeDasharray="3 2" />
        <text x="113" y={preMemY + 21} textAnchor="middle" fontSize="7"
              fontWeight="bold" fill="#b53b2a">⊘</text>
        <text x="138" y={preMemY + 22} fontSize="8" fontWeight="bold" fill="#b53b2a"
              fontFamily="Georgia, serif">Tiagabine</text>
      </g>

      {/* GABA being recaptured by GAT1 — small arrow */}
      <g pointerEvents="none">
        <polygon points="113,420 117,432 109,432" fill="#3a2e1f" opacity="0.8" />
        <line x1="113" y1="420" x2="113" y2={preMemY + 4} stroke="#3a2e1f" strokeWidth="1"
              strokeDasharray="2 2" />
      </g>

      {/* ----- GAT3 (astrocytic) ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('gat3')}>
        <rect x="565" y={postMemY - 14} width="26" height="14" rx="3"
              fill="#e3d7b9" stroke="#3a2e1f" strokeWidth="1.2" />
        <text x="578" y={postMemY - 4} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#3a2e1f">GAT3</text>
        <text x="578" y={postMemY + 6} textAnchor="middle" fontSize="6" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          {t('astrocytic', 'astrozytär')}
        </text>
      </g>

      {/* ----- GAT2 (extrasynaptic) ----- */}
      <g className="bio-pw-inspectable" onClick={inspect('gat2')}>
        <rect x="650" y={postMemY - 14} width="26" height="14" rx="3"
              fill="#e3d7b9" stroke="#3a2e1f" strokeWidth="1.2" strokeDasharray="2 2" />
        <text x="663" y={postMemY - 4} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#3a2e1f">GAT2</text>
        <text x="663" y={postMemY + 6} textAnchor="middle" fontSize="6" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          {t('extrasynaptic', 'extrasynaptisch')}
        </text>
      </g>

      {/* ============ ASTROCYTE (lower-mid) ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('astrocyte')}>
        <path
          d={`M 540 540
              Q 520 525 540 510
              L 700 504
              Q 740 510 750 535
              Q 760 570 720 595
              L 590 600
              Q 540 590 540 540 Z`}
          fill="#eef0e6"
          stroke="#3a2e1f"
          strokeWidth="1.4"
        />
        <text x="640" y="528" textAnchor="middle" fontSize="11" fontWeight="bold"
              fill="#3a2e1f" fontFamily="Georgia, serif">
          {t('Astrocyte', 'Astrozyt')}
        </text>
      </g>

      {/* GABA-T enzyme inside astrocyte */}
      <g className="bio-pw-inspectable" onClick={inspect('gaba-t')}>
        <rect x="600" y="544" width="60" height="18" rx="3"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="1.2" />
        <text x="630" y="557" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3a2e1f">
          GABA-T
        </text>
      </g>
      <text x="630" y="576" textAnchor="middle" fontSize="7" fontStyle="italic"
            fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('GABA → SSA → succinate', 'GABA → SSA → Succinat')}
      </text>

      {/* vigabatrin red marker on GABA-T */}
      <g pointerEvents="none">
        <circle cx="668" cy="553" r="9" fill="none" stroke="#b53b2a"
                strokeWidth="1.8" strokeDasharray="3 2" />
        <text x="668" y="556" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#b53b2a">⊘</text>
        <text x="685" y="556" fontSize="8" fontWeight="bold" fill="#b53b2a"
              fontFamily="Georgia, serif">Vigabatrin</text>
        <text x="685" y="566" fontSize="6" fontStyle="italic" fill="#b53b2a"
              fontFamily="Georgia, serif">{t('irreversible', 'irreversibel')}</text>
      </g>

      {/* TCA cycle / GABA-shunt arrow inside astrocyte */}
      <g pointerEvents="none">
        <text x="555" y="585" fontSize="8" fontStyle="italic" fill="#4a6b34"
              fontFamily="Georgia, serif">
          {t('→ TCA (succinate)', '→ Citratzyklus (Succinat)')}
        </text>
        <path d="M 600 588 L 545 588" stroke="#4a6b34" strokeWidth="1.2" />
        <polygon points="545,585 540,588 545,591" fill="#4a6b34" />
      </g>

      {/* glutamine return loop (astrocyte -> neuron) */}
      <g pointerEvents="none">
        <path d="M 560 540 C 480 540, 360 240, 290 200"
              stroke="#4a6b34" strokeWidth="1.2" fill="none" strokeDasharray="3 3" />
        <polygon points="290,200 296,194 296,206" fill="#4a6b34" />
        <text x="430" y="370" fontSize="8" fontStyle="italic" fill="#4a6b34"
              fontFamily="Georgia, serif">
          {t('glutamine cycle (Gln → neuron)', 'Glutamin-Zyklus (Gln → Neuron)')}
        </text>
      </g>

      {/* ============ POSTSYNAPTIC SPINE ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path
          d={`M ${spineLeft + 4} ${postMemY}
              L 1320 ${postMemY}
              Q 1360 ${postMemY + 30} 1340 ${postMemY + 60}
              L 1340 ${spineBot - 30}
              Q 1320 ${spineBot} 1280 ${spineBot}
              L ${spineLeft + 70} ${spineBot - 10}
              Q ${spineLeft - 10} ${spineBot - 30} ${spineLeft + 4} ${postMemY} Z`}
          className="bio-pw-post-spine"
        />
        <text x="1080" y={spineBot - 10} textAnchor="middle" fontSize="12" fontWeight="bold"
              fill="#3a2e1f" fontFamily="Georgia, serif">
          {t('Post-synaptic dendritic spine', 'Postsynaptischer dendritischer Dorn')}
        </text>
      </g>

      {/* postsynaptic membrane line */}
      <line x1={spineLeft + 4} y1={postMemY} x2="1320" y2={postMemY}
            stroke="#3a2e1f" strokeWidth="1.6" />

      {/* PSD (postsynaptic density) thickening */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x="820" y={postMemY + 1} width="380" height="4" fill="#3a2e1f" opacity="0.65" />
        <text x="824" y={postMemY + 14} fontSize="6" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          {t('PSD — gephyrin scaffold (GABA-A clusters)', 'PSD — Gephyrin-Gerüst (GABA-A-Cluster)')}
        </text>
      </g>

      {/* divider between GABA-A and GABA-B halves */}
      <line x1="1050" y1={postMemY + 30} x2="1050" y2={spineBot - 20}
            stroke="#6e3b1f" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.6" />
      <text x="824" y={postMemY - 4} fontSize="7"
            fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">
        {t('GABA-A — fast/phasic/Cl⁻', 'GABA-A — schnell/phasisch/Cl⁻')}
      </text>
      <text x="1056" y={postMemY - 4} fontSize="7"
            fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">
        {t('GABA-B — slow/tonic/GPCR', 'GABA-B — langsam/tonisch/GPCR')}
      </text>

      {/* ============ GABA-A receptor (pentamer) ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('gaba-a')}>
        {/* receptor body — pentameric ring */}
        <circle cx={gabaAxC} cy={gabaAyC} r={pentR + 8} className="bio-pw-receptor-ionotropic" />
        {/* central Cl⁻ pore */}
        <circle cx={gabaAxC} cy={gabaAyC} r="9" fill="#cdd9d4" stroke="#3a2e1f" strokeWidth="1" />
        <text x={gabaAxC} y={gabaAyC + 3} textAnchor="middle" fontSize="9"
              fontWeight="bold" fill="#2a4658" fontFamily="Georgia, serif">Cl⁻</text>
      </g>

      {/* 5 subunits with names */}
      {pentSubs.map((s) => {
        const a = (s.angle * Math.PI) / 180;
        const cx = gabaAxC + Math.cos(a) * pentR;
        const cy = gabaAyC + Math.sin(a) * pentR;
        const handler = s.id ? inspect(s.id) : undefined;
        return (
          <g key={s.name} className={s.id ? 'bio-pw-inspectable' : ''} onClick={handler}>
            <circle cx={cx} cy={cy} r="14"
                    fill="#dccba0" stroke="#3a2e1f" strokeWidth="1.4" />
            <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9"
                  fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">{s.name}</text>
          </g>
        );
      })}

      {/* GABA-A label + stoichiometry */}
      <text x={gabaAxC} y={gabaAyC + pentR + 36} textAnchor="middle" fontSize="11"
            fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">GABA-A</text>
      <text x={gabaAxC} y={gabaAyC + pentR + 50} textAnchor="middle" fontSize="8"
            fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        2α + 2β + 1γ (e.g. α₁β₂γ₂)
      </text>

      {/* binding-site arrows pointing INTO the receptor */}
      {/* GABA site (α/β interface) — top-left */}
      <g pointerEvents="none">
        <line x1={gabaAxC - 90} y1={gabaAyC - 80} x2={gabaAxC - 30} y2={gabaAyC - 28}
              stroke="#3a2e1f" strokeWidth="1.1" />
        <polygon points={`${gabaAxC - 30},${gabaAyC - 28} ${gabaAxC - 38},${gabaAyC - 30} ${gabaAxC - 36},${gabaAyC - 22}`}
                 fill="#3a2e1f" />
        <text x={gabaAxC - 92} y={gabaAyC - 84} textAnchor="end" fontSize="8"
              fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">GABA site</text>
        <text x={gabaAxC - 92} y={gabaAyC - 73} textAnchor="end" fontSize="7"
              fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
          (α/β interface, ×2)
        </text>
      </g>

      {/* BZD site (α/γ) */}
      <g className="bio-pw-inspectable" onClick={inspect('gaba-a-bzd-site')}>
        <line x1={gabaAxC - 100} y1={gabaAyC + 10} x2={gabaAxC - 36} y2={gabaAyC + 4}
              stroke="#3a4a6a" strokeWidth="1.4" />
        <polygon points={`${gabaAxC - 36},${gabaAyC + 4} ${gabaAxC - 44},${gabaAyC} ${gabaAxC - 44},${gabaAyC + 8}`}
                 fill="#3a4a6a" />
        <text x={gabaAxC - 104} y={gabaAyC + 12} textAnchor="end" fontSize="8"
              fontWeight="bold" fill="#3a4a6a" fontFamily="Georgia, serif">BZD site</text>
        <text x={gabaAxC - 104} y={gabaAyC + 22} textAnchor="end" fontSize="7"
              fontStyle="italic" fill="#3a4a6a" fontFamily="Georgia, serif">
          α/γ interface
        </text>
      </g>

      {/* Barbiturate site */}
      <g pointerEvents="none">
        <line x1={gabaAxC - 80} y1={gabaAyC + 80} x2={gabaAxC - 24} y2={gabaAyC + 30}
              stroke="#5a4a3a" strokeWidth="1.1" />
        <polygon points={`${gabaAxC - 24},${gabaAyC + 30} ${gabaAxC - 32},${gabaAyC + 26} ${gabaAxC - 30},${gabaAyC + 36}`}
                 fill="#5a4a3a" />
        <text x={gabaAxC - 82} y={gabaAyC + 92} textAnchor="end" fontSize="8"
              fontWeight="bold" fill="#5a4a3a" fontFamily="Georgia, serif">
          Barbiturate site
        </text>
        <text x={gabaAxC - 82} y={gabaAyC + 102} textAnchor="end" fontSize="7"
              fontStyle="italic" fill="#5a4a3a" fontFamily="Georgia, serif">
          {t('↑ open duration', '↑ Öffnungsdauer')}
        </text>
      </g>

      {/* Neurosteroid site */}
      <g pointerEvents="none">
        <line x1={gabaAxC + 70} y1={gabaAyC + 90} x2={gabaAxC + 30} y2={gabaAyC + 30}
              stroke="#88527c" strokeWidth="1.1" />
        <polygon points={`${gabaAxC + 30},${gabaAyC + 30} ${gabaAxC + 38},${gabaAyC + 28} ${gabaAxC + 36},${gabaAyC + 38}`}
                 fill="#88527c" />
        <text x={gabaAxC + 72} y={gabaAyC + 102} fontSize="8"
              fontWeight="bold" fill="#88527c" fontFamily="Georgia, serif">
          Neurosteroid
        </text>
        <text x={gabaAxC + 72} y={gabaAyC + 112} fontSize="7"
              fontStyle="italic" fill="#88527c" fontFamily="Georgia, serif">
          (allopregnanolone)
        </text>
      </g>

      {/* Propofol / etomidate site (top-right) */}
      <g pointerEvents="none">
        <line x1={gabaAxC + 90} y1={gabaAyC - 70} x2={gabaAxC + 30} y2={gabaAyC - 24}
              stroke="#4a5a4a" strokeWidth="1.1" />
        <polygon points={`${gabaAxC + 30},${gabaAyC - 24} ${gabaAxC + 38},${gabaAyC - 28} ${gabaAxC + 36},${gabaAyC - 18}`}
                 fill="#4a5a4a" />
        <text x={gabaAxC + 92} y={gabaAyC - 76} fontSize="8"
              fontWeight="bold" fill="#4a5a4a" fontFamily="Georgia, serif">
          Propofol / Etomidate
        </text>
        <text x={gabaAxC + 92} y={gabaAyC - 66} fontSize="7"
              fontStyle="italic" fill="#4a5a4a" fontFamily="Georgia, serif">
          β-subunit
        </text>
      </g>

      {/* Picrotoxin (channel pore) */}
      <g pointerEvents="none">
        <line x1={gabaAxC + 80} y1={gabaAyC + 4} x2={gabaAxC + 12} y2={gabaAyC + 2}
              stroke="#b53b2a" strokeWidth="1.2" strokeDasharray="3 2" />
        <polygon points={`${gabaAxC + 12},${gabaAyC + 2} ${gabaAxC + 20},${gabaAyC - 2} ${gabaAxC + 20},${gabaAyC + 6}`}
                 fill="#b53b2a" />
        <text x={gabaAxC + 82} y={gabaAyC + 4} fontSize="8" fontWeight="bold"
              fill="#b53b2a" fontFamily="Georgia, serif">Picrotoxin</text>
        <text x={gabaAxC + 82} y={gabaAyC + 14} fontSize="7" fontStyle="italic"
              fill="#b53b2a" fontFamily="Georgia, serif">
          (pore blocker)
        </text>
      </g>

      {/* Ethanol allosteric annotation */}
      <g pointerEvents="none">
        <text x={gabaAxC} y={gabaAyC - pentR - 22} textAnchor="middle" fontSize="7"
              fontStyle="italic" fill="#7a5a3a" fontFamily="Georgia, serif">
          {t('ethanol — multiple allosteric sites (PAM)',
             'Ethanol — mehrere allosterische Stellen (PAM)')}
        </text>
      </g>

      {/* Bicuculline — competitive antagonist */}
      <g pointerEvents="none">
        <text x={gabaAxC} y={gabaAyC - pentR - 38} textAnchor="middle" fontSize="7" fontWeight="bold"
              fill="#b53b2a" fontFamily="Georgia, serif">Bicuculline (competitive antag.)</text>
      </g>

      {/* Flumazenil (BZD antagonist) */}
      <g pointerEvents="none">
        <text x={gabaAxC - 110} y={gabaAyC + 38} fontSize="7" fontWeight="bold"
              fill="#3a4a6a" fontFamily="Georgia, serif">Flumazenil</text>
        <text x={gabaAxC - 110} y={gabaAyC + 47} fontSize="6" fontStyle="italic"
              fill="#3a4a6a" fontFamily="Georgia, serif">
          (BZD antag.)
        </text>
      </g>

      {/* Cl⁻ inflow animation through GABA-A pore */}
      <g pointerEvents="none">
        {[0, 1, 2, 3].map((i) => (
          <g key={`cl-${i}`} className="bio-pw-anim-cl-influx"
             style={{ animationDelay: `${-i * 0.4}s` }}>
            <circle cx={gabaAxC} cy={postMemY + 4 + i * 6} r="3.6" className="bio-pw-ion-cl" />
            <text x={gabaAxC} y={postMemY + 7 + i * 6} textAnchor="middle"
                  fontSize="5" fontWeight="bold" fill="#fbf3e0">Cl</text>
          </g>
        ))}
      </g>

      {/* extrasynaptic δ-containing GABA-A (tonic inhibition) */}
      <g className="bio-pw-inspectable" onClick={inspect('gaba-a')}>
        <circle cx="800" cy={postMemY + 14} r="14"
                fill="#dccba0" stroke="#3a2e1f" strokeWidth="1.2" strokeDasharray="2 2" />
        <text x="800" y={postMemY + 18} textAnchor="middle" fontSize="7" fontWeight="bold"
              fill="#3a2e1f" fontFamily="Georgia, serif">α₄βδ</text>
      </g>
      <text x="800" y={postMemY + 42} textAnchor="middle" fontSize="7" fontStyle="italic"
            fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('extrasynaptic — tonic inhibition', 'extrasynaptisch — tonische Hemmung')}
      </text>

      {/* synaptic γ-containing receptor (alongside main pentamer) */}
      <text x={gabaAxC} y={gabaAyC + pentR + 22} textAnchor="middle" fontSize="7"
            fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('synaptic — phasic IPSC (γ-containing)', 'synaptisch — phasische IPSC (γ-haltig)')}
      </text>

      {/* membrane potential outcome arrow */}
      <g pointerEvents="none">
        <path d={`M ${gabaAxC} ${spineBot - 90} l 0 30`} stroke="#3a2e1f" strokeWidth="1.2" />
        <polygon points={`${gabaAxC - 5},${spineBot - 60} ${gabaAxC + 5},${spineBot - 60} ${gabaAxC},${spineBot - 50}`}
                 fill="#3a2e1f" />
        <text x={gabaAxC} y={spineBot - 38} textAnchor="middle" fontSize="9"
              fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">
          {t('hyperpolarisation → IPSP', 'Hyperpolarisation → IPSP')}
        </text>
        <text x={gabaAxC} y={spineBot - 26} textAnchor="middle" fontSize="7" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          E_Cl ≈ −70 mV
        </text>
      </g>

      {/* ============ GABA-B receptor (GPCR) — RIGHT half ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('gaba-b')}>
        {/* GPCR body */}
        <rect x={gabaBxC - 40} y={gabaByC - 32} width="80" height="64" rx="10"
              className="bio-pw-receptor-metabotropic" />
        {/* 7 transmembrane pass hints */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line
            key={`tm-${i}`}
            x1={gabaBxC - 30 + i * 10}
            y1={gabaByC - 28}
            x2={gabaBxC - 30 + i * 10}
            y2={gabaByC + 28}
            stroke="#6e3b1f"
            strokeWidth="0.9"
          />
        ))}
        <text x={gabaBxC} y={gabaByC + 4} textAnchor="middle" fontSize="9"
              fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">GABA-B</text>
        <text x={gabaBxC} y={gabaByC - 14} textAnchor="middle" fontSize="7"
              fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
          B1 + B2 heterodimer
        </text>
      </g>

      {/* G-protein heterotrimer below */}
      <g pointerEvents="none">
        <circle cx={gabaBxC - 18} cy={gabaByC + 50} r="8"
                fill="#e6dcc1" stroke="#3a2e1f" strokeWidth="1" />
        <text x={gabaBxC - 18} y={gabaByC + 53} textAnchor="middle" fontSize="7"
              fontWeight="bold" fill="#3a2e1f">αi</text>
        <circle cx={gabaBxC + 4} cy={gabaByC + 56} r="7"
                fill="#e6dcc1" stroke="#3a2e1f" strokeWidth="1" />
        <text x={gabaBxC + 4} y={gabaByC + 59} textAnchor="middle" fontSize="6"
              fontWeight="bold" fill="#3a2e1f">β</text>
        <circle cx={gabaBxC + 22} cy={gabaByC + 50} r="6"
                fill="#e6dcc1" stroke="#3a2e1f" strokeWidth="1" />
        <text x={gabaBxC + 22} y={gabaByC + 53} textAnchor="middle" fontSize="6"
              fontWeight="bold" fill="#3a2e1f">γ</text>
      </g>

      {/* K+ efflux (downstream of Gi) */}
      <g pointerEvents="none">
        <text x={gabaBxC + 80} y={gabaByC + 6} fontSize="8" fontWeight="bold"
              fill="#3d2a5a" fontFamily="Georgia, serif">→ open Kir3 (K⁺ ↑)</text>
        <text x={gabaBxC + 80} y={gabaByC + 18} fontSize="8" fontWeight="bold"
              fill="#3d2a5a" fontFamily="Georgia, serif">→ close Cav (Ca²⁺ ↓)</text>
        <text x={gabaBxC + 80} y={gabaByC + 30} fontSize="8" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          {t('slow / sustained inhibition', 'langsame / anhaltende Hemmung')}
        </text>
      </g>

      {/* K+ ions emerging upward (to indicate efflux) */}
      <g pointerEvents="none">
        {[0, 1, 2].map((i) => (
          <g key={`k-${i}`} className="bio-pw-anim-k-efflux"
             style={{ animationDelay: `${-i * 0.5}s` }}>
            <circle cx={gabaBxC + 50} cy={gabaByC + 18 - i * 6} r="3.2" className="bio-pw-ion-k" />
            <text x={gabaBxC + 50} y={gabaByC + 21 - i * 6} textAnchor="middle"
                  fontSize="5" fontWeight="bold" fill="#fbf3e0">K</text>
          </g>
        ))}
      </g>

      {/* Baclofen marker on GABA-B (drug arrow) */}
      <g pointerEvents="none">
        <line x1={gabaBxC + 70} y1={gabaByC - 60} x2={gabaBxC + 24} y2={gabaByC - 24}
              stroke="#4a6b34" strokeWidth="1.4" strokeDasharray="3 2" />
        <polygon points={`${gabaBxC + 24},${gabaByC - 24} ${gabaBxC + 32},${gabaByC - 28} ${gabaBxC + 32},${gabaByC - 18}`}
                 fill="#4a6b34" />
        <text x={gabaBxC + 72} y={gabaByC - 64} fontSize="8" fontWeight="bold"
              fill="#4a6b34" fontFamily="Georgia, serif">Baclofen</text>
        <text x={gabaBxC + 72} y={gabaByC - 54} fontSize="7" fontStyle="italic"
              fill="#4a6b34" fontFamily="Georgia, serif">
          (B1 agonist, spasticity)
        </text>
      </g>

      {/* Pre-synaptic GABA-B autoreceptor on terminal — clickable */}
      <g className="bio-pw-inspectable" onClick={inspect('gaba-b')}>
        <rect x="495" y={preMemY - 20} width="22" height="22" rx="5"
              fill="#d8c9aa" stroke="#6e3b1f" strokeWidth="1.2" strokeDasharray="2 2" />
        <text x="506" y={preMemY - 6} textAnchor="middle" fontSize="6"
              fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">B-auto</text>
      </g>
      <text x="490" y={preMemY - 26} fontSize="7" fontStyle="italic" fill="#6e3b1f"
            fontFamily="Georgia, serif">
        {t('GABA-B autoreceptor', 'GABA-B-Autorezeptor')}
      </text>

      {/* ============ Right-side info column (between cleft & spine) ============ */}
      <g className="bio-pw-callout-box bio-pw-inspectable" onClick={inspect('gaba')}>
        <rect x="1245" y="80" width="140" height="80" rx="6" />
      </g>
      <text x="1252" y="98" fontSize="9" fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">
        {t('Quick stats', 'Eckdaten')}
      </text>
      <text x="1252" y="112" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
        {t('Major inhibitory NT', 'Hauptsächl. inhib. NT')}
      </text>
      <text x="1252" y="124" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
        ~20% {t('of synapses', 'der Synapsen')}
      </text>
      <text x="1252" y="136" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
        E_Cl ≈ −70 mV
      </text>
      <text x="1252" y="148" fontSize="8" fill="#3a2e1f" fontFamily="Georgia, serif">
        P_Cl ≈ 10⁻⁷ cm/s
      </text>

      {/* GABA-shunt mini diagram */}
      <g className="bio-pw-callout-box bio-pw-inspectable" onClick={inspect('gaba-t')}>
        <rect x="1245" y="170" width="140" height="180" rx="6" />
      </g>
      <text x="1315" y="188" textAnchor="middle" fontSize="9" fontWeight="bold"
            fill="#3a2e1f" fontFamily="Georgia, serif">GABA-shunt</text>
      {/* tiny cycle bypass */}
      <g pointerEvents="none">
        <ellipse cx="1315" cy="270" rx="46" ry="60"
                 fill="none" stroke="#4a6b34" strokeWidth="1" strokeDasharray="2 2" />
        <text x="1315" y="216" textAnchor="middle" fontSize="7"
              fill="#4a6b34" fontFamily="Georgia, serif">α-KG</text>
        <text x="1267" y="270" textAnchor="middle" fontSize="7"
              fill="#4a6b34" fontFamily="Georgia, serif">Glu</text>
        <text x="1315" y="328" textAnchor="middle" fontSize="7"
              fontWeight="bold" fill="#2d6a6a" fontFamily="Georgia, serif">GABA</text>
        <text x="1363" y="270" textAnchor="middle" fontSize="7"
              fill="#4a6b34" fontFamily="Georgia, serif">SSA</text>
        <text x="1315" y="280" textAnchor="middle" fontSize="6" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">→ succinate → TCA</text>
        {/* directional ticks */}
        <polygon points="1267,250 1262,254 1267,258" fill="#4a6b34" />
        <polygon points="1310,224 1314,219 1318,224" fill="#4a6b34" />
        <polygon points="1363,290 1368,286 1363,282" fill="#4a6b34" />
        <polygon points="1320,326 1316,331 1312,326" fill="#4a6b34" />
      </g>

      {/* ============ DRUG PANEL (bottom) ============ */}
      <g className="bio-pw-callout-drug" pointerEvents="none">
        <rect x="20" y="745" width="1170" height="138" rx="6" />
      </g>
      <text x="34" y="763" fontSize="11" fontWeight="bold" fill="#3a4a6a" fontFamily="Georgia, serif">
        {t('GABA pharmacology — almost every clinical sedative & many anticonvulsants',
           'GABA-Pharmakologie — fast jedes klinische Sedativum & viele Antikonvulsiva')}
      </text>

      {drugRow.map((d) => (
        <g key={d.id} className="bio-pw-inspectable bio-pw-callout-drug"
           onClick={inspect(d.id)}>
          <rect x={d.x} y="775" width="105" height="42" rx="4" fill="#e6ecf2"
                stroke={d.color} strokeWidth="1.2" />
          <text x={d.x + 52} y="794" textAnchor="middle" fontSize="9" fontWeight="bold"
                fill={d.color} fontFamily="Georgia, serif">{d.label}</text>
          <text x={d.x + 52} y="808" textAnchor="middle" fontSize="7" fontStyle="italic"
                fill="#3a2e1f" fontFamily="Georgia, serif">{d.hint}</text>
        </g>
      ))}

      {/* second drug-info row — descriptive labels not all clickable */}
      <g pointerEvents="none" fontFamily="Georgia, serif" fill="#3a2e1f">
        <text x="34" y="836" fontSize="8">
          <tspan fontWeight="bold">BZD:</tspan> {t('PAM at α/γ — anxiolysis (α₂), sedation (α₁), anticonvulsant; rev. by Flumazenil',
                                                   'PAM an α/γ — Anxiolyse (α₂), Sedierung (α₁), Antikonvulsivum; Antagonist Flumazenil')}
        </text>
        <text x="34" y="850" fontSize="8">
          <tspan fontWeight="bold">Barbiturates:</tspan> {t('↑ Cl⁻ channel open duration; surgical anaesthesia',
                                                            '↑ Cl⁻-Kanal-Öffnungsdauer; chirurgische Anästhesie')}
        </text>
        <text x="34" y="864" fontSize="8">
          <tspan fontWeight="bold">Z-drugs:</tspan> Zolpidem · Zopiclone · Zaleplon — α₁-{t('selective (sleep)', 'selektiv (Schlaf)')}
        </text>
        <text x="34" y="878" fontSize="8">
          <tspan fontWeight="bold">Neurosteroids:</tspan> {t('allopregnanolone, brexanolone (postpartum depression, FDA)',
                                                              'Allopregnanolon, Brexanolon (postpartale Depression, FDA)')}
        </text>
        <text x="610" y="836" fontSize="8">
          <tspan fontWeight="bold">Anaesthetics:</tspan> propofol, etomidate, isoflurane (volatile)
        </text>
        <text x="610" y="850" fontSize="8">
          <tspan fontWeight="bold">GABA-B:</tspan> Baclofen — {t('spasticity, alcohol-craving research',
                                                                  'Spastik, Forschung zu Alkoholverlangen')}
        </text>
        <text x="610" y="864" fontSize="8">
          <tspan fontWeight="bold">Reuptake:</tspan> Tiagabine (GAT1) · Vigabatrin (GABA-T, irrev.)
        </text>
        <text x="610" y="878" fontSize="8">
          <tspan fontWeight="bold">Misnomer:</tspan> Gabapentin/Pregabalin = Cav α₂δ binders, NOT GABA-A
        </text>
      </g>

      {/* ============ DISEASE PANEL (right of drug panel) ============ */}
      <g className="bio-pw-callout-disease" pointerEvents="none">
        <rect x="1200" y="745" width="190" height="138" rx="6" />
      </g>
      <text x="1295" y="763" textAnchor="middle" fontSize="10" fontWeight="bold"
            fill="#8a3a4a" fontFamily="Georgia, serif">
        {t('Disease', 'Krankheiten')}
      </text>

      {/* GAD (anxiety) */}
      <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('gad')}>
        <rect x="1210" y="773" width="170" height="22" rx="3" fill="#f6e6e6"
              stroke="#8a3a4a" strokeWidth="1" />
        <text x="1216" y="787" fontSize="8" fontWeight="bold" fill="#8a3a4a" fontFamily="Georgia, serif">GAD</text>
        <text x="1244" y="787" fontSize="7" fontStyle="italic" fill="#3a2e1f" fontFamily="Georgia, serif">
          {t('GABA-A hypofunction · BZD short-term', 'GABA-A-Hypofunktion · BZD kurzfristig')}
        </text>
      </g>

      {/* Epilepsy */}
      <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('epilepsy-temporal')}>
        <rect x="1210" y="797" width="170" height="22" rx="3" fill="#f6e6e6"
              stroke="#8a3a4a" strokeWidth="1" />
        <text x="1216" y="811" fontSize="8" fontWeight="bold" fill="#8a3a4a" fontFamily="Georgia, serif">Epilepsy</text>
        <text x="1262" y="811" fontSize="7" fontStyle="italic" fill="#3a2e1f" fontFamily="Georgia, serif">
          {t('GABAergic loss · AED targets', 'GABAerg. Verlust · AED-Ziele')}
        </text>
      </g>

      {/* Insomnia */}
      <g pointerEvents="none">
        <rect x="1210" y="821" width="170" height="22" rx="3" fill="#f6e6e6"
              stroke="#8a3a4a" strokeWidth="1" />
        <text x="1216" y="835" fontSize="8" fontWeight="bold" fill="#8a3a4a" fontFamily="Georgia, serif">Insomnia</text>
        <text x="1268" y="835" fontSize="7" fontStyle="italic" fill="#3a2e1f" fontFamily="Georgia, serif">
          Z-drugs (α₁-selective)
        </text>
      </g>

      {/* Alcohol withdrawal */}
      <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('addiction')}>
        <rect x="1210" y="845" width="170" height="22" rx="3" fill="#f6e6e6"
              stroke="#8a3a4a" strokeWidth="1" />
        <text x="1216" y="859" fontSize="8" fontWeight="bold" fill="#8a3a4a" fontFamily="Georgia, serif">EtOH</text>
        <text x="1244" y="859" fontSize="7" fontStyle="italic" fill="#3a2e1f" fontFamily="Georgia, serif">
          {t('withdrawal seizures · BZD Rx', 'Entzugskrämpfe · BZD-Rx')}
        </text>
      </g>

      {/* Stiff person syndrome */}
      <g pointerEvents="none">
        <rect x="1210" y="869" width="170" height="14" rx="3" fill="#f6e6e6"
              stroke="#8a3a4a" strokeWidth="1" />
        <text x="1216" y="880" fontSize="8" fontWeight="bold" fill="#8a3a4a" fontFamily="Georgia, serif">SPS</text>
        <text x="1244" y="880" fontSize="7" fontStyle="italic" fill="#3a2e1f" fontFamily="Georgia, serif">
          {t('GAD65 autoantibodies', 'GAD65-Autoantikörper')}
        </text>
      </g>

      {/* ============ Brain regions strip (small, below title) ============ */}
      <g className="bio-pw-callout-box" pointerEvents="none">
        <rect x="20" y="62" width="46" height="20" rx="3" />
      </g>
      <g className="bio-pw-inspectable bio-pw-brain-region" onClick={inspect('hippocampus-ca1')}>
        <rect x="22" y="64" width="42" height="16" rx="3" fill="#f1e3c1"
              stroke="#3a2e1f" strokeWidth="0.8" />
        <text x="43" y="76" textAnchor="middle" fontSize="8" fontWeight="bold"
              fill="#3a2e1f" fontFamily="Georgia, serif">CA1</text>
      </g>
      <g className="bio-pw-inspectable bio-pw-brain-region" onClick={inspect('thalamus')}>
        <rect x="70" y="64" width="56" height="16" rx="3" fill="#f1e3c1"
              stroke="#3a2e1f" strokeWidth="0.8" />
        <text x="98" y="76" textAnchor="middle" fontSize="8" fontWeight="bold"
              fill="#3a2e1f" fontFamily="Georgia, serif">Thalamus</text>
      </g>
      <g className="bio-pw-inspectable bio-pw-brain-region" onClick={inspect('cerebellum')}>
        <rect x="132" y="64" width="62" height="16" rx="3" fill="#f1e3c1"
              stroke="#3a2e1f" strokeWidth="0.8" />
        <text x="163" y="76" textAnchor="middle" fontSize="8" fontWeight="bold"
              fill="#3a2e1f" fontFamily="Georgia, serif">Cerebellum</text>
      </g>
      <g className="bio-pw-inspectable bio-pw-brain-region" onClick={inspect('striatum')}>
        <rect x="200" y="64" width="56" height="16" rx="3" fill="#f1e3c1"
              stroke="#3a2e1f" strokeWidth="0.8" />
        <text x="228" y="76" textAnchor="middle" fontSize="8" fontWeight="bold"
              fill="#3a2e1f" fontFamily="Georgia, serif">Striatum</text>
      </g>
      <g className="bio-pw-inspectable bio-pw-brain-region" onClick={inspect('dlpfc')}>
        <rect x="262" y="64" width="48" height="16" rx="3" fill="#f1e3c1"
              stroke="#3a2e1f" strokeWidth="0.8" />
        <text x="286" y="76" textAnchor="middle" fontSize="8" fontWeight="bold"
              fill="#3a2e1f" fontFamily="Georgia, serif">dlPFC</text>
      </g>

      {/* ============ Decoy: render-only single GABA glyph (call) so helper exists in build ============ */}
      <g pointerEvents="none">
        {gabaGlyph(1340, 900, 0.001, 'sentinel')}
      </g>

      {/* ============ Tonic vs phasic IPSC schematic ============ */}
      <g className="bio-pw-callout-box bio-pw-inspectable" onClick={inspect('gaba-a')}>
        <rect x="820" y="730" width="370" height="14" rx="3" />
      </g>
      <text x="828" y="741" fontSize="8" fontStyle="italic" fill="#3a2e1f" fontFamily="Georgia, serif">
        {t('phasic IPSC: brief γ-receptor IPSCs · tonic: extrasynaptic δ-current',
           'phasische IPSC: kurze γ-Rezeptor-IPSC · tonisch: extrasynaptischer δ-Strom')}
      </text>

      {/* ============ IPSC waveform trace (top-right of spine) ============ */}
      <g className="bio-pw-callout-box" pointerEvents="none">
        <rect x="1230" y="370" width="160" height="100" rx="6" />
      </g>
      <text x="1310" y="386" textAnchor="middle" fontSize="9" fontWeight="bold"
            fill="#3a2e1f" fontFamily="Georgia, serif">
        {t('IPSC waveform', 'IPSC-Verlauf')}
      </text>
      <g pointerEvents="none">
        {/* baseline */}
        <line x1="1240" y1="430" x2="1380" y2="430" stroke="#3a2e1f"
              strokeWidth="0.8" strokeDasharray="2 2" opacity="0.6" />
        <text x="1244" y="426" fontSize="6" fill="#6e3b1f" fontFamily="Georgia, serif">0 pA</text>
        {/* phasic IPSC pulse — fast rise, slow decay */}
        <path d="M 1240 430 L 1260 430 L 1264 444 L 1268 442
                 Q 1280 438 1296 432 Q 1316 430 1340 430 L 1380 430"
              fill="none" stroke="#2d6a6a" strokeWidth="1.4"
              className="bio-pw-anim-membrane-potential-trace" />
        <text x="1268" y="455" fontSize="6" fontStyle="italic"
              fill="#2d6a6a" fontFamily="Georgia, serif">phasic</text>
        {/* tonic baseline shift */}
        <line x1="1240" y1="450" x2="1380" y2="450" stroke="#88527c"
              strokeWidth="1.4" />
        <text x="1244" y="464" fontSize="6" fontStyle="italic"
              fill="#88527c" fontFamily="Georgia, serif">tonic baseline (δ-receptor)</text>
      </g>

      {/* ============ Extra δ-receptor cluster on extrasynaptic membrane ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('gaba-a')}>
        <circle cx="1270" cy={postMemY + 10} r="11"
                fill="#dccba0" stroke="#3a2e1f" strokeWidth="1.0" strokeDasharray="2 2" />
        <text x="1270" y={postMemY + 14} textAnchor="middle" fontSize="6"
              fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">α₆βδ</text>
      </g>
      <text x="1270" y={postMemY + 32} textAnchor="middle" fontSize="6"
            fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('cerebellar granule cell · ↑ EtOH sens.',
           'Kleinhirnkörnerzelle · ↑ EtOH-Empfindl.')}
      </text>

      {/* ============ SNARE complex hint above docked vesicle ============ */}
      <g pointerEvents="none">
        <rect x="364" y="350" width="32" height="6" rx="1.5"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="0.6" />
        <text x="380" y="346" textAnchor="middle" fontSize="6"
              fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
          SNARE (syntaxin · SNAP-25 · synaptobrevin)
        </text>
        {/* synaptotagmin Ca²⁺ sensor dots */}
        <circle cx="370" cy="354" r="1.8" fill="#3a8a5e" stroke="#1f4a30" strokeWidth="0.4" />
        <circle cx="380" cy="354" r="1.8" fill="#3a8a5e" stroke="#1f4a30" strokeWidth="0.4" />
        <circle cx="390" cy="354" r="1.8" fill="#3a8a5e" stroke="#1f4a30" strokeWidth="0.4" />
        <text x="402" y="357" fontSize="6" fontStyle="italic" fill="#1f4a30"
              fontFamily="Georgia, serif">syt1 (Ca²⁺ sensor)</text>
      </g>

      {/* ============ Glycine co-release note (vGAT also packs glycine) ============ */}
      <g className="bio-pw-callout-box bio-pw-inspectable" onClick={inspect('glycine')}>
        <rect x="200" y="412" width="190" height="20" rx="3" />
      </g>
      <text x="207" y="425" fontSize="7" fontStyle="italic" fill="#3a2e1f" fontFamily="Georgia, serif">
        {t('vGAT also packs glycine — co-release in spinal cord (GlyR)',
           'vGAT lädt auch Glycin — Ko-Freisetzung im Rückenmark (GlyR)')}
      </text>

      {/* ============ Glycine receptor stub on post-membrane (right edge of cleft) ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('glyr')}>
        <circle cx="730" cy={postMemY + 14} r="11"
                fill="#dccba0" stroke="#6b4a8a" strokeWidth="1.4" />
        <text x="730" y={postMemY + 18} textAnchor="middle" fontSize="7"
              fontWeight="bold" fill="#6b4a8a" fontFamily="Georgia, serif">GlyR</text>
      </g>
      <text x="730" y={postMemY + 38} textAnchor="middle" fontSize="6"
            fontStyle="italic" fill="#6b4a8a" fontFamily="Georgia, serif">
        {t('co-release partner', 'Ko-Freisetzungspartner')}
      </text>

      {/* ============ Action-potential arrival arrow at terminal ============ */}
      <g pointerEvents="none">
        <line x1="40" y1="180" x2="80" y2="180" stroke="#b53b2a" strokeWidth="1.6"
              className="bio-pw-anim-ap-travel" />
        <polygon points="80,176 90,180 80,184" fill="#b53b2a" />
        <text x="40" y="172" fontSize="8" fontStyle="italic" fill="#b53b2a"
              fontFamily="Georgia, serif">AP arrival</text>
        <text x="40" y="196" fontSize="7" fontStyle="italic" fill="#6e3b1f"
              fontFamily="Georgia, serif">depolarisation</text>
      </g>

      {/* ============ Cl⁻ equilibrium / KCC2 transporter callout ============ */}
      <g className="bio-pw-callout-box" pointerEvents="none">
        <rect x="800" y="700" width="240" height="26" rx="4" />
      </g>
      <text x="810" y="713" fontSize="8" fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">
        KCC2 (K⁺/Cl⁻ co-transporter)
      </text>
      <text x="810" y="722" fontSize="7" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('keeps [Cl⁻]ᵢ low → E_Cl ≈ −70 mV → IPSP. Loss in TLE → excitation!',
           'hält [Cl⁻]ᵢ niedrig → E_Cl ≈ −70 mV → IPSP. Verlust bei TLE → Erregung!')}
      </text>

      {/* ============ Glutaminase / glutamine cycle annotation ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('glutaminase')}>
        <rect x="120" y="200" width="42" height="14" rx="3"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="0.9" />
        <text x="141" y="210" textAnchor="middle" fontSize="7"
              fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">GLS</text>
      </g>
      <text x="120" y="226" fontSize="6" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        Gln → Glu (mitochondrial)
      </text>

      {/* ============ Glutamine synthetase in astrocyte ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('glutamine-synthetase')}>
        <rect x="690" y="544" width="50" height="14" rx="3"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="0.9" />
        <text x="715" y="554" textAnchor="middle" fontSize="7"
              fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">GS</text>
      </g>
      <text x="690" y="538" fontSize="6" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        Glu → Gln
      </text>

      {/* ============ Cav-PQ presynaptic alternative ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('cav-p-q')}>
        <rect x="345" y={preMemY - 16} width="22" height="32" rx="3"
              className="bio-pw-channel-open" />
        <text x="356" y={preMemY + 5} textAnchor="middle" fontSize="8" fontWeight="bold" fill="#3a2e1f">
          Cav2.1
        </text>
        <text x="356" y={preMemY - 22} textAnchor="middle" fontSize="6" fontStyle="italic"
              fill="#6e3b1f" fontFamily="Georgia, serif">
          (P/Q-type)
        </text>
      </g>
      <g pointerEvents="none">
        {[0, 1].map((i) => (
          <g key={`ca3-${i}`} className="bio-pw-anim-ca-influx"
             style={{ animationDelay: `${-i * 0.6 - 0.3}s` }}>
            <circle cx="356" cy={preMemY - 4 + i * 6} r="3.2" className="bio-pw-ion-ca" />
            <text x="356" y={preMemY - 1 + i * 6} textAnchor="middle" fontSize="5"
                  fontWeight="bold" fill="#fbf3e0">Ca</text>
          </g>
        ))}
      </g>

      {/* ============ Nav1.2 axon channel mini-callout ============ */}
      <g className="bio-pw-inspectable" onClick={inspect('nav-1-2')}>
        <rect x="22" y="200" width="56" height="14" rx="3"
              fill="#e3d7b9" stroke="#3a2e1f" strokeWidth="1" />
        <text x="50" y="210" textAnchor="middle" fontSize="8"
              fontWeight="bold" fill="#3a2e1f" fontFamily="Georgia, serif">Nav1.2</text>
      </g>
      <text x="22" y="226" fontSize="6" fontStyle="italic" fill="#6e3b1f" fontFamily="Georgia, serif">
        {t('axonal Na⁺ channel', 'axonaler Na⁺-Kanal')}
      </text>

      {/* ============ Receptor-open glow on GABA-A (subtle) ============ */}
      <g pointerEvents="none">
        <circle cx={gabaAxC} cy={gabaAyC} r={pentR + 12}
                fill="none" stroke="#2d6a6a" strokeWidth="1.2" opacity="0.4"
                className="bio-pw-anim-receptor-open" />
      </g>

      {/* ============ Synapse type / interneuron label ============ */}
      <g pointerEvents="none">
        <text x="300" y="100" fontSize="9" fontStyle="italic" fill="#6e3b1f"
              fontFamily="Georgia, serif">
          {t('e.g. parvalbumin (PV) basket cell · fast-spiking interneuron',
             'z. B. Parvalbumin- (PV) Korbzelle · schnell feuernder Interneuron')}
        </text>
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(GabaDetailLayout);
