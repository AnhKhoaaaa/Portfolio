import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { useChapters } from "./navigation";
import { directions, type Direction, type Topic } from "./researchNotes";
import {
  Frontispiece,
  RoutePlate,
  InkPlate,
  SourcePlate,
} from "./researchPlates";
import "./book.css";
import "./access.css";
import "./research.css";
const plates = {
  nco: RoutePlate,
  xai: InkPlate,
  mec: SourcePlate,
} satisfies Record<Topic, typeof RoutePlate>;
const motion = matchMedia("(prefers-reduced-motion: reduce)");

// Follow native scrolling. A single frame updates only the visible illustrations.
function usePrintMotion(stop: boolean) {
  useLayoutEffect(() => {
    if (stop) return;
    let frame = 0;
    const visible = new Set<HTMLElement>();
    function paint() {
      frame = 0;
      const h = window.innerHeight;
      const metrics = Array.from(visible, (el) => ({
        el,
        rect: el.getBoundingClientRect(),
      }));
      for (const { el, rect } of metrics) {
        const enter = Math.max(
          0,
          Math.min(1, (h - rect.top) / Math.min(h * 0.7, rect.height * 0.75)),
        );
        const pass = Math.max(
          -1,
          Math.min(1, (h / 2 - rect.top - rect.height / 2) / h),
        );
        if (el.classList.contains("journalCover"))
          el.style.setProperty("--pass", pass.toFixed(3));
        else if (el.classList.contains("plateArt")) {
          el.style.setProperty("--reveal", enter.toFixed(3));
          // Begin the ink stroke only once the flowers are in view.
          if (enter >= 0.56 && !el.hasAttribute("data-drawn"))
            el.setAttribute(
              "data-drawn",
              el.closest(".paused") ? "static" : "ink",
            );
        } else el.style.setProperty("--enter", enter.toFixed(3));
      }
    }
    function schedule() {
      if (!frame && visible.size) frame = requestAnimationFrame(paint);
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const el = target as HTMLElement;
        el.toggleAttribute("data-onscreen", isIntersecting);
        if (isIntersecting) visible.add(el);
        else visible.delete(el);
      });
      schedule();
    });
    const panels = document.querySelectorAll<HTMLElement>(
      ".printPanel, .plateArt",
    );
    panels.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      panels.forEach((el) => {
        el.style.removeProperty("--enter");
        el.style.removeProperty("--reveal");
        el.style.removeProperty("--pass");
        el.removeAttribute("data-onscreen");
        el.removeAttribute("data-drawn");
      });
    };
  }, [stop]);
}
function ResearchNote({
  direction,
  vi,
  n,
}: {
  direction: Direction;
  vi: boolean;
  n: number;
}) {
  const { id, title, question, inspiration, notes } = direction;
  const i = +vi;
  const Plate = plates[id];
  return (
    <section
      className={"printPanel studyLeaf " + id}
      id={id}
      aria-labelledby={id + "-heading"}
    >
      <div className="leafLabel">
        <span>
          0{n + 1} / {id.toUpperCase()}
        </span>
        <h2 id={id + "-heading"}>{title[i]}</h2>
      </div>
      <div className="leafSpread">
        <h3>{question[i]}</h3>
        <p className="origin">{inspiration[i]}</p>
        <div className="studyPrint">
          <div className="plateArt">
            <Plate vi={vi} />
          </div>
          <small className="plateKey">
            {vi ? "Hình" : "Fig."} 0{n + 1} ·{" "}
            {vi ? "Minh họa ý tưởng" : "Concept illustration"}
          </small>
        </div>
        <ol
          className="noteTrail"
          aria-label={vi ? "Tiến trình nghiên cứu" : "Research progress"}
        >
          {notes.map((note, j) => (
            <li key={j}>
              <small>
                {j === notes.length - 1
                  ? vi
                    ? "Đang tìm hiểu"
                    : "Current focus"
                  : j === 0
                    ? vi
                      ? "Điểm khởi đầu"
                      : "Starting point"
                    : vi
                      ? "Bước tiếp theo"
                      : "Along the way"}
              </small>
              <p>{note[i]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
function Research() {
  const [vi, setVi] = useState(
    () => new URLSearchParams(location.search).get("lang") === "vi",
  );
  const [paused, pause] = useState(false);
  const [reduced, reduce] = useState(motion.matches);
  const bookmark = useRef<{ el: Element; top: number } | null>(null);
  usePrintMotion(reduced);
  const active = useChapters();
  useEffect(() => {
    const change = () => reduce(motion.matches);
    motion.addEventListener("change", change);
    return () => motion.removeEventListener("change", change);
  }, []);
  const t = (en: string, vn: string) => (vi ? vn : en);
  const title = t("Research", "Nghiên cứu");
  const query = vi ? "?lang=vi" : "";
  const home = "/" + query + "#" + (active || "research");
  useLayoutEffect(() => {
    document.documentElement.lang = vi ? "vi" : "en";
    document.title = title + " · Anh Khoa";
    const url = new URL(location.href);
    if (vi) url.searchParams.set("lang", "vi");
    else url.searchParams.delete("lang");
    history.replaceState(history.state, "", url);
    const mark = bookmark.current;
    if (mark) {
      const delta = mark.el.getBoundingClientRect().top - mark.top;
      if (Math.abs(delta) >= 0.5) scrollBy({ top: delta, behavior: "instant" });
      bookmark.current = null;
    }
  }, [vi, title]);
  function swap() {
    const section = document.getElementById(active || "index");
    if (section) {
      const head = document.querySelector("header")!.offsetHeight;
      const line = head + (innerHeight - head) * 0.32;
      // Preserve the passage in view even when translation changes line counts.
      const blocks = Array.from(
        section.querySelectorAll(
          ".leafLabel, h3, .origin, .studyPrint, .noteTrail li",
        ),
      );
      const el =
        section.getBoundingClientRect().top >= head - 2
          ? section
          : (blocks.reverse().find((block) => {
              const rect = block.getBoundingClientRect();
              return rect.top <= line && rect.bottom > head;
            }) ?? section);
      bookmark.current = { el, top: el.getBoundingClientRect().top };
    }
    setVi(!vi);
  }
  return (
    <>
      <header className="researchBar">
        <a
          className="brand"
          href={home}
          aria-label={t("Anh Khoa · Home", "Anh Khoa · Trang chủ")}
        >
          Anh Khoa
        </a>
        <nav aria-label={t("Research directions", "Hướng nghiên cứu")}>
          <a href={home}>← {t("Home", "Trang chủ")}</a>
          {directions.map(({ id, title }) => (
            <a
              key={id}
              href={"#" + id}
              aria-label={id.toUpperCase() + " · " + title[+vi]}
              aria-current={active === id ? "location" : undefined}
            >
              {id.toUpperCase()}
            </a>
          ))}
        </nav>
        <div className="prefs">
          {!reduced && (
            <button className="pause" onClick={() => pause(!paused)}>
              {paused
                ? t("▷ Resume motion", "▷ Tiếp tục")
                : t("Ⅱ Pause motion", "Ⅱ Dừng hiệu ứng")}
            </button>
          )}
          <button
            onClick={swap}
            aria-label={t("Switch to Vietnamese", "Đổi sang tiếng Anh")}
          >
            <span className={vi ? "" : "active"}>EN</span> /{" "}
            <span className={vi ? "active" : ""}>VI</span>
          </button>
        </div>
      </header>
      <main
        className={"journal" + (reduced ? " still" : paused ? " paused" : "")}
      >
        <section id="index" className="printPanel journalCover">
          <div className="coverSpread">
            <div className="journalIntro">
              <small>{t("Field notes", "Sổ tay")}</small>
              <h1>{title}</h1>
              <p>
                {t(
                  "How does a model choose its next step? I follow that question through the routes it takes, the clues it notices and the sources it trusts.",
                  "Mô hình chọn bước tiếp theo thế nào? Mình lần theo câu hỏi ấy qua đường đi nó chọn, dấu hiệu nó chú ý và nguồn tin nó dựa vào.",
                )}
              </p>
            </div>
            <Frontispiece />
          </div>
          <div className="plateIndex">
            {directions.map(({ id, title }, n) => (
              <a key={id} href={"#" + id}>
                <small>
                  0{n + 1} / {id.toUpperCase()}
                </small>
                <span>{title[+vi]}</span>
                <i aria-hidden="true">↓</i>
              </a>
            ))}
          </div>
        </section>
        {directions.map((direction, n) => (
          <ResearchNote
            key={direction.id}
            direction={direction}
            n={n}
            vi={vi}
          />
        ))}
        <div className="journalEnd">
          <p>
            {t(
              "What makes a decision worth trusting?",
              "Điều gì khiến một quyết định đáng tin?",
            )}
          </p>
          <p>
            {t(
              "That question keeps me looking at the route a model takes, the clues it uses and the evidence it still needs.",
              "Câu hỏi ấy khiến mình muốn lần lại từng lựa chọn của mô hình, tìm hiểu nó dựa vào dấu hiệu nào và còn thiếu bằng chứng gì.",
            )}
          </p>
        </div>
        <footer>
          <a href={home}>← {t("Back to Home", "Về trang chủ")}</a>
          <a href="#index">{t("Back to top", "Về đầu trang")} ↑</a>
          <a href={"/products/" + query}>{t("Products", "Sản phẩm")} →</a>
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Research />);
