import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { notes } from "./copy";
import { fieldLinks, results } from "../content/portfolio";
import { Art } from "./art";
import { nodes, start } from "./route";
type Props = { vi: boolean; stop: boolean };
const measure = (route: number[]) =>
  route.reduce((sum, i, j) => {
    const p = nodes[i],
      q = nodes[route[(j + 1) % route.length]];
    return sum + Math.hypot((p[0] - q[0]) * 1.8, p[1] - q[1]);
  }, 0);
function next(route: number[]) {
  let best = route,
    length = measure(route);
  for (let i = 1; i < route.length - 1; i++)
    for (let j = i + 1; j < route.length; j++) {
      const order = route
        .slice(0, i)
        .concat(route.slice(i, j + 1).reverse(), route.slice(j + 1));
      const d = measure(order);
      if (d < length - 0.0001) {
        best = order;
        length = d;
      }
    }
  return best;
}
export function Lab({ vi, stop }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [active, observe] = useState(false);
  const [route, set] = useState(start),
    [base, save] = useState(start),
    [demo, auto] = useState(true),
    [run, play] = useState(false);
  const full = route.length === 10,
    improved = full ? next(route) : route,
    done = full && improved === route;
  const [cut, highlight] = useState<number[] | null>(null);
  const moving = active && full && (demo || run) && !stop;
  const preview = moving && !done && cut === route;
  useEffect(() => {
    const lab = box.current!;
    let inView = false;
    function sync() {
      observe(inView && !lab.closest("[data-covered]"));
    }
    const watch = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: 0.25 },
    );
    watch.observe(lab);
    const watcher = new MutationObserver(sync);
    watcher.observe(lab.closest(".arrival")!, {
      attributes: true,
      attributeFilter: ["data-covered"],
    });
    return () => {
      watcher.disconnect();
      watch.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!moving) return;
    const show = !done ? setTimeout(() => highlight(route), 950) : undefined;
    const id = setTimeout(
      () => {
        if (done) {
          if (demo) set(start);
          else play(false);
        } else set(next(route));
      },
      done ? 3400 : 1650,
    );
    return () => {
      clearTimeout(id);
      clearTimeout(show);
    };
  }, [moving, route, done, demo]);
  function choose(n: number) {
    if (!full && route.includes(n)) return;
    const order = full ? [n] : route.concat(n);
    auto(false);
    play(false);
    set(order);
    save(order);
  }
  const path = (r: number[]) =>
    r
      .concat(r.length === 10 ? [r[0]] : [])
      .map((i) => nodes[i][0] * 1.8 + "," + nodes[i][1])
      .join(" ");
  const gain = full ? 100 * (1 - measure(route) / measure(base)) : 0;
  return (
    <div ref={box} className="lab">
      <div className="cap">
        {demo && stop
          ? vi
            ? "Minh họa"
            : "Example"
          : demo
            ? vi
              ? "Minh họa tự chạy"
              : "Live example"
            : vi
              ? "Lượt của bạn"
              : "Your route"}
        <span>{route.length} / 10</span>
      </div>
      <div className="chart" data-route={route.join(",")}>
        <svg viewBox="0 0 180 100" aria-hidden="true">
          {full && (
            <polyline
              stroke="#99674a"
              strokeDasharray="1 1.5"
              strokeWidth=".5"
              fill="none"
              points={path(base)}
            />
          )}
          {route.map((id, j) => {
            if (!full && j === route.length - 1) return null;
            const k = route[(j + 1) % route.length];
            const pos = improved.indexOf(id);
            const removing =
              preview &&
              improved[(pos + 1) % 10] !== k &&
              improved[(pos + 9) % 10] !== k;
            return (
              <line
                key={Math.min(id, k) + "-" + Math.max(id, k)}
                className={removing ? "newEdge cutting" : "newEdge"}
                x1={nodes[id][0] * 1.8}
                y1={nodes[id][1]}
                x2={nodes[k][0] * 1.8}
                y2={nodes[k][1]}
                pathLength="100"
                stroke="#ad4012"
                strokeWidth="1"
              />
            );
          })}
        </svg>
        {nodes.map(([x, y], i) => (
          <button
            key={i}
            aria-label={(vi ? "Điểm " : "Stop ") + (i + 1)}
            className={route.includes(i) ? "on" : ""}
            style={{ left: x + "%", top: y + "%" }}
            onClick={() => choose(i)}
            aria-disabled={!full && route.includes(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="results">
        <span>
          {vi ? "Lộ trình" : "Route length"}{" "}
          <b>
            {full
              ? measure(route)
                  .toFixed(1)
                  .replace(".", vi ? "," : ".")
              : "—"}
          </b>
        </span>
        <span>
          {vi ? "Rút ngắn" : "Shortened by"}{" "}
          <b>{gain.toFixed(1).replace(".", vi ? "," : ".")}%</b>
        </span>
      </div>
      <small
        className="legend"
        style={{ visibility: full && gain > 0 ? "visible" : "hidden" }}
      >
        {vi ? "Nét đứt · Đường ban đầu" : "Dashed · Original route"}{" "}
        {measure(base)
          .toFixed(1)
          .replace(".", vi ? "," : ".")}
      </small>
      <p className="hint">
        {preview
          ? vi
            ? "Hai cạnh nét đứt sắp được nối lại."
            : "The two dashed edges will be reconnected."
          : demo
            ? vi
              ? "Chạm một điểm để bắt đầu đường riêng."
              : "Tap any stop to start your own route."
            : !full
              ? vi
                ? "Đi qua từng điểm. Đường đi sẽ tự khép vòng."
                : "Visit each stop. The last one closes the loop."
              : done
                ? vi
                  ? "2-opt chưa tìm được cách nối ngắn hơn."
                  : "No shorter 2-opt move found."
                : vi
                  ? "Đổi hai cạnh mỗi lần để rút ngắn đường đi."
                  : "Try reconnecting two edges at a time."}
      </p>
      <div className="actions">
        <button
          className="solid"
          disabled={!full || done}
          onClick={() => {
            auto(false);
            if (stop) {
              play(false);
              set(next(route));
            } else play(!demo && !run);
          }}
        >
          {stop
            ? vi
              ? "Đổi 1 bước"
              : "One step"
            : run || demo
              ? vi
                ? "Tạm dừng"
                : "Pause"
              : vi
                ? "Chạy 2-opt"
                : "Run 2-opt"}
        </button>
        <button
          disabled={demo || run || !route.length}
          onClick={() => {
            const order = base.slice(0, -1);
            save(order);
            set(order);
            play(false);
          }}
        >
          {vi ? "Hoàn tác" : "Undo"}
        </button>
        <button
          onClick={() => {
            auto(false);
            play(false);
            set([]);
            save([]);
          }}
        >
          {vi ? "Vẽ lại" : "Redraw"}
        </button>
        <button
          onClick={() => {
            auto(true);
            play(false);
            set(start);
            save(start);
          }}
        >
          {vi ? "Mẫu" : "Example"}
        </button>
      </div>
    </div>
  );
}
// Three-candidate illustration using FieldMate's relative axes and normalized weights.
// FieldMate/app/assets/knowledge/catalog.json and lib/domain/rotation_engine.dart.
const options = [
  {
    name: ["Rice as usual", "Lúa như cũ"],
    water: 5500,
    soil: 20,
    profit: 9,
    salt: 60,
    why: [
      "Nine rice seasons in a row. Seed is on hand, but another rice crop keeps the pest cycle going.",
      "Đã trồng lúa 9 vụ liên tiếp. Có sẵn giống nên đỡ chi phí đổi giống, nhưng sâu bệnh dễ tiếp diễn.",
    ],
  },
  {
    name: ["Mung beans, then rice", "Đậu xanh rồi trở lại lúa"],
    water: 3200,
    soil: 87.5,
    profit: 60 + (40 * 14) / 22,
    salt: 60,
    why: [
      "A crop to sell, with less irrigation and nitrogen left for rice. Flooded neighboring plots make drainage a risk.",
      "Có thêm vụ đậu để bán, giảm nước tưới và bổ sung đạm cho vụ lúa sau. Ruộng xung quanh còn ngập nên có nguy cơ úng rễ.",
    ],
  },
  {
    name: ["Rest the field", "Cho đất nghỉ"],
    water: 0,
    soil: 85,
    profit: 40,
    salt: 100,
    why: [
      "A break after nine rice crops cuts irrigation and planting costs. There is no harvest income this season.",
      "Sau 9 vụ lúa, nghỉ một vụ giúp cắt vòng sâu bệnh và giảm chi phí gieo trồng. Vụ này không có thu nhập từ thu hoạch.",
    ],
  },
];
const weights = [
  [5, 4, 6, 5],
  [5, 4, 2, 10],
  [5, 10, 6, 5],
  [5, 4, 10, 2],
];
export function Panorama({ vi, stop }: Props) {
  const t = (a: string, b: string) => (vi ? b : a);
  return (
    <div className="panorama">
      <Art kind="field" stop={stop} />
      <div className="logos">
        <span>
          <img src="/fieldmate-logo.png" alt="" />
          FieldMate
        </span>
        <span>
          {t("Satellite data", "Dữ liệu vệ tinh")}
          <img src="/nasa.svg" alt="NASA" />
        </span>
      </div>
    </div>
  );
}
export function Field({
  vi,
  stop,
  expanded = false,
}: Props & { expanded?: boolean }) {
  const [preset, pick] = useState(0),
    [shown, reveal] = useState(expanded);
  const t = (a: string, b: string) => (vi ? b : a);
  const [s, w, g, e] = weights[preset];
  const ranked = options
    .map((o, i) => ({
      ...o,
      i,
      score: Math.round(
        (s * o.salt +
          w * 100 * (1 - o.water / 5500) +
          g * o.soil +
          e * o.profit) /
          (s + w + g + e),
      ),
    }))
    .sort((a, b) => b.score - a.score);
  const ranking = useRef<HTMLDivElement>(null);
  const before = useRef(new Map<HTMLElement, DOMRect>());
  const motions = useRef<Animation[]>([]);
  function reprioritize(i: number) {
    if (preset === i) return;
    before.current.clear();
    if (!stop)
      ranking.current
        ?.querySelectorAll<HTMLElement>("[data-plan]")
        .forEach((el) => before.current.set(el, el.getBoundingClientRect()));
    pick(i);
  }
  useLayoutEffect(() => {
    const running = motions.current;
    running.splice(0).forEach((anim) => anim.cancel());
    if (!stop) {
      const moves = Array.from(before.current, ([el, old]) => {
        const rect = el.getBoundingClientRect();
        return { el, x: old.left - rect.left, y: old.top - rect.top };
      });
      for (const { el, x, y } of moves) {
        if (Math.abs(x) + Math.abs(y) < 0.5) continue;
        running.push(
          el.animate(
            [
              { transform: "translate(" + x + "px," + y + "px)", opacity: 1 },
              { opacity: 0.2, offset: 0.44 },
              { transform: "translate(0,0)", opacity: 1 },
            ],
            { duration: 540, easing: "cubic-bezier(.22,.75,.18,1)" },
          ),
        );
      }
    }
    before.current.clear();
  }, [preset, stop, vi]);
  const base = ranked.find((o) => !o.i)!.score;
  return (
    <div className="fieldDemo">
      {!expanded && <Panorama vi={vi} stop={stop} />}
      <div className="planner">
        <small>
          {t(
            "Simulated season · Winter–Spring",
            "Tình huống mô phỏng · Vụ Đông Xuân",
          )}
        </small>
        <h3>
          {t(
            "After nine rice crops, what comes next?",
            "Sau chín vụ lúa, nên làm gì tiếp?",
          )}
        </h3>
        <p>
          {t(
            "Rainfall was 12 mm in ten days, well below the usual 45 mm. Salinity is forecast at 0.6‰.",
            "Mười ngày qua chỉ mưa 12 mm, thấp hơn mức thường lệ 45 mm. Độ mặn dự báo ở mức 0,6‰.",
          )}
        </p>
        <div className="actions">
          {[
            t("Balanced", "Cân bằng"),
            t("Higher profit", "Tăng lợi nhuận"),
            t("Save water", "Tiết kiệm nước"),
            t("Soil health", "Tốt cho đất"),
          ].map((label, i) => (
            <button
              key={i}
              aria-pressed={preset === i}
              onClick={() => reprioritize(i)}
            >
              {label}
            </button>
          ))}
          {!shown && (
            <button className="solid" onClick={() => reveal(true)}>
              {t("Suggest three plans", "Đề xuất 3 phương án")} ↓
            </button>
          )}
        </div>
        {shown && (
          <>
            <p aria-live="polite">
              {t("Best fit", "Phù hợp nhất")} · <b>{ranked[0].name[+vi]}</b> · +
              {ranked[0].score - base}{" "}
              {t(
                "points over familiar practice. Switch priorities to compare.",
                "điểm so với cách quen thuộc. Đổi ưu tiên để so sánh.",
              )}
            </p>
            <div className="ranking" ref={ranking}>
              {ranked.map((o, k) => (
                <div key={o.i} data-plan={o.i}>
                  <small>
                    0{k + 1} /{" "}
                    {o.i
                      ? t("Alternative", "Thay thế")
                      : t("Familiar Practice", "Cách quen thuộc")}
                  </small>
                  <h4>{o.name[+vi]}</h4>
                  <strong>
                    {o.score}
                    <small> /100</small>
                  </strong>
                  <div className="score">
                    <i style={{ width: o.score + "%" }} />
                  </div>
                  <b>{o.water.toLocaleString(vi ? "vi" : "en")} m³/ha</b> ·{" "}
                  {t("Water", "Nước")}
                  <p>{o.why[+vi]}</p>
                </div>
              ))}
            </div>
            {expanded && (
              <div className="irrigation">
                <h4>
                  {t(
                    "How much water would that save?",
                    "Tiết kiệm được bao nhiêu nước?",
                  )}
                </h4>
                {[options[0], ranked[0]].map((o) => (
                  <div key={o.name[0]}>
                    <span>{o.name[+vi]}</span>
                    <div>
                      <i
                        style={{
                          transform:
                            "scaleX(" + o.water / options[0].water + ")",
                        }}
                      />
                    </div>
                    <b>{o.water.toLocaleString(vi ? "vi" : "en")} m³/ha</b>
                  </div>
                ))}
                <p aria-live="polite">
                  {t(
                    "Compared with another rice crop, the top plan uses ",
                    "So với trồng tiếp một vụ lúa, phương án đứng đầu dùng ít hơn ",
                  )}
                  <strong>
                    {(options[0].water - ranked[0].water).toLocaleString(
                      vi ? "vi" : "en",
                    )}{" "}
                    m³/ha
                  </strong>
                  {t(
                    " less irrigation water in this simulation.",
                    " nước tưới trong mô phỏng này.",
                  )}
                </p>
              </div>
            )}
            <details>
              <summary>
                {t("How the simulation works", "Cách tính điểm mô phỏng")}
              </summary>
              <p>
                {t(
                  "Weighted average for salinity, water savings, soil and profit, respectively",
                  "Trung bình có trọng số theo thứ tự chịu mặn, tiết kiệm nước, đất và lợi nhuận",
                )}{" "}
                · {[s, w, g, e].join(" / ")}.{" "}
                {t(
                  "Cost and return assumptions are unverified. This is a simplified illustration, not field advice.",
                  "Giả định chi phí và lợi nhuận chưa xác minh. Đây là minh họa rút gọn, không dùng để quyết định canh tác.",
                )}
              </p>
              <a
                href={
                  fieldLinks[2] + "/blob/HEAD/app/assets/knowledge/catalog.json"
                }
              >
                FieldMate · {t("Source", "Nguồn")} ↗
              </a>
            </details>
          </>
        )}
      </div>
    </div>
  );
}
export function FlipStudy({ vi }: { vi: boolean }) {
  const [index, update] = useState(4);
  const [color, toggle] = useState(false);
  const [p, rate] = results.flip[index];
  return (
    <div className="flip">
      <button
        className="digit"
        onClick={() => toggle(!color)}
        aria-pressed={color}
      >
        <b aria-hidden="true">8</b>
        {vi ? "Đổi màu chữ số" : "Change the ink"}
      </button>
      <div>
        <h3>
          {vi ? "Màu mực có đánh lừa mô hình?" : "Can color fool the model?"}
        </h3>
        <p>
          {vi
            ? "Đổi màu số 8, rồi kéo thanh để xem khi nào mô hình dễ đổi ý nhất."
            : "Swap the ink, then drag to see when the model changes its mind most."}
        </p>
        <label htmlFor="correlation">
          {vi
            ? "Tương quan màu và nhãn lúc học"
            : "Training color–label correlation"}{" "}
          · {Math.round(p * 100)}%
        </label>
        <input
          id="correlation"
          type="range"
          min="0"
          max="4"
          step="1"
          value={index}
          onChange={(e) => update(+e.target.value)}
          aria-valuetext={Math.round(p * 100) + "%"}
        />
        <div className="bars">
          {results.flip.map(([level, value], i) => (
            <button
              key={i}
              aria-pressed={index === i}
              onClick={() => update(i)}
              aria-label={
                (vi ? "Tương quan " : "Correlation ") +
                Math.round(level * 100) +
                "%"
              }
            >
              <i style={{ height: value * 5 + "px" }} />
              {Math.round(level * 100)}%
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <b>{rate.toFixed(2).replace(".", vi ? "," : ".")}%</b>{" "}
          {vi
            ? "dự đoán thay đổi khi chỉ đổi màu trong tập kiểm thử."
            : "of predictions changed when only the ink color changed on the test set."}
        </p>
        <small>
          {vi
            ? "Số 8 là minh họa. Tỉ lệ là trung bình của mô hình ERM CNN qua ba lần chạy."
            : "The 8 is illustrative. The rate is the ERM CNN mean across three runs."}
        </small>
      </div>
    </div>
  );
}
export function SampleAnswer({
  vi,
  answer,
}: {
  vi: boolean;
  answer: [string, string];
}) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="sampleAnswer">
      <div className="aiByline">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          aria-hidden="true"
          fill="none"
        >
          <path
            d="M2 12Q10 12 16 19Q22 12 30 12V25Q22 25 16 30Q10 25 2 25ZM16 19V30"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 0Q17 7 24 8Q17 9 16 16Q15 9 8 8Q15 7 16 0M26 1Q26 4 30 5Q26 6 26 9Q25 6 22 5Q25 4 26 1"
            fill="currentColor"
          />
        </svg>
        SciRead AI
        {loading && (
          <span className="readingWait">
            {vi ? "Đang đọc đoạn trích…" : "Reading the passage…"}
          </span>
        )}
      </div>
      <div
        aria-busy={loading}
        style={{ visibility: loading ? "hidden" : "visible" }}
      >
        {answer.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}

export function Reader({ vi }: { vi: boolean }) {
  const [i, pick] = useState(0),
    [action, change] = useState(1);
  const n = notes[i];
  const guide = n[vi ? "vi" : "en"];
  return (
    <div className="reader" id="sciread">
      <div className="cap">
        <b>SciRead</b>
        <span>
          {vi
            ? "Bản tương tác · Nội dung mẫu"
            : "Interactive sample · Prepared responses"}
        </span>
      </div>
      <div className="pages">
        <div>
          <small>
            01 / {vi ? "Chọn một trong hai đoạn" : "Choose a passage"}
          </small>
          {notes.map((item, j) => (
            <button
              key={j}
              lang="en"
              aria-pressed={i === j}
              onClick={() => pick(j)}
            >
              {item.passage}
            </button>
          ))}
        </div>
        <div>
          <small>
            02 /{" "}
            {vi
              ? "Bạn muốn đọc theo cách nào?"
              : "How would you like to read it?"}
          </small>
          <div className="actions">
            {[
              vi ? "Dịch sang VI" : "Translate to VI",
              vi ? "Giải thích" : "Explain",
              vi ? "Hỏi đáp" : "Q&A",
            ].map((s, j) => (
              <button
                key={s}
                onClick={() => change(j)}
                aria-pressed={action === j}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="guideText" aria-live="polite" aria-atomic="true">
            <div className="readSteps">
              {vi ? "Đoạn" : "Passage"} 0{i + 1} ·{" "}
              {action === 0
                ? "Tiếng Việt"
                : action === 1
                  ? vi
                    ? "Giải thích"
                    : "Explanation"
                  : vi
                    ? "Câu hỏi mẫu"
                    : "Sample question"}
            </div>
            {action === 0 && <p lang="vi">{n.translation}</p>}
            {action === 1 &&
              guide.explanation.map((line) => <p key={line}>{line}</p>)}
            {action === 2 && (
              <>
                <b>{guide.question}</b>
                <SampleAnswer key={i} vi={vi} answer={guide.answer} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
