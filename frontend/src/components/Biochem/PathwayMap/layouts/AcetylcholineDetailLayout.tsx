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
 * Stage 2 — Acetylcholine (ACh) synapse, schoolbook-style.
 *
 * Anatomy (top → bottom):
 *   • Pre-synaptic bouton with ChAT synthesis inset, vAChT-loaded vesicles,
 *     Cav2.2 active zone, SNARE fusion machinery, mitochondrion.
 *   • Cleft dominated by AChE (one of the fastest enzymes ever measured),
 *     plus glial BChE and ChT-mediated choline reuptake.
 *   • Post-synaptic membrane carrying both nAChR (pentameric ionotropic
 *     channels: muscle, alpha7, alpha4-beta2) and the full mAChR family
 *     (M1–M5) with downstream Gq / Gi cascades.
 *
 * Side panels: cholinergic projection mini-brain (NBM, septum, PPN/LDT),
 * pharmacology callouts, disease box, NMJ teaser.
 *
 * Every visible glyph is wired to onInspect via .bio-pw-inspectable.
 */
function AcetylcholineDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // -------------------------------------------------------------------------
  // Geometry constants — tuned for the 1400 x 900 viewBox
  // -------------------------------------------------------------------------
  const PRE_TOP = 90;
  const PRE_BOT = 360;     // bottom of pre-synaptic membrane
  const CLEFT_TOP = 360;
  const CLEFT_BOT = 430;
  const POST_TOP = 430;
  const POST_BOT = 720;

  // Vesicle pool positions (reserve, recycling, readily-releasable)
  const reservePool: Array<[number, number]> = [
    [220, 170], [255, 158], [290, 172], [325, 160], [255, 195], [290, 200],
  ];
  const recyclingPool: Array<[number, number]> = [
    [395, 215], [430, 205], [465, 220],
  ];
  const readyPool: Array<[number, number]> = [
    [510, 320], [560, 320], [610, 320],
  ];

  // Active-zone Cav2.2 channels (P/Q-type also marked)
  const cavXs = [495, 545, 595, 645];

  // AChE molecules in the cleft — many, since AChE is famously abundant.
  const acheXs = [430, 470, 510, 550, 590, 630, 670, 710, 750];

  // helper: y-coordinate of a docked vesicle in the readily-releasable pool
  const cy = (i: number): number => readyPool[i][1];

  // Post-synaptic receptor anchor points (top-edge of membrane)
  const NACHR_MUSCLE_X = 250;
  const NACHR_A7_X = 430;
  const NACHR_A4B2_X = 600;
  const M1_X = 770;
  const M2_X = 880;
  const M3_X = 980;
  const M4_X = 1070;
  const M5_X = 1160;

  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid meet"
      className="bio-pw-svg bio-pw-neuro-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* =========================================================
          DEFS — gradients, filters, arrow markers, motion paths
          ========================================================= */}
      <defs>
        <linearGradient id="ach-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf3e0" />
          <stop offset="100%" stopColor="#f3e7c8" />
        </linearGradient>
        <linearGradient id="ach-pre-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf6df" />
          <stop offset="100%" stopColor="#f1e2b6" />
        </linearGradient>
        <linearGradient id="ach-post-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4e6b8" />
          <stop offset="100%" stopColor="#e9d699" />
        </linearGradient>
        <radialGradient id="ach-vesicle-fill" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0%" stopColor="#f4d36a" />
          <stop offset="65%" stopColor="#d4a82a" />
          <stop offset="100%" stopColor="#8e6c10" />
        </radialGradient>
        <radialGradient id="ach-mito-fill" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0%" stopColor="#f0c9a3" />
          <stop offset="100%" stopColor="#a8654f" />
        </radialGradient>
        <radialGradient id="ach-ache-fill" cx="0.4" cy="0.35" r="0.65">
          <stop offset="0%" stopColor="#cfd9e4" />
          <stop offset="100%" stopColor="#5a6b80" />
        </radialGradient>
        <linearGradient id="ach-nachr-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dccdaa" />
          <stop offset="100%" stopColor="#a98a4f" />
        </linearGradient>
        <linearGradient id="ach-mAChR-Gq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7c2c8" />
          <stop offset="100%" stopColor="#a8525e" />
        </linearGradient>
        <linearGradient id="ach-mAChR-Gi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bccfdd" />
          <stop offset="100%" stopColor="#46688a" />
        </linearGradient>
        <radialGradient id="ach-callout-fill" cx="0.5" cy="0.5" r="0.7">
          <stop offset="0%" stopColor="#fffbe8" />
          <stop offset="100%" stopColor="#f4e6b8" />
        </radialGradient>

        <marker id="ach-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--nt-ach)" />
        </marker>
        <marker id="ach-arrow-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#7a5a18" opacity="0.7" />
        </marker>
        <marker id="ach-arrow-tox" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#b53b2a" />
        </marker>

        {/* Motion paths used by <animateMotion> */}
        <path id="ach-mp-fuse-1" d="M 510 320 Q 525 350 540 360" fill="none" />
        <path id="ach-mp-fuse-2" d="M 560 320 Q 570 350 580 360" fill="none" />
        <path id="ach-mp-fuse-3" d="M 610 320 Q 605 350 600 360" fill="none" />
        <path id="ach-mp-cleft-1" d="M 545 365 Q 550 395 555 425" fill="none" />
        <path id="ach-mp-cleft-2" d="M 580 365 Q 585 395 590 425" fill="none" />
        <path id="ach-mp-cleft-3" d="M 615 365 Q 612 395 609 425" fill="none" />
        <path id="ach-mp-cleft-4" d="M 720 365 Q 770 395 820 425" fill="none" />
        <path id="ach-mp-choline-recycle" d="M 700 400 Q 470 380 320 348" fill="none" />
        <path id="ach-mp-ca-influx" d="M 520 340 L 520 365" fill="none" />

        <filter id="ach-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" />
          <feColorMatrix values="0 0 0 0 0.92  0 0 0 0 0.86  0 0 0 0 0.7  0 0 0 0.05 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {/* =========================================================
          BACKGROUND — schoolbook cream paper
          ========================================================= */}
      <rect x="0" y="0" width="1400" height="900" fill="url(#ach-bg)" />
      <rect x="0" y="0" width="1400" height="900" fill="url(#ach-bg)" filter="url(#ach-paper)" opacity="0.55" pointerEvents="none" />

      {/* =========================================================
          TITLE BLOCK
          ========================================================= */}
      <g pointerEvents="none">
        <text x="48" y="50" fontFamily="Georgia, serif" fontSize="26" fill="#3a2e1f" fontWeight="700">
          {t('Acetylcholine (ACh) synapse', 'Acetylcholin-Synapse (ACh)')}
        </text>
        <text x="48" y="72" fontFamily="Georgia, serif" fontSize="13" fill="#5a4a30" fontStyle="italic">
          {t(
            'Synthesis · vAChT loading · vesicular release · AChE-driven cleft clearance · nAChR + mAChR receptors',
            'Synthese · vAChT-Beladung · vesikuläre Freisetzung · AChE-Spaltung · nAChR + mAChR Rezeptoren',
          )}
        </text>
        <line x1="48" y1="84" x2="900" y2="84" stroke="#8a6a3a" strokeWidth="0.6" strokeDasharray="2 3" />
        <text x="48" y="100" fontFamily="Georgia, serif" fontSize="11" fill="#7a5a30" fontStyle="italic">
          {t(
            'NT colour: dark goldenrod  ·  click any glyph to inspect',
            'NT-Farbe: dunkles Goldgelb  ·  beliebiges Element anklicken',
          )}
        </text>
      </g>

      {/* =========================================================
          PRE-SYNAPTIC TERMINAL (top half of cell)
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('presynaptic-terminal')}
        style={{ cursor: 'pointer' }}
      >
        <path
          d="M 130 110
             C 90 130, 70 200, 90 260
             C 110 320, 150 350, 200 358
             L 880 358
             C 940 355, 980 330, 990 280
             C 1000 220, 970 150, 910 120
             C 840 90, 720 80, 560 80
             C 380 80, 240 80, 130 110 Z"
          fill="url(#ach-pre-fill)"
          stroke="var(--neuro-ink)"
          strokeWidth="1.6"
        />
        <text x="160" y="128" fontFamily="Georgia, serif" fontSize="13" fill="#3a2e1f" fontWeight="700">
          {t('Pre-synaptic cholinergic bouton', 'Praesynaptischer cholinerger Endknopf')}
        </text>
      </g>

      {/* ---------- Pre-synaptic membrane (clickable line) ---------- */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('active-zone')}
        style={{ cursor: 'pointer' }}
      >
        <line
          x1="140"
          y1={PRE_BOT}
          x2="970"
          y2={PRE_BOT}
          stroke="var(--neuro-ink)"
          strokeWidth="2.2"
        />
        {/* Active-zone marker */}
        <rect x="475" y={PRE_BOT - 6} width="200" height="6" fill="#7a4218" opacity="0.6" />
        <text x="380" y={PRE_BOT - 4} textAnchor="end" fontSize="9" fill="#7a4218" fontStyle="italic" fontWeight="700">
          {t('Active zone (RIM/Munc13)', 'Aktive Zone (RIM/Munc13)')}
        </text>
      </g>

      {/* =========================================================
          SYNTHESIS INSET (top-left) — ChAT, ChT, vAChT
          ========================================================= */}
      <g transform="translate(150, 130)">
        <rect
          x="0"
          y="0"
          width="290"
          height="120"
          rx="6"
          fill="#fffbe8"
          stroke="#8a6a3a"
          strokeWidth="0.9"
          strokeDasharray="3 2"
          pointerEvents="none"
        />
        <text x="145" y="16" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11" fill="#3a2e1f" fontWeight="700">
          {t('Cytosolic synthesis', 'Zytosolische Synthese')}
        </text>

        {/* Choline */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('cht')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="30" cy="50" r="10" fill="#e8d690" stroke="#6b4f08" strokeWidth="1" />
          <text x="30" y="54" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="700">Ch</text>
          <text x="30" y="76" textAnchor="middle" fontSize="8" fill="#5a4a30" fontStyle="italic">
            {t('choline', 'Cholin')}
          </text>
        </g>

        {/* + */}
        <text x="56" y="54" fontSize="14" fill="#3a2e1f" fontWeight="700" pointerEvents="none">+</text>

        {/* Acetyl-CoA */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('acetyl-coa')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="68" y="40" width="44" height="20" rx="3" fill="#d3b86f" stroke="#6b4f08" strokeWidth="1" />
          <text x="90" y="54" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="700">Ac-CoA</text>
        </g>

        {/* Arrow → ACh */}
        <line x1="116" y1="50" x2="170" y2="50" stroke="#6b4f08" strokeWidth="1.4" markerEnd="url(#ach-arrow-dim)" />
        <text x="143" y="42" textAnchor="middle" fontSize="9" fill="#6b4f08" fontStyle="italic" fontWeight="700">ChAT</text>

        {/* ChAT enzyme glyph (clickable label) */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('chat')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="125" y="62" width="40" height="14" rx="3" fill="#e9d6a4" stroke="#6b4f08" strokeWidth="0.9" />
          <text x="145" y="73" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="700">ChAT</text>
        </g>
        <text x="145" y="92" textAnchor="middle" fontSize="8" fill="#5a4a30" fontStyle="italic">
          {t('choline acetyltransferase', 'Cholin-Acetyltransferase')}
        </text>

        {/* ACh product */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('acetylcholine')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="200" cy="50" r="9" fill="var(--nt-ach)" stroke="#6b4f08" strokeWidth="0.9" className="bio-pw-nt-glyph-ach" />
          <text x="200" y="54" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontWeight="700">ACh</text>
        </g>

        {/* → vAChT into vesicle */}
        <line x1="212" y1="50" x2="252" y2="50" stroke="#6b4f08" strokeWidth="1.2" markerEnd="url(#ach-arrow-dim)" />
        <text x="232" y="42" textAnchor="middle" fontSize="8" fill="#6b4f08" fontStyle="italic" fontWeight="700">vAChT</text>

        {/* H+ antiport hint */}
        <text x="232" y="64" textAnchor="middle" fontSize="8" fill="#5a4a30" fontStyle="italic">H⁺ ↔ ACh</text>

        {/* tiny vesicle */}
        <g
          className="bio-pw-inspectable bio-pw-vesicle"
          onClick={inspect('synaptic-vesicle')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="270" cy="50" r="10" fill="url(#ach-vesicle-fill)" stroke="#6b4f08" strokeWidth="1" />
          <circle cx="266" cy="46" r="2.5" fill="#fff7d8" opacity="0.6" />
        </g>

        <text x="145" y="110" textAnchor="middle" fontSize="8" fill="#5a4a30" fontStyle="italic">
          {t('ChT is rate-limiting for ACh synthesis', 'ChT ist geschwindigkeitsbestimmend')}
        </text>
      </g>

      {/* =========================================================
          ChT (choline transporter) — recycles choline back from cleft
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('cht')}
        style={{ cursor: 'pointer' }}
      >
        <rect x="290" y={PRE_BOT - 22} width="48" height="44" rx="6" fill="#dfc998" stroke="#6b4f08" strokeWidth="1.2" />
        <line x1="302" y1={PRE_BOT - 18} x2="302" y2={PRE_BOT + 18} stroke="#6b4f08" strokeWidth="0.6" />
        <line x1="314" y1={PRE_BOT - 18} x2="314" y2={PRE_BOT + 18} stroke="#6b4f08" strokeWidth="0.6" />
        <line x1="326" y1={PRE_BOT - 18} x2="326" y2={PRE_BOT + 18} stroke="#6b4f08" strokeWidth="0.6" />
        <text x="314" y={PRE_BOT + 4} textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="700">ChT</text>
      </g>
      <text x="314" y={PRE_BOT - 30} textAnchor="middle" fontSize="9" fill="#5a4a30" fontStyle="italic" pointerEvents="none">
        {t('Na⁺-coupled choline uptake', 'Na⁺-gekoppelte Cholinaufnahme')}
      </text>

      {/* =========================================================
          vAChT — vesicular ACh transporter on a vesicle
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('vacht')}
        style={{ cursor: 'pointer' }}
      >
        <rect x="370" y="186" width="44" height="20" rx="4" fill="#c8a558" stroke="#6b4f08" strokeWidth="1.1" />
        <text x="392" y="200" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="700">vAChT</text>
        <text x="392" y="180" textAnchor="middle" fontSize="8" fill="#5a4a30" fontStyle="italic">H⁺/ACh antiport</text>
      </g>

      {/* =========================================================
          MITOCHONDRION (provides Acetyl-CoA)
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('mitochondrion')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="780" cy="180" rx="80" ry="40" fill="url(#ach-mito-fill)" stroke="#7a3a1a" strokeWidth="1.4" />
        {[-50, -30, -10, 10, 30, 50].map((dx, i) => (
          <path
            key={i}
            d={`M ${780 + dx} 145 Q ${780 + dx + 6} 180 ${780 + dx} 215`}
            fill="none"
            stroke="#7a3a1a"
            strokeWidth="0.9"
            opacity="0.7"
          />
        ))}
        <text x="780" y="232" textAnchor="middle" fontSize="10" fill="#3a2e1f" fontStyle="italic" fontWeight="700">
          {t('mitochondrion · Acetyl-CoA', 'Mitochondrium · Acetyl-CoA')}
        </text>
      </g>

      {/* =========================================================
          VESICLE POOLS — reserve, recycling, readily-releasable
          ========================================================= */}
      {/* Reserve pool */}
      <g>
        {reservePool.map(([cx, cy], i) => (
          <g
            key={`res-${i}`}
            className="bio-pw-inspectable bio-pw-vesicle"
            onClick={inspect('synaptic-vesicle')}
            style={{ cursor: 'pointer' }}
          >
            <circle cx={cx} cy={cy} r="11" fill="url(#ach-vesicle-fill)" stroke="#6b4f08" strokeWidth="1" />
            <circle cx={cx - 3} cy={cy - 3} r="2.5" fill="#fff7d8" opacity="0.6" />
            <circle cx={cx} cy={cy} r="3.2" fill="var(--nt-ach)" className="bio-pw-nt-glyph-ach" opacity="0.85" />
          </g>
        ))}
      </g>
      <text x="270" y="262" textAnchor="middle" fontSize="9" fill="#5a4a30" fontStyle="italic" pointerEvents="none">
        {t('reserve pool', 'Reserve-Pool')}
      </text>

      {/* Recycling pool */}
      <g>
        {recyclingPool.map(([cx, cy], i) => (
          <g
            key={`rec-${i}`}
            className="bio-pw-inspectable bio-pw-vesicle"
            onClick={inspect('synaptic-vesicle')}
            style={{ cursor: 'pointer' }}
          >
            <circle cx={cx} cy={cy} r="11" fill="url(#ach-vesicle-fill)" stroke="#6b4f08" strokeWidth="1" />
            <circle cx={cx - 3} cy={cy - 3} r="2.5" fill="#fff7d8" opacity="0.6" />
            <circle cx={cx} cy={cy} r="3.2" fill="var(--nt-ach)" className="bio-pw-nt-glyph-ach" opacity="0.85" />
          </g>
        ))}
      </g>
      <text x="430" y="248" textAnchor="middle" fontSize="9" fill="#5a4a30" fontStyle="italic" pointerEvents="none">
        {t('recycling pool', 'Recycling-Pool')}
      </text>

      {/* Readily-releasable / docked vesicles */}
      <g>
        {readyPool.map(([cx, cy], i) => (
          <g
            key={`rrp-${i}`}
            className="bio-pw-inspectable bio-pw-vesicle bio-pw-anim-vesicle-bob"
            onClick={inspect('synaptic-vesicle')}
            style={{ cursor: 'pointer' }}
          >
            <circle cx={cx} cy={cy} r="13" fill="url(#ach-vesicle-fill)" stroke="#6b4f08" strokeWidth="1.2" />
            <circle cx={cx - 4} cy={cy - 4} r="3" fill="#fff7d8" opacity="0.6" />
            <circle cx={cx - 3} cy={cy + 2} r="2" fill="var(--nt-ach)" className="bio-pw-nt-glyph-ach" />
            <circle cx={cx + 3} cy={cy + 2} r="2" fill="var(--nt-ach)" className="bio-pw-nt-glyph-ach" />
            <circle cx={cx} cy={cy + 5} r="2" fill="var(--nt-ach)" className="bio-pw-nt-glyph-ach" />
          </g>
        ))}
      </g>
      <text x="560" y="290" textAnchor="middle" fontSize="9" fill="#5a4a30" fontStyle="italic" pointerEvents="none">
        {t('readily-releasable pool (docked)', 'sofort freisetzbarer Pool (angedockt)')}
      </text>

      {/* SNARE complex line under each docked vesicle */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('snare-complex')}
        style={{ cursor: 'pointer' }}
      >
        {readyPool.map(([cx], i) => (
          <g key={`snare-${i}`}>
            <line x1={cx - 8} y1={cy(i)} x2={cx + 8} y2={cy(i)} stroke="#7a4218" strokeWidth="1.6" />
            <line x1={cx - 5} y1={cy(i) + 3} x2={cx + 5} y2={cy(i) + 3} stroke="#7a4218" strokeWidth="1.2" />
            <line x1={cx - 3} y1={cy(i) + 6} x2={cx + 3} y2={cy(i) + 6} stroke="#7a4218" strokeWidth="1" />
          </g>
        ))}
        <text x="475" y="358" fontSize="9" fill="#7a4218" fontStyle="italic" fontWeight="700">SNARE</text>
      </g>

      {/* =========================================================
          Cav2.2 (N-type) channels at the active zone
          ========================================================= */}
      {cavXs.map((cx, i) => (
        <g
          key={`cav-${i}`}
          className="bio-pw-inspectable"
          onClick={inspect('cav-n')}
          style={{ cursor: 'pointer' }}
        >
          <rect x={cx - 7} y={PRE_BOT - 18} width="14" height="22" rx="2" fill="#bcd6c5" stroke="#1c4a4a" strokeWidth="1" />
          <line x1={cx - 7} y1={PRE_BOT - 12} x2={cx + 7} y2={PRE_BOT - 12} stroke="#1c4a4a" strokeWidth="0.6" />
          <line x1={cx - 7} y1={PRE_BOT - 6} x2={cx + 7} y2={PRE_BOT - 6} stroke="#1c4a4a" strokeWidth="0.6" />
          <text x={cx} y={PRE_BOT - 22} textAnchor="middle" fontSize="8" fill="#1c4a4a" fontWeight="700">Cav2.2</text>
        </g>
      ))}

      {/* Ca²⁺ ions above active zone (animated influx) */}
      <g pointerEvents="none">
        {cavXs.map((cx, i) => (
          <g key={`ca-${i}`}>
            <text x={cx} y={PRE_BOT - 38} textAnchor="middle" fontSize="9" fill="#1c4a4a" fontWeight="700" className="bio-pw-anim-ca-influx">Ca²⁺</text>
            <circle cx={cx} cy={PRE_BOT - 28} r="3" className="bio-pw-anim-ca-influx" fill="#1c4a4a">
              <animateMotion dur="1.4s" repeatCount="indefinite" begin={`${i * 0.2}s`}>
                <mpath href="#ach-mp-ca-influx" />
              </animateMotion>
            </circle>
          </g>
        ))}
      </g>

      {/* =========================================================
          Pre-synaptic auto-receptor M2 (optional / context dependent)
          ========================================================= */}
      <g
        className="bio-pw-inspectable bio-pw-receptor-metabotropic"
        onClick={inspect('m2')}
        style={{ cursor: 'pointer' }}
      >
        <rect x="745" y={PRE_BOT - 28} width="40" height="28" rx="6" fill="url(#ach-mAChR-Gi)" stroke="#46688a" strokeWidth="1" />
        <text x="765" y={PRE_BOT - 14} textAnchor="middle" fontSize="9" fill="#fff" fontWeight="700">M2</text>
        <text x="765" y={PRE_BOT - 4} textAnchor="middle" fontSize="7" fill="#fff" fontStyle="italic">Gi</text>
        <text x="765" y={PRE_BOT - 34} textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic">
          {t('autoreceptor (CNS)', 'Autorezeptor (ZNS)')}
        </text>
      </g>

      {/* =========================================================
          SYNAPTIC CLEFT (clickable)
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('synaptic-cleft')}
        style={{ cursor: 'pointer' }}
      >
        <rect x="120" y={CLEFT_TOP} width="1160" height={CLEFT_BOT - CLEFT_TOP} fill="#fdf6df" opacity="0.6" />
        <text x="135" y={CLEFT_TOP + 16} fontFamily="Georgia, serif" fontSize="11" fill="#5a4a30" fontStyle="italic" fontWeight="700">
          {t('synaptic cleft (~20–40 nm)', 'synaptischer Spalt (~20–40 nm)')}
        </text>
        <text x="135" y={CLEFT_TOP + 30} fontFamily="Georgia, serif" fontSize="9" fill="#7a5a30" fontStyle="italic">
          {t('cleft ACh persists ~1 ms before AChE clears it', 'ACh ueberlebt ~1 ms bevor AChE spaltet')}
        </text>
      </g>

      {/* =========================================================
          AChE ENZYMES — densely packed, prominent, multiple
          ========================================================= */}
      {acheXs.map((cx, i) => (
        <g
          key={`ache-${i}`}
          className="bio-pw-inspectable"
          onClick={inspect('ache')}
          style={{ cursor: 'pointer' }}
        >
          <ellipse cx={cx} cy={CLEFT_TOP + 38} rx="14" ry="11" fill="url(#ach-ache-fill)" stroke="#3a4a6a" strokeWidth="1.2" />
          <text x={cx} y={CLEFT_TOP + 41} textAnchor="middle" fontSize="9" fill="#fff" fontWeight="700">AChE</text>
          {/* active-site cleft glyph */}
          <path d={`M ${cx - 6} ${CLEFT_TOP + 32} Q ${cx} ${CLEFT_TOP + 36} ${cx + 6} ${CLEFT_TOP + 32}`} fill="none" stroke="#1a2a44" strokeWidth="0.8" />
        </g>
      ))}
      <text x="780" y={CLEFT_TOP + 14} fontSize="8" fill="#3a4a6a" fontStyle="italic" fontWeight="700" pointerEvents="none" textAnchor="end">
        <tspan x="1030" dy="0">{t('AChE: ACh → choline + acetate', 'AChE: ACh → Cholin + Acetat')}</tspan>
        <tspan x="1030" dy="10">{t('(kcat ~10⁴ s⁻¹, near diffusion limit)', '(kcat ~10⁴ s⁻¹, nahe Diffusionslimit)')}</tspan>
      </text>

      {/* AChE → choline + acetate arrows */}
      <g pointerEvents="none">
        <line x1="710" y1={CLEFT_TOP + 38} x2="700" y2={CLEFT_TOP + 8} stroke="#3a4a6a" strokeWidth="1" markerEnd="url(#ach-arrow-dim)" strokeDasharray="2 2" />
        <text x="730" y={CLEFT_TOP + 8} fontSize="8" fill="#3a4a6a" fontStyle="italic">choline → ChT</text>
      </g>

      {/* BChE on glia (mention) */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('bche')}
        style={{ cursor: 'pointer' }}
      >
        <ellipse cx="1100" cy={CLEFT_TOP + 38} rx="16" ry="10" fill="#cfd9e4" stroke="#3a4a6a" strokeWidth="1" strokeDasharray="2 2" />
        <text x="1100" y={CLEFT_TOP + 41} textAnchor="middle" fontSize="9" fill="#3a4a6a" fontWeight="700">BChE</text>
        <text x="1100" y={CLEFT_TOP + 14} textAnchor="middle" fontSize="8" fill="#5a4a30" fontStyle="italic">
          {t('glial · backup hydrolysis', 'glial · zusaetzlich')}
        </text>
      </g>

      {/* =========================================================
          ACh molecules drifting in cleft (animated)
          ========================================================= */}
      <g pointerEvents="none">
        {[0, 0.4, 0.8, 1.2].map((delay, i) => (
          <circle key={`ach-mp1-${i}`} r="4" className="bio-pw-nt-glyph-ach bio-pw-anim-nt-diffuse">
            <animateMotion dur="1.6s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ach-mp-cleft-1" />
            </animateMotion>
          </circle>
        ))}
        {[0.1, 0.5, 0.9, 1.3].map((delay, i) => (
          <circle key={`ach-mp2-${i}`} r="4" className="bio-pw-nt-glyph-ach bio-pw-anim-nt-diffuse">
            <animateMotion dur="1.6s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ach-mp-cleft-2" />
            </animateMotion>
          </circle>
        ))}
        {[0.2, 0.6, 1.0, 1.4].map((delay, i) => (
          <circle key={`ach-mp3-${i}`} r="4" className="bio-pw-nt-glyph-ach bio-pw-anim-nt-diffuse">
            <animateMotion dur="1.6s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ach-mp-cleft-3" />
            </animateMotion>
          </circle>
        ))}
        {[0, 0.7].map((delay, i) => (
          <circle key={`ach-mp4-${i}`} r="3.5" className="bio-pw-nt-glyph-ach bio-pw-anim-nt-diffuse" opacity="0.7">
            <animateMotion dur="2s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ach-mp-cleft-4" />
            </animateMotion>
          </circle>
        ))}
      </g>

      {/* Choline recycle motion */}
      <g pointerEvents="none">
        {[0, 1.2].map((delay, i) => (
          <circle key={`chol-${i}`} r="3.5" fill="#e8d690" stroke="#6b4f08" strokeWidth="0.6">
            <animateMotion dur="2.6s" repeatCount="indefinite" begin={`${delay}s`}>
              <mpath href="#ach-mp-choline-recycle" />
            </animateMotion>
          </circle>
        ))}
      </g>

      {/* =========================================================
          POST-SYNAPTIC SPINE / DENDRITE
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('postsynaptic-spine')}
        style={{ cursor: 'pointer' }}
      >
        <path
          d="M 120 430
             L 1280 430
             C 1310 430, 1330 460, 1330 510
             C 1330 600, 1300 700, 1200 720
             L 200 720
             C 110 715, 90 620, 95 540
             C 100 470, 105 440, 120 430 Z"
          fill="url(#ach-post-fill)"
          stroke="var(--neuro-ink)"
          strokeWidth="1.6"
        />
        <text x="700" y={POST_BOT - 16} textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fill="#3a2e1f" fontWeight="700">
          {t('Post-synaptic membrane', 'Postsynaptische Membran')}
        </text>
      </g>

      {/* PSD bar */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('postsynaptic-density')}
        style={{ cursor: 'pointer' }}
      >
        <rect x="180" y={POST_TOP + 60} width="1000" height="6" fill="#7a4218" opacity="0.5" />
        <text x="190" y={POST_TOP + 80} fontSize="9" fill="#7a4218" fontStyle="italic" fontWeight="700">
          {t('PSD scaffold (rapsyn at NMJ; PSD-95-like in CNS)', 'PSD-Geruest (Rapsyn an NMJ; PSD-95-aehnlich im ZNS)')}
        </text>
      </g>

      {/* =========================================================
          POST-SYNAPTIC RECEPTORS — heavy detail
          ========================================================= */}

      {/* ---------- nAChR muscle (alpha1-2 beta1 gamma/delta + epsilon) ---------- */}
      <g transform={`translate(${NACHR_MUSCLE_X}, ${POST_TOP - 8})`}>
        <g
          className="bio-pw-inspectable bio-pw-receptor-ionotropic"
          onClick={inspect('nachr-muscle')}
          style={{ cursor: 'pointer' }}
        >
          {/* Pentamer ring of 5 subunits */}
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
            const px = Math.cos(angle) * 18;
            const py = Math.sin(angle) * 18 + 24;
            const labels = ['α₁', 'α₁', 'β₁', 'δ', 'ε'];
            return (
              <g key={`musc-su-${i}`}>
                <circle cx={px} cy={py} r="11" fill="url(#ach-nachr-fill)" stroke="#6b4f08" strokeWidth="1" />
                <text x={px} y={py + 3} textAnchor="middle" fontSize="8" fill="#3a2e1f" fontWeight="700">{labels[i]}</text>
              </g>
            );
          })}
          {/* Central pore */}
          <circle cx="0" cy="24" r="6" fill="#fdf6df" stroke="#6b4f08" strokeWidth="0.6" strokeDasharray="1 1" />
          <rect x="-26" y="60" width="52" height="40" rx="3" fill="url(#ach-nachr-fill)" stroke="#6b4f08" strokeWidth="0.9" opacity="0.7" />
        </g>
        <text x="0" y="116" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="700">nAChR</text>
        <text x="0" y="128" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic" fontWeight="700">{t('muscle', 'Muskel')}</text>
        <text x="0" y="139" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">(α₁)₂β₁δε</text>
        {/* Na⁺ influx animated */}
        <g pointerEvents="none">
          {[0, 0.4, 0.8].map((delay, i) => (
            <text key={`musc-na-${i}`} x="0" y="50" textAnchor="middle" fontSize="9" fill="#7a4218" fontWeight="700" className="bio-pw-anim-na-influx" style={{ animationDelay: `${delay}s` }}>Na⁺</text>
          ))}
          <text x="-22" y="44" fontSize="8" fill="#7a4218">K⁺</text>
        </g>
      </g>

      {/* ---------- nAChR alpha7 (homopentamer, high Ca²⁺) ---------- */}
      <g transform={`translate(${NACHR_A7_X}, ${POST_TOP - 8})`}>
        <g
          className="bio-pw-inspectable bio-pw-receptor-ionotropic"
          onClick={inspect('nachr-alpha7')}
          style={{ cursor: 'pointer' }}
        >
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
            const px = Math.cos(angle) * 18;
            const py = Math.sin(angle) * 18 + 24;
            return (
              <g key={`a7-su-${i}`}>
                <circle cx={px} cy={py} r="11" fill="url(#ach-nachr-fill)" stroke="#6b4f08" strokeWidth="1" />
                <text x={px} y={py + 3} textAnchor="middle" fontSize="8" fill="#3a2e1f" fontWeight="700">α₇</text>
              </g>
            );
          })}
          <circle cx="0" cy="24" r="6" fill="#fdf6df" stroke="#6b4f08" strokeWidth="0.6" strokeDasharray="1 1" />
          <rect x="-26" y="60" width="52" height="40" rx="3" fill="url(#ach-nachr-fill)" stroke="#6b4f08" strokeWidth="0.9" opacity="0.7" />
        </g>
        <text x="0" y="116" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="700">nAChR α₇</text>
        <text x="0" y="128" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic">{t('hippocampus', 'Hippocampus')}</text>
        <text x="0" y="139" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">{t('high Ca²⁺ permeability', 'hohe Ca²⁺-Durchlaessigkeit')}</text>
        <g pointerEvents="none">
          {[0, 0.5].map((delay, i) => (
            <text key={`a7-ca-${i}`} x="0" y="50" textAnchor="middle" fontSize="9" fill="#1c4a4a" fontWeight="700" className="bio-pw-anim-na-influx" style={{ animationDelay: `${delay}s` }}>Ca²⁺</text>
          ))}
        </g>
      </g>

      {/* ---------- nAChR alpha4-beta2 (dominant brain nAChR, nicotine target) ---------- */}
      <g transform={`translate(${NACHR_A4B2_X}, ${POST_TOP - 8})`}>
        <g
          className="bio-pw-inspectable bio-pw-receptor-ionotropic"
          onClick={inspect('nachr-alpha4beta2')}
          style={{ cursor: 'pointer' }}
        >
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
            const px = Math.cos(angle) * 18;
            const py = Math.sin(angle) * 18 + 24;
            const labels = ['α₄', 'β₂', 'α₄', 'β₂', 'β₂'];
            return (
              <g key={`a4b2-su-${i}`}>
                <circle cx={px} cy={py} r="11" fill="url(#ach-nachr-fill)" stroke="#6b4f08" strokeWidth="1" />
                <text x={px} y={py + 3} textAnchor="middle" fontSize="7.5" fill="#3a2e1f" fontWeight="700">{labels[i]}</text>
              </g>
            );
          })}
          <circle cx="0" cy="24" r="6" fill="#fdf6df" stroke="#6b4f08" strokeWidth="0.6" strokeDasharray="1 1" />
          <rect x="-26" y="60" width="52" height="40" rx="3" fill="url(#ach-nachr-fill)" stroke="#6b4f08" strokeWidth="0.9" opacity="0.7" />
        </g>
        <text x="0" y="116" textAnchor="middle" fontSize="9" fill="#3a2e1f" fontWeight="700">nAChR α₄β₂</text>
        <text x="0" y="128" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic">{t('cortex / VTA', 'Kortex / VTA')}</text>
        <text x="0" y="139" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">{t('nicotine target · addiction', 'Nikotin-Ziel · Sucht')}</text>
        <g pointerEvents="none">
          {[0, 0.5].map((delay, i) => (
            <text key={`a4b2-na-${i}`} x="0" y="50" textAnchor="middle" fontSize="9" fill="#7a4218" fontWeight="700" className="bio-pw-anim-na-influx" style={{ animationDelay: `${delay}s` }}>Na⁺</text>
          ))}
        </g>
      </g>

      {/* ---------- mAChR M1 (Gq, cortex/hippocampus, excitatory cognition) ---------- */}
      <g transform={`translate(${M1_X}, ${POST_TOP - 8})`}>
        <g
          className="bio-pw-inspectable bio-pw-receptor-metabotropic"
          onClick={inspect('m1')}
          style={{ cursor: 'pointer' }}
        >
          {/* 7TM bundle as 7 small bars */}
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={`m1-tm-${i}`} x={-21 + i * 6} y={6} width="4" height="36" rx="1" fill="url(#ach-mAChR-Gq)" stroke="#7a3a4a" strokeWidth="0.6" />
          ))}
          <ellipse cx="0" cy="24" rx="22" ry="12" fill="none" stroke="#7a3a4a" strokeWidth="1.2" />
          {/* Gq alpha subunit underneath */}
          <circle cx="0" cy="58" r="10" fill="#a8525e" stroke="#3a2e1f" strokeWidth="0.8" />
          <text x="0" y="61" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">Gq</text>
        </g>
        <text x="0" y="84" textAnchor="middle" fontSize="10" fill="#3a2e1f" fontWeight="700">M1</text>
        <text x="0" y="96" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic">{t('cortex/hippo', 'Kortex/Hippo')}</text>
        <text x="0" y="108" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">PLCβ→IP₃/DAG</text>
        <text x="0" y="118" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">→ ↑Ca²⁺, PKC</text>
      </g>

      {/* ---------- mAChR M2 (Gi, cardiac vagal, CNS auto) ---------- */}
      <g transform={`translate(${M2_X}, ${POST_TOP - 8})`}>
        <g
          className="bio-pw-inspectable bio-pw-receptor-metabotropic"
          onClick={inspect('m2')}
          style={{ cursor: 'pointer' }}
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={`m2-tm-${i}`} x={-21 + i * 6} y={6} width="4" height="36" rx="1" fill="url(#ach-mAChR-Gi)" stroke="#1a3866" strokeWidth="0.6" />
          ))}
          <ellipse cx="0" cy="24" rx="22" ry="12" fill="none" stroke="#1a3866" strokeWidth="1.2" />
          <circle cx="0" cy="58" r="10" fill="#46688a" stroke="#3a2e1f" strokeWidth="0.8" />
          <text x="0" y="61" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">Gi</text>
        </g>
        <text x="0" y="84" textAnchor="middle" fontSize="10" fill="#3a2e1f" fontWeight="700">M2</text>
        <text x="0" y="96" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic">{t('heart, CNS', 'Herz, ZNS')}</text>
        <text x="0" y="108" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">↓ AC → ↓ cAMP</text>
        <text x="0" y="118" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">{t('opens GIRK · ↓HR', 'oeffnet GIRK · ↓HF')}</text>
      </g>

      {/* ---------- mAChR M3 (Gq, smooth muscle / glands) ---------- */}
      <g transform={`translate(${M3_X}, ${POST_TOP - 8})`}>
        <g
          className="bio-pw-inspectable bio-pw-receptor-metabotropic"
          onClick={inspect('m3')}
          style={{ cursor: 'pointer' }}
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={`m3-tm-${i}`} x={-21 + i * 6} y={6} width="4" height="36" rx="1" fill="url(#ach-mAChR-Gq)" stroke="#7a3a4a" strokeWidth="0.6" />
          ))}
          <ellipse cx="0" cy="24" rx="22" ry="12" fill="none" stroke="#7a3a4a" strokeWidth="1.2" />
          <circle cx="0" cy="58" r="10" fill="#a8525e" stroke="#3a2e1f" strokeWidth="0.8" />
          <text x="0" y="61" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">Gq</text>
        </g>
        <text x="0" y="84" textAnchor="middle" fontSize="10" fill="#3a2e1f" fontWeight="700">M3</text>
        <text x="0" y="96" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic">{t('smooth muscle', 'glatte Muskulatur')}</text>
        <text x="0" y="108" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">{t('secretion · contraction', 'Sekretion · Kontraktion')}</text>
      </g>

      {/* ---------- mAChR M4 (Gi, striatum, DA modulation) ---------- */}
      <g transform={`translate(${M4_X}, ${POST_TOP - 8})`}>
        <g
          className="bio-pw-inspectable bio-pw-receptor-metabotropic"
          onClick={inspect('m4')}
          style={{ cursor: 'pointer' }}
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={`m4-tm-${i}`} x={-21 + i * 6} y={6} width="4" height="36" rx="1" fill="url(#ach-mAChR-Gi)" stroke="#1a3866" strokeWidth="0.6" />
          ))}
          <ellipse cx="0" cy="24" rx="22" ry="12" fill="none" stroke="#1a3866" strokeWidth="1.2" />
          <circle cx="0" cy="58" r="10" fill="#46688a" stroke="#3a2e1f" strokeWidth="0.8" />
          <text x="0" y="61" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">Gi</text>
        </g>
        <text x="0" y="84" textAnchor="middle" fontSize="10" fill="#3a2e1f" fontWeight="700">M4</text>
        <text x="0" y="96" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic">{t('striatum', 'Striatum')}</text>
        <text x="0" y="108" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">{t('DA modulation', 'DA-Modulation')}</text>
      </g>

      {/* ---------- mAChR M5 (Gq, low-abundance, DA modulation in VTA) ---------- */}
      <g transform={`translate(${M5_X}, ${POST_TOP - 8})`}>
        <g
          className="bio-pw-inspectable bio-pw-receptor-metabotropic"
          onClick={inspect('m5')}
          style={{ cursor: 'pointer' }}
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={`m5-tm-${i}`} x={-21 + i * 6} y={6} width="4" height="36" rx="1" fill="url(#ach-mAChR-Gq)" stroke="#7a3a4a" strokeWidth="0.6" />
          ))}
          <ellipse cx="0" cy="24" rx="22" ry="12" fill="none" stroke="#7a3a4a" strokeWidth="1.2" />
          <circle cx="0" cy="58" r="10" fill="#a8525e" stroke="#3a2e1f" strokeWidth="0.8" />
          <text x="0" y="61" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">Gq</text>
        </g>
        <text x="0" y="84" textAnchor="middle" fontSize="10" fill="#3a2e1f" fontWeight="700">M5</text>
        <text x="0" y="96" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontStyle="italic">{t('low abundance', 'gering exprimiert')}</text>
        <text x="0" y="108" textAnchor="middle" fontSize="7" fill="#5a4a30" fontStyle="italic">{t('VTA · DA modulation', 'VTA · DA-Modulation')}</text>
      </g>

      {/* =========================================================
          DOWNSTREAM CASCADE PANEL (M1 PLC → IP₃; M2 Gi → ↓cAMP)
          ========================================================= */}
      <g transform="translate(740, 600)" pointerEvents="none">
        <rect x="0" y="0" width="290" height="92" rx="6" fill="#fffbe8" stroke="#7a3a4a" strokeWidth="0.9" strokeDasharray="2 2" />
        <text x="145" y="14" textAnchor="middle" fontFamily="Georgia, serif" fontSize="10" fill="#3a2e1f" fontWeight="700">
          {t('Muscarinic G-protein cascades', 'Muscarinerge G-Protein-Kaskaden')}
        </text>
        <text x="14" y="34" fontSize="9" fill="#7a3a4a" fontWeight="700">M1/M3/M5 (Gq)</text>
        <text x="14" y="48" fontSize="8" fill="#3a2e1f">→ PLCβ → PIP₂ → IP₃ + DAG</text>
        <text x="14" y="60" fontSize="8" fill="#3a2e1f">→ ↑Ca²⁺ᵢ · PKC</text>
        <text x="14" y="76" fontSize="9" fill="#1a3866" fontWeight="700">M2/M4 (Gi)</text>
        <text x="14" y="88" fontSize="8" fill="#3a2e1f">→ ↓ AC · ↓ cAMP · GIRK ↑</text>
      </g>

      {/* =========================================================
          GLIA cell (BChE, support)
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('astrocyte')}
        style={{ cursor: 'pointer' }}
      >
        <path
          d="M 1080 360
             C 1100 350, 1140 350, 1170 360
             L 1180 380
             C 1200 392, 1220 396, 1240 400
             L 1240 410
             L 1080 410 Z"
          fill="#e8e0d0"
          stroke="#5a4a30"
          strokeWidth="1"
          opacity="0.85"
        />
        <text x="1160" y="384" fontSize="9" fill="#5a4a30" fontStyle="italic" fontWeight="700">
          {t('astrocyte', 'Astrozyt')}
        </text>
      </g>

      {/* =========================================================
          BoNT/A toxin marker on the SNARE complex
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('botulinum-toxin-a')}
        style={{ cursor: 'pointer' }}
      >
        <line x1="600" y1="420" x2="540" y2="356" stroke="#b53b2a" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#ach-arrow-tox)" />
        <rect x="595" y="412" width="84" height="22" rx="4" fill="#fff5e6" stroke="#b53b2a" strokeWidth="1.2" />
        <text x="637" y="427" textAnchor="middle" fontSize="9" fill="#b53b2a" fontWeight="700">BoNT/A ✂ SNAP-25</text>
      </g>

      {/* =========================================================
          α-Latrotoxin marker (massive ACh release)
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('alpha-latrotoxin')}
        style={{ cursor: 'pointer' }}
      >
        <rect x="450" y="412" width="100" height="22" rx="4" fill="#fff5e6" stroke="#b53b2a" strokeWidth="1.1" />
        <text x="500" y="427" textAnchor="middle" fontSize="8.5" fill="#b53b2a" fontWeight="700">α-latrotoxin ↑↑ release</text>
      </g>

      {/* =========================================================
          RIGHT PANEL — pathways mini-brain
          ========================================================= */}
      <g transform="translate(1050, 110)">
        <rect x="0" y="0" width="320" height="220" rx="8" fill="url(#ach-callout-fill)" stroke="#7a5a30" strokeWidth="1" className="bio-pw-callout-box" />
        <text x="160" y="20" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#3a2e1f" fontWeight="700">
          {t('Cholinergic projections', 'Cholinerge Bahnen')}
        </text>
        <line x1="14" y1="28" x2="306" y2="28" stroke="#8a6a3a" strokeWidth="0.5" strokeDasharray="2 3" />

        {/* mini-brain silhouette */}
        <path d="M 30 110 C 20 70, 60 40, 130 40 C 220 40, 280 70, 290 120 C 295 160, 270 190, 230 200 L 80 200 C 50 195, 30 170, 30 110 Z"
              fill="#f5e9cf" stroke="#3a2e1f" strokeWidth="1" />

        {/* NBM (basal forebrain) → cortex */}
        <g
          className="bio-pw-inspectable bio-pw-brain-region"
          onClick={inspect('basal-forebrain-nbm')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="155" cy="155" r="6" fill="var(--nt-ach)" stroke="#6b4f08" strokeWidth="1" />
          <text x="165" y="158" fontSize="9" fill="#3a2e1f" fontWeight="700">NBM</text>
        </g>
        <path d="M 155 155 C 140 130, 100 90, 70 78" fill="none" stroke="var(--nt-ach)" strokeWidth="1.2" markerEnd="url(#ach-arrow)" />
        <text x="80" y="100" fontSize="8" fill="#6b4f08" fontStyle="italic">→ cortex</text>

        {/* Septum → hippocampus */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('septum')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="135" cy="120" r="5" fill="var(--nt-ach)" stroke="#6b4f08" strokeWidth="1" />
          <text x="115" y="116" fontSize="9" fill="#3a2e1f" fontWeight="700">Sept.</text>
        </g>
        <g
          className="bio-pw-inspectable bio-pw-brain-region"
          onClick={inspect('hippocampus-ca1')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="225" cy="150" r="6" fill="#f1e3c1" stroke="#3a2e1f" strokeWidth="1" />
          <text x="232" y="153" fontSize="9" fill="#3a2e1f" fontWeight="700">HC</text>
        </g>
        <path d="M 138 120 C 170 130, 200 140, 222 148" fill="none" stroke="var(--nt-ach)" strokeWidth="1.2" markerEnd="url(#ach-arrow)" />

        {/* PPN/LDT → thalamus (REM) */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('brainstem')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="240" cy="180" r="5" fill="var(--nt-ach)" stroke="#6b4f08" strokeWidth="1" />
          <text x="248" y="183" fontSize="9" fill="#3a2e1f" fontWeight="700">PPN/LDT</text>
        </g>
        <g
          className="bio-pw-inspectable bio-pw-brain-region"
          onClick={inspect('thalamus')}
          style={{ cursor: 'pointer' }}
        >
          <circle cx="180" cy="120" r="6" fill="#f1e3c1" stroke="#3a2e1f" strokeWidth="1" />
          <text x="168" y="116" fontSize="8" fill="#3a2e1f" fontWeight="700">Thal</text>
        </g>
        <path d="M 240 180 C 220 160, 200 140, 184 124" fill="none" stroke="var(--nt-ach)" strokeWidth="1.2" markerEnd="url(#ach-arrow)" />

        {/* Striatum (M4 modulation) */}
        <g
          className="bio-pw-inspectable bio-pw-brain-region"
          onClick={inspect('striatum')}
          style={{ cursor: 'pointer' }}
        >
          <ellipse cx="105" cy="150" rx="14" ry="10" fill="#f7ebd0" stroke="#3a2e1f" strokeWidth="1" />
          <text x="105" y="153" textAnchor="middle" fontSize="8" fill="#3a2e1f" fontWeight="700">Str</text>
        </g>
      </g>

      {/* =========================================================
          DRUG / PHARMACOLOGY CALLOUTS
          ========================================================= */}
      <g transform="translate(1050, 340)">
        <rect x="0" y="0" width="320" height="240" rx="8" fill="#e6ecf2" stroke="#3a4a6a" strokeWidth="1.1" className="bio-pw-callout-drug" />
        <text x="160" y="18" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#3a2e1f" fontWeight="700">
          {t('Pharmacology', 'Pharmakologie')}
        </text>
        <line x1="14" y1="26" x2="306" y2="26" stroke="#3a4a6a" strokeWidth="0.5" strokeDasharray="2 3" />

        {/* AChE inhibitors group */}
        <text x="14" y="42" fontSize="9" fill="#3a4a6a" fontWeight="700">{t('AChE inhibitors', 'AChE-Hemmer')}</text>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('donepezil')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="48" width="92" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="60" y="61" textAnchor="middle" fontSize="9" fill="#3a2e1f">donepezil</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('rivastigmine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="110" y="48" width="92" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="156" y="61" textAnchor="middle" fontSize="9" fill="#3a2e1f">rivastigmine</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('galantamine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="206" y="48" width="92" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="252" y="61" textAnchor="middle" fontSize="9" fill="#3a2e1f">galantamine</text>
        </g>
        <text x="14" y="78" fontSize="8" fill="#5a4a30" fontStyle="italic">
          {t('reversible (medical): neostigmine, pyridostigmine', 'reversibel (medizinisch): Neostigmin, Pyridostigmin')}
        </text>

        {/* Irreversible / toxins */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('organophosphate-sarin')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="86" width="280" height="18" rx="3" fill="#fff0ee" stroke="#b53b2a" strokeWidth="0.9" />
          <text x="154" y="98" textAnchor="middle" fontSize="9" fill="#b53b2a" fontWeight="700">{t('organophosphates (sarin) — irreversible · 2-PAM reactivator', 'Organophosphate (Sarin) — irreversibel · 2-PAM Reaktivator')}</text>
        </g>

        {/* Muscarinic */}
        <text x="14" y="120" fontSize="9" fill="#3a4a6a" fontWeight="700">{t('Muscarinic', 'Muskarinerge')}</text>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('atropine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="126" width="80" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="54" y="139" textAnchor="middle" fontSize="9" fill="#3a2e1f">atropine</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('scopolamine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="98" y="126" width="92" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="144" y="139" textAnchor="middle" fontSize="9" fill="#3a2e1f">scopolamine</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('pirenzepine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="194" y="126" width="100" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="244" y="139" textAnchor="middle" fontSize="9" fill="#3a2e1f">pirenzepine (M1)</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('pilocarpine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="148" width="120" height="16" rx="3" fill="#eaf7e7" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="74" y="160" textAnchor="middle" fontSize="9" fill="#3a2e1f">{t('pilocarpine (agonist)', 'Pilocarpin (Agonist)')}</text>
        </g>

        {/* Nicotinic */}
        <text x="14" y="180" fontSize="9" fill="#3a4a6a" fontWeight="700">{t('Nicotinic', 'Nikotinerge')}</text>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('nicotine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="186" width="74" height="18" rx="3" fill="#eaf7e7" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="51" y="199" textAnchor="middle" fontSize="9" fill="#3a2e1f">nicotine</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('varenicline')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="92" y="186" width="92" height="18" rx="3" fill="#eaf7e7" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="138" y="199" textAnchor="middle" fontSize="9" fill="#3a2e1f">varenicline</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('tubocurarine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="188" y="186" width="106" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="241" y="199" textAnchor="middle" fontSize="9" fill="#3a2e1f">tubocurarine</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('rocuronium')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="208" width="92" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="60" y="221" textAnchor="middle" fontSize="9" fill="#3a2e1f">rocuronium</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('succinylcholine')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="110" y="208" width="120" height="18" rx="3" fill="#fff5e6" stroke="#3a4a6a" strokeWidth="0.7" />
          <text x="170" y="221" textAnchor="middle" fontSize="9" fill="#3a2e1f">succinylcholine</text>
        </g>
        <g
          className="bio-pw-inspectable"
          onClick={inspect('botulinum-toxin-a')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="234" y="208" width="60" height="18" rx="3" fill="#fff0ee" stroke="#b53b2a" strokeWidth="0.9" />
          <text x="264" y="221" textAnchor="middle" fontSize="9" fill="#b53b2a" fontWeight="700">BoNT/A</text>
        </g>
      </g>

      {/* =========================================================
          DISEASE PANEL
          ========================================================= */}
      <g transform="translate(1050, 590)">
        <rect x="0" y="0" width="320" height="216" rx="8" fill="#f6e6e6" stroke="#8a3a4a" strokeWidth="1.2" className="bio-pw-callout-disease" />
        <text x="160" y="18" textAnchor="middle" fontFamily="Georgia, serif" fontSize="12" fill="#3a2e1f" fontWeight="700">
          {t('Diseases', 'Erkrankungen')}
        </text>
        <line x1="14" y1="26" x2="306" y2="26" stroke="#8a3a4a" strokeWidth="0.5" strokeDasharray="2 3" />

        {/* Alzheimer's */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('alzheimers')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="34" width="292" height="40" rx="4" fill="#fff5e6" stroke="#8a3a4a" strokeWidth="0.9" />
          <text x="22" y="50" fontSize="10" fill="#7a3a4a" fontWeight="700">{t("Alzheimer's", 'Alzheimer')}</text>
          <text x="22" y="64" fontSize="8" fill="#3a2e1f">{t('NBM cholinergic loss → memory impairment', 'NBM cholinerger Verlust → Gedaechtnisstoerung')}</text>
          <text x="22" y="74" fontSize="8" fill="#3a2e1f">{t('first-line: AChE inhibitors', 'Erstlinie: AChE-Hemmer')}</text>
        </g>

        {/* Myasthenia gravis */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('myasthenia-gravis')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="80" width="292" height="40" rx="4" fill="#fff5e6" stroke="#8a3a4a" strokeWidth="0.9" />
          <text x="22" y="96" fontSize="10" fill="#7a3a4a" fontWeight="700">{t('Myasthenia gravis', 'Myasthenia gravis')}</text>
          <text x="22" y="110" fontSize="8" fill="#3a2e1f">{t('autoantibodies vs muscle nAChR → fatigability', 'Autoantikoerper gegen Muskel-nAChR → Ermuedbarkeit')}</text>
          <text x="22" y="120" fontSize="8" fill="#3a2e1f">{t('Tx: pyridostigmine, immunosuppression', 'Tx: Pyridostigmin, Immunsuppression')}</text>
        </g>

        {/* Lambert-Eaton */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('lambert-eaton')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="126" width="292" height="32" rx="4" fill="#fff5e6" stroke="#8a3a4a" strokeWidth="0.9" />
          <text x="22" y="142" fontSize="10" fill="#7a3a4a" fontWeight="700">Lambert-Eaton</text>
          <text x="22" y="154" fontSize="8" fill="#3a2e1f">{t('autoantibodies vs presynaptic Cav → ↓ ACh release', 'Autoantikoerper gegen praesynaptische Cav → ↓ ACh')}</text>
        </g>

        {/* Parkinson's */}
        <g
          className="bio-pw-inspectable"
          onClick={inspect('parkinsons')}
          style={{ cursor: 'pointer' }}
        >
          <rect x="14" y="164" width="292" height="40" rx="4" fill="#fff5e6" stroke="#8a3a4a" strokeWidth="0.9" />
          <text x="22" y="180" fontSize="10" fill="#7a3a4a" fontWeight="700">{t("Parkinson's", 'Parkinson')}</text>
          <text x="22" y="194" fontSize="8" fill="#3a2e1f">{t('cholinergic-dopaminergic imbalance', 'cholinerg-dopaminerges Ungleichgewicht')}</text>
          <text x="22" y="204" fontSize="8" fill="#3a2e1f">{t('anticholinergics (older Tx) reduce tremor', 'Anticholinergika (aelter) gegen Tremor')}</text>
        </g>
      </g>

      {/* =========================================================
          VESICLE-FUSION ANIMATION (rrp → cleft)
          ========================================================= */}
      <g pointerEvents="none">
        {readyPool.map(([cx, cy], i) => (
          <circle
            key={`fuse-${i}`}
            cx={cx}
            cy={cy}
            r="13"
            fill="url(#ach-vesicle-fill)"
            stroke="#6b4f08"
            strokeWidth="0.9"
            opacity="0.55"
            className="bio-pw-anim-vesicle-dock"
            style={{ animationDelay: `${i * 0.45}s` }}
          />
        ))}
      </g>

      {/* =========================================================
          QUANTITATIVE ANNOTATION RIBBON
          ========================================================= */}
      <g pointerEvents="none">
        <rect x="40" y="740" width="980" height="60" rx="6" fill="#fffbe8" stroke="#8a6a3a" strokeWidth="0.9" strokeDasharray="2 2" />
        <text x="56" y="758" fontFamily="Georgia, serif" fontSize="11" fill="#3a2e1f" fontWeight="700">
          {t('Numbers to remember', 'Merkwerte')}
        </text>
        <text x="56" y="774" fontSize="10" fill="#3a2e1f">
          {t('• ChAT acts in cytosol; vAChT loads vesicles via H⁺ antiport (~10⁴ ACh / vesicle)', '• ChAT im Zytosol; vAChT belaedt Vesikel ueber H⁺-Antiport (~10⁴ ACh / Vesikel)')}
        </text>
        <text x="56" y="788" fontSize="10" fill="#3a2e1f">
          {t('• Cleft ACh persists ~1 ms · nAChR opens ~1 ms · mAChR cascade lasts seconds · AChE kcat ~10⁴ s⁻¹', '• ACh ~1 ms im Spalt · nAChR oeffnet ~1 ms · mAChR-Kaskade Sekunden · AChE kcat ~10⁴ s⁻¹')}
        </text>
      </g>

      {/* =========================================================
          NMJ TEASER
          ========================================================= */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('nmj-stage')}
        style={{ cursor: 'pointer' }}
        transform="translate(40, 815)"
      >
        <rect x="0" y="0" width="240" height="48" rx="6" fill="#fffbe8" stroke="#7a4218" strokeWidth="1" />
        <text x="14" y="20" fontSize="11" fill="#7a4218" fontWeight="700">→ {t('NMJ stage', 'NMJ-Ansicht')}</text>
        <text x="14" y="38" fontSize="9" fill="#5a4a30" fontStyle="italic">
          {t('skeletal endplate, rapsyn, AChE folds', 'Endplatte, Rapsyn, AChE-Falten')}
        </text>
      </g>

      {/* Action potential teaser */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('action-potential-stage')}
        style={{ cursor: 'pointer' }}
        transform="translate(300, 815)"
      >
        <rect x="0" y="0" width="240" height="48" rx="6" fill="#fffbe8" stroke="#7a4218" strokeWidth="1" />
        <text x="14" y="20" fontSize="11" fill="#7a4218" fontWeight="700">→ {t('Action potential', 'Aktionspotential')}</text>
        <path d="M 14 38 L 24 38 L 30 26 L 38 46 L 46 38 L 226 38" fill="none" stroke="#7a4218" strokeWidth="1" />
      </g>

      {/* Synapse overview teaser */}
      <g
        className="bio-pw-inspectable"
        onClick={inspect('synapse-stage')}
        style={{ cursor: 'pointer' }}
        transform="translate(560, 815)"
      >
        <rect x="0" y="0" width="240" height="48" rx="6" fill="#fffbe8" stroke="#7a4218" strokeWidth="1" />
        <text x="14" y="20" fontSize="11" fill="#7a4218" fontWeight="700">→ {t('Generic synapse', 'Generische Synapse')}</text>
        <text x="14" y="38" fontSize="9" fill="#5a4a30" fontStyle="italic">
          {t('overview of all NTs', 'Uebersicht aller Neurotransmitter')}
        </text>
      </g>

      {/* AChE highlight callout */}
      <g pointerEvents="none">
        <rect x="820" y="815" width="200" height="48" rx="6" fill="#e6ecf2" stroke="#3a4a6a" strokeWidth="1" />
        <text x="920" y="833" textAnchor="middle" fontSize="10" fill="#3a4a6a" fontWeight="700">AChE</text>
        <text x="920" y="848" textAnchor="middle" fontSize="8" fill="#3a4a6a" fontStyle="italic">
          {t('one of the fastest enzymes', 'eines der schnellsten Enzyme')}
        </text>
      </g>

      {/* Bottom frame line */}
      <line x1="40" y1="884" x2="1360" y2="884" stroke="#8a6a3a" strokeWidth="0.5" strokeDasharray="2 3" pointerEvents="none" />

      {/* =========================================================
          HOTSPOT LAYER (registry-driven, last so it wins z-order)
          ========================================================= */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(AcetylcholineDetailLayout);
