import { useState, useCallback } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

/* ═══════════════════════════════════════════════════════════════════════
   Momentum Deep-Dive Learning Module
   ═══════════════════════════════════════════════════════════════════════ */

/* ─── Section 1: What is Momentum? ─── */
function WhatIsMomentum() {
  const { lang } = useLang();
  const [mass, setMass] = useState(5);
  const [velocity, setVelocity] = useState(10);
  const momentum = mass * velocity;

  // Dynamic scaling: use the current momentum as reference, with a minimum floor
  const dynamicMax = Math.max(Math.abs(momentum) * 1.5, 50);

  return (
    <div className="mom-section">
      <h2 className="mom-section-title">
        {lang === 'de' ? '1. Was ist Impuls?' : '1. What is Momentum?'}
      </h2>
      <div className="mom-explanation">
        <p>
          {lang === 'de'
            ? 'Impuls beschreibt, wie schwer es ist, ein sich bewegendes Objekt zu stoppen. Er haengt von der Masse und der Geschwindigkeit ab.'
            : 'Momentum describes how hard it is to stop a moving object. It depends on both mass and velocity.'}
        </p>
        <p>
          {lang === 'de'
            ? 'Der Impuls ist eine der grundlegendsten Erhaltungsgroessen in der Physik. Anders als Energie, die in verschiedene Formen umgewandelt werden kann (kinetisch, potentiell, thermisch), bleibt der Gesamtimpuls eines abgeschlossenen Systems stets unveraendert \u2014 unabhaengig davon, wie komplex die Wechselwirkungen innerhalb des Systems sind. Diese Eigenschaft macht den Impuls zu einem aeusserst maechtigem Werkzeug fuer die Analyse von Bewegungsproblemen.'
            : 'Momentum is one of the most fundamental conserved quantities in physics. Unlike energy, which can be converted between different forms (kinetic, potential, thermal), the total momentum of an isolated system always remains unchanged \u2014 regardless of how complex the interactions within the system are. This property makes momentum an extremely powerful tool for analyzing motion problems.'}
        </p>
        <p>
          {lang === 'de'
            ? 'Wichtig: Impuls ist eine VEKTORIELLE Groesse. Das bedeutet, er hat sowohl einen Betrag als auch eine Richtung. Ein Objekt, das sich nach rechts bewegt, hat positiven Impuls, waehrend eines, das sich nach links bewegt, negativen Impuls hat. Bei der Berechnung des Gesamtimpulses muessen die Richtungen beruecksichtigt werden \u2014 zwei gleich grosse Impulse in entgegengesetzten Richtungen heben sich gegenseitig auf!'
            : 'Important: Momentum is a VECTOR quantity. This means it has both magnitude and direction. An object moving to the right has positive momentum, while one moving to the left has negative momentum. When calculating total momentum, directions must be considered \u2014 two equal momenta in opposite directions cancel each other out!'}
        </p>
        <code className="mom-formula-block">p = m &middot; v</code>
        <p className="mom-formula-desc">
          {lang === 'de'
            ? 'p = Impuls (kg\u00B7m/s), m = Masse (kg), v = Geschwindigkeit (m/s)'
            : 'p = momentum (kg\u00B7m/s), m = mass (kg), v = velocity (m/s)'}
        </p>
      </div>

      <div className="mom-analogy-card">
        <h4>{lang === 'de' ? 'Analogie' : 'Analogy'}</h4>
        <p>
          {lang === 'de'
            ? 'Stell dir vor: Eine schwere Bowlingkugel rollt langsam auf dich zu, und ein leichter Tennisball fliegt schnell. Welcher ist schwerer zu stoppen? Es kommt auf das Produkt aus Masse und Geschwindigkeit an \u2014 das ist der Impuls!'
            : 'Imagine: A heavy bowling ball rolling slowly toward you vs. a light tennis ball flying fast. Which is harder to stop? It depends on the product of mass and velocity \u2014 that\'s momentum!'}
        </p>
        <div className="mom-analogy-icons">
          <svg viewBox="0 0 300 80" className="mom-analogy-svg">
            <circle cx="50" cy="45" r="22" fill="#4466ff" opacity="0.8" />
            <text x="50" y="50" fill="#fff" fontSize="8" textAnchor="middle">7 kg</text>
            <line x1="75" y1="45" x2="110" y2="45" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#momArr1)" />
            <text x="92" y="38" fill="#00d4ff" fontSize="8">2 m/s</text>
            <text x="50" y="12" fill="#aaa" fontSize="9" textAnchor="middle">p = 14</text>
            <circle cx="200" cy="45" r="10" fill="#ffd93d" opacity="0.8" />
            <text x="200" y="49" fill="#000" fontSize="6" textAnchor="middle">0.06 kg</text>
            <line x1="213" y1="45" x2="275" y2="45" stroke="#ff6644" strokeWidth="2" markerEnd="url(#momArr2)" />
            <text x="244" y="38" fill="#ff6644" fontSize="8">50 m/s</text>
            <text x="200" y="12" fill="#aaa" fontSize="9" textAnchor="middle">p = 3</text>
            <defs>
              <marker id="momArr1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#00d4ff" /></marker>
              <marker id="momArr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#ff6644" /></marker>
            </defs>
          </svg>
        </div>
      </div>

      <div className="mom-interactive-card">
        <h4>{lang === 'de' ? 'Ausprobieren: Impuls-Rechner' : 'Try it: Momentum Calculator'}</h4>
        <div className="mom-slider-group">
          <label>
            {lang === 'de' ? 'Masse' : 'Mass'} (m): <strong>{mass} kg</strong>
            <input type="range" min={0.1} max={100} step={0.1} value={mass}
              onChange={(e) => setMass(+e.target.value)} />
          </label>
          <label>
            {lang === 'de' ? 'Geschwindigkeit' : 'Velocity'} (v): <strong>{velocity} m/s</strong>
            <input type="range" min={0} max={50} step={0.1} value={velocity}
              onChange={(e) => setVelocity(+e.target.value)} />
          </label>
        </div>
        <div className="mom-bar-display">
          <div className="mom-bar-label">p = {mass} &times; {velocity} = <strong>{momentum.toFixed(1)} kg&middot;m/s</strong></div>
          <div className="mom-bar-track">
            <div className="mom-bar-fill" style={{ width: `${Math.min((Math.abs(momentum) / dynamicMax) * 100, 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="mom-takeaway">
        <h4>{lang === 'de' ? 'Wichtige Erkenntnisse' : 'Key Takeaways'}</h4>
        <ul>
          <li>{lang === 'de' ? 'p = mv ist ein VEKTOR \u2014 Richtung und Betrag zaehlen!' : 'p = mv is a VECTOR \u2014 direction and magnitude both matter!'}</li>
          <li>{lang === 'de' ? 'Einheit: kg\u00B7m/s (SI-Einheit des Impulses)' : 'Unit: kg\u00B7m/s (SI unit of momentum)'}</li>
        </ul>
      </div>

      <div className="mom-mistake">
        <h4>{lang === 'de' ? 'Haeufiger Fehler' : 'Common Mistake'}</h4>
        <p>{lang === 'de' ? 'Impuls ist ein VEKTOR \u2014 Richtung zaehlt! Zwei Objekte mit gleicher Masse und gleicher Geschwindigkeit, die sich aufeinander zubewegen, haben einen Gesamtimpuls von Null.' : 'Momentum is a VECTOR \u2014 direction matters! Two objects with equal mass and speed moving toward each other have a total momentum of zero.'}</p>
      </div>
    </div>
  );
}

/* ─── Section 2: Why is Momentum Conserved? ─── */
function WhyConserved() {
  const { lang } = useLang();
  const [revealStep, setRevealStep] = useState(-1);

  const steps = lang === 'de'
    ? [
        { title: 'Schritt 1: Newton\'s 3. Gesetz', content: 'Wenn Objekt A eine Kraft auf Objekt B ausubt, dann ubt B eine gleich grosse, entgegengesetzte Kraft auf A aus.', formula: 'F_AB = -F_BA' },
        { title: 'Schritt 2: Gleiche Wirkungsdauer', content: 'Beide Kraefte wirken ueber die gleiche Zeitspanne \u0394t (waehrend des Kontakts).', formula: 'F_AB \u00B7 \u0394t = -F_BA \u00B7 \u0394t' },
        { title: 'Schritt 3: Impulsaenderung', content: 'Kraft mal Zeit ist die Impulsaenderung. Also ist die Impulsaenderung von A gleich dem Negativen der Impulsaenderung von B.', formula: '\u0394p_A = -\u0394p_B' },
        { title: 'Schritt 4: Gesamtimpuls', content: 'Wenn wir beide Seiten addieren, heben sich die Aenderungen auf. Der Gesamtimpuls bleibt konstant!', formula: '\u0394p_A + \u0394p_B = 0  \u21D2  p_gesamt = const' },
      ]
    : [
        { title: 'Step 1: Newton\'s 3rd Law', content: 'When object A exerts a force on object B, then B exerts an equal and opposite force on A.', formula: 'F_AB = -F_BA' },
        { title: 'Step 2: Same duration', content: 'Both forces act over the same time interval \u0394t (during contact).', formula: 'F_AB \u00B7 \u0394t = -F_BA \u00B7 \u0394t' },
        { title: 'Step 3: Change in momentum', content: 'Force times time equals change in momentum. So the momentum change of A is the negative of B\'s momentum change.', formula: '\u0394p_A = -\u0394p_B' },
        { title: 'Step 4: Total momentum', content: 'Adding both sides, the changes cancel out. Total momentum stays constant!', formula: '\u0394p_A + \u0394p_B = 0  \u21D2  p_total = const' },
      ];

  const handleStepClick = useCallback((i: number) => {
    // Allow clicking the next unrevealed step
    if (i === revealStep + 1) {
      setRevealStep(i);
    }
  }, [revealStep]);

  return (
    <div className="mom-section">
      <h2 className="mom-section-title">
        {lang === 'de' ? '2. Warum bleibt der Impuls erhalten?' : '2. Why is Momentum Conserved?'}
      </h2>
      <p className="mom-intro-text">
        {lang === 'de'
          ? 'Die Impulserhaltung folgt direkt aus Newtons 3. Gesetz. Klicke auf jeden Schritt, um die Herleitung aufzudecken:'
          : 'Conservation of momentum follows directly from Newton\'s 3rd Law. Click each step to reveal the derivation:'}
      </p>
      <div className="mom-explanation">
        <p>
          {lang === 'de'
            ? 'Die Impulserhaltung ist nicht einfach eine empirische Beobachtung \u2014 sie ist eine direkte mathematische Konsequenz von Newtons drittem Gesetz (actio = reactio). Jedes Mal, wenn zwei Objekte interagieren, sind die Kraefte, die sie aufeinander ausueben, exakt gleich gross und entgegengesetzt gerichtet. Da diese Kraefte ueber den gleichen Zeitraum wirken, sind auch die resultierenden Impulsaenderungen gleich gross und entgegengesetzt.'
            : 'Conservation of momentum is not simply an empirical observation \u2014 it is a direct mathematical consequence of Newton\'s third law (action = reaction). Whenever two objects interact, the forces they exert on each other are exactly equal in magnitude and opposite in direction. Since these forces act over the same time period, the resulting changes in momentum are also equal in magnitude and opposite in direction.'}
        </p>
        <p>
          {lang === 'de'
            ? 'Entscheidend ist: Der Impulserhaltungssatz gilt nur in ISOLIERTEN Systemen, also in Systemen, auf die keine aeussere Nettokraft wirkt. Wenn aeussere Kraefte vorhanden sind (z.B. Reibung, Gravitation), muss man das System so waehlen, dass diese Kraefte entweder vernachlaessigbar sind oder in die Berechnung einbezogen werden. In der Praxis ist die Impulserhaltung besonders nuetzlich bei Stoessen, weil die inneren Kraefte waehrend des kurzen Stosskontakts in der Regel viel groesser sind als alle aeusseren Kraefte.'
            : 'Crucially, the law of conservation of momentum only applies in ISOLATED systems \u2014 that is, systems on which no net external force acts. When external forces are present (e.g., friction, gravity), the system must be chosen so that these forces are either negligible or included in the calculation. In practice, conservation of momentum is particularly useful in collisions, because the internal forces during the brief contact are typically much larger than any external forces.'}
        </p>
      </div>
      <div className="mom-steps">
        {steps.map((step, i) => (
          <div key={i} className={`mom-step-card ${i <= revealStep ? 'revealed' : 'hidden'}`}
            onClick={() => handleStepClick(i)}>
            <div className="mom-step-header">
              <span className="mom-step-num">{i + 1}</span>
              <span className="mom-step-title">{step.title}</span>
              {i > revealStep && <span className="mom-step-click">{i === revealStep + 1 ? (lang === 'de' ? '(klick)' : '(click)') : ''}</span>}
            </div>
            {i <= revealStep && (
              <div className="mom-step-body">
                <p>{step.content}</p>
                <code className="mom-formula-block">{step.formula}</code>
              </div>
            )}
          </div>
        ))}
      </div>
      {revealStep < steps.length - 1 && (
        <button className="mom-reveal-btn" onClick={() => setRevealStep((s) => s + 1)}>
          {lang === 'de' ? 'Naechsten Schritt aufdecken' : 'Reveal next step'}
        </button>
      )}
      {revealStep >= steps.length - 1 && (
        <button className="mom-reveal-btn" onClick={() => setRevealStep(-1)}>
          {lang === 'de' ? 'Zuruecksetzen' : 'Reset'}
        </button>
      )}

      <div className="mom-takeaway">
        <h4>{lang === 'de' ? 'Wichtige Erkenntnisse' : 'Key Takeaways'}</h4>
        <ul>
          <li>{lang === 'de' ? 'Der Impulssatz gilt nur in ISOLIERTEN Systemen (keine aeussere Nettokraft).' : 'The momentum conservation law only applies in ISOLATED systems (no net external force).'}</li>
        </ul>
      </div>
    </div>
  );
}

/* ─── Section 3: Impulse-Momentum Theorem ─── */
function ImpulseMomentum() {
  const { lang } = useLang();
  const [force, setForce] = useState(100);
  const [deltaT, setDeltaT] = useState(0.5);
  const impulse = force * deltaT;

  const combos = [
    { f: 1000, dt: 0.05 },
    { f: 500, dt: 0.1 },
    { f: 100, dt: 0.5 },
    { f: 50, dt: 1.0 },
    { f: 25, dt: 2.0 },
  ];

  return (
    <div className="mom-section">
      <h2 className="mom-section-title">
        {lang === 'de' ? '3. Impuls-Kraft-Stoss-Theorem' : '3. Impulse-Momentum Theorem'}
      </h2>
      <div className="mom-explanation">
        <code className="mom-formula-block">J = F &middot; &Delta;t = &Delta;p</code>
        <p>
          {lang === 'de'
            ? 'Der Kraftstoss (Impulse) ist das Produkt aus Kraft und der Zeit, ueber die sie wirkt. Er entspricht der Impulsaenderung.'
            : 'Impulse is the product of force and the time over which it acts. It equals the change in momentum.'}
        </p>
        <p>
          {lang === 'de'
            ? 'Das Impuls-Kraft-Stoss-Theorem ist die Bruecke zwischen Kraefte-Dynamik und Impuls-Analyse. Es besagt, dass die Aenderung des Impulses eines Objektes gleich dem Kraftstoss ist, der auf es wirkt. Mathematisch wird der Kraftstoss als das Integral der Kraft ueber die Zeit definiert. Fuer eine konstante Kraft vereinfacht sich dies zum einfachen Produkt J = F \u00B7 \u0394t. Dieses Theorem ist besonders nuetzlich, wenn wir die durchschnittliche Kraft waehrend eines Stosses berechnen wollen.'
            : 'The impulse-momentum theorem is the bridge between force-based dynamics and momentum analysis. It states that the change in an object\'s momentum equals the impulse applied to it. Mathematically, impulse is defined as the integral of force over time. For a constant force, this simplifies to the simple product J = F \u00B7 \u0394t. This theorem is particularly useful when we want to calculate the average force during a collision.'}
        </p>
        <p>
          {lang === 'de'
            ? 'Ein wichtiges Anwendungsgebiet ist die Sicherheitstechnik. Bei einem Autounfall bleibt die Impulsaenderung (und damit der Kraftstoss) gleich, egal wie das Auto gebaut ist. Was sich aendern laesst, ist die ZEIT, ueber die der Stoss wirkt. Knautschzonen, Airbags und Sicherheitsgurte verlaengern alle die Kontaktzeit \u0394t, was die maximale Kraft F auf den Koerper reduziert. Ein Aufprall, der in 0,01 Sekunden erfolgt, erzeugt eine zehnmal groessere Kraft als einer, der 0,1 Sekunden dauert.'
            : 'An important application is safety engineering. In a car crash, the change in momentum (and thus the impulse) remains the same regardless of how the car is built. What CAN be changed is the TIME over which the impact occurs. Crumple zones, airbags, and seatbelts all extend the contact time \u0394t, which reduces the peak force F on the body. An impact that occurs in 0.01 seconds produces ten times greater force than one lasting 0.1 seconds.'}
        </p>
      </div>

      <div className="mom-analogy-card">
        <h4>{lang === 'de' ? 'Analogie: Ein Ei fangen' : 'Analogy: Catching an Egg'}</h4>
        <p>
          {lang === 'de'
            ? 'Wenn du ein Ei faengst, bewegst du deine Haende mit \u2014 das verlaengert die Kontaktzeit \u0394t. Dadurch sinkt die Kraft F, und das Ei zerbricht nicht! Gleicher Impuls, aber weniger Kraft.'
            : 'When catching an egg, you move your hands back \u2014 this extends the contact time \u0394t. This reduces the force F, and the egg doesn\'t break! Same impulse, but less force.'}
        </p>
        <svg viewBox="0 0 340 70" className="mom-analogy-svg">
          <text x="10" y="15" fill="#aaa" fontSize="9">{lang === 'de' ? 'Hart fangen:' : 'Hard catch:'}</text>
          <rect x="10" y="22" width="120" height="18" rx="3" fill="#1e1e3a" />
          <rect x="10" y="22" width="15" height="18" rx="3" fill="#ff6644" opacity="0.9" />
          <text x="16" y="34" fill="#fff" fontSize="7">F</text>
          <text x="135" y="34" fill="#888" fontSize="8">{lang === 'de' ? 'kurze Zeit, grosse Kraft' : 'short time, big force'}</text>

          <text x="10" y="55" fill="#aaa" fontSize="9">{lang === 'de' ? 'Sanft fangen:' : 'Soft catch:'}</text>
          <rect x="10" y="58" width="120" height="10" rx="3" fill="#1e1e3a" />
          <rect x="10" y="58" width="120" height="10" rx="3" fill="#00d4ff" opacity="0.4" />
          <text x="60" y="66" fill="#fff" fontSize="7">F</text>
          <text x="135" y="66" fill="#888" fontSize="8">{lang === 'de' ? 'lange Zeit, kleine Kraft' : 'long time, small force'}</text>
        </svg>
      </div>

      <div className="mom-interactive-card">
        <h4>{lang === 'de' ? 'Ausprobieren: Gleicher Impuls, verschiedene Kombinationen' : 'Try it: Same impulse, different combinations'}</h4>
        <div className="mom-slider-group">
          <label>
            {lang === 'de' ? 'Kraft' : 'Force'} (F): <strong>{force} N</strong>
            <input type="range" min={1} max={2000} step={1} value={force}
              onChange={(e) => setForce(+e.target.value)} />
          </label>
          <label>
            {lang === 'de' ? 'Zeitdauer' : 'Duration'} (&Delta;t): <strong>{deltaT.toFixed(3)} s</strong>
            <input type="range" min={0.001} max={5} step={0.001} value={deltaT}
              onChange={(e) => setDeltaT(+e.target.value)} />
          </label>
        </div>
        <div className="mom-bar-display">
          <div className="mom-bar-label">J = {force} &times; {deltaT.toFixed(3)} = <strong>{impulse.toFixed(2)} N&middot;s</strong></div>
        </div>
        <div className="mom-combos">
          <h5>{lang === 'de' ? 'Gleicher Impuls (50 N\u00B7s) mit verschiedenen Kombinationen:' : 'Same impulse (50 N\u00B7s) with different combinations:'}</h5>
          <div className="mom-combo-grid">
            {combos.map((c, i) => (
              <div key={i} className="mom-combo-item">
                <span className="mom-combo-f">F = {c.f} N</span>
                <span className="mom-combo-dt">&Delta;t = {c.dt} s</span>
                <span className="mom-combo-j">J = {(c.f * c.dt).toFixed(0)} N&middot;s</span>
                <div className="mom-combo-bar">
                  <div className="mom-combo-bar-f" style={{ height: `${(c.f / 1000) * 100}%` }} title={`F = ${c.f} N`} />
                  <div className="mom-combo-bar-dt" style={{ height: `${(c.dt / 2) * 100}%` }} title={`\u0394t = ${c.dt} s`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mom-takeaway">
        <h4>{lang === 'de' ? 'Wichtige Erkenntnisse' : 'Key Takeaways'}</h4>
        <ul>
          <li>{lang === 'de' ? 'Impuls = Kraftstoss: J = F\u0394t = \u0394p' : 'Impulse = Force impulse: J = F\u0394t = \u0394p'}</li>
        </ul>
      </div>

      <div className="mom-mistake">
        <h4>{lang === 'de' ? 'Haeufiger Fehler' : 'Common Mistake'}</h4>
        <p>{lang === 'de' ? 'Impuls (p) ist NICHT dasselbe wie Kraft (F). Kraft ist die RATE der Impulsaenderung (F = dp/dt), waehrend Kraftstoss (J) die AENDERUNG des Impulses ist.' : 'Momentum (p) is NOT the same as force (F). Force is the RATE of change of momentum (F = dp/dt), while impulse (J) is the CHANGE in momentum.'}</p>
      </div>
    </div>
  );
}

/* ─── Section 4: Collision Types ─── */
function CollisionTypes() {
  const { lang } = useLang();
  const [animTime, setAnimTime] = useState(0);
  const [running, setRunning] = useState(false);

  // Animation parameters: m1=2kg moving at v1=10m/s, m2=1kg at rest
  // Elastic: v1'=(2-1)/(2+1)*10 = 3.33, v2'=2*2/(2+1)*10 = 13.33
  // Perfectly inelastic: v_f = (2*10+1*0)/(2+1) = 6.67, both move together

  // Positions scaled to SVG: collision at center (130), pre-collision approach
  const collisionX = 130;
  const preApproachDist = 100; // how far each ball starts from center

  // Elastic post-collision velocities (normalized for animation)
  const elV1Post = -0.333; // v1'=3.33 backward (relative scale: 3.33/10)
  const elV2Post = 1.333;  // v2'=13.33 forward (relative scale: 13.33/10)

  // Perfectly inelastic: both move forward together
  const piVPost = 0.667; // v_f=6.67 (relative scale: 6.67/10)

  function startAnim() {
    setAnimTime(0);
    setRunning(true);
    let start: number | null = null;
    function step(ts: number) {
      if (!start) start = ts;
      const t = Math.min((ts - start) / 2000, 1);
      setAnimTime(t);
      if (t < 1) requestAnimationFrame(step);
      else setRunning(false);
    }
    requestAnimationFrame(step);
  }

  const t = animTime;

  // Before collision (t<0.5): approach center
  // After collision (t>=0.5): move based on physics velocities
  const postT = (t - 0.5) * 2; // 0 to 1 during post-collision phase
  const postDist = preApproachDist; // max distance traveled in post-collision

  // Elastic: ball1 bounces back slowly, ball2 shoots forward fast
  const el1x = t < 0.5
    ? (collisionX - preApproachDist) + (t * 2) * preApproachDist
    : collisionX + elV1Post * postT * postDist;
  const el2x = t < 0.5
    ? (collisionX + preApproachDist) - (t * 2) * preApproachDist
    : collisionX + elV2Post * postT * postDist;

  // Inelastic (partial): some energy lost, ball1 slows more, ball2 moves less than elastic
  const in1x = t < 0.5
    ? (collisionX - preApproachDist) + (t * 2) * preApproachDist
    : collisionX + (-0.1) * postT * postDist;
  const in2x = t < 0.5
    ? (collisionX + preApproachDist) - (t * 2) * preApproachDist
    : collisionX + 0.8 * postT * postDist;

  // Perfectly inelastic: both move together at v_f
  const piStuck = t >= 0.5;
  const pi1x = t < 0.5
    ? (collisionX - preApproachDist) + (t * 2) * preApproachDist
    : collisionX + piVPost * postT * postDist;
  const pi2x = t < 0.5
    ? (collisionX + preApproachDist) - (t * 2) * preApproachDist
    : collisionX + piVPost * postT * postDist;
  const piCombX = piStuck ? collisionX + piVPost * postT * postDist : 0;

  return (
    <div className="mom-section">
      <h2 className="mom-section-title">
        {lang === 'de' ? '4. Arten von Stoessen' : '4. Collision Types'}
      </h2>

      <div className="mom-explanation">
        <p>
          {lang === 'de'
            ? 'Bei Stoessen zwischen Objekten wird zwischen verschiedenen Typen unterschieden, je nachdem welche physikalischen Groessen erhalten bleiben. Der entscheidende Unterschied liegt in der kinetischen Energie: Waehrend der Gesamtimpuls bei ALLEN Stoessen in einem isolierten System erhalten bleibt, gilt dies fuer die kinetische Energie nur bei elastischen Stoessen.'
            : 'Collisions between objects are classified into different types depending on which physical quantities are conserved. The crucial distinction lies in kinetic energy: while total momentum is conserved in ALL collisions in an isolated system, kinetic energy is only conserved in elastic collisions.'}
        </p>
        <p>
          {lang === 'de'
            ? 'In der Realitaet sind die meisten Stoesse inelastisch \u2014 ein Teil der kinetischen Energie wird in Waerme, Schall, Verformung oder andere Energieformen umgewandelt. Perfekt elastische Stoesse treten nur auf atomarer/molekularer Ebene auf (z.B. bei idealen Gasen). Billardkugeln kommen einem elastischen Stoss sehr nahe, sind aber nicht perfekt elastisch.'
            : 'In reality, most collisions are inelastic \u2014 some kinetic energy is converted into heat, sound, deformation, or other forms of energy. Perfectly elastic collisions only occur at the atomic/molecular level (e.g., in ideal gases). Billiard balls come very close to an elastic collision but are not perfectly elastic.'}
        </p>
        <p>
          {lang === 'de'
            ? 'Der Spezialfall des perfekt inelastischen Stosses, bei dem die Objekte nach dem Zusammenprall zusammenkleben, stellt den maximalen Energieverlust dar. Die gesamte kinetische Energie im Schwerpunktsystem wird in andere Energieformen umgewandelt. Dieser Fall ist mathematisch am einfachsten zu berechnen, da es nur eine unbekannte Endgeschwindigkeit gibt.'
            : 'The special case of a perfectly inelastic collision, where objects stick together after impact, represents the maximum energy loss. All kinetic energy in the center-of-mass frame is converted into other forms of energy. This case is mathematically the simplest to calculate, since there is only one unknown final velocity.'}
        </p>
      </div>

      <div className="mom-table-wrap">
        <table className="mom-conservation-table">
          <thead>
            <tr>
              <th>{lang === 'de' ? 'Typ' : 'Type'}</th>
              <th>{lang === 'de' ? 'Impuls (p)' : 'Momentum (p)'}</th>
              <th>{lang === 'de' ? 'Kin. Energie (KE)' : 'Kinetic Energy (KE)'}</th>
              <th>{lang === 'de' ? 'Beschreibung' : 'Description'}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="mom-type-elastic">{lang === 'de' ? 'Elastisch' : 'Elastic'}</td>
              <td className="mom-conserved">{lang === 'de' ? 'Erhalten' : 'Conserved'}</td>
              <td className="mom-conserved">{lang === 'de' ? 'Erhalten' : 'Conserved'}</td>
              <td>{lang === 'de' ? 'Objekte prallen voneinander ab (z.B. Billardkugeln)' : 'Objects bounce off each other (e.g. billiard balls)'}</td>
            </tr>
            <tr>
              <td className="mom-type-inelastic">{lang === 'de' ? 'Inelastisch' : 'Inelastic'}</td>
              <td className="mom-conserved">{lang === 'de' ? 'Erhalten' : 'Conserved'}</td>
              <td className="mom-not-conserved">{lang === 'de' ? 'NICHT erhalten' : 'NOT conserved'}</td>
              <td>{lang === 'de' ? 'Energie geht in Verformung/Waerme (z.B. Autounfall)' : 'Energy lost to deformation/heat (e.g. car crash)'}</td>
            </tr>
            <tr>
              <td className="mom-type-perfect">{lang === 'de' ? 'Perfekt inelastisch' : 'Perfectly inelastic'}</td>
              <td className="mom-conserved">{lang === 'de' ? 'Erhalten' : 'Conserved'}</td>
              <td className="mom-not-conserved">{lang === 'de' ? 'NICHT erhalten (max. Verlust)' : 'NOT conserved (max loss)'}</td>
              <td>{lang === 'de' ? 'Objekte kleben zusammen' : 'Objects stick together'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mom-anim-section">
        <button className="mom-reveal-btn" onClick={startAnim} disabled={running}>
          {lang === 'de' ? 'Animation starten' : 'Start Animation'}
        </button>
        <p style={{ color: '#888', fontSize: '0.8rem', marginTop: 6 }}>
          {lang === 'de'
            ? 'm\u2081 = 2 kg (blau, v = 10 m/s), m\u2082 = 1 kg (rot, v = 0 m/s)'
            : 'm\u2081 = 2 kg (blue, v = 10 m/s), m\u2082 = 1 kg (red, v = 0 m/s)'}
        </p>
        <div className="mom-anim-row">
          {/* Elastic */}
          <div className="mom-anim-box">
            <h5>{lang === 'de' ? 'Elastisch' : 'Elastic'}</h5>
            <svg viewBox="0 0 260 60" className="mom-anim-svg">
              <rect x="0" y="50" width="260" height="2" fill="#1e1e3a" />
              <circle cx={el1x} cy="40" r="14" fill="#00d4ff" opacity="0.8" />
              <text x={el1x} y="44" fill="#060610" fontSize="7" textAnchor="middle">2kg</text>
              <circle cx={el2x} cy="40" r="10" fill="#ff6644" opacity="0.8" />
              <text x={el2x} y="43" fill="#060610" fontSize="6" textAnchor="middle">1kg</text>
              <text x="130" y="14" fill="#666" fontSize="8" textAnchor="middle">p + KE {lang === 'de' ? 'erhalten' : 'conserved'}</text>
            </svg>
          </div>
          {/* Inelastic */}
          <div className="mom-anim-box">
            <h5>{lang === 'de' ? 'Inelastisch' : 'Inelastic'}</h5>
            <svg viewBox="0 0 260 60" className="mom-anim-svg">
              <rect x="0" y="50" width="260" height="2" fill="#1e1e3a" />
              <circle cx={in1x} cy="40" r="14" fill="#00d4ff" opacity="0.8" />
              <text x={in1x} y="44" fill="#060610" fontSize="7" textAnchor="middle">2kg</text>
              <circle cx={in2x} cy="40" r="10" fill="#ff6644" opacity="0.8" />
              <text x={in2x} y="43" fill="#060610" fontSize="6" textAnchor="middle">1kg</text>
              <text x="130" y="14" fill="#666" fontSize="8" textAnchor="middle">{lang === 'de' ? 'nur p erhalten' : 'only p conserved'}</text>
            </svg>
          </div>
          {/* Perfectly Inelastic */}
          <div className="mom-anim-box">
            <h5>{lang === 'de' ? 'Perfekt inelastisch' : 'Perfectly Inelastic'}</h5>
            <svg viewBox="0 0 260 60" className="mom-anim-svg">
              <rect x="0" y="50" width="260" height="2" fill="#1e1e3a" />
              {piStuck ? (
                <g>
                  <rect x={piCombX - 18} y="26" width="36" height="28" rx="6" fill="#9944ff" opacity="0.8" />
                  <text x={piCombX} y="44" fill="#fff" fontSize="7" textAnchor="middle">3kg</text>
                </g>
              ) : (
                <>
                  <circle cx={pi1x} cy="40" r="14" fill="#00d4ff" opacity="0.8" />
                  <text x={pi1x} y="44" fill="#060610" fontSize="7" textAnchor="middle">2kg</text>
                  <circle cx={pi2x} cy="40" r="10" fill="#ff6644" opacity="0.8" />
                  <text x={pi2x} y="43" fill="#060610" fontSize="6" textAnchor="middle">1kg</text>
                </>
              )}
              <text x="130" y="14" fill="#666" fontSize="8" textAnchor="middle">{lang === 'de' ? 'kleben zusammen' : 'stick together'}</text>
            </svg>
          </div>
        </div>
      </div>

      <div className="mom-takeaway">
        <h4>{lang === 'de' ? 'Wichtige Erkenntnisse' : 'Key Takeaways'}</h4>
        <ul>
          <li>{lang === 'de' ? 'Elastisch: Impuls UND kinetische Energie erhalten.' : 'Elastic: momentum AND kinetic energy conserved.'}</li>
          <li>{lang === 'de' ? 'Inelastisch: nur Impuls erhalten, KE geht teilweise verloren.' : 'Inelastic: only momentum conserved, KE partially lost.'}</li>
        </ul>
      </div>

      <div className="mom-mistake">
        <h4>{lang === 'de' ? 'Haeufiger Fehler' : 'Common Mistake'}</h4>
        <p>{lang === 'de' ? 'Kinetische Energie ist NICHT immer erhalten! Nur bei perfekt elastischen Stoessen bleibt die kinetische Energie konstant. Bei allen anderen Stoessen geht ein Teil der kinetischen Energie in Waerme, Schall oder Verformung verloren.' : 'Kinetic energy is NOT always conserved! Only in perfectly elastic collisions does kinetic energy remain constant. In all other collisions, some kinetic energy is lost to heat, sound, or deformation.'}</p>
      </div>
    </div>
  );
}

/* ─── Section 5: Collision Calculator with Step-by-Step ─── */
function CollisionCalculator() {
  const { lang } = useLang();
  const [m1, setM1] = useState(5);
  const [v1, setV1] = useState(10);
  const [m2, setM2] = useState(3);
  const [v2, setV2] = useState(-4);
  const [collType, setCollType] = useState<'elastic' | 'inelastic'>('elastic');
  const [showSolution, setShowSolution] = useState(false);

  const pTotal = m1 * v1 + m2 * v2;
  const keInitial = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;

  // Elastic: both p and KE conserved
  const v1f_elastic = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);
  const v2f_elastic = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);

  // Perfectly inelastic: stick together
  const vf_inelastic = pTotal / (m1 + m2);

  const keFinal_elastic = 0.5 * m1 * v1f_elastic * v1f_elastic + 0.5 * m2 * v2f_elastic * v2f_elastic;
  const keFinal_inelastic = 0.5 * (m1 + m2) * vf_inelastic * vf_inelastic;

  return (
    <div className="mom-section">
      <h2 className="mom-section-title">
        {lang === 'de' ? '5. Stoss-Rechner mit Loesungsweg' : '5. Collision Calculator with Solution Steps'}
      </h2>

      <div className="mom-explanation">
        <p>
          {lang === 'de'
            ? 'Dieser Rechner ermoeglicht es dir, die Ergebnisse von elastischen und perfekt inelastischen Stoessen zu berechnen. Gib die Massen und Anfangsgeschwindigkeiten beider Objekte ein und waehle den Stosstyp. Der Loesungsweg zeigt dir Schritt fuer Schritt, wie die Endgeschwindigkeiten berechnet werden.'
            : 'This calculator allows you to compute the results of elastic and perfectly inelastic collisions. Enter the masses and initial velocities of both objects and select the collision type. The solution steps show you how the final velocities are calculated step by step.'}
        </p>
        <p>
          {lang === 'de'
            ? 'Beachte: Negative Geschwindigkeiten bedeuten, dass sich das Objekt in die entgegengesetzte Richtung bewegt. Die Verifikation am Ende bestaetigt, dass die Erhaltungssaetze korrekt angewandt wurden.'
            : 'Note: Negative velocities mean the object is moving in the opposite direction. The verification at the end confirms that the conservation laws have been correctly applied.'}
        </p>
      </div>

      <div className="mom-interactive-card">
        <div className="mom-calc-inputs">
          <div className="mom-calc-obj">
            <h5>{lang === 'de' ? 'Objekt 1' : 'Object 1'}</h5>
            <label>m&#x2081; (kg): <input type="number" value={m1} onChange={(e) => { setM1(+e.target.value); setShowSolution(false); }} /></label>
            <label>v&#x2081; (m/s): <input type="number" value={v1} onChange={(e) => { setV1(+e.target.value); setShowSolution(false); }} /></label>
          </div>
          <div className="mom-calc-obj">
            <h5>{lang === 'de' ? 'Objekt 2' : 'Object 2'}</h5>
            <label>m&#x2082; (kg): <input type="number" value={m2} onChange={(e) => { setM2(+e.target.value); setShowSolution(false); }} /></label>
            <label>v&#x2082; (m/s): <input type="number" value={v2} onChange={(e) => { setV2(+e.target.value); setShowSolution(false); }} /></label>
          </div>
          <div className="mom-calc-type">
            <label>
              <input type="radio" name="collType" checked={collType === 'elastic'}
                onChange={() => { setCollType('elastic'); setShowSolution(false); }} />
              {lang === 'de' ? 'Elastisch' : 'Elastic'}
            </label>
            <label>
              <input type="radio" name="collType" checked={collType === 'inelastic'}
                onChange={() => { setCollType('inelastic'); setShowSolution(false); }} />
              {lang === 'de' ? 'Perfekt inelastisch' : 'Perfectly Inelastic'}
            </label>
          </div>
        </div>

        <button className="mom-reveal-btn" onClick={() => setShowSolution(true)}>
          {lang === 'de' ? 'Loesung berechnen' : 'Calculate Solution'}
        </button>

        {showSolution && (
          <div className="mom-solution">
            <div className="mom-solution-step">
              <h5>{lang === 'de' ? 'Schritt 1: Gegebene Groessen' : 'Step 1: Given values'}</h5>
              <code>m&#x2081; = {m1} kg, v&#x2081; = {v1} m/s</code>
              <code>m&#x2082; = {m2} kg, v&#x2082; = {v2} m/s</code>
            </div>
            <div className="mom-solution-step">
              <h5>{lang === 'de' ? 'Schritt 2: Impulserhaltung' : 'Step 2: Conservation of momentum'}</h5>
              <code>m&#x2081;v&#x2081; + m&#x2082;v&#x2082; = {collType === 'elastic' ? "m\u2081v\u2081' + m\u2082v\u2082'" : '(m\u2081 + m\u2082)v\u0027'}</code>
              <code>{m1} &times; {v1} + {m2} &times; {v2} = {pTotal.toFixed(2)} kg&middot;m/s</code>
            </div>

            {collType === 'elastic' ? (
              <>
                <div className="mom-solution-step">
                  <h5>{lang === 'de' ? 'Schritt 3: Energieerhaltung (elastisch)' : 'Step 3: Energy conservation (elastic)'}</h5>
                  <code>&frac12;m&#x2081;v&#x2081;&sup2; + &frac12;m&#x2082;v&#x2082;&sup2; = &frac12;m&#x2081;v&#x2081;&prime;&sup2; + &frac12;m&#x2082;v&#x2082;&prime;&sup2;</code>
                  <code>KE_initial = {keInitial.toFixed(2)} J</code>
                </div>
                <div className="mom-solution-step">
                  <h5>{lang === 'de' ? 'Schritt 4: Formeln fuer elastischen Stoss' : 'Step 4: Elastic collision formulas'}</h5>
                  <code>v&#x2081;&prime; = ((m&#x2081; - m&#x2082;)v&#x2081; + 2m&#x2082;v&#x2082;) / (m&#x2081; + m&#x2082;)</code>
                  <code>v&#x2081;&prime; = (({m1} - {m2}) &times; {v1} + 2 &times; {m2} &times; {v2}) / ({m1} + {m2})</code>
                  <code className="mom-result-code">v&#x2081;&prime; = {v1f_elastic.toFixed(4)} m/s</code>
                  <br />
                  <code>v&#x2082;&prime; = ((m&#x2082; - m&#x2081;)v&#x2082; + 2m&#x2081;v&#x2081;) / (m&#x2081; + m&#x2082;)</code>
                  <code>v&#x2082;&prime; = (({m2} - {m1}) &times; {v2} + 2 &times; {m1} &times; {v1}) / ({m1} + {m2})</code>
                  <code className="mom-result-code">v&#x2082;&prime; = {v2f_elastic.toFixed(4)} m/s</code>
                </div>
                <div className="mom-solution-step">
                  <h5>{lang === 'de' ? 'Schritt 5: Verifikation' : 'Step 5: Verification'}</h5>
                  <code>p_final = {m1} &times; {v1f_elastic.toFixed(4)} + {m2} &times; {v2f_elastic.toFixed(4)} = {(m1 * v1f_elastic + m2 * v2f_elastic).toFixed(4)} kg&middot;m/s</code>
                  <code>KE_final = {keFinal_elastic.toFixed(4)} J</code>
                  <p className="mom-check">{Math.abs(pTotal - (m1 * v1f_elastic + m2 * v2f_elastic)) < 0.01 ? '\u2705' : '\u274C'} {lang === 'de' ? 'Impuls erhalten' : 'Momentum conserved'}</p>
                  <p className="mom-check">{Math.abs(keInitial - keFinal_elastic) < 0.01 ? '\u2705' : '\u274C'} {lang === 'de' ? 'Energie erhalten' : 'Energy conserved'}</p>
                </div>
              </>
            ) : (
              <>
                <div className="mom-solution-step">
                  <h5>{lang === 'de' ? 'Schritt 3: Endgeschwindigkeit (perfekt inelastisch)' : 'Step 3: Final velocity (perfectly inelastic)'}</h5>
                  <code>v&prime; = p_total / (m&#x2081; + m&#x2082;)</code>
                  <code>v&prime; = {pTotal.toFixed(2)} / ({m1} + {m2})</code>
                  <code className="mom-result-code">v&prime; = {vf_inelastic.toFixed(4)} m/s</code>
                </div>
                <div className="mom-solution-step">
                  <h5>{lang === 'de' ? 'Schritt 4: Energieverlust' : 'Step 4: Energy loss'}</h5>
                  <code>KE_initial = {keInitial.toFixed(2)} J</code>
                  <code>KE_final = {keFinal_inelastic.toFixed(4)} J</code>
                  <code className="mom-result-code">&Delta;KE = {(keInitial - keFinal_inelastic).toFixed(4)} J ({lang === 'de' ? 'verloren' : 'lost'})</code>
                  <p className="mom-check">{'\u2705'} {lang === 'de' ? 'Impuls erhalten' : 'Momentum conserved'}, {'\u274C'} {lang === 'de' ? 'KE nicht erhalten' : 'KE not conserved'}</p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Section 6: Real-World Applications ─── */
function RealWorldApplications() {
  const { lang } = useLang();

  const apps = [
    {
      title_en: 'Car Crashes & Crumple Zones',
      title_de: 'Autounfaelle & Knautschzonen',
      text_en: 'Crumple zones increase the collision time \u0394t. Since J = F\u00B7\u0394t is fixed (same momentum change), a longer time means less force on passengers. Seatbelts and airbags work the same way.',
      text_de: 'Knautschzonen verlaengern die Stosszeit \u0394t. Da J = F\u00B7\u0394t fest ist (gleiche Impulsaenderung), bedeutet laengere Zeit weniger Kraft auf die Insassen. Sicherheitsgurte und Airbags funktionieren genauso.',
      svg: (
        <svg viewBox="0 0 300 80" className="mom-app-svg">
          <rect x="20" y="30" width="80" height="30" rx="4" fill="#ff6644" opacity="0.6" />
          <text x="60" y="50" fill="#fff" fontSize="8" textAnchor="middle">{lang === 'de' ? 'Auto' : 'Car'}</text>
          <rect x="110" y="20" width="10" height="50" rx="2" fill="#444" />
          <text x="115" y="14" fill="#888" fontSize="7" textAnchor="middle">{lang === 'de' ? 'Wand' : 'Wall'}</text>
          <line x1="20" y1="68" x2="100" y2="68" stroke="#ffd93d" strokeWidth="2" />
          <text x="60" y="78" fill="#ffd93d" fontSize="7" textAnchor="middle">&Delta;t {lang === 'de' ? '(Knautschzone)' : '(crumple zone)'}</text>
          <text x="200" y="30" fill="#aaa" fontSize="9">&uarr; &Delta;t &rarr; &darr; F</text>
          <text x="200" y="50" fill="#888" fontSize="8">{lang === 'de' ? 'Weniger Kraft = sicherer' : 'Less force = safer'}</text>
        </svg>
      ),
    },
    {
      title_en: 'Rocket Propulsion',
      title_de: 'Raketenantrieb',
      text_en: 'Rockets work by expelling mass (exhaust gas) at high velocity. By Newton\'s 3rd Law, the exhaust pushes the rocket forward. Thrust = (dm/dt) \u00B7 v_exhaust.',
      text_de: 'Raketen funktionieren durch Ausstossen von Masse (Abgas) mit hoher Geschwindigkeit. Nach Newtons 3. Gesetz drueckt das Abgas die Rakete nach vorne. Schub = (dm/dt) \u00B7 v_Abgas.',
      svg: (
        <svg viewBox="0 0 300 90" className="mom-app-svg">
          <rect x="130" y="15" width="30" height="50" rx="4" fill="#4466ff" opacity="0.7" />
          <polygon points="135,15 160,15 147,5" fill="#4466ff" opacity="0.7" />
          <line x1="145" y1="67" x2="145" y2="85" stroke="#ff6644" strokeWidth="3" markerEnd="url(#momRktD)" />
          <line x1="145" y1="13" x2="145" y2="2" stroke="#00d4ff" strokeWidth="3" markerEnd="url(#momRktU)" />
          <text x="160" y="80" fill="#ff6644" fontSize="8">v_exhaust</text>
          <text x="155" y="10" fill="#00d4ff" fontSize="8">{lang === 'de' ? 'Schub' : 'Thrust'}</text>
          <text x="200" y="35" fill="#aaa" fontSize="8">F = dm/dt &middot; v_ex</text>
          <text x="200" y="52" fill="#888" fontSize="7">{lang === 'de' ? 'p_Rakete + p_Abgas = const' : 'p_rocket + p_exhaust = const'}</text>
          <defs>
            <marker id="momRktD" markerWidth="6" markerHeight="6" refX="3" refY="0" orient="auto"><path d="M0,0 L3,6 L6,0Z" fill="#ff6644" /></marker>
            <marker id="momRktU" markerWidth="6" markerHeight="6" refX="3" refY="6" orient="auto"><path d="M0,6 L3,0 L6,6Z" fill="#00d4ff" /></marker>
          </defs>
        </svg>
      ),
    },
    {
      title_en: 'Newton\'s Cradle',
      title_de: 'Newton\'s Wiege (Kugelstosspendel)',
      text_en: 'When the first ball hits, momentum AND kinetic energy transfer through the chain. The last ball swings out with the same velocity. A beautiful demonstration of elastic collision.',
      text_de: 'Wenn die erste Kugel aufschlaegt, werden Impuls UND kinetische Energie durch die Kette uebertragen. Die letzte Kugel schwingt mit der gleichen Geschwindigkeit heraus. Eine schoene Demonstration des elastischen Stosses.',
      svg: (
        <svg viewBox="0 0 300 90" className="mom-app-svg">
          <line x1="80" y1="5" x2="80" y2="50" stroke="#555" strokeWidth="1" />
          <line x1="110" y1="5" x2="110" y2="50" stroke="#555" strokeWidth="1" />
          <line x1="140" y1="5" x2="140" y2="50" stroke="#555" strokeWidth="1" />
          <line x1="170" y1="5" x2="170" y2="50" stroke="#555" strokeWidth="1" />
          <line x1="200" y1="5" x2="200" y2="50" stroke="#555" strokeWidth="1" />
          <rect x="60" y="2" width="160" height="4" rx="2" fill="#333" />
          <circle cx="50" cy="55" r="10" fill="#00d4ff" opacity="0.8">
            <animate attributeName="cx" values="50;78;50" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="110" cy="58" r="10" fill="#888" />
          <circle cx="140" cy="58" r="10" fill="#888" />
          <circle cx="170" cy="58" r="10" fill="#888" />
          <circle cx="230" cy="55" r="10" fill="#ff6644" opacity="0.8">
            <animate attributeName="cx" values="230;202;230" dur="1.5s" repeatCount="indefinite" begin="0.3s" />
          </circle>
          <text x="140" y="85" fill="#888" fontSize="8" textAnchor="middle">{lang === 'de' ? 'p und KE uebertragen' : 'p and KE transferred'}</text>
        </svg>
      ),
    },
  ];

  return (
    <div className="mom-section">
      <h2 className="mom-section-title">
        {lang === 'de' ? '6. Anwendungen' : '6. Real-World Applications'}
      </h2>
      <div className="mom-explanation">
        <p>
          {lang === 'de'
            ? 'Die Impulserhaltung ist nicht nur ein theoretisches Konzept \u2014 sie hat weitreichende praktische Anwendungen in Technik, Sport und Alltag. Von der Sicherheitstechnik im Automobilbau bis hin zur Raumfahrt basieren zahlreiche Technologien auf dem Verstaendnis des Impulses.'
            : 'Conservation of momentum is not just a theoretical concept \u2014 it has far-reaching practical applications in engineering, sports, and everyday life. From automotive safety engineering to space travel, numerous technologies are based on understanding momentum.'}
        </p>
        <p>
          {lang === 'de'
            ? 'In der Teilchenphysik nutzen Wissenschaftler die Impulserhaltung, um unsichtbare Teilchen nachzuweisen. Wenn der gemessene Gesamtimpuls nach einer Kollision nicht mit dem Anfangsimpuls uebereinstimmt, muss ein unbeobachtetes Teilchen die Differenz tragen. Auf diese Weise wurde beispielsweise das Neutrino vorhergesagt, lange bevor es direkt nachgewiesen werden konnte.'
            : 'In particle physics, scientists use conservation of momentum to detect invisible particles. If the measured total momentum after a collision does not match the initial momentum, an unobserved particle must carry the difference. This is how the neutrino was predicted long before it could be directly detected.'}
        </p>
      </div>
      <div className="mom-apps-grid">
        {apps.map((app, i) => (
          <div key={i} className="mom-app-card">
            <h4>{lang === 'de' ? app.title_de : app.title_en}</h4>
            <p>{lang === 'de' ? app.text_de : app.text_en}</p>
            <div className="mom-app-svg-wrap">{app.svg}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Section 7: Practice Problems ─── */
function PracticeProblems() {
  const { lang } = useLang();
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const problems = [
    {
      q_en: 'A 1500 kg car moves at 20 m/s and collides with a stationary 1000 kg car. They stick together. What is their final velocity?',
      q_de: 'Ein 1500 kg Auto faehrt mit 20 m/s und kollidiert mit einem stehenden 1000 kg Auto. Sie kleben zusammen. Wie gross ist die Endgeschwindigkeit?',
      a_en: 'Using conservation of momentum:\nm\u2081v\u2081 + m\u2082v\u2082 = (m\u2081 + m\u2082)v\'\n1500 \u00D7 20 + 1000 \u00D7 0 = (1500 + 1000) \u00D7 v\'\n30000 = 2500 \u00D7 v\'\nv\' = 12.0 m/s',
      a_de: 'Impulserhaltung:\nm\u2081v\u2081 + m\u2082v\u2082 = (m\u2081 + m\u2082)v\'\n1500 \u00D7 20 + 1000 \u00D7 0 = (1500 + 1000) \u00D7 v\'\n30000 = 2500 \u00D7 v\'\nv\' = 12,0 m/s',
    },
    {
      q_en: 'A 0.15 kg baseball is pitched at 40 m/s and hit back at 50 m/s. If contact time is 0.002 s, what is the average force?',
      q_de: 'Ein 0,15 kg Baseball wird mit 40 m/s geworfen und mit 50 m/s zurueckgeschlagen. Bei einer Kontaktzeit von 0,002 s: Wie gross ist die durchschnittliche Kraft?',
      a_en: 'J = \u0394p = m(v_f - v_i)\n= 0.15 \u00D7 (50 - (-40))\n= 0.15 \u00D7 90 = 13.5 N\u00B7s\n\nF = J / \u0394t = 13.5 / 0.002\nF = 6750 N',
      a_de: 'J = \u0394p = m(v_f - v_i)\n= 0,15 \u00D7 (50 - (-40))\n= 0,15 \u00D7 90 = 13,5 N\u00B7s\n\nF = J / \u0394t = 13,5 / 0,002\nF = 6750 N',
    },
    {
      q_en: 'Two 5 kg balls collide elastically. Ball 1 moves at 8 m/s, ball 2 is at rest. What are their velocities after collision?',
      q_de: 'Zwei 5 kg Kugeln stossen elastisch zusammen. Kugel 1 bewegt sich mit 8 m/s, Kugel 2 steht still. Wie sind die Geschwindigkeiten nach dem Stoss?',
      a_en: 'For equal-mass elastic collision:\nv\u2081\' = ((m\u2081-m\u2082)v\u2081 + 2m\u2082v\u2082)/(m\u2081+m\u2082)\n= ((5-5)\u00D78 + 2\u00D75\u00D70) / (5+5)\n= 0 m/s\n\nv\u2082\' = ((m\u2082-m\u2081)v\u2082 + 2m\u2081v\u2081)/(m\u2081+m\u2082)\n= ((5-5)\u00D70 + 2\u00D75\u00D78) / 10\n= 8 m/s\n\nBall 1 stops, ball 2 takes all the velocity!',
      a_de: 'Fuer elastischen Stoss gleicher Massen:\nv\u2081\' = ((m\u2081-m\u2082)v\u2081 + 2m\u2082v\u2082)/(m\u2081+m\u2082)\n= ((5-5)\u00D78 + 2\u00D75\u00D70) / (5+5)\n= 0 m/s\n\nv\u2082\' = ((m\u2082-m\u2081)v\u2082 + 2m\u2081v\u2081)/(m\u2081+m\u2082)\n= ((5-5)\u00D70 + 2\u00D75\u00D78) / 10\n= 8 m/s\n\nKugel 1 stoppt, Kugel 2 uebernimmt die gesamte Geschwindigkeit!',
    },
    {
      q_en: 'A 60 kg astronaut floats at rest. She throws a 5 kg tool at 12 m/s. What is her velocity afterward?',
      q_de: 'Eine 60 kg Astronautin schwebt in Ruhe. Sie wirft ein 5 kg Werkzeug mit 12 m/s. Wie gross ist ihre Geschwindigkeit danach?',
      a_en: 'Initial momentum = 0 (both at rest)\n0 = m_astronaut \u00D7 v_astronaut + m_tool \u00D7 v_tool\n0 = 60 \u00D7 v_a + 5 \u00D7 12\nv_a = -60/60 = -1.0 m/s\n\nShe moves at 1.0 m/s in the opposite direction.',
      a_de: 'Anfangsimpuls = 0 (beide in Ruhe)\n0 = m_Astronautin \u00D7 v_Astronautin + m_Werkzeug \u00D7 v_Werkzeug\n0 = 60 \u00D7 v_a + 5 \u00D7 12\nv_a = -60/60 = -1,0 m/s\n\nSie bewegt sich mit 1,0 m/s in die entgegengesetzte Richtung.',
    },
    {
      q_en: 'A 2000 kg truck at 15 m/s hits a 1000 kg car at 10 m/s (same direction). After perfectly inelastic collision, what is the velocity? How much KE is lost?',
      q_de: 'Ein 2000 kg LKW mit 15 m/s trifft auf ein 1000 kg Auto mit 10 m/s (gleiche Richtung). Nach perfekt inelastischem Stoss: Geschwindigkeit? Wie viel KE geht verloren?',
      a_en: 'p = 2000\u00D715 + 1000\u00D710 = 30000 + 10000 = 40000 kg\u00B7m/s\nv\' = 40000 / (2000+1000) = 13.33 m/s\n\nKE_i = \u00BD(2000)(15\u00B2) + \u00BD(1000)(10\u00B2)\n= 225000 + 50000 = 275000 J\nKE_f = \u00BD(3000)(13.33\u00B2) = 266666.7 J\n\u0394KE = 275000 - 266666.7 = 8333.3 J lost',
      a_de: 'p = 2000\u00D715 + 1000\u00D710 = 30000 + 10000 = 40000 kg\u00B7m/s\nv\' = 40000 / (2000+1000) = 13,33 m/s\n\nKE_i = \u00BD(2000)(15\u00B2) + \u00BD(1000)(10\u00B2)\n= 225000 + 50000 = 275000 J\nKE_f = \u00BD(3000)(13,33\u00B2) = 266666,7 J\n\u0394KE = 275000 - 266666,7 = 8333,3 J verloren',
    },
    /* ─── 5 NEW problems ─── */
    {
      q_en: 'Recoil Problem: A 3 kg pistol fires a 0.01 kg bullet at 800 m/s. What is the recoil velocity of the pistol?',
      q_de: 'Rueckstoss-Problem: Eine 3 kg Pistole feuert eine 0,01 kg Kugel mit 800 m/s ab. Wie gross ist die Rueckstossgeschwindigkeit der Pistole?',
      a_en: 'Step 1: Initial state \u2014 both at rest.\np_initial = 0\n\nStep 2: Apply conservation of momentum:\nm_pistol \u00D7 v_pistol + m_bullet \u00D7 v_bullet = 0\n3 \u00D7 v_p + 0.01 \u00D7 800 = 0\n3 \u00D7 v_p + 8 = 0\nv_p = -8/3 = -2.667 m/s\n\nStep 3: Interpretation\nThe pistol recoils at 2.667 m/s in the opposite direction.\nThe negative sign indicates the direction is opposite to the bullet.\n\nVerification: p_total = 3\u00D7(-2.667) + 0.01\u00D7800 = -8 + 8 = 0 \u2713',
      a_de: 'Schritt 1: Anfangszustand \u2014 beide in Ruhe.\np_Anfang = 0\n\nSchritt 2: Impulserhaltung anwenden:\nm_Pistole \u00D7 v_Pistole + m_Kugel \u00D7 v_Kugel = 0\n3 \u00D7 v_p + 0,01 \u00D7 800 = 0\n3 \u00D7 v_p + 8 = 0\nv_p = -8/3 = -2,667 m/s\n\nSchritt 3: Interpretation\nDie Pistole bewegt sich mit 2,667 m/s in die entgegengesetzte Richtung.\nDas negative Vorzeichen zeigt die Richtung entgegen der Kugel an.\n\nVerifikation: p_gesamt = 3\u00D7(-2,667) + 0,01\u00D7800 = -8 + 8 = 0 \u2713',
    },
    {
      q_en: 'Explosion: A 10 kg object at rest explodes into two pieces. Piece A (3 kg) flies to the right at 20 m/s. What is the velocity of piece B (7 kg)?',
      q_de: 'Explosion: Ein 10 kg Objekt in Ruhe explodiert in zwei Teile. Teil A (3 kg) fliegt mit 20 m/s nach rechts. Wie gross ist die Geschwindigkeit von Teil B (7 kg)?',
      a_en: 'Step 1: Initial state \u2014 object at rest.\np_initial = 0\n\nStep 2: After explosion, momentum is still conserved:\nm_A \u00D7 v_A + m_B \u00D7 v_B = 0\n3 \u00D7 20 + 7 \u00D7 v_B = 0\n60 + 7v_B = 0\nv_B = -60/7 = -8.571 m/s\n\nStep 3: Interpretation\nPiece B moves at 8.571 m/s to the LEFT.\nThe energy came from internal energy (chemical, spring, etc.).\n\nStep 4: Energy released\nKE_total = \u00BD(3)(20\u00B2) + \u00BD(7)(8.571\u00B2)\n= 600 + 257.1 = 857.1 J\nThis energy was stored internally before the explosion.',
      a_de: 'Schritt 1: Anfangszustand \u2014 Objekt in Ruhe.\np_Anfang = 0\n\nSchritt 2: Nach der Explosion bleibt der Impuls erhalten:\nm_A \u00D7 v_A + m_B \u00D7 v_B = 0\n3 \u00D7 20 + 7 \u00D7 v_B = 0\n60 + 7v_B = 0\nv_B = -60/7 = -8,571 m/s\n\nSchritt 3: Interpretation\nTeil B bewegt sich mit 8,571 m/s nach LINKS.\nDie Energie stammt aus innerer Energie (chemisch, Feder, etc.).\n\nSchritt 4: Freigesetzte Energie\nKE_gesamt = \u00BD(3)(20\u00B2) + \u00BD(7)(8,571\u00B2)\n= 600 + 257,1 = 857,1 J\nDiese Energie war vor der Explosion intern gespeichert.',
    },
    {
      q_en: 'Railway Coupling: A 20,000 kg rail car moving at 3 m/s couples with a stationary 30,000 kg rail car. Find the final velocity and the kinetic energy lost.',
      q_de: 'Eisenbahnwaggon-Kopplung: Ein 20.000 kg Waggon mit 3 m/s koppelt mit einem stehenden 30.000 kg Waggon. Bestimme die Endgeschwindigkeit und den Energieverlust.',
      a_en: 'Step 1: This is a perfectly inelastic collision (they couple).\nm\u2081 = 20000 kg, v\u2081 = 3 m/s\nm\u2082 = 30000 kg, v\u2082 = 0 m/s\n\nStep 2: Conservation of momentum:\nv\' = (m\u2081v\u2081 + m\u2082v\u2082) / (m\u2081 + m\u2082)\nv\' = (20000\u00D73 + 30000\u00D70) / (20000 + 30000)\nv\' = 60000 / 50000 = 1.2 m/s\n\nStep 3: Energy calculation:\nKE_i = \u00BD(20000)(3\u00B2) = 90000 J\nKE_f = \u00BD(50000)(1.2\u00B2) = 36000 J\n\u0394KE = 90000 - 36000 = 54000 J lost (60%)\n\nStep 4: The lost energy goes into deformation of couplers,\nheat, and sound during the coupling process.',
      a_de: 'Schritt 1: Perfekt inelastischer Stoss (Kopplung).\nm\u2081 = 20000 kg, v\u2081 = 3 m/s\nm\u2082 = 30000 kg, v\u2082 = 0 m/s\n\nSchritt 2: Impulserhaltung:\nv\' = (m\u2081v\u2081 + m\u2082v\u2082) / (m\u2081 + m\u2082)\nv\' = (20000\u00D73 + 30000\u00D70) / (20000 + 30000)\nv\' = 60000 / 50000 = 1,2 m/s\n\nSchritt 3: Energieberechnung:\nKE_i = \u00BD(20000)(3\u00B2) = 90000 J\nKE_f = \u00BD(50000)(1,2\u00B2) = 36000 J\n\u0394KE = 90000 - 36000 = 54000 J verloren (60%)\n\nSchritt 4: Die verlorene Energie geht in Verformung der Kupplungen,\nWaerme und Schall waehrend des Kopplungsvorgangs.',
    },
    {
      q_en: 'Ballistic Pendulum: A 0.05 kg bullet at 400 m/s embeds in a 5 kg wooden block suspended as a pendulum. How high does the block swing?',
      q_de: 'Ballistisches Pendel: Eine 0,05 kg Kugel mit 400 m/s bohrt sich in einen 5 kg Holzblock ein, der als Pendel aufgehaengt ist. Wie hoch schwingt der Block?',
      a_en: 'Step 1: Perfectly inelastic collision (bullet embeds).\nv\' = (m_b \u00D7 v_b) / (m_b + m_block)\nv\' = (0.05 \u00D7 400) / (0.05 + 5)\nv\' = 20 / 5.05 = 3.960 m/s\n\nStep 2: Now use energy conservation for the swing.\nKE at bottom = PE at top\n\u00BD(m_b + m_block)v\'\u00B2 = (m_b + m_block)gh\n\u00BDv\'\u00B2 = gh\nh = v\'\u00B2 / (2g)\nh = (3.960)\u00B2 / (2 \u00D7 9.81)\nh = 15.68 / 19.62\nh = 0.799 m \u2248 0.80 m\n\nStep 3: Interpretation\nThe block swings up approximately 80 cm.\nNote: We used momentum conservation for the collision,\nthen energy conservation for the swing \u2014 a classic\ntwo-step ballistic pendulum analysis.\n\nEnergy lost in collision:\nKE_bullet = \u00BD(0.05)(400\u00B2) = 4000 J\nKE_after = \u00BD(5.05)(3.96\u00B2) = 39.6 J\n\u0394KE = 3960.4 J lost (99%!) \u2014 mostly heat & deformation.',
      a_de: 'Schritt 1: Perfekt inelastischer Stoss (Kugel bohrt sich ein).\nv\' = (m_K \u00D7 v_K) / (m_K + m_Block)\nv\' = (0,05 \u00D7 400) / (0,05 + 5)\nv\' = 20 / 5,05 = 3,960 m/s\n\nSchritt 2: Energieerhaltung fuer das Schwingen.\nKE unten = PE oben\n\u00BD(m_K + m_Block)v\'\u00B2 = (m_K + m_Block)gh\n\u00BDv\'\u00B2 = gh\nh = v\'\u00B2 / (2g)\nh = (3,960)\u00B2 / (2 \u00D7 9,81)\nh = 15,68 / 19,62\nh = 0,799 m \u2248 0,80 m\n\nSchritt 3: Interpretation\nDer Block schwingt ca. 80 cm hoch.\nWir nutzen Impulserhaltung fuer den Stoss,\ndann Energieerhaltung fuer das Schwingen.\n\nEnergie im Stoss verloren:\nKE_Kugel = \u00BD(0,05)(400\u00B2) = 4000 J\nKE_danach = \u00BD(5,05)(3,96\u00B2) = 39,6 J\n\u0394KE = 3960,4 J verloren (99%!) \u2014 Waerme & Verformung.',
    },
    {
      q_en: '2D Collision (Billiard Balls): A 0.17 kg cue ball at 5 m/s (along x-axis) hits a stationary 0.17 kg ball. After collision, the cue ball moves at 3 m/s at 30\u00B0 above the x-axis. Find the velocity and direction of the target ball.',
      q_de: '2D-Stoss (Billardkugeln): Eine 0,17 kg Spielkugel mit 5 m/s (entlang der x-Achse) trifft eine stehende 0,17 kg Kugel. Nach dem Stoss bewegt sich die Spielkugel mit 3 m/s bei 30\u00B0 ueber der x-Achse. Bestimme Geschwindigkeit und Richtung der Zielkugel.',
      a_en: 'Step 1: Equal masses, so m cancels in momentum equations.\n\nx-component of momentum:\nv\u2081\u1d62 = v\u2081f\u00B7cos(30\u00B0) + v\u2082f\u00B7cos(\u03B8)\n5 = 3\u00B7cos(30\u00B0) + v\u2082f\u00B7cos(\u03B8)\n5 = 2.598 + v\u2082f\u00B7cos(\u03B8)\nv\u2082f\u00B7cos(\u03B8) = 2.402\n\ny-component of momentum:\n0 = v\u2081f\u00B7sin(30\u00B0) - v\u2082f\u00B7sin(\u03B8)\n0 = 3\u00B7sin(30\u00B0) - v\u2082f\u00B7sin(\u03B8)\nv\u2082f\u00B7sin(\u03B8) = 1.500\n\nStep 2: Solve for \u03B8 and v\u2082f:\ntan(\u03B8) = 1.500 / 2.402 = 0.6245\n\u03B8 = arctan(0.6245) = 32.0\u00B0 below x-axis\n\nv\u2082f = 1.500 / sin(32.0\u00B0) = 1.500 / 0.5299 = 2.831 m/s\n\nStep 3: Verification\np_x: 0.17\u00D75 = 0.85 vs 0.17\u00D7(2.598 + 2.402) = 0.17\u00D75 = 0.85 \u2713\np_y: 0 = 0.17\u00D7(1.5 - 1.5) = 0 \u2713\n\nStep 4: Check if elastic:\nKE_i = \u00BD(0.17)(5\u00B2) = 2.125 J\nKE_f = \u00BD(0.17)(3\u00B2) + \u00BD(0.17)(2.831\u00B2) = 0.765 + 0.681 = 1.446 J\nKE_f < KE_i \u2192 NOT perfectly elastic (some energy lost to spin/friction)',
      a_de: 'Schritt 1: Gleiche Massen, m kuerzt sich in den Impulsgleichungen.\n\nx-Komponente des Impulses:\nv\u2081\u1d62 = v\u2081f\u00B7cos(30\u00B0) + v\u2082f\u00B7cos(\u03B8)\n5 = 3\u00B7cos(30\u00B0) + v\u2082f\u00B7cos(\u03B8)\n5 = 2,598 + v\u2082f\u00B7cos(\u03B8)\nv\u2082f\u00B7cos(\u03B8) = 2,402\n\ny-Komponente des Impulses:\n0 = v\u2081f\u00B7sin(30\u00B0) - v\u2082f\u00B7sin(\u03B8)\n0 = 3\u00B7sin(30\u00B0) - v\u2082f\u00B7sin(\u03B8)\nv\u2082f\u00B7sin(\u03B8) = 1,500\n\nSchritt 2: Loese nach \u03B8 und v\u2082f:\ntan(\u03B8) = 1,500 / 2,402 = 0,6245\n\u03B8 = arctan(0,6245) = 32,0\u00B0 unter der x-Achse\n\nv\u2082f = 1,500 / sin(32,0\u00B0) = 1,500 / 0,5299 = 2,831 m/s\n\nSchritt 3: Verifikation\np_x: 0,17\u00D75 = 0,85 vs 0,17\u00D7(2,598 + 2,402) = 0,17\u00D75 = 0,85 \u2713\np_y: 0 = 0,17\u00D7(1,5 - 1,5) = 0 \u2713\n\nSchritt 4: Pruefe ob elastisch:\nKE_i = \u00BD(0,17)(5\u00B2) = 2,125 J\nKE_f = \u00BD(0,17)(3\u00B2) + \u00BD(0,17)(2,831\u00B2) = 0,765 + 0,681 = 1,446 J\nKE_f < KE_i \u2192 NICHT perfekt elastisch (Energieverlust durch Spin/Reibung)',
    },
  ];

  return (
    <div className="mom-section">
      <h2 className="mom-section-title">
        {lang === 'de' ? '7. Uebungsaufgaben' : '7. Practice Problems'}
      </h2>
      <div className="mom-explanation">
        <p>
          {lang === 'de'
            ? 'Die folgenden zehn Aufgaben decken verschiedene Aspekte der Impulserhaltung ab \u2014 von einfachen eindimensionalen Stoessen bis hin zu komplexen zweidimensionalen Problemen. Versuche jede Aufgabe zuerst selbst zu loesen, bevor du die Loesung aufdeckst. Achte besonders auf die Vorzeichen der Geschwindigkeiten!'
            : 'The following ten problems cover various aspects of momentum conservation \u2014 from simple one-dimensional collisions to complex two-dimensional problems. Try to solve each problem yourself before revealing the solution. Pay special attention to the signs of velocities!'}
        </p>
      </div>
      <div className="mom-problems">
        {problems.map((prob, i) => (
          <div key={i} className="mom-problem-card">
            <div className="mom-problem-q">
              <span className="mom-problem-num">{lang === 'de' ? 'Aufgabe' : 'Problem'} {i + 1}</span>
              <p>{lang === 'de' ? prob.q_de : prob.q_en}</p>
            </div>
            <button className="mom-problem-toggle" onClick={() => setRevealed((r) => ({ ...r, [i]: !r[i] }))}>
              {revealed[i]
                ? (lang === 'de' ? 'Loesung verbergen' : 'Hide Solution')
                : (lang === 'de' ? 'Loesung anzeigen' : 'Show Solution')}
            </button>
            {revealed[i] && (
              <pre className="mom-problem-solution">{lang === 'de' ? prob.a_de : prob.a_en}</pre>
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

export default function MomentumLearn() {
  const { lang } = useLang();

  return (
    <div className="mom-learn">
      <div className="mom-hero">
        <h2 className="mom-hero-title">
          {lang === 'de' ? 'Impulserhaltung \u2014 Deep Dive' : 'Conservation of Momentum \u2014 Deep Dive'}
        </h2>
        <p className="mom-hero-sub">
          {lang === 'de'
            ? 'Lerne Schritt fuer Schritt, was Impuls ist, warum er erhalten bleibt und wie du Stoss-Aufgaben loest.'
            : 'Learn step by step what momentum is, why it\'s conserved, and how to solve collision problems.'}
        </p>
      </div>
      <WhatIsMomentum />
      <WhyConserved />
      <ImpulseMomentum />
      <CollisionTypes />
      <CollisionCalculator />
      <RealWorldApplications />
      <PracticeProblems />
    </div>
  );
}
