import type { Lang } from '../../../i18n/translations';

interface Props {
  source: string;
  badgeEn: string;
  badgeDe: string;
  lang: Lang;
}

// Dark-theme palette matching MoleculeAnalyzer.css (#12122a card bg).
const PALETTE: Record<string, { bg: string; fg: string; border: string }> = {
  curated:  { bg: '#062a1f', fg: '#34d399', border: '#10b981' }, // emerald
  orgsyn:   { bg: '#062a2a', fg: '#2dd4bf', border: '#14b8a6' }, // teal
  uspto:    { bg: '#0a1f3d', fg: '#60a5fa', border: '#3b82f6' }, // blue
  ibm_rxn:  { bg: '#1e1b3a', fg: '#a78bfa', border: '#8b5cf6' }, // violet
  claude:   { bg: '#3a2a08', fg: '#fbbf24', border: '#f59e0b' }, // amber
};

const FALLBACK = { bg: '#1a1a30', fg: '#9ca3af', border: '#3a3a5e' };

export default function SourceBadge({ source, badgeEn, badgeDe, lang }: Props) {
  const palette = PALETTE[source] || FALLBACK;
  const label = lang === 'de' ? badgeDe : badgeEn;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        fontSize: '0.75rem',
        fontWeight: 600,
        borderRadius: '999px',
        backgroundColor: palette.bg,
        color: palette.fg,
        border: `1px solid ${palette.border}`,
      }}
    >
      {label}
    </span>
  );
}
