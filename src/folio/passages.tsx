import { useLayoutEffect, useRef } from "react";
import { clamp, bird, sun, dot, coffee, rust, paper } from "./flight";
import type { Brush } from "./flight";
import { ramp } from "./valley";
import { nodes, start } from "./route";
import "./passages.css";

import { satellite } from "./terraces";
type Kind = "products" | "side";
const { sin, cos, PI } = Math;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Reuse the ten stops as the control points of a field of engraved furrows.
function land(c: Brush, p: number, t: number, width: number) {
  const open = ramp(p, 0.18, 0.81);
  // Continue the engraving to both canvas edges without stretching the bird or sun.
  const left = (900 - width) / 2 - 2;
  const samples = Math.min(400, Math.ceil(width / 10));
  const row = (x: number, j: number) =>
    212 +
    j * 3.2 +
    (18 + j * 0.2) * sin(x * 0.009 + j * 0.039 + t * 0.23) +
    14 * cos(x * 0.015 - j * 0.025);
  c.save();
  c.globalAlpha = ramp(p, 0.35, 0.75);
  sun(c, 607, 236 - 113 * open, 95 * open);
  satellite(c, 260, 108, 0.62);
  c.restore();
  for (let i = 0; i < 55; i++) {
    const grow = ramp(p, 0.04 + i * 0.006, 0.42 + i * 0.007);
    if (!grow) continue;
    const j = i % 10,
      a = nodes[start[j]],
      b = nodes[start[(j + 1) % 10]];
    const unfold = ramp(p, 0.12 + j * 0.008, 0.72 + j * 0.008);
    c.globalAlpha = i < 10 ? 1 : ramp(p, 0.27, 0.7);
    c.beginPath();
    for (let k = 0; k <= samples; k++) {
      const u = (k / samples) * grow,
        x = left + (width + 4) * u;
      c.lineTo(
        mix(100 + 7 * mix(a[0], b[0], u), x, unfold),
        mix(30 + 3.7 * mix(a[1], b[1], u), row(x, i), unfold),
      );
    }
    c.strokeStyle = i % 6 ? coffee : rust;
    c.lineWidth = i < 10 ? 2.2 - open * 1.3 : i % 6 ? 0.72 : 1.6;
    c.stroke();
    if (i < 10)
      dot(
        c,
        mix(100 + 7 * a[0], left, unfold),
        mix(30 + 3.7 * a[1], row(left, i), unfold),
        7 * (1 - unfold),
        rust,
      );
  }
  c.globalAlpha = 1;
  if (open)
    bird(
      c,
      110 + 420 * open,
      154 - 81 * sin(open * PI) + 5 * sin(t),
      0.28 * open,
      -0.13,
      sin(t * 4),
      false,
      true,
    );
}

let boundPages: HTMLCanvasElement | undefined;
function book(c: Brush, p: number, t: number) {
  const open = ramp(p, 0.08, 0.55);
  const turn = ramp(p, 0.23, 0.92);
  const shadow = c.createRadialGradient(453, 340, 20, 453, 340, 390);
  shadow.addColorStop(0, "#250e00a0");
  shadow.addColorStop(1, "#250e0000");
  c.save();
  c.translate(450, 334);
  c.scale(1, 0.21);
  c.translate(-450, -334);
  c.fillStyle = shadow;
  c.fillRect(0, -150, 900, 940);
  c.restore();
  c.save();
  c.translate(450, 235 + sin(t * 1.5) * 3);
  c.rotate(-0.097 + 0.14 * turn);
  c.scale(0.72 + 0.23 * open, 0.62 + 0.19 * open);
  // Perspective projection of a sheet with a curved spine and a trailing free edge.
  function sheet(
    c: Brush,
    side: number,
    z: number,
    angle: number,
    cover = false,
    content = false,
    highlight = false,
  ) {
    const pos = (u: number, v: number): [number, number] => {
      const theta = angle + sin(angle) * (0.44 * (1 - u) + 0.12 * v);
      const x = side * 310 * u * cos(theta),
        height = z + 146 * u * sin(theta) + sin(u * PI) * 39 + u * 17;
      const k = 1150 / (1150 + v * 125 - height * 0.28);
      return [(x + v * 47) * k, (v * 128 - height * 0.67 + 23) * k];
    };
    const start = pos(0, -1),
      end = pos(1, -1);
    if (!highlight) {
      const g = c.createLinearGradient(...start, ...end);
      g.addColorStop(0, "#ae6f39");
      g.addColorStop(0.06, "#ebbd82");
      g.addColorStop(0.26, paper);
      g.addColorStop(0.72, "#fff2d5");
      g.addColorStop(1, "#f3bf80");
      c.beginPath();
      for (let i = 0; i <= 40; i++) c.lineTo(...pos(i / 40, -1));
      for (let i = 40; i >= 0; i--) c.lineTo(...pos(i / 40, 1));
      c.closePath();
      c.fillStyle = cover ? "#8b3514" : g;
      c.fill();
      c.strokeStyle = cover ? coffee : "#a76132";
      c.lineWidth = cover ? 7 : 0.85;
      c.stroke();
      if (!content) return;
    }
    const stroke = (
      a: number,
      b: number,
      v: number,
      width: number,
      color: string,
    ) => {
      c.beginPath();
      const samples = b - a < 0.2 ? 4 : 20;
      for (let k = 0; k <= samples; k++) {
        const xy = pos(mix(a, b, k / samples), v);
        c.lineTo(xy[0], xy[1]);
      }
      c.lineWidth = width;
      c.strokeStyle = color;
      c.stroke();
    };
    if (highlight) {
      stroke(0.1, 0.1 + 0.75 * ramp(p, 0.76, 0.98), 0.57, 4, rust);
      return;
    }
    stroke(0.1, 0.9, -0.77, 1, rust);
    for (let j = 0; j < 19; j++) {
      const y = -0.63 + j * 0.078;
      if (j === 0) {
        stroke(0.12, 0.62, y, 6, coffee);
        continue;
      }
      if (j === 1 || j === 10) continue;
      if (side === 1 && angle === 0 && j < 10) {
        if (j === 2) {
          const a = pos(0.47, -0.2);
          c.save();
          c.translate(...a);
          c.scale(0.62, 0.58);
          sun(c, 20, -45, 45);
          bird(c, -5, 0, 0.63, -0.26, 0.3);
          c.restore();
        }
        continue;
      }
      for (let n = 0; n < 5; n++)
        stroke(
          0.115 + n * 0.15,
          0.238 + n * 0.15 + 0.017 * sin(n * j),
          y,
          1.55,
          coffee,
        );
    }
  }
  // The binding and printed pages move together. Project only the turning leaves.
  if (!boundPages) {
    boundPages = document.createElement("canvas");
    boundPages.width = 1680;
    boundPages.height = 880;
    const ink = boundPages.getContext("2d")!;
    ink.scale(2, 2);
    ink.translate(420, 220);
    for (const side of [-1, 1]) {
      sheet(ink, side, -32, 0, true);
      for (let k = 9; k >= 0; k--) sheet(ink, side, -3 * k, 0, false, k === 0);
    }
  }
  c.drawImage(boundPages, -420, -220, 840, 440);
  if (p > 0.76) sheet(c, 1, 0, 0, false, false, true);
  for (let i = 0; i < 3; i++) {
    const r = ramp(turn, i * 0.18, 0.62 + i * 0.18);
    if (r > 0 && r < 1) {
      c.globalAlpha = ramp(r, 0, 0.035) * (1 - ramp(r, 0.965, 1));
      sheet(c, 1, 1, r * PI, false, true);
      c.globalAlpha = 1;
    }
  }
  c.restore();
}
export function Passage({
  kind,
  title,
  caption,
  stop,
}: {
  kind: Kind;
  title: string;
  caption: string;
  stop: boolean;
}) {
  const area = useRef<HTMLDivElement>(null);
  const clock = useRef(0),
    held = useRef<number | null>(null);
  useLayoutEffect(() => {
    const el = area.current!,
      panel = el.firstElementChild as HTMLElement,
      canvas = el.querySelector("canvas")!,
      c = canvas.getContext("2d")!;
    let visible = false,
      id = 0,
      last = 0,
      dirty = true,
      w = 0,
      h = 0,
      top = 0,
      panelHeight = 0,
      lastProgress = -1;
    function wake() {
      if (visible && !id) id = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      id = 0;
      if (!visible) return;
      if (dirty) {
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        panelHeight = panel.offsetHeight;
        top = parseFloat(getComputedStyle(panel).top);
        const ratio = Math.min(devicePixelRatio, 2, 2200 / w);
        canvas.width = w * ratio;
        canvas.height = h * ratio;
        dirty = false;
      }
      const box = el.getBoundingClientRect();
      const raw = clamp(
        (top - box.top + panelHeight * 0.35) /
          (box.height - panelHeight * 0.65),
      );
      const p = stop ? (held.current ?? 0.84) : raw;
      if (!stop) held.current = p;
      if (last && !stop) clock.current += Math.min(45, now - last) * 0.001;
      last = now;
      if (lastProgress !== p) {
        lastProgress = p;
        const fade = ramp(p, 0.4, 0.91);
        panel.style.setProperty(
          "--zoom",
          String(0.58 + 0.42 * ramp(p, 0, 0.35) - 0.67 * fade),
        );
        panel.style.setProperty(
          "--subtitle",
          String(ramp(p, 0.1, 0.32) * (1 - ramp(p, 0.62, 0.97))),
        );
        panel.style.setProperty("--blend", String(ramp(p, 0.25, 0.93)));
      }
      c.resetTransform();
      c.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.width || !canvas.height) return;
      const scale = Math.min(canvas.width / 900, canvas.height / 430);
      c.translate(
        (canvas.width - 900 * scale) / 2,
        (canvas.height - 430 * scale) / 2,
      );
      c.scale(scale, scale);
      if (kind === "products") land(c, p, clock.current, canvas.width / scale);
      if (kind === "side") book(c, p, clock.current);

      if (!stop && p > 0 && p < 1) wake();
    }
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!visible) held.current = null;
        last = 0;
        wake();
      },
      { rootMargin: "80px" },
    );
    const ro = new ResizeObserver(() => {
      dirty = true;
      wake();
    });
    io.observe(el);
    ro.observe(canvas);
    if (!stop) window.addEventListener("scroll", wake, { passive: true });
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", wake);
    };
  }, [kind, stop]);
  const lettering = (
    <>
      <div className="chapterName">{title}</div>
      <span>{caption}</span>
    </>
  );
  return (
    <div
      ref={area}
      className={"interlude to-" + kind}
      id={"to-" + kind}
      aria-hidden="true"
    >
      <div className="plate">
        <div className="typeLayer">{lettering}</div>
        {kind !== "products" && (
          <div className="typeLayer invert">{lettering}</div>
        )}
        <canvas />
      </div>
    </div>
  );
}
