import { useState, useRef, useCallback } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

/* ═══════════════════════════════════════════════════════════════════════
   Helpers
   ═══════════════════════════════════════════════════════════════════════ */

function T({ en, de }: { en: string; de: string }) {
  const { lang } = useLang();
  return <>{lang === 'de' ? de : en}</>;
}

function FormulaBadge({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <code className="kin-formula-badge" style={color ? { color, borderColor: `${color}44` } : undefined}>
      {children}
    </code>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 1 — What is Motion?
   ═══════════════════════════════════════════════════════════════════════ */

function MotionSection() {
  const { lang } = useLang();
  const [pos, setPos] = useState(3);
  const startPos = 0;
  const displacement = pos - startPos;
  const distance = Math.abs(pos - startPos);

  return (
    <div className="kin-card">
      <h2 className="kin-card-title">
        <span className="kin-card-num">1</span>
        <T en="What is Motion?" de="Was ist Bewegung?" />
      </h2>

      <p className="kin-card-text">
        <T
          en="Motion is a change in position over time. To describe motion, we need a reference point (origin) and a way to measure how far and in which direction something has moved."
          de="Bewegung ist eine Aenderung der Position ueber die Zeit. Um Bewegung zu beschreiben, brauchen wir einen Bezugspunkt (Ursprung) und eine Methode, um zu messen, wie weit und in welche Richtung sich etwas bewegt hat."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="In physics, we describe motion using a coordinate system. The simplest case is one-dimensional motion along a straight line, where we pick an origin (the zero point) and define positive and negative directions. Every position can then be described by a single number: its coordinate along that axis. This framework forms the foundation of kinematics, the branch of mechanics that studies motion without worrying about what causes it."
          de="In der Physik beschreiben wir Bewegung mit einem Koordinatensystem. Der einfachste Fall ist die eindimensionale Bewegung entlang einer geraden Linie, bei der wir einen Ursprung (den Nullpunkt) waehlen und positive und negative Richtungen definieren. Jede Position kann dann durch eine einzige Zahl beschrieben werden: ihre Koordinate entlang dieser Achse. Dieses Rahmenwerk bildet die Grundlage der Kinematik, dem Zweig der Mechanik, der Bewegung untersucht, ohne sich um deren Ursache zu kuemmern."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="Why does this matter? Understanding motion is essential for everything from engineering bridges that withstand wind loads to programming self-driving cars. Every time a spacecraft docks with the International Space Station, every time an athlete trains to improve their sprint, and every time a doctor analyzes gait patterns — kinematics is at work. The concepts you learn here are the language in which all of classical mechanics is written."
          de="Warum ist das wichtig? Das Verstaendnis von Bewegung ist fuer alles wesentlich, von der Konstruktion von Bruecken, die Windlasten standhalten, bis zur Programmierung selbstfahrender Autos. Jedes Mal, wenn ein Raumschiff an der Internationalen Raumstation andockt, jedes Mal, wenn ein Athlet sein Sprinttraining verbessert, und jedes Mal, wenn ein Arzt Gangmuster analysiert — Kinematik ist am Werk. Die Konzepte, die du hier lernst, sind die Sprache, in der die gesamte klassische Mechanik geschrieben ist."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="A crucial distinction to grasp early on is the difference between scalars and vectors. Scalars have only magnitude (like temperature or mass), while vectors have both magnitude and direction (like force or velocity). In kinematics, distance is a scalar quantity — it simply tells you the total length of the path traveled. Displacement, on the other hand, is a vector — it tells you the straight-line change in position from start to finish, including direction. A marathon runner who finishes where they started has covered a distance of 42.2 km but has zero displacement."
          de="Eine wichtige Unterscheidung, die man frueh verstehen sollte, ist der Unterschied zwischen Skalaren und Vektoren. Skalare haben nur einen Betrag (wie Temperatur oder Masse), waehrend Vektoren sowohl Betrag als auch Richtung haben (wie Kraft oder Geschwindigkeit). In der Kinematik ist der Weg eine skalare Groesse — er gibt einfach die gesamte Laenge des zurueckgelegten Pfades an. Die Verschiebung hingegen ist ein Vektor — sie gibt die geradlinige Positionsaenderung von Start zu Ziel an, einschliesslich der Richtung. Ein Marathonlaeufer, der dort ankommt, wo er gestartet ist, hat eine Strecke von 42,2 km zurueckgelegt, aber eine Verschiebung von null."
        />
      </p>

      <div className="kin-concept-box">
        <h4><T en="Distance vs Displacement" de="Weg vs Verschiebung" /></h4>
        <p className="kin-card-text">
          <T
            en="Distance is a scalar — it tells you how much ground was covered (always positive). Displacement is a vector — it tells you how far and in which direction from start to finish."
            de="Der Weg ist ein Skalar — er sagt dir, wie viel Strecke zurueckgelegt wurde (immer positiv). Die Verschiebung ist ein Vektor — sie sagt dir, wie weit und in welche Richtung vom Start zum Ziel."
          />
        </p>
      </div>

      <div className="kin-analogy">
        <strong><T en="Analogy:" de="Analogie:" /></strong>{' '}
        <T
          en="Imagine a GPS tracking a car. The total distance driven might be 50 km (going through winding streets), but the displacement (straight-line from start to finish) might only be 10 km east."
          de="Stell dir ein GPS vor, das ein Auto verfolgt. Die gesamte gefahrene Strecke koennte 50 km sein (durch kurvige Strassen), aber die Verschiebung (Luftlinie von Start zu Ziel) nur 10 km nach Osten."
        />
      </div>

      <div className="kin-interactive-box">
        <h4><T en="Try it: Drag the point on the number line" de="Probiere es: Ziehe den Punkt auf der Zahlenlinie" /></h4>
        <svg viewBox="0 0 500 90" className="kin-numberline-svg">
          {/* Number line */}
          <line x1="30" y1="50" x2="470" y2="50" stroke="#2a2a4a" strokeWidth="2" />
          {Array.from({ length: 11 }, (_, i) => i - 5).map((n) => {
            const x = 250 + n * 40;
            return (
              <g key={n}>
                <line x1={x} y1="44" x2={x} y2="56" stroke="#444" strokeWidth="1.5" />
                <text x={x} y="72" fill="#888" fontSize="10" textAnchor="middle">{n}</text>
              </g>
            );
          })}
          {/* Start marker */}
          <circle cx={250 + startPos * 40} cy="50" r="5" fill="#ff6644" />
          <text x={250 + startPos * 40} y="32" fill="#ff6644" fontSize="9" textAnchor="middle">
            {lang === 'de' ? 'Start' : 'Start'}
          </text>
          {/* Displacement arrow */}
          {displacement !== 0 && (
            <line
              x1={250 + startPos * 40}
              y1="40"
              x2={250 + pos * 40}
              y2="40"
              stroke="#00d4ff"
              strokeWidth="2"
              markerEnd="url(#kinArr1)"
            />
          )}
          {/* Draggable point */}
          <circle
            cx={250 + pos * 40}
            cy="50"
            r="8"
            fill="#00d4ff"
            style={{ cursor: 'grab' }}
          />
          <text x={250 + pos * 40} y="18" fill="#00d4ff" fontSize="9" textAnchor="middle">
            x = {pos}
          </text>
          <defs>
            <marker id="kinArr1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6Z" fill="#00d4ff" />
            </marker>
          </defs>
        </svg>
        <input
          type="range"
          min={-5}
          max={5}
          step={1}
          value={pos}
          onChange={(e) => setPos(+e.target.value)}
          className="kin-slider"
        />
        <div className="kin-interactive-results">
          <span><T en="Distance" de="Weg" />: <strong>{distance} m</strong></span>
          <span><T en="Displacement" de="Verschiebung" />: <strong>{displacement > 0 ? '+' : ''}{displacement} m</strong></span>
        </div>
      </div>

      <div className="kin-takeaway">
        <strong>{lang === 'de' ? 'Wichtigste Erkenntnisse' : 'Key Takeaways'}</strong>
        <ul>
          <li><T en="Motion is described relative to a reference point (origin) using a coordinate system." de="Bewegung wird relativ zu einem Bezugspunkt (Ursprung) mit einem Koordinatensystem beschrieben." /></li>
          <li><T en="Distance (scalar) measures total path length; displacement (vector) measures straight-line change in position." de="Weg (Skalar) misst die gesamte Pfadlaenge; Verschiebung (Vektor) misst die geradlinige Positionsaenderung." /></li>
          <li><T en="Displacement can be zero even when distance is large (e.g. a round trip)." de="Die Verschiebung kann null sein, auch wenn der Weg gross ist (z.B. eine Rundfahrt)." /></li>
        </ul>
      </div>

      <div className="kin-mistake">
        <strong>{'\u26A0'} {lang === 'de' ? 'Haeufiger Fehler' : 'Common Mistake'}</strong>
        <p>
          <T
            en="Distance is NOT the same as displacement. A person who walks 3 m east then 3 m west has traveled a distance of 6 m but has a displacement of 0 m. Always ask yourself: am I looking for total path length (distance) or net change in position (displacement)?"
            de="Weg ist NICHT dasselbe wie Verschiebung. Eine Person, die 3 m nach Osten und dann 3 m nach Westen geht, hat einen Weg von 6 m zurueckgelegt, aber eine Verschiebung von 0 m. Frage dich immer: Suche ich die gesamte Pfadlaenge (Weg) oder die Netto-Positionsaenderung (Verschiebung)?"
          />
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 2 — Speed vs Velocity
   ═══════════════════════════════════════════════════════════════════════ */

function SpeedVelocitySection() {
  const { lang } = useLang();
  const [d1, setD1] = useState(8);
  const [d2, setD2] = useState(3);
  const totalDistance = d1 + d2;
  const totalDisplacement = d1 - d2;

  return (
    <div className="kin-card">
      <h2 className="kin-card-title">
        <span className="kin-card-num">2</span>
        <T en="Speed vs Velocity" de="Geschwindigkeit vs Schnelligkeit" />
      </h2>

      <p className="kin-card-text">
        <T
          en="Now that we understand distance and displacement, we can describe how quickly an object covers ground. Speed and velocity sound similar but have a crucial difference."
          de="Nachdem wir Weg und Verschiebung verstanden haben, koennen wir beschreiben, wie schnell ein Objekt Strecke zuruecklegt. Geschwindigkeit (velocity) und Schnelligkeit (speed) klingen aehnlich, haben aber einen entscheidenden Unterschied."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="Speed is the rate at which distance is covered. Because distance is always positive, speed is always positive too. It is a scalar quantity — it has magnitude but no direction. When the speedometer in your car reads 60 km/h, it is showing your instantaneous speed. It does not tell you whether you are heading north, south, or in circles. Average speed is computed by dividing the total distance traveled by the total time elapsed, no matter how winding the path."
          de="Schnelligkeit ist die Rate, mit der Strecke zurueckgelegt wird. Da der Weg immer positiv ist, ist auch die Schnelligkeit immer positiv. Sie ist eine skalare Groesse — sie hat einen Betrag, aber keine Richtung. Wenn der Tacho in deinem Auto 60 km/h anzeigt, zeigt er deine momentane Schnelligkeit. Er sagt dir nicht, ob du nach Norden, Sueden oder im Kreis faehrst. Die Durchschnittsschnelligkeit wird berechnet, indem man die gesamte zurueckgelegte Strecke durch die gesamte verstrichene Zeit teilt, egal wie kurvenreich der Weg war."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="Velocity, by contrast, is the rate of change of displacement. It is a vector — it has both magnitude and direction. Average velocity equals displacement divided by time. This means velocity can be zero even if the object was moving the entire time (for example, a car that drives around a block and returns to the starting point). Instantaneous velocity is the velocity at a single instant, and its magnitude equals the instantaneous speed."
          de="Geschwindigkeit (velocity) hingegen ist die Aenderungsrate der Verschiebung. Sie ist ein Vektor — sie hat sowohl Betrag als auch Richtung. Die Durchschnittsgeschwindigkeit ist gleich der Verschiebung geteilt durch die Zeit. Das bedeutet, die Geschwindigkeit kann null sein, auch wenn sich das Objekt die ganze Zeit bewegt hat (z.B. ein Auto, das um einen Block faehrt und zum Startpunkt zurueckkehrt). Die Momentangeschwindigkeit ist die Geschwindigkeit in einem einzigen Augenblick, und ihr Betrag ist gleich der Momentanschnelligkeit."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="This distinction matters enormously in real-world applications. Navigation systems compute your velocity (direction matters for routing), while fitness trackers focus on speed (total ground covered). In physics problems, always pay close attention to whether the question asks for speed or velocity — confusing the two is one of the most frequent sources of error."
          de="Diese Unterscheidung ist in der Praxis enorm wichtig. Navigationssysteme berechnen deine Geschwindigkeit (die Richtung ist fuer die Routenfuehrung wichtig), waehrend Fitness-Tracker sich auf die Schnelligkeit konzentrieren (gesamte zurueckgelegte Strecke). Achte in Physikaufgaben immer genau darauf, ob nach Schnelligkeit oder Geschwindigkeit gefragt wird — die Verwechslung der beiden ist eine der haeufigsten Fehlerquellen."
        />
      </p>

      <div className="kin-comparison-grid">
        <div className="kin-compare-item">
          <h4><T en="Speed (scalar)" de="Schnelligkeit (Skalar)" /></h4>
          <p className="kin-card-text">
            <T
              en="How fast something moves. Always positive. Only has magnitude."
              de="Wie schnell sich etwas bewegt. Immer positiv. Hat nur einen Betrag."
            />
          </p>
          <FormulaBadge color="#ff6644">speed = distance / time</FormulaBadge>
        </div>
        <div className="kin-compare-item">
          <h4><T en="Velocity (vector)" de="Geschwindigkeit (Vektor)" /></h4>
          <p className="kin-card-text">
            <T
              en="How fast AND in which direction. Can be negative (opposite direction). Has magnitude and direction."
              de="Wie schnell UND in welche Richtung. Kann negativ sein (entgegengesetzte Richtung). Hat Betrag und Richtung."
            />
          </p>
          <FormulaBadge>v = {'\u0394'}s / {'\u0394'}t</FormulaBadge>
        </div>
      </div>

      <div className="kin-analogy">
        <strong><T en="Analogy:" de="Analogie:" /></strong>{' '}
        <T
          en="A dog runs 100 m in a park but ends up only 20 m from where it started. Its speed was high (100 m covered), but its average velocity was low (only 20 m displacement)."
          de="Ein Hund rennt 100 m im Park, endet aber nur 20 m von seinem Startpunkt entfernt. Seine Schnelligkeit war hoch (100 m zurueckgelegt), aber seine mittlere Geschwindigkeit war niedrig (nur 20 m Verschiebung)."
        />
      </div>

      <div className="kin-interactive-box">
        <h4><T en="Round Trip Simulator" de="Hin-und-Rueckfahrt-Simulator" /></h4>
        <p className="kin-card-text" style={{ marginBottom: 8 }}>
          <T
            en="A car drives d1 forward, then d2 backward. Watch how distance and displacement differ."
            de="Ein Auto faehrt d1 vorwaerts, dann d2 rueckwaerts. Beobachte, wie sich Weg und Verschiebung unterscheiden."
          />
        </p>
        <label style={{ fontSize: '0.85rem', color: '#aaa' }}>
          d1 ({lang === 'de' ? 'vorwaerts' : 'forward'}): <strong style={{ color: '#4dff91' }}>{d1} m</strong>
          <input type="range" min={0} max={20} step={1} value={d1} onChange={(e) => setD1(+e.target.value)} className="kin-slider" />
        </label>
        <label style={{ fontSize: '0.85rem', color: '#aaa' }}>
          d2 ({lang === 'de' ? 'rueckwaerts' : 'backward'}): <strong style={{ color: '#ff6644' }}>{d2} m</strong>
          <input type="range" min={0} max={20} step={1} value={d2} onChange={(e) => setD2(+e.target.value)} className="kin-slider" />
        </label>
        <svg viewBox="0 0 500 70" className="kin-numberline-svg">
          <line x1="30" y1="35" x2="470" y2="35" stroke="#2a2a4a" strokeWidth="2" />
          {/* Start marker */}
          <circle cx="50" cy="35" r="5" fill="#888" />
          <text x="50" y="18" fill="#888" fontSize="9" textAnchor="middle">Start</text>
          {/* Forward arrow */}
          {d1 > 0 && <line x1="50" y1="28" x2={50 + d1 * 18} y2="28" stroke="#4dff91" strokeWidth="2.5" markerEnd="url(#kinArrGreen)" />}
          {/* Backward arrow */}
          {d2 > 0 && <line x1={50 + d1 * 18} y1="42" x2={50 + (d1 - d2) * 18} y2="42" stroke="#ff6644" strokeWidth="2.5" markerEnd="url(#kinArrRed)" />}
          {/* Final position */}
          <circle cx={50 + totalDisplacement * 18} cy="35" r="6" fill="#00d4ff" />
          <text x={50 + totalDisplacement * 18} y="60" fill="#00d4ff" fontSize="9" textAnchor="middle">
            {lang === 'de' ? 'Ende' : 'End'}
          </text>
          <defs>
            <marker id="kinArrGreen" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#4dff91" /></marker>
            <marker id="kinArrRed" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#ff6644" /></marker>
          </defs>
        </svg>
        <div className="kin-interactive-results">
          <span><T en="Distance" de="Weg" /> = d1 + d2 = <strong>{totalDistance} m</strong></span>
          <span><T en="Displacement" de="Verschiebung" /> = d1 - d2 = <strong>{totalDisplacement > 0 ? '+' : ''}{totalDisplacement} m</strong></span>
        </div>
      </div>

      <div className="kin-key-formula">
        <h4><T en="Key Formula" de="Wichtige Formel" /></h4>
        <div className="kin-formula-big">
          <span className="kin-var-v">v</span> = <span className="kin-var-s">{'\u0394'}s</span> / <span className="kin-var-t">{'\u0394'}t</span>
        </div>
        <div className="kin-formula-legend">
          <span><span className="kin-var-v">v</span> = {lang === 'de' ? 'Geschwindigkeit' : 'velocity'} (m/s)</span>
          <span><span className="kin-var-s">{'\u0394'}s</span> = {lang === 'de' ? 'Verschiebung' : 'displacement'} (m)</span>
          <span><span className="kin-var-t">{'\u0394'}t</span> = {lang === 'de' ? 'Zeitintervall' : 'time interval'} (s)</span>
        </div>
      </div>

      <div className="kin-takeaway">
        <strong>{lang === 'de' ? 'Wichtigste Erkenntnisse' : 'Key Takeaways'}</strong>
        <ul>
          <li><T en="Speed = distance / time (scalar, always positive)." de="Schnelligkeit = Weg / Zeit (Skalar, immer positiv)." /></li>
          <li><T en="Velocity = displacement / time (vector, can be negative)." de="Geschwindigkeit = Verschiebung / Zeit (Vektor, kann negativ sein)." /></li>
          <li><T en="Average speed and average velocity can differ greatly for non-straight paths." de="Durchschnittsschnelligkeit und Durchschnittsgeschwindigkeit koennen bei nicht-geraden Wegen stark abweichen." /></li>
        </ul>
      </div>

      <div className="kin-mistake">
        <strong>{'\u26A0'} {lang === 'de' ? 'Haeufiger Fehler' : 'Common Mistake'}</strong>
        <p>
          <T
            en="v = 0 does NOT mean the object never moved. It means the object's velocity at that instant is zero. A ball thrown upward has v = 0 at its peak, but it was clearly moving before and will move after. Similarly, an average velocity of zero means the object returned to its starting position — not that it stayed still."
            de="v = 0 heisst NICHT, dass das Objekt nie bewegt wurde. Es bedeutet, dass die Geschwindigkeit des Objekts in diesem Moment null ist. Ein nach oben geworfener Ball hat v = 0 am hoechsten Punkt, aber er hat sich vorher bewegt und wird sich danach bewegen. Ebenso bedeutet eine Durchschnittsgeschwindigkeit von null, dass das Objekt zu seinem Startpunkt zurueckgekehrt ist — nicht, dass es still stand."
          />
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 3 — Acceleration
   ═══════════════════════════════════════════════════════════════════════ */

function AccelerationSection() {
  const { lang } = useLang();
  const svgRef = useRef<SVGSVGElement>(null);
  const [vtPoints, setVtPoints] = useState<{ t: number; v: number }[]>([
    { t: 0, v: 0 },
    { t: 2, v: 10 },
    { t: 4, v: 10 },
    { t: 6, v: 0 },
  ]);

  const svgW = 460;
  const svgH = 200;
  const pad = 50;
  const maxT = 8;
  const maxV = 20;

  const toSvg = (t: number, v: number) => ({
    x: pad + (t / maxT) * (svgW - 2 * pad),
    y: svgH - pad - (v / maxV) * (svgH - 2 * pad),
  });

  const fromSvg = (_sx: number, sy: number) => ({
    t: Math.max(0, Math.min(maxT, ((_sx - pad) / (svgW - 2 * pad)) * maxT)),
    v: Math.max(0, Math.min(maxV, ((svgH - pad - sy) / (svgH - 2 * pad)) * maxV)),
  });

  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const handlePointerDown = useCallback((idx: number) => {
    setDragIdx(idx);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (dragIdx === null || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * svgW;
      const sy = ((e.clientY - rect.top) / rect.height) * svgH;
      const { t, v } = fromSvg(sx, sy);
      setVtPoints((prev) => {
        const next = [...prev];
        next[dragIdx] = { t: Math.round(t * 10) / 10, v: Math.round(v * 10) / 10 };
        return next;
      });
    },
    [dragIdx],
  );

  const handlePointerUp = useCallback(() => setDragIdx(null), []);

  // Compute acceleration segments
  const accSegments: { t1: number; t2: number; a: number }[] = [];
  for (let i = 0; i < vtPoints.length - 1; i++) {
    const dt = vtPoints[i + 1].t - vtPoints[i].t;
    const dv = vtPoints[i + 1].v - vtPoints[i].v;
    accSegments.push({ t1: vtPoints[i].t, t2: vtPoints[i + 1].t, a: dt !== 0 ? dv / dt : 0 });
  }

  const pathD = vtPoints
    .map((p, i) => {
      const { x, y } = toSvg(p.t, p.v);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="kin-card">
      <h2 className="kin-card-title">
        <span className="kin-card-num">3</span>
        <T en="Acceleration" de="Beschleunigung" />
      </h2>

      <p className="kin-card-text">
        <T
          en="Having explored velocity, we now ask: what happens when velocity itself changes? The answer leads us to acceleration, which is the rate of change of velocity over time. When velocity increases, acceleration is positive. When velocity decreases (deceleration), acceleration is negative."
          de="Nachdem wir die Geschwindigkeit untersucht haben, fragen wir nun: Was passiert, wenn sich die Geschwindigkeit selbst aendert? Die Antwort fuehrt uns zur Beschleunigung, die die Aenderungsrate der Geschwindigkeit ueber die Zeit ist. Wenn die Geschwindigkeit zunimmt, ist die Beschleunigung positiv. Wenn die Geschwindigkeit abnimmt (Verzoegerung), ist die Beschleunigung negativ."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="Acceleration is itself a vector quantity, measured in meters per second squared (m/s^2). This unit may seem abstract at first, but it has a concrete meaning: it tells you how many meters per second the velocity changes each second. If a car has an acceleration of 3 m/s^2, then every second its velocity increases by 3 m/s. After 1 second it might be going 3 m/s, after 2 seconds 6 m/s, after 3 seconds 9 m/s, and so on — as long as the acceleration remains constant."
          de="Beschleunigung ist selbst eine vektorielle Groesse, gemessen in Metern pro Sekunde zum Quadrat (m/s^2). Diese Einheit mag zunaechst abstrakt erscheinen, hat aber eine konkrete Bedeutung: Sie sagt dir, um wie viele Meter pro Sekunde sich die Geschwindigkeit jede Sekunde aendert. Wenn ein Auto eine Beschleunigung von 3 m/s^2 hat, dann nimmt seine Geschwindigkeit jede Sekunde um 3 m/s zu. Nach 1 Sekunde koennte es 3 m/s schnell sein, nach 2 Sekunden 6 m/s, nach 3 Sekunden 9 m/s, und so weiter — solange die Beschleunigung konstant bleibt."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="It is important to understand that acceleration and velocity do not need to point in the same direction. When you throw a ball upward, the ball moves upward (positive velocity), but gravity pulls it downward (negative acceleration). This is what causes the ball to slow down, momentarily stop at its peak, and then speed up as it falls back down. The acceleration due to gravity never changes direction during this entire process — only the velocity does."
          de="Es ist wichtig zu verstehen, dass Beschleunigung und Geschwindigkeit nicht in die gleiche Richtung zeigen muessen. Wenn du einen Ball nach oben wirfst, bewegt sich der Ball nach oben (positive Geschwindigkeit), aber die Schwerkraft zieht ihn nach unten (negative Beschleunigung). Das bewirkt, dass der Ball langsamer wird, am hoechsten Punkt kurz stehen bleibt und dann beim Herunterfallen wieder schneller wird. Die Erdbeschleunigung aendert waehrend dieses gesamten Vorgangs nie ihre Richtung — nur die Geschwindigkeit tut das."
        />
      </p>

      <div className="kin-key-formula">
        <div className="kin-formula-big">
          <span className="kin-var-a">a</span> = <span className="kin-var-v">{'\u0394'}v</span> / <span className="kin-var-t">{'\u0394'}t</span>
        </div>
        <div className="kin-formula-legend">
          <span><span className="kin-var-a">a</span> = {lang === 'de' ? 'Beschleunigung' : 'acceleration'} (m/s{'\u00B2'})</span>
          <span><span className="kin-var-v">{'\u0394'}v</span> = {lang === 'de' ? 'Geschwindigkeitsaenderung' : 'change in velocity'} (m/s)</span>
          <span><span className="kin-var-t">{'\u0394'}t</span> = {lang === 'de' ? 'Zeitintervall' : 'time interval'} (s)</span>
        </div>
      </div>

      <div className="kin-concept-box">
        <h4><T en="Everyday Examples" de="Alltagsbeispiele" /></h4>
        <ul className="kin-example-list">
          <li><T en="Car braking: velocity decreases, so a < 0" de="Auto bremst: Geschwindigkeit nimmt ab, also a < 0" /></li>
          <li><T en="Elevator starting upward: velocity increases from 0, so a > 0" de="Aufzug faehrt nach oben los: Geschwindigkeit nimmt von 0 zu, also a > 0" /></li>
          <li><T en="Dropping a ball: gravity accelerates it at ~9.81 m/s² downward" de="Ball fallen lassen: Schwerkraft beschleunigt ihn mit ~9,81 m/s² nach unten" /></li>
        </ul>
      </div>

      <div className="kin-interactive-box">
        <h4><T en="Interactive: Drag points on the v-t graph" de="Interaktiv: Ziehe Punkte im v-t Graphen" /></h4>
        <p className="kin-card-text" style={{ marginBottom: 8 }}>
          <T en="The slope of the v-t graph = acceleration" de="Die Steigung des v-t Graphen = Beschleunigung" />
        </p>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="kin-vt-svg"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* Grid */}
          {Array.from({ length: 9 }, (_, i) => i).map((i) => {
            const { x } = toSvg(i, 0);
            return <line key={`gx${i}`} x1={x} y1={pad} x2={x} y2={svgH - pad} stroke="#1a1a30" strokeWidth="1" />;
          })}
          {Array.from({ length: 5 }, (_, i) => i * 5).map((v) => {
            const { y } = toSvg(0, v);
            return <line key={`gy${v}`} x1={pad} y1={y} x2={svgW - pad} y2={y} stroke="#1a1a30" strokeWidth="1" />;
          })}
          {/* Axes */}
          <line x1={pad} y1={svgH - pad} x2={svgW - pad} y2={svgH - pad} stroke="#2a2a4a" strokeWidth="2" />
          <line x1={pad} y1={pad} x2={pad} y2={svgH - pad} stroke="#2a2a4a" strokeWidth="2" />
          <text x={svgW / 2} y={svgH - 8} fill="#888" fontSize="10" textAnchor="middle">t (s)</text>
          <text x={12} y={svgH / 2} fill="#888" fontSize="10" textAnchor="middle" transform={`rotate(-90,12,${svgH / 2})`}>v (m/s)</text>
          {/* Tick labels */}
          {Array.from({ length: 9 }, (_, i) => i).map((i) => {
            const { x } = toSvg(i, 0);
            return <text key={`tl${i}`} x={x} y={svgH - pad + 16} fill="#666" fontSize="9" textAnchor="middle">{i}</text>;
          })}
          {Array.from({ length: 5 }, (_, i) => i * 5).map((v) => {
            const { y } = toSvg(0, v);
            return <text key={`vl${v}`} x={pad - 8} y={y + 3} fill="#666" fontSize="9" textAnchor="end">{v}</text>;
          })}
          {/* Filled area under curve */}
          {vtPoints.length > 1 && (
            <path
              d={`${pathD} L${toSvg(vtPoints[vtPoints.length - 1].t, 0).x},${toSvg(0, 0).y} L${toSvg(vtPoints[0].t, 0).x},${toSvg(0, 0).y} Z`}
              fill="#00d4ff"
              opacity="0.08"
            />
          )}
          {/* Line */}
          <path d={pathD} fill="none" stroke="#00d4ff" strokeWidth="2.5" />
          {/* Draggable points */}
          {vtPoints.map((p, i) => {
            const { x, y } = toSvg(p.t, p.v);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="7"
                fill="#00d4ff"
                stroke="#fff"
                strokeWidth="2"
                style={{ cursor: 'grab' }}
                onPointerDown={() => handlePointerDown(i)}
              />
            );
          })}
        </svg>
        <div className="kin-acc-segments">
          {accSegments.map((seg, i) => (
            <div key={i} className="kin-acc-seg">
              <span>t = {seg.t1.toFixed(1)}s {'\u2192'} {seg.t2.toFixed(1)}s</span>
              <span style={{ color: seg.a > 0.01 ? '#4dff91' : seg.a < -0.01 ? '#ff6644' : '#888' }}>
                a = <strong>{seg.a.toFixed(2)} m/s{'\u00B2'}</strong>
                {seg.a > 0.01 ? ` (${lang === 'de' ? 'beschleunigt' : 'speeding up'})` :
                  seg.a < -0.01 ? ` (${lang === 'de' ? 'bremst' : 'slowing down'})` :
                  ` (${lang === 'de' ? 'konstant' : 'constant'})`}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="kin-takeaway">
        <strong>{lang === 'de' ? 'Wichtigste Erkenntnisse' : 'Key Takeaways'}</strong>
        <ul>
          <li><T en="Acceleration is the rate of change of velocity (not speed)." de="Beschleunigung ist die Aenderungsrate der Geschwindigkeit (nicht der Schnelligkeit)." /></li>
          <li><T en="Negative acceleration means velocity is decreasing, not necessarily that the object moves backward." de="Negative Beschleunigung bedeutet, dass die Geschwindigkeit abnimmt, nicht unbedingt, dass sich das Objekt rueckwaerts bewegt." /></li>
          <li><T en="The slope of a v-t graph gives acceleration; the area under a v-t graph gives displacement." de="Die Steigung eines v-t Graphen gibt die Beschleunigung; die Flaeche unter einem v-t Graphen gibt die Verschiebung." /></li>
        </ul>
      </div>

      <div className="kin-mistake">
        <strong>{'\u26A0'} {lang === 'de' ? 'Haeufiger Fehler' : 'Common Mistake'}</strong>
        <p>
          <T
            en="a = 0 means constant velocity, NOT that the object is stationary. An object cruising at 100 km/h on a highway has a = 0 because its velocity is not changing. Zero acceleration simply means no change in velocity — the object could be at rest or moving at any constant speed."
            de="a = 0 heisst konstante Geschwindigkeit, NICHT Stillstand. Ein Objekt, das mit 100 km/h auf der Autobahn faehrt, hat a = 0, weil sich seine Geschwindigkeit nicht aendert. Null Beschleunigung bedeutet einfach keine Aenderung der Geschwindigkeit — das Objekt koennte ruhen oder sich mit jeder konstanten Geschwindigkeit bewegen."
          />
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 4 — SUVAT Equations
   ═══════════════════════════════════════════════════════════════════════ */

function SUVATSection() {
  const { lang } = useLang();

  const equations = [
    {
      formula: 'v = u + at',
      name_en: '1st equation: Final velocity',
      name_de: '1. Gleichung: Endgeschwindigkeit',
      derivation_en: 'From the definition a = (v - u) / t, we rearrange to get v = u + at. This tells us: final velocity = initial velocity + (acceleration x time).',
      derivation_de: 'Aus der Definition a = (v - u) / t formen wir um zu v = u + at. Das sagt uns: Endgeschwindigkeit = Anfangsgeschwindigkeit + (Beschleunigung x Zeit).',
      vars: ['v', 'u', 'a', 't'],
      missing: 's',
    },
    {
      formula: 's = ut + \u00BDat\u00B2',
      name_en: '2nd equation: Displacement (with time)',
      name_de: '2. Gleichung: Verschiebung (mit Zeit)',
      derivation_en: 'Displacement = area under v-t graph. With constant acceleration, v-t is a straight line from u to v. Area = rectangle (ut) + triangle (\u00BDat\u00B2).',
      derivation_de: 'Verschiebung = Flaeche unter dem v-t Graphen. Bei konstanter Beschleunigung ist v-t eine Gerade von u nach v. Flaeche = Rechteck (ut) + Dreieck (\u00BDat\u00B2).',
      vars: ['s', 'u', 'a', 't'],
      missing: 'v',
    },
    {
      formula: 'v\u00B2 = u\u00B2 + 2as',
      name_en: '3rd equation: No time needed',
      name_de: '3. Gleichung: Ohne Zeit',
      derivation_en: 'From eq.1: t = (v-u)/a. Substitute into eq.2: s = u(v-u)/a + \u00BDa((v-u)/a)\u00B2. Simplify to get v\u00B2 = u\u00B2 + 2as. Useful when time is unknown.',
      derivation_de: 'Aus Gl.1: t = (v-u)/a. In Gl.2 einsetzen: s = u(v-u)/a + \u00BDa((v-u)/a)\u00B2. Vereinfacht ergibt sich v\u00B2 = u\u00B2 + 2as. Nuetzlich wenn die Zeit unbekannt ist.',
      vars: ['v', 'u', 'a', 's'],
      missing: 't',
    },
    {
      formula: 's = \u00BD(u + v)t',
      name_en: '4th equation: Average velocity',
      name_de: '4. Gleichung: Mittlere Geschwindigkeit',
      derivation_en: 'With constant acceleration, average velocity = (u + v) / 2. Displacement = average velocity x time = \u00BD(u + v)t.',
      derivation_de: 'Bei konstanter Beschleunigung ist die mittlere Geschwindigkeit = (u + v) / 2. Verschiebung = mittlere Geschwindigkeit x Zeit = \u00BD(u + v)t.',
      vars: ['s', 'u', 'v', 't'],
      missing: 'a',
    },
    {
      formula: 's = vt - \u00BDat\u00B2',
      name_en: '5th equation: Alternative form',
      name_de: '5. Gleichung: Alternative Form',
      derivation_en: 'From eq.1: u = v - at. Substitute into eq.2: s = (v - at)t + \u00BDat\u00B2 = vt - at\u00B2 + \u00BDat\u00B2 = vt - \u00BDat\u00B2.',
      derivation_de: 'Aus Gl.1: u = v - at. In Gl.2 einsetzen: s = (v - at)t + \u00BDat\u00B2 = vt - at\u00B2 + \u00BDat\u00B2 = vt - \u00BDat\u00B2.',
      vars: ['s', 'v', 'a', 't'],
      missing: 'u',
    },
  ];

  const varColors: Record<string, string> = {
    s: '#ffd93d',
    u: '#4dff91',
    v: '#00d4ff',
    a: '#ff6644',
    t: '#cc77ff',
  };

  const varLabels: Record<string, { en: string; de: string }> = {
    s: { en: 'Displacement (m)', de: 'Verschiebung (m)' },
    u: { en: 'Initial velocity (m/s)', de: 'Anfangsgeschw. (m/s)' },
    v: { en: 'Final velocity (m/s)', de: 'Endgeschw. (m/s)' },
    a: { en: 'Acceleration (m/s\u00B2)', de: 'Beschleunigung (m/s\u00B2)' },
    t: { en: 'Time (s)', de: 'Zeit (s)' },
  };

  // SUVAT solver
  const [inputs, setInputs] = useState<Record<string, string>>({ s: '', u: '', v: '', a: '', t: '' });
  const [solverResult, setSolverResult] = useState<string>('');

  function solve() {
    const known: Record<string, number> = {};
    const unknownKeys: string[] = [];
    for (const k of ['s', 'u', 'v', 'a', 't']) {
      if (inputs[k] !== '' && !isNaN(Number(inputs[k]))) {
        known[k] = Number(inputs[k]);
      } else {
        unknownKeys.push(k);
      }
    }
    if (Object.keys(known).length < 3) {
      setSolverResult(lang === 'de' ? 'Bitte mindestens 3 Werte eingeben.' : 'Please enter at least 3 values.');
      return;
    }
    const results: string[] = [];
    try {
      if (unknownKeys.includes('v') && 'u' in known && 'a' in known && 't' in known) {
        const val = known.u + known.a * known.t;
        results.push(`v = ${val.toFixed(4)} m/s`);
      }
      if (unknownKeys.includes('s') && 'u' in known && 'a' in known && 't' in known) {
        const val = known.u * known.t + 0.5 * known.a * known.t * known.t;
        results.push(`s = ${val.toFixed(4)} m`);
      }
      if (unknownKeys.includes('s') && 'u' in known && 'v' in known && 't' in known) {
        const val = 0.5 * (known.u + known.v) * known.t;
        results.push(`s = ${val.toFixed(4)} m`);
      }
      if (unknownKeys.includes('t') && 'u' in known && 'v' in known && 'a' in known && known.a !== 0) {
        const val = (known.v - known.u) / known.a;
        results.push(`t = ${val.toFixed(4)} s`);
      }
      if (unknownKeys.includes('a') && 'u' in known && 'v' in known && 't' in known && known.t !== 0) {
        const val = (known.v - known.u) / known.t;
        results.push(`a = ${val.toFixed(4)} m/s\u00B2`);
      }
      if (unknownKeys.includes('u') && 'v' in known && 'a' in known && 't' in known) {
        const val = known.v - known.a * known.t;
        results.push(`u = ${val.toFixed(4)} m/s`);
      }
      if (unknownKeys.includes('v') && 'u' in known && 'a' in known && 's' in known) {
        const val2 = known.u * known.u + 2 * known.a * known.s;
        if (val2 >= 0) results.push(`v = ${Math.sqrt(val2).toFixed(4)} m/s`);
      }
      if (unknownKeys.includes('s') && 'v' in known && 'a' in known && 't' in known) {
        const val = known.v * known.t - 0.5 * known.a * known.t * known.t;
        results.push(`s = ${val.toFixed(4)} m`);
      }
      if (results.length === 0) {
        setSolverResult(lang === 'de' ? 'Konnte nicht loesen. Pruefe die Eingaben.' : 'Could not solve. Check inputs.');
      } else {
        const unique = [...new Set(results)];
        setSolverResult(unique.join('  |  '));
      }
    } catch {
      setSolverResult(lang === 'de' ? 'Fehler beim Berechnen.' : 'Error computing.');
    }
  }

  return (
    <div className="kin-card">
      <h2 className="kin-card-title">
        <span className="kin-card-num">4</span>
        <T en="The 5 Kinematic Equations (SUVAT)" de="Die 5 kinematischen Gleichungen (SUVAT)" />
      </h2>

      <p className="kin-card-text">
        <T
          en="With the concepts of displacement, velocity, and acceleration firmly in hand, we can now derive a powerful set of equations that tie them all together. These five equations describe motion with constant acceleration. Each equation connects four of the five SUVAT variables. If you know any three, you can find the other two."
          de="Mit den Konzepten von Verschiebung, Geschwindigkeit und Beschleunigung fest im Griff, koennen wir nun einen leistungsstarken Satz von Gleichungen ableiten, die sie alle miteinander verbinden. Diese fuenf Gleichungen beschreiben Bewegung mit konstanter Beschleunigung. Jede Gleichung verbindet vier der fuenf SUVAT-Variablen. Wenn du drei kennst, kannst du die anderen zwei berechnen."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="The acronym SUVAT stands for the five kinematic variables: s (displacement), u (initial velocity), v (final velocity), a (acceleration), and t (time). These equations are not five independent laws of nature — they are all derived from just two fundamental ideas: the definition of acceleration and the relationship between displacement and velocity. Any one of these equations can be obtained from the others by algebraic manipulation. The reason we keep all five is convenience: depending on what information you have, one equation may be much more useful than the others."
          de="Das Akronym SUVAT steht fuer die fuenf kinematischen Variablen: s (Verschiebung), u (Anfangsgeschwindigkeit), v (Endgeschwindigkeit), a (Beschleunigung) und t (Zeit). Diese Gleichungen sind nicht fuenf unabhaengige Naturgesetze — sie sind alle aus nur zwei grundlegenden Ideen abgeleitet: der Definition der Beschleunigung und der Beziehung zwischen Verschiebung und Geschwindigkeit. Jede dieser Gleichungen kann aus den anderen durch algebraische Umformung gewonnen werden. Der Grund, warum wir alle fuenf behalten, ist Bequemlichkeit: Je nachdem, welche Informationen du hast, kann eine Gleichung viel nuetzlicher sein als die anderen."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="When solving problems, follow this strategy: (1) list all known quantities, (2) identify what you need to find, (3) choose the equation that contains your known variables and the unknown, (4) substitute and solve. If the problem involves multiple phases of motion (e.g. acceleration then braking), apply the equations separately to each phase, using the final conditions of one phase as the initial conditions of the next."
          de="Beim Loesen von Aufgaben folge dieser Strategie: (1) liste alle bekannten Groessen auf, (2) identifiziere, was du finden musst, (3) waehle die Gleichung, die deine bekannten Variablen und die Unbekannte enthaelt, (4) setze ein und loese. Wenn die Aufgabe mehrere Bewegungsphasen umfasst (z.B. Beschleunigung dann Bremsen), wende die Gleichungen separat auf jede Phase an, wobei die Endbedingungen einer Phase die Anfangsbedingungen der naechsten sind."
        />
      </p>

      <div className="kin-suvat-legend">
        {Object.entries(varLabels).map(([k, lbl]) => (
          <span key={k} className="kin-suvat-var" style={{ color: varColors[k] }}>
            <strong>{k}</strong> = {lang === 'de' ? lbl.de : lbl.en}
          </span>
        ))}
      </div>

      <div className="kin-equations-list">
        {equations.map((eq, i) => (
          <div key={i} className="kin-equation-card">
            <div className="kin-eq-header">
              <span className="kin-eq-number">{i + 1}</span>
              <h4>{lang === 'de' ? eq.name_de : eq.name_en}</h4>
            </div>
            <div className="kin-eq-formula">{eq.formula}</div>
            <p className="kin-card-text kin-eq-derivation">
              {lang === 'de' ? eq.derivation_de : eq.derivation_en}
            </p>
            <div className="kin-eq-vars">
              {eq.vars.map((v) => (
                <span key={v} className="kin-eq-var-tag" style={{ color: varColors[v], borderColor: `${varColors[v]}44` }}>{v}</span>
              ))}
              <span className="kin-eq-missing">
                <T en="missing:" de="fehlt:" /> <span style={{ color: varColors[eq.missing] }}>{eq.missing}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="kin-interactive-box">
        <h4><T en="SUVAT Solver: Enter 3 values, calculate the rest" de="SUVAT-Rechner: 3 Werte eingeben, Rest berechnen" /></h4>
        <div className="kin-solver-fields">
          {['s', 'u', 'v', 'a', 't'].map((k) => (
            <label key={k} style={{ color: varColors[k] }}>
              {k} ({lang === 'de' ? varLabels[k].de.split('(')[0].trim() : varLabels[k].en.split('(')[0].trim()})
              <input
                type="number"
                value={inputs[k]}
                onChange={(e) => setInputs((p) => ({ ...p, [k]: e.target.value }))}
                placeholder={lang === 'de' ? 'leer = unbekannt' : 'empty = unknown'}
                className="kin-solver-input"
                style={{ borderColor: `${varColors[k]}44` }}
              />
            </label>
          ))}
        </div>
        <div className="kin-solver-actions">
          <button className="kin-solve-btn" onClick={solve}>
            <T en="Solve" de="Berechnen" />
          </button>
          <button className="kin-clear-btn" onClick={() => { setInputs({ s: '', u: '', v: '', a: '', t: '' }); setSolverResult(''); }}>
            <T en="Clear" de="Loeschen" />
          </button>
        </div>
        {solverResult && (
          <div className="kin-solver-result">{solverResult}</div>
        )}
      </div>

      <div className="kin-takeaway">
        <strong>{lang === 'de' ? 'Wichtigste Erkenntnisse' : 'Key Takeaways'}</strong>
        <ul>
          <li><T en="Five equations, five variables (s, u, v, a, t) — each equation omits one variable." de="Fuenf Gleichungen, fuenf Variablen (s, u, v, a, t) — jede Gleichung laesst eine Variable aus." /></li>
          <li><T en="Know 3 variables, find the other 2." de="Kenne 3 Variablen, finde die anderen 2." /></li>
          <li><T en="Strategy: list knowns, identify unknowns, pick the right equation." de="Strategie: Bekannte auflisten, Unbekannte identifizieren, die richtige Gleichung waehlen." /></li>
        </ul>
      </div>

      <div className="kin-mistake">
        <strong>{'\u26A0'} {lang === 'de' ? 'Haeufiger Fehler' : 'Common Mistake'}</strong>
        <p>
          <T
            en="SUVAT equations ONLY work for constant acceleration. If the acceleration changes over time (e.g. a car gradually pressing the gas harder), you cannot use these equations directly. In such cases you would need calculus-based kinematics. Always check that 'a' is constant before applying SUVAT."
            de="SUVAT-Gleichungen gelten NUR bei konstanter Beschleunigung. Wenn sich die Beschleunigung ueber die Zeit aendert (z.B. ein Auto, das das Gas allmaehlich staerker drueckt), kannst du diese Gleichungen nicht direkt verwenden. In solchen Faellen brauchst du Analysis-basierte Kinematik. Pruefe immer, ob 'a' konstant ist, bevor du SUVAT anwendest."
          />
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 5 — Motion Graphs
   ═══════════════════════════════════════════════════════════════════════ */

function MotionGraphsSection() {
  const { lang } = useLang();
  const svgRef = useRef<SVGSVGElement>(null);

  // User draws a v-t graph by dragging points
  const [vtPts, setVtPts] = useState<number[]>([0, 5, 10, 10, 10, 5, 0, -5, -5, 0]);
  const numPts = vtPts.length;
  const tMax = numPts - 1;
  const vMax = 15;
  const svgW = 460;
  const svgH = 160;
  const pad = 45;

  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const toSvg = (t: number, v: number) => ({
    x: pad + (t / tMax) * (svgW - 2 * pad),
    y: svgH / 2 - (v / vMax) * (svgH / 2 - pad / 2),
  });

  // Compute s-t by integrating v-t (trapezoidal)
  const sPts: number[] = [0];
  for (let i = 1; i < numPts; i++) {
    sPts.push(sPts[i - 1] + 0.5 * (vtPts[i - 1] + vtPts[i]) * 1);
  }

  // Compute a-t by differentiating v-t
  const aPts: number[] = [];
  for (let i = 0; i < numPts; i++) {
    if (i === 0) aPts.push(vtPts[1] - vtPts[0]);
    else if (i === numPts - 1) aPts.push(vtPts[i] - vtPts[i - 1]);
    else aPts.push((vtPts[i + 1] - vtPts[i - 1]) / 2);
  }

  const sMax = Math.max(Math.abs(Math.min(...sPts)), Math.abs(Math.max(...sPts)), 1);
  const aMax = Math.max(Math.abs(Math.min(...aPts)), Math.abs(Math.max(...aPts)), 1);

  function buildPath(data: number[], maxVal: number, h: number): string {
    return data
      .map((v, i) => {
        const x = pad + (i / tMax) * (svgW - 2 * pad);
        const y = h / 2 - (v / maxVal) * (h / 2 - pad / 2);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (dragIdx === null || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const sy = ((e.clientY - rect.top) / rect.height) * svgH;
      const v = ((svgH / 2 - sy) / (svgH / 2 - pad / 2)) * vMax;
      const clamped = Math.max(-vMax, Math.min(vMax, Math.round(v * 2) / 2));
      setVtPts((prev) => {
        const next = [...prev];
        next[dragIdx] = clamped;
        return next;
      });
    },
    [dragIdx],
  );

  function renderMiniGraph(title: string, data: number[], maxVal: number, color: string, yLabel: string) {
    const h = 120;
    const tickCount = 5;
    return (
      <div className="kin-mini-graph">
        <h4 style={{ color }}>{title}</h4>
        <svg viewBox={`0 0 ${svgW} ${h}`} className="kin-mini-graph-svg">
          {/* Axes */}
          <line x1={pad} y1={h / 2} x2={svgW - pad} y2={h / 2} stroke="#2a2a4a" strokeWidth="1" />
          <line x1={pad} y1={pad / 2} x2={pad} y2={h - pad / 2} stroke="#2a2a4a" strokeWidth="1" />
          {/* Y-axis label */}
          <text x={8} y={h / 2} fill="#888" fontSize="8" textAnchor="middle" transform={`rotate(-90,8,${h / 2})`}>{yLabel}</text>
          {/* X-axis label */}
          <text x={svgW / 2} y={h - 2} fill="#888" fontSize="8" textAnchor="middle">t / s</text>
          {/* X-axis tick marks */}
          {Array.from({ length: tMax + 1 }, (_, i) => i).filter((_, idx) => idx % 2 === 0).map((i) => {
            const x = pad + (i / tMax) * (svgW - 2 * pad);
            return (
              <g key={`xt${i}`}>
                <line x1={x} y1={h / 2 - 3} x2={x} y2={h / 2 + 3} stroke="#444" strokeWidth="1" />
                <text x={x} y={h / 2 + 12} fill="#666" fontSize="7" textAnchor="middle">{i}</text>
              </g>
            );
          })}
          {/* Y-axis tick marks */}
          {Array.from({ length: tickCount }, (_, i) => {
            const val = maxVal * (1 - 2 * i / (tickCount - 1));
            const y = h / 2 - (val / maxVal) * (h / 2 - pad / 2);
            return (
              <g key={`yt${i}`}>
                <line x1={pad - 3} y1={y} x2={pad + 3} y2={y} stroke="#444" strokeWidth="1" />
                <text x={pad - 6} y={y + 3} fill="#666" fontSize="7" textAnchor="end">{val.toFixed(val === 0 ? 0 : 1)}</text>
              </g>
            );
          })}
          {/* Data line */}
          <path d={buildPath(data, maxVal, h)} fill="none" stroke={color} strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="kin-card">
      <h2 className="kin-card-title">
        <span className="kin-card-num">5</span>
        <T en="Motion Graphs" de="Bewegungs-Graphen" />
      </h2>

      <p className="kin-card-text">
        <T
          en="Beyond equations, one of the most powerful tools for understanding motion is graphical analysis. The three motion graphs (s-t, v-t, a-t) are deeply connected. The slope of s-t gives v. The slope of v-t gives a. The area under v-t gives s."
          de="Neben Gleichungen ist die grafische Analyse eines der maechtigsten Werkzeuge zum Verstaendnis von Bewegung. Die drei Bewegungsgraphen (s-t, v-t, a-t) sind eng verbunden. Die Steigung von s-t ergibt v. Die Steigung von v-t ergibt a. Die Flaeche unter v-t ergibt s."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="Reading motion graphs is a critical skill. On a displacement-time (s-t) graph, a straight line indicates constant velocity (the steeper the line, the faster the object). A curved line means the velocity is changing, i.e. the object is accelerating. A horizontal line means the object is stationary. On a velocity-time (v-t) graph, a horizontal line means constant velocity (zero acceleration), a line sloping upward means positive acceleration, and a line sloping downward means deceleration. The area between the v-t curve and the time axis represents displacement — area above the axis is positive displacement, and area below is negative."
          de="Das Lesen von Bewegungsgraphen ist eine entscheidende Faehigkeit. In einem Weg-Zeit-Diagramm (s-t) zeigt eine gerade Linie konstante Geschwindigkeit an (je steiler die Linie, desto schneller das Objekt). Eine gekruemmte Linie bedeutet, dass sich die Geschwindigkeit aendert, d.h. das Objekt beschleunigt. Eine horizontale Linie bedeutet, dass das Objekt stillsteht. In einem Geschwindigkeits-Zeit-Diagramm (v-t) bedeutet eine horizontale Linie konstante Geschwindigkeit (null Beschleunigung), eine nach oben geneigte Linie positive Beschleunigung und eine nach unten geneigte Linie Verzoegerung. Die Flaeche zwischen der v-t Kurve und der Zeitachse stellt die Verschiebung dar — Flaeche ueber der Achse ist positive Verschiebung, und Flaeche darunter ist negativ."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="The mathematical connection between these graphs is calculus in disguise. Velocity is the derivative of displacement with respect to time (v = ds/dt), and acceleration is the derivative of velocity with respect to time (a = dv/dt). Conversely, displacement is the integral of velocity over time, and velocity is the integral of acceleration over time. Even without formal calculus, you can use slopes and areas to move between graphs — this is one of the most tested skills in physics exams."
          de="Die mathematische Verbindung zwischen diesen Graphen ist verkappte Analysis. Geschwindigkeit ist die Ableitung der Verschiebung nach der Zeit (v = ds/dt), und Beschleunigung ist die Ableitung der Geschwindigkeit nach der Zeit (a = dv/dt). Umgekehrt ist die Verschiebung das Integral der Geschwindigkeit ueber die Zeit, und die Geschwindigkeit ist das Integral der Beschleunigung ueber die Zeit. Auch ohne formale Analysis kannst du Steigungen und Flaechen verwenden, um zwischen den Graphen zu wechseln — das ist eine der am haeufigsten geprueften Faehigkeiten in Physikpruefungen."
        />
      </p>

      <div className="kin-concept-box">
        <h4><T en="Key Relationships" de="Wichtige Zusammenhaenge" /></h4>
        <div className="kin-graph-relations">
          <FormulaBadge color="#ffd93d">{lang === 'de' ? 'Steigung' : 'slope'} s-t = v</FormulaBadge>
          <FormulaBadge color="#00d4ff">{lang === 'de' ? 'Steigung' : 'slope'} v-t = a</FormulaBadge>
          <FormulaBadge color="#4dff91">{lang === 'de' ? 'Flaeche unter' : 'area under'} v-t = s</FormulaBadge>
        </div>
      </div>

      <div className="kin-interactive-box">
        <h4><T en="Draw in the v-t graph (drag points) and watch s-t and a-t update" de="Zeichne im v-t Graphen (ziehe Punkte) und beobachte wie s-t und a-t sich anpassen" /></h4>

        <div className="kin-mini-graph">
          <h4 style={{ color: '#00d4ff' }}>v-t {lang === 'de' ? 'Graph (ziehbar)' : 'Graph (draggable)'}</h4>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="kin-mini-graph-svg kin-draggable"
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDragIdx(null)}
            onPointerLeave={() => setDragIdx(null)}
          >
            {/* Axes */}
            <line x1={pad} y1={svgH / 2} x2={svgW - pad} y2={svgH / 2} stroke="#2a2a4a" strokeWidth="1" />
            <line x1={pad} y1={pad / 2} x2={pad} y2={svgH - pad / 2} stroke="#2a2a4a" strokeWidth="1" />
            {/* Axis labels */}
            <text x={svgW / 2} y={svgH - 4} fill="#888" fontSize="9" textAnchor="middle">t / s</text>
            <text x={10} y={svgH / 2} fill="#888" fontSize="9" textAnchor="middle" transform={`rotate(-90,10,${svgH / 2})`}>{'v / m\u00B7s\u207B\u00B9'}</text>
            {/* X-axis ticks */}
            {Array.from({ length: tMax + 1 }, (_, i) => i).map((i) => {
              const pt = toSvg(i, 0);
              return (
                <g key={`xt${i}`}>
                  <line x1={pt.x} y1={svgH / 2 - 3} x2={pt.x} y2={svgH / 2 + 3} stroke="#444" strokeWidth="1" />
                  <text x={pt.x} y={svgH / 2 + 13} fill="#666" fontSize="7" textAnchor="middle">{i}</text>
                </g>
              );
            })}
            {/* Y-axis ticks */}
            {[-15, -10, -5, 0, 5, 10, 15].map((v) => {
              const pt = toSvg(0, v);
              return (
                <g key={`yt${v}`}>
                  <line x1={pad - 3} y1={pt.y} x2={pad + 3} y2={pt.y} stroke="#444" strokeWidth="1" />
                  <text x={pad - 6} y={pt.y + 3} fill="#666" fontSize="7" textAnchor="end">{v}</text>
                </g>
              );
            })}
            {/* Area fill */}
            {vtPts.length > 1 && (
              <path
                d={`${buildPath(vtPts, vMax, svgH)} L${pad + (tMax / tMax) * (svgW - 2 * pad)},${svgH / 2} L${pad},${svgH / 2} Z`}
                fill="#00d4ff"
                opacity="0.06"
              />
            )}
            <path d={buildPath(vtPts, vMax, svgH)} fill="none" stroke="#00d4ff" strokeWidth="2.5" />
            {vtPts.map((v, i) => {
              const pt = toSvg(i, v);
              return (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r="6"
                  fill="#00d4ff"
                  stroke="#fff"
                  strokeWidth="1.5"
                  style={{ cursor: 'grab' }}
                  onPointerDown={() => setDragIdx(i)}
                />
              );
            })}
          </svg>
        </div>

        <div className="kin-linked-graphs">
          {renderMiniGraph(`s-t ${lang === 'de' ? 'Graph' : 'Graph'}`, sPts, sMax, '#ffd93d', 's / m')}
          {renderMiniGraph(`a-t ${lang === 'de' ? 'Graph' : 'Graph'}`, aPts, aMax, '#ff6644', 'a / m\u00B7s\u207B\u00B2')}
        </div>
      </div>

      <div className="kin-takeaway">
        <strong>{lang === 'de' ? 'Wichtigste Erkenntnisse' : 'Key Takeaways'}</strong>
        <ul>
          <li><T en="slope of s-t = velocity; slope of v-t = acceleration." de="Steigung von s-t = Geschwindigkeit; Steigung von v-t = Beschleunigung." /></li>
          <li><T en="Area under v-t = displacement (signed area)." de="Flaeche unter v-t = Verschiebung (vorzeichenbehaftete Flaeche)." /></li>
          <li><T en="A straight line on v-t means constant acceleration; a curve means changing acceleration." de="Eine gerade Linie im v-t Diagramm bedeutet konstante Beschleunigung; eine Kurve bedeutet sich aendernde Beschleunigung." /></li>
        </ul>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 6 — Free Fall
   ═══════════════════════════════════════════════════════════════════════ */

function FreeFallSection() {
  const { lang } = useLang();
  const [height, setHeight] = useState(50);
  const [planetIdx, setPlanetIdx] = useState(0);
  const [animProgress, setAnimProgress] = useState(0);
  const [running, setRunning] = useState(false);

  const planets = [
    { name: { en: 'Earth', de: 'Erde' }, g: 9.81, color: '#00d4ff' },
    { name: { en: 'Moon', de: 'Mond' }, g: 1.62, color: '#aaa' },
    { name: { en: 'Mars', de: 'Mars' }, g: 3.72, color: '#ff6644' },
    { name: { en: 'Jupiter', de: 'Jupiter' }, g: 24.79, color: '#ffd93d' },
  ];

  const planet = planets[planetIdx];
  const g = planet.g;
  const fallTime = Math.sqrt((2 * height) / g);
  const impactV = g * fallTime;

  function startFall() {
    setRunning(true);
    setAnimProgress(0);
    let start: number | null = null;
    const duration = Math.max(fallTime * 300, 600);
    function step(ts: number) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setAnimProgress(p);
      if (p < 1) requestAnimationFrame(step);
      else setRunning(false);
    }
    requestAnimationFrame(step);
  }

  const ballY = running ? 0.5 * g * (animProgress * fallTime) ** 2 : 0;
  const ballFrac = Math.min(ballY / height, 1);

  return (
    <div className="kin-card">
      <h2 className="kin-card-title">
        <span className="kin-card-num">6</span>
        <T en="Free Fall" de="Freier Fall" />
      </h2>

      <p className="kin-card-text">
        <T
          en="Now we apply everything we have learned to one of nature's most fundamental phenomena: free fall. Free fall is a special case of kinematics where the only acceleration is gravity (a = g). In free fall, all objects accelerate at the same rate regardless of mass (ignoring air resistance)."
          de="Jetzt wenden wir alles an, was wir gelernt haben, auf eines der grundlegendsten Phaenomene der Natur: den freien Fall. Freier Fall ist ein Spezialfall der Kinematik, bei dem die einzige Beschleunigung die Schwerkraft ist (a = g). Im freien Fall beschleunigen alle Objekte gleich schnell, unabhaengig von der Masse (Luftwiderstand vernachlaessigt)."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="This remarkable fact was demonstrated famously by Galileo and later confirmed dramatically on the Moon by Apollo 15 astronaut David Scott, who dropped a hammer and a feather side by side — both hit the lunar surface simultaneously. On Earth, air resistance complicates things (a feather falls much more slowly than a hammer), but in a vacuum, all objects truly fall at the same rate. The SUVAT equations apply directly to free fall: simply replace 'a' with 'g' (9.81 m/s^2 on Earth's surface, downward)."
          de="Diese bemerkenswerte Tatsache wurde berühmt von Galileo demonstriert und spaeter dramatisch auf dem Mond durch Apollo-15-Astronaut David Scott bestaetigt, der einen Hammer und eine Feder nebeneinander fallen liess — beide trafen gleichzeitig auf die Mondoberflaeche. Auf der Erde verkompliziert der Luftwiderstand die Dinge (eine Feder faellt viel langsamer als ein Hammer), aber im Vakuum fallen alle Objekte tatsaechlich gleich schnell. Die SUVAT-Gleichungen gelten direkt fuer den freien Fall: Ersetze einfach 'a' durch 'g' (9,81 m/s^2 an der Erdoberflaeche, nach unten)."
        />
      </p>

      <p className="kin-card-text">
        <T
          en="When solving free-fall problems, the sign convention is critical. Most textbooks define upward as positive, which means g = -9.81 m/s^2 (since gravity points downward). Others define downward as positive, making g = +9.81 m/s^2. Both conventions are perfectly valid, but you must be consistent throughout the entire problem. Mixing sign conventions is one of the most common sources of error in kinematics."
          de="Beim Loesen von Freier-Fall-Aufgaben ist die Vorzeichenkonvention entscheidend. Die meisten Lehrbuecher definieren nach oben als positiv, was bedeutet, dass g = -9,81 m/s^2 (da die Schwerkraft nach unten zeigt). Andere definieren nach unten als positiv, sodass g = +9,81 m/s^2. Beide Konventionen sind voellig gueltig, aber du musst in der gesamten Aufgabe konsistent sein. Das Mischen von Vorzeichenkonventionen ist eine der haeufigsten Fehlerquellen in der Kinematik."
        />
      </p>

      <div className="kin-key-formula">
        <div className="kin-formula-big">
          a = <span className="kin-var-a">g</span> = 9.81 m/s{'\u00B2'}
        </div>
        <div className="kin-formula-legend">
          <FormulaBadge>h = {'\u00BD'}gt{'\u00B2'}</FormulaBadge>
          <FormulaBadge>v = gt</FormulaBadge>
          <FormulaBadge>t = {'\u221A'}(2h/g)</FormulaBadge>
        </div>
      </div>

      <div className="kin-interactive-box">
        <h4><T en="Free Fall Simulator" de="Freier-Fall-Simulator" /></h4>
        <div className="kin-freefall-controls">
          <label>
            <T en="Height" de="Hoehe" />: {height} m
            <input type="range" min={5} max={200} value={height} onChange={(e) => { setHeight(+e.target.value); setRunning(false); setAnimProgress(0); }} className="kin-slider" />
          </label>
          <div className="kin-planet-btns">
            {planets.map((p, i) => (
              <button
                key={i}
                className={`kin-planet-btn${planetIdx === i ? ' active' : ''}`}
                style={{ borderColor: p.color, color: planetIdx === i ? '#060610' : p.color, background: planetIdx === i ? p.color : 'transparent' }}
                onClick={() => { setPlanetIdx(i); setRunning(false); setAnimProgress(0); }}
              >
                {lang === 'de' ? p.name.de : p.name.en} (g={p.g})
              </button>
            ))}
          </div>
          <button className="kin-solve-btn" onClick={startFall} disabled={running}>
            <T en="Drop!" de="Fallen lassen!" />
          </button>
        </div>

        <div className="kin-freefall-visual">
          <svg viewBox="0 0 120 260" className="kin-freefall-svg">
            {/* Building */}
            <rect x="30" y="10" width="60" height="240" rx="4" fill="#12122a" stroke="#2a2a4a" strokeWidth="1" />
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x="40" y={20 + i * 28} width="12" height="16" rx="1" fill="#1a1a30" />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={`r${i}`} x="68" y={20 + i * 28} width="12" height="16" rx="1" fill="#1a1a30" />
            ))}
            {/* Ground */}
            <line x1="10" y1="250" x2="110" y2="250" stroke="#4a4a6a" strokeWidth="2" />
            {/* Ball */}
            <circle
              cx="60"
              cy={18 + ballFrac * 224}
              r="8"
              fill={planet.color}
            />
            {/* Height label */}
            <text x="105" y="130" fill="#888" fontSize="9" textAnchor="start">{height}m</text>
          </svg>

          <div className="kin-freefall-results">
            <div className="kin-freefall-result">
              <span><T en="Fall time" de="Fallzeit" /></span>
              <strong>{fallTime.toFixed(3)} s</strong>
            </div>
            <div className="kin-freefall-result">
              <span><T en="Impact velocity" de="Aufprallgeschw." /></span>
              <strong>{impactV.toFixed(2)} m/s</strong>
            </div>
            <div className="kin-freefall-result">
              <span><T en="Impact velocity" de="Aufprallgeschw." /></span>
              <strong>{(impactV * 3.6).toFixed(1)} km/h</strong>
            </div>
            <div className="kin-freefall-result">
              <span><T en="Gravity" de="Schwerkraft" /></span>
              <strong style={{ color: planet.color }}>{g} m/s{'\u00B2'}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="kin-takeaway">
        <strong>{lang === 'de' ? 'Wichtigste Erkenntnisse' : 'Key Takeaways'}</strong>
        <ul>
          <li><T en="In free fall, all objects experience the same gravitational acceleration regardless of mass." de="Im freien Fall erfahren alle Objekte die gleiche Gravitationsbeschleunigung unabhaengig von der Masse." /></li>
          <li><T en="g = 9.81 m/s² on Earth, but varies by planet." de="g = 9,81 m/s² auf der Erde, variiert aber je nach Planet." /></li>
          <li><T en="SUVAT applies directly — just substitute a = g." de="SUVAT gilt direkt — setze einfach a = g ein." /></li>
        </ul>
      </div>

      <div className="kin-mistake">
        <strong>{'\u26A0'} {lang === 'de' ? 'Haeufiger Fehler' : 'Common Mistake'}</strong>
        <p>
          <T
            en="g ALWAYS points downward. When you choose upward as positive, g is negative (-9.81 m/s²). When you choose downward as positive, g is positive (+9.81 m/s²). Pick one convention and stick with it throughout the entire problem. Never change sign conventions mid-calculation!"
            de="g zeigt IMMER nach unten. Wenn du nach oben als positiv waehlst, ist g negativ (-9,81 m/s²). Wenn du nach unten als positiv waehlst, ist g positiv (+9,81 m/s²). Waehle eine Konvention und halte dich in der gesamten Aufgabe daran. Wechsle nie die Vorzeichenkonvention mitten in der Berechnung!"
          />
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Section 7 — Practice Problems
   ═══════════════════════════════════════════════════════════════════════ */

function PracticeSection() {
  const { lang } = useLang();
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const problems = [
    {
      q_en: 'A car accelerates from 0 to 100 km/h in 8 seconds. Find the acceleration.',
      q_de: 'Ein Auto beschleunigt von 0 auf 100 km/h in 8s. Finde die Beschleunigung.',
      sol_en: 'Step 1: Convert units. 100 km/h = 100 / 3.6 = 27.78 m/s.\nStep 2: Identify knowns: u = 0 m/s, v = 27.78 m/s, t = 8 s.\nStep 3: Use v = u + at: 27.78 = 0 + a(8).\nStep 4: Solve for a: a = 27.78 / 8 = 3.47 m/s².',
      sol_de: 'Schritt 1: Einheiten umrechnen. 100 km/h = 100 / 3,6 = 27,78 m/s.\nSchritt 2: Bekannte identifizieren: u = 0 m/s, v = 27,78 m/s, t = 8 s.\nSchritt 3: v = u + at verwenden: 27,78 = 0 + a(8).\nSchritt 4: Nach a aufloesen: a = 27,78 / 8 = 3,47 m/s².',
    },
    {
      q_en: 'A ball is thrown upward at 20 m/s. How high does it fly? (g = 9.81 m/s²)',
      q_de: 'Ein Ball wird mit 20 m/s nach oben geworfen. Wie hoch fliegt er? (g = 9,81 m/s²)',
      sol_en: 'Step 1: At the peak, v = 0. Choose upward as positive, so a = -9.81 m/s².\nStep 2: Knowns: u = 20 m/s, v = 0 m/s, a = -9.81 m/s².\nStep 3: Use v² = u² + 2as: 0 = 20² + 2(-9.81)s.\nStep 4: 0 = 400 - 19.62s, so s = 400 / 19.62 = 20.39 m.',
      sol_de: 'Schritt 1: Am hoechsten Punkt ist v = 0. Waehle nach oben als positiv, also a = -9,81 m/s².\nSchritt 2: Bekannte: u = 20 m/s, v = 0 m/s, a = -9,81 m/s².\nSchritt 3: v² = u² + 2as verwenden: 0 = 20² + 2(-9,81)s.\nSchritt 4: 0 = 400 - 19,62s, also s = 400 / 19,62 = 20,39 m.',
    },
    {
      q_en: 'A train travels 500 m while decelerating from 30 m/s to 10 m/s. Find the deceleration and time taken.',
      q_de: 'Ein Zug legt 500 m zurueck, waehrend er von 30 m/s auf 10 m/s abbremst. Finde die Verzoegerung und die benoetigte Zeit.',
      sol_en: 'Step 1: Knowns: u = 30 m/s, v = 10 m/s, s = 500 m.\nStep 2: Use v² = u² + 2as: 10² = 30² + 2a(500).\nStep 3: 100 = 900 + 1000a, so 1000a = -800, a = -0.8 m/s².\nStep 4: Use v = u + at: 10 = 30 + (-0.8)t, so -20 = -0.8t, t = 25 s.',
      sol_de: 'Schritt 1: Bekannte: u = 30 m/s, v = 10 m/s, s = 500 m.\nSchritt 2: v² = u² + 2as verwenden: 10² = 30² + 2a(500).\nSchritt 3: 100 = 900 + 1000a, also 1000a = -800, a = -0,8 m/s².\nSchritt 4: v = u + at verwenden: 10 = 30 + (-0,8)t, also -20 = -0,8t, t = 25 s.',
    },
    {
      q_en: 'A stone is dropped from a 45 m tall bridge. How long until it hits the water? What is the impact speed?',
      q_de: 'Ein Stein wird von einer 45 m hohen Bruecke fallen gelassen. Wie lange bis er auf das Wasser trifft? Was ist die Aufprallgeschwindigkeit?',
      sol_en: 'Step 1: Knowns: u = 0, s = 45 m, a = g = 9.81 m/s² (downward positive).\nStep 2: Use s = ut + ½at²: 45 = 0 + ½(9.81)t².\nStep 3: t² = 90 / 9.81 = 9.174, t = 3.03 s.\nStep 4: Use v = u + at: v = 0 + 9.81 × 3.03 = 29.7 m/s = 107 km/h.',
      sol_de: 'Schritt 1: Bekannte: u = 0, s = 45 m, a = g = 9,81 m/s² (nach unten positiv).\nSchritt 2: s = ut + ½at² verwenden: 45 = 0 + ½(9,81)t².\nSchritt 3: t² = 90 / 9,81 = 9,174, t = 3,03 s.\nSchritt 4: v = u + at verwenden: v = 0 + 9,81 × 3,03 = 29,7 m/s = 107 km/h.',
    },
    {
      q_en: 'A cyclist starts from rest and accelerates at 2 m/s² for 6 s, then rides at constant velocity for 10 s. Find the total distance.',
      q_de: 'Ein Radfahrer startet aus dem Stand und beschleunigt mit 2 m/s² fuer 6 s, faehrt dann mit konstanter Geschwindigkeit fuer 10 s. Finde die Gesamtstrecke.',
      sol_en: 'Step 1 (Phase 1): u = 0, a = 2 m/s², t = 6 s.\nStep 2: s₁ = ut + ½at² = 0 + ½(2)(36) = 36 m.\nStep 3: Final velocity of phase 1: v = u + at = 0 + 2(6) = 12 m/s.\nStep 4 (Phase 2): constant v = 12 m/s, t = 10 s, so s₂ = 12 × 10 = 120 m.\nStep 5: Total distance = 36 + 120 = 156 m.',
      sol_de: 'Schritt 1 (Phase 1): u = 0, a = 2 m/s², t = 6 s.\nSchritt 2: s₁ = ut + ½at² = 0 + ½(2)(36) = 36 m.\nSchritt 3: Endgeschwindigkeit Phase 1: v = u + at = 0 + 2(6) = 12 m/s.\nSchritt 4 (Phase 2): konstant v = 12 m/s, t = 10 s, also s₂ = 12 × 10 = 120 m.\nSchritt 5: Gesamtstrecke = 36 + 120 = 156 m.',
    },
    {
      q_en: 'A car travels at 25 m/s for 10 s, then brakes at -5 m/s² until it stops. Find the total distance and total time.',
      q_de: 'Ein Auto faehrt mit 25 m/s fuer 10 s, bremst dann mit -5 m/s² bis es steht. Finde die Gesamtstrecke und Gesamtzeit.',
      sol_en: 'Step 1 (Phase 1 — constant velocity): s₁ = v × t = 25 × 10 = 250 m.\nStep 2 (Phase 2 — braking): u₂ = 25 m/s, v₂ = 0, a = -5 m/s².\nStep 3: Time to stop: v = u + at → 0 = 25 + (-5)t₂ → t₂ = 5 s.\nStep 4: Braking distance: v² = u² + 2as → 0 = 625 + 2(-5)s₂ → s₂ = 62.5 m.\nStep 5: Total distance = 250 + 62.5 = 312.5 m. Total time = 10 + 5 = 15 s.',
      sol_de: 'Schritt 1 (Phase 1 — konstante Geschwindigkeit): s₁ = v × t = 25 × 10 = 250 m.\nSchritt 2 (Phase 2 — Bremsen): u₂ = 25 m/s, v₂ = 0, a = -5 m/s².\nSchritt 3: Zeit bis Stillstand: v = u + at → 0 = 25 + (-5)t₂ → t₂ = 5 s.\nSchritt 4: Bremsweg: v² = u² + 2as → 0 = 625 + 2(-5)s₂ → s₂ = 62,5 m.\nSchritt 5: Gesamtstrecke = 250 + 62,5 = 312,5 m. Gesamtzeit = 10 + 5 = 15 s.',
    },
    {
      q_en: 'Two cars are 200 m apart and drive toward each other. Car A travels at 15 m/s, Car B at 10 m/s. When and where do they meet?',
      q_de: 'Zwei Autos sind 200 m voneinander entfernt und fahren aufeinander zu. Auto A faehrt mit 15 m/s, Auto B mit 10 m/s. Wann und wo treffen sie sich?',
      sol_en: 'Step 1: Set origin at Car A. Car A moves right: x_A = 15t. Car B starts at x = 200 and moves left: x_B = 200 - 10t.\nStep 2: They meet when x_A = x_B: 15t = 200 - 10t.\nStep 3: 25t = 200, so t = 8 s.\nStep 4: Position: x_A = 15 × 8 = 120 m from Car A\'s start.\nStep 5: Check: x_B = 200 - 10(8) = 120 m. Confirmed — they meet at 120 m after 8 s.',
      sol_de: 'Schritt 1: Ursprung bei Auto A. Auto A bewegt sich nach rechts: x_A = 15t. Auto B startet bei x = 200 und bewegt sich nach links: x_B = 200 - 10t.\nSchritt 2: Sie treffen sich wenn x_A = x_B: 15t = 200 - 10t.\nSchritt 3: 25t = 200, also t = 8 s.\nSchritt 4: Position: x_A = 15 × 8 = 120 m vom Start von Auto A.\nSchritt 5: Pruefung: x_B = 200 - 10(8) = 120 m. Bestaetigt — sie treffen sich bei 120 m nach 8 s.',
    },
    {
      q_en: 'A ball is thrown upward at 15 m/s from a 10 m tall building. A person on the ground catches it at height 2 m. Find the time of flight and the catching speed.',
      q_de: 'Ein Ball wird mit 15 m/s von einem 10 m hohen Gebaeude nach oben geworfen. Eine Person am Boden faengt ihn auf 2 m Hoehe. Finde die Flugzeit und die Fanggeschwindigkeit.',
      sol_en: 'Step 1: Choose upward positive. Origin at throw point. Initial height = 10 m, catch height = 2 m, so displacement s = 2 - 10 = -8 m.\nStep 2: u = 15 m/s, a = -9.81 m/s², s = -8 m.\nStep 3: Use s = ut + ½at²: -8 = 15t + ½(-9.81)t² → 4.905t² - 15t - 8 = 0.\nStep 4: Quadratic formula: t = [15 ± √(225 + 4 × 4.905 × 8)] / (2 × 4.905) = [15 ± √(381.76)] / 9.81 = [15 ± 19.54] / 9.81.\nStep 5: Take positive root: t = (15 + 19.54) / 9.81 = 3.52 s.\nStep 6: v = u + at = 15 + (-9.81)(3.52) = 15 - 34.53 = -19.53 m/s. Speed = 19.53 m/s (downward).',
      sol_de: 'Schritt 1: Waehle nach oben als positiv. Ursprung am Wurfpunkt. Anfangshoehe = 10 m, Fanghoehe = 2 m, also Verschiebung s = 2 - 10 = -8 m.\nSchritt 2: u = 15 m/s, a = -9,81 m/s², s = -8 m.\nSchritt 3: s = ut + ½at² verwenden: -8 = 15t + ½(-9,81)t² → 4,905t² - 15t - 8 = 0.\nSchritt 4: Quadratische Formel: t = [15 ± √(225 + 4 × 4,905 × 8)] / (2 × 4,905) = [15 ± √(381,76)] / 9,81 = [15 ± 19,54] / 9,81.\nSchritt 5: Positive Wurzel nehmen: t = (15 + 19,54) / 9,81 = 3,52 s.\nSchritt 6: v = u + at = 15 + (-9,81)(3,52) = 15 - 34,53 = -19,53 m/s. Schnelligkeit = 19,53 m/s (nach unten).',
    },
    {
      q_en: 'A ball is dropped from a truck moving at 20 m/s. What horizontal distance does the ball cover before hitting the ground 1.5 m below? (Ignore air resistance.)',
      q_de: 'Ein Ball faellt von einem LKW, der mit 20 m/s faehrt. Welche horizontale Strecke legt der Ball zurueck, bevor er auf dem Boden aufschlaegt, 1,5 m tiefer? (Luftwiderstand vernachlaessigen.)',
      sol_en: 'Step 1: Vertical and horizontal motions are independent.\nStep 2: Vertical: s_y = 1.5 m, u_y = 0 (dropped, not thrown), a_y = 9.81 m/s².\nStep 3: Time to fall: s = ½gt² → 1.5 = ½(9.81)t² → t² = 0.3058 → t = 0.553 s.\nStep 4: Horizontal: The ball keeps the truck\'s horizontal velocity. x = v_x × t = 20 × 0.553 = 11.06 m.\nStep 5: The ball lands 11.06 m ahead of where it was dropped (in the ground reference frame).',
      sol_de: 'Schritt 1: Vertikale und horizontale Bewegungen sind unabhaengig.\nSchritt 2: Vertikal: s_y = 1,5 m, u_y = 0 (fallen gelassen, nicht geworfen), a_y = 9,81 m/s².\nSchritt 3: Fallzeit: s = ½gt² → 1,5 = ½(9,81)t² → t² = 0,3058 → t = 0,553 s.\nSchritt 4: Horizontal: Der Ball behaelt die horizontale Geschwindigkeit des LKW. x = v_x × t = 20 × 0,553 = 11,06 m.\nSchritt 5: Der Ball landet 11,06 m vor der Stelle, an der er fallen gelassen wurde (im Bezugssystem des Bodens).',
    },
    {
      q_en: 'Compare free fall on Earth (g = 9.81 m/s²) and Mars (g = 3.72 m/s²). Drop an object from 100 m on each. Find the fall time and impact speed for both planets.',
      q_de: 'Vergleiche den freien Fall auf der Erde (g = 9,81 m/s²) und dem Mars (g = 3,72 m/s²). Lasse ein Objekt aus 100 m auf jedem fallen. Finde die Fallzeit und Aufprallgeschwindigkeit fuer beide Planeten.',
      sol_en: 'Step 1 (Earth): s = 100 m, g = 9.81 m/s², u = 0.\nStep 2: t_E = √(2s/g) = √(200/9.81) = √(20.39) = 4.515 s.\nStep 3: v_E = gt = 9.81 × 4.515 = 44.29 m/s (159.4 km/h).\nStep 4 (Mars): s = 100 m, g = 3.72 m/s², u = 0.\nStep 5: t_M = √(2s/g) = √(200/3.72) = √(53.76) = 7.332 s.\nStep 6: v_M = gt = 3.72 × 7.332 = 27.28 m/s (98.2 km/h).\nStep 7: Comparison — on Mars the fall takes 62% longer and impact speed is 38% lower.',
      sol_de: 'Schritt 1 (Erde): s = 100 m, g = 9,81 m/s², u = 0.\nSchritt 2: t_E = √(2s/g) = √(200/9,81) = √(20,39) = 4,515 s.\nSchritt 3: v_E = gt = 9,81 × 4,515 = 44,29 m/s (159,4 km/h).\nSchritt 4 (Mars): s = 100 m, g = 3,72 m/s², u = 0.\nSchritt 5: t_M = √(2s/g) = √(200/3,72) = √(53,76) = 7,332 s.\nSchritt 6: v_M = gt = 3,72 × 7,332 = 27,28 m/s (98,2 km/h).\nSchritt 7: Vergleich — auf dem Mars dauert der Fall 62% laenger und die Aufprallgeschwindigkeit ist 38% geringer.',
    },
  ];

  return (
    <div className="kin-card">
      <h2 className="kin-card-title">
        <span className="kin-card-num">7</span>
        <T en="Practice Problems" de="Uebungsaufgaben" />
      </h2>

      <p className="kin-card-text">
        <T
          en="Having covered all the theoretical foundations, it is time to put your understanding to the test. The best way to learn kinematics is by solving problems — lots of them. Try solving each problem on paper before revealing the step-by-step solution."
          de="Nachdem wir alle theoretischen Grundlagen behandelt haben, ist es Zeit, dein Verstaendnis auf die Probe zu stellen. Der beste Weg, Kinematik zu lernen, ist das Loesen von Aufgaben — viele davon. Versuche jede Aufgabe auf Papier zu loesen, bevor du die schrittweise Loesung aufdeckst."
        />
      </p>

      <div className="kin-problems-list">
        {problems.map((prob, i) => (
          <div key={i} className="kin-problem-card">
            <div className="kin-problem-q">
              <span className="kin-problem-num">{lang === 'de' ? 'Aufgabe' : 'Problem'} {i + 1}</span>
              <p>{lang === 'de' ? prob.q_de : prob.q_en}</p>
            </div>
            <button
              className="kin-reveal-btn"
              onClick={() => setRevealed((p) => ({ ...p, [i]: !p[i] }))}
            >
              {revealed[i]
                ? (lang === 'de' ? 'Loesung verbergen' : 'Hide solution')
                : (lang === 'de' ? 'Loesung zeigen' : 'Show solution')}
            </button>
            {revealed[i] && (
              <div className="kin-problem-sol" style={{ whiteSpace: 'pre-wrap' }}>
                <strong><T en="Solution:" de="Loesung:" /></strong>{'\n'}
                {lang === 'de' ? prob.sol_de : prob.sol_en}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   Main Export
   ═══════════════════════════════════════════════════════════════════════ */

export default function KinematicsLearn() {
  return (
    <div className="kin-learn">
      <MotionSection />
      <SpeedVelocitySection />
      <AccelerationSection />
      <SUVATSection />
      <MotionGraphsSection />
      <FreeFallSection />
      <PracticeSection />
    </div>
  );
}
