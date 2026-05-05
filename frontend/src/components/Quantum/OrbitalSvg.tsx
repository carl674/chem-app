/**
 * SVG orbital shape visualizations.
 * s = sphere (concentric circles), p = dumbbell, d = four-leaf clover / dz2 donut
 */

interface OrbitalSvgProps {
  type: 's' | 'p' | 'd';
  name: string;
  size?: number;
  variant?: 'xy' | 'xz' | 'yz' | 'x2y2' | 'z2' | 'x' | 'y' | 'z' | '';
  nodes?: number;
}

export default function OrbitalSvg({ type, size = 160, variant = '', nodes = 0 }: OrbitalSvgProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.38;

  if (type === 's') {
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="orbital-svg">
        <defs>
          <radialGradient id={`sg-${size}-${nodes}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#00d4ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.05" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill={`url(#sg-${size}-${nodes})`} />
        {nodes >= 1 && (
          <circle cx={cx} cy={cy} r={r * 0.5} fill="none" stroke="#0af" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
        )}
        {nodes >= 2 && (
          <circle cx={cx} cy={cy} r={r * 0.8} fill="none" stroke="#0af" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.4" />
        )}
        <circle cx={cx} cy={cy} r={3} fill="#fff" />
      </svg>
    );
  }

  if (type === 'p') {
    // Dumbbell shape - rotate based on variant
    let rotation = 0;
    if (variant === 'x') rotation = 90;
    else if (variant === 'y') rotation = 0;
    else if (variant === 'z') rotation = 0;

    const lobeRx = r * 0.38;
    const lobeRy = r * 0.75;
    const lobeOffset = r * 0.45;

    // For px: horizontal lobes, py/pz: vertical lobes
    const isHorizontal = variant === 'x';

    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="orbital-svg">
        <defs>
          <radialGradient id={`pg-pos-${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4488ff" stopOpacity="0.9" />
            <stop offset="80%" stopColor="#4488ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4488ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`pg-neg-${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff4466" stopOpacity="0.9" />
            <stop offset="80%" stopColor="#ff4466" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ff4466" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`rotate(${rotation} ${cx} ${cy})`}>
          {/* Positive lobe (top or left) */}
          <ellipse
            cx={isHorizontal ? cx - lobeOffset : cx}
            cy={isHorizontal ? cy : cy - lobeOffset}
            rx={isHorizontal ? lobeRy : lobeRx}
            ry={isHorizontal ? lobeRx : lobeRy}
            fill={`url(#pg-pos-${size})`}
          />
          {/* Negative lobe (bottom or right) */}
          <ellipse
            cx={isHorizontal ? cx + lobeOffset : cx}
            cy={isHorizontal ? cy : cy + lobeOffset}
            rx={isHorizontal ? lobeRy : lobeRx}
            ry={isHorizontal ? lobeRx : lobeRy}
            fill={`url(#pg-neg-${size})`}
          />
          {/* Phase labels */}
          <text
            x={isHorizontal ? cx - lobeOffset : cx}
            y={isHorizontal ? cy + 4 : cy - lobeOffset + 4}
            textAnchor="middle" fill="#88bbff" fontSize="12" fontWeight="bold"
          >+</text>
          <text
            x={isHorizontal ? cx + lobeOffset : cx}
            y={isHorizontal ? cy + 4 : cy + lobeOffset + 4}
            textAnchor="middle" fill="#ff8899" fontSize="12" fontWeight="bold"
          >-</text>
        </g>
        <circle cx={cx} cy={cy} r={3} fill="#fff" />
      </svg>
    );
  }

  if (type === 'd') {
    if (variant === 'z2') {
      // dz2: donut + two lobes along z-axis
      return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="orbital-svg">
          <defs>
            <radialGradient id={`dz2-lobe-${size}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#44dd88" stopOpacity="0.9" />
              <stop offset="80%" stopColor="#44dd88" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#44dd88" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`dz2-ring-${size}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffaa33" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#ffaa33" stopOpacity="0.1" />
            </radialGradient>
          </defs>
          {/* Donut/torus (represented as squashed ellipse) */}
          <ellipse cx={cx} cy={cy} rx={r * 0.65} ry={r * 0.22} fill={`url(#dz2-ring-${size})`} />
          {/* Top lobe */}
          <ellipse cx={cx} cy={cy - r * 0.5} rx={r * 0.3} ry={r * 0.45} fill={`url(#dz2-lobe-${size})`} />
          {/* Bottom lobe */}
          <ellipse cx={cx} cy={cy + r * 0.5} rx={r * 0.3} ry={r * 0.45} fill={`url(#dz2-lobe-${size})`} />
          <circle cx={cx} cy={cy} r={3} fill="#fff" />
        </svg>
      );
    }

    // 4-lobed d orbitals (dxy, dxz, dyz, dx2-y2)
    // Rotation depends on variant
    let rot = 0;
    if (variant === 'xy') rot = 45;
    else if (variant === 'xz') rot = 45;
    else if (variant === 'x2y2') rot = 0;

    const lr = r * 0.4;
    const offset = r * 0.42;

    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="orbital-svg">
        <defs>
          <radialGradient id={`dg-a-${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#44dd88" stopOpacity="0.85" />
            <stop offset="80%" stopColor="#44dd88" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#44dd88" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`dg-b-${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffaa33" stopOpacity="0.85" />
            <stop offset="80%" stopColor="#ffaa33" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#ffaa33" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`rotate(${rot} ${cx} ${cy})`}>
          {/* Four lobes */}
          <ellipse cx={cx - offset} cy={cy - offset} rx={lr} ry={lr} fill={`url(#dg-a-${size})`} />
          <ellipse cx={cx + offset} cy={cy + offset} rx={lr} ry={lr} fill={`url(#dg-a-${size})`} />
          <ellipse cx={cx + offset} cy={cy - offset} rx={lr} ry={lr} fill={`url(#dg-b-${size})`} />
          <ellipse cx={cx - offset} cy={cy + offset} rx={lr} ry={lr} fill={`url(#dg-b-${size})`} />
          {/* Phase labels */}
          <text x={cx - offset} y={cy - offset + 4} textAnchor="middle" fill="#88ffbb" fontSize="10" fontWeight="bold">+</text>
          <text x={cx + offset} y={cy + offset + 4} textAnchor="middle" fill="#88ffbb" fontSize="10" fontWeight="bold">+</text>
          <text x={cx + offset} y={cy - offset + 4} textAnchor="middle" fill="#ffcc77" fontSize="10" fontWeight="bold">-</text>
          <text x={cx - offset} y={cy + offset + 4} textAnchor="middle" fill="#ffcc77" fontSize="10" fontWeight="bold">-</text>
        </g>
        <circle cx={cx} cy={cy} r={3} fill="#fff" />
      </svg>
    );
  }

  return null;
}
