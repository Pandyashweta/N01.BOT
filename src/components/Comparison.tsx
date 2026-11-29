export function Comparison() {
  return (
    <section
      className="container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
        padding: '64px 0',
      }}
    >
      <h2 className="preset-h2">SAME TEAM. BETTER OPERATING SYSTEM.</h2>

      <div
        className="grid-2-responsive"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(50px, 1fr))',
          gap: '24px',
        }}
      >
        {/* Before Card */}
        <div
          style={{
            backgroundColor: 'var(--bg)',
            border: '1px dashed var(--border)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              BEFORE / MANUAL MODE
            </p>
            <p className="preset-lead" style={{ color: 'var(--mint)' }}>
              Too many tabs. The same questions. Another afternoon lost to admin.
            </p>
          </div>
          <p className="preset-micro" style={{ color: 'var(--mint)' }}>
            Search → interrupt → copy → repeat
          </p>
        </div>

        {/* After Card */}
        <div
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--mint)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              AFTER / AGENT MODE
            </p>
            <p className="preset-lead" style={{ color: 'var(--mint)' }}>
              One searchable workspace. A useful first draft. Review, approve, move on.
            </p>
          </div>
          <p className="preset-micro" style={{ color: 'var(--mint)' }}>
            Ask → draft → review → approve
          </p>
        </div>
      </div>
    </section>
  );
}
