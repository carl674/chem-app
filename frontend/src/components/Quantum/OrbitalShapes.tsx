import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import OrbitalSvg from './OrbitalSvg';

interface OrbitalData {
  key: string;
  n: number;
  l: number;
  ml: number;
  shape_en: string;
  shape_de: string;
  nodes: number;
  description_en?: string;
  description_de?: string;
  svgType: 's' | 'p' | 'd';
  variant: '' | 'x' | 'y' | 'z' | 'xy' | 'xz' | 'yz' | 'x2y2' | 'z2';
}

const ORBITALS: OrbitalData[] = [
  { key: '1s', n: 1, l: 0, ml: 0, shape_en: 'Sphere', shape_de: 'Kugel', nodes: 0, description_en: 'Simple sphere centered on nucleus. The electron is most likely found near the nucleus.', description_de: 'Einfache Kugel um den Kern. Das Elektron befindet sich am wahrscheinlichsten nahe dem Kern.', svgType: 's', variant: '' },
  { key: '2s', n: 2, l: 0, ml: 0, shape_en: 'Larger sphere with 1 node', shape_de: 'Groessere Kugel mit 1 Knoten', nodes: 1, description_en: 'Like 1s but bigger, with a spherical node (region where electron probability = 0).', description_de: 'Wie 1s aber groesser, mit einem kugelfoermigen Knoten (Bereich wo Elektronenwahrscheinlichkeit = 0).', svgType: 's', variant: '' },
  { key: '2px', n: 2, l: 1, ml: -1, shape_en: 'Dumbbell along x-axis', shape_de: 'Hantel entlang x-Achse', nodes: 1, description_en: 'Two lobes pointing along the x-axis with a node at the nucleus.', description_de: 'Zwei Keulen entlang der x-Achse mit einem Knoten am Kern.', svgType: 'p', variant: 'x' },
  { key: '2py', n: 2, l: 1, ml: 0, shape_en: 'Dumbbell along y-axis', shape_de: 'Hantel entlang y-Achse', nodes: 1, svgType: 'p', variant: 'y' },
  { key: '2pz', n: 2, l: 1, ml: 1, shape_en: 'Dumbbell along z-axis', shape_de: 'Hantel entlang z-Achse', nodes: 1, svgType: 'p', variant: 'z' },
  { key: '3s', n: 3, l: 0, ml: 0, shape_en: 'Even larger sphere with 2 nodes', shape_de: 'Noch groessere Kugel mit 2 Knoten', nodes: 2, svgType: 's', variant: '' },
  { key: '3px', n: 3, l: 1, ml: -1, shape_en: 'Larger dumbbell along x', shape_de: 'Groessere Hantel entlang x', nodes: 2, svgType: 'p', variant: 'x' },
  { key: '3py', n: 3, l: 1, ml: 0, shape_en: 'Dumbbell along y-axis', shape_de: 'Hantel entlang y-Achse', nodes: 2, svgType: 'p', variant: 'y' },
  { key: '3pz', n: 3, l: 1, ml: 1, shape_en: 'Dumbbell along z-axis', shape_de: 'Hantel entlang z-Achse', nodes: 2, svgType: 'p', variant: 'z' },
  { key: '3dxy', n: 3, l: 2, ml: -2, shape_en: '4 lobes between x and y axes', shape_de: '4 Keulen zwischen x- und y-Achse', nodes: 2, svgType: 'd', variant: 'xy' },
  { key: '3dxz', n: 3, l: 2, ml: -1, shape_en: '4 lobes between x and z axes', shape_de: '4 Keulen zwischen x- und z-Achse', nodes: 2, svgType: 'd', variant: 'xz' },
  { key: '3dyz', n: 3, l: 2, ml: 0, shape_en: '4 lobes between y and z axes', shape_de: '4 Keulen zwischen y- und z-Achse', nodes: 2, svgType: 'd', variant: 'yz' },
  { key: '3dx\u00B2-y\u00B2', n: 3, l: 2, ml: 1, shape_en: '4 lobes along x and y axes', shape_de: '4 Keulen entlang x- und y-Achse', nodes: 2, svgType: 'd', variant: 'x2y2' },
  { key: '3dz\u00B2', n: 3, l: 2, ml: 2, shape_en: 'Donut with 2 lobes along z', shape_de: 'Donut mit 2 Keulen entlang z', nodes: 2, svgType: 'd', variant: 'z2' },
];

type Filter = 'all' | 's' | 'p' | 'd';

export default function OrbitalShapes() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = filter === 'all' ? ORBITALS : ORBITALS.filter((o) => {
    if (filter === 's') return o.l === 0;
    if (filter === 'p') return o.l === 1;
    if (filter === 'd') return o.l === 2;
    return true;
  });

  return (
    <div className="orbital-shapes">
      <div className="orbital-shapes-intro">
        <p>
          {lang === 'de'
            ? 'Orbitale sind die "Aufenthaltszonen" der Elektronen. Jede Form zeigt, wo ein Elektron mit hoher Wahrscheinlichkeit zu finden ist. Klicke auf ein Orbital fuer mehr Details!'
            : 'Orbitals are the "hangout zones" for electrons. Each shape shows where an electron is likely to be found. Click an orbital for more details!'}
        </p>
      </div>

      <div className="orbital-filter-bar">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
          {lang === 'de' ? 'Alle' : 'All'}
        </button>
        <button className={filter === 's' ? 'active' : ''} onClick={() => setFilter('s')}>
          s ({lang === 'de' ? 'Kugel' : 'Sphere'})
        </button>
        <button className={filter === 'p' ? 'active' : ''} onClick={() => setFilter('p')}>
          p ({lang === 'de' ? 'Hantel' : 'Dumbbell'})
        </button>
        <button className={filter === 'd' ? 'active' : ''} onClick={() => setFilter('d')}>
          d ({lang === 'de' ? 'Kleeblatt' : 'Clover'})
        </button>
      </div>

      <div className="orbital-grid">
        {filtered.map((orb) => {
          const isExpanded = expanded === orb.key;
          return (
            <div
              key={orb.key}
              className={`orbital-card ${isExpanded ? 'expanded' : ''}`}
              onClick={() => setExpanded(isExpanded ? null : orb.key)}
            >
              <div className="orbital-card-svg">
                <OrbitalSvg
                  type={orb.svgType}
                  name={orb.key}
                  size={isExpanded ? 220 : 140}
                  variant={orb.variant}
                  nodes={orb.nodes}
                />
              </div>
              <div className="orbital-card-name">{orb.key}</div>
              <div className="orbital-card-shape">
                {lang === 'de' ? orb.shape_de : orb.shape_en}
              </div>
              <div className="orbital-card-meta">
                <span className="orbital-qn">n={orb.n}</span>
                <span className="orbital-qn">l={orb.l}</span>
                <span className="orbital-qn">m<sub>l</sub>={orb.ml}</span>
              </div>
              <div className="orbital-card-nodes">
                {orb.nodes} {orb.nodes === 1
                  ? (lang === 'de' ? 'Knoten' : 'node')
                  : (lang === 'de' ? 'Knoten' : 'nodes')}
              </div>
              {isExpanded && (orb.description_en || orb.description_de) && (
                <div className="orbital-card-desc">
                  {lang === 'de' ? orb.description_de : orb.description_en}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
