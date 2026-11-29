import { useEffect, useRef } from 'react';

/**
 * Smooth 2D value noise with quintic interpolation for organic drifting islands.
 */
function hash2D(ix: number, iy: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);

  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm2D(x: number, y: number): number {
  const v1 = smoothNoise2D(x, y) * 0.65;
  const v2 = smoothNoise2D(x * 2.03 + 11.7, y * 2.03 - 5.3) * 0.35;
  return v1 + v2;
}

/**
 * Full-viewport fixed pixel-matrix canvas background matching agent-exe.framer.ai:
 * 20px grid cells morphing smoothly through empty <-> dash <-> hollow square <-> filled square.
 */
export function PixelMatrixBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = 20;
    let cols = 0;
    let rows = 0;
    let animationFrameId = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cellSize) + 1;
      rows = Math.ceil(height / cellSize) + 1;
    };

    const draw = (timeMs: number) => {
      const t = timeMs * 0.00018;
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      const activeColor =
        getComputedStyle(document.documentElement).getPropertyValue('--mint').trim() || '#d5ffdd';
      ctx.fillStyle = activeColor;
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = 1;

      const scale = 0.14;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const val = fbm2D(c * scale + t * 0.9, r * scale - t * 0.55);

          if (val < 0.42) {
            continue;
          }

          const cellX = c * cellSize;
          const cellY = r * cellSize;

          if (val >= 0.68) {
            // Tier 3: Filled square (~13px centered)
            const size = 13;
            const offset = (cellSize - size) / 2;
            ctx.globalAlpha = 1;
            ctx.fillRect(cellX + offset, cellY + offset, size, size);
          } else if (val >= 0.54) {
            // Tier 2: Hollow square (~11px centered)
            const size = 11;
            const offset = (cellSize - size) / 2;
            ctx.globalAlpha = 0.85;
            ctx.strokeRect(
              Math.floor(cellX + offset) + 0.5,
              Math.floor(cellY + offset) + 0.5,
              size - 1,
              size - 1,
            );
          } else {
            // Tier 1: Horizontal dash (~7px wide centered)
            const dashW = 7;
            const dashH = 1.5;
            const offsetX = (cellSize - dashW) / 2;
            const offsetY = (cellSize - dashH) / 2;
            ctx.globalAlpha = 0.65;
            ctx.fillRect(cellX + offsetX, cellY + offsetY, dashW, dashH);
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    resize();
    animationFrameId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.1,
      }}
    />
  );
}
