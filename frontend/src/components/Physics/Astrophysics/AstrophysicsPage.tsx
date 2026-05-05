import { useLang } from '../../../i18n/LanguageContext';
import HRDiagramTab from './HRDiagramTab';
import './Astrophysics.css';

export default function AstrophysicsPage() {
  const { lang } = useLang();

  return (
    <div className="astrophysics-page">
      <h2 className="astrophysics-title">
        {lang === 'de' ? 'Astrophysik' : 'Astrophysics'}
      </h2>
      <p className="astrophysics-subtitle">
        {lang === 'de' ? 'HR-Diagramm' : 'HR diagram'}
      </p>

      <HRDiagramTab />
    </div>
  );
}
