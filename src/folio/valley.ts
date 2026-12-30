import {
  bird,
  dot,
  line,
  sun,
  smooth,
  coffee,
  paper,
  rust,
  apricot,
  clamp,
} from "./flight";
import type { Brush, XY } from "./flight";
import { nodes, start } from "./route";

const { sin, cos, PI, min, max } = Math;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ramp = (v: number, a: number, b: number) =>
  smooth((v - a) / (b - a));
const tau = PI * 2;
const loop = (t: number): XY => [
  400 - 296 * cos(t * tau),
  268 - 139 * sin(t * tau) - 20 * sin(t * tau * 2),
];
const needle = new Path2D("M0 -87L17 0H-17Z");
const highlight = new Path2D("M0 -87L0 0H-17Z");
const needleEdge = new Path2D("M-17 0L0 -87L17 0");
const jade = "#205b51";
const dial = new Path2D();
const seal = new Path2D();
for (let i = 0; i < 60; i++) {
  const a = (i * tau) / 60;
  const r = i % 5 ? 92 : 84;
  dial.moveTo(r * cos(a), r * sin(a));
  dial.lineTo(98 * cos(a), 98 * sin(a));
}
for (let i = 0; i < 28; i++) {
  const a = (i * tau) / 28;
  seal.moveTo(32 * cos(a), 32 * sin(a));
  seal.lineTo(37 * cos(a), 37 * sin(a));
}
function stroke(c: Brush, shape: Path2D, color: string, width: number) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke(shape);
}
function rim(
  c: Brush,
  x: number,
  y: number,
  r: number,
  color: string,
  width: number,
) {
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function shipment(
  c: Brush,
  x: number,
  y: number,
  size: number,
  color: string,
  tilt: number,
) {
  if (size < 0.01) return;
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  c.rotate(tilt);
  c.fillStyle = "#542a0e35";
  c.fillRect(-49, -26, 106, 66);
  c.fillStyle = paper;
  c.fillRect(-53, -33, 106, 66);
  c.strokeStyle = color;
  c.lineWidth = 3;
  c.strokeRect(-53, -33, 106, 66);
  line(
    c,
    [
      [-53, 33],
      [0, -6],
      [53, 33],
    ],
    color,
    1.2,
  );
  line(
    c,
    [
      [-53, -33],
      [0, 9],
      [53, -33],
    ],
    color,
    2.8,
  );
  dot(c, 0, 8, 10, color);
  dot(c, 0, 8, 5, apricot);
  c.restore();
}
function bridge(c: Brush, amount: number) {
  if (!amount) return;
  c.save();
  c.translate(361, 323);
  c.rotate(-0.15);
  c.globalAlpha *= ramp(amount, 0.25, 0.45);
  // Each plank locks into place under the lens as the second route is traced.
  const built = ramp(amount, 0.25, 0.88);
  c.fillStyle = coffee;
  c.fillRect(-44, -15, 88 * built, 30);
  for (let i = 0; i < 11; i++) {
    const laid = ramp(built, i / 13, (i + 3) / 13);
    if (!laid) break;
    c.save();
    c.globalAlpha *= laid;
    c.fillStyle = i % 2 ? "#ffd591" : "#f3bd78";
    c.fillRect(-43 + i * 8, -13 - (1 - laid) * 16, 6.5, 26);
    c.restore();
  }
  c.globalAlpha *= ramp(built, 0.8, 1);
  for (const y of [-13, 13]) {
    line(
      c,
      [
        [-47, y],
        [47, y],
      ],
      coffee,
      2.1,
    );
    for (const x of [-43, 0, 43]) dot(c, x, y, 3, coffee);
  }
  c.restore();
}
type Lens = { x: number; y: number; weight: number };
// The lens samples the very same sheet as the route, including the bridge.
function loupe(
  c: Brush,
  map: HTMLCanvasElement,
  phase: number,
  uncover: number,
  t: number,
  lens: Lens,
  landmarks: () => void,
) {
  if (uncover >= 1) return;
  const x = mix(
      mix(110, 361, phase) + sin(t * 1.25) * 10,
      min(692, max(100, lens.x)),
      lens.weight,
    ),
    y = mix(
      mix(262, 323, phase) + 5 * cos(t * 1.25) - 63 * sin(phase * PI),
      min(
        353 - 42 * ramp(x, 500, 575) * (1 - ramp(x, 610, 680)),
        max(132, lens.y),
      ),
      lens.weight,
    );
  c.save();
  c.translate(x, y);
  c.globalAlpha *= 1 - uncover;
  const s = 1 - 0.25 * uncover;
  c.scale(s, s);
  c.save();
  c.rotate(0.12 * sin(t * 0.8) - 0.24 * phase + PI * 0.5 * ramp(x, 520, 666));
  c.lineCap = "round";
  line(
    c,
    [
      [63, 63],
      [129, 129],
    ],
    coffee,
    19,
  );
  line(
    c,
    [
      [66, 62],
      [128, 124],
    ],
    "#ce8846",
    4,
  );
  line(
    c,
    [
      [65, 65],
      [86, 86],
    ],
    rust,
    18,
  );
  c.restore();
  dot(c, 2, 6, 95, "#562f0033");
  dot(c, 0, 0, 94, coffee);
  dot(c, 0, 0, 89, apricot);
  dot(c, 0, 0, 85, paper);
  c.save();
  c.clip();
  c.scale(1.82, 1.82);
  c.translate(-x, -y);
  // Sample only the part under the glass from the double-resolution plate.
  c.drawImage(
    map,
    2 * x - 100,
    2 * y - 100,
    200,
    200,
    x - 50,
    y - 50,
    100,
    100,
  );
  landmarks();
  c.restore();
  rim(c, 0, 0, 85, coffee, 2);
  c.beginPath();
  const shine = 0.11 * sin(t * 1.5) + x * 0.0004;
  c.arc(0, 0, 76, PI * 1.1 + shine, PI * 1.55 + shine);
  c.strokeStyle = "#fffdf1cf";
  c.lineWidth = 5;
  c.stroke();
  c.restore();
}
let face: HTMLCanvasElement | undefined;
function compassFace() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 660;
  const c = canvas.getContext("2d")!;
  c.scale(3, 3);
  c.translate(110, 110);
  dot(c, 0, 0, 106, paper);
  rim(c, 0, 0, 106, coffee, 2);
  rim(c, 0, 0, 102, rust, 1);
  stroke(c, dial, coffee, 1.6);
  rim(c, 0, 0, 78, coffee, 1.2);
  sun(c, 0, 0, 70);
  for (let k = 0; k < 16; k++) {
    const end = k % 2 ? 43 : k % 4 ? 63 : 78;
    const shade = k % 4 ? rust : coffee;
    const ray = new Path2D();
    ray.moveTo(-10, -13);
    ray.lineTo(0, -end);
    ray.lineTo(10, -13);
    ray.closePath();
    c.fillStyle = paper;
    c.fill(ray);
    stroke(c, ray, shade, 1);
    ray.moveTo(0, -end);
    ray.lineTo(10, -13);
    ray.lineTo(0, -13);
    ray.closePath();
    c.fillStyle = shade;
    c.fill(ray, "evenodd");
    c.rotate(PI / 8);
  }
  dot(c, 0, 0, 18, paper);
  rim(c, 0, 0, 18, coffee, 1.4);
  return canvas;
}
function compass(c: Brush, amount: number, x: number, y: number) {
  if (amount <= 0) return;
  c.save();
  c.translate(400, 268);
  c.globalAlpha *= amount;
  const size = 0.58 + 0.42 * amount;
  c.scale(size, size);
  face ??= compassFace();
  c.drawImage(face, -110, -110, 220, 220);
  c.rotate(Math.atan2(x - 400, 268 - y));
  // Two halves of a compass needle, shaded like a folded paper plane.
  for (const color of [rust, jade]) {
    c.fillStyle = color;
    c.fill(needle);
    c.fillStyle = paper;
    c.fill(highlight);
    stroke(c, needleEdge, coffee, 1.6);
    c.rotate(PI);
  }
  dot(c, 0, 0, 12, coffee);
  dot(c, 0, 0, 7, apricot);
  c.restore();
}
// Outbound and return routes have the same endpoints at every scroll position.
const arcSteps = 96;
const routes = [false, true].map((short) =>
  Array.from({ length: arcSteps + 1 }, (_, i) => {
    const s = i / arcSteps;
    const [endX, endY] = loop(short ? 1 - s * 0.5 : s * 0.5);
    return {
      x: 104 + s * 592,
      y: 268 - (short ? -48 : 147) * sin(PI * s) + 19 * sin(tau * s),
      endX,
      endY,
    };
  }),
);
// Engrave a bank of offset curves once, then carry it into the contour field.
const engraving = new Path2D();
for (let j = 1; j <= 16; j++) {
  const curve = new Path2D();
  for (let i = 0; i <= 160; i++) {
    const a = (tau * i) / 160;
    const [x, y] = loop(i / 160);
    const dr = j * (3.6 + 0.9 * sin(3 * a - 0.16 * j) + 0.56 * cos(6 * a));
    curve.lineTo(x - 1.1 * dr * cos(a), y - dr * sin(a));
  }
  engraving.addPath(curve);
}
function atlas(
  c: Brush,
  time: number,
  stage: number,
  p: number,
  elapsed: number,
  lens: Lens,
) {
  const a = ramp(stage, 0, 1),
    b = ramp(stage, 1, 2),
    d = ramp(stage, 2, 3);
  const cycle = (elapsed / 5.8) % 1;
  c.save();
  c.globalAlpha = 1 - ramp(p, 0, 0.34);
  c.translate(400, 260);
  c.rotate(-0.05 * (1 - d));
  c.translate(-400, -260);
  if (!plate) {
    plate = document.createElement("canvas");
    plate.width = 1600;
    plate.height = 1008;
    drawMap(plate.getContext("2d")!);
  }
  if (d < 1) {
    c.save();
    c.globalAlpha *= 1 - d;
    c.drawImage(plate, 0, 0, 800, 504);
    c.restore();
  }
  const mark = (x: number, color: string, beat: number) => {
    c.save();
    c.translate(x, 268);
    c.rotate((beat * tau) / 28);
    stroke(c, seal, color, 2.3);
    c.rotate(-(beat * tau) / 28);
    dot(c, 0, 0, 26, color);
    dot(c, 0, 0, 21, paper);
    dot(c, 0, 0, 14, color);
    dot(c, -3, -3, 4, apricot);
    c.globalAlpha *= 0.75 * (1 - beat) * ramp(beat, 0, 0.14);
    rim(c, 0, 0, 35 + beat * 27, color, 2.5);
    c.restore();
  };
  function route(
    short: boolean,
    progress: number,
    color: string,
    weight: number,
  ) {
    const path = routes[+short];
    const limit = progress * arcSteps;
    c.beginPath();
    for (let i = 0; i <= limit; i++) {
      const pt = path[i];
      c.lineTo(mix(pt.x, pt.endX, d), mix(pt.y, pt.endY, d));
    }
    const x = mix(104 + progress * 592, 400 - 296 * cos(PI * progress), d),
      y = mix(
        268 -
          (short ? -48 : 147) * sin(PI * progress) +
          19 * sin(tau * progress),
        268 +
          (short ? 1 : -1) *
            (139 * sin(PI * progress) + 20 * sin(tau * progress)),
        d,
      );
    c.lineTo(x, y);
    c.strokeStyle = color;
    c.lineWidth = weight;
    c.stroke();
    return [x, y] as XY;
  }
  c.lineCap = "round";
  if (d) {
    c.save();
    c.globalAlpha *= d * (1 - ramp(p, 0, 0.28)) * 0.52;
    stroke(c, engraving, rust, 0.95);
    c.restore();
  }
  function landmarks() {
    c.setLineDash([8, 9]);
    c.lineDashOffset = -time * 11;
    route(false, 1, coffee, 3);
    c.setLineDash([]);
    c.lineDashOffset = 0;
    if (a) route(true, a, jade, 3.5);
    c.save();
    c.globalAlpha *= 1 - d;
    bridge(c, a);
    c.restore();

    mark(104, coffee, (time * 0.56) % 1);
    mark(696, jade, (time * 0.56 + 0.5) % 1);
    if (a < 1) {
      c.save();
      c.globalAlpha *= 1 - a;
      shipment(c, 110, 263, 0.67, rust, -0.13 + 0.04 * sin(time * 2));
      c.restore();
    }
  }
  landmarks();
  loupe(c, plate, a, b, time, lens, landmarks);
  if (b) {
    c.save();
    c.globalAlpha *= b;
    // The two letters lift off together, then dissolve at the destination.
    if (d < 1) {
      c.save();
      c.globalAlpha *=
        (1 - d) * ramp(cycle, 0, 0.06) * (1 - ramp(cycle, 0.89, 1));
      for (const short of [false, true]) {
        const u = ramp(cycle, 0.04, short ? 0.61 : 0.8);
        const color = short ? jade : rust;
        const [x, y] = route(short, u, color, 4.8);
        const offset = (short ? 1 : -1) * 34 * ramp(u, 0.8, 1);
        shipment(
          c,
          x,
          y + offset,
          0.63,
          color,
          (short ? 0.14 : -0.14) + 0.06 * sin(time * 3),
        );
        if (short && cycle > 0.61) {
          const k = ramp(cycle, 0.61, 0.68);
          dot(c, x + 37, y + offset + 17, 17 * k, jade);
          if (k > 0.6)
            line(
              c,
              [
                [x + 29, y + offset + 17],
                [x + 36, y + offset + 24],
                [x + 46, y + offset + 9],
              ],
              paper,
              3,
            );
        }
      }
      c.restore();
    }
    if (d) {
      c.globalAlpha *= d;
      const returning = cycle >= 0.5;
      const [x, y] = loop(cycle);
      const swap = sin(cycle * tau);
      compass(c, 1 - ramp(p, 0, 0.25), x, y);
      // Fold into each postmark, then leave with the return envelope.
      shipment(
        c,
        x,
        y,
        0.75 * ramp(Math.abs(swap), 0, 0.28),
        returning ? jade : rust,
        -0.16 * swap,
      );
    }
    c.restore();
  }
  c.restore();
}
const contourSamples = Array.from({ length: 121 }, (_, i) => {
  const a = (i / 120) * tau;
  const [x, y] = loop(i / 120);
  return { a, x, y, dx: cos(a) * 1.26, dy: sin(a), wave: sin(a * 2) * 35 };
});
function contours(c: Brush, t: number, p: number) {
  const grow = ramp(p, 0.08, 0.47),
    release = ramp(p, 0.47, 0.8);
  if (!grow || release === 1) return;
  c.save();
  c.globalAlpha = grow * (1 - release);
  for (let j = 0; j < 46; j++) {
    const offset = j / 45;
    c.beginPath();
    const n = 120 * clamp(grow * 1.52 - offset * 0.52);
    for (let i = 0; i <= n; i++) {
      const { a, x, y, dx, dy, wave } = contourSamples[i];
      const ripple =
        sin(a * 3 + t * 0.42 + offset * 2) * 14 + sin(a * 6 + offset) * 6;
      const breadth =
        (offset - 0.22) * (114 + 45 * sin(a * 2 + 0.35 * t)) + ripple;
      c.lineTo(x - dx * breadth, y - dy * breadth + wave * offset);
    }
    c.lineWidth = j % 6 === 0 ? 1.25 : 0.68;
    c.strokeStyle = j % 6 === 0 ? "#9c390db0" : "#a9552466";
    c.stroke();
  }
  c.restore();
}
type Box = { x: number; y: number; w: number; h: number };
export type Scene = {
  w: number;
  h: number;
  frame: Box;
  chart: Box;
  radius: number;
};
export function paint(
  c: Brush,
  scene: Scene,
  time: number,
  elapsed: number,
  stage: number,
  p: number,
  lens: Lens,
  route?: string,
) {
  const { w, h, frame, chart, radius } = scene;
  c.clearRect(0, 0, w, h);
  if (p >= 0.999) return;
  const expand = ramp(p, 0.005, 0.43);
  const scale = mix(
    min(frame.w / 800, frame.h / 504),
    min(w / 855, h / 725),
    expand,
  );
  const cx = mix(frame.x + frame.w / 2, w / 2, expand);
  const cy = mix(frame.y + frame.h / 2, h * 0.574, expand);
  const left = cx - scale * 400,
    top = cy - scale * 252;
  const land = ramp(p, 0.55, 0.89);
  c.save();
  c.translate(left, top);
  c.scale(scale, scale);
  if (p < 0.34) atlas(c, time, stage, p, elapsed, lens);
  if (p > 0.05 && p < 0.7) {
    c.save();
    c.globalAlpha = ramp(p, 0.05, 0.31) * (1 - ramp(p, 0.48, 0.7));
    sun(c, 400, 268, 101);
    c.restore();
  }
  contours(c, time, p);
  if (p > 0) {
    const stations = nodes.map(([x, y], i): XY => {
      const [a, b] = loop(i / 10);
      const m = ramp(p, 0.34 + 0.008 * i, 0.7 + 0.008 * i);
      return [
        mix(
          mix(a, x * 8, m),
          (chart.x + (chart.w * x) / 100 - left) / scale,
          land,
        ),
        mix(
          mix(b, y * 5.04, m),
          (chart.y + (chart.h * y) / 100 - top) / scale,
          land,
        ),
      ];
    });
    const straighten = ramp(p, 0.32, 0.68);
    const ink = ramp(p, 0, 0.26);
    c.save();
    c.globalAlpha = ink * (1 - ramp(p, 0.56, 0.83));
    c.beginPath();
    for (let j = 0; j < 10; j++) {
      const [a, b] = stations[j],
        [x, y] = stations[(j + 1) % 10];
      for (let k = 0; k <= 12; k++) {
        const u = k / 12,
          [sx, sy] = loop((j + u) / 10);
        c.lineTo(
          mix(sx, mix(a, x, u), straighten),
          mix(sy, mix(b, y, u), straighten),
        );
      }
    }
    c.strokeStyle = rust;
    c.lineWidth = 3.6;
    c.stroke();
    c.restore();
    // The first tour is literally the lab's tour, including its crossing edges.
    const tour =
      route === undefined ? start : route ? route.split(",").map(Number) : [];
    tour.forEach((id, i) => {
      if (tour.length < 10 && i === tour.length - 1) return;
      const part = ramp(p, 0.52 + i * 0.025, 0.645 + i * 0.025);
      if (part <= 0) return;
      const [a, b] = stations[id],
        [x, y] = stations[tour[(i + 1) % 10]];
      line(
        c,
        [
          [a, b],
          [mix(a, x, part), mix(b, y, part)],
        ],
        rust,
        mix(2.5, (chart.h * 0.01) / scale, land),
      );
    });
    stations.forEach(([x, y], i) => {
      const growth = ramp(p, 0.05 + (i % 5) * 0.049, 0.23 + (i % 5) * 0.049);
      if (!growth) return;
      const r = mix(11 * growth, radius / scale, land);
      dot(c, x, y, r, coffee);
      dot(
        c,
        x,
        y,
        max(0, r - mix(2, 1 / scale, land)),
        land > 0.3 && tour.includes(i) ? apricot : paper,
      );
      dot(c, x, y, 5 * growth * (1 - land), rust);
    });
    if (p < 0.62) {
      const u = ramp(p, 0.03, 0.62);
      const [bx, by] = loop(0.5 * u);
      const [dx, dy] = loop(0.5 * u + 0.001);
      const size = ramp(p, 0.16, 0.32) * (1 - ramp(p, 0.45, 0.62));
      if (size)
        bird(
          c,
          bx,
          by - 10,
          0.56 * size,
          Math.atan2(dy - by, dx - bx),
          sin(4 * time + u * 10),
          false,
          true,
        );
    }
  }
  c.restore();
}
let plate: HTMLCanvasElement | undefined;
function drawMap(c: Brush) {
  c.scale(2, 2);
  const map = new Path2D(
    "M47 96L268 51 527 91 749 52 749 400 527 451 268 411 47 453Z",
  );
  c.shadowColor = "#65351644";
  c.shadowBlur = 16;
  c.shadowOffsetY = 12;
  c.fillStyle = paper;
  c.fill(map);
  c.shadowColor = "transparent";
  c.clip(map);
  const grad = c.createLinearGradient(47, 0, 749, 0);
  ["#ffedc9", "#fff8e1", "#e5b680", "#fff3cf", "#f8dbab", "#fff5da"].forEach(
    (x, i) => grad.addColorStop([0, 0.312, 0.316, 0.682, 0.686, 1][i], x),
  );
  c.fillStyle = grad;
  c.fillRect(0, 0, 800, 504);
  for (let j = 0; j < 56; j++) {
    c.beginPath();
    for (let i = 0; i <= 100; i++) {
      const angle = (tau * i) / 100,
        r = 35 + j * 8 + 22 * sin(3 * angle + j * 0.14) + 11 * sin(angle * 6);
      c.lineTo(221 + 1.55 * r * cos(angle), 45 + r * sin(angle));
    }
    c.strokeStyle = j % 5 ? "#99531450" : "#99531488";
    c.lineWidth = 0.8;
    c.stroke();
  }
  const river = new Path2D("M442 0 C246 155 570 136 413 261 S408 330 364 510");
  c.lineWidth = 43;
  c.strokeStyle = paper;
  c.stroke(river);
  c.lineWidth = 36;
  c.strokeStyle = "#79998d";
  c.stroke(river);
  // Etched currents, broken along the banks. All of this stays on the cached plate.
  for (const dx of [-14, -9, -4, 2, 8, 14]) {
    c.save();
    c.translate(dx, 0);
    c.setLineDash([14 + dx * 0.32, 8, 4, 17]);
    c.lineDashOffset = dx * 7;
    stroke(c, river, dx % 2 ? "#39564c94" : "#fff8deaa", 1.25);
    c.restore();
  }
  const trail = new Path2D(
    "M49 386Q140 335 118 267T150 152L322 42 M526 55Q529 137 611 148T695 268L609 383 614 447 M80 42L150 152Q212 186 235 304T345 428 M611 148Q537 252 535 352L609 383",
  );
  stroke(c, trail, "#fffae4bb", 5);
  c.setLineDash([6, 4]);
  stroke(c, trail, "#8e552f99", 1.5);
  c.setLineDash([]);
  const fir = new Path2D("M0 -17L-5 -8H-3L-7 -2H7L3 -8H5Z");
  const shade = new Path2D("M0 -17V-2H7L3 -8H5Z");
  for (const [x, y] of [
    [91, 146],
    [197, 376],
    [313, 187],
    [541, 400],
    [646, 118],
    [694, 356],
  ]) {
    for (let i = 0; i < 17; i++) {
      c.save();
      c.translate(x + 30 * sin(i * 2.31) + i * 0.4, y - 21 + i * 2.9);
      const s = 0.63 + 0.42 * sin(i * 3.7);
      c.scale(s, s);
      c.fillStyle = "#869578";
      c.fill(fir);
      c.fillStyle = "#445c43";
      c.fill(shade);
      c.fillRect(-1, -2, 2, 4);
      c.restore();
    }
  }
  for (const [x, y] of [
    [143, 159],
    [237, 320],
    [604, 155],
    [539, 346],
    [116, 321],
    [685, 210],
  ]) {
    for (let i = 0; i < 9; i++) {
      c.save();
      c.translate(x + 17 * (i % 3), y + Math.floor(i / 3) * 13);
      c.rotate(-0.4 + sin(i * 5) * 0.35);
      c.fillStyle = "#90552db0";
      c.fillRect(-5, -4, 9 + (i % 5), 7);
      c.fillStyle = "#63331c95";
      c.fillRect(-5, -4, 9 + (i % 5), 3);
      c.restore();
    }
  }
}
