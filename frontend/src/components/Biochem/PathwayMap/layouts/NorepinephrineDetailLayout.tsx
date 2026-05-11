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
 * Stage 2 — schoolbook spread of the noradrenergic synapse.
 *
 * Lay-out (1400 x 900):
 *   • Left column (x  20  – 480) : pre-synaptic terminal + synthesis chain
 *   • Centre col. (x 480  – 850) : synaptic cleft + post-synaptic spine
 *   • Right col.  (x 850  – 1380): receptor cascades, brain projections,
 *                                   pharmacology / disease panels and the
 *                                   sympathetic / adrenal-medulla insets.
 *
 * Highlight: DBH (dopamine-β-hydroxylase) is drawn INSIDE the vesicle —
 * the only NT-synthesis enzyme that operates inside synaptic vesicles.
 */
function NorepinephrineDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ---------- pre-synaptic geometry ----------
  const preLeft = 60;
  const preRight = 470;
  const preTop = 110;
  const preMembraneY = 470;

  // ---------- cleft geometry ----------
  const cleftTop = preMembraneY;
  const cleftBot = preMembraneY + 60;
  const cleftLeft = 80;
  const cleftRight = 850;

  // ---------- post-synaptic geometry ----------
  const postTop = cleftBot;
  const postBot = 760;

  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* =====================================================================
          0. Title band + global annotations
          ===================================================================== */}
      <text x="700" y="34" textAnchor="middle" className="bio-pw-pathway-label" style={{ fontSize: 18 }}>
        {t('Noradrenergic synapse — Locus coeruleus → cortex',
           'Noradrenerge Synapse — Locus coeruleus → Cortex')}
      </text>
      <text x="700" y="54" textAnchor="middle" className="bio-pw-pathway-label" style={{ fontSize: 11, fontStyle: 'italic' }}>
        {t('NE / norepinephrine / noradrenaline   ·   pKa 8.6   ·   t½ cleft ≈ 2 min',
           'NE / Norepinephrin / Noradrenalin     ·   pKa 8.6   ·   t½ Spalt ≈ 2 min')}
      </text>

      {/* Decorative paper rule (top + bottom margin lines) */}
      <line x1="20" y1="68" x2="1380" y2="68"
            stroke="#c8b890" strokeWidth="0.8" strokeDasharray="2 4" pointerEvents="none" />
      <line x1="20" y1="876" x2="1380" y2="876"
            stroke="#c8b890" strokeWidth="0.8" strokeDasharray="2 4" pointerEvents="none" />

      {/* =====================================================================
          1. PRE-SYNAPTIC BOUTON
          ===================================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path
          d={`M ${preLeft} ${preTop + 80}
              C ${preLeft - 30} ${preTop + 200}, ${preLeft - 30} ${preTop + 320}, ${preLeft + 60} ${preMembraneY}
              L ${preRight - 60} ${preMembraneY}
              C ${preRight + 30} ${preTop + 320}, ${preRight + 30} ${preTop + 200}, ${preRight} ${preTop + 80}
              C ${preRight - 50} ${preTop + 30}, ${preLeft + 50} ${preTop + 30}, ${preLeft} ${preTop + 80} Z`}
          className="bio-pw-pre-terminal"
        />
        <text x={(preLeft + preRight) / 2} y={preTop + 6} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 13 }}>
          {t('Pre-synaptic terminal (LC bouton)', 'Praesynaptische Endigung (LC-Bouton)')}
        </text>
      </g>

      {/* Axon stub coming in from above */}
      <g pointerEvents="none">
        <path d={`M ${(preLeft + preRight) / 2} 76 V ${preTop + 50}`} className="bio-pw-axon" />
        <text x={(preLeft + preRight) / 2 + 20} y={88} className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          {t('axon from LC', 'Axon vom LC')}
        </text>
      </g>

      {/* Mitochondrion (inside terminal — site of MAO) */}
      <g className="bio-pw-inspectable" onClick={inspect('mao-a')}>
        <ellipse cx="155" cy="245" rx="50" ry="28"
                 fill="#e8d2a4" stroke="#5a4626" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        {/* cristae */}
        {[-30, -10, 10].map((dx, i) => (
          <path key={i}
            d={`M ${155 + dx} 224 q 6 4 0 12 q -6 8 0 16 q 6 4 0 8`}
            fill="none" stroke="#7a5e36" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        ))}
        <text x="155" y="220" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          {t('Mitochondrion', 'Mitochondrium')}
        </text>
        <text x="155" y="262" textAnchor="middle"
              className="bio-pw-cm-substrate-acc" style={{ fontSize: 10, fill: '#2c5282' }}>
          MAO-A · MAO-B
        </text>
        <text x="155" y="276" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5, fontStyle: 'italic' }}>
          {t('outer mito membrane', 'aeussere Mitomembran')}
        </text>
      </g>

      {/* Microtubule scaffold */}
      <g pointerEvents="none">
        {[0, 7, 14].map((dy, i) => (
          <path key={i}
            d={`M 230 ${230 + dy} C 290 ${228 + dy}, 340 ${260 + dy}, 400 ${250 + dy}`}
            fill="none" stroke="#a98855" strokeWidth="0.7" strokeDasharray="2 3"
            vectorEffect="non-scaling-stroke" />
        ))}
        <text x="335" y="220" className="bio-pw-pathway-label"
              style={{ fontSize: 9, fontStyle: 'italic' }}>
          {t('microtubule scaffold', 'Mikrotubulus-Geruest')}
        </text>
      </g>

      {/* =====================================================================
          1a. SYNTHESIS CHAIN  (left side, vertical)
          ===================================================================== */}
      <g pointerEvents="none">
        <rect x="40" y={preTop + 70} width="180" height="20" rx="4"
              fill="#fff7e3" stroke="#3a2e1f" strokeWidth="0.8"
              vectorEffect="non-scaling-stroke" />
        <text x="130" y={preTop + 84} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 11 }}>
          {t('NE biosynthesis (4 steps)', 'NE-Biosynthese (4 Schritte)')}
        </text>
      </g>

      {/* Step 1 — L-Tyrosine */}
      <g className="bio-pw-inspectable" onClick={inspect('l-tyrosine')}>
        <rect x="60" y="320" width="130" height="24" rx="4"
              fill="#f4e7c1" stroke="#3a2e1f" strokeWidth="1"
              vectorEffect="non-scaling-stroke" />
        <text x="125" y="336" textAnchor="middle" className="bio-pw-pathway-label" style={{ fontSize: 11 }}>
          L-Tyrosine
        </text>
      </g>

      {/* TH arrow */}
      <g pointerEvents="none">
        <path d="M 125 346 V 366" stroke="#3a2e1f" strokeWidth="1.4"
              vectorEffect="non-scaling-stroke" />
        <polygon points="120,362 130,362 125,372" fill="#3a2e1f" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('tyrosine-hydroxylase')}>
        <rect x="200" y="346" width="120" height="22" rx="4"
              fill="#f6e6e6" stroke="#8a3a4a" strokeWidth="1.4"
              vectorEffect="non-scaling-stroke" />
        <text x="260" y="361" textAnchor="middle" className="bio-pw-pathway-label" style={{ fontSize: 10.5 }}>
          TH (rate-limit.)
        </text>
        <text x="260" y="383" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 9, fontStyle: 'italic' }}>
          BH₄ · Fe²⁺ · O₂
        </text>
      </g>

      {/* Step 2 — L-DOPA */}
      <g className="bio-pw-inspectable" onClick={inspect('l-dopa')}>
        <rect x="60" y="376" width="130" height="24" rx="4"
              fill="#f4e7c1" stroke="#3a2e1f" strokeWidth="1"
              vectorEffect="non-scaling-stroke" />
        <text x="125" y="392" textAnchor="middle" className="bio-pw-pathway-label" style={{ fontSize: 11 }}>
          L-DOPA
        </text>
      </g>

      {/* AADC arrow */}
      <g pointerEvents="none">
        <path d="M 125 402 V 420" stroke="#3a2e1f" strokeWidth="1.4"
              vectorEffect="non-scaling-stroke" />
        <polygon points="120,416 130,416 125,426" fill="#3a2e1f" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('aadc')}>
        <rect x="200" y="400" width="120" height="22" rx="4"
              fill="#f6e6e6" stroke="#8a3a4a" strokeWidth="1.4"
              vectorEffect="non-scaling-stroke" />
        <text x="260" y="415" textAnchor="middle" className="bio-pw-pathway-label" style={{ fontSize: 10.5 }}>
          AADC
        </text>
        <text x="260" y="437" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 9, fontStyle: 'italic' }}>
          PLP (vit B₆)
        </text>
      </g>

      {/* Step 3 — Dopamine */}
      <g className="bio-pw-inspectable" onClick={inspect('dopamine')}>
        <rect x="60" y="430" width="120" height="20" rx="4"
              fill="#fae3df" stroke="#6b1f17" strokeWidth="1"
              vectorEffect="non-scaling-stroke" />
        <text x="120" y="444" textAnchor="middle" className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          Dopamine
        </text>
      </g>

      {/* VMAT2 arrow into vesicle */}
      <g pointerEvents="none">
        <path d="M 190 442 C 230 442, 250 380, 280 360"
              fill="none" stroke="#3a4a6a" strokeWidth="1.5"
              strokeDasharray="3 2" vectorEffect="non-scaling-stroke" />
        <polygon points="276,358 286,360 280,368" fill="#3a4a6a" />
        <text x="240" y="408" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('packed by VMAT2', 'durch VMAT2 verpackt')}
        </text>
      </g>

      {/* =====================================================================
          1b. VESICLES (with DBH inside!)
          ===================================================================== */}
      {/* Reserve pool */}
      <g className="bio-pw-vesicle-reserve">
        {[
          [310, 220], [355, 215], [395, 230], [340, 248], [380, 252],
          [310, 268], [350, 280], [390, 280], [415, 250], [430, 280],
          [285, 240], [285, 280], [325, 295], [365, 305], [405, 305],
        ].map(([cx, cy], i) => (
          <g key={i} className="bio-pw-inspectable bio-pw-vesicle"
             onClick={inspect('synaptic-vesicle')}>
            <circle cx={cx} cy={cy} r="9" />
            {/* small NE dot inside */}
            <circle cx={cx} cy={cy} r="2.6" className="bio-pw-nt-glyph-ne" />
          </g>
        ))}
      </g>

      {/* Cut-away vesicle showing DBH inside (highlight box) */}
      <g>
        <circle cx="225" cy="385" r="38" fill="#fff7e3" stroke="#2c5282"
                strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeDasharray="3 2" />
        <text x="225" y="345" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 10, fontStyle: 'italic', fill: '#2c5282' }}>
          {t('cut-away vesicle', 'Vesikel-Schnitt')}
        </text>
        <g className="bio-pw-inspectable" onClick={inspect('dbh')}>
          <rect x="195" y="370" width="60" height="20" rx="4"
                fill="#dceaf8" stroke="#2c5282" strokeWidth="1.4"
                vectorEffect="non-scaling-stroke" />
          <text x="225" y="384" textAnchor="middle" className="bio-pw-pathway-label"
                style={{ fontSize: 11, fontWeight: 700 }}>
            DBH
          </text>
        </g>
        {/* DA → NE inside */}
        <text x="225" y="402" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 9 }}>DA → NE</text>
        <text x="225" y="414" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 8.5, fontStyle: 'italic' }}>
          {t('ascorbate · Cu²⁺', 'Ascorbat · Cu²⁺')}
        </text>
      </g>
      {/* DBH-uniqueness pull-quote */}
      <g pointerEvents="none">
        <rect x="490" y="120" width="240" height="36" rx="4"
              fill="#e6ecf2" stroke="#2c5282" strokeWidth="1.2"
              vectorEffect="non-scaling-stroke" />
        <text x="610" y="135" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 9.5, fontWeight: 700, fill: '#2c5282' }}>
          {t('DBH = the ONLY NT-synthesis enzyme', 'DBH = das EINZIGE NT-Synthese-Enzym')}
        </text>
        <text x="610" y="149" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 9.5, fontWeight: 700, fill: '#2c5282' }}>
          {t('that operates inside vesicles', 'das im Vesikel arbeitet')}
        </text>
      </g>

      {/* VMAT2 transporter on the vesicle membrane */}
      <g className="bio-pw-inspectable" onClick={inspect('vmat2')}>
        <rect x="287" y="346" width="32" height="14" rx="3"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="1.4"
              vectorEffect="non-scaling-stroke" />
        <text x="303" y="356" textAnchor="middle" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          VMAT2
        </text>
        {/* H+/DA antiport indicator */}
        <text x="303" y="338" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 8, fontStyle: 'italic' }}>
          {t('H⁺/DA antiport', 'H⁺/DA-Antiport')}
        </text>
      </g>

      {/* =====================================================================
          1c. ACTIVE ZONE — Cav2.2 channels + Ca²⁺ influx + docked vesicles
          ===================================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x="100" y={preMembraneY - 8} width="320" height="16" rx="3"
              fill="rgba(192,57,43,0.18)" stroke="#6e3b1f"
              strokeWidth="1" strokeDasharray="2 2"
              vectorEffect="non-scaling-stroke" />
        <text x="260" y={preMembraneY - 14} textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 9.5, fontStyle: 'italic' }}>
          {t('active zone', 'aktive Zone')}
        </text>
      </g>

      {/* Cav2.2 channels */}
      {[140, 220, 300, 380].map((cx, i) => (
        <g key={i} className="bio-pw-inspectable" onClick={inspect('cav-n')}>
          <rect x={cx - 8} y={preMembraneY - 6} width="16" height="14" rx="2"
                className="bio-pw-channel-open" />
          <line x1={cx - 4} y1={preMembraneY - 6} x2={cx - 4} y2={preMembraneY + 8}
                stroke="#6e3b1f" strokeWidth="0.7" />
          <line x1={cx + 4} y1={preMembraneY - 6} x2={cx + 4} y2={preMembraneY + 8}
                stroke="#6e3b1f" strokeWidth="0.7" />
          <text x={cx} y={preMembraneY + 22} textAnchor="middle"
                className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
            Caᵥ2.2
          </text>
          {/* Animated Ca²⁺ */}
          <text x={cx} y={preMembraneY + 4}
                className="bio-pw-ion-ca bio-pw-anim-ca-influx"
                textAnchor="middle"
                style={{ fontSize: 9, fontWeight: 700 }}>
            Ca²⁺
          </text>
        </g>
      ))}

      {/* Docked vesicles (animated) */}
      {[170, 250, 330].map((cx, i) => (
        <g key={i} className="bio-pw-inspectable bio-pw-vesicle bio-pw-anim-vesicle-dock"
           style={{ animationDelay: `${i * 0.4}s` }}
           onClick={inspect('synaptic-vesicle')}>
          <circle cx={cx} cy={preMembraneY - 18} r="10" />
          <circle cx={cx} cy={preMembraneY - 18} r="3" className="bio-pw-nt-glyph-ne" />
        </g>
      ))}

      {/* Fusing vesicle (animated) */}
      <g className="bio-pw-vesicle bio-pw-anim-vesicle-fuse" pointerEvents="none">
        <circle cx="410" cy={preMembraneY - 6} r="11" />
      </g>

      {/* α2 autoreceptor on pre-synaptic membrane */}
      <g className="bio-pw-inspectable" onClick={inspect('alpha2')}>
        <ellipse cx="80" cy={preMembraneY} rx="14" ry="18"
                 className="bio-pw-receptor-metabotropic"
                 fill="#dceaf8" stroke="#2c5282" strokeWidth="1.4"
                 vectorEffect="non-scaling-stroke" />
        <text x="80" y={preMembraneY + 5} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 9 }}>α2</text>
        <text x="80" y={preMembraneY - 24} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5, fontStyle: 'italic' }}>
          {t('autoR (Gi)', 'Auto-R (Gi)')}
        </text>
      </g>

      {/* NET — norepinephrine transporter */}
      <g className="bio-pw-inspectable" onClick={inspect('net')}>
        <rect x="445" y={preMembraneY - 12} width="22" height="24" rx="3"
              fill="#dccba0" stroke="#3a2e1f" strokeWidth="1.4"
              vectorEffect="non-scaling-stroke" />
        <text x="456" y={preMembraneY + 2} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 9 }}>NET</text>
        <text x="456" y={preMembraneY - 18} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8, fontStyle: 'italic' }}>
          Na⁺/Cl⁻
        </text>
        <text x="456" y={preMembraneY + 22} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8 }}>
          {t('reuptake', 'Wiederaufnahme')}
        </text>
      </g>

      {/* =====================================================================
          1d. METABOLISM — MAO + COMT
          ===================================================================== */}
      {/* COMT box (cytosol) */}
      <g className="bio-pw-inspectable" onClick={inspect('comt')}>
        <rect x="280" y="300" width="110" height="20" rx="3"
              fill="#dceaf8" stroke="#2c5282" strokeWidth="1.2"
              vectorEffect="non-scaling-stroke" />
        <text x="335" y="314" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          COMT
        </text>
        <text x="335" y="330" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8, fontStyle: 'italic' }}>
          {t('NE → normetanephrine', 'NE → Normetanephrin')}
        </text>
        <text x="335" y="343" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 7.5 }}>
          {t('SAM-dependent methylation', 'SAM-abhaengige Methylierung')}
        </text>
      </g>

      {/* MAO substrate flow text */}
      <g pointerEvents="none">
        <text x="155" y="296" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          NE → DHPG (intra)
        </text>
      </g>

      {/* End metabolite MHPG */}
      <g pointerEvents="none">
        <rect x="22" y="324" width="36" height="16" rx="3"
              fill="#fff7e3" stroke="#3a2e1f" strokeWidth="0.9"
              vectorEffect="non-scaling-stroke" />
        <text x="40" y="335" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          MHPG
        </text>
        <text x="40" y="350" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 7.5, fontStyle: 'italic' }}>
          {t('major NE', 'Haupt-NE-')}
        </text>
        <text x="40" y="360" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 7.5, fontStyle: 'italic' }}>
          {t('CSF metabolite', 'Liquor-Metabolit')}
        </text>
      </g>

      {/* =====================================================================
          2. SYNAPTIC CLEFT
          ===================================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x={cleftLeft} y={cleftTop} width={cleftRight - cleftLeft} height={cleftBot - cleftTop}
              className="bio-pw-cleft-bg" />
        <text x={(cleftLeft + cleftRight) / 2} y={(cleftTop + cleftBot) / 2 + 3}
              textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 10.5, fontStyle: 'italic' }}>
          {t('synaptic cleft (≈ 20 nm)', 'synaptischer Spalt (≈ 20 nm)')}
        </text>
      </g>

      {/* NE diffusing across cleft (animated) */}
      <g>
        {[150, 240, 320, 420, 540, 640, 740, 800].map((cx, i) => (
          <g key={i} className="bio-pw-anim-nt-diffuse"
             style={{ animationDelay: `${(i % 4) * 0.3}s` }}
             pointerEvents="none">
            <circle cx={cx} cy={cleftTop + 14} r="3" className="bio-pw-nt-glyph-ne" />
          </g>
        ))}
      </g>
      {/* Static NE labelled */}
      <g pointerEvents="none">
        <circle cx="200" cy={cleftTop + 32} r="3" className="bio-pw-nt-glyph-ne" />
        <text x="208" y={cleftTop + 35} className="bio-pw-pathway-label"
              style={{ fontSize: 8, fontStyle: 'italic', fill: '#2c5282' }}>
          NE
        </text>
        <circle cx="600" cy={cleftTop + 32} r="3" className="bio-pw-nt-glyph-ne" />
        <text x="608" y={cleftTop + 35} className="bio-pw-pathway-label"
              style={{ fontSize: 8, fontStyle: 'italic', fill: '#2c5282' }}>
          NE
        </text>
      </g>

      {/* =====================================================================
          3. POST-SYNAPTIC SPINE
          ===================================================================== */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path
          d={`M ${cleftLeft + 30} ${cleftBot}
              C ${cleftLeft + 0} ${cleftBot + 80}, ${cleftLeft + 0} ${cleftBot + 200}, ${cleftLeft + 60} ${postBot}
              L ${cleftRight - 60} ${postBot}
              C ${cleftRight + 0} ${cleftBot + 200}, ${cleftRight + 0} ${cleftBot + 80}, ${cleftRight - 30} ${cleftBot} Z`}
          className="bio-pw-post-spine"
        />
        <text x={(cleftLeft + cleftRight) / 2} y={postBot - 4} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 11 }}>
          {t('Post-synaptic neuron / effector cell', 'Postsynaptisches Neuron / Effektorzelle')}
        </text>
      </g>

      {/* Post-synaptic density (PSD) */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x="120" y={cleftBot - 1} width="700" height="6" rx="2"
              fill="#a98855" opacity="0.85"
              vectorEffect="non-scaling-stroke" />
        <text x="100" y={cleftBot + 14} className="bio-pw-pathway-label"
              style={{ fontSize: 8, fontStyle: 'italic' }}>
          PSD
        </text>
      </g>

      {/* ----- 5 adrenergic receptors on post-synaptic membrane ----- */}
      {/* α1 — Gq (red) */}
      <g className="bio-pw-inspectable" onClick={inspect('alpha1')}>
        <rect x="150" y={cleftBot + 4} width="36" height="30" rx="4"
              fill="#fce4e1" stroke="#c0392b" strokeWidth="1.6"
              vectorEffect="non-scaling-stroke" />
        <text x="168" y={cleftBot + 22} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 11, fontWeight: 700 }}>α1</text>
        <text x="168" y={cleftBot + 50} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
          Gq
        </text>
        <text x="168" y={cleftBot + 62} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8, fontStyle: 'italic' }}>
          {t('vasoconstrict.', 'Vasokonstrikt.')}
        </text>
      </g>

      {/* α2 — Gi (blue), post-synaptic copy */}
      <g className="bio-pw-inspectable" onClick={inspect('alpha2')}>
        <rect x="280" y={cleftBot + 4} width="36" height="30" rx="4"
              fill="#dceaf8" stroke="#2c5282" strokeWidth="1.6"
              vectorEffect="non-scaling-stroke" />
        <text x="298" y={cleftBot + 22} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 11, fontWeight: 700 }}>α2</text>
        <text x="298" y={cleftBot + 50} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
          Gi
        </text>
        <text x="298" y={cleftBot + 62} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8, fontStyle: 'italic' }}>
          {t('sedat./BP↓', 'Sedat./RR↓')}
        </text>
      </g>

      {/* β1 — Gs (green) */}
      <g className="bio-pw-inspectable" onClick={inspect('beta1')}>
        <rect x="410" y={cleftBot + 4} width="36" height="30" rx="4"
              fill="#e1f0d9" stroke="#4a6b34" strokeWidth="1.6"
              vectorEffect="non-scaling-stroke" />
        <text x="428" y={cleftBot + 22} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 11, fontWeight: 700 }}>β1</text>
        <text x="428" y={cleftBot + 50} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
          Gs
        </text>
        <text x="428" y={cleftBot + 62} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8, fontStyle: 'italic' }}>
          {t('heart ↑', 'Herz ↑')}
        </text>
      </g>

      {/* β2 — Gs */}
      <g className="bio-pw-inspectable" onClick={inspect('beta2')}>
        <rect x="540" y={cleftBot + 4} width="36" height="30" rx="4"
              fill="#e1f0d9" stroke="#4a6b34" strokeWidth="1.6"
              vectorEffect="non-scaling-stroke" />
        <text x="558" y={cleftBot + 22} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 11, fontWeight: 700 }}>β2</text>
        <text x="558" y={cleftBot + 50} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
          Gs
        </text>
        <text x="558" y={cleftBot + 62} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8, fontStyle: 'italic' }}>
          {t('bronchodil.', 'Bronchodil.')}
        </text>
      </g>

      {/* β3 — Gs */}
      <g className="bio-pw-inspectable" onClick={inspect('beta3')}>
        <rect x="670" y={cleftBot + 4} width="36" height="30" rx="4"
              fill="#e1f0d9" stroke="#4a6b34" strokeWidth="1.6"
              vectorEffect="non-scaling-stroke" />
        <text x="688" y={cleftBot + 22} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 11, fontWeight: 700 }}>β3</text>
        <text x="688" y={cleftBot + 50} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
          Gs
        </text>
        <text x="688" y={cleftBot + 62} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8, fontStyle: 'italic' }}>
          {t('lipolysis', 'Lipolyse')}
        </text>
      </g>

      {/* Receptor opening pulse animation overlay (decorative) */}
      <g pointerEvents="none">
        {[168, 298, 428, 558, 688].map((cx, i) => (
          <circle key={i} cx={cx} cy={cleftBot + 19} r="20"
                  fill="none" stroke="#3a2e1f" strokeOpacity="0.18"
                  className="bio-pw-anim-receptor-open"
                  style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
      </g>

      {/* =====================================================================
          3a. DOWNSTREAM CASCADES (inside post-synaptic neuron)
          ===================================================================== */}
      <g pointerEvents="none">
        <rect x="100" y={cleftBot + 88} width="720" height="100" rx="6"
              fill="#fff7e3" stroke="#3a2e1f" strokeWidth="1"
              strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
        <text x="460" y={cleftBot + 102} textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 11, fontStyle: 'italic' }}>
          {t('intracellular cascades', 'intrazellulaere Kaskaden')}
        </text>
      </g>

      {/* α1 → Gq → PLC → IP3/DAG → Ca²⁺/PKC */}
      <g pointerEvents="none">
        <text x="120" y={cleftBot + 122} className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          α1 → Gq → PLC → IP₃ + DAG
        </text>
        <text x="135" y={cleftBot + 138} className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          → Ca²⁺ release · PKC
        </text>
      </g>
      {/* α2 → Gi → ↓cAMP */}
      <g pointerEvents="none">
        <text x="120" y={cleftBot + 158} className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          α2 → Gi → adenylyl cyclase ↓ → ↓ cAMP
        </text>
      </g>
      {/* β → Gs → ↑cAMP → PKA */}
      <g pointerEvents="none">
        <text x="430" y={cleftBot + 122} className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          β1/β2/β3 → Gs → AC ↑
        </text>
        <text x="450" y={cleftBot + 138} className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          → cAMP ↑ → PKA
        </text>
        <g className="bio-pw-anim-camp-burst" style={{ transformOrigin: 'center' }}>
          <circle cx="640" cy={cleftBot + 130} r="6"
                  fill="#fef0c8" stroke="#b8860b"
                  strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
        </g>
        <text x="660" y={cleftBot + 134} className="bio-pw-pathway-label"
              style={{ fontSize: 8.5, fontStyle: 'italic' }}>
          cAMP burst
        </text>
        <text x="430" y={cleftBot + 162} className="bio-pw-pathway-label"
              style={{ fontSize: 9, fontStyle: 'italic' }}>
          {t('PKA → CREB · ion-channel phosphorylation', 'PKA → CREB · Ionenkanal-Phosphorylierung')}
        </text>
      </g>

      {/* =====================================================================
          4. RIGHT-SIDE COLUMN — brain projections, drugs, diseases
          ===================================================================== */}

      {/* ---------- 4a. NE projections / brain inset ---------- */}
      <g pointerEvents="none">
        <rect x="870" y="80" width="500" height="200" rx="6"
              className="bio-pw-callout-box" />
        <text x="1120" y="100" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 12 }}>
          {t('NE pathways — locus coeruleus → entire brain',
             'NE-Bahnen — Locus coeruleus → gesamtes Gehirn')}
        </text>
      </g>

      {/* Mini-brain silhouette */}
      <g pointerEvents="none">
        <path
          d="M 920 220
             C 910 170, 970 130, 1060 132
             C 1170 134, 1250 175, 1255 220
             C 1255 250, 1240 260, 1230 260
             L 950 260
             C 935 258, 920 245, 920 220 Z"
          fill="#f1e3c1" stroke="#3a2e1f" strokeWidth="1.2"
          vectorEffect="non-scaling-stroke" />
        {/* Cerebellum */}
        <path d="M 1265 220 C 1290 220, 1300 240, 1290 258 C 1270 270, 1250 260, 1250 240 Z"
              fill="#eedaae" stroke="#3a2e1f" strokeWidth="1"
              vectorEffect="non-scaling-stroke" />
        {/* Brainstem */}
        <rect x="1175" y="248" width="22" height="28" rx="3"
              fill="#e6cf9a" stroke="#3a2e1f" strokeWidth="1"
              vectorEffect="non-scaling-stroke" />
        {/* Spinal cord */}
        <line x1="1186" y1="276" x2="1186" y2="296"
              stroke="#3a2e1f" strokeWidth="2" strokeLinecap="round"
              vectorEffect="non-scaling-stroke" />
      </g>

      {/* Locus coeruleus dot (clickable) */}
      <g className="bio-pw-inspectable" onClick={inspect('locus-coeruleus')}>
        <circle cx="1180" cy="252" r="6"
                fill="#2c5282" stroke="#18304e" strokeWidth="1"
                vectorEffect="non-scaling-stroke" />
        <text x="1200" y="248" className="bio-pw-pathway-label"
              style={{ fontSize: 9, fill: '#2c5282', fontWeight: 700 }}>
          LC
        </text>
        <text x="1200" y="260" className="bio-pw-pathway-label"
              style={{ fontSize: 8, fontStyle: 'italic' }}>
          {t('~12,000 neurons', '~12.000 Neurone')}
        </text>
      </g>

      {/* Projection fibres (NE-blue) */}
      <g pointerEvents="none">
        {[
          'M 1180 252 C 1130 240, 1060 200, 980 175',  // frontal cortex
          'M 1180 252 C 1100 220, 1020 200, 950 200',  // anterior cortex
          'M 1180 252 C 1120 230, 1080 195, 1020 165', // mPFC
          'M 1180 252 C 1170 220, 1140 180, 1080 160', // dlPFC
          'M 1180 252 C 1140 240, 1110 220, 1060 220', // hippocampus
          'M 1180 252 C 1160 250, 1140 245, 1120 240', // amygdala
          'M 1180 252 C 1240 248, 1270 250, 1280 250', // cerebellum
          'M 1180 252 C 1186 268, 1186 280, 1186 296', // spinal cord
        ].map((d, i) => (
          <path key={i} d={d} className="bio-pw-projection-ne" />
        ))}
      </g>

      {/* Brain region labels (clickable) */}
      <g className="bio-pw-inspectable" onClick={inspect('dlpfc')}>
        <text x="1010" y="155" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          dlPFC
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('mpfc')}>
        <text x="1015" y="170" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          mPFC
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('hippocampus-ca1')}>
        <text x="1040" y="218" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          hipp.
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('amygdala')}>
        <text x="1100" y="238" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          amy.
        </text>
      </g>
      <text x="1280" y="245" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
        cereb.
      </text>
      <text x="1180" y="306" textAnchor="middle"
            className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
        {t('spinal cord', 'Rueckenmark')}
      </text>

      {/* Quantitative annotation */}
      <g pointerEvents="none">
        <text x="900" y="200" className="bio-pw-pathway-label"
              style={{ fontSize: 9, fontStyle: 'italic' }}>
          → ~10⁵ targets/neuron
        </text>
        <text x="900" y="216" className="bio-pw-pathway-label"
              style={{ fontSize: 8.5 }}>
          NE: rest 100-300 pg/ml
        </text>
        <text x="900" y="228" className="bio-pw-pathway-label"
              style={{ fontSize: 8.5 }}>
          NE: stress &gt; 1000 pg/ml
        </text>
      </g>

      {/* ---------- 4b. Pharmacology callout ---------- */}
      <g className="bio-pw-callout-drug" pointerEvents="none">
        <rect x="870" y="300" width="500" height="225" rx="6" />
        <text x="1120" y="320" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 12 }}>
          {t('Drug effects', 'Pharmakologie')}
        </text>
      </g>

      {/* TCAs */}
      <g className="bio-pw-inspectable" onClick={inspect('amitriptyline')}>
        <text x="884" y="340" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          TCAs
        </text>
        <text x="942" y="340" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('(amitriptyline) — block NET + SERT', '(Amitriptylin) — blockiert NET + SERT')}
        </text>
      </g>
      {/* SNRIs */}
      <g className="bio-pw-inspectable" onClick={inspect('venlafaxine')}>
        <text x="884" y="356" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          SNRIs
        </text>
        <text x="942" y="356" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('(venlafaxine) — NET + SERT', '(Venlafaxin) — NET + SERT')}
        </text>
      </g>
      {/* NRIs */}
      <g pointerEvents="none">
        <text x="884" y="372" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          NRIs
        </text>
        <text x="942" y="372" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('(atomoxetine) — selective NET', '(Atomoxetin) — selektiv NET')}
        </text>
      </g>
      {/* Bupropion */}
      <g className="bio-pw-inspectable" onClick={inspect('bupropion')}>
        <text x="884" y="388" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          Bupropion
        </text>
        <text x="970" y="388" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          NDRI (mild)
        </text>
      </g>
      {/* β-blockers */}
      <g pointerEvents="none">
        <text x="884" y="404" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          β-blockers
        </text>
        <text x="970" y="404" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('(propranolol, metoprolol) — heart, anxiety',
             '(Propranolol, Metoprolol) — Herz, Angst')}
        </text>
      </g>
      {/* α2 agonists */}
      <g pointerEvents="none">
        <text x="884" y="420" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          α2 agonists
        </text>
        <text x="980" y="420" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('(clonidine, dexmedetomidine) — sedat./BP↓ /ADHD',
             '(Clonidin, Dexmedetomidin) — Sedat./RR↓/ADHS')}
        </text>
      </g>
      {/* α1 antagonists */}
      <g pointerEvents="none">
        <text x="884" y="436" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          α1 antagonists
        </text>
        <text x="990" y="436" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('(prazosin) — HTN, PTSD nightmares',
             '(Prazosin) — Hypertonie, PTSD-Albtraeume')}
        </text>
      </g>
      {/* α/β stimulants */}
      <g pointerEvents="none">
        <text x="884" y="452" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          α/β stim.
        </text>
        <text x="970" y="452" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('(pseudoephedrine, phenylephrine) — decongestant',
             '(Pseudoephedrin, Phenylephrin) — Dekongestion')}
        </text>
      </g>
      {/* β2 agonists */}
      <g pointerEvents="none">
        <text x="884" y="468" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          β2 agonists
        </text>
        <text x="980" y="468" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('(salbutamol) — asthma rescue',
             '(Salbutamol) — Asthma-Notfall')}
        </text>
      </g>
      {/* MAOIs */}
      <g className="bio-pw-inspectable" onClick={inspect('phenelzine')}>
        <text x="884" y="484" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          MAOIs
        </text>
        <text x="942" y="484" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('phenelzine, ', 'Phenelzin, ')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('selegiline')}>
        <text x="1006" y="484" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          selegiline
        </text>
      </g>
      {/* Stimulants */}
      <g className="bio-pw-inspectable" onClick={inspect('amphetamine')}>
        <text x="884" y="500" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          Stim.
        </text>
        <text x="924" y="500" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('amphetamines · ', 'Amphetamine · ')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('methylphenidate')}>
        <text x="1018" y="500" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          methylphenidate
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('cocaine')}>
        <text x="1118" y="500" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          · cocaine
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('modafinil')}>
        <text x="884" y="516" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          modafinil (DAT/NET)
        </text>
      </g>

      {/* ---------- 4c. Disease panel ---------- */}
      <g className="bio-pw-callout-disease" pointerEvents="none">
        <rect x="870" y="540" width="500" height="170" rx="6" />
        <text x="1120" y="558" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 12 }}>
          {t('Diseases & NE link', 'Erkrankungen & NE-Bezug')}
        </text>
      </g>

      <g className="bio-pw-inspectable" onClick={inspect('mdd')}>
        <text x="884" y="578" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          MDD
        </text>
        <text x="924" y="578" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('— monoamine hypothesis (NE/5-HT/DA)',
             '— Monoamin-Hypothese (NE/5-HT/DA)')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('gad')}>
        <text x="884" y="594" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          GAD
        </text>
        <text x="924" y="594" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('— LC hyperactivity', '— LC-Hyperaktivitaet')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('panic-disorder')}>
        <text x="884" y="610" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          Panic
        </text>
        <text x="924" y="610" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('— locus coeruleus surges',
             '— Locus-coeruleus-Schuebe')}
        </text>
      </g>
      <g pointerEvents="none">
        <text x="884" y="626" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          PTSD
        </text>
        <text x="924" y="626" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('— α1 hyperactivity at night → prazosin',
             '— α1-Hyperaktivitaet nachts → Prazosin')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('adhd')}>
        <text x="884" y="642" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          ADHD
        </text>
        <text x="924" y="642" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('— PFC NE deficit · atomoxetine, guanfacine',
             '— PFC-NE-Defizit · Atomoxetin, Guanfacin')}
        </text>
      </g>
      <g pointerEvents="none">
        <text x="884" y="658" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          Pheo.
        </text>
        <text x="924" y="658" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('— adrenal medulla tumor, NE/EPI surge',
             '— Nebennierenmark-Tumor, NE/EPI-Schub')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('addiction')}>
        <text x="884" y="674" className="bio-pw-pathway-label" style={{ fontSize: 10, fontWeight: 700 }}>
          Addiction
        </text>
        <text x="954" y="674" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          {t('— NE + DA in withdrawal/relapse',
             '— NE + DA bei Entzug/Rueckfall')}
        </text>
      </g>
      <g pointerEvents="none">
        <text x="884" y="694" className="bio-pw-pathway-label"
              style={{ fontSize: 8.5, fontStyle: 'italic' }}>
          {t('NE + cortisol = the classic stress-axis pair',
             'NE + Cortisol = das klassische Stress-Achsen-Paar')}
        </text>
      </g>

      {/* =====================================================================
          5. BOTTOM BAND — sympathetic + adrenal medulla insets + EPI
          ===================================================================== */}

      {/* ---------- 5a. Sympathetic ganglion → effector ---------- */}
      <g pointerEvents="none">
        <rect x="20" y="780" width="540" height="90" rx="6"
              className="bio-pw-callout-box" />
        <text x="290" y="798" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 11 }}>
          {t('Peripheral NE — sympathetic post-ganglionic transmitter',
             'Peripheres NE — sympathischer postganglionaerer Transmitter')}
        </text>
      </g>
      {/* Spinal cord */}
      <rect x="40" y="816" width="14" height="44" rx="3"
            fill="#e6cf9a" stroke="#3a2e1f" strokeWidth="1"
            vectorEffect="non-scaling-stroke" pointerEvents="none" />
      <text x="47" y="874" textAnchor="middle"
            className="bio-pw-pathway-label" style={{ fontSize: 8 }} pointerEvents="none">
        {t('cord', 'RM')}
      </text>
      {/* Pre-ganglionic ACh fibre */}
      <line x1="54" y1="838" x2="180" y2="838"
            stroke="#3a2e1f" strokeWidth="1.6"
            vectorEffect="non-scaling-stroke" pointerEvents="none" />
      <text x="115" y="830" className="bio-pw-pathway-label"
            style={{ fontSize: 8.5, fontStyle: 'italic' }} pointerEvents="none">
        ACh (preG)
      </text>
      {/* Ganglion */}
      <ellipse cx="200" cy="838" rx="20" ry="14"
               fill="#f0d8a8" stroke="#3a2e1f" strokeWidth="1.2"
               vectorEffect="non-scaling-stroke" pointerEvents="none" />
      <text x="200" y="841" textAnchor="middle"
            className="bio-pw-pathway-label" style={{ fontSize: 8.5 }} pointerEvents="none">
        ganglion
      </text>
      {/* Post-ganglionic NE fibre */}
      <line x1="220" y1="838" x2="380" y2="838"
            stroke="#2c5282" strokeWidth="1.8"
            vectorEffect="non-scaling-stroke" pointerEvents="none" />
      <text x="280" y="830" className="bio-pw-pathway-label"
            style={{ fontSize: 8.5, fontStyle: 'italic', fill: '#2c5282' }}
            pointerEvents="none">
        NE (postG)
      </text>
      {/* Effector organ — heart */}
      <g pointerEvents="none">
        <path d="M 405 825 c 8 -10 26 -10 32 0 c 8 -10 26 -10 32 0 c 0 16 -32 32 -32 32 c 0 0 -32 -16 -32 -32 z"
              fill="#fae3df" stroke="#6b1f17" strokeWidth="1.2"
              vectorEffect="non-scaling-stroke" />
        <text x="437" y="858" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
          {t('heart (β1)', 'Herz (β1)')}
        </text>
      </g>
      {/* Effector — vessel */}
      <g pointerEvents="none">
        <rect x="490" y="828" width="50" height="14" rx="6"
              fill="#fce4e1" stroke="#c0392b" strokeWidth="1.2"
              vectorEffect="non-scaling-stroke" />
        <text x="515" y="858" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
          {t('vessel (α1)', 'Gefaess (α1)')}
        </text>
      </g>

      {/* ---------- 5b. Adrenal medulla & PNMT ---------- */}
      <g pointerEvents="none">
        <rect x="580" y="780" width="280" height="90" rx="6"
              className="bio-pw-callout-box" />
        <text x="720" y="798" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 11 }}>
          {t('Adrenal medulla — chromaffin cells',
             'Nebennierenmark — chromaffine Zellen')}
        </text>
      </g>
      {/* Chromaffin cell */}
      <g pointerEvents="none">
        <ellipse cx="630" cy="836" rx="32" ry="22"
                 fill="#fae3df" stroke="#6b1f17" strokeWidth="1.2"
                 vectorEffect="non-scaling-stroke" />
        <circle cx="624" cy="832" r="3" className="bio-pw-nt-glyph-ne" />
        <circle cx="635" cy="828" r="3" className="bio-pw-nt-glyph-ne" />
        <circle cx="640" cy="844" r="3" className="bio-pw-nt-glyph-ne" />
        <text x="630" y="868" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 8.5 }}>
          chromaffin
        </text>
      </g>
      {/* NE → EPI arrow */}
      <line x1="668" y1="836" x2="700" y2="836"
            stroke="#3a2e1f" strokeWidth="1.4" vectorEffect="non-scaling-stroke"
            pointerEvents="none" />
      <polygon points="694,832 704,836 694,840" fill="#3a2e1f" pointerEvents="none" />
      <g className="bio-pw-inspectable" onClick={inspect('pnmt')}>
        <rect x="678" y="816" width="44" height="14" rx="3"
              fill="#dceaf8" stroke="#2c5282" strokeWidth="1.2"
              vectorEffect="non-scaling-stroke" />
        <text x="700" y="826" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 9 }}>PNMT</text>
      </g>
      <text x="700" y="852" textAnchor="middle"
            className="bio-pw-pathway-label"
            style={{ fontSize: 8, fontStyle: 'italic' }}
            pointerEvents="none">
        {t('SAM-methyl', 'SAM-Methyl')}
      </text>
      {/* Epinephrine output */}
      <g className="bio-pw-inspectable" onClick={inspect('epinephrine')}>
        <rect x="725" y="828" width="60" height="20" rx="3"
              fill="#fce4e1" stroke="#c0392b" strokeWidth="1.2"
              vectorEffect="non-scaling-stroke" />
        <text x="755" y="842" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          EPI
        </text>
      </g>
      <text x="755" y="864" textAnchor="middle"
            className="bio-pw-pathway-label" style={{ fontSize: 8 }}
            pointerEvents="none">
        {t('→ blood', '→ Blut')}
      </text>
      <text x="800" y="822" className="bio-pw-pathway-label"
            style={{ fontSize: 8, fontStyle: 'italic' }} pointerEvents="none">
        {t('PNMT only here', 'PNMT nur hier')}
      </text>
      <text x="800" y="834" className="bio-pw-pathway-label"
            style={{ fontSize: 8 }} pointerEvents="none">
        {t('+ some brainstem', '+ einige Hirnstamm')}
      </text>

      {/* ---------- 5c. Quantitative spec box ---------- */}
      <g pointerEvents="none">
        <rect x="876" y="724" width="494" height="146" rx="6"
              className="bio-pw-callout-box" />
        <text x="1124" y="744" textAnchor="middle" className="bio-pw-pathway-label"
              style={{ fontSize: 11 }}>
          {t('Quick numbers', 'Schnellzahlen')}
        </text>
        <text x="892" y="764" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          • LC ≈ 12,000 neurons (each side)
        </text>
        <text x="892" y="780" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          • ~10⁵ synaptic targets per LC neuron
        </text>
        <text x="892" y="796" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          • NE half-life in cleft ≈ 2 min
        </text>
        <text x="892" y="812" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          • Plasma NE: rest 100-300 pg/ml · stress &gt; 1000
        </text>
        <text x="892" y="828" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          • Vesicular [NE] ≈ 0.5 M (osmotic-buffered ATP)
        </text>
        <text x="892" y="844" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          • Cleft width ≈ 20 nm · diffusion τ &lt; 1 ms
        </text>
        <text x="892" y="860" className="bio-pw-pathway-label" style={{ fontSize: 9 }}>
          • Major CSF metabolite: MHPG · urinary: VMA
        </text>
      </g>

      {/* =====================================================================
          6. Decorative cAMP/IP3 burst inside spine (animated)
          ===================================================================== */}
      <g pointerEvents="none">
        {[
          [240, postBot - 30],
          [380, postBot - 30],
          [520, postBot - 40],
          [660, postBot - 30],
          [780, postBot - 30],
        ].map(([cx, cy], i) => (
          <g key={i} className="bio-pw-anim-camp-burst"
             style={{ animationDelay: `${i * 0.5}s` }}>
            <circle cx={cx} cy={cy} r="3.5"
                    fill="#fef0c8" stroke="#b8860b"
                    strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
      </g>

      {/* =====================================================================
          7. Cleft NE → COMT pathway arrow (some cleft NE captured)
          ===================================================================== */}
      <g pointerEvents="none">
        <path d="M 750 480 C 800 470, 820 440, 820 360"
              fill="none" stroke="#2c5282" strokeWidth="1.3"
              strokeDasharray="3 2" vectorEffect="non-scaling-stroke" />
        <text x="752" y="438" className="bio-pw-pathway-label"
              style={{ fontSize: 8, fontStyle: 'italic', fill: '#2c5282' }}>
          {t('synaptic COMT', 'synaptisches COMT')}
        </text>
        <polygon points="816,360 824,360 820,352" fill="#2c5282" />
      </g>

      {/* =====================================================================
          8. NE molecule bare-formula reminder card (lower left)
          ===================================================================== */}
      <g pointerEvents="none">
        <rect x="20" y="724" width="240" height="50" rx="4"
              className="bio-pw-callout-box" />
        <text x="140" y="742" textAnchor="middle"
              className="bio-pw-pathway-label" style={{ fontSize: 10 }}>
          {t('Norepinephrine — C₈H₁₁NO₃', 'Norepinephrin — C₈H₁₁NO₃')}
        </text>
        <text x="140" y="758" textAnchor="middle"
              className="bio-pw-pathway-label"
              style={{ fontSize: 8.5, fontStyle: 'italic' }}>
          catechol + β-OH ethylamine
        </text>
        <circle cx="34" cy="744" r="4" className="bio-pw-nt-glyph-ne" />
        <circle cx="244" cy="744" r="4" className="bio-pw-nt-glyph-ne" />
      </g>

      {/* =====================================================================
          9. Hotspot overlay (last, so it sits on top)
          ===================================================================== */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(NorepinephrineDetailLayout);
