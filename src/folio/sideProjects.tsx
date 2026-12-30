import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { gallery, content } from "../content/portfolio";
import { useChapters } from "./navigation";
import { DeskPrint } from "./readingDesk";
import { SampleAnswer } from "./labs";
import { notes } from "./copy";
import "./book.css";
import "./access.css";
import "./sideProjects.css";

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const screens = [
  {
    index: 2,
    en: [
      "Library",
      "I start with the papers on my computer. The library shows which ones I’ve opened and how far I’ve read.",
    ],
    vi: [
      "Thư viện",
      "Mình bắt đầu từ những bài báo đã lưu trên máy. Nhìn vào thư viện, mình biết bài nào đã mở và đã đọc tới đâu.",
    ],
  },
  {
    index: 0,
    en: [
      "Bilingual PDF",
      "I keep the original PDF next to the translation. When the wording feels off, I can check a term against the author’s sentence or figure.",
    ],
    vi: [
      "Đọc song ngữ",
      "Mình đặt bản PDF gốc cạnh bản dịch. Nếu một thuật ngữ nghe chưa ổn, mình có thể đối chiếu ngay với câu gốc hoặc hình minh họa.",
    ],
  },
  {
    index: 1,
    en: [
      "AI assistant",
      "A translation can tell me what a sentence says and still leave me wondering why it’s true. I select the passage and ask in the margin.",
    ],
    vi: [
      "Trợ lý AI",
      "Đọc được nghĩa của câu rồi, mình vẫn có thể thắc mắc vì sao tác giả lại kết luận như vậy. Mình chọn ngay đoạn đó để hỏi ở lề trang.",
    ],
  },
] as const;
type Props = { vi: boolean };

function Walkthrough({ vi }: Props) {
  const [step, select] = useState(0);
  const lang = vi ? "vi" : "en";
  const shot = screens[step];
  const zoom = useRef<HTMLDialogElement>(null);
  const alt = content[lang].photos.sciread[shot.index];
  const src = "/images/" + gallery.sciread[shot.index];
  return (
    <section id="inside" className="insideRead">
      <div className="spLine">
        <span>02 / {vi ? "Trong ứng dụng" : "Inside the app"}</span>
        <span>Windows · SciRead</span>
      </div>
      <div className="spTour">
        <div>
          <h2>{vi ? "Từ thư viện đến lề trang." : "From shelf to margin."}</h2>
          <p>{content[lang].chapters.sciread.body}</p>
          <div className="screenList">
            {screens.map((screen, j) => (
              <button
                key={screen.index}
                aria-pressed={j === step}
                onClick={() => select(j)}
              >
                <small>0{j + 1}</small>
                {screen[lang][0]}
                <span aria-hidden="true">{step === j ? "→" : "+"}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite">{shot[lang][1]}</p>
        </div>
        <figure>
          <button
            onClick={() => zoom.current?.showModal()}
            aria-haspopup="dialog"
            aria-label={(vi ? "Phóng to ảnh. " : "Enlarge image. ") + alt}
          >
            <img key={src} src={src} alt={alt} loading="lazy" />
          </button>
          <figcaption>
            <span>
              {vi
                ? "Ảnh ứng dụng · Đã che nội dung bài báo"
                : "App screenshot · Paper details masked"}
            </span>
            <button onClick={() => zoom.current?.showModal()}>
              {vi ? "Phóng to" : "Enlarge"} ⤢
            </button>
          </figcaption>
        </figure>
      </div>
      <dialog
        className="screenZoom"
        ref={zoom}
        aria-label={alt}
        onClick={(e) => {
          if (e.target === zoom.current) zoom.current.close();
        }}
      >
        <div>
          <span>{shot[lang][0]}</span>
          <button onClick={() => zoom.current?.close()}>
            {vi ? "Đóng" : "Close"} ×
          </button>
        </div>
        <img src={src} alt={alt} loading="lazy" />
      </dialog>
    </section>
  );
}

function ReadingWindow({ vi }: Props) {
  const [paragraph, pick] = useState(0);
  const [mode, change] = useState<"translate" | "explain" | "ask" | null>(
    "translate",
  );
  const [state, show] = useState<"open" | "folded" | "closed">("open");
  const sheet = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLButtonElement>(null);
  const origin = useRef({ x: 0, y: 0 });
  const drag = useRef<{
    x: number;
    y: number;
    maxX: number;
    maxY: number;
    id: number;
  } | null>(null);
  const note = notes[paragraph],
    guide = note[vi ? "vi" : "en"];
  function move(x: number, y: number) {
    origin.current = { x, y };
    const area = sheet.current?.parentElement;
    area?.style.setProperty("--dx", x + "px");
    area?.style.setProperty("--dy", y + "px");
  }
  useEffect(() => {
    const reset = () => {
      drag.current = null;
      move(0, 0);
    };
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);
  function flip(next: typeof state) {
    if (next === "closed") {
      pick(0);
      change("translate");
    }
    move(0, 0);
    show(next);
    requestAnimationFrame(() => {
      if (next === "open") sheet.current?.focus({ preventScroll: true });
      else dock.current?.focus({ preventScroll: true });
      if (matchMedia("(max-width: 820px)").matches) {
        sheet.current
          ?.closest("section")
          ?.scrollIntoView({ behavior: "instant" });
      } else if (next !== "open") {
        dock.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
      } else if (
        (sheet.current?.parentElement?.getBoundingClientRect().top ?? 0) < 48
      ) {
        sheet.current?.parentElement?.scrollIntoView({ behavior: "instant" });
      }
    });
  }
  return (
    <div className="deskSurface" data-window={state}>
      <div className="deskThread" aria-hidden="true" />
      <div className="deskEmpty">
        {state === "closed"
          ? vi
            ? "Hiếm khi desktop gọn thế này."
            : "A remarkably clean desktop."
          : vi
            ? "Mình vẫn giữ chỗ cho bạn."
            : "Your place is saved."}
      </div>
      <div
        className="sciWindow"
        ref={sheet}
        tabIndex={-1}
        inert={state !== "open"}
        role="region"
        aria-label={vi ? "Đọc thử với SciRead" : "Try SciRead"}
      >
        <div className="windowBar">
          <div
            className="dragGrip"
            onPointerDown={(e) => {
              if (
                e.button !== 0 ||
                !e.isPrimary ||
                !sheet.current ||
                matchMedia("(max-width: 820px)").matches
              )
                return;
              e.currentTarget.setPointerCapture(e.pointerId);
              const room = sheet.current.parentElement!;
              drag.current = {
                x: e.clientX - origin.current.x,
                y: e.clientY - origin.current.y,
                maxX: (room.clientWidth - sheet.current.offsetWidth) / 2 - 6,
                maxY: sheet.current.offsetTop - 6,
                id: e.pointerId,
              };
            }}
            onPointerMove={(e) => {
              const a = drag.current;
              if (!a || e.pointerId !== a.id) return;
              move(
                Math.max(-a.maxX, Math.min(a.maxX, e.clientX - a.x)),
                Math.max(-a.maxY, Math.min(16, e.clientY - a.y)),
              );
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
            onDoubleClick={() => move(0, 0)}
          >
            <b>SciRead</b>
            <span>{vi ? "Kéo để di chuyển" : "Drag to move"}</span>
          </div>
          <button
            onClick={() => flip("folded")}
            aria-label={vi ? "Thu nhỏ" : "Minimize"}
          >
            −
          </button>
          <button
            onClick={() => flip("closed")}
            aria-label={vi ? "Đóng SciRead" : "Close SciRead"}
          >
            ×
          </button>
        </div>
        <div className="paperSpread">
          <div className="sciPaper">
            <small>
              01 / {vi ? "Chọn một đoạn tiếng Anh" : "Select a passage"}
            </small>
            <h3 lang="en">A shorter route?</h3>
            {notes.map((item, j) => (
              <div key={item.passage}>
                <button
                  lang="en"
                  aria-pressed={paragraph === j}
                  onClick={() => {
                    pick(j);
                    if (!mode) change("translate");
                  }}
                >
                  <span>{item.passage}</span>
                </button>
                {paragraph === j && mode && <p lang="vi">{item.translation}</p>}
              </div>
            ))}
          </div>
          <div className="sciNotes">
            <small>02 / {vi ? "Ghi chú bên lề" : "Margin notes"}</small>
            <div className="sciModes">
              {(["translate", "explain", "ask"] as const).map((key, j) => (
                <button
                  key={key}
                  onClick={() => change(key)}
                  aria-pressed={mode === key}
                >
                  {
                    (vi
                      ? ["Dịch sang VI", "Giải thích", "Hỏi đáp"]
                      : ["Translate to VI", "Explain", "Q&A"])[j]
                  }
                </button>
              ))}
            </div>
            <div aria-live="polite" className="guideText">
              {mode === "translate" && (
                <>
                  <h4>
                    {paragraph === 0
                      ? "Tour → Chu trình"
                      : "Locally optimal → Tối ưu cục bộ"}
                  </h4>
                  <p>
                    {paragraph === 0
                      ? vi
                        ? "Trong bài toán này, “tour” là đường đi qua mỗi điểm đúng một lần rồi trở về nơi xuất phát. Vì vậy, mình dịch là “chu trình”."
                        : "Here, a tour visits every stop once and returns to its starting point. The Vietnamese term “chu trình” captures that return to the start."
                      : vi
                        ? "“Cục bộ” nói về giới hạn của phép thử. Nếu chỉ được đổi hai cạnh mỗi lần thì bạn đã hết cách rút ngắn đường, nhưng một cách sắp xếp khác vẫn có thể tốt hơn."
                        : "The word “locally” limits the claim to one kind of change. The route can’t be shortened with a single swap, but another ordering might still beat it."}
                  </p>
                </>
              )}
              {mode === "explain" &&
                guide.explanation.map((line) => <p key={line}>{line}</p>)}
              {mode === "ask" && (
                <>
                  <b>{guide.question}</b>
                  <SampleAnswer vi={vi} key={paragraph} answer={guide.answer} />
                </>
              )}
              {!mode && (
                <p>
                  {vi
                    ? "Chọn một đoạn để đọc tiếp."
                    : "Pick a passage to keep reading."}
                </p>
              )}
            </div>
            {mode && (
              <button
                className="resumeReading"
                onClick={() => {
                  change(null);
                  sheet.current
                    ?.querySelector<HTMLButtonElement>(
                      ".sciPaper button[aria-pressed=true]",
                    )
                    ?.focus();
                }}
              >
                ↶ {vi ? "Đọc tiếp thôi" : "Back to reading"}
              </button>
            )}
          </div>
        </div>
      </div>
      <button
        ref={dock}
        className="sciDock"
        onClick={() => flip(state === "open" ? "folded" : "open")}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M2 5Q7 4 12 8Q17 4 22 5V19Q17 18 12 21Q7 18 2 19ZM12 8V21" />
        </svg>
        {state === "open"
          ? vi
            ? "Thu nhỏ"
            : "Minimize"
          : state === "folded"
            ? vi
              ? "Đọc tiếp"
              : "Resume reading"
            : vi
              ? "Mở SciRead"
              : "Open SciRead"}
      </button>
    </div>
  );
}

function SideProjects() {
  const [vi, toggle] = useState(
    () => new URLSearchParams(location.search).get("lang") === "vi",
  );
  const [paused, pause] = useState(false);
  const [reduced, reduce] = useState(motion.matches);
  const [lit, light] = useState(true);
  const t = (en: string, vn: string) => (vi ? vn : en);
  const active = useChapters();
  const home = "/" + (vi ? "?lang=vi" : "") + "#side";
  const book = content[vi ? "vi" : "en"].chapters.sciread;
  useEffect(() => {
    const changed = () => reduce(motion.matches);
    motion.addEventListener("change", changed);
    return () => motion.removeEventListener("change", changed);
  }, []);
  useLayoutEffect(() => {
    document.documentElement.lang = vi ? "vi" : "en";
    document.title =
      "SciRead · " + (vi ? "Dự án riêng" : "Side Projects") + " · Anh Khoa";
    const u = new URL(location.href);
    if (vi) u.searchParams.set("lang", "vi");
    else u.searchParams.delete("lang");
    history.replaceState(history.state, "", u);
  }, [vi]);
  return (
    <>
      <header className="spHeader">
        <a href={home} className="brand">
          Anh Khoa
        </a>
        <nav aria-label={t("Side projects", "Dự án riêng")}>
          <a href={home}>← {t("Home", "Trang chủ")}</a>
          {[
            ["desk", t("Try SciRead", "Đọc thử")],
            ["inside", t("Inside the app", "Giao diện")],
            ["story", t("My role", "Vai trò")],
          ].map(([id, title]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {title}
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
            aria-label={t("Switch to Vietnamese", "Đổi sang tiếng Anh")}
            onClick={() => toggle(!vi)}
          >
            <span className={vi ? "" : "active"}>EN</span> /{" "}
            <span className={vi ? "active" : ""}>VI</span>
          </button>
        </div>
      </header>
      <main className={"sideProjects" + (paused || reduced ? " still" : "")}>
        <section id="sciread" className="spCover" data-lit={lit}>
          <div>
            <small>01 / {t("Side projects", "Dự án riêng")} · Windows</small>
            <h1>SciRead</h1>
            <h2>
              {t(
                "I just wanted to finish reading one paper.",
                "Ban đầu, mình chỉ muốn đọc xong một bài báo.",
              )}
            </h2>
            <p>
              {t(
                "A PDF, a translator, a chatbot, and far too many browser tabs. I built SciRead to keep the original, the translation and my questions together.",
                "Một tệp PDF, một công cụ dịch, một chatbot và quá nhiều tab trình duyệt. Mình làm SciRead để đặt bản gốc, bản dịch và câu hỏi ngay cạnh nhau.",
              )}
            </p>
            <div className="spCtas">
              <a href="#desk">{t("Try SciRead", "Đọc thử với SciRead")} ↓</a>
              <a href="#inside">{t("See the app", "Xem giao diện")} →</a>
            </div>
          </div>
          <button
            className="deskSwitch"
            aria-label={t("Reading lamp", "Đèn đọc sách")}
            aria-pressed={lit}
            onClick={() => light(!lit)}
          >
            <DeskPrint />
            <span>
              {lit
                ? t("Turn off the lamp", "Tắt đèn bàn")
                : t("Turn on the lamp", "Bật đèn bàn")}
            </span>
          </button>
        </section>
        <section id="desk" className="spDesk">
          <div className="spLine">
            <span>01 / {t("My reading desk", "Góc đọc của mình")}</span>
            <span>
              {t(
                "Interactive sample · Prepared responses",
                "Bản tương tác · Phản hồi soạn sẵn",
              )}
            </span>
          </div>
          <ReadingWindow vi={vi} />
        </section>
        <Walkthrough vi={vi} />
        <section id="story" className="spStory">
          <div className="spLine">
            <span>03 / {t("My role", "Vai trò của mình")}</span>
            <span>{t("Personal project", "Dự án cá nhân")}</span>
          </div>
          <div>
            <h2>
              {t(
                "One less reason to switch tabs.",
                "Bớt một lý do để chuyển tab.",
              )}
            </h2>
            <div>
              <p>{book.finding}</p>
              <p>
                {t(
                  "My test is simple. When I come back from asking a question, can I find the exact sentence that made me stop?",
                  "Mỗi khi dùng thử, mình tự hỏi một điều. Đọc xong câu trả lời, mình có tìm lại ngay được câu vừa khiến mình dừng lại không?",
                )}
              </p>
            </div>
          </div>
        </section>
        <footer>
          <a href={home}>← {t("Back to Home", "Về trang chủ")}</a>
          <a href="#sciread">{t("Back to top", "Về đầu trang")} ↑</a>
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<SideProjects />);
