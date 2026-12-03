import { REPO_PRESETS } from '../utils/repos';

export function RepositoriesPage() {
  return (
    <section
      className="container"
      style={{
        padding: '48px 0 64px',
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <p className="preset-micro" style={{ color: 'var(--amber)' }}>
          ROUTE / /repositories
        </p>
        <h1 className="preset-h1">Supported Repositories</h1>
        <p className="preset-lead" style={{ color: 'var(--sage)', maxWidth: '760px' }}>
          Approved open-source targets configured for N01. Adapter verification status is reported
          honestly without fabricated execution results.
        </p>
      </div>

      <div
        className="grid-3-responsive"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(50px, 1fr))',
          gap: '20px',
        }}
      >
        {REPO_PRESETS.map((repo) => {
          const isVerified = repo.adapterStatus === 'Implemented & Verified';
          return (
            <article
              key={repo.id}
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '20px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <h2 className="preset-h2">{repo.name}</h2>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="preset-micro"
                    style={{ color: 'var(--amber)', textDecoration: 'underline' }}
                  >
                    GitHub ↗
                  </a>
                </div>

                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: '"Space Mono", ui-monospace, monospace',
                    fontSize: '12px',
                    color: 'var(--sage)',
                    textDecoration: 'underline',
                    wordBreak: 'break-all',
                  }}
                >
                  {repo.url}
                </a>

                <div
                  style={{
                    borderTop: '1px dashed var(--border)',
                    borderBottom: '1px dashed var(--border)',
                    padding: '12px 0',
                    display: 'grid',
                    gap: '8px',
                    fontFamily: '"Space Mono", ui-monospace, monospace',
                    fontSize: '12px',
                  }}
                >
                  <div>
                    <span style={{ color: 'var(--sage)' }}>Language: </span>
                    <span style={{ color: 'var(--mint)' }}>{repo.language}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--sage)' }}>Build system: </span>
                    <span style={{ color: 'var(--mint)' }}>{repo.buildSystem}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--sage)' }}>Test framework: </span>
                    <span style={{ color: 'var(--mint)' }}>{repo.testFramework}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                    VERIFIED CAPABILITIES
                  </span>
                  {repo.verifiedCapabilities.map((cap) => (
                    <p key={cap} className="preset-body" style={{ color: 'var(--sage)' }}>
                      • {cap}
                    </p>
                  ))}
                </div>
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  paddingTop: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <span className="preset-micro" style={{ color: 'var(--sage)' }}>
                  ADAPTER STATUS
                </span>
                <span
                  className="preset-micro"
                  style={{ color: isVerified ? 'var(--mint)' : 'var(--amber)' }}
                >
                  {repo.adapterStatus}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
