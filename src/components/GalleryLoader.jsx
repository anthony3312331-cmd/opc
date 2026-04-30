import { useEffect, useMemo } from 'react';

const steps = ['INDEXING ARCHIVE', 'CALIBRATING LIGHT FIELD', 'OPENING GALLERY'];

export const GalleryLoader = ({ onComplete }) => {
  const loaderId = useMemo(() => `OPC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      onComplete?.();
    }, reduceMotion ? 720 : 2260);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <section className="opc-gallery-loader" role="status" aria-live="polite" aria-label="OPC 数字展馆正在初始化">
      <div className="opc-gallery-loader-field" aria-hidden="true">
        <span className="opc-loader-slice is-a" />
        <span className="opc-loader-slice is-b" />
        <span className="opc-loader-slice is-c" />
        <i className="opc-loader-scan" />
      </div>

      <div className="opc-gallery-loader-copy">
        <span className="opc-gallery-loader-code">{loaderId}</span>
        <h1>OPC</h1>
        <p>Digital gallery initialization</p>
      </div>

      <div className="opc-gallery-loader-steps" aria-hidden="true">
        {steps.map((step, index) => (
          <span key={step} style={{ '--step-index': index }}>
            {step}
          </span>
        ))}
      </div>

      <div className="opc-gallery-loader-mask" aria-hidden="true">
        <span />
        <span />
      </div>
    </section>
  );
};
