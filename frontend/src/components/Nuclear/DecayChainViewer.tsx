import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getDecayChain, getAvailableDecayChains } from '../../api/client';

interface ChainStep {
  step: number;
  isotope_id: string;
  symbol: string;
  name: string;
  atomic_number: number;
  mass_number: number;
  half_life: number | null;
  half_life_unit: string;
  decay_mode: string;
  is_stable: boolean;
}

function decayArrowLabel(mode: string): string {
  if (mode === 'alpha') return '\u03b1';
  if (mode === 'beta_minus') return '\u03b2\u207b';
  if (mode === 'beta_plus') return '\u03b2\u207a';
  if (mode === 'gamma') return '\u03b3';
  if (mode === 'beta_minus/gamma') return '\u03b2\u207b/\u03b3';
  if (mode === 'beta_minus/alpha') return '\u03b2\u207b/\u03b1';
  if (mode === 'stable') return '';
  return mode;
}

function decayModeColor(mode: string): string {
  if (mode.includes('alpha')) return '#ff8844';
  if (mode.includes('beta')) return '#4488ff';
  if (mode === 'gamma') return '#44cc66';
  return '#888';
}

function formatHL(hl: number | null, unit: string): string {
  if (hl === null || unit === 'stable') return 'Stable';
  if (hl >= 1e9) return `${(hl / 1e9).toFixed(2)}B y`;
  if (hl >= 1e6) return `${(hl / 1e6).toFixed(1)}M y`;
  if (hl < 0.001 && unit === 'seconds') return `${(hl * 1e6).toFixed(1)} \u00B5s`;
  const unitShort: Record<string, string> = {
    years: 'y', days: 'd', hours: 'h', minutes: 'min', seconds: 's',
  };
  return `${hl} ${unitShort[unit] || unit}`;
}

export default function DecayChainViewer() {
  const { lang } = useLang();
  const [chains, setChains] = useState<string[]>([]);
  const [selectedChain, setSelectedChain] = useState('U-238');
  const [steps, setSteps] = useState<ChainStep[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAvailableDecayChains().then(data => {
      setChains(data);
      if (data.length > 0) setSelectedChain(data[0]);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    getDecayChain(selectedChain).then(data => {
      setSteps(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [selectedChain]);

  return (
    <div className="nuc-chain-viewer">
      <div className="nuc-chain-select">
        <label>{td('nuc.selectChain', lang)}</label>
        <select value={selectedChain} onChange={e => setSelectedChain(e.target.value)}>
          {chains.map(c => (
            <option key={c} value={c}>{c} {td('nuc.decayChain', lang)}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="nuc-loading">{td('nuc.loading', lang)}</div>
      ) : (
        <div className="nuc-chain-flow-wrap">
          <div className="nuc-chain-flow">
            {steps.map((step, i) => (
              <div key={step.isotope_id} className="nuc-chain-segment">
                {/* Isotope box */}
                <div className={`nuc-chain-box ${step.is_stable ? 'nuc-chain-stable' : ''}`}>
                  <div className="nuc-chain-mass">{step.mass_number}</div>
                  <div className="nuc-chain-symbol">{step.symbol}</div>
                  <div className="nuc-chain-z">Z={step.atomic_number}</div>
                  <div className="nuc-chain-hl">
                    {formatHL(step.half_life, step.half_life_unit)}
                  </div>
                </div>

                {/* Arrow to next */}
                {i < steps.length - 1 && (
                  <div className="nuc-chain-arrow">
                    <svg viewBox="0 0 80 40" className="nuc-chain-arrow-svg">
                      <line x1="0" y1="20" x2="60" y2="20"
                        stroke={decayModeColor(step.decay_mode)} strokeWidth="2" />
                      <polygon points="60,14 74,20 60,26"
                        fill={decayModeColor(step.decay_mode)} />
                    </svg>
                    <span className="nuc-chain-arrow-label"
                      style={{ color: decayModeColor(step.decay_mode) }}>
                      {decayArrowLabel(step.decay_mode)}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="nuc-chain-legend">
        <span className="nuc-legend-item">
          <span className="nuc-legend-dot" style={{ background: '#ff8844' }} />
          {td('nuc.alpha', lang)}
        </span>
        <span className="nuc-legend-item">
          <span className="nuc-legend-dot" style={{ background: '#4488ff' }} />
          {td('nuc.beta', lang)}
        </span>
        <span className="nuc-legend-item">
          <span className="nuc-legend-dot" style={{ background: '#44cc66' }} />
          {td('nuc.gamma', lang)}
        </span>
      </div>
    </div>
  );
}
