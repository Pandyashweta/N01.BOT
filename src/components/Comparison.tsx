export function Comparison() {
  return (
    <section
      id="validation"
      className="container anchor-section"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
        padding: '64px 0',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 className="preset-h2">VALIDATION &amp; RELIABILITY</h2>
        <p className="preset-body" style={{ color: 'var(--sage)', maxWidth: '820px' }}>
          Generated tasks must demonstrate correctness through actual execution. Every result is
          supported by execution evidence rather than assumed success.
        </p>
      </div>

      <div
        className="grid-2-responsive"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(50px, 1fr))',
          gap: '24px',
        }}
      >
        {/* Baseline Validation - NOP */}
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
            <p className="preset-ui" style={{ color: 'var(--amber)' }}>
              BASELINE VALIDATION — NOP
            </p>
            <p className="preset-lead" style={{ color: 'var(--mint)' }}>
              Confirms that newly generated feature tests fail against the untouched repository while
              existing regression tests continue passing.
            </p>
          </div>
          <p className="preset-micro" style={{ color: 'var(--sage)' }}>
            Untouched repo → feature tests FAIL · regression tests PASS
          </p>
        </div>

        {/* Reference Validation - Oracle */}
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
              REFERENCE VALIDATION — ORACLE
            </p>
            <p className="preset-lead" style={{ color: 'var(--mint)' }}>
              Confirms that the reference implementation satisfies all new feature tests without
              breaking existing functionality.
            </p>
          </div>
          <p className="preset-micro" style={{ color: 'var(--amber)' }}>
            Reference patch → all feature &amp; regression tests PASS
          </p>
        </div>
      </div>
    </section>
  );
}
