import { TryN01Link } from '../components/TryN01Link';
import type { RoutePath } from '../utils/router';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const STEPS = [
  {
    num: '01',
    title: 'Connect your code',
    desc: 'Give N01 a GitHub repository to work with.',
  },
  {
    num: '02',
    title: 'Understand the project',
    desc: 'N01 reads the code and learns how its different parts work together.',
  },
  {
    num: '03',
    title: 'Find new ideas',
    desc: 'It looks for useful features, improvements, and things worth building.',
  },
  {
    num: '04',
    title: 'Create coding tasks',
    desc: 'It turns those ideas into clear challenges that developers can solve.',
  },
  {
    num: '05',
    title: 'Prepare tests and solutions',
    desc: 'Every challenge gets tests and a reference solution to check the expected result.',
  },
  {
    num: '06',
    title: 'Check everything',
    desc: 'N01 runs checks to make sure the challenges work as expected.',
  },
];

const CAPABILITIES = [
  { title: 'Repository Analysis', desc: 'Understand existing code.' },
  { title: 'Idea Discovery', desc: 'Find useful things to build.' },
  { title: 'Task Generation', desc: 'Create clear coding challenges.' },
  { title: 'Test Generation', desc: 'Prepare checks for each task.' },
  { title: 'Reference Solutions', desc: 'Provide working examples.' },
  { title: 'Task Evaluation', desc: 'Check whether everything works.' },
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
                  Autonomous Engineering Intelligence
                </span>
              </span>
            </div>

            <h1 className="preset-h1">
              Code in.
              <br />
              Challenges out.
            </h1>

            <p className="preset-lead" style={{ maxWidth: '620px', color: 'var(--mint)' }}>
              Turn any supported GitHub project into ready-to-solve coding challenges.
            </p>

            <p className="preset-body" style={{ maxWidth: '620px', color: 'var(--sage)' }}>
              N01 reads your code, understands how your project works, finds things that can be
              improved or added, and turns them into clear coding tasks - complete with tests and
              working solutions.
            </p>

            <div className="hero-actions" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <TryN01Link className="btn-primary" label="Try N01 ↗" />
              <a href="/pipeline" className="btn-secondary" onClick={(e) => go(e, '/pipeline')}>
                Explore the Pipeline →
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
                input: <span style={{ color: 'var(--mint)' }}>GitHub repository</span>
              </div>
              <div style={{ color: 'var(--sage)' }}>
                output: <span style={{ color: 'var(--mint)' }}>Task spec + tests + solution</span>
              </div>
              <div
                style={{
                  borderTop: '1px dashed var(--border)',
                  paddingTop: '10px',
                  color: 'var(--amber)',
                }}
              >
                Code in. Challenges out.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What does N01 do? */}
      <section
        className="container"
        style={{ padding: '32px 0', display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 className="preset-h2">What does N01 do?</h2>
          <p className="preset-lead" style={{ color: 'var(--sage)' }}>
            You give it a code repository. N01 does the rest.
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
                gap: '8px',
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

      {/* From a repository to a challenge */}
      <section
        className="container"
        style={{ padding: '32px 0', display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 className="preset-h2">From a repository to a challenge.</h2>
          <p className="preset-lead" style={{ color: 'var(--mint)' }}>
            One project. One idea. A complete coding task.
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
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              For example, give N01 the Zod repository.
            </p>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              N01 studies the project and discovers an opportunity:
            </p>
            <div
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px dashed var(--mint)',
                padding: '16px',
              }}
            >
              <p className="preset-ui" style={{ color: 'var(--amber)' }}>
                Challenge: Add schema metadata inspection
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              Then it prepares:
            </p>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              • A clear description of what needs to be built.
            </p>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              • Tests to check whether it works.
            </p>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              • A reference solution showing the expected result.
            </p>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              • An evaluation to check the completed task.
            </p>
            <p className="preset-ui" style={{ color: 'var(--mint)', marginTop: '6px' }}>
              The result? A coding challenge ready to be solved.
            </p>
          </div>
        </div>
      </section>

      {/* Built to turn code into work */}
      <section
        className="container"
        style={{ padding: '32px 0', display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h2 className="preset-h2">Built to turn code into work.</h2>
          <p className="preset-lead" style={{ color: 'var(--sage)' }}>
            N01 brings the whole process together:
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
          {CAPABILITIES.map((item) => (
            <div
              key={item.title}
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px dashed var(--border)',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <span className="preset-ui" style={{ color: 'var(--mint)' }}>
                {item.title}
              </span>
              <span className="preset-body" style={{ color: 'var(--sage)' }}>
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container" style={{ padding: '24px 0 40px' }}>
        <div
          style={{
            border: '1px dashed var(--mint)',
            backgroundColor: 'var(--surface)',
            padding: '36px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '16px',
          }}
        >
          <h2 className="preset-h2">Your code is the starting point.</h2>
          <p className="preset-lead" style={{ color: 'var(--mint)' }}>
            Let N01 turn it into something developers can build.
          </p>
          <p className="preset-ui" style={{ color: 'var(--amber)' }}>
            Code in. Challenges out.
          </p>
          <TryN01Link className="btn-primary" label="Try N01 ↗" />
        </div>
      </section>
    </div>
  );
}
