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
 * Stage 2 — schoolbook-style detailed view of the inner mitochondrial
 * membrane. Every visible element is clickable for inspection.
 */
function CristaeMembraneLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  const headTop = 200;
  const headBot = 280;
  const memTop = headTop - 5;
  const memBot = headBot + 5;

  const headXs: number[] = [];
  for (let x = 18; x < 1200; x += 18) headXs.push(x);

  const complexGaps: Array<[number, number]> = [
    [130, 220],
    [290, 360],
    [430, 560],
    [620, 740],
    [820, 900],
    [940, 990],
    [1010, 1060],
  ];
  function inGap(x: number): boolean {
    return complexGaps.some(([a, b]) => x >= a && x <= b);
  }

  const psiPlusXs = [60, 110, 250, 320, 400, 580, 770, 1100];
  const psiMinusXs = [60, 110, 250, 380, 580, 770, 1100, 1170];

  return (
    <svg
      className="bio-pw-svg"
      viewBox="0 0 1200 720"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Compartment backgrounds */}
      <rect x="0" y="0" width="1200" height={memTop} className="bio-pw-cm-ims" />
      <rect x="0" y={memBot} width="1200" height={720 - memBot} className="bio-pw-cm-matrix" />

      {/* Compartment labels (clickable) */}
      <g className="bio-pw-inspectable" onClick={inspect('ims')}>
        <text x="20" y="32" className="bio-pw-cm-label">
          {t('Intermembrane space (high H⁺, +)', 'Intermembranraum (hoch H⁺, +)')}
        </text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('matrix')}>
        <text x="20" y={memBot + 30} className="bio-pw-cm-label">
          {t('Matrix (low H⁺, −, ΔpH ≈ 1)', 'Matrix (niedrig H⁺, −, ΔpH ≈ 1)')}
        </text>
      </g>
      <text x="1180" y="32" textAnchor="end" className="bio-pw-cm-label-sub">
        ΔΨ ≈ −170 mV
      </text>
      <text x="1180" y="50" textAnchor="end" className="bio-pw-cm-label-sub">
        ΔpH ≈ 1 · Δp ≈ −220 mV
      </text>
      <text x="1180" y="68" textAnchor="end" className="bio-pw-cm-label-sub">
        [H⁺]ᴵᴹˢ / [H⁺]ᴹᵃᵗ ≈ 10
      </text>

      {/* Outer membrane (clickable) */}
      <g className="bio-pw-inspectable" onClick={inspect('outer-membrane')}>
        <line x1="0" y1="80" x2="1200" y2="80" className="bio-pw-cm-outer" />
        <text x="1180" y="74" textAnchor="end" className="bio-pw-cm-outer-label">
          {t('outer membrane', 'aeussere Membran')}
        </text>
      </g>

      {/* VDAC porins (each clickable) */}
      <g className="bio-pw-cm-vdac">
        {[140, 280, 420, 560, 720, 880, 1040].map((cx, i) => (
          <g
            key={i}
            className="bio-pw-inspectable"
            transform={`translate(${cx} 80)`}
            onClick={inspect('vdac')}
          >
            <rect x="-7" y="-9" width="14" height="18" rx="2" />
            <line x1="-7" y1="-3" x2="7" y2="-3" />
            <line x1="-7" y1="3" x2="7" y2="3" />
          </g>
        ))}
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('vdac')}>
        <text x="155" y="62" className="bio-pw-cm-vdac-label">VDAC</text>
      </g>

      {/* H+ in IMS */}
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-ims">
        {[
          [60, 120], [110, 145], [180, 110], [250, 140], [320, 120],
          [410, 145], [480, 110], [550, 130], [620, 120], [700, 145],
          [770, 115], [850, 140], [930, 120], [1010, 130], [1090, 110],
          [150, 165], [380, 165], [580, 165], [800, 165], [1050, 165],
          [220, 100], [460, 100], [690, 100], [950, 100], [1130, 145],
        ].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>

      {/* H+ in matrix */}
      <g className="bio-pw-cm-h-cluster bio-pw-cm-h-matrix">
        {[[80, 510], [340, 540], [560, 525], [950, 540], [1080, 510]].map(([x, y], i) => (
          <text key={i} x={x} y={y}>H⁺</text>
        ))}
      </g>

      {/* ΔΨ marks */}
      <g className="bio-pw-cm-psi-plus">
        {psiPlusXs.map((x, i) => (
          <text key={i} x={x} y={memTop - 7} textAnchor="middle">+</text>
        ))}
      </g>
      <g className="bio-pw-cm-psi-minus">
        {psiMinusXs.map((x, i) => (
          <text key={i} x={x} y={memBot + 14} textAnchor="middle">−</text>
        ))}
      </g>

      {/* Phospholipid bilayer (clickable as a single big group) */}
      <g className="bio-pw-inspectable bio-pw-cm-bilayer" onClick={inspect('phospholipid-bilayer')}>
        {headXs.filter((x) => !inGap(x)).map((cx) => (
          <g key={`u${cx}`}>
            <circle cx={cx} cy={headTop} r="5" className="bio-pw-cm-head" />
            <path d={`M ${cx - 2} ${headTop + 4} q 1 8 -1 16 q -1 8 1 16`} className="bio-pw-cm-tail" />
            <path d={`M ${cx + 2} ${headTop + 4} q -1 8 1 16 q 1 8 -1 16`} className="bio-pw-cm-tail" />
          </g>
        ))}
        {headXs.filter((x) => !inGap(x)).map((cx) => (
          <g key={`l${cx}`}>
            <circle cx={cx} cy={headBot} r="5" className="bio-pw-cm-head" />
            <path d={`M ${cx - 2} ${headBot - 4} q 1 -8 -1 -16 q -1 -8 1 -16`} className="bio-pw-cm-tail" />
            <path d={`M ${cx + 2} ${headBot - 4} q -1 -8 1 -16 q 1 -8 -1 -16`} className="bio-pw-cm-tail" />
          </g>
        ))}
      </g>

      {/* Q pool (each Q clickable) */}
      <g className="bio-pw-cm-carrier bio-pw-cm-carrier-q">
        {[245, 320, 395, 470].map((cx, i) => (
          <g key={i} className="bio-pw-inspectable" onClick={inspect('ubiquinone')}>
            <circle cx={cx} cy={memBot - 3} r="11" />
            <text x={cx} y={memBot + 1} textAnchor="middle">Q</text>
          </g>
        ))}
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('ubiquinone')}>
        <text x="365" y={memBot + 25} textAnchor="middle" className="bio-pw-cm-pool-label">
          {t('Ubiquinone pool', 'Ubichinon-Pool')}
        </text>
      </g>

      {/* cyt c pool (each cyt c clickable) */}
      <g className="bio-pw-cm-carrier bio-pw-cm-carrier-cyt">
        {[
          [555, memTop - 28],
          [590, memTop - 14],
          [630, memTop - 25],
        ].map(([cx, cy], i) => (
          <g key={i} className="bio-pw-inspectable" onClick={inspect('cyt-c')}>
            <circle cx={cx} cy={cy} r="12" />
            <text x={cx} y={cy + 3} textAnchor="middle">cyt c</text>
          </g>
        ))}
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('cyt-c')}>
        <text x="592" y={memTop - 48} textAnchor="middle" className="bio-pw-cm-pool-label">
          cyt c pool
        </text>
      </g>

      {/* ===== Complex I (clickable body) ===== */}
      <g className="bio-pw-inspectable bio-pw-complex2 bio-pw-c1g" onClick={inspect('complex-i')}>
        <rect x="130" y={memTop - 10} width="90" height={memBot - memTop + 20} rx="6"
              className="bio-pw-complex-body bio-pw-c1" />
        <line x1="153" y1={memTop - 5} x2="153" y2={memBot + 5} className="bio-pw-subunit-line" />
        <line x1="175" y1={memTop - 5} x2="175" y2={memBot + 5} className="bio-pw-subunit-line" />
        <line x1="197" y1={memTop - 5} x2="197" y2={memBot + 5} className="bio-pw-subunit-line" />
        <rect x="155" y={memBot + 18} width="50" height="100" rx="6"
              className="bio-pw-complex-body bio-pw-c1" />
        <line x1="155" y1={memBot + 55} x2="205" y2={memBot + 55} className="bio-pw-subunit-line" />
        <line x1="155" y1={memBot + 85} x2="205" y2={memBot + 85} className="bio-pw-subunit-line" />
        <text x="175" y={memTop - 18} textAnchor="middle" className="bio-pw-complex-roman">I</text>
        <text x="175" y={memBot + 145} textAnchor="middle" className="bio-pw-complex-name">
          NADH-DH
        </text>
        <text x="175" y={memBot + 158} textAnchor="middle" className="bio-pw-complex-cof">
          FMN · Fe-S · Q
        </text>
      </g>

      {/* Complex I cofactors (siblings, rendered on top, clickable individually) */}
      <g className="bio-pw-inspectable" onClick={inspect('fmn')}>
        <circle cx="180" cy={memBot + 33} r="4" className="bio-pw-cof-fmn" />
        <text x="194" y={memBot + 36} className="bio-pw-cof-label">FMN</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('fes-cluster')}>
        <rect x="172" y={memBot + 62} width="6" height="6" className="bio-pw-cof-fes" />
        <rect x="172" y={memBot + 78} width="6" height="6" className="bio-pw-cof-fes" />
        <rect x="172" y={memBot + 94} width="6" height="6" className="bio-pw-cof-fes" />
        <rect x="186" y={memBot + 70} width="6" height="6" className="bio-pw-cof-fes" />
        <rect x="186" y={memBot + 86} width="6" height="6" className="bio-pw-cof-fes" />
        <text x="200" y={memBot + 76} className="bio-pw-cof-label">Fe-S</text>
      </g>

      {/* Complex I substrate flow + Krebs source */}
      <g className="bio-pw-cm-substrate bio-pw-cm-substrate-i">
        <text x="180" y={memBot + 185} textAnchor="middle">NADH + H⁺</text>
        <text x="180" y={memBot + 203} textAnchor="middle">↓</text>
        <text x="180" y={memBot + 220} textAnchor="middle">NAD⁺</text>
        <g className="bio-pw-inspectable" onClick={inspect('krebs-cluster')}>
          <path d="M 80 670 C 130 660, 150 650, 170 615" className="bio-pw-cm-source-arrow" />
          <polygon points="167,617 174,608 178,615" className="bio-pw-cm-source-head" />
          <text x="40" y="678" className="bio-pw-cm-source-label">
            {t('from Krebs', 'aus Citratzyklus')}
          </text>
        </g>
      </g>

      {/* ===== Complex II ===== */}
      <g className="bio-pw-inspectable bio-pw-complex2 bio-pw-c2g" onClick={inspect('complex-ii')}>
        <rect x="290" y={memTop - 5} width="70" height={memBot - memTop + 10} rx="6"
              className="bio-pw-complex-body bio-pw-c2" />
        <line x1="313" y1={memTop} x2="313" y2={memBot} className="bio-pw-subunit-line" />
        <line x1="336" y1={memTop} x2="336" y2={memBot} className="bio-pw-subunit-line" />
        <text x="325" y={memTop - 13} textAnchor="middle" className="bio-pw-complex-roman">II</text>
        <text x="325" y={memBot + 22} textAnchor="middle" className="bio-pw-complex-name">SDH</text>
        <text x="325" y={memBot + 35} textAnchor="middle" className="bio-pw-complex-cof">
          FAD · Fe-S · heme b
        </text>
      </g>

      {/* Complex II cofactors */}
      <g className="bio-pw-inspectable" onClick={inspect('fad')}>
        <circle cx="305" cy={(memTop + memBot) / 2 - 10} r="3.5" className="bio-pw-cof-fmn" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('fes-cluster')}>
        <rect x="320" y={(memTop + memBot) / 2 - 12} width="5" height="5" className="bio-pw-cof-fes" />
        <rect x="320" y={(memTop + memBot) / 2 - 2} width="5" height="5" className="bio-pw-cof-fes" />
        <rect x="320" y={(memTop + memBot) / 2 + 8} width="5" height="5" className="bio-pw-cof-fes" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('heme-b')}>
        <circle cx="345" cy={(memTop + memBot) / 2 + 8} r="3.5" className="bio-pw-cof-heme" />
      </g>

      <g className="bio-pw-cm-substrate bio-pw-cm-substrate-ii">
        <text x="325" y={memBot + 58} textAnchor="middle">
          {t('Succinate', 'Succinat')}
        </text>
        <text x="325" y={memBot + 76} textAnchor="middle">↓</text>
        <text x="325" y={memBot + 93} textAnchor="middle">
          {t('Fumarate', 'Fumarat')}
        </text>
        <text x="325" y={memBot + 115} textAnchor="middle" className="bio-pw-cm-substrate-acc">
          FADH₂ → FAD
        </text>
      </g>

      {/* ===== Complex III ===== */}
      <g className="bio-pw-inspectable bio-pw-complex2 bio-pw-c3g" onClick={inspect('complex-iii')}>
        <rect x="430" y={memTop - 8} width="130" height={memBot - memTop + 16} rx="6"
              className="bio-pw-complex-body bio-pw-c3" />
        <line x1="495" y1={memTop - 5} x2="495" y2={memBot + 5} className="bio-pw-subunit-line bio-pw-subunit-strong" />
        <line x1="455" y1={memTop} x2="455" y2={memBot} className="bio-pw-subunit-line" />
        <line x1="475" y1={memTop} x2="475" y2={memBot} className="bio-pw-subunit-line" />
        <line x1="515" y1={memTop} x2="515" y2={memBot} className="bio-pw-subunit-line" />
        <line x1="535" y1={memTop} x2="535" y2={memBot} className="bio-pw-subunit-line" />
        <text x="495" y={memTop - 16} textAnchor="middle" className="bio-pw-complex-roman">III</text>
        <text x="495" y={memBot + 22} textAnchor="middle" className="bio-pw-complex-name">cyt b/c₁</text>
        <text x="495" y={memBot + 35} textAnchor="middle" className="bio-pw-complex-cof">
          2× heme b · heme c₁ · Rieske Fe-S
        </text>
      </g>

      {/* Complex III cofactors */}
      <g className="bio-pw-inspectable" onClick={inspect('heme-b')}>
        <circle cx="445" cy={(memTop + memBot) / 2 - 14} r="3.5" className="bio-pw-cof-heme" />
        <circle cx="445" cy={(memTop + memBot) / 2 + 8} r="3.5" className="bio-pw-cof-heme" />
        <circle cx="525" cy={(memTop + memBot) / 2 - 14} r="3.5" className="bio-pw-cof-heme" />
        <circle cx="525" cy={(memTop + memBot) / 2 + 8} r="3.5" className="bio-pw-cof-heme" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('rieske')}>
        <rect x="463" y={memTop + 6} width="5" height="5" className="bio-pw-cof-fes" />
        <rect x="543" y={memTop + 6} width="5" height="5" className="bio-pw-cof-fes" />
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('heme-c1')}>
        <circle cx="478" cy={memTop + 9} r="3.5" className="bio-pw-cof-hemec" />
        <circle cx="558" cy={memTop + 9} r="3.5" className="bio-pw-cof-hemec" />
      </g>

      {/* Q binding sites (clickable → ubiquinone) */}
      <g className="bio-pw-inspectable" onClick={inspect('ubiquinone')}>
        <text x="455" y={memBot + 5} textAnchor="middle" className="bio-pw-cm-bind-site">Qi</text>
        <text x="535" y={memTop - 1} textAnchor="middle" className="bio-pw-cm-bind-site">Qo</text>
      </g>

      {/* ===== Complex IV ===== */}
      <g className="bio-pw-inspectable bio-pw-complex2 bio-pw-c4g" onClick={inspect('complex-iv')}>
        <rect x="620" y={memTop - 8} width="120" height={memBot - memTop + 16} rx="6"
              className="bio-pw-complex-body bio-pw-c4" />
        <line x1="650" y1={memTop} x2="650" y2={memBot} className="bio-pw-subunit-line" />
        <line x1="680" y1={memTop} x2="680" y2={memBot} className="bio-pw-subunit-line" />
        <line x1="710" y1={memTop} x2="710" y2={memBot} className="bio-pw-subunit-line" />
        <text x="680" y={memTop - 16} textAnchor="middle" className="bio-pw-complex-roman">IV</text>
        <text x="680" y={memBot + 22} textAnchor="middle" className="bio-pw-complex-name">
          {t('cyt c-Oxidase', 'cyt c-Oxidase')}
        </text>
        <text x="680" y={memBot + 35} textAnchor="middle" className="bio-pw-complex-cof">
          heme a/a₃ · CuA/CuB
        </text>
      </g>

      {/* Complex IV cofactors */}
      <g className="bio-pw-inspectable" onClick={inspect('cu-centres')}>
        <circle cx="640" cy={(memTop + memBot) / 2 - 8} r="3.5" className="bio-pw-cof-cu" />
        <text x="635" y={(memTop + memBot) / 2 - 14} className="bio-pw-cof-label-tiny">CuA</text>
        <circle cx="708" cy={(memTop + memBot) / 2 + 6} r="3.5" className="bio-pw-cof-cu" />
        <text x="715" y={(memTop + memBot) / 2 + 9} className="bio-pw-cof-label-tiny">CuB</text>
      </g>
      <g className="bio-pw-inspectable" onClick={inspect('heme-a-a3')}>
        <circle cx="668" cy={(memTop + memBot) / 2 - 5} r="3.5" className="bio-pw-cof-heme" />
        <text x="664" y={(memTop + memBot) / 2 - 11} className="bio-pw-cof-label-tiny">a</text>
        <circle cx="697" cy={(memTop + memBot) / 2 + 6} r="3.5" className="bio-pw-cof-heme" />
        <text x="693" y={(memTop + memBot) / 2 + 19} className="bio-pw-cof-label-tiny">a₃</text>
      </g>

      <g className="bio-pw-cm-substrate bio-pw-cm-substrate-iv">
        <text x="680" y={memBot + 60} textAnchor="middle">½ O₂ + 2 H⁺</text>
        <text x="680" y={memBot + 78} textAnchor="middle">↓</text>
        <text x="680" y={memBot + 95} textAnchor="middle">H₂O</text>
      </g>

      {/* ===== ATP Synthase (clickable) ===== */}
      <g className="bio-pw-inspectable bio-pw-complex2 bio-pw-cATPg" onClick={inspect('complex-v')}>
        <g transform="translate(845, 0)">
          <rect x="-15" y={memTop - 5} width="20" height={memBot - memTop + 10} rx="3"
                className="bio-pw-complex-body bio-pw-cATP" />
          {[10, 25, 40, 55].map((cx, i) => (
            <circle key={i} cx={cx} cy={(memTop + memBot) / 2} r="9" className="bio-pw-atp-cring" />
          ))}
        </g>
        <line x1="828" y1={memTop - 5} x2="828" y2={memBot + 90} className="bio-pw-atp-stator" />
        <line x1="877" y1={memBot + 5} x2="877" y2={memBot + 75} className="bio-pw-atp-gamma" />
        <g className="bio-pw-atp-f1">
          <ellipse cx="877" cy={memBot + 105} rx="55" ry="38"
                   className="bio-pw-complex-body bio-pw-cATP" />
          <text x="877" y={memBot + 95} textAnchor="middle" className="bio-pw-atp-sub">α</text>
          <text x="850" y={memBot + 110} textAnchor="middle" className="bio-pw-atp-sub">β</text>
          <text x="904" y={memBot + 110} textAnchor="middle" className="bio-pw-atp-sub">β</text>
          <text x="877" y={memBot + 125} textAnchor="middle" className="bio-pw-atp-sub">α</text>
        </g>
        <text x="870" y={memTop - 16} textAnchor="middle" className="bio-pw-complex-roman">V</text>
        <text x="877" y={memBot + 165} textAnchor="middle" className="bio-pw-complex-name">
          ATP-Synthase
        </text>
        <text x="877" y={memBot + 178} textAnchor="middle" className="bio-pw-complex-cof">
          F₀ · F₁ · γ-Rotor
        </text>
      </g>

      {/* ===== ANT (clickable) ===== */}
      <g className="bio-pw-inspectable bio-pw-complex2 bio-pw-ANTg" onClick={inspect('ant')}>
        <rect x="940" y={memTop - 5} width="50" height={memBot - memTop + 10} rx="6"
              className="bio-pw-complex-body bio-pw-cANT" />
        <line x1="965" y1={memTop} x2="965" y2={memBot} className="bio-pw-subunit-line" />
        <text x="965" y={memTop - 13} textAnchor="middle" className="bio-pw-complex-cof">ANT</text>
        <text x="965" y={memBot + 22} textAnchor="middle" className="bio-pw-complex-name">
          {t('ADP/ATP exchanger', 'ADP/ATP-Translokase')}
        </text>
        <line x1="955" y1={memBot + 35} x2="955" y2={memBot + 60} className="bio-pw-cm-arrow-line" />
        <polygon points="950,55 960,55 955,65" className="bio-pw-cm-arrow-head" />
        <line x1="975" y1={memBot + 60} x2="975" y2={memBot + 35} className="bio-pw-cm-arrow-line" />
        <polygon points="970,40 980,40 975,30" className="bio-pw-cm-arrow-head" />
        <text x="945" y={memBot + 75} textAnchor="end" className="bio-pw-cm-substrate-text">ADP</text>
        <text x="985" y={memBot + 75} textAnchor="start" className="bio-pw-cm-substrate-acc">ATP</text>
      </g>

      {/* ===== PiC (clickable) ===== */}
      <g className="bio-pw-inspectable bio-pw-complex2 bio-pw-PiCg" onClick={inspect('pic')}>
        <rect x="1010" y={memTop - 5} width="50" height={memBot - memTop + 10} rx="6"
              className="bio-pw-complex-body bio-pw-cPiC" />
        <line x1="1035" y1={memTop} x2="1035" y2={memBot} className="bio-pw-subunit-line" />
        <text x="1035" y={memTop - 13} textAnchor="middle" className="bio-pw-complex-cof">PiC</text>
        <text x="1035" y={memBot + 22} textAnchor="middle" className="bio-pw-complex-name">
          {t('Phosphate carrier', 'Phosphat-Carrier')}
        </text>
        <line x1="1035" y1={memTop - 28} x2="1035" y2={memTop - 6} className="bio-pw-cm-arrow-line" />
        <polygon points={`1030,${memTop - 10} 1040,${memTop - 10} 1035,${memTop - 1}`}
                 className="bio-pw-cm-arrow-head" />
        <text x="1035" y={memTop - 35} textAnchor="middle" className="bio-pw-cm-substrate-text">Pᵢ + H⁺</text>
      </g>

      {/* Other ATP synthase substrate annotations */}
      <g className="bio-pw-cm-substrate">
        <line x1="930" y1={memBot + 105} x2="940" y2={memBot + 105} className="bio-pw-cm-arrow-line" />
        <polygon points="940,100 940,110 930,105" className="bio-pw-cm-arrow-head" />
        <text x="965" y={memBot + 175} textAnchor="middle" className="bio-pw-cm-cytosol-note">
          {t('to cytosol', 'in das Zytosol')}
        </text>
        <line x1="965" y1={memBot + 60} x2="965" y2={memBot + 165}
              className="bio-pw-cm-arrow-line bio-pw-cm-arrow-dotted" />
      </g>

      {/* Electron flow */}
      <g className="bio-pw-cm-eflow">
        <path d="M 180 540 C 180 460, 180 380, 180 320" className="bio-pw-cm-arrow-line" />
        <polygon points="175,322 180,310 185,322" className="bio-pw-cm-arrow-head" />
        <path d={`M 220 ${memBot - 4} C 235 ${memBot - 2}, 240 ${memBot - 2}, 245 ${memBot - 7}`}
              className="bio-pw-cm-arrow-line" />
        <path d={`M 360 ${memBot - 4} C 380 ${memBot - 2}, 385 ${memBot - 2}, 390 ${memBot - 7}`}
              className="bio-pw-cm-arrow-line" />
        <path d={`M 410 ${memBot - 4} C 420 ${memBot - 2}, 425 ${memBot - 2}, 430 ${memBot - 8}`}
              className="bio-pw-cm-arrow-line" />
        <path d={`M 555 ${memTop} C 575 ${memTop - 8}, 580 ${memTop - 10}, 590 ${memTop - 12}`}
              className="bio-pw-cm-arrow-line" />
        <path d={`M 600 ${memTop - 12} C 610 ${memTop - 10}, 615 ${memTop - 8}, 625 ${memTop}`}
              className="bio-pw-cm-arrow-line" />
        <text x="200" y="450" className="bio-pw-cm-eminus">2 e⁻</text>
        <text x="232" y={memBot + 12} className="bio-pw-cm-eminus">e⁻</text>
        <text x="375" y={memBot + 12} className="bio-pw-cm-eminus">e⁻</text>
        <text x="420" y={memBot + 12} className="bio-pw-cm-eminus">e⁻</text>
        <text x="572" y={memTop - 18} className="bio-pw-cm-eminus">e⁻</text>
        <text x="610" y={memTop - 18} className="bio-pw-cm-eminus">e⁻</text>
      </g>

      {/* Proton pumps */}
      <g className="bio-pw-cm-pump">
        {[
          { x: 175, label: '4 H⁺' },
          { x: 495, label: '4 H⁺' },
          { x: 680, label: '2 H⁺' },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x}, 0)`}>
            <line x1="0" y1={memBot + 5} x2="0" y2={memTop - 5} className="bio-pw-cm-arrow-line" />
            <polygon points="-5,160 5,160 0,150" className="bio-pw-cm-arrow-head" />
            <text x="0" y="180" textAnchor="middle">{p.label}</text>
          </g>
        ))}
      </g>

      {/* ATP synthase H+ flow */}
      <g className="bio-pw-cm-pump bio-pw-cm-pump-down">
        <g transform="translate(870, 0)">
          <line x1="0" y1={memTop - 5} x2="0" y2={memBot + 5} className="bio-pw-cm-arrow-line" />
          <polygon points="-5,290 5,290 0,300" className="bio-pw-cm-arrow-head" />
          <text x="0" y="180" textAnchor="middle">3 H⁺</text>
        </g>
      </g>

      {/* Rotation hint */}
      <g className="bio-pw-atp-rotate-hint" transform={`translate(877, ${memBot + 105})`}>
        <path d="M -65 0 a 65 50 0 0 1 130 0" />
        <polygon points="63,-3 73,2 63,7" />
        <text x="0" y="-50" textAnchor="middle">⟳</text>
      </g>

      {/* ===== F1-head dimerization hint (faint partner ATP-synthase shape) ===== */}
      <g pointerEvents="none" style={{ opacity: 0.22 }}>
        <g transform="translate(1035, 0)">
          <rect x="-15" y={memTop - 5} width="20" height={memBot - memTop + 10} rx="3"
                fill="#7a5b8a" stroke="#3a2e1f" strokeWidth="0.8" />
          {[10, 25, 40, 55].map((cx, i) => (
            <circle key={`d-cring-${i}`} cx={cx} cy={(memTop + memBot) / 2} r="9"
                    fill="#fbe6c2" stroke="#3a2e1f" strokeWidth="0.6" />
          ))}
          <ellipse cx="120" cy={memBot + 105} rx="40" ry="32"
                   fill="#7a5b8a" stroke="#3a2e1f" strokeWidth="0.8" />
          <text x="120" y={memBot + 110} textAnchor="middle"
                fill="#3a2e1f" fontFamily="Georgia, serif" fontSize="10"
                fontStyle="italic">α₃β₃</text>
          <path d="M 70 195 q 25 -8 50 0" fill="none" stroke="#3a2e1f" strokeWidth="0.6"
                strokeDasharray="2 2" />
          <text x="95" y="188" textAnchor="middle" fill="#3a2e1f"
                fontFamily="Georgia, serif" fontSize="7" fontStyle="italic">
            <tspan x="95" dy="0">ATP-synthase dimer</tspan>
            <tspan x="95" dy="1.2em">(cristae rim)</tspan>
          </text>
        </g>
      </g>

      {/* ===== Membrane curvature hint at the cristae rim ===== */}
      <g pointerEvents="none" stroke="#3a2e1f" strokeWidth="0.8" fill="none"
         strokeDasharray="3 2" style={{ opacity: 0.45 }}>
        <path d={`M 1080 ${memTop - 12} q 60 -55 110 -8`} />
        <path d={`M 1080 ${memBot + 12} q 60 55 110 8`} />
        <text x="1140" y={memTop - 24} fontFamily="Georgia, serif" fontSize="9"
              fill="#3a2e1f" fontStyle="italic" textAnchor="middle"
              stroke="none">cristae rim</text>
        <text x="1140" y={memBot + 36} fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f" fontStyle="italic" textAnchor="middle"
              stroke="none">(curvature ↗)</text>
      </g>

      {/* ===== ROS leak warning at Complex III Qo ===== */}
      <g pointerEvents="none" transform={`translate(548 ${memTop - 6})`}>
        {/* spark rays */}
        <g stroke="#b53f3f" strokeWidth="1.2" strokeLinecap="round">
          <line x1="0" y1="0" x2="-7" y2="-8" />
          <line x1="0" y1="0" x2="0" y2="-11" />
          <line x1="0" y1="0" x2="7" y2="-8" />
          <line x1="0" y1="0" x2="-9" y2="-2" />
          <line x1="0" y1="0" x2="9" y2="-2" />
          <line x1="0" y1="0" x2="-5" y2="4" />
          <line x1="0" y1="0" x2="5" y2="4" />
        </g>
        <circle r="2.5" fill="#b53f3f" stroke="#3a2e1f" strokeWidth="0.5" />
        <text x="14" y="-10" fontFamily="Georgia, serif" fontSize="9"
              fill="#b53f3f" fontStyle="italic">O₂•⁻</text>
        <text x="14" y="0" fontFamily="Georgia, serif" fontSize="7.5"
              fill="#6e3b1f" fontStyle="italic">ROS leak</text>
        <text x="14" y="8" fontFamily="Georgia, serif" fontSize="6.5"
              fill="#6e3b1f">(Qo bypass)</text>
        {/* secondary spark with anim */}
        <circle cx="-12" cy="-6" r="1.4" fill="#b53f3f">
          <animate attributeName="opacity" values="1;0;1" dur="1.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="11" cy="-12" r="1.2" fill="#b53f3f">
          <animate attributeName="opacity" values="0;1;0" dur="1.4s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* ===== Water bubbles emerging at Complex IV exit (animated drift) ===== */}
      <g pointerEvents="none">
        <path id="cm-anim-h2o-drift"
              className="bio-pw-anim-flow-path"
              d={`M 700 ${memBot + 45} C 706 ${memBot + 80}, 712 ${memBot + 110}, 720 ${memBot + 150}`} />
        <path id="cm-anim-h2o-drift2"
              className="bio-pw-anim-flow-path"
              d={`M 670 ${memBot + 50} C 666 ${memBot + 85}, 660 ${memBot + 115}, 656 ${memBot + 150}`} />
        {[0, 1.2, 2.4].map((delay, i) => (
          <g key={`h2o-a-${i}`}>
            <circle r="3" fill="#9ec5e8" stroke="#3a2e1f" strokeWidth="0.6" opacity="0.85">
              <animateMotion dur="3.6s" repeatCount="indefinite" begin={`${delay}s`}>
                <mpath href="#cm-anim-h2o-drift" />
              </animateMotion>
              <animate attributeName="opacity" values="0;0.9;0" dur="3.6s"
                       repeatCount="indefinite" begin={`${delay}s`} />
            </circle>
          </g>
        ))}
        {[0.6, 1.8, 3.0].map((delay, i) => (
          <g key={`h2o-b-${i}`}>
            <circle r="2.4" fill="#9ec5e8" stroke="#3a2e1f" strokeWidth="0.5" opacity="0.7">
              <animateMotion dur="3.6s" repeatCount="indefinite" begin={`${delay}s`}>
                <mpath href="#cm-anim-h2o-drift2" />
              </animateMotion>
              <animate attributeName="opacity" values="0;0.8;0" dur="3.6s"
                       repeatCount="indefinite" begin={`${delay}s`} />
            </circle>
          </g>
        ))}
        <text x="640" y={memBot + 165} fontFamily="Georgia, serif" fontSize="8"
              fill="#3a2e1f" fontStyle="italic">H₂O released</text>
      </g>

      {/* ===== NADH particle stream from matrix → Complex I ===== */}
      <g pointerEvents="none">
        <path id="cm-anim-nadh-stream"
              className="bio-pw-anim-flow-path"
              d={`M 60 660 C 100 640, 140 600, 180 ${memBot + 130}`} />
        {[0, 1.0, 2.0, 3.0].map((delay, i) => (
          <g key={`nadh-${i}`}>
            <circle r="3.4" fill="#f4d35e" stroke="#3a2e1f" strokeWidth="0.7">
              <animateMotion dur="4.0s" repeatCount="indefinite" begin={`${delay}s`}>
                <mpath href="#cm-anim-nadh-stream" />
              </animateMotion>
            </circle>
          </g>
        ))}
        <text x="40" y="650" fontFamily="Georgia, serif" fontSize="9" fill="#4a6b34"
              fontStyle="italic">NADH stream</text>
      </g>

      {/* ===== Acetyl-CoA / Pyruvate input arrows from above (matrix metabolism context) ===== */}
      <g pointerEvents="none" stroke="#3a2e1f" fill="none">
        <path d="M 90 555 C 92 600, 95 630, 100 650" strokeWidth="1.1" />
        <polygon points="97,648 103,648 100,656" fill="#3a2e1f" />
        <path d="M 30 555 C 32 600, 35 630, 40 650" strokeWidth="1.1" />
        <polygon points="37,648 43,648 40,656" fill="#3a2e1f" />
        <text x="20" y="548" fontFamily="Georgia, serif" fontSize="9" fill="#4a6b34"
              stroke="none" fontStyle="italic">Pyruvate</text>
        <text x="80" y="548" fontFamily="Georgia, serif" fontSize="9" fill="#4a6b34"
              stroke="none" fontStyle="italic">Acetyl-CoA</text>
        <text x="20" y="535" fontFamily="Georgia, serif" fontSize="7.5" fill="#6e3b1f"
              stroke="none">(from glycolysis · β-oxidation)</text>
      </g>

      {/* ===== Capacitor symbol next to ΔΨ for membrane voltage ===== */}
      <g pointerEvents="none" transform="translate(1050, 100)">
        <line x1="-12" y1="-10" x2="-12" y2="10" stroke="#3a2e1f" strokeWidth="1.6" />
        <line x1="-4" y1="-14" x2="-4" y2="14" stroke="#3a2e1f" strokeWidth="1.6" />
        <line x1="-22" y1="0" x2="-12" y2="0" stroke="#3a2e1f" strokeWidth="1" />
        <line x1="-4" y1="0" x2="6" y2="0" stroke="#3a2e1f" strokeWidth="1" />
        <text x="-30" y="3" textAnchor="end" fontFamily="Georgia, serif" fontSize="8"
              fill="#b53f3f">+</text>
        <text x="14" y="3" fontFamily="Georgia, serif" fontSize="8" fill="#4a6ea5">−</text>
        <text x="-8" y="-18" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fill="#3a2e1f" fontStyle="italic">C ≈ membrane</text>
        <text x="-8" y="24" textAnchor="middle" fontFamily="Georgia, serif"
              fontSize="7" fill="#6e3b1f">Q = C·ΔΨ</text>
      </g>

      {/* ===== Cycle counter badge ===== */}
      <g pointerEvents="none" transform="translate(435, 100)">
        <rect x="-72" y="-14" width="144" height="28" rx="14"
              fill="#fbe6c2" stroke="#6e3b1f" strokeWidth="1.2" />
        <circle cx="-58" cy="0" r="5" fill="#d27a3a" stroke="#3a2e1f" strokeWidth="0.7">
          <animate attributeName="r" values="4;6;4" dur="0.6s" repeatCount="indefinite" />
        </circle>
        <text x="-46" y="3" fontFamily="Georgia, serif" fontSize="10"
              fill="#3a2e1f" fontStyle="italic">≈ 100 turnovers · s⁻¹</text>
      </g>

      {/* ===== ATP/ADP exchange annotation with charge labels ===== */}
      <g pointerEvents="none">
        <text x="945" y={memBot + 92} textAnchor="end"
              fontFamily="Georgia, serif" fontSize="7.5"
              fill="#4a6ea5" fontStyle="italic">ADP³⁻</text>
        <text x="985" y={memBot + 92} textAnchor="start"
              fontFamily="Georgia, serif" fontSize="7.5"
              fill="#b53f3f" fontStyle="italic">ATP⁴⁻</text>
        <text x="965" y={memBot + 200} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="7"
              fill="#6e3b1f" fontStyle="italic">
          <tspan x="965" dy="0">net −1 charge out</tspan>
          <tspan x="965" dy="1.2em">ΔΨ-driven</tspan>
        </text>
      </g>

      {/* ===== Mg²⁺ ions at ATP synthase active site ===== */}
      <g pointerEvents="none">
        {[
          { cx: 858, cy: memBot + 100 },
          { cx: 895, cy: memBot + 100 },
          { cx: 877, cy: memBot + 90 },
        ].map((p, i) => (
          <g key={`mg-${i}`}>
            <circle cx={p.cx} cy={p.cy} r="3.2" fill="#88a23a"
                    stroke="#3a2e1f" strokeWidth="0.6" />
            <text x={p.cx} y={p.cy + 1.5} textAnchor="middle"
                  fontFamily="Georgia, serif" fontSize="4.5"
                  fill="#3a2e1f" fontWeight="bold">Mg</text>
          </g>
        ))}
        <text x="800" y={memBot + 50} fontFamily="Georgia, serif" fontSize="7"
              fill="#4a6b34" fontStyle="italic" textAnchor="end">Mg²⁺ (catalytic)</text>
      </g>

      {/* ===== Cyt c oxidation state labels (Fe³⁺ / Fe²⁺) ===== */}
      <g pointerEvents="none">
        <text x="555" y={memTop - 40} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6.5"
              fill="#b53f3f" fontStyle="italic">Fe³⁺</text>
        <text x="590" y={memTop - 1} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6.5"
              fill="#4a6ea5" fontStyle="italic">Fe²⁺</text>
        <text x="630" y={memTop - 37} textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6.5"
              fill="#b53f3f" fontStyle="italic">Fe³⁺</text>
        <text x="528" y={memTop - 56} fontFamily="Georgia, serif" fontSize="7"
              fill="#6e3b1f" fontStyle="italic">redox cycling: Fe²⁺ ⇌ Fe³⁺</text>
      </g>

      {/* ===== Q-cycle micro-diagram inset ===== */}
      <g pointerEvents="none" transform="translate(700, 510)">
        <rect x="-4" y="-4" width="160" height="100" rx="4"
              fill="#fbe6c2" stroke="#6e3b1f" strokeWidth="1" strokeDasharray="3 2" />
        <text x="76" y="8" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="9" fill="#3a2e1f"
              fontStyle="italic" fontWeight="bold">Q-cycle (Complex III)</text>
        {/* Qo on top, Qi below */}
        <text x="20" y="28" fontFamily="Georgia, serif" fontSize="8" fill="#88a23a">Qo</text>
        <text x="120" y="28" fontFamily="Georgia, serif" fontSize="8" fill="#b53f3f">cyt c</text>
        <text x="20" y="78" fontFamily="Georgia, serif" fontSize="8" fill="#88a23a">Qi</text>
        {/* QH₂ entering Qo */}
        <circle cx="32" cy="36" r="4" fill="#88a23a" stroke="#3a2e1f" strokeWidth="0.6" />
        <text x="32" y="38.5" textAnchor="middle" fontSize="5" fill="#fbf3e0">QH₂</text>
        {/* bifurcation arrows */}
        <path d="M 38 34 L 76 24 L 110 24" stroke="#4a6ea5" strokeWidth="1"
              fill="none" strokeDasharray="2 1.5" />
        <polygon points="108,21 114,24 108,27" fill="#4a6ea5" />
        <text x="58" y="20" fontFamily="Georgia, serif" fontSize="6" fill="#4a6ea5">e⁻ → Rieske</text>
        <path d="M 38 42 L 50 60 L 78 70" stroke="#b53f3f" strokeWidth="1"
              fill="none" strokeDasharray="2 1.5" />
        <polygon points="76,68 82,70 76,73" fill="#b53f3f" />
        <text x="44" y="56" fontFamily="Georgia, serif" fontSize="6" fill="#b53f3f">e⁻ → bL/bH</text>
        {/* Qi reduction */}
        <circle cx="86" cy="76" r="4" fill="#4a6b34" stroke="#3a2e1f" strokeWidth="0.6" />
        <text x="86" y="78.5" textAnchor="middle" fontSize="5" fill="#fbf3e0">Q→QH₂</text>
        {/* cycle 1 / 2 alternation note */}
        <text x="76" y="92" textAnchor="middle"
              fontFamily="Georgia, serif" fontSize="6" fill="#6e3b1f"
              fontStyle="italic">cycle 1: ½ QH₂ · cycle 2: full</text>
      </g>

      {/* ===== Inhibitor color-key legend ===== */}
      <g pointerEvents="none" transform="translate(20, 575)">
        <rect x="-6" y="-12" width="178" height="78" rx="4"
              fill="#fbe6c2" stroke="#6e3b1f" strokeWidth="1" />
        <text x="0" y="0" fontFamily="Georgia, serif" fontSize="9"
              fill="#3a2e1f" fontStyle="italic" fontWeight="bold">Inhibitor key</text>
        {[
          { c: '#b53f3f', l: 'Rotenon · I (NADH-DH)' },
          { c: '#4a6ea5', l: 'Malonat · II (succinate)' },
          { c: '#88a23a', l: 'Antimycin A · III (Qi)' },
          { c: '#d27a3a', l: 'Stigmatellin · III (Qo)' },
          { c: '#7a5b8a', l: 'CN⁻ / CO · IV (heme a₃)' },
          { c: '#6e3b1f', l: 'Oligomycin · V (F₀)' },
        ].map((p, i) => (
          <g key={`ikey-${i}`} transform={`translate(0 ${10 + i * 9})`}>
            <circle cx="4" cy="0" r="3" fill={p.c} stroke="#3a2e1f" strokeWidth="0.5" />
            <text x="14" y="2" fontFamily="Georgia, serif" fontSize="7"
                  fill="#3a2e1f">{p.l}</text>
          </g>
        ))}
      </g>

      {/* ===== Lipid asymmetry: extra phospholipid heads on top leaflet ===== */}
      <g pointerEvents="none">
        {[40, 75, 235, 270, 380, 410, 600, 770, 920, 1075, 1115].map((cx, i) => (
          <g key={`asym-${i}`}>
            <circle cx={cx} cy={headTop - 4} r="3" fill="#fbe6c2"
                    stroke="#6e3b1f" strokeWidth="0.6" />
            <line x1={cx - 1} y1={headTop - 1} x2={cx - 1} y2={headTop + 6}
                  stroke="#6e3b1f" strokeWidth="0.6" />
            <line x1={cx + 1} y1={headTop - 1} x2={cx + 1} y2={headTop + 6}
                  stroke="#6e3b1f" strokeWidth="0.6" />
          </g>
        ))}
        <text x="58" y={headTop - 18} fontFamily="Georgia, serif" fontSize="7"
              fill="#6e3b1f" fontStyle="italic">PC-rich leaflet</text>
        <text x="58" y={headBot + 30} fontFamily="Georgia, serif" fontSize="7"
              fill="#6e3b1f" fontStyle="italic">PE-rich leaflet</text>
      </g>

      {/* ===== Cardiolipin (CL) annotations near the complexes ===== */}
      <g pointerEvents="none">
        {[
          { cx: 145, cy: memBot + 8 },
          { cx: 215, cy: memBot + 8 },
          { cx: 365, cy: memBot + 8 },
          { cx: 440, cy: memBot + 8 },
          { cx: 555, cy: memBot + 8 },
          { cx: 625, cy: memBot + 8 },
          { cx: 745, cy: memBot + 8 },
          { cx: 830, cy: memBot + 8 },
          { cx: 905, cy: memBot + 8 },
        ].map((p, i) => (
          <g key={`cl-${i}`}>
            <circle cx={p.cx} cy={p.cy} r="2.6" fill="#7a5b8a"
                    stroke="#3a2e1f" strokeWidth="0.5" />
            <text x={p.cx} y={p.cy + 1.4} textAnchor="middle"
                  fontFamily="Georgia, serif" fontSize="3.6"
                  fill="#fbf3e0" fontWeight="bold">CL</text>
          </g>
        ))}
        <text x="745" y={memBot + 22} fontFamily="Georgia, serif" fontSize="6.5"
              fill="#7a5b8a" fontStyle="italic" textAnchor="middle">CL scaffolds supercomplex</text>
      </g>

      {/* ===== Specific protonation residues (Glu) at Complex I pump sites ===== */}
      <g pointerEvents="none">
        {[
          { x: 145, y: (memTop + memBot) / 2 - 5, l: 'Glu' },
          { x: 165, y: (memTop + memBot) / 2 + 8, l: 'Glu' },
          { x: 195, y: (memTop + memBot) / 2 - 5, l: 'Glu' },
          { x: 210, y: (memTop + memBot) / 2 + 8, l: 'Glu' },
        ].map((p, i) => (
          <g key={`glu-${i}`}>
            <circle cx={p.x} cy={p.y} r="2.2" fill="#b53f3f"
                    stroke="#3a2e1f" strokeWidth="0.5" />
            <text x={p.x} y={p.y - 5} textAnchor="middle"
                  fontFamily="Georgia, serif" fontSize="5"
                  fill="#3a2e1f" fontStyle="italic">{p.l}</text>
          </g>
        ))}
        <text x="100" y={(memTop + memBot) / 2 - 22}
              fontFamily="Georgia, serif" fontSize="6.5"
              fill="#b53f3f" fontStyle="italic">protonatable Glu residues</text>
      </g>

      {/* ===== Cycle 1 vs cycle 2 alternation marker (Q-cycle on chain) ===== */}
      <g pointerEvents="none" transform="translate(605, 100)">
        <rect x="-4" y="-10" width="120" height="22" rx="3"
              fill="#fbe6c2" stroke="#6e3b1f" strokeWidth="0.8" strokeDasharray="2 1.5" />
        <text x="2" y="3" fontFamily="Georgia, serif" fontSize="7"
              fill="#3a2e1f" fontStyle="italic">cycle 1 ⇌ cycle 2</text>
        <text x="2" y="11" fontFamily="Georgia, serif" fontSize="6"
              fill="#6e3b1f">Q-cycle alternation</text>
      </g>

      {/* Stoichiometry summary */}
      <g className="bio-pw-cm-summary" transform="translate(20, 685)">
        <text x="0" y="0">
          {t('Per NADH: 10 H⁺ pumped → ~2.5 ATP. Per FADH₂: 6 H⁺ → ~1.5 ATP.',
             'Pro NADH: 10 H⁺ gepumpt → ~2,5 ATP. Pro FADH₂: 6 H⁺ → ~1,5 ATP.')}
        </text>
      </g>

      {/* Cofactor legend */}
      <g className="bio-pw-cof-legend" transform="translate(900, 600)">
        <rect x="-8" y="-12" width="280" height="80" rx="4" className="bio-pw-cof-legend-frame" />
        <text x="0" y="0" className="bio-pw-cof-legend-title">
          {t('Cofactor legend', 'Cofaktor-Legende')}
        </text>
        <circle cx="6" cy="14" r="4" className="bio-pw-cof-fmn" />
        <text x="18" y="17" className="bio-pw-cof-legend-text">FMN / FAD</text>
        <rect x="2" y="26" width="8" height="8" className="bio-pw-cof-fes" />
        <text x="18" y="33" className="bio-pw-cof-legend-text">Fe-S cluster</text>
        <circle cx="6" cy="46" r="4" className="bio-pw-cof-heme" />
        <text x="18" y="49" className="bio-pw-cof-legend-text">heme b / a / a₃</text>
        <circle cx="146" cy="14" r="4" className="bio-pw-cof-hemec" />
        <text x="158" y="17" className="bio-pw-cof-legend-text">heme c₁</text>
        <circle cx="146" cy="32" r="4" className="bio-pw-cof-cu" />
        <text x="158" y="35" className="bio-pw-cof-legend-text">Cu (CuA / CuB)</text>
        <circle cx="146" cy="50" r="6" className="bio-pw-cof-legend-q" />
        <text x="158" y="53" className="bio-pw-cof-legend-text">Q / cyt c (mobile)</text>
      </g>

      {/* ===== Scale-up: Supercomplex (Respirasome) bracket ===== */}
      <g className="bio-pw-cm-supercomplex">
        <path d={`M 130 ${memTop - 32}
                  C 130 ${memTop - 56}, 740 ${memTop - 56}, 740 ${memTop - 32}`} />
        <path d={`M 130 ${memTop - 32} L 130 ${memTop - 22}`} />
        <path d={`M 740 ${memTop - 32} L 740 ${memTop - 22}`} />
        <text x="435" y={memTop - 60} textAnchor="middle">
          {t('Respirasome (Supercomplex I + III + IV)',
             'Respirasom (Supercomplex I + III + IV)')}
        </text>
      </g>

      {/* ===== Scale-up: substrate molecular glyphs ===== */}
      <g className="bio-pw-mol-glyph" pointerEvents="none">
        {/* NADH glyph at Complex I matrix arm */}
        <g transform={`translate(220 ${memBot + 195})`}>
          <circle className="mol-base" cx="0" cy="0" r="6" />
          <circle className="mol-base-2" cx="14" cy="0" r="5" />
          <line className="mol-bond" x1="6" y1="0" x2="9" y2="0" />
          <text x="0" y="2.5" textAnchor="middle" fontSize="6.5">N</text>
          <text x="14" y="2.5" textAnchor="middle" fontSize="6.5">A</text>
          <text x="-3" y="-12" fontSize="7">{t('NADH', 'NADH')}</text>
        </g>
        {/* Succinate glyph at Complex II */}
        <g transform={`translate(370 ${memBot + 60})`}>
          <rect className="mol-base" x="-5" y="-3" width="10" height="6" rx="1" />
          <text x="0" y="1.5" textAnchor="middle" fontSize="6">C₄</text>
        </g>
        {/* O₂ glyph at Complex IV */}
        <g transform={`translate(720 ${memBot + 65})`}>
          <circle className="mol-phos" cx="-4" cy="0" r="4" />
          <circle className="mol-phos" cx="4" cy="0" r="4" />
          <text x="0" y="1.5" textAnchor="middle" fontSize="6">O₂</text>
        </g>
        {/* H₂O glyph */}
        <g transform={`translate(720 ${memBot + 100})`}>
          <circle cx="0" cy="0" r="4" fill="#9ec5e8" stroke="#3a2e1f" strokeWidth="0.8" />
          <circle cx="-3" cy="-3" r="2" fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="0.6" />
          <circle cx="3" cy="-3" r="2" fill="#fbf3e0" stroke="#3a2e1f" strokeWidth="0.6" />
        </g>
        {/* ADP glyph at ATP synthase entry */}
        <g transform={`translate(770 ${memBot + 105})`}>
          <circle className="mol-base" cx="0" cy="0" r="5" />
          <circle className="mol-phos" cx="9" cy="0" r="3" />
          <circle className="mol-phos" cx="16" cy="0" r="3" />
          <text x="0" y="1.5" textAnchor="middle" fontSize="6">A</text>
          <text x="0" y="-12" fontSize="7">ADP</text>
        </g>
        {/* Pᵢ glyph */}
        <g transform={`translate(770 ${memBot + 135})`}>
          <circle className="mol-phos" cx="0" cy="0" r="4" />
          <text x="0" y="1.5" textAnchor="middle" fontSize="6">P</text>
          <text x="-12" y="-7" fontSize="7">Pᵢ</text>
        </g>
        {/* ATP glyph at ATP synthase exit */}
        <g transform={`translate(990 ${memBot + 105})`}>
          <circle className="mol-base" cx="0" cy="0" r="5" />
          <circle className="mol-phos" cx="9" cy="0" r="3" />
          <circle className="mol-phos" cx="16" cy="0" r="3" />
          <circle className="mol-phos" cx="23" cy="0" r="3" />
          <text x="0" y="1.5" textAnchor="middle" fontSize="6">A</text>
          <text x="-3" y="-12" fontSize="7">ATP</text>
        </g>
      </g>

      {/* ===== Phase 5: redox cascade (E°′ ladder) ===== */}
      <g className="bio-pw-cm-cascade" transform="translate(380 605)">
        <text x="0" y="0" className="bio-pw-cm-cascade-title">
          {t('Redox cascade · E°′ (V) — energy flows downhill →',
             'Redox-Kaskade · E°′ (V) — Energie laeuft bergab →')}
        </text>
        <line x1="20" y1="34" x2="460" y2="34" className="bio-pw-cm-cascade-line" />
        {[
          { x: 36,  e: '−0.32', label: 'NAD⁺/NADH' },
          { x: 168, e: '+0.04', label: 'Q/QH₂' },
          { x: 246, e: '+0.25', label: 'cyt c' },
          { x: 444, e: '+0.82', label: 'O₂/H₂O' },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x} 0)`}>
            <line x1="0" y1="28" x2="0" y2="40" className="bio-pw-cm-cascade-tick" />
            <text x="0" y="22" textAnchor="middle" className="bio-pw-cm-cascade-e">{p.e}</text>
            <text x="0" y="52" textAnchor="middle" className="bio-pw-cm-cascade-lab">{p.label}</text>
          </g>
        ))}
        {/* ΔG segments */}
        {[
          { x1: 36,  x2: 168, lbl: 'I:  −69 kJ/mol' },
          { x1: 168, x2: 246, lbl: 'III: −37' },
          { x1: 246, x2: 444, lbl: 'IV: −112' },
        ].map((seg, i) => (
          <g key={i}>
            <line x1={seg.x1} y1="68" x2={seg.x2} y2="68" className="bio-pw-cm-cascade-dG-line" />
            <text x={(seg.x1 + seg.x2) / 2} y="78" textAnchor="middle" className="bio-pw-cm-cascade-dG">
              {seg.lbl}
            </text>
          </g>
        ))}
      </g>

      {/* ===== Phase 4: inhibitor binding-site markers ===== */}
      <g className="bio-pw-inhib-marker" pointerEvents="none">
        {[
          { x: 200, y: memBot - 3, label: 'Rotenon', dy: 22 },
          { x: 325, y: (memTop + memBot) / 2, label: 'Malonat', dy: 22 },
          { x: 455, y: memBot + 5, label: 'Antimycin A', dy: 22 },
          { x: 535, y: memTop - 5, label: 'Stigmatellin', dy: -16 },
          { x: 680, y: (memTop + memBot) / 2, label: 'CN⁻ / CO', dy: 22 },
          { x: 870, y: (memTop + memBot) / 2, label: 'Oligomycin', dy: 22 },
        ].map((s) => (
          <g key={s.label} transform={`translate(${s.x} ${s.y})`}>
            <circle r="9" />
            <text className="inhib-glyph" textAnchor="middle" y="3">⊘</text>
            <text className="inhib-label" textAnchor="middle" y={s.dy}>{s.label}</text>
          </g>
        ))}
      </g>

      {/* ===== Phase 1: animated flow particles ===== */}
      <g pointerEvents="none">
        {/* Hidden guide paths used by <animateMotion> */}
        <path
          id="cm-anim-e-main"
          className="bio-pw-anim-flow-path"
          d={`M 180 ${memBot + 130}
              L 180 ${memBot + 5}
              L 180 ${memTop + 10}
              L 245 ${memBot - 3}
              L 320 ${memBot - 3}
              L 395 ${memBot - 3}
              L 470 ${memBot - 3}
              L 535 ${memTop - 1}
              L 590 ${memTop - 14}
              L 680 ${(memTop + memBot) / 2}
              L 680 ${memBot + 95}`}
        />
        {/* alternate path from Complex II → Q pool */}
        <path
          id="cm-anim-e-cii"
          className="bio-pw-anim-flow-path"
          d={`M 325 ${memBot + 95}
              L 325 ${memBot + 5}
              L 395 ${memBot - 3}`}
        />
        <path id="cm-anim-h-pump-i"   className="bio-pw-anim-flow-path"
              d={`M 175 ${memBot + 5}  L 175 ${memTop - 5}`} />
        <path id="cm-anim-h-pump-iii" className="bio-pw-anim-flow-path"
              d={`M 495 ${memBot + 5}  L 495 ${memTop - 5}`} />
        <path id="cm-anim-h-pump-iv"  className="bio-pw-anim-flow-path"
              d={`M 680 ${memBot + 5}  L 680 ${memTop - 5}`} />
        <path id="cm-anim-h-atp"      className="bio-pw-anim-flow-path"
              d={`M 870 ${memTop - 5} L 870 ${memBot + 5}`} />

        {/* Electron particles flowing through the chain */}
        {[0, 1.4, 2.8, 4.2].map((delay, i) => (
          <circle key={`emain${i}`} r="3.6" className="bio-pw-anim-e-particle">
            <animateMotion dur="5.6s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#cm-anim-e-main" />
            </animateMotion>
          </circle>
        ))}
        {/* Electron particle from Complex II joining Q pool */}
        {[0, 1.6].map((delay, i) => (
          <circle key={`ecii${i}`} r="3" className="bio-pw-anim-e-particle">
            <animateMotion dur="3.2s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#cm-anim-e-cii" />
            </animateMotion>
          </circle>
        ))}

        {/* H⁺ particles flowing UP at pumping complexes */}
        {(['cm-anim-h-pump-i', 'cm-anim-h-pump-iii', 'cm-anim-h-pump-iv'] as const).flatMap(
          (pid, ci) =>
            [0, 0.7, 1.4].map((delay, j) => (
              <text
                key={`${pid}-${j}`}
                className="bio-pw-anim-h-particle"
                textAnchor="middle"
              >
                H⁺
                <animateMotion
                  dur="2.1s"
                  repeatCount="indefinite"
                  begin={`${delay + ci * 0.25}s`}
                >
                  <mpath href={`#${pid}`} />
                </animateMotion>
              </text>
            )),
        )}

        {/* H⁺ flowing DOWN through F0 of ATP synthase */}
        {[0, 0.6, 1.2].map((delay, j) => (
          <text key={`atph${j}`} className="bio-pw-anim-h-particle" textAnchor="middle">
            H⁺
            <animateMotion dur="1.8s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#cm-anim-h-atp" />
            </animateMotion>
          </text>
        ))}
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(CristaeMembraneLayout);
