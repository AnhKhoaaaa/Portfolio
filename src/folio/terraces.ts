import { coffee, rust, sun, line, dot, paper, apricot } from "./flight";
import type { Brush } from "./flight";
const { sin, cos, PI } = Math;
export function satellite(c: Brush, x: number, y: number, s: number) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.rotate(-0.26);
  c.fillStyle = coffee;
  c.fillRect(-100, -4, 200, 8);
  for (const dx of [-140, 41]) {
    c.fillStyle = "#463427";
    c.fillRect(dx, -24, 99, 48);
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 4; j++) {
        c.fillStyle = (i + j) % 3 ? "#966544" : "#c38957";
        c.fillRect(dx + 1 + i * 11, -23 + j * 12, 9, 10);
      }
  }
  c.fillStyle = coffee;
  c.fillRect(-28, -27, 56, 54);
  c.fillStyle = apricot;
  c.fillRect(-25, -24, 50, 48);
  for (let j = -22; j <= 22; j += 5)
    line(
      c,
      [
        [j, -23],
        [j, 23],
      ],
      rust,
      1,
    );
  c.beginPath();
  c.arc(0, 58, 35, PI, 2 * PI);
  c.fillStyle = coffee;
  c.fill();
  c.fillStyle = paper;
  c.beginPath();
  c.ellipse(0, 58, 35, 7, 0, 0, PI * 2);
  c.fill();
  line(
    c,
    [
      [-23, 58],
      [0, 78],
      [23, 58],
    ],
    coffee,
    2,
  );
  dot(c, 0, 78, 5, rust);
  c.restore();
}
export function terraces(c: Brush, w: number, h: number, t: number) {
  c.save();
  c.scale(w / 1200, h / 490);
  const x = 495 + 90 * sin(t * 0.39),
    y = 86 + 10 * cos(t * 0.55);
  const g = c.createLinearGradient(0, y, 0, 417);
  g.addColorStop(0, "#fff8dadd");
  g.addColorStop(1, "#fff8da27");
  c.beginPath();
  c.moveTo(x + 13, y + 52);
  c.lineTo(x + 320, 385);
  c.lineTo(x - 60, 410);
  c.closePath();
  c.fillStyle = g;
  c.fill();
  c.strokeStyle = paper;
  c.stroke();
  satellite(c, x, y, 0.77);
  c.restore();
}
export function drawTerraces(c: Brush, w: number, h: number) {
  c.save();
  c.scale(w / 1200, h / 490);
  sun(c, 864, 165, 94);
  for (let j = 0; j < 3; j++) {
    c.beginPath();
    c.moveTo(0, 490);
    for (let x = 0; x <= 1200; x += 2)
      c.lineTo(
        x,
        217 +
          j * 38 -
          41 * cos(x * 0.006 + j) -
          30 * sin(x * 0.012 + j * 3) +
          8 * sin(x * 0.037) +
          3 * cos(x * 0.19),
      );
    c.lineTo(1200, 490);
    c.fillStyle = ["#efb37b", "#d88c51", "#ad5930"][j];
    c.fill();
  }
  for (let j = 0; j < 8; j++) {
    const edge = (x: number) =>
      261 +
      j * 33 +
      sin(x * 0.006 + j * 0.38) * 36 +
      sin(x * 0.011 - j * 0.23) * 14;
    c.beginPath();
    c.moveTo(0, 500);
    for (let x = 0; x <= 1200; x += 3) c.lineTo(x, edge(x));
    c.lineTo(1200, 500);
    c.fillStyle = ["#ffce89", "#e19c4c", "#ffc379", "#e09340"][j % 4];
    c.fill();
    for (let k = 0; k < 8; k++) {
      c.beginPath();
      for (let x = 0; x <= 1200; x += 4) c.lineTo(x, edge(x) + k * 3.2);
      c.strokeStyle = k === 0 ? coffee : k % 2 ? "#fff3cd" : "#854320";
      c.lineWidth = k === 0 ? 3 : 0.8;
      c.stroke();
    }
    for (let x = 0; x < 1200; x += 7) {
      const y = edge(x),
        lean = 3 * sin(x * 0.03);
      line(
        c,
        [
          [x - 3, y - 6],
          [x, y],
          [x + lean, y - 11 - 4 * sin(x)],
        ],
        coffee,
        1,
      );
    }
  }
  for (let i = 0; i < 16; i++) {
    const x = 90 + 26 * i,
      y = 215 + 32 * sin(x * 0.006);
    c.fillStyle = coffee;
    c.fillRect(x, y - 24, 3, 53);
    for (let j = 0; j < 19; j++)
      dot(
        c,
        x + 11 * cos(j * 5 + i),
        y - 30 + 15 * sin(j * 3) - 14 * cos(i),
        6 + (j % 5),
        j % 4 ? "#70401b" : "#a75a25",
      );
  }
  c.translate(361, 254);
  const shape = (d: string, fill: string) => {
    const path = new Path2D(d);
    c.fillStyle = fill;
    c.fill(path);
    c.strokeStyle = coffee;
    c.lineWidth = 2;
    c.stroke(path);
  };
  for (let j = -72; j < 81; j += 24) c.fillRect(j, -5, 4, 49);
  shape("M-78 0V-57L-32 -96 82 -55V0Z", paper);
  shape("M-78 0V-57L-32 -96 4 -55V0Z", apricot);
  for (let j = 10; j < 81; j += 18) {
    c.fillStyle = coffee;
    c.fillRect(j, -44, 10, 35);
  }
  shape("M-99 -45L-36 -105 67 -105 110 -46 4 -46 -36 -90 -80 -45Z", rust);
  for (let j = -30; j < 66; j += 5)
    line(
      c,
      [
        [j, -103],
        [j + 38, -49],
      ],
      apricot,
      0.85,
    );
  shape("M-52 0V-38H-26V0Z", coffee);
  for (let j = 0; j < 6; j++)
    line(
      c,
      [
        [-56 - j * 4, j * 6],
        [-24 - j * 4, j * 6],
      ],
      coffee,
      4,
    );

  c.restore();
}
