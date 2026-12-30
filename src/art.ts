export function draw(c: HTMLCanvasElement, mode: number) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const { sin, cos, PI } = Math;
  const w = Math.min(
    2000,
    Math.round(c.clientWidth * Math.min(devicePixelRatio, 2)),
  );
  c.width = w;
  c.height = w / 1.2;
  ctx.scale(w / 960, w / 960);
  ctx.translate(480, 400);
  ctx.rotate(-0.31);
  const point = (t: number, u: number) => {
    const a = 2 + (0.9 + 0.48 * u) * cos(3 * t + 0.5 * u),
      x = a * cos(2 * t),
      y = a * sin(2 * t),
      z = sin(3 * t + 0.5 * u);
    if (mode === 1)
      return [350 * cos(t), 160 * sin(2 * t + u * 0.9) + 55 * u, cos(t)];
    if (mode === 2)
      return [
        310 * sin(3 * t + 0.2 * u),
        236 * sin(2 * t + 0.52 * u),
        cos(3 * t),
      ];
    return [x * 112 + 28 * u * z, y * 103 + 70 * z + 34 * u, z];
  };
  const colors = ["#689cff", "#969aff", "#e2aeed", "#ff9677", "#ffce9b"];
  const strips = [];
  for (let i = 0; i < 240; i++) {
    const t = (i * PI) / 120;
    strips.push([t, point(t, 0)[2]]);
  }
  strips.sort((a, b) => a[1] - b[1]);
  for (const [t, z] of strips) {
    const end = t + PI / 120;
    const [, y] = point(t, 0);
    const tone = Math.min(
      3.999,
      Math.max(0, 2 - (1.38 * y) / 300 + 0.86 * z + 0.42 * sin(5 * t)),
    );
    const n = Math.floor(tone),
      mix = tone - n;
    const rgb = [1, 3, 5].map((k) =>
      Math.round(
        parseInt(colors[n].slice(k, k + 2), 16) * (1 - mix) +
          parseInt(colors[n + 1].slice(k, k + 2), 16) * mix,
      ),
    );
    ctx.strokeStyle = "rgb(" + rgb + ")";
    for (let j = 0; j <= 96; j++) {
      const u = j / 48 - 1;
      ctx.globalAlpha =
        (0.34 + 0.18 * z + 0.19 * Math.cos(u * 4 + t * 3)) *
        (0.92 + 0.08 * cos(j * 2));
      ctx.lineWidth = j % 12 === 0 ? 1.55 : 0.86;
      if (j === 0 || j === 96) ctx.globalAlpha = 0.88;
      ctx.beginPath();
      for (let k = 0; k <= 3; k++) {
        const p = point(t + ((end - t) * k) / 3, u);
        ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();
    }
  }
}
