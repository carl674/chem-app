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
 * Stage — Glycine synapse (spinal cord / brainstem inhibitory).
 * Schoolbook-style layout. Pre-synaptic bouton on top, cleft middle,
 * post-synaptic neuron with pentameric GlyR below.
 *
 * Sister of GABA-A: pentameric Cl- channel. Strychnine antagonist.
 * Glycine is also an obligate co-agonist at NMDA-NR1 — cross-referenced.
 *
 * Color theme: violet (--nt-gly).
 */
function GlycineDetailLayout({ hotspots, onHotspotAction, onInspect }: Props) {
  const { lang } = useLang();
  const t = (en: string, de: string) => (lang === 'de' ? de : en);
  const inspect = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onInspect(id);
  };

  // ---------------------------------------------------------------------------
  // Pre-computed positions
  // ---------------------------------------------------------------------------

  // Bouton outline (rounded teardrop)
  const bouton =
    'M 280 80 ' +
    'C 360 60 520 60 720 70 ' +
    'C 920 80 1020 90 1070 130 ' +
    'C 1110 170 1115 230 1090 290 ' +
    'C 1060 350 980 380 880 380 ' +
    'L 460 380 ' +
    'C 360 380 290 360 260 310 ' +
    'C 230 260 225 200 235 160 ' +
    'C 240 120 250 95 280 80 Z';

  const activeZoneY = 372;

  // Vesicles (~12 total)
  const dockedXs = [520, 600, 680, 760, 840];
  const rrpPool: Array<[number, number]> = [
    [470, 320],
    [560, 310],
    [650, 305],
    [740, 305],
    [820, 315],
    [890, 330],
    [400, 330],
  ];

  // Cav active zone channels
  const cavXs = [490, 580, 680, 780, 870];

  // Glycine molecules diffusing in cleft
  const glyCleft: Array<[number, number, number]> = [
    [520, 410, 0],
    [560, 420, 0.3],
    [600, 415, 0.5],
    [640, 425, 0.1],
    [680, 415, 0.4],
    [720, 425, 0.7],
    [760, 415, 0.2],
    [800, 425, 0.6],
    [840, 412, 0.8],
    [880, 422, 0.9],
    [500, 432, 0.4],
    [620, 432, 0.7],
    [700, 432, 0.2],
    [780, 432, 0.5],
    [860, 432, 0.6],
  ];

  // Post-synaptic neuron outline (broad, since glycinergic post is often a motor neuron, not a spine)
  const postNeuron =
    'M 240 470 ' +
    'L 1080 470 ' +
    'C 1110 470 1130 490 1130 520 ' +
    'L 1130 720 ' +
    'C 1130 760 1100 780 1060 780 ' +
    'L 280 780 ' +
    'C 240 780 210 760 210 720 ' +
    'L 210 520 ' +
    'C 210 490 220 470 240 470 Z';

  // PSD-equivalent (gephyrin-anchored cluster) band y
  const psdY = 462;

  // Three GlyR pentamer x-centers (one open + Cl- influx, one bound, one strychnine-blocked)
  const glyrXs = [400, 580, 760];

  // Microtubule scaffolding lines in bouton
  const microtubules: Array<[number, number, number, number]> = [
    [310, 130, 460, 290],
    [340, 110, 520, 280],
    [380, 100, 600, 260],
    [430, 95, 680, 250],
    [490, 100, 760, 250],
    [560, 110, 840, 270],
    [620, 110, 920, 290],
    [690, 110, 980, 310],
    [770, 105, 1030, 320],
  ];

  // Helper: pentameric subunit positions for GlyR (3 alpha + 2 beta)
  // Subunits arranged on a pentagon. For adult GlyR: alpha-beta-alpha-beta-alpha.
  // We label: alpha (violet), beta (lighter violet)
  const pentamerSubunits = (cx: number, cy: number) => {
    return [0, 1, 2, 3, 4].map((i) => {
      const angle = (i / 5) * 2 * Math.PI - Math.PI / 2;
      const sx = cx + Math.cos(angle) * 13;
      const sy = cy + Math.sin(angle) * 4;
      const isAlpha = i === 0 || i === 2 || i === 4;
      return { sx, sy, isAlpha, idx: i };
    });
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid meet" className="bio-pw-svg bio-pw-neuro-svg">
      {/* ===== Defs ===== */}
      <defs>
        <radialGradient id="gly-vesicle-grad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f0e4ff" />
          <stop offset="55%" stopColor="#a98dd1" />
          <stop offset="100%" stopColor="#5a3c8a" />
        </radialGradient>
        <radialGradient id="gly-bouton-grad" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#f7eeff" />
          <stop offset="100%" stopColor="#dccaef" />
        </radialGradient>
        <radialGradient id="gly-post-grad" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#eee5fa" />
          <stop offset="100%" stopColor="#c8b5e0" />
        </radialGradient>
        <linearGradient id="gly-cleft-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8e2ee" />
          <stop offset="50%" stopColor="#d6cce4" />
          <stop offset="100%" stopColor="#e8e2ee" />
        </linearGradient>
        <linearGradient id="gly-axon-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe5fb" />
          <stop offset="100%" stopColor="#a98dd1" />
        </linearGradient>
        <radialGradient id="gly-mito-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#ffd6a1" />
          <stop offset="100%" stopColor="#b25515" />
        </radialGradient>
        <radialGradient id="gly-cord-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#fbf3df" />
          <stop offset="100%" stopColor="#d8c08a" />
        </radialGradient>
        <filter id="gly-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
        <marker id="gly-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#3d2a55" />
        </marker>
        <marker id="gly-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#a82a2a" />
        </marker>
        <marker id="gly-arrow-cl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#2a8aa6" />
        </marker>
      </defs>

      {/* ===== Background ===== */}
      <rect x="0" y="0" width="1400" height="900" fill="#fbf6ff" />

      {/* Title */}
      <text x="700" y="32" textAnchor="middle" className="bio-pw-stage-title" fontSize="22" fontWeight="700" fill="#3d2a55">
        {t('Glycine synapse — main inhibitory NT (spinal cord & brainstem)',
           'Glycin-Synapse — wichtigster hemmender NT (Rückenmark & Hirnstamm)')}
      </text>
      <text x="700" y="54" textAnchor="middle" fontSize="13" fill="#6b4a8a">
        {t('GlyR = pentameric Cl⁻ channel · sister of GABA-A · strychnine-sensitive',
           'GlyR = pentamerer Cl⁻-Kanal · Schwester von GABA-A · Strychnin-empfindlich')}
      </text>

      {/* ===== Axon entering bouton (left side) ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('axon')}>
        <path
          d="M 0 130 L 240 130 L 280 160 L 280 230 L 240 260 L 0 260 Z"
          fill="url(#gly-axon-grad)"
          stroke="#3d2a55"
          strokeWidth="1.5"
        />
        <text x="60" y="200" fontSize="13" fill="#3d2a55" fontStyle="italic">
          {t('inhibitory axon', 'hemmendes Axon')}
        </text>
        {/* Myelin bands */}
        {[40, 90, 140, 190].map((mx, i) => (
          <rect
            key={i}
            x={mx}
            y="115"
            width="40"
            height="160"
            fill="#f0e4ff"
            stroke="#6b4a8a"
            strokeWidth="0.6"
            opacity="0.55"
          />
        ))}
      </g>

      {/* AP pulse */}
      <g pointerEvents="none">
        <ellipse cx="60" cy="195" rx="22" ry="14" fill="#a98dd1" opacity="0.85">
          <animate attributeName="cx" from="20" to="270" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0.95;0.2" dur="2.2s" repeatCount="indefinite" />
        </ellipse>
        <text x="60" y="200" fontSize="10" fontWeight="700" fill="#fff" textAnchor="middle">
          AP
          <animate attributeName="x" from="20" to="270" dur="2.2s" repeatCount="indefinite" />
        </text>
      </g>
      <text x="20" y="105" fontSize="11" fill="#3d2a55" fontStyle="italic">
        {t('action potential', 'Aktionspotential')}
      </text>

      {/* ===== Pre-synaptic bouton ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('presynaptic-terminal')}>
        <path
          d={bouton}
          fill="url(#gly-bouton-grad)"
          stroke="#5a3c8a"
          strokeWidth="2.5"
          className="bio-pw-pre-terminal"
        />
      </g>
      <text x="290" y="100" fontSize="14" fontWeight="700" fill="#3d2a55">
        {t('PRE-SYNAPTIC TERMINAL', 'PRÄSYNAPTISCHE TERMINALE')}
      </text>
      <text x="290" y="116" fontSize="11" fontStyle="italic" fill="#6b4a8a">
        {t('(glycinergic bouton in spinal cord / brainstem)',
           '(glyzinerges Bouton im Rückenmark / Hirnstamm)')}
      </text>

      {/* Microtubules */}
      <g pointerEvents="none" opacity="0.25">
        {microtubules.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5a3c8a" strokeWidth="0.7" strokeDasharray="3 3" />
        ))}
      </g>

      {/* Mitochondrion in bouton */}
      <g>
        <ellipse cx="350" cy="200" rx="42" ry="22" fill="url(#gly-mito-grad)" stroke="#7a3010" strokeWidth="1.3" />
        {[-30, -18, -6, 6, 18, 30].map((dx, i) => (
          <path
            key={i}
            d={`M ${350 + dx} 184 q ${dx > 0 ? -8 : 8} 8 0 16 q ${dx > 0 ? 8 : -8} 8 0 16`}
            stroke="#7a3010"
            strokeWidth="0.9"
            fill="none"
            opacity="0.65"
          />
        ))}
        <text x="350" y="232" textAnchor="middle" fontSize="10" fontStyle="italic" fill="#7a3010">
          {t('mitochondrion (ATP)', 'Mitochondrion (ATP)')}
        </text>
      </g>

      {/* ===== Synthesis callout: glycine from serine via SHMT ===== */}
      <g>
        <rect x="290" y="135" width="200" height="86" rx="6" fill="#fff" stroke="#5a3c8a" strokeWidth="1" opacity="0.95" />
        <text x="390" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3d2a55">
          {t('SYNTHESIS — unique', 'SYNTHESE — speziell')}
        </text>
        <text x="300" y="166" fontSize="9" fill="#3d2a55">
          {t('Glycine = simple amino acid', 'Glycin = einfache Aminosäure')}
        </text>
        <text x="300" y="178" fontSize="9" fill="#3d2a55">
          {t('No specialised enzyme', 'Kein eigenes Enzym')}
        </text>
        <text x="300" y="192" fontSize="9" fontWeight="700" fill="#5a3c8a">
          serine → glycine
        </text>
        <text x="300" y="206" fontSize="7.5" fontStyle="italic" fill="#6b4a8a">
          {t('via SHMT (serine hydroxymethyltransferase)',
             'über SHMT (Serin-Hydroxymethyltransferase)')}
        </text>
      </g>

      {/* ===== Co-release callout (vGAT shared with GABA) ===== */}
      <g>
        <rect x="510" y="135" width="230" height="86" rx="6" fill="#fff" stroke="#3d2a55" strokeWidth="1" opacity="0.95" />
        <text x="625" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3d2a55">
          {t('CO-RELEASE with GABA', 'CO-FREISETZUNG mit GABA')}
        </text>
        <text x="520" y="166" fontSize="9" fill="#3d2a55">
          {t('vGAT packs BOTH glycine + GABA', 'vGAT verpackt BEIDE: Glycin + GABA')}
        </text>
        <text x="520" y="178" fontSize="9" fill="#3d2a55">
          {t('Same vesicle, same neuron', 'Selbes Vesikel, selbes Neuron')}
        </text>
        <text x="520" y="192" fontSize="8.5" fontStyle="italic" fill="#6b4a8a">
          {t('one transporter — two transmitters',
             'ein Transporter — zwei Transmitter')}
        </text>
        <text x="520" y="206" fontSize="7.5" fill="#5a3c8a">
          {t('(unusual in CNS — unique to inhibitory boutons)',
             '(ungewöhnlich im ZNS — einzigartig hemmend)')}
        </text>
      </g>

      {/* ===== vGAT transporter on a vesicle (loading) ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('vgat')}>
        <circle cx="450" cy="270" r="16" fill="url(#gly-vesicle-grad)" stroke="#3d2a55" strokeWidth="1.2" />
        <rect x="442" y="254" width="16" height="8" rx="2" fill="#5a3c8a" stroke="#1a0e2a" strokeWidth="0.8" />
        <text x="450" y="247" textAnchor="middle" fontSize="9" fontWeight="700" fill="#3d2a55">
          vGAT
        </text>
        <line x1="466" y1="258" x2="478" y2="248" stroke="#3d2a55" strokeWidth="1" markerEnd="url(#gly-arrow)" />
        <text x="482" y="246" fontSize="8" fill="#3d2a55">
          Gly / GABA
        </text>
        <line x1="478" y1="266" x2="466" y2="266" stroke="#a82a2a" strokeWidth="1" markerEnd="url(#gly-arrow-red)" />
        <text x="482" y="270" fontSize="8" fill="#a82a2a">
          H⁺
        </text>
        <text x="450" y="295" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d2a55">
          {t('antiporter', 'Antiporter')}
        </text>
      </g>

      {/* Active zone band */}
      <g className="bio-pw-inspectable" onClick={inspect('active-zone')}>
        <rect x="450" y={activeZoneY - 4} width="450" height="8" fill="#3d2a55" opacity="0.7" />
        <text x="675" y={activeZoneY - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="#3d2a55">
          {t('ACTIVE ZONE', 'AKTIVE ZONE')}
        </text>
      </g>

      {/* Cav channels */}
      {cavXs.map((x, i) => (
        <g key={`cav-${i}`} className="bio-pw-inspectable" onClick={inspect('cav-n')}>
          <rect x={x - 8} y={activeZoneY - 14} width="16" height="22" rx="2" fill="#3aa6c2" stroke="#1a4f5a" strokeWidth="1" />
          <line x1={x - 4} y1={activeZoneY - 11} x2={x - 4} y2={activeZoneY + 5} stroke="#1a4f5a" strokeWidth="0.6" />
          <line x1={x + 4} y1={activeZoneY - 11} x2={x + 4} y2={activeZoneY + 5} stroke="#1a4f5a" strokeWidth="0.6" />
          <text x={x} y={activeZoneY + 19} fontSize="8" textAnchor="middle" fill="#1a4f5a" fontWeight="700">
            Ca²⁺
          </text>
        </g>
      ))}
      <text x="950" y={activeZoneY - 22} fontSize="10" fill="#1a4f5a" fontStyle="italic">
        {t('voltage-gated Cav (N-type)', 'spannungsgesteuerte Cav (N-Typ)')}
      </text>

      {/* Ca2+ influx droplets */}
      <g pointerEvents="none">
        {cavXs.map((x, i) => (
          <g key={`ca-${i}`}>
            <circle cx={x} cy={activeZoneY + 6} r="4" fill="#2178a8" className="bio-pw-ion-ca">
              <animate
                attributeName="cy"
                from={activeZoneY - 30}
                to={activeZoneY + 12}
                dur="1.4s"
                begin={`${i * 0.18}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur="1.4s"
                begin={`${i * 0.18}s`}
                repeatCount="indefinite"
              />
            </circle>
            <text x={x} y={activeZoneY + 9} textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff" pointerEvents="none">
              Ca
              <animate
                attributeName="y"
                from={activeZoneY - 27}
                to={activeZoneY + 15}
                dur="1.4s"
                begin={`${i * 0.18}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur="1.4s"
                begin={`${i * 0.18}s`}
                repeatCount="indefinite"
              />
            </text>
          </g>
        ))}
      </g>

      {/* ===== Synaptic vesicles (~12 total) ===== */}
      {/* RRP / clustered vesicles */}
      {rrpPool.map(([x, y], i) => (
        <g key={`rrp-${i}`} className="bio-pw-inspectable bio-pw-vesicle" onClick={inspect('synaptic-vesicle')}>
          <circle cx={x} cy={y} r="15" fill="url(#gly-vesicle-grad)" stroke="#3d2a55" strokeWidth="1.2" filter="url(#gly-soft-shadow)" />
          <circle cx={x - 11} cy={y - 4} r="2.2" fill="#1a0e2a" />
          <circle cx={x + 11} cy={y - 5} r="2.2" fill="#1a0e2a" />
          <circle cx={x - 6} cy={y + 12} r="2.2" fill="#1a0e2a" />
          <circle cx={x + 7} cy={y + 12} r="2.2" fill="#1a0e2a" />
          {/* glycine cargo dots in violet */}
          {[-4, 0, 4, -2, 2].map((d, j) => (
            <circle
              key={j}
              cx={x + d}
              cy={y + (j % 2 === 0 ? -2 : 3)}
              r="1.4"
              className="bio-pw-nt-glyph-gly"
            />
          ))}
        </g>
      ))}

      {/* Docked vesicles at active zone */}
      {dockedXs.map((x, i) => (
        <g key={`dock-${i}`} className="bio-pw-inspectable bio-pw-vesicle" onClick={inspect('synaptic-vesicle')}>
          <circle cx={x} cy={activeZoneY - 18} r="16" fill="url(#gly-vesicle-grad)" stroke="#3d2a55" strokeWidth="1.5" />
          <circle cx={x - 12} cy={activeZoneY - 22} r="2.2" fill="#1a0e2a" />
          <circle cx={x + 12} cy={activeZoneY - 22} r="2.2" fill="#1a0e2a" />
          {/* SNARE bundle */}
          <line x1={x - 3} y1={activeZoneY - 4} x2={x - 3} y2={activeZoneY + 2} stroke="#a82a2a" strokeWidth="2" />
          <line x1={x} y1={activeZoneY - 4} x2={x} y2={activeZoneY + 2} stroke="#2a8aa2" strokeWidth="2" />
          <line x1={x + 3} y1={activeZoneY - 4} x2={x + 3} y2={activeZoneY + 2} stroke="#3aa642" strokeWidth="2" />
          {/* glycine cargo */}
          {[-5, 0, 5, -3, 3].map((d, j) => (
            <circle
              key={j}
              cx={x + d}
              cy={activeZoneY - 18 + (j % 2 === 0 ? -3 : 4)}
              r="1.5"
              className="bio-pw-nt-glyph-gly"
            />
          ))}
        </g>
      ))}

      {/* Vesicle count annotation */}
      <text x="700" y="280" textAnchor="middle" fontSize="10" fontStyle="italic" fill="#3d2a55">
        {t('~12 vesicles · co-package glycine + GABA', '~12 Vesikel · Glycin + GABA gemeinsam verpackt')}
      </text>

      {/* ===== Vesicle FUSING (omega) — middle one ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-vesicle')}>
        <path
          d={`M ${680 - 14} ${activeZoneY - 2} Q ${680} ${activeZoneY - 30} ${680 + 14} ${activeZoneY - 2}`}
          fill="url(#gly-vesicle-grad)"
          stroke="#3d2a55"
          strokeWidth="1.4"
        >
          <animate attributeName="opacity" values="1;1;0.4;1" dur="2.5s" repeatCount="indefinite" />
        </path>
        <text x="680" y={activeZoneY - 36} textAnchor="middle" fontSize="9" fill="#3d2a55" fontStyle="italic">
          {t('Ω-fusion', 'Ω-Fusion')}
        </text>
        {/* glycine being released */}
        {[-6, -2, 2, 6, 0].map((d, i) => (
          <circle key={i} cx={680 + d} cy={activeZoneY + 6} r="2" className="bio-pw-nt-glyph-gly">
            <animate
              attributeName="cy"
              from={activeZoneY + 4}
              to={activeZoneY + 38}
              dur="1.8s"
              begin={`${i * 0.12}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              dur="1.8s"
              begin={`${i * 0.12}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </g>

      {/* Tetanus toxin marker on SNARE */}
      <g className="bio-pw-inspectable" onClick={inspect('strychnine')}>
        <rect
          x={680 - 22}
          y={activeZoneY - 14}
          width="44"
          height="22"
          className="bio-pw-drug-marker"
          fill="none"
          rx="3"
        />
        <line x1={680 + 22} y1={activeZoneY - 8} x2="950" y2="170" stroke="#b53b2a" strokeWidth="0.8" strokeDasharray="2 2" />
        <rect x="950" y="148" width="180" height="56" rx="6" fill="#fff" stroke="#b53b2a" strokeWidth="1" />
        <text x="1040" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b53b2a">
          {t('TETANUS TOXIN', 'TETANUSTOXIN')}
        </text>
        <text x="958" y="180" fontSize="8" fill="#b53b2a">
          {t('cleaves synaptobrevin (VAMP)', 'spaltet Synaptobrevin (VAMP)')}
        </text>
        <text x="958" y="192" fontSize="8" fill="#b53b2a">
          {t('blocks Gly + GABA release', 'blockiert Gly + GABA-Freisetzung')}
        </text>
        <text x="958" y="202" fontSize="8" fontStyle="italic" fill="#b53b2a">
          {t('→ spastic paralysis (lockjaw)', '→ spastische Lähmung (Wundstarrkrampf)')}
        </text>
      </g>

      {/* ===== Synaptic cleft ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('synaptic-cleft')}>
        <rect x="240" y="380" width="900" height="70" fill="url(#gly-cleft-grad)" stroke="#6b4a8a" strokeWidth="1" className="bio-pw-cleft-bg" />
      </g>
      <text x="700" y="395" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3d2a55">
        {t('SYNAPTIC CLEFT', 'SYNAPTISCHER SPALT')}
      </text>

      {/* Width annotation */}
      <g pointerEvents="none">
        <line x1="260" y1="380" x2="260" y2="450" stroke="#3d2a55" strokeWidth="0.8" />
        <line x1="255" y1="380" x2="265" y2="380" stroke="#3d2a55" strokeWidth="0.8" />
        <line x1="255" y1="450" x2="265" y2="450" stroke="#3d2a55" strokeWidth="0.8" />
        <text x="270" y="418" fontSize="10" fill="#3d2a55">
          ~20–40 nm
        </text>
      </g>

      {/* Glycine molecules diffusing */}
      {glyCleft.map(([x, y, delay], i) => (
        <g key={`gly-${i}`} className="bio-pw-inspectable bio-pw-anim-nt-diffuse" onClick={inspect('glycine')}>
          <circle cx={x} cy={y} r="3.4" className="bio-pw-nt-glyph-gly">
            <animate
              attributeName="cy"
              values={`${y - 6};${y + 30};${y - 6}`}
              dur="2.6s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="cx"
              values={`${x};${x + (i % 2 === 0 ? 8 : -8)};${x}`}
              dur="2.6s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}

      {/* ===== GlyT2 transporter (neuronal — on bouton membrane, right side) ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('vgat')}>
        <rect x="930" y={activeZoneY - 12} width="22" height="20" rx="3" fill="#7a4ea8" stroke="#3d2a55" strokeWidth="1.2" />
        <line x1="936" y1={activeZoneY - 8} x2="936" y2={activeZoneY + 6} stroke="#fff" strokeWidth="0.7" />
        <line x1="946" y1={activeZoneY - 8} x2="946" y2={activeZoneY + 6} stroke="#fff" strokeWidth="0.7" />
        <text x="941" y={activeZoneY - 18} textAnchor="middle" fontSize="9" fontWeight="700" fill="#3d2a55">
          GlyT2
        </text>
        <text x="941" y={activeZoneY - 30} textAnchor="middle" fontSize="8" fill="#3d2a55">
          {t('neuronal recycler', 'neuronaler Recycler')}
        </text>
        {/* Glycine returning */}
        <circle cx="941" cy={activeZoneY + 12} r="2.3" className="bio-pw-nt-glyph-gly">
          <animate attributeName="cy" from={activeZoneY + 22} to={activeZoneY - 18} dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </g>
      <text x="998" y={activeZoneY - 8} fontSize="8" fontStyle="italic" fill="#3d2a55">
        {t('GlyT2 mutations → hyperekplexia', 'GlyT2-Mutationen → Hyperekplexie')}
      </text>

      {/* ===== Astrocyte (right edge) with GlyT1 ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('astrocyte')}>
        <path
          d="M 1140 380 C 1180 380 1220 400 1240 430 C 1260 460 1250 490 1220 510 C 1200 525 1180 525 1160 520 C 1145 515 1140 500 1140 480 Z"
          fill="#cfeac3"
          stroke="#3a6a28"
          strokeWidth="1.5"
          opacity="0.85"
        />
        <text x="1195" y="455" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2a5a18">
          {t('ASTROCYTE', 'ASTROZYT')}
        </text>
      </g>

      {/* GlyT1 transporter on astrocyte */}
      <g className="bio-pw-inspectable" onClick={inspect('vgat')}>
        <rect x="1136" y="402" width="14" height="20" rx="2" fill="#5a8a3a" stroke="#1a4a14" strokeWidth="1" />
        <text x="1143" y="416" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff">
          T1
        </text>
        <text x="1156" y="398" fontSize="9" fill="#1a4a14" fontWeight="700">
          GlyT1
        </text>
        <text x="1156" y="410" fontSize="8" fill="#1a4a14">
          {t('astrocytic broad', 'astrozytisch breit')}
        </text>
        {/* uptake glyph */}
        <circle cx="1123" cy="430" r="2.5" className="bio-pw-nt-glyph-gly">
          <animate attributeName="cx" from="1123" to="1145" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="cy" from="430" to="412" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" repeatCount="indefinite" />
        </circle>
        {/* sarcosine inhibitor marker */}
        <rect x="1132" y="398" width="22" height="28" className="bio-pw-drug-marker" fill="none" rx="2" />
        <text x="1186" y="423" fontSize="8" fill="#b53b2a">
          ⊗ {t('sarcosine inhibits', 'Sarkosin hemmt')}
        </text>
      </g>

      {/* ===== Post-synaptic neuron ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-spine')}>
        <path
          d={postNeuron}
          fill="url(#gly-post-grad)"
          stroke="#3d2a55"
          strokeWidth="2.5"
          className="bio-pw-post-spine"
        />
      </g>
      <text x="970" y="618" fontSize="13" fontWeight="700" fill="#3d2a55">
        {t('POST-SYNAPTIC NEURON', 'POSTSYNAPTISCHES NEURON')}
      </text>
      <text x="970" y="632" fontSize="10" fontStyle="italic" fill="#6b4a8a">
        {t('(motor neuron / interneuron)',
           '(Motorneuron / Interneuron)')}
      </text>
      <text x="970" y="644" fontSize="10" fontStyle="italic" fill="#6b4a8a">
        {t('— somatic membrane', '— somatische Membran')}
      </text>

      {/* PSD / gephyrin scaffold band */}
      <g className="bio-pw-inspectable" onClick={inspect('postsynaptic-density')}>
        <rect x="240" y={psdY} width="850" height="11" fill="#3d2a55" opacity="0.85" />
        <rect x="240" y={psdY + 11} width="850" height="3" fill="#5a3c8a" opacity="0.6" />
        <text x="665" y={psdY + 8} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
          {t('GEPHYRIN SCAFFOLD (clusters GlyR + GABA-A)',
             'GEPHYRIN-GERÜST (clustert GlyR + GABA-A)')}
        </text>
      </g>

      {/* ===== GlyR pentamer #1: OPEN with Cl- influx ===== */}
      <g className="bio-pw-inspectable bio-pw-channel-open" onClick={inspect('glyr')}>
        {/* 5 subunits */}
        {pentamerSubunits(glyrXs[0], psdY + 14).map(({ sx, sy, isAlpha, idx }) => (
          <g key={idx}>
            <ellipse
              cx={sx}
              cy={sy}
              rx="6"
              ry="14"
              fill={isAlpha ? '#7a4ea8' : '#a98dd1'}
              stroke="#1a0e2a"
              strokeWidth="1"
            />
            <text x={sx} y={sy + 3} textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff" pointerEvents="none">
              {isAlpha ? 'α' : 'β'}
            </text>
          </g>
        ))}
        <ellipse cx={glyrXs[0]} cy={psdY + 14} rx="3" ry="10" fill="#fff8e7" />
        <text x={glyrXs[0]} y={psdY - 6} textAnchor="middle" fontSize="9" fontWeight="700" fill="#3d2a55">
          {t('GlyR (open)', 'GlyR (offen)')}
        </text>
        <text x={glyrXs[0]} y={psdY + 44} textAnchor="middle" fontSize="8" fill="#3d2a55">
          {t('3α + 2β · pentamer', '3α + 2β · Pentamer')}
        </text>
        <text x={glyrXs[0]} y={psdY + 56} textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d2a55">
          {t('Cl⁻ pore', 'Cl⁻-Pore')}
        </text>
      </g>

      {/* Cl- influx into post-synaptic cell from GlyR #1 */}
      <g pointerEvents="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={`cl-${i}`} className="bio-pw-anim-cl-influx">
            <circle
              cx={glyrXs[0]}
              cy={psdY + 30}
              r="3.6"
              className="bio-pw-ion-cl"
            >
              <animate
                attributeName="cy"
                from={psdY - 5}
                to={psdY + 90}
                dur="1.6s"
                begin={`${i * 0.3}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur="1.6s"
                begin={`${i * 0.3}s`}
                repeatCount="indefinite"
              />
            </circle>
            <text
              x={glyrXs[0]}
              y={psdY + 32}
              textAnchor="middle"
              fontSize="6"
              fontWeight="700"
              fill="#fff"
              pointerEvents="none"
            >
              Cl
              <animate
                attributeName="y"
                from={psdY - 3}
                to={psdY + 92}
                dur="1.6s"
                begin={`${i * 0.3}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur="1.6s"
                begin={`${i * 0.3}s`}
                repeatCount="indefinite"
              />
            </text>
          </g>
        ))}
      </g>

      {/* ===== GlyR pentamer #2: BOUND with glycine on alpha (open transition) ===== */}
      <g className="bio-pw-inspectable bio-pw-channel-open" onClick={inspect('glyr')}>
        {pentamerSubunits(glyrXs[1], psdY + 14).map(({ sx, sy, isAlpha, idx }) => (
          <g key={idx}>
            <ellipse
              cx={sx}
              cy={sy}
              rx="6"
              ry="14"
              fill={isAlpha ? '#7a4ea8' : '#a98dd1'}
              stroke="#1a0e2a"
              strokeWidth="1"
            />
            <text x={sx} y={sy + 3} textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff" pointerEvents="none">
              {isAlpha ? 'α' : 'β'}
            </text>
            {/* glycine bound at alpha-alpha interfaces (top alpha) */}
            {isAlpha && idx === 0 && (
              <circle cx={sx} cy={sy - 16} r="2.6" className="bio-pw-nt-glyph-gly" />
            )}
            {isAlpha && idx === 2 && (
              <circle cx={sx} cy={sy - 16} r="2.6" className="bio-pw-nt-glyph-gly" />
            )}
          </g>
        ))}
        <ellipse cx={glyrXs[1]} cy={psdY + 14} rx="3" ry="10" fill="#fff8e7" />
        <text x={glyrXs[1]} y={psdY - 6} textAnchor="middle" fontSize="9" fontWeight="700" fill="#3d2a55">
          {t('GlyR (bound)', 'GlyR (besetzt)')}
        </text>
        <text x={glyrXs[1]} y={psdY + 44} textAnchor="middle" fontSize="8" fill="#3d2a55">
          {t('glycine on α-subunits', 'Glycin an α-Untereinheiten')}
        </text>
      </g>

      {/* ===== GlyR pentamer #3: BLOCKED by strychnine ===== */}
      <g className="bio-pw-inspectable bio-pw-channel-closed" onClick={inspect('strychnine')}>
        {pentamerSubunits(glyrXs[2], psdY + 14).map(({ sx, sy, isAlpha, idx }) => (
          <g key={idx}>
            <ellipse
              cx={sx}
              cy={sy}
              rx="6"
              ry="14"
              fill={isAlpha ? '#88789a' : '#a99cb6'}
              stroke="#1a0e2a"
              strokeWidth="1"
            />
            <text x={sx} y={sy + 3} textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff" pointerEvents="none">
              {isAlpha ? 'α' : 'β'}
            </text>
          </g>
        ))}
        <ellipse cx={glyrXs[2]} cy={psdY + 14} rx="2" ry="8" fill="#1a0e2a" />
        {/* strychnine triangles on alpha subunits */}
        {pentamerSubunits(glyrXs[2], psdY + 14).map(({ sx, sy, isAlpha, idx }) =>
          isAlpha ? (
            <polygon
              key={`stry-${idx}`}
              points={`${sx - 4},${sy - 18} ${sx + 4},${sy - 18} ${sx},${sy - 12}`}
              fill="#b53b2a"
              stroke="#5a0808"
              strokeWidth="0.8"
            />
          ) : null,
        )}
        <text x={glyrXs[2]} y={psdY - 6} textAnchor="middle" fontSize="9" fontWeight="700" fill="#b53b2a">
          {t('GlyR (blocked)', 'GlyR (blockiert)')}
        </text>
        <text x={glyrXs[2]} y={psdY + 44} textAnchor="middle" fontSize="8" fontWeight="700" fill="#b53b2a">
          {t('+ strychnine', '+ Strychnin')}
        </text>
        <text x={glyrXs[2]} y={psdY + 56} textAnchor="middle" fontSize="8" fontStyle="italic" fill="#b53b2a">
          {t('competitive antagonist', 'kompetitiver Antagonist')}
        </text>
        <rect
          x={glyrXs[2] - 18}
          y={psdY - 4}
          width="36"
          height="32"
          className="bio-pw-drug-marker"
          fill="none"
          rx="3"
        />
      </g>

      {/* Picrotoxin marker on GlyR + crossover note */}
      <g pointerEvents="none">
        <line x1={glyrXs[2] + 18} y1={psdY + 14} x2="930" y2="612" stroke="#b53b2a" strokeWidth="0.8" strokeDasharray="2 2" />
        <rect x="930" y="612" width="160" height="50" rx="6" fill="#fff" stroke="#b53b2a" strokeWidth="1" />
        <text x="1010" y="628" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b53b2a">
          {t('PICROTOXIN', 'PICROTOXIN')}
        </text>
        <text x="938" y="642" fontSize="7.5" fill="#b53b2a">
          {t('also blocks GlyR & GABA-A', 'blockiert auch GlyR & GABA-A')}
        </text>
        <text x="938" y="654" fontSize="7.5" fontStyle="italic" fill="#b53b2a">
          {t('non-competitive channel block', 'nicht-kompetitive Kanalblockade')}
        </text>
      </g>

      {/* Gephyrin anchor below PSD */}
      <g pointerEvents="none">
        {[300, 400, 500, 600, 700, 800, 900, 1000].map((x, i) => (
          <g key={`geph-${i}`}>
            <circle cx={x} cy={psdY + 70} r="6" fill="#5a3c8a" stroke="#1a0e2a" strokeWidth="0.6" />
            <line x1={x} y1={psdY + 64} x2={x} y2={psdY + 28} stroke="#5a3c8a" strokeWidth="0.7" strokeDasharray="2 2" />
          </g>
        ))}
        <text x="660" y={psdY + 92} textAnchor="middle" fontSize="9" fontStyle="italic" fill="#3d2a55">
          {t('gephyrin clusters anchor GlyR/GABA-A',
             'Gephyrin-Cluster verankern GlyR/GABA-A')}
        </text>
      </g>

      {/* ===== NMDA glycine co-agonist site cross-reference ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('nmda-nr1')}>
        <rect x="40" y="700" width="240" height="170" rx="8" fill="#fff" stroke="#7a4218" strokeWidth="1.4" />
        <text x="160" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7a4218">
          {t('CROSS-REF: glycine on NMDA', 'QUERVERWEIS: Glycin am NMDA')}
        </text>
        <text x="160" y="732" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#7a4218">
          {t('see Glutamate stage', 'siehe Glutamat-Stufe')}
        </text>
        {/* Mini NMDA receptor sketch */}
        <g transform="translate(110 770)">
          {/* Two NR1 + two NR2 subunits */}
          <ellipse cx="0" cy="0" rx="6" ry="20" fill="#c25a18" stroke="#3a1808" strokeWidth="0.8" />
          <ellipse cx="14" cy="0" rx="6" ry="20" fill="#a64818" stroke="#3a1808" strokeWidth="0.8" />
          <ellipse cx="28" cy="0" rx="6" ry="20" fill="#c25a18" stroke="#3a1808" strokeWidth="0.8" />
          <ellipse cx="42" cy="0" rx="6" ry="20" fill="#a64818" stroke="#3a1808" strokeWidth="0.8" />
          <text x="0" y="3" textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff">
            NR1
          </text>
          <text x="14" y="3" textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff">
            NR2
          </text>
          <text x="28" y="3" textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff">
            NR1
          </text>
          <text x="42" y="3" textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff">
            NR2
          </text>
          {/* glycine bound at NR1 */}
          <circle cx="0" cy="-24" r="3" className="bio-pw-nt-glyph-gly" />
          <circle cx="28" cy="-24" r="3" className="bio-pw-nt-glyph-gly" />
          {/* glutamate at NR2 */}
          <circle cx="14" cy="-24" r="3" fill="#c25a18" stroke="#5a2008" strokeWidth="0.6" />
          <circle cx="42" cy="-24" r="3" fill="#c25a18" stroke="#5a2008" strokeWidth="0.6" />
        </g>
        <text x="160" y="810" textAnchor="middle" fontSize="9" fill="#3d2a55">
          {t('Glycine = obligate co-agonist on NR1',
             'Glycin = obligater Co-Agonist an NR1')}
        </text>
        <text x="160" y="822" textAnchor="middle" fontSize="9" fill="#7a4218">
          {t('No glycine → no NMDA activation', 'Ohne Glycin → kein NMDA aktiv')}
        </text>
        <text x="160" y="836" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7a4218">
          {t('DUAL ROLE of glycine', 'DOPPELROLLE des Glycins')}
        </text>
        <text x="160" y="852" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d2a55">
          {t('inhibitory at GlyR · excitatory aid at NMDA',
             'hemmend an GlyR · erregend-helfend an NMDA')}
        </text>
      </g>

      {/* ===== Right-side panel: Spinal cord cross-section ===== */}
      <g>
        <rect x="1160" y="60" width="230" height="270" rx="8" fill="#fbf6ff" stroke="#3d2a55" strokeWidth="1.2" />
        <text x="1275" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3d2a55">
          {t('SPINAL CORD CONTEXT', 'RÜCKENMARK-KONTEXT')}
        </text>

        {/* Cord cross-section: butterfly grey matter */}
        <g className="bio-pw-inspectable" onClick={inspect('dorsal-horn')}>
          <ellipse cx="1275" cy="200" rx="100" ry="100" fill="url(#gly-cord-grad)" stroke="#3d2a55" strokeWidth="1.6" />
          {/* Grey matter butterfly */}
          <path
            d="M 1235 150 Q 1255 140 1275 150 Q 1295 140 1315 150
               Q 1325 170 1310 195 Q 1325 215 1315 240
               Q 1295 252 1275 245 Q 1255 252 1235 240
               Q 1225 215 1240 195 Q 1225 170 1235 150 Z"
            fill="#a98dd1"
            stroke="#3d2a55"
            strokeWidth="1"
            opacity="0.6"
          />
          {/* central canal */}
          <circle cx="1275" cy="198" r="3" fill="#fff" stroke="#3d2a55" strokeWidth="0.8" />
        </g>
        <text x="1275" y="120" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d2a55">
          {t('dorsal (sensory)', 'dorsal (sensorisch)')}
        </text>
        <text x="1275" y="290" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d2a55">
          {t('ventral (motor)', 'ventral (motorisch)')}
        </text>
        <text x="1190" y="200" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d2a55">
          L
        </text>
        <text x="1360" y="200" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d2a55">
          R
        </text>

        {/* Renshaw cell loop */}
        <circle cx="1255" cy="225" r="6" fill="#7a4ea8" stroke="#1a0e2a" strokeWidth="0.8" />
        <text x="1240" y="230" fontSize="7" fontWeight="700" fill="#3d2a55" textAnchor="end">
          R
        </text>
        <text x="1230" y="240" fontSize="7" fontStyle="italic" fill="#3d2a55" textAnchor="end">
          {t('Renshaw', 'Renshaw')}
        </text>
        {/* motor neuron */}
        <circle cx="1295" cy="225" r="8" fill="#c8a558" stroke="#5a3c10" strokeWidth="0.8" />
        <text x="1295" y="228" fontSize="7" fontWeight="700" fill="#5a3c10" textAnchor="middle">
          MN
        </text>
        {/* recurrent inhibition arrow */}
        <path
          d="M 1295 218 Q 1310 200 1295 195 Q 1280 195 1268 210 Q 1258 220 1255 220"
          fill="none"
          stroke="#3d2a55"
          strokeWidth="1"
          markerEnd="url(#gly-arrow)"
        />
        <path
          d="M 1255 230 Q 1270 240 1290 232"
          fill="none"
          stroke="#5a3c8a"
          strokeWidth="1"
          markerEnd="url(#gly-arrow)"
        />
        <text x="1325" y="200" fontSize="7" fontStyle="italic" fill="#3d2a55">
          {t('recurrent', 'rekurrent')}
        </text>
        <text x="1325" y="210" fontSize="7" fontStyle="italic" fill="#3d2a55">
          {t('inhibition', 'Hemmung')}
        </text>

        {/* Reciprocal inhibition: Ia inhibitory interneuron */}
        <circle cx="1310" cy="160" r="5" fill="#7a4ea8" stroke="#1a0e2a" strokeWidth="0.8" />
        <text x="1318" y="158" fontSize="7" fill="#3d2a55">
          Ia-IN
        </text>
        <line x1="1310" y1="165" x2="1305" y2="218" stroke="#5a3c8a" strokeWidth="1" markerEnd="url(#gly-arrow)" />

        <text x="1275" y="318" textAnchor="middle" fontSize="8" fontStyle="italic" fill="#3d2a55">
          {t('Renshaw + Ia-IN are GLYCINERGIC',
             'Renshaw + Ia-IN sind GLYZINERG')}
        </text>
      </g>

      {/* ===== Right-side panel: Drug effects ===== */}
      <g>
        <rect x="1160" y="340" width="230" height="220" rx="8" fill="#fff" stroke="#b53b2a" strokeWidth="1" />
        <text x="1275" y="360" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b53b2a">
          {t('DRUG EFFECTS', 'WIRKSTOFFE')}
        </text>

        {/* Strychnine */}
        <g className="bio-pw-inspectable" onClick={inspect('strychnine')}>
          <text x="1170" y="378" fontSize="9" fontWeight="700" fill="#b53b2a">
            {t('Strychnine', 'Strychnin')}
          </text>
          <text x="1170" y="390" fontSize="8" fill="#b53b2a">
            {t('competitive GlyR antagonist', 'kompetitiver GlyR-Antagonist')}
          </text>
          <text x="1170" y="400" fontSize="8" fill="#b53b2a">
            {t('→ tetanic spasms, opisthotonus', '→ tetanische Krämpfe, Opisthotonus')}
          </text>
          <text x="1170" y="410" fontSize="8" fontStyle="italic" fill="#b53b2a">
            LD₅₀ ~1–2 mg/kg
          </text>
        </g>

        {/* Tetanus toxin */}
        <g className="bio-pw-inspectable" onClick={inspect('strychnine')}>
          <text x="1170" y="426" fontSize="9" fontWeight="700" fill="#b53b2a">
            {t('Tetanus toxin', 'Tetanustoxin')}
          </text>
          <text x="1170" y="438" fontSize="8" fill="#b53b2a">
            {t('cleaves VAMP/synaptobrevin', 'spaltet VAMP/Synaptobrevin')}
          </text>
          <text x="1170" y="448" fontSize="8" fill="#b53b2a">
            {t('→ no Gly+GABA release → spastic',
               '→ keine Gly+GABA-Freisetzung → spastisch')}
          </text>
        </g>

        {/* Sarcosine */}
        <g>
          <text x="1170" y="466" fontSize="9" fontWeight="700" fill="#3d2a55">
            {t('Sarcosine', 'Sarkosin')}
          </text>
          <text x="1170" y="478" fontSize="8" fill="#3d2a55">
            {t('GlyT1 inhibitor', 'GlyT1-Hemmer')}
          </text>
          <text x="1170" y="488" fontSize="8" fill="#3d2a55">
            {t('↑ Gly at NMDA · schizophrenia adj.',
               '↑ Gly am NMDA · Schizophrenie-Adj.')}
          </text>
        </g>

        {/* Glycine itself */}
        <g>
          <text x="1170" y="506" fontSize="9" fontWeight="700" fill="#3d2a55">
            {t('Glycine (oral)', 'Glycin (oral)')}
          </text>
          <text x="1170" y="518" fontSize="8" fill="#3d2a55">
            {t('crosses BBB poorly', 'überquert BHS schlecht')}
          </text>
          <text x="1170" y="528" fontSize="8" fill="#3d2a55">
            {t('experimental for schizophrenia',
               'experimentell bei Schizophrenie')}
          </text>
        </g>

        {/* Picrotoxin (already mentioned but in panel too) */}
        <g>
          <text x="1170" y="546" fontSize="8" fontStyle="italic" fill="#b53b2a">
            {t('Picrotoxin → blocks GlyR + GABA-A',
               'Picrotoxin → blockiert GlyR + GABA-A')}
          </text>
        </g>
      </g>

      {/* ===== Right-side panel: Disease ===== */}
      <g>
        <rect x="1160" y="570" width="230" height="160" rx="8" fill="#f4eaff" stroke="#5a2670" strokeWidth="1" />
        <text x="1275" y="590" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a2670">
          {t('CLINICAL', 'KLINIK')}
        </text>

        <g>
          <text x="1170" y="608" fontSize="9" fontWeight="700" fill="#5a2670">
            {t('Hyperekplexia (startle disease)',
               'Hyperekplexie (Schreckkrankheit)')}
          </text>
          <text x="1170" y="619" fontSize="8" fill="#5a2670">
            {t('GlyR α₁ mutations', 'GlyR-α₁-Mutationen')}
          </text>
          <text x="1170" y="629" fontSize="8" fill="#5a2670">
            {t('exaggerated startle, stiffness',
               'überstarke Schreckreaktion, Steife')}
          </text>
        </g>

        <g>
          <text x="1170" y="648" fontSize="9" fontWeight="700" fill="#5a2670">
            {t('Tetanus', 'Wundstarrkrampf')}
          </text>
          <text x="1170" y="659" fontSize="8" fill="#5a2670">
            {t('C. tetani toxin → loss of inhibition',
               'C. tetani-Toxin → Hemmungs-Verlust')}
          </text>
          <text x="1170" y="669" fontSize="8" fill="#5a2670">
            {t('lockjaw, opisthotonus', 'Kieferklemme, Opisthotonus')}
          </text>
        </g>

        <g>
          <text x="1170" y="688" fontSize="9" fontWeight="700" fill="#5a2670">
            {t('Strychnine poisoning', 'Strychnin-Vergiftung')}
          </text>
          <text x="1170" y="699" fontSize="8" fill="#5a2670">
            {t('tetanic convulsions while CONSCIOUS',
               'tetanische Krämpfe bei BEWUSSTSEIN')}
          </text>
          <text x="1170" y="709" fontSize="8" fontStyle="italic" fill="#5a2670">
            {t('asphyxia from diaphragm spasm',
               'Asphyxie durch Zwerchfell-Krampf')}
          </text>
        </g>
      </g>

      {/* ===== Bottom panel: Quantitative facts ===== */}
      <g pointerEvents="none">
        <rect x="290" y="700" width="320" height="105" rx="8" fill="#fff8e7" stroke="#5a3c10" strokeWidth="1" />
        <text x="450" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a3c10">
          {t('QUANTITATIVE FACTS', 'QUANTITATIVE FAKTEN')}
        </text>
        <text x="304" y="738" fontSize="9" fill="#5a3c10">
          • {t('Main inhibitory NT in spinal cord + brainstem',
                'Wichtigster hemmender NT in Rückenmark + Hirnstamm')}
        </text>
        <text x="304" y="752" fontSize="9" fill="#5a3c10">
          • {t('GlyR pentameric Cl⁻ channel — sister of GABA-A',
                'GlyR pentamerer Cl⁻-Kanal — Schwester von GABA-A')}
        </text>
        <text x="304" y="766" fontSize="9" fill="#5a3c10">
          • {t('Adult stoichiometry 3α₁ + 2β · developmental: α₂',
                'Adult-Stöch. 3α₁ + 2β · Entwicklung: α₂')}
        </text>
        <text x="304" y="780" fontSize="9" fill="#5a3c10">
          • {t('Strychnine LD₅₀ ~1–2 mg/kg in humans',
                'Strychnin LD₅₀ ~1–2 mg/kg beim Mensch')}
        </text>
        <text x="304" y="794" fontSize="9" fill="#5a3c10">
          • {t('vGAT same transporter as GABA',
                'vGAT gleicher Transporter wie GABA')}
        </text>
      </g>

      {/* ===== Bottom panel: Mirror image teaser (tetanus vs botulinum) ===== */}
      <g pointerEvents="none">
        <rect x="630" y="700" width="320" height="105" rx="8" fill="#fff" stroke="#1a4f8a" strokeWidth="1" />
        <text x="790" y="720" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1a4f8a">
          {t('MIRROR IMAGES — toxins', 'SPIEGELBILDER — Toxine')}
        </text>
        <text x="644" y="738" fontSize="9" fontWeight="700" fill="#a82a2a">
          {t('Tetanus toxin → SPASTIC', 'Tetanustoxin → SPASTISCH')}
        </text>
        <text x="644" y="751" fontSize="8" fill="#1a4f8a">
          {t('blocks INHIBITORY release (Gly+GABA)',
             'blockiert HEMMENDE Freisetzung (Gly+GABA)')}
        </text>
        <text x="644" y="763" fontSize="8" fill="#1a4f8a">
          {t('→ no inhibition → muscle locked ON',
             '→ keine Hemmung → Muskel dauer-AN')}
        </text>
        <text x="644" y="780" fontSize="9" fontWeight="700" fill="#3a6a28">
          {t('Botulinum toxin → FLACCID', 'Botulinumtoxin → SCHLAFF')}
        </text>
        <text x="644" y="793" fontSize="8" fill="#1a4f8a">
          {t('blocks ACh release at NMJ → no excitation',
             'blockiert ACh am NMJ → keine Erregung')}
        </text>
      </g>

      {/* ===== Bottom-left voltage trace inset (IPSP) ===== */}
      <g>
        <rect x="40" y="540" width="240" height="150" rx="8" fill="#fff8e7" stroke="#5a3c10" strokeWidth="1" />
        <text x="160" y="560" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a3c10">
          {t('IPSP at glycinergic synapse', 'IPSP an glyzinerger Synapse')}
        </text>
        {/* axes */}
        <line x1="60" y1="660" x2="270" y2="660" stroke="#5a3c10" strokeWidth="1" />
        <line x1="60" y1="570" x2="60" y2="660" stroke="#5a3c10" strokeWidth="1" />
        <text x="55" y="575" textAnchor="end" fontSize="8" fill="#5a3c10">
          mV
        </text>
        <text x="270" y="675" textAnchor="end" fontSize="8" fill="#5a3c10">
          ms
        </text>
        {/* baseline (-65 mV) */}
        <line x1="60" y1="610" x2="270" y2="610" stroke="#a07b14" strokeWidth="0.6" strokeDasharray="2 2" />
        <text x="58" y="613" textAnchor="end" fontSize="7" fill="#a07b14">
          −65
        </text>
        {/* IPSP — hyperpolarising dip */}
        <path
          d="M 60 610 L 110 610 Q 130 610 140 640 Q 150 655 165 645 Q 180 635 200 620 Q 220 612 270 610"
          stroke="#5a3c8a"
          strokeWidth="2"
          fill="none"
        />
        {/* sweep cursor */}
        <line x1="60" y1="570" x2="60" y2="660" stroke="#3d2a55" strokeWidth="1.4" opacity="0.85">
          <animate attributeName="x1" from="60" to="270" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="x2" from="60" to="270" dur="2.2s" repeatCount="indefinite" />
        </line>
        <text x="160" y="685" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#5a3c10">
          {t('hyperpolarisation by Cl⁻ entry',
             'Hyperpolarisation durch Cl⁻-Einstrom')}
        </text>
      </g>

      {/* ===== Membrane bilayer accents ===== */}
      <g pointerEvents="none" opacity="0.35">
        {Array.from({ length: 60 }, (_, i) => 250 + i * 15).filter((x) => x < 1080).map((x, i) => (
          <circle key={`prehead-${i}`} cx={x} cy={378} r="2.2" fill="#5a3c8a" />
        ))}
        {Array.from({ length: 60 }, (_, i) => 240 + i * 14).filter((x) => x < 1080).map((x, i) => (
          <circle key={`posthead-${i}`} cx={x} cy={452} r="2.2" fill="#3d2a55" />
        ))}
      </g>

      {/* ===== Cl- ions ambient in cleft ===== */}
      <g pointerEvents="none" opacity="0.5">
        {[300, 380, 460, 540, 1000, 1060].map((x, i) => (
          <circle
            key={`clamb-${i}`}
            cx={x}
            cy={415}
            r="2.4"
            className="bio-pw-ion-cl"
          />
        ))}
      </g>

      {/* ===== Brainstem region label (top-right inset overlap) — small ===== */}
      <g className="bio-pw-inspectable" onClick={inspect('brainstem')}>
        <text x="1160" y="56" fontSize="9" fontStyle="italic" fill="#3d2a55">
          {t('▶ brainstem context', '▶ Hirnstamm-Kontext')}
        </text>
      </g>

      {/* ===== Hotspot layer (last) ===== */}
      <HotspotLayer hotspots={hotspots} onAction={onHotspotAction} />
    </svg>
  );
}

export default memo(GlycineDetailLayout);
