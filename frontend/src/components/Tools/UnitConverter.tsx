import { useState, useMemo } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

/* ── conversion category definitions ── */

interface UnitDef {
  id: string;
  label: { en: string; de: string };
  /** convert value FROM this unit TO the base unit */
  toBase: (v: number) => number;
  /** convert value FROM the base unit TO this unit */
  fromBase: (v: number) => number;
}

interface Category {
  id: string;
  label: { en: string; de: string };
  units: UnitDef[];
  /** human-readable formula helper (fromUnit, toUnit) -> string */
  formulaFn?: (from: string, to: string, value: number, result: number) => string;
}

/* helpers */
const lin = (factor: number): Pick<UnitDef, 'toBase' | 'fromBase'> => ({
  toBase: (v) => v * factor,
  fromBase: (v) => v / factor,
});

const AVOGADRO = 6.02214076e23;

const categories: Category[] = [
  {
    id: 'temperature',
    label: { en: 'Temperature', de: 'Temperatur' },
    units: [
      { id: 'C', label: { en: '°C (Celsius)', de: '°C (Celsius)' }, toBase: (v) => v, fromBase: (v) => v },
      { id: 'F', label: { en: '°F (Fahrenheit)', de: '°F (Fahrenheit)' }, toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => v * 9 / 5 + 32 },
      { id: 'K', label: { en: 'K (Kelvin)', de: 'K (Kelvin)' }, toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
    ],
  },
  {
    id: 'pressure',
    label: { en: 'Pressure', de: 'Druck' },
    units: [
      { id: 'atm', label: { en: 'atm', de: 'atm' }, ...lin(101325) },
      { id: 'Pa', label: { en: 'Pa', de: 'Pa' }, ...lin(1) },
      { id: 'kPa', label: { en: 'kPa', de: 'kPa' }, ...lin(1000) },
      { id: 'bar', label: { en: 'bar', de: 'bar' }, ...lin(100000) },
      { id: 'mmHg', label: { en: 'mmHg (torr)', de: 'mmHg (Torr)' }, ...lin(133.322) },
      { id: 'psi', label: { en: 'psi', de: 'psi' }, ...lin(6894.757) },
    ],
  },
  {
    id: 'volume',
    label: { en: 'Volume', de: 'Volumen' },
    units: [
      { id: 'L', label: { en: 'L (liter)', de: 'L (Liter)' }, ...lin(1) },
      { id: 'mL', label: { en: 'mL', de: 'mL' }, ...lin(0.001) },
      { id: 'cm3', label: { en: 'cm\u00B3', de: 'cm\u00B3' }, ...lin(0.001) },
      { id: 'm3', label: { en: 'm\u00B3', de: 'm\u00B3' }, ...lin(1000) },
      { id: 'gal', label: { en: 'gallon (US)', de: 'Gallone (US)' }, ...lin(3.78541) },
    ],
  },
  {
    id: 'mass',
    label: { en: 'Mass', de: 'Masse' },
    units: [
      { id: 'g', label: { en: 'g (gram)', de: 'g (Gramm)' }, ...lin(1) },
      { id: 'kg', label: { en: 'kg', de: 'kg' }, ...lin(1000) },
      { id: 'mg', label: { en: 'mg', de: 'mg' }, ...lin(0.001) },
      { id: 'ug', label: { en: '\u00B5g', de: '\u00B5g' }, ...lin(1e-6) },
      { id: 'lb', label: { en: 'lb (pound)', de: 'lb (Pfund)' }, ...lin(453.592) },
      { id: 'oz', label: { en: 'oz (ounce)', de: 'oz (Unze)' }, ...lin(28.3495) },
    ],
  },
  {
    id: 'amount',
    label: { en: 'Amount', de: 'Stoffmenge' },
    units: [
      { id: 'mol', label: { en: 'mol', de: 'mol' }, ...lin(1) },
      { id: 'mmol', label: { en: 'mmol', de: 'mmol' }, ...lin(0.001) },
      { id: 'umol', label: { en: '\u00B5mol', de: '\u00B5mol' }, ...lin(1e-6) },
      { id: 'molecules', label: { en: 'molecules', de: 'Molekuele' }, ...lin(1 / AVOGADRO) },
    ],
  },
  {
    id: 'energy',
    label: { en: 'Energy', de: 'Energie' },
    units: [
      { id: 'J', label: { en: 'J (joule)', de: 'J (Joule)' }, ...lin(1) },
      { id: 'kJ', label: { en: 'kJ', de: 'kJ' }, ...lin(1000) },
      { id: 'cal', label: { en: 'cal', de: 'cal' }, ...lin(4.184) },
      { id: 'kcal', label: { en: 'kcal', de: 'kcal' }, ...lin(4184) },
      { id: 'eV', label: { en: 'eV', de: 'eV' }, ...lin(1.602176634e-19) },
      { id: 'kWh', label: { en: 'kWh', de: 'kWh' }, ...lin(3.6e6) },
    ],
  },
  {
    id: 'concentration',
    label: { en: 'Concentration', de: 'Konzentration' },
    units: [
      { id: 'mol/L', label: { en: 'mol/L (M)', de: 'mol/L (M)' }, ...lin(1) },
      { id: 'mmol/L', label: { en: 'mmol/L (mM)', de: 'mmol/L (mM)' }, ...lin(0.001) },
      { id: 'g/L', label: { en: 'g/L', de: 'g/L' }, ...lin(1) },
      { id: 'mg/L', label: { en: 'mg/L (ppm)', de: 'mg/L (ppm)' }, ...lin(0.001) },
      { id: 'pct', label: { en: '% (w/v)', de: '% (w/v)' }, ...lin(10) },
    ],
  },
  {
    id: 'length',
    label: { en: 'Length', de: 'Laenge' },
    units: [
      { id: 'm', label: { en: 'm (meter)', de: 'm (Meter)' }, ...lin(1) },
      { id: 'cm', label: { en: 'cm', de: 'cm' }, ...lin(0.01) },
      { id: 'mm', label: { en: 'mm', de: 'mm' }, ...lin(0.001) },
      { id: 'nm', label: { en: 'nm', de: 'nm' }, ...lin(1e-9) },
      { id: 'pm', label: { en: 'pm', de: 'pm' }, ...lin(1e-12) },
      { id: 'A', label: { en: '\u00C5 (Angstrom)', de: '\u00C5 (Angstrom)' }, ...lin(1e-10) },
    ],
  },
];

/* ── formatting ── */

function smartFormat(n: number): string {
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e15 || (abs > 0 && abs < 1e-6)) return n.toExponential(6);
  if (abs < 0.01) return n.toPrecision(6);
  if (Number.isInteger(n)) return n.toString();
  return parseFloat(n.toPrecision(10)).toString();
}

/* ── component ── */

export default function UnitConverter() {
  const { lang } = useLang();
  const [catId, setCatId] = useState('temperature');
  const [fromUnit, setFromUnit] = useState('C');
  const [toUnit, setToUnit] = useState('K');
  const [inputVal, setInputVal] = useState('100');

  const cat = categories.find((c) => c.id === catId)!;
  const units = cat.units;

  const handleCatChange = (id: string) => {
    setCatId(id);
    const c = categories.find((c) => c.id === id)!;
    setFromUnit(c.units[0].id);
    setToUnit(c.units.length > 1 ? c.units[1].id : c.units[0].id);
    setInputVal('');
  };

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const result = useMemo(() => {
    const v = parseFloat(inputVal);
    if (isNaN(v)) return null;
    const from = units.find((u) => u.id === fromUnit);
    const to = units.find((u) => u.id === toUnit);
    if (!from || !to) return null;
    const base = from.toBase(v);
    return to.fromBase(base);
  }, [inputVal, fromUnit, toUnit, units]);

  const fromDef = units.find((u) => u.id === fromUnit);
  const toDef = units.find((u) => u.id === toUnit);

  const formulaText = useMemo(() => {
    if (result === null || !fromDef || !toDef) return '';
    const v = parseFloat(inputVal);
    const fLabel = fromDef.id;
    const tLabel = toDef.id;

    // special temperature formulas
    if (catId === 'temperature') {
      if (fLabel === 'C' && tLabel === 'K') return `${v} + 273.15 = ${smartFormat(result)}`;
      if (fLabel === 'K' && tLabel === 'C') return `${v} - 273.15 = ${smartFormat(result)}`;
      if (fLabel === 'C' && tLabel === 'F') return `${v} \u00D7 9/5 + 32 = ${smartFormat(result)}`;
      if (fLabel === 'F' && tLabel === 'C') return `(${v} - 32) \u00D7 5/9 = ${smartFormat(result)}`;
      if (fLabel === 'F' && tLabel === 'K') return `(${v} - 32) \u00D7 5/9 + 273.15 = ${smartFormat(result)}`;
      if (fLabel === 'K' && tLabel === 'F') return `(${v} - 273.15) \u00D7 9/5 + 32 = ${smartFormat(result)}`;
      if (fLabel === tLabel) return `${v} = ${smartFormat(result)}`;
    }
    // generic linear
    if (fromDef.toBase(1) !== 0 && toDef.fromBase(1) !== 0) {
      const factor = toDef.fromBase(fromDef.toBase(1));
      return `${v} \u00D7 ${smartFormat(factor)} = ${smartFormat(result)}`;
    }
    return `${smartFormat(result)}`;
  }, [catId, inputVal, result, fromDef, toDef]);

  return (
    <div className="unit-converter">
      <h2>{lang === 'de' ? 'Einheitenrechner' : 'Unit Converter'}</h2>

      <div className="uc-categories">
        {categories.map((c) => (
          <button
            key={c.id}
            className={catId === c.id ? 'active' : ''}
            onClick={() => handleCatChange(c.id)}
          >
            {c.label[lang]}
          </button>
        ))}
      </div>

      <div className="uc-converter-box">
        <div className="uc-row">
          <div className="uc-field">
            <label>{lang === 'de' ? 'Von' : 'From'}</label>
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {units.map((u) => (
                <option key={u.id} value={u.id}>{u.label[lang]}</option>
              ))}
            </select>
            <input
              type="text"
              inputMode="decimal"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="0"
            />
          </div>

          <button className="uc-swap" onClick={swap} title="Swap">&#8646;</button>

          <div className="uc-field">
            <label>{lang === 'de' ? 'Nach' : 'To'}</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {units.map((u) => (
                <option key={u.id} value={u.id}>{u.label[lang]}</option>
              ))}
            </select>
            <input
              type="text"
              readOnly
              value={result !== null ? smartFormat(result) : ''}
              placeholder="\u2014"
            />
          </div>
        </div>

        {formulaText && (
          <div className="uc-formula">
            <span>{lang === 'de' ? 'Formel' : 'Formula'}:</span> {formulaText}
          </div>
        )}
      </div>
    </div>
  );
}
