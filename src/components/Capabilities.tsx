const CAPABILITIES = [
  {
    num: '01',
    title: 'Repository Analysis',
    body: 'Understands source code and architecture.',
  },
  {
    num: '02',
    title: 'Feature Discovery',
    body: 'Finds opportunities for new features.',
  },
  {
    num: '03',
    title: 'Task Generation',
    body: 'Creates realistic coding challenges.',
  },
  {
    num: '04',
    title: 'Test Generation',
    body: 'Generates feature and regression tests.',
  },
  {
    num: '05',
    title: 'Solution Generation',
    body: 'Builds reference implementations.',
  },
  {
    num: '06',
    title: 'Automated Validation',
    body: 'Validates tasks using Harbor.',
  },
];

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="container anchor-section"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        padding: '64px 0',
      }}
    >
      <h2 className="preset-h2">WHAT N01 DOES</h2>

      <div
        className="grid-3-responsive"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
          gap: '20px',
        }}
      >
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.num}
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <p className="preset-micro" style={{ color: 'var(--amber)' }}>
              {cap.num}.
            </p>
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              {cap.title}
            </p>
            <p className="preset-body" style={{ color: 'var(--sage)' }}>
              {cap.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
