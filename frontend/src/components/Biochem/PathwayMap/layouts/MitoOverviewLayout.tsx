import type { Hotspot, HotspotAction } from '../../../../types/pathway';
import HotspotLayer from '../HotspotLayer';
import { useLang } from '../../../../i18n/LanguageContext';

interface Props {
  hotspots: Hotspot[];
  onHotspotAction: (action: HotspotAction) => void;
  onInspect: (id: string) => void;
}

/**
 * Stage 1 — schoolbook-style mitochondrion cross-section, fully detailed,
 * with every visible element clickable for inspection.
 */
export default function MitoOverviewLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  const shelves: Array<{ x: number; y: number; w: number; h: number }> = [
    { x: 155, y: 135, w: 690, h: 22 },
    { x: 135, y: 180, w: 730, h: 22 },
    { x: 120, y: 225, w: 760, h: 22 },
    { x: 115, y: 270, w: 770, h: 22 },
    { x: 115, y: 315, w: 770, h: 22 },
    { x: 120, y: 360, w: 760, h: 22 },
    { x: 135, y: 405, w: 730, h: 22 },
    { x: 155, y: 450, w: 690, h: 22 },
  ];

  const vdacAngles = [
    -Math.PI * 0.45, -Math.PI * 0.30, -Math.PI * 0.15,
    -Math.PI * 0.55, -Math.PI * 0.70, -Math.PI * 0.85,
    Math.PI * 0.15, Math.PI * 0.30, Math.PI * 0.45,
    Math.PI * 0.55, Math.PI * 0.70, Math.PI * 0.85,
    Math.PI, 0,
  ];
  const vdacPoints = vdacAngles.map((th) => ({
    x: 500 + 454 * Math.cos(th),
    y: 300 + 241 * Math.sin(th),
    rot: (th * 180) / Math.PI + 90,
  }));

  return (
    <svg
      className="bio-pw-svg"
      viewBox="0 0 1000 620"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Cytosol label */}
      <text x="40" y="22" className="bio-pw-mito-cytosol-label">
        {t('Cytosol', 'Zytosol')}
      </text>
      <text x="40" y="40" className="bio-pw-mito-cytosol-sub">
        {t('(outside the mitochondrion)', '(ausserhalb des Mitochondriums)')}
      </text>

      {/* Compartment fills (background only) */}
      <ellipse cx="500" cy="300" rx="455" ry="240" className="bio-pw-mito-ims-fill" />
      <ellipse cx="500" cy="300" rx="430" ry="225" className="bio-pw-mito-matrix-fill" />

      {/* Outer membrane (clickable) */}
      <g className="bio-pw-inspectable" onClick={inspect('outer-membrane')}>
        <ellipse cx="500" cy="300" rx="460" ry="245" className="bio-pw-mito-outer-edge" />
        <ellipse cx="500" cy="300" rx="448" ry="237" className="bio-pw-mito-outer-edge" />
      </g>

      {/* TOM complex on outer membrane (Translocase of Outer Membrane) */}
      <g className="bio-pw-mito-tom" pointerEvents="none">
        {[-Math.PI * 0.20, -Math.PI * 0.65, Math.PI * 0.20, Math.PI * 0.65, Math.PI * 0.95].map((th, i) => {
          const x = 500 + 460 * Math.cos(th);
          const y = 300 + 244 * Math.sin(th);
          const rot = (th * 180) / Math.PI + 90;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
              <rect x="-3" y="-7" width="6" height="14" rx="1.5" />
              <line x1="-3" y1="0" x2="3" y2="0" stroke="#3a2e1f" strokeWidth="0.7" />
            </g>
          );
        })}
        <text x="170" y="125" textAnchor="end" className="bio-pw-mito-tom-label">
          {t('TOM complex', 'TOM-Komplex')}
        </text>
        <line x1="172" y1="120" x2="245" y2="100" stroke="#6b3a1a" strokeWidth="0.8" />
      </g>

      {/* VDAC porins (each clickable) */}
      <g className="bio-pw-mito-vdac">
        {vdacPoints.map((p, i) => (
          <g
            key={i}
            className="bio-pw-inspectable"
            transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}
            onClick={inspect('vdac')}
          >
            <rect x="-4" y="-9" width="8" height="18" rx="1.5" />
            <line x1="-4" y1="-3" x2="4" y2="-3" />
            <line x1="-4" y1="3" x2="4" y2="3" />
          </g>
        ))}
      </g>

      {/* Inner boundary membrane (clickable) */}
      <g className="bio-pw-inspectable" onClick={inspect('inner-membrane')}>
        <ellipse cx="500" cy="300" rx="430" ry="225" className="bio-pw-mito-inner-edge" />
      </g>

      {/* Cristae shelves (each clickable → inner-membrane) */}
      <g className="bio-pw-mito-cristae-stack">
        {shelves.map((s, i) => (
          <g key={i} className="bio-pw-inspectable" onClick={inspect('inner-membrane')}>
            <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={s.h / 2} />
          </g>
        ))}
      </g>

      {/* Crista junction necks (clickable) */}
      <g className="bio-pw-mito-crista-neck">
        {shelves.map((s, i) => (
          <g key={i} className="bio-pw-inspectable" onClick={inspect('crista-junction')}>
            <line x1={s.x - 8} y1={s.y + s.h / 2} x2={s.x} y2={s.y + s.h / 2} />
            <line x1={s.x + s.w} y1={s.y + s.h / 2} x2={s.x + s.w + 8} y2={s.y + s.h / 2} />
          </g>
        ))}
      </g>

      {/* MICOS protein dots at crista junctions (Mitochondrial Contact Site & Cristae Org. System) */}
      <g className="bio-pw-mito-micos" pointerEvents="none">
        {shelves.map((s, i) => (
          <g key={i}>
            <circle cx={s.x - 4} cy={s.y + s.h / 2} r="1.6" />
            <circle cx={s.x + s.w + 4} cy={s.y + s.h / 2} r="1.6" />
          </g>
        ))}
      </g>

      {/* Cardiolipin highlights inside cristae shelves */}
      <g className="bio-pw-mito-cardiolipin" pointerEvents="none">
        {shelves.flatMap((s, i) => {
          const ys = [s.y + s.h * 0.3, s.y + s.h * 0.7];
          const xs = Array.from({ length: 6 }).map(
            (_, k) => s.x + (s.w * (k + 1)) / 7,
          );
          return ys.flatMap((cy, j) =>
            xs.map((cx, k) => (
              <circle key={`${i}-${j}-${k}`} cx={cx} cy={cy} r="0.9" />
            )),
          );
        })}
      </g>

      {/* ATP synthase F1 knobs (each clickable → complex-v) */}
      <g className="bio-pw-mito-atp-knobs">
        {shelves.map((s, i) => {
          const isTopHalf = i < shelves.length / 2;
          const stalkY1 = isTopHalf ? s.y + s.h : s.y;
          const stalkY2 = isTopHalf ? s.y + s.h + 5 : s.y - 5;
          const knobY = isTopHalf ? s.y + s.h + 8 : s.y - 8;
          const count = 7;
          return (
            <g key={i}>
              {Array.from({ length: count }).map((_, k) => {
                const x = s.x + (s.w * (k + 1)) / (count + 1);
                return (
                  <g key={k} className="bio-pw-inspectable" onClick={inspect('complex-v')}>
                    <line x1={x} y1={stalkY1} x2={x} y2={stalkY2} />
                    <circle cx={x} cy={knobY} r="2.6" />
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>

      {/* Matrix decorations */}
      <g className="bio-pw-mito-matrix-deco">
        {/* Ribosomes */}
        {[
          [220, 166], [350, 166], [560, 166], [690, 166],
          [240, 256], [410, 256], [570, 256], [780, 256],
          [180, 346], [280, 346], [560, 346], [730, 346],
          [320, 436], [540, 436], [700, 436],
          [240, 481], [640, 481],
        ].map(([cx, cy], i) => (
          <g key={i} className="bio-pw-inspectable" onClick={inspect('mito-ribosome')}>
            <circle className="bio-pw-mito-ribo" cx={cx} cy={cy} r="3" />
            <circle className="bio-pw-mito-ribo-hover" cx={cx} cy={cy} r="9" />
          </g>
        ))}

        {/* mtDNA */}
        <g className="bio-pw-inspectable" onClick={inspect('mtdna')} transform="translate(740 391)">
          <ellipse className="bio-pw-mito-mtdna" rx="22" ry="12" />
          <ellipse className="bio-pw-mito-mtdna-inner" rx="14" ry="6" />
          <line x1="-18" y1="-7" x2="-15" y2="-4" className="bio-pw-mito-mtdna-tick" />
          <line x1="-8" y1="-9" x2="-6" y2="-5" className="bio-pw-mito-mtdna-tick" />
          <line x1="6" y1="-9" x2="8" y2="-5" className="bio-pw-mito-mtdna-tick" />
          <line x1="14" y1="-7" x2="16" y2="-3" className="bio-pw-mito-mtdna-tick" />
          <line x1="18" y1="3" x2="14" y2="6" className="bio-pw-mito-mtdna-tick" />
          <line x1="-12" y1="6" x2="-9" y2="9" className="bio-pw-mito-mtdna-tick" />
        </g>

        {/* Matrix granules */}
        {[
          { cx: 290, cy: 481, r: 6 },
          { cx: 450, cy: 481, r: 5 },
          { cx: 180, cy: 256, r: 5 },
          { cx: 820, cy: 436, r: 5 },
          { cx: 385, cy: 391, r: 4 },
        ].map((g, i) => (
          <g key={i} className="bio-pw-inspectable" onClick={inspect('matrix-granule')}>
            <circle className="bio-pw-mito-granule" cx={g.cx} cy={g.cy} r={g.r} />
          </g>
        ))}

        {/* Krebs cycle enzyme cluster */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('krebs-cluster')}
          transform="translate(490 481)"
        >
          <g className="bio-pw-mito-krebs-cluster">
            <circle cx="-10" cy="0" r="3" />
            <circle cx="0" cy="-4" r="3" />
            <circle cx="8" cy="3" r="3" />
            <circle cx="-3" cy="6" r="3" />
            <circle cx="14" cy="-2" r="3" />
          </g>
        </g>

        <g className="bio-pw-mito-protein">
          <circle cx="380" cy="346" r="2.5" />
          <circle cx="620" cy="391" r="2.5" />
          <circle cx="850" cy="346" r="2.5" />
          <circle cx="160" cy="436" r="2.5" />
          <circle cx="400" cy="211" r="2.5" />
        </g>
      </g>

      {/* Phospholipid bilayer callout (clickable) */}
      <g
        className="bio-pw-inspectable bio-pw-mito-bilayer-callout"
        transform="translate(805 8)"
        onClick={inspect('phospholipid-bilayer')}
      >
        <line x1="60" y1="90" x2="20" y2="100" className="bio-pw-mito-callout-line" />
        <rect x="-10" y="0" width="180" height="80" rx="6" className="bio-pw-mito-callout-frame" />
        <text x="80" y="14" textAnchor="middle" className="bio-pw-mito-callout-title">
          {t('Phospholipid bilayer', 'Phospholipid-Doppelschicht')}
        </text>
        <g className="bio-pw-mito-pl-row">
          {[20, 40, 60, 80, 100, 120, 140].map((cx) => (
            <g key={`o${cx}`}>
              <circle cx={cx} cy="32" r="5" className="bio-pw-mito-pl-head" />
              <path d={`M ${cx - 2} 36 q 1 6 -1 12 q -1 6 1 12`} className="bio-pw-mito-pl-tail" />
              <path d={`M ${cx + 2} 36 q -1 6 1 12 q 1 6 -1 12`} className="bio-pw-mito-pl-tail" />
            </g>
          ))}
        </g>
        <g className="bio-pw-mito-pl-row">
          {[20, 40, 60, 80, 100, 120, 140].map((cx) => (
            <g key={`i${cx}`}>
              <circle cx={cx} cy="68" r="5" className="bio-pw-mito-pl-head" />
              <path d={`M ${cx - 2} 64 q 1 -6 -1 -12 q -1 -6 1 -12`} className="bio-pw-mito-pl-tail" />
              <path d={`M ${cx + 2} 64 q -1 -6 1 -12 q 1 -6 -1 -12`} className="bio-pw-mito-pl-tail" />
            </g>
          ))}
        </g>
      </g>

      {/* Leader-line labels — many clickable */}
      <g className="bio-pw-mito-leader">
        <g className="bio-pw-inspectable" onClick={inspect('outer-membrane')}>
          <line x1="500" y1="55" x2="500" y2="35" />
          <circle cx="500" cy="55" r="2.5" />
          <text x="500" y="25" textAnchor="middle">
            {t('Outer membrane', 'Aeussere Membran')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('vdac')}>
          <line x1="800" y1="105" x2="870" y2="135" />
          <circle cx="800" cy="105" r="2.5" />
          <text x="875" y="132" textAnchor="start">VDAC / Porin</text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('ims')}>
          <line x1="180" y1="65" x2="120" y2="40" />
          <circle cx="180" cy="65" r="2.5" />
          <text x="115" y="32" textAnchor="end">
            {t('Intermembrane space', 'Intermembranraum')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('inner-membrane')}>
          <line x1="80" y1="225" x2="22" y2="225" />
          <circle cx="80" cy="225" r="2.5" />
          <text x="20" y="215" textAnchor="end">
            {t('Inner boundary membrane', 'Innere Grenz-Membran')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('inner-membrane')}>
          <line x1="120" y1="316" x2="22" y2="370" />
          <circle cx="120" cy="316" r="2.5" />
          <text x="20" y="385" textAnchor="end">Cristae</text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('crista-junction')}>
          <line x1="113" y1="270" x2="22" y2="270" />
          <circle cx="113" cy="270" r="2.5" />
          <text x="20" y="260" textAnchor="end">
            {t('Crista junction', 'Cristae-Junction')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('complex-v')}>
          <line x1="430" y1="338" x2="500" y2="595" />
          <circle cx="430" cy="338" r="2.5" />
          <text x="500" y="610" textAnchor="middle">
            {t('ATP synthase (F₁ head)', 'ATP-Synthase (F₁-Kopf)')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('matrix')}>
          <line x1="320" y1="481" x2="240" y2="560" />
          <circle cx="320" cy="481" r="2.5" />
          <text x="235" y="575" textAnchor="end">Matrix</text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('mito-ribosome')}>
          <line x1="220" y1="166" x2="140" y2="120" />
          <circle cx="220" cy="166" r="2.5" />
          <text x="135" y="115" textAnchor="end">
            {t('Mito-Ribosomes (55S)', 'Mito-Ribosomen (55S)')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('mtdna')}>
          <line x1="760" y1="391" x2="940" y2="430" />
          <circle cx="760" cy="391" r="2.5" />
          <text x="940" y="424" textAnchor="end">
            {t('mtDNA (16.6 kb)', 'mtDNA (16.6 kb)')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('matrix-granule')}>
          <line x1="290" y1="481" x2="180" y2="565" />
          <circle cx="290" cy="481" r="2.5" />
          <text x="175" y="580" textAnchor="end">
            {t('Matrix granule (Ca²⁺/Pᵢ)', 'Matrix-Granulum (Ca²⁺/Pᵢ)')}
          </text>
        </g>

        <g className="bio-pw-inspectable" onClick={inspect('krebs-cluster')}>
          <line x1="490" y1="481" x2="700" y2="565" />
          <circle cx="490" cy="481" r="2.5" />
          <text x="708" y="580" textAnchor="start">
            {t('Krebs / TCA enzymes', 'Citratzyklus-Enzyme')}
          </text>
        </g>

        {/* MICOS leader */}
        <g pointerEvents="none">
          <line x1="115" y1="258" x2="40" y2="318" stroke="#6b3a1a" strokeWidth="0.8" />
          <text x="38" y="332" textAnchor="end" className="bio-pw-mito-micos-label">
            MICOS
          </text>
          <text x="38" y="345" textAnchor="end" className="bio-pw-mito-micos-label">
            {t('(crista organisers)', '(Cristae-Organisator)')}
          </text>
        </g>
        {/* Cardiolipin leader */}
        <g pointerEvents="none">
          <line x1="500" y1="225" x2="500" y2="100" stroke="#6b3a1a" strokeWidth="0.8" />
          <text x="500" y="92" textAnchor="middle" className="bio-pw-mito-cardiolipin-label">
            {t('Cardiolipin (in cristae)', 'Cardiolipin (in Cristae)')}
          </text>
        </g>
      </g>

      {/* === ER-mitochondria contact site (MAM) === */}
      <g pointerEvents="none">
        <ellipse
          cx="170"
          cy="540"
          rx="180"
          ry="42"
          fill="none"
          stroke="#6e3b1f"
          strokeWidth="0.9"
          strokeDasharray="4 3"
          opacity="0.55"
        />
        <text
          x="60"
          y="588"
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontSize="11"
          fill="#3a2e1f"
        >
          {t('ER (MAM contact site)', 'ER (MAM-Kontaktstelle)')}
        </text>
        <text
          x="60"
          y="601"
          fontFamily="Georgia, serif"
          fontSize="9"
          fill="#6e3b1f"
        >
          {t('Ca²⁺ & lipid transfer', 'Ca²⁺- & Lipid-Transfer')}
        </text>
        {/* tethering hash marks between ER and OM */}
        {[ -0.85, -0.78, -0.72, -0.66 ].map((th, i) => {
          const x1 = 500 + 460 * Math.cos(Math.PI * th);
          const y1 = 300 + 245 * Math.sin(Math.PI * th);
          const x2 = 500 + 495 * Math.cos(Math.PI * th);
          const y2 = 300 + 290 * Math.sin(Math.PI * th);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#6e3b1f"
              strokeWidth="0.7"
              strokeDasharray="2 2"
              opacity="0.7"
            />
          );
        })}
      </g>

      {/* === TIM22 / TIM23 translocases on inner boundary membrane === */}
      <g pointerEvents="none">
        {[
          { th: -0.40, label: 'TIM23' },
          { th: -0.10, label: 'TIM22' },
          { th: 0.18, label: 'TIM23' },
          { th: 0.55, label: 'TIM22' },
          { th: 0.92, label: 'TIM23' },
        ].map((p, i) => {
          const x = 500 + 430 * Math.cos(Math.PI * p.th);
          const y = 300 + 225 * Math.sin(Math.PI * p.th);
          const rot = (p.th * 180) + 90;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
              <rect
                x="-3"
                y="-6"
                width="6"
                height="12"
                rx="1"
                fill="#fbe6c2"
                stroke="#3a2e1f"
                strokeWidth="0.7"
              />
              <line x1="-3" y1="-1.5" x2="3" y2="-1.5" stroke="#3a2e1f" strokeWidth="0.5" />
              <line x1="-3" y1="1.5" x2="3" y2="1.5" stroke="#3a2e1f" strokeWidth="0.5" />
            </g>
          );
        })}
        <text
          x="940"
          y="195"
          textAnchor="end"
          fontFamily="Georgia, serif"
          fontSize="10"
          fontStyle="italic"
          fill="#3a2e1f"
        >
          TIM22 / TIM23
        </text>
        <text
          x="940"
          y="208"
          textAnchor="end"
          fontFamily="Georgia, serif"
          fontSize="9"
          fill="#6e3b1f"
        >
          {t('(inner-membrane import)', '(Innenmembran-Import)')}
        </text>
        <line x1="935" y1="200" x2="868" y2="218" stroke="#6e3b1f" strokeWidth="0.7" />
      </g>

      {/* === Drp1 / Mfn1-2 fission & fusion sites on OM === */}
      <g pointerEvents="none">
        {/* Drp1 ring (fission, top-left) */}
        <g transform="translate(220 80)">
          {Array.from({ length: 8 }).map((_, k) => {
            const a = (k / 8) * Math.PI * 2;
            return (
              <circle
                key={k}
                cx={Math.cos(a) * 7}
                cy={Math.sin(a) * 4}
                r="1.4"
                fill="#6e3b1f"
              />
            );
          })}
          <text
            x="0"
            y="-10"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="9"
            fontStyle="italic"
            fill="#3a2e1f"
          >
            Drp1 ({t('fission', 'Spaltung')})
          </text>
        </g>
        {/* Mfn1/2 (fusion, bottom-right) */}
        <g transform="translate(820 525)">
          <path
            d="M -8 0 q 4 -6 8 0 q 4 6 8 0"
            fill="none"
            stroke="#4a6b34"
            strokeWidth="1.4"
          />
          <circle cx="-8" cy="0" r="1.6" fill="#4a6b34" />
          <circle cx="8" cy="0" r="1.6" fill="#4a6b34" />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="9"
            fontStyle="italic"
            fill="#3a2e1f"
          >
            Mfn1/2 ({t('fusion', 'Fusion')})
          </text>
        </g>
      </g>

      {/* === Bax / Bak hint on outer membrane (apoptosis pore) === */}
      <g pointerEvents="none" transform="translate(905 380)">
        <circle r="6" fill="none" stroke="#b53f3f" strokeWidth="0.9" strokeDasharray="2 1.5" />
        <circle r="2.2" fill="#b53f3f" opacity="0.55" />
        <text
          x="14"
          y="-4"
          fontFamily="Georgia, serif"
          fontSize="9"
          fontStyle="italic"
          fill="#b53f3f"
        >
          Bax / Bak
        </text>
        <text
          x="14"
          y="6"
          fontFamily="Georgia, serif"
          fontSize="8"
          fill="#6e3b1f"
        >
          {t('(apoptosis pore)', '(Apoptose-Pore)')}
        </text>
      </g>

      {/* === Nucleoid (TFAM-bound) outline around mtDNA === */}
      <g pointerEvents="none" transform="translate(740 391)">
        <ellipse
          rx="34"
          ry="20"
          fill="none"
          stroke="#6e3b1f"
          strokeWidth="0.7"
          strokeDasharray="2 2"
          opacity="0.7"
        />
        {/* TFAM dots beading around */}
        {Array.from({ length: 10 }).map((_, k) => {
          const a = (k / 10) * Math.PI * 2;
          return (
            <circle
              key={k}
              cx={Math.cos(a) * 34}
              cy={Math.sin(a) * 20}
              r="1.2"
              fill="#7a5b8a"
            />
          );
        })}
        <text
          x="0"
          y="-26"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="8"
          fontStyle="italic"
          fill="#6e3b1f"
        >
          {t('Nucleoid (TFAM)', 'Nukleoid (TFAM)')}
        </text>
      </g>

      {/* === Cytochrome c floating dots inside two cristae lumens === */}
      <g pointerEvents="none">
        {[
          { y: shelves[2].y + shelves[2].h / 2, xs: [320, 360, 410, 470, 520, 600, 680] },
          { y: shelves[5].y + shelves[5].h / 2, xs: [260, 320, 400, 480, 560, 640, 720] },
        ].map((row, i) => (
          <g key={i}>
            {row.xs.map((cx, k) => (
              <circle
                key={k}
                cx={cx}
                cy={row.y}
                r="1.4"
                fill="#d27a3a"
                opacity="0.85"
              />
            ))}
          </g>
        ))}
        <text
          x="200"
          y="214"
          fontFamily="Georgia, serif"
          fontSize="8"
          fontStyle="italic"
          fill="#d27a3a"
        >
          cyt-c {t('pool', 'Pool')}
        </text>
      </g>

      {/* === Faint cristae lumen shading (3D depth) === */}
      <g pointerEvents="none" opacity="0.18">
        {shelves.map((s, i) => (
          <rect
            key={i}
            x={s.x + 4}
            y={s.y + s.h - 3}
            width={s.w - 8}
            height="3"
            fill="#6e3b1f"
            rx="1.5"
          />
        ))}
      </g>

      {/* === HSP60 chaperone marker in matrix === */}
      <g pointerEvents="none" transform="translate(150 393)">
        {/* Heptameric ring suggestion */}
        {Array.from({ length: 7 }).map((_, k) => {
          const a = (k / 7) * Math.PI * 2;
          return (
            <circle
              key={k}
              cx={Math.cos(a) * 5}
              cy={Math.sin(a) * 5}
              r="1.8"
              fill="#88a23a"
              stroke="#3a2e1f"
              strokeWidth="0.4"
            />
          );
        })}
        <text
          x="12"
          y="-8"
          textAnchor="start"
          fontFamily="Georgia, serif"
          fontSize="9"
          fontStyle="italic"
          fill="#3a2e1f"
        >
          HSP60
        </text>
        <text
          x="12"
          y="1"
          textAnchor="start"
          fontFamily="Georgia, serif"
          fontSize="7.5"
          fill="#6e3b1f"
        >
          {t('(chaperonin)', '(Chaperonin)')}
        </text>
        <line x1="6" y1="-6" x2="2" y2="-2" stroke="#6e3b1f" strokeWidth="0.6" />
      </g>

      {/* === β-oxidation tag in matrix === */}
      <g pointerEvents="none" transform="translate(610 213)">
        <rect
          x="-44"
          y="-10"
          width="88"
          height="20"
          rx="3"
          fill="#fbe6c2"
          stroke="#3a2e1f"
          strokeWidth="0.7"
          opacity="0.9"
        />
        <text
          x="0"
          y="-1"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="8.5"
          fontStyle="italic"
          fill="#3a2e1f"
        >
          β-Oxidation
        </text>
        <text
          x="0"
          y="8"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="7.5"
          fill="#6e3b1f"
        >
          {t('Fatty acids → Acetyl-CoA', 'Fettsäuren → Acetyl-CoA')}
        </text>
      </g>

      {/* === TCA wedge: pyruvate → acetyl-CoA → Krebs (PDH) === */}
      <g pointerEvents="none">
        {/* Pyruvate molecule */}
        <g transform="translate(380 545)">
          <circle r="6" fill="#f4d35e" stroke="#3a2e1f" strokeWidth="0.8" />
          <text
            x="0"
            y="2"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="7"
            fill="#3a2e1f"
          >
            Pyr
          </text>
          <text
            x="0"
            y="18"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="8"
            fontStyle="italic"
            fill="#3a2e1f"
          >
            Pyruvat
          </text>
        </g>
        {/* Arrow with PDH label */}
        <path
          d="M 392 540 q 30 -18 70 -38"
          fill="none"
          stroke="#6e3b1f"
          strokeWidth="1.2"
          markerEnd="url(#mito-arrow-pdh)"
        />
        <defs>
          <marker
            id="mito-arrow-pdh"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#6e3b1f" />
          </marker>
        </defs>
        <text
          x="430"
          y="513"
          fontFamily="Georgia, serif"
          fontSize="9"
          fontStyle="italic"
          fill="#6e3b1f"
        >
          PDH
        </text>
        <text
          x="430"
          y="524"
          fontFamily="Georgia, serif"
          fontSize="8"
          fill="#3a2e1f"
        >
          {t('+ CoA, − CO₂', '+ CoA, − CO₂')}
        </text>
        {/* Acetyl-CoA → Krebs */}
        <path
          d="M 470 498 q 12 -10 18 -16"
          fill="none"
          stroke="#6e3b1f"
          strokeWidth="1"
          markerEnd="url(#mito-arrow-pdh)"
        />
        <text
          x="475"
          y="494"
          fontFamily="Georgia, serif"
          fontSize="8"
          fontStyle="italic"
          fill="#3a2e1f"
        >
          Acetyl-CoA
        </text>
      </g>

      {/* === Matrix density caption === */}
      <g pointerEvents="none" transform="translate(500 297)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="8.5"
          fontStyle="italic"
          fill="#6e3b1f"
          opacity="0.85"
        >
          {t('~500 mg/mL Enzyme · 50% Protein', '~500 mg/mL Enzyme · 50% Protein')}
        </text>
      </g>

      {/* === ATP-yield total box === */}
      <g pointerEvents="none" transform="translate(880 545)">
        <rect
          x="-90"
          y="-22"
          width="180"
          height="42"
          rx="4"
          fill="#fbe6c2"
          stroke="#3a2e1f"
          strokeWidth="0.9"
        />
        <text
          x="0"
          y="-7"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="11"
          fontStyle="italic"
          fill="#3a2e1f"
        >
          {t('Glucose → ~30 ATP', 'Glukose → ~30 ATP')}
        </text>
        <text
          x="0"
          y="6"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="8"
          fill="#6e3b1f"
        >
          {t('(complete aerobic oxidation)', '(vollständige aerobe Oxidation)')}
        </text>
        <text
          x="0"
          y="16"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="7.5"
          fill="#4a6b34"
        >
          {t('2 Glycolysis + 2 PDH + 6 TCA + 26 OxPhos', '2 Glykolyse + 2 PDH + 6 TCA + 26 OxPhos')}
        </text>
      </g>

      {/* === Cytosol vs Mitochondrium comparison call-out === */}
      <g pointerEvents="none" transform="translate(20 470)">
        <rect
          x="0"
          y="0"
          width="155"
          height="62"
          rx="3"
          fill="none"
          stroke="#3a2e1f"
          strokeWidth="0.7"
          strokeDasharray="3 2"
          opacity="0.75"
        />
        <text
          x="78"
          y="13"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="9"
          fontStyle="italic"
          fill="#3a2e1f"
        >
          {t('Cytosol vs Mitochondrium', 'Zytosol vs Mitochondrium')}
        </text>
        <text x="6" y="26" fontFamily="Georgia, serif" fontSize="8" fill="#6e3b1f">
          {t('• Glycolysis → Pyruvate', '• Glykolyse → Pyruvat')}
        </text>
        <text x="6" y="37" fontFamily="Georgia, serif" fontSize="8" fill="#4a6b34">
          {t('• TCA + ETC + OxPhos', '• TCA + ETC + OxPhos')}
        </text>
        <text x="6" y="48" fontFamily="Georgia, serif" fontSize="8" fill="#6e3b1f">
          {t('• 2 ATP (substrate-level)', '• 2 ATP (Substrat-Phosphor.)')}
        </text>
        <text x="6" y="58" fontFamily="Georgia, serif" fontSize="8" fill="#4a6b34">
          {t('• ~28 ATP (chemiosmotic)', '• ~28 ATP (chemiosmotisch)')}
        </text>
      </g>

      {/* === Layered ellipse for slight 3D depth on outer membrane === */}
      <ellipse
        cx="500"
        cy="300"
        rx="463"
        ry="248"
        fill="none"
        stroke="#3a2e1f"
        strokeWidth="0.4"
        opacity="0.25"
        pointerEvents="none"
      />
      <ellipse
        cx="500"
        cy="300"
        rx="425"
        ry="222"
        fill="none"
        stroke="#3a2e1f"
        strokeWidth="0.4"
        opacity="0.2"
        pointerEvents="none"
      />

      {/* Scale bar */}
      <g className="bio-pw-mito-scale" transform="translate(870 595)">
        <line x1="0" y1="0" x2="80" y2="0" />
        <line x1="0" y1="-4" x2="0" y2="4" />
        <line x1="80" y1="-4" x2="80" y2="4" />
        <text x="40" y="-9" textAnchor="middle">0.5 µm</text>
      </g>

      <line x1="500" y1="300" x2="500" y2="270" className="bio-pw-mito-pointer" />

      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}
