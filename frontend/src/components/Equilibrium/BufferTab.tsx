import { useState } from 'react';
import type { Lang } from '../../i18n/translations';

interface Props {
  protonData: any;
  lang: Lang;
}

export default function BufferTab({ protonData, lang }: Props) {
  const en = lang === 'en';
  const concepts = protonData?.concepts || [];
  const phScale = protonData?.ph_scale || [];
  const [hoveredPh, setHoveredPh] = useState<number | null>(null);

  // Buffer demo state
  const [bufferPh, setBufferPh] = useState(7.4);
  const [waterPh, setWaterPh] = useState(7.0);
  const [addCount, setAddCount] = useState(0);

  const addAcidToBuffer = () => {
    setBufferPh(prev => Math.max(6.8, prev - 0.05));
    setWaterPh(prev => Math.max(2.0, prev - 0.8));
    setAddCount(prev => prev + 1);
  };

  const addBaseToBuffer = () => {
    setBufferPh(prev => Math.min(8.0, prev + 0.05));
    setWaterPh(prev => Math.min(12.0, prev + 0.8));
    setAddCount(prev => prev + 1);
  };

  const resetBuffer = () => {
    setBufferPh(7.4);
    setWaterPh(7.0);
    setAddCount(0);
  };

  const phToColor = (ph: number) => {
    if (ph < 3) return '#ff2200';
    if (ph < 5) return '#ff6600';
    if (ph < 6.5) return '#cccc00';
    if (ph < 7.5) return '#00cc00';
    if (ph < 9) return '#00aacc';
    if (ph < 11) return '#0066ff';
    return '#6600ff';
  };

  const bufferConcept = concepts.find((c: any) => c.id === 'buffer_systems');
  const amphotericConcept = concepts.find((c: any) => c.id === 'amphoteric');

  return (
    <div>
      {/* Buffer Systems Visual Demo */}
      <div className="eq-buffer-visual">
        <h3 style={{ color: '#ffd700', fontSize: '1.1rem', margin: '0 0 0.3rem' }}>
          {en ? 'Buffer vs No Buffer: Interactive Demo' : 'Puffer vs Kein Puffer: Interaktive Demo'}
        </h3>
        <p style={{ color: '#8899aa', fontSize: '0.85rem', margin: '0 0 1rem' }}>
          {en
            ? 'Add acid or base and see how a buffer resists pH changes while plain water changes dramatically!'
            : 'Gib Saeure oder Base zu und sieh wie ein Puffer pH-Aenderungen widersteht, waehrend reines Wasser sich dramatisch aendert!'}
        </p>

        <div className="eq-buffer-demo">
          {/* Buffer beaker */}
          <div className="eq-buffer-beaker">
            <div className="beaker-label">{en ? 'Buffer Solution' : 'Pufferloesung'}</div>
            <div className="beaker-label" style={{ fontSize: '0.72rem' }}>CH3COOH / CH3COO⁻</div>
            <div className="eq-buffer-bar">
              <div className="eq-buffer-fill" style={{
                height: `${Math.max(20, Math.min(95, (bufferPh / 14) * 100))}%`,
                background: phToColor(bufferPh),
              }} />
            </div>
            <div className="eq-buffer-ph">pH {bufferPh.toFixed(2)}</div>
            <div style={{ color: '#66cc66', fontSize: '0.75rem' }}>
              {en ? 'Stable!' : 'Stabil!'}
            </div>
          </div>

          {/* Water beaker */}
          <div className="eq-buffer-beaker">
            <div className="beaker-label">{en ? 'Plain Water' : 'Reines Wasser'}</div>
            <div className="beaker-label" style={{ fontSize: '0.72rem' }}>H2O</div>
            <div className="eq-buffer-bar">
              <div className="eq-buffer-fill" style={{
                height: `${Math.max(20, Math.min(95, (waterPh / 14) * 100))}%`,
                background: phToColor(waterPh),
              }} />
            </div>
            <div className="eq-buffer-ph">pH {waterPh.toFixed(1)}</div>
            <div style={{ color: '#ff6347', fontSize: '0.75rem' }}>
              {addCount > 0 ? (en ? 'Huge change!' : 'Riesige Aenderung!') : ''}
            </div>
          </div>
        </div>

        <div className="eq-buffer-btns">
          <button className="eq-buffer-btn" onClick={addAcidToBuffer}>
            {en ? '+ Add H⁺ (acid)' : '+ H⁺ zugeben (Saeure)'}
          </button>
          <button className="eq-buffer-btn" onClick={addBaseToBuffer}>
            {en ? '+ Add OH⁻ (base)' : '+ OH⁻ zugeben (Base)'}
          </button>
          <button className="eq-buffer-btn reset" onClick={resetBuffer}>
            {en ? 'Reset' : 'Zuruecksetzen'}
          </button>
        </div>

        {addCount > 0 && (
          <div style={{ textAlign: 'center', marginTop: '0.8rem', color: '#e8d888', fontSize: '0.85rem' }}>
            {en
              ? `After ${addCount} additions: Buffer changed by ${Math.abs(bufferPh - 7.4).toFixed(2)} pH units. Water changed by ${Math.abs(waterPh - 7.0).toFixed(1)} pH units!`
              : `Nach ${addCount} Zugaben: Puffer aenderte sich um ${Math.abs(bufferPh - 7.4).toFixed(2)} pH-Einheiten. Wasser aenderte sich um ${Math.abs(waterPh - 7.0).toFixed(1)} pH-Einheiten!`
            }
          </div>
        )}
      </div>

      {/* Buffer concept explanation */}
      {bufferConcept && (
        <div className="eq-buffer-section">
          <div className="eq-concept-card">
            <h3>{bufferConcept[`name_${lang}`] || bufferConcept.name_en}</h3>
            <p>{bufferConcept[`explanation_${lang}`] || bufferConcept.explanation_en}</p>
          </div>
        </div>
      )}

      {/* Blood Buffer System */}
      <div className="eq-blood-buffer">
        <h4>{en ? 'Blood Buffer System' : 'Blutpuffersystem'}</h4>
        <p>
          {en
            ? 'Your blood MUST stay between pH 7.35-7.45. Even small changes can be fatal! The carbonic acid/bicarbonate buffer system keeps it stable:'
            : 'Dein Blut MUSS zwischen pH 7,35-7,45 bleiben. Selbst kleine Aenderungen koennen toedlich sein! Das Kohlensaeure/Hydrogencarbonat-Puffersystem haelt es stabil:'}
        </p>
        <div className="eq-blood-equation">
          CO2 + H2O ⇌ H2CO3 ⇌ H⁺ + HCO3⁻
        </div>
        <p>
          {en
            ? 'Add acid (H⁺): HCO3⁻ absorbs it → H2CO3 → CO2 (you breathe it out!). Add base (OH⁻): H2CO3 neutralizes it. Breathing rate adjusts CO2 levels to fine-tune pH.'
            : 'Saeure zugeben (H⁺): HCO3⁻ absorbiert es → H2CO3 → CO2 (du atmest es aus!). Base zugeben (OH⁻): H2CO3 neutralisiert es. Atemfrequenz reguliert CO2-Spiegel zur pH-Feineinstellung.'}
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
          <div className="eq-example-k">pH {'<'} 7.35 = Acidosis</div>
          <div className="eq-example-k" style={{ borderColor: '#00cc00', color: '#00cc00' }}>pH 7.4 = Normal</div>
          <div className="eq-example-k" style={{ borderColor: '#6699ff', color: '#6699ff' }}>pH {'>'} 7.45 = Alkalosis</div>
        </div>
      </div>

      {/* Amphoteric substances */}
      {amphotericConcept && (
        <div className="eq-amphoteric">
          <h4>{amphotericConcept[`name_${lang}`] || amphotericConcept.name_en}</h4>
          <p>{amphotericConcept[`explanation_${lang}`] || amphotericConcept.explanation_en}</p>
          <div className="eq-ampho-examples">
            <div className="eq-ampho-item">
              <div className="ampho-name">H2O</div>
              <div className="ampho-roles">{en ? 'Can donate or accept H⁺' : 'Kann H⁺ abgeben oder aufnehmen'}</div>
            </div>
            <div className="eq-ampho-item">
              <div className="ampho-name">HCO3⁻</div>
              <div className="ampho-roles">{en ? 'Bicarbonate: acid or base' : 'Hydrogencarbonat: Saeure oder Base'}</div>
            </div>
            <div className="eq-ampho-item">
              <div className="ampho-name">H2PO4⁻</div>
              <div className="ampho-roles">{en ? 'Dihydrogen phosphate' : 'Dihydrogenphosphat'}</div>
            </div>
            <div className="eq-ampho-item">
              <div className="ampho-name">{en ? 'Amino acids' : 'Aminosaeuren'}</div>
              <div className="ampho-roles">{en ? 'Zwitterions at pH 7' : 'Zwitterionen bei pH 7'}</div>
            </div>
          </div>
        </div>
      )}

      {/* pH Scale */}
      <div className="eq-ph-scale">
        <h4>{en ? 'pH Scale — Common Substances' : 'pH-Skala — Alltagsstoffe'}</h4>
        <div className="eq-ph-bar">
          {phScale.map((item: any) => (
            <div
              key={item.ph}
              className="eq-ph-segment"
              style={{ background: item.color }}
              onMouseEnter={() => setHoveredPh(item.ph)}
              onMouseLeave={() => setHoveredPh(null)}
            >
              {item.ph}
            </div>
          ))}
        </div>
        <div className="eq-ph-labels">
          <span className="acidic">{en ? 'Acidic' : 'Sauer'}</span>
          <span className="neutral">{en ? 'Neutral' : 'Neutral'}</span>
          <span className="basic">{en ? 'Basic' : 'Basisch'}</span>
        </div>
        {hoveredPh != null && phScale[hoveredPh] && (
          <div className="eq-ph-tooltip">
            <span className="ph-num" style={{ color: phScale[hoveredPh].color }}>pH {hoveredPh}</span>
            <span className="ph-substance">{phScale[hoveredPh][`substance_${lang}`] || phScale[hoveredPh].substance_en}</span>
          </div>
        )}
      </div>
    </div>
  );
}
