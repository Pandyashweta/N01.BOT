const STACK_ITEMS = ['Python', 'Ollama', 'Qwen Coder', 'Git', 'Docker', 'Harbor'];

export function Architecture() {
  return (
    <section
      id="architecture"
      className="container anchor-section"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        padding: '48px 0',
      }}
    >
      <h2 className="preset-h2">BUILT WITH</h2>

      <p className="preset-lead" style={{ color: 'var(--sage)' }}>
        Python · Ollama · Qwen Coder · Git · Docker · Harbor
      </p>

      <div
        className="grid-3-responsive"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
          gap: '16px',
        }}
      >
        {STACK_ITEMS.map((item, idx) => (
          <div
            key={item}
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              padding: '18px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p className="preset-ui" style={{ color: 'var(--mint)' }}>
              {item}
            </p>
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              0{idx + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
