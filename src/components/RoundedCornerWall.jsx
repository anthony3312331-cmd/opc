import { useMemo, useState } from 'react';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function RoundedCornerWall() {
  const [is3D, setIs3D] = useState(true);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false, sx: 0, sy: 0, bx: 0, by: 0 });

  const rotateStyle = useMemo(
    () => ({
      '--rcw-ry': `${drag.x}deg`,
      '--rcw-rx': `${drag.y}deg`,
    }),
    [drag.x, drag.y]
  );

  const handlePointerDown = event => {
    if (!is3D) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDrag(prev => ({ ...prev, active: true, sx: event.clientX, sy: event.clientY, bx: prev.x, by: prev.y }));
  };

  const handlePointerMove = event => {
    if (!is3D || !drag.active) return;
    const dx = event.clientX - drag.sx;
    const dy = event.clientY - drag.sy;
    setDrag(prev => ({
      ...prev,
      x: clamp(prev.bx + dx * 0.09, -18, 18),
      y: clamp(prev.by - dy * 0.07, -12, 12),
    }));
  };

  const endDrag = () => setDrag(prev => ({ ...prev, active: false }));

  return (
    <div className="bp-rounded-wall-wrap bp-reveal">
      <button
        type="button"
        className={`bp-rounded-wall ${is3D ? 'is-3d' : 'is-flat'}`}
        style={rotateStyle}
        onClick={() => setIs3D(true)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label={is3D ? '3D rounded corner wall' : 'Activate 3D rounded corner wall'}
      >
        <span className="bp-rounded-wall-topcap" />

        <span className="bp-rounded-wall-face is-front">
          <span className="bp-rw-mini-copy">Bigpicture company<br />We share<br />Our pleasure</span>
          <span className="bp-rw-main-copy">08-2018, START<br />BIGPICTURE</span>
          <span className="bp-rw-pill">PLEASURE</span>
        </span>

        <span className="bp-rounded-wall-face is-side">
          <span className="bp-rw-side-title">PEOPLE<br />BRAND</span>
          <span className="bp-rw-side-desc">WE SPECIALIZE · PLANNING · OUTDOOR ADVERTISING · PROMOTION EVENT</span>
        </span>

        <span className="bp-rounded-wall-corner" />
        <span className="bp-rounded-wall-glow" />
      </button>

      <p className="bp-rounded-wall-tip">DRAG TO ADJUST VIEW</p>
    </div>
  );
}
