import { useLayoutEffect, useRef } from "react";
import { draw } from "./art";
import { content, results, type Lang, type Chapter } from "./content/portfolio";

export function Curve({ mode, label }: { mode: number; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const el = canvas.current!;
    let width = el.clientWidth,
      timer: number;
    draw(el, mode);
    const observer = new ResizeObserver(() => {
      if (width === el.clientWidth) return;
      width = el.clientWidth;
      clearTimeout(timer);
      timer = window.setTimeout(() => draw(el, mode), 100);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [mode]);
  return (
    <figure className="art">
      <canvas ref={canvas} role="img" aria-label={label} />
    </figure>
  );
}

const points = [
  [64, 100],
  [123, 84],
  [173, 135],
  [223, 81],
  [282, 57],
  [360, 90],
  [423, 70],
  [450, 151],
  [393, 175],
  [439, 247],
  [391, 305],
  [336, 280],
  [291, 340],
  [223, 290],
  [162, 324],
  [107, 277],
  [58, 245],
  [116, 204],
  [208, 213],
  [126, 167],
];
const nodes = [
  [65, 90],
  [100, 150],
  [54, 218],
  [80, 303],
  [280, 196],
  [444, 83],
  [493, 160],
  [464, 248],
  [430, 313],
];
const accents = ["#abcaff", "#cfb0ff", "#ffab94"];
const percent = (n: number, lang: Lang) =>
  n.toLocaleString(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + "%";

function Tour({ lang }: { lang: Lang }) {
  return (
    <>
      <svg
        viewBox="0 0 560 320"
        role="img"
        aria-label={content[lang].chapters.nco.description}
      >
        <g transform="translate(55 -19) scale(.9)">
          {points.map(([x, y], i) => (
            <path
              key={i}
              opacity=".2"
              d={"M" + x + " " + y + "L" + points[(i + 3) % 20]}
            />
          ))}
          <polygon
            className="trace"
            pathLength="1"
            strokeWidth="2.6"
            points={points.join(" ")}
          />
          {points.map(([x, y], i) => (
            <g key={i} transform={"translate(" + x + " " + y + ")"}>
              <circle
                r="5"
                stroke="none"
                fill="#ffab94"
                style={{
                  transform:
                    "translate(calc(" +
                    Math.round(Math.cos(i * 4) * 38) +
                    "px * (1 - var(--phase))),calc(" +
                    Math.round(Math.sin(i * 4) * 38) +
                    "px * (1 - var(--phase))))",
                }}
              />
            </g>
          ))}
        </g>
      </svg>
      <div className="barplot">
        {results.nco.map((n, i) => (
          <div key={n}>
            <span>{i ? "GCN" : content[lang].distance}</span>
            <i
              style={{
                width: (n / 3.5) * 100 + "%",
                background: i ? "var(--rose)" : "var(--blue)",
              }}
            />
            <span>{percent(n, lang)}</span>
          </div>
        ))}
      </div>
    </>
  );
}
function Digits({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <svg viewBox="0 0 560 154" aria-hidden="true">
        <g
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#ffab94"
        >
          <path
            id="digit"
            d="M212 48Q212 27 236 27T260 48C260 71 210 68 210 94Q210 114 236 114T262 94C262 68 212 71 212 48Z"
          />
          <use href="#digit" className="shift" stroke="#8cc8ff" />
        </g>
      </svg>
      <table className="accuracy" aria-label={t.chapters.xai.description}>
        <thead>
          <tr>
            <th scope="col">ERM CNN</th>
            <th scope="col">p = {lang === "vi" ? "0,50" : "0.50"}</th>
            <td />
            <th scope="col">p = {lang === "vi" ? "0,95" : "0.95"}</th>
          </tr>
        </thead>
        <tbody>
          {results.xai.map(([a, b], i) => (
            <tr key={b} style={{ color: accents[i] }}>
              <th scope="row">{t.xaiLabels[i]}</th>
              <td>{percent(a, lang)}</td>
              <td>
                <svg viewBox="0 0 108 40" aria-hidden="true">
                  <path
                    className="trace"
                    pathLength="1"
                    d={"M4 9l100 " + (a - b) * 2}
                    strokeWidth="2.5"
                  />
                </svg>
              </td>
              <td>{percent(b, lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
function Network({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label={t.chapters.nlp.description}
    >
      {nodes.map(([x, y], i) => {
        if (i === 4) return null;
        const d =
          i < 4
            ? "M" + x + " " + y + " Q280 " + y + " 280 196"
            : "M280 196 Q280 " + y + " " + x + " " + y;
        return (
          <g key={i}>
            <path className="trace" d={d} pathLength="1" strokeWidth="2" />
            <path
              className="signal"
              d={d}
              pathLength="1"
              stroke="#ffab94"
              strokeDasharray=".006 1"
              strokeWidth="7"
              strokeLinecap="round"
              style={{
                strokeDashoffset:
                  "calc(-1 * clamp(0, var(--phase) * 2 - " +
                  (i < 4 ? 0 : 1) +
                  ", 1))",
              }}
            />
          </g>
        );
      })}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 4 ? 40 : 17} fill="#101c31" />
          <circle
            cx={x}
            cy={y}
            r={i === 4 ? 15 : 5}
            fill="#ffab94"
            stroke="none"
          />
        </g>
      ))}
      {t.network.map((item, i) => (
        <text
          key={item}
          x={[28, 280, 532][i]}
          y="378"
          textAnchor={(["start", "middle", "end"] as const)[i]}
        >
          {item}
        </text>
      ))}
    </svg>
  );
}
const contours = Array.from({ length: 38 }, (_, i) => {
  let d = "";
  for (let k = 0; k <= 120; k++) {
    const t = (k * Math.PI) / 60,
      r =
        (10 + i * 11) *
        (1 + 0.21 * Math.cos(3 * t + i * 0.018) + 0.06 * Math.sin(6 * t));
    d +=
      (k ? "L" : "M") +
      Math.round(330 + 1.46 * r * Math.cos(t)) +
      " " +
      Math.round(145 + r * Math.sin(t));
  }
  return d + "Z";
});
export function Graphic({ id, lang }: { id: Chapter; lang: Lang }) {
  const chapter = content[lang].chapters[id];
  return (
    <figure className={"visual " + id}>
      <svg
        className="tether"
        viewBox="0 0 100 50"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={"M0 25C33 " + i * 6 + " 60 " + (48 - i * 6) + " 100 25"}
            strokeWidth={i === 4 ? 0.85 : 0.42}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <circle cx="99" cy="25" r="1.8" fill="currentColor" stroke="none" />
      </svg>
      {id === "nco" ? (
        <Tour lang={lang} />
      ) : id === "xai" ? (
        <Digits lang={lang} />
      ) : id === "nlp" ? (
        <Network lang={lang} />
      ) : (
        <div className="plate">
          {id === "fieldmate" ? (
            <svg viewBox="0 0 560 420" aria-hidden="true">
              {contours.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  strokeWidth=".9"
                  opacity={i % 5 ? 0.6 : 1}
                />
              ))}
            </svg>
          ) : (
            <div className="paper" />
          )}
          <img
            loading="lazy"
            src={
              id === "sciread"
                ? "/images/assistant.png"
                : "/images/fieldmate.png"
            }
            alt={chapter.description}
          />
        </div>
      )}
      <figcaption>{chapter.caption}</figcaption>
    </figure>
  );
}
