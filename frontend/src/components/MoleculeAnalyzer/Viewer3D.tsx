import { useEffect, useRef } from 'react';
import * as $3Dmol from '3dmol';

interface Props {
  molblock: string;
  style: '3d-ball-stick' | '3d-stick' | '3d-spacefill';
  highlightAtoms?: number[];
  width?: number;
  height?: number;
}

export default function Viewer3D({ molblock, style, highlightAtoms, width = 400, height = 320 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || !molblock) return;

    containerRef.current.innerHTML = '';

    const viewer = $3Dmol.createViewer(containerRef.current, {
      backgroundColor: '#12122a',
      antialias: true,
    });
    viewerRef.current = viewer;

    viewer.addModel(molblock, 'sdf');

    applyStyle(viewer, style, highlightAtoms);

    viewer.zoomTo();
    viewer.render();
    viewer.spin('y', 0.5);

    return () => {
      if (viewerRef.current) {
        viewerRef.current.clear();
      }
    };
  }, [molblock, style, highlightAtoms]);

  function applyStyle(viewer: any, s: string, highlighted?: number[]) {
    const hlSet = new Set(highlighted || []);
    const hasHighlight = hlSet.size > 0;

    viewer.setStyle({}, {});

    if (s === '3d-ball-stick') {
      // Base style for all atoms
      viewer.setStyle({}, {
        stick: { radius: 0.15, colorscheme: 'Jmol' },
        sphere: { scale: 0.25, colorscheme: 'Jmol' },
      });
      if (hasHighlight) {
        // Dim non-highlighted atoms
        viewer.setStyle({ index: Array.from({ length: 1000 }, (_, i) => i).filter(i => !hlSet.has(i)) }, {
          stick: { radius: 0.1, color: '#333333', opacity: 0.3 },
          sphere: { scale: 0.15, color: '#333333', opacity: 0.3 },
        });
        // Bright highlighted atoms
        viewer.setStyle({ index: Array.from(hlSet) }, {
          stick: { radius: 0.2, colorscheme: 'Jmol' },
          sphere: { scale: 0.35, colorscheme: 'Jmol' },
        });
      }
    } else if (s === '3d-stick') {
      viewer.setStyle({}, {
        stick: { radius: 0.12, colorscheme: 'Jmol' },
      });
      if (hasHighlight) {
        viewer.setStyle({ index: Array.from({ length: 1000 }, (_, i) => i).filter(i => !hlSet.has(i)) }, {
          stick: { radius: 0.08, color: '#333333', opacity: 0.3 },
        });
        viewer.setStyle({ index: Array.from(hlSet) }, {
          stick: { radius: 0.18, colorscheme: 'Jmol' },
          sphere: { scale: 0.2, colorscheme: 'Jmol' },
        });
      }
    } else if (s === '3d-spacefill') {
      viewer.setStyle({}, {
        sphere: { colorscheme: 'Jmol' },
      });
    }
  }

  return (
    <div
      ref={containerRef}
      style={{
        width,
        height,
        position: 'relative',
        margin: '0 auto',
      }}
    />
  );
}
