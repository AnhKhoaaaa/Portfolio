import { terraces } from "./terraces";
type Brush = CanvasRenderingContext2D;
type XY = [number, number];
const { cos, sin, PI, min, max } = Math,
  turn = PI * 2;
const coffee = "#562f00",
  dark = "#432305",
  paper = "#fffdf1",
  apricot = "#ffce99",
  fire = "#ff9644",
  rust = "#a33e11";
export const clamp = (x: number) => min(1, max(0, x));
const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t));
function path(c: Brush, s: string, fill: string, stroke = "", width = 1) {
  const p = new Path2D(s);
  if (fill) {
    c.fillStyle = fill;
    c.fill(p);
  }
  if (stroke) {
    c.lineWidth = width;
    c.strokeStyle = stroke;
    c.stroke(p);
  }
}
function dot(c: Brush, x: number, y: number, r: number, color: string) {
  c.beginPath();
  c.arc(x, y, r, 0, turn);
  c.fillStyle = color;
  c.fill();
}
function line(c: Brush, pts: XY[], ink: string, width = 1) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.lineWidth = width;
  c.strokeStyle = ink;
  c.stroke();
}
let plumage: HTMLCanvasElement | undefined;
function wing(c: Brush, flap: number, back: boolean) {
  c.save();
  c.scale(back ? 0.79 : 1, back ? -0.74 + flap * 0.23 : 1 + flap * 0.18);
  c.rotate(back ? -0.25 + 0.11 * flap : 0.08 * flap);
  // Only the wing transform changes. Keep the fine engraving at 3x resolution.
  if (!plumage) {
    plumage = document.createElement("canvas");
    plumage.width = 260 * 3;
    plumage.height = 200 * 3;
    const ink = plumage.getContext("2d")!;
    ink.scale(3, 3);
    ink.translate(210, 170);
    engraveWing(ink);
  }
  c.drawImage(plumage, -210, -170, 260, 200);
  c.restore();
}
function engraveWing(c: Brush) {
  path(
    c,
    "M26 0 Q10 -70 -28 -95 Q-71 -133 -174 -154 Q-116 -110 -72 -50 Q-42 -6 -18 3Z",
    dark,
  );
  for (let i = 0; i < 14; i++) {
    const u = i / 13;
    c.save();
    c.translate(-22 + 24 * u, -75 + 62 * u);
    c.rotate(-1.04 - 0.47 * u);
    const l = 170 - 99 * u + 5 * sin(i * 2);
    const shade = i % 4 === 1 ? coffee : dark;
    const feather =
      "M-9 6 Q-19 -" + l * 0.42 + " 0 -" + l + " Q14 -" + l * 0.4 + " 8 2 Z";
    path(c, feather, shade, apricot, 0.57);
    for (let j = 2; j < 28; j++) {
      const t = j / 28;
      line(
        c,
        [
          [0, -l * t * 0.86],
          [6 * sin(t * 3.1) + 1, -l * t * 0.86 - 8],
        ],
        i % 3 ? "#ffce9999" : "#fffdf1aa",
        0.61,
      );
    }
    line(
      c,
      [
        [0, 0],
        [0, -l * 0.87],
      ],
      apricot,
      0.65,
    );
    c.restore();
  }
  for (let k = 0; k < 4; k++)
    for (let i = 0; i < 9; i++) {
      c.save();
      c.translate(9 - 4.5 * k - (18 * i) / 8, -13 - i * 8.4 + 3 * k);
      c.rotate(-0.68 - k * 0.24);
      c.scale(1.14, 0.93 + i * 0.06);
      path(
        c,
        "M-6 0 Q-11 -15 -2 -32 Q9 -23 6 -6 Z",
        k === 0 ? fire : coffee,
        apricot,
        0.8,
      );
      line(
        c,
        [
          [0, -5],
          [0, -26],
        ],
        apricot,
        0.7,
      );
      c.restore();
    }
}
// Local wing coordinates keep the tail and head steady through the downstroke.
function bird(
  c: Brush,
  x: number,
  y: number,
  s: number,
  tilt: number,
  flap: number,
  mirror = false,
  letter = false,
) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(mirror ? -s : s, s);
  path(
    c,
    "M-17 -9 Q-86 -8 -173 -57 Q-133 -16 -79 -4 Q-151 9 -194 41 Q-99 13 -17 10Z",
    dark,
  );
  for (let i = 1; i < 9; i++) {
    line(
      c,
      [
        [-39, 0],
        [-94 - i * 3, -i * 3],
        [-144 - i * 2, -29 - i * 3],
      ],
      apricot,
      0.64,
    );
    line(
      c,
      [
        [-45, 3],
        [-109, 4 + i],
        [-152 - i * 3, 18 + i * 2],
      ],
      apricot,
      0.64,
    );
  }
  wing(c, flap, true);
  path(
    c,
    "M-83 1 Q-28 -16 28 -25 Q58 -44 81 -17 L113 -10 L80 -5 Q48 29 -10 13Z",
    dark,
  );
  path(c, "M-48 6 Q-8 9 27 -6 L67 -7 Q46 25 -6 14Z", paper, coffee, 1.2);
  path(c, "M24 -12 Q48 -23 68 -10 L45 3Z", fire);
  for (let j = 1; j < 11; j++)
    line(
      c,
      [
        [j * 4 - 33, 8],
        [j * 4 - 24, 13],
      ],
      coffee,
      0.5,
    );
  dot(c, 63, -18, 4, apricot);
  dot(c, 64, -18, 2, dark);
  wing(c, flap, false);
  if (letter) {
    c.save();
    c.translate(90, 1);
    c.rotate(0.13);
    path(c, "M-24 0 H24 V33 H-24 Z M-24 0 L0 19 L24 0", paper, coffee, 2);
    dot(c, 0, 18, 4, rust);
    c.restore();
  }
  c.restore();
}
function sun(c: Brush, x: number, y: number, r: number) {
  dot(c, x, y, r, fire);
  c.save();
  c.clip();
  for (let k = 0; k < 58; k++) {
    const v = k / 58;
    line(
      c,
      [
        [x - r, y - r + v * r * 2],
        [x + r, y - r + v * r * 2],
      ],
      apricot,
      0.28 + (v * v * r) / 53,
    );
  }
  c.restore();
}
function winds(
  c: Brush,
  x: number,
  y: number,
  scale: number,
  turns: number,
  t: number,
  progress: number,
) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.rotate(turns);
  for (let j = 0; j < 40; j++) {
    const u = j / 40,
      limit = clamp(1.12 - progress * 0.75 - u * 0.14);
    c.beginPath();
    for (let i = 0; i < 100 * limit; i++) {
      const a = (i / 99) * 4.32 + u * 0.68,
        r = 32 + i * 3.7 + u * 82;
      c.lineTo(
        cos(a) * r * 1.3,
        sin(a) * r * 0.77 + sin(a * 2 + t * 0.42 + u) * 15,
      );
    }
    c.strokeStyle = j % 7 === 0 ? "#9c4218a3" : "#a54c1970";
    c.lineWidth = j % 7 === 0 ? 1.12 : 0.56;
    c.stroke();
  }
  c.restore();
}
export function cover(c: Brush, w: number, h: number, time: number, p: number) {
  const phone = w < 760,
    s = phone ? min(w * 0.002, h * 0.00078) : min(w / 1320, h / 765);
  c.save();
  const drift = sin(time * 0.75);
  const x = phone ? w * 0.77 : w * 0.882,
    y = phone ? h * 0.167 : h * 0.3;
  const l = phone ? w * 0.211 : w * 0.142,
    v = phone ? h * 0.845 : h * 0.68;
  sun(c, x + s * 10, y - s * 29, s * 112);
  winds(c, l, v, s * (phone ? 0.58 : 0.96), 0.05, time, p);
  winds(c, x, y, s * (phone ? 0.57 : 0.77), PI - 0.26, time + 1.4, p);
  bird(
    c,
    l + s * (13 + 22 * drift) + p * w * 0.15,
    v + s * drift * 14 - p * h * 0.1,
    s * (phone ? 0.81 : 1.01),
    -0.63 + 0.08 * drift,
    sin(time * 2),
  );
  bird(
    c,
    x - s * 24 - p * w * 0.065,
    y + s * (26 - 15 * drift) - p * h * 0.31,
    s * 0.77,
    -0.55 + drift * 0.075,
    cos(time * 1.74),
    true,
  );
  if (!phone) {
    bird(
      c,
      w * 0.273 + s * 12 * drift,
      h * 0.225 - p * 170,
      s * 0.174,
      -0.23,
      cos(time * 2.4),
    );
    bird(
      c,
      w * 0.303 + s * 20 * drift,
      h * 0.184 - p * 184,
      s * 0.103,
      -0.34,
      sin(time * 3.1),
    );
  }
  c.restore();
}
function ridge(c: Brush, y: number, k: number, base: string, seed: number) {
  const fn = (x: number) =>
    y +
    sin(x * 0.013 + seed) * k * 0.31 +
    sin(x * 0.007 + seed * 2.3) * k * 0.49 +
    sin(x * 0.03) * k * 0.06 +
    sin(x * 0.21) * 1.6;
  const pts: XY[] = [];
  for (let i = -20; i < 845; i += 2) pts.push([i, fn(i)]);
  line(c, pts, coffee, 1.2);
  c.lineTo(844, 605);
  c.lineTo(-20, 605);
  c.fillStyle = base;
  c.fill();
  for (let i = -20; i < 850; i += 3.7) {
    const m = fn(i),
      len = 11 + 24 * (1 + sin(i * 1.4)) + (fn(i + 25) - m) * 0.7;
    line(
      c,
      [
        [i, m],
        [i - 4, m + len * 0.4],
        [i - 17, m + len],
      ],
      "#562f0070",
      0.68,
    );
  }
}
function house(c: Brush, x: number, y: number) {
  c.save();
  c.translate(x, y);
  path(c, "M-34 0 V-38 L-7 -61 L28 -48 V0 Z", paper, coffee, 2);
  path(c, "M-46 -35 L-9 -72 L43 -40 L25 -37 L-10 -59 L-30 -35 Z", coffee);
  path(c, "M-8 0 V-26 H5 V0 M13 -25 H22 V-15 H13 Z", coffee);
  for (let j = 0; j < 7; j++)
    line(
      c,
      [
        [-32, -j * 4],
        [-13, -j * 4],
      ],
      coffee,
      0.7,
    );
  c.restore();
}
export {
  bird,
  dot,
  line,
  sun,
  house,
  ridge,
  smooth,
  coffee,
  paper,
  rust,
  fire,
  apricot,
  dark,
};
export type { Brush, XY };

export function fields(c: Brush, w: number, h: number, time: number) {
  terraces(c, w, h, time);
}
export function passage(c: Brush, w: number, h: number, p: number) {
  const s = w / 900;
  for (let i = 0; i < 24; i++) {
    const points: XY[] = [];
    for (let j = 0; j <= 128; j++) {
      const u = j / 128,
        edge = (1 - u) * 0.02 + u * 0.96;
      if (edge > p * 1.38 - i * 0.013) break;
      points.push([
        u * w,
        h *
          (0.53 + 0.24 * sin(u * 7 + i * 0.036 + p * 2) + 0.2 * (i / 24 - 0.5)),
      ]);
    }
    if (points.length > 1)
      line(c, points, i % 5 ? "#99532461" : rust, i % 5 ? 0.53 : 1.2);
  }
  bird(
    c,
    w * (p * 1.18 - 0.08),
    h * (0.5 + 0.22 * sin(p * 9.5)),
    min(s * 0.185, h / 490),
    0.32 * cos(p * 9.5),
    sin(34 * p),
  );
}

export function signature(
  g: Brush,
  t: number,
  focusArm: number,
  embedded = false,
) {
  const acc = rust,
    ink = coffee;
  if (!embedded) {
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.clearRect(0, 0, 600, 135);
  }
  g.strokeStyle = acc;
  g.lineWidth = 1.8;
  const path = new Path2D(
    "M112 81 Q164 96 216 15 Q231 -3 210 92 M145 69 Q253 40 222 65 Q206 95 233 64 Q250 46 236 75 Q246 82 271 29 C288 -2 248 93 246 78 Q271 46 264 70 Q259 85 298 57 M294 70 Q349 -48 311 91 M359 22 Q304 72 317 56 Q345 106 371 24 Q357 44 349 78 Q374 46 367 73 Q367 81 390 62 C370 104 417 49 389 63 Q389 78 419 60 Q397 92 435 61 Q426 83 456 62 Q489 43 459 82 Q419 109 155 99",
  );
  g.setLineDash([2100 * t, 2000]);
  g.stroke(path);
  g.setLineDash([]);
  for (let j = 0; j < 4; j++) {
    g.lineWidth = focusArm === j ? 2.6 : 1;
    g.strokeStyle = focusArm === j ? acc : ink;
    g.beginPath();
    g.moveTo(301, 98);
    g.bezierCurveTo(301, 114, 75 + j * 150, 103, 75 + j * 150, 134);
    g.setLineDash([260 * smooth((t - 0.54) / 0.46), 900]);
    g.stroke();
    g.setLineDash([]);
  }
}
