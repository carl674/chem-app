import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const MEDIA = [
  { en: 'Air (20 °C)', de: 'Luft (20 °C)', v: 343 },
  { en: 'Air (0 °C)', de: 'Luft (0 °C)', v: 331 },
  { en: 'Helium', de: 'Helium', v: 1007 },
  { en: 'Water (25 °C)', de: 'Wasser (25 °C)', v: 1493 },
  { en: 'Seawater', de: 'Meerwasser', v: 1531 },
  { en: 'Glass', de: 'Glas', v: 5640 },
  { en: 'Steel', de: 'Stahl', v: 5960 },
  { en: 'Aluminum', de: 'Aluminium', v: 6420 },
  { en: 'Diamond', de: 'Diamant', v: 12000 },
];

export default function SoundPropertiesTab() {
  const { lang } = useLang();
  const [tempC, setTempC] = useState(20);
  const speedAtTemp = (331.4 + 0.6 * tempC).toFixed(1);

  return (
    <div>
      {/* Speed of sound table */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Schallgeschwindigkeit in verschiedenen Medien' : 'Speed of Sound in Different Media'}</h3>
        <table className="acoustics-table">
          <thead>
            <tr>
              <th>{lang === 'de' ? 'Medium' : 'Medium'}</th>
              <th>{lang === 'de' ? 'Geschwindigkeit (m/s)' : 'Speed (m/s)'}</th>
            </tr>
          </thead>
          <tbody>
            {MEDIA.map((m, i) => (
              <tr key={i}>
                <td>{lang === 'de' ? m.de : m.en}</td>
                <td style={{ fontFamily: 'monospace', color: '#ff8844' }}>{m.v.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Frequency & Amplitude explanation */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Frequenz & Tonhoehe' : 'Frequency & Pitch'}</h3>
        <p>
          {lang === 'de'
            ? 'Hoehere Frequenz = hoehere Tonhoehe. Das menschliche Ohr hoert 20 Hz bis 20.000 Hz. Unter 20 Hz: Infraschall. Ueber 20 kHz: Ultraschall.'
            : 'Higher frequency = higher pitch. Human hearing ranges from 20 Hz to 20,000 Hz. Below 20 Hz: infrasound. Above 20 kHz: ultrasound.'}
        </p>
        <div className="acoustics-svg-container">
          <svg viewBox="0 0 520 120" className="acoustics-svg">
            {/* Low frequency wave */}
            <text x={5} y={15} fill="#888" fontSize="10">{lang === 'de' ? 'Niedrige Frequenz (tief)' : 'Low frequency (low pitch)'}</text>
            <polyline fill="none" stroke="#ff8844" strokeWidth={2}
              points={Array.from({ length: 250 }, (_, x) => `${x + 5},${45 - 20 * Math.sin(2 * Math.PI * x / 120)}`).join(' ')} />
            {/* High frequency wave */}
            <text x={270} y={15} fill="#888" fontSize="10">{lang === 'de' ? 'Hohe Frequenz (hoch)' : 'High frequency (high pitch)'}</text>
            <polyline fill="none" stroke="#ffcc00" strokeWidth={2}
              points={Array.from({ length: 240 }, (_, x) => `${x + 270},${45 - 20 * Math.sin(2 * Math.PI * x / 40)}`).join(' ')} />
            {/* Amplitude comparison */}
            <text x={5} y={80} fill="#888" fontSize="10">{lang === 'de' ? 'Grosse Amplitude (laut)' : 'Large amplitude (loud)'}</text>
            <polyline fill="none" stroke="#ff6b6b" strokeWidth={2}
              points={Array.from({ length: 250 }, (_, x) => `${x + 5},${100 - 15 * Math.sin(2 * Math.PI * x / 60)}`).join(' ')} />
            <text x={270} y={80} fill="#888" fontSize="10">{lang === 'de' ? 'Kleine Amplitude (leise)' : 'Small amplitude (quiet)'}</text>
            <polyline fill="none" stroke="#ff6b6b" strokeWidth={1.5} opacity={0.7}
              points={Array.from({ length: 240 }, (_, x) => `${x + 270},${100 - 5 * Math.sin(2 * Math.PI * x / 60)}`).join(' ')} />
          </svg>
        </div>
      </div>

      {/* Temperature dependence calculator */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Temperaturabhaengigkeit' : 'Temperature Dependence'}</h3>
        <div className="acoustics-formula">v = 331.4 + 0.6 T (°C)</div>
        <div className="acoustics-calc-row">
          <span>T =</span>
          <input type="number" className="acoustics-input" value={tempC}
            onChange={e => setTempC(Number(e.target.value))} />
          <span>°C</span>
        </div>
        <div className="acoustics-result">
          v = {speedAtTemp} m/s
        </div>
      </div>

      {/* Compression / rarefaction SVG */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Kompressions- & Verduennungswelle' : 'Compression & Rarefaction Wave'}</h3>
        <p>
          {lang === 'de'
            ? 'Schall ist eine Longitudinalwelle: Luftmolekuele werden abwechselnd komprimiert und verduennt.'
            : 'Sound is a longitudinal wave: air molecules are alternately compressed and rarefied.'}
        </p>
        <div className="acoustics-svg-container">
          <svg viewBox="0 0 520 90" className="acoustics-svg">
            {Array.from({ length: 65 }, (_, i) => {
              const baseX = (i / 65) * 510 + 5;
              const offset = 10 * Math.sin((2 * Math.PI * i) / 16);
              const density = 0.35 + 0.65 * (1 - Math.abs(Math.sin((2 * Math.PI * i) / 16)));
              return <line key={i} x1={baseX + offset} y1={15} x2={baseX + offset} y2={60}
                stroke="#ff8844" strokeWidth={2} opacity={density} />;
            })}
            <text x={40} y={80} fill="#ffcc00" fontSize="10">
              {lang === 'de' ? 'Kompression' : 'Compression'}
            </text>
            <text x={200} y={80} fill="#888" fontSize="10">
              {lang === 'de' ? 'Verduennung' : 'Rarefaction'}
            </text>
            <text x={340} y={80} fill="#ffcc00" fontSize="10">
              {lang === 'de' ? 'Kompression' : 'Compression'}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
