import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import { getHalfReactions, calculateCell } from '../../api/client';

interface HalfReaction {
  id: string;
  species: string;
  half_reaction: string;
  e0: number;
  n_electrons: number;
  category: string;
}

interface CellResult {
  e_cell: number;
  spontaneous: boolean;
  anode: HalfReaction;
  cathode: HalfReaction;
  anode_reaction: string;
  cathode_reaction: string;
  n_electrons: number;
  delta_g_kj: number;
}

// Solution colors for common ions
const ionColors: Record<string, string> = {
  cu2_cu: '#4499cc', cu: '#4499cc', cu2_cu1: '#88bbdd',
  fe: '#99aa66', fe3_fe2: '#cc8833',
  zn: '#cccccc', ni: '#88cc88', co: '#cc8888',
  mn: '#eeccdd', cr: '#6688bb', ag: '#ccccdd',
  pb: '#bbbbaa', cd: '#ddddcc', sn: '#ccccbb',
};

function getIonColor(id: string) {
  return ionColors[id] || '#99bbdd';
}

function CellDiagram({ result }: { result: CellResult; lang: string }) {
  const anodeColor = getIonColor(result.anode.id);
  const cathodeColor = getIonColor(result.cathode.id);

  return (
    <svg viewBox="0 0 600 360" width="600" height="360" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="anodeSol" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={anodeColor} stopOpacity="0.15" />
          <stop offset="100%" stopColor={anodeColor} stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="cathodeSol" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cathodeColor} stopOpacity="0.15" />
          <stop offset="100%" stopColor={cathodeColor} stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="wireGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff8844" />
          <stop offset="100%" stopColor="#44aaff" />
        </linearGradient>
        <linearGradient id="saltBridgeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#aaaa66" />
          <stop offset="100%" stopColor="#888844" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="600" height="360" fill="#0a0a18" rx="8" />

      {/* Left beaker (Anode) */}
      <rect x="40" y="140" width="180" height="180" rx="6" fill="none" stroke="#445" strokeWidth="2.5" />
      <rect x="42" y="160" width="176" height="158" rx="4" fill="url(#anodeSol)" />

      {/* Right beaker (Cathode) */}
      <rect x="380" y="140" width="180" height="180" rx="6" fill="none" stroke="#445" strokeWidth="2.5" />
      <rect x="382" y="160" width="176" height="158" rx="4" fill="url(#cathodeSol)" />

      {/* Anode electrode */}
      <rect x="110" y="90" width="16" height="220" rx="3" fill="#777" stroke="#555" strokeWidth="1" />
      <text x="118" y="82" textAnchor="middle" fill="#ff8844" fontSize="12" fontWeight="700">(−)</text>

      {/* Cathode electrode */}
      <rect x="450" y="90" width="16" height="220" rx="3" fill="#999" stroke="#777" strokeWidth="1" />
      <text x="458" y="82" textAnchor="middle" fill="#44aaff" fontSize="12" fontWeight="700">(+)</text>

      {/* Wire connecting electrodes */}
      <path d="M 126 95 L 126 50 L 450 50 L 450 95" fill="none" stroke="url(#wireGrad)" strokeWidth="3" strokeLinecap="round" />

      {/* Electron flow arrow */}
      <polygon points="310,42 322,47 322,53 310,58 310,54 298,50 310,46" fill="#00d4ff" opacity="0.9" />
      <text x="310" y="38" textAnchor="middle" fill="#00d4ff" fontSize="10" fontWeight="600">e−</text>

      {/* Voltmeter */}
      <circle cx="288" cy="50" r="16" fill="#101024" stroke="#334" strokeWidth="1.5" />
      <text x="288" y="54" textAnchor="middle" fill="#00d4ff" fontSize="9" fontWeight="700">V</text>

      {/* Salt bridge */}
      <path d="M 215 160 Q 215 115 260 115 L 340 115 Q 385 115 385 160" fill="none" stroke="url(#saltBridgeGrad)" strokeWidth="12" strokeLinecap="round" />
      <path d="M 215 160 Q 215 125 260 125 L 340 125 Q 385 125 385 160" fill="none" stroke="#0a0a18" strokeWidth="6" />
      <text x="300" y="112" textAnchor="middle" fill="#aaaa66" fontSize="9" fontWeight="600">
        KCl / KNO₃
      </text>

      {/* Labels */}
      <text x="130" y="345" textAnchor="middle" fill="#ff8844" fontSize="13" fontWeight="700">ANODE</text>
      <text x="470" y="345" textAnchor="middle" fill="#44aaff" fontSize="13" fontWeight="700">CATHODE</text>

      {/* Species labels */}
      <text x="130" y="250" textAnchor="middle" fill={anodeColor} fontSize="14" fontWeight="600">{result.anode.species}</text>
      <text x="470" y="250" textAnchor="middle" fill={cathodeColor} fontSize="14" fontWeight="600">{result.cathode.species}</text>

      {/* Oxidation / Reduction labels */}
      <text x="130" y="270" textAnchor="middle" fill="#ff884488" fontSize="10">Oxidation</text>
      <text x="470" y="270" textAnchor="middle" fill="#44aaff88" fontSize="10">Reduction</text>

      {/* E° labels on electrodes */}
      <text x="52" y="155" fill="#889" fontSize="9">E° = {result.anode.e0.toFixed(2)} V</text>
      <text x="392" y="155" fill="#889" fontSize="9">E° = {result.cathode.e0.toFixed(2)} V</text>

      {/* Ion movement indicators */}
      <text x="260" y="200" textAnchor="middle" fill="#aaaa6688" fontSize="9">{'← cations'}</text>
      <text x="340" y="200" textAnchor="middle" fill="#aaaa6688" fontSize="9">{'anions →'}</text>
    </svg>
  );
}

function getPracticalNote(anodeId: string, cathodeId: string, lang: string): string | null {
  const pair = [anodeId, cathodeId].sort().join('_');
  const notes: Record<string, Record<string, string>> = {
    'cu2_cu_zn': {
      en: 'This is the classic Daniell cell, one of the first practical batteries (1836).',
      de: 'Dies ist die klassische Daniell-Zelle, eine der ersten praktischen Batterien (1836).',
    },
    'cu2_cu_fe': {
      en: 'Iron-copper cells are used to demonstrate galvanic corrosion.',
      de: 'Eisen-Kupfer-Zellen werden zur Demonstration galvanischer Korrosion verwendet.',
    },
    'ag_zn': {
      en: 'Zinc-silver cells are used in hearing aids and watches.',
      de: 'Zink-Silber-Zellen werden in Hoergeraeten und Uhren verwendet.',
    },
    'h2_zn': {
      en: 'This explains why zinc dissolves in acid, producing hydrogen gas.',
      de: 'Dies erklaert, warum sich Zink in Saeure loest und Wasserstoff freisetzt.',
    },
    'cu2_cu_ag': {
      en: 'Copper-silver cells demonstrate the activity series of metals.',
      de: 'Kupfer-Silber-Zellen demonstrieren die Aktivitaetsreihe der Metalle.',
    },
    'fe_ni': {
      en: 'Iron-nickel batteries (Edison cells) are extremely durable and were used in industrial applications.',
      de: 'Eisen-Nickel-Batterien (Edison-Zellen) sind extrem langlebig und wurden in industriellen Anwendungen eingesetzt.',
    },
    'h2_pb': {
      en: 'Lead-acid batteries, based on lead chemistry, power most car starter motors.',
      de: 'Blei-Saeure-Batterien, basierend auf Blei-Chemie, betreiben die meisten Auto-Anlasser.',
    },
  };

  return notes[pair]?.[lang] || null;
}

export default function GalvanicCellBuilder() {
  const { lang } = useLang();
  const [reactions, setReactions] = useState<HalfReaction[]>([]);
  const [anodeId, setAnodeId] = useState('');
  const [cathodeId, setCathodeId] = useState('');
  const [result, setResult] = useState<CellResult | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getHalfReactions().then(data => {
      setReactions(data);
      if (data.length >= 2) {
        // Default: Zn anode, Cu cathode (Daniell cell)
        const znId = data.find((r: HalfReaction) => r.id === 'zn')?.id || data[0].id;
        const cuId = data.find((r: HalfReaction) => r.id === 'cu2_cu')?.id || data[1].id;
        setAnodeId(znId);
        setCathodeId(cuId);
      }
    });
  }, []);

  useEffect(() => {
    if (anodeId && cathodeId) {
      setError('');
      calculateCell(anodeId, cathodeId)
        .then(setResult)
        .catch(() => setError(td('echem.calcError', lang)));
    }
  }, [anodeId, cathodeId, lang]);

  const sortedByE0 = [...reactions].sort((a, b) => a.e0 - b.e0);

  return (
    <div className="gc-builder">
      <div className="gc-selectors">
        <div className="gc-selector">
          <label>{td('echem.anode', lang)} ({td('echem.oxidation', lang)})</label>
          <select value={anodeId} onChange={e => setAnodeId(e.target.value)}>
            {sortedByE0.map(r => (
              <option key={r.id} value={r.id}>
                {r.species} ({r.e0 > 0 ? '+' : ''}{r.e0.toFixed(2)} V) — {r.half_reaction}
              </option>
            ))}
          </select>
        </div>
        <div className="gc-selector">
          <label>{td('echem.cathode', lang)} ({td('echem.reduction', lang)})</label>
          <select value={cathodeId} onChange={e => setCathodeId(e.target.value)}>
            {sortedByE0.map(r => (
              <option key={r.id} value={r.id}>
                {r.species} ({r.e0 > 0 ? '+' : ''}{r.e0.toFixed(2)} V) — {r.half_reaction}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="calc-error">{error}</div>}

      {result && (
        <>
          <div className="gc-diagram-wrapper">
            <CellDiagram result={result} lang={lang} />
          </div>

          <div className="gc-results">
            <div className="gc-result-card">
              <h3>{td('echem.cellPotential', lang)}</h3>
              <div className={`gc-ecell ${result.e_cell >= 0 ? 'gc-ecell-pos' : 'gc-ecell-neg'}`}>
                E°<sub>cell</sub> = {result.e_cell > 0 ? '+' : ''}{result.e_cell.toFixed(4)} V
              </div>
              <div style={{ textAlign: 'center' }}>
                <span className={`gc-badge ${result.spontaneous ? 'gc-badge-yes' : 'gc-badge-no'}`}>
                  {result.spontaneous ? td('echem.spontaneous', lang) : td('echem.notSpontaneous', lang)}
                </span>
              </div>
            </div>

            <div className="gc-result-card">
              <h3>{td('echem.reactions', lang)}</h3>
              <div className="gc-reaction-label">{td('echem.anodeOxidation', lang)}</div>
              <div className="gc-reaction-line">{result.anode_reaction}</div>
              <div className="gc-reaction-label" style={{ marginTop: 8 }}>{td('echem.cathodeReduction', lang)}</div>
              <div className="gc-reaction-line">{result.cathode_reaction}</div>
            </div>

            <div className="gc-result-card">
              <h3>{td('echem.thermodynamics', lang)}</h3>
              <div className="gc-reaction-label">{td('echem.electronsTransferred', lang)}</div>
              <div className="gc-reaction-line">n = {result.n_electrons}</div>
              <div className="gc-reaction-label" style={{ marginTop: 8 }}>{td('echem.gibbsEnergy', lang)}</div>
              <div className="gc-delta-g">
                {'\u0394'}G° = {result.delta_g_kj.toFixed(2)} kJ/mol
              </div>
            </div>

            {getPracticalNote(anodeId, cathodeId, lang) && (
              <div className="gc-result-card">
                <h3>{td('echem.practicalNote', lang)}</h3>
                <div className="gc-note">{getPracticalNote(anodeId, cathodeId, lang)}</div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
