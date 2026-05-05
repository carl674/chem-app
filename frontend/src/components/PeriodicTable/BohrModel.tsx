interface BohrModelProps {
  symbol: string;
  atomicNumber: number;
  electronConfiguration: string;
  width?: number;
  height?: number;
}

const SHELL_COLORS = [
  '#ff4444',
  '#ff8844',
  '#ffcc44',
  '#44ff44',
  '#44ccff',
  '#4488ff',
  '#aa44ff',
];

function parseElectronsPerShell(config: string): number[] {
  const shells: number[] = [];
  // Match tokens like "1s2", "2p6", "3d10", "[Xe]" etc.
  const regex = /(\d)([spdf])(\d+)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(config)) !== null) {
    const shellIndex = parseInt(match[1], 10) - 1; // 0-based
    const electrons = parseInt(match[3], 10);
    while (shells.length <= shellIndex) shells.push(0);
    shells[shellIndex] += electrons;
  }
  return shells;
}

export default function BohrModel({
  symbol,
  atomicNumber,
  electronConfiguration,
  width = 200,
  height = 200,
}: BohrModelProps) {
  const shells = parseElectronsPerShell(electronConfiguration);
  const shellCount = shells.length;
  const cx = width / 2;
  const cy = height / 2;

  // Nucleus radius and shell spacing
  const nucleusR = 16;
  const maxShellR = Math.min(cx, cy) - 8;
  const shellSpacing =
    shellCount > 0 ? (maxShellR - nucleusR - 4) / shellCount : 0;

  return (
    <svg
      className="bohr-model"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
    >
      <defs>
        <radialGradient id="nucleus-grad">
          <stop offset="0%" stopColor="#ff6644" />
          <stop offset="60%" stopColor="#cc4422" />
          <stop offset="100%" stopColor="#888888" />
        </radialGradient>
      </defs>

      {/* Shell orbits + electrons */}
      {shells.map((count, i) => {
        const r = nucleusR + 4 + shellSpacing * (i + 1);
        const color = SHELL_COLORS[i % SHELL_COLORS.length];
        return (
          <g key={i}>
            {/* Orbit ring */}
            <circle
              className="bohr-shell"
              cx={cx}
              cy={cy}
              r={r}
              stroke={color}
            />
            {/* Rotating electron group */}
            <g
              className={`orbit-${i + 1}`}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            >
              {Array.from({ length: count }, (_, e) => {
                const angle = (2 * Math.PI * e) / count;
                const ex = cx + r * Math.cos(angle);
                const ey = cy + r * Math.sin(angle);
                return (
                  <circle
                    key={e}
                    className="bohr-electron"
                    cx={ex}
                    cy={ey}
                    r={2.5}
                    fill={color}
                  />
                );
              })}
            </g>
          </g>
        );
      })}

      {/* Nucleus */}
      <circle
        className="bohr-nucleus"
        cx={cx}
        cy={cy}
        r={nucleusR}
        fill="url(#nucleus-grad)"
      />
      <text
        x={cx}
        y={cy - 2}
        textAnchor="middle"
        dominantBaseline="auto"
        fill="#fff"
        fontSize="10"
        fontWeight="700"
      >
        {symbol}
      </text>
      <text
        x={cx}
        y={cy + 9}
        textAnchor="middle"
        dominantBaseline="auto"
        fill="rgba(255,255,255,0.7)"
        fontSize="6"
      >
        {atomicNumber}
      </text>
    </svg>
  );
}
