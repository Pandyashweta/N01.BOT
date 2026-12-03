import { NAV_ITEMS, type RoutePath } from '../utils/router';
import { TryN01Link } from './TryN01Link';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNavClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      className="container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        padding: '40px 0 44px',
        borderTop: '1px solid var(--border)',
        marginTop: '32px',
      }}
    >
      <div
        className="grid-3-responsive"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.3fr) repeat(2, minmax(0, 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a href="/" onClick={(e) => handleNavClick(e, '/')} style={{ width: 'fit-content' }}>
            <h3 className="preset-h3">N01.EXE</h3>
          </a>
          <p className="preset-body" style={{ color: 'var(--sage)' }}>
            Autonomous Engineering Intelligence.
          </p>
        </div>

        {/* Pages */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <p className="preset-micro" style={{ color: 'var(--amber)' }}>
            PAGES
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '4px 16px',
            }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className="nav-text-link"
                style={{ padding: '4px 0' }}
                onClick={(e) => handleNavClick(e, item.path)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
          <p className="preset-micro" style={{ color: 'var(--amber)' }}>
            LINKS
          </p>
          <a
            href="https://github.com/Pandyashweta/N01.BOT"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-text-link"
            style={{ padding: '4px 0' }}
          >
            GitHub ↗
          </a>
          <a
            href="/documentation"
            className="nav-text-link"
            style={{ padding: '4px 0' }}
            onClick={(e) => handleNavClick(e, '/documentation')}
          >
            Documentation
          </a>
          <TryN01Link
            className="nav-text-link"
            style={{ background: 'transparent', border: 'none', padding: '4px 0' }}
            label="Try N01 ↗"
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          width: '100%',
          borderTop: '1px dashed var(--border)',
          paddingTop: '16px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <p className="preset-micro" style={{ color: 'var(--sage)' }}>
          © 2026 N01.EXE By Pandya Shweta
        </p>
        <p className="preset-micro" style={{ color: 'var(--mint)' }}>
          BUILT FOR ENGINEERING.
        </p>
      </div>
    </footer>
  );
}
