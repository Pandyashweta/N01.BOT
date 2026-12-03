import { TryN01Link } from '../components/TryN01Link';
import { REPO_PRESETS } from '../utils/repos';
import type { RoutePath } from '../utils/router';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const CORE_CAPABILITIES = [
  { num: '01', title: 'Repository Analysis', desc: 'Inspects source code, APIs, and tests.' },
  { num: '02', title: 'Feature Discovery', desc: 'Finds non-trivial new feature opportunities.' },
  { num: '03', title: 'Task Generation', desc: 'Authors structured engineering challenges.' },
  { num: '04', title: 'Test Generation', desc: 'Creates feature and regression test suites.' },
  { num: '05', title: 'Solution Generation', desc: 'Produces reproducible reference patches.' },
  { num: '06', title: 'Harbor Validation', desc: 'Verifies NOP and Oracle runs in Docker.' },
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
                  AUTONOMOUS ENGINEERING INTELLIGENCE
                </span>
              </span>
            </div>

            <h1 className="preset-h1">
              Code in.
              <br />
              Challenges out.
            </h1>

            <p className="preset-lead" style={{ maxWidth: '620px', color: 'var(--mint)' }}>
              An AI-powered platform that transforms software repositories into structured
              engineering tasks, complete with tests and reference solutions.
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
                Repository → Core Engine → Harbor Validation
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
          01 / SYSTEM OVERVIEW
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
              Repository Input
            </p>
            <p className="preset-micro" style={{ color: 'var(--sage)', marginTop: '4px' }}>
              Pinned starting commit
            </p>
          </div>
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', padding: '18px' }}>
            <p className="preset-h2">05</p>
            <p className="preset-ui" style={{ color: 'var(--mint)', marginTop: '6px' }}>
              Challenges Per Repo
            </p>
            <p className="preset-micro" style={{ color: 'var(--sage)', marginTop: '4px' }}>
              Distinct feature tasks
            </p>
          </div>
          <div style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', padding: '18px' }}>
            <p className="preset-h2">06</p>
            <p className="preset-ui" style={{ color: 'var(--mint)', marginTop: '6px' }}>
              Pipeline Stages
            </p>
            <p className="preset-micro" style={{ color: 'var(--sage)', marginTop: '4px' }}>
              Intake to Harbor validation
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
          02 / CORE CAPABILITIES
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
              03 / PIPELINE PREVIEW
            </span>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              Intake → Analysis → Discovery → Task Gen → Tests &amp; Solution → Harbor Validation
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
              04 / ARCHITECTURE PREVIEW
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
              06 / DOCUMENTATION PREVIEW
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
              07 / LAUNCH APPLICATION
            </span>
            <h2 className="preset-h2">READY TO RUN N01?</h2>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              Open the external N01 AI application to generate and validate engineering tasks.
            </p>
          </div>
          <TryN01Link className="btn-primary" label="TRY N01 ↗" />
        </div>
      </section>
    </div>
  );
}
