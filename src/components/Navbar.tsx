import { useEffect, useRef, useState } from 'react';
import { scrollToDemoClean, scrollToSectionClean, scrollToTopClean } from '../utils/scroll';
import { DEFAULT_THEME_COLOR } from '../utils/theme';

interface NavbarProps {
  themeColor: string;
  onChangeThemeColor: (hex: string) => void;
  onNavigateHome?: () => void;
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

export function Navbar({ themeColor, onChangeThemeColor, onNavigateHome }: NavbarProps) {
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

  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <div className="nav-brand">
          <a
            href="/"
            onClick={(e) => {
              onNavigateHome?.();
              scrollToTopClean(e);
            }}
          >
            <h3 className="preset-h3">N01.EXE</h3>
          </a>
        </div>

        <div className="nav-links">
          <a
            href="/"
            className="nav-text-link"
            onClick={(e) => scrollToSectionClean('capabilities', e, onNavigateHome)}
          >
            Capabilities
          </a>
          <a
            href="/"
            className="nav-text-link"
            onClick={(e) => scrollToSectionClean('how-it-works', e, onNavigateHome)}
          >
            Pipeline
          </a>
          <a
            href="/"
            className="nav-text-link"
            onClick={(e) => scrollToSectionClean('architecture', e, onNavigateHome)}
          >
            Architecture
          </a>
          <a
            href="/"
            className="btn-primary"
            onClick={(e) => scrollToDemoClean(e, onNavigateHome)}
          >
            Demo
          </a>

          {/* Color Palette Toggle */}
          <div ref={pickerRef} style={{ position: 'relative' }}>
            <button
              type="button"
              className="btn-ghost-border"
              aria-expanded={paletteOpen}
              aria-label="Open color palette"
              onClick={() => setPaletteOpen((prev) => !prev)}
              style={{ gap: '8px' }}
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
        <a
          href="/"
          className="nav-text-link"
          onClick={(e) => {
            setMenuOpen(false);
            scrollToSectionClean('capabilities', e, onNavigateHome);
          }}
        >
          Capabilities
        </a>
        <a
          href="/"
          className="nav-text-link"
          onClick={(e) => {
            setMenuOpen(false);
            scrollToSectionClean('how-it-works', e, onNavigateHome);
          }}
        >
          Pipeline
        </a>
        <a
          href="/"
          className="nav-text-link"
          onClick={(e) => {
            setMenuOpen(false);
            scrollToSectionClean('architecture', e, onNavigateHome);
          }}
        >
          Architecture
        </a>
        <a
          href="/"
          className="btn-primary"
          onClick={(e) => {
            setMenuOpen(false);
            scrollToDemoClean(e, onNavigateHome);
          }}
        >
          Demo
        </a>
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
