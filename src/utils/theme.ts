export const DEFAULT_THEME_COLOR = '#e0f2fe';

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface HSL {
  h: number;
  s: number;
  l: number;
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHsl(r: number, g: number, b: number): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function relativeLuminance(r: number, g: number, b: number): number {
  const transform = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
}

/**
 * Derives and applies a complete retro-CRT palette from any chosen hex color.
 */
export function applyThemeColor(hex: string): void {
  const normalized = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.toLowerCase() : DEFAULT_THEME_COLOR;
  const root = document.documentElement;

  const { r, g, b } = hexToRgb(normalized);
  const { h, s, l } = rgbToHsl(r, g, b);
  const lum = relativeLuminance(r, g, b);

  const bgSat = Math.min(s, 36);
  const bg = `hsl(${h}, ${bgSat}%, 3.5%)`;
  const surface = `hsl(${h}, ${Math.min(s, 32)}%, 7.5%)`;

  // Ensure text on dark background stays legible even if user picks a very dark color
  const mint = l >= 60 ? normalized : `hsl(${h}, ${Math.min(Math.max(s, 20), 92)}%, 78%)`;
  const accent = normalized;
  const onAccent = lum > 0.32 ? '#070b06' : '#f7fff8';
  const sage = `hsl(${h}, ${Math.max(12, Math.round(s * 0.45))}%, 62%)`;
  const border = `hsl(${h}, ${Math.max(14, Math.round(s * 0.38))}%, 35%)`;
  const amber = `hsl(${(h + 240) % 360}, 62%, 70%)`;

  root.style.setProperty('--bg', bg);
  root.style.setProperty('--surface', surface);
  root.style.setProperty('--mint', mint);
  root.style.setProperty('--accent', accent);
  root.style.setProperty('--on-accent', onAccent);
  root.style.setProperty('--sage', sage);
  root.style.setProperty('--border', border);
  root.style.setProperty('--amber', amber);
}
