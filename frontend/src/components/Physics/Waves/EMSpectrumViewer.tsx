import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const BANDS = [
  { id: 'radio', en: 'Radio Waves', de: 'Radiowellen', range_en: '> 1 m', freq_en: '< 300 MHz', color: '#ff4444', uses_en: 'Broadcasting, WiFi, Bluetooth', uses_de: 'Rundfunk, WLAN, Bluetooth' },
  { id: 'micro', en: 'Microwaves', de: 'Mikrowellen', range_en: '1 mm - 1 m', freq_en: '300 MHz - 300 GHz', color: '#ff8844', uses_en: 'Microwave ovens, radar, 5G', uses_de: 'Mikrowellenherde, Radar, 5G' },
  { id: 'ir', en: 'Infrared', de: 'Infrarot', range_en: '700 nm - 1 mm', freq_en: '300 GHz - 430 THz', color: '#cc4444', uses_en: 'Remote controls, thermal cameras, heating', uses_de: 'Fernbedienungen, Waermebildkameras, Heizung' },
  { id: 'vis', en: 'Visible Light', de: 'Sichtbares Licht', range_en: '400 - 700 nm', freq_en: '430 - 750 THz', color: 'linear-gradient(90deg, #8800ff, #0000ff, #00ff00, #ffff00, #ff8800, #ff0000)', uses_en: 'Vision, photography, displays', uses_de: 'Sehen, Fotografie, Bildschirme' },
  { id: 'uv', en: 'Ultraviolet', de: 'Ultraviolett', range_en: '10 - 400 nm', freq_en: '750 THz - 30 PHz', color: '#8844ff', uses_en: 'Sterilization, tanning, fluorescence', uses_de: 'Sterilisation, Braeune, Fluoreszenz' },
  { id: 'xray', en: 'X-Rays', de: 'Roentgenstrahlen', range_en: '0.01 - 10 nm', freq_en: '30 PHz - 30 EHz', color: '#4488ff', uses_en: 'Medical imaging, airport security', uses_de: 'Medizinische Bildgebung, Flughafensicherheit' },
  { id: 'gamma', en: 'Gamma Rays', de: 'Gammastrahlen', range_en: '< 0.01 nm', freq_en: '> 30 EHz', color: '#44ffaa', uses_en: 'Cancer treatment, sterilization, nuclear', uses_de: 'Krebsbehandlung, Sterilisation, Nuklear' },
];

export default function EMSpectrumViewer() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<string | null>(null);
  const sel = BANDS.find(b => b.id === selected);

  return (
    <div>
      <h3 style={{ color: '#00d4ff', marginBottom: 12 }}>{lang === 'de' ? 'Elektromagnetisches Spektrum' : 'Electromagnetic Spectrum'}</h3>
      <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', marginBottom: 16, border: '1px solid #1c1c38' }}>
        {BANDS.map(b => (
          <div key={b.id} onClick={() => setSelected(selected === b.id ? null : b.id)}
            style={{ flex: b.id === 'vis' ? 2 : 1, padding: '16px 4px', textAlign: 'center', cursor: 'pointer',
              background: b.id === 'vis' ? b.color : b.color + '33', borderRight: '1px solid #1c1c38',
              outline: selected === b.id ? '2px solid #00d4ff' : 'none', outlineOffset: -2, transition: 'all 0.15s' }}>
            <div style={{ fontSize: '0.7rem', color: '#e0e0e0', fontWeight: 600 }}>{lang === 'de' ? b.de : b.en}</div>
            <div style={{ fontSize: '0.6rem', color: '#888', marginTop: 2 }}>{b.range_en}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#556', marginBottom: 12 }}>
        ← {lang === 'de' ? 'Lange Wellenlaenge / Niedrige Energie' : 'Long Wavelength / Low Energy'}
        {' | '}
        {lang === 'de' ? 'Kurze Wellenlaenge / Hohe Energie' : 'Short Wavelength / High Energy'} →
      </div>
      {sel && (
        <div style={{ background: '#101024', border: '1px solid #1c1c38', borderRadius: 8, padding: 14 }}>
          <h4 style={{ color: '#00d4ff', marginBottom: 6 }}>{lang === 'de' ? sel.de : sel.en}</h4>
          <div style={{ fontSize: '0.82rem', color: '#aaa' }}>
            <div><strong>{lang === 'de' ? 'Wellenlaenge' : 'Wavelength'}:</strong> {sel.range_en}</div>
            <div><strong>{lang === 'de' ? 'Frequenz' : 'Frequency'}:</strong> {sel.freq_en}</div>
            <div><strong>{lang === 'de' ? 'Anwendungen' : 'Uses'}:</strong> {lang === 'de' ? sel.uses_de : sel.uses_en}</div>
          </div>
        </div>
      )}
      {/* Visible light detail */}
      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: '0.82rem', color: '#888', marginBottom: 6 }}>{lang === 'de' ? 'Sichtbares Licht (Detail)' : 'Visible Light (Detail)'}</div>
        <div style={{ height: 30, borderRadius: 6, background: 'linear-gradient(90deg, #8800ff, #4400ff, #0044ff, #00aaff, #00ff88, #44ff00, #aaff00, #ffff00, #ffaa00, #ff4400, #cc0000)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#888', marginTop: 2 }}>
          <span>400 nm ({lang === 'de' ? 'Violett' : 'Violet'})</span>
          <span>500 nm ({lang === 'de' ? 'Blau/Gruen' : 'Blue/Green'})</span>
          <span>600 nm ({lang === 'de' ? 'Gelb/Orange' : 'Yellow/Orange'})</span>
          <span>700 nm ({lang === 'de' ? 'Rot' : 'Red'})</span>
        </div>
      </div>
    </div>
  );
}
