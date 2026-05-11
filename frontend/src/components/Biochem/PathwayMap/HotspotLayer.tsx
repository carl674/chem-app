import type { Hotspot, HotspotAction } from '../../../types/pathway';
import { useLang } from '../../../i18n/LanguageContext';

interface Props {
  hotspots: Hotspot[];
  onAction: (action: HotspotAction) => void;
}

export default function HotspotLayer({ hotspots, onAction }: Props) {
  const { lang } = useLang();
  return (
    <g className="bio-pw-hotspot-layer">
      {hotspots.map((h) => {
        const label = lang === 'de' ? h.label.de : h.label.en;
        const r = h.r ?? 30;
        return (
          <g
            key={h.id}
            className="bio-pw-hotspot"
            transform={`translate(${h.x}, ${h.y})`}
            onClick={() => onAction(h.action)}
            tabIndex={0}
            role="button"
            aria-label={label}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onAction(h.action);
            }}
          >
            <title>{label}</title>
            <circle className="bio-pw-hotspot-pulse" r={r + 8} />
            <circle className="bio-pw-hotspot-core" r={r} />
            <text className="bio-pw-hotspot-label" y={r + 22} textAnchor="middle">
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
}
