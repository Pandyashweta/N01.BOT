import { scrollToDemoClean } from '../utils/scroll';

export function BottomCta() {
  return (
    <section
      className="container"
      style={{
        padding: '24px 0 40px',
      }}
    >
      <div
        style={{
          width: '100%',
          border: '1px dashed var(--mint)',
          backgroundColor: 'var(--surface)',
          padding: '48px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '20px',
        }}
      >
        <p className="preset-ui" style={{ color: 'var(--amber)' }}>
          OUR GOAL
        </p>
        <h2 className="preset-h2">
          ONE REPOSITORY. FIVE UNIQUE ENGINEERING CHALLENGES. ONE AUTOMATED PIPELINE.
        </h2>
        <p className="preset-lead" style={{ color: 'var(--mint)' }}>
          N01 — Intelligent engineering, automated.
        </p>
        <a href="/" className="btn-primary" onClick={(e) => scrollToDemoClean(e)}>
          Run Pipeline Demo
        </a>
      </div>
    </section>
  );
}
