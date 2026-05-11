interface Props {
  active: 'i' | 'ii' | 'iii' | 'iv' | 'v';
  /** Top-left corner of the mini-map in the parent SVG. */
  x: number;
  y: number;
}

const CELLS: Array<{ key: 'i' | 'ii' | 'iii' | 'iv' | 'v'; label: string; cls: string }> = [
  { key: 'i',   label: 'I',   cls: 'bio-pw-mini-map-cell-i' },
  { key: 'ii',  label: 'II',  cls: 'bio-pw-mini-map-cell-ii' },
  { key: 'iii', label: 'III', cls: 'bio-pw-mini-map-cell-iii' },
  { key: 'iv',  label: 'IV',  cls: 'bio-pw-mini-map-cell-iv' },
  { key: 'v',   label: 'V',   cls: 'bio-pw-mini-map-cell-v' },
];

/**
 * Compact "you are here" indicator showing the 5 respiratory complexes
 * with the current one outlined in red. Arrows hint electron flow direction.
 */
export default function MiniMap({ active, x, y }: Props) {
  const cellW = 28;
  const cellH = 20;
  const gap = 5;
  const totalW = CELLS.length * cellW + (CELLS.length - 1) * gap;
  const padX = 10;
  const padTop = 16;
  const frameW = totalW + 2 * padX;
  const frameH = cellH + padTop + 14;

  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <rect x="0" y="0" width={frameW} height={frameH} rx="4" className="bio-pw-mini-map-frame" />
      <text x={frameW / 2} y="11" textAnchor="middle" className="bio-pw-mini-map-title">
        Atmungskette
      </text>
      {CELLS.map((c, i) => {
        const cx = padX + i * (cellW + gap);
        const isActive = c.key === active;
        return (
          <g key={c.key}>
            <rect
              x={cx}
              y={padTop}
              width={cellW}
              height={cellH}
              rx="2"
              className={
                'bio-pw-mini-map-cell ' + c.cls + (isActive ? ' bio-pw-mini-map-active' : '')
              }
            />
            <text
              x={cx + cellW / 2}
              y={padTop + cellH / 2 + 3}
              textAnchor="middle"
              className="bio-pw-mini-map-label"
            >
              {c.label}
            </text>
            {/* electron-flow arrow between cells (skip after V) */}
            {i < CELLS.length - 1 && (
              <path
                d={`M ${cx + cellW + 0.5} ${padTop + cellH / 2}
                    L ${cx + cellW + gap - 0.5} ${padTop + cellH / 2}`}
                className="bio-pw-mini-map-arrow"
              />
            )}
          </g>
        );
      })}
    </g>
  );
}
