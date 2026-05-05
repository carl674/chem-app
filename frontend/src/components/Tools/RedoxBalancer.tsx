import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import {
  getRedoxExamples,
  getRedoxExampleDetail,
  balanceRedox,
} from '../../api/client';
import type {
  RedoxExampleSummary,
  RedoxResult,
} from '../../api/client';
import './Tools.css';

export default function RedoxBalancer() {
  const { lang } = useLang();
  const [examples, setExamples] = useState<RedoxExampleSummary[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [customEq, setCustomEq] = useState('');
  const [medium, setMedium] = useState<'acidic' | 'basic'>('acidic');
  const [result, setResult] = useState<RedoxResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  useEffect(() => {
    getRedoxExamples()
      .then(setExamples)
      .catch(() => {});
  }, []);

  async function handleSelectExample(id: string) {
    if (!id) {
      setSelectedId('');
      setResult(null);
      return;
    }
    setSelectedId(id);
    setError('');
    setResult(null);
    setLoading(true);
    setExpandedStep(null);
    try {
      const data = await getRedoxExampleDetail(id);
      setResult(data);
      setMedium(data.medium as 'acidic' | 'basic');
      setCustomEq(data.unbalanced);
    } catch (e: any) {
      setError(
        e.response?.data?.detail ||
          (lang === 'de' ? 'Fehler beim Laden' : 'Error loading example')
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleBalance() {
    const eq = customEq.trim();
    if (!eq) {
      setError(
        lang === 'de'
          ? 'Bitte eine Gleichung eingeben'
          : 'Please enter an equation'
      );
      return;
    }
    setError('');
    setResult(null);
    setLoading(true);
    setExpandedStep(null);
    try {
      const data = await balanceRedox(eq, medium);
      setResult(data);
    } catch (e: any) {
      setError(
        e.response?.data?.detail ||
          (lang === 'de'
            ? 'Gleichung nicht gefunden. Bitte ein Beispiel auswaehlen.'
            : 'Equation not found. Please select from examples.')
      );
    } finally {
      setLoading(false);
    }
  }

  const acidicExamples = examples.filter((e) => e.medium === 'acidic');
  const basicExamples = examples.filter((e) => e.medium === 'basic');
  const filteredExamples = medium === 'acidic' ? acidicExamples : basicExamples;

  return (
    <div className="solution-calc">
      <h2>{lang === 'de' ? 'Redox-Ausgleicher' : 'Redox Balancer'}</h2>

      <div className="calc-grid">
        <div className="calc-card" style={{ gridColumn: '1 / -1' }}>
          <h3>
            {lang === 'de'
              ? 'Redox-Gleichung mit der Halbreaktionsmethode ausgleichen'
              : 'Balance Redox Equation using the Half-Reaction Method'}
          </h3>

          {/* Medium Toggle */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button
              onClick={() => { setMedium('acidic'); setResult(null); setSelectedId(''); }}
              style={{
                background: medium === 'acidic' ? '#00d4ff' : '#101024',
                color: medium === 'acidic' ? '#060610' : '#888',
                border: `1px solid ${medium === 'acidic' ? '#00d4ff' : '#222244'}`,
                padding: '6px 18px',
                borderRadius: 6,
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {lang === 'de' ? 'Sauer' : 'Acidic'}
            </button>
            <button
              onClick={() => { setMedium('basic'); setResult(null); setSelectedId(''); }}
              style={{
                background: medium === 'basic' ? '#00d4ff' : '#101024',
                color: medium === 'basic' ? '#060610' : '#888',
                border: `1px solid ${medium === 'basic' ? '#00d4ff' : '#222244'}`,
                padding: '6px 18px',
                borderRadius: 6,
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {lang === 'de' ? 'Basisch' : 'Basic'}
            </button>
          </div>

          {/* Example Selector */}
          <div style={{ marginBottom: 14 }}>
            <label
              style={{
                fontSize: '0.75rem',
                color: '#667',
                display: 'block',
                marginBottom: 4,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                fontWeight: 700,
              }}
            >
              {lang === 'de' ? 'Beispiel auswaehlen' : 'Select Example'}
            </label>
            <select
              value={selectedId}
              onChange={(e) => handleSelectExample(e.target.value)}
              style={{
                width: '100%',
                background: '#080814',
                border: '1px solid #222244',
                borderRadius: 6,
                color: '#e0e0e0',
                padding: '8px 10px',
                fontSize: '0.85rem',
                outline: 'none',
              }}
            >
              <option value="">
                {lang === 'de'
                  ? '-- Beispiel waehlen --'
                  : '-- Choose an example --'}
              </option>
              {filteredExamples.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {lang === 'de' ? ex.name_de : ex.name_en} ({ex.unbalanced})
                </option>
              ))}
            </select>
          </div>

          {/* Custom Equation Input */}
          <div style={{ marginBottom: 12 }}>
            <label
              style={{
                fontSize: '0.75rem',
                color: '#667',
                display: 'block',
                marginBottom: 4,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                fontWeight: 700,
              }}
            >
              {lang === 'de'
                ? 'Oder Gleichung eingeben'
                : 'Or enter equation'}
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={customEq}
                onChange={(e) => setCustomEq(e.target.value)}
                placeholder="MnO4- + Fe2+ -> Mn2+ + Fe3+"
                onKeyDown={(e) => e.key === 'Enter' && handleBalance()}
                style={{
                  flex: 1,
                  background: '#080814',
                  border: '1px solid #222244',
                  borderRadius: 6,
                  color: '#e0e0e0',
                  padding: '8px 12px',
                  fontSize: '0.9rem',
                  fontFamily: 'monospace',
                  outline: 'none',
                }}
              />
              <button
                className="calc-btn"
                onClick={handleBalance}
                disabled={loading}
              >
                {loading
                  ? lang === 'de'
                    ? 'Laden...'
                    : 'Loading...'
                  : lang === 'de'
                  ? 'Ausgleichen'
                  : 'Balance'}
              </button>
            </div>
            <p
              className="calc-hint"
              style={{ marginTop: 4, marginBottom: 0 }}
            >
              {lang === 'de'
                ? 'Format: Reaktanten -> Produkte (z.B. MnO4- + Fe2+ -> Mn2+ + Fe3+)'
                : 'Format: Reactants -> Products (e.g. MnO4- + Fe2+ -> Mn2+ + Fe3+)'}
            </p>
          </div>

          {error && <div className="calc-error">{error}</div>}
        </div>

        {/* Results */}
        {result && (
          <>
            {/* Balanced Equation */}
            <div
              className="calc-card"
              style={{ gridColumn: '1 / -1' }}
            >
              <h3 style={{ marginBottom: 4 }}>
                {lang === 'de'
                  ? 'Ausgeglichene Gleichung'
                  : 'Balanced Equation'}
              </h3>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: '1.5rem',
                  textAlign: 'center',
                  padding: '16px 12px',
                  background: '#080814',
                  borderRadius: 8,
                  border: '1px solid #1a1a30',
                  letterSpacing: 1,
                  lineHeight: 1.6,
                }}
              >
                <EquationDisplay equation={result.balanced} />
              </div>
              <div
                style={{
                  textAlign: 'center',
                  color: '#4caf50',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  marginTop: 8,
                }}
              >
                &#10003;{' '}
                {lang === 'de'
                  ? `Ausgeglichen (${
                      result.medium === 'acidic'
                        ? 'saure Loesung'
                        : 'basische Loesung'
                    })`
                  : `Balanced (${result.medium} solution)`}
              </div>
            </div>

            {/* Half-Reactions */}
            <div className="calc-card">
              <h3 style={{ color: '#ff6b6b' }}>
                {lang === 'de'
                  ? 'Oxidationshalbreaktion'
                  : 'Oxidation Half-Reaction'}
              </h3>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: '1.1rem',
                  padding: '12px',
                  background: 'rgba(255, 107, 107, 0.06)',
                  border: '1px solid rgba(255, 107, 107, 0.15)',
                  borderRadius: 8,
                  textAlign: 'center',
                  color: '#e0e0e0',
                }}
              >
                <EquationDisplay
                  equation={result.oxidation_half}
                  accentColor="#ff6b6b"
                />
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: '0.8rem',
                  color: '#889',
                  textAlign: 'center',
                }}
              >
                {lang === 'de'
                  ? 'Elektronenverlust'
                  : 'Loss of electrons'}
              </div>
            </div>

            <div className="calc-card">
              <h3 style={{ color: '#4fc3f7' }}>
                {lang === 'de'
                  ? 'Reduktionshalbreaktion'
                  : 'Reduction Half-Reaction'}
              </h3>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: '1.1rem',
                  padding: '12px',
                  background: 'rgba(79, 195, 247, 0.06)',
                  border: '1px solid rgba(79, 195, 247, 0.15)',
                  borderRadius: 8,
                  textAlign: 'center',
                  color: '#e0e0e0',
                }}
              >
                <EquationDisplay
                  equation={result.reduction_half}
                  accentColor="#4fc3f7"
                />
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: '0.8rem',
                  color: '#889',
                  textAlign: 'center',
                }}
              >
                {lang === 'de'
                  ? 'Elektronenaufnahme'
                  : 'Gain of electrons'}
              </div>
            </div>

            {/* Electrons Transferred */}
            <div
              className="calc-card"
              style={{ gridColumn: '1 / -1' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                  padding: '8px 0',
                }}
              >
                <div
                  style={{
                    textAlign: 'center',
                    padding: '8px 20px',
                    background: 'rgba(255, 107, 107, 0.08)',
                    borderRadius: 8,
                    border: '1px solid rgba(255, 107, 107, 0.15)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.72rem',
                      color: '#ff6b6b',
                      textTransform: 'uppercase',
                      fontWeight: 700,
                      letterSpacing: 0.5,
                    }}
                  >
                    {lang === 'de' ? 'Oxidation' : 'Oxidation'}
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontSize: '1.6rem',
                      color: '#00d4ff',
                      fontWeight: 800,
                      fontFamily: 'monospace',
                    }}
                  >
                    {result.electrons_transferred}e&#8315;
                  </div>
                  <div
                    style={{
                      fontSize: '1.4rem',
                      color: '#556',
                      margin: '2px 0',
                    }}
                  >
                    &#8594;
                  </div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      color: '#889',
                      textTransform: 'uppercase',
                      fontWeight: 700,
                    }}
                  >
                    {lang === 'de'
                      ? 'Elektronen uebertragen'
                      : 'Electrons Transferred'}
                  </div>
                </div>
                <div
                  style={{
                    textAlign: 'center',
                    padding: '8px 20px',
                    background: 'rgba(79, 195, 247, 0.08)',
                    borderRadius: 8,
                    border: '1px solid rgba(79, 195, 247, 0.15)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.72rem',
                      color: '#4fc3f7',
                      textTransform: 'uppercase',
                      fontWeight: 700,
                      letterSpacing: 0.5,
                    }}
                  >
                    {lang === 'de' ? 'Reduktion' : 'Reduction'}
                  </div>
                </div>
              </div>
            </div>

            {/* Oxidation Numbers */}
            <div
              className="calc-card"
              style={{ gridColumn: '1 / -1' }}
            >
              <h3>
                {lang === 'de' ? 'Oxidationszahlen' : 'Oxidation Numbers'}
              </h3>
              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                {Object.entries(result.oxidation_numbers).map(
                  ([element, data]) => (
                    <div
                      key={element}
                      style={{
                        background: '#080814',
                        border: '1px solid #1a1a30',
                        borderRadius: 8,
                        padding: '10px 16px',
                        minWidth: 140,
                        flex: '1 1 140px',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '1.2rem',
                          fontWeight: 800,
                          color: '#00d4ff',
                          marginBottom: 6,
                        }}
                      >
                        {element}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: '0.9rem',
                          fontFamily: 'monospace',
                        }}
                      >
                        <span style={{ color: '#e0e0e0' }}>
                          {data.before}
                        </span>
                        <span style={{ color: '#556' }}>&#8594;</span>
                        <span style={{ color: '#e0e0e0' }}>
                          {data.after}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: '0.75rem',
                          color: data.change.includes('oxidation')
                            ? '#ff6b6b'
                            : data.change.includes('reduction')
                            ? '#4fc3f7'
                            : '#889',
                          marginTop: 4,
                          fontWeight: 600,
                        }}
                      >
                        {data.change}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Steps */}
            <div
              className="calc-card"
              style={{ gridColumn: '1 / -1' }}
            >
              <h3>
                {lang === 'de'
                  ? 'Schrittweise Loesung'
                  : 'Step-by-Step Solution'}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {result.steps.map((step) => (
                  <div
                    key={step.step}
                    style={{
                      background:
                        expandedStep === step.step
                          ? '#0c0c22'
                          : '#080814',
                      border: `1px solid ${
                        expandedStep === step.step
                          ? '#00d4ff33'
                          : '#1a1a30'
                      }`,
                      borderRadius: 8,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                    onClick={() =>
                      setExpandedStep(
                        expandedStep === step.step ? null : step.step
                      )
                    }
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '12px 16px',
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          background:
                            step.step === 9
                              ? '#4fc3f7'
                              : '#00d4ff',
                          color: '#060610',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: '0.85rem',
                          flexShrink: 0,
                        }}
                      >
                        {step.step}
                      </div>
                      <div
                        style={{
                          flex: 1,
                          color: '#e0e0e0',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                        }}
                      >
                        {lang === 'de'
                          ? step.description_de
                          : step.description_en}
                      </div>
                      <div
                        style={{
                          color: '#556',
                          fontSize: '1rem',
                          transition: 'transform 0.15s',
                          transform:
                            expandedStep === step.step
                              ? 'rotate(90deg)'
                              : 'rotate(0deg)',
                        }}
                      >
                        &#9656;
                      </div>
                    </div>
                    {expandedStep === step.step && (
                      <div
                        style={{
                          padding: '0 16px 14px 56px',
                          fontFamily: 'monospace',
                          fontSize: '0.85rem',
                          color: '#00d4ff',
                          whiteSpace: 'pre-wrap',
                          lineHeight: 1.6,
                        }}
                      >
                        {lang === 'de'
                          ? step.detail_de
                          : step.detail_en}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** Renders a chemical equation with colored coefficients */
function EquationDisplay({
  equation,
  accentColor = '#00d4ff',
}: {
  equation: string;
  accentColor?: string;
}) {
  // Split on " -> " or " → "
  const sides = equation.split(/\s*->\s*|\s*→\s*/);
  if (sides.length !== 2) {
    return <span style={{ color: '#e0e0e0' }}>{equation}</span>;
  }

  function renderSide(side: string) {
    const terms = side.split(/\s*\+\s*/);
    return terms.map((term, i) => {
      // Match leading coefficient (number possibly followed by species)
      const match = term.match(/^(\d+)(.+)/);
      return (
        <span key={i}>
          {i > 0 && (
            <span style={{ color: '#556', margin: '0 6px' }}> + </span>
          )}
          {match ? (
            <>
              <span
                style={{
                  color: accentColor,
                  fontWeight: 800,
                  fontSize: '1.1em',
                }}
              >
                {match[1]}
              </span>
              <span style={{ color: '#e0e0e0' }}>{match[2]}</span>
            </>
          ) : (
            <span style={{ color: '#e0e0e0' }}>{term}</span>
          )}
        </span>
      );
    });
  }

  return (
    <>
      {renderSide(sides[0])}
      <span style={{ color: '#556', margin: '0 10px', fontSize: '0.9em' }}>
        &#8594;
      </span>
      {renderSide(sides[1])}
    </>
  );
}
