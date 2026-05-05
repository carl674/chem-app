import { useState, useMemo, useEffect, useRef } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import GravFieldsLearn from './GravFieldsLearn';
import './Gravitation.css';

/* ═══════════════════════════════════════════════════════════════════════
   Solar System Data
   ═══════════════════════════════════════════════════════════════════════ */

interface CelestialBody {
  name_en: string;
  name_de: string;
  mass_kg: number;
  radius_km: number;
  gravity_ms2: number;
  escape_vel_kms: number;
  orbital_period_days?: number;
  distance_au?: number;
  moons?: number;
  temp_range?: string;
  type?: string;
  density_kgm3: number;
  atmosphere?: string;
}

const SOLAR_SYSTEM: CelestialBody[] = [
  { name_en: 'Sun', name_de: 'Sonne', mass_kg: 1.989e30, radius_km: 696340, gravity_ms2: 274, escape_vel_kms: 617.7, type: 'star', density_kgm3: 1408, atmosphere: 'H, He plasma', temp_range: '5500°C (surface)' },
  { name_en: 'Mercury', name_de: 'Merkur', mass_kg: 3.301e23, radius_km: 2439.7, gravity_ms2: 3.7, escape_vel_kms: 4.3, orbital_period_days: 88, distance_au: 0.39, moons: 0, temp_range: '-180 to 430°C', density_kgm3: 5427, atmosphere: 'Minimal (Na, K traces)' },
  { name_en: 'Venus', name_de: 'Venus', mass_kg: 4.867e24, radius_km: 6051.8, gravity_ms2: 8.87, escape_vel_kms: 10.36, orbital_period_days: 225, distance_au: 0.72, moons: 0, temp_range: '462°C (mean)', density_kgm3: 5243, atmosphere: 'CO\u2082, N\u2082 (dense)' },
  { name_en: 'Earth', name_de: 'Erde', mass_kg: 5.972e24, radius_km: 6371, gravity_ms2: 9.81, escape_vel_kms: 11.19, orbital_period_days: 365.25, distance_au: 1.0, moons: 1, temp_range: '-89 to 57°C', density_kgm3: 5514, atmosphere: 'N\u2082, O\u2082' },
  { name_en: 'Moon', name_de: 'Mond', mass_kg: 7.342e22, radius_km: 1737.4, gravity_ms2: 1.62, escape_vel_kms: 2.38, orbital_period_days: 27.3, type: 'moon', temp_range: '-173 to 127°C', density_kgm3: 3344, atmosphere: 'None' },
  { name_en: 'Mars', name_de: 'Mars', mass_kg: 6.417e23, radius_km: 3389.5, gravity_ms2: 3.72, escape_vel_kms: 5.03, orbital_period_days: 687, distance_au: 1.52, moons: 2, temp_range: '-140 to 20°C', density_kgm3: 3933, atmosphere: 'CO\u2082 (thin)' },
  { name_en: 'Jupiter', name_de: 'Jupiter', mass_kg: 1.898e27, radius_km: 69911, gravity_ms2: 24.79, escape_vel_kms: 59.5, orbital_period_days: 4333, distance_au: 5.2, moons: 95, temp_range: '-110°C (cloud top)', density_kgm3: 1326, atmosphere: 'H\u2082, He' },
  { name_en: 'Saturn', name_de: 'Saturn', mass_kg: 5.683e26, radius_km: 58232, gravity_ms2: 10.44, escape_vel_kms: 35.5, orbital_period_days: 10759, distance_au: 9.54, moons: 146, temp_range: '-140°C (cloud top)', density_kgm3: 687, atmosphere: 'H\u2082, He' },
  { name_en: 'Uranus', name_de: 'Uranus', mass_kg: 8.681e25, radius_km: 25362, gravity_ms2: 8.87, escape_vel_kms: 21.3, orbital_period_days: 30687, distance_au: 19.2, moons: 28, temp_range: '-195°C (cloud top)', density_kgm3: 1271, atmosphere: 'H\u2082, He, CH\u2084' },
  { name_en: 'Neptune', name_de: 'Neptun', mass_kg: 1.024e26, radius_km: 24622, gravity_ms2: 11.15, escape_vel_kms: 23.5, orbital_period_days: 60190, distance_au: 30.1, moons: 16, temp_range: '-200°C (cloud top)', density_kgm3: 1638, atmosphere: 'H\u2082, He, CH\u2084' },
  { name_en: 'Pluto', name_de: 'Pluto', mass_kg: 1.303e22, radius_km: 1188.3, gravity_ms2: 0.62, escape_vel_kms: 1.21, orbital_period_days: 90560, distance_au: 39.5, moons: 5, type: 'dwarf', temp_range: '-230°C (mean)', density_kgm3: 1854, atmosphere: 'N\u2082, CH\u2084 (thin)' },
];

const G = 6.674e-11; // gravitational constant


function superscript(n: number): string {
  const sup: Record<string, string> = { '0': '\u2070', '1': '\u00B9', '2': '\u00B2', '3': '\u00B3', '4': '\u2074', '5': '\u2075', '6': '\u2076', '7': '\u2077', '8': '\u2078', '9': '\u2079', '-': '\u207B' };
  return String(n).split('').map(c => sup[c] || c).join('');
}

function formatScientific(n: number, digits = 3): string {
  if (n === 0) return '0';
  const e = n.toExponential(digits - 1);
  const [mantissa, exp] = e.split('e');
  return `${mantissa} \u00D7 10${superscript(parseInt(exp))}`;
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 1 — Gravitational Force & Fields
   ═══════════════════════════════════════════════════════════════════════ */

function GravityForceTab() {
  const { lang } = useLang();
  const [m1, setM1] = useState(5.972e24);
  const [m2, setM2] = useState(7.342e22);
  const [r, setR] = useState(3.844e8);
  const [fieldM, setFieldM] = useState(5.972e24);
  const [fieldR, setFieldR] = useState(6.371e6);
  const [weightMass, setWeightMass] = useState(70);
  const [selectedBody, setSelectedBody] = useState(3); // Earth

  const force = G * m1 * m2 / (r * r);
  const fieldStrength = G * fieldM / (fieldR * fieldR);
  const weight = weightMass * SOLAR_SYSTEM[selectedBody].gravity_ms2;

  // SVG force diagram
  const forceLog = Math.log10(Math.max(force, 1));
  const maxLog = 25;
  const arrowLen = Math.min(80, Math.max(20, (forceLog / maxLog) * 80));
  const m1Radius = Math.min(30, Math.max(8, Math.log10(Math.max(m1, 1)) * 2));
  const m2Radius = Math.min(30, Math.max(8, Math.log10(Math.max(m2, 1)) * 2));

  return (
    <div className="grav-force-tab">
      {/* Newton's Law of Gravitation Calculator */}
      <div className="grav-calc-card">
        <h3>{lang === 'de' ? 'Newtons Gravitationsgesetz' : "Newton's Law of Gravitation"}</h3>
        <code className="grav-formula">F = G \u00B7 m\u2081 \u00B7 m\u2082 / r\u00B2</code>
        <div className="grav-calc-fields">
          <label>
            m\u2081 (kg)
            <input type="number" value={m1} onChange={e => setM1(+e.target.value)} />
          </label>
          <label>
            m\u2082 (kg)
            <input type="number" value={m2} onChange={e => setM2(+e.target.value)} />
          </label>
          <label>
            r (m)
            <input type="number" value={r} onChange={e => setR(+e.target.value)} />
          </label>
        </div>
        <div className="grav-calc-result">
          F = <strong>{formatScientific(force)} N</strong>
        </div>
        <div className="grav-presets">
          <span className="grav-preset-label">{lang === 'de' ? 'Voreinstellungen:' : 'Presets:'}</span>
          <button onClick={() => { setM1(5.972e24); setM2(7.342e22); setR(3.844e8); }}>
            {lang === 'de' ? 'Erde-Mond' : 'Earth-Moon'}
          </button>
          <button onClick={() => { setM1(1.989e30); setM2(5.972e24); setR(1.496e11); }}>
            {lang === 'de' ? 'Sonne-Erde' : 'Sun-Earth'}
          </button>
          <button onClick={() => { setM1(80); setM2(5.972e24); setR(6.371e6); }}>
            {lang === 'de' ? 'Mensch-Erde' : 'Person-Earth'}
          </button>
        </div>

        {/* SVG: Two masses with force arrows */}
        <div className="grav-svg-wrap">
          <svg viewBox="0 0 320 100" className="grav-force-svg">
            <defs>
              <marker id="grav-arr-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8Z" fill="#ff6644" />
              </marker>
              <marker id="grav-arr-l" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
                <path d="M8,0 L0,4 L8,8Z" fill="#ff6644" />
              </marker>
              <radialGradient id="grav-m1g" cx="40%" cy="40%">
                <stop offset="0%" stopColor="#00d4ff" />
                <stop offset="100%" stopColor="#0066aa" />
              </radialGradient>
              <radialGradient id="grav-m2g" cx="40%" cy="40%">
                <stop offset="0%" stopColor="#ff8844" />
                <stop offset="100%" stopColor="#aa3300" />
              </radialGradient>
            </defs>
            <circle cx="70" cy="50" r={m1Radius} fill="url(#grav-m1g)" opacity="0.9" />
            <text x="70" y={50 + m1Radius + 14} fill="#00d4ff" fontSize="9" textAnchor="middle">m{'\u2081'}</text>
            <circle cx="250" cy="50" r={m2Radius} fill="url(#grav-m2g)" opacity="0.9" />
            <text x="250" y={50 + m2Radius + 14} fill="#ff8844" fontSize="9" textAnchor="middle">m{'\u2082'}</text>
            {/* Force arrows pointing inward */}
            <line x1={70 + m1Radius + 4} y1="50" x2={70 + m1Radius + 4 + arrowLen} y2="50" stroke="#ff6644" strokeWidth="2.5" markerEnd="url(#grav-arr-r)" />
            <line x1={250 - m2Radius - 4} y1="50" x2={250 - m2Radius - 4 - arrowLen} y2="50" stroke="#ff6644" strokeWidth="2.5" markerEnd="url(#grav-arr-l)" />
            <text x="160" y="40" fill="#ff6644" fontSize="10" textAnchor="middle" fontWeight="bold">F</text>
            <line x1="70" y1="85" x2="250" y2="85" stroke="#444" strokeWidth="1" strokeDasharray="4,3" />
            <text x="160" y="96" fill="#888" fontSize="8" textAnchor="middle">r = {r.toExponential(2)} m</text>
          </svg>
        </div>
      </div>

      {/* Gravitational Field Strength */}
      <div className="grav-calc-card">
        <h3>{lang === 'de' ? 'Gravitationsfeldstaerke' : 'Gravitational Field Strength'}</h3>
        <code className="grav-formula">g = G \u00B7 M / r\u00B2</code>
        <div className="grav-calc-fields">
          <label>
            M (kg)
            <input type="number" value={fieldM} onChange={e => setFieldM(+e.target.value)} />
          </label>
          <label>
            r (m)
            <input type="number" value={fieldR} onChange={e => setFieldR(+e.target.value)} />
          </label>
        </div>
        <div className="grav-calc-result">
          g = <strong>{fieldStrength.toFixed(4)} m/s\u00B2</strong>
        </div>
      </div>

      {/* Weight on Different Bodies */}
      <div className="grav-calc-card">
        <h3>{lang === 'de' ? 'Gewicht auf verschiedenen Himmelskoerpern' : 'Weight on Different Bodies'}</h3>
        <div className="grav-calc-fields">
          <label>
            {lang === 'de' ? 'Masse (kg)' : 'Mass (kg)'}
            <input type="number" value={weightMass} onChange={e => setWeightMass(+e.target.value)} min={0} />
          </label>
          <label>
            {lang === 'de' ? 'Himmelskoerper' : 'Celestial Body'}
            <select value={selectedBody} onChange={e => setSelectedBody(+e.target.value)} className="grav-select">
              {SOLAR_SYSTEM.map((b, i) => (
                <option key={i} value={i}>{lang === 'de' ? b.name_de : b.name_en}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="grav-calc-result">
          {lang === 'de' ? 'Gewicht' : 'Weight'} = <strong>{weight.toFixed(2)} N</strong>
          <span className="grav-calc-sub">({(weight / 9.81).toFixed(2)} kg{lang === 'de' ? ' auf der Erde' : ' on Earth equiv.'})</span>
        </div>
        <div className="grav-weight-comparison">
          {SOLAR_SYSTEM.map((b, i) => {
            const w = weightMass * b.gravity_ms2;
            const barW = Math.min(100, (b.gravity_ms2 / 274) * 100);
            return (
              <div key={i} className={`grav-weight-row${i === selectedBody ? ' selected' : ''}`}>
                <span className="grav-weight-name">{lang === 'de' ? b.name_de : b.name_en}</span>
                <div className="grav-weight-bar-track">
                  <div className="grav-weight-bar" style={{ width: `${barW}%` }} />
                </div>
                <span className="grav-weight-val">{w.toFixed(1)} N</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 2 — Planet Data
   ═══════════════════════════════════════════════════════════════════════ */

type SortKey = 'name' | 'mass_kg' | 'radius_km' | 'density_kgm3' | 'gravity_ms2' | 'escape_vel_kms' | 'orbital_period_days' | 'distance_au' | 'moons';

function PlanetDataTab() {
  const { lang } = useLang();
  const [sortKey, setSortKey] = useState<SortKey>('distance_au');
  const [sortAsc, setSortAsc] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return SOLAR_SYSTEM
      .map((b, i) => ({ ...b, idx: i }))
      .filter(b => b.name_en.toLowerCase().includes(q) || b.name_de.toLowerCase().includes(q))
      .sort((a, b) => {
        if (sortKey === 'name') {
          const va = lang === 'de' ? a.name_de : a.name_en;
          const vb = lang === 'de' ? b.name_de : b.name_en;
          return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
        }
        const va = (a as Record<string, unknown>)[sortKey] as number ?? 0;
        const vb = (b as Record<string, unknown>)[sortKey] as number ?? 0;
        return sortAsc ? va - vb : vb - va;
      });
  }, [search, sortKey, sortAsc, lang]);

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  }

  const sortIcon = (key: SortKey) => sortKey === key ? (sortAsc ? ' \u25B2' : ' \u25BC') : '';

  // Relative size SVG (excluding Sun for scale)
  const planets = SOLAR_SYSTEM.filter(b => b.type !== 'star');
  const maxR = Math.max(...planets.map(p => p.radius_km));

  return (
    <div className="grav-planet-tab">
      <div className="grav-search-row">
        <input
          type="text"
          placeholder={lang === 'de' ? 'Suche...' : 'Search...'}
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="grav-search-input"
        />
      </div>

      <div className="grav-table-wrap">
        <table className="grav-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')}>{lang === 'de' ? 'Name' : 'Name'}{sortIcon('name')}</th>
              <th onClick={() => handleSort('mass_kg')}>{lang === 'de' ? 'Masse (kg)' : 'Mass (kg)'}{sortIcon('mass_kg')}</th>
              <th onClick={() => handleSort('radius_km')}>{lang === 'de' ? 'Radius (km)' : 'Radius (km)'}{sortIcon('radius_km')}</th>
              <th onClick={() => handleSort('density_kgm3')}>{lang === 'de' ? 'Dichte (kg/m\u00B3)' : 'Density (kg/m\u00B3)'}{sortIcon('density_kgm3')}</th>
              <th onClick={() => handleSort('gravity_ms2')}>g (m/s\u00B2){sortIcon('gravity_ms2')}</th>
              <th onClick={() => handleSort('escape_vel_kms')}>v{'\u2091\u209B\u209C'} (km/s){sortIcon('escape_vel_kms')}</th>
              <th onClick={() => handleSort('orbital_period_days')}>{lang === 'de' ? 'Umlaufzeit (d)' : 'Orbital Period (d)'}{sortIcon('orbital_period_days')}</th>
              <th onClick={() => handleSort('distance_au')}>{lang === 'de' ? 'Entfernung (AU)' : 'Distance (AU)'}{sortIcon('distance_au')}</th>
              <th onClick={() => handleSort('moons')}>{lang === 'de' ? 'Monde' : 'Moons'}{sortIcon('moons')}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <>
                <tr key={b.idx} className={`grav-table-row${expanded === b.idx ? ' expanded' : ''}`} onClick={() => setExpanded(expanded === b.idx ? null : b.idx)}>
                  <td className="grav-table-name">
                    <span className={`grav-body-dot grav-body-${b.name_en.toLowerCase()}`} />
                    {lang === 'de' ? b.name_de : b.name_en}
                    {b.type === 'star' && <span className="grav-badge star">{lang === 'de' ? 'Stern' : 'Star'}</span>}
                    {b.type === 'moon' && <span className="grav-badge moon">{lang === 'de' ? 'Mond' : 'Moon'}</span>}
                    {b.type === 'dwarf' && <span className="grav-badge dwarf">{lang === 'de' ? 'Zwergplanet' : 'Dwarf'}</span>}
                  </td>
                  <td>{formatScientific(b.mass_kg)}</td>
                  <td>{b.radius_km.toLocaleString()}</td>
                  <td>{b.density_kgm3.toLocaleString()}</td>
                  <td>{b.gravity_ms2}</td>
                  <td>{b.escape_vel_kms}</td>
                  <td>{b.orbital_period_days ?? '\u2014'}</td>
                  <td>{b.distance_au ?? '\u2014'}</td>
                  <td>{b.moons ?? '\u2014'}</td>
                </tr>
                {expanded === b.idx && (
                  <tr key={`${b.idx}-detail`} className="grav-detail-row">
                    <td colSpan={9}>
                      <div className="grav-detail-card">
                        <h4>{lang === 'de' ? b.name_de : b.name_en}</h4>
                        <div className="grav-detail-grid">
                          <div><span className="grav-detail-label">{lang === 'de' ? 'Atmosphaere' : 'Atmosphere'}</span><span>{b.atmosphere || '\u2014'}</span></div>
                          <div><span className="grav-detail-label">{lang === 'de' ? 'Temperaturbereich' : 'Temperature Range'}</span><span>{b.temp_range || '\u2014'}</span></div>
                          <div><span className="grav-detail-label">{lang === 'de' ? 'Masse' : 'Mass'}</span><span>{formatScientific(b.mass_kg)} kg</span></div>
                          <div><span className="grav-detail-label">{lang === 'de' ? 'Fluchtgeschwindigkeit' : 'Escape Velocity'}</span><span>{b.escape_vel_kms} km/s</span></div>
                          <div><span className="grav-detail-label">{lang === 'de' ? 'Oberflaechengravitation' : 'Surface Gravity'}</span><span>{b.gravity_ms2} m/s\u00B2</span></div>
                          <div><span className="grav-detail-label">{lang === 'de' ? 'Dichte' : 'Density'}</span><span>{b.density_kgm3} kg/m\u00B3</span></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {/* Relative Size Comparison SVG */}
      <h3 className="grav-section-title">{lang === 'de' ? 'Groessenvergleich (ohne Sonne)' : 'Relative Size Comparison (excl. Sun)'}</h3>
      <div className="grav-svg-wrap">
        <svg viewBox="0 0 700 180" className="grav-size-svg">
          {planets.map((p, i) => {
            const r = Math.max(3, (p.radius_km / maxR) * 60);
            const cx = 40 + i * 66;
            const colors: Record<string, string> = {
              Mercury: '#b0a090', Venus: '#e8c56d', Earth: '#4488cc', Moon: '#aaaaaa',
              Mars: '#cc5533', Jupiter: '#d4a56a', Saturn: '#e8d08a', Uranus: '#66cccc', Neptune: '#4466dd', Pluto: '#ccbbaa'
            };
            return (
              <g key={p.name_en}>
                <circle cx={cx} cy={90} r={r} fill={colors[p.name_en] || '#888'} opacity="0.85" />
                <text x={cx} y={160} fill="#aaa" fontSize="8" textAnchor="middle">{lang === 'de' ? p.name_de : p.name_en}</text>
                <text x={cx} y={170} fill="#666" fontSize="6" textAnchor="middle">{p.radius_km.toLocaleString()} km</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Tab 3 — Orbital Mechanics
   ═══════════════════════════════════════════════════════════════════════ */

function OrbitalMechanicsTab() {
  const { lang } = useLang();

  // Kepler animation states
  const [keplerTime, setKeplerTime] = useState(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    let running = true;
    const step = () => {
      if (!running) return;
      setKeplerTime(t => (t + 0.008) % (2 * Math.PI));
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
    return () => { running = false; cancelAnimationFrame(animRef.current); };
  }, []);

  // Calculators
  const [escM, setEscM] = useState(5.972e24);
  const [escR, setEscR] = useState(6.371e6);
  const [orbM, setOrbM] = useState(5.972e24);
  const [orbR, setOrbR] = useState(6.371e6);
  const [satAlt, setSatAlt] = useState(400); // km
  const [satBody, setSatBody] = useState(3); // Earth

  const escapeVel = Math.sqrt(2 * G * escM / escR);
  const orbitalVel = Math.sqrt(G * orbM / orbR);

  const satBodyData = SOLAR_SYSTEM[satBody];
  const satR = (satBodyData.radius_km + satAlt) * 1000; // meters
  const satV = Math.sqrt(G * satBodyData.mass_kg / satR);
  const satT = 2 * Math.PI * satR / satV; // seconds
  const satTmin = satT / 60;
  const satThrs = satT / 3600;

  // Geosynchronous
  const geoR = Math.pow(G * 5.972e24 * (86400) * (86400) / (4 * Math.PI * Math.PI), 1 / 3);
  const geoAlt = (geoR / 1000) - 6371;

  // Kepler 1: Ellipse
  const a1 = 100, b1 = 70;
  const c1 = Math.sqrt(a1 * a1 - b1 * b1);
  // eccentric anomaly -> true anomaly
  const E = keplerTime;
  const ecc = c1 / a1;
  const cosTheta = (Math.cos(E) - ecc) / (1 - ecc * Math.cos(E));
  const sinTheta = (Math.sqrt(1 - ecc * ecc) * Math.sin(E)) / (1 - ecc * Math.cos(E));
  const rKepler = a1 * (1 - ecc * Math.cos(E));
  const px = 160 + rKepler * cosTheta;
  const py = 90 - rKepler * sinTheta * (b1 / a1);

  // Kepler 3 data points
  const k3Data = SOLAR_SYSTEM.filter(b => b.orbital_period_days && b.distance_au).map(b => ({
    name: lang === 'de' ? b.name_de : b.name_en,
    T: b.orbital_period_days!,
    r: b.distance_au!,
  }));
  const k3MaxR = Math.max(...k3Data.map(d => d.r));
  const k3MaxT = Math.max(...k3Data.map(d => d.T));

  return (
    <div className="grav-orbital-tab">
      {/* Kepler's Laws */}
      <h3 className="grav-section-title">{lang === 'de' ? 'Keplersche Gesetze' : "Kepler's Laws"}</h3>

      <div className="grav-kepler-grid">
        {/* Kepler 1 */}
        <div className="grav-kepler-card">
          <h4>1. {lang === 'de' ? 'Gesetz: Elliptische Bahnen' : 'Law: Elliptical Orbits'}</h4>
          <p className="grav-kepler-text">
            {lang === 'de'
              ? 'Planeten bewegen sich auf elliptischen Bahnen mit der Sonne in einem Brennpunkt.'
              : 'Planets move in elliptical orbits with the Sun at one focus.'}
          </p>
          <div className="grav-kepler-svg-wrap">
            <svg viewBox="0 0 320 180" className="grav-kepler-svg">
              <ellipse cx="160" cy="90" rx={a1} ry={b1} fill="none" stroke="#2a2a4a" strokeWidth="1.5" />
              {/* Sun at focus */}
              <circle cx={160 + c1} cy="90" r="8" fill="#ffcc00" opacity="0.9" />
              <text x={160 + c1} y="115" fill="#ffcc00" fontSize="8" textAnchor="middle">{lang === 'de' ? 'Sonne' : 'Sun'}</text>
              {/* Other focus */}
              <circle cx={160 - c1} cy="90" r="2" fill="#444" />
              {/* Planet */}
              <circle cx={px} cy={py} r="5" fill="#4488cc" />
              {/* Dashed lines to foci */}
              <line x1={px} y1={py} x2={160 + c1} y2="90" stroke="#ffcc0044" strokeWidth="0.8" strokeDasharray="3,3" />
              <line x1={px} y1={py} x2={160 - c1} y2="90" stroke="#44444444" strokeWidth="0.8" strokeDasharray="3,3" />
              {/* Labels */}
              <text x="10" y="15" fill="#888" fontSize="8">a = {lang === 'de' ? 'grosse Halbachse' : 'semi-major axis'}</text>
            </svg>
          </div>
        </div>

        {/* Kepler 2 */}
        <div className="grav-kepler-card">
          <h4>2. {lang === 'de' ? 'Gesetz: Flaechensatz' : 'Law: Equal Areas'}</h4>
          <p className="grav-kepler-text">
            {lang === 'de'
              ? 'Die Verbindungslinie Sonne-Planet ueberstreicht in gleichen Zeiten gleiche Flaechen.'
              : 'A line from the Sun to a planet sweeps out equal areas in equal time intervals.'}
          </p>
          <div className="grav-kepler-svg-wrap">
            <svg viewBox="0 0 320 180" className="grav-kepler-svg">
              <ellipse cx="160" cy="90" rx={a1} ry={b1} fill="none" stroke="#2a2a4a" strokeWidth="1.5" />
              <circle cx={160 + c1} cy="90" r="7" fill="#ffcc00" opacity="0.9" />
              {/* Sweep area near perihelion (fast, narrow) */}
              <path d={`M${160 + c1},90 L${160 + a1},90 A${a1},${b1} 0 0,0 ${160 + a1 * Math.cos(0.4)},${90 - b1 * Math.sin(0.4)} Z`}
                fill="#00d4ff" opacity="0.15" />
              {/* Sweep area near aphelion (slow, wide) */}
              <path d={`M${160 + c1},90 L${160 - a1 * Math.cos(0.15)},${90 - b1 * Math.sin(2.9)} A${a1},${b1} 0 0,0 ${160 - a1 * Math.cos(0.15)},${90 + b1 * Math.sin(2.9)} Z`}
                fill="#ff6644" opacity="0.15" />
              <text x="270" y="80" fill="#00d4ff" fontSize="8">{lang === 'de' ? 'schnell' : 'fast'}</text>
              <text x="20" y="80" fill="#ff6644" fontSize="8">{lang === 'de' ? 'langsam' : 'slow'}</text>
              <text x="160" y="172" fill="#888" fontSize="8" textAnchor="middle">{lang === 'de' ? 'Gleiche Flaeche = Gleiche Zeit' : 'Equal area = Equal time'}</text>
            </svg>
          </div>
        </div>

        {/* Kepler 3 */}
        <div className="grav-kepler-card">
          <h4>3. {lang === 'de' ? 'Gesetz: T\u00B2 \u221D r\u00B3' : 'Law: T\u00B2 \u221D r\u00B3'}</h4>
          <p className="grav-kepler-text">
            {lang === 'de'
              ? 'Das Quadrat der Umlaufzeit ist proportional zur dritten Potenz der grossen Halbachse.'
              : 'The square of the orbital period is proportional to the cube of the semi-major axis.'}
          </p>
          <div className="grav-kepler-svg-wrap">
            <svg viewBox="0 0 320 180" className="grav-kepler-svg">
              {/* Axes */}
              <line x1="40" y1="160" x2="300" y2="160" stroke="#444" strokeWidth="1" />
              <line x1="40" y1="160" x2="40" y2="10" stroke="#444" strokeWidth="1" />
              <text x="170" y="178" fill="#888" fontSize="8" textAnchor="middle">r (AU)</text>
              <text x="12" y="85" fill="#888" fontSize="8" textAnchor="middle" transform="rotate(-90,12,85)">T (days)</text>
              {/* Data points */}
              {k3Data.map((d, i) => {
                const x = 40 + (d.r / k3MaxR) * 250;
                const y = 160 - (d.T / k3MaxT) * 140;
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r="3.5" fill="#00d4ff" opacity="0.8" />
                    <text x={x + 5} y={y - 5} fill="#aaa" fontSize="6">{d.name}</text>
                  </g>
                );
              })}
              {/* Trend curve T = 365.25 * r^1.5 */}
              <polyline
                points={Array.from({ length: 50 }, (_, i) => {
                  const r = (i / 49) * k3MaxR;
                  const T = 365.25 * Math.pow(r, 1.5);
                  const x = 40 + (r / k3MaxR) * 250;
                  const y = 160 - (T / k3MaxT) * 140;
                  return `${x},${y}`;
                }).join(' ')}
                fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Calculators */}
      <h3 className="grav-section-title">{lang === 'de' ? 'Orbitalrechner' : 'Orbital Calculators'}</h3>

      <div className="grav-orbital-calcs">
        {/* Escape Velocity */}
        <div className="grav-calc-card">
          <h4>{lang === 'de' ? 'Fluchtgeschwindigkeit' : 'Escape Velocity'}</h4>
          <code className="grav-formula">v{'\u2091\u209B\u209C'} = {'\u221A'}(2GM/r)</code>
          <div className="grav-calc-fields">
            <label>M (kg)<input type="number" value={escM} onChange={e => setEscM(+e.target.value)} /></label>
            <label>r (m)<input type="number" value={escR} onChange={e => setEscR(+e.target.value)} /></label>
          </div>
          <div className="grav-calc-result">
            v{'\u2091\u209B\u209C'} = <strong>{(escapeVel / 1000).toFixed(2)} km/s</strong>
            <span className="grav-calc-sub">({escapeVel.toFixed(0)} m/s)</span>
          </div>
        </div>

        {/* Orbital Velocity */}
        <div className="grav-calc-card">
          <h4>{lang === 'de' ? 'Orbitalgeschwindigkeit' : 'Orbital Velocity'}</h4>
          <code className="grav-formula">v = {'\u221A'}(GM/r)</code>
          <div className="grav-calc-fields">
            <label>M (kg)<input type="number" value={orbM} onChange={e => setOrbM(+e.target.value)} /></label>
            <label>r (m)<input type="number" value={orbR} onChange={e => setOrbR(+e.target.value)} /></label>
          </div>
          <div className="grav-calc-result">
            v = <strong>{(orbitalVel / 1000).toFixed(2)} km/s</strong>
            <span className="grav-calc-sub">({orbitalVel.toFixed(0)} m/s)</span>
          </div>
        </div>

        {/* Satellite Orbit Calculator */}
        <div className="grav-calc-card">
          <h4>{lang === 'de' ? 'Satellitenorbit-Rechner' : 'Satellite Orbit Calculator'}</h4>
          <div className="grav-calc-fields">
            <label>
              {lang === 'de' ? 'Himmelskoerper' : 'Central Body'}
              <select value={satBody} onChange={e => setSatBody(+e.target.value)} className="grav-select">
                {SOLAR_SYSTEM.map((b, i) => (
                  <option key={i} value={i}>{lang === 'de' ? b.name_de : b.name_en}</option>
                ))}
              </select>
            </label>
            <label>
              {lang === 'de' ? 'Hoehe (km)' : 'Altitude (km)'}
              <input type="number" value={satAlt} onChange={e => setSatAlt(+e.target.value)} min={0} />
            </label>
          </div>
          <div className="grav-calc-result-group">
            <div className="grav-calc-result">
              {lang === 'de' ? 'Orbitalgeschwindigkeit' : 'Orbital velocity'}: <strong>{(satV / 1000).toFixed(2)} km/s</strong>
            </div>
            <div className="grav-calc-result">
              {lang === 'de' ? 'Umlaufzeit' : 'Orbital period'}: <strong>{satTmin.toFixed(1)} min</strong>
              <span className="grav-calc-sub">({satThrs.toFixed(2)} h)</span>
            </div>
            <div className="grav-calc-result">
              {lang === 'de' ? 'Bahnradius' : 'Orbital radius'}: <strong>{(satR / 1000).toFixed(0)} km</strong>
            </div>
          </div>
        </div>

        {/* Geosynchronous Orbit */}
        <div className="grav-calc-card grav-geo-card">
          <h4>{lang === 'de' ? 'Geostationaerer Orbit' : 'Geosynchronous Orbit'}</h4>
          <p className="grav-kepler-text">
            {lang === 'de'
              ? 'Ein Satellit mit einer Umlaufzeit von genau 24 Stunden bleibt ueber demselben Punkt der Erde stehen.'
              : 'A satellite with an orbital period of exactly 24 hours remains stationary above the same point on Earth.'}
          </p>
          <div className="grav-geo-result">
            <div>
              <span className="grav-detail-label">{lang === 'de' ? 'Hoehe' : 'Altitude'}</span>
              <strong>{geoAlt.toFixed(0)} km</strong>
              <span className="grav-calc-sub">({'\u2248'} 35,786 km)</span>
            </div>
            <div>
              <span className="grav-detail-label">{lang === 'de' ? 'Bahnradius' : 'Orbital radius'}</span>
              <strong>{(geoR / 1000).toFixed(0)} km</strong>
            </div>
            <div>
              <span className="grav-detail-label">{lang === 'de' ? 'Geschwindigkeit' : 'Velocity'}</span>
              <strong>{(2 * Math.PI * geoR / 86400 / 1000).toFixed(2)} km/s</strong>
            </div>
          </div>
          <div className="grav-svg-wrap">
            <svg viewBox="0 0 260 260" className="grav-geo-svg">
              <circle cx="130" cy="130" r="100" fill="none" stroke="#2a2a4a" strokeWidth="1" strokeDasharray="4,4" />
              <circle cx="130" cy="130" r="18" fill="#4488cc" opacity="0.6" />
              <text x="130" y="134" fill="#fff" fontSize="7" textAnchor="middle">{lang === 'de' ? 'Erde' : 'Earth'}</text>
              <circle cx="130" cy="30" r="4" fill="#ff6644" />
              <text x="145" y="33" fill="#ff6644" fontSize="7">{lang === 'de' ? 'Satellit' : 'Satellite'}</text>
              <line x1="130" y1="30" x2="130" y2="112" stroke="#ff664444" strokeWidth="0.8" strokeDasharray="3,3" />
              {/* Altitude label */}
              <line x1="135" y1="30" x2="135" y2="112" stroke="#888" strokeWidth="0.5" />
              <text x="142" y="72" fill="#888" fontSize="6">35,786 km</text>
              {/* Radius of Earth label */}
              <text x="142" y="125" fill="#4488cc" fontSize="6">6,371 km</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════════════════════════════════ */

const TABS_EN = ['Gravitational Fields Learn', 'Gravitational Force & Fields', 'Planet Data', 'Orbital Mechanics'];
const TABS_DE = ['Gravitationsfelder lernen', 'Gravitationskraft & Felder', 'Planetendaten', 'Orbitalmechanik'];

export default function GravitationPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState(0);
  const tabs = lang === 'de' ? TABS_DE : TABS_EN;

  return (
    <div className="grav-page">
      <h1 className="grav-title">{lang === 'de' ? 'Gravitation & Astronomie' : 'Gravitation & Astronomy'}</h1>
      <p className="grav-subtitle">
        {lang === 'de'
          ? 'Gravitationskraft, Sonnensystem-Daten und Orbitalmechanik'
          : 'Gravitational force, solar system data, and orbital mechanics'}
      </p>
      <div className="grav-tabs">
        {tabs.map((t, i) => (
          <button key={i} className={`grav-tab${tab === i ? ' active' : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      <div className="grav-content">
        {tab === 0 && <GravFieldsLearn />}
        {tab === 1 && <GravityForceTab />}
        {tab === 2 && <PlanetDataTab />}
        {tab === 3 && <OrbitalMechanicsTab />}
      </div>
    </div>
  );
}
