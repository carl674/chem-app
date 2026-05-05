import { useState, useEffect } from 'react';
import axios from 'axios';
import { useLang } from '../../i18n/LanguageContext';
import './Tools.css';

const api = axios.create({ baseURL: `http://${window.location.hostname}:8000/api` });

interface CurvePoint { volume_ml: number; ph: number; }
interface EquivPoint { volume_ml: number; ph: number; }
interface IndicatorRec { id: string; name: string; name_de: string; range: string; suitable: boolean; color_acid: string; color_base: string; }

export default function TitrationSim() {
  const { lang } = useLang();
  const [chemicals, setChemicals] = useState<any>({});
  const [analyteId, setAnalyteId] = useState('hcl');
  const [analyteConc, setAnalyteConc] = useState(0.1);
  const [analyteVol, setAnalyteVol] = useState(25);
  const [titrantId, setTitrantId] = useState('naoh');
  const [titrantConc, setTitrantConc] = useState(0.1);
  const [curve, setCurve] = useState<CurvePoint[]>([]);
  const [equiv, setEquiv] = useState<EquivPoint | null>(null);
  const [halfEquiv, setHalfEquiv] = useState<any>(null);
  const [indicators, setIndicators] = useState<IndicatorRec[]>([]);
  const [titType, setTitType] = useState('');
  const [dropperPos, setDropperPos] = useState(0); // 0-100% of max volume
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/titration/chemicals').then(r => setChemicals(r.data.chemicals)).catch(() => {});
  }, []);

  async function runTitration() {
    setLoading(true);
    try {
      const { data } = await api.post('/titration/curve', {
        analyte_id: analyteId,
        analyte_conc: analyteConc,
        analyte_vol_ml: analyteVol,
        titrant_id: titrantId,
        titrant_conc: titrantConc,
      });
      setCurve(data.curve);
      setEquiv(data.equivalence_point);
      setHalfEquiv(data.half_equivalence);
      setIndicators(data.indicators);
      setTitType(lang === 'de' ? data.titration_type_de : data.titration_type_en);
      setDropperPos(0);
    } catch {}
    setLoading(false);
  }

  // Current pH based on dropper position
  const maxVol = curve.length > 0 ? curve[curve.length - 1].volume_ml : 50;
  const currentVol = (dropperPos / 100) * maxVol;
  const currentPh = curve.length > 0
    ? (curve.find((_, i) => i === curve.length - 1 || curve[i + 1].volume_ml > currentVol)?.ph ?? 7)
    : 7;

  // pH color
  function phColor(ph: number): string {
    if (ph < 3) return '#ff3333';
    if (ph < 5) return '#ff8833';
    if (ph < 6) return '#cccc33';
    if (ph < 8) return '#33cc33';
    if (ph < 10) return '#3388ff';
    return '#6633cc';
  }

  // SVG chart dimensions
  const chartW = 500, chartH = 280, padL = 45, padR = 15, padT = 15, padB = 30;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  function toX(vol: number) { return padL + (vol / maxVol) * plotW; }
  function toY(ph: number) { return padT + ((14 - ph) / 14) * plotH; }

  const curvePath = curve.length > 0
    ? `M ${curve.map(p => `${toX(p.volume_ml)},${toY(p.ph)}`).join(' L ')}`
    : '';

  const acids = Object.entries(chemicals).filter(([, c]: any) => (c as any).type?.includes('acid'));
  const bases = Object.entries(chemicals).filter(([, c]: any) => (c as any).type?.includes('base'));

  return (
    <div className="titration-sim">
      <h2>{lang === 'de' ? 'Titrationssimulator' : 'Titration Simulator'}</h2>

      <div className="titration-layout">
        {/* Setup panel */}
        <div className="titration-setup">
          <div className="setup-section">
            <label>{lang === 'de' ? 'Analyt (im Kolben)' : 'Analyte (in flask)'}</label>
            <select value={analyteId} onChange={e => setAnalyteId(e.target.value)}>
              <optgroup label={lang === 'de' ? 'Saeuren' : 'Acids'}>
                {acids.map(([id, c]: any) => <option key={id} value={id}>{c.name}</option>)}
              </optgroup>
              <optgroup label={lang === 'de' ? 'Basen' : 'Bases'}>
                {bases.map(([id, c]: any) => <option key={id} value={id}>{c.name}</option>)}
              </optgroup>
            </select>
            <div className="setup-row">
              <label>c =</label>
              <input type="number" step="0.01" min="0.001" value={analyteConc} onChange={e => setAnalyteConc(+e.target.value)} />
              <span>mol/L</span>
            </div>
            <div className="setup-row">
              <label>V =</label>
              <input type="number" step="1" min="1" value={analyteVol} onChange={e => setAnalyteVol(+e.target.value)} />
              <span>mL</span>
            </div>
          </div>

          <div className="setup-section">
            <label>{lang === 'de' ? 'Titrant (in Buerette)' : 'Titrant (in burette)'}</label>
            <select value={titrantId} onChange={e => setTitrantId(e.target.value)}>
              <optgroup label={lang === 'de' ? 'Basen' : 'Bases'}>
                {bases.map(([id, c]: any) => <option key={id} value={id}>{c.name}</option>)}
              </optgroup>
              <optgroup label={lang === 'de' ? 'Saeuren' : 'Acids'}>
                {acids.map(([id, c]: any) => <option key={id} value={id}>{c.name}</option>)}
              </optgroup>
            </select>
            <div className="setup-row">
              <label>c =</label>
              <input type="number" step="0.01" min="0.001" value={titrantConc} onChange={e => setTitrantConc(+e.target.value)} />
              <span>mol/L</span>
            </div>
          </div>

          <button className="titration-run-btn" onClick={runTitration} disabled={loading}>
            {loading ? '...' : (lang === 'de' ? 'Titration starten' : 'Run Titration')}
          </button>

          {/* Indicators */}
          {indicators.length > 0 && (
            <div className="indicator-recs">
              <h4>{lang === 'de' ? 'Indikatoren' : 'Indicators'}</h4>
              {indicators.map(ind => (
                <div key={ind.id} className={`indicator-rec ${ind.suitable ? 'suitable' : 'unsuitable'}`}>
                  <div className="indicator-colors">
                    <div className="ind-swatch" style={{ background: ind.color_acid }} />
                    <span className="ind-arrow">{'\u2192'}</span>
                    <div className="ind-swatch" style={{ background: ind.color_base }} />
                  </div>
                  <div>
                    <div className="ind-name">{lang === 'de' ? ind.name_de : ind.name}</div>
                    <div className="ind-range">{ind.range}</div>
                  </div>
                  {ind.suitable && <span className="ind-check">{'\u2713'}</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chart + dropper */}
        <div className="titration-chart-area">
          {curve.length > 0 && (
            <>
              <div className="titration-info-bar">
                <span className="tit-type">{titType}</span>
                {equiv && <span className="tit-equiv">
                  {lang === 'de' ? 'Aequivalenzpunkt' : 'Equivalence'}: {equiv.volume_ml} mL (pH {equiv.ph})
                </span>}
              </div>

              <svg width={chartW} height={chartH} className="ph-chart">
                {/* Grid */}
                {[0, 2, 4, 6, 7, 8, 10, 12, 14].map(ph => (
                  <g key={ph}>
                    <line x1={padL} y1={toY(ph)} x2={chartW - padR} y2={toY(ph)} stroke="#1a1a30" strokeWidth={ph === 7 ? 1 : 0.5} />
                    <text x={padL - 5} y={toY(ph) + 4} textAnchor="end" fill="#556" fontSize="10">{ph}</text>
                  </g>
                ))}
                {/* X axis labels */}
                {Array.from({ length: 6 }, (_, i) => (i / 5) * maxVol).map(v => (
                  <text key={v} x={toX(v)} y={chartH - 5} textAnchor="middle" fill="#556" fontSize="10">{Math.round(v)}</text>
                ))}
                <text x={chartW / 2} y={chartH} textAnchor="middle" fill="#667" fontSize="10">
                  {lang === 'de' ? 'Volumen Titrant (mL)' : 'Titrant Volume (mL)'}
                </text>
                <text x={12} y={chartH / 2} textAnchor="middle" fill="#667" fontSize="10" transform={`rotate(-90,12,${chartH / 2})`}>pH</text>

                {/* pH color band behind chart */}
                <defs>
                  <linearGradient id="ph-bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6633cc" stopOpacity="0.08" />
                    <stop offset="25%" stopColor="#3388ff" stopOpacity="0.08" />
                    <stop offset="50%" stopColor="#33cc33" stopOpacity="0.08" />
                    <stop offset="75%" stopColor="#cccc33" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#ff3333" stopOpacity="0.08" />
                  </linearGradient>
                </defs>
                <rect x={padL} y={padT} width={plotW} height={plotH} fill="url(#ph-bg)" />

                {/* Equivalence point line */}
                {equiv && (
                  <line x1={toX(equiv.volume_ml)} y1={padT} x2={toX(equiv.volume_ml)} y2={padT + plotH}
                    stroke="#00d4ff" strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />
                )}

                {/* Half-equivalence point */}
                {halfEquiv?.ph && (
                  <circle cx={toX(halfEquiv.volume_ml)} cy={toY(halfEquiv.ph)} r="4" fill="none" stroke="#ffaa33" strokeWidth="1.5" />
                )}

                {/* Curve */}
                <path d={curvePath} fill="none" stroke="#00d4ff" strokeWidth="2.5" strokeLinejoin="round" />

                {/* Current position indicator */}
                <circle cx={toX(currentVol)} cy={toY(currentPh)} r="6" fill={phColor(currentPh)} stroke="#fff" strokeWidth="1.5" />
                <line x1={toX(currentVol)} y1={padT} x2={toX(currentVol)} y2={padT + plotH}
                  stroke={phColor(currentPh)} strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
              </svg>

              {/* Dropper slider */}
              <div className="dropper-control">
                <span className="dropper-label">
                  {lang === 'de' ? 'Titrant zugeben:' : 'Add titrant:'}
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={dropperPos}
                  onChange={e => setDropperPos(+e.target.value)}
                  className="dropper-slider"
                />
                <div className="dropper-values">
                  <span className="dropper-vol">{currentVol.toFixed(1)} mL</span>
                  <span className="dropper-ph" style={{ color: phColor(currentPh) }}>pH {currentPh.toFixed(2)}</span>
                </div>
              </div>
            </>
          )}

          {curve.length === 0 && (
            <div className="chart-empty">
              {lang === 'de'
                ? 'Waehle Analyt und Titrant, dann klicke "Titration starten"'
                : 'Select analyte and titrant, then click "Run Titration"'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
