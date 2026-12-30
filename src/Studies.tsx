import { useRef, useState } from "react";
import { content, results, type Lang, type Chapter } from "./content/portfolio";
import { director } from "./content/director";
import { trace, remember, untangle, lengthOf, type Point } from "./journey";

const cities: Point[] = [
  [36, 116],
  [223, 54],
  [142, 184],
  [392, 95],
  [87, 48],
  [319, 208],
  [245, 150],
  [64, 224],
  [349, 34],
  [176, 106],
];
const number = (n: number, lang: Lang) =>
  n.toLocaleString(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function TourLab({ lang }: { lang: Lang }) {
  const [order, setOrder] = useState<number[]>(trace.route);
  const [solved, solve] = useState(trace.optimized);
  const t = director[lang];
  const points = order.map((i) => cities[i]),
    full = points.length === cities.length;
  const best = solved ? untangle(points) : [];
  function change(next: number[], opt = false) {
    setOrder(next);
    solve(opt);
    trace.route = next;
    trace.optimized = opt;
  }
  const line = points.concat(full ? [points[0]] : []).join(" ");
  return (
    <>
      <p>{t.route}</p>
      <div className="map">
        <svg viewBox="0 0 430 260" aria-hidden="true">
          <polyline
            points={line}
            stroke={solved ? "#8790ab" : "#abcbff"}
            strokeDasharray={solved ? "4 4" : "none"}
            strokeWidth="2"
          />
          {solved && (
            <polygon
              className="finish"
              pathLength="1"
              points={best.join(" ")}
              stroke="#ffaf90"
              strokeWidth="2.5"
            />
          )}
        </svg>
        {cities.map(([x, y], i) => (
          <button
            key={i}
            aria-pressed={order.includes(i)}
            onClick={() => {
              if (!order.includes(i)) change([...order, i]);
            }}
            style={{ left: x / 4.3 + "%", top: y / 2.6 + "%" }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <output aria-live="polite">
        {full
          ? t.length + " · " + number(lengthOf(points), lang)
          : order.length + " / " + cities.length}
        {solved && (
          <strong>
            {" "}
            · {t.after} · {number(lengthOf(best), lang)}
          </strong>
        )}
      </output>
      <div className="actions">
        {full ? (
          <button
            className="action"
            disabled={solved}
            onClick={() => change(order, true)}
          >
            {t.optimize}
          </button>
        ) : (
          <button
            className="action"
            onClick={() =>
              change(
                order.concat(
                  cities.map((_, i) => i).filter((i) => !order.includes(i)),
                ),
              )
            }
          >
            {t.closeTour}
          </button>
        )}
        <button
          className="link"
          disabled={!order.length}
          onClick={() => change(solved ? order : order.slice(0, -1))}
        >
          {t.undo}
        </button>
        <button className="link" onClick={() => change([])}>
          {t.reset}
        </button>
      </div>
    </>
  );
}

function ColorLab({ lang }: { lang: Lang }) {
  const [blue, swap] = useState(trace.dye % 2 === 1);
  const [index, pick] = useState(Math.floor(trace.dye / 2));
  const [p, rate] = results.flip[index];
  const t = director[lang];
  return (
    <>
      <p>{t.colorHelp}</p>
      <div className="compare">
        <div className="color-example">
          <div
            className="eight"
            style={{ color: blue ? "#90c3ff" : "#ff9977" }}
          >
            8
          </div>
          <p className="credit">{t.exampleDigit}</p>
          <button
            className="link"
            onClick={() => {
              trace.dye = index * 2 + Number(!blue);
              swap(!blue);
            }}
          >
            {t.dye} ⇄
          </button>
        </div>
        <div className="color-results">
          <p>{t.flip}</p>
          <output aria-label={t.flip} aria-live="polite">
            {number(rate, lang)}%
          </output>
          <div className="bars" aria-hidden="true">
            {results.flip.map(([, n], i) => (
              <i
                key={n}
                className={i === index ? "lit" : ""}
                style={{ height: (n / 15) * 100 + "%" }}
              />
            ))}
          </div>
          <label>
            {t.training}{" "}
            <span className="correlation-value">p = {number(p, lang)}</span>
            <input
              type="range"
              min="0"
              max={results.flip.length - 1}
              value={index}
              aria-valuetext={number(p, lang)}
              onChange={(e) => {
                const i = Number(e.target.value);
                trace.dye = i * 2 + Number(blue);
                pick(i);
              }}
            />
          </label>
        </div>
      </div>
      <p className="credit">ERM CNN · Colored MNIST — {t.flipHelp}</p>
    </>
  );
}

export function Journal({ lang, id }: { lang: Lang; id: Chapter }) {
  const modal = useRef<HTMLDialogElement>(null);
  const t = director[lang],
    [term, note] = t.notes[id];
  const title = id === "nco" ? t.lab : t.swap;
  const interactive = id === "nco" || id === "xai";
  return (
    <div className="journal">
      {interactive && (
        <>
          <button
            className="link try"
            aria-haspopup="dialog"
            onClick={() => {
              remember(id === "nco" ? 0 : 1);
              modal.current?.showModal();
            }}
          >
            {title} ↗
          </button>
          <dialog
            ref={modal}
            aria-label={title}
            onClick={(e) => {
              if (e.target === modal.current) modal.current.close();
            }}
          >
            <div className="experiment">
              <button
                className="control close"
                aria-label={content[lang].close}
                onClick={() => modal.current?.close()}
              >
                ×
              </button>
              <h4>{title}</h4>
              {id === "nco" ? (
                <TourLab lang={lang} />
              ) : (
                <ColorLab lang={lang} />
              )}
            </div>
          </dialog>
        </>
      )}
      <details
        onToggle={(e) => {
          if (e.currentTarget.open && !trace.notes.includes(id))
            trace.notes.push(id);
        }}
      >
        <summary>{term}</summary>
        <p>{note}</p>
      </details>
    </div>
  );
}
