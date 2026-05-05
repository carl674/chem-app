import { useState, useMemo } from 'react';
import './PhysicsFormulas.css';

interface Formula {
  name: string;
  nameDe: string;
  formula: string;
  vars: { sym: string; desc: string }[];
}

interface Section {
  title: string;
  formulas: Formula[];
}

const SECTIONS: Section[] = [
  {
    title: 'Mechanics / Mechanik',
    formulas: [
      {
        name: "Newton's Second Law",
        nameDe: 'Zweites Newtonsches Gesetz',
        formula: 'F = m a',
        vars: [
          { sym: 'F', desc: 'Force (N)' },
          { sym: 'm', desc: 'Mass (kg)' },
          { sym: 'a', desc: 'Acceleration (m/s\u00B2)' },
        ],
      },
      {
        name: 'Velocity (uniform acceleration)',
        nameDe: 'Geschwindigkeit (gleichm. Beschl.)',
        formula: 'v = u + a t',
        vars: [
          { sym: 'v', desc: 'Final velocity (m/s)' },
          { sym: 'u', desc: 'Initial velocity (m/s)' },
          { sym: 'a', desc: 'Acceleration (m/s\u00B2)' },
          { sym: 't', desc: 'Time (s)' },
        ],
      },
      {
        name: 'Displacement',
        nameDe: 'Weg bei gleichm. Beschleunigung',
        formula: 's = u t + \u00BD a t\u00B2',
        vars: [
          { sym: 's', desc: 'Displacement (m)' },
          { sym: 'u', desc: 'Initial velocity (m/s)' },
          { sym: 'a', desc: 'Acceleration (m/s\u00B2)' },
          { sym: 't', desc: 'Time (s)' },
        ],
      },
      {
        name: 'Velocity-displacement',
        nameDe: 'Geschwindigkeits-Weg-Gleichung',
        formula: 'v\u00B2 = u\u00B2 + 2 a s',
        vars: [
          { sym: 'v', desc: 'Final velocity (m/s)' },
          { sym: 'u', desc: 'Initial velocity (m/s)' },
          { sym: 'a', desc: 'Acceleration (m/s\u00B2)' },
          { sym: 's', desc: 'Displacement (m)' },
        ],
      },
      {
        name: 'Work',
        nameDe: 'Arbeit',
        formula: 'W = F d',
        vars: [
          { sym: 'W', desc: 'Work (J)' },
          { sym: 'F', desc: 'Force (N)' },
          { sym: 'd', desc: 'Distance (m)' },
        ],
      },
      {
        name: 'Kinetic Energy',
        nameDe: 'Kinetische Energie',
        formula: 'KE = \u00BD m v\u00B2',
        vars: [
          { sym: 'KE', desc: 'Kinetic energy (J)' },
          { sym: 'm', desc: 'Mass (kg)' },
          { sym: 'v', desc: 'Velocity (m/s)' },
        ],
      },
      {
        name: 'Potential Energy (gravitational)',
        nameDe: 'Potentielle Energie (Gravitation)',
        formula: 'PE = m g h',
        vars: [
          { sym: 'PE', desc: 'Potential energy (J)' },
          { sym: 'm', desc: 'Mass (kg)' },
          { sym: 'g', desc: 'Gravitational acceleration (m/s\u00B2)' },
          { sym: 'h', desc: 'Height (m)' },
        ],
      },
      {
        name: 'Momentum',
        nameDe: 'Impuls',
        formula: 'p = m v',
        vars: [
          { sym: 'p', desc: 'Momentum (kg\u00B7m/s)' },
          { sym: 'm', desc: 'Mass (kg)' },
          { sym: 'v', desc: 'Velocity (m/s)' },
        ],
      },
      {
        name: 'Impulse',
        nameDe: 'Kraftsto\u00DF',
        formula: 'J = F \u0394t',
        vars: [
          { sym: 'J', desc: 'Impulse (N\u00B7s)' },
          { sym: 'F', desc: 'Force (N)' },
          { sym: '\u0394t', desc: 'Time interval (s)' },
        ],
      },
      {
        name: 'Gravitational Force',
        nameDe: 'Gravitationskraft',
        formula: 'F = G m\u2081 m\u2082 / r\u00B2',
        vars: [
          { sym: 'F', desc: 'Force (N)' },
          { sym: 'G', desc: 'Gravitational constant (6.674\u00D710\u207B\u00B9\u00B9 N\u00B7m\u00B2/kg\u00B2)' },
          { sym: 'm\u2081, m\u2082', desc: 'Masses (kg)' },
          { sym: 'r', desc: 'Distance between centers (m)' },
        ],
      },
      {
        name: 'Centripetal Force',
        nameDe: 'Zentripetalkraft',
        formula: 'F = m v\u00B2 / r',
        vars: [
          { sym: 'F', desc: 'Centripetal force (N)' },
          { sym: 'm', desc: 'Mass (kg)' },
          { sym: 'v', desc: 'Velocity (m/s)' },
          { sym: 'r', desc: 'Radius (m)' },
        ],
      },
      {
        name: 'Torque',
        nameDe: 'Drehmoment',
        formula: '\u03C4 = r F sin\u03B8',
        vars: [
          { sym: '\u03C4', desc: 'Torque (N\u00B7m)' },
          { sym: 'r', desc: 'Lever arm (m)' },
          { sym: 'F', desc: 'Force (N)' },
          { sym: '\u03B8', desc: 'Angle between r and F' },
        ],
      },
      {
        name: 'Power',
        nameDe: 'Leistung',
        formula: 'P = W / t',
        vars: [
          { sym: 'P', desc: 'Power (W)' },
          { sym: 'W', desc: 'Work (J)' },
          { sym: 't', desc: 'Time (s)' },
        ],
      },
      {
        name: 'Spring Force (Hooke)',
        nameDe: 'Federkraft (Hooke)',
        formula: 'F = -k x',
        vars: [
          { sym: 'F', desc: 'Restoring force (N)' },
          { sym: 'k', desc: 'Spring constant (N/m)' },
          { sym: 'x', desc: 'Displacement (m)' },
        ],
      },
      {
        name: 'Elastic Potential Energy',
        nameDe: 'Elastische pot. Energie',
        formula: 'PE = \u00BD k x\u00B2',
        vars: [
          { sym: 'PE', desc: 'Elastic potential energy (J)' },
          { sym: 'k', desc: 'Spring constant (N/m)' },
          { sym: 'x', desc: 'Displacement (m)' },
        ],
      },
      {
        name: 'Friction',
        nameDe: 'Reibung',
        formula: 'f = \u03BC N',
        vars: [
          { sym: 'f', desc: 'Friction force (N)' },
          { sym: '\u03BC', desc: 'Coefficient of friction' },
          { sym: 'N', desc: 'Normal force (N)' },
        ],
      },
      {
        name: 'Pressure',
        nameDe: 'Druck',
        formula: 'P = F / A',
        vars: [
          { sym: 'P', desc: 'Pressure (Pa)' },
          { sym: 'F', desc: 'Force (N)' },
          { sym: 'A', desc: 'Area (m\u00B2)' },
        ],
      },
    ],
  },
  {
    title: 'Electricity / Elektrizit\u00E4t',
    formulas: [
      {
        name: "Ohm's Law",
        nameDe: 'Ohmsches Gesetz',
        formula: 'V = I R',
        vars: [
          { sym: 'V', desc: 'Voltage (V)' },
          { sym: 'I', desc: 'Current (A)' },
          { sym: 'R', desc: 'Resistance (\u03A9)' },
        ],
      },
      {
        name: 'Electrical Power',
        nameDe: 'Elektrische Leistung',
        formula: 'P = I V',
        vars: [
          { sym: 'P', desc: 'Power (W)' },
          { sym: 'I', desc: 'Current (A)' },
          { sym: 'V', desc: 'Voltage (V)' },
        ],
      },
      {
        name: 'Power (resistive)',
        nameDe: 'Leistung (ohmscher Widerstand)',
        formula: 'P = I\u00B2 R',
        vars: [
          { sym: 'P', desc: 'Power (W)' },
          { sym: 'I', desc: 'Current (A)' },
          { sym: 'R', desc: 'Resistance (\u03A9)' },
        ],
      },
      {
        name: "Coulomb's Law",
        nameDe: 'Coulomb-Gesetz',
        formula: 'F = k q\u2081 q\u2082 / r\u00B2',
        vars: [
          { sym: 'F', desc: 'Force (N)' },
          { sym: 'k', desc: 'Coulomb constant (8.99\u00D710\u2079 N\u00B7m\u00B2/C\u00B2)' },
          { sym: 'q\u2081, q\u2082', desc: 'Charges (C)' },
          { sym: 'r', desc: 'Distance (m)' },
        ],
      },
      {
        name: 'Electric Field',
        nameDe: 'Elektrisches Feld',
        formula: 'E = F / q',
        vars: [
          { sym: 'E', desc: 'Electric field (N/C)' },
          { sym: 'F', desc: 'Force (N)' },
          { sym: 'q', desc: 'Charge (C)' },
        ],
      },
      {
        name: 'Capacitance',
        nameDe: 'Kapazit\u00E4t',
        formula: 'C = Q / V',
        vars: [
          { sym: 'C', desc: 'Capacitance (F)' },
          { sym: 'Q', desc: 'Charge (C)' },
          { sym: 'V', desc: 'Voltage (V)' },
        ],
      },
      {
        name: 'Resistors in Series',
        nameDe: 'Reihenschaltung von Widerst\u00E4nden',
        formula: 'R = R\u2081 + R\u2082 + \u2026',
        vars: [
          { sym: 'R', desc: 'Total resistance (\u03A9)' },
          { sym: 'R\u2081, R\u2082', desc: 'Individual resistances (\u03A9)' },
        ],
      },
      {
        name: 'Resistors in Parallel',
        nameDe: 'Parallelschaltung von Widerst\u00E4nden',
        formula: '1/R = 1/R\u2081 + 1/R\u2082 + \u2026',
        vars: [
          { sym: 'R', desc: 'Total resistance (\u03A9)' },
          { sym: 'R\u2081, R\u2082', desc: 'Individual resistances (\u03A9)' },
        ],
      },
      {
        name: 'Magnetic Force on Wire',
        nameDe: 'Magnetkraft auf Leiter',
        formula: 'F = B I L sin\u03B8',
        vars: [
          { sym: 'F', desc: 'Force (N)' },
          { sym: 'B', desc: 'Magnetic field (T)' },
          { sym: 'I', desc: 'Current (A)' },
          { sym: 'L', desc: 'Length of wire (m)' },
        ],
      },
      {
        name: 'Lorentz Force',
        nameDe: 'Lorentzkraft',
        formula: 'F = q v B sin\u03B8',
        vars: [
          { sym: 'F', desc: 'Force (N)' },
          { sym: 'q', desc: 'Charge (C)' },
          { sym: 'v', desc: 'Velocity (m/s)' },
          { sym: 'B', desc: 'Magnetic field (T)' },
        ],
      },
      {
        name: "Faraday's Law",
        nameDe: 'Faradaysches Induktionsgesetz',
        formula: 'EMF = -N d\u03A6/dt',
        vars: [
          { sym: 'EMF', desc: 'Electromotive force (V)' },
          { sym: 'N', desc: 'Number of turns' },
          { sym: '\u03A6', desc: 'Magnetic flux (Wb)' },
        ],
      },
    ],
  },
  {
    title: 'Waves / Wellen',
    formulas: [
      {
        name: 'Wave Speed',
        nameDe: 'Wellengeschwindigkeit',
        formula: 'v = f \u03BB',
        vars: [
          { sym: 'v', desc: 'Wave speed (m/s)' },
          { sym: 'f', desc: 'Frequency (Hz)' },
          { sym: '\u03BB', desc: 'Wavelength (m)' },
        ],
      },
      {
        name: 'Period',
        nameDe: 'Periodendauer',
        formula: 'T = 1 / f',
        vars: [
          { sym: 'T', desc: 'Period (s)' },
          { sym: 'f', desc: 'Frequency (Hz)' },
        ],
      },
      {
        name: "Snell's Law",
        nameDe: 'Snelliussches Brechungsgesetz',
        formula: 'n\u2081 sin\u03B8\u2081 = n\u2082 sin\u03B8\u2082',
        vars: [
          { sym: 'n\u2081, n\u2082', desc: 'Refractive indices' },
          { sym: '\u03B8\u2081, \u03B8\u2082', desc: 'Angles of incidence / refraction' },
        ],
      },
      {
        name: 'Thin Lens Equation',
        nameDe: 'Linsengleichung',
        formula: '1/f = 1/d\u2092 + 1/d\u1d62',
        vars: [
          { sym: 'f', desc: 'Focal length (m)' },
          { sym: 'd\u2092', desc: 'Object distance (m)' },
          { sym: 'd\u1d62', desc: 'Image distance (m)' },
        ],
      },
      {
        name: 'Photon Energy',
        nameDe: 'Photonenenergie',
        formula: 'E = h f',
        vars: [
          { sym: 'E', desc: 'Energy (J)' },
          { sym: 'h', desc: "Planck's constant (6.626\u00D710\u207B\u00B3\u2074 J\u00B7s)" },
          { sym: 'f', desc: 'Frequency (Hz)' },
        ],
      },
      {
        name: 'Speed of Light',
        nameDe: 'Lichtgeschwindigkeit',
        formula: 'c = f \u03BB',
        vars: [
          { sym: 'c', desc: 'Speed of light (3\u00D710\u2078 m/s)' },
          { sym: 'f', desc: 'Frequency (Hz)' },
          { sym: '\u03BB', desc: 'Wavelength (m)' },
        ],
      },
      {
        name: 'Magnification',
        nameDe: 'Vergr\u00F6\u00DFerung',
        formula: 'M = -d\u1d62 / d\u2092',
        vars: [
          { sym: 'M', desc: 'Magnification' },
          { sym: 'd\u1d62', desc: 'Image distance (m)' },
          { sym: 'd\u2092', desc: 'Object distance (m)' },
        ],
      },
      {
        name: 'Doppler Effect (sound)',
        nameDe: 'Dopplereffekt (Schall)',
        formula: "f' = f (v \u00B1 v\u2092) / (v \u2213 v\u209B)",
        vars: [
          { sym: "f'", desc: 'Observed frequency (Hz)' },
          { sym: 'f', desc: 'Source frequency (Hz)' },
          { sym: 'v', desc: 'Speed of sound (m/s)' },
          { sym: 'v\u2092', desc: 'Observer velocity (m/s)' },
          { sym: 'v\u209B', desc: 'Source velocity (m/s)' },
        ],
      },
      {
        name: 'Standing Wave (string)',
        nameDe: 'Stehende Welle (Saite)',
        formula: 'f\u2099 = n v / (2L)',
        vars: [
          { sym: 'f\u2099', desc: 'Harmonic frequency (Hz)' },
          { sym: 'n', desc: 'Harmonic number (1, 2, 3...)' },
          { sym: 'v', desc: 'Wave speed (m/s)' },
          { sym: 'L', desc: 'Length of string (m)' },
        ],
      },
    ],
  },
  {
    title: 'Thermodynamics / Thermodynamik',
    formulas: [
      {
        name: 'Heat Transfer',
        nameDe: 'W\u00E4rme\u00FCbertragung',
        formula: 'Q = m c \u0394T',
        vars: [
          { sym: 'Q', desc: 'Heat energy (J)' },
          { sym: 'm', desc: 'Mass (kg)' },
          { sym: 'c', desc: 'Specific heat capacity (J/(kg\u00B7K))' },
          { sym: '\u0394T', desc: 'Temperature change (K)' },
        ],
      },
      {
        name: 'Ideal Gas Law',
        nameDe: 'Ideale Gasgleichung',
        formula: 'P V = n R T',
        vars: [
          { sym: 'P', desc: 'Pressure (Pa)' },
          { sym: 'V', desc: 'Volume (m\u00B3)' },
          { sym: 'n', desc: 'Amount of substance (mol)' },
          { sym: 'R', desc: 'Gas constant (8.314 J/(mol\u00B7K))' },
          { sym: 'T', desc: 'Temperature (K)' },
        ],
      },
      {
        name: 'Work (isobaric)',
        nameDe: 'Arbeit (isobar)',
        formula: 'W = P \u0394V',
        vars: [
          { sym: 'W', desc: 'Work (J)' },
          { sym: 'P', desc: 'Pressure (Pa)' },
          { sym: '\u0394V', desc: 'Volume change (m\u00B3)' },
        ],
      },
      {
        name: 'Thermal Efficiency',
        nameDe: 'Thermischer Wirkungsgrad',
        formula: '\u03B7 = W_out / Q_in',
        vars: [
          { sym: '\u03B7', desc: 'Efficiency (dimensionless)' },
          { sym: 'W_out', desc: 'Work output (J)' },
          { sym: 'Q_in', desc: 'Heat input (J)' },
        ],
      },
      {
        name: 'Entropy Change',
        nameDe: 'Entropie\u00E4nderung',
        formula: '\u0394S = Q / T',
        vars: [
          { sym: '\u0394S', desc: 'Entropy change (J/K)' },
          { sym: 'Q', desc: 'Heat (J)' },
          { sym: 'T', desc: 'Temperature (K)' },
        ],
      },
      {
        name: 'Latent Heat',
        nameDe: 'Latente W\u00E4rme',
        formula: 'Q = m L',
        vars: [
          { sym: 'Q', desc: 'Heat energy (J)' },
          { sym: 'm', desc: 'Mass (kg)' },
          { sym: 'L', desc: 'Specific latent heat (J/kg)' },
        ],
      },
      {
        name: 'Carnot Efficiency',
        nameDe: 'Carnot-Wirkungsgrad',
        formula: '\u03B7 = 1 - T_cold / T_hot',
        vars: [
          { sym: '\u03B7', desc: 'Maximum efficiency' },
          { sym: 'T_cold', desc: 'Cold reservoir temperature (K)' },
          { sym: 'T_hot', desc: 'Hot reservoir temperature (K)' },
        ],
      },
      {
        name: 'Stefan-Boltzmann Law',
        nameDe: 'Stefan-Boltzmann-Gesetz',
        formula: 'P = \u03C3 A T\u2074',
        vars: [
          { sym: 'P', desc: 'Radiated power (W)' },
          { sym: '\u03C3', desc: 'Stefan-Boltzmann constant (5.67\u00D710\u207B\u2078 W/m\u00B2K\u2074)' },
          { sym: 'A', desc: 'Surface area (m\u00B2)' },
          { sym: 'T', desc: 'Temperature (K)' },
        ],
      },
    ],
  },
  {
    title: 'Nuclear Physics / Kernphysik',
    formulas: [
      {
        name: 'Mass-Energy Equivalence',
        nameDe: 'Masse-Energie-\u00C4quivalenz',
        formula: 'E = m c\u00B2',
        vars: [
          { sym: 'E', desc: 'Energy (J)' },
          { sym: 'm', desc: 'Mass (kg)' },
          { sym: 'c', desc: 'Speed of light (3\u00D710\u2078 m/s)' },
        ],
      },
      {
        name: 'Radioactive Decay',
        nameDe: 'Radioaktiver Zerfall',
        formula: 'N = N\u2080 (\u00BD)^(t / t\u00BD)',
        vars: [
          { sym: 'N', desc: 'Remaining nuclei' },
          { sym: 'N\u2080', desc: 'Initial nuclei' },
          { sym: 't', desc: 'Time' },
          { sym: 't\u00BD', desc: 'Half-life' },
        ],
      },
      {
        name: 'Decay Constant',
        nameDe: 'Zerfallskonstante',
        formula: '\u03BB = ln 2 / t\u00BD',
        vars: [
          { sym: '\u03BB', desc: 'Decay constant (s\u207B\u00B9)' },
          { sym: 't\u00BD', desc: 'Half-life (s)' },
        ],
      },
      {
        name: 'Binding Energy per Nucleon',
        nameDe: 'Bindungsenergie pro Nukleon',
        formula: 'BE / A',
        vars: [
          { sym: 'BE', desc: 'Total binding energy (MeV)' },
          { sym: 'A', desc: 'Mass number (nucleons)' },
        ],
      },
      {
        name: 'Activity',
        nameDe: 'Aktivit\u00E4t',
        formula: 'A = \u03BB N',
        vars: [
          { sym: 'A', desc: 'Activity (Bq = decays/s)' },
          { sym: '\u03BB', desc: 'Decay constant (s\u207B\u00B9)' },
          { sym: 'N', desc: 'Number of undecayed nuclei' },
        ],
      },
    ],
  },
  {
    title: 'Modern Physics / Moderne Physik',
    formulas: [
      {
        name: 'Photoelectric Effect',
        nameDe: 'Photoelektrischer Effekt',
        formula: 'KE = h f - \u03C6',
        vars: [
          { sym: 'KE', desc: 'Max kinetic energy of electron (J)' },
          { sym: 'h', desc: "Planck's constant (6.626\u00D710\u207B\u00B3\u2074 J\u00B7s)" },
          { sym: 'f', desc: 'Frequency of light (Hz)' },
          { sym: '\u03C6', desc: 'Work function (J)' },
        ],
      },
      {
        name: 'de Broglie Wavelength',
        nameDe: 'de-Broglie-Wellenl\u00E4nge',
        formula: '\u03BB = h / p',
        vars: [
          { sym: '\u03BB', desc: 'Wavelength (m)' },
          { sym: 'h', desc: "Planck's constant" },
          { sym: 'p', desc: 'Momentum (kg\u00B7m/s)' },
        ],
      },
      {
        name: 'Time Dilation',
        nameDe: 'Zeitdilatation',
        formula: 't = \u03B3 t\u2080',
        vars: [
          { sym: 't', desc: 'Dilated time (s)' },
          { sym: '\u03B3', desc: 'Lorentz factor 1/\u221A(1-v\u00B2/c\u00B2)' },
          { sym: 't\u2080', desc: 'Proper time (s)' },
        ],
      },
      {
        name: 'Length Contraction',
        nameDe: 'L\u00E4ngenkontraktion',
        formula: 'L = L\u2080 / \u03B3',
        vars: [
          { sym: 'L', desc: 'Contracted length (m)' },
          { sym: 'L\u2080', desc: 'Proper length (m)' },
          { sym: '\u03B3', desc: 'Lorentz factor' },
        ],
      },
      {
        name: 'Heisenberg Uncertainty',
        nameDe: 'Heisenbergsche Unsch\u00E4rferelation',
        formula: '\u0394x \u0394p \u2265 h / (4\u03C0)',
        vars: [
          { sym: '\u0394x', desc: 'Position uncertainty (m)' },
          { sym: '\u0394p', desc: 'Momentum uncertainty (kg\u00B7m/s)' },
          { sym: 'h', desc: "Planck's constant" },
        ],
      },
      {
        name: 'Relativistic Energy',
        nameDe: 'Relativistische Energie',
        formula: 'E\u00B2 = (pc)\u00B2 + (mc\u00B2)\u00B2',
        vars: [
          { sym: 'E', desc: 'Total energy (J)' },
          { sym: 'p', desc: 'Momentum (kg\u00B7m/s)' },
          { sym: 'm', desc: 'Rest mass (kg)' },
          { sym: 'c', desc: 'Speed of light (m/s)' },
        ],
      },
    ],
  },
];

export default function PhysicsFormulasPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return SECTIONS;
    return SECTIONS.map((sec) => ({
      ...sec,
      formulas: sec.formulas.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.nameDe.toLowerCase().includes(q) ||
          f.formula.toLowerCase().includes(q) ||
          f.vars.some(
            (v) =>
              v.sym.toLowerCase().includes(q) ||
              v.desc.toLowerCase().includes(q),
          ),
      ),
    })).filter((sec) => sec.formulas.length > 0);
  }, [query]);

  return (
    <div className="pf-page">
      <h1 className="pf-title">Physics Formula Sheet</h1>
      <p className="pf-subtitle">Physik-Formelsammlung</p>

      <input
        className="pf-search"
        type="text"
        placeholder="Search formulas... (e.g. kinetic, Ohm, wavelength)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {filtered.length === 0 && (
        <p className="pf-no-results">No formulas match your search.</p>
      )}

      {filtered.map((sec) => (
        <div key={sec.title} className="pf-section">
          <h2 className="pf-section-title">{sec.title}</h2>
          <div className="pf-grid">
            {sec.formulas.map((f) => (
              <div key={f.name} className="pf-card">
                <p className="pf-card-name">{f.name}</p>
                <p className="pf-card-name-de">{f.nameDe}</p>
                <div className="pf-card-formula">{f.formula}</div>
                <div className="pf-card-vars">
                  {f.vars.map((v) => (
                    <span key={v.sym} className="pf-var">
                      <b>{v.sym}</b> {v.desc}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
