import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { calculateBindingEnergy, getBECurve } from '../../api/client';

interface BEResult {
  z: number;
  a: number;
  n: number;
  total_binding_energy_mev: number;
  binding_energy_per_nucleon_mev: number;
  mass_defect_amu: number;
  mass_defect_mev: number;
  terms: {
    volume: number;
    surface: number;
    coulomb: number;
    asymmetry: number;
    pairing: number;
  };
}

interface CurvePoint {
  a: number;
  z: number;
  label: string;
  be_per_nucleon: number;
}

export default function BindingEnergyCalc() {
  const { lang } = useLang();
  const [z, setZ] = useState('26');
  const [a, setA] = useState('56');
  const [result, setResult] = useState<BEResult | null>(null);
  const [curve, setCurve] = useState<CurvePoint[]>([]);
  const [error, setError] = useState('');
  const [hovered, setHovered] = useState<CurvePoint | null>(null);

  useEffect(() => {
    getBECurve().then(setCurve).catch(() => {});
  }, []);

  async function handleCalc() {
    setError('');
    try {
      const data = await calculateBindingEnergy(parseInt(z), parseInt(a));
      setResult(data);
    } catch {
      setError(td('nuc.calcError', lang));
    }
  }

  // Render the BE/nucleon curve
  function renderBECurve() {
    if (curve.length === 0) return null;
    const W = 650, H = 320, PAD = 55;
    const plotW = W - 2 * PAD, plotH = H - 2 * PAD;

    const maxA = Math.max(...curve.map(p => p.a));
    const maxBE = Math.max(...curve.map(p => p.be_per_nucleon));
    const minBE = Math.min(...curve.map(p => p.be_per_nucleon));
    const beRange = maxBE - minBE;

    const toX = (aVal: number) => PAD + (aVal / maxA) * plotW;
    const toY = (be: number) => PAD + plotH - ((be - minBE) / beRange) * plotH;

    const pathD = curve.map((p, i) =>
      `${i === 0 ? 'M' : 'L'}${toX(p.a).toFixed(1)},${toY(p.be_per_nucleon).toFixed(1)}`
    ).join(' ');

    // Find Fe-56 peak
    const fe56 = curve.find(p => p.label === 'Fe-56');

    // Label a few notable nuclei
    const labeled = ['He-4', 'C-12', 'O-16', 'Fe-56', 'U-238'];

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="nuc-be-svg">
        {/* Grid */}
        {[0, 0.25, 0.5, 0.75, 1].map(f => {
          const yVal = minBE + f * beRange;
          return (
            <g key={`g-${f}`}>
              <line x1={PAD} y1={toY(yVal)} x2={W - PAD} y2={toY(yVal)}
                stroke="#1c1c38" strokeWidth="1" />
              <text x={PAD - 6} y={toY(yVal) + 4} textAnchor="end"
                fill="#889" fontSize="10">
                {yVal.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Curve */}
        <path d={pathD} fill="none" stroke="#ff8844" strokeWidth="2" />

        {/* Points */}
        {curve.map(p => (
          <circle
            key={p.label}
            cx={toX(p.a)} cy={toY(p.be_per_nucleon)} r="3"
            fill={labeled.includes(p.label) ? '#ff8844' : '#ff884466'}
            onMouseEnter={() => setHovered(p)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor: 'pointer' }}
          />
        ))}

        {/* Fe-56 peak line */}
        {fe56 && (
          <line x1={toX(fe56.a)} y1={toY(fe56.be_per_nucleon) - 5}
            x2={toX(fe56.a)} y2={PAD + plotH}
            stroke="#4caf50" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
        )}

        {/* Labels for notable nuclei */}
        {curve.filter(p => labeled.includes(p.label)).map(p => (
          <text key={`lbl-${p.label}`}
            x={toX(p.a)} y={toY(p.be_per_nucleon) - 8}
            textAnchor="middle" fill="#ccc" fontSize="10" fontWeight="600">
            {p.label}
          </text>
        ))}

        {/* Hovered tooltip */}
        {hovered && (
          <g>
            <rect x={toX(hovered.a) - 40} y={toY(hovered.be_per_nucleon) - 36}
              width="80" height="26" rx="4" fill="#1a1a2e" stroke="#333" />
            <text x={toX(hovered.a)} y={toY(hovered.be_per_nucleon) - 18}
              textAnchor="middle" fill="#00d4ff" fontSize="10" fontWeight="600">
              {hovered.label}: {hovered.be_per_nucleon.toFixed(3)} MeV
            </text>
          </g>
        )}

        {/* Axes */}
        <line x1={PAD} y1={PAD} x2={PAD} y2={PAD + plotH} stroke="#444" />
        <line x1={PAD} y1={PAD + plotH} x2={W - PAD} y2={PAD + plotH} stroke="#444" />

        {/* Axis labels */}
        <text x={W / 2} y={H - 6} textAnchor="middle" fill="#889" fontSize="11">
          {td('nuc.massNumber', lang)} (A)
        </text>
        <text x="12" y={H / 2} textAnchor="middle" fill="#889" fontSize="11"
          transform={`rotate(-90,12,${H / 2})`}>
          BE/{td('nuc.nucleon', lang)} (MeV)
        </text>

        {/* Fusion / Fission labels */}
        {fe56 && (
          <>
            <text x={toX(fe56.a / 3)} y={PAD + 16}
              textAnchor="middle" fill="#4488ff" fontSize="11" fontWeight="600" opacity="0.7">
              {'\u2190'} {td('nuc.fusion', lang)}
            </text>
            <text x={toX(fe56.a + (maxA - fe56.a) * 0.5)} y={PAD + 16}
              textAnchor="middle" fill="#ff6644" fontSize="11" fontWeight="600" opacity="0.7">
              {td('nuc.fission', lang)} {'\u2192'}
            </text>
          </>
        )}
      </svg>
    );
  }

  return (
    <div className="nuc-be-calc">
      <div className="nuc-inputs">
        <div className="nuc-input-group">
          <label>{td('nuc.protonNumber', lang)} (Z)</label>
          <input type="number" value={z} onChange={e => setZ(e.target.value)} min="1" max="118" />
        </div>
        <div className="nuc-input-group">
          <label>{td('nuc.massNumber', lang)} (A)</label>
          <input type="number" value={a} onChange={e => setA(e.target.value)} min="1" max="300" />
        </div>
        <button className="nuc-btn" onClick={handleCalc}>
          {td('nuc.calculate', lang)}
        </button>
      </div>

      {error && <div className="nuc-error">{error}</div>}

      {result && (
        <div className="nuc-be-results">
          <div className="nuc-results-grid">
            <div className="nuc-result-card">
              <div className="nuc-result-label">{td('nuc.totalBE', lang)}</div>
              <div className="nuc-result-value nuc-val-primary">
                {result.total_binding_energy_mev.toFixed(2)} MeV
              </div>
            </div>
            <div className="nuc-result-card">
              <div className="nuc-result-label">BE / {td('nuc.nucleon', lang)}</div>
              <div className="nuc-result-value">
                {result.binding_energy_per_nucleon_mev.toFixed(4)} MeV
              </div>
            </div>
            <div className="nuc-result-card">
              <div className="nuc-result-label">{td('nuc.massDefect', lang)}</div>
              <div className="nuc-result-value nuc-val-mono">
                {result.mass_defect_amu.toFixed(6)} u
              </div>
            </div>
          </div>

          {/* SEMF terms breakdown */}
          <div className="nuc-be-terms">
            <h4>{td('nuc.semfTerms', lang)}</h4>
            <div className="nuc-terms-grid">
              {Object.entries(result.terms).map(([key, val]) => (
                <div key={key} className="nuc-term-item">
                  <span className="nuc-term-name">{td(`nuc.term_${key}`, lang)}</span>
                  <span className={`nuc-term-val ${val >= 0 ? 'pos' : 'neg'}`}>
                    {val >= 0 ? '+' : ''}{val.toFixed(2)} MeV
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BE/nucleon curve */}
      <div className="nuc-chart-container">
        <h3>{td('nuc.beCurve', lang)}</h3>
        {renderBECurve()}
      </div>
    </div>
  );
}
