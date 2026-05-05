import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import axios from 'axios';
import './SafetyModal.css';

const api = axios.create({ baseURL: `http://${window.location.hostname}:8000/api` });

interface Pictogram {
  key: string;
  symbol: string;
  name_en: string;
  name_de: string;
  svg_icon: string;
  color: string;
}

interface HStatement {
  code: string;
  en: string;
  de: string;
}

interface PStatement {
  code: string;
  en: string;
  de: string;
}

interface SafetyData {
  chemical_id: string;
  pictograms: Pictogram[];
  h_statements: HStatement[];
  p_statements: PStatement[];
  signal_word_en: string;
  signal_word_de: string;
  first_aid_en: string;
  first_aid_de: string;
  storage_en: string;
  storage_de: string;
  disposal_en: string;
  disposal_de: string;
}

interface SafetyModalProps {
  chemicalId: string;
  chemicalName: string;
  chemicalFormula: string;
  onClose: () => void;
}

// SVG icon renderers for GHS pictograms inside diamond
function GhsPictogramSVG({ icon, color }: { icon: string; color: string }) {
  const diamondPath = 'M28 2 L54 28 L28 54 L2 28 Z';

  // Inner icon based on type
  let iconContent: JSX.Element;
  switch (icon) {
    case 'flame':
      iconContent = (
        <path d="M28 14 C24 20 20 22 20 28 C20 33 24 37 28 37 C32 37 36 33 36 28 C36 24 34 22 32 20 C31 23 29 24 28 22 C27 19 28 16 28 14Z"
          fill={color} opacity="0.9" />
      );
      break;
    case 'flame-circle':
      iconContent = (
        <g>
          <circle cx="28" cy="30" r="10" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
          <path d="M28 20 C26 24 24 25 24 28 C24 31 26 33 28 33 C30 33 32 31 32 28 C32 26 31 25 30 24 C29.5 25.5 28.5 26 28 25 Z"
            fill={color} opacity="0.9" />
        </g>
      );
      break;
    case 'cylinder':
      iconContent = (
        <g>
          <rect x="22" y="18" width="12" height="22" rx="2" fill="none" stroke={color} strokeWidth="1.8" />
          <ellipse cx="28" cy="18" rx="6" ry="3" fill="none" stroke={color} strokeWidth="1.5" />
          <ellipse cx="28" cy="40" rx="6" ry="3" fill="none" stroke={color} strokeWidth="1.5" />
        </g>
      );
      break;
    case 'corrosion':
      iconContent = (
        <g>
          {/* Hand being corroded + surface */}
          <path d="M20 24 L22 20 L24 24 L26 19 L28 24 L30 18 L32 24 L34 20 L36 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <rect x="20" y="30" width="16" height="6" rx="1" fill={color} opacity="0.5" />
          <path d="M24 30 L24 26 M28 30 L28 24 M32 30 L32 27" stroke={color} strokeWidth="1.2" strokeDasharray="1.5 1" />
        </g>
      );
      break;
    case 'skull':
      iconContent = (
        <g>
          {/* Skull shape */}
          <ellipse cx="28" cy="24" rx="8" ry="9" fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx="25" cy="23" r="2" fill={color} />
          <circle cx="31" cy="23" r="2" fill={color} />
          <path d="M25 29 L27 28 L29 29 L31 28" fill="none" stroke={color} strokeWidth="1" />
          {/* Crossbones */}
          <path d="M20 36 L36 42 M36 36 L20 42" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );
      break;
    case 'exclamation':
      iconContent = (
        <g>
          <rect x="26.5" y="16" width="3" height="16" rx="1.5" fill={color} />
          <circle cx="28" cy="38" r="2" fill={color} />
        </g>
      );
      break;
    case 'health':
      iconContent = (
        <g>
          {/* Silhouette with star/damage */}
          <circle cx="28" cy="20" r="5" fill="none" stroke={color} strokeWidth="1.3" />
          <path d="M23 27 L28 26 L33 27 L33 40 L28 38 L23 40 Z" fill="none" stroke={color} strokeWidth="1.3" />
          {/* 6-point star damage indicator */}
          <path d="M28 29 L29.5 31 L32 31 L30 33 L31 35.5 L28 34 L25 35.5 L26 33 L24 31 L26.5 31 Z"
            fill={color} opacity="0.85" />
        </g>
      );
      break;
    case 'tree-fish':
      iconContent = (
        <g>
          {/* Dead tree */}
          <line x1="24" y1="18" x2="24" y2="34" stroke={color} strokeWidth="1.5" />
          <line x1="24" y1="22" x2="20" y2="19" stroke={color} strokeWidth="1.2" />
          <line x1="24" y1="25" x2="28" y2="22" stroke={color} strokeWidth="1.2" />
          {/* Dead fish */}
          <ellipse cx="32" cy="38" rx="5" ry="3" fill="none" stroke={color} strokeWidth="1.2" />
          <circle cx="35" cy="37.5" r="0.8" fill={color} />
          <path d="M27 38 L25 36 L25 40 Z" fill={color} opacity="0.7" />
        </g>
      );
      break;
    default:
      iconContent = (
        <text x="28" y="32" textAnchor="middle" fill={color} fontSize="12" fontWeight="bold">?</text>
      );
  }

  return (
    <svg width="56" height="56" viewBox="0 0 56 56">
      {/* Red diamond border */}
      <path d={diamondPath} fill="none" stroke="#cc2222" strokeWidth="2.5" />
      {/* White fill inside diamond */}
      <path d={diamondPath} fill="#1a1a2e" opacity="0.9" />
      {/* Red border again on top */}
      <path d={diamondPath} fill="none" stroke="#cc2222" strokeWidth="2" />
      {/* Icon */}
      {iconContent}
    </svg>
  );
}

export default function SafetyModal({ chemicalId, chemicalName, chemicalFormula, onClose }: SafetyModalProps) {
  const { lang } = useLang();
  const [data, setData] = useState<SafetyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    api.get(`/safety/${chemicalId}`)
      .then(r => { setData(r.data); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, [chemicalId]);

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="safety-modal-overlay" onClick={onClose}>
      <div className="safety-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="safety-modal-header">
          <h2>
            <span className="sds-badge">SDS</span>
            {chemicalName} ({chemicalFormula})
          </h2>
          <button className="safety-modal-close" onClick={onClose}>&times;</button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="safety-loading">
            <div className="safety-loading-spinner" />
            {lang === 'de' ? 'Sicherheitsdaten laden...' : 'Loading safety data...'}
          </div>
        )}

        {/* Error / No data */}
        {!loading && (error || !data) && (
          <div className="safety-no-data">
            {lang === 'de'
              ? 'Keine Sicherheitsdaten verfuegbar fuer diese Chemikalie.'
              : 'No safety data available for this chemical.'}
          </div>
        )}

        {/* Data */}
        {!loading && data && (
          <>
            {/* Signal Word */}
            <div className={`safety-signal-word ${
              (lang === 'de' ? data.signal_word_de : data.signal_word_en).toLowerCase() === 'none' ||
              (lang === 'de' ? data.signal_word_de : data.signal_word_en).toLowerCase() === 'keines'
                ? 'none'
                : (lang === 'de' ? data.signal_word_de : data.signal_word_en).toLowerCase() === 'danger' ||
                  (lang === 'de' ? data.signal_word_de : data.signal_word_en).toLowerCase() === 'gefahr'
                  ? 'danger'
                  : 'warning'
            }`}>
              {lang === 'de' ? data.signal_word_de : data.signal_word_en}
            </div>

            {/* Pictograms */}
            {data.pictograms.length > 0 && (
              <div className="safety-pictograms">
                {data.pictograms.map(pic => (
                  <div key={pic.key} className="safety-pictogram">
                    <div className="ghs-diamond">
                      <GhsPictogramSVG icon={pic.svg_icon} color={pic.color} />
                    </div>
                    <span className="ghs-diamond-label">
                      {pic.symbol}<br />
                      {lang === 'de' ? pic.name_de : pic.name_en}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* H-Statements */}
            {data.h_statements.length > 0 && (
              <div className="safety-section">
                <div className="safety-section-title">
                  {lang === 'de' ? 'H-Saetze (Gefahrenhinweise)' : 'H-Statements (Hazard)'}
                </div>
                <div className="safety-statements">
                  {data.h_statements.map(h => (
                    <div key={h.code} className="safety-stmt h-stmt">
                      <span className="safety-stmt-code">{h.code}</span>
                      <span className="safety-stmt-text">{lang === 'de' ? h.de : h.en}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* P-Statements */}
            {data.p_statements.length > 0 && (
              <div className="safety-section">
                <div className="safety-section-title">
                  {lang === 'de' ? 'P-Saetze (Sicherheitshinweise)' : 'P-Statements (Precautionary)'}
                </div>
                <div className="safety-statements">
                  {data.p_statements.map(p => (
                    <div key={p.code} className="safety-stmt p-stmt">
                      <span className="safety-stmt-code">{p.code}</span>
                      <span className="safety-stmt-text">{lang === 'de' ? p.de : p.en}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* First Aid */}
            <div className="safety-section">
              <div className="safety-section-title">
                {lang === 'de' ? 'Erste Hilfe' : 'First Aid'}
              </div>
              <div className="safety-info-block first-aid">
                <p>{lang === 'de' ? data.first_aid_de : data.first_aid_en}</p>
              </div>
            </div>

            {/* Storage */}
            <div className="safety-section">
              <div className="safety-section-title">
                {lang === 'de' ? 'Lagerung' : 'Storage'}
              </div>
              <div className="safety-info-block storage">
                <p>{lang === 'de' ? data.storage_de : data.storage_en}</p>
              </div>
            </div>

            {/* Disposal */}
            <div className="safety-section">
              <div className="safety-section-title">
                {lang === 'de' ? 'Entsorgung' : 'Disposal'}
              </div>
              <div className="safety-info-block disposal">
                <p>{lang === 'de' ? data.disposal_de : data.disposal_en}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Small SDS button to place next to chemicals in the sidebar.
 * Usage: <SDSButton chemicalId="hcl" chemicalName="Hydrochloric Acid" chemicalFormula="HCl" />
 */
export function SDSButton({ chemicalId, chemicalName, chemicalFormula }: {
  chemicalId: string;
  chemicalName: string;
  chemicalFormula: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="sds-btn"
        onClick={e => { e.stopPropagation(); setOpen(true); }}
        title="Safety Data Sheet"
      >
        SDS
      </button>
      {open && (
        <SafetyModal
          chemicalId={chemicalId}
          chemicalName={chemicalName}
          chemicalFormula={chemicalFormula}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
