import { useState } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import { PARTICLES, type Particle } from './particleData';

// Grid positions: [row, col] for standard model layout
// Quarks: rows 0-1, cols 0-2; Leptons: rows 2-3, cols 0-2; Bosons: rows 0-5, col 4
const GRID_LAYOUT: { name: string; row: number; col: number }[] = [
  // Quarks row 1 (charge +2/3)
  { name: 'Up', row: 0, col: 0 },
  { name: 'Charm', row: 0, col: 1 },
  { name: 'Top', row: 0, col: 2 },
  // Quarks row 2 (charge -1/3)
  { name: 'Down', row: 1, col: 0 },
  { name: 'Strange', row: 1, col: 1 },
  { name: 'Bottom', row: 1, col: 2 },
  // Leptons row 1 (charged)
  { name: 'Electron', row: 2, col: 0 },
  { name: 'Muon', row: 2, col: 1 },
  { name: 'Tau', row: 2, col: 2 },
  // Leptons row 2 (neutrinos)
  { name: 'Electron Neutrino', row: 3, col: 0 },
  { name: 'Muon Neutrino', row: 3, col: 1 },
  { name: 'Tau Neutrino', row: 3, col: 2 },
  // Bosons
  { name: 'Photon', row: 0, col: 4 },
  { name: 'W Boson', row: 1, col: 4 },
  { name: 'Z Boson', row: 2, col: 4 },
  { name: 'Gluon', row: 3, col: 4 },
  { name: 'Higgs Boson', row: 4, col: 4 },
];

function ParticleCell({ particle, onClick, isSelected }: { particle: Particle; onClick: () => void; isSelected: boolean }) {
  const { lang } = useLang();
  return (
    <button
      className={`particle-cell particle-type-${particle.type}${isSelected ? ' selected' : ''}`}
      style={{ '--particle-color': particle.color } as React.CSSProperties}
      onClick={onClick}
    >
      <span className="particle-symbol">{particle.symbol}</span>
      <span className="particle-name">{lang === 'de' ? particle.name_de : particle.name}</span>
      <span className="particle-mass">{particle.mass}</span>
    </button>
  );
}

function ParticleDetail({ particle, onClose }: { particle: Particle; onClose: () => void }) {
  const { lang } = useLang();

  const typeLabel = lang === 'de'
    ? { quark: 'Quark', lepton: 'Lepton', boson: 'Boson' }[particle.type]
    : { quark: 'Quark', lepton: 'Lepton', boson: 'Boson' }[particle.type];

  const forceLabel = particle.force
    ? lang === 'de'
      ? { Electromagnetic: 'Elektromagnetisch', Weak: 'Schwach', Strong: 'Stark', Mass: 'Masse' }[particle.force] ?? particle.force
      : particle.force
    : null;

  return (
    <div className="particle-detail-panel">
      <button className="particle-detail-close" onClick={onClose}>&times;</button>
      <div className="particle-detail-header" style={{ borderColor: particle.color }}>
        <span className="particle-detail-symbol" style={{ color: particle.color }}>{particle.symbol}</span>
        <span className="particle-detail-name">{lang === 'de' ? particle.name_de : particle.name}</span>
      </div>
      <table className="particle-detail-table">
        <tbody>
          <tr><td>{lang === 'de' ? 'Typ' : 'Type'}</td><td>{typeLabel}</td></tr>
          <tr><td>{lang === 'de' ? 'Masse' : 'Mass'}</td><td>{particle.mass}</td></tr>
          <tr><td>{lang === 'de' ? 'Ladung' : 'Charge'}</td><td>{particle.charge}</td></tr>
          <tr><td>Spin</td><td>{particle.spin}</td></tr>
          {particle.generation && (
            <tr><td>{lang === 'de' ? 'Generation' : 'Generation'}</td><td>{particle.generation}</td></tr>
          )}
          {forceLabel && (
            <tr><td>{lang === 'de' ? 'Kraft' : 'Force'}</td><td>{forceLabel}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function StandardModelTable() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<Particle | null>(null);

  const particleMap = new Map(PARTICLES.map(p => [p.name, p]));

  return (
    <div className="standard-model-section">
      <div className="sm-grid-wrapper">
        {/* Row labels */}
        <div className="sm-row-label" style={{ gridRow: '1 / 3', gridColumn: '1' }}>
          {lang === 'de' ? 'QUARKS' : 'QUARKS'}
        </div>
        <div className="sm-row-label" style={{ gridRow: '3 / 5', gridColumn: '1' }}>
          {lang === 'de' ? 'LEPTONEN' : 'LEPTONS'}
        </div>
        <div className="sm-row-label" style={{ gridRow: '1 / 7', gridColumn: '5' }}>
          {lang === 'de' ? 'BOSONEN' : 'BOSONS'}
        </div>

        {/* Generation labels */}
        <div className="sm-gen-label" style={{ gridRow: '6', gridColumn: '2' }}>I</div>
        <div className="sm-gen-label" style={{ gridRow: '6', gridColumn: '3' }}>II</div>
        <div className="sm-gen-label" style={{ gridRow: '6', gridColumn: '4' }}>III</div>

        {/* Particle cells */}
        {GRID_LAYOUT.map(({ name, row, col }) => {
          const p = particleMap.get(name);
          if (!p) return null;
          return (
            <div
              key={name}
              style={{ gridRow: row + 1, gridColumn: col + 2 }}
            >
              <ParticleCell
                particle={p}
                onClick={() => setSelected(selected?.name === p.name ? null : p)}
                isSelected={selected?.name === p.name}
              />
            </div>
          );
        })}
      </div>

      {selected && (
        <ParticleDetail particle={selected} onClose={() => setSelected(null)} />
      )}

      <div className="sm-legend">
        <span className="sm-legend-item"><span className="sm-legend-dot" style={{ background: '#ff4444' }} /> {lang === 'de' ? 'Quarks' : 'Quarks'}</span>
        <span className="sm-legend-item"><span className="sm-legend-dot" style={{ background: '#4488ff' }} /> {lang === 'de' ? 'Leptonen' : 'Leptons'}</span>
        <span className="sm-legend-item"><span className="sm-legend-dot" style={{ background: '#44ff88' }} /> {lang === 'de' ? 'Eichbosonen' : 'Gauge Bosons'}</span>
        <span className="sm-legend-item"><span className="sm-legend-dot" style={{ background: '#ffffff' }} /> {lang === 'de' ? 'Higgs-Boson' : 'Higgs Boson'}</span>
      </div>
    </div>
  );
}
