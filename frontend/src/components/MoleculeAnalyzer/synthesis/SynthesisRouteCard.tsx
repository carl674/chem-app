import type { SynthesisRoute } from '../../../api/client';
import { useLang } from '../../../i18n/LanguageContext';
import { t } from '../../../i18n/translations';
import SourceBadge from './SourceBadge';
import SynthesisStepCard from './SynthesisStepCard';

interface Props {
  route: SynthesisRoute;
}

const DIFFICULTY_COLOR: Record<string, string> = {
  beginner:     '#10b981',
  intermediate: '#f59e0b',
  advanced:     '#ef4444',
  unknown:      '#9ca3af',
};

export default function SynthesisRouteCard({ route }: Props) {
  const { lang } = useLang();
  const target = lang === 'de' ? route.target_de : route.target_en;
  const disclaimer = lang === 'de' ? route.disclaimer_de : route.disclaimer_en;
  const showDisclaimer = disclaimer && (route.confidence === 'low' || route.confidence === 'medium');
  const isIbmRxn = route.source === 'ibm_rxn';
  const diffColor = DIFFICULTY_COLOR[route.difficulty] || DIFFICULTY_COLOR.unknown;

  return (
    <div className="synth-route">
      <div className="synth-route-header">
        <div className="synth-route-badges">
          <SourceBadge
            source={route.source}
            badgeEn={route.source_badge_en}
            badgeDe={route.source_badge_de}
            lang={lang}
          />
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              color: diffColor,
              border: `1px solid ${diffColor}`,
              borderRadius: '4px',
              padding: '1px 6px',
              textTransform: 'uppercase',
            }}
          >
            {route.difficulty}
          </span>
        </div>
        <h4 className="synth-route-target">{target}</h4>
        <code className="synth-route-smiles">{route.target_smiles}</code>
      </div>

      {isIbmRxn && (
        <div className="synth-en-hint">🌐 {t('synthLookup.englishOriginal', lang)}</div>
      )}

      {showDisclaimer && (
        <div className="synth-disclaimer">⚠ {disclaimer}</div>
      )}

      <div className="synth-steps">
        {route.steps.map(s => (
          <SynthesisStepCard key={s.step} step={s} />
        ))}
      </div>

      {route.external_url && (
        <a
          href={route.external_url}
          target="_blank"
          rel="noopener noreferrer"
          className="synth-external-link"
        >
          {t('synthLookup.originalSource', lang)} →
        </a>
      )}
    </div>
  );
}
