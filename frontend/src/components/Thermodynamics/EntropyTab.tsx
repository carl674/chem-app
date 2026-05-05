import { useState, useEffect, useRef } from 'react';
import { td } from '../../i18n/translations';
import type { Lang } from '../../i18n/translations';

interface Props {
  data: any;
  lang: Lang;
}

// Particle type
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
}

export default function EntropyTab({ data, lang }: Props) {
  const [phase, setPhase] = useState(0); // 0 = solid, 50 = liquid, 100 = gas

  if (!data) return <div style={{ color: '#8899aa', padding: '2rem', textAlign: 'center' }}>Loading...</div>;

  const def = data.definition;
  const factors = data.factors;
  const secondLaw = data.second_law;
  const thirdLaw = data.third_law;

  const phaseLabel = phase < 33
    ? td('thermo.solid', lang)
    : phase < 66
      ? td('thermo.liquid', lang)
      : td('thermo.gas', lang);

  const entropyPercent = Math.round(phase);

  return (
    <div>
      {/* Definition card */}
      <div className="thermo-card">
        <h3>{lang === 'de' ? def.name_de : def.name_en}</h3>
        <p>{lang === 'de' ? def.explanation_de : def.explanation_en}</p>
        <div className="thermo-formula">{def.formula}</div>
        <div className="thermo-analogy">
          {lang === 'de' ? def.analogy_de : def.analogy_en}
        </div>
      </div>

      {/* Entropy Visualizer */}
      <h3 className="thermo-section-header">{td('thermo.entropyVisualizer', lang)}</h3>
      <div className="entropy-viz-container">
        <EntropyParticlesSVG phase={phase} />

        <div className="entropy-phase-label">{phaseLabel}</div>

        <div className="entropy-bar">
          <span className="entropy-bar-label">{lang === 'de' ? 'Entropie' : 'Entropy'}:</span>
          <div style={{ width: '200px', height: '10px', background: '#1a2332', borderRadius: '5px', overflow: 'hidden' }}>
            <div
              className="entropy-bar-fill"
              style={{
                width: `${entropyPercent}%`,
                background: phase < 33 ? '#4da6ff' : phase < 66 ? '#ffd700' : '#ff6347',
              }}
            />
          </div>
          <span style={{ color: phase < 33 ? '#4da6ff' : phase < 66 ? '#ffd700' : '#ff6347', fontWeight: 700, fontSize: '0.9rem' }}>
            {phase < 33 ? (lang === 'de' ? 'Niedrig' : 'Low') : phase < 66 ? (lang === 'de' ? 'Mittel' : 'Medium') : (lang === 'de' ? 'Hoch' : 'High')}
          </span>
        </div>

        <div className="entropy-slider-container">
          <label>{td('thermo.solid', lang)}</label>
          <input
            type="range"
            className="entropy-slider"
            min="0"
            max="100"
            value={phase}
            onChange={e => setPhase(Number(e.target.value))}
          />
          <label>{td('thermo.gas', lang)}</label>
        </div>
      </div>

      {/* Factors that increase entropy */}
      <h3 className="thermo-section-header">
        {lang === 'de' ? factors.name_de : factors.name_en}
      </h3>
      <div className="thermo-grid">
        {factors.factors.map((f: any, i: number) => (
          <div key={i} className="entropy-factor-card">
            <h4>{lang === 'de' ? f.factor_de : f.factor_en}</h4>
            <p>{lang === 'de' ? (f.explanation_de || f.explanation_en) : f.explanation_en}</p>
            <div className="delta-s">{f.delta_s_en}</div>
            {f.example_en && (
              <div className="example">{f.example_en}</div>
            )}
          </div>
        ))}
      </div>

      {/* 2nd Law */}
      <div className="thermo-law-card">
        <h3>{lang === 'de' ? secondLaw.name_de : secondLaw.name_en}</h3>
        <p>{lang === 'de' ? secondLaw.explanation_de : secondLaw.explanation_en}</p>
      </div>

      {/* 3rd Law with visual */}
      <div className="thermo-law-card">
        <h3>{lang === 'de' ? thirdLaw.name_de : thirdLaw.name_en}</h3>
        <p>{lang === 'de' ? thirdLaw.explanation_de : thirdLaw.explanation_en}</p>
        <AbsoluteZeroVisual lang={lang} />
      </div>
    </div>
  );
}

/* ===== Entropy Particles SVG with Animation ===== */
function EntropyParticlesSVG({ phase }: { phase: number }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [, forceUpdate] = useState(0);

  const w = 500, h = 300;

  // Initialize particles in grid
  useEffect(() => {
    const cols = 6, rows = 6;
    const spacingX = 40, spacingY = 35;
    const offsetX = (w - (cols - 1) * spacingX) / 2;
    const offsetY = (h - (rows - 1) * spacingY) / 2;
    const pts: Particle[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = offsetX + c * spacingX;
        const by = offsetY + r * spacingY;
        pts.push({ x: bx, y: by, vx: 0, vy: 0, baseX: bx, baseY: by });
      }
    }
    particlesRef.current = pts;
  }, []);

  // Animation loop
  useEffect(() => {
    let running = true;
    const animate = () => {
      if (!running) return;
      const pts = particlesRef.current;
      const t = phase / 100; // 0 = solid, 1 = gas

      for (const p of pts) {
        if (t < 0.33) {
          // Solid: vibrate around base position
          const amp = 1 + t * 6;
          p.x = p.baseX + (Math.random() - 0.5) * amp;
          p.y = p.baseY + (Math.random() - 0.5) * amp;
        } else if (t < 0.66) {
          // Liquid: random walk, close together
          const speed = 0.5 + (t - 0.33) * 3;
          p.vx += (Math.random() - 0.5) * speed;
          p.vy += (Math.random() - 0.5) * speed;
          // Damping
          p.vx *= 0.92;
          p.vy *= 0.92;
          // Attraction to center region
          const cx = w / 2, cy = h / 2;
          const dx = cx - p.x, dy = cy - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 100) {
            p.vx += dx * 0.005;
            p.vy += dy * 0.005;
          }
          p.x += p.vx;
          p.y += p.vy;
        } else {
          // Gas: fast random motion, bounce off walls
          const speed = 1 + (t - 0.66) * 8;
          p.vx += (Math.random() - 0.5) * speed;
          p.vy += (Math.random() - 0.5) * speed;
          p.vx *= 0.96;
          p.vy *= 0.96;
          // Clamp velocity
          const maxV = 4;
          p.vx = Math.max(-maxV, Math.min(maxV, p.vx));
          p.vy = Math.max(-maxV, Math.min(maxV, p.vy));
          p.x += p.vx;
          p.y += p.vy;
          // Bounce
          const margin = 15;
          if (p.x < margin) { p.x = margin; p.vx *= -0.8; }
          if (p.x > w - margin) { p.x = w - margin; p.vx *= -0.8; }
          if (p.y < margin) { p.y = margin; p.vy *= -0.8; }
          if (p.y > h - margin) { p.y = h - margin; p.vy *= -0.8; }
        }
      }
      forceUpdate(n => n + 1);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => { running = false; cancelAnimationFrame(animRef.current); };
  }, [phase]);

  const t = phase / 100;
  const particleColor = t < 0.33 ? '#4da6ff' : t < 0.66 ? '#ffd700' : '#ff6347';
  const particleR = t < 0.33 ? 8 : t < 0.66 ? 7 : 5;

  return (
    <svg ref={svgRef} viewBox={`0 0 ${w} ${h}`} className="entropy-viz-svg">
      {/* Container border */}
      <rect x="5" y="5" width={w - 10} height={h - 10} fill="none" stroke="#2a3a4a" strokeWidth="2" rx="8"/>

      {/* Particles */}
      {particlesRef.current.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={particleR}
          fill={particleColor}
          opacity="0.85"
        >
          {t < 0.33 && (
            <animate attributeName="opacity" values="0.7;0.9;0.7" dur="0.5s" repeatCount="indefinite"/>
          )}
        </circle>
      ))}
    </svg>
  );
}

/* ===== Absolute Zero Visual ===== */
function AbsoluteZeroVisual({ lang }: { lang: Lang }) {
  const w = 400, h = 120;
  const cols = 8, rows = 3;
  const spacingX = 30, spacingY = 30;
  const offsetX = (w - (cols - 1) * spacingX) / 2;
  const offsetY = (h - (rows - 1) * spacingY) / 2;

  return (
    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ maxWidth: '400px', width: '100%' }}>
        <rect x="5" y="5" width={w - 10} height={h - 10} fill="#0a1015" stroke="#4da6ff44" strokeWidth="1.5" rx="8"/>
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => (
            <circle
              key={`${r}-${c}`}
              cx={offsetX + c * spacingX}
              cy={offsetY + r * spacingY}
              r="6"
              fill="#4da6ff"
              opacity="0.7"
            />
          ))
        )}
        <text x={w / 2} y={h - 10} fill="#4da6ff" fontSize="11" textAnchor="middle" fontWeight="600">
          0 K = -273.15{'\u00b0'}C {'\u2192'} S = 0 ({lang === 'de' ? 'Perfekter Kristall' : 'Perfect Crystal'})
        </text>
      </svg>
    </div>
  );
}
