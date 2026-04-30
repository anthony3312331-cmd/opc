import { useEffect, useRef } from 'react';

export const CursorHalo = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const frameRef = useRef(0);
  const pointRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const flushPointer = () => {
      frameRef.current = 0;
      const { x, y } = pointRef.current;
      if (dotRef.current) {
        dotRef.current.style.left = `${x}px`;
        dotRef.current.style.top = `${y}px`;
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${x}px`;
        ringRef.current.style.top = `${y}px`;
      }
    };

    const onMove = event => {
      pointRef.current = { x: event.clientX, y: event.clientY };
      dotRef.current?.classList.add('is-visible');
      ringRef.current?.classList.add('is-visible');
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(flushPointer);
    };

    const onLeave = () => {
      dotRef.current?.classList.remove('is-visible');
      ringRef.current?.classList.remove('is-visible');
    };

    document.body.classList.add('bp-cursor-on');
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      document.body.classList.remove('bp-cursor-on');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="bp-cursor-dot" />
      <div ref={ringRef} className="bp-cursor-ring" />
    </>
  );
};
