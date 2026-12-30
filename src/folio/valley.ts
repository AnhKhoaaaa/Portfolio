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
// Each panel shares two postmarks and a single sheet of cartography.
function atlas(c: Brush, time: number, stage: number, p: number) {
  const a = ramp(stage, 0, 1),
    b = ramp(stage, 1, 2),
    d = ramp(stage, 2, 3);
  const u = (time % 7) / 7;
  c.save();
  c.globalAlpha = 1 - ramp(p, 0, 0.34);
  c.translate(400, 260);
  c.rotate(-0.05 * (1 - d));
  c.translate(-400, -260);
  c.save();
  c.globalAlpha *= 1 - d;
  if (!plate) {
    plate = document.createElement("canvas");
    plate.width = 1600;
    plate.height = 1008;
    drawMap(plate.getContext("2d")!);
  }
  c.drawImage(plate, 0, 0, 800, 504);
  c.restore();
  const route = (s: number, short: boolean): XY => {
    const [x, y] = loop(s);
    return [
      mix(104 + s * 592, x, d),
      mix(268 - (short ? -48 : 147) * sin(PI * s) + 19 * sin(tau * s), y, d),
    ];
  };
  function trace(short: boolean, prog: number, color: string, width: number) {
    const points: XY[] = [];
    for (let i = 0; i <= 90; i++) points.push(route((i * prog) / 90, short));
    line(c, points, color, width);
  }
  const shipment = (x: number, y: number, size: number) => {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    c.rotate(-0.1 + 0.05 * sin(time * 2));
    c.shadowColor = "#562f0066";
    c.shadowBlur = 8;
    c.shadowOffsetY = 6;
    c.fillStyle = paper;
    c.fillRect(-53, -33, 106, 66);
    c.shadowColor = "transparent";
    c.strokeStyle = coffee;
    c.lineWidth = 2;
    c.strokeRect(-53, -33, 106, 66);
    line(
      c,
      [
        [-53, 33],
        [0, -6],
        [53, 33],
      ],
      coffee,
      1,
    );
    line(
      c,
      [
        [-53, -33],
        [0, 9],
        [53, -33],
      ],
      rust,
      2,
    );
    dot(c, 0, 8, 10, rust);
    dot(c, 0, 8, 6, apricot);
    c.restore();
  };
  c.setLineDash([9, 8]);
  trace(false, 1, coffee, 3);
  c.setLineDash([]);
  if (a > 0 && d < 1) trace(true, a, rust, 4 * (1 - d));
  for (const x of [104, 696]) {
    dot(c, x, 268, 23, coffee);
    dot(c, x, 268, 19, paper);
    dot(c, x, 268, 13, rust);
    for (let j = 0; j < 28; j++)
      dot(
        c,
        x + 30 * cos((j * tau) / 28),
        268 + 30 * sin((j * tau) / 28),
        1.6,
        coffee,
      );
  }
  if (stage < 1.99) {
    c.save();
    c.globalAlpha *= 1 - b;
    const x = mix(104, 415, a),
      y = mix(268, 311, a);
    c.translate(x, y);
    const radius = 84 + 5 * sin(time * 3);
    line(
      c,
      [
        [58, 58],
        [113, 113],
      ],
      coffee,
      15,
    );
    dot(c, 0, 0, radius, coffee);
    dot(c, 0, 0, radius - 6, paper);
    dot(c, 0, 0, radius - 10, apricot);
    if (a < 0.5) shipment(0, 0, 1.13);
    else {
      c.rotate(-0.45);
      for (let j = -7; j <= 7; j++) {
        c.fillStyle = coffee;
        c.fillRect(j * 9, -25, 7, 50);
      }
      line(
        c,
        [
          [-73, 0],
          [73, 0],
        ],
        paper,
        3,
      );
    }
    c.restore();
  }
  if (b > 0) {
    const progress = mix(ramp(u, 0, 0.79), u, d);
    trace(false, progress, rust, 4);
    shipment(...route(progress, false), 0.57 * b);
    if (d < 1) {
      const fast = ramp(u, 0, 0.7);
      const [x, y] = route(fast, true);
      shipment(x, y, 0.57 * b * (1 - d));
      if (fast === 1) {
        dot(c, x + 40, y + 48, 16, rust);
        line(
          c,
          [
            [x + 31, y + 48],
            [x + 39, y + 55],
            [x + 49, y + 40],
          ],
          paper,
          3,
        );
      }
    }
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
  stage: number,
  p: number,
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
  if (p < 0.34) atlas(c, time, stage, p);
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
  c.setLineDash([16, 26]);
  c.lineDashOffset = -8;
  c.lineWidth = 2;
  c.strokeStyle = paper;
  c.stroke(river);
  c.setLineDash([]);
  c.lineDashOffset = 0;
  for (let i = 0; i < 38; i++) {
    const x = 95 + ((i * 131) % 618),
      y = 100 + ((i * 87) % 293);
    if (Math.abs(x - 400) < 110) continue;
    c.fillStyle = "#80542e88";
    c.fillRect(x, y, 7 + (i % 9), 9);
    c.fillRect(x + 11, y + 14, 6, 8);
  }
}
