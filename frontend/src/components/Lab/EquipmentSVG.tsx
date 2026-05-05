import React from 'react';

export interface EquipmentProps {
  width?: number;
  height?: number;
  fillColor?: string;
  fillLevel?: number;
  selected?: boolean;
  heated?: boolean;
}

export interface ThermometerProps extends EquipmentProps {
  temperature?: number;
}

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

const glassGradientId = (prefix: string) => `${prefix}-glass`;
const shadowId = (prefix: string) => `${prefix}-shadow`;
const glowId = (prefix: string) => `${prefix}-glow`;
const metalGradientId = (prefix: string) => `${prefix}-metal`;

/** Common SVG defs reused across glassware components. */
function GlassDefs({ uid }: { uid: string }) {
  return (
    <>
      {/* Glass gradient */}
      <linearGradient id={glassGradientId(uid)} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#d0e0f0" stopOpacity={0.45} />
        <stop offset="30%" stopColor="#e8f0ff" stopOpacity={0.18} />
        <stop offset="70%" stopColor="#e8f0ff" stopOpacity={0.18} />
        <stop offset="100%" stopColor="#d0e0f0" stopOpacity={0.45} />
      </linearGradient>
      {/* Shadow */}
      <radialGradient id={shadowId(uid)} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#000" stopOpacity={0.18} />
        <stop offset="100%" stopColor="#000" stopOpacity={0} />
      </radialGradient>
      {/* Selected glow */}
      <filter id={glowId(uid)} x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#00e5ff" floodOpacity="0.85" />
        <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#00e5ff" floodOpacity="0.4" />
      </filter>
    </>
  );
}

function MetalDefs({ uid }: { uid: string }) {
  return (
    <linearGradient id={metalGradientId(uid)} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#999" />
      <stop offset="40%" stopColor="#bbb" />
      <stop offset="60%" stopColor="#bbb" />
      <stop offset="100%" stopColor="#666" />
    </linearGradient>
  );
}

function HeatGlow({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return (
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none">
      <animate attributeName="rx" values={`${rx};${rx + 2};${rx}`} dur="0.8s" repeatCount="indefinite" />
      <animate attributeName="ry" values={`${ry};${ry + 1};${ry}`} dur="0.8s" repeatCount="indefinite" />
      <animate attributeName="fill" values="rgba(255,60,20,0.25);rgba(255,120,40,0.15);rgba(255,60,20,0.25)" dur="0.8s" repeatCount="indefinite" />
    </ellipse>
  );
}

/* ------------------------------------------------------------------ */
/*  1. BeakerSVG                                                       */
/* ------------------------------------------------------------------ */

export const BeakerSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
  heated = false,
}) => {
  const uid = 'beaker';
  // Beaker body coords in a 100x130 viewBox
  const bodyLeft = 15;
  const bodyRight = 85;
  const bodyTop = 18;
  const bodyBottom = 110;
  const liquidTop = bodyBottom - (bodyBottom - bodyTop) * Math.max(0, Math.min(1, fillLevel));

  return (
    <svg width={width} height={height} viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <linearGradient id={`${uid}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity={0.65} />
          <stop offset="100%" stopColor={fillColor} stopOpacity={0.9} />
        </linearGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        {/* Base shadow */}
        <ellipse cx="50" cy="114" rx="34" ry="4" fill={`url(#${shadowId(uid)})`} />

        {/* Liquid fill */}
        {fillLevel > 0 && (
          <path
            d={`M ${bodyLeft + 2} ${liquidTop}
                L ${bodyLeft + 2} ${bodyBottom - 2}
                Q ${bodyLeft + 2} ${bodyBottom} ${bodyLeft + 4} ${bodyBottom}
                L ${bodyRight - 4} ${bodyBottom}
                Q ${bodyRight - 2} ${bodyBottom} ${bodyRight - 2} ${bodyBottom - 2}
                L ${bodyRight - 2} ${liquidTop}
                Q ${50} ${liquidTop + 3} ${bodyLeft + 2} ${liquidTop}
                Z`}
            fill={`url(#${uid}-liq)`}
          />
        )}

        {/* Glass body */}
        <path
          d={`M ${bodyLeft} ${bodyTop}
              L ${bodyLeft} ${bodyBottom - 3}
              Q ${bodyLeft} ${bodyBottom + 1} ${bodyLeft + 4} ${bodyBottom + 1}
              L ${bodyRight - 4} ${bodyBottom + 1}
              Q ${bodyRight} ${bodyBottom + 1} ${bodyRight} ${bodyBottom - 3}
              L ${bodyRight} ${bodyTop}`}
          fill={`url(#${glassGradientId(uid)})`}
          stroke="#9ab"
          strokeWidth="1.5"
        />

        {/* Pouring spout (top-left) */}
        <path
          d={`M ${bodyLeft} ${bodyTop}
              Q ${bodyLeft - 5} ${bodyTop - 6} ${bodyLeft - 2} ${bodyTop - 10}
              L ${bodyLeft + 6} ${bodyTop - 2}`}
          fill="none"
          stroke="#9ab"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Top rim right side */}
        <line x1={bodyLeft + 6} y1={bodyTop - 2} x2={bodyRight} y2={bodyTop} stroke="#9ab" strokeWidth="1.5" />

        {/* Rim highlight */}
        <line x1={bodyLeft + 8} y1={bodyTop - 1} x2={bodyRight - 2} y2={bodyTop + 1} stroke="#fff" strokeWidth="0.5" strokeOpacity="0.6" />

        {/* Measurement markings */}
        {[0.2, 0.4, 0.6, 0.8].map((pct, i) => {
          const my = bodyBottom - (bodyBottom - bodyTop) * pct;
          return (
            <g key={i}>
              <line x1={bodyLeft + 3} y1={my} x2={bodyLeft + 12} y2={my} stroke="#8a9baa" strokeWidth="0.6" />
              <text x={bodyLeft + 14} y={my + 2.5} fontSize="5" fill="#7a8a99" fontFamily="sans-serif">
                {Math.round(pct * 100)}
              </text>
            </g>
          );
        })}

        {/* Glass highlight streak */}
        <line x1={bodyRight - 5} y1={bodyTop + 6} x2={bodyRight - 5} y2={bodyBottom - 8} stroke="#fff" strokeWidth="1.2" strokeOpacity="0.35" strokeLinecap="round" />

        {/* Heat glow */}
        {heated && <HeatGlow cx={50} cy={bodyBottom + 3} rx={28} ry={5} />}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  2. ErlenmeyerSVG                                                   */
/* ------------------------------------------------------------------ */

export const ErlenmeyerSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
  heated = false,
}) => {
  const uid = 'erlenmeyer';
  // Key coordinates in 100x130 viewBox
  const baseY = 112;
  const baseLeft = 12;
  const baseRight = 88;
  const neckTop = 14;
  const neckLeft = 40;
  const neckRight = 60;
  const shoulderY = 40;

  // Liquid: linearly interpolate the flask profile
  const fl = Math.max(0, Math.min(1, fillLevel));
  const liquidY = baseY - fl * (baseY - shoulderY + 10);
  // Width at liquidY level (linear interpolation between base and neck)
  const widthAtLevel = (y: number) => {
    if (y >= baseY) return (baseRight - baseLeft);
    if (y <= shoulderY) return (neckRight - neckLeft);
    const t = (baseY - y) / (baseY - shoulderY);
    const fullWidth = (baseRight - baseLeft);
    const neckWidth = (neckRight - neckLeft);
    return fullWidth - t * (fullWidth - neckWidth);
  };
  const lw = widthAtLevel(liquidY);
  const lLeft = 50 - lw / 2;
  const lRight = 50 + lw / 2;

  return (
    <svg width={width} height={height} viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <linearGradient id={`${uid}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity={0.6} />
          <stop offset="100%" stopColor={fillColor} stopOpacity={0.9} />
        </linearGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx="50" cy="116" rx="36" ry="4" fill={`url(#${shadowId(uid)})`} />

        {/* Liquid */}
        {fillLevel > 0 && fl <= 0.78 && (
          <path
            d={`M ${lLeft + 2} ${liquidY}
                Q 50 ${liquidY + 3} ${lRight - 2} ${liquidY}
                L ${baseRight - 2} ${baseY}
                L ${baseLeft + 2} ${baseY}
                Z`}
            fill={`url(#${uid}-liq)`}
          />
        )}
        {fillLevel > 0 && fl > 0.78 && (
          <path
            d={`M ${lLeft + 1} ${liquidY}
                Q 50 ${liquidY + 2} ${lRight - 1} ${liquidY}
                L ${neckRight - 1} ${shoulderY}
                L ${baseRight - 2} ${baseY}
                L ${baseLeft + 2} ${baseY}
                L ${neckLeft + 1} ${shoulderY}
                Z`}
            fill={`url(#${uid}-liq)`}
          />
        )}

        {/* Glass body */}
        <path
          d={`M ${neckLeft} ${neckTop}
              L ${neckLeft} ${shoulderY}
              L ${baseLeft} ${baseY}
              Q ${baseLeft} ${baseY + 3} ${baseLeft + 4} ${baseY + 3}
              L ${baseRight - 4} ${baseY + 3}
              Q ${baseRight} ${baseY + 3} ${baseRight} ${baseY}
              L ${neckRight} ${shoulderY}
              L ${neckRight} ${neckTop}`}
          fill={`url(#${glassGradientId(uid)})`}
          stroke="#9ab"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Rim at neck top */}
        <ellipse cx="50" cy={neckTop} rx="11" ry="2.5" fill="none" stroke="#9ab" strokeWidth="1.3" />
        <ellipse cx="50" cy={neckTop} rx="9" ry="1.8" fill="none" stroke="#fff" strokeWidth="0.4" strokeOpacity="0.5" />

        {/* Glass highlight */}
        <line x1={neckRight - 3} y1={neckTop + 8} x2={baseRight - 10} y2={baseY - 10} stroke="#fff" strokeWidth="1.2" strokeOpacity="0.3" strokeLinecap="round" />

        {/* Measurement markings on lower body */}
        {[0.2, 0.4, 0.6].map((pct, i) => {
          const my = baseY - (baseY - shoulderY) * pct;
          const mw = widthAtLevel(my);
          const mx = 50 - mw / 2 + 3;
          return (
            <g key={i}>
              <line x1={mx} y1={my} x2={mx + 8} y2={my} stroke="#8a9baa" strokeWidth="0.5" />
              <text x={mx + 10} y={my + 2} fontSize="4" fill="#7a8a99" fontFamily="sans-serif">
                {Math.round(pct * 100)}
              </text>
            </g>
          );
        })}

        {heated && <HeatGlow cx={50} cy={baseY + 5} rx={30} ry={5} />}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  3. TestTubeSVG                                                     */
/* ------------------------------------------------------------------ */

export const TestTubeSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
  heated = false,
}) => {
  const uid = 'testtube';
  const tubeLeft = 36;
  const tubeRight = 64;
  const tubeTop = 10;
  const tubeBottom = 105;
  const roundR = (tubeRight - tubeLeft) / 2; // radius of rounded bottom
  const cx = 50;
  const fl = Math.max(0, Math.min(1, fillLevel));
  const liquidY = tubeBottom - roundR - fl * (tubeBottom - roundR - tubeTop - 5) + (fl > 0 ? 0 : 0);

  return (
    <svg width={width} height={height} viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <linearGradient id={`${uid}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity={0.6} />
          <stop offset="100%" stopColor={fillColor} stopOpacity={0.9} />
        </linearGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx={cx} cy="112" rx="12" ry="3" fill={`url(#${shadowId(uid)})`} />

        {/* Liquid */}
        {fillLevel > 0 && (
          <path
            d={`M ${tubeLeft + 2} ${Math.max(liquidY, tubeTop + 6)}
                Q ${cx} ${Math.max(liquidY, tubeTop + 6) + 2} ${tubeRight - 2} ${Math.max(liquidY, tubeTop + 6)}
                L ${tubeRight - 2} ${tubeBottom - roundR}
                A ${roundR - 2} ${roundR - 2} 0 0 1 ${tubeLeft + 2} ${tubeBottom - roundR}
                Z`}
            fill={`url(#${uid}-liq)`}
          />
        )}

        {/* Glass tube body */}
        <path
          d={`M ${tubeLeft} ${tubeTop + 4}
              L ${tubeLeft} ${tubeBottom - roundR}
              A ${roundR} ${roundR} 0 0 0 ${tubeRight} ${tubeBottom - roundR}
              L ${tubeRight} ${tubeTop + 4}`}
          fill={`url(#${glassGradientId(uid)})`}
          stroke="#9ab"
          strokeWidth="1.4"
        />

        {/* Rim (flared lip) */}
        <path
          d={`M ${tubeLeft - 3} ${tubeTop}
              Q ${tubeLeft - 3} ${tubeTop + 4} ${tubeLeft} ${tubeTop + 4}
              L ${tubeRight} ${tubeTop + 4}
              Q ${tubeRight + 3} ${tubeTop + 4} ${tubeRight + 3} ${tubeTop}`}
          fill="none"
          stroke="#9ab"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Glass highlight */}
        <line x1={tubeRight - 4} y1={tubeTop + 10} x2={tubeRight - 4} y2={tubeBottom - roundR - 4} stroke="#fff" strokeWidth="1" strokeOpacity="0.35" strokeLinecap="round" />

        {heated && <HeatGlow cx={cx} cy={tubeBottom + 2} rx={12} ry={4} />}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  4. RoundFlaskSVG                                                   */
/* ------------------------------------------------------------------ */

export const RoundFlaskSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
  heated = false,
}) => {
  const uid = 'roundflask';
  const cx = 50;
  const bulbCy = 78;
  const bulbR = 30;
  const neckTop = 12;
  const neckLeft = 43;
  const neckRight = 57;
  const shoulderY = bulbCy - bulbR + 5;
  const fl = Math.max(0, Math.min(1, fillLevel));
  // Liquid Y: from bottom of bulb up through bulb
  const bulbBottom = bulbCy + bulbR;
  const liquidMaxH = bulbR * 2;
  const liquidY = bulbBottom - fl * liquidMaxH;
  // Chord half-width at liquidY
  const dy = bulbCy - liquidY;
  const chordHalf = Math.sqrt(Math.max(0, bulbR * bulbR - dy * dy));

  return (
    <svg width={width} height={height} viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <radialGradient id={`${uid}-bulbglass`} cx="40%" cy="35%">
          <stop offset="0%" stopColor="#e8f0ff" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#c8d8ee" stopOpacity={0.35} />
        </radialGradient>
        <linearGradient id={`${uid}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity={0.6} />
          <stop offset="100%" stopColor={fillColor} stopOpacity={0.9} />
        </linearGradient>
        <clipPath id={`${uid}-bulbclip`}>
          <circle cx={cx} cy={bulbCy} r={bulbR - 1} />
        </clipPath>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx={cx} cy="112" rx="26" ry="4" fill={`url(#${shadowId(uid)})`} />

        {/* Liquid inside bulb (clipped) */}
        {fillLevel > 0 && (
          <rect
            x={cx - bulbR}
            y={liquidY}
            width={bulbR * 2}
            height={bulbBottom - liquidY + 2}
            fill={`url(#${uid}-liq)`}
            clipPath={`url(#${uid}-bulbclip)`}
          />
        )}
        {/* Meniscus on liquid */}
        {fillLevel > 0 && fillLevel < 0.98 && (
          <path
            d={`M ${cx - chordHalf + 1} ${liquidY}
                Q ${cx} ${liquidY + 2.5} ${cx + chordHalf - 1} ${liquidY}`}
            fill={fillColor}
            fillOpacity={0.5}
            clipPath={`url(#${uid}-bulbclip)`}
          />
        )}

        {/* Bulb */}
        <circle cx={cx} cy={bulbCy} r={bulbR} fill={`url(#${uid}-bulbglass)`} stroke="#9ab" strokeWidth="1.4" />

        {/* Neck */}
        <path
          d={`M ${neckLeft} ${neckTop + 4}
              L ${neckLeft} ${shoulderY}
              Q ${neckLeft - 2} ${shoulderY + 6} ${cx - bulbR + 5} ${bulbCy - bulbR + 12}`}
          fill="none"
          stroke="#9ab"
          strokeWidth="1.4"
        />
        <path
          d={`M ${neckRight} ${neckTop + 4}
              L ${neckRight} ${shoulderY}
              Q ${neckRight + 2} ${shoulderY + 6} ${cx + bulbR - 5} ${bulbCy - bulbR + 12}`}
          fill="none"
          stroke="#9ab"
          strokeWidth="1.4"
        />

        {/* Neck glass fill */}
        <rect x={neckLeft} y={neckTop + 4} width={neckRight - neckLeft} height={shoulderY - neckTop - 4} fill={`url(#${glassGradientId(uid)})`} />

        {/* Rim */}
        <ellipse cx={cx} cy={neckTop + 2} rx="8" ry="2.5" fill="none" stroke="#9ab" strokeWidth="1.3" />

        {/* Glass highlight on bulb */}
        <ellipse cx={cx - 10} cy={bulbCy - 12} rx="4" ry="10" fill="#fff" fillOpacity="0.18" transform="rotate(-15 40 66)" />

        {heated && <HeatGlow cx={cx} cy={bulbCy + bulbR + 3} rx={22} ry={5} />}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  5. GraduatedCylinderSVG                                            */
/* ------------------------------------------------------------------ */

export const GraduatedCylinderSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
  heated = false,
}) => {
  const uid = 'gradcyl';
  const bodyLeft = 37;
  const bodyRight = 63;
  const bodyTop = 10;
  const bodyBottom = 102;
  const baseLeft = 30;
  const baseRight = 70;
  const baseTop = 102;
  const baseBottom = 112;
  const fl = Math.max(0, Math.min(1, fillLevel));
  const liquidY = bodyBottom - fl * (bodyBottom - bodyTop - 4);

  return (
    <svg width={width} height={height} viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <linearGradient id={`${uid}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity={0.6} />
          <stop offset="100%" stopColor={fillColor} stopOpacity={0.9} />
        </linearGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx="50" cy="116" rx="18" ry="3" fill={`url(#${shadowId(uid)})`} />

        {/* Liquid */}
        {fillLevel > 0 && (
          <g>
            <rect x={bodyLeft + 2} y={liquidY} width={bodyRight - bodyLeft - 4} height={bodyBottom - liquidY} fill={`url(#${uid}-liq)`} />
            {/* Meniscus */}
            <path
              d={`M ${bodyLeft + 2} ${liquidY}
                  Q 50 ${liquidY + 3} ${bodyRight - 2} ${liquidY}`}
              fill={fillColor}
              fillOpacity={0.4}
            />
          </g>
        )}

        {/* Main cylinder */}
        <rect
          x={bodyLeft}
          y={bodyTop}
          width={bodyRight - bodyLeft}
          height={bodyBottom - bodyTop}
          rx="1"
          fill={`url(#${glassGradientId(uid)})`}
          stroke="#9ab"
          strokeWidth="1.4"
        />

        {/* Wide base */}
        <path
          d={`M ${baseLeft} ${baseBottom}
              L ${baseLeft} ${baseTop + 2}
              Q ${baseLeft} ${baseTop} ${bodyLeft} ${baseTop}
              L ${bodyRight} ${baseTop}
              Q ${baseRight} ${baseTop} ${baseRight} ${baseTop + 2}
              L ${baseRight} ${baseBottom}
              Q ${baseRight} ${baseBottom + 2} ${baseRight - 2} ${baseBottom + 2}
              L ${baseLeft + 2} ${baseBottom + 2}
              Q ${baseLeft} ${baseBottom + 2} ${baseLeft} ${baseBottom}
              Z`}
          fill={`url(#${glassGradientId(uid)})`}
          stroke="#9ab"
          strokeWidth="1.2"
        />

        {/* Rim */}
        <path
          d={`M ${bodyLeft - 2} ${bodyTop - 1}
              Q ${bodyLeft - 2} ${bodyTop + 2} ${bodyLeft} ${bodyTop + 2}
              L ${bodyRight} ${bodyTop + 2}
              Q ${bodyRight + 2} ${bodyTop + 2} ${bodyRight + 2} ${bodyTop - 1}`}
          fill="none"
          stroke="#9ab"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Spout lip */}
        <path
          d={`M ${bodyLeft - 2} ${bodyTop - 1}
              Q ${bodyLeft - 5} ${bodyTop - 5} ${bodyLeft - 3} ${bodyTop - 8}`}
          fill="none"
          stroke="#9ab"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Measurement markings */}
        {[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((pct, i) => {
          const my = bodyBottom - (bodyBottom - bodyTop - 4) * pct;
          const isMain = pct % 0.2 < 0.01 || (1 - pct % 0.2) < 0.01;
          return (
            <g key={i}>
              <line
                x1={bodyLeft + 2}
                y1={my}
                x2={bodyLeft + (isMain ? 10 : 6)}
                y2={my}
                stroke="#8a9baa"
                strokeWidth={isMain ? 0.6 : 0.35}
              />
              {isMain && (
                <text x={bodyLeft + 12} y={my + 2} fontSize="4" fill="#7a8a99" fontFamily="sans-serif">
                  {Math.round(pct * 100)}
                </text>
              )}
            </g>
          );
        })}

        {/* Glass highlight */}
        <line x1={bodyRight - 3} y1={bodyTop + 8} x2={bodyRight - 3} y2={bodyBottom - 6} stroke="#fff" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" />

        {heated && <HeatGlow cx={50} cy={baseBottom + 3} rx={16} ry={4} />}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  6. BunsenBurnerSVG                                                 */
/* ------------------------------------------------------------------ */

export const BunsenBurnerSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  selected = false,
  heated = false,
}) => {
  const uid = 'bunsen';

  return (
    <svg width={width} height={height} viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <MetalDefs uid={uid} />
        <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#666" />
          <stop offset="30%" stopColor="#999" />
          <stop offset="70%" stopColor="#999" />
          <stop offset="100%" stopColor="#555" />
        </linearGradient>
        <linearGradient id={`${uid}-flame-inner`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#00aaff" />
          <stop offset="40%" stopColor="#0077dd" />
          <stop offset="100%" stopColor="#0044aa" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-flame-outer`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffaa00" />
          <stop offset="30%" stopColor="#ff6600" />
          <stop offset="70%" stopColor="#0066cc" />
          <stop offset="100%" stopColor="#0044aa" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx="50" cy="120" rx="24" ry="3" fill={`url(#${shadowId(uid)})`} />

        {/* Wide base */}
        <path
          d="M 26 118 L 26 108 Q 26 106 30 106 L 42 106 L 42 60 L 58 60 L 58 106 L 70 106 Q 74 106 74 108 L 74 118 Q 74 120 70 120 L 30 120 Q 26 120 26 118 Z"
          fill={`url(#${uid}-base)`}
          stroke="#444"
          strokeWidth="1"
        />

        {/* Barrel / tube */}
        <rect x="42" y="30" width="16" height="76" rx="1" fill={`url(#${metalGradientId(uid)})`} stroke="#555" strokeWidth="1" />

        {/* Air intake holes */}
        <ellipse cx="46" cy="56" rx="1.5" ry="3" fill="#444" />
        <ellipse cx="54" cy="56" rx="1.5" ry="3" fill="#444" />

        {/* Gas collar */}
        <rect x="39" y="62" width="22" height="6" rx="2" fill="#777" stroke="#555" strokeWidth="0.8" />
        <line x1="41" y1="65" x2="44" y2="65" stroke="#999" strokeWidth="0.6" />
        <line x1="56" y1="65" x2="59" y2="65" stroke="#999" strokeWidth="0.6" />

        {/* Gas inlet nozzle (side) */}
        <path d="M 58 72 L 72 78 L 72 82 L 58 76 Z" fill="#888" stroke="#555" strokeWidth="0.8" />
        <rect x="70" y="77" width="8" height="6" rx="2" fill="#777" stroke="#555" strokeWidth="0.7" />

        {/* Tube opening top */}
        <ellipse cx="50" cy="30" rx="8.5" ry="2.5" fill="#666" stroke="#555" strokeWidth="0.8" />
        <ellipse cx="50" cy="30" rx="6" ry="1.5" fill="#333" />

        {/* Metal highlight on barrel */}
        <line x1="55" y1="34" x2="55" y2="58" stroke="#ccc" strokeWidth="0.8" strokeOpacity="0.5" strokeLinecap="round" />

        {/* Flame (only when heated) */}
        {heated && (
          <g>
            {/* Outer flame */}
            <path
              d={`M 42 30
                  Q 38 15 44 4
                  Q 48 -4 50 2
                  Q 52 -4 56 4
                  Q 62 15 58 30
                  Z`}
              fill={`url(#${uid}-flame-outer)`}
              opacity="0.7"
            >
              <animate
                attributeName="d"
                values="M 42 30 Q 38 15 44 4 Q 48 -4 50 2 Q 52 -4 56 4 Q 62 15 58 30 Z;
                        M 43 30 Q 40 12 45 2 Q 48 -6 50 0 Q 52 -6 55 2 Q 60 12 57 30 Z;
                        M 42 30 Q 37 16 44 5 Q 48 -3 50 3 Q 52 -3 56 5 Q 63 16 58 30 Z;
                        M 42 30 Q 38 15 44 4 Q 48 -4 50 2 Q 52 -4 56 4 Q 62 15 58 30 Z"
                dur="0.4s"
                repeatCount="indefinite"
              />
            </path>
            {/* Inner blue cone */}
            <path
              d={`M 45 30
                  Q 44 20 48 10
                  Q 50 6 52 10
                  Q 56 20 55 30
                  Z`}
              fill={`url(#${uid}-flame-inner)`}
              opacity="0.9"
            >
              <animate
                attributeName="d"
                values="M 45 30 Q 44 20 48 10 Q 50 6 52 10 Q 56 20 55 30 Z;
                        M 46 30 Q 45 18 48 8 Q 50 4 52 8 Q 55 18 54 30 Z;
                        M 45 30 Q 43 21 48 11 Q 50 7 52 11 Q 57 21 55 30 Z;
                        M 45 30 Q 44 20 48 10 Q 50 6 52 10 Q 56 20 55 30 Z"
                dur="0.35s"
                repeatCount="indefinite"
              />
            </path>
            {/* Glow at base of flame */}
            <ellipse cx="50" cy="30" rx="7" ry="3" fill="#4499ff" opacity="0.4">
              <animate attributeName="opacity" values="0.4;0.6;0.4" dur="0.3s" repeatCount="indefinite" />
            </ellipse>
          </g>
        )}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  7. FunnelSVG                                                       */
/* ------------------------------------------------------------------ */

export const FunnelSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
  heated = false,
}) => {
  const uid = 'funnel';
  const fl = Math.max(0, Math.min(1, fillLevel));
  const coneTop = 16;
  const coneBottom = 65;
  const coneLeftTop = 15;
  const coneRightTop = 85;
  const stemLeft = 45;
  const stemRight = 55;
  const stemBottom = 112;
  // Liquid level within cone
  const liquidY = coneBottom - fl * (coneBottom - coneTop - 5);
  const t = (coneBottom - liquidY) / (coneBottom - coneTop);
  const halfW = ((coneRightTop - coneLeftTop) / 2) * (1 - t) + ((stemRight - stemLeft) / 2) * t;

  return (
    <svg width={width} height={height} viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <linearGradient id={`${uid}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity={0.55} />
          <stop offset="100%" stopColor={fillColor} stopOpacity={0.85} />
        </linearGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx="50" cy="116" rx="8" ry="2" fill={`url(#${shadowId(uid)})`} />

        {/* Liquid in cone */}
        {fillLevel > 0 && (
          <path
            d={`M ${50 - halfW + 1} ${liquidY}
                Q 50 ${liquidY + 2} ${50 + halfW - 1} ${liquidY}
                L ${stemRight - 1} ${coneBottom}
                L ${stemRight - 1} ${stemBottom - 2}
                L ${stemLeft + 1} ${stemBottom - 2}
                L ${stemLeft + 1} ${coneBottom}
                Z`}
            fill={`url(#${uid}-liq)`}
          />
        )}

        {/* Glass cone */}
        <path
          d={`M ${coneLeftTop} ${coneTop}
              L ${stemLeft} ${coneBottom}
              L ${stemLeft} ${stemBottom}
              Q ${stemLeft} ${stemBottom + 2} ${stemLeft + 2} ${stemBottom + 2}
              L ${stemRight - 2} ${stemBottom + 2}
              Q ${stemRight} ${stemBottom + 2} ${stemRight} ${stemBottom}
              L ${stemRight} ${coneBottom}
              L ${coneRightTop} ${coneTop}`}
          fill={`url(#${glassGradientId(uid)})`}
          stroke="#9ab"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Rim */}
        <ellipse cx="50" cy={coneTop} rx="35.5" ry="4" fill="none" stroke="#9ab" strokeWidth="1.3" />
        <ellipse cx="50" cy={coneTop} rx="33" ry="2.5" fill={`url(#${glassGradientId(uid)})`} stroke="none" />

        {/* Glass highlight */}
        <line x1={coneRightTop - 8} y1={coneTop + 6} x2={stemRight - 2} y2={coneBottom - 4} stroke="#fff" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" />
        <line x1={stemRight - 2} y1={coneBottom + 4} x2={stemRight - 2} y2={stemBottom - 6} stroke="#fff" strokeWidth="0.7" strokeOpacity="0.25" strokeLinecap="round" />

        {heated && <HeatGlow cx={50} cy={stemBottom + 3} rx={8} ry={3} />}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  8. DropperSVG                                                      */
/* ------------------------------------------------------------------ */

export const DropperSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
}) => {
  const uid = 'dropper';
  const fl = Math.max(0, Math.min(1, fillLevel));
  const tubeTop = 42;
  const tubeBottom = 108;
  const tubeLeft = 45;
  const tubeRight = 55;
  const liquidY = tubeBottom - fl * (tubeBottom - tubeTop - 4);
  const tipY = 116;

  return (
    <svg width={width} height={height} viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <radialGradient id={`${uid}-bulb`} cx="45%" cy="40%">
          <stop offset="0%" stopColor="#d44" />
          <stop offset="50%" stopColor="#a22" />
          <stop offset="100%" stopColor="#811" />
        </radialGradient>
        <linearGradient id={`${uid}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity={0.6} />
          <stop offset="100%" stopColor={fillColor} stopOpacity={0.9} />
        </linearGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        {/* Rubber bulb */}
        <ellipse cx="50" cy="28" rx="14" ry="18" fill={`url(#${uid}-bulb)`} />
        {/* Bulb highlight */}
        <ellipse cx="46" cy="22" rx="5" ry="8" fill="#fff" fillOpacity="0.12" />
        {/* Bulb-tube connection */}
        <path
          d="M 44 44 Q 44 40 46 38 L 46 36 Q 46 34 50 34 Q 54 34 54 36 L 54 38 Q 56 40 56 44"
          fill="#922"
          stroke="#711"
          strokeWidth="0.6"
        />

        {/* Liquid in tube */}
        {fillLevel > 0 && (
          <rect x={tubeLeft + 1} y={liquidY} width={tubeRight - tubeLeft - 2} height={tubeBottom - liquidY} fill={`url(#${uid}-liq)`} />
        )}

        {/* Glass tube */}
        <rect
          x={tubeLeft}
          y={tubeTop}
          width={tubeRight - tubeLeft}
          height={tubeBottom - tubeTop}
          fill={`url(#${glassGradientId(uid)})`}
          stroke="#9ab"
          strokeWidth="1.2"
        />

        {/* Tapered tip */}
        <path
          d={`M ${tubeLeft} ${tubeBottom}
              L 48 ${tipY}
              Q 50 ${tipY + 2} 52 ${tipY}
              L ${tubeRight} ${tubeBottom}`}
          fill={`url(#${glassGradientId(uid)})`}
          stroke="#9ab"
          strokeWidth="1.2"
        />

        {/* Liquid in tip */}
        {fillLevel > 0 && (
          <path
            d={`M ${tubeLeft + 1} ${tubeBottom}
                L 48.5 ${tipY - 1}
                L 51.5 ${tipY - 1}
                L ${tubeRight - 1} ${tubeBottom} Z`}
            fill={fillColor}
            fillOpacity={0.7}
          />
        )}

        {/* Glass highlight */}
        <line x1={tubeRight - 2} y1={tubeTop + 4} x2={tubeRight - 2} y2={tubeBottom - 4} stroke="#fff" strokeWidth="0.8" strokeOpacity="0.35" strokeLinecap="round" />

        {/* Drop at tip (if some liquid present) */}
        {fillLevel > 0.1 && (
          <ellipse cx="50" cy={tipY + 3} rx="2" ry="2.5" fill={fillColor} fillOpacity="0.8">
            <animate attributeName="cy" values={`${tipY + 3};${tipY + 5};${tipY + 3}`} dur="2s" repeatCount="indefinite" />
            <animate attributeName="ry" values="2.5;3;2.5" dur="2s" repeatCount="indefinite" />
          </ellipse>
        )}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  9. WatchGlassSVG                                                   */
/* ------------------------------------------------------------------ */

export const WatchGlassSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
}) => {
  const uid = 'watchglass';
  const fl = Math.max(0, Math.min(1, fillLevel));

  return (
    <svg width={width} height={height} viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <radialGradient id={`${uid}-dish`} cx="45%" cy="40%">
          <stop offset="0%" stopColor="#eef4ff" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#c8d8ee" stopOpacity={0.4} />
        </radialGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx="50" cy="56" rx="36" ry="4" fill={`url(#${shadowId(uid)})`} />

        {/* Dish body (seen from slight angle - elliptical) */}
        <ellipse cx="50" cy="42" rx="38" ry="12" fill={`url(#${uid}-dish)`} stroke="#9ab" strokeWidth="1.3" />

        {/* Inner curve line to show depth */}
        <path
          d="M 18 42 Q 50 54 82 42"
          fill="none"
          stroke="#b0c0d0"
          strokeWidth="0.7"
          strokeDasharray="2,2"
        />

        {/* Liquid/solid contents */}
        {fillLevel > 0 && (
          <ellipse
            cx="50"
            cy="44"
            rx={28 * fl}
            ry={7 * fl}
            fill={fillColor}
            fillOpacity={0.75}
          />
        )}

        {/* Glass highlight arc */}
        <path
          d="M 22 38 Q 40 32 60 36"
          fill="none"
          stroke="#fff"
          strokeWidth="1"
          strokeOpacity="0.35"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  10. ThermometerSVG                                                 */
/* ------------------------------------------------------------------ */

export const ThermometerSVG: React.FC<ThermometerProps> = ({
  width = 80,
  height = 110,
  selected = false,
  temperature = 25,
}) => {
  const uid = 'thermo';
  const bulbCy = 106;
  const bulbR = 6;
  const tubeLeft = 47;
  const tubeRight = 53;
  const tubeTop = 10;
  const tubeBottom = bulbCy - bulbR + 2;
  const mercuryLeft = 48.5;
  const mercuryRight = 51.5;
  // Temperature 0-100 maps to column height
  const temp = Math.max(0, Math.min(100, temperature));
  const mercuryTop = tubeBottom - (temp / 100) * (tubeBottom - tubeTop - 8);

  return (
    <svg width={width} height={height} viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <linearGradient id={`${uid}-mercury`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff2222" />
          <stop offset="100%" stopColor="#cc0000" />
        </linearGradient>
        <radialGradient id={`${uid}-bulbmerc`} cx="40%" cy="40%">
          <stop offset="0%" stopColor="#ff3333" />
          <stop offset="100%" stopColor="#bb0000" />
        </radialGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx="50" cy="116" rx="6" ry="2" fill={`url(#${shadowId(uid)})`} />

        {/* Glass tube */}
        <rect x={tubeLeft} y={tubeTop} width={tubeRight - tubeLeft} height={tubeBottom - tubeTop} rx="3" fill={`url(#${glassGradientId(uid)})`} stroke="#9ab" strokeWidth="1.2" />

        {/* Bulb at bottom */}
        <circle cx="50" cy={bulbCy} r={bulbR} fill={`url(#${glassGradientId(uid)})`} stroke="#9ab" strokeWidth="1.2" />

        {/* Mercury bulb fill */}
        <circle cx="50" cy={bulbCy} r={bulbR - 1.5} fill={`url(#${uid}-bulbmerc)`} />

        {/* Mercury column */}
        <rect x={mercuryLeft} y={mercuryTop} width={mercuryRight - mercuryLeft} height={tubeBottom - mercuryTop} fill={`url(#${uid}-mercury)`} rx="1" />

        {/* Scale markings */}
        {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((deg) => {
          const y = tubeBottom - (deg / 100) * (tubeBottom - tubeTop - 8);
          const isMajor = deg % 20 === 0;
          return (
            <g key={deg}>
              <line
                x1={tubeRight + 1}
                y1={y}
                x2={tubeRight + (isMajor ? 7 : 4)}
                y2={y}
                stroke="#7a8a99"
                strokeWidth={isMajor ? 0.6 : 0.35}
              />
              {isMajor && (
                <text x={tubeRight + 9} y={y + 2} fontSize="4.5" fill="#5a6a79" fontFamily="sans-serif">
                  {deg}
                </text>
              )}
            </g>
          );
        })}

        {/* Minor tick marks (every 2 degrees shown as tiny marks for denser ones) */}
        {[5, 15, 25, 35, 45, 55, 65, 75, 85, 95].map((deg) => {
          const y = tubeBottom - (deg / 100) * (tubeBottom - tubeTop - 8);
          return (
            <line key={deg} x1={tubeRight + 1} y1={y} x2={tubeRight + 3} y2={y} stroke="#9aabbb" strokeWidth="0.3" />
          );
        })}

        {/* Degree symbol at top */}
        <text x={tubeRight + 9} y={tubeTop + 6} fontSize="4" fill="#5a6a79" fontFamily="sans-serif">&deg;C</text>

        {/* Glass top cap */}
        <ellipse cx="50" cy={tubeTop} rx="3.5" ry="1.5" fill="#c8d8ee" stroke="#9ab" strokeWidth="0.8" />

        {/* Glass highlight */}
        <line x1={tubeRight - 1.5} y1={tubeTop + 6} x2={tubeRight - 1.5} y2={tubeBottom - 4} stroke="#fff" strokeWidth="0.6" strokeOpacity="0.35" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  11. EvaporatingDishSVG                                             */
/* ------------------------------------------------------------------ */

export const EvaporatingDishSVG: React.FC<EquipmentProps> = ({
  width = 80,
  height = 110,
  fillColor = '#3399ff',
  fillLevel = 0.5,
  selected = false,
  heated = false,
}) => {
  const uid = 'evapdish';
  const fl = Math.max(0, Math.min(1, fillLevel));

  return (
    <svg width={width} height={height} viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <GlassDefs uid={uid} />
        <linearGradient id={`${uid}-ceramic`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5f0e8" />
          <stop offset="100%" stopColor="#e0d8cc" />
        </linearGradient>
        <radialGradient id={`${uid}-inner`} cx="50%" cy="45%">
          <stop offset="0%" stopColor="#faf7f2" />
          <stop offset="100%" stopColor="#e8e0d5" />
        </radialGradient>
      </defs>

      <g filter={selected ? `url(#${glowId(uid)})` : undefined}>
        <ellipse cx="50" cy="58" rx="40" ry="5" fill={`url(#${shadowId(uid)})`} />

        {/* Dish outer body */}
        <path
          d={`M 10 38
              Q 10 56 50 56
              Q 90 56 90 38`}
          fill={`url(#${uid}-ceramic)`}
          stroke="#bbb0a0"
          strokeWidth="1.5"
        />

        {/* Dish rim (top ellipse) */}
        <ellipse cx="50" cy="38" rx="40" ry="10" fill={`url(#${uid}-inner)`} stroke="#bbb0a0" strokeWidth="1.5" />

        {/* Pour spout */}
        <path
          d="M 11 36 Q 6 32 8 28"
          fill="none"
          stroke="#bbb0a0"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Liquid contents */}
        {fillLevel > 0 && (
          <ellipse
            cx="50"
            cy="40"
            rx={32 * Math.sqrt(fl)}
            ry={6 * Math.sqrt(fl)}
            fill={fillColor}
            fillOpacity={0.75}
          />
        )}

        {/* Ceramic highlight */}
        <path
          d="M 24 34 Q 45 28 70 34"
          fill="none"
          stroke="#fff"
          strokeWidth="1.2"
          strokeOpacity="0.4"
          strokeLinecap="round"
        />

        {/* Inner curve detail */}
        <path
          d="M 20 42 Q 50 52 80 42"
          fill="none"
          stroke="#c8bfb2"
          strokeWidth="0.6"
        />

        {heated && <HeatGlow cx={50} cy={58} rx={32} ry={5} />}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  Lookup table                                                       */
/* ------------------------------------------------------------------ */

export const EQUIPMENT_SVGS: Record<string, React.FC<EquipmentProps>> = {
  beaker: BeakerSVG,
  erlenmeyer: ErlenmeyerSVG,
  testtube: TestTubeSVG,
  roundflask: RoundFlaskSVG,
  graduated_cylinder: GraduatedCylinderSVG,
  bunsen_burner: BunsenBurnerSVG,
  funnel: FunnelSVG,
  dropper: DropperSVG,
  watch_glass: WatchGlassSVG,
  thermometer: ThermometerSVG as React.FC<EquipmentProps>,
  evaporating_dish: EvaporatingDishSVG,
};
