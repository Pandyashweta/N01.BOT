import { TryN01Link } from '../components/TryN01Link';
import { REPO_PRESETS } from '../utils/repos';
import type { RoutePath } from '../utils/router';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const CORE_CAPABILITIES = [
  { num: '01', title: 'Read the codebase', desc: 'Maps files, exports, and existing tests.' },
  { num: '02', title: 'Find feature gaps', desc: 'Picks new features, skips bug fixes.' },
  { num: '03', title: 'Write the spec', desc: 'Turns each idea into a clear prompt.' },
  { num: '04', title: 'Write the tests', desc: 'Adds feature checks and edge cases.' },
  { num: '05', title: 'Build the patch', desc: 'Generates a working reference diff.' },
  { num: '06', title: 'Run in Docker', desc: 'Checks baseline fail and patch pass.' },
];

const ARCH_LAYERS = [
  'Repository Layer',
  'Intelligence Layer',
  'Discovery Layer',
  'Generation Layer',
  'Execution Layer',
  'Output Layer',
];

const DOC_CATEGORIES = [
  'Getting Started',
  'System Architecture',
  'Technical Documentation',
  'API Reference',
  'Installation Guide',
  'Security Guide',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const go = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* 1. Hero */}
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

            <p className="preset-lead" style={{ maxWidth: '620px', color: 'var(--mint)' }}>
              Point N01 at a real repo and it builds feature tasks, tests, and working patches.
            </p>

            <div className="hero-actions" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <a href="/pipeline" className="btn-primary" onClick={(e) => go(e, '/pipeline')}>
                Explore Pipeline
              </a>
              <TryN01Link className="btn-secondary" label="Try N01 ↗" />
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
                N01.EXE / ENGINE PREVIEW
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
                core: <span style={{ color: 'var(--mint)' }}>Python · Ollama · Qwen Coder</span>
              </div>
              <div style={{ color: 'var(--sage)' }}>
                env: <span style={{ color: 'var(--mint)' }}>Git · Docker · Harbor</span>
              </div>
              <div
                style={{
                  borderTop: '1px dashed var(--border)',
                  paddingTop: '10px',
                  color: 'var(--amber)',
                }}
              >
                Repo → Core Engine → Harbor Check
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Compact N01 System Overview */}
      <section
        className="container"
        style={{ padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <p className="preset-micro" style={{ color: 'var(--amber)' }}>
          01 / AT A GLANCE
        </p>
        <div
          className="grid-3-responsive"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
            gap: '16px',
          }}
        >
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', padding: '18px' }}>
            <p className="preset-h2">01</p>
            <p className="preset-ui" style={{ color: 'var(--mint)', marginTop: '6px' }}>
              Repo
            </p>
            <p className="preset-micro" style={{ color: 'var(--sage)', marginTop: '4px' }}>
              Starts from a pinned commit
            </p>
          </div>
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', padding: '18px' }}>
            <p className="preset-h2">05</p>
            <p className="preset-ui" style={{ color: 'var(--mint)', marginTop: '6px' }}>
              Tasks
            </p>
            <p className="preset-micro" style={{ color: 'var(--sage)', marginTop: '4px' }}>
              Five distinct features per repo
            </p>
          </div>
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', padding: '18px' }}>
            <p className="preset-h2">06</p>
            <p className="preset-ui" style={{ color: 'var(--mint)', marginTop: '6px' }}>
              Steps
            </p>
            <p className="preset-micro" style={{ color: 'var(--sage)', marginTop: '4px' }}>
              From clone to Docker check
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core Capabilities */}
      <section
        className="container"
        style={{ padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <p className="preset-micro" style={{ color: 'var(--amber)' }}>
          02 / WHAT IT DOES
        </p>
        <div
          className="grid-3-responsive"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
            gap: '14px',
          }}
        >
          {CORE_CAPABILITIES.map((cap) => (
            <div
              key={cap.num}
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                {cap.num}.
              </span>
              <span className="preset-ui" style={{ color: 'var(--mint)' }}>
                {cap.title}
              </span>
              <span className="preset-body" style={{ color: 'var(--sage)' }}>
                {cap.desc}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Pipeline Preview */}
      <section
        className="container"
        style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <div
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            padding: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              03 / PIPELINE
            </span>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              Clone → Read code → Pick features → Write specs → Add tests &amp; patch → Verify
            </p>
          </div>
          <a href="/pipeline" className="btn-secondary" onClick={(e) => go(e, '/pipeline')}>
            Explore Pipeline →
          </a>
        </div>
      </section>

      {/* 5. Architecture Preview */}
      <section
        className="container"
        style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <div
          style={{
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--border)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              04 / ARCHITECTURE
            </span>
            <a
              href="/architecture"
              className="nav-text-link"
              onClick={(e) => go(e, '/architecture')}
            >
              Inspect workflow tree →
            </a>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {ARCH_LAYERS.map((layer) => (
              <span
                key={layer}
                className="preset-micro"
                style={{
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--mint)',
                  padding: '6px 10px',
                }}
              >
                {layer}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Supported Repositories Preview */}
      <section
        className="container"
        style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <p className="preset-micro" style={{ color: 'var(--amber)' }}>
            05 / SUPPORTED REPOSITORIES
          </p>
          <a
            href="/repositories"
            className="nav-text-link"
            onClick={(e) => go(e, '/repositories')}
          >
            View all repositories →
          </a>
        </div>

        <div
          className="grid-3-responsive"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
            gap: '16px',
          }}
        >
          {REPO_PRESETS.map((repo) => (
            <div
              key={repo.id}
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px dashed var(--border)',
                padding: '16px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <span className="preset-ui" style={{ color: 'var(--mint)' }}>
                {repo.name}
              </span>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="preset-micro"
                style={{ color: 'var(--sage)', textDecoration: 'underline' }}
              >
                {repo.id} ↗
              </a>
              <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                {repo.language} · {repo.testFramework}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Documentation Preview */}
      <section
        className="container"
        style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <div
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              06 / DOCUMENTATION
            </span>
            <a
              href="/documentation"
              className="nav-text-link"
              onClick={(e) => go(e, '/documentation')}
            >
              Open PDF library →
            </a>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {DOC_CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="preset-micro"
                style={{
                  border: '1px dashed var(--border)',
                  color: 'var(--sage)',
                  padding: '5px 10px',
                }}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Try N01 CTA */}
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
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              07 / LAUNCH
            </span>
            <h2 className="preset-h2">TRY N01 ON A REAL REPO.</h2>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              Open the N01 app to generate and verify tasks from your codebase.
            </p>
          </div>
          <TryN01Link className="btn-primary" label="TRY N01 ↗" />
        </div>
      </section>
    </div>
  );
}
