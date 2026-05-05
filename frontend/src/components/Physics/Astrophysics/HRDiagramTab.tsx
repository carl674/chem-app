import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

interface Star { name: string; temp: number; lum: number; spec: string; }

const STARS: Star[] = [
  { name: 'Sun', temp: 5778, lum: 1, spec: 'G' },
  { name: 'Sirius A', temp: 9940, lum: 25.4, spec: 'A' },
  { name: 'Betelgeuse', temp: 3500, lum: 126000, spec: 'M' },
  { name: 'Rigel', temp: 12100, lum: 120000, spec: 'B' },
  { name: 'Proxima Centauri', temp: 3042, lum: 0.0017, spec: 'M' },
  { name: 'Aldebaran', temp: 3910, lum: 518, spec: 'K' },
  { name: 'Vega', temp: 9602, lum: 40.12, spec: 'A' },
  { name: 'Polaris', temp: 6015, lum: 1260, spec: 'F' },
  { name: 'Antares', temp: 3660, lum: 75000, spec: 'M' },
  { name: 'Deneb', temp: 8525, lum: 196000, spec: 'A' },
  { name: 'Procyon A', temp: 6530, lum: 6.93, spec: 'F' },
  { name: 'Altair', temp: 7670, lum: 10.6, spec: 'A' },
  { name: 'Spica', temp: 25300, lum: 12100, spec: 'B' },
  { name: 'Regulus', temp: 12460, lum: 288, spec: 'B' },
  { name: 'Arcturus', temp: 4286, lum: 170, spec: 'K' },
  { name: 'Capella A', temp: 4970, lum: 78.7, spec: 'G' },
  { name: 'Canopus', temp: 7400, lum: 10700, spec: 'F' },
  { name: 'Achernar', temp: 14500, lum: 3150, spec: 'B' },
  { name: 'Fomalhaut', temp: 8590, lum: 16.6, spec: 'A' },
  { name: 'Bellatrix', temp: 22000, lum: 9211, spec: 'B' },
  { name: 'Sirius B', temp: 25200, lum: 0.056, spec: 'B' },
  { name: 'Procyon B', temp: 7740, lum: 0.00055, spec: 'F' },
  { name: 'Barnard\'s Star', temp: 3134, lum: 0.0035, spec: 'M' },
  { name: 'Wolf 359', temp: 2800, lum: 0.0014, spec: 'M' },
  { name: 'Pollux', temp: 4666, lum: 32.7, spec: 'K' },
  { name: 'Mimosa', temp: 27000, lum: 34000, spec: 'B' },
  { name: 'Acrux', temp: 28000, lum: 25000, spec: 'B' },
  { name: 'Gamma Crucis', temp: 3626, lum: 1500, spec: 'M' },
  { name: 'Epsilon Canis Majoris', temp: 22200, lum: 20200, spec: 'B' },
  { name: 'Castor A', temp: 10286, lum: 49, spec: 'A' },
  { name: 'Mira', temp: 3000, lum: 8400, spec: 'M' },
  { name: 'Tau Ceti', temp: 5344, lum: 0.52, spec: 'G' },
  { name: 'Epsilon Eridani', temp: 5084, lum: 0.34, spec: 'K' },
  { name: 'Eta Carinae', temp: 36000, lum: 5000000, spec: 'O' },
  { name: 'Zeta Puppis', temp: 40000, lum: 800000, spec: 'O' },
  { name: 'Naos', temp: 42000, lum: 550000, spec: 'O' },
  { name: 'Delta Orionis', temp: 29500, lum: 190000, spec: 'O' },
  { name: 'Alnitak', temp: 29500, lum: 250000, spec: 'O' },
  { name: '40 Eridani B', temp: 16500, lum: 0.013, spec: 'A' },
  { name: 'Van Maanen\'s Star', temp: 6130, lum: 0.00017, spec: 'F' },
];

const SPEC_COLOR: Record<string, string> = {
  O: '#6688ff', B: '#88aaff', A: '#ffffff', F: '#ffee99',
  G: '#ffdd44', K: '#ff9933', M: '#ff4422',
};

const W = 600, H = 420, PAD = { t: 30, r: 30, b: 50, l: 60 };
const tempMin = Math.log10(2500), tempMax = Math.log10(50000);
const lumMin = -4, lumMax = 7;

function mapX(temp: number) {
  const logT = Math.log10(temp);
  return PAD.l + (1 - (logT - tempMin) / (tempMax - tempMin)) * (W - PAD.l - PAD.r);
}
function mapY(lum: number) {
  const logL = Math.log10(lum);
  return PAD.t + (1 - (logL - lumMin) / (lumMax - lumMin)) * (H - PAD.t - PAD.b);
}

const REGIONS = [
  { label: 'Main Sequence', x: 310, y: 300, w: 200, h: 280, angle: -40 },
  { label: 'Red Giants', x: 440, y: 120, w: 100, h: 70, angle: 0 },
  { label: 'Supergiants', x: 280, y: 55, w: 240, h: 40, angle: 0 },
  { label: 'White Dwarfs', x: 180, y: 370, w: 120, h: 40, angle: 0 },
];

export default function HRDiagramTab() {
  const { lang } = useLang();
  const [hovered, setHovered] = useState<Star | null>(null);
  const [mPos, setMPos] = useState({ x: 0, y: 0 });

  return (
    <div>
      <div className="astrophysics-card">
        <h3>{lang === 'de' ? 'Hertzsprung-Russell-Diagramm' : 'Hertzsprung-Russell Diagram'}</h3>
        <p>{lang === 'de'
          ? 'Das HR-Diagramm zeigt Sterne nach Temperatur (x) und Leuchtkraft (y). Die meisten Sterne liegen auf der Hauptreihe.'
          : 'The HR diagram plots stars by temperature (x) and luminosity (y). Most stars lie on the main sequence.'}</p>
      </div>
      <div className="astrophysics-svg-container" style={{ position: 'relative' }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="astrophysics-svg"
          onMouseLeave={() => setHovered(null)}>
          {/* Region shading */}
          {REGIONS.map((r, i) => (
            <g key={i}>
              <rect x={r.x - r.w / 2} y={r.y - r.h / 2} width={r.w} height={r.h}
                rx={8} fill="#ffcc00" opacity={0.04}
                transform={r.angle ? `rotate(${r.angle},${r.x},${r.y})` : undefined} />
              <text x={r.x} y={r.y + (i === 2 ? -2 : 4)} fill="#666" fontSize="9"
                textAnchor="middle" fontStyle="italic">{r.label}</text>
            </g>
          ))}
          {/* Axes */}
          <line x1={PAD.l} y1={H - PAD.b} x2={W - PAD.r} y2={H - PAD.b} stroke="#333" strokeWidth={1} />
          <line x1={PAD.l} y1={PAD.t} x2={PAD.l} y2={H - PAD.b} stroke="#333" strokeWidth={1} />
          {/* X-axis labels (temperature, reversed) */}
          {[40000, 20000, 10000, 5000, 3000].map(t => (
            <text key={t} x={mapX(t)} y={H - PAD.b + 18} fill="#888" fontSize="9" textAnchor="middle">
              {t >= 1000 ? `${t / 1000}k` : t}
            </text>
          ))}
          <text x={W / 2} y={H - 5} fill="#aaa" fontSize="10" textAnchor="middle">
            {lang === 'de' ? 'Temperatur (K) \u2190 heiss' : 'Temperature (K) \u2190 hot'}
          </text>
          {/* Y-axis labels (luminosity) */}
          {[-3, -1, 0, 1, 2, 3, 4, 5, 6].map(e => (
            <text key={e} x={PAD.l - 8} y={mapY(Math.pow(10, e)) + 3} fill="#888" fontSize="9" textAnchor="end">
              {e === 0 ? '1' : `10${e > 0 ? '\u2070'.repeat(0) : ''}`}
              {e !== 0 && <tspan fontSize="7" baselineShift="super">{e}</tspan>}
            </text>
          ))}
          <text x={14} y={H / 2} fill="#aaa" fontSize="10" textAnchor="middle"
            transform={`rotate(-90,14,${H / 2})`}>
            {lang === 'de' ? 'Leuchtkraft (L\u2609)' : 'Luminosity (L\u2609)'}
          </text>
          {/* Stars */}
          {STARS.map((s, i) => {
            const sx = mapX(s.temp), sy = mapY(s.lum);
            if (sx < PAD.l || sx > W - PAD.r || sy < PAD.t || sy > H - PAD.b) return null;
            return (
              <circle key={i} cx={sx} cy={sy} r={hovered === s ? 6 : 4}
                fill={SPEC_COLOR[s.spec] || '#ccc'} opacity={0.9} stroke={hovered === s ? '#fff' : 'none'}
                strokeWidth={1.5} style={{ cursor: 'pointer', transition: 'r 0.1s' }}
                onMouseEnter={(e) => { setHovered(s); setMPos({ x: e.clientX, y: e.clientY }); }}
                onMouseMove={(e) => setMPos({ x: e.clientX, y: e.clientY })}
              />
            );
          })}
          {/* Spectral class legend */}
          {Object.entries(SPEC_COLOR).map(([cls, col], i) => (
            <g key={cls}>
              <circle cx={PAD.l + 20 + i * 40} cy={PAD.t - 12} r={5} fill={col} />
              <text x={PAD.l + 28 + i * 40} y={PAD.t - 9} fill="#aaa" fontSize="9">{cls}</text>
            </g>
          ))}
        </svg>
        {hovered && (
          <div className="astrophysics-tooltip" style={{
            left: mPos.x > window.innerWidth / 2 ? undefined : 20,
            right: mPos.x > window.innerWidth / 2 ? 20 : undefined,
            top: 10,
          }}>
            <strong style={{ color: SPEC_COLOR[hovered.spec] }}>{hovered.name}</strong><br />
            {lang === 'de' ? 'Temperatur' : 'Temperature'}: {hovered.temp.toLocaleString()} K<br />
            {lang === 'de' ? 'Leuchtkraft' : 'Luminosity'}: {hovered.lum.toLocaleString()} L{'\u2609'}<br />
            {lang === 'de' ? 'Spektralklasse' : 'Spectral class'}: {hovered.spec}
          </div>
        )}
      </div>
    </div>
  );
}
