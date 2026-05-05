import { useState, useEffect, useRef } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getEmissionSpectrum, type EmissionLine } from '../../api/client';

const AVAILABLE_ELEMENTS = [
  'H', 'He', 'Li', 'Na', 'Ne', 'Hg', 'Fe', 'Ca', 'K', 'Cu', 'Sr', 'Ba', 'Ar', 'O',
];

const ELEMENT_LABELS: Record<string, { en: string; de: string }> = {
  H: { en: 'Hydrogen', de: 'Wasserstoff' },
  He: { en: 'Helium', de: 'Helium' },
  Li: { en: 'Lithium', de: 'Lithium' },
  Na: { en: 'Sodium', de: 'Natrium' },
  Ne: { en: 'Neon', de: 'Neon' },
  Hg: { en: 'Mercury', de: 'Quecksilber' },
  Fe: { en: 'Iron', de: 'Eisen' },
  Ca: { en: 'Calcium', de: 'Calcium' },
  K: { en: 'Potassium', de: 'Kalium' },
  Cu: { en: 'Copper', de: 'Kupfer' },
  Sr: { en: 'Strontium', de: 'Strontium' },
  Ba: { en: 'Barium', de: 'Barium' },
  Ar: { en: 'Argon', de: 'Argon' },
  O: { en: 'Oxygen', de: 'Sauerstoff' },
};

// Rainbow gradient for the visible spectrum background
function SpectrumBar({ lines, height = 60 }: { lines: EmissionLine[]; height?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Dark background
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, w, h);

    // Draw emission lines
    for (const line of lines) {
      const nm = line.wavelength_nm;
      if (nm < 380 || nm > 780) continue;
      const x = ((nm - 380) / (780 - 380)) * w;
      ctx.fillStyle = line.color;
      ctx.shadowColor = line.color;
      ctx.shadowBlur = 6;
      ctx.fillRect(x - 1.5, 0, 3, h);
      ctx.shadowBlur = 0;
    }

    // Draw scale marks
    ctx.fillStyle = '#666';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    for (let nm = 400; nm <= 750; nm += 50) {
      const x = ((nm - 380) / (780 - 380)) * w;
      ctx.fillRect(x, h - 12, 1, 6);
      ctx.fillText(`${nm}`, x, h - 1);
    }
  }, [lines]);

  return (
    <canvas
      ref={canvasRef}
      className="spectrum-canvas"
      width={800}
      height={height}
    />
  );
}

// Rainbow reference bar
function RainbowBar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    for (let x = 0; x < w; x++) {
      const nm = 380 + (x / w) * (780 - 380);
      ctx.fillStyle = wavelengthToCSS(nm);
      ctx.fillRect(x, 0, 1, h);
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="spectrum-canvas rainbow-bar"
      width={800}
      height={20}
    />
  );
}

function wavelengthToCSS(nm: number): string {
  let r: number, g: number, b: number;
  if (nm < 380 || nm > 780) return '#000';
  if (nm < 440) { r = -(nm - 440) / 60; g = 0; b = 1; }
  else if (nm < 490) { r = 0; g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { r = 0; g = 1; b = -(nm - 510) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; b = 0; }
  else if (nm < 645) { r = 1; g = -(nm - 645) / 65; b = 0; }
  else { r = 1; g = 0; b = 0; }

  let factor: number;
  if (nm < 420) factor = 0.3 + 0.7 * (nm - 380) / 40;
  else if (nm > 700) factor = 0.3 + 0.7 * (780 - nm) / 80;
  else factor = 1;

  const gamma = 0.8;
  const ri = Math.round(255 * Math.pow(r * factor, gamma));
  const gi = Math.round(255 * Math.pow(g * factor, gamma));
  const bi = Math.round(255 * Math.pow(b * factor, gamma));
  return `rgb(${ri},${gi},${bi})`;
}

interface SpectrumData {
  symbol: string;
  lines: EmissionLine[];
}

export default function SpectrumViewer() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<string>('H');
  const [spectra, setSpectra] = useState<Record<string, EmissionLine[]>>({});
  const [overlays, setOverlays] = useState<string[]>([]);
  const [showOverlay, setShowOverlay] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchSpectrum = async (sym: string) => {
    if (spectra[sym]) return;
    setLoading(true);
    try {
      const data = await getEmissionSpectrum(sym);
      setSpectra((prev) => ({ ...prev, [sym]: data.lines }));
    } catch {
      // no data
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpectrum(selected);
  }, [selected]);

  const toggleOverlay = (sym: string) => {
    fetchSpectrum(sym);
    setOverlays((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const currentLines = spectra[selected] || [];

  // Combine overlay lines
  const overlayData: SpectrumData[] = overlays
    .filter((s) => spectra[s])
    .map((s) => ({ symbol: s, lines: spectra[s] }));

  return (
    <div className="spectrum-viewer">
      {/* Element selector */}
      <div className="spectrum-select-row">
        <label>{td('em.selectElementLabel', lang)}</label>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="spectrum-select"
        >
          {AVAILABLE_ELEMENTS.map((sym) => (
            <option key={sym} value={sym}>
              {sym} - {ELEMENT_LABELS[sym]?.[lang] ?? sym}
            </option>
          ))}
        </select>
      </div>

      {loading && <div className="emission-loading">{td('em.loading', lang)}</div>}

      {/* Main spectrum */}
      {currentLines.length > 0 && (
        <div className="spectrum-display">
          <h3 className="spectrum-element-title">
            {ELEMENT_LABELS[selected]?.[lang] ?? selected} ({selected})
          </h3>
          <RainbowBar />
          <SpectrumBar lines={currentLines} />

          {/* Line table */}
          <table className="spectrum-table">
            <thead>
              <tr>
                <th>{td('em.wavelength', lang)}</th>
                <th>{td('em.color', lang)}</th>
                <th>{td('em.lineName', lang)}</th>
              </tr>
            </thead>
            <tbody>
              {currentLines
                .sort((a, b) => a.wavelength_nm - b.wavelength_nm)
                .map((line, i) => (
                  <tr key={i}>
                    <td>{line.wavelength_nm} nm</td>
                    <td>
                      <span
                        className="spectrum-color-dot"
                        style={{ background: line.color }}
                      />
                      {line.color}
                    </td>
                    <td>{line.name || '-'}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Overlay toggle */}
      <div className="spectrum-overlay-section">
        <button
          className={`spectrum-overlay-toggle ${showOverlay ? 'active' : ''}`}
          onClick={() => setShowOverlay(!showOverlay)}
        >
          {td('em.overlaySpectra', lang)}
        </button>

        {showOverlay && (
          <div className="spectrum-overlay-controls">
            <p className="spectrum-overlay-hint">{td('em.overlayHint', lang)}</p>
            <div className="spectrum-overlay-grid">
              {AVAILABLE_ELEMENTS.filter((s) => s !== selected).map((sym) => (
                <label key={sym} className="spectrum-overlay-item">
                  <input
                    type="checkbox"
                    checked={overlays.includes(sym)}
                    onChange={() => toggleOverlay(sym)}
                  />
                  <span>{sym}</span>
                </label>
              ))}
            </div>

            {overlayData.length > 0 && (
              <div className="spectrum-overlay-display">
                <h4>{td('em.comparison', lang)}</h4>
                {/* Combined bar */}
                <SpectrumBar
                  lines={[
                    ...currentLines,
                    ...overlayData.flatMap((d) => d.lines),
                  ]}
                  height={80}
                />
                {/* Individual bars */}
                <div className="spectrum-overlay-individuals">
                  <div className="spectrum-overlay-row">
                    <span className="spectrum-overlay-label">{selected}</span>
                    <SpectrumBar lines={currentLines} height={30} />
                  </div>
                  {overlayData.map((d) => (
                    <div key={d.symbol} className="spectrum-overlay-row">
                      <span className="spectrum-overlay-label">{d.symbol}</span>
                      <SpectrumBar lines={d.lines} height={30} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
