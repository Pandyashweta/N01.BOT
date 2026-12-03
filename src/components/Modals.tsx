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
              How N01 handles repository inputs, local AI inference, and validation artifacts.
            </p>
          </div>

          <hr style={{ width: '100%', border: 'none', borderTop: '1px solid var(--border)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">1. Local-first execution</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              N01 prioritizes local AI inference via Ollama and Qwen2.5-Coder alongside isolated
              Docker execution via Harbor. Source repositories, generated tasks, and validation logs
              stay within your configured environment.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">2. Repository &amp; artifact data</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              Only approved repositories and specified starting commits are inspected to generate
              engineering requirements, Vitest suites, reference patches, and evaluation evidence.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">3. Updates to this policy</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              We may update this Privacy Policy as N01 evolves. Continued use of the system
              constitutes acceptance of the latest policy terms.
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
              Guidelines for using the N01 Autonomous Engineering Intelligence pipeline.
            </p>
          </div>

          <hr style={{ width: '100%', border: 'none', borderTop: '1px solid var(--border)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">1. Approved repositories</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              You are responsible for ensuring you have the right to analyze, patch, and benchmark
              any software repository supplied to N01.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="preset-h3">2. Validation &amp; benchmarking</h2>
            <p className="preset-body" style={{ color: 'var(--mint)', lineHeight: 1.45 }}>
              All generated tasks are verified through Harbor baseline (NOP) and reference (Oracle)
              runs inside Docker containers. Execution logs and reward scores reflect automated
              test outcomes.
            </p>
          </div>
        </article>
      )}
    </section>
  );
}
