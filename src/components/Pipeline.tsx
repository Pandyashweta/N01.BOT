const PIPELINE_STEPS = [
  { num: '01', label: 'Repository' },
  { num: '02', label: 'Analysis' },
  { num: '03', label: 'Feature Discovery' },
  { num: '04', label: 'Task Generation' },
  { num: '05', label: 'Testing' },
  { num: '06', label: 'Validation' },
];

export function Pipeline() {
  return (
    <section
      id="how-it-works"
      className="container anchor-section"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        padding: '48px 0',
      }}
    >
      <h2 className="preset-h2">HOW IT WORKS</h2>

      <div
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <p className="preset-lead" style={{ color: 'var(--mint)' }}>
          Repository → Analysis → Feature Discovery → Task Generation → Testing → Validation
        </p>

        <div
          className="grid-3-responsive"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
            gap: '12px',
          }}
        >
          {PIPELINE_STEPS.map((step) => (
            <div
              key={step.num}
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px dashed var(--border)',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                {step.num}
              </span>
              <span className="preset-ui" style={{ color: 'var(--mint)' }}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
