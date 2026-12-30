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
      const x = w * (0.05 + t * 0.92),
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
            w * (0.05 + 0.92 * u),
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
export function Topics({
  vi,
  review,
  choose,
}: {
  vi: boolean;
  review: number;
  choose: (i: number) => void;
}) {
  const t = (en: string, vn: string) => (vi ? vn : en);
  return (
    <>
      <div
        className="subjects"
        role="group"
        aria-label={t("Research interests", "Hướng nghiên cứu")}
      >
        {subjects.map(([abbr, en, vn, example], i) => (
          <button
            key={abbr}
            aria-pressed={review === i}
            onClick={() => choose(i)}
          >
            <small>
              0{i + 1} / {abbr} · {example}
            </small>
            <span>{vi ? vn : en}</span>
          </button>
        ))}
      </div>
      {review === 1 && (
        <div className="researchLead">
          <small>Explainable Artificial Intelligence / Shortcut Learning</small>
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
      {review === 2 && (
        <div className="researchLead">
          <small>
            Multi-Expert Collaboration / VTM-MEC ·{" "}
            {t("In progress", "Đang phát triển")}
          </small>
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
          <div className="mecFlow">
            <span>{t("Question", "Câu hỏi")}</span>
            <span>{t("Retrieve passages", "Truy xuất tài liệu")} · RAG</span>
            <span>
              {t("Specialists compare evidence", "Các chuyên gia đối chiếu")}
            </span>
            <span>{t("Synthesis", "Tổng hợp")}</span>
          </div>
          <small>
            {t(
              "Conceptual architecture · Data and results remain private.",
              "Sơ đồ định hướng · Dữ liệu và kết quả chưa công khai.",
            )}
          </small>
        </div>
      )}
    </>
  );
}
