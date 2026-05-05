import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { calculateDecay } from '../../api/client';

interface DecayResult {
  initial_amount: number;
  remaining_amount: number;
  fraction_remaining: number;
  percent_remaining: number;
  percent_decayed: number;
  number_of_half_lives: number;
  decay_constant: number;
  half_life: number;
  half_life_unit: string;
  time: number;
  curve: { time: number; amount: number }[];
  half_life_marks: { half_life_number: number; time: number; amount: number }[];
}

export default function DecayCalculator() {
  const { lang } = useLang();
  const [initialAmount, setInitialAmount] = useState('100');
  const [halfLife, setHalfLife] = useState('5730');
  const [time, setTime] = useState('11460');
  const [unit, setUnit] = useState('years');
  const [result, setResult] = useState<DecayResult | null>(null);
  const [error, setError] = useState('');

  async function handleCalc() {
    setError('');
    try {
      const data = await calculateDecay(
        parseFloat(initialAmount), parseFloat(halfLife), parseFloat(time), unit,
      );
      setResult(data);
    } catch {
      setError(td('nuc.calcError', lang));
    }
  }

  // SVG decay curve
  function renderCurve(r: DecayResult) {
    const W = 600, H = 300, PAD = 50;
    const plotW = W - 2 * PAD, plotH = H - 2 * PAD;
    const maxT = r.curve[r.curve.length - 1].time;
    const maxA = r.initial_amount;

    const toX = (t: number) => PAD + (t / maxT) * plotW;
    const toY = (a: number) => PAD + plotH - (a / maxA) * plotH;

    const pathD = r.curve.map((p, i) =>
      `${i === 0 ? 'M' : 'L'}${toX(p.time).toFixed(1)},${toY(p.amount).toFixed(1)}`
    ).join(' ');

    // Area fill
    const areaD = pathD +
      ` L${toX(maxT).toFixed(1)},${toY(0).toFixed(1)}` +
      ` L${toX(0).toFixed(1)},${toY(0).toFixed(1)} Z`;

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="nuc-decay-svg">
        <defs>
          <linearGradient id="decayGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(f => (
          <line key={`gy-${f}`}
            x1={PAD} y1={toY(f * maxA)} x2={W - PAD} y2={toY(f * maxA)}
            stroke="#1c1c38" strokeWidth="1"
          />
        ))}

        {/* Area fill */}
        <path d={areaD} fill="url(#decayGrad)" />

        {/* Curve */}
        <path d={pathD} fill="none" stroke="#00d4ff" strokeWidth="2" />

        {/* Half-life markers */}
        {r.half_life_marks.map(m => (
          <g key={m.half_life_number}>
            <line
              x1={toX(m.time)} y1={PAD} x2={toX(m.time)} y2={PAD + plotH}
              stroke="#ff6644" strokeWidth="1" strokeDasharray="4,3" opacity="0.6"
            />
            <circle cx={toX(m.time)} cy={toY(m.amount)} r="4" fill="#ff6644" />
            <text x={toX(m.time)} y={PAD - 6} textAnchor="middle"
              fill="#ff6644" fontSize="10" fontWeight="600">
              t{'\u00BD'} x{m.half_life_number}
            </text>
          </g>
        ))}

        {/* Current time marker */}
        <line
          x1={toX(r.time)} y1={PAD} x2={toX(r.time)} y2={PAD + plotH}
          stroke="#4caf50" strokeWidth="1.5" strokeDasharray="6,3"
        />
        <circle cx={toX(r.time)} cy={toY(r.remaining_amount)} r="5" fill="#4caf50" />

        {/* Axes */}
        <line x1={PAD} y1={PAD} x2={PAD} y2={PAD + plotH} stroke="#444" strokeWidth="1" />
        <line x1={PAD} y1={PAD + plotH} x2={W - PAD} y2={PAD + plotH} stroke="#444" strokeWidth="1" />

        {/* Y labels */}
        {[0, 0.25, 0.5, 0.75, 1].map(f => (
          <text key={`yl-${f}`} x={PAD - 6} y={toY(f * maxA) + 4}
            textAnchor="end" fill="#889" fontSize="10">
            {(f * maxA).toFixed(f === 0 ? 0 : 1)}
          </text>
        ))}

        {/* X label */}
        <text x={W / 2} y={H - 6} textAnchor="middle" fill="#889" fontSize="11">
          {td('nuc.time', lang)} ({r.half_life_unit})
        </text>

        {/* Y axis label */}
        <text x="14" y={H / 2} textAnchor="middle" fill="#889" fontSize="11"
          transform={`rotate(-90,14,${H / 2})`}>
          {td('nuc.amount', lang)}
        </text>
      </svg>
    );
  }

  return (
    <div className="nuc-decay-calc">
      <div className="nuc-inputs">
        <div className="nuc-input-group">
          <label>{td('nuc.initialAmount', lang)} (N{'\u2080'})</label>
          <input type="number" value={initialAmount}
            onChange={e => setInitialAmount(e.target.value)} />
        </div>
        <div className="nuc-input-group">
          <label>{td('nuc.halfLife', lang)} (t{'\u00BD'})</label>
          <input type="number" value={halfLife}
            onChange={e => setHalfLife(e.target.value)} />
        </div>
        <div className="nuc-input-group">
          <label>{td('nuc.elapsedTime', lang)} (t)</label>
          <input type="number" value={time}
            onChange={e => setTime(e.target.value)} />
        </div>
        <div className="nuc-input-group">
          <label>{td('nuc.unit', lang)}</label>
          <select value={unit} onChange={e => setUnit(e.target.value)}>
            <option value="years">{td('nuc.years', lang)}</option>
            <option value="days">{td('nuc.days', lang)}</option>
            <option value="hours">{td('nuc.hours', lang)}</option>
            <option value="minutes">{td('nuc.minutes', lang)}</option>
            <option value="seconds">{td('nuc.seconds', lang)}</option>
          </select>
        </div>
        <button className="nuc-btn" onClick={handleCalc}>
          {td('nuc.calculate', lang)}
        </button>
      </div>

      {error && <div className="nuc-error">{error}</div>}

      {result && (
        <>
          {/* Equation display */}
          <div className="nuc-equation">
            <span className="nuc-eq-label">{td('nuc.equation', lang)}:</span>
            <span className="nuc-eq-formula">
              N = {result.initial_amount} {'\u00D7'} (1/2)^({result.time}/{result.half_life})
              = <strong>{result.remaining_amount.toFixed(4)}</strong>
            </span>
          </div>

          {/* Results grid */}
          <div className="nuc-results-grid">
            <div className="nuc-result-card">
              <div className="nuc-result-label">{td('nuc.remaining', lang)}</div>
              <div className="nuc-result-value nuc-val-primary">
                {result.remaining_amount.toFixed(4)}
              </div>
            </div>
            <div className="nuc-result-card">
              <div className="nuc-result-label">{td('nuc.percentRemaining', lang)}</div>
              <div className="nuc-result-value">
                {result.percent_remaining.toFixed(2)}%
              </div>
            </div>
            <div className="nuc-result-card">
              <div className="nuc-result-label">{td('nuc.halfLivesPassed', lang)}</div>
              <div className="nuc-result-value">
                {result.number_of_half_lives.toFixed(3)}
              </div>
            </div>
            <div className="nuc-result-card">
              <div className="nuc-result-label">{td('nuc.decayConstant', lang)} ({'\u03BB'})</div>
              <div className="nuc-result-value nuc-val-mono">
                {result.decay_constant.toExponential(4)}
              </div>
            </div>
          </div>

          {/* Decay curve */}
          <div className="nuc-chart-container">
            <h3>{td('nuc.decayCurve', lang)}</h3>
            {renderCurve(result)}
            <div className="nuc-chart-legend">
              <span className="nuc-legend-item">
                <span className="nuc-legend-dot" style={{ background: '#00d4ff' }} />
                {td('nuc.decayCurve', lang)}
              </span>
              <span className="nuc-legend-item">
                <span className="nuc-legend-dot" style={{ background: '#ff6644' }} />
                {td('nuc.halfLifeMarks', lang)}
              </span>
              <span className="nuc-legend-item">
                <span className="nuc-legend-dot" style={{ background: '#4caf50' }} />
                {td('nuc.currentTime', lang)}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
