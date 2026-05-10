import { useState } from 'react';
import type { SynthesisAuditEntry } from '../../../api/client';
import { useLang } from '../../../i18n/LanguageContext';
import { t } from '../../../i18n/translations';

interface Props {
  entries: SynthesisAuditEntry[];
  defaultOpen?: boolean;
}

const STATUS_ICON: Record<string, string> = {
  hit:              '✓',
  miss:             '○',
  error:            '✕',
  timeout:          '⏱',
  budget_exhausted: '⊘',
};

const STATUS_KEY: Record<string, string> = {
  hit:              'synthLookup.statusHit',
  miss:             'synthLookup.statusMiss',
  error:            'synthLookup.statusError',
  timeout:          'synthLookup.statusTimeout',
  budget_exhausted: 'synthLookup.statusBudgetExhausted',
};

export default function AuditTrailView({ entries, defaultOpen = false }: Props) {
  const { lang } = useLang();
  const [open, setOpen] = useState(defaultOpen);

  if (entries.length === 0) return null;

  return (
    <div className="synth-audit">
      <button
        type="button"
        className="synth-audit-toggle"
        onClick={() => setOpen(o => !o)}
      >
        {open ? '▾' : '▸'} {t('synthLookup.auditTrail', lang)}
        {' '}
        ({open ? t('synthLookup.auditHide', lang) : t('synthLookup.auditShow', lang)})
      </button>
      {open && (
        <ol className="synth-audit-list">
          {entries.map((e, i) => {
            const statusKey = STATUS_KEY[e.status] as Parameters<typeof t>[0] | undefined;
            const statusLabel = statusKey ? t(statusKey, lang) : e.status;
            return (
              <li key={i} className={`synth-audit-row synth-audit-${e.status}`}>
                <span className="synth-audit-icon">{STATUS_ICON[e.status] || '?'}</span>
                <span className="synth-audit-stage">Stage {e.stage}</span>
                <span className="synth-audit-name">{e.name}</span>
                <span className="synth-audit-status">{statusLabel}</span>
                <span className="synth-audit-ms">{e.ms} ms</span>
                {e.error && <span className="synth-audit-err">— {e.error}</span>}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
