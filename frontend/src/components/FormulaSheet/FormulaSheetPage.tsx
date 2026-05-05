import { useState, useMemo, useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import './FormulaSheet.css';

/* ────────────────────────────────────────────
   Formula data
   ──────────────────────────────────────────── */

interface Formula {
  name: string;
  formula: string;        // HTML-safe string rendered via dangerouslySetInnerHTML
  plain: string;          // plain text for clipboard / search
  variables: string;
  units?: string;
}

interface Category {
  id: string;
  label: string;
  formulas: Formula[];
}

const categories: Category[] = [
  {
    id: 'general',
    label: 'General Chemistry',
    formulas: [
      {
        name: 'Moles',
        formula: 'n = m / M',
        plain: 'n = m / M',
        variables: 'n = moles, m = mass (g), M = molar mass (g/mol)',
        units: 'mol',
      },
      {
        name: 'Molarity',
        formula: 'c = n / V',
        plain: 'c = n / V',
        variables: 'c = concentration, n = moles, V = volume (L)',
        units: 'mol/L (M)',
      },
      {
        name: 'Dilution',
        formula: 'C<sub>1</sub>V<sub>1</sub> = C<sub>2</sub>V<sub>2</sub>',
        plain: 'C1V1 = C2V2',
        variables: 'C = concentration, V = volume; 1 = initial, 2 = final',
      },
      {
        name: 'Density',
        formula: '\u03C1 = m / V',
        plain: '\u03C1 = m / V',
        variables: '\u03C1 = density, m = mass, V = volume',
        units: 'g/mL or g/cm\u00B3',
      },
      {
        name: 'Ideal Gas Law',
        formula: 'PV = nRT',
        plain: 'PV = nRT',
        variables: 'P = pressure (atm), V = volume (L), n = moles, R = 0.0821 L\u00B7atm/(mol\u00B7K), T = temperature (K)',
        units: 'varies',
      },
      {
        name: 'Combined Gas Law',
        formula: 'P<sub>1</sub>V<sub>1</sub> / T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> / T<sub>2</sub>',
        plain: 'P1V1/T1 = P2V2/T2',
        variables: 'P = pressure, V = volume, T = temperature (K); 1 = initial, 2 = final',
      },
      {
        name: "Dalton's Law",
        formula: 'P<sub>total</sub> = P<sub>1</sub> + P<sub>2</sub> + \u2026',
        plain: 'P_total = P1 + P2 + ...',
        variables: 'P = partial pressures of each gas component',
        units: 'atm, kPa, or mmHg',
      },
      {
        name: "Avogadro's Number",
        formula: 'N = n \u00D7 N<sub>A</sub>',
        plain: 'N = n \u00D7 NA',
        variables: 'N = number of particles, n = moles, N\u2090 = 6.022 \u00D7 10\u00B2\u00B3 mol\u207B\u00B9',
      },
    ],
  },
  {
    id: 'thermo',
    label: 'Thermochemistry',
    formulas: [
      {
        name: 'Heat Transfer',
        formula: 'q = mc\u0394T',
        plain: 'q = mc\u0394T',
        variables: 'q = heat (J), m = mass (g), c = specific heat capacity (J/g\u00B7K), \u0394T = change in temperature (K)',
        units: 'J or kJ',
      },
      {
        name: 'Enthalpy of Reaction',
        formula: '\u0394H = \u03A3 \u0394H<sub>f</sub>(products) \u2212 \u03A3 \u0394H<sub>f</sub>(reactants)',
        plain: '\u0394H = \u03A3 \u0394Hf(products) - \u03A3 \u0394Hf(reactants)',
        variables: '\u0394H = enthalpy change, \u0394H\u2096 = standard enthalpy of formation',
        units: 'kJ/mol',
      },
      {
        name: 'Gibbs Free Energy',
        formula: '\u0394G = \u0394H \u2212 T\u0394S',
        plain: '\u0394G = \u0394H - T\u0394S',
        variables: '\u0394G = Gibbs free energy, \u0394H = enthalpy, T = temperature (K), \u0394S = entropy',
        units: 'kJ/mol',
      },
      {
        name: 'Gibbs & Cell Potential',
        formula: '\u0394G = \u2212nFE\u00B0',
        plain: '\u0394G = -nFE\u00B0',
        variables: '\u0394G = Gibbs free energy, n = electrons transferred, F = 96485 C/mol, E\u00B0 = standard cell potential',
        units: 'J or kJ',
      },
      {
        name: 'Gibbs & Equilibrium',
        formula: '\u0394G = \u2212RT ln(K)',
        plain: '\u0394G = -RT ln(K)',
        variables: '\u0394G = Gibbs free energy, R = 8.314 J/(mol\u00B7K), T = temperature (K), K = equilibrium constant',
        units: 'J/mol',
      },
      {
        name: "Hess's Law",
        formula: '\u0394H<sub>rxn</sub> = \u03A3 \u0394H<sub>steps</sub>',
        plain: '\u0394H_rxn = \u03A3 \u0394H_steps',
        variables: 'The total enthalpy change equals the sum of enthalpy changes for each step',
        units: 'kJ/mol',
      },
      {
        name: 'Clausius-Clapeyron',
        formula: 'ln(P<sub>2</sub>/P<sub>1</sub>) = \u2212\u0394H<sub>vap</sub>/R \u00D7 (1/T<sub>2</sub> \u2212 1/T<sub>1</sub>)',
        plain: 'ln(P2/P1) = -\u0394Hvap/R \u00D7 (1/T2 - 1/T1)',
        variables: 'P = vapor pressure, \u0394H\u1D65\u2090\u209A = enthalpy of vaporization, R = 8.314 J/(mol\u00B7K), T = temperature (K)',
      },
    ],
  },
  {
    id: 'kinetics',
    label: 'Kinetics',
    formulas: [
      {
        name: 'Rate Law',
        formula: 'Rate = k[A]<sup>n</sup>',
        plain: 'Rate = k[A]^n',
        variables: 'k = rate constant, [A] = concentration of reactant, n = order of reaction',
      },
      {
        name: 'Arrhenius Equation',
        formula: 'k = Ae<sup>\u2212E<sub>a</sub>/RT</sup>',
        plain: 'k = Ae^(-Ea/RT)',
        variables: 'k = rate constant, A = frequency factor, E\u2090 = activation energy (J/mol), R = 8.314 J/(mol\u00B7K), T = temperature (K)',
      },
      {
        name: 'Half-life (1st Order)',
        formula: 't<sub>\u00BD</sub> = ln(2) / k',
        plain: 't\u00BD = ln(2) / k',
        variables: 't\u00BD = half-life, k = rate constant (s\u207B\u00B9)',
        units: 's (or other time unit)',
      },
      {
        name: 'Half-life (2nd Order)',
        formula: 't<sub>\u00BD</sub> = 1 / (k[A]<sub>0</sub>)',
        plain: 't\u00BD = 1 / (k[A]\u2080)',
        variables: 't\u00BD = half-life, k = rate constant, [A]\u2080 = initial concentration',
        units: 's (or other time unit)',
      },
    ],
  },
  {
    id: 'equilibrium',
    label: 'Equilibrium',
    formulas: [
      {
        name: 'Equilibrium Expression',
        formula: 'K = [products] / [reactants]',
        plain: 'K = [products] / [reactants]',
        variables: 'K = equilibrium constant, concentrations raised to stoichiometric coefficients',
      },
      {
        name: 'Water Autoionization',
        formula: 'K<sub>w</sub> = [H<sup>+</sup>][OH<sup>\u2212</sup>] = 10<sup>\u221214</sup>',
        plain: 'Kw = [H+][OH-] = 10^-14',
        variables: 'K\u1D42 = ion-product constant of water at 25\u00B0C',
      },
      {
        name: 'pH',
        formula: 'pH = \u2212log[H<sup>+</sup>]',
        plain: 'pH = -log[H+]',
        variables: '[H\u207A] = hydrogen ion concentration (mol/L)',
      },
      {
        name: 'pOH',
        formula: 'pOH = \u2212log[OH<sup>\u2212</sup>]',
        plain: 'pOH = -log[OH-]',
        variables: '[OH\u207B] = hydroxide ion concentration (mol/L)',
      },
      {
        name: 'pH + pOH Relationship',
        formula: 'pH + pOH = 14',
        plain: 'pH + pOH = 14',
        variables: 'At 25\u00B0C (298 K)',
      },
      {
        name: 'Henderson-Hasselbalch',
        formula: 'pH = pK<sub>a</sub> + log([A<sup>\u2212</sup>] / [HA])',
        plain: 'pH = pKa + log([A-] / [HA])',
        variables: 'pK\u2090 = \u2212log(K\u2090), [A\u207B] = conjugate base, [HA] = weak acid',
      },
      {
        name: 'Ka \u00D7 Kb Relationship',
        formula: 'K<sub>a</sub> \u00D7 K<sub>b</sub> = K<sub>w</sub>',
        plain: 'Ka \u00D7 Kb = Kw',
        variables: 'K\u2090 = acid dissociation constant, K\u1D47 = base dissociation constant, K\u1D42 = 10\u207B\u00B9\u2074',
      },
    ],
  },
  {
    id: 'electrochemistry',
    label: 'Electrochemistry',
    formulas: [
      {
        name: 'Standard Cell Potential',
        formula: 'E\u00B0<sub>cell</sub> = E\u00B0<sub>cathode</sub> \u2212 E\u00B0<sub>anode</sub>',
        plain: 'E\u00B0cell = E\u00B0cathode - E\u00B0anode',
        variables: 'E\u00B0 = standard reduction potential (V)',
        units: 'V (volts)',
      },
      {
        name: 'Nernst Equation',
        formula: 'E = E\u00B0 \u2212 (RT / nF) ln(Q)',
        plain: 'E = E\u00B0 - (RT/nF) ln(Q)',
        variables: 'E = cell potential, R = 8.314 J/(mol\u00B7K), T = temperature (K), n = electrons, F = 96485 C/mol, Q = reaction quotient',
        units: 'V (volts)',
      },
      {
        name: 'Gibbs & Cell Potential',
        formula: '\u0394G\u00B0 = \u2212nFE\u00B0',
        plain: '\u0394G\u00B0 = -nFE\u00B0',
        variables: '\u0394G\u00B0 = standard Gibbs free energy, n = electrons transferred, F = Faraday constant, E\u00B0 = standard cell potential',
        units: 'J or kJ',
      },
      {
        name: "Faraday's Law of Electrolysis",
        formula: 'm = MIt / (nF)',
        plain: 'm = MIt / (nF)',
        variables: 'm = mass deposited (g), M = molar mass (g/mol), I = current (A), t = time (s), n = electrons, F = 96485 C/mol',
        units: 'g',
      },
    ],
  },
  {
    id: 'nuclear',
    label: 'Nuclear Chemistry',
    formulas: [
      {
        name: 'Radioactive Decay',
        formula: 'N = N<sub>0</sub>(\u00BD)<sup>t/t<sub>\u00BD</sub></sup>',
        plain: 'N = N\u2080(\u00BD)^(t/t\u00BD)',
        variables: 'N = remaining amount, N\u2080 = initial amount, t = elapsed time, t\u00BD = half-life',
      },
      {
        name: 'Decay Constant',
        formula: '\u03BB = ln(2) / t<sub>\u00BD</sub>',
        plain: '\u03BB = ln(2) / t\u00BD',
        variables: '\u03BB = decay constant, t\u00BD = half-life',
        units: 's\u207B\u00B9 (or inverse time unit)',
      },
      {
        name: 'Mass-Energy Equivalence',
        formula: 'E = mc\u00B2',
        plain: 'E = mc\u00B2',
        variables: 'E = energy (J), m = mass (kg), c = speed of light (3.00 \u00D7 10\u2078 m/s)',
        units: 'J',
      },
      {
        name: 'Binding Energy per Nucleon',
        formula: 'BE/A',
        plain: 'BE/A',
        variables: 'BE = total binding energy of the nucleus, A = mass number (number of nucleons). Peak stability near Fe-56.',
        units: 'MeV/nucleon',
      },
    ],
  },
  {
    id: 'colligative',
    label: 'Colligative Properties',
    formulas: [
      {
        name: 'Boiling Point Elevation',
        formula: '\u0394T<sub>b</sub> = iK<sub>b</sub>m',
        plain: '\u0394Tb = iKbm',
        variables: '\u0394T\u1D47 = change in boiling point, i = van\'t Hoff factor, K\u1D47 = ebullioscopic constant, m = molality',
        units: '\u00B0C or K',
      },
      {
        name: 'Freezing Point Depression',
        formula: '\u0394T<sub>f</sub> = iK<sub>f</sub>m',
        plain: '\u0394Tf = iKfm',
        variables: '\u0394T\u1DA0 = change in freezing point, i = van\'t Hoff factor, K\u1DA0 = cryoscopic constant, m = molality',
        units: '\u00B0C or K',
      },
      {
        name: 'Osmotic Pressure',
        formula: '\u03C0 = iMRT',
        plain: '\u03C0 = iMRT',
        variables: '\u03C0 = osmotic pressure, i = van\'t Hoff factor, M = molarity, R = 0.0821 L\u00B7atm/(mol\u00B7K), T = temperature (K)',
        units: 'atm',
      },
      {
        name: "Raoult's Law",
        formula: 'P = X<sub>solvent</sub> \u00D7 P\u00B0',
        plain: 'P = X_solvent \u00D7 P\u00B0',
        variables: 'P = vapor pressure of solution, X = mole fraction of solvent, P\u00B0 = vapor pressure of pure solvent',
        units: 'atm, mmHg, or kPa',
      },
    ],
  },
  {
    id: 'organic',
    label: 'Organic Chemistry',
    formulas: [
      {
        name: 'Degree of Unsaturation',
        formula: 'DoU = (2C + 2 + N \u2212 H \u2212 X) / 2',
        plain: 'DoU = (2C + 2 + N - H - X) / 2',
        variables: 'C = carbons, H = hydrogens, N = nitrogens, X = halogens. Each DoU = 1 ring or 1 double bond.',
      },
    ],
  },
];

/* ────────────────────────────────────────────
   Component
   ──────────────────────────────────────────── */

export default function FormulaSheetPage() {
  const { lang } = useLang();
  const [search, setSearch] = useState('');
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  /* Filter formulas by search query */
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return categories;
    return categories
      .map((cat) => ({
        ...cat,
        formulas: cat.formulas.filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.plain.toLowerCase().includes(q) ||
            f.variables.toLowerCase().includes(q) ||
            cat.label.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.formulas.length > 0);
  }, [search]);

  /* Click handler: highlight + copy */
  const handleClick = useCallback((catId: string, idx: number, plain: string) => {
    const id = `${catId}-${idx}`;
    setHighlighted(id);
    navigator.clipboard.writeText(plain).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1200);
    }).catch(() => { /* clipboard not available */ });
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const hasResults = filtered.length > 0;

  return (
    <div className="fs-page">
      <div className="fs-header">
        <h1>{td('fs.title', lang)}</h1>
        <div className="fs-toolbar">
          <input
            className="fs-search"
            type="text"
            placeholder={td('fs.search', lang)}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="fs-print-btn" onClick={handlePrint}>
            Print
          </button>
        </div>
      </div>

      {!hasResults && (
        <div className="fs-no-results">No formulas match your search.</div>
      )}

      {filtered.map((cat) => (
        <section key={cat.id} className="fs-category">
          <h2 className="fs-category-header">{cat.label}</h2>
          <div className="fs-cards">
            {cat.formulas.map((f, idx) => {
              const id = `${cat.id}-${idx}`;
              return (
                <div
                  key={id}
                  className={`fs-card${highlighted === id ? ' highlighted' : ''}`}
                  onClick={() => handleClick(cat.id, idx, f.plain)}
                >
                  {copiedId === id && (
                    <span className="fs-copied-toast">Copied!</span>
                  )}
                  <div className="fs-card-name">{f.name}</div>
                  <div
                    className="fs-card-formula"
                    dangerouslySetInnerHTML={{ __html: f.formula }}
                  />
                  <p className="fs-card-vars">{f.variables}</p>
                  {f.units && (
                    <div className="fs-card-units">Units: {f.units}</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
