import { useState, useMemo, useCallback } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const G = 6.674e-11;
const M_EARTH = 5.972e24;
const R_EARTH = 6.371e6;

/* ═══════════════════════════════════════════════════════════════════════
   Helpers
   ═══════════════════════════════════════════════════════════════════════ */

function superscript(n: number): string {
  const sup: Record<string, string> = { '0': '\u2070', '1': '\u00B9', '2': '\u00B2', '3': '\u00B3', '4': '\u2074', '5': '\u2075', '6': '\u2076', '7': '\u2077', '8': '\u2078', '9': '\u2079', '-': '\u207B' };
  return String(n).split('').map(c => sup[c] || c).join('');
}

function formatSci(n: number, digits = 3): string {
  if (n === 0) return '0';
  const e = n.toExponential(digits - 1);
  const [mantissa, exp] = e.split('e');
  return `${mantissa} \u00D7 10${superscript(parseInt(exp))}`;
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 1 — What is a Field?
   ═══════════════════════════════════════════════════════════════════════ */

function WhatIsAField() {
  const { lang } = useLang();
  const de = lang === 'de';

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '1. Was ist ein Feld?' : '1. What is a Field?'}
      </h2>
      <div className="gfl-card">
        <p className="gfl-text">
          {de
            ? 'Ein Feld ist eine physikalische Groesse, die an jedem Punkt im Raum einen bestimmten Wert hat. Stell dir eine Temperaturkarte eines Raums vor: An jedem Punkt kannst du eine Temperatur ablesen. Oder denke an eine Windkarte, bei der jeder Punkt eine Windrichtung und -staerke hat.'
            : 'A field is a physical quantity that has a definite value at every point in space. Imagine a temperature map of a room: at every point you can read off a temperature. Or think of a wind map, where every point has a wind direction and strength.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Das Gravitationsfeld weist jedem Punkt im Raum eine Kraft pro Masse zu. Es beschreibt, welche Kraft ein Testkoerper an diesem Ort erfahren wuerde.'
            : 'The gravitational field assigns a force-per-mass to every point in space. It describes what force a test object would experience at that location.'}
        </p>

        <p className="gfl-text">
          {de
            ? 'Historisch gab es eine grosse Debatte darueber, wie Gravitation ueberhaupt wirkt. Newton selbst war unwohl mit der Idee einer "Fernwirkung" (action at a distance) -- dass die Sonne die Erde ueber 150 Millionen Kilometer Vakuum hinweg anzieht, ohne dass irgendetwas dazwischen vermittelt. Er schrieb: "Dass ein Koerper auf einen anderen auf Distanz wirken kann, ohne ein Medium... ist fuer mich eine so grosse Absurditaet, dass ich glaube, kein Mensch mit philosophischem Denkvermogen koennte dem verfallen."'
            : 'Historically, there was a great debate about how gravity actually works. Newton himself was uncomfortable with the idea of "action at a distance" -- that the Sun attracts the Earth across 150 million kilometres of vacuum without anything mediating in between. He wrote: "That one body may act upon another at a distance through a vacuum without the mediation of anything else... is to me so great an absurdity that I believe no man who has in philosophical matters a competent faculty of thinking can ever fall into it."'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Im 19. Jahrhundert fuehrte Michael Faraday das Feldkonzept ein -- urspruenglich fuer elektromagnetische Kraefte. Die Idee: Eine Masse veraendert den Raum um sich herum und erzeugt ein "Feld". Ein zweiter Koerper spuert dann nicht die ferne Masse direkt, sondern das lokale Feld an seinem eigenen Ort. Das Feld ist der Vermittler. Dieses Konzept wurde spaeter von Einstein in der Allgemeinen Relativitaetstheorie vertieft, wo Gravitation als Kruemmung der Raumzeit beschrieben wird.'
            : 'In the 19th century, Michael Faraday introduced the field concept -- originally for electromagnetic forces. The idea: a mass modifies the space around it, creating a "field". A second body then does not feel the distant mass directly but rather the local field at its own location. The field is the mediator. This concept was later deepened by Einstein in General Relativity, where gravity is described as curvature of spacetime.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Fuer die A-Level/Abitur-Physik genuegt das Newtonsche Feldkonzept: Wir ordnen jedem Punkt eine Feldstaerke g zu (ein Vektor) und ein Potenzial V (ein Skalar). Beide beschreiben dasselbe Feld, aber aus unterschiedlichen Perspektiven -- aehnlich wie Hoehe und Hangneigung dieselbe Berglandschaft beschreiben.'
            : 'For A-Level physics, the Newtonian field concept suffices: we assign each point a field strength g (a vector) and a potential V (a scalar). Both describe the same field but from different perspectives -- similar to how altitude and slope describe the same mountain landscape.'}
        </p>

        {/* SVG: Color gradient field visualization */}
        <div className="gfl-svg-wrap">
          <svg viewBox="0 0 360 200" className="gfl-svg">
            <defs>
              <radialGradient id="gfl-field-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffcc00" stopOpacity="0.7" />
                <stop offset="35%" stopColor="#ff6644" stopOpacity="0.4" />
                <stop offset="70%" stopColor="#4466dd" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#0a0a1a" stopOpacity="0.05" />
              </radialGradient>
            </defs>
            <rect x="0" y="0" width="360" height="200" fill="url(#gfl-field-grad)" rx="10" />
            <circle cx="180" cy="100" r="14" fill="#ffcc00" opacity="0.9" />
            <text x="180" y="105" fill="#000" fontSize="10" textAnchor="middle" fontWeight="bold">M</text>
            <text x="180" y="140" fill="#ffcc00" fontSize="8" textAnchor="middle">
              {de ? 'starkes Feld' : 'strong field'}
            </text>
            <text x="310" y="30" fill="#4466dd" fontSize="8" textAnchor="middle">
              {de ? 'schwaches Feld' : 'weak field'}
            </text>
            <text x="180" y="190" fill="#888" fontSize="8" textAnchor="middle">
              {de ? 'Farbe = Feldstaerke an jedem Punkt' : 'Color = field strength at each point'}
            </text>
          </svg>
        </div>

        <div className="gfl-key-point">
          <strong>{de ? 'Merke: ' : 'Key Point: '}</strong>
          {de
            ? 'Ein Skalarfeld hat an jedem Punkt eine Zahl (z.B. Temperatur). Ein Vektorfeld hat an jedem Punkt eine Groesse UND eine Richtung (z.B. Gravitationsfeld).'
            : 'A scalar field has a number at each point (e.g., temperature). A vector field has a magnitude AND a direction at each point (e.g., gravitational field).'}
        </div>

        <div className="gfl-takeaway">
          <strong>{de ? 'Zusammenfassung:' : 'Key Takeaways:'}</strong>
          <ul>
            <li>{de ? 'Ein Feld vermittelt Kraefte -- es ist die Alternative zur "Fernwirkung".' : 'A field mediates forces -- it is the alternative to "action at a distance".'}</li>
            <li>{de ? 'Das Gravitationsfeld hat zwei Beschreibungen: Feldstaerke g (Vektor) und Potenzial V (Skalar).' : 'The gravitational field has two descriptions: field strength g (vector) and potential V (scalar).'}</li>
            <li>{de ? 'Faraday fuehrte das Feldkonzept ein; Einstein vertiefte es mit der Raumzeitkruemmung.' : 'Faraday introduced the field concept; Einstein deepened it with spacetime curvature.'}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 2 — Field Strength g = GM/r²
   ═══════════════════════════════════════════════════════════════════════ */

function FieldStrengthSection() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [massExp, setMassExp] = useState(24);
  const [rKm, setRKm] = useState(6371);

  const mass = Math.pow(10, massExp);
  const rMeters = rKm * 1000;
  const gVal = rMeters > 0 ? G * mass / (rMeters * rMeters) : 0;

  // Graph data: g vs r
  const rMin = Math.max(rKm * 0.3, 100);
  const rMax = rKm * 5;
  const gMax = G * mass / ((rMin * 1000) * (rMin * 1000));

  const graphPoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const rr = rMin + (i / 80) * (rMax - rMin);
      const gg = G * mass / ((rr * 1000) * (rr * 1000));
      const x = 50 + (i / 80) * 270;
      const y = 20 + (1 - gg / gMax) * 140;
      pts.push(`${x},${y}`);
    }
    return pts.join(' ');
  }, [mass, rKm, rMin, rMax, gMax]);

  // Compute marker position based on current slider values
  const markerPos = useMemo(() => {
    const fraction = (rKm - rMin) / (rMax - rMin);
    const clampedFraction = Math.max(0, Math.min(1, fraction));
    const mx = 50 + clampedFraction * 270;
    const gAtR = G * mass / ((rKm * 1000) * (rKm * 1000));
    const my = 20 + (1 - gAtR / gMax) * 140;
    return { x: mx, y: my };
  }, [mass, rKm, rMin, rMax, gMax]);

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '2. Feldstaerke g = GM/r\u00B2' : '2. Field Strength g = GM/r\u00B2'}
      </h2>
      <div className="gfl-card">
        <div className="gfl-derivation">
          <h4>{de ? 'Herleitung' : 'Derivation'}</h4>
          <p className="gfl-text">
            {de
              ? 'Newtons Gravitationsgesetz gibt uns die Kraft zwischen zwei Massen:'
              : "Newton's law of gravitation gives us the force between two masses:"}
          </p>
          <code className="grav-formula">F = G · M · m / r²</code>
          <p className="gfl-text">
            {de
              ? 'Die Feldstaerke g ist die Kraft pro Testmasse m:'
              : 'The field strength g is the force per test mass m:'}
          </p>
          <code className="grav-formula">g = F / m = G · M / r²</code>
          <p className="gfl-text">
            {de
              ? 'An der Erdoberflaeche (M = 5.972 × 10²⁴ kg, r = 6371 km):'
              : 'At Earth\'s surface (M = 5.972 × 10²⁴ kg, r = 6371 km):'}
          </p>
          <code className="grav-formula">g = 9.81 m/s²</code>
        </div>

        <p className="gfl-text">
          {de
            ? 'Warum faellt die Feldstaerke mit 1/r² ab? Die Antwort liegt in der Geometrie. Stell dir vor, die Masse M strahlt "Feldfluss" gleichmaessig in alle Richtungen aus. In einer Entfernung r verteilt sich dieser Fluss ueber die Oberflaeche einer Kugel mit Flaeche 4πr². Da die Gesamtmenge des Flusses konstant bleibt (sie haengt nur von M ab), aber die Flaeche mit r² waechst, nimmt die Flussdichte -- und damit die Feldstaerke -- mit 1/r² ab.'
            : 'Why does field strength fall off as 1/r²? The answer lies in geometry. Imagine that mass M radiates "field flux" uniformly in all directions. At distance r, this flux spreads over the surface of a sphere with area 4πr². Since the total amount of flux is constant (it depends only on M), but the area grows as r², the flux density -- and hence the field strength -- decreases as 1/r².'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Das ist voellig analog dazu, wie die Helligkeit einer Lampe mit der Entfernung abnimmt: Verdoppelt man den Abstand, verteilt sich das Licht auf die vierfache Flaeche, also ist die Intensitaet nur noch ein Viertel. Dieses "Inverse-Square Law" ist ein universelles Prinzip fuer alles, was sich gleichmaessig von einer Punktquelle ausbreitet.'
            : 'This is completely analogous to how the brightness of a lamp decreases with distance: if you double the distance, the light spreads over four times the area, so the intensity is only one quarter. This "inverse-square law" is a universal principle for anything spreading uniformly from a point source.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Wichtig: Die Formel g = GM/r² gilt streng genommen nur ausserhalb einer kugelsymmetrischen Masse. Innerhalb einer gleichmaessig dichten Kugel nimmt g linear mit r zu (Shell-Theorem von Newton). An der Oberflaeche ist g maximal.'
            : 'Important: The formula g = GM/r² strictly only applies outside a spherically symmetric mass. Inside a uniform-density sphere, g increases linearly with r (Newton\'s Shell Theorem). At the surface, g is at its maximum.'}
        </p>

        {/* Interactive slider */}
        <div className="gfl-interactive">
          <h4>{de ? 'Interaktiv: Feldstaerke berechnen' : 'Interactive: Calculate Field Strength'}</h4>
          <div className="gfl-slider-group">
            <label>
              M = 10<sup>{massExp}</sup> kg
              <input
                type="range" min="15" max="30" step="0.5" value={massExp}
                onChange={e => setMassExp(+e.target.value)}
                className="gfl-slider"
              />
              <span className="gfl-slider-range">10{superscript(15)} {de ? 'bis' : 'to'} 10{superscript(30)} kg</span>
            </label>
            <label>
              r = {rKm.toLocaleString()} km
              <input
                type="range" min="100" max="100000" step="100" value={rKm}
                onChange={e => setRKm(+e.target.value)}
                className="gfl-slider"
              />
              <span className="gfl-slider-range">100 {de ? 'bis' : 'to'} 100,000 km</span>
            </label>
          </div>
          <div className="grav-calc-result" style={{ marginTop: 8 }}>
            g = <strong>{gVal < 0.01 ? formatSci(gVal) : gVal.toFixed(4)} m/s²</strong>
          </div>
        </div>

        {/* Graph: g vs r */}
        <div className="gfl-svg-wrap">
          <svg viewBox="0 0 340 180" className="gfl-svg">
            <line x1="50" y1="160" x2="320" y2="160" stroke="#444" strokeWidth="1" />
            <line x1="50" y1="160" x2="50" y2="15" stroke="#444" strokeWidth="1" />
            <text x="185" y="178" fill="#888" fontSize="8" textAnchor="middle">r</text>
            <text x="18" y="90" fill="#888" fontSize="8" textAnchor="middle" transform="rotate(-90,18,90)">g (m/s²)</text>
            <polyline points={graphPoints} fill="none" stroke="#ffcc00" strokeWidth="2" />
            <text x="260" y="50" fill="#ffcc00" fontSize="9" opacity="0.7">1/r²</text>
            {/* Current point marker -- dynamically positioned */}
            <circle cx={markerPos.x} cy={markerPos.y} r="4" fill="#ff6644" opacity="0.8" />
            <text x={markerPos.x + 10} y={markerPos.y - 2} fill="#ff6644" fontSize="7">
              {de ? 'Aktueller Punkt' : 'Current point'}
            </text>
          </svg>
        </div>

        <div className="gfl-mistake">
          <strong>{de ? 'Haeufiger Fehler: ' : 'Common Mistake: '}</strong>
          {de
            ? 'r ist vom MITTELPUNKT der Masse, nicht von der Oberflaeche! Wenn ein Satellit in 400 km Hoehe ueber der Erde fliegt, ist r = R_Erde + 400 km = 6771 km, NICHT 400 km.'
            : 'r is measured from the CENTRE of the mass, not from the surface! If a satellite orbits at 400 km altitude above Earth, r = R_Earth + 400 km = 6771 km, NOT 400 km.'}
        </div>

        <div className="gfl-takeaway">
          <strong>{de ? 'Zusammenfassung:' : 'Key Takeaways:'}</strong>
          <ul>
            <li>{de ? 'g = GM/r² -- die Feldstaerke haengt nur von der Quellmasse M und dem Abstand r ab.' : 'g = GM/r² -- field strength depends only on source mass M and distance r.'}</li>
            <li>{de ? 'Das 1/r²-Gesetz folgt aus der Geometrie: Flaeche einer Kugel = 4πr².' : 'The 1/r² law follows from geometry: surface area of a sphere = 4πr².'}</li>
            <li>{de ? 'g ist ein Vektor und zeigt immer zur Masse hin.' : 'g is a vector and always points toward the mass.'}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 3 — Field Lines Visualization
   ═══════════════════════════════════════════════════════════════════════ */

function FieldLinesSection() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [showSecondMass, setShowSecondMass] = useState(false);

  const cx1 = 180, cy1 = 120;
  const cx2 = 300, cy2 = 120;
  const numLines = 12;

  const singleLines = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 0; i < numLines; i++) {
      const angle = (i / numLines) * 2 * Math.PI;
      const innerR = 22;
      const outerR = 90;
      lines.push({
        x1: cx1 + Math.cos(angle) * outerR,
        y1: cy1 + Math.sin(angle) * outerR,
        x2: cx1 + Math.cos(angle) * innerR,
        y2: cy1 + Math.sin(angle) * innerR,
      });
    }
    return lines;
  }, []);

  const twoMassLines = useMemo(() => {
    const lines1: { x1: number; y1: number; x2: number; y2: number }[] = [];
    const lines2: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 0; i < numLines; i++) {
      const angle = (i / numLines) * 2 * Math.PI;
      const innerR = 22;
      const outerR = 55;
      lines1.push({
        x1: cx1 + Math.cos(angle) * outerR,
        y1: cy1 + Math.sin(angle) * outerR,
        x2: cx1 + Math.cos(angle) * innerR,
        y2: cy1 + Math.sin(angle) * innerR,
      });
    }
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * 2 * Math.PI;
      const innerR = 16;
      const outerR = 40;
      lines2.push({
        x1: cx2 + Math.cos(angle) * outerR,
        y1: cy2 + Math.sin(angle) * outerR,
        x2: cx2 + Math.cos(angle) * innerR,
        y2: cy2 + Math.sin(angle) * innerR,
      });
    }
    return { lines1, lines2 };
  }, []);

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '3. Feldlinien-Visualisierung' : '3. Field Line Visualization'}
      </h2>
      <div className="gfl-card">
        <p className="gfl-text">
          {de
            ? 'Feldlinien machen das unsichtbare Gravitationsfeld sichtbar:'
            : 'Field lines make the invisible gravitational field visible:'}
        </p>
        <ul className="gfl-rules-list">
          <li>{de ? 'Die Richtung der Feldlinie zeigt die Feldrichtung (zur Masse hin)' : 'The direction of the field line shows the field direction (toward the mass)'}</li>
          <li>{de ? 'Die Dichte der Feldlinien zeigt die Feldstaerke: eng = stark, weit = schwach' : 'The density of field lines shows field strength: close together = strong, far apart = weak'}</li>
          <li>{de ? 'Feldlinien kreuzen sich nie' : 'Field lines never cross'}</li>
        </ul>

        <p className="gfl-text">
          {de
            ? 'Es gibt strenge Regeln fuer das Zeichnen von Feldlinien: (1) Die Tangente an jede Feldlinie gibt die Richtung des Feldes an diesem Punkt an. (2) Der Abstand zwischen benachbarten Linien ist umgekehrt proportional zur Feldstaerke -- wo die Linien dichter beisammen liegen, ist das Feld staerker. (3) Feldlinien duerfen sich NIEMALS kreuzen, denn an jedem Punkt hat das Feld genau eine Richtung. Wenn sich zwei Linien kreuzten, gaebe es dort zwei Richtungen -- ein Widerspruch.'
            : 'There are strict rules for drawing field lines: (1) The tangent to each field line gives the direction of the field at that point. (2) The spacing between adjacent lines is inversely proportional to the field strength -- where lines are closer together, the field is stronger. (3) Field lines must NEVER cross, because the field has exactly one direction at each point. If two lines crossed, there would be two directions there -- a contradiction.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Bei zwei Massen gibt es einen besonderen "neutralen Punkt" (oder Lagrange-Punkt L1) zwischen ihnen, wo sich die Gravitationsfelder genau aufheben und g = 0 ist. An diesem Punkt wuerde eine Testmasse in keiner Richtung angezogen. Feldlinien enden oder beginnen nie an einem neutralen Punkt -- sie biegen nur um ihn herum. Fuer Erde und Mond liegt dieser Punkt etwa 346.000 km von der Erde entfernt.'
            : 'With two masses, there is a special "neutral point" (or Lagrange point L1) between them where the gravitational fields exactly cancel and g = 0. At this point, a test mass would not be attracted in either direction. Field lines never start or end at a neutral point -- they merely bend around it. For Earth and Moon, this point is about 346,000 km from Earth.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Bei einer Punktmasse verlaufen die Feldlinien radial nach innen und sind gleichmaessig verteilt (Kugelsymmetrie). Die Anzahl der gezeichneten Linien ist proportional zur Masse: Hat Masse A doppelt so viel Masse wie Masse B, zeichnet man fuer A doppelt so viele Feldlinien.'
            : 'For a point mass, field lines run radially inward and are evenly distributed (spherical symmetry). The number of drawn lines is proportional to mass: if mass A has twice the mass of mass B, you draw twice as many field lines for A.'}
        </p>

        <div className="gfl-toggle-row">
          <button
            className={`gfl-toggle-btn${!showSecondMass ? ' active' : ''}`}
            onClick={() => setShowSecondMass(false)}
          >
            {de ? 'Eine Masse' : 'Single Mass'}
          </button>
          <button
            className={`gfl-toggle-btn${showSecondMass ? ' active' : ''}`}
            onClick={() => setShowSecondMass(true)}
          >
            {de ? 'Zwei Massen (Superposition)' : 'Two Masses (Superposition)'}
          </button>
        </div>

        <div className="gfl-svg-wrap">
          <svg viewBox="0 0 400 240" className="gfl-svg">
            <defs>
              <marker id="gfl-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6Z" fill="#ffcc00" opacity="0.7" />
              </marker>
            </defs>

            {!showSecondMass ? (
              <>
                <circle cx={cx1} cy={cy1} r="18" fill="#ffcc00" opacity="0.85" />
                <text x={cx1} y={cy1 + 4} fill="#000" fontSize="10" textAnchor="middle" fontWeight="bold">M</text>
                {singleLines.map((l, i) => (
                  <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
                    stroke="#ffcc00" strokeWidth="1.5" opacity="0.5" markerEnd="url(#gfl-arrow)" />
                ))}
                <text x={cx1} y={230} fill="#888" fontSize="8" textAnchor="middle">
                  {de ? 'Feldlinien zeigen radial nach innen' : 'Field lines point radially inward'}
                </text>
              </>
            ) : (
              <>
                <circle cx={cx1} cy={cy1} r="18" fill="#ffcc00" opacity="0.85" />
                <text x={cx1} y={cy1 + 4} fill="#000" fontSize="10" textAnchor="middle" fontWeight="bold">M</text>
                <circle cx={cx2} cy={cy2} r="12" fill="#ff8844" opacity="0.85" />
                <text x={cx2} y={cy2 + 4} fill="#000" fontSize="9" textAnchor="middle" fontWeight="bold">m</text>
                {twoMassLines.lines1.map((l, i) => (
                  <line key={`a${i}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
                    stroke="#ffcc00" strokeWidth="1.5" opacity="0.45" markerEnd="url(#gfl-arrow)" />
                ))}
                {twoMassLines.lines2.map((l, i) => (
                  <line key={`b${i}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
                    stroke="#ff8844" strokeWidth="1.2" opacity="0.45" markerEnd="url(#gfl-arrow)" />
                ))}
                {/* Neutral point */}
                <circle cx="247" cy="120" r="3" fill="none" stroke="#ff6644" strokeWidth="1" strokeDasharray="2,2" />
                <text x="247" y="108" fill="#ff6644" fontSize="6" textAnchor="middle">
                  {de ? 'Neutraler Punkt' : 'Neutral point'}
                </text>
                <text x="240" y="230" fill="#888" fontSize="8" textAnchor="middle">
                  {de ? 'Superposition: Felder ueberlagern sich' : 'Superposition: fields overlap'}
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="gfl-takeaway">
          <strong>{de ? 'Zusammenfassung:' : 'Key Takeaways:'}</strong>
          <ul>
            <li>{de ? 'Feldlinien zeigen die Richtung von g; ihre Dichte zeigt |g|.' : 'Field lines show the direction of g; their density shows |g|.'}</li>
            <li>{de ? 'Feldlinien kreuzen sich nie -- das Feld hat an jedem Punkt nur eine Richtung.' : 'Field lines never cross -- the field has only one direction at each point.'}</li>
            <li>{de ? 'Die Anzahl der Feldlinien ist proportional zur Masse.' : 'The number of field lines is proportional to the mass.'}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 4 — Gravitational Potential V = -GM/r
   ═══════════════════════════════════════════════════════════════════════ */

function PotentialSection() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [potMassExp, setPotMassExp] = useState(24);
  const potMass = Math.pow(10, potMassExp);

  // Graph: V vs r (dynamic based on mass)
  const graphPoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 1; i <= 80; i++) {
      const rNorm = i / 80;
      const rActual = 0.2 + rNorm * 4.8; // in units of R_earth
      const rMeters = rActual * R_EARTH;
      const V = -G * potMass / rMeters;
      const VMin = -G * potMass / (0.2 * R_EARTH);
      const VNorm = V / VMin; // 0 to 1 (1 = most negative)
      const x = 50 + rNorm * 270;
      const y = 100 - VNorm * 80;
      pts.push(`${x},${y}`);
    }
    return pts.join(' ');
  }, [potMass]);

  const vSurface = -G * potMass / R_EARTH;

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '4. Gravitationspotenzial' : '4. Gravitational Potential'}
      </h2>
      <div className="gfl-card">
        <code className="grav-formula">V = -GM / r</code>

        <div className="gfl-step-by-step">
          <h4>{de ? 'Schritt fuer Schritt' : 'Step by Step'}</h4>
          <div className="gfl-step">
            <span className="gfl-step-num">1</span>
            <p>
              {de
                ? 'Das Gravitationspotenzial V an einem Punkt ist die Arbeit pro Masse, die noetig ist, um eine Testmasse von unendlich weit weg zu diesem Punkt zu bringen.'
                : 'The gravitational potential V at a point is the work per unit mass needed to bring a test mass from infinity to that point.'}
            </p>
          </div>
          <div className="gfl-step">
            <span className="gfl-step-num">2</span>
            <p>
              {de
                ? 'Da die Gravitationskraft anziehend wirkt, gewinnen wir Energie wenn wir uns einer Masse naehern. Deshalb ist V NEGATIV.'
                : 'Since gravity is attractive, we gain energy as we approach a mass. That is why V is NEGATIVE.'}
            </p>
          </div>
          <div className="gfl-step">
            <span className="gfl-step-num">3</span>
            <p>
              {de
                ? 'Im Unendlichen (r → ∞) ist V = 0. Das ist unser Referenzpunkt.'
                : 'At infinity (r → ∞), V = 0. This is our reference point.'}
            </p>
          </div>
          <div className="gfl-step">
            <span className="gfl-step-num">4</span>
            <p>
              {de
                ? 'Je naeher wir der Masse kommen, desto negativer wird V. An der Oberflaeche ist V am negativsten.'
                : 'The closer we get to the mass, the more negative V becomes. At the surface, V is most negative.'}
            </p>
          </div>
        </div>

        <p className="gfl-text">
          {de
            ? 'Das negative Vorzeichen hat eine tiefe physikalische Bedeutung. Stell dir das Potenzial als "Energietal" oder "Potenzialtopf" vor: Die Masse sitzt am tiefsten Punkt eines Trichters. Je naeher du der Masse kommst, desto tiefer sinkst du in den Topf -- desto negativer wird V. Um den Topf zu verlassen (ins Unendliche zu gelangen, wo V = 0), musst du Energie AUFWENDEN. Das ist genau die Bindungsenergie.'
            : 'The negative sign has a deep physical meaning. Think of the potential as an "energy well" or "potential well": the mass sits at the deepest point of a funnel. The closer you get to the mass, the deeper you sink into the well -- the more negative V becomes. To leave the well (to reach infinity where V = 0), you must INVEST energy. That is precisely the binding energy.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Vergleich verschiedener Potenzialwerte: An der Erdoberflaeche ist V ≈ -6.25 × 10⁷ J/kg. Auf dem Mond ist V ≈ -2.83 × 10⁶ J/kg (weniger negativ = flacherer Topf = leichter zu entkommen). Auf Jupiter ist V ≈ -1.81 × 10⁸ J/kg (viel negativer = sehr tiefer Topf). Je negativer V, desto mehr Energie braucht man zum Entkommen.'
            : 'Comparing potential values: At Earth\'s surface, V ≈ -6.25 × 10⁷ J/kg. On the Moon, V ≈ -2.83 × 10⁶ J/kg (less negative = shallower well = easier to escape). On Jupiter, V ≈ -1.81 × 10⁸ J/kg (much more negative = very deep well). The more negative V is, the more energy you need to escape.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'In der Praxis ist die Potenzial-Differenz ΔV zwischen zwei Punkten wichtiger als der Absolutwert. Die Arbeit pro Masse, um ein Objekt von Punkt A nach Punkt B zu bringen, ist einfach W/m = V(B) - V(A). Wenn V(B) > V(A) (weniger negativ), muss man Arbeit aufwenden; wenn V(B) < V(A) (negativer), gewinnt man Energie.'
            : 'In practice, the potential difference ΔV between two points is more important than the absolute value. The work per unit mass to move an object from point A to point B is simply W/m = V(B) - V(A). If V(B) > V(A) (less negative), you must do work; if V(B) < V(A) (more negative), you gain energy.'}
        </p>

        <div className="gfl-key-point">
          <strong>{de ? 'Warum negativ?' : 'Why negative?'}</strong>{' '}
          {de
            ? 'V ist negativ, weil man Energie AUFWENDEN muss, um der Anziehung zu entkommen (V = 0 erst im Unendlichen). Ein Objekt in einem Gravitationsfeld hat weniger Energie als ein freies Objekt im Unendlichen.'
            : 'V is negative because you need to INVEST energy to escape the attraction (V = 0 only at infinity). An object in a gravitational field has less energy than a free object at infinity.'}
        </div>

        {/* Interactive V vs r graph */}
        <div className="gfl-interactive">
          <h4>{de ? 'Interaktiv: V vs r Kurve' : 'Interactive: V vs r Curve'}</h4>
          <div className="gfl-slider-group">
            <label>
              M = 10<sup>{potMassExp}</sup> kg
              <input
                type="range" min="20" max="30" step="0.5" value={potMassExp}
                onChange={e => setPotMassExp(+e.target.value)}
                className="gfl-slider"
              />
              <span className="gfl-slider-range">10{superscript(20)} {de ? 'bis' : 'to'} 10{superscript(30)} kg</span>
            </label>
          </div>
          <div className="grav-calc-result" style={{ marginTop: 8 }}>
            V({de ? 'Oberflaeche' : 'surface'}) = <strong>{formatSci(vSurface)} J/kg</strong>
          </div>
        </div>

        {/* Graph: V vs r */}
        <div className="gfl-svg-wrap">
          <svg viewBox="0 0 340 160" className="gfl-svg">
            <line x1="50" y1="100" x2="320" y2="100" stroke="#444" strokeWidth="1" />
            <line x1="50" y1="150" x2="50" y2="10" stroke="#444" strokeWidth="1" />
            <text x="185" y="155" fill="#888" fontSize="8" textAnchor="middle">r</text>
            <text x="18" y="55" fill="#888" fontSize="8" textAnchor="middle" transform="rotate(-90,18,55)">V</text>
            <text x="325" y="98" fill="#666" fontSize="7">V = 0</text>
            <polyline points={graphPoints} fill="none" stroke="#00d4ff" strokeWidth="2" />
            <text x="100" y="40" fill="#00d4ff" fontSize="9" opacity="0.7">V = -GM/r</text>
            <text x="260" y="90" fill="#666" fontSize="7">{de ? '(naehert sich 0)' : '(approaches 0)'}</text>
          </svg>
        </div>

        <div className="gfl-mistake">
          <strong>{de ? 'Haeufiger Fehler: ' : 'Common Mistake: '}</strong>
          {de
            ? 'V ist NEGATIV -- negativer = tiefer im Potenzialtopf = staerker gebunden. Ein Objekt mit V = -100 J/kg ist STAERKER gebunden als eines mit V = -50 J/kg!'
            : 'V is NEGATIVE -- more negative = deeper in the potential well = more strongly bound. An object with V = -100 J/kg is MORE strongly bound than one with V = -50 J/kg!'}
        </div>

        <div className="gfl-takeaway">
          <strong>{de ? 'Zusammenfassung:' : 'Key Takeaways:'}</strong>
          <ul>
            <li>{de ? 'V = -GM/r ist immer negativ; V = 0 liegt im Unendlichen.' : 'V = -GM/r is always negative; V = 0 is at infinity.'}</li>
            <li>{de ? 'Das Potenzial beschreibt einen "Energietrichter" -- je naeher der Masse, desto tiefer.' : 'The potential describes an "energy funnel" -- closer to the mass means deeper.'}</li>
            <li>{de ? 'Arbeit = m × ΔV -- nur die Potenzialdifferenz zaehlt.' : 'Work = m × ΔV -- only the potential difference matters.'}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 5 — Gravitational Potential Energy U = -GMm/r
   ═══════════════════════════════════════════════════════════════════════ */

function PotentialEnergySection() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [height, setHeight] = useState(100);
  const mass = 1000;

  const rSurface = R_EARTH;
  const rH = rSurface + height * 1000;

  const Umgh = mass * 9.81 * height * 1000;
  const Ureal = -G * M_EARTH * mass / rH;
  const Uref = -G * M_EARTH * mass / rSurface;
  const deltaU = Ureal - Uref;

  const percentError = deltaU !== 0 ? Math.abs((Umgh - deltaU) / deltaU * 100 - 100) : 0;

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '5. Potenzielle Energie' : '5. Gravitational Potential Energy'}
      </h2>
      <div className="gfl-card">
        <div className="gfl-formula-compare">
          <div className="gfl-formula-box">
            <span className="gfl-formula-label">{de ? 'Allgemein' : 'General'}</span>
            <code className="grav-formula">U = -GMm / r</code>
          </div>
          <div className="gfl-formula-box">
            <span className="gfl-formula-label">{de ? 'Naeherung (Oberflaeche)' : 'Approximation (surface)'}</span>
            <code className="grav-formula">U = mgh</code>
          </div>
        </div>

        <p className="gfl-text">
          {de
            ? 'U = mgh ist nur eine Naeherung, die in der Naehe der Erdoberflaeche gilt, wo g nahezu konstant ist. Fuer grosse Hoehen muss man U = -GMm/r verwenden.'
            : 'U = mgh is only an approximation valid near the Earth\'s surface where g is nearly constant. For large heights, you must use U = -GMm/r.'}
        </p>

        <p className="gfl-text">
          {de
            ? 'Wann ist welche Formel angebracht? Als Faustregel: Solange die Hoehe h klein gegenueber dem Erdradius R ist (h << R, etwa h < 100 km), ist mgh eine gute Naeherung mit weniger als ~1.5% Fehler. Fuer groessere Hoehen -- Satelliten in niedrigem Orbit (400 km), geostationaere Orbits (36.000 km), oder interplanetare Reisen -- MUSS man U = -GMm/r verwenden.'
            : 'When should you use which formula? As a rule of thumb: as long as the height h is small compared to the Earth\'s radius R (h << R, roughly h < 100 km), mgh is a good approximation with less than ~1.5% error. For larger heights -- low-orbit satellites (400 km), geostationary orbits (36,000 km), or interplanetary travel -- you MUST use U = -GMm/r.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Der Fehler entsteht, weil mgh annimmt, dass g konstant ist (9.81 m/s²). In Wirklichkeit nimmt g mit der Hoehe ab. Bei h = 1000 km ist g bereits auf 7.33 m/s² gesunken -- eine Abweichung von 25% gegenueber dem Oberflaechenwert. Die exakte Formel beruecksichtigt diese Abnahme automatisch.'
            : 'The error arises because mgh assumes g is constant (9.81 m/s²). In reality, g decreases with height. At h = 1000 km, g has already dropped to 7.33 m/s² -- a 25% deviation from the surface value. The exact formula automatically accounts for this decrease.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Beachte: U = mgh misst die Energie relativ zur Erdoberflaeche (U = 0 an der Oberflaeche). U = -GMm/r misst relativ zum Unendlichen (U = 0 im Unendlichen). Beides sind gueltige Referenzpunkte -- aber man darf sie NICHT mischen! In derselben Aufgabe muss man konsequent bei einem System bleiben.'
            : 'Note: U = mgh measures energy relative to Earth\'s surface (U = 0 at the surface). U = -GMm/r measures relative to infinity (U = 0 at infinity). Both are valid reference points -- but you must NOT mix them! Within the same problem, you must stick consistently to one system.'}
        </p>

        {/* Interactive comparison */}
        <div className="gfl-interactive">
          <h4>{de ? 'Vergleich: mgh vs. -GMm/r' : 'Comparison: mgh vs. -GMm/r'}</h4>
          <p className="gfl-text" style={{ fontSize: '0.78rem', color: '#888' }}>
            {de ? `Masse = ${mass} kg, Ausgangspunkt = Erdoberflaeche` : `Mass = ${mass} kg, starting from Earth's surface`}
          </p>
          <div className="gfl-slider-group">
            <label>
              h = {height.toLocaleString()} km {de ? 'ueber Erdoberflaeche' : 'above surface'}
              <input
                type="range" min="1" max="50000" step="10" value={height}
                onChange={e => setHeight(+e.target.value)}
                className="gfl-slider"
              />
            </label>
          </div>

          <div className="gfl-compare-results">
            <div className="gfl-compare-item">
              <span className="gfl-compare-label">{'\u0394'}U (mgh)</span>
              <strong>{formatSci(Umgh)} J</strong>
            </div>
            <div className="gfl-compare-item">
              <span className="gfl-compare-label">{'\u0394'}U (-GMm/r)</span>
              <strong>{formatSci(deltaU)} J</strong>
            </div>
            <div className={`gfl-compare-item${percentError > 10 ? ' gfl-error-high' : ''}`}>
              <span className="gfl-compare-label">{de ? 'Abweichung' : 'Deviation'}</span>
              <strong>{percentError.toFixed(1)}%</strong>
            </div>
          </div>

          <div className="gfl-key-point" style={{ marginTop: 12 }}>
            {percentError > 10
              ? (de ? `Bei h = ${height.toLocaleString()} km weicht mgh bereits um ${percentError.toFixed(1)}% ab. Hier gilt die Naeherung NICHT mehr!` : `At h = ${height.toLocaleString()} km, mgh already deviates by ${percentError.toFixed(1)}%. The approximation is NO longer valid here!`)
              : (de ? `Bei h = ${height.toLocaleString()} km ist die Abweichung nur ${percentError.toFixed(1)}%. Die Naeherung mgh ist hier noch brauchbar.` : `At h = ${height.toLocaleString()} km, the deviation is only ${percentError.toFixed(1)}%. The approximation mgh is still usable here.`)}
          </div>
        </div>

        <div className="gfl-takeaway">
          <strong>{de ? 'Zusammenfassung:' : 'Key Takeaways:'}</strong>
          <ul>
            <li>{de ? 'mgh gilt nur nahe der Oberflaeche (h << R). Fuer grosse Hoehen: U = -GMm/r.' : 'mgh only works near the surface (h << R). For large heights: U = -GMm/r.'}</li>
            <li>{de ? 'mgh und -GMm/r haben verschiedene Referenzpunkte -- nicht mischen!' : 'mgh and -GMm/r have different reference points -- do not mix!'}</li>
            <li>{de ? 'Der Fehler von mgh waechst mit h/R.' : 'The error of mgh grows with h/R.'}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 6 — Equipotential Surfaces (with click interactivity)
   ═══════════════════════════════════════════════════════════════════════ */

function EquipotentialSection() {
  const { lang } = useLang();
  const de = lang === 'de';

  const radii = [30, 50, 75, 105];
  const potentials = radii.map(r => (-1 / (r / 30)).toFixed(2));

  const [clickPt, setClickPt] = useState<{ x: number; y: number } | null>(null);

  const clickInfo = useMemo(() => {
    if (!clickPt) return null;
    const dx = clickPt.x - 180;
    const dy = clickPt.y - 120;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 12) return null; // inside the mass
    // Normalized potential: V = -1/(r/30) where r is pixel radius
    const V = -1 / (dist / 30);
    // Field direction: unit vector pointing from click toward mass center
    const angle = Math.atan2(-dy, -dx);
    return { dist, V: V.toFixed(3), angle, arrowX: clickPt.x + Math.cos(angle) * 20, arrowY: clickPt.y + Math.sin(angle) * 20 };
  }, [clickPt]);

  const handleSvgClick = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * 360;
    const svgY = ((e.clientY - rect.top) / rect.height) * 240;
    setClickPt({ x: svgX, y: svgY });
  }, []);

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '6. Aequipotenzialflaechen' : '6. Equipotential Surfaces'}
      </h2>
      <div className="gfl-card">
        <p className="gfl-text">
          {de
            ? 'Aequipotenzialflaechen verbinden alle Punkte mit gleichem Potenzial V. Um eine Punktmasse herum sind das konzentrische Kugelschalen (im 2D: Kreise).'
            : 'Equipotential surfaces connect all points with the same potential V. Around a point mass, these are concentric spherical shells (in 2D: circles).'}
        </p>

        <p className="gfl-text">
          {de
            ? 'Der Zusammenhang zwischen Feldstaerke und Potenzial ist fundamental: g = -dV/dr. Die Feldstaerke ist der negative Gradient des Potenzials. Anschaulich: g gibt die "Steilheit" des Potenzialtrichters an. Wo V sich schnell mit r aendert (steiler Hang), ist g gross; wo V sich langsam aendert (flacher Bereich), ist g klein. Das Minuszeichen bedeutet, dass g in Richtung abnehmenden Potenzials zeigt -- bergab im Potenzialtrichter.'
            : 'The relationship between field strength and potential is fundamental: g = -dV/dr. The field strength is the negative gradient of the potential. Intuitively: g indicates the "steepness" of the potential funnel. Where V changes quickly with r (steep slope), g is large; where V changes slowly (flat region), g is small. The minus sign means g points in the direction of decreasing potential -- downhill in the potential funnel.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Man kann dies auch umgekehrt nutzen: V = -∫g·dr. Wenn man g als Funktion von r kennt, kann man V durch Integration bestimmen. Die Aequipotenzialflaechen stehen immer senkrecht auf den Feldlinien, da entlang einer Aequipotenzialflaeche keine Arbeit verrichtet wird (ΔV = 0) und g nur senkrecht dazu eine Komponente hat.'
            : 'You can also use this in reverse: V = -∫g·dr. If you know g as a function of r, you can determine V by integration. Equipotential surfaces are always perpendicular to field lines, because along an equipotential no work is done (ΔV = 0) and g only has a component perpendicular to it.'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Aus der Formel g = -dV/dr kann man auch den Abstand der Aequipotenzialflaechen ablesen: In Regionen mit starkem Feld (nahe der Masse) liegen sie eng beieinander; in Regionen mit schwachem Feld (weit entfernt) sind sie weit auseinander. Das ist voellig analog zu den Hoehenlinien auf einer topografischen Karte -- eng beieinander = steiler Hang.'
            : 'From the formula g = -dV/dr, you can also read off the spacing of equipotential surfaces: in regions with strong field (close to the mass), they are close together; in regions with weak field (far away), they are far apart. This is completely analogous to contour lines on a topographic map -- close together = steep slope.'}
        </p>

        <p className="gfl-text" style={{ color: '#00d4ff', fontSize: '0.82rem' }}>
          {de ? '>> Klicke auf einen Punkt im Diagramm, um V und die Feldrichtung dort zu sehen!' : '>> Click any point in the diagram to see V and the field direction there!'}
        </p>

        <div className="gfl-svg-wrap">
          <svg viewBox="0 0 360 240" className="gfl-svg" onClick={handleSvgClick} style={{ cursor: 'crosshair' }}>
            <defs>
              <marker id="gfl-eq-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6Z" fill="#ffcc00" opacity="0.5" />
              </marker>
              <marker id="gfl-click-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8Z" fill="#ff6644" />
              </marker>
            </defs>
            {/* Equipotential circles */}
            {radii.map((r, i) => (
              <g key={i}>
                <circle cx="180" cy="120" r={r} fill="none" stroke="#00d4ff" strokeWidth="1.2"
                  strokeDasharray={i > 0 ? '4,3' : 'none'} opacity={0.8 - i * 0.15} />
                <text x={180 + r + 3} y="118" fill="#00d4ff" fontSize="7" opacity="0.8">
                  V = {potentials[i]}
                </text>
              </g>
            ))}
            {/* Central mass */}
            <circle cx="180" cy="120" r="12" fill="#ffcc00" opacity="0.85" />
            <text x="180" y="124" fill="#000" fontSize="9" textAnchor="middle" fontWeight="bold">M</text>

            {/* Field lines (radial) */}
            {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI, (5 * Math.PI) / 4, (3 * Math.PI) / 2, (7 * Math.PI) / 4].map((angle, i) => (
              <line key={i}
                x1={180 + Math.cos(angle) * 110}
                y1={120 + Math.sin(angle) * 110}
                x2={180 + Math.cos(angle) * 16}
                y2={120 + Math.sin(angle) * 16}
                stroke="#ffcc00" strokeWidth="1" opacity="0.3"
                markerEnd="url(#gfl-eq-arrow)"
              />
            ))}

            {/* Click point and field vector */}
            {clickPt && clickInfo && (
              <>
                <circle cx={clickPt.x} cy={clickPt.y} r="3" fill="#ff6644" />
                <line
                  x1={clickPt.x} y1={clickPt.y}
                  x2={clickInfo.arrowX} y2={clickInfo.arrowY}
                  stroke="#ff6644" strokeWidth="2" markerEnd="url(#gfl-click-arrow)"
                />
                <text x={clickPt.x + 5} y={clickPt.y - 8} fill="#ff6644" fontSize="7" fontWeight="bold">
                  V = {clickInfo.V}
                </text>
              </>
            )}

            <rect x="202" y="113" width="6" height="6" fill="none" stroke="#ff6644" strokeWidth="1" />
            <text x="180" y="232" fill="#888" fontSize="8" textAnchor="middle">
              {de ? 'Feldlinien stehen SENKRECHT auf Aequipotenzialflaechen' : 'Field lines are PERPENDICULAR to equipotential surfaces'}
            </text>
          </svg>
        </div>

        {clickPt && clickInfo && (
          <div className="gfl-key-point" style={{ marginTop: 12 }}>
            <strong>{de ? 'Angeklickter Punkt: ' : 'Clicked Point: '}</strong>
            {de
              ? `Abstand vom Zentrum: ${clickInfo.dist.toFixed(0)} px (normiert). Potenzial V = ${clickInfo.V} (normiert). Feldvektor zeigt zum Massezentrum.`
              : `Distance from centre: ${clickInfo.dist.toFixed(0)} px (normalised). Potential V = ${clickInfo.V} (normalised). Field vector points toward mass centre.`}
          </div>
        )}

        <div className="gfl-key-point">
          <strong>{de ? 'Wichtig: ' : 'Important: '}</strong>
          {de
            ? 'Wenn man eine Masse entlang einer Aequipotenzialflaeche bewegt, wird KEINE Arbeit verrichtet, da sich V nicht aendert. Arbeit wird nur verrichtet, wenn man zwischen verschiedenen Aequipotenzialflaechen wechselt.'
            : 'When moving a mass along an equipotential surface, NO work is done since V does not change. Work is only done when moving between different equipotential surfaces.'}
        </div>

        <div className="gfl-takeaway">
          <strong>{de ? 'Zusammenfassung:' : 'Key Takeaways:'}</strong>
          <ul>
            <li>{de ? 'g = -dV/dr: Die Feldstaerke ist der negative Gradient des Potenzials.' : 'g = -dV/dr: Field strength is the negative gradient of the potential.'}</li>
            <li>{de ? 'Aequipotenzialflaechen stehen senkrecht auf Feldlinien.' : 'Equipotential surfaces are perpendicular to field lines.'}</li>
            <li>{de ? 'Enge Aequipotenziallinien = starkes Feld (wie steile Hoehenlinien).' : 'Closely spaced equipotential lines = strong field (like steep contour lines).'}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 7 — Escape Velocity Derivation (with interactive calculator)
   ═══════════════════════════════════════════════════════════════════════ */

function EscapeVelocitySection() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [escMassExp, setEscMassExp] = useState(24);
  const [escRadiusKm, setEscRadiusKm] = useState(6371);

  const escMass = Math.pow(10, escMassExp);
  const escRadius = escRadiusKm * 1000;
  const vEscCustom = Math.sqrt(2 * G * escMass / escRadius);

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '7. Fluchtgeschwindigkeit -- Herleitung' : '7. Escape Velocity -- Derivation'}
      </h2>
      <div className="gfl-card">
        <p className="gfl-text">
          {de
            ? 'Die Fluchtgeschwindigkeit ist die Mindestgeschwindigkeit, die ein Objekt braucht, um dem Gravitationsfeld einer Masse zu entkommen (ohne weiteren Antrieb).'
            : 'The escape velocity is the minimum speed an object needs to escape the gravitational field of a mass (without further propulsion).'}
        </p>

        <div className="gfl-step-by-step">
          <h4>{de ? 'Herleitung Schritt fuer Schritt' : 'Step-by-Step Derivation'}</h4>

          <div className="gfl-step">
            <span className="gfl-step-num">1</span>
            <div>
              <p>{de ? 'Energieerhaltung: Gesamtenergie an der Oberflaeche = Gesamtenergie im Unendlichen' : 'Energy conservation: Total energy at surface = Total energy at infinity'}</p>
              <code className="grav-formula">E_surface = E_infinity</code>
            </div>
          </div>

          <div className="gfl-step">
            <span className="gfl-step-num">2</span>
            <div>
              <p>{de ? 'An der Oberflaeche hat das Objekt kinetische und potenzielle Energie:' : 'At the surface, the object has kinetic and potential energy:'}</p>
              <code className="grav-formula">½mv² + (-GMm/r) = E_infinity</code>
            </div>
          </div>

          <div className="gfl-step">
            <span className="gfl-step-num">3</span>
            <div>
              <p>{de ? 'Im Unendlichen: V = 0, und wir setzen v = 0 (gerade so entkommen):' : 'At infinity: V = 0, and we set v = 0 (just barely escaping):'}</p>
              <code className="grav-formula">E_infinity = 0 + 0 = 0</code>
            </div>
          </div>

          <div className="gfl-step">
            <span className="gfl-step-num">4</span>
            <div>
              <p>{de ? 'Also:' : 'Therefore:'}</p>
              <code className="grav-formula">½mv² - GMm/r = 0</code>
            </div>
          </div>

          <div className="gfl-step">
            <span className="gfl-step-num">5</span>
            <div>
              <p>{de ? 'Nach v aufloesen (m kuerzt sich raus!):' : 'Solve for v (m cancels out!):'}</p>
              <code className="grav-formula">½v² = GM/r</code>
            </div>
          </div>

          <div className="gfl-step">
            <span className="gfl-step-num gfl-step-final">6</span>
            <div>
              <p>{de ? 'Ergebnis:' : 'Result:'}</p>
              <code className="grav-formula gfl-formula-highlight">v_esc = √(2GM / r)</code>
            </div>
          </div>
        </div>

        <p className="gfl-text">
          {de
            ? 'Ein wichtiger Zusammenhang: Die Fluchtgeschwindigkeit und die Orbitalgeschwindigkeit sind eng verwandt. Die Orbitalgeschwindigkeit fuer einen Kreisbahnorbit in Hoehe r ist v_orbit = √(GM/r). Die Fluchtgeschwindigkeit ist v_esc = √(2GM/r) = √2 × v_orbit. Man braucht also nur etwa 41% mehr Geschwindigkeit, um zu entkommen, als um in einem Orbit zu bleiben!'
            : 'An important relationship: escape velocity and orbital velocity are closely related. The orbital velocity for a circular orbit at radius r is v_orbit = √(GM/r). The escape velocity is v_esc = √(2GM/r) = √2 × v_orbit. So you need only about 41% more speed to escape than to stay in orbit!'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Beachte auch: Die Fluchtgeschwindigkeit ist unabhaengig von der Abflugrichtung. Ob man senkrecht nach oben, schraeg oder sogar horizontal startet -- solange die Geschwindigkeit v_esc betraegt und man nicht in den Boden fliegt, entkommt man. Die Richtung beeinflusst die Bahnform (Parabel), aber nicht die Frage, ob man entkommt.'
            : 'Note also: the escape velocity is independent of the launch direction. Whether you launch straight up, at an angle, or even horizontally -- as long as the speed is v_esc and you do not hit the ground, you escape. The direction affects the trajectory shape (parabola), but not whether you escape.'}
        </p>

        <div className="gfl-key-point">
          <strong>{de ? 'Beachte: ' : 'Notice: '}</strong>
          {de
            ? 'Die Fluchtgeschwindigkeit haengt NICHT von der Masse des Objekts ab! Ein Sandkorn und eine Rakete brauchen die gleiche Geschwindigkeit, um der Erde zu entkommen.'
            : 'The escape velocity does NOT depend on the mass of the escaping object! A grain of sand and a rocket need the same speed to escape Earth.'}
        </div>

        <div className="gfl-escape-examples">
          <h4>{de ? 'Beispiele' : 'Examples'}</h4>
          <div className="gfl-escape-grid">
            {[
              { name_de: 'Erde', name_en: 'Earth', M: 5.972e24, r: 6.371e6 },
              { name_de: 'Mond', name_en: 'Moon', M: 7.342e22, r: 1.7374e6 },
              { name_de: 'Jupiter', name_en: 'Jupiter', M: 1.898e27, r: 6.9911e7 },
              { name_de: 'Sonne', name_en: 'Sun', M: 1.989e30, r: 6.9634e8 },
            ].map((body, i) => {
              const vEsc = Math.sqrt(2 * G * body.M / body.r);
              return (
                <div key={i} className="gfl-escape-item">
                  <span className="gfl-escape-name">{de ? body.name_de : body.name_en}</span>
                  <strong>{(vEsc / 1000).toFixed(1)} km/s</strong>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive escape velocity calculator */}
        <div className="gfl-interactive" style={{ marginTop: 20 }}>
          <h4>{de ? 'Interaktiv: Fluchtgeschwindigkeit berechnen' : 'Interactive: Calculate Escape Velocity'}</h4>
          <div className="gfl-slider-group">
            <label>
              M = 10<sup>{escMassExp}</sup> kg
              <input
                type="range" min="15" max="30" step="0.5" value={escMassExp}
                onChange={e => setEscMassExp(+e.target.value)}
                className="gfl-slider"
              />
              <span className="gfl-slider-range">10{superscript(15)} {de ? 'bis' : 'to'} 10{superscript(30)} kg</span>
            </label>
            <label>
              r = {escRadiusKm.toLocaleString()} km
              <input
                type="range" min="100" max="100000" step="100" value={escRadiusKm}
                onChange={e => setEscRadiusKm(+e.target.value)}
                className="gfl-slider"
              />
              <span className="gfl-slider-range">100 {de ? 'bis' : 'to'} 100,000 km</span>
            </label>
          </div>
          <div className="grav-calc-result" style={{ marginTop: 8 }}>
            v_esc = <strong>{(vEscCustom / 1000).toFixed(2)} km/s</strong>
            <span className="grav-calc-sub">({(vEscCustom).toFixed(0)} m/s)</span>
          </div>
        </div>

        <div className="gfl-mistake">
          <strong>{de ? 'Haeufiger Fehler: ' : 'Common Mistake: '}</strong>
          {de
            ? 'Fluchtgeschwindigkeit ≠ Geschwindigkeit um eine bestimmte Hoehe zu erreichen! v_esc bringt dich ins Unendliche (V = 0). Um eine endliche Hoehe h zu erreichen, braucht man weniger Energie.'
            : 'Escape velocity ≠ speed to reach a specific height! v_esc takes you to infinity (V = 0). To reach a finite height h, you need less energy.'}
        </div>

        <div className="gfl-takeaway">
          <strong>{de ? 'Zusammenfassung:' : 'Key Takeaways:'}</strong>
          <ul>
            <li>{de ? 'v_esc = √(2GM/r) -- unabhaengig von der Masse des fliegenden Objekts.' : 'v_esc = √(2GM/r) -- independent of the mass of the escaping object.'}</li>
            <li>{de ? 'v_esc = √2 × v_orbit -- nur 41% mehr als die Orbitalgeschwindigkeit.' : 'v_esc = √2 × v_orbit -- only 41% more than the orbital velocity.'}</li>
            <li>{de ? 'Die Richtung spielt keine Rolle, nur der Betrag der Geschwindigkeit.' : 'Direction does not matter, only the magnitude of velocity.'}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 7.5 — Orbital Mechanics
   ═══════════════════════════════════════════════════════════════════════ */

function OrbitalMechanicsSection() {
  const { lang } = useLang();
  const de = lang === 'de';

  const [orbRadiusKm, setOrbRadiusKm] = useState(6771); // 400 km altitude
  const [orbMassExp, setOrbMassExp] = useState(24);

  const orbMass = Math.pow(10, orbMassExp);
  const orbRadius = orbRadiusKm * 1000;

  const vOrbit = Math.sqrt(G * orbMass / orbRadius);
  const period = 2 * Math.PI * orbRadius / vOrbit;
  const periodMin = period / 60;
  const periodHrs = period / 3600;

  // Geostationary orbit calculation (for Earth-mass)
  const T_geo = 24 * 3600; // 24 hours
  const r_geo = Math.pow((G * M_EARTH * T_geo * T_geo) / (4 * Math.PI * Math.PI), 1 / 3);
  const v_geo = 2 * Math.PI * r_geo / T_geo;
  const h_geo = r_geo - R_EARTH;

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '7.5 Orbitalmechanik' : '7.5 Orbital Mechanics'}
      </h2>
      <div className="gfl-card">
        <p className="gfl-text">
          {de
            ? 'Ein Satellit in einem stabilen Kreisbahnorbit befindet sich in einem Gleichgewicht: Die Gravitationskraft liefert genau die Zentripetalkraft fuer die Kreisbewegung. Daraus ergibt sich die Orbitalgeschwindigkeit und die Umlaufzeit.'
            : 'A satellite in a stable circular orbit is in equilibrium: the gravitational force provides exactly the centripetal force for circular motion. This gives us the orbital velocity and the orbital period.'}
        </p>

        <div className="gfl-step-by-step">
          <h4>{de ? 'Herleitung der Orbitalgeschwindigkeit' : 'Deriving Orbital Velocity'}</h4>
          <div className="gfl-step">
            <span className="gfl-step-num">1</span>
            <div>
              <p>{de ? 'Gravitationskraft = Zentripetalkraft:' : 'Gravitational force = Centripetal force:'}</p>
              <code className="grav-formula">GMm/r² = mv²/r</code>
            </div>
          </div>
          <div className="gfl-step">
            <span className="gfl-step-num">2</span>
            <div>
              <p>{de ? 'm kuerzt sich, nach v aufloesen:' : 'm cancels, solve for v:'}</p>
              <code className="grav-formula gfl-formula-highlight">v_orbit = √(GM/r)</code>
            </div>
          </div>
          <div className="gfl-step">
            <span className="gfl-step-num">3</span>
            <div>
              <p>{de ? 'Umlaufzeit T = Umfang / Geschwindigkeit:' : 'Orbital period T = circumference / speed:'}</p>
              <code className="grav-formula gfl-formula-highlight">T = 2πr / v = 2π√(r³/GM)</code>
            </div>
          </div>
        </div>

        <p className="gfl-text">
          {de
            ? 'Beachte: Hoehere Orbits bedeuten LANGSAMERE Geschwindigkeit aber LAENGERE Umlaufzeit. Das klingt zunachst widerspruchlich -- wenn der Satellit langsamer ist, warum braucht er laenger? Weil der Umfang mit r waechst und die Geschwindigkeit mit 1/√r abnimmt. Die Umlaufzeit waechst daher mit r^(3/2) (Keplers drittes Gesetz).'
            : 'Notice: higher orbits mean SLOWER speed but LONGER period. This sounds counterintuitive at first -- if the satellite is slower, why does it take longer? Because the circumference grows with r while speed decreases as 1/√r. The period therefore grows as r^(3/2) (Kepler\'s third law).'}
        </p>
        <p className="gfl-text">
          {de
            ? 'Ein besonders wichtiger Orbit ist der geostationaere Orbit: Hier betraegt die Umlaufzeit genau 24 Stunden, sodass der Satellit ueber einem festen Punkt der Erdoberflaeche steht. Dieser Orbit liegt in der Aequatorebene bei einer Hoehe von etwa 35.786 km. Geostationaere Satelliten werden fuer Telekommunikation, Fernsehen und Wetterbeobachtung genutzt.'
            : 'A particularly important orbit is the geostationary orbit: here the period is exactly 24 hours, so the satellite hovers above a fixed point on Earth\'s surface. This orbit lies in the equatorial plane at a height of about 35,786 km. Geostationary satellites are used for telecommunications, television, and weather observation.'}
        </p>

        {/* Interactive orbit calculator */}
        <div className="gfl-interactive">
          <h4>{de ? 'Interaktiv: Orbit berechnen' : 'Interactive: Calculate Orbit'}</h4>
          <div className="gfl-slider-group">
            <label>
              M = 10<sup>{orbMassExp}</sup> kg
              <input
                type="range" min="20" max="30" step="0.5" value={orbMassExp}
                onChange={e => setOrbMassExp(+e.target.value)}
                className="gfl-slider"
              />
            </label>
            <label>
              r = {orbRadiusKm.toLocaleString()} km ({de ? 'vom Mittelpunkt' : 'from centre'})
              <input
                type="range" min="6400" max="100000" step="100" value={orbRadiusKm}
                onChange={e => setOrbRadiusKm(+e.target.value)}
                className="gfl-slider"
              />
            </label>
          </div>
          <div className="gfl-compare-results" style={{ marginTop: 12 }}>
            <div className="gfl-compare-item">
              <span className="gfl-compare-label">v_orbit</span>
              <strong>{(vOrbit / 1000).toFixed(2)} km/s</strong>
            </div>
            <div className="gfl-compare-item">
              <span className="gfl-compare-label">{de ? 'Umlaufzeit T' : 'Period T'}</span>
              <strong>{periodMin < 120 ? `${periodMin.toFixed(1)} min` : `${periodHrs.toFixed(2)} h`}</strong>
            </div>
            <div className="gfl-compare-item">
              <span className="gfl-compare-label">v_esc</span>
              <strong>{(vOrbit * Math.SQRT2 / 1000).toFixed(2)} km/s</strong>
            </div>
          </div>
        </div>

        {/* Geostationary orbit info */}
        <div className="gfl-interactive" style={{ marginTop: 20 }}>
          <h4>{de ? 'Geostationaerer Orbit (Erde)' : 'Geostationary Orbit (Earth)'}</h4>
          <p className="gfl-text" style={{ fontSize: '0.8rem', color: '#888' }}>
            {de ? 'Bedingung: T = 24 h. Aus T = 2π√(r³/GM) aufgeloest nach r:' : 'Condition: T = 24 h. Solving T = 2π√(r³/GM) for r:'}
          </p>
          <code className="grav-formula">r = ³√(GMT²/4π²)</code>
          <div className="gfl-compare-results" style={{ marginTop: 12 }}>
            <div className="gfl-compare-item">
              <span className="gfl-compare-label">{de ? 'Orbitalradius' : 'Orbital radius'}</span>
              <strong>{(r_geo / 1e6).toFixed(1)} × 10⁶ m</strong>
            </div>
            <div className="gfl-compare-item">
              <span className="gfl-compare-label">{de ? 'Hoehe' : 'Altitude'}</span>
              <strong>{(h_geo / 1000).toFixed(0)} km</strong>
            </div>
            <div className="gfl-compare-item">
              <span className="gfl-compare-label">{de ? 'Geschwindigkeit' : 'Speed'}</span>
              <strong>{(v_geo / 1000).toFixed(2)} km/s</strong>
            </div>
          </div>
        </div>

        <div className="gfl-takeaway">
          <strong>{de ? 'Zusammenfassung:' : 'Key Takeaways:'}</strong>
          <ul>
            <li>{de ? 'v_orbit = √(GM/r) -- hoehere Orbits sind langsamer.' : 'v_orbit = √(GM/r) -- higher orbits are slower.'}</li>
            <li>{de ? 'T = 2π√(r³/GM) -- die Umlaufzeit waechst mit r^(3/2) (Kepler III).' : 'T = 2π√(r³/GM) -- period grows as r^(3/2) (Kepler III).'}</li>
            <li>{de ? 'Geostationaerer Orbit: T = 24 h, Hoehe ≈ 35.800 km, v ≈ 3.07 km/s.' : 'Geostationary orbit: T = 24 h, altitude ≈ 35,800 km, v ≈ 3.07 km/s.'}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 8 — Practice Problems (10 problems with detailed solutions)
   ═══════════════════════════════════════════════════════════════════════ */

interface Problem {
  question_de: string;
  question_en: string;
  hint_de: string;
  hint_en: string;
  answer_de: string;
  answer_en: string;
}

const PROBLEMS: Problem[] = [
  {
    question_de: 'Berechne die Gravitationsfeldstaerke g in 400 km Hoehe ueber der Erdoberflaeche. (M = 5.972 × 10²⁴ kg, R = 6371 km)',
    question_en: 'Calculate the gravitational field strength g at 400 km above Earth\'s surface. (M = 5.972 × 10²⁴ kg, R = 6371 km)',
    hint_de: 'Verwende g = GM/r² mit r = R + h = 6771 km',
    hint_en: 'Use g = GM/r² with r = R + h = 6771 km',
    answer_de: 'Schritt 1: r = R + h = 6371 + 400 = 6771 km = 6.771 × 10⁶ m\nSchritt 2: g = GM/r² = (6.674 × 10⁻¹¹ × 5.972 × 10²⁴) / (6.771 × 10⁶)²\nSchritt 3: g = 3.986 × 10¹⁴ / 4.585 × 10¹³ = 8.69 m/s²\nDas ist nur ~11% weniger als an der Oberflaeche -- Astronauten auf der ISS sind NICHT schwerelos wegen fehlendem g!',
    answer_en: 'Step 1: r = R + h = 6371 + 400 = 6771 km = 6.771 × 10⁶ m\nStep 2: g = GM/r² = (6.674 × 10⁻¹¹ × 5.972 × 10²⁴) / (6.771 × 10⁶)²\nStep 3: g = 3.986 × 10¹⁴ / 4.585 × 10¹³ = 8.69 m/s²\nThis is only ~11% less than at the surface -- ISS astronauts are NOT weightless due to missing g!',
  },
  {
    question_de: 'Ein Satellit (m = 500 kg) umkreist die Erde in 800 km Hoehe. Berechne seine potenzielle Energie U = -GMm/r.',
    question_en: 'A satellite (m = 500 kg) orbits Earth at 800 km altitude. Calculate its potential energy U = -GMm/r.',
    hint_de: 'r = R + h = 6371 + 800 = 7171 km = 7.171 × 10⁶ m',
    hint_en: 'r = R + h = 6371 + 800 = 7171 km = 7.171 × 10⁶ m',
    answer_de: 'Schritt 1: r = 6371 + 800 = 7171 km = 7.171 × 10⁶ m\nSchritt 2: U = -GMm/r = -(6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 500) / (7.171 × 10⁶)\nSchritt 3: U = -1.993 × 10¹⁴ / 7.171 × 10⁶ = -2.78 × 10¹⁰ J\nDas negative Vorzeichen zeigt, dass der Satellit gravitativ gebunden ist.',
    answer_en: 'Step 1: r = 6371 + 800 = 7171 km = 7.171 × 10⁶ m\nStep 2: U = -GMm/r = -(6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 500) / (7.171 × 10⁶)\nStep 3: U = -1.993 × 10¹⁴ / 7.171 × 10⁶ = -2.78 × 10¹⁰ J\nThe negative sign indicates the satellite is gravitationally bound.',
  },
  {
    question_de: 'Berechne die Fluchtgeschwindigkeit vom Mars. (M = 6.417 × 10²³ kg, R = 3389.5 km)',
    question_en: 'Calculate the escape velocity from Mars. (M = 6.417 × 10²³ kg, R = 3389.5 km)',
    hint_de: 'v = √(2GM/r)',
    hint_en: 'v = √(2GM/r)',
    answer_de: 'Schritt 1: r = 3389.5 km = 3.3895 × 10⁶ m\nSchritt 2: v = √(2GM/r) = √(2 × 6.674 × 10⁻¹¹ × 6.417 × 10²³ / 3.3895 × 10⁶)\nSchritt 3: v = √(2.524 × 10⁷) = 5024 m/s ≈ 5.02 km/s\nVergleich: Erde hat v_esc ≈ 11.2 km/s -- Mars hat nur ~45% davon.',
    answer_en: 'Step 1: r = 3389.5 km = 3.3895 × 10⁶ m\nStep 2: v = √(2GM/r) = √(2 × 6.674 × 10⁻¹¹ × 6.417 × 10²³ / 3.3895 × 10⁶)\nStep 3: v = √(2.524 × 10⁷) = 5024 m/s ≈ 5.02 km/s\nComparison: Earth has v_esc ≈ 11.2 km/s -- Mars has only ~45% of that.',
  },
  {
    question_de: 'Vergleiche die Aenderung der potenziellen Energie eines 80 kg Objekts, das von der Erdoberflaeche auf 1000 km Hoehe gebracht wird, mit mgh und -GMm/r. Wie gross ist der Fehler von mgh?',
    question_en: 'Compare the change in potential energy of an 80 kg object raised from Earth\'s surface to 1000 km altitude using mgh and -GMm/r. What is the error of mgh?',
    hint_de: 'ΔU(mgh) = 80 × 9.81 × 10⁶. ΔU(exakt) = -GMm/r₂ - (-GMm/r₁)',
    hint_en: 'ΔU(mgh) = 80 × 9.81 × 10⁶. ΔU(exact) = -GMm/r₂ - (-GMm/r₁)',
    answer_de: 'Schritt 1: ΔU(mgh) = 80 × 9.81 × 1 × 10⁶ = 7.848 × 10⁸ J\nSchritt 2: r₁ = 6.371 × 10⁶ m, r₂ = 7.371 × 10⁶ m\nSchritt 3: ΔU(exakt) = GMm(1/r₁ - 1/r₂) = 6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 80 × (1/6.371×10⁶ - 1/7.371×10⁶)\nSchritt 4: ΔU(exakt) = 7.17 × 10⁸ J\nSchritt 5: Fehler = (7.848 - 7.17) / 7.17 × 100% ≈ 9.5%',
    answer_en: 'Step 1: ΔU(mgh) = 80 × 9.81 × 1 × 10⁶ = 7.848 × 10⁸ J\nStep 2: r₁ = 6.371 × 10⁶ m, r₂ = 7.371 × 10⁶ m\nStep 3: ΔU(exact) = GMm(1/r₁ - 1/r₂) = 6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 80 × (1/6.371×10⁶ - 1/7.371×10⁶)\nStep 4: ΔU(exact) = 7.17 × 10⁸ J\nStep 5: Error = (7.848 - 7.17) / 7.17 × 100% ≈ 9.5%',
  },
  {
    question_de: 'Das Gravitationspotenzial an einem Punkt betraegt V = -6.25 × 10⁷ J/kg. Wie viel Arbeit pro Kilogramm ist noetig, um ein Objekt von diesem Punkt ins Unendliche zu bringen?',
    question_en: 'The gravitational potential at a point is V = -6.25 × 10⁷ J/kg. How much work per kilogram is needed to move an object from this point to infinity?',
    hint_de: 'Im Unendlichen ist V = 0. Die Arbeit pro Masse = ΔV = V(∞) - V(Punkt)',
    hint_en: 'At infinity V = 0. Work per unit mass = ΔV = V(∞) - V(point)',
    answer_de: 'Schritt 1: V(Punkt) = -6.25 × 10⁷ J/kg, V(∞) = 0\nSchritt 2: W/m = V(∞) - V(Punkt) = 0 - (-6.25 × 10⁷) = 6.25 × 10⁷ J/kg\nDie Arbeit ist positiv -- man muss Energie aufwenden, um der Gravitation zu entkommen.',
    answer_en: 'Step 1: V(point) = -6.25 × 10⁷ J/kg, V(∞) = 0\nStep 2: W/m = V(∞) - V(point) = 0 - (-6.25 × 10⁷) = 6.25 × 10⁷ J/kg\nThe work is positive -- you must invest energy to escape gravity.',
  },
  {
    question_de: 'Berechne die Orbitalgeschwindigkeit und Umlaufzeit der ISS in 408 km Hoehe.',
    question_en: 'Calculate the orbital velocity and period of the ISS at 408 km altitude.',
    hint_de: 'v = √(GM/r), T = 2πr/v, mit r = R_Erde + 408 km',
    hint_en: 'v = √(GM/r), T = 2πr/v, with r = R_Earth + 408 km',
    answer_de: 'Schritt 1: r = 6371 + 408 = 6779 km = 6.779 × 10⁶ m\nSchritt 2: v = √(GM/r) = √(3.986 × 10¹⁴ / 6.779 × 10⁶) = √(5.879 × 10⁷) = 7667 m/s ≈ 7.67 km/s\nSchritt 3: T = 2πr/v = 2π × 6.779 × 10⁶ / 7667 = 5554 s ≈ 92.6 min\nDie ISS umrundet die Erde also etwa 15.5 mal pro Tag!',
    answer_en: 'Step 1: r = 6371 + 408 = 6779 km = 6.779 × 10⁶ m\nStep 2: v = √(GM/r) = √(3.986 × 10¹⁴ / 6.779 × 10⁶) = √(5.879 × 10⁷) = 7667 m/s ≈ 7.67 km/s\nStep 3: T = 2πr/v = 2π × 6.779 × 10⁶ / 7667 = 5554 s ≈ 92.6 min\nThe ISS orbits Earth about 15.5 times per day!',
  },
  {
    question_de: 'Zeige, dass die Hoehe des geostationaeren Orbits etwa 35.800 km betraegt.',
    question_en: 'Show that the height of the geostationary orbit is approximately 35,800 km.',
    hint_de: 'Setze T = 86400 s in T = 2π√(r³/GM) ein und loese nach r auf.',
    hint_en: 'Substitute T = 86400 s into T = 2π√(r³/GM) and solve for r.',
    answer_de: 'Schritt 1: T = 24 h = 86400 s\nSchritt 2: T² = 4π²r³/GM → r³ = GMT²/4π²\nSchritt 3: r³ = (6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 86400²) / (4π²)\nSchritt 4: r³ = (3.986 × 10¹⁴ × 7.465 × 10⁹) / 39.48 = 7.534 × 10²² m³\nSchritt 5: r = (7.534 × 10²²)^(1/3) = 4.224 × 10⁷ m = 42.240 km\nSchritt 6: h = r - R = 42240 - 6371 = 35.869 km ≈ 35.800 km',
    answer_en: 'Step 1: T = 24 h = 86400 s\nStep 2: T² = 4π²r³/GM → r³ = GMT²/4π²\nStep 3: r³ = (6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 86400²) / (4π²)\nStep 4: r³ = (3.986 × 10¹⁴ × 7.465 × 10⁹) / 39.48 = 7.534 × 10²² m³\nStep 5: r = (7.534 × 10²²)^(1/3) = 4.224 × 10⁷ m = 42,240 km\nStep 6: h = r - R = 42,240 - 6,371 = 35,869 km ≈ 35,800 km',
  },
  {
    question_de: 'Zwei Punkte A und B haben die Gravitationspotenziale V_A = -4.0 × 10⁷ J/kg und V_B = -2.0 × 10⁷ J/kg. Wie viel Arbeit ist noetig, um 200 kg von A nach B zu bringen?',
    question_en: 'Two points A and B have gravitational potentials V_A = -4.0 × 10⁷ J/kg and V_B = -2.0 × 10⁷ J/kg. How much work is needed to move 200 kg from A to B?',
    hint_de: 'W = m × ΔV = m × (V_B - V_A)',
    hint_en: 'W = m × ΔV = m × (V_B - V_A)',
    answer_de: 'Schritt 1: ΔV = V_B - V_A = (-2.0 × 10⁷) - (-4.0 × 10⁷) = 2.0 × 10⁷ J/kg\nSchritt 2: W = m × ΔV = 200 × 2.0 × 10⁷ = 4.0 × 10⁹ J = 4.0 GJ\nΔV ist positiv (B hat weniger negatives Potenzial), also muss Arbeit aufgewendet werden -- man bewegt sich "bergauf" im Potenzialtrichter.',
    answer_en: 'Step 1: ΔV = V_B - V_A = (-2.0 × 10⁷) - (-4.0 × 10⁷) = 2.0 × 10⁷ J/kg\nStep 2: W = m × ΔV = 200 × 2.0 × 10⁷ = 4.0 × 10⁹ J = 4.0 GJ\nΔV is positive (B has less negative potential), so work must be done -- you are moving "uphill" in the potential well.',
  },
  {
    question_de: 'Ein Planet hat die doppelte Masse und den dreifachen Radius der Erde. Berechne g an seiner Oberflaeche und v_esc.',
    question_en: 'A planet has twice the mass and three times the radius of Earth. Calculate g at its surface and v_esc.',
    hint_de: 'g_P = G(2M)/(3R)² = 2/9 × g_Erde. Aehnlich fuer v_esc.',
    hint_en: 'g_P = G(2M)/(3R)² = 2/9 × g_Earth. Similarly for v_esc.',
    answer_de: 'Schritt 1: g_P = G(2M_E)/(3R_E)² = 2GM_E/(9R_E²) = (2/9) × g_E = (2/9) × 9.81 = 2.18 m/s²\nSchritt 2: v_esc = √(2G(2M_E)/(3R_E)) = √(4GM_E/(3R_E)) = √(4/3) × √(GM_E/R_E)\nSchritt 3: v_esc(Erde) = √(2GM_E/R_E) = 11.2 km/s, also √(GM_E/R_E) = 11.2/√2 = 7.92 km/s\nSchritt 4: v_esc(Planet) = √(4/3) × 7.92 = 1.155 × 7.92 = 9.15 km/s',
    answer_en: 'Step 1: g_P = G(2M_E)/(3R_E)² = 2GM_E/(9R_E²) = (2/9) × g_E = (2/9) × 9.81 = 2.18 m/s²\nStep 2: v_esc = √(2G(2M_E)/(3R_E)) = √(4GM_E/(3R_E)) = √(4/3) × √(GM_E/R_E)\nStep 3: v_esc(Earth) = √(2GM_E/R_E) = 11.2 km/s, so √(GM_E/R_E) = 11.2/√2 = 7.92 km/s\nStep 4: v_esc(planet) = √(4/3) × 7.92 = 1.155 × 7.92 = 9.15 km/s',
  },
  {
    question_de: 'Ein Satellit wird von einem Orbit bei r₁ = 7000 km auf r₂ = 10000 km angehoben. Berechne die noetige Energieaenderung (m = 800 kg).',
    question_en: 'A satellite is raised from orbit at r₁ = 7000 km to r₂ = 10,000 km. Calculate the required energy change (m = 800 kg).',
    hint_de: 'ΔE = E₂ - E₁, wobei die Gesamtenergie im Orbit E = -GMm/(2r) ist.',
    hint_en: 'ΔE = E₂ - E₁, where the total energy in orbit is E = -GMm/(2r).',
    answer_de: 'Schritt 1: Im Kreisbahnorbit ist E = -GMm/(2r) (kinetisch + potenziell)\nSchritt 2: E₁ = -(6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 800) / (2 × 7.0 × 10⁶) = -2.278 × 10¹⁰ J\nSchritt 3: E₂ = -(6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 800) / (2 × 1.0 × 10⁷) = -1.595 × 10¹⁰ J\nSchritt 4: ΔE = E₂ - E₁ = -1.595 × 10¹⁰ - (-2.278 × 10¹⁰) = 6.83 × 10⁹ J ≈ 6.83 GJ\nPositiv: Man muss Energie zufuehren, um den Orbit anzuheben.',
    answer_en: 'Step 1: In circular orbit, E = -GMm/(2r) (kinetic + potential)\nStep 2: E₁ = -(6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 800) / (2 × 7.0 × 10⁶) = -2.278 × 10¹⁰ J\nStep 3: E₂ = -(6.674 × 10⁻¹¹ × 5.972 × 10²⁴ × 800) / (2 × 1.0 × 10⁷) = -1.595 × 10¹⁰ J\nStep 4: ΔE = E₂ - E₁ = -1.595 × 10¹⁰ - (-2.278 × 10¹⁰) = 6.83 × 10⁹ J ≈ 6.83 GJ\nPositive: you must add energy to raise the orbit.',
  },
];

function PracticeProblems() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [showHint, setShowHint] = useState<Record<number, boolean>>({});
  const [showAnswer, setShowAnswer] = useState<Record<number, boolean>>({});

  return (
    <section className="gfl-section">
      <h2 className="gfl-section-title">
        {de ? '8. Uebungsaufgaben' : '8. Practice Problems'}
      </h2>
      {PROBLEMS.map((p, i) => (
        <div key={i} className="gfl-card gfl-problem-card">
          <div className="gfl-problem-header">
            <span className="gfl-problem-num">{de ? 'Aufgabe' : 'Problem'} {i + 1}</span>
          </div>
          <p className="gfl-text">{de ? p.question_de : p.question_en}</p>
          <div className="gfl-problem-actions">
            <button
              className="gfl-hint-btn"
              onClick={() => setShowHint(prev => ({ ...prev, [i]: !prev[i] }))}
            >
              {showHint[i] ? (de ? 'Hinweis verbergen' : 'Hide Hint') : (de ? 'Hinweis zeigen' : 'Show Hint')}
            </button>
            <button
              className="gfl-answer-btn"
              onClick={() => setShowAnswer(prev => ({ ...prev, [i]: !prev[i] }))}
            >
              {showAnswer[i] ? (de ? 'Loesung verbergen' : 'Hide Answer') : (de ? 'Loesung zeigen' : 'Show Answer')}
            </button>
          </div>
          {showHint[i] && (
            <div className="gfl-hint-box">
              <strong>{de ? 'Hinweis: ' : 'Hint: '}</strong>
              {de ? p.hint_de : p.hint_en}
            </div>
          )}
          {showAnswer[i] && (
            <div className="gfl-answer-box">
              <strong>{de ? 'Loesung: ' : 'Answer: '}</strong>
              <pre className="gfl-solution-steps">{de ? p.answer_de : p.answer_en}</pre>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Main Export
   ═══════════════════════════════════════════════════════════════════════ */

export default function GravFieldsLearn() {
  return (
    <div className="gfl-page">
      <WhatIsAField />
      <FieldStrengthSection />
      <FieldLinesSection />
      <PotentialSection />
      <PotentialEnergySection />
      <EquipotentialSection />
      <EscapeVelocitySection />
      <OrbitalMechanicsSection />
      <PracticeProblems />
    </div>
  );
}
