import type { SynthesisAuditEntry } from '../../../api/client';
import { useLang } from '../../../i18n/LanguageContext';
import { t } from '../../../i18n/translations';
import AuditTrailView from './AuditTrailView';

interface Props {
  auditEntries: SynthesisAuditEntry[];
}

export default function BudgetExhaustedNotice({ auditEntries }: Props) {
  const { lang } = useLang();
  return (
    <div className="synth-budget-notice">
      <h4 className="synth-budget-title">
        {lang === 'de' ? 'Keine Synthese gefunden' : 'No synthesis found'}
      </h4>
      <p className="synth-budget-explain">
        {lang === 'de'
          ? 'Alle Quellen wurden durchsucht. Der KI-Vorschlag (Claude) ist heute nicht mehr verfuegbar — das Tagesbudget wurde erreicht.'
          : 'All sources were searched. The AI suggestion (Claude) is unavailable today — the daily budget has been reached.'}
      </p>
      <p className="synth-budget-retry">
        {lang === 'de'
          ? 'Wieder verfuegbar ab morgen 00:00 UTC.'
          : 'Available again tomorrow at 00:00 UTC.'}
      </p>
      <div className="synth-budget-tips">
        <strong>{lang === 'de' ? 'Was du tun kannst:' : 'What you can do:'}</strong>
        <ul>
          <li>{lang === 'de' ? 'Morgen erneut versuchen' : 'Try again tomorrow'}</li>
          <li>{lang === 'de' ? 'Im Catalog nach aehnlichen Strukturen suchen' : 'Search the Catalog for similar structures'}</li>
          <li>{lang === 'de' ? 'SMILES vereinfachen (Substituenten weglassen)' : 'Simplify SMILES (drop substituents)'}</li>
          <li>{lang === 'de' ? 'Lehrer:in fragen' : 'Ask your teacher'}</li>
        </ul>
      </div>
      <AuditTrailView entries={auditEntries} defaultOpen={true} />
    </div>
  );
}
