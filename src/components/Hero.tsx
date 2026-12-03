import { scrollToDemoClean, scrollToSectionClean } from '../utils/scroll';

export function Hero() {
  return (
    <section
      className="container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '24px',
        padding: '80px 0 40px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <p className="preset-ui" style={{ color: 'var(--mint)' }}>
          N01 / AUTONOMOUS ENGINEERING INTELLIGENCE
        </p>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            padding: '8px 16px',
          }}
        >
          <span className="status-dot" aria-hidden="true" />
          <span className="preset-ui" style={{ color: 'var(--mint)' }}>
            AUTOMATED PIPELINE
          </span>
        </div>
      </div>

      <h1 className="preset-h1">TURN REPOSITORIES INTO ENGINEERING CHALLENGES.</h1>

      <p className="preset-lead" style={{ maxWidth: '800px', color: 'var(--mint)' }}>
        N01 analyzes software repositories, discovers feature opportunities, and automatically
        generates coding tasks with tests and reference solutions.
      </p>

      <div
        className="hero-actions"
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <a
          href="/"
          className="btn-primary"
          onClick={(e) => scrollToSectionClean('capabilities', e)}
        >
          What N01 Does
        </a>
        <a href="/" className="btn-secondary" onClick={(e) => scrollToDemoClean(e)}>
          Run Demo
        </a>
      </div>

      <p className="preset-micro" style={{ color: 'var(--sage)' }}>
        One repository. Five unique engineering challenges. One automated pipeline.
      </p>

      {/* Task Factory Mockup Window */}
      <div
        style={{
          width: '100%',
          backgroundColor: 'var(--surface)',
          border: '1px dashed var(--mint)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {/* Title Bar */}
        <div
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--on-accent)',
            padding: '12px 16px',
          }}
        >
          <p className="preset-ui" style={{ color: 'var(--on-accent)' }}>
            N01.EXE / AUTONOMOUS ENGINEERING INTELLIGENCE
          </p>
        </div>

        {/* 3-Column Factory Body */}
        <div
          className="grid-3-responsive"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
            gap: '24px',
            padding: '24px',
            alignItems: 'start',
          }}
        >
          {/* Col 1: Factory Pipeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 className="preset-h2" style={{ color: 'var(--mint)' }}>
              [ o_o ]
            </h2>
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              FACTORY / READY
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                01 &nbsp;Repository analysis
              </p>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                02 &nbsp;Feature discovery
              </p>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                03 &nbsp;Task &amp; test gen
              </p>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                04 &nbsp;Harbor validation
              </p>
            </div>
          </div>

          {/* Col 2: Target Repository */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              TARGET / REPOSITORY
            </p>
            <p className="preset-lead" style={{ color: 'var(--mint)' }}>
              Five unique engineering challenges
            </p>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              Understands source code and architecture, discovers new feature opportunities, and
              builds realistic tasks with tests and reference implementations.
            </p>
            <p className="preset-micro" style={{ color: 'var(--amber)' }}>
              STACK: Python · Ollama · Qwen Coder · Git
            </p>
          </div>

          {/* Col 3: Harbor Validation */}
          <div
            style={{
              border: '1px solid var(--border)',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <p className="preset-ui" style={{ color: 'var(--amber)' }}>
              HARBOR / VALIDATION
            </p>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              Docker + Harbor Verified
            </p>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              Validates generated feature tests, regression checks, and reference solutions in
              isolated environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
