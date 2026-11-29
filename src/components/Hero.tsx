import { scrollToDemoClean } from '../utils/scroll';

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
          AI WORKSPACE FOR LEAN TEAMS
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
            HUMAN IN THE LOOP
          </span>
        </div>
      </div>

      <h1 className="preset-h1">LESS BUSYWORK. MORE HUMAN.</h1>

      <p className="preset-lead" style={{ maxWidth: '760px', color: 'var(--mint)' }}>
        Turn scattered knowledge into clear answers, useful drafts, and workflows your team
        controls.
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
        <a href="/" className="btn-primary" onClick={(e) => scrollToDemoClean(e)}>
          Check AI
        </a>
        <a href="/" className="btn-secondary" onClick={(e) => scrollToDemoClean(e)}>
          Demo
        </a>
      </div>

      <p className="preset-micro" style={{ color: 'var(--sage)' }}>
        Explore the workspace. Your team stays in control.
      </p>

      {/* Team Workspace Mockup Window */}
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
            N01.EXE / TEAM WORKSPACE
          </p>
        </div>

        {/* 3-Column Workspace Body */}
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
          {/* Col 1: Workspace sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 className="preset-h2" style={{ color: 'var(--mint)' }}>
              [ o_o ]
            </h2>
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              AGENT / READY
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                01 &nbsp;Knowledge base
              </p>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                02 &nbsp;Team drafts
              </p>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                03 &nbsp;Workflows
              </p>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                04 &nbsp;Approval queue
              </p>
            </div>
          </div>

          {/* Col 2: Grounded chat */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              YOU / ASK THE WORKSPACE
            </p>
            <p className="preset-lead" style={{ color: 'var(--mint)' }}>
              What’s blocking our Friday launch?
            </p>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              Two items need attention: QA sign-off and the launch email. I drafted a checklist
              from your release brief.
            </p>
            <p className="preset-micro" style={{ color: 'var(--amber)' }}>
              SOURCES: release-brief.md [1] / launch-checklist [2]
            </p>
          </div>

          {/* Col 3: Human approval queue */}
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
              REVIEW REQUIRED
            </p>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              Launch email / draft v1
            </p>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              Nothing gets sent until you say so. See the demo below to approve a sample draft.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
