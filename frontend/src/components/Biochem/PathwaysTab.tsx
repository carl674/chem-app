import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { RESPIRATORY_CHAIN } from '../../data/pathways/respiratory-chain';
import { NEURO_PATHWAY } from '../../data/pathways/neuro-pathway';
import type { PathwayMap } from '../../types/pathway';
import PathwayMapView from './PathwayMap/PathwayMapView';

const CATALOGUE: PathwayMap[] = [RESPIRATORY_CHAIN, NEURO_PATHWAY];

export default function PathwaysTab() {
  const { lang } = useLang();
  const [active, setActive] = useState<PathwayMap | null>(null);
  const t = (en: string, de: string) => (lang === 'de' ? de : en);

  if (active) {
    return <PathwayMapView pathway={active} onClose={() => setActive(null)} />;
  }

  return (
    <div className="bio-pw-tab">
      <h3 style={{ color: '#00d4ff', fontSize: '1rem', marginBottom: 8 }}>
        {t('Pathways', 'Pathways')}
      </h3>
      <p style={{ color: '#9aa', fontSize: '0.85rem', marginTop: 0, marginBottom: 16, maxWidth: 720 }}>
        {t(
          'Click a pathway to enter its living map. More pathways follow in later phases.',
          'Klicke einen Pathway an, um die lebende Karte zu oeffnen. Weitere Pathways folgen in spaeteren Phasen.',
        )}
      </p>

      <div className="bio-pw-card-grid">
        {CATALOGUE.map((p) => (
          <button
            key={p.id}
            className="bio-pw-card"
            onClick={() => setActive(p)}
            type="button"
          >
            <div className="bio-pw-card-name">{lang === 'de' ? p.name.de : p.name.en}</div>
            {p.description && (
              <div className="bio-pw-card-desc">
                {lang === 'de' ? p.description.de : p.description.en}
              </div>
            )}
            <div className="bio-pw-card-cta">
              {t('Open map →', 'Karte oeffnen →')}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
