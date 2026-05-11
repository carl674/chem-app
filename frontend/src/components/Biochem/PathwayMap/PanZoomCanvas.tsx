import { useEffect, useRef, type ReactNode } from 'react';
import { TransformWrapper, TransformComponent, type ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';

interface Props {
  /** Child SVG content. Must be a single SVG element with proper viewBox. */
  children: ReactNode;
  /** Re-fits to default zoom whenever this key changes (e.g. on stage switch). */
  resetKey?: string;
}

export default function PanZoomCanvas({ children, resetKey }: Props) {
  const ref = useRef<ReactZoomPanPinchRef | null>(null);

  useEffect(() => {
    ref.current?.resetTransform(180);
  }, [resetKey]);

  return (
    <div className="bio-pw-canvas">
      <TransformWrapper
        ref={ref}
        minScale={1}
        maxScale={6}
        initialScale={1}
        wheel={{ step: 0.15 }}
        doubleClick={{ disabled: true }}
        pinch={{ step: 5 }}
        panning={{ velocityDisabled: false }}
        limitToBounds={false}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <div className="bio-pw-zoom-controls">
              <button onClick={() => zoomIn()} type="button" aria-label="Zoom in">＋</button>
              <button onClick={() => zoomOut()} type="button" aria-label="Zoom out">−</button>
              <button onClick={() => resetTransform(180)} type="button" aria-label="Fit">⌂</button>
            </div>
            <TransformComponent
              wrapperClass="bio-pw-tc-wrap"
              contentClass="bio-pw-tc-content"
            >
              {children}
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}
