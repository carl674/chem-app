import { useState, useEffect } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

const C = 299792458; // m/s

function gamma(v: number): number {
  const beta = v / C;
  if (beta >= 1) return Infinity;
  return 1 / Math.sqrt(1 - beta * beta);
}

function fmt(n: number, digits = 4): string {
  if (!isFinite(n)) return '\u221e';
  if (Math.abs(n) < 0.001 && n !== 0) return n.toExponential(2);
  if (Math.abs(n) >= 1e9) return n.toExponential(3);
  return n.toPrecision(digits);
}

export default function SpecialRelativity() {
  const { lang } = useLang();
  const de = lang === 'de';

  // --- Time dilation ---
  const [properTime, setProperTime] = useState('1');
  const [velocity, setVelocity] = useState('0.9');
  const [velUnit, setVelUnit] = useState<'frac' | 'ms'>('frac');

  const vMs = velUnit === 'frac' ? parseFloat(velocity) * C : parseFloat(velocity);
  const g = gamma(vMs);
  const dilatedTime = parseFloat(properTime) * g;

  // --- Length contraction ---
  const [properLength, setProperLength] = useState('1');
  const [velL, setVelL] = useState('0.9');
  const contractedLength = parseFloat(properLength) * Math.sqrt(1 - (parseFloat(velL)) ** 2);

  // --- Mass-energy ---
  const [massKg, setMassKg] = useState('1');
  const energy = parseFloat(massKg) * C * C;

  // --- Clock animation ---
  const [clockTick, setClockTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setClockTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const stationaryTime = clockTick;
  const movingTime = isFinite(g) ? clockTick / g : 0;

  // --- Twin paradox ---
  const [twinYears, setTwinYears] = useState('10');
  const [twinV, setTwinV] = useState('0.8');
  const twinGamma = gamma(parseFloat(twinV) * C);
  const earthAge = parseFloat(twinYears);
  const shipAge = isFinite(twinGamma) ? earthAge / twinGamma : 0;

  return (
    <div>
      {/* Time Dilation */}
      <div className="mp-card">
        <h3>{de ? 'Zeitdilatation' : 'Time Dilation'}</h3>
        <div className="mp-formula">{'\u0394t = \u0394t\u2080 / \u221a(1 \u2212 v\u00b2/c\u00b2)'}</div>

        <div className="mp-input-row">
          <label>{de ? 'Eigenzeit \u0394t\u2080' : 'Proper time \u0394t\u2080'}</label>
          <input type="number" value={properTime} onChange={e => setProperTime(e.target.value)} min="0" step="0.1" />
          <span style={{ color: '#888', fontSize: '0.82rem' }}>s</span>
        </div>

        <div className="mp-input-row">
          <label>{de ? 'Geschwindigkeit' : 'Velocity'}</label>
          <input type="number" value={velocity} onChange={e => setVelocity(e.target.value)} min="0" step="0.01" />
          <select value={velUnit} onChange={e => setVelUnit(e.target.value as 'frac' | 'ms')}>
            <option value="frac">{de ? 'Anteil von c' : 'fraction of c'}</option>
            <option value="ms">m/s</option>
          </select>
        </div>

        <div className="mp-result">
          <div className="mp-result-line">{de ? 'Lorentzfaktor' : 'Gamma factor'} {'\u03b3'} = <span>{fmt(g)}</span></div>
          <div className="mp-result-line">{de ? 'Dilatierte Zeit' : 'Dilated time'} {'\u0394t'} = <span>{fmt(dilatedTime)}</span> s</div>
        </div>

        {/* Clock visual */}
        <div className="mp-visual">
          <div className="mp-clocks">
            <div>
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="36" fill="none" stroke="#333" strokeWidth="2" />
                <line
                  x1="40" y1="40"
                  x2={40 + 28 * Math.sin((stationaryTime % 60) * Math.PI / 30)}
                  y2={40 - 28 * Math.cos((stationaryTime % 60) * Math.PI / 30)}
                  stroke="#4ade80" strokeWidth="2" strokeLinecap="round"
                />
                <circle cx="40" cy="40" r="3" fill="#4ade80" />
              </svg>
              <div className="mp-clock-label">{de ? 'Ruhend' : 'Stationary'}</div>
              <div className="mp-clock-time">{stationaryTime}s</div>
            </div>
            <div>
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="36" fill="none" stroke="#333" strokeWidth="2" />
                <line
                  x1="40" y1="40"
                  x2={40 + 28 * Math.sin((movingTime % 60) * Math.PI / 30)}
                  y2={40 - 28 * Math.cos((movingTime % 60) * Math.PI / 30)}
                  stroke="#a855f7" strokeWidth="2" strokeLinecap="round"
                />
                <circle cx="40" cy="40" r="3" fill="#a855f7" />
              </svg>
              <div className="mp-clock-label">{de ? 'Bewegt' : 'Moving'} ({velocity}c)</div>
              <div className="mp-clock-time">{movingTime.toFixed(1)}s</div>
            </div>
          </div>
        </div>
      </div>

      {/* Length Contraction */}
      <div className="mp-card">
        <h3>{de ? 'Laengenkontraktion' : 'Length Contraction'}</h3>
        <div className="mp-formula">{'L = L\u2080\u221a(1 \u2212 v\u00b2/c\u00b2)'}</div>

        <div className="mp-input-row">
          <label>{de ? 'Ruhelaenge L\u2080' : 'Proper length L\u2080'}</label>
          <input type="number" value={properLength} onChange={e => setProperLength(e.target.value)} min="0" step="0.1" />
          <span style={{ color: '#888', fontSize: '0.82rem' }}>m</span>
        </div>
        <div className="mp-input-row">
          <label>{de ? 'v (Anteil c)' : 'v (fraction of c)'}</label>
          <input type="number" value={velL} onChange={e => setVelL(e.target.value)} min="0" max="0.9999" step="0.01" />
        </div>

        <div className="mp-result">
          <div className="mp-result-line">{de ? 'Kontrahierte Laenge' : 'Contracted length'} L = <span>{fmt(contractedLength)}</span> m</div>
          <div className="mp-result-line">{de ? 'Verhaeltnis' : 'Ratio'} L/L{'\u2080'} = <span>{(Math.sqrt(1 - parseFloat(velL) ** 2) * 100).toFixed(1)}%</span></div>
        </div>

        <div className="mp-visual" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <div>
              <div style={{ width: '200px', height: '20px', borderRadius: '4px', background: 'linear-gradient(90deg, #4ade80, #22c55e)', marginBottom: '4px' }} />
              <span style={{ color: '#888', fontSize: '0.75rem' }}>{de ? 'Ruhelaenge' : 'Rest length'} (L{'\u2080'})</span>
            </div>
            <div>
              <div style={{
                width: `${Math.max(10, 200 * Math.sqrt(1 - Math.min(parseFloat(velL) || 0, 0.9999) ** 2))}px`,
                height: '20px', borderRadius: '4px',
                background: 'linear-gradient(90deg, #a855f7, #6366f1)',
                transition: 'width 0.3s', marginBottom: '4px'
              }} />
              <span style={{ color: '#888', fontSize: '0.75rem' }}>{de ? 'Kontrahiert' : 'Contracted'} (v = {velL}c)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mass-Energy Equivalence */}
      <div className="mp-card">
        <h3>{de ? 'Masse-Energie-Aequivalenz' : 'Mass-Energy Equivalence'}</h3>
        <div className="mp-formula">E = mc{'\u00b2'}</div>

        <div className="mp-input-row">
          <label>{de ? 'Masse' : 'Mass'}</label>
          <input type="number" value={massKg} onChange={e => setMassKg(e.target.value)} min="0" step="0.01" />
          <span style={{ color: '#888', fontSize: '0.82rem' }}>kg</span>
        </div>

        <div className="mp-result">
          <div className="mp-result-line">{de ? 'Energie' : 'Energy'} E = <span>{energy.toExponential(3)}</span> J</div>
          <div className="mp-result-line">= <span>{(energy / 3.6e6).toExponential(3)}</span> kWh</div>
          <div className="mp-result-line">= <span>{(energy / 4.184e9).toExponential(3)}</span> {de ? 'Tonnen TNT' : 'tons of TNT'}</div>
        </div>

        <div className="mp-info">
          <p>
            {de
              ? '1 kg Masse = 9\u00d710\u00b9\u2076 J \u2014 genug, um eine Stadt jahrelang mit Strom zu versorgen. Selbst eine Bueroklammer (~1 g) enthaelt ~90 Terajoule.'
              : '1 kg of mass = 9\u00d710\u00b9\u2076 J \u2014 enough to power a city for years. Even a paperclip (~1 g) contains ~90 terajoules of energy.'}
          </p>
        </div>
      </div>

      {/* Twin Paradox */}
      <div className="mp-card">
        <h3>{de ? 'Zwillingsparadoxon' : 'Twin Paradox'}</h3>
        <p>
          {de
            ? 'Ein Zwilling reist mit hoher Geschwindigkeit ins All und zurueck. Bei der Rueckkehr ist er juenger als sein Zwilling auf der Erde, weil die Zeit fuer den bewegten Beobachter langsamer vergeht.'
            : 'One twin travels at high speed into space and back. Upon return, they are younger than their Earth twin because time passes more slowly for the moving observer.'}
        </p>

        <div className="mp-input-row">
          <label>{de ? 'Erdzeit (Jahre)' : 'Earth time (years)'}</label>
          <input type="number" value={twinYears} onChange={e => setTwinYears(e.target.value)} min="1" step="1" />
        </div>
        <div className="mp-input-row">
          <label>{de ? 'Reisegeschw. (v/c)' : 'Travel speed (v/c)'}</label>
          <input type="number" value={twinV} onChange={e => setTwinV(e.target.value)} min="0" max="0.9999" step="0.01" />
        </div>

        <div className="mp-visual">
          <div className="mp-timeline">
            <div className="mp-timeline-row">
              <div className="mp-timeline-label">{de ? 'Erde' : 'Earth'}</div>
              <div className="mp-timeline-bar earth" style={{ width: `${Math.min(earthAge * 20, 300)}px` }} />
              <div className="mp-timeline-val">{earthAge.toFixed(1)} {de ? 'Jahre' : 'years'}</div>
            </div>
            <div className="mp-timeline-row">
              <div className="mp-timeline-label">{de ? 'Schiff' : 'Ship'}</div>
              <div className="mp-timeline-bar ship" style={{ width: `${Math.min(shipAge * 20, 300)}px` }} />
              <div className="mp-timeline-val">{shipAge.toFixed(1)} {de ? 'Jahre' : 'years'}</div>
            </div>
          </div>
        </div>

        <div className="mp-result">
          <div className="mp-result-line">
            {de ? 'Der reisende Zwilling ist' : 'The traveling twin is'}{' '}
            <span>{(earthAge - shipAge).toFixed(1)}</span>{' '}
            {de ? 'Jahre juenger' : 'years younger'}
          </div>
          <div className="mp-result-line">{'\u03b3'} = <span>{fmt(twinGamma)}</span></div>
        </div>
      </div>
    </div>
  );
}
