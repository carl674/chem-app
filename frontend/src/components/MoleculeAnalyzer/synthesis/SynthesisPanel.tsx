import { useLang } from '../../../i18n/LanguageContext';
import { t } from '../../../i18n/translations';
import { useSynthesisLookup } from './useSynthesisLookup';
import SynthesisRouteCard from './SynthesisRouteCard';
import AuditTrailView from './AuditTrailView';

interface Props {
  smiles: string;
}

export default function SynthesisPanel({ smiles }: Props) {
  const { lang } = useLang();
  const { cheap, retry } = useSynthesisLookup(smiles);

  if (!smiles) {
    return (
      <div className="synth-panel-empty">{t('synthLookup.enterSmilesPrompt', lang)}</div>
    );
  }

  if (cheap.status === 'idle' || cheap.status === 'loading') {
    return (
      <div className="synth-panel-loading">
        <div className="synth-spinner" />
        <span>{t('synthLookup.loading', lang)}</span>
      </div>
    );
  }

  if (cheap.status === 'error') {
    return (
      <div className="synth-panel-error">
        <div><strong>{t('synthLookup.errorTitle', lang)}</strong></div>
        <div className="synth-error-msg">{cheap.message}</div>
        <button type="button" onClick={retry} className="synth-retry-btn">
          {t('synthLookup.retry', lang)}
        </button>
      </div>
    );
  }

  const result = cheap.data;
  const hasRoutes = result.routes.length > 0;

  return (
    <div className="synth-panel">
      {hasRoutes ? (
        <div className="synth-routes">
          {result.routes.map(r => (
            <SynthesisRouteCard key={r.id} route={r} />
          ))}
          <AuditTrailView entries={result.tried_stages} defaultOpen={false} />
        </div>
      ) : (
        <div className="synth-no-routes">
          <p className="synth-no-routes-msg">{t('synthLookup.noRoutes', lang)}</p>
          <button type="button" className="synth-extended-btn" disabled>
            {t('synthLookup.extendedBtn', lang)}
          </button>
          <p className="synth-extended-hint">{t('synthLookup.extendedComingSoon', lang)}</p>
          <AuditTrailView entries={result.tried_stages} defaultOpen={true} />
        </div>
      )}
    </div>
  );
}
