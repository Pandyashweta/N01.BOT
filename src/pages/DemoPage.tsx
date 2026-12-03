export function DemoPage() {
  return (
    <section
      className="container"
      style={{
        padding: '48px 0 64px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <p className="preset-micro" style={{ color: 'var(--amber)' }}>
          ROUTE / /demo
        </p>
        <h1 className="preset-h1">Video Demonstration</h1>
        <p className="preset-lead" style={{ color: 'var(--sage)', maxWidth: '760px' }}>
          N01 — Autonomous Coding Task Factory Walkthrough. End-to-end presentation of repository
          analysis, task generation, and Harbor validation.
        </p>
      </div>

      {/* Responsive 16:9 Video Player Placeholder */}
      <div
        style={{
          width: '100%',
          backgroundColor: 'var(--bg)',
          border: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Title Bar */}
        <div
          style={{
            backgroundColor: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <span className="preset-micro" style={{ color: 'var(--mint)' }}>
            DEMO_PLAYER.EXE / 16:9 PRESENTATION
          </span>
          <span className="preset-micro" style={{ color: 'var(--amber)' }}>
            NO VIDEO ATTACHED
          </span>
        </div>

        {/* 16:9 Frame */}
        <div
          style={{
            width: '100%',
            aspectRatio: '16 / 9',
            backgroundColor: 'var(--surface)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            padding: '24px',
            textAlign: 'center',
          }}
        >
          <h2 className="preset-h2" style={{ color: 'var(--mint)' }}>
            [ VIDEO PLACEHOLDER ]
          </h2>
          <p className="preset-body" style={{ color: 'var(--sage)', maxWidth: '560px' }}>
            No video file is currently loaded. Add a demonstration recording to{' '}
            <code>public/demo/</code> and attach its source path to enable playback.
          </p>
        </div>

        {/* Standby Playback Controls */}
        <div
          style={{
            borderTop: '1px solid var(--border)',
            backgroundColor: 'var(--bg)',
            padding: '12px 16px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontFamily: '"Space Mono", ui-monospace, monospace',
            fontSize: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              disabled
              aria-label="Play video (no source loaded)"
              style={{
                padding: '6px 12px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--sage)',
                opacity: 0.6,
                cursor: 'not-allowed',
                fontSize: '12px',
              }}
            >
              ▶ Play
            </button>
            <span style={{ color: 'var(--sage)' }}>00:00 / --:--</span>
          </div>

          <div
            aria-hidden="true"
            style={{
              flex: '1 1 220px',
              height: '6px',
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              disabled
              aria-label="Mute audio (no source loaded)"
              style={{
                padding: '6px 10px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--sage)',
                opacity: 0.6,
                cursor: 'not-allowed',
                fontSize: '12px',
              }}
            >
              Mute
            </button>
            <button
              type="button"
              disabled
              aria-label="Fullscreen (no source loaded)"
              style={{
                padding: '6px 10px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--sage)',
                opacity: 0.6,
                cursor: 'not-allowed',
                fontSize: '12px',
              }}
            >
              Fullscreen
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
