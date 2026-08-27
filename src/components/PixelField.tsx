import { useEffect, useRef } from "react";

/*
 * PixelField — the signature living terrain.
 *
 * A strict grid of square cells driven by a deterministic, slowly drifting
 * value-noise field. Cells appear/disappear asynchronously along an evolving
 * contour; a soft neighborhood pass makes growth spatially correlated, while
 * the noise itself carves small holes and detached fragments. The pointer
 * injects local energy that disturbs the field and draws a restrained blue
 * glow. Honors prefers-reduced-motion with a single static frame.
 */

const SEED = 0x9e3779b9;
const THRESHOLD = 0.52;

function hash2(x: number, y: number, s: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ s;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const quintic = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

function valueNoise(x: number, y: number, s: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = quintic(xf);
  const v = quintic(yf);
  const a = hash2(xi, yi, s);
  const b = hash2(xi + 1, yi, s);
  const c = hash2(xi, yi + 1, s);
  const d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function PixelField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--foreground").trim() || "#16181f";
    const blue = css.getPropertyValue("--blue").trim() || "#2b4ef6";
    const withAlpha = (color: string, alpha: number) =>
      `color-mix(in oklab, ${color} ${Math.round(alpha * 100)}%, transparent)`;

    let raf = 0;
    let cols = 0;
    let rows = 0;
    let cell = 12;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let field = new Float32Array(0);
    let target = new Float32Array(0);
    let blurred = new Float32Array(0);
    let last = performance.now();
    let time = 40;

    const pointer = { x: -1e4, y: -1e4, sx: -1e4, sy: -1e4, energy: 0 };

    // Silhouette: empty at the top of the container, denser toward the
    // bottom, with a gentle horizontal dome — an irregular designed contour.
    const weight = (x: number, y: number) => {
      const ny = rows <= 1 ? 1 : y / (rows - 1);
      const nx = cols <= 1 ? 0.5 : x / (cols - 1);
      const vertical = quintic(Math.min(1, Math.max(0, (ny - 0.06) / 0.5)));
      const dome = 1 - Math.pow(Math.abs(nx - 0.5) * 1.2, 2) * 0.5;
      return vertical * dome;
    };

    const computeField = (t: number) => {
      const gx = pointer.sx / cell;
      const gy = pointer.sy / cell;
      const radius = 9.5;
      const r2 = radius * radius;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const n1 = valueNoise(x * 0.052 + t, y * 0.052 + t * 0.62, SEED);
          const n2 = valueNoise(
            x * 0.135 - t * 0.8,
            y * 0.135 + t * 0.5,
            SEED ^ 0x51ab,
          );
          let v = (n1 * 0.68 + n2 * 0.32) * weight(x, y);
          const dx = x - gx;
          const dy = y - gy;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2 * 6) {
            v += pointer.energy * Math.exp(-d2 / (r2 * 0.55)) * 0.55;
          }
          target[i] = v;
        }
      }
      // One soft neighbor pass — each cell is influenced by its neighborhood,
      // so growth and retraction stay spatially correlated.
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          let sum = 0;
          let n = 0;
          for (let oy = -1; oy <= 1; oy++) {
            const yy = y + oy;
            if (yy < 0 || yy >= rows) continue;
            for (let ox = -1; ox <= 1; ox++) {
              const xx = x + ox;
              if (xx < 0 || xx >= cols) continue;
              sum += target[yy * cols + xx]!;
              n++;
            }
          }
          blurred[i] = target[i]! * 0.6 + (sum / n) * 0.4;
        }
      }
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const gap = Math.max(1, cell * 0.16);
      const size = cell - gap;
      ctx.fillStyle = ink;
      for (let y = 0; y < rows; y++) {
        const py = y * cell + gap / 2;
        for (let x = 0; x < cols; x++) {
          const v = field[y * cols + x]!;
          if (v >= THRESHOLD) {
            const depth = Math.min(1, (v - THRESHOLD) / 0.07);
            ctx.globalAlpha = 0.38 + 0.62 * depth;
            ctx.fillRect(x * cell + gap / 2, py, size, size);
          } else if (v > THRESHOLD - 0.05) {
            // Ghost cells just below the threshold — the next generation.
            ctx.globalAlpha = 0.09;
            ctx.fillRect(x * cell + gap / 2, py, size, size);
          }
        }
      }
      ctx.globalAlpha = 1;

      // Restrained blue aura + a single grid-snapped marker square.
      if (pointer.energy > 0.02 && pointer.sx > -999) {
        const glowRadius = cell * 11;
        const grad = ctx.createRadialGradient(
          pointer.sx,
          pointer.sy,
          0,
          pointer.sx,
          pointer.sy,
          glowRadius,
        );
        grad.addColorStop(0, withAlpha(blue, 0.22 * pointer.energy));
        grad.addColorStop(1, withAlpha(blue, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.sx, pointer.sy, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = withAlpha(blue, 0.85 * pointer.energy);
        ctx.lineWidth = 1;
        const mx = Math.floor(pointer.sx / cell) * cell;
        const my = Math.floor(pointer.sy / cell) * cell;
        ctx.strokeRect(mx + 0.5, my + 0.5, cell, cell);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cell = Math.max(9, Math.min(15, Math.round(width / 110)));
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      field = new Float32Array(cols * rows);
      target = new Float32Array(cols * rows);
      blurred = new Float32Array(cols * rows);
      if (reduceMotion) {
        computeField(time);
        field.set(blurred);
        draw();
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      time += dt * 0.000045; // very slow drift — designed, not noisy
      pointer.sx += (pointer.x - pointer.sx) * 0.16;
      pointer.sy += (pointer.y - pointer.sy) * 0.16;
      pointer.energy *= 0.965;
      computeField(time);
      const ease = 0.055; // temporal smoothing — slow growth/retraction
      for (let i = 0; i < field.length; i++) {
        field[i] = field[i]! + (blurred[i]! - field[i]!) * ease;
      }
      draw();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (y < -cell * 4 || y > rect.height + cell * 4) {
        pointer.x = -1e4;
        pointer.y = -1e4;
        return;
      }
      if (pointer.x !== -1e4) {
        const d = Math.hypot(x - pointer.x, y - pointer.y);
        pointer.energy = Math.min(1, pointer.energy + d * 0.03);
      } else {
        pointer.sx = x;
        pointer.sy = y;
        pointer.energy = Math.min(1, pointer.energy + 0.35);
      }
      pointer.x = x;
      pointer.y = y;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onMove, { passive: true });
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
