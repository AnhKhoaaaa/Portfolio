import { palette } from "./journey";

const { PI, sin, cos, min, max } = Math;
const rgb = palette.map((hex) =>
  [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16)),
);
function tint(at: number) {
  const a = rgb[Math.floor(at)],
    b = rgb[Math.ceil(at)];
  return (
    "rgb(" +
    a.map((v, i) => Math.round(v + (b[i] - v) * (at % 1))).join(",") +
    ")"
  );
}
const clamp = (n: number) => max(0, min(1, n));

// Geometry is expressed in page coordinates. The lens travels with the reader,
// while the start and end of the thread stay attached to the two prints.
export function createThread() {
  const canvas = document.querySelector<HTMLCanvasElement>(".thread")!;
  const ctx = canvas.getContext("2d");
  const art = document.querySelector<HTMLElement>(".art")!;
  const seal = document.querySelector<HTMLElement>(".seal")!;
  const hero = document.querySelector<HTMLElement>(".hero")!;
  const research = document.querySelector<HTMLElement>(".research")!;
  let w = 0,
    h = 0,
    x = 0,
    sx = 0,
    sy = 0,
    ex = 0,
    ey = 0,
    join = 0,
    wide = false,
    split = false,
    chapterStart = 0;
  function resize(off: boolean) {
    canvas.hidden = off;
    if (off || !ctx) return;
    w = document.documentElement.clientWidth;
    h = innerHeight;
    const dpr = min(1.5, devicePixelRatio);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    wide = innerWidth > 900;
    split = innerWidth > 820;
    x = wide ? w * 0.5 : w * 0.029;
    const a = art.getBoundingClientRect(),
      e = seal.getBoundingClientRect();
    sx = a.left + a.width * 0.5;
    sy = a.top + scrollY + a.height * 0.62;
    ex = e.left + e.width * 0.5;
    ey = e.top + scrollY + e.height * 0.5;
    join = hero.offsetTop + hero.offsetHeight;
    chapterStart = join + research.offsetHeight + 24;
  }
  function paint(
    y: number,
    focus: number,
    position: number,
    bridge: number,
    first: number,
  ) {
    if (canvas.hidden || !ctx) return;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(0, -y);
    const top = wide ? chapterStart : split ? join + 34 : join;
    const bottom = ey - (wide ? min(w * 0.23, 340) : 140);
    const color = tint(position);
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, "#899fd6");
    g.addColorStop(0.49, color);
    g.addColorStop(1, "#f4aa95");
    ctx.strokeStyle = g;
    const mid = y + focus;
    const cursor = max(sy, min(ey, mid));
    const center = Math.max(top, Math.min(bottom, mid));
    const wave = clamp((mid - top) / 130) * clamp((bottom - mid) / 130);
    const radius = wide ? min(27, w * 0.019) : min(4, w * 0.01);
    const drift = sin(position * PI) * wave * radius;
    // A fan of hairs, condensed to a single pen stroke at each chapter.
    for (let i = -5; i <= 5; i++) {
      const u = i / 5;
      ctx.lineWidth = i === 0 ? 1.35 : 0.68;
      ctx.globalAlpha = i === 0 ? 0.8 : 0.18;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      if (wide) {
        ctx.bezierCurveTo(
          sx + w * (0.09 + u * 0.055),
          sy + h * 0.21,
          x - w * (0.06 + 0.05 * u),
          join - h * 0.16,
          x + w * 0.06,
          join,
        );
        ctx.bezierCurveTo(
          x + w * (0.15 + u * 0.07),
          join + h * 0.12,
          x,
          top - h * 0.17,
          x,
          top,
        );
      } else if (split) {
        ctx.bezierCurveTo(sx, join - 80, x, join - 100 + u * 32, x, join + 34);
      } else {
        ctx.bezierCurveTo(sx, sy + 60, x, sy + 20 * u, x, join);
      }
      const span = min(160, (bottom - top) / 4);
      const head = max(top, center - span),
        tail = min(bottom, center + span);
      ctx.lineTo(x, head);
      ctx.bezierCurveTo(
        x,
        head + (center - head) * 0.6,
        x + drift + radius * u * wave,
        center - (center - head) * 0.52,
        x + drift,
        center,
      );
      ctx.bezierCurveTo(
        x + drift - radius * u * wave,
        center + (tail - center) * 0.52,
        x,
        tail - (tail - center) * 0.6,
        x,
        tail,
      );
      ctx.lineTo(x, bottom);
      ctx.bezierCurveTo(
        x,
        ey + 50 * u,
        ex - (wide ? 120 : 55),
        ey + u * 110,
        ex,
        ey,
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const pulse = (px: number, py: number, size: number) => {
      ctx.fillStyle = color;
      ctx.fillRect(px - size, py - size, 2 * size, 2 * size);
    };
    if (cursor >= top && cursor <= bottom) {
      const px = x + drift;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(px, cursor, wide ? 10 : 6, 0, PI * 2);
      ctx.fillStyle = "#0a1120";
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(px, cursor, wide ? 4 : 2.6, 0, 2 * PI);
      ctx.fillStyle = color;
      ctx.fill();
    }
    // Unfold a braided loop across the figure area during hand-offs only.
    const power = max(bridge, first);
    const intro = first > bridge;
    if (wide && power > 0.003) {
      const width = min(w * (intro ? 0.37 : 0.435), 690) * power;
      const amp =
        (intro ? min(72, (top - join) * 0.26) : min(h * 0.2, 160)) * power;
      const origin = intro ? x + w * 0.075 : x + drift;
      const cy = intro ? join + (top - join) * 0.41 : mid;
      const end = intro ? 0 : position;
      for (let n = 0; n < 38; n++) {
        const u = n / 37;
        ctx.globalAlpha = power * (n % 9 === 0 ? 0.83 : 0.38);
        ctx.lineWidth = n % 9 === 0 ? 1.2 : 0.76;
        ctx.beginPath();
        if (intro) {
          ctx.moveTo(x + w * 0.06, join);
          ctx.quadraticCurveTo(origin + w * u * 0.03, cy, origin, cy);
        }
        for (let j = 0; j <= 88; j++) {
          const t = (j * PI) / 44,
            k = sin(t / 2);
          const r =
            width * (0.5 - 0.5 * cos(t)) * (0.94 + 0.06 * cos(3 * t + u * 4));
          const py =
            cy +
            amp *
              k *
              (0.8 *
                sin(t * (1.5 + Math.floor(end) * 0.5) + end * PI + u * 1.75) +
                0.38 * cos(t * 3 - u * 2));
          ctx.lineTo(origin + r, py);
          if (j === 12 + ((n * 7) % 68) && n % 2 === 0)
            pulse(origin + r, py, 1.7);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  return { resize, paint };
}
