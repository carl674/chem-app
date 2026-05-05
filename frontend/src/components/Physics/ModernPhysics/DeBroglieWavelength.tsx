import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const H = 6.626e-34; // Planck's constant

interface Preset {
  label_en: string;
  label_de: string;
  mass: number;     // kg
  velocity: number;  // m/s
  objectSize: number; // m (characteristic size for comparison)
}

const PRESETS: Preset[] = [
  { label_en: 'Electron (thermal)', label_de: 'Elektron (therm.)', mass: 9.109e-31, velocity: 1.17e5, objectSize: 1e-15 },
  { label_en: 'Proton (thermal)', label_de: 'Proton (therm.)', mass: 1.673e-27, velocity: 2730, objectSize: 1e-15 },
  { label_en: 'Neutron (thermal)', label_de: 'Neutron (therm.)', mass: 1.675e-27, velocity: 2200, objectSize: 1e-15 },
  { label_en: 'Baseball (40 m/s)', label_de: 'Baseball (40 m/s)', mass: 0.145, velocity: 40, objectSize: 0.074 },
];

function fmtSci(n: number): string {
  if (n === 0 || !isFinite(n)) return '---';
  return n.toExponential(3);
}

function sizeLabel(wl: number, de: boolean): string {
  if (wl > 1e-3) return de ? 'Makroskopisch' : 'Macroscopic';
  if (wl > 1e-6) return de ? 'Mikrometer-Bereich' : 'Micrometer range';
  if (wl > 1e-9) return de ? 'Nanometer-Bereich' : 'Nanometer range';
  if (wl > 1e-12) return de ? 'Picometerbereich (Atomgroesse)' : 'Picometer range (atomic scale)';
  if (wl > 1e-15) return de ? 'Femtometer (Kerngroesse)' : 'Femtometer (nuclear scale)';
  return de ? 'Kleiner als ein Kern' : 'Smaller than a nucleus';
}

export default function DeBroglieWavelength() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [massStr, setMassStr] = useState('9.109e-31');
  const [velStr, setVelStr] = useState('1.17e5');

  const mass = parseFloat(massStr) || 0;
  const velocity = parseFloat(velStr) || 0;
  const momentum = mass * velocity;
  const wavelength = momentum > 0 ? H / momentum : 0;

  const applyPreset = (p: Preset) => {
    setMassStr(p.mass.toExponential(3));
    setVelStr(p.velocity.toExponential(3));
  };

  // Comparison data
  const comparisons = [
    { label_en: 'Observable universe', label_de: 'Beobachtbares Universum', size: 8.8e26 },
    { label_en: 'Human hair width', label_de: 'Menschliches Haar', size: 7e-5 },
    { label_en: 'Visible light', label_de: 'Sichtbares Licht', size: 500e-9 },
    { label_en: 'Atom', label_de: 'Atom', size: 1e-10 },
    { label_en: 'Nucleus', label_de: 'Atomkern', size: 1e-15 },
  ];

  // For bar visualization: use log scale
  const logWl = wavelength > 0 ? Math.log10(wavelength) : -40;
  const barMax = 300;
  // Map log scale: -35 to 0 -> 0 to barMax
  const logToBar = (logVal: number) => Math.max(2, Math.min(barMax, ((logVal + 35) / 35) * barMax));

  return (
    <div>
      <div className="mp-card">
        <h3>{de ? 'de-Broglie-Wellenlaenge' : 'de Broglie Wavelength'}</h3>
        <div className="mp-formula">{'\u03bb'} = h / p = h / (mv)</div>

        <div className="mp-presets">
          {PRESETS.map((p, i) => (
            <button key={i} onClick={() => applyPreset(p)}>
              {de ? p.label_de : p.label_en}
            </button>
          ))}
        </div>

        <div className="mp-input-row">
          <label>{de ? 'Masse' : 'Mass'} (kg)</label>
          <input type="text" value={massStr} onChange={e => setMassStr(e.target.value)} />
        </div>
        <div className="mp-input-row">
          <label>{de ? 'Geschwindigk.' : 'Velocity'} (m/s)</label>
          <input type="text" value={velStr} onChange={e => setVelStr(e.target.value)} />
        </div>

        <div className="mp-result">
          <div className="mp-result-line">{de ? 'Impuls' : 'Momentum'} p = <span>{fmtSci(momentum)}</span> kg{'\u22c5'}m/s</div>
          <div className="mp-result-line">{de ? 'Wellenlaenge' : 'Wavelength'} {'\u03bb'} = <span>{fmtSci(wavelength)}</span> m</div>
          <div className="mp-result-line">{de ? 'Groessenordnung' : 'Scale'}: <span>{sizeLabel(wavelength, de)}</span></div>
        </div>
      </div>

      {/* Size comparison */}
      <div className="mp-card">
        <h3>{de ? 'Groessenvergleich' : 'Size Comparison'}</h3>

        {comparisons.map((c, i) => {
          const logSize = Math.log10(c.size);
          return (
            <div className="mp-compare-bar" key={i}>
              <div className="mp-compare-label">{de ? c.label_de : c.label_en}</div>
              <div className="bar" style={{
                width: `${logToBar(logSize)}px`,
                background: '#555',
              }} />
              <div className="mp-compare-val">{c.size.toExponential(0)} m</div>
            </div>
          );
        })}

        {wavelength > 0 && (
          <div className="mp-compare-bar" style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #1e1e3a' }}>
            <div className="mp-compare-label" style={{ color: '#a855f7', fontWeight: 700 }}>
              {'\u03bb'} ({de ? 'berechnet' : 'calculated'})
            </div>
            <div className="bar" style={{
              width: `${logToBar(logWl)}px`,
              background: '#a855f7',
            }} />
            <div className="mp-compare-val" style={{ color: '#a855f7' }}>{fmtSci(wavelength)} m</div>
          </div>
        )}
      </div>

      {/* Explanation */}
      <div className="mp-card">
        <h3>{de ? 'Warum sehen wir keine Quanteneffekte bei Baseballs?' : "Why can't we see quantum effects for baseballs?"}</h3>
        <p>
          {de
            ? 'Die de-Broglie-Wellenlaenge eines makroskopischen Objekts ist unglaublich klein. Ein Baseball bei 40 m/s hat eine Wellenlaenge von etwa 10\u207b\u00b3\u2074 m \u2014 das ist rund 10\u207b\u00b9\u2079 mal kleiner als ein Atomkern! Damit Quanteninterferenz sichtbar wird, muss die Wellenlaenge vergleichbar mit der Groesse des Objekts oder der Spaltbreite sein. Fuer alltaegliche Objekte ist das nie der Fall.'
            : 'The de Broglie wavelength of a macroscopic object is incredibly tiny. A baseball at 40 m/s has a wavelength of about 10\u207b\u00b3\u2074 m \u2014 roughly 10\u207b\u00b9\u2079 times smaller than an atomic nucleus! For quantum interference to be observable, the wavelength must be comparable to the size of the object or slit width. For everyday objects, this is never the case.'}
        </p>
        <p>
          {de
            ? 'Elektronen hingegen haben bei thermischen Geschwindigkeiten Wellenlaengen im Nanometerbereich \u2014 vergleichbar mit Atomabstaenden in Kristallen. Deshalb zeigen sie Beugungsmuster und andere Quanteneffekte.'
            : 'Electrons, on the other hand, have wavelengths in the nanometer range at thermal speeds \u2014 comparable to atomic spacings in crystals. That is why they exhibit diffraction patterns and other quantum effects.'}
        </p>
      </div>
    </div>
  );
}
