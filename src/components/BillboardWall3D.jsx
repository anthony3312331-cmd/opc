const wallLines = ['PEOPLE', 'MODEL', 'VALLEY'];

export function BillboardWall3D({ progress = 0 }) {
  const clampedProgress = Math.min(Math.max(progress, 0), 1);

  return (
    <div
      className="bp-billboard-stage bp-reveal"
      style={{ '--billboard-progress': clampedProgress }}
      aria-label="Qiantang AI 3D outdoor billboard"
    >
      <div className="bp-billboard-shadow" aria-hidden="true" />

      <div className="bp-billboard-object">
        <div className="bp-billboard-roof" aria-hidden="true" />
        <div className="bp-billboard-roof-depth" aria-hidden="true" />

        <aside className="bp-billboard-side">
          <p>Bigpicture logic<br />Qiantang AI<br />Open future</p>
          <span>PLATFORM SNAPSHOT</span>
        </aside>

        <section className="bp-billboard-face">
          <div className="bp-billboard-paper" aria-hidden="true" />

          <p className="bp-billboard-address">
            9-7, AI/F5F<br />
            Qiantang District<br />
            Hangzhou China
          </p>

          <p className="bp-billboard-start">
            08-2026, START<br />
            QIANTANG AI
          </p>

          <div className="bp-billboard-globe" aria-hidden="true" />

          <p className="bp-billboard-right-copy">
            Qiantang AI Ecosystem Valley connects models, enterprise scenes and
            collaboration partners into visible industrial outcomes.
          </p>

          <div className="bp-billboard-main-words" aria-hidden="true">
            {wallLines.map(line => (
              <span key={line}>{line}</span>
            ))}
          </div>

          <p className="bp-billboard-center-copy">
            WE ORGANIZE MODEL CAPABILITY · INDUSTRY SCENARIOS · TEAM DELIVERY
          </p>

          <p className="bp-billboard-kicker">QIANTANG AI ECOSYSTEM VALLEY</p>
          <p className="bp-billboard-cn">钱塘 AI 生态谷</p>
          <span className="bp-billboard-star" aria-hidden="true" />
        </section>

        <div className="bp-billboard-right-edge" aria-hidden="true" />
        <div className="bp-billboard-bottom-edge" aria-hidden="true" />
      </div>
    </div>
  );
}
