/**
 * Orbital Diagram - renders electron configuration as visual box notation
 * with up/down arrows in orbital boxes.
 */

interface Props {
  electronConfiguration: string; // e.g., "1s2 2s2 2p6 3s1"
}

interface OrbitalInfo {
  name: string;        // "1s", "2p", etc.
  maxElectrons: number;
  electrons: number;
  subshell: string;    // s, p, d, f
  boxes: number;       // number of orbital boxes (s=1, p=3, d=5, f=7)
}

function parseConfig(config: string): OrbitalInfo[] {
  const orbitals: OrbitalInfo[] = [];
  const parts = config.trim().split(/\s+/);

  for (const part of parts) {
    // Match patterns like "1s2", "2p6", "3d10", "4f14"
    const match = part.match(/^(\d+)([spdf])(\d+)$/);
    if (!match) continue;

    const [, , subshell, countStr] = match;
    const electrons = parseInt(countStr, 10);
    const boxes = subshell === 's' ? 1 : subshell === 'p' ? 3 : subshell === 'd' ? 5 : 7;
    const maxE = boxes * 2;

    orbitals.push({
      name: part.replace(/\d+$/, ''),
      maxElectrons: maxE,
      electrons,
      subshell,
      boxes,
    });
  }

  return orbitals;
}

function ArrowBox({ up, down }: { up: boolean; down: boolean }) {
  return (
    <div className="orbital-box">
      {up && <span className="arrow arrow-up">{'\u2191'}</span>}
      {down && <span className="arrow arrow-down">{'\u2193'}</span>}
      {!up && !down && <span className="arrow arrow-empty">{'\u00A0'}</span>}
    </div>
  );
}

export default function OrbitalDiagram({ electronConfiguration }: Props) {
  const orbitals = parseConfig(electronConfiguration);

  if (orbitals.length === 0) return null;

  return (
    <div className="orbital-diagram">
      {orbitals.map((orbital) => {
        // Fill boxes: first one electron per box (Hund's rule), then pair up
        const boxFills: { up: boolean; down: boolean }[] = [];
        let remaining = orbital.electrons;

        // First pass: one electron (up arrow) per box
        for (let i = 0; i < orbital.boxes; i++) {
          if (remaining > 0) {
            boxFills.push({ up: true, down: false });
            remaining--;
          } else {
            boxFills.push({ up: false, down: false });
          }
        }

        // Second pass: pair up (down arrow)
        for (let i = 0; i < orbital.boxes && remaining > 0; i++) {
          boxFills[i].down = true;
          remaining--;
        }

        return (
          <div key={orbital.name} className="orbital-row">
            <span className="orbital-label">{orbital.name}</span>
            <div className="orbital-boxes">
              {boxFills.map((fill, i) => (
                <ArrowBox key={i} up={fill.up} down={fill.down} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
