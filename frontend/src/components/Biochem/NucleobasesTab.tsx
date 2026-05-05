import { useState, useEffect } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';

interface Nucleobase {
  name: string;
  name_de: string;
  symbol: string;
  type: string;
  pairs_with: string;
  formula: string;
  molar_mass: number;
  smiles: string;
  bond_type: string;
  bond_type_de: string;
  dna_only: boolean;
  rna_only: boolean;
  description_en: string;
  description_de: string;
}

const TYPE_COLORS: Record<string, string> = {
  purine: '#6366f1',
  pyrimidine: '#ec4899',
};

export default function NucleobasesTab() {
  const { lang } = useLang();
  const [bases, setBases] = useState<Nucleobase[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    fetch(`http://${window.location.hostname}:8000/api/biochem/nucleobases`)
      .then(r => r.json())
      .then(data => { setBases(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="bio-loading">{td('bio.loading', lang)}</div>;

  const pairings = [
    { left: 'A', right: 'T', bonds: 2, label: 'DNA' },
    { left: 'A', right: 'U', bonds: 2, label: 'RNA' },
    { left: 'G', right: 'C', bonds: 3, label: 'DNA/RNA' },
  ];

  const getBase = (sym: string) => bases.find(b => b.symbol === sym);

  return (
    <div className="bio-nucleo-tab">
      {/* Base Pairing Diagram */}
      <div className="bio-pairing-section">
        <h3>{td('bio.basePairing', lang)}</h3>
        <div className="bio-pairing-cards">
          {pairings.map(p => {
            const left = getBase(p.left);
            const right = getBase(p.right);
            if (!left || !right) return null;
            return (
              <div key={`${p.left}-${p.right}`} className="bio-pair-card">
                <div className="bio-pair-label">{p.label}</div>
                <div className="bio-pair-visual">
                  <div
                    className="bio-pair-base"
                    style={{ borderColor: TYPE_COLORS[left.type] }}
                  >
                    <span className="bio-pair-symbol" style={{ color: TYPE_COLORS[left.type] }}>
                      {left.symbol}
                    </span>
                    <span className="bio-pair-name">
                      {lang === 'de' ? left.name_de : left.name}
                    </span>
                    <span className="bio-pair-type">{left.type}</span>
                  </div>
                  <div className="bio-pair-bonds">
                    {Array.from({ length: p.bonds }).map((_, i) => (
                      <div key={i} className="bio-bond-line" />
                    ))}
                    <span className="bio-bond-count">
                      {p.bonds} H-{td('bio.bonds', lang)}
                    </span>
                  </div>
                  <div
                    className="bio-pair-base"
                    style={{ borderColor: TYPE_COLORS[right.type] }}
                  >
                    <span className="bio-pair-symbol" style={{ color: TYPE_COLORS[right.type] }}>
                      {right.symbol}
                    </span>
                    <span className="bio-pair-name">
                      {lang === 'de' ? right.name_de : right.name}
                    </span>
                    <span className="bio-pair-type">{right.type}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Purine vs Pyrimidine */}
      <div className="bio-type-section">
        <h3>{td('bio.purineVsPyrimidine', lang)}</h3>
        <div className="bio-type-groups">
          {['purine', 'pyrimidine'].map(type => (
            <div key={type} className="bio-type-group">
              <div className="bio-type-header" style={{ color: TYPE_COLORS[type] }}>
                {type === 'purine' ? td('bio.purines', lang) : td('bio.pyrimidines', lang)}
                <span className="bio-type-ring">
                  {type === 'purine' ? td('bio.twoRings', lang) : td('bio.oneRing', lang)}
                </span>
              </div>
              <div className="bio-type-bases">
                {bases.filter(b => b.type === type).map(b => (
                  <div
                    key={b.symbol}
                    className={`bio-base-card ${selected === b.symbol ? 'selected' : ''}`}
                    style={{ borderColor: TYPE_COLORS[type] }}
                    onClick={() => setSelected(selected === b.symbol ? null : b.symbol)}
                  >
                    <div className="bio-base-symbol" style={{ color: TYPE_COLORS[type] }}>
                      {b.symbol}
                    </div>
                    <div className="bio-base-name">{lang === 'de' ? b.name_de : b.name}</div>
                    <div className="bio-base-formula">{b.formula}</div>
                    <div className="bio-base-tags">
                      {b.dna_only && <span className="bio-tag bio-tag-dna">DNA</span>}
                      {b.rna_only && <span className="bio-tag bio-tag-rna">RNA</span>}
                      {!b.dna_only && !b.rna_only && (
                        <>
                          <span className="bio-tag bio-tag-dna">DNA</span>
                          <span className="bio-tag bio-tag-rna">RNA</span>
                        </>
                      )}
                    </div>
                    {selected === b.symbol && (
                      <div className="bio-base-detail">
                        <div className="bio-detail-row">
                          <span className="bio-detail-label">{td('bio.pairsWith', lang)}</span>
                          <span>{b.pairs_with}</span>
                        </div>
                        <div className="bio-detail-row">
                          <span className="bio-detail-label">{td('bio.bondType', lang)}</span>
                          <span>{lang === 'de' ? b.bond_type_de : b.bond_type}</span>
                        </div>
                        <div className="bio-detail-row">
                          <span className="bio-detail-label">{td('bio.molarMass', lang)}</span>
                          <span>{b.molar_mass} g/mol</span>
                        </div>
                        <div className="bio-detail-row">
                          <span className="bio-detail-label">SMILES</span>
                          <code>{b.smiles}</code>
                        </div>
                        <div className="bio-base-desc">
                          {lang === 'de' ? b.description_de : b.description_en}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Double Helix SVG */}
      <div className="bio-helix-section">
        <h3>{td('bio.dnaStructure', lang)}</h3>
        <div className="bio-helix-wrap">
          <svg viewBox="0 0 300 400" className="bio-helix-svg">
            {Array.from({ length: 20 }).map((_, i) => {
              const y = i * 20 + 10;
              const x1 = 150 + Math.sin((i * 0.6)) * 80;
              const x2 = 150 - Math.sin((i * 0.6)) * 80;
              const nextY = (i + 1) * 20 + 10;
              const nextX1 = 150 + Math.sin(((i + 1) * 0.6)) * 80;
              const nextX2 = 150 - Math.sin(((i + 1) * 0.6)) * 80;
              const isFront = Math.cos(i * 0.6) > 0;
              const basePairs = ['A-T', 'G-C', 'T-A', 'C-G', 'A-T'];
              const pair = basePairs[i % 5];
              return (
                <g key={i}>
                  <line
                    x1={x1} y1={y} x2={x2} y2={y}
                    stroke={pair.includes('G') ? '#6366f1' : '#ec4899'}
                    strokeWidth={2}
                    opacity={0.4}
                    strokeDasharray="4 3"
                  />
                  {i < 19 && (
                    <line
                      x1={x1} y1={y} x2={nextX1} y2={nextY}
                      stroke={isFront ? '#00d4ff' : '#005566'}
                      strokeWidth={isFront ? 3 : 2}
                      strokeLinecap="round"
                    />
                  )}
                  {i < 19 && (
                    <line
                      x1={x2} y1={y} x2={nextX2} y2={nextY}
                      stroke={!isFront ? '#ff6b9d' : '#662233'}
                      strokeWidth={!isFront ? 3 : 2}
                      strokeLinecap="round"
                    />
                  )}
                  {i % 2 === 0 && (
                    <text
                      x={150}
                      y={y + 4}
                      textAnchor="middle"
                      fontSize="9"
                      fill="#667"
                      fontFamily="monospace"
                    >
                      {pair}
                    </text>
                  )}
                </g>
              );
            })}
            <text x={20} y={390} fontSize="10" fill="#00d4ff" fontFamily="sans-serif">
              {"5' \u2192 3'"}
            </text>
            <text x={230} y={390} fontSize="10" fill="#ff6b9d" fontFamily="sans-serif">
              {"3' \u2192 5'"}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
