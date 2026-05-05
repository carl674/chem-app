import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';

export default function DopplerTab() {
  const { lang } = useLang();
  const [f, setF] = useState(440);
  const [v, setV] = useState(343);
  const [vSrc, setVSrc] = useState(30);
  const [vObs, setVObs] = useState(0);
  const [srcApproach, setSrcApproach] = useState(true);
  const [obsApproach, setObsApproach] = useState(true);

  const numerator = v + (obsApproach ? vObs : -vObs);
  const denominator = v + (srcApproach ? -vSrc : vSrc);
  const fPrime = denominator !== 0 ? (f * numerator / denominator) : 0;

  return (
    <div>
      {/* Visualization */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Dopplereffekt - Visualisierung' : 'Doppler Effect - Visualization'}</h3>
        <p>
          {lang === 'de'
            ? 'Bewegt sich eine Schallquelle auf den Beobachter zu, werden die Wellenfronten gestaucht (hoehere Frequenz). Entfernt sie sich, werden sie gestreckt (niedrigere Frequenz).'
            : 'When a sound source moves toward the observer, wavefronts are compressed (higher frequency). When moving away, they are stretched (lower frequency).'}
        </p>
        <div className="acoustics-svg-container">
          <svg viewBox="0 0 520 200" className="acoustics-svg">
            {/* Wavefronts - offset circles */}
            {[25, 50, 75, 100, 125].map((r, i) => (
              <ellipse key={i} cx={220 - i * 10} cy={100} rx={r} ry={r}
                fill="none" stroke="#ff8844" strokeWidth={1.2} opacity={0.25 + i * 0.12} />
            ))}
            {/* Source */}
            <circle cx={220} cy={100} r={8} fill="#ffcc00" />
            <polygon points="230,95 245,100 230,105" fill="#ffcc00" />
            <text x={248} y={104} fill="#ffcc00" fontSize="11" fontWeight="bold">v_s</text>
            {/* Observer */}
            <circle cx={430} cy={100} r={6} fill="#66aaff" />
            <text x={420} y={85} fill="#66aaff" fontSize="10">{lang === 'de' ? 'Beobachter' : 'Observer'}</text>
            {/* Labels */}
            <text x={20} y={20} fill="#ffcc00" fontSize="11">
              {lang === 'de' ? 'Gestaucht (hoeheres f)' : 'Compressed (higher f)'}
            </text>
            <text x={340} y={190} fill="#888" fontSize="11">
              {lang === 'de' ? 'Gestreckt (niedrigeres f)' : 'Stretched (lower f)'}
            </text>
            {/* Ambulance example */}
            <rect x={195} y={92} width={50} height={16} rx={3} fill="#ff6b6b" opacity={0.6} />
            <text x={202} y={103} fill="#fff" fontSize="8">
              {lang === 'de' ? 'Sirene' : 'Siren'}
            </text>
          </svg>
        </div>
      </div>

      {/* Calculator */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Doppler-Rechner' : 'Doppler Calculator'}</h3>
        <div className="acoustics-formula">
          {"f' = f \u00D7 (v \u00B1 v_obs) / (v \u2213 v_src)"}
        </div>

        <div className="acoustics-calc-row">
          <span>{lang === 'de' ? 'Quellfrequenz' : 'Source frequency'} f =</span>
          <input type="number" className="acoustics-input" value={f}
            onChange={e => setF(Number(e.target.value))} /> Hz
        </div>
        <div className="acoustics-calc-row">
          <span>{lang === 'de' ? 'Schallgeschwindigkeit' : 'Speed of sound'} v =</span>
          <input type="number" className="acoustics-input" value={v}
            onChange={e => setV(Number(e.target.value))} /> m/s
        </div>
        <div className="acoustics-calc-row">
          <span>{lang === 'de' ? 'Quellgeschwindigkeit' : 'Source speed'} v_s =</span>
          <input type="number" className="acoustics-input" value={vSrc}
            onChange={e => setVSrc(Number(e.target.value))} /> m/s
          <button className={`acoustics-toggle ${srcApproach ? 'active' : ''}`}
            onClick={() => setSrcApproach(true)}>
            {lang === 'de' ? 'Naehert sich' : 'Approaching'}
          </button>
          <button className={`acoustics-toggle ${!srcApproach ? 'active' : ''}`}
            onClick={() => setSrcApproach(false)}>
            {lang === 'de' ? 'Entfernt sich' : 'Receding'}
          </button>
        </div>
        <div className="acoustics-calc-row">
          <span>{lang === 'de' ? 'Beobachtergeschwindigkeit' : 'Observer speed'} v_o =</span>
          <input type="number" className="acoustics-input" value={vObs}
            onChange={e => setVObs(Number(e.target.value))} /> m/s
          <button className={`acoustics-toggle ${obsApproach ? 'active' : ''}`}
            onClick={() => setObsApproach(true)}>
            {lang === 'de' ? 'Naehert sich' : 'Approaching'}
          </button>
          <button className={`acoustics-toggle ${!obsApproach ? 'active' : ''}`}
            onClick={() => setObsApproach(false)}>
            {lang === 'de' ? 'Entfernt sich' : 'Receding'}
          </button>
        </div>

        <div className="acoustics-result">
          f' = {fPrime.toFixed(1)} Hz
        </div>
      </div>

      {/* Real-world examples */}
      <div className="acoustics-card">
        <h3>{lang === 'de' ? 'Beispiele aus dem Alltag' : 'Real-World Examples'}</h3>
        <p>
          {lang === 'de'
            ? 'Krankenwagen-Sirene: Die Tonhoehe steigt beim Naeherkommen und sinkt beim Entfernen. Radar-Geschwindigkeitsmessung nutzt den Dopplereffekt mit elektromagnetischen Wellen. Auch der Rotverschiebung in der Astronomie liegt der Dopplereffekt zugrunde.'
            : 'Ambulance siren: pitch rises as it approaches and drops as it recedes. Radar speed guns use the Doppler effect with electromagnetic waves. The redshift in astronomy is also based on the Doppler effect.'}
        </p>
      </div>
    </div>
  );
}
