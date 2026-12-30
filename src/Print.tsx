import { useRef, useState } from "react";
import { ids, type Lang, content } from "./content/portfolio";
import { director } from "./content/director";
import { trace, untangle, palette, type Trace, type Point } from "./journey";

const { sin, cos, PI } = Math;
function weave(record: Trace) {
  // A deterministic seed means a replay of the same choices makes the same plate.
  let state = 17;
  for (const c of JSON.stringify(record))
    state = (Math.imul(state, 31) + c.charCodeAt(0)) >>> 0;
  const serial = state.toString(16).padStart(8, "0").toUpperCase();
  const rand = () =>
    (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const colors = Array.from(new Set([...record.visits, ...ids])).map(
    (id) => palette[ids.indexOf(id)],
  );
  const phase = rand() * 2 * PI,
    lobes = 3 + record.curve,
    twist = 2 + Math.floor(rand() * 3);
  const points: Point[] = Array.from({ length: 12 }, (_, i) => {
    const t = (2 * PI * ((i * 5) % 12)) / 12 + phase;
    const r = 0.65 + rand() * 0.35;
    return [r * cos(t), r * sin(t)];
  });
  const tour = untangle(points);
  let left = Infinity,
    top = Infinity,
    right = -Infinity,
    bottom = -Infinity;
  const paths = Array.from({ length: 92 }, (_, i) => {
    const u = i / 91;
    let d = "";
    for (let j = 0; j < 216; j++) {
      const a = j / 18,
        k = Math.floor(a),
        f = a - k,
        t = (a * PI) / 6;
      // Periodic Catmull-Rom spline through the tour.
      const sample = (idx: number) => tour[(k + idx + 12) % 12];
      const pos = (axis: number) => {
        const p = sample(-1)[axis],
          q = sample(0)[axis],
          r = sample(1)[axis],
          s = sample(2)[axis];
        return (
          q +
          0.5 *
            f *
            (r -
              p +
              f * (2 * p - 5 * q + 4 * r - s + f * (3 * (q - r) + s - p)))
        );
      };
      const angle = lobes * t + phase + u * 3.7;
      const radius = 156 + 44 * cos(angle) + 20 * sin(t * twist + u * PI);
      const x = 360 + 1.34 * radius * pos(0) + 54 * sin(angle + u);
      const y = 300 + radius * pos(1) + 54 * cos(angle + u * 1.4);
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
      d += (j ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d + "Z";
  });
  const scale = Math.min(638 / (right - left), 445 / (bottom - top));
  const fit =
    "translate(360 289) scale(" +
    scale +
    ") translate(" +
    -(left + right) / 2 +
    " " +
    -(top + bottom) / 2 +
    ")";
  return { serial, paths, colors, fit };
}

function Plate({ record, lang }: { record: Trace; lang: Lang }) {
  const [{ serial, paths, colors, fit }] = useState(() => weave(record));
  const ref = useRef<SVGSVGElement>(null);
  const t = director[lang];
  function save() {
    const svg = ref.current!.cloneNode(true) as SVGSVGElement;
    svg.removeAttribute("class");
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(svg)], {
        type: "image/svg+xml;charset=utf-8",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "anh-khoa-thread-" + serial + ".svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  const route = record.visits
    .map((id) => ["NCO", "XAI", "NLP", "FieldMate", "SciRead"][ids.indexOf(id)])
    .join("  /  ");
  return (
    <>
      <svg
        ref={ref}
        role="img"
        aria-label={t.print}
        className="print"
        width="720"
        height="690"
        viewBox="0 0 720 690"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="prism" x1="0" y1="0" x2=".92" y2="1">
            {colors.map((c, i) => (
              <stop key={i} offset={i / 4} stopColor={c} />
            ))}
          </linearGradient>
        </defs>
        <rect width="720" height="690" fill="#0b1324" stroke="none" />
        <g transform={fit} fill="none" stroke="url(#prism)" strokeWidth="1">
          {paths.map((d, i) => (
            <path
              key={i}
              pathLength="1"
              d={d}
              opacity={i % 9 ? 0.54 : 1}
              strokeWidth={i % 9 ? 0.82 : 1.6}
            />
          ))}
        </g>
        <g stroke="none" fill="#ffb29e" fontSize="16" fontFamily="monospace">
          <text x="32" y="39">
            ANH KHOA
          </text>
          <text x="688" y="39" textAnchor="end">
            № {serial}
          </text>
          <text
            x="360"
            y="576"
            fontFamily="Georgia, serif"
            fontSize="53"
            fontStyle="italic"
            textAnchor="middle"
          >
            The Thread
          </text>
          <text
            x="360"
            y="615"
            fill="#eef2ff"
            fontFamily="Georgia, serif"
            fontSize="19"
            textAnchor="middle"
          >
            {t.print}
          </text>
          <text x="360" y="656" fill="#bbcdf5" textAnchor="middle">
            {route || content[lang].curves[record.curve]}
          </text>
        </g>
      </svg>
      <button className="action" onClick={save}>
        {t.save} ↓
      </button>
    </>
  );
}

export function Signature({
  lang,
  restart,
}: {
  lang: Lang;
  restart: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [record, setRecord] = useState<Trace>();
  const t = director[lang];
  return (
    <div className="signature">
      <button
        className="reveal"
        aria-haspopup="dialog"
        onClick={() => {
          setRecord(structuredClone(trace));
          modal.current?.showModal();
        }}
      >
        <svg className="seal" viewBox="0 0 400 330" aria-hidden="true">
          <defs>
            <linearGradient id="silk" x1=".05" y1=".72" x2=".86" y2=".08">
              <stop stopColor="#86abff" />
              <stop offset=".48" stopColor="#c199ff" />
              <stop offset="1" stopColor="#ffad91" />
            </linearGradient>
          </defs>
          <g
            stroke="url(#silk)"
            fill="none"
            transform="translate(200 165) rotate(-22)"
          >
            {Array.from({ length: 64 }, (_, i) => (
              <ellipse
                key={i}
                rx={157 - i * 0.62}
                ry={32 + i * 0.94}
                opacity={i % 9 ? 0.53 : 1}
                strokeWidth=".85"
                transform={
                  "rotate(" +
                  i * 2.65 +
                  ") translate(" +
                  32 * sin(i / 10) +
                  " 0)"
                }
              />
            ))}
          </g>
        </svg>
        <span>{t.discover} ↗</span>
      </button>
      <dialog
        ref={modal}
        aria-label={t.title}
        onClose={() => setRecord(undefined)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="print-view">
          <button
            className="control close"
            aria-label={content[lang].close}
            onClick={() => modal.current?.close()}
          >
            ×
          </button>
          {record && <Plate record={record} lang={lang} />}
          <p>{t.summary}</p>
          <button
            className="link"
            onClick={() => {
              modal.current?.close();
              restart();
            }}
          >
            {t.restart} ↺
          </button>
        </div>
      </dialog>
    </div>
  );
}
