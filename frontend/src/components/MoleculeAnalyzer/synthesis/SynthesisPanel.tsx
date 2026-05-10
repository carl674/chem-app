import { useLang } from '../../../i18n/LanguageContext';
import { t } from '../../../i18n/translations';
import { useSynthesisLookup } from './useSynthesisLookup';
import type { SynthesisCascadeResult } from '../../../api/client';
import SynthesisRouteCard from './SynthesisRouteCard';
import AuditTrailView from './AuditTrailView';
import BudgetExhaustedNotice from './BudgetExhaustedNotice';

interface Props {
  smiles: string;
}

function hasClaudeBudgetExhausted(result: SynthesisCascadeResult | null): boolean {
  if (!result) return false;
  return result.budget_warnings.includes('claude_daily_exhausted');
}

export default function SynthesisPanel({ smiles }: Props) {
  const { lang } = useLang();
  const { cheap, extended, retry, triggerExtended } = useSynthesisLookup(smiles);

  if (!smiles) {
    return <div className="synth-panel-empty">{t('synthLookup.enterSmilesPrompt', lang)}</div>;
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

  const cheapResult = cheap.data;
  const cheapHasRoutes = cheapResult.routes.length > 0;

  // Cheap pass found routes — show them; extended is N/A in this case
  if (cheapHasRoutes) {
    return (
      <div className="synth-panel">
        <div className="synth-routes">
          {cheapResult.routes.map(r => (
            <SynthesisRouteCard key={r.id} route={r} />
          ))}
          <AuditTrailView entries={cheapResult.tried_stages} defaultOpen={false} />
        </div>
      </div>
    );
  }

  // Cheap pass empty — present the extended-search affordance
  return (
    <div className="synth-panel">
      <ExtendedSection
        cheapResult={cheapResult}
        extended={extended}
        triggerExtended={triggerExtended}
      />
    </div>
  );
}

interface ExtendedSectionProps {
  cheapResult: SynthesisCascadeResult;
  extended: ReturnType<typeof useSynthesisLookup>['extended'];
  triggerExtended: () => void;
}

function ExtendedSection({ cheapResult, extended, triggerExtended }: ExtendedSectionProps) {
  const { lang } = useLang();

  if (extended.status === 'idle') {
    return (
      <div className="synth-no-routes">
        <p className="synth-no-routes-msg">{t('synthLookup.noRoutes', lang)}</p>
        <button type="button" className="synth-extended-btn" onClick={triggerExtended}>
          {t('synthLookup.extendedBtn', lang)}
        </button>
        <p className="synth-extended-hint">
          {lang === 'de'
            ? 'Sucht zusaetzlich IBM RXN (ML) und Claude (KI-Vorschlag). Kann 1-2 Min dauern.'
            : 'Additionally searches IBM RXN (ML) and Claude (AI suggestion). May take 1-2 min.'}
        </p>
        <AuditTrailView entries={cheapResult.tried_stages} defaultOpen={false} />
      </div>
    );
  }

  if (extended.status === 'loading') {
    return (
      <div className="synth-extended-running">
        <div className="synth-spinner" />
        <span>
          {lang === 'de' ? 'Erweiterte Suche startet...' : 'Starting extended search...'}
        </span>
      </div>
    );
  }

  if (extended.status === 'polling') {
    const { job } = extended;
    const stageLabel = job.current_stage
      ? `Stage ${job.current_stage}${job.current_stage_name ? ` · ${job.current_stage_name}` : ''}`
      : (lang === 'de' ? 'Initialisiere...' : 'Initializing...');
    return (
      <div className="synth-extended-running">
        <div className="synth-spinner" />
        <span className="synth-extended-stage">
          {lang === 'de' ? 'Laeuft' : 'Running'}: {stageLabel}
        </span>
        <span className="synth-extended-elapsed">{Math.round(job.elapsed_ms / 1000)}s</span>
        {job.audit_so_far.length > 0 && (
          <AuditTrailView entries={job.audit_so_far} defaultOpen={true} />
        )}
      </div>
    );
  }

  if (extended.status === 'error') {
    return (
      <div className="synth-panel-error">
        <div><strong>{t('synthLookup.errorTitle', lang)}</strong></div>
        <div className="synth-error-msg">{extended.message}</div>
      </div>
    );
  }

  // extended.status === 'success'
  const extResult = extended.data;
  if (extResult.routes.length > 0) {
    return (
      <div className="synth-routes">
        {extResult.routes.map(r => (
          <SynthesisRouteCard key={r.id} route={r} />
        ))}
        <AuditTrailView entries={extResult.tried_stages} defaultOpen={false} />
      </div>
    );
  }

  // Extended also empty
  const merged = [...cheapResult.tried_stages, ...extResult.tried_stages];
  if (hasClaudeBudgetExhausted(extResult)) {
    return <BudgetExhaustedNotice auditEntries={merged} />;
  }

  return (
    <div className="synth-no-routes">
      <p className="synth-no-routes-msg">
        {lang === 'de'
          ? 'Auch die erweiterte Suche hat keine Synthese gefunden.'
          : 'Extended search also found no synthesis.'}
      </p>
      <p className="synth-extended-hint">
        {lang === 'de'
          ? 'Tipps: SMILES vereinfachen, im Catalog nach aehnlichen Strukturen suchen, oder Lehrer:in fragen.'
          : 'Tips: simplify the SMILES, search the Catalog for similar structures, or ask your teacher.'}
      </p>
      <AuditTrailView entries={merged} defaultOpen={true} />
    </div>
  );
}
