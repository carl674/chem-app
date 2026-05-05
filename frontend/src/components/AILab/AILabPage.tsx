import { useState, useRef } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import './AILab.css';

const API = `http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:8000`;

const EXAMPLES = [
  { emoji: '🔥', en: 'Burning Magnesium', de: 'Magnesium verbrennen', prompt_en: 'Burning magnesium ribbon in air - bright white flame, MgO formation', prompt_de: 'Magnesiumband in der Luft verbrennen - helle weiße Flamme, MgO-Bildung' },
  { emoji: '💧', en: 'Electrolysis of Water', de: 'Wasserelektrolyse', prompt_en: 'Electrolysis of water producing hydrogen and oxygen gas bubbles', prompt_de: 'Elektrolyse von Wasser mit Wasserstoff- und Sauerstoffgasblasen' },
  { emoji: '🌋', en: 'Volcano Reaction', de: 'Vulkan-Reaktion', prompt_en: 'Baking soda and vinegar volcano with foam eruption', prompt_de: 'Backpulver-Essig-Vulkan mit Schaumeruption' },
  { emoji: '🧪', en: 'Elephant Toothpaste', de: 'Elefantenzahnpasta', prompt_en: 'Elephant toothpaste - hydrogen peroxide with potassium iodide catalyst creating massive foam', prompt_de: 'Elefantenzahnpasta - Wasserstoffperoxid mit Kaliumiodid-Katalysator erzeugt massiven Schaum' },
  { emoji: '💜', en: 'Iodine Clock', de: 'Iod-Uhr Reaktion', prompt_en: 'Iodine clock reaction - two clear solutions mixed, sudden color change to deep blue', prompt_de: 'Iod-Uhr-Reaktion - zwei klare Lösungen gemischt, plötzlicher Farbumschlag zu tiefblau' },
  { emoji: '⚡', en: 'Sodium in Water', de: 'Natrium in Wasser', prompt_en: 'Dropping sodium metal into water - violent reaction, hydrogen gas, flames', prompt_de: 'Natrium in Wasser werfen - heftige Reaktion, Wasserstoffgas, Flammen' },
  { emoji: '🔬', en: 'Crystallization', de: 'Kristallisation', prompt_en: 'Copper sulfate crystallization from supersaturated solution - blue crystals forming', prompt_de: 'Kupfersulfat-Kristallisation aus übersättigter Lösung - blaue Kristalle bilden sich' },
  { emoji: '🧫', en: 'Acid-Base Titration', de: 'Säure-Base Titration', prompt_en: 'Acid-base titration with phenolphthalein indicator - colorless to pink endpoint', prompt_de: 'Säure-Base-Titration mit Phenolphthalein - farblos zu pink am Äquivalenzpunkt' },
  { emoji: '🔋', en: 'Daniell Cell', de: 'Daniell-Element', prompt_en: 'Building a Daniell cell - zinc and copper electrodes in their sulfate solutions, voltage generation', prompt_de: 'Daniell-Element bauen - Zink- und Kupferelektroden in Sulfatlösungen, Spannungserzeugung' },
  { emoji: '💨', en: 'Dry Ice Sublimation', de: 'Trockeneis Sublimation', prompt_en: 'Dry ice (solid CO2) sublimating - fog effect, bubbles in water, color change with indicator', prompt_de: 'Trockeneis (festes CO2) sublimiert - Nebeleffekt, Blasen in Wasser, Farbänderung mit Indikator' },
];

export default function AILabPage() {
  const { lang } = useLang();
  const [input, setInput] = useState('');
  const [html, setHtml] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  async function handleSubmit(experiment?: string) {
    const query = experiment || input;
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setHtml('');

    try {
      const res = await fetch(`${API}/api/ai-lab/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ experiment: query }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.detail || 'Something went wrong');
        return;
      }

      setHtml(data.html);
    } catch {
      setError(lang === 'de' ? 'Verbindung zum Server fehlgeschlagen' : 'Failed to connect to the server');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ailab-page">
      <div className="ailab-layout">
        {/* Sidebar */}
        <aside className="ailab-sidebar">
          <div className="ailab-brand">
            <span className="ailab-brand-icon">⚗️</span>
            <div>
              <h1 className="ailab-brand-title">LabAI</h1>
              <p className="ailab-brand-sub">{lang === 'de' ? 'KI-Chemielabor' : 'AI Chemistry Lab'}</p>
            </div>
          </div>

          <p className="ailab-desc">
            {lang === 'de'
              ? 'Beschreibe ein Chemie-Experiment und die KI generiert eine interaktive Simulation.'
              : 'Describe any chemistry experiment and AI generates an interactive simulation.'}
          </p>

          <div className="ailab-examples-label">
            {lang === 'de' ? 'Beispiel-Experimente' : 'Example Experiments'}
          </div>

          <div className="ailab-examples">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.en}
                onClick={() => {
                  const prompt = lang === 'de' ? ex.prompt_de : ex.prompt_en;
                  setInput(prompt);
                  handleSubmit(prompt);
                }}
                disabled={loading}
                className="ailab-example-btn"
              >
                <span>{ex.emoji}</span>
                <span>{lang === 'de' ? ex.de : ex.en}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main */}
        <main className="ailab-main">
          {/* Input bar */}
          <div className="ailab-input-bar">
            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="ailab-form">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lang === 'de'
                  ? 'Experiment beschreiben... (z.B. "Magnesium verbrennen" oder "Wasserelektrolyse")'
                  : 'Describe an experiment... (e.g. "burning magnesium" or "electrolysis of water")'}
                className="ailab-input"
                disabled={loading}
              />
              <button type="submit" disabled={loading || !input.trim()} className="ailab-submit">
                {loading ? (
                  <span className="ailab-spinner-wrap">
                    <span className="ailab-spinner" />
                    {lang === 'de' ? 'Generiert...' : 'Generating...'}
                  </span>
                ) : (
                  lang === 'de' ? 'Simulieren' : 'Simulate'
                )}
              </button>
            </form>
          </div>

          {/* Content area */}
          <div className="ailab-content">
            {loading && (
              <div className="ailab-loading">
                <div className="ailab-loading-spinner">
                  <div className="ailab-loading-ring" />
                  <span className="ailab-loading-icon">⚗️</span>
                </div>
                <p className="ailab-loading-text">
                  {lang === 'de' ? 'KI baut deine Simulation...' : 'AI is building your simulation...'}
                </p>
              </div>
            )}

            {error && (
              <div className="ailab-error">
                <p>{error}</p>
                <button onClick={() => setError('')}>
                  {lang === 'de' ? 'Schließen' : 'Dismiss'}
                </button>
              </div>
            )}

            {html && !loading && (
              <iframe
                ref={iframeRef}
                srcDoc={html}
                className="ailab-iframe"
                sandbox="allow-scripts"
                title="AI Chemistry Simulation"
              />
            )}

            {!html && !loading && !error && (
              <div className="ailab-empty">
                <div className="ailab-empty-icon">🧪</div>
                <h2>{lang === 'de' ? 'Dein KI-Chemielabor' : 'Your AI Chemistry Lab'}</h2>
                <p>
                  {lang === 'de'
                    ? 'Beschreibe ein beliebiges Experiment oben oder klicke ein Beispiel in der Seitenleiste. Die KI generiert eine vollständig interaktive, animierte Simulation.'
                    : 'Describe any experiment above or click an example from the sidebar. AI will generate a fully interactive, animated simulation.'}
                </p>
                <div className="ailab-tags">
                  {['🔥 Reactions', '💧 Solutions', '⚡ Electrochemistry', '🌈 Colors', '💨 Gas'].map((tag) => (
                    <span key={tag} className="ailab-tag">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
