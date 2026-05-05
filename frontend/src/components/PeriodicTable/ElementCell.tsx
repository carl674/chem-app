import type { Element } from '../../types';

const categoryClass: Record<string, string> = {
  'alkali metal': 'cat-alkali-metal',
  'alkaline earth metal': 'cat-alkaline-earth-metal',
  'transition metal': 'cat-transition-metal',
  'post-transition metal': 'cat-post-transition-metal',
  'metalloid': 'cat-metalloid',
  'nonmetal': 'cat-nonmetal',
  'halogen': 'cat-halogen',
  'noble gas': 'cat-noble-gas',
  'lanthanide': 'cat-lanthanide',
  'actinide': 'cat-actinide',
  'unknown': 'cat-unknown',
};

interface Props {
  element: Element;
  onClick: (el: Element) => void;
  colorOverride?: string;
  compareSelected?: boolean;
}

export default function ElementCell({ element, onClick, colorOverride, compareSelected }: Props) {
  const cls = categoryClass[element.category] || 'cat-unknown';
  const style: React.CSSProperties = {};
  if (colorOverride) {
    style.backgroundColor = colorOverride;
  }
  if (compareSelected) {
    style.outline = '2px solid #00d4ff';
    style.outlineOffset = '-2px';
    style.zIndex = 5;
  }
  return (
    <div
      className={`element-cell ${colorOverride ? '' : cls}`}
      style={style}
      onClick={() => onClick(element)}
      title={`${element.name} (${element.symbol}) - ${element.atomic_mass}`}
    >
      <span className="atomic-number">{element.atomic_number}</span>
      <span className="symbol">{element.symbol}</span>
      <span className="name">{element.name}</span>
      <span className="mass">{element.atomic_mass.toFixed(element.atomic_mass >= 100 ? 1 : 2)}</span>
    </div>
  );
}
