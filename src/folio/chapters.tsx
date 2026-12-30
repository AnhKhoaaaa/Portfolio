import { useLayoutEffect, useRef } from "react";
import { bird, clamp, coffee, rust, dot, line, paper } from "./flight";
import { ramp } from "./valley";
import "./chapters.css";

export function FirstLetter({ vi, stop }: { vi: boolean; stop: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const section = ref.current!,
      pane = section.querySelector<HTMLElement>(".delivery")!,
      canvas = section.querySelector("canvas")!,
      ctx = canvas.getContext("2d")!;
    let visible = false,
      frame = 0;
    function paint() {
      frame = 0;
      if (!visible) return;
      const { top, height } = section.getBoundingClientRect();
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      const p = stop
        ? 0.53
        : clamp((innerHeight - top) / (height + innerHeight));
      const t = ramp(p, 0.07, 0.94);
      const ratio = Math.min(2, devicePixelRatio, 2250 / w);
      if (
        canvas.width !== Math.round(w * ratio) ||
        canvas.height !== Math.round(h * ratio)
      ) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const s = Math.min(w / 790, h / 385);
      const x = -2 + (w + 4) * t,
        y = h * (0.62 + 0.11 * Math.sin(t * 2 * Math.PI));
      pane.style.setProperty("--fold", String(ramp(p, 0.28, 0.73)));
      pane.style.setProperty(
        "--size",
        String(0.59 + 0.41 * ramp(p, 0.16, 0.47) - 0.64 * ramp(p, 0.55, 0.84)),
      );
      for (let j = 0; j < 28; j++) {
        ctx.beginPath();
        for (let i = 0; i <= 98; i++) {
          const u = (i / 98) * t,
            spread = (j - 14) * s * 2.4;
          ctx.lineTo(
            -2 + (w + 4) * u,
            h * (0.62 + 0.11 * Math.sin(2 * Math.PI * u)) +
              spread * (1 + 0.82 * Math.cos(11 * u)) * (1 - i / 98),
          );
        }
        ctx.lineWidth = j % 6 ? 0.65 : 1.25;
        ctx.strokeStyle = j % 6 ? "#ad521760" : rust;
        ctx.stroke();
      }
      const lift = ramp(p, 0.5, 0.85);
      const scale = 0.54 * s;
      bird(
        ctx,
        x - 48 * s,
        y - 16 * s - lift * h * 0.77,
        scale,
        -0.18 - 0.55 * lift,
        Math.sin(t * 23),
      );
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.12 + 0.21 * Math.sin(t * 9));
      ctx.scale(s, s);
      ctx.fillStyle = paper;
      ctx.fillRect(-30, -20, 60, 40);
      ctx.strokeStyle = coffee;
      ctx.lineWidth = 2;
      ctx.strokeRect(-30, -20, 60, 40);
      line(
        ctx,
        [
          [-30, -20],
          [0, 4],
          [30, -20],
        ],
        coffee,
        1.7,
      );
      dot(ctx, 0, 3, 6, rust);
      ctx.restore();
    }
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }
    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { rootMargin: "120px" },
    );
    watch.observe(section);
    const size = new ResizeObserver(wake);
    size.observe(canvas);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      watch.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
    };
  }, [stop]);
  return (
    <section ref={ref} id="how" aria-hidden="true">
      <div className="delivery">
        <canvas />
        <div>{vi ? "Cách mình tư duy" : "How I think"}</div>
      </div>
    </section>
  );
}

const subjects = [
  [
    "NCO",
    "Neural Combinatorial Optimization",
    "Tối ưu hóa tổ hợp bằng mạng nơ-ron",
    "GNN-TSP",
  ],
  [
    "XAI",
    "Explainable Artificial Intelligence",
    "Trí tuệ nhân tạo có thể giải thích",
    "Colored MNIST",
  ],
  ["MEC", "Multi-Expert Collaboration", "Phối hợp nhiều chuyên gia", "VTM-MEC"],
];
// Unwind one experiment into the next. Scroll controls the geometry, time only the ink.
function StudyTransition({
  toExperts,
  stop,
}: {
  toExperts: boolean;
  stop: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const canvas = ref.current!;
    if (stop) return;
    const c = canvas.getContext("2d")!;
    const { sin, cos, PI } = Math;
    const tau = PI * 2;
    const steps = 96;
    const polygon = [
      [1, 0],
      [0.54, 0.6],
      [-0.52, 0.8],
      [-1, 0],
      [-0.36, -0.75],
      [0.63, -0.45],
      [1, 0],
    ];
    const points = Array.from({ length: steps + 1 }, (_, i) => {
      const u = i / steps;
      const j = Math.min(5, Math.floor(u * 6));
      const t = u * 6 - j;
      return {
        px: polygon[j][0] * (1 - t) + polygon[j + 1][0] * t,
        py: polygon[j][1] * (1 - t) + polygon[j + 1][1] * t,
        x: sin(u * tau * 2) * 0.66,
        y: sin(u * tau),
        nx: -cos(u * tau) * 1.55,
        ny: sin(u * tau) ** 3,
      };
    });
    let id = 0,
      visible = false,
      w = 0,
      h = 0,
      dirty = true,
      phase = 0,
      last = 0;
    function draw(now: number) {
      id = 0;
      if (!visible || document.hidden) return;
      if (dirty) {
        const rect = canvas.getBoundingClientRect();
        if (!w || w !== rect.width || h !== rect.height) {
          w = rect.width;
          h = rect.height;
          const ratio = Math.min(devicePixelRatio, 2, 2400 / w);
          canvas.width = Math.round(w * ratio);
          canvas.height = Math.round(h * ratio);
          c.setTransform(ratio, 0, 0, ratio, 0, 0);
        }
        phase = ramp(1 - (rect.top + h / 2) / innerHeight, 0.09, 0.76);
        dirty = false;
      }
      const t = now * 0.001;
      const mix = ramp(phase, 0.15, 0.86);
      const r = Math.min(h * 0.37, w * 0.125);
      const center = w * (0.32 + 0.36 * phase);
      c.clearRect(0, 0, w, h);
      c.save();
      c.translate(center, h / 2);
      const drift = sin(t * 1.6 + phase * 6) * 0.12;
      // Both ends of each engraved strand taper into the paper.
      for (let side = -1; side <= 1; side += 2) {
        const span = side < 0 ? center : w - center;
        const start = r * (toExperts ? 0.83 + 0.9 * mix : 1.15 - 0.32 * mix);
        const length = span - start;
        for (let k = -9; k <= 9; k++) {
          const amplitude = (k / 9) * r;
          const offset =
            r * (drift + sin(t * 0.92 + k * 0.06 + phase * 5) * 0.34);
          c.beginPath();
          c.moveTo(side * start, 0);
          c.bezierCurveTo(
            side * (start + 0.32 * length),
            amplitude * 1.6 + offset,
            side * (start + 0.68 * length),
            -amplitude * 1.52 + offset,
            side * span,
            0,
          );
          c.lineWidth = k === 0 ? 1.7 : 0.8;
          c.strokeStyle = k === 0 ? rust : k % 3 ? "#93461566" : "#874019af";
          c.stroke();
        }
      }
      // Use the same samples for the ink, the graph vertices and the travelling point.
      const position = (i: number) => {
        const { px, py, x, y, nx, ny } = points[i];
        return [
          r * (toExperts ? x + (nx - x) * mix : px + (x - px) * mix),
          r * (toExperts ? y + (ny - y) * mix : py + (y - py) * mix),
        ];
      };
      c.beginPath();
      for (let i = 0; i <= steps; i++) {
        const [x, y] = position(i);
        c.lineTo(x, y);
      }
      c.closePath();
      c.lineWidth = 2.3;
      c.strokeStyle = rust;
      c.stroke();
      if (toExperts) {
        c.globalAlpha = mix;
        line(
          c,
          [
            [-1.55 * r, 0],
            [1.55 * r, 0],
          ],
          coffee,
          1.7,
        );
        dot(c, 0, 0, 5, coffee);
        dot(c, 0, 0, 3, paper);
      } else c.globalAlpha = 1 - mix;
      for (let i = 0; i < steps; i += toExperts ? 24 : 16) {
        const [x, y] = position(i);
        dot(c, x, y, 6, coffee);
        dot(c, x, y, 4, paper);
      }
      c.globalAlpha = 1;
      const travel = ((t * 0.24 + phase * 0.6) % 1) * steps;
      const j = Math.floor(travel),
        f = travel - j;
      const [x, y] = position(j),
        [x1, y1] = position(j + 1);
      c.translate(x + (x1 - x) * f, y + (y1 - y) * f);
      dot(c, 0, 0, 11 + 2 * sin(t * 4), "#ff964455");
      dot(c, 0, 0, 5, rust);
      dot(c, 0, 0, 2, paper);
      c.restore();
      last = now;
      id = requestAnimationFrame(tick);
    }
    function tick(now: number) {
      if (!dirty && now - last < 1000 / 60 - 1)
        id = requestAnimationFrame(tick);
      else draw(now);
    }
    function invalidate() {
      dirty = true;
      if (!id && visible) id = requestAnimationFrame(draw);
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      invalidate();
    });
    const ro = new ResizeObserver(invalidate);
    io.observe(canvas);
    ro.observe(canvas);
    window.addEventListener("scroll", invalidate, { passive: true });
    document.addEventListener("visibilitychange", invalidate);
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", invalidate);
      document.removeEventListener("visibilitychange", invalidate);
    };
  }, [toExperts, stop]);
  return (
    <canvas className="studyFlow" ref={ref} aria-hidden="true" hidden={stop} />
  );
}
export function TopicIntro({
  vi,
  index,
  stop,
}: {
  vi: boolean;
  index: number;
  stop: boolean;
}) {
  const t = (en: string, vn: string) => (vi ? vn : en);
  const [abbr, en, vn, example] = subjects[index];
  return (
    <>
      {index > 0 && <StudyTransition stop={stop} toExperts={index === 2} />}
      <div className="topicLine" id={abbr.toLowerCase() + "-name"}>
        <span className="topicCode">
          0{index + 1} / {abbr}
        </span>
        <span>{vi ? vn : en}</span>
        <small>{example}</small>
      </div>
      {index === 1 && (
        <div className="researchLead">
          <h2>
            {t(
              "What did the model actually learn?",
              "Mô hình thực sự đã học gì?",
            )}
          </h2>
          <p>
            {t(
              "I’m interested in counterfactual explanations. I change one feature at a time and watch what happens to the prediction. Here I keep the digit’s shape and change only the ink.",
              "Mình tìm hiểu cách giải thích phản thực bằng cách thay đổi từng đặc trưng và quan sát dự đoán. Trong thí nghiệm này, mình giữ nguyên hình dạng chữ số và chỉ đổi màu mực.",
            )}
          </p>
        </div>
      )}
      {index === 2 && (
        <div className="researchLead">
          <h2>
            {t(
              "One question, several specialists.",
              "Một câu hỏi, nhiều chuyên gia.",
            )}
          </h2>
          <p>
            {t(
              "Our team is studying how AI specialists can share evidence when answering questions about Vietnamese traditional medicine. Reliable sources are scarce, so my work begins with reviewing the documents we can use.",
              "Nhóm mình nghiên cứu cách các chuyên gia AI chia sẻ căn cứ khi trả lời câu hỏi về y học cổ truyền Việt Nam. Nguồn tài liệu đáng tin cậy còn hạn chế, nên mình bắt đầu từ việc rà soát tài liệu được phép sử dụng.",
            )}
          </p>
          <MecDiagram vi={vi} />
        </div>
      )}
    </>
  );
}
function Branches({ merge = false }: { merge?: boolean }) {
  return (
    <svg
      className={merge ? "branches merge" : "branches"}
      aria-hidden="true"
      viewBox="0 0 100 300"
      preserveAspectRatio="none"
    >
      <path
        d="M0 150 C56 150 44 50 100 50 M0 150H100 M0 150C56 150 44 250 100 250"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function MecDiagram({ vi }: { vi: boolean }) {
  const t = (en: string, vn: string) => (vi ? vn : en);
  return (
    <figure
      className="mecDiagram"
      aria-label={t("VTM-MEC architecture", "Kiến trúc VTM-MEC")}
    >
      <div className="dataStage">
        <h3>{t("Preparing the data", "Chuẩn bị dữ liệu")}</h3>
        <ol className="dataSteps">
          <li>
            {t(
              "Collect sources on Vietnamese traditional medicine",
              "Thu thập tài liệu y học cổ truyền",
            )}
          </li>
          <li>
            {t(
              "Clean and standardise the text",
              "Làm sạch và chuẩn hóa văn bản",
            )}
          </li>
          <li>
            {t(
              "Build a corpus and a question set",
              "Tạo kho ngữ liệu (corpus) và bộ câu hỏi",
            )}
          </li>
        </ol>
      </div>
      <div className="answerStage">
        <h3>
          {t("Three experts work in parallel", "Ba chuyên gia xử lý song song")}
        </h3>
        <div className="expertFlow">
          <span className="flowTerm">{t("Question", "Câu hỏi")}</span>
          <Branches />
          <ul className="experts">
            <li>
              <b>CoT</b>
              <span>{t("Reason step by step", "Suy luận từng bước")}</span>
            </li>
            <li>
              <b>RAG</b>
              <span>
                {t(
                  "Retrieve relevant passages",
                  "Truy xuất đoạn văn liên quan",
                )}
              </span>
            </li>
            <li>
              <b>KG</b>
              <span>
                {t(
                  "Trace links in the knowledge graph",
                  "Tra cứu quan hệ trong đồ thị tri thức",
                )}
              </span>
            </li>
          </ul>
          <Branches merge />
          <div className="judge">
            <strong>LLM as a Judge</strong>
            <span>
              {t(
                "Evaluate and combine the three responses",
                "Đánh giá và tổng hợp ba phản hồi",
              )}
            </span>
          </div>
          <span className="answerArrow" aria-hidden="true">
            →
          </span>
          <span className="flowTerm">{t("Answer", "Câu trả lời")}</span>
        </div>
      </div>
      <figcaption>
        {t(
          "Proposed architecture · Data and results remain private.",
          "Kiến trúc dự kiến · Dữ liệu và kết quả chưa công khai.",
        )}
      </figcaption>
    </figure>
  );
}
