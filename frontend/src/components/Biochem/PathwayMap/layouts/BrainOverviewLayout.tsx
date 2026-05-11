import { memo } from 'react';
import type { Hotspot, HotspotAction } from '../../../../types/pathway';
import HotspotLayer from '../HotspotLayer';
import { useLang } from '../../../../i18n/LanguageContext';

interface Props {
  hotspots: Hotspot[];
  onHotspotAction: (action: HotspotAction) => void;
  onInspect: (id: string) => void;
}

function BrainOverviewLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);
  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
    >
      {/* ============================================================
          DEFS — gradients, filters, arrowheads
          ============================================================ */}
      <defs>
        <linearGradient id="bo-bg-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf3e0" />
          <stop offset="100%" stopColor="#f3e7c8" />
        </linearGradient>
        <radialGradient id="bo-brain-fill" cx="0.5" cy="0.45" r="0.7">
          <stop offset="0%" stopColor="#f5e9cf" />
          <stop offset="70%" stopColor="#ecdfc0" />
          <stop offset="100%" stopColor="#dccaa1" />
        </radialGradient>
        <linearGradient id="bo-cortex-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0e3c2" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#d9c499" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="bo-white-matter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fcf6e4" />
          <stop offset="100%" stopColor="#efe2bd" />
        </linearGradient>
        <radialGradient id="bo-cerebellum-fill" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0%" stopColor="#e9d6a4" />
          <stop offset="100%" stopColor="#c9b079" />
        </radialGradient>
        <linearGradient id="bo-brainstem-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8d4a0" />
          <stop offset="100%" stopColor="#bd9a5a" />
        </linearGradient>
        <radialGradient id="bo-thalamus-fill" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0%" stopColor="#f0d9d0" />
          <stop offset="100%" stopColor="#c99a8a" />
        </radialGradient>
        <radialGradient id="bo-snc-fill" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0%" stopColor="#52382a" />
          <stop offset="100%" stopColor="#2a1a10" />
        </radialGradient>
        <radialGradient id="bo-vta-fill" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0%" stopColor="#a8523f" />
          <stop offset="100%" stopColor="#6b2c1d" />
        </radialGradient>
        <radialGradient id="bo-lc-fill" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0%" stopColor="#5a78a8" />
          <stop offset="100%" stopColor="#1c3866" />
        </radialGradient>

        {/* Arrowheads per NT color */}
        <marker id="arrow-da" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--nt-da)" />
        </marker>
        <marker id="arrow-5ht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--nt-5ht)" />
        </marker>
        <marker id="arrow-ne" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--nt-ne)" />
        </marker>
        <marker id="arrow-ach" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--nt-ach)" />
        </marker>
        <marker id="arrow-his" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--nt-his)" />
        </marker>
        <marker id="arrow-glu" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--nt-glu)" />
        </marker>
        <marker id="arrow-gaba" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--nt-gaba)" />
        </marker>

        {/* Subtle paper-grain filter (cheap noise) */}
        <filter id="bo-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0.92  0 0 0 0 0.86  0 0 0 0 0.7  0 0 0 0.05 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {/* ============================================================
          BACKGROUND
          ============================================================ */}
      <rect x="0" y="0" width="1400" height="900" fill="url(#bo-bg-cream)" />
      <rect x="0" y="0" width="1400" height="900" fill="url(#bo-bg-cream)" filter="url(#bo-paper)" opacity="0.6" pointerEvents="none" />

      {/* Title block */}
      <g pointerEvents="none">
        <text x="60" y="56" fontFamily="Georgia, serif" fontSize="28" fill="#3a2e1f" fontWeight="600">
          {t('Brain Overview — Neurotransmitter Systems', 'Gehirnübersicht — Neurotransmitter-Systeme')}
        </text>
        <text x="60" y="80" fontFamily="Georgia, serif" fontSize="14" fill="#5a4a30" fontStyle="italic">
          {t('Sagittal section · cell-body groups & projection pathways', 'Sagittalschnitt · Zellkörpergruppen & Projektionsbahnen')}
        </text>
        <line x1="60" y1="92" x2="640" y2="92" stroke="#8a6a3a" strokeWidth="0.6" strokeDasharray="2 3" />
      </g>

      {/* ============================================================
          LAYER 1 — Brain silhouette (sagittal contour)
          Anterior on the LEFT, posterior on the RIGHT (anatomical sagittal,
          subject facing left). Spinal cord exits bottom-right.
          ============================================================ */}
      <g id="bo-brain-silhouette">
        {/* Skull halo (faint) */}
        <path
          d="M 230 350
             C 200 220, 360 110, 580 100
             C 820 95, 1080 130, 1170 250
             C 1240 340, 1240 450, 1180 540
             C 1140 600, 1095 615, 1085 660
             L 1110 720
             C 1115 740, 1110 760, 1090 770
             L 1010 770
             L 980 800
             L 940 810
             L 880 800
             L 820 800
             L 760 800
             L 720 800
             L 680 800
             L 620 800
             L 560 790
             L 500 760
             L 440 720
             L 380 680
             L 330 620
             L 280 560
             L 250 480
             L 230 400 Z"
          fill="none"
          stroke="#c2a877"
          strokeWidth="0.8"
          strokeDasharray="3 4"
          opacity="0.55"
          pointerEvents="none"
        />

        {/* Main cerebrum outline */}
        <path
          d="M 280 380
             C 270 240, 420 150, 620 145
             C 820 140, 1010 175, 1090 270
             C 1150 340, 1150 430, 1100 510
             C 1075 555, 1040 580, 1020 610
             L 1020 660
             C 1020 680, 1010 695, 990 700
             L 940 700
             C 920 700, 905 690, 900 670
             L 895 640
             C 870 645, 850 645, 825 640
             L 820 670
             C 815 690, 800 700, 780 700
             L 720 700
             C 700 700, 685 690, 680 670
             L 670 630
             L 600 615
             L 540 595
             L 480 565
             L 420 525
             L 370 480
             L 330 430
             L 295 405 Z"
          fill="url(#bo-brain-fill)"
          stroke="#3a2e1f"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Cortex band (gyri layer) */}
        <path
          d="M 290 380
             C 285 260, 430 175, 620 168
             C 820 162, 990 195, 1070 280
             C 1125 345, 1125 420, 1080 490"
          fill="none"
          stroke="#3a2e1f"
          strokeWidth="0.6"
          opacity="0.55"
        />

        {/* Gyri / sulci (the wiggly cortical folds) */}
        <g stroke="#3a2e1f" strokeWidth="0.8" fill="none" opacity="0.7" pointerEvents="none">
          {/* Gyrus 1 — frontal pole */}
          <path d="M 320 280 q 8 -10 18 -2 q 8 8 18 -2 q 8 -10 18 -2" />
          <path d="M 360 240 q 10 -8 20 0 q 10 8 20 0" />
          {/* Gyrus 2 — superior frontal */}
          <path d="M 430 200 q 10 -8 20 0 q 10 8 20 0 q 10 -8 20 0" />
          <path d="M 510 175 q 12 -6 24 0 q 12 6 24 0" />
          {/* Gyrus 3 — central sulcus */}
          <path d="M 620 160 q 4 30 -2 60 q -4 18 -2 30" stroke="#5a3a1f" strokeWidth="1" strokeDasharray="3 2" />
          {/* Gyrus 4 — parietal */}
          <path d="M 700 165 q 12 -6 24 2 q 12 8 24 2" />
          <path d="M 800 175 q 12 -6 24 2 q 12 8 24 2" />
          {/* Gyrus 5 — occipital */}
          <path d="M 970 230 q 6 12 -4 22 q -10 10 -4 22" />
          <path d="M 1020 280 q 4 14 -6 22 q -10 8 -2 18" />
          {/* Lateral fissure (Sylvian) */}
          <path d="M 540 350 q 60 80 200 90 q 100 6 180 -30" stroke="#5a3a1f" strokeWidth="1.1" strokeDasharray="4 3" />
          {/* Subtle micro-folds */}
          <path d="M 380 320 q 6 -6 12 0" />
          <path d="M 420 290 q 6 -6 12 0" />
          <path d="M 470 250 q 6 -6 12 0" />
          <path d="M 560 215 q 6 -6 12 0" />
          <path d="M 660 195 q 6 -6 12 0" />
          <path d="M 760 200 q 6 -6 12 0" />
          <path d="M 860 215 q 6 -6 12 0" />
          <path d="M 960 250 q 6 -6 12 0" />
        </g>

        {/* Corpus callosum — white-matter band */}
        <path
          d="M 380 360
             C 460 290, 600 270, 760 270
             C 880 270, 980 290, 1040 340"
          fill="url(#bo-white-matter)"
          stroke="#3a2e1f"
          strokeWidth="1"
          opacity="0.95"
        />
        <path
          d="M 380 360
             C 460 320, 600 305, 760 305
             C 880 305, 980 320, 1040 360"
          fill="none"
          stroke="#3a2e1f"
          strokeWidth="0.6"
          opacity="0.5"
        />
        <text x="700" y="298" textAnchor="middle" fontSize="11" fill="#3a2e1f" fontStyle="italic" pointerEvents="none">
          {t('Corpus callosum', 'Balken')}
        </text>

        {/* Cerebellum (back, lower) */}
        <g
          className="bio-pw-inspectable bio-pw-brain-region"
          onClick={inspect('cerebellum')}
          style={{ cursor: 'pointer' }}
        >
          <path
            d="M 1020 440
               C 1110 430, 1170 470, 1180 540
               C 1185 595, 1150 640, 1095 655
               C 1060 663, 1030 660, 1015 645
               L 1015 525
               Z"
            fill="url(#bo-cerebellum-fill)"
            stroke="#3a2e1f"
            strokeWidth="1.2"
          />
          {/* Folia (cerebellar folds) */}
          <g stroke="#3a2e1f" strokeWidth="0.5" fill="none" opacity="0.7">
            <path d="M 1030 460 q 60 -8 130 22" />
            <path d="M 1025 475 q 65 -6 140 24" />
            <path d="M 1022 492 q 70 -4 150 22" />
            <path d="M 1020 510 q 75 -2 158 22" />
            <path d="M 1020 530 q 78 0 164 20" />
            <path d="M 1020 550 q 76 4 162 14" />
            <path d="M 1022 570 q 72 6 156 6" />
            <path d="M 1025 590 q 68 6 148 -4" />
            <path d="M 1030 610 q 60 4 130 -10" />
            <path d="M 1040 628 q 50 2 110 -14" />
          </g>
          <text x="1095" y="545" textAnchor="middle" fontSize="13" fill="#3a2e1f" fontWeight="600" pointerEvents="none">
            {t('Cerebellum', 'Kleinhirn')}
          </text>
        </g>

        {/* Brainstem — midbrain → pons → medulla → spinal cord */}
        <g
          className="bio-pw-inspectable bio-pw-brain-region"
          onClick={inspect('brainstem')}
          style={{ cursor: 'pointer' }}
        >
          <path
            d="M 880 540
               C 900 555, 930 575, 960 600
               C 985 625, 998 660, 1000 700
               C 1002 740, 1010 770, 1030 800
               L 1060 830
               L 1100 840
               L 1110 870
               L 1080 880
               L 1040 870
               L 1010 850
               L 985 820
               L 960 780
               L 940 740
               L 920 700
               L 905 660
               L 890 620
               L 880 580 Z"
            fill="url(#bo-brainstem-fill)"
            stroke="#3a2e1f"
            strokeWidth="1.2"
          />
          {/* Subdivisions: midbrain / pons / medulla / spinal */}
          <line x1="900" y1="595" x2="945" y2="610" stroke="#3a2e1f" strokeDasharray="3 3" strokeWidth="0.6" />
          <line x1="920" y1="675" x2="970" y2="685" stroke="#3a2e1f" strokeDasharray="3 3" strokeWidth="0.6" />
          <line x1="965" y1="780" x2="1010" y2="790" stroke="#3a2e1f" strokeDasharray="3 3" strokeWidth="0.6" />
          <text x="955" y="600" fontSize="9" fill="#3a2e1f" fontStyle="italic" pointerEvents="none">{t('midbrain', 'Mittelhirn')}</text>
          <text x="975" y="668" fontSize="9" fill="#3a2e1f" fontStyle="italic" pointerEvents="none">{t('pons', 'Brücke')}</text>
          <text x="1000" y="755" fontSize="9" fill="#3a2e1f" fontStyle="italic" pointerEvents="none">{t('medulla', 'Med. obl.')}</text>
          <text x="1025" y="838" fontSize="9" fill="#3a2e1f" fontStyle="italic" pointerEvents="none">{t('spinal cord', 'Rückenmark')}</text>
        </g>

        {/* Optic chiasm */}
        <g pointerEvents="none">
          <path d="M 540 565 l 30 18 l -30 18 l -30 -18 z" fill="#f4d8c2" stroke="#3a2e1f" strokeWidth="0.8" />
          <text x="488" y="610" fontSize="10" fill="#3a2e1f" fontStyle="italic">{t('Optic chiasm', 'Sehnervenkreuzung')}</text>
        </g>

        {/* Pituitary stalk + gland */}
        <g pointerEvents="none">
          <path d="M 600 540 q 4 30 0 60" stroke="#3a2e1f" strokeWidth="1" fill="none" />
          <ellipse cx="600" cy="612" rx="14" ry="10" fill="#e8c5b0" stroke="#3a2e1f" strokeWidth="0.8" />
          <text x="618" y="618" fontSize="10" fill="#3a2e1f" fontStyle="italic">{t('Pituitary', 'Hypophyse')}</text>
        </g>
      </g>

      {/* ============================================================
          LAYER 2 — Lobe boundaries + labels (dotted)
          ============================================================ */}
      <g id="bo-lobes" pointerEvents="none">
        {/* Frontal / parietal */}
        <path d="M 600 168 q 4 60 -2 130 q -4 30 -8 60" stroke="#7a5a2a" strokeWidth="0.8" strokeDasharray="2 4" fill="none" opacity="0.7" />
        {/* Parietal / occipital */}
        <path d="M 880 175 q -4 70 8 130 q 4 30 -2 60" stroke="#7a5a2a" strokeWidth="0.8" strokeDasharray="2 4" fill="none" opacity="0.7" />
        {/* Temporal divider */}
        <path d="M 540 350 q 60 80 200 90" stroke="#7a5a2a" strokeWidth="0.8" strokeDasharray="2 4" fill="none" opacity="0.7" />

        <text x="430" y="220" fontSize="13" fill="#5a3a1f" fontWeight="600" fontFamily="Georgia, serif">{t('Frontal', 'Frontallappen')}</text>
        <text x="720" y="195" fontSize="13" fill="#5a3a1f" fontWeight="600" fontFamily="Georgia, serif">{t('Parietal', 'Parietallappen')}</text>
        <text x="950" y="240" fontSize="13" fill="#5a3a1f" fontWeight="600" fontFamily="Georgia, serif">{t('Occipital', 'Okzipitallappen')}</text>
        <text x="640" y="450" fontSize="13" fill="#5a3a1f" fontWeight="600" fontFamily="Georgia, serif">{t('Temporal', 'Temporallappen')}</text>
      </g>

      {/* ============================================================
          LAYER 3 — Sub-cortical structures
          ============================================================ */}

      {/* Thalamus */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('thalamus')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="745" cy="430" rx="58" ry="34" fill="url(#bo-thalamus-fill)" stroke="#3a2e1f" strokeWidth="1.2" />
        <ellipse cx="745" cy="430" rx="44" ry="22" fill="none" stroke="#3a2e1f" strokeWidth="0.5" opacity="0.6" />
        <text x="745" y="434" textAnchor="middle" fontSize="13" fill="#3a2e1f" fontWeight="600" pointerEvents="none">
          {t('Thalamus', 'Thalamus')}
        </text>
      </g>

      {/* Hypothalamus */}
      <g pointerEvents="none">
        <path d="M 690 480 q 30 -10 70 0 q 20 6 30 22 q -40 18 -90 8 q -16 -3 -10 -30 z" fill="#f0d2c0" stroke="#3a2e1f" strokeWidth="1" />
        <text x="715" y="472" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontStyle="italic">{t('Hypothalamus', 'Hypothalamus')}</text>
      </g>

      {/* TMN — tuberomammillary nucleus (in hypothalamus) */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('hypothalamus-tmn')}
        style={{ cursor: 'pointer' }}
      >
        <g className="bio-pw-anim-nt-pulse">
          <circle cx="755" cy="500" r="8" fill="var(--nt-his)" stroke="#4f2c47" strokeWidth="1" />
        </g>
        <text x="770" y="505" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">TMN</text>
      </g>

      {/* Striatum (caudate + putamen) — large C-shape */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('striatum')}
        style={{ cursor: 'pointer' }}
      >
        <path
          d="M 540 380
             C 520 360, 510 400, 520 440
             C 530 480, 560 510, 600 520
             C 620 524, 635 522, 640 510
             C 632 500, 614 502, 600 498
             C 575 492, 560 470, 555 440
             C 552 420, 555 400, 560 388
             C 555 378, 548 376, 540 380 Z"
          fill="#e9cbb6"
          stroke="#3a2e1f"
          strokeWidth="1.1"
          opacity="0.95"
        />
        <text x="555" y="418" fontSize="11" fill="#3a2e1f" fontWeight="600" pointerEvents="none">{t('Striatum', 'Striatum')}</text>
        <text x="555" y="430" fontSize="9" fill="#5a4a30" fontStyle="italic" pointerEvents="none">{t('caudate + putamen', 'Nucl. caudatus + Putamen')}</text>
      </g>

      {/* Nucleus Accumbens (NAc) — anterior to caudate */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('nac')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="500" cy="500" rx="22" ry="14" fill="#e0bda0" stroke="#3a2e1f" strokeWidth="1.1" />
        <text x="500" y="504" textAnchor="middle" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">NAc</text>
      </g>

      {/* mPFC (medial prefrontal cortex) — landmark anchor for mesocortical */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('mpfc')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="370" cy="320" rx="34" ry="20" fill="#f1e0c0" stroke="#3a2e1f" strokeWidth="0.9" opacity="0.7" />
        <text x="370" y="324" textAnchor="middle" fontSize="11" fill="#3a2e1f" fontWeight="600" pointerEvents="none">mPFC</text>
      </g>

      {/* dlPFC (dorsolateral prefrontal cortex) */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('dlpfc')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="430" cy="240" rx="36" ry="18" fill="#f1e0c0" stroke="#3a2e1f" strokeWidth="0.9" opacity="0.7" />
        <text x="430" y="244" textAnchor="middle" fontSize="11" fill="#3a2e1f" fontWeight="600" pointerEvents="none">dlPFC</text>
      </g>

      {/* Hippocampus — sea-horse shape (CA fields) */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('hippocampus-ca1')}
        style={{ cursor: 'pointer' }}
      >
        <path
          d="M 770 540
             C 800 530, 830 540, 845 565
             C 855 585, 850 605, 830 615
             C 815 622, 800 618, 790 605
             C 782 595, 778 580, 785 568
             C 790 558, 800 555, 810 558
             C 800 562, 795 575, 805 585
             C 815 595, 830 588, 832 575
             C 834 562, 822 552, 808 552
             C 792 552, 780 562, 778 575"
          fill="#ead2b6"
          stroke="#3a2e1f"
          strokeWidth="1"
        />
        <text x="858" y="572" fontSize="11" fill="#3a2e1f" fontWeight="600" pointerEvents="none">CA1</text>
      </g>
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('hippocampus-ca3')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="800" cy="585" rx="10" ry="6" fill="#d8bb96" stroke="#3a2e1f" strokeWidth="0.7" />
        <text x="788" y="603" fontSize="9" fill="#3a2e1f" fontWeight="600" pointerEvents="none">CA3</text>
      </g>

      {/* Amygdala — almond near hippocampal tip */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('amygdala')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="740" cy="555" rx="14" ry="10" fill="#d6a995" stroke="#3a2e1f" strokeWidth="1" transform="rotate(-25 740 555)" />
        <text x="688" y="558" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">{t('Amygdala', 'Mandelkern')}</text>
      </g>

      {/* Substantia nigra pars compacta (SNc) — dark band in midbrain */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('snc')}
        style={{ cursor: 'pointer' }}
      >
        <g className="bio-pw-anim-nt-pulse">
          <ellipse cx="870" cy="555" rx="22" ry="6" fill="url(#bo-snc-fill)" stroke="#1a0e08" strokeWidth="0.9" />
        </g>
        <text x="900" y="552" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">SNc</text>
      </g>

      {/* VTA — Ventral Tegmental Area */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('vta')}
        style={{ cursor: 'pointer' }}
      >
        <g className="bio-pw-anim-nt-pulse">
          <ellipse cx="838" cy="568" rx="14" ry="8" fill="url(#bo-vta-fill)" stroke="#3a1a10" strokeWidth="0.9" />
        </g>
        <text x="810" y="572" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">VTA</text>
      </g>

      {/* Locus coeruleus — small blue oval upper pons */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('locus-coeruleus')}
        style={{ cursor: 'pointer' }}
      >
        <g className="bio-pw-anim-nt-pulse">
          <ellipse cx="922" cy="640" rx="8" ry="5" fill="url(#bo-lc-fill)" stroke="#0a1a3a" strokeWidth="0.9" />
        </g>
        <text x="934" y="635" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">LC</text>
      </g>

      {/* Raphe nuclei — line of dots down midline */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('raphe-dorsal')}
        style={{ cursor: 'pointer' }}
      >
        <g className="bio-pw-anim-nt-pulse">
          <circle cx="900" cy="600" r="4" fill="var(--nt-5ht)" stroke="#2a3d1c" strokeWidth="0.7" />
          <circle cx="908" cy="615" r="4" fill="var(--nt-5ht)" stroke="#2a3d1c" strokeWidth="0.7" />
        </g>
        <text x="876" y="600" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">DRN</text>
      </g>
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('raphe-median')}
        style={{ cursor: 'pointer' }}
      >
        <g className="bio-pw-anim-nt-pulse">
          <circle cx="930" cy="670" r="3.5" fill="var(--nt-5ht)" stroke="#2a3d1c" strokeWidth="0.7" />
          <circle cx="942" cy="700" r="3.5" fill="var(--nt-5ht)" stroke="#2a3d1c" strokeWidth="0.7" />
          <circle cx="958" cy="735" r="3" fill="var(--nt-5ht)" stroke="#2a3d1c" strokeWidth="0.7" />
          <circle cx="972" cy="770" r="3" fill="var(--nt-5ht)" stroke="#2a3d1c" strokeWidth="0.7" />
        </g>
        <text x="912" y="690" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">MRN</text>
      </g>

      {/* Nucleus Basalis of Meynert (NBM) — basal forebrain */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('basal-forebrain-nbm')}
        style={{ cursor: 'pointer' }}
      >
        <g className="bio-pw-anim-nt-pulse">
          <ellipse cx="595" cy="490" rx="12" ry="5" fill="var(--nt-ach)" stroke="#6b4f08" strokeWidth="0.9" />
        </g>
        <text x="608" y="482" fontSize="10" fill="#3a2e1f" fontWeight="600" pointerEvents="none">NBM</text>
      </g>

      {/* Dorsal horn — at spinal cord */}
      <g
        className="bio-pw-inspectable bio-pw-brain-region"
        onClick={inspect('dorsal-horn')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="1075" cy="855" rx="9" ry="6" fill="#cda88a" stroke="#3a2e1f" strokeWidth="0.9" />
        <text x="1075" y="876" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="600" pointerEvents="none">{t('dorsal horn', 'Hinterhorn')}</text>
      </g>

      {/* ============================================================
          LAYER 4 — Neurotransmitter projections (animated arrows)
          ============================================================ */}

      {/* ---------- DOPAMINE (red) ---------- */}
      <g className="bio-pw-anim-nt-pulse" style={{ stroke: 'var(--nt-da)' }} pointerEvents="none">
        {/* Mesolimbic: VTA → NAc */}
        <path
          d="M 838 568 C 720 540, 610 510, 522 502"
          className="bio-pw-projection-da"
          markerEnd="url(#arrow-da)"
        />
        {/* Mesocortical: VTA → mPFC */}
        <path
          d="M 838 568 C 700 460, 540 380, 400 326"
          className="bio-pw-projection-da"
          markerEnd="url(#arrow-da)"
        />
        {/* Mesocortical branch: VTA → dlPFC */}
        <path
          d="M 838 568 C 720 460, 580 320, 460 248"
          className="bio-pw-projection-da"
          markerEnd="url(#arrow-da)"
          strokeDasharray="4 3"
        />
        {/* Nigrostriatal: SNc → striatum */}
        <path
          d="M 870 555 C 770 510, 660 470, 580 430"
          className="bio-pw-projection-da"
          strokeWidth="2.4"
          markerEnd="url(#arrow-da)"
        />
        {/* Tuberoinfundibular: arcuate hypothalamus → pituitary */}
        <path
          d="M 720 510 C 680 540, 640 580, 612 605"
          className="bio-pw-projection-da"
          markerEnd="url(#arrow-da)"
        />
      </g>
      {/* DA pathway labels */}
      <g pointerEvents="none" fontFamily="Georgia, serif" fontSize="9" fill="#6b1f17" fontStyle="italic" fontWeight="600">
        <text x="660" y="525">{t('Mesolimbic', 'Mesolimbisch')}</text>
        <text x="540" y="368">{t('Mesocortical', 'Mesokortikal')}</text>
        <text x="708" y="492">{t('Nigrostriatal', 'Nigrostriatal')}</text>
        <text x="640" y="568">{t('Tuberoinfundibular', 'Tuberoinfundibulär')}</text>
      </g>

      {/* ---------- SEROTONIN (olive) — broad fan from DRN ---------- */}
      <g className="bio-pw-anim-nt-pulse" style={{ stroke: 'var(--nt-5ht)' }} pointerEvents="none">
        {/* DRN → frontal cortex */}
        <path d="M 905 605 C 760 480, 600 320, 410 230" className="bio-pw-projection-5ht" markerEnd="url(#arrow-5ht)" />
        {/* DRN → parietal */}
        <path d="M 905 605 C 820 440, 720 260, 670 175" className="bio-pw-projection-5ht" markerEnd="url(#arrow-5ht)" />
        {/* DRN → striatum */}
        <path d="M 905 605 C 800 540, 670 470, 565 430" className="bio-pw-projection-5ht" markerEnd="url(#arrow-5ht)" />
        {/* DRN → hippocampus */}
        <path d="M 905 605 C 880 600, 850 595, 815 590" className="bio-pw-projection-5ht" markerEnd="url(#arrow-5ht)" />
        {/* DRN → amygdala */}
        <path d="M 905 605 C 850 580, 800 565, 752 558" className="bio-pw-projection-5ht" markerEnd="url(#arrow-5ht)" />
        {/* DRN → occipital */}
        <path d="M 905 605 C 970 460, 990 320, 980 240" className="bio-pw-projection-5ht" markerEnd="url(#arrow-5ht)" />
        {/* MRN → hippocampus (lighter) */}
        <path d="M 940 700 C 880 660, 830 620, 805 595" className="bio-pw-projection-5ht" strokeDasharray="3 3" markerEnd="url(#arrow-5ht)" />
      </g>
      <g pointerEvents="none" fontFamily="Georgia, serif" fontSize="9" fill="#2a3d1c" fontStyle="italic" fontWeight="600">
        <text x="380" y="555">{t('Raphe → forebrain', 'Raphe → Vorderhirn')}</text>
      </g>

      {/* ---------- NORADRENALINE (blue) — massive LC fan ---------- */}
      <g className="bio-pw-anim-nt-pulse" style={{ stroke: 'var(--nt-ne)' }} pointerEvents="none">
        {/* LC → frontal cortex */}
        <path d="M 922 640 C 740 470, 530 260, 380 200" className="bio-pw-projection-ne" markerEnd="url(#arrow-ne)" />
        {/* LC → parietal */}
        <path d="M 922 640 C 820 460, 720 280, 640 175" className="bio-pw-projection-ne" markerEnd="url(#arrow-ne)" />
        {/* LC → occipital */}
        <path d="M 922 640 C 950 460, 990 290, 1000 215" className="bio-pw-projection-ne" markerEnd="url(#arrow-ne)" />
        {/* LC → temporal */}
        <path d="M 922 640 C 850 600, 760 595, 705 600" className="bio-pw-projection-ne" markerEnd="url(#arrow-ne)" />
        {/* LC → cerebellum */}
        <path d="M 922 640 C 1000 590, 1080 530, 1110 510" className="bio-pw-projection-ne" markerEnd="url(#arrow-ne)" />
        {/* LC → spinal cord */}
        <path d="M 922 640 C 970 720, 1020 800, 1075 850" className="bio-pw-projection-ne" markerEnd="url(#arrow-ne)" />
        {/* LC → thalamus */}
        <path d="M 922 640 C 850 540, 800 470, 770 440" className="bio-pw-projection-ne" markerEnd="url(#arrow-ne)" />
      </g>
      <g pointerEvents="none" fontFamily="Georgia, serif" fontSize="9" fill="#18304e" fontStyle="italic" fontWeight="600">
        <text x="320" y="400">{t('LC → cortex', 'LC → Kortex')}</text>
        <text x="1040" y="455">{t('LC → cerebellum', 'LC → Kleinhirn')}</text>
      </g>

      {/* ---------- ACETYLCHOLINE (gold) ---------- */}
      <g className="bio-pw-anim-nt-pulse" style={{ stroke: 'var(--nt-ach)' }} pointerEvents="none">
        {/* NBM → frontal cortex */}
        <path d="M 595 490 C 500 380, 430 280, 380 220" className="bio-pw-projection-ach" markerEnd="url(#arrow-ach)" />
        {/* NBM → parietal */}
        <path d="M 595 490 C 600 350, 670 240, 720 185" className="bio-pw-projection-ach" markerEnd="url(#arrow-ach)" />
        {/* NBM → temporal */}
        <path d="M 595 490 C 620 540, 680 580, 720 590" className="bio-pw-projection-ach" markerEnd="url(#arrow-ach)" strokeDasharray="3 3" />
        {/* Septum (anterior to NBM) → hippocampus */}
        <path d="M 580 470 C 660 510, 750 550, 800 580" className="bio-pw-projection-ach" markerEnd="url(#arrow-ach)" />
        {/* PPN/LDT (brainstem) → thalamus */}
        <path d="M 935 660 C 870 580, 800 480, 760 440" className="bio-pw-projection-ach" markerEnd="url(#arrow-ach)" strokeDasharray="4 3" />
      </g>
      <g pointerEvents="none" fontFamily="Georgia, serif" fontSize="10" fill="#6b4f08" fontStyle="italic" fontWeight="600">
        <text x="445" y="345">{t('NBM → cortex', 'NBM → Kortex')}</text>
        <text x="640" y="540">{/* spacer (label moved due to overlap) */}</text>
      </g>

      {/* ---------- HISTAMINE (mauve) — TMN fan ---------- */}
      <g className="bio-pw-anim-nt-pulse" style={{ stroke: 'var(--nt-his)' }} pointerEvents="none">
        {/* TMN → frontal cortex */}
        <path d="M 755 500 C 600 380, 460 280, 380 230" className="bio-pw-projection-his" markerEnd="url(#arrow-his)" />
        {/* TMN → striatum */}
        <path d="M 755 500 C 660 470, 600 450, 565 435" className="bio-pw-projection-his" markerEnd="url(#arrow-his)" />
        {/* TMN → parietal/occipital */}
        <path d="M 755 500 C 820 360, 900 250, 950 200" className="bio-pw-projection-his" markerEnd="url(#arrow-his)" />
        {/* TMN → hippocampus */}
        <path d="M 755 500 C 790 540, 800 575, 805 590" className="bio-pw-projection-his" markerEnd="url(#arrow-his)" strokeDasharray="3 3" />
      </g>
      <g pointerEvents="none" fontFamily="Georgia, serif" fontSize="9" fill="#4f2c47" fontStyle="italic" fontWeight="600">
        <text x="680" y="412">{t('TMN → cortex', 'TMN → Kortex')}</text>
      </g>

      {/* ---------- GLUTAMATE (orange) — cortico-cortical + cortico-striatal ---------- */}
      <g className="bio-pw-anim-nt-pulse" style={{ stroke: 'var(--nt-glu)' }} pointerEvents="none">
        {/* Frontal → parietal */}
        <path d="M 410 240 C 540 200, 700 195, 850 220" className="bio-pw-projection-glu" markerEnd="url(#arrow-glu)" />
        {/* Frontal → temporal */}
        <path d="M 380 320 C 460 420, 600 500, 700 545" className="bio-pw-projection-glu" markerEnd="url(#arrow-glu)" />
        {/* Cortex → striatum (cortico-striatal) */}
        <path d="M 430 260 C 480 340, 530 400, 555 425" className="bio-pw-projection-glu" markerEnd="url(#arrow-glu)" />
        {/* Cortex → hippocampus (entorhinal-style) */}
        <path d="M 850 230 C 870 380, 850 500, 820 575" className="bio-pw-projection-glu" markerEnd="url(#arrow-glu)" strokeDasharray="3 3" />
      </g>
      <g pointerEvents="none" fontFamily="Georgia, serif" fontSize="9" fill="#7a4218" fontStyle="italic" fontWeight="600">
        <text x="600" y="158">{t('Cortico-cortical (Glu)', 'Kortiko-kortikal (Glu)')}</text>
        <text x="450" y="378">{t('Cortico-striatal', 'Kortiko-striatal')}</text>
      </g>

      {/* ---------- GABA (teal) — striatum → SNr/GPi (short, dense) ---------- */}
      <g className="bio-pw-anim-nt-pulse" style={{ stroke: 'var(--nt-gaba)' }} pointerEvents="none">
        <path d="M 580 440 C 660 480, 760 530, 838 555" className="bio-pw-projection-gaba" markerEnd="url(#arrow-gaba)" />
        <path d="M 580 450 C 660 490, 760 540, 836 562" className="bio-pw-projection-gaba" markerEnd="url(#arrow-gaba)" />
        <path d="M 580 460 C 660 500, 760 550, 838 568" className="bio-pw-projection-gaba" markerEnd="url(#arrow-gaba)" />
      </g>
      <g pointerEvents="none" fontFamily="Georgia, serif" fontSize="9" fill="#1c4040" fontStyle="italic" fontWeight="600">
        <text x="660" y="538">{t('MSN → SNr / GPi (GABA)', 'MSN → SNr / GPi (GABA)')}</text>
      </g>

      {/* ============================================================
          LAYER 6 — Legend / Key panel (top-right corner)
          ============================================================ */}
      <g id="bo-legend" transform="translate(1130, 90)">
        <rect
          x="0"
          y="0"
          width="250"
          height="350"
          rx="6"
          ry="6"
          fill="#fffcef"
          stroke="#3a2e1f"
          strokeWidth="1.1"
          className="bio-pw-callout-box"
        />
        <text x="125" y="22" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fill="#3a2e1f" fontWeight="700">
          {t('Neurotransmitter Key', 'Neurotransmitter-Legende')}
        </text>
        <line x1="14" y1="32" x2="236" y2="32" stroke="#8a6a3a" strokeWidth="0.6" strokeDasharray="2 3" />

        {/* DA */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('dopamine')}
          style={{ cursor: 'pointer' }}
          transform="translate(12, 44)"
        >
          <circle cx="8" cy="8" r="6" fill="var(--nt-da)" stroke="#6b1f17" strokeWidth="0.8" />
          <text x="22" y="8" fontSize="11" fill="#3a2e1f" fontWeight="700">{t('Dopamine', 'Dopamin')}</text>
          <text x="22" y="20" fontSize="9" fill="#5a4a30" fontStyle="italic">VTA / SNc · {t('reward, motor', 'Belohnung, Motorik')}</text>
        </g>
        {/* 5-HT */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('serotonin')}
          style={{ cursor: 'pointer' }}
          transform="translate(12, 80)"
        >
          <circle cx="8" cy="8" r="6" fill="var(--nt-5ht)" stroke="#2a3d1c" strokeWidth="0.8" />
          <text x="22" y="8" fontSize="11" fill="#3a2e1f" fontWeight="700">{t('Serotonin', 'Serotonin')}</text>
          <text x="22" y="20" fontSize="9" fill="#5a4a30" fontStyle="italic">{t('Raphe nuclei', 'Raphe-Kerne')} · {t('mood, sleep', 'Stimmung, Schlaf')}</text>
        </g>
        {/* NE */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('norepinephrine')}
          style={{ cursor: 'pointer' }}
          transform="translate(12, 116)"
        >
          <circle cx="8" cy="8" r="6" fill="var(--nt-ne)" stroke="#18304e" strokeWidth="0.8" />
          <text x="22" y="8" fontSize="11" fill="#3a2e1f" fontWeight="700">{t('Noradrenaline', 'Noradrenalin')}</text>
          <text x="22" y="20" fontSize="9" fill="#5a4a30" fontStyle="italic">{t('Locus coeruleus', 'Locus coeruleus')} · {t('arousal, attention', 'Erregung, Aufmerksamkeit')}</text>
        </g>
        {/* ACh */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('acetylcholine')}
          style={{ cursor: 'pointer' }}
          transform="translate(12, 152)"
        >
          <circle cx="8" cy="8" r="6" fill="var(--nt-ach)" stroke="#6b4f08" strokeWidth="0.8" />
          <text x="22" y="8" fontSize="11" fill="#3a2e1f" fontWeight="700">{t('Acetylcholine', 'Acetylcholin')}</text>
          <text x="22" y="20" fontSize="9" fill="#5a4a30" fontStyle="italic">NBM / {t('septum', 'Septum')} · {t('memory, attention', 'Gedächtnis, Aufmerksamkeit')}</text>
        </g>
        {/* HIS */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('histamine')}
          style={{ cursor: 'pointer' }}
          transform="translate(12, 188)"
        >
          <circle cx="8" cy="8" r="6" fill="var(--nt-his)" stroke="#4f2c47" strokeWidth="0.8" />
          <text x="22" y="8" fontSize="11" fill="#3a2e1f" fontWeight="700">{t('Histamine', 'Histamin')}</text>
          <text x="22" y="20" fontSize="9" fill="#5a4a30" fontStyle="italic">TMN · {t('wakefulness', 'Wachheit')}</text>
        </g>
        {/* GLU */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('glutamate')}
          style={{ cursor: 'pointer' }}
          transform="translate(12, 224)"
        >
          <circle cx="8" cy="8" r="6" fill="var(--nt-glu)" stroke="#7a4218" strokeWidth="0.8" />
          <text x="22" y="8" fontSize="11" fill="#3a2e1f" fontWeight="700">{t('Glutamate', 'Glutamat')}</text>
          <text x="22" y="20" fontSize="9" fill="#5a4a30" fontStyle="italic">{t('cortex (excitatory)', 'Kortex (erregend)')}</text>
        </g>
        {/* GABA */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('gaba')}
          style={{ cursor: 'pointer' }}
          transform="translate(12, 260)"
        >
          <circle cx="8" cy="8" r="6" fill="var(--nt-gaba)" stroke="#1c4040" strokeWidth="0.8" />
          <text x="22" y="8" fontSize="11" fill="#3a2e1f" fontWeight="700">GABA</text>
          <text x="22" y="20" fontSize="9" fill="#5a4a30" fontStyle="italic">{t('interneurons (inhibitory)', 'Interneurone (hemmend)')}</text>
        </g>

        <line x1="14" y1="304" x2="236" y2="304" stroke="#8a6a3a" strokeWidth="0.5" strokeDasharray="2 3" />
        <text x="125" y="320" textAnchor="middle" fontSize="9" fill="#5a4a30" fontStyle="italic">
          {t('Click any region or NT to inspect', 'Region oder NT klicken zum Untersuchen')}
        </text>
        <text x="125" y="336" textAnchor="middle" fontSize="9" fill="#5a4a30" fontStyle="italic">
          {t('Pulsing dots = cell-body groups', 'Pulsende Punkte = Zellkörpergruppen')}
        </text>
      </g>

      {/* ============================================================
          LAYER 7 — Disease badges
          ============================================================ */}

      {/* Parkinson's near SNc */}
      <g
        className="bio-pw-inspectable bio-pw-disease-marker"
        onClick={inspect('parkinsons')}
        style={{ cursor: 'pointer' }}
        transform="translate(890, 510)"
      >
        <circle cx="0" cy="0" r="11" fill="#fff5e6" stroke="#7a3a1a" strokeWidth="1.1" />
        <text x="0" y="3" textAnchor="middle" fontSize="10" fill="#7a3a1a" fontWeight="700">PD</text>
        <text x="14" y="3" fontSize="9" fill="#3a2e1f">{t("Parkinson's", 'Parkinson')}</text>
      </g>

      {/* Alzheimer's near NBM */}
      <g
        className="bio-pw-inspectable bio-pw-disease-marker"
        onClick={inspect('alzheimers')}
        style={{ cursor: 'pointer' }}
        transform="translate(560, 450)"
      >
        <circle cx="0" cy="0" r="11" fill="#fff5e6" stroke="#7a3a1a" strokeWidth="1.1" />
        <text x="0" y="3" textAnchor="middle" fontSize="10" fill="#7a3a1a" fontWeight="700">AD</text>
        <text x="-58" y="3" fontSize="9" fill="#3a2e1f">{t("Alzheimer's", 'Alzheimer')}</text>
      </g>

      {/* MDD near raphe */}
      <g
        className="bio-pw-inspectable bio-pw-disease-marker"
        onClick={inspect('mdd')}
        style={{ cursor: 'pointer' }}
        transform="translate(940, 540)"
      >
        <circle cx="0" cy="0" r="11" fill="#fff5e6" stroke="#7a3a1a" strokeWidth="1.1" />
        <text x="0" y="3" textAnchor="middle" fontSize="10" fill="#7a3a1a" fontWeight="700">MDD</text>
        <text x="14" y="3" fontSize="9" fill="#3a2e1f">{t('Depression', 'Depression')}</text>
      </g>

      {/* Schizophrenia near VTA/PFC */}
      <g
        className="bio-pw-inspectable bio-pw-disease-marker"
        onClick={inspect('schizophrenia')}
        style={{ cursor: 'pointer' }}
        transform="translate(790, 600)"
      >
        <circle cx="0" cy="0" r="11" fill="#fff5e6" stroke="#7a3a1a" strokeWidth="1.1" />
        <text x="0" y="3" textAnchor="middle" fontSize="9" fill="#7a3a1a" fontWeight="700">SCZ</text>
        <text x="-66" y="3" fontSize="9" fill="#3a2e1f">{t('Schizophrenia', 'Schizophrenie')}</text>
      </g>

      {/* Addiction near NAc */}
      <g
        className="bio-pw-inspectable bio-pw-disease-marker"
        onClick={inspect('addiction')}
        style={{ cursor: 'pointer' }}
        transform="translate(495, 530)"
      >
        <circle cx="0" cy="0" r="11" fill="#fff5e6" stroke="#7a3a1a" strokeWidth="1.1" />
        <text x="0" y="3" textAnchor="middle" fontSize="9" fill="#7a3a1a" fontWeight="700">ADD</text>
        <text x="-78" y="3" fontSize="9" fill="#3a2e1f">{t('Addiction', 'Sucht')}</text>
      </g>

      {/* Epilepsy near hippocampus */}
      <g
        className="bio-pw-inspectable bio-pw-disease-marker"
        onClick={inspect('epilepsy-temporal')}
        style={{ cursor: 'pointer' }}
        transform="translate(820, 660)"
      >
        <circle cx="0" cy="0" r="11" fill="#fff5e6" stroke="#7a3a1a" strokeWidth="1.1" />
        <text x="0" y="3" textAnchor="middle" fontSize="9" fill="#7a3a1a" fontWeight="700">EP</text>
        <text x="14" y="3" fontSize="9" fill="#3a2e1f">{t('Epilepsy (TLE)', 'Epilepsie (TLE)')}</text>
      </g>

      {/* ============================================================
          LAYER 8 — Scale + orientation
          ============================================================ */}
      <g pointerEvents="none" transform="translate(60, 800)">
        <line x1="0" y1="0" x2="200" y2="0" stroke="#3a2e1f" strokeWidth="1.4" />
        <line x1="0" y1="-6" x2="0" y2="6" stroke="#3a2e1f" strokeWidth="1.4" />
        <line x1="200" y1="-6" x2="200" y2="6" stroke="#3a2e1f" strokeWidth="1.4" />
        <text x="100" y="-10" textAnchor="middle" fontSize="11" fill="#3a2e1f" fontFamily="Georgia, serif">~ 15 cm A→P</text>

        {/* Compass */}
        <g transform="translate(260, -10)">
          <line x1="0" y1="0" x2="40" y2="0" stroke="#3a2e1f" strokeWidth="1.2" markerEnd="url(#arrow-da)" opacity="0.4" />
          <text x="46" y="4" fontSize="10" fill="#3a2e1f" fontStyle="italic">{t('anterior', 'anterior')}</text>
          <line x1="0" y1="0" x2="0" y2="-30" stroke="#3a2e1f" strokeWidth="1" />
          <text x="-30" y="-32" fontSize="9" fill="#3a2e1f" fontStyle="italic">{t('dorsal', 'dorsal')}</text>
          <line x1="0" y1="0" x2="0" y2="20" stroke="#3a2e1f" strokeWidth="1" />
          <text x="-30" y="22" fontSize="9" fill="#3a2e1f" fontStyle="italic">{t('ventral', 'ventral')}</text>
        </g>
      </g>

      {/* ============================================================
          LAYER 9 — Quick-jump teaser strip (bottom)
          ============================================================ */}
      <g pointerEvents="none" transform="translate(60, 855)">
        <text x="0" y="0" fontSize="11" fill="#5a4a30" fontStyle="italic" fontFamily="Georgia, serif">
          {t('Zoom in:', 'Hineinzoomen:')}
        </text>
        {/* → Synapse icon */}
        <g transform="translate(80, -8)">
          <circle cx="6" cy="6" r="6" fill="none" stroke="#3a2e1f" strokeWidth="0.9" />
          <circle cx="22" cy="6" r="6" fill="none" stroke="#3a2e1f" strokeWidth="0.9" />
          <line x1="12" y1="6" x2="16" y2="6" stroke="#3a2e1f" strokeWidth="0.9" />
          <text x="34" y="10" fontSize="10" fill="#3a2e1f">{t('→ Synapse', '→ Synapse')}</text>
        </g>
        {/* → Action potential icon */}
        <g transform="translate(200, -8)">
          <path d="M 0 12 L 4 12 L 6 4 L 10 18 L 14 12 L 24 12" fill="none" stroke="#3a2e1f" strokeWidth="1.1" />
          <text x="32" y="10" fontSize="10" fill="#3a2e1f">{t('→ Action potential', '→ Aktionspotential')}</text>
        </g>
        {/* → NT detail */}
        <g transform="translate(370, -8)">
          <circle cx="6" cy="6" r="3" fill="var(--nt-da)" />
          <circle cx="14" cy="3" r="2" fill="var(--nt-5ht)" />
          <circle cx="14" cy="9" r="2" fill="var(--nt-ne)" />
          <text x="22" y="10" fontSize="10" fill="#3a2e1f">{t('→ NT detail', '→ NT-Detail')}</text>
        </g>
        {/* → Disease overlay */}
        <g transform="translate(490, -8)">
          <circle cx="6" cy="6" r="6" fill="#fff5e6" stroke="#7a3a1a" strokeWidth="0.9" />
          <text x="6" y="9" textAnchor="middle" fontSize="8" fill="#7a3a1a" fontWeight="700">!</text>
          <text x="16" y="10" fontSize="10" fill="#3a2e1f">{t('→ Disease overlay', '→ Krankheits-Overlay')}</text>
        </g>
      </g>

      {/* ============================================================
          Bottom-edge frame line
          ============================================================ */}
      <line x1="60" y1="888" x2="1340" y2="888" stroke="#8a6a3a" strokeWidth="0.5" strokeDasharray="2 3" pointerEvents="none" />

      {/* ============================================================
          HOTSPOT LAYER (registry-driven; rendered last so it's on top)
          ============================================================ */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(BrainOverviewLayout);
