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
 * Stage — Dopamine synapse close-up. Schoolbook style with extreme detail.
 *
 * Pre-synaptic terminal (top), synaptic cleft (middle), post-synaptic spine
 * (bottom). Right panel: dopamine pathways (mesolimbic, mesocortical,
 * nigrostriatal, tuberoinfundibular), drug callouts, disease callouts.
 * Bottom: chemical structure & reward prediction error inset.
 *
 * Wired inspectables for receptors (D1-D5), transporters (DAT/VMAT2),
 * enzymes (TH/AADC/MAO-B/MAO-A/COMT), channels (Cav P/Q, Cav N), drugs,
 * diseases, brain regions.
 */
function DopamineDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // Geometry constants
  const boutonTop = 60;
  const boutonBot = 410;
  const cleftTop = 420;
  const cleftBot = 488;
  const spineTop = 490;
  const spineBot = 820;
  const presynLeft = 70;
  const presynRight = 1020;
  const spineLeft = 200;
  const spineRight = 900;
  const panelLeft = 1050;
  const panelRight = 1380;

  // Vesicles docked at active zone
  const dockedVesicles: Array<{ cx: number; cy: number; r: number; cls?: string }> = [
    { cx: 280, cy: 380, r: 14 },
    { cx: 320, cy: 388, r: 13 },
    { cx: 360, cy: 380, r: 14, cls: 'bio-pw-anim-vesicle-bob' },
    { cx: 400, cy: 386, r: 12 },
    { cx: 440, cy: 380, r: 14 },
    { cx: 488, cy: 388, r: 13, cls: 'bio-pw-anim-vesicle-bob' },
    { cx: 528, cy: 382, r: 14 },
    { cx: 568, cy: 386, r: 13 },
    { cx: 612, cy: 380, r: 14 },
    { cx: 654, cy: 388, r: 12, cls: 'bio-pw-anim-vesicle-bob' },
    { cx: 700, cy: 382, r: 14 },
    { cx: 750, cy: 388, r: 13 },
  ];

  // Reserve pool vesicles (deeper in bouton)
  const reserveVesicles: Array<{ cx: number; cy: number; r: number }> = [
    { cx: 250, cy: 280, r: 12 },
    { cx: 290, cy: 250, r: 11 },
    { cx: 340, cy: 270, r: 12 },
    { cx: 390, cy: 240, r: 11 },
    { cx: 440, cy: 270, r: 12 },
    { cx: 490, cy: 250, r: 11 },
    { cx: 540, cy: 270, r: 12 },
    { cx: 590, cy: 240, r: 11 },
    { cx: 640, cy: 270, r: 12 },
    { cx: 690, cy: 250, r: 11 },
    { cx: 730, cy: 280, r: 12 },
    { cx: 410, cy: 200, r: 10 },
    { cx: 470, cy: 195, r: 10 },
    { cx: 530, cy: 200, r: 10 },
    { cx: 590, cy: 195, r: 10 },
  ];

  // Cleft DA molecules in transit
  const cleftDA: Array<{ cx: number; cy: number; cls?: string }> = [
    { cx: 405, cy: 432, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 425, cy: 446 },
    { cx: 445, cy: 460, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 470, cy: 444 },
    { cx: 490, cy: 458, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 510, cy: 470 },
    { cx: 540, cy: 448, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 565, cy: 462 },
    { cx: 590, cy: 454, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 615, cy: 470 },
    { cx: 640, cy: 448 },
    { cx: 665, cy: 462, cls: 'bio-pw-anim-nt-diffuse' },
    { cx: 690, cy: 472 },
    { cx: 720, cy: 458 },
    { cx: 750, cy: 470, cls: 'bio-pw-anim-nt-diffuse' },
  ];

  // DA glyph helper (catechol + ethylamine simplified)
  const daGlyph = (cx: number, cy: number, scale = 1, key?: string | number) => (
    <g key={key} className="bio-pw-nt-glyph-da" transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle cx="0" cy="0" r="3.6" />
      <circle cx="-2.5" cy="-2" r="1" fill="#fff8" />
      <line x1="3" y1="1" x2="7" y2="3" stroke="#6b1f17" strokeWidth="0.7" />
      <circle cx="8.5" cy="3.5" r="1.6" fill="#fff" stroke="#6b1f17" strokeWidth="0.7" />
      <text x="8.5" y="5.5" textAnchor="middle" fontSize="2.4" fill="#6b1f17">N</text>
    </g>
  );

  // Sodium ion
  const naIon = (cx: number, cy: number, key?: string | number) => (
    <g key={key}>
      <circle cx={cx} cy={cy} r="4.5" fill="#fde68a" stroke="#92400e" strokeWidth="0.7" />
      <text x={cx} y={cy + 1.6} textAnchor="middle" fontSize="4" fill="#7c2d12" fontWeight="bold">Na⁺</text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ============== BACKGROUND ============== */}
      <defs>
        <linearGradient id="da-bouton-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff7f4" />
          <stop offset="100%" stopColor="#ffe8e0" />
        </linearGradient>
        <linearGradient id="da-spine-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3f4f6" />
          <stop offset="100%" stopColor="#e5e7eb" />
        </linearGradient>
        <radialGradient id="da-vesicle-grad" cx="0.35" cy="0.3" r="0.7">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="60%" stopColor="var(--nt-da, #c0392b)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7a1d12" stopOpacity="1" />
        </radialGradient>
        <pattern id="da-microtubule" width="14" height="6" patternUnits="userSpaceOnUse">
          <line x1="0" y1="3" x2="14" y2="3" stroke="#a3a3a3" strokeWidth="0.6" strokeDasharray="2,2" />
        </pattern>
        <marker id="da-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#444" />
        </marker>
        <marker id="da-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#b91c1c" />
        </marker>
        <marker id="da-arrow-inhib" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 0 9" stroke="#b91c1c" strokeWidth="2" />
        </marker>
      </defs>

      <rect x="0" y="0" width="1400" height="900" fill="#fafaf7" />

      {/* Title */}
      <text x="700" y="34" textAnchor="middle" className="bio-pw-stage-title" fontSize="22" fontWeight="bold" fill="#3a2e1f">
        {t('Dopaminergic Synapse — Catecholamine Signalling',
          'Dopaminerge Synapse — Katecholamin-Signaltransduktion')}
      </text>
      <text x="700" y="54" textAnchor="middle" fontSize="11" fill="#6b5d44" fontStyle="italic">
        {t('Synthesis · Vesicular packaging · Release · Receptor cascade · Reuptake · Degradation',
          'Synthese · Vesikuläre Verpackung · Freisetzung · Rezeptorkaskade · Wiederaufnahme · Abbau')}
      </text>

      {/* ============== PRE-SYNAPTIC TERMINAL ============== */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path
          d={`M ${presynLeft} ${boutonTop + 80}
              Q ${presynLeft} ${boutonTop} ${presynLeft + 100} ${boutonTop}
              L ${presynRight - 100} ${boutonTop}
              Q ${presynRight} ${boutonTop} ${presynRight} ${boutonTop + 80}
              L ${presynRight} ${boutonBot - 30}
              Q ${presynRight} ${boutonBot} ${presynRight - 60} ${boutonBot}
              L ${presynLeft + 60} ${boutonBot}
              Q ${presynLeft} ${boutonBot} ${presynLeft} ${boutonBot - 30}
              Z`}
          fill="url(#da-bouton-grad)"
          stroke="#9a4031"
          strokeWidth="2.5"
        />
        <text x={presynLeft + 16} y={boutonTop + 24} fontSize="11" fontWeight="bold" fill="#7a1d12">
          {t('PRE-SYNAPTIC TERMINAL (DA neuron)', 'PRÄ-SYNAPTISCHES ENDKNÖPFCHEN (DA-Neuron)')}
        </text>
      </g>

      {/* Microtubule scaffold (decorative) */}
      <g pointerEvents="none" opacity="0.45">
        <line x1="120" y1="120" x2="900" y2="120" stroke="#a3a3a3" strokeWidth="1.2" strokeDasharray="6,4" />
        <line x1="120" y1="140" x2="900" y2="140" stroke="#a3a3a3" strokeWidth="1.2" strokeDasharray="6,4" />
        <line x1="140" y1="160" x2="880" y2="160" stroke="#a3a3a3" strokeWidth="1.2" strokeDasharray="6,4" />
        <text x="130" y="115" fontSize="8" fill="#737373" fontStyle="italic">
          {t('microtubule scaffold (kinesin transport)', 'Mikrotubuli-Gerüst (Kinesin-Transport)')}
        </text>
      </g>

      {/* ============== SYNTHESIS PATHWAY INSET (top-left) ============== */}
      <g>
        <rect x="90" y="76" width="290" height="130" rx="6" fill="#fffbe8" stroke="#a16207" strokeWidth="1.2" strokeDasharray="3,2" />
        <text x="100" y="92" fontSize="10" fontWeight="bold" fill="#854d0e">
          {t('Biosynthesis (cytosol)', 'Biosynthese (Zytosol)')}
        </text>
        <text x="100" y="104" fontSize="8" fill="#92400e" fontStyle="italic">
          {t('rate-limiting step: Tyrosine Hydroxylase', 'geschwindigkeitsbestimmend: Tyrosinhydroxylase')}
        </text>

        {/* L-Tyrosine */}
        <g>
          <circle cx="115" cy="135" r="9" fill="#fde68a" stroke="#854d0e" strokeWidth="1" />
          <text x="115" y="138" textAnchor="middle" fontSize="7" fill="#451a03" fontWeight="bold">Tyr</text>
          <text x="115" y="158" textAnchor="middle" fontSize="7" fill="#451a03">L-Tyrosine</text>
          <text x="115" y="167" textAnchor="middle" fontSize="6" fill="#854d0e" fontStyle="italic">via LAT-1</text>
        </g>

        {/* Arrow with TH */}
        <line x1="128" y1="135" x2="178" y2="135" stroke="#7c2d12" strokeWidth="1.5" markerEnd="url(#da-arrow-red)" />
        <g className="bio-pw-inspectable" onClick={inspect('tyrosine-hydroxylase')}>
          <rect x="135" y="115" width="36" height="14" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1" />
          <text x="153" y="125" textAnchor="middle" fontSize="8" fill="#7f1d1d" fontWeight="bold">TH</text>
        </g>
        <text x="153" y="146" textAnchor="middle" fontSize="6" fill="#7c2d12">BH₄, Fe²⁺, O₂</text>

        {/* L-DOPA */}
        <g className="bio-pw-inspectable" onClick={inspect('l-dopa')}>
          <circle cx="200" cy="135" r="9" fill="#fed7aa" stroke="#9a3412" strokeWidth="1" />
          <text x="200" y="138" textAnchor="middle" fontSize="6.5" fill="#7c2d12" fontWeight="bold">DOPA</text>
          <text x="200" y="158" textAnchor="middle" fontSize="7" fill="#451a03">L-DOPA</text>
        </g>

        {/* Arrow with AADC */}
        <line x1="213" y1="135" x2="263" y2="135" stroke="#7c2d12" strokeWidth="1.5" markerEnd="url(#da-arrow-red)" />
        <g className="bio-pw-inspectable" onClick={inspect('aadc')}>
          <rect x="218" y="115" width="42" height="14" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1" />
          <text x="239" y="125" textAnchor="middle" fontSize="8" fill="#7f1d1d" fontWeight="bold">AADC</text>
        </g>
        <text x="239" y="146" textAnchor="middle" fontSize="6" fill="#7c2d12">PLP cofactor</text>

        {/* Dopamine */}
        <g className="bio-pw-inspectable" onClick={inspect('dopamine')}>
          {daGlyph(290, 135, 1.6)}
          <text x="290" y="158" textAnchor="middle" fontSize="8" fill="#7a1d12" fontWeight="bold">Dopamine</text>
          <text x="290" y="168" textAnchor="middle" fontSize="6" fill="#7a1d12" fontStyle="italic">3,4-dihydroxyphenethylamine</text>
        </g>

        {/* VMAT2 step */}
        <line x1="305" y1="135" x2="350" y2="135" stroke="#7c2d12" strokeWidth="1.5" markerEnd="url(#da-arrow-red)" />
        <g className="bio-pw-inspectable" onClick={inspect('vmat2')}>
          <rect x="307" y="115" width="42" height="14" rx="3" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1" />
          <text x="328" y="125" textAnchor="middle" fontSize="8" fill="#1e3a8a" fontWeight="bold">VMAT2</text>
        </g>
        <text x="328" y="146" textAnchor="middle" fontSize="6" fill="#1e40af">H⁺ antiport</text>
        <text x="328" y="155" textAnchor="middle" fontSize="6" fill="#1e3a8a" fontStyle="italic">→ vesicle</text>

        <text x="100" y="195" fontSize="7" fill="#854d0e" fontStyle="italic">
          {t('Catecholamines: DA → NE → Epinephrine (DBH, PNMT)',
            'Katecholamine: DA → NE → Epinephrin (DBH, PNMT)')}
        </text>
      </g>

      {/* ============== Mitochondrion + MAO-B ============== */}
      <g>
        <ellipse cx="160" cy="320" rx="70" ry="36" fill="#fef3c7" stroke="#7c2d12" strokeWidth="1.5" />
        <ellipse cx="160" cy="320" rx="62" ry="30" fill="none" stroke="#7c2d12" strokeWidth="0.7" strokeDasharray="3,2" />
        {/* Cristae */}
        <path d="M 110 320 Q 130 305 150 320 Q 170 335 190 320 Q 210 305 220 320" fill="none" stroke="#7c2d12" strokeWidth="0.6" />
        <path d="M 110 332 Q 130 318 150 332 Q 170 346 190 332 Q 210 318 220 332" fill="none" stroke="#7c2d12" strokeWidth="0.6" />
        <text x="160" y="297" textAnchor="middle" fontSize="9" fill="#7c2d12" fontWeight="bold">
          {t('Mitochondrion', 'Mitochondrium')}
        </text>

        {/* MAO-B on outer membrane */}
        <g className="bio-pw-inspectable" onClick={inspect('mao-b')}>
          <rect x="92" y="310" width="22" height="20" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1" />
          <text x="103" y="324" textAnchor="middle" fontSize="7.5" fill="#7f1d1d" fontWeight="bold">MAO-B</text>
        </g>
        <text x="103" y="346" textAnchor="middle" fontSize="6" fill="#7f1d1d" fontStyle="italic">
          {t('outer mito membrane', 'äußere Mito-Membran')}
        </text>
        <text x="103" y="354" textAnchor="middle" fontSize="6" fill="#7f1d1d">FAD; DA→DOPAL</text>

        {/* MAO-A nearby */}
        <g className="bio-pw-inspectable" onClick={inspect('mao-a')}>
          <rect x="206" y="310" width="22" height="20" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1" />
          <text x="217" y="324" textAnchor="middle" fontSize="7.5" fill="#7f1d1d" fontWeight="bold">MAO-A</text>
        </g>
        <text x="217" y="346" textAnchor="middle" fontSize="6" fill="#7f1d1d" fontStyle="italic">
          {t('also degrades DA, 5-HT, NE', 'baut DA, 5-HT, NE ab')}
        </text>
      </g>

      {/* COMT (cytosolic) */}
      <g className="bio-pw-inspectable" onClick={inspect('comt')}>
        <rect x="845" y="155" width="50" height="20" rx="3" fill="#fef9c3" stroke="#a16207" strokeWidth="1.2" />
        <text x="870" y="169" textAnchor="middle" fontSize="9" fill="#713f12" fontWeight="bold">COMT</text>
      </g>
      <text x="870" y="190" textAnchor="middle" fontSize="7" fill="#713f12" fontStyle="italic">
        {t('catechol-O-methyltransferase', 'Catechol-O-Methyltransferase')}
      </text>
      <text x="870" y="200" textAnchor="middle" fontSize="6.5" fill="#713f12">SAM → SAH; DA→3-MT</text>

      {/* ============== Reserve pool vesicles ============== */}
      <g>
        <text x="490" y="225" textAnchor="middle" fontSize="8" fill="#7a1d12" fontStyle="italic">
          {t('reserve vesicle pool', 'Reservevesikel-Pool')}
        </text>
        {reserveVesicles.map((v, i) => (
          <g key={`rv-${i}`} className="bio-pw-vesicle-reserve">
            <circle cx={v.cx} cy={v.cy} r={v.r} fill="url(#da-vesicle-grad)" stroke="#7a1d12" strokeWidth="0.9" opacity="0.85" />
            {/* small DA dots inside */}
            <circle cx={v.cx - 3} cy={v.cy - 2} r="1.3" fill="#7a1d12" opacity="0.6" />
            <circle cx={v.cx + 3} cy={v.cy + 1} r="1.3" fill="#7a1d12" opacity="0.6" />
          </g>
        ))}
      </g>

      {/* ============== Active zone vesicles (docked) ============== */}
      <g>
        <text x="500" y="354" textAnchor="middle" fontSize="9" fill="#7a1d12" fontWeight="bold">
          {t('Active zone — docked vesicles (RRP)', 'Aktive Zone — andockende Vesikel (RRP)')}
        </text>
        <line x1="240" y1="400" x2="780" y2="400" stroke="#7a1d12" strokeWidth="1" strokeDasharray="4,2" opacity="0.5" />
        {dockedVesicles.map((v, i) => (
          <g key={`dv-${i}`} className={`bio-pw-inspectable bio-pw-vesicle ${v.cls ?? ''}`} onClick={inspect('synaptic-vesicle')}>
            <circle cx={v.cx} cy={v.cy} r={v.r} fill="url(#da-vesicle-grad)" stroke="#7a1d12" strokeWidth="1.1" />
            {/* mini DA molecules inside */}
            <circle cx={v.cx - 4} cy={v.cy - 3} r="1.5" fill="#fff" opacity="0.7" />
            <circle cx={v.cx + 4} cy={v.cy + 1} r="1.5" fill="#fff" opacity="0.7" />
            <circle cx={v.cx - 1} cy={v.cy + 4} r="1.5" fill="#fff" opacity="0.7" />
            {/* VMAT2 marker on vesicle */}
            <rect x={v.cx + v.r - 4} y={v.cy - 2} width="6" height="4" rx="1" fill="#1d4ed8" opacity="0.7" />
          </g>
        ))}
      </g>

      {/* SNARE / fusion vesicle */}
      <g>
        <g className="bio-pw-anim-vesicle-fuse">
          <circle cx="820" cy="408" r="14" fill="url(#da-vesicle-grad)" stroke="#7a1d12" strokeWidth="1.2" opacity="0.85" />
          <path d="M 808 416 Q 820 422 832 416" fill="none" stroke="#7a1d12" strokeWidth="1" />
        </g>
        <text x="820" y="362" textAnchor="middle" fontSize="8" fill="#7a1d12" fontWeight="bold">
          {t('Vesicle fusion → exocytosis', 'Vesikelfusion → Exozytose')}
        </text>
        <text x="820" y="372" textAnchor="middle" fontSize="6.5" fill="#7a1d12" fontStyle="italic">
          {t('SNARE: syntaxin·SNAP-25·VAMP2 + synaptotagmin (Ca²⁺ sensor)',
            'SNARE: Syntaxin·SNAP-25·VAMP2 + Synaptotagmin (Ca²⁺-Sensor)')}
        </text>
      </g>

      {/* Released DA cluster (just after fusion) */}
      <g pointerEvents="none">
        {[
          [810, 422], [822, 426], [834, 422], [814, 432], [828, 434], [820, 440],
        ].map(([x, y], i) => (
          <g key={`rel-${i}`} className="bio-pw-anim-nt-diffuse">
            {daGlyph(x, y, 0.9, i)}
          </g>
        ))}
      </g>

      {/* ============== VG-Ca²⁺ channels (Cav2.2 P/Q at active zone) ============== */}
      <g>
        {[300, 460, 620, 760].map((cx, i) => (
          <g key={`cav-${i}`} className="bio-pw-inspectable" onClick={inspect(i % 2 === 0 ? 'cav-p-q' : 'cav-n')}>
            <rect x={cx - 9} y="402" width="18" height="22" rx="2" fill="#fef3c7" stroke="#92400e" strokeWidth="1.2" />
            <text x={cx} y="416" textAnchor="middle" fontSize="6.5" fill="#713f12" fontWeight="bold">
              Ca{i % 2 === 0 ? '2.1' : '2.2'}
            </text>
            <text x={cx} y="395" textAnchor="middle" fontSize="6" fill="#713f12">
              {i % 2 === 0 ? 'P/Q' : 'N'}
            </text>
            {/* Ca2+ entering */}
            <text x={cx} y="438" textAnchor="middle" fontSize="7" fill="#1e3a8a" fontWeight="bold" className="bio-pw-anim-nt-pulse">Ca²⁺</text>
          </g>
        ))}
        <text x="540" y="462" textAnchor="middle" fontSize="7" fill="#1e3a8a" fontStyle="italic" pointerEvents="none">
          {t('Ca²⁺ influx triggers vesicle fusion', 'Ca²⁺-Einstrom löst Vesikelfusion aus')}
        </text>
      </g>

      {/* ============== AUTORECEPTOR D2 (presyn membrane) ============== */}
      <g>
        <g className="bio-pw-inspectable bio-pw-receptor-metabotropic" onClick={inspect('d2')}>
          <rect x="888" y="394" width="34" height="28" rx="6" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="1.4" />
          <text x="905" y="409" textAnchor="middle" fontSize="9" fill="#1e3a8a" fontWeight="bold">D2</text>
          <text x="905" y="418" textAnchor="middle" fontSize="6" fill="#1e3a8a" fontStyle="italic">auto</text>
        </g>
        <text x="905" y="384" textAnchor="middle" fontSize="7" fill="#1e3a8a" fontWeight="bold">
          {t('D2 autoreceptor', 'D2-Autorezeptor')}
        </text>
        {/* Negative feedback curved arrow */}
        <path d="M 905 432 Q 940 460 920 470 Q 870 480 840 460 Q 810 440 815 422"
              fill="none" stroke="#b91c1c" strokeWidth="1.4" strokeDasharray="4,3" markerEnd="url(#da-arrow-inhib)" />
        <text x="940" y="456" fontSize="6.5" fill="#b91c1c" fontWeight="bold" fontStyle="italic">
          {t('− neg. feedback', '− neg. Rückkopplung')}
        </text>
        <text x="940" y="466" fontSize="6" fill="#b91c1c">
          {t('Gαi → ↓cAMP → ↓DA', 'Gαi → ↓cAMP → ↓DA')}
        </text>
      </g>

      {/* ============== DAT (presyn membrane) ============== */}
      <g>
        <g className="bio-pw-inspectable" onClick={inspect('dat')}>
          {/* Dimer */}
          <rect x="180" y="396" width="22" height="32" rx="3" fill="#fef9c3" stroke="#a16207" strokeWidth="1.4" />
          <rect x="200" y="396" width="22" height="32" rx="3" fill="#fef9c3" stroke="#a16207" strokeWidth="1.4" />
          <text x="201" y="416" textAnchor="middle" fontSize="9" fill="#713f12" fontWeight="bold">DAT</text>
          <text x="201" y="424" textAnchor="middle" fontSize="5.5" fill="#713f12" fontStyle="italic">SLC6A3</text>
        </g>
        <text x="201" y="382" textAnchor="middle" fontSize="7" fill="#713f12" fontWeight="bold">
          {t('Dopamine transporter (dimer)', 'Dopamin-Transporter (Dimer)')}
        </text>
        {/* Symport stoichiometry */}
        {naIon(170, 450, 'na1')}
        {naIon(190, 460, 'na2')}
        <g><circle cx="215" cy="455" r="4.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="0.7" />
           <text x="215" y="457" textAnchor="middle" fontSize="4" fill="#0c4a6e" fontWeight="bold">Cl⁻</text></g>
        {daGlyph(232, 458, 0.9)}
        <text x="201" y="478" textAnchor="middle" fontSize="6" fill="#713f12" fontStyle="italic">
          {t('symport: 1 DA · 2 Na⁺ · 1 Cl⁻ → in', 'Symport: 1 DA · 2 Na⁺ · 1 Cl⁻ → ein')}
        </text>
        {/* Reuptake arrow */}
        <path d="M 240 445 Q 220 410 210 400" fill="none" stroke="#a16207" strokeWidth="1.4" strokeDasharray="3,2" markerEnd="url(#da-arrow)" />
        <text x="248" y="452" fontSize="6.5" fill="#a16207" fontStyle="italic">reuptake</text>
      </g>

      {/* "rate-limiting: TH" badge (already in inset, here we add the cytosolic TH badge) */}
      <g pointerEvents="none">
        <rect x="780" y="222" width="118" height="16" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeDasharray="2,2" />
        <text x="839" y="233" textAnchor="middle" fontSize="7.5" fill="#7f1d1d" fontWeight="bold" fontStyle="italic">
          {t('Rate-limiting step: TH', 'Geschwindigkeitsbestimmend: TH')}
        </text>
      </g>

      {/* DOPAL/DOPAC degradation note */}
      <g pointerEvents="none">
        <text x="103" y="370" textAnchor="middle" fontSize="6" fill="#7f1d1d">
          DA → DOPAL → DOPAC
        </text>
        <text x="103" y="378" textAnchor="middle" fontSize="6" fill="#7f1d1d" fontStyle="italic">
          (ALDH oxidation)
        </text>
      </g>

      {/* COMT methylation flow */}
      <g pointerEvents="none">
        <line x1="845" y1="170" x2="780" y2="200" stroke="#a16207" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#da-arrow)" />
        <text x="780" y="215" fontSize="6.5" fill="#713f12" fontStyle="italic">DA → 3-MT</text>
      </g>

      {/* ============== SYNAPTIC CLEFT ============== */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x="200" y={cleftTop} width="700" height={cleftBot - cleftTop} fill="#e0e7ef" stroke="#64748b" strokeWidth="1" opacity="0.7" />
        <text x="210" y={cleftTop + 14} fontSize="9" fill="#334155" fontWeight="bold">
          {t('SYNAPTIC CLEFT (~20-40 nm)', 'SYNAPTISCHER SPALT (~20-40 nm)')}
        </text>
        <text x="210" y={cleftTop + 26} fontSize="7" fill="#475569" fontStyle="italic">
          {t('extracellular DA · half-life 1-2 min · cleared by DAT, COMT, MAO',
            'extrazelluläres DA · Halbwertszeit 1-2 min · Abbau durch DAT, COMT, MAO')}
        </text>
      </g>

      {/* DA molecules in cleft */}
      <g pointerEvents="none">
        {cleftDA.map((d, i) => (
          <g key={`cleft-da-${i}`} className={d.cls}>{daGlyph(d.cx, d.cy, 1, i)}</g>
        ))}
      </g>

      {/* Extracellular COMT label */}
      <g className="bio-pw-inspectable" onClick={inspect('comt')}>
        <rect x="800" y={cleftTop + 30} width="80" height="14" rx="3" fill="#fef9c3" stroke="#a16207" strokeWidth="0.9" />
        <text x="840" y={cleftTop + 40} textAnchor="middle" fontSize="7" fill="#713f12" fontWeight="bold">
          COMT — {t('synaptic', 'synaptisch')}
        </text>
      </g>

      {/* DA captured by DAT (recycle) - small particles */}
      <g pointerEvents="none">
        <g className="bio-pw-anim-nt-diffuse">{daGlyph(218, 444, 1)}</g>
        <text x="245" y="442" fontSize="6.5" fill="#a16207" fontStyle="italic">→ DAT recapture</text>
      </g>

      {/* ============== POST-SYNAPTIC SPINE ============== */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path
          d={`M ${spineLeft} ${spineBot}
              L ${spineLeft} ${spineTop + 60}
              Q ${spineLeft} ${spineTop} ${spineLeft + 100} ${spineTop}
              L ${spineRight - 100} ${spineTop}
              Q ${spineRight} ${spineTop} ${spineRight} ${spineTop + 60}
              L ${spineRight} ${spineBot}
              Z`}
          fill="url(#da-spine-grad)"
          stroke="#475569"
          strokeWidth="2.5"
        />
        <text x={spineLeft + 16} y={spineTop + 24} fontSize="11" fontWeight="bold" fill="#1e293b">
          {t('POST-SYNAPTIC SPINE / DENDRITE', 'POST-SYNAPTISCHER DORN / DENDRIT')}
        </text>
      </g>

      {/* PSD-95 band */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x={spineLeft + 60} y={spineTop} width={spineRight - spineLeft - 120} height="6" fill="#475569" />
        <text x={(spineLeft + spineRight) / 2} y={spineTop - 4} textAnchor="middle" fontSize="8" fill="#1e293b" fontWeight="bold">
          PSD-95 / Homer / Shank scaffold
        </text>
      </g>

      {/* D1-family receptors (LEFT side, Gs-coupled, green-tinted) */}
      <g>
        <text x="350" y={spineTop + 50} textAnchor="middle" fontSize="11" fill="#15803d" fontWeight="bold">
          {t('D1-family (D1, D5) — Gαs', 'D1-Familie (D1, D5) — Gαs')}
        </text>
        <text x="350" y={spineTop + 64} textAnchor="middle" fontSize="8" fill="#166534" fontStyle="italic">
          {t('AC ↑ → cAMP ↑ → PKA ↑ → CREB', 'AC ↑ → cAMP ↑ → PKA ↑ → CREB')}
        </text>

        {/* D1 receptor (large) */}
        <g className="bio-pw-inspectable bio-pw-receptor-metabotropic" onClick={inspect('d1')}>
          <rect x="270" y={spineTop + 6} width="44" height="40" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="1.6" />
          {/* 7 TM helices (heptahelical bundle visualization) */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`d1tm-${i}`} x1={276 + i * 5} y1={spineTop + 12} x2={276 + i * 5} y2={spineTop + 40} stroke="#15803d" strokeWidth="1" />
          ))}
          <text x="292" y={spineTop + 56} textAnchor="middle" fontSize="11" fill="#14532d" fontWeight="bold">D1</text>
        </g>

        {/* D5 receptor (smaller) */}
        <g className="bio-pw-inspectable bio-pw-receptor-metabotropic" onClick={inspect('d5')}>
          <rect x="346" y={spineTop + 14} width="32" height="30" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="1.3" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`d5tm-${i}`} x1={350 + i * 4} y1={spineTop + 18} x2={350 + i * 4} y2={spineTop + 38} stroke="#15803d" strokeWidth="0.8" />
          ))}
          <text x="362" y={spineTop + 52} textAnchor="middle" fontSize="9" fill="#14532d" fontWeight="bold">D5</text>
        </g>

        {/* D1 → Gs cascade */}
        <g>
          <ellipse cx="292" cy={spineTop + 80} rx="14" ry="10" fill="#bbf7d0" stroke="#166534" strokeWidth="1" />
          <text x="292" y={spineTop + 84} textAnchor="middle" fontSize="7" fill="#14532d" fontWeight="bold">Gαs</text>
          <line x1="292" y1={spineTop + 92} x2="292" y2={spineTop + 110} stroke="#166534" strokeWidth="1.4" markerEnd="url(#da-arrow)" />
          <rect x="266" y={spineTop + 110} width="52" height="20" rx="4" fill="#fef9c3" stroke="#a16207" strokeWidth="1" />
          <text x="292" y={spineTop + 124} textAnchor="middle" fontSize="9" fill="#713f12" fontWeight="bold">AC ↑</text>
          <text x="292" y={spineTop + 144} textAnchor="middle" fontSize="6" fill="#713f12" fontStyle="italic">adenylyl cyclase</text>
          <line x1="292" y1={spineTop + 132} x2="292" y2={spineTop + 154} stroke="#166534" strokeWidth="1.4" markerEnd="url(#da-arrow)" />

          {/* cAMP burst */}
          <g className="bio-pw-anim-camp-burst">
            <circle cx="292" cy={spineTop + 168} r="14" fill="#fde68a" stroke="#a16207" strokeWidth="1" />
            <text x="292" y={spineTop + 172} textAnchor="middle" fontSize="8" fill="#713f12" fontWeight="bold">cAMP</text>
            {[-12, -6, 0, 6, 12].map((dx, i) => (
              <circle key={`cb-${i}`} cx={292 + dx * 1.4} cy={spineTop + 168 + (i % 2 === 0 ? -8 : 8)} r="2" fill="#fbbf24" />
            ))}
          </g>
          <line x1="292" y1={spineTop + 184} x2="292" y2={spineTop + 200} stroke="#166534" strokeWidth="1.4" markerEnd="url(#da-arrow)" />
          <rect x="266" y={spineTop + 200} width="52" height="18" rx="4" fill="#fee2e2" stroke="#b91c1c" strokeWidth="1" />
          <text x="292" y={spineTop + 213} textAnchor="middle" fontSize="9" fill="#7f1d1d" fontWeight="bold">PKA</text>
          <line x1="292" y1={spineTop + 220} x2="292" y2={spineTop + 240} stroke="#166534" strokeWidth="1.4" markerEnd="url(#da-arrow)" />
          <rect x="262" y={spineTop + 240} width="60" height="18" rx="4" fill="#e9d5ff" stroke="#7e22ce" strokeWidth="1" />
          <text x="292" y={spineTop + 253} textAnchor="middle" fontSize="9" fill="#581c87" fontWeight="bold">CREB</text>
          <text x="292" y={spineTop + 273} textAnchor="middle" fontSize="6.5" fill="#581c87" fontStyle="italic">
            {t('gene transcription', 'Gentranskription')}
          </text>

          {/* DARPP-32 side note */}
          <text x="220" y={spineTop + 213} fontSize="6.5" fill="#7f1d1d" fontStyle="italic">
            + DARPP-32 ↑
          </text>
          <text x="220" y={spineTop + 222} fontSize="6.5" fill="#7f1d1d" fontStyle="italic">
            (PP1 inhibition)
          </text>
        </g>
      </g>

      {/* D2-family receptors (RIGHT side, Gi-coupled, blue-tinted) */}
      <g>
        <text x="700" y={spineTop + 50} textAnchor="middle" fontSize="11" fill="#1e3a8a" fontWeight="bold">
          {t('D2-family (D2, D3, D4) — Gαi/o', 'D2-Familie (D2, D3, D4) — Gαi/o')}
        </text>
        <text x="700" y={spineTop + 64} textAnchor="middle" fontSize="8" fill="#1e40af" fontStyle="italic">
          {t('AC ↓ → cAMP ↓ · K⁺ channel ↑ · Ca²⁺ channel ↓',
            'AC ↓ → cAMP ↓ · K⁺-Kanal ↑ · Ca²⁺-Kanal ↓')}
        </text>

        {/* D2 receptor (large, post-synaptic) */}
        <g className="bio-pw-inspectable bio-pw-receptor-metabotropic" onClick={inspect('d2')}>
          <rect x="620" y={spineTop + 6} width="44" height="40" rx="8" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="1.6" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`d2tm-${i}`} x1={626 + i * 5} y1={spineTop + 12} x2={626 + i * 5} y2={spineTop + 40} stroke="#1e3a8a" strokeWidth="1" />
          ))}
          <text x="642" y={spineTop + 56} textAnchor="middle" fontSize="11" fill="#1e3a8a" fontWeight="bold">D2</text>
        </g>

        {/* D3 receptor */}
        <g className="bio-pw-inspectable bio-pw-receptor-metabotropic" onClick={inspect('d3')}>
          <rect x="700" y={spineTop + 14} width="30" height="30" rx="6" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="1.3" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`d3tm-${i}`} x1={704 + i * 4} y1={spineTop + 18} x2={704 + i * 4} y2={spineTop + 38} stroke="#1e3a8a" strokeWidth="0.8" />
          ))}
          <text x="715" y={spineTop + 52} textAnchor="middle" fontSize="9" fill="#1e3a8a" fontWeight="bold">D3</text>
        </g>

        {/* D4 receptor */}
        <g className="bio-pw-inspectable bio-pw-receptor-metabotropic" onClick={inspect('d4')}>
          <rect x="754" y={spineTop + 14} width="30" height="30" rx="6" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="1.3" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={`d4tm-${i}`} x1={758 + i * 4} y1={spineTop + 18} x2={758 + i * 4} y2={spineTop + 38} stroke="#1e3a8a" strokeWidth="0.8" />
          ))}
          <text x="769" y={spineTop + 52} textAnchor="middle" fontSize="9" fill="#1e3a8a" fontWeight="bold">D4</text>
        </g>

        {/* D2 → Gi cascade */}
        <g>
          <ellipse cx="642" cy={spineTop + 80} rx="14" ry="10" fill="#bfdbfe" stroke="#1e3a8a" strokeWidth="1" />
          <text x="642" y={spineTop + 84} textAnchor="middle" fontSize="7" fill="#1e3a8a" fontWeight="bold">Gαi</text>
          <line x1="642" y1={spineTop + 92} x2="642" y2={spineTop + 110} stroke="#1e3a8a" strokeWidth="1.4" markerEnd="url(#da-arrow-inhib)" />
          <rect x="616" y={spineTop + 110} width="52" height="20" rx="4" fill="#fef9c3" stroke="#a16207" strokeWidth="1" opacity="0.7" />
          <text x="642" y={spineTop + 124} textAnchor="middle" fontSize="9" fill="#713f12" fontWeight="bold">AC ↓</text>

          <text x="642" y={spineTop + 145} textAnchor="middle" fontSize="7.5" fill="#1e40af" fontWeight="bold">↓ cAMP</text>
          <text x="642" y={spineTop + 158} textAnchor="middle" fontSize="6.5" fill="#1e40af" fontStyle="italic">
            ↓PKA · β-arrestin recruitment
          </text>

          {/* GIRK channel via Gβγ */}
          <g>
            <line x1="660" y1={spineTop + 80} x2="700" y2={spineTop + 95} stroke="#1e3a8a" strokeWidth="1" strokeDasharray="2,2" />
            <rect x="700" y={spineTop + 95} width="48" height="16" rx="3" fill="#bfdbfe" stroke="#1e3a8a" strokeWidth="1" />
            <text x="724" y={spineTop + 107} textAnchor="middle" fontSize="7" fill="#1e3a8a" fontWeight="bold">GIRK ↑</text>
            <text x="724" y={spineTop + 120} textAnchor="middle" fontSize="6" fill="#1e3a8a" fontStyle="italic">K⁺ efflux · hyperpolarize</text>
          </g>

          {/* CaV inhibition */}
          <g>
            <line x1="660" y1={spineTop + 88} x2="700" y2={spineTop + 138} stroke="#1e3a8a" strokeWidth="1" strokeDasharray="2,2" />
            <rect x="700" y={spineTop + 138} width="50" height="16" rx="3" fill="#fef3c7" stroke="#92400e" strokeWidth="1" />
            <text x="725" y={spineTop + 150} textAnchor="middle" fontSize="7" fill="#713f12" fontWeight="bold">CaV ↓</text>
            <text x="725" y={spineTop + 163} textAnchor="middle" fontSize="6" fill="#713f12" fontStyle="italic">↓ Ca²⁺ entry</text>
          </g>
        </g>
      </g>

      {/* D1 vs D2 comparison box */}
      <g>
        <rect x="380" y={spineTop + 230} width="220" height="78" rx="6" fill="#fff" stroke="#475569" strokeWidth="1.2" strokeDasharray="3,2" />
        <text x="490" y={spineTop + 246} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1e293b">
          {t('D1 vs D2 — quick contrast', 'D1 vs D2 — Schnellvergleich')}
        </text>
        <line x1="490" y1={spineTop + 252} x2="490" y2={spineTop + 304} stroke="#94a3b8" strokeWidth="0.8" />
        {/* D1 col */}
        <text x="385" y={spineTop + 266} fontSize="8" fontWeight="bold" fill="#15803d">D1 / D5</text>
        <text x="385" y={spineTop + 278} fontSize="7" fill="#166534">Gαs · AC↑ · cAMP↑</text>
        <text x="385" y={spineTop + 289} fontSize="7" fill="#166534">"direct" path</text>
        <text x="385" y={spineTop + 300} fontSize="7" fill="#166534">SKF-38393 (agonist)</text>
        {/* D2 col */}
        <text x="495" y={spineTop + 266} fontSize="8" fontWeight="bold" fill="#1e3a8a">D2 / D3 / D4</text>
        <text x="495" y={spineTop + 278} fontSize="7" fill="#1e40af">Gαi · AC↓ · cAMP↓</text>
        <text x="495" y={spineTop + 289} fontSize="7" fill="#1e40af">"indirect" path</text>
        <text x="495" y={spineTop + 300} fontSize="7" fill="#1e40af">quinpirole (agonist)</text>
      </g>

      {/* ============== RIGHT-SIDE PANEL ============== */}
      <g>
        <rect x={panelLeft} y="60" width={panelRight - panelLeft} height="820" rx="6" fill="#fffaf0" stroke="#92400e" strokeWidth="1.2" />
        <text x={(panelLeft + panelRight) / 2} y="82" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#7c2d12">
          {t('DOPAMINE SYSTEMS · DRUGS · DISEASES', 'DOPAMIN-SYSTEME · MEDIKAMENTE · KRANKHEITEN')}
        </text>

        {/* Mini-brain pathways */}
        <g>
          <text x={panelLeft + 16} y="104" fontSize="9" fontWeight="bold" fill="#7c2d12">
            {t('1. Dopaminergic pathways', '1. Dopaminerge Bahnen')}
          </text>
          {/* Brain outline */}
          <path d={`M ${panelLeft + 30} 200
                   Q ${panelLeft + 20} 150 ${panelLeft + 60} 130
                   Q ${panelLeft + 110} 110 ${panelLeft + 180} 120
                   Q ${panelLeft + 240} 130 ${panelLeft + 290} 150
                   Q ${panelLeft + 320} 180 ${panelLeft + 300} 220
                   Q ${panelLeft + 270} 240 ${panelLeft + 200} 245
                   Q ${panelLeft + 100} 245 ${panelLeft + 50} 230
                   Q ${panelLeft + 30} 220 ${panelLeft + 30} 200 Z`}
            fill="#fde68a" fillOpacity="0.4" stroke="#7c2d12" strokeWidth="1.2" />

          {/* VTA */}
          <g className="bio-pw-inspectable" onClick={inspect('vta')}>
            <circle cx={panelLeft + 200} cy="210" r="8" fill="#fb923c" stroke="#7c2d12" strokeWidth="1" />
            <text x={panelLeft + 200} y="226" textAnchor="middle" fontSize="7" fill="#7c2d12" fontWeight="bold">VTA</text>
          </g>
          {/* SNc */}
          <g className="bio-pw-inspectable" onClick={inspect('snc')}>
            <circle cx={panelLeft + 220} cy="218" r="7" fill="#dc2626" stroke="#7c2d12" strokeWidth="1" />
            <text x={panelLeft + 240} y="222" fontSize="7" fill="#7c2d12" fontWeight="bold">SNc</text>
          </g>
          {/* NAc */}
          <g className="bio-pw-inspectable" onClick={inspect('nac')}>
            <circle cx={panelLeft + 130} cy="180" r="7" fill="#22c55e" stroke="#166534" strokeWidth="1" />
            <text x={panelLeft + 130} y="172" textAnchor="middle" fontSize="7" fill="#166534" fontWeight="bold">NAc</text>
          </g>
          {/* DLPFC / mPFC */}
          <g className="bio-pw-inspectable" onClick={inspect('dlpfc')}>
            <circle cx={panelLeft + 70} cy="155" r="7" fill="#a78bfa" stroke="#581c87" strokeWidth="1" />
            <text x={panelLeft + 70} y="148" textAnchor="middle" fontSize="6.5" fill="#581c87" fontWeight="bold">DLPFC</text>
          </g>
          <g className="bio-pw-inspectable" onClick={inspect('mpfc')}>
            <circle cx={panelLeft + 90} cy="142" r="6" fill="#a78bfa" stroke="#581c87" strokeWidth="1" />
            <text x={panelLeft + 90} y="135" textAnchor="middle" fontSize="6.5" fill="#581c87">mPFC</text>
          </g>
          {/* Striatum */}
          <g className="bio-pw-inspectable" onClick={inspect('striatum')}>
            <ellipse cx={panelLeft + 175} cy="175" rx="14" ry="9" fill="#fde047" stroke="#713f12" strokeWidth="1" />
            <text x={panelLeft + 175} y="178" textAnchor="middle" fontSize="6.5" fill="#713f12" fontWeight="bold">Str</text>
          </g>

          {/* Pathway arrows */}
          {/* mesolimbic VTA→NAc */}
          <path d={`M ${panelLeft + 195} 207 Q ${panelLeft + 170} 195 ${panelLeft + 137} 180`}
                fill="none" stroke="#22c55e" strokeWidth="1.6" markerEnd="url(#da-arrow)" />
          {/* mesocortical VTA→PFC */}
          <path d={`M ${panelLeft + 192} 205 Q ${panelLeft + 130} 175 ${panelLeft + 78} 155`}
                fill="none" stroke="#a78bfa" strokeWidth="1.6" markerEnd="url(#da-arrow)" />
          {/* nigrostriatal SNc→Str */}
          <path d={`M ${panelLeft + 215} 212 Q ${panelLeft + 200} 195 ${panelLeft + 184} 180`}
                fill="none" stroke="#dc2626" strokeWidth="1.6" markerEnd="url(#da-arrow)" />
          {/* tuberoinfundibular */}
          <ellipse cx={panelLeft + 250} cy="170" rx="6" ry="4" fill="#f9a8d4" stroke="#831843" strokeWidth="1" />
          <text x={panelLeft + 268} y="172" fontSize="6.5" fill="#831843" fontWeight="bold">Pit</text>
          <ellipse cx={panelLeft + 250} cy="190" rx="5" ry="3" fill="#f9a8d4" stroke="#831843" strokeWidth="1" />
          <text x={panelLeft + 268} y="192" fontSize="6.5" fill="#831843">ARC</text>
          <path d={`M ${panelLeft + 252} 187 L ${panelLeft + 252} 174`}
                fill="none" stroke="#f472b6" strokeWidth="1.4" markerEnd="url(#da-arrow)" />

          {/* Legend */}
          <g transform={`translate(${panelLeft + 16} 254)`}>
            <line x1="0" y1="0" x2="14" y2="0" stroke="#22c55e" strokeWidth="2" />
            <text x="18" y="3" fontSize="7" fill="#166534">{t('Mesolimbic (reward)', 'Mesolimbisch (Belohnung)')}</text>
            <line x1="0" y1="12" x2="14" y2="12" stroke="#a78bfa" strokeWidth="2" />
            <text x="18" y="15" fontSize="7" fill="#581c87">{t('Mesocortical (cognition)', 'Mesokortikal (Kognition)')}</text>
            <line x1="0" y1="24" x2="14" y2="24" stroke="#dc2626" strokeWidth="2" />
            <text x="18" y="27" fontSize="7" fill="#7f1d1d">{t('Nigrostriatal (motor)', 'Nigrostriatal (Motorik)')}</text>
            <line x1="0" y1="36" x2="14" y2="36" stroke="#f472b6" strokeWidth="2" />
            <text x="18" y="39" fontSize="7" fill="#831843">{t('Tuberoinfundibular (prolactin)', 'Tuberoinfundibulär (Prolaktin)')}</text>
          </g>
        </g>

        {/* Drug callouts */}
        <g>
          <text x={panelLeft + 16} y="320" fontSize="9" fontWeight="bold" fill="#7c2d12">
            {t('2. Drug effects', '2. Pharmakologie')}
          </text>

          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('cocaine')}>
            <rect x={panelLeft + 16} y="328" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="341" fontSize="8" fill="#7f1d1d" fontWeight="bold">Cocaine</text>
            <text x={panelLeft + 78} y="341" fontSize="7.5" fill="#7f1d1d">— blocks DAT (and NET, SERT)</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('amphetamine')}>
            <rect x={panelLeft + 16} y="350" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="363" fontSize="8" fill="#7f1d1d" fontWeight="bold">Amphetamine</text>
            <text x={panelLeft + 92} y="363" fontSize="7.5" fill="#7f1d1d">— reverses DAT, empties VMAT2</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('methamphetamine')}>
            <rect x={panelLeft + 16} y="372" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="385" fontSize="8" fill="#7f1d1d" fontWeight="bold">Methamphetamine</text>
            <text x={panelLeft + 110} y="385" fontSize="7.5" fill="#7f1d1d">— stronger CNS, neurotoxic</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('methylphenidate')}>
            <rect x={panelLeft + 16} y="394" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="407" fontSize="8" fill="#7f1d1d" fontWeight="bold">Methylphenidate</text>
            <text x={panelLeft + 105} y="407" fontSize="7.5" fill="#7f1d1d">— mild DAT inhibitor (ADHD)</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('l-dopa')}>
            <rect x={panelLeft + 16} y="416" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="429" fontSize="8" fill="#7f1d1d" fontWeight="bold">L-DOPA</text>
            <text x={panelLeft + 65} y="429" fontSize="7.5" fill="#7f1d1d">— bypasses TH, crosses BBB (PD)</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('carbidopa')}>
            <rect x={panelLeft + 16} y="438" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="451" fontSize="8" fill="#7f1d1d" fontWeight="bold">Carbidopa</text>
            <text x={panelLeft + 78} y="451" fontSize="7.5" fill="#7f1d1d">— peripheral AADC inhibitor</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('mptp')}>
            <rect x={panelLeft + 16} y="460" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="473" fontSize="8" fill="#7f1d1d" fontWeight="bold">MPTP</text>
            <text x={panelLeft + 60} y="473" fontSize="7.5" fill="#7f1d1d">— MAO-B → MPP⁺, kills SNc neurons</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('selegiline')}>
            <rect x={panelLeft + 16} y="482" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="495" fontSize="8" fill="#7f1d1d" fontWeight="bold">Selegiline</text>
            <text x={panelLeft + 76} y="495" fontSize="7.5" fill="#7f1d1d">— irreversible MAO-B inhibitor</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('haloperidol')}>
            <rect x={panelLeft + 16} y="504" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="517" fontSize="8" fill="#7f1d1d" fontWeight="bold">Haloperidol</text>
            <text x={panelLeft + 84} y="517" fontSize="7.5" fill="#7f1d1d">— typical antipsychotic, D2 antag.</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('clozapine')}>
            <rect x={panelLeft + 16} y="526" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="539" fontSize="8" fill="#7f1d1d" fontWeight="bold">Clozapine</text>
            <text x={panelLeft + 76} y="539" fontSize="7.5" fill="#7f1d1d">— atypical, D4 + 5-HT2A; agranulocytosis</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('olanzapine')}>
            <rect x={panelLeft + 16} y="548" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="561" fontSize="8" fill="#7f1d1d" fontWeight="bold">Olanzapine</text>
            <text x={panelLeft + 82} y="561" fontSize="7.5" fill="#7f1d1d">— atypical, D2 + 5-HT2A; weight gain</text>
          </g>
          <g className="bio-pw-inspectable bio-pw-callout-drug" onClick={inspect('aripiprazole')}>
            <rect x={panelLeft + 16} y="570" width="310" height="18" rx="3" fill="#fee2e2" stroke="#b91c1c" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="583" fontSize="8" fill="#7f1d1d" fontWeight="bold">Aripiprazole</text>
            <text x={panelLeft + 88} y="583" fontSize="7.5" fill="#7f1d1d">— D2 partial agonist (stabilizer)</text>
          </g>
        </g>

        {/* Disease callouts */}
        <g>
          <text x={panelLeft + 16} y="612" fontSize="9" fontWeight="bold" fill="#7c2d12">
            {t('3. Diseases', '3. Krankheiten')}
          </text>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('parkinsons')}>
            <rect x={panelLeft + 16} y="620" width="310" height="44" rx="3" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="633" fontSize="8.5" fill="#1e3a8a" fontWeight="bold">
              {t("Parkinson's disease", 'Parkinson-Krankheit')}
            </text>
            <text x={panelLeft + 22} y="645" fontSize="7" fill="#1e3a8a">
              {t('SNc DA neuron loss (>70% before symptoms)', 'SNc-DA-Neuronenverlust (>70% vor Symptomen)')}
            </text>
            <text x={panelLeft + 22} y="655" fontSize="7" fill="#1e3a8a">
              {t('bradykinesia · rigidity · resting tremor · α-synuclein Lewy bodies',
                'Bradykinesie · Rigor · Ruhetremor · α-Synuclein-Lewy-Körper')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('schizophrenia')}>
            <rect x={panelLeft + 16} y="668" width="310" height="44" rx="3" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="681" fontSize="8.5" fill="#1e3a8a" fontWeight="bold">
              {t('Schizophrenia', 'Schizophrenie')}
            </text>
            <text x={panelLeft + 22} y="693" fontSize="7" fill="#1e3a8a">
              {t('hyperactive mesolimbic DA → positive sx', 'hyperaktives mesolimbisches DA → Positivsymptome')}
            </text>
            <text x={panelLeft + 22} y="703" fontSize="7" fill="#1e3a8a">
              {t('hypoactive mesocortical DA → negative/cognitive sx',
                'hypoaktives mesokortikales DA → Negativ-/Kognitiv-Symptome')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('addiction')}>
            <rect x={panelLeft + 16} y="716" width="310" height="34" rx="3" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="729" fontSize="8.5" fill="#1e3a8a" fontWeight="bold">
              {t('Addiction', 'Sucht')}
            </text>
            <text x={panelLeft + 22} y="741" fontSize="7" fill="#1e3a8a">
              {t('NAc DA spike with all drugs of abuse (cocaine, opioids, nicotine)',
                'NAc-DA-Anstieg bei allen Suchtdrogen (Kokain, Opioide, Nikotin)')}
            </text>
          </g>

          <g className="bio-pw-inspectable bio-pw-callout-disease" onClick={inspect('adhd')}>
            <rect x={panelLeft + 16} y="754" width="310" height="34" rx="3" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="0.9" />
            <text x={panelLeft + 22} y="767" fontSize="8.5" fill="#1e3a8a" fontWeight="bold">ADHD</text>
            <text x={panelLeft + 22} y="779" fontSize="7" fill="#1e3a8a">
              {t('PFC hypocatecholaminergic state · methylphenidate / amphetamine therapy',
                'PFC-Hypokatecholaminerger Zustand · Methylphenidat-/Amphetamin-Therapie')}
            </text>
          </g>

          <text x={panelLeft + 16} y="808" fontSize="7" fontStyle="italic" fill="#7c2d12">
            {t('Hyperprolactinemia: D2 block on tuberoinfundibular tract',
              'Hyperprolaktinämie: D2-Blockade im tuberoinfundibulären Trakt')}
          </text>
          <text x={panelLeft + 16} y="820" fontSize="7" fontStyle="italic" fill="#7c2d12">
            {t('Tardive dyskinesia: chronic D2 antagonism (nigrostriatal)',
              'Tardive Dyskinesie: chronische D2-Blockade (nigrostriatal)')}
          </text>
          <text x={panelLeft + 16} y="832" fontSize="7" fontStyle="italic" fill="#7c2d12">
            {t('Restless legs syndrome: dopaminergic dysregulation',
              'Restless-Legs-Syndrom: dopaminerge Dysregulation')}
          </text>
          <text x={panelLeft + 16} y="844" fontSize="7" fontStyle="italic" fill="#7c2d12">
            {t('Pituitary adenoma — bromocriptine (D2 agonist)',
              'Hypophysenadenom — Bromocriptin (D2-Agonist)')}
          </text>
          <text x={panelLeft + 16} y="856" fontSize="7" fontStyle="italic" fill="#7c2d12">
            {t('Tourette syndrome: tic disorder, antipsychotics used',
              'Tourette-Syndrom: Tic-Störung, Antipsychotika eingesetzt')}
          </text>
          <text x={panelLeft + 16} y="868" fontSize="7" fontStyle="italic" fill="#7c2d12">
            {t('Huntington: striatal MSN loss alters DA balance',
              'Huntington: Striatum-MSN-Verlust verändert DA-Balance')}
          </text>
        </g>
      </g>

      {/* ============== BOTTOM-LEFT: chemical structure ============== */}
      <g>
        <rect x="20" y="740" width="220" height="140" rx="6" fill="#fffaf0" stroke="#7c2d12" strokeWidth="1.2" strokeDasharray="3,2" />
        <text x="130" y="758" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#7c2d12">
          {t('Dopamine — chemical structure', 'Dopamin — chemische Struktur')}
        </text>
        {/* Catechol ring */}
        <g transform="translate(80 800)">
          <polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" fill="#fff" stroke="#1f2937" strokeWidth="1.2" />
          <polygon points="0,-15 13,-7 13,7 0,15 -13,7 -13,-7" fill="none" stroke="#1f2937" strokeWidth="0.6" />
          {/* Hydroxyls */}
          <text x="-26" y="-9" fontSize="9" fill="#dc2626" fontWeight="bold">HO</text>
          <text x="-26" y="14" fontSize="9" fill="#dc2626" fontWeight="bold">HO</text>
          <line x1="-17" y1="-10" x2="-22" y2="-12" stroke="#1f2937" strokeWidth="0.9" />
          <line x1="-17" y1="10" x2="-22" y2="12" stroke="#1f2937" strokeWidth="0.9" />
          {/* Ethylamine chain */}
          <line x1="17" y1="-10" x2="30" y2="-2" stroke="#1f2937" strokeWidth="0.9" />
          <line x1="30" y1="-2" x2="44" y2="6" stroke="#1f2937" strokeWidth="0.9" />
          <text x="50" y="9" fontSize="10" fill="#1d4ed8" fontWeight="bold">NH₂</text>
        </g>
        <text x="130" y="848" textAnchor="middle" fontSize="7" fill="#1f2937">
          C₈H₁₁NO₂ · MW 153.18 · pKa(NH₂) 8.93
        </text>
        <text x="130" y="858" textAnchor="middle" fontSize="7" fill="#1f2937" fontStyle="italic">
          {t('catechol + ethylamine · half-life ~1-2 min in cleft', 'Katechol + Ethylamin · HWZ ~1-2 min im Spalt')}
        </text>
        <text x="130" y="870" textAnchor="middle" fontSize="6.5" fill="#7c2d12">
          {t('does NOT cross BBB (use L-DOPA prodrug)', 'überquert BHS NICHT (L-DOPA als Prodrug)')}
        </text>
      </g>

      {/* ============== BOTTOM-CENTER: reward prediction error inset ============== */}
      <g>
        <rect x="260" y="740" width="280" height="140" rx="6" fill="#fffaf0" stroke="#15803d" strokeWidth="1.2" strokeDasharray="3,2" />
        <text x="400" y="758" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#166534">
          {t('Reward Prediction Error (Schultz, 1997)',
            'Reward Prediction Error (Schultz, 1997)')}
        </text>

        {/* Three plots */}
        <g transform="translate(280 770)">
          <text x="40" y="10" textAnchor="middle" fontSize="7" fill="#166534" fontWeight="bold">No prediction</text>
          <text x="40" y="20" textAnchor="middle" fontSize="6" fill="#166534">Reward arrives</text>
          <line x1="0" y1="48" x2="80" y2="48" stroke="#166534" strokeWidth="0.7" />
          <line x1="0" y1="28" x2="0" y2="58" stroke="#166534" strokeWidth="0.7" />
          {/* burst at reward */}
          <path d="M 0 48 L 20 48 L 24 30 L 28 48 L 30 48 L 80 48" fill="none" stroke="#166534" strokeWidth="1.4" />
          <text x="22" y="60" textAnchor="middle" fontSize="6" fill="#166534">R</text>
        </g>
        <g transform="translate(380 770)">
          <text x="40" y="10" textAnchor="middle" fontSize="7" fill="#166534" fontWeight="bold">Predicted</text>
          <text x="40" y="20" textAnchor="middle" fontSize="6" fill="#166534">Cue + reward</text>
          <line x1="0" y1="48" x2="80" y2="48" stroke="#166534" strokeWidth="0.7" />
          <line x1="0" y1="28" x2="0" y2="58" stroke="#166534" strokeWidth="0.7" />
          {/* burst at cue */}
          <path d="M 0 48 L 8 48 L 12 30 L 16 48 L 50 48 L 80 48" fill="none" stroke="#166534" strokeWidth="1.4" />
          <text x="10" y="60" textAnchor="middle" fontSize="6" fill="#166534">C</text>
          <text x="50" y="60" textAnchor="middle" fontSize="6" fill="#166534">R</text>
        </g>
        <g transform="translate(480 770)">
          <text x="40" y="10" textAnchor="middle" fontSize="7" fill="#166534" fontWeight="bold">Omission</text>
          <text x="40" y="20" textAnchor="middle" fontSize="6" fill="#166534">Cue, no R</text>
          <line x1="0" y1="48" x2="80" y2="48" stroke="#166534" strokeWidth="0.7" />
          <line x1="0" y1="28" x2="0" y2="58" stroke="#166534" strokeWidth="0.7" />
          {/* burst at cue, dip at expected R */}
          <path d="M 0 48 L 8 48 L 12 32 L 16 48 L 48 48 L 50 60 L 56 60 L 60 48 L 80 48" fill="none" stroke="#dc2626" strokeWidth="1.4" />
          <text x="10" y="64" textAnchor="middle" fontSize="6" fill="#166534">C</text>
          <text x="55" y="74" textAnchor="middle" fontSize="6" fill="#dc2626">dip</text>
        </g>

        <text x="400" y="868" textAnchor="middle" fontSize="6.5" fontStyle="italic" fill="#166534">
          {t('Phasic VTA burst signals δ = R − V; basis of TD learning',
            'Phasischer VTA-Burst kodiert δ = R − V; Grundlage des TD-Lernens')}
        </text>
      </g>

      {/* ============== BOTTOM-CENTER-RIGHT: tonic vs phasic ============== */}
      <g>
        <rect x="560" y="740" width="220" height="140" rx="6" fill="#fffaf0" stroke="#1e3a8a" strokeWidth="1.2" strokeDasharray="3,2" />
        <text x="670" y="758" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e3a8a">
          {t('Tonic vs Phasic firing', 'Tonisches vs phasisches Feuern')}
        </text>
        <text x="580" y="775" fontSize="7" fill="#1e3a8a">
          {t('Tonic: 1-5 Hz baseline → ambient DA ~5-50 nM',
            'Tonisch: 1-5 Hz Grundlinie → Umgebungs-DA ~5-50 nM')}
        </text>
        <text x="580" y="788" fontSize="7" fill="#1e3a8a">
          {t('Phasic: 15-30 Hz bursts → cleft DA → low μM',
            'Phasisch: 15-30 Hz Bursts → Spalt-DA → niedrige μM')}
        </text>
        {/* Mini trace */}
        <g transform="translate(575 800)">
          <line x1="0" y1="40" x2="190" y2="40" stroke="#1e3a8a" strokeWidth="0.7" />
          {/* tonic spikes */}
          {[10, 30, 50, 70, 95, 120, 150, 175].map((x, i) => (
            <line key={`t-${i}`} x1={x} y1="32" x2={x} y2="40" stroke="#1e3a8a" strokeWidth="0.9" />
          ))}
          {/* phasic burst */}
          {[100, 105, 109, 113, 117, 122].map((x, i) => (
            <line key={`p-${i}`} x1={x} y1="22" x2={x} y2="40" stroke="#dc2626" strokeWidth="1.2" />
          ))}
          <text x="0" y="55" fontSize="6" fill="#1e3a8a">tonic</text>
          <text x="100" y="20" fontSize="6" fill="#dc2626">phasic burst</text>
        </g>
        <text x="670" y="868" textAnchor="middle" fontSize="6.5" fill="#1e3a8a" fontStyle="italic">
          {t('Tonic: D2 high-affinity · Phasic: D1 low-affinity', 'Tonisch: D2 hochaffin · Phasisch: D1 niedrigaffin')}
        </text>
      </g>

      {/* ============== BOTTOM-RIGHT: clinical summary ============== */}
      <g>
        <rect x="800" y="740" width="240" height="140" rx="6" fill="#fffaf0" stroke="#7c2d12" strokeWidth="1.2" strokeDasharray="3,2" />
        <text x="920" y="758" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#7c2d12">
          {t('Clinical pearls', 'Klinische Merksätze')}
        </text>
        <text x="810" y="774" fontSize="7" fill="#7c2d12">
          • {t('PD: L-DOPA + carbidopa is gold standard', 'PD: L-DOPA + Carbidopa ist Goldstandard')}
        </text>
        <text x="810" y="786" fontSize="7" fill="#7c2d12">
          • {t('SNc neuron loss seen on DAT-SPECT scan', 'SNc-Verlust im DAT-SPECT sichtbar')}
        </text>
        <text x="810" y="798" fontSize="7" fill="#7c2d12">
          • {t('Antipsychotics raise prolactin (D2 block)', 'Antipsychotika ↑ Prolaktin (D2-Blockade)')}
        </text>
        <text x="810" y="810" fontSize="7" fill="#7c2d12">
          • {t('Stimulants paradoxically calm in ADHD', 'Stimulanzien wirken paradox bei ADHS beruhigend')}
        </text>
        <text x="810" y="822" fontSize="7" fill="#7c2d12">
          • {t('Cocaine elevates DA; reinforces NAc reward', 'Kokain erhöht DA; verstärkt NAc-Belohnung')}
        </text>
        <text x="810" y="834" fontSize="7" fill="#7c2d12">
          • {t('MPTP exposure → parkinsonism (frozen addicts)',
            'MPTP-Exposition → Parkinsonismus')}
        </text>
        <text x="810" y="846" fontSize="7" fill="#7c2d12">
          • {t('VMAT2 inhibitors: tetrabenazine (chorea)', 'VMAT2-Inhibitoren: Tetrabenazin (Chorea)')}
        </text>
        <text x="810" y="858" fontSize="7" fill="#7c2d12">
          • {t('Dopamine agonists: pramipexole, ropinirole (PD)', 'DA-Agonisten: Pramipexol, Ropinirol (PD)')}
        </text>
        <text x="810" y="870" fontSize="7" fill="#7c2d12">
          • {t('Catechol motif → COMT/MAO substrate susceptibility',
            'Katecholmotiv → COMT/MAO-Substratempfindlichkeit')}
        </text>
      </g>

      {/* ============== Membrane bilayer markers (decorative) ============== */}
      <g pointerEvents="none" opacity="0.6">
        {Array.from({ length: 50 }).map((_, i) => (
          <circle key={`pl-pre-${i}`} cx={presynLeft + 30 + i * 19} cy={boutonBot - 2} r="2" fill="#9a4031" />
        ))}
        {Array.from({ length: 40 }).map((_, i) => (
          <circle key={`pl-post-${i}`} cx={spineLeft + 20 + i * 18} cy={spineTop + 2} r="2" fill="#475569" />
        ))}
      </g>

      {/* ============== Pharmacology highlight markers (red dots on DAT, VMAT2 etc.) ============== */}
      <g pointerEvents="none">
        {/* Cocaine on DAT */}
        <circle cx="201" cy="386" r="6" fill="#dc2626" opacity="0.85" />
        <text x="201" y="389" textAnchor="middle" fontSize="6" fill="#fff" fontWeight="bold">×</text>
        <text x="120" y="386" textAnchor="end" fontSize="7" fill="#7f1d1d" fontWeight="bold" fontStyle="italic">
          cocaine →
        </text>
        {/* Amphetamine on VMAT2 */}
        <circle cx="328" cy="120" r="6" fill="#dc2626" opacity="0.85" />
        <text x="328" y="123" textAnchor="middle" fontSize="6" fill="#fff" fontWeight="bold">×</text>
        <text x="392" y="120" fontSize="7" fill="#7f1d1d" fontWeight="bold" fontStyle="italic">
          ← amphetamine
        </text>
        {/* Haloperidol on D2 (post-syn) */}
        <circle cx="642" cy={spineTop + 26} r="6" fill="#dc2626" opacity="0.85" />
        <text x="642" y={spineTop + 29} textAnchor="middle" fontSize="6" fill="#fff" fontWeight="bold">×</text>
        <text x="556" y={spineTop + 26} fontSize="7" fill="#7f1d1d" fontWeight="bold" fontStyle="italic">
          haloperidol →
        </text>
        {/* MAO-B on selegiline */}
        <circle cx="103" cy="320" r="6" fill="#dc2626" opacity="0.85" />
        <text x="103" y="323" textAnchor="middle" fontSize="6" fill="#fff" fontWeight="bold">×</text>
      </g>

      {/* ============== Astrocyte (decorative, top-right of bouton) ============== */}
      <g className="bio-pw-inspectable" onClick={inspect('astrocyte')}>
        <path d="M 920 100 Q 940 80 970 90 Q 1000 100 1010 130 Q 1010 160 980 170 Q 950 180 935 160 Q 920 130 920 100 Z"
          fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.2" opacity="0.7" />
        <text x="965" y="135" textAnchor="middle" fontSize="8" fill="#0c4a6e" fontWeight="bold">Astrocyte</text>
        <text x="965" y="148" textAnchor="middle" fontSize="6" fill="#0c4a6e" fontStyle="italic">
          {t('GLT, GLAST · K⁺ buffer', 'GLT, GLAST · K⁺-Puffer')}
        </text>
      </g>

      {/* ============== Legend / key (bottom strip) ============== */}
      <g pointerEvents="none">
        <rect x="20" y="892" width="1020" height="6" fill="#fde68a" opacity="0.4" />
        <text x="540" y="889" textAnchor="middle" fontSize="6.5" fill="#7c2d12" fontStyle="italic">
          {t('Click any glyph to inspect — receptors, transporters, enzymes, drugs and diseases are wired',
            'Glyph anklicken zum Inspizieren — Rezeptoren, Transporter, Enzyme, Medikamente und Krankheiten sind verlinkt')}
        </text>
      </g>

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(DopamineDetailLayout);
