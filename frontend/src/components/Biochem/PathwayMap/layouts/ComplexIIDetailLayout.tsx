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
 * Stage 3 — Complex II (Succinate-DH) close-up. Compact 4-subunit enzyme with
 * a soluble matrix-side head (SDHA + SDHB) and a membrane anchor (SDHC + SDHD).
 *
 * Aggressive schoolbook-style annotation: subunit kDa labels, E°' redox ladder,
 * substrate structural glyphs (succinate / fumarate), FAD-His91 covalent link,
 * Cys434 Fe-S ligand, multi-inhibitor markers (malonate / carboxin / TTFA /
 * atovaquone hint), TCA cycle inset, ROS leak hint, mutation-disease callout.
 */
function ComplexIIDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  const memTop = 220;
  const memBot = 300;

  // Membrane block (SDHC + SDHD)
  const memBlockX = 380;
  const memBlockW = 220;

  // Matrix head: SDHA on top (FAD) and SDHB below (Fe-S)
  const sdhaX = 380;
  const sdhaW = 220;
  const sdhaTop = memBot + 20;
  const sdhaBot = sdhaTop + 110;

  const sdhbX = 380;
  const sdhbW = 220;
  const sdhbTop = sdhaBot;
  const sdhbBot = sdhbTop + 90;

  // Schoolbook palette (used inline for small accents only)
  const INK = '#3a2e1f';
  const TERRA = '#6e3b1f';
  const OLIVE = '#4a6b34';
  const C2 = '#4a6ea5';
  const FAD_Y = '#f4d35e';
  const FES = '#6b3a1a';
  const HEME = '#9b2226';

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
        <text x="20" y="50" className="bio-pw-cof-label-tiny" fill={INK} opacity="0.75">
          {t('(cytoplasmic-side, p)', '(zytoplasmatische Seite, p)')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('matrix')}>
        <text x="20" y={memBot + 28} className="bio-pw-cm-label">
          {t('Matrix', 'Matrix')}
        </text>
        <text x="20" y={memBot + 46} className="bio-pw-cof-label-tiny" fill={INK} opacity="0.75">
          {t('(n-side, TCA cycle here)', '(n-Seite, Citratzyklus hier)')}
        </text>
      </g>

      {/* === Bilayer in gaps (denser phospholipid carpet) === */}
      <g className="bio-pw-cm-bilayer">
        {Array.from({ length: 60 }).map((_, i) => {
          const x = 12 + i * 17;
          if (x > memBlockX - 8 && x < memBlockX + memBlockW + 8) return null;
          if (x > 988) return null;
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
        {/* Cardiolipin hint glyphs (4-tail signature) sprinkled in gaps */}
        {[80, 260, 720, 880].map((x) => (
          <g key={`cl-${x}`} opacity="0.55">
            <circle cx={x} cy={memTop - 1} r="6" fill="#c98a4b" stroke={INK} strokeWidth="0.6" />
            <path d={`M ${x - 4} ${memTop + 5} q 1 10 -2 22`} className="bio-pw-cm-tail" />
            <path d={`M ${x - 1} ${memTop + 5} q 1 10 -2 22`} className="bio-pw-cm-tail" />
            <path d={`M ${x + 1} ${memTop + 5} q -1 10 2 22`} className="bio-pw-cm-tail" />
            <path d={`M ${x + 4} ${memTop + 5} q -1 10 2 22`} className="bio-pw-cm-tail" />
            <text x={x} y={memTop - 8} textAnchor="middle" className="bio-pw-cof-label-tiny"
                  fill={INK} fontSize="7">CL</text>
          </g>
        ))}
      </g>

      {/* === Membrane block: SDHC + SDHD === */}
      <g className="bio-pw-inspectable" onClick={inspect('sdh-c')}>
        <rect x={memBlockX} y={memTop - 5} width={memBlockW / 2} height={memBot - memTop + 10}
              rx="6" className="bio-pw-complex-body bio-pw-c2" />
        <text x={memBlockX + memBlockW / 4} y={memTop - 12} textAnchor="middle" className="bio-pw-c2-detail-mod">
          SDHC
        </text>
        <text x={memBlockX + memBlockW / 4} y={(memTop + memBot) / 2 + 4} textAnchor="middle" className="bio-pw-c2-detail-mod">
          SDHC
        </text>
        <text x={memBlockX + memBlockW / 4} y={(memTop + memBot) / 2 + 16} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fill="#fbf3e0" opacity="0.95">
          cyb560 · ~15 kDa
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('sdh-d')}>
        <rect x={memBlockX + memBlockW / 2} y={memTop - 5} width={memBlockW / 2} height={memBot - memTop + 10}
              rx="6" className="bio-pw-complex-body bio-pw-c2" />
        <text x={memBlockX + (3 * memBlockW) / 4} y={memTop - 12} textAnchor="middle" className="bio-pw-c2-detail-mod">
          SDHD
        </text>
        <text x={memBlockX + (3 * memBlockW) / 4} y={(memTop + memBot) / 2 + 4} textAnchor="middle" className="bio-pw-c2-detail-mod">
          SDHD
        </text>
        <text x={memBlockX + (3 * memBlockW) / 4} y={(memTop + memBot) / 2 + 16} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fill="#fbf3e0" opacity="0.95">
          ~12 kDa
        </text>
      </g>
      <line x1={memBlockX + memBlockW / 2} y1={memTop} x2={memBlockX + memBlockW / 2} y2={memBot}
            className="bio-pw-subunit-line bio-pw-subunit-strong" />

      {/* Heme b in SDHC — with electron-sink dotted arrow from Fe-S */}
      <g className="bio-pw-inspectable" onClick={inspect('heme-b')}>
        <circle cx={memBlockX + memBlockW / 2 - 16} cy={(memTop + memBot) / 2 - 18} r="6"
                className="bio-pw-cof-heme" />
        <text x={memBlockX + memBlockW / 2 - 5} y={(memTop + memBot) / 2 - 24} className="bio-pw-cof-label-tiny">
          heme b₅₆₀
        </text>
        <text x={memBlockX + memBlockW / 2 - 5} y={(memTop + memBot) / 2 - 14} className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.7" fontSize="7">
          E°' −0.08 V
        </text>
      </g>

      {/* Electron-sink callout: dotted arrow from 3rd Fe-S to heme b */}
      <g pointerEvents="none">
        <path d={`M ${sdhbX + sdhbW / 2 + 60} ${sdhbTop + 65}
                  Q ${sdhbX + sdhbW / 2 + 30} ${sdhbTop + 20}
                    ${memBlockX + memBlockW / 2 - 14} ${(memTop + memBot) / 2 - 14}`}
              fill="none" stroke={HEME} strokeWidth="1.3" strokeDasharray="3 3" opacity="0.85" />
        <text x={memBlockX + memBlockW / 2 + 90} y={memTop + 32} className="bio-pw-cof-label-tiny"
              fill={HEME} fontStyle="italic">
          (electron sink)
        </text>
        <text x={memBlockX + memBlockW / 2 + 90} y={memTop + 44} className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.65" fontSize="7">
          {t('off-pathway, prevents ROS', 'Nebenpfad, ROS-Schutz')}
        </text>
      </g>

      {/* === SDHB (Fe-S relay) just below membrane === */}
      <g className="bio-pw-inspectable" onClick={inspect('sdh-b')}>
        <rect x={sdhbX} y={sdhbTop} width={sdhbW} height={sdhbBot - sdhbTop} rx="8"
              className="bio-pw-complex-body bio-pw-c2" />
        <text x={sdhbX + sdhbW / 2} y={sdhbTop + 22} textAnchor="middle" className="bio-pw-complex-name">
          SDHB
        </text>
        <text x={sdhbX + sdhbW / 2} y={sdhbTop + 38} textAnchor="middle" className="bio-pw-complex-cof">
          {t('Iron-sulfur protein · ~30 kDa', 'Eisen-Schwefel-Protein · ~30 kDa')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('fes-cluster')}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={sdhbX + sdhbW / 2 - 60 + i * 60} y={sdhbTop + 56} width="11" height="11"
                  className="bio-pw-cof-fes" />
            {/* tiny Fe atoms inside cluster */}
            <circle cx={sdhbX + sdhbW / 2 - 60 + i * 60 + 2.5} cy={sdhbTop + 58.5} r="0.9" fill={FAD_Y} />
            <circle cx={sdhbX + sdhbW / 2 - 60 + i * 60 + 8.5} cy={sdhbTop + 64.5} r="0.9" fill={FAD_Y} />
          </g>
        ))}
        <text x={sdhbX + sdhbW / 2} y={sdhbTop + 80} textAnchor="middle" className="bio-pw-cof-label-tiny">
          [2Fe-2S] · [4Fe-4S] · [3Fe-4S]
        </text>
        {/* E°' redox ladder beneath each cluster */}
        <text x={sdhbX + sdhbW / 2 - 55} y={sdhbTop + 92} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="7" fill={INK} opacity="0.75">
          +0.00 V
        </text>
        <text x={sdhbX + sdhbW / 2 + 5} y={sdhbTop + 92} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="7" fill={INK} opacity="0.75">
          −0.26 V
        </text>
        <text x={sdhbX + sdhbW / 2 + 65} y={sdhbTop + 92} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="7" fill={INK} opacity="0.75">
          +0.06 V
        </text>
        {/* Cys434 ligand callout — anchored outside SDHB rect to avoid header overlap */}
        <line x1={sdhbX + sdhbW / 2 + 60} y1={sdhbTop + 60} x2={sdhbX + sdhbW + 6} y2={sdhbTop + 76}
              stroke={INK} strokeWidth="0.6" opacity="0.7" />
        <text x={sdhbX + sdhbW + 8} y={sdhbTop + 76} className="bio-pw-cof-label-tiny"
              fill={INK} fontStyle="italic" fontSize="8">
          Cys434
        </text>
        <text x={sdhbX + sdhbW + 8} y={sdhbTop + 85} className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.6" fontSize="7">
          (Fe-S ligand)
        </text>
      </g>

      {/* === SDHA (FAD) further below === */}
      <g className="bio-pw-inspectable" onClick={inspect('sdh-a')}>
        <rect x={sdhaX} y={sdhbBot + 10} width={sdhaW} height={130} rx="10"
              className="bio-pw-complex-body bio-pw-c2" />
        <text x={sdhaX + sdhaW / 2} y={sdhbBot + 32} textAnchor="middle" className="bio-pw-complex-name">
          SDHA
        </text>
        <text x={sdhaX + sdhaW / 2} y={sdhbBot + 48} textAnchor="middle" className="bio-pw-complex-cof">
          {t('Flavoprotein · ~70 kDa', 'Flavoprotein · ~70 kDa')}
        </text>
        <text x={sdhaX + sdhaW / 2} y={sdhbBot + 60} textAnchor="middle" className="bio-pw-cof-label-tiny"
              fill="#fbf3e0" opacity="0.85">
          {t('succinate site', 'Succinat-Bindestelle')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('fad')}>
        <circle cx={sdhaX + sdhaW / 2} cy={sdhbBot + 90} r="13" className="bio-pw-cof-fmn" />
        <text x={sdhaX + sdhaW / 2} y={sdhbBot + 94} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="8" fill={INK}>FAD</text>
        <text x={sdhaX + sdhaW / 2 + 20} y={sdhbBot + 94} className="bio-pw-cof-label">FAD</text>
        <text x={sdhaX + sdhaW / 2 + 20} y={sdhbBot + 105} className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.7" fontSize="7">
          E°' −0.05 V (FADH₂)
        </text>
        {/* Covalent attachment to His91 — small bond line + label */}
        <line x1={sdhaX + sdhaW / 2 - 13} y1={sdhbBot + 90}
              x2={sdhaX + sdhaW / 2 - 36} y2={sdhbBot + 78}
              stroke={INK} strokeWidth="1.4" />
        <line x1={sdhaX + sdhaW / 2 - 36} y1={sdhbBot + 78}
              x2={sdhaX + sdhaW / 2 - 50} y2={sdhbBot + 84}
              stroke={INK} strokeWidth="1.4" />
        <rect x={sdhaX + sdhaW / 2 - 76} y={sdhbBot + 76} width="26" height="14" rx="3"
              fill="#fbf3e0" stroke={INK} strokeWidth="0.7" />
        <text x={sdhaX + sdhaW / 2 - 63} y={sdhbBot + 86} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fontSize="8" fill={TERRA} fontStyle="italic">
          His91
        </text>
        <text x={sdhaX + sdhaW / 2 - 63} y={sdhbBot + 98} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fill={INK} opacity="0.6" fontSize="6.5">
          {t('covalent (8α-N3-His)', 'kovalent (8α-N3-His)')}
        </text>
      </g>

      {/* === Q binding pocket between SDHB and the membrane block === */}
      <g className="bio-pw-inspectable" onClick={inspect('ubiquinone')}>
        <circle cx={memBlockX + memBlockW / 2} cy={memBot + 6} r="11" className="bio-pw-cm-carrier-q-fill" />
        <text x={memBlockX + memBlockW / 2} y={memBot + 10} textAnchor="middle" className="bio-pw-cm-carrier-q-text">
          Q
        </text>
        <text x={memBlockX + memBlockW / 2} y={memBot + 28} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fill={INK} opacity="0.7" fontSize="7">
          E°' Q/QH₂ +0.04 V
        </text>
      </g>

      {/* === Substrate flow on the right (succinate → fumarate) === */}
      <g className="bio-pw-cm-substrate">
        <text x={sdhaX + sdhaW + 30} y={sdhbBot + 30} textAnchor="start">
          {t('Succinate', 'Succinat')}
        </text>
        <line x1={sdhaX + sdhaW + 24} y1={sdhbBot + 26} x2={sdhaX + sdhaW - 4} y2={sdhbBot + 26}
              className="bio-pw-cm-arrow-line" />
        <polygon points={`${sdhaX + sdhaW - 4},${sdhbBot + 22} ${sdhaX + sdhaW - 14},${sdhbBot + 26} ${sdhaX + sdhaW - 4},${sdhbBot + 30}`}
                 className="bio-pw-cm-arrow-head" />
        <text x={sdhaX + sdhaW + 30} y={sdhbBot + 60} textAnchor="start" className="bio-pw-cm-substrate-acc">
          {t('Fumarate', 'Fumarat')}
        </text>
        <text x={sdhaX + sdhaW + 30} y={sdhbBot + 90} textAnchor="start">
          FAD → FADH₂ → 2 e⁻
        </text>
      </g>

      {/* === Succinate structural glyph (4C dicarboxylate, all single bonds) === */}
      <g className="bio-pw-mol-glyph" transform={`translate(${sdhaX + sdhaW + 30} ${sdhbBot + 38})`}>
        <text x="0" y="-22" className="bio-pw-cof-label-tiny" fill={OLIVE} fontStyle="italic" fontSize="7.5">
          {t('substrate', 'Substrat')}
        </text>
        {/* HOOC—CH2—CH2—COOH backbone */}
        <line x1="0" y1="-12" x2="14" y2="-6" stroke={INK} strokeWidth="1.2" />
        <line x1="14" y1="-6" x2="28" y2="-12" stroke={INK} strokeWidth="1.2" />
        <line x1="28" y1="-12" x2="42" y2="-6" stroke={INK} strokeWidth="1.2" />
        <line x1="42" y1="-6" x2="56" y2="-12" stroke={INK} strokeWidth="1.2" />
        {/* C=O double bonds at termini */}
        <line x1="0" y1="-12" x2="-8" y2="-18" stroke={INK} strokeWidth="1.2" />
        <line x1="-2" y1="-9" x2="-10" y2="-15" stroke={INK} strokeWidth="1.2" />
        <line x1="56" y1="-12" x2="64" y2="-18" stroke={INK} strokeWidth="1.2" />
        <line x1="58" y1="-9" x2="66" y2="-15" stroke={INK} strokeWidth="1.2" />
        {/* OH on each end */}
        <text x="-14" y="-20" className="bio-pw-cof-label-tiny" fontSize="7" fill={TERRA}>HO</text>
        <text x="68" y="-20" className="bio-pw-cof-label-tiny" fontSize="7" fill={TERRA}>OH</text>
        <text x="-12" y="-9" className="bio-pw-cof-label-tiny" fontSize="6" fill={INK} opacity="0.75">O</text>
        <text x="62" y="-9" className="bio-pw-cof-label-tiny" fontSize="6" fill={INK} opacity="0.75">O</text>
        <text x="28" y="6" textAnchor="middle" className="bio-pw-cof-label-tiny" fontSize="6.5"
              fill={INK} opacity="0.7">−OOC-CH₂-CH₂-COO−</text>
      </g>

      {/* === Fumarate structural glyph (with central C=C double bond) === */}
      <g className="bio-pw-mol-glyph" transform={`translate(${sdhaX + sdhaW + 30} ${sdhbBot + 78})`}>
        <text x="0" y="-12" className="bio-pw-cof-label-tiny" fill={TERRA} fontStyle="italic" fontSize="7.5">
          {t('product (trans)', 'Produkt (trans)')}
        </text>
        <line x1="0" y1="0" x2="14" y2="6" stroke={INK} strokeWidth="1.2" />
        <line x1="14" y1="6" x2="28" y2="0" stroke={INK} strokeWidth="1.2" />
        <line x1="16" y1="9" x2="26" y2="3" stroke={INK} strokeWidth="1.2" />
        <line x1="28" y1="0" x2="42" y2="6" stroke={INK} strokeWidth="1.2" />
        <line x1="42" y1="6" x2="56" y2="0" stroke={INK} strokeWidth="1.2" />
        <line x1="0" y1="0" x2="-8" y2="-6" stroke={INK} strokeWidth="1.2" />
        <line x1="-2" y1="3" x2="-10" y2="-3" stroke={INK} strokeWidth="1.2" />
        <line x1="56" y1="0" x2="64" y2="-6" stroke={INK} strokeWidth="1.2" />
        <line x1="58" y1="3" x2="66" y2="-3" stroke={INK} strokeWidth="1.2" />
        <text x="-14" y="-8" className="bio-pw-cof-label-tiny" fontSize="7" fill={TERRA}>HO</text>
        <text x="68" y="-8" className="bio-pw-cof-label-tiny" fontSize="7" fill={TERRA}>OH</text>
        <text x="21" y="20" className="bio-pw-cof-label-tiny" fontSize="6" fill={INK} opacity="0.7">C=C</text>
      </g>

      {/* === Electron path FAD → 3 Fe-S → heme b → Q === */}
      <g className="bio-pw-cm-eflow">
        <path
          d={`M ${sdhaX + sdhaW / 2} ${sdhbBot + 80}
              L ${sdhbX + sdhbW / 2} ${sdhbTop + 64}
              L ${memBlockX + memBlockW / 2 - 16} ${(memTop + memBot) / 2 - 14}
              L ${memBlockX + memBlockW / 2} ${memBot + 4}`}
          className="bio-pw-cm-arrow-line"
          fill="none"
        />
        <text x={sdhbX + sdhbW / 2 + 70} y={sdhbTop - 6} className="bio-pw-cm-eminus">e⁻</text>
        <text x={sdhbX + sdhbW / 2 - 90} y={sdhbTop - 6} className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.7" fontSize="7">
          {t('tunneling ≤14 Å hops', 'Tunneln ≤14 Å Spruenge')}
        </text>
      </g>

      {/* === ROS leak hint at Q-pocket === */}
      <g pointerEvents="none">
        <path d={`M ${memBlockX + memBlockW / 2 + 12} ${memBot + 6}
                  q 24 -10 50 -2 q 20 8 36 -4`}
              fill="none" stroke={TERRA} strokeWidth="1" strokeDasharray="2 2" opacity="0.7" />
        <text x={memBlockX + memBlockW / 2 + 100} y={memBot - 2} className="bio-pw-cof-label-tiny"
              fill={TERRA} fontStyle="italic" fontSize="8">
          O₂•⁻
        </text>
        <text x={memBlockX + memBlockW / 2 + 100} y={memBot + 9} className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.6" fontSize="6.5">
          {t('semi-Q leak → ROS', 'Semi-Q Leck → ROS')}
        </text>
      </g>

      {/* === "No proton pumping" notice === */}
      <g transform="translate(20 588)">
        <rect x="-12" y="-22" width="340" height="58" rx="6" className="bio-pw-c2-detail-note" />
        <text x="158" y="-4" textAnchor="middle" className="bio-pw-c2-detail-note-text">
          {t('No proton pumping at Complex II.',
             'Komplex II pumpt KEINE Protonen.')}
        </text>
        <text x="158" y="12" textAnchor="middle" className="bio-pw-c2-detail-note-sub">
          {t('Only respiratory chain complex without H⁺ pump.',
             'Einziger Atmungsketten-Komplex ohne H⁺-Pumpe.')}
        </text>
        <text x="158" y="28" textAnchor="middle" className="bio-pw-c2-detail-note-sub">
          {t('Bridge: Krebs cycle → respiratory chain.',
             'Bruecke: Citratzyklus → Atmungskette.')}
        </text>
      </g>

      {/* === ΔG energy badge === */}
      <g transform="translate(380 600)">
        <rect x="-6" y="-18" width="220" height="36" rx="6"
              fill="#fbf3e0" stroke={OLIVE} strokeWidth="1" strokeDasharray="2 2" opacity="0.95" />
        <text x="104" y="-3" textAnchor="middle" className="bio-pw-cof-label-tiny"
              fill={OLIVE} fontSize="9" fontStyle="italic">
          ΔG ≈ −5 kJ/mol per 2 e⁻
        </text>
        <text x="104" y="11" textAnchor="middle" className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.7" fontSize="7">
          {t('tiny step — too small to pump H⁺',
             'kleiner Schritt — zu wenig fuer H⁺-Pumpe')}
        </text>
      </g>

      {/* === Mutation/disease callout === */}
      <g transform="translate(610 600)">
        <rect x="-6" y="-18" width="350" height="36" rx="6"
              fill="#fbf3e0" stroke={HEME} strokeWidth="1.1" opacity="0.95" />
        <text x="169" y="-3" textAnchor="middle" className="bio-pw-cof-label-tiny"
              fill={HEME} fontSize="9" fontWeight="bold">
          SDHB / SDHC / SDHD mutations
        </text>
        <text x="169" y="11" textAnchor="middle" className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.75" fontSize="7.5" fontStyle="italic">
          → paraganglioma · pheochromocytoma · GIST (tumor suppressor)
        </text>
      </g>

      {/* === Stoichiometry === */}
      <g className="bio-pw-cm-summary" transform="translate(20 700)">
        <text x="0" y="0">
          {t('Per FADH₂ (2 e⁻): 0 H⁺ pumped → ~1.5 ATP downstream. Inhibitors: malonate, carboxin, TTFA.',
             'Pro FADH₂ (2 e⁻): 0 H⁺ gepumpt → ~1,5 ATP downstream. Inhibitoren: Malonat, Carboxin, TTFA.')}
        </text>
      </g>

      <text x="500" y="40" textAnchor="middle" className="bio-pw-stage-title-svg">
        {t('Complex II — Succinate-DH (close-up)', 'Komplex II — Succinat-DH (Detail)')}
      </text>

      <MiniMap active="ii" x={780} y={55} />

      <g className="bio-pw-scale-bar" transform="translate(820 690)">
        <line x1="0" y1="0" x2="80" y2="0" />
        <line x1="0" y1="-4" x2="0" y2="4" />
        <line x1="80" y1="-4" x2="80" y2="4" />
        <text x="40" y="-7" textAnchor="middle">5 nm</text>
      </g>

      {/* ===== Inhibitor stack at Q-pocket / succinate site ===== */}
      {/* Malonate — competitive at succinate site (label nudged below to clear "succinate site") */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        <g transform={`translate(${sdhaX + sdhaW / 2} ${sdhbBot + 90})`}>
          <circle r="17" />
          <text className="inhib-glyph" textAnchor="middle" y="4">⊘</text>
          <text className="inhib-label" textAnchor="middle" y="34">Malonat</text>
          <text className="inhib-label" textAnchor="middle" y="44">(competitive)</text>
        </g>
      </g>
      {/* Carboxin — at Q pocket */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        <g transform={`translate(${memBlockX + memBlockW / 2 - 36} ${memBot + 6})`}>
          <circle r="13" stroke={OLIVE} fill="#fbf3e0" strokeWidth="1.2" opacity="0.95" />
          <text className="inhib-glyph" textAnchor="middle" y="4" fill={OLIVE}>⊘</text>
          <text className="inhib-label" textAnchor="middle" y="-19" fill={OLIVE}>Carboxin</text>
          <text className="inhib-label" textAnchor="middle" y="26" fill={INK} opacity="0.7"
                fontSize="6.5">(Q-pocket · fungicide)</text>
        </g>
      </g>
      {/* TTFA — also at Q pocket, different color */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        <g transform={`translate(${memBlockX + memBlockW / 2 + 36} ${memBot + 6})`}>
          <circle r="13" stroke={TERRA} fill="#fbf3e0" strokeWidth="1.2" opacity="0.95" />
          <text className="inhib-glyph" textAnchor="middle" y="4" fill={TERRA}>⊘</text>
          <text className="inhib-label" textAnchor="middle" y="-19" fill={TERRA}>TTFA</text>
          <text className="inhib-label" textAnchor="middle" y="26" fill={INK} opacity="0.7"
                fontSize="6.5">(Q-pocket · research)</text>
        </g>
      </g>
      {/* Atovaquone hint — actually a Complex III inhibitor; show as cross-reference */}
      <g pointerEvents="none">
        <text x={memBlockX + memBlockW / 2} y={memBot + 70} textAnchor="middle"
              className="bio-pw-cof-label-tiny" fill={INK} opacity="0.55" fontSize="6.5"
              fontStyle="italic">
          {t('cf. atovaquone → Complex III Qo (anti-malarial)',
             'vgl. Atovaquon → Komplex III Qo (Antimalaria)')}
        </text>
      </g>

      {/* ===== TCA cycle inset (top-left corner) — clickable links to Complex II ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('complex-ii')} transform="translate(60 100)">
        <rect x="-30" y="-30" width="170" height="120" rx="6"
              fill="#fbf3e0" stroke={INK} strokeWidth="0.8" opacity="0.92" />
        <text x="55" y="-16" textAnchor="middle" className="bio-pw-cof-label-tiny"
              fill={INK} fontSize="9" fontWeight="bold">
          TCA cycle
        </text>
        <text x="55" y="-6" textAnchor="middle" className="bio-pw-cof-label-tiny"
              fill={INK} opacity="0.7" fontSize="6.5">
          Complex II = step 6 (membrane-bound)
        </text>
        {/* 8 nodes around a circle */}
        {(() => {
          const cx = 55, cy = 38, r = 32;
          const labels = ['Cit', 'iCit', 'αKG', 'SCoA', 'Suc', 'Fum', 'Mal', 'OAA'];
          return labels.map((lab, i) => {
            const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
            const x = cx + r * Math.cos(a);
            const y = cy + r * Math.sin(a);
            const isC2 = lab === 'Suc' || lab === 'Fum';
            return (
              <g key={lab}>
                <circle cx={x} cy={y} r={isC2 ? 6 : 4}
                        fill={isC2 ? C2 : '#fbf3e0'}
                        stroke={isC2 ? C2 : INK}
                        strokeWidth={isC2 ? 1.2 : 0.7} />
                <text x={x} y={y + (isC2 ? -9 : 9)} textAnchor="middle"
                      className="bio-pw-cof-label-tiny"
                      fontSize="6.5" fill={isC2 ? C2 : INK} opacity={isC2 ? 1 : 0.8}
                      fontWeight={isC2 ? 'bold' : 'normal'}>
                  {lab}
                </text>
              </g>
            );
          });
        })()}
        {/* circular arrow */}
        <circle cx="55" cy="38" r="22" fill="none" stroke={INK} strokeWidth="0.6"
                strokeDasharray="2 2" opacity="0.55" />
        <polygon points="76,38 70,34 70,42" fill={INK} opacity="0.6" />
        {/* Highlight the C2 segment (Suc → Fum) */}
        <path d="M 55 70 A 32 32 0 0 1 87 38" fill="none" stroke={C2} strokeWidth="2.2" opacity="0.9" />
        <text x="55" y="100" textAnchor="middle" className="bio-pw-cof-label-tiny"
              fontSize="6.5" fill={INK} opacity="0.65" fontStyle="italic">
          enters via acetyl-CoA · exits as malate
        </text>
      </g>

      {/* ===== E°' redox ladder (right strip) — placed below MiniMap to avoid overlap ===== */}
      <g transform="translate(880 130)" pointerEvents="none">
        <rect x="-58" y="-18" width="100" height="200" rx="5"
              fill="#fbf3e0" stroke={INK} strokeWidth="0.6" opacity="0.9" />
        <text x="-8" y="-4" textAnchor="middle" className="bio-pw-cof-label-tiny"
              fill={INK} fontSize="8" fontWeight="bold">
          E°' ladder
        </text>
        {[
          { y: 14,  lab: 'Suc/Fum',     v: '+0.03 V', col: OLIVE },
          { y: 36,  lab: 'FAD/FADH₂',   v: '−0.05 V', col: FAD_Y },
          { y: 58,  lab: '[2Fe-2S]',    v: '+0.00 V', col: FES },
          { y: 80,  lab: '[4Fe-4S]',    v: '−0.26 V', col: FES },
          { y: 102, lab: '[3Fe-4S]',    v: '+0.06 V', col: FES },
          { y: 124, lab: 'heme b₅₆₀',   v: '−0.08 V', col: HEME },
          { y: 146, lab: 'Q/QH₂',       v: '+0.04 V', col: TERRA },
          { y: 168, lab: 'O₂/H₂O',      v: '+0.82 V', col: INK },
        ].map((row) => (
          <g key={row.lab}>
            <circle cx="-46" cy={row.y} r="3" fill={row.col} stroke={INK} strokeWidth="0.5" />
            <text x="-40" y={row.y + 3} className="bio-pw-cof-label-tiny" fontSize="6.5" fill={INK}>
              {row.lab}
            </text>
            <text x="36" y={row.y + 3} textAnchor="end" className="bio-pw-cof-label-tiny"
                  fontSize="6.5" fill={INK} opacity="0.75">
              {row.v}
            </text>
          </g>
        ))}
      </g>

      {/* ===== Phase 1: animated electron flow ===== */}
      <g pointerEvents="none">
        <path id="cii-anim-e" className="bio-pw-anim-flow-path"
              d={`M ${sdhaX + sdhaW + 24} ${sdhbBot + 26}
                  L ${sdhaX + sdhaW / 2} ${sdhbBot + 90}
                  L ${sdhbX + sdhbW / 2} ${sdhbTop + 64}
                  L ${memBlockX + memBlockW / 2 - 16} ${(memTop + memBot) / 2 - 14}
                  L ${memBlockX + memBlockW / 2} ${memBot + 4}`} />
        {[0, 1.6, 3.2].map((delay, i) => (
          <circle key={`ciie${i}`} r="3.6" className="bio-pw-anim-e-particle">
            <animateMotion dur="4.8s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#cii-anim-e" />
            </animateMotion>
          </circle>
        ))}
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(ComplexIIDetailLayout);
