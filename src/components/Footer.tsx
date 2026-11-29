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
        gap: '24px',
        padding: '40px 0',
      }}
    >
      <p className="preset-ui" style={{ color: 'var(--mint)' }}>
        N01.EXE / AI WORKSPACE FOR LEAN TEAMS
      </p>

      <p className="preset-body" style={{ color: 'var(--mint)' }}>
        Grounded answers. Useful drafts. Repeatable workflows. One AI workspace with your team in
        control.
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
            padding: '8px 16px',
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
            padding: '8px 16px',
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
            padding: '8px 16px',
            color: 'var(--mint)',
          }}
        >
          Back to top
        </a>
      </div>

      <p className="preset-micro" style={{ color: 'var(--mint)' }}>
        © 2026 AGENT.EXE / HUMAN IN THE LOOP. ALWAYS. BY PANDY SHWETA
      </p>
    </footer>
  );
}
