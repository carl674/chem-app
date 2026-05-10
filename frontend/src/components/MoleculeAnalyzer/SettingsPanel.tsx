import { useAnalyzerSettings, type AnalyzerCards } from '../../settings/AnalyzerSettings';
import { useLang } from '../../i18n/LanguageContext';
import { t } from '../../i18n/translations';

const CARD_KEYS: { key: keyof AnalyzerCards; translationKey: string }[] = [
  { key: 'structure', translationKey: 'settings.structure' },
  { key: 'basicInfo', translationKey: 'settings.basicInfo' },
  { key: 'bondTypes', translationKey: 'settings.bondTypes' },
  { key: 'physicalProps', translationKey: 'settings.physicalProps' },
  { key: 'electronegativity', translationKey: 'settings.electronegativity' },
  { key: 'acidBase', translationKey: 'settings.acidBase' },
  { key: 'functionalGroups', translationKey: 'settings.functionalGroups' },
  { key: 'intermolecularForces', translationKey: 'settings.intermolecularForces' },
  { key: 'chirality', translationKey: 'settings.chirality' },
  { key: 'estimatedProperties', translationKey: 'settings.estimatedProperties' },
  { key: 'spectroscopy', translationKey: 'settings.spectroscopy' },
  { key: 'vsepr', translationKey: 'settings.vsepr' },
  { key: 'synthesis', translationKey: 'settings.synthesis' },
];

export default function SettingsPanel() {
  const { cards, setCard, resetCards } = useAnalyzerSettings();
  const { lang } = useLang();

  const allOn = Object.values(cards).every(v => v);

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <span className="settings-label">{t('settings.title', lang)}</span>
        {!allOn && (
          <button className="settings-reset" onClick={resetCards}>
            {t('settings.reset', lang)}
          </button>
        )}
      </div>
      <div className="settings-toggles">
        {CARD_KEYS.map(({ key, translationKey }) => (
          <label key={key} className="settings-toggle">
            <input
              type="checkbox"
              checked={cards[key]}
              onChange={e => setCard(key, e.target.checked)}
            />
            <span>{t(translationKey as any, lang)}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
