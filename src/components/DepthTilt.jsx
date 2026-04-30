import { useEffect, useRef } from 'react';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function DepthTilt({
  children,
  className = '',
  intensity = 10,
  shift = 10,
  glare = true,
  disabled = false,
}) {
  const rootRef = useRef(null);
  const interactiveRef = useRef(false);
  const frameRef = useRef(0);
  const targetRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, gx: 50, gy: 50, g: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, gx: 50, gy: 50, g: 0 });

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      interactiveRef.current = false;
      return;
    }
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    interactiveRef.current = fine && !reduce;
  }, [disabled]);

  const tick = () => {
    const el = rootRef.current;
    if (!el) {
      frameRef.current = 0;
      return;
    }

    const current = currentRef.current;
    const target = targetRef.current;
    const ease = 0.15;

    current.rx += (target.rx - current.rx) * ease;
    current.ry += (target.ry - current.ry) * ease;
    current.tx += (target.tx - current.tx) * ease;
    current.ty += (target.ty - current.ty) * ease;
    current.gx += (target.gx - current.gx) * ease;
    current.gy += (target.gy - current.gy) * ease;
    current.g += (target.g - current.g) * ease;

    el.style.setProperty('--tilt-rx', `${current.rx.toFixed(3)}deg`);
    el.style.setProperty('--tilt-ry', `${current.ry.toFixed(3)}deg`);
    el.style.setProperty('--tilt-x', `${current.tx.toFixed(3)}px`);
    el.style.setProperty('--tilt-y', `${current.ty.toFixed(3)}px`);
    el.style.setProperty('--tilt-glow-x', `${current.gx.toFixed(2)}%`);
    el.style.setProperty('--tilt-glow-y', `${current.gy.toFixed(2)}%`);
    el.style.setProperty('--tilt-glare', `${current.g.toFixed(3)}`);

    const stillMoving =
      Math.abs(target.rx - current.rx) > 0.02 ||
      Math.abs(target.ry - current.ry) > 0.02 ||
      Math.abs(target.tx - current.tx) > 0.02 ||
      Math.abs(target.ty - current.ty) > 0.02 ||
      Math.abs(target.g - current.g) > 0.01;

    if (stillMoving) {
      frameRef.current = requestAnimationFrame(tick);
    } else {
      frameRef.current = 0;
    }
  };

  const ensureTick = () => {
    if (!frameRef.current) frameRef.current = requestAnimationFrame(tick);
  };

  const handleMove = event => {
    if (!interactiveRef.current) return;
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const nx = clamp(px * 2 - 1, -1, 1);
    const ny = clamp(py * 2 - 1, -1, 1);

    targetRef.current = {
      ...targetRef.current,
      rx: -ny * intensity,
      ry: nx * intensity,
      tx: nx * shift,
      ty: ny * shift,
      gx: px * 100,
      gy: py * 100,
      g: glare ? 1 : 0,
    };
    ensureTick();
  };

  const handleLeave = () => {
    targetRef.current = { ...targetRef.current, rx: 0, ry: 0, tx: 0, ty: 0, g: 0, gx: 50, gy: 50 };
    ensureTick();
  };

  return (
    <div
      ref={rootRef}
      className={`bp-depth-tilt ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseEnter={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
      {glare ? <span className="bp-depth-tilt-glare" aria-hidden="true" /> : null}
    </div>
  );
}
