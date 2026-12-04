import { TryN01Link } from '../components/TryN01Link';
import type { RoutePath } from '../utils/router';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const STEPS = [
  {
    num: '01',
    title: 'Read the repo',
    desc: 'N01 clones a project and maps out its files, APIs, and existing tests.',
  },
  {
    num: '02',
    title: 'Pick a real feature',
    desc: 'It finds a useful feature to add (not a bug fix) and writes a clear task prompt.',
  },
  {
    num: '03',
    title: 'Test and verify',
    desc: 'It writes tests, builds a working patch, and checks both in Docker so you know the task is solvable.',
  },
];

const PACKAGE_ITEMS = [
  { label: '1. Task prompt', detail: 'What to build and which edge cases to handle.' },
  { label: '2. Feature tests', detail: 'Tests that fail on the untouched repo.' },
  { label: '3. Reference patch', detail: 'A working diff that passes every test.' },
  { label: '4. Harbor check', detail: 'Docker logs proving the task works.' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const go = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Hero */}
      <section className="container" style={{ padding: '64px 0 40px' }}>
        <div className="hero-split">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                N01.EXE
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  padding: '5px 10px',
                }}
              >
                <span className="status-dot" aria-hidden="true" />
                <span className="preset-micro" style={{ color: 'var(--mint)' }}>
                  CODING TASK FACTORY
                </span>
              </span>
            </div>

            <h1 className="preset-h1">
              Code in.
              <br />
              Challenges out.
            </h1>

            <p className="preset-lead" style={{ maxWidth: '600px', color: 'var(--mint)' }}>
              N01 reads a GitHub repo, finds a new feature to build, and turns it into a coding
              task with tests and a working solution.
            </p>

            <div className="hero-actions" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <TryN01Link className="btn-primary" label="Try N01 ↗" />
              <a href="/pipeline" className="btn-secondary" onClick={(e) => go(e, '/pipeline')}>
                See How It Works →
              </a>
            </div>
          </div>

          {/* Visual Engine Preview */}
          <div
            style={{
              width: '100%',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--on-accent)',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span className="preset-micro" style={{ color: 'var(--on-accent)' }}>
                N01.EXE / EXAMPLE
              </span>
              <span className="preset-micro" style={{ color: 'var(--on-accent)' }}>
                [ o_o ]
              </span>
            </div>

            <div
              style={{
                padding: '18px',
                display: 'grid',
                gap: '10px',
                fontFamily: '"Space Mono", ui-monospace, monospace',
                fontSize: '12px',
                lineHeight: 1.6,
                color: 'var(--mint)',
              }}
            >
              <div style={{ color: 'var(--sage)' }}>
                repo: <span style={{ color: 'var(--mint)' }}>colinhacks/zod</span>
              </div>
              <div style={{ color: 'var(--sage)' }}>
                task: <span style={{ color: 'var(--mint)' }}>Add schema metadata inspection</span>
              </div>
              <div
                style={{
                  borderTop: '1px dashed var(--border)',
                  paddingTop: '10px',
                  color: 'var(--amber)',
                }}
              >
                out: prompt + Vitest tests + working patch
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works (3 clear steps) */}
      <section
        className="container"
        style={{ padding: '28px 0', display: 'flex', flexDirection: 'column', gap: '18px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h2 className="preset-h2">How it works</h2>
          <p className="preset-body" style={{ color: 'var(--sage)' }}>
            Give N01 a repository. It handles the rest in three steps.
          </p>
        </div>

        <div
          className="grid-3-responsive"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
            gap: '16px',
          }}
        >
          {STEPS.map((step) => (
            <div
              key={step.num}
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                {step.num} — {step.title}
              </span>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Concrete Example */}
      <section
        className="container"
        style={{ padding: '28px 0', display: 'flex', flexDirection: 'column', gap: '18px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h2 className="preset-h2">What you actually get</h2>
          <p className="preset-body" style={{ color: 'var(--sage)' }}>
            Every challenge is backed by real code, not a toy puzzle.
          </p>
        </div>

        <div
          className="grid-2-responsive"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(50px, 1fr))',
            gap: '20px',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            padding: '24px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              INPUT REPO
            </span>
            <p className="preset-lead" style={{ color: 'var(--mint)' }}>
              colinhacks/zod
            </p>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              N01 reads the TypeScript source, sees what already exists, and picks a new feature to
              build:
            </p>
            <div
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px dashed var(--mint)',
                padding: '14px 16px',
              }}
            >
              <p className="preset-ui" style={{ color: 'var(--amber)' }}>
                Task: Add schema metadata inspection
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              OUTPUT PACKAGE
            </span>
            {PACKAGE_ITEMS.map((item) => (
              <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span className="preset-ui" style={{ color: 'var(--mint)' }}>
                  {item.label}
                </span>
                <span className="preset-body" style={{ color: 'var(--sage)' }}>
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container" style={{ padding: '24px 0 40px' }}>
        <div
          style={{
            border: '1px dashed var(--mint)',
            backgroundColor: 'var(--surface)',
            padding: '32px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h2 className="preset-h2">Try it on a repo.</h2>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              Open the N01 app to generate and verify coding tasks from real codebases.
            </p>
          </div>
          <TryN01Link className="btn-primary" label="Try N01 ↗" />
        </div>
      </section>
    </div>
  );
}
