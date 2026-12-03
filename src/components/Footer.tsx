import { scrollToTopClean } from '../utils/scroll';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export function Footer({ onOpenPrivacy, onOpenTerms }: FooterProps) {
  return (
    <footer
      className="container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '20px',
        padding: '40px 0',
      }}
    >
      <p className="preset-ui" style={{ color: 'var(--mint)' }}>
        N01 / AUTONOMOUS ENGINEERING INTELLIGENCE
      </p>

      <p className="preset-body" style={{ color: 'var(--sage)' }}>
        N01 — Intelligent engineering, automated.
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="preset-ui"
          style={{
            background: 'transparent',
            border: 'none',
            padding: '8px 16px 8px 0',
            color: 'var(--mint)',
          }}
        >
          Privacy
        </button>
        <button
          type="button"
          onClick={onOpenTerms}
          className="preset-ui"
          style={{
            background: 'transparent',
            border: 'none',
            padding: '8px 16px 8px 0',
            color: 'var(--mint)',
          }}
        >
          Terms
        </button>
        <a
          href="/"
          onClick={(e) => scrollToTopClean(e)}
          className="preset-ui"
          style={{
            padding: '8px 16px 8px 0',
            color: 'var(--mint)',
          }}
        >
          Back to top
        </a>
      </div>

      <p className="preset-micro" style={{ color: 'var(--mint)' }}>
        © 2026 N01 / AUTONOMOUS ENGINEERING INTELLIGENCE
      </p>
    </footer>
  );
}
