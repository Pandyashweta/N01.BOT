import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, type RoutePath } from '../utils/router';
import { DEFAULT_THEME_COLOR } from '../utils/theme';
import { TryN01Link } from './TryN01Link';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
  themeColor: string;
  onChangeThemeColor: (hex: string) => void;
}

const PRESET_COLORS = [
  '#d5ffdd',
  '#7df9ff',
  '#ffd166',
  '#ff6b9d',
  '#c77dff',
  '#b8ff57',
  '#ff9f43',
  '#e0f2fe',
];

const HEADER_ROUTES = NAV_ITEMS.filter((item) => item.path !== '/');

export function Navbar({
  currentRoute,
  onNavigate,
  themeColor,
  onChangeThemeColor,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!paletteOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPaletteOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [paletteOpen]);

  const handleNavClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <div className="nav-brand" style={{ flex: '0 0 auto' }}>
          <a
            href="/"
            aria-current={currentRoute === '/' ? 'page' : undefined}
            onClick={(e) => handleNavClick(e, '/')}
          >
            <h3 className="preset-h3">N01.EXE</h3>
          </a>
        </div>

        <div className="nav-links" style={{ gap: '16px', flexWrap: 'wrap' }}>
          {HEADER_ROUTES.map((item) => {
            const isActive = currentRoute === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-text-link${isActive ? ' active' : ''}`}
                onClick={(e) => handleNavClick(e, item.path)}
              >
                {item.label}
              </a>
            );
          })}

          <TryN01Link
            className="btn-primary"
            style={{
              padding: '7px 14px',
              border: '1px solid var(--amber)',
              boxShadow: 'inset 0 0 0 1px var(--bg)',
            }}
            label="TRY N01 ↗"
          />

          {/* Color Palette Toggle */}
          <div ref={pickerRef} style={{ position: 'relative' }}>
            <button
              type="button"
              className="btn-ghost-border"
              aria-expanded={paletteOpen}
              aria-label="Open color palette"
              onClick={() => setPaletteOpen((prev) => !prev)}
              style={{ gap: '8px', padding: '6px 12px' }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: themeColor,
                  border: '1px solid var(--mint)',
                  display: 'inline-block',
                }}
              />
              <span>Color</span>
            </button>

            {paletteOpen && (
              <div
                role="region"
                aria-label="Theme color palette"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  width: '236px',
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  padding: '12px',
                  display: 'grid',
                  gap: '10px',
                  zIndex: 60,
                  fontFamily: '"Space Mono", ui-monospace, monospace',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                    color: 'var(--sage)',
                  }}
                >
                  <span>PICK ANY COLOR</span>
                  <span style={{ color: 'var(--mint)' }}>{themeColor.toUpperCase()}</span>
                </div>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg)',
                    padding: '6px 8px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    color: 'var(--mint)',
                  }}
                >
                  <input
                    type="color"
                    value={themeColor}
                    onChange={(e) => onChangeThemeColor(e.target.value)}
                    aria-label="Custom color picker"
                    style={{
                      width: '28px',
                      height: '24px',
                      padding: 0,
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                    }}
                  />
                  <span>Open palette</span>
                </label>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '6px',
                  }}
                >
                  {PRESET_COLORS.map((preset) => {
                    const isActive = themeColor.toLowerCase() === preset.toLowerCase();
                    return (
                      <button
                        key={preset}
                        type="button"
                        aria-label={`Select color ${preset}`}
                        onClick={() => onChangeThemeColor(preset)}
                        style={{
                          height: '24px',
                          backgroundColor: preset,
                          border: isActive ? '2px solid #ffffff' : '1px solid var(--border)',
                        }}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onChangeThemeColor(DEFAULT_THEME_COLOR)}
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid var(--border)',
                    color: 'var(--mint)',
                    padding: '6px 8px',
                    fontSize: '11px',
                    fontFamily: '"Space Mono", ui-monospace, monospace',
                  }}
                >
                  RESET DEFAULT
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className="nav-menu-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </nav>

      <div className={`nav-mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {HEADER_ROUTES.map((item) => {
          const isActive = currentRoute === item.path;
          return (
            <a
              key={item.path}
              href={item.path}
              aria-current={isActive ? 'page' : undefined}
              className={`nav-text-link${isActive ? ' active' : ''}`}
              onClick={(e) => handleNavClick(e, item.path)}
            >
              {item.label}
            </a>
          );
        })}
        <TryN01Link className="btn-primary" label="TRY N01 ↗" />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: '1px solid var(--border)',
            padding: '8px 12px',
            backgroundColor: 'var(--bg)',
          }}
        >
          <span className="preset-ui">Theme color ({themeColor.toUpperCase()})</span>
          <input
            type="color"
            value={themeColor}
            onChange={(e) => onChangeThemeColor(e.target.value)}
            aria-label="Mobile custom color picker"
            style={{
              width: '32px',
              height: '26px',
              padding: 0,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
            }}
          />
        </div>
      </div>
    </>
  );
}
