import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getAllFlameColors, type FlameColor } from '../../api/client';

// Element name lookup for display
const ELEMENT_NAMES: Record<string, { en: string; de: string }> = {
  Li: { en: 'Lithium', de: 'Lithium' },
  Na: { en: 'Sodium', de: 'Natrium' },
  K: { en: 'Potassium', de: 'Kalium' },
  Rb: { en: 'Rubidium', de: 'Rubidium' },
  Cs: { en: 'Cesium', de: 'Caesium' },
  Ca: { en: 'Calcium', de: 'Calcium' },
  Sr: { en: 'Strontium', de: 'Strontium' },
  Ba: { en: 'Barium', de: 'Barium' },
  Cu: { en: 'Copper', de: 'Kupfer' },
  B: { en: 'Boron', de: 'Bor' },
  Pb: { en: 'Lead', de: 'Blei' },
  Fe: { en: 'Iron', de: 'Eisen' },
  Mn: { en: 'Manganese', de: 'Mangan' },
  Zn: { en: 'Zinc', de: 'Zink' },
  In: { en: 'Indium', de: 'Indium' },
  Tl: { en: 'Thallium', de: 'Thallium' },
  As: { en: 'Arsenic', de: 'Arsen' },
  Se: { en: 'Selenium', de: 'Selen' },
};

function FlameSVG({ color, size = 1 }: { color: string; size?: number }) {
  const w = 200 * size;
  const h = 300 * size;
  const id = `flame-${color.replace('#', '')}`;
  return (
    <svg
      className="flame-svg"
      width={w}
      height={h}
      viewBox="0 0 200 300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor={color} stopOpacity="0.6" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`${id}-grad`} x1="0.5" y1="1" x2="0.5" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="20%" stopColor={color} stopOpacity="1" />
          <stop offset="70%" stopColor={color} stopOpacity="0.7" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Outer glow */}
      <ellipse cx="100" cy="160" rx="90" ry="130" fill={`url(#${id}-glow)`} className="flame-glow" />

      {/* Main flame body - blurred for soft edges */}
      <g filter={`url(#${id}-blur)`}>
        <path
          className="flame-outer"
          d="M100 30 C70 90, 40 140, 50 200 C55 230, 65 260, 80 275 C90 285, 110 285, 120 275 C135 260, 145 230, 150 200 C160 140, 130 90, 100 30Z"
          fill={`url(#${id}-grad)`}
        />
      </g>

      {/* Inner flame - brighter core */}
      <path
        className="flame-inner"
        d="M100 70 C85 110, 65 150, 70 210 C73 235, 82 255, 90 265 C95 270, 105 270, 110 265 C118 255, 127 235, 130 210 C135 150, 115 110, 100 70Z"
        fill={color}
        opacity="0.8"
      />

      {/* Hot core - white/yellow */}
      <path
        className="flame-core"
        d="M100 130 C92 155, 80 180, 82 220 C84 240, 90 255, 97 260 C100 262, 103 262, 106 258 C112 250, 118 235, 118 220 C120 180, 108 155, 100 130Z"
        fill="#ffffff"
        opacity="0.5"
      />

      {/* Flickering wisps */}
      <path
        className="flame-wisp flame-wisp-1"
        d="M85 50 C75 70, 60 100, 65 130 C68 140, 75 135, 80 120 C85 100, 90 75, 85 50Z"
        fill={color}
        opacity="0.4"
      />
      <path
        className="flame-wisp flame-wisp-2"
        d="M115 55 C125 75, 138 105, 135 130 C132 140, 125 135, 120 120 C115 100, 110 80, 115 55Z"
        fill={color}
        opacity="0.4"
      />
    </svg>
  );
}

export default function FlameTestSimulator() {
  const { lang } = useLang();
  const [flameColors, setFlameColors] = useState<Record<string, FlameColor>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [compareA, setCompareA] = useState<string | null>(null);
  const [compareB, setCompareB] = useState<string | null>(null);
  const [comparing, setComparing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllFlameColors()
      .then(setFlameColors)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const symbols = Object.keys(flameColors);

  const handleSelect = (sym: string) => {
    if (comparing) {
      if (!compareA) {
        setCompareA(sym);
      } else if (!compareB) {
        setCompareB(sym === compareA ? null : sym);
      } else {
        setCompareA(sym);
        setCompareB(null);
      }
    } else {
      setSelected(selected === sym ? null : sym);
    }
  };

  const toggleCompare = () => {
    setComparing(!comparing);
    setCompareA(null);
    setCompareB(null);
    setSelected(null);
  };

  if (loading) {
    return <div className="emission-loading">{td('em.loading', lang)}</div>;
  }

  return (
    <div className="flame-simulator">
      <div className="flame-controls">
        <button
          className={`flame-compare-btn ${comparing ? 'active' : ''}`}
          onClick={toggleCompare}
        >
          {comparing ? td('em.exitCompare', lang) : td('em.compare', lang)}
        </button>
        {comparing && (
          <span className="flame-compare-hint">{td('em.compareHint', lang)}</span>
        )}
      </div>

      <div className="flame-grid">
        {symbols.map((sym) => {
          const fc = flameColors[sym];
          const isActive = comparing
            ? sym === compareA || sym === compareB
            : sym === selected;
          return (
            <button
              key={sym}
              className={`flame-element-btn ${isActive ? 'active' : ''}`}
              onClick={() => handleSelect(sym)}
              style={{ borderColor: isActive ? fc.color : undefined }}
            >
              <span
                className="flame-element-dot"
                style={{ background: fc.color }}
              />
              <span className="flame-element-symbol">{sym}</span>
              <span className="flame-element-name">
                {ELEMENT_NAMES[sym]?.[lang] ?? sym}
              </span>
            </button>
          );
        })}
      </div>

      {/* Single flame display */}
      {!comparing && selected && flameColors[selected] && (
        <div className="flame-display">
          <div className="flame-display-inner" style={{ '--flame-color': flameColors[selected].color } as React.CSSProperties}>
            <FlameSVG color={flameColors[selected].color} />
            <div className="flame-info">
              <h3>{ELEMENT_NAMES[selected]?.[lang] ?? selected} ({selected})</h3>
              <p className="flame-color-desc">
                {lang === 'de' ? flameColors[selected].description_de : flameColors[selected].description_en}
              </p>
              <div className="flame-color-swatch" style={{ background: flameColors[selected].color }}>
                {flameColors[selected].color}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comparison display */}
      {comparing && (compareA || compareB) && (
        <div className="flame-comparison">
          {[compareA, compareB].map((sym, idx) => (
            <div key={idx} className="flame-compare-slot">
              {sym && flameColors[sym] ? (
                <div className="flame-display-inner" style={{ '--flame-color': flameColors[sym].color } as React.CSSProperties}>
                  <FlameSVG color={flameColors[sym].color} size={0.8} />
                  <div className="flame-info">
                    <h3>{ELEMENT_NAMES[sym]?.[lang] ?? sym} ({sym})</h3>
                    <p className="flame-color-desc">
                      {lang === 'de' ? flameColors[sym].description_de : flameColors[sym].description_en}
                    </p>
                    <div className="flame-color-swatch" style={{ background: flameColors[sym].color }}>
                      {flameColors[sym].color}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flame-compare-empty">
                  {td('em.selectElement', lang)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
