export type ModalKind = 'privacy' | 'terms' | null;

interface LegalViewProps {
  activeView: Exclude<ModalKind, null>;
  onBack: () => void;
}

export function LegalView({ activeView, onBack }: LegalViewProps) {
  return (
    <section
      className="container"
      style={{
        padding: '48px 0 96px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '32px',
        maxWidth: '760px',
      }}
    >
      <button
        type="button"
        onClick={onBack}
        className="btn-ghost-border"
        style={{ padding: '10px 18px' }}
      >
        ← Back to home
      </button>

      {activeView === 'privacy' && (
        <article style={{ display: 'flex', flexDirection: 'column', gap: '28px', width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p className="preset-micro" style={{ color: 'var(--sage)' }}>
              LAST UPDATED / 2026
            </p>
            <h1 className="preset-h2" style={{ fontSize: '28px' }}>
              Privacy Policy
            </h1>
            <p className="preset-lead" style={{ color: 'var(--sage)' }}>
              How N01.EXE handles your workspace data, queries, and approvals.
            </p>
          </div>

          <hr style={{ width: '100%', border: 'none', borderTop: '1px solid var(--border)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">1. What we process</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              N01.EXE processes workspace queries, connected source references, and draft
              approvals solely to operate and support your team’s workspace. We do not sell your
              workspace data or use it outside your team’s workflow.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">2. Connected tools &amp; permissions</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              When you connect third-party tools, access remains governed by your workspace
              permissions and each provider’s policies. You decide what knowledge is shared and who
              can review or approve drafts.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">3. Updates to this policy</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              We may update this Privacy Policy as the workspace evolves. Continued use of the
              service constitutes acceptance of the latest policy terms.
            </p>
          </div>
        </article>
      )}

      {activeView === 'terms' && (
        <article style={{ display: 'flex', flexDirection: 'column', gap: '28px', width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p className="preset-micro" style={{ color: 'var(--sage)' }}>
              LAST UPDATED / 2026
            </p>
            <h1 className="preset-h2" style={{ fontSize: '28px' }}>
              Terms &amp; Conditions
            </h1>
            <p className="preset-lead" style={{ color: 'var(--sage)' }}>
              Simple, clear rules for using the N01.EXE workspace.
            </p>
          </div>

          <hr style={{ width: '100%', border: 'none', borderTop: '1px solid var(--border)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">1. Your content &amp; ownership</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              By using N01.EXE, you agree to use the workspace lawfully and retain full ownership
              and responsibility for the content and knowledge you connect or publish.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">2. Human-in-the-loop review</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              AI-generated answers and drafts are provided to assist your team; human review and
              approval are required before relying on or distributing any output.
            </p>
          </div>
        </article>
      )}
    </section>
  );
}
