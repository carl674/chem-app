import type { Element } from '../../types';
import { useLang } from '../../i18n/LanguageContext';
import { t, td } from '../../i18n/translations';
import OrbitalDiagram from './OrbitalDiagram';
import BohrModel from './BohrModel';

interface Props {
  element: Element;
  onClose: () => void;
}

function formatTemp(k: number | null, lang: string): string {
  if (k === null) return lang === 'de' ? 'Unbekannt' : 'Unknown';
  const c = k - 273.15;
  return `${k.toFixed(1)} K (${c.toFixed(1)} °C)`;
}

export default function ElementDetail({ element, onClose }: Props) {
  const { lang } = useLang();

  return (
    <>
      <div className="element-detail-overlay" onClick={onClose} />
      <div className="element-detail">
        <button className="close-btn" onClick={onClose}>X</button>

        <div className="detail-header">
          <div className="big-number">#{element.atomic_number}</div>
          <div className="big-symbol">{element.symbol}</div>
          <div className="big-name">{element.name}</div>
        </div>

        <BohrModel
          symbol={element.symbol}
          atomicNumber={element.atomic_number}
          electronConfiguration={element.electron_configuration}
          width={200}
          height={200}
        />

        <p className="detail-summary">{element.summary}</p>

        <div className="detail-section">
          <h3>{t('el.basicInfo', lang)}</h3>
          <div className="detail-row">
            <span className="label">{t('el.category', lang)}</span>
            <span className="value">{td(`cat.${element.category}`, lang)}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.atomicMass', lang)}</span>
            <span className="value">{element.atomic_mass} u</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.block', lang)}</span>
            <span className="value">{element.block}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.period', lang)}</span>
            <span className="value">{element.period}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.group', lang)}</span>
            <span className="value">{element.group ?? t('el.na', lang)}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.phase', lang)}</span>
            <span className="value">{element.phase_at_stp}</span>
          </div>
        </div>

        <div className="detail-section">
          <h3>{t('el.physicalProperties', lang)}</h3>
          <div className="detail-row">
            <span className="label">{t('el.density', lang)}</span>
            <span className="value">{element.density !== null ? `${element.density} g/cm³` : t('el.unknown', lang)}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.meltingPoint', lang)}</span>
            <span className="value">{formatTemp(element.melting_point, lang)}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.boilingPoint', lang)}</span>
            <span className="value">{formatTemp(element.boiling_point, lang)}</span>
          </div>
        </div>

        <div className="detail-section">
          <h3>{t('el.atomicProperties', lang)}</h3>
          <div className="detail-row">
            <span className="label">{t('el.electronegativity', lang)}</span>
            <span className="value">{element.electronegativity ?? t('el.unknown', lang)}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.ionizationEnergy', lang)}</span>
            <span className="value">{element.ionization_energy !== null ? `${element.ionization_energy} kJ/mol` : t('el.unknown', lang)}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.electronAffinity', lang)}</span>
            <span className="value">{element.electron_affinity !== null ? `${element.electron_affinity} kJ/mol` : t('el.unknown', lang)}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.atomicRadius', lang)}</span>
            <span className="value">{element.atomic_radius !== null ? `${element.atomic_radius} pm` : t('el.unknown', lang)}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t('el.electronConfig', lang)}</span>
            <span className="value electron-config">{element.electron_configuration}</span>
          </div>
          <OrbitalDiagram electronConfiguration={element.electron_configuration} />
          <div className="detail-row">
            <span className="label">{t('el.oxidationStates', lang)}</span>
            <span className="value">
              <span className="oxidation-badges">
                {element.oxidation_states.length > 0
                  ? element.oxidation_states.map((os) => (
                      <span key={os} className="oxidation-badge">
                        {os > 0 ? `+${os}` : os}
                      </span>
                    ))
                  : t('el.unknown', lang)}
              </span>
            </span>
          </div>
        </div>

        <div className="detail-section">
          <h3>{t('el.history', lang)}</h3>
          <div className="detail-row">
            <span className="label">{t('el.discovered', lang)}</span>
            <span className="value">{element.discovery_year ?? t('el.ancient', lang)}</span>
          </div>
        </div>
      </div>
    </>
  );
}
