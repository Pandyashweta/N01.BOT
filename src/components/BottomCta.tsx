import { scrollToDemoClean } from '../utils/scroll';

export function BottomCta() {
  return (
    <section
      className="container"
      style={{
        padding: '0 0 40px',
      }}
    >
      <div
        style={{
          width: '100%',
          border: '1px dashed var(--mint)',
          padding: '64px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '24px',
        }}
      >
        <h2 className="preset-h2">YOUR NEXT CHAPTER RUNS SMARTER.</h2>
        <p className="preset-lead" style={{ color: 'var(--mint)' }}>
          Less searching. Better first drafts. More time for the work only you can do.
        </p>
        <a href="/" className="btn-primary" onClick={(e) => scrollToDemoClean(e)}>
          Try the workspace
        </a>
      </div>
    </section>
  );
}
