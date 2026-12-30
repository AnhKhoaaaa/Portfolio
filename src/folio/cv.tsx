import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { profile } from "../content/portfolio";
import { bird, sun } from "./flight";
import { useChapters } from "./navigation";
import { sections, hotspots } from "./cvContent";
import "./book.css";
import "./access.css";
import "./cv.css";

const pdf = "/cv/Anh-Khoa.pdf";
const page = "/cv/page.webp";
const motion = matchMedia("(prefers-reduced-motion: reduce)");

function Post() {
  const stamp = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = stamp.current!.getContext("2d")!;
    c.fillStyle = "#214d47";
    c.fillRect(0, 0, 300, 330);
    sun(c, 158, 146, 112);
    bird(c, 134, 177, 0.88, 0.56, 0.84, true);
  }, []);
  return (
    <span className="post" aria-hidden="true">
      <span className="stationery">
        <span className="backFold" />
        <img src={page} alt="" width="1836" height="2376" />
        <svg viewBox="0 0 520 306" className="pocket">
          <defs>
            <pattern
              id="hatch"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <path d="M0 0V5" stroke="#86451c" strokeWidth=".8" />
            </pattern>
            <linearGradient id="fold" x2=".35" y2="1">
              <stop stopColor="#ffdfab" />
              <stop offset="1" stopColor="#edb77a" />
            </linearGradient>
          </defs>
          <path d="M0 0L260 163 520 0V306H0Z" fill="#e4a565" stroke="#ad632d" />
          <path d="M0 0L260 163 520 0V306H0Z" fill="url(#hatch)" opacity=".6" />
          <path
            d="M0 306L221 151Q260 124 299 151L520 306Z"
            fill="url(#fold)"
            stroke="#99511d"
            strokeWidth="1.2"
          />
          <path
            d="M6 302H514M5 7V296M515 7V296"
            stroke="#ffebbe"
            fill="none"
            strokeWidth="3"
          />
          <path
            d="M12 292H508"
            stroke="#a04b1f"
            strokeWidth="5"
            strokeDasharray="18 16"
          />
          <path
            d="M29 292H508"
            stroke="#275954"
            strokeWidth="5"
            strokeDasharray="16 18"
          />
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d="M67 245q26 -10 52 0t52 0"
              transform={"translate(0 " + i * 4 + ")"}
              stroke="#774321"
              fill="none"
              opacity=".65"
            />
          ))}
        </svg>
        <span className="airStamp">
          <canvas ref={stamp} width="300" height="330" />
          VIỆT NAM
        </span>
        <svg
          viewBox="0 0 130 130"
          className="postmark"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="65" cy="65" r="58" />
          <circle cx="65" cy="65" r="53" />
          <circle cx="65" cy="65" r="34" />
          <path id="round" d="M22 65a43 43 0 1 1 86 0a43 43 0 1 1 -86 0" />
          <text
            stroke="none"
            fill="currentColor"
            fontSize="12"
            letterSpacing="2"
          >
            <textPath href="#round" startOffset="2%">
              HỒ CHÍ MINH · VIỆT NAM ·
            </textPath>
          </text>
          <text
            x="65"
            y="73"
            textAnchor="middle"
            fontFamily="Flight"
            fontSize="27"
            fill="currentColor"
            stroke="none"
          >
            AK
          </text>
        </svg>
        <span className="postName">Anh Khoa</span>
      </span>
    </span>
  );
}

function CV() {
  const [vi, switchLang] = useState(
    new URLSearchParams(location.search).get("lang") === "vi",
  );
  const [paused, pause] = useState(false);
  const [reduce, setReduce] = useState(motion.matches);
  const [copied, copy] = useState("");
  const [scale, zoom] = useState(1);
  const [highlight, mark] = useState(0);
  const drag = useRef({ x: 0, y: 0 });
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const active = useChapters();
  const t = (a: string, b: string) => (vi ? b : a);
  const lang = vi ? "?lang=vi" : "";
  const title = t("CV & Contact", "CV & Liên hệ");
  const local = (url: string) => {
    const u = new URL(url, location.origin);
    if (vi) u.searchParams.set("lang", "vi");
    return u.pathname + u.search + u.hash;
  };
  useLayoutEffect(() => {
    document.documentElement.lang = vi ? "vi" : "en";
    document.title = title + " · Lê Công Anh Khoa";
    history.replaceState(history.state, "", "/cv/" + lang + location.hash);
  }, [vi, lang, title]);
  useEffect(() => {
    const update = () => setReduce(motion.matches);
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => copy(""), 2200);
    return () => clearTimeout(timer);
  }, [copied]);
  function open(top = 0) {
    const pane = scroll.current!;
    mark(top);
    dialog.current!.showModal();
    zoom(top ? Math.max(1, Math.ceil((850 / pane.clientWidth) * 4) / 4) : 1);
    requestAnimationFrame(() => {
      pane.scrollTop = Math.max(0, (top * pane.scrollHeight) / 792 - 24);
      pane.scrollLeft = 0;
    });
  }
  function resize(next: number) {
    const pane = scroll.current!;
    const y = pane.scrollTop / pane.scrollHeight;
    const x = (pane.scrollLeft + pane.clientWidth / 2) / pane.scrollWidth;
    zoom(next);
    requestAnimationFrame(() => {
      pane.scrollTop = pane.scrollHeight * y;
      pane.scrollLeft = pane.scrollWidth * x - pane.clientWidth / 2;
    });
  }
  const read = t("Open CV", "Mở CV");
  return (
    <>
      <header className="cvBar">
        <a className="brand" href={"/" + lang}>
          Anh Khoa
        </a>
        <nav aria-label={title}>
          <a href={"/" + lang}>← {t("Home", "Trang chủ")}</a>
          {[
            ["cv", "CV"],
            ["profile", t("Profile", "Hồ sơ")],
            ["contact", t("Contact", "Liên hệ")],
          ].map(([id, name]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="prefs">
          {!reduce && (
            <button className="pause" onClick={() => pause(!paused)}>
              {paused
                ? t("▷ Resume motion", "▷ Tiếp tục")
                : t("Ⅱ Pause motion", "Ⅱ Dừng hiệu ứng")}
            </button>
          )}
          <button
            onClick={() => switchLang(!vi)}
            aria-label={t("Switch to Vietnamese", "Đổi sang tiếng Anh")}
          >
            <span className={!vi ? "active" : ""}>EN</span> /{" "}
            <span className={vi ? "active" : ""}>VI</span>
          </button>
        </div>
      </header>
      <main className={"cvPage" + (paused || reduce ? " still" : "")}>
        <section id="cv">
          <div className="cvIntro">
            <small>
              {title} <i /> {t("Ho Chi Minh City", "TP. Hồ Chí Minh")}
            </small>
            <h1>
              <span>Lê Công</span> Anh Khoa
            </h1>
            <p>
              {t(
                "I study computer science at VNUHCM University of Science. I’m looking for an AI research group where I can design experiments and build tools to test ideas.",
                "Mình học Khoa học máy tính tại Trường Đại học Khoa học tự nhiên, ĐHQG-HCM. Mình muốn tham gia một nhóm nghiên cứu AI để thiết kế thí nghiệm và xây công cụ kiểm chứng ý tưởng.",
              )}
            </p>
            <div className="cvActions">
              <button className="solid" onClick={() => open()}>
                {read} <span>↗</span>
              </button>
              <a href={pdf} download>
                {t("Download PDF", "Tải PDF")} ↓
              </a>
            </div>
          </div>
          <button
            className="postButton"
            onClick={() => open()}
            aria-label={read}
          >
            <Post />
          </button>
        </section>
        <section id="profile" className="cvIndex">
          <div>
            <small>{t("On the page", "Mục lục CV")}</small>
            <h2>{t("Profile", "Hồ sơ")}</h2>
          </div>
          <div>
            {sections.map(({ name, rows, top }, i) => (
              <details key={name[0]} open={i === 0}>
                <summary>
                  <span>0{i + 1}</span>
                  {name[+vi]}
                  <span aria-hidden="true">+</span>
                </summary>
                <div className="cvRows">
                  {rows.map(({ title, link, body }) => (
                    <article key={title[0]}>
                      <h3>
                        {link ? (
                          <a href={local(link)}>{title[+vi]} ↗</a>
                        ) : (
                          title[+vi]
                        )}
                      </h3>
                      <p>{body[+vi]}</p>
                    </article>
                  ))}
                  <button onClick={() => open(top)}>
                    {t("Find in CV", "Xem trong CV")} ↗
                  </button>
                </div>
              </details>
            ))}
          </div>
        </section>
        <section id="contact" className="cvContact">
          <small>{t("Contact", "Liên hệ")}</small>
          <h2>{t("What are you working on?", "Bạn đang tìm hiểu điều gì?")}</h2>
          <p>
            {t(
              "If you have a research question or a project in mind, I’d love to hear about it.",
              "Nếu bạn đang theo đuổi một câu hỏi nghiên cứu hay ấp ủ một dự án, mình rất muốn nghe bạn kể.",
            )}
          </p>
          <div>
            <a href={"mailto:" + profile.email}>{profile.email} ↗</a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(profile.email);
                  copy("yes");
                } catch {
                  copy("manual");
                }
              }}
              aria-live="polite"
            >
              {copied === "yes"
                ? t("Copied ✓", "Đã chép ✓")
                : copied === "manual"
                  ? t("Select the email to copy", "Chọn địa chỉ để sao chép")
                  : t("Copy email", "Chép email")}
            </button>
          </div>
          <footer>
            <a href={profile.github}>GitHub ↗</a>
            <a href={profile.linkedin}>LinkedIn ↗</a>
            <a href="#cv">{t("Back to top", "Về đầu trang")} ↑</a>
          </footer>
        </section>
        <dialog
          ref={dialog}
          className="cvViewer"
          aria-label={t("CV reader", "Trình đọc CV")}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <div className="cvToolbar">
            <button
              aria-label={t("Zoom out", "Thu nhỏ")}
              disabled={scale <= 1}
              onClick={() => resize(scale - 0.25)}
            >
              −
            </button>
            <button
              aria-label={t("Fit width", "Vừa chiều ngang")}
              onClick={() => resize(1)}
            >
              {scale * 100}%
            </button>
            <button
              aria-label={t("Zoom in", "Phóng to")}
              disabled={scale >= 4}
              onClick={() => resize(scale + 0.25)}
            >
              +
            </button>
            <a href={pdf} download>
              PDF ↓
            </a>
            <button onClick={() => dialog.current?.close()}>
              {t("Close", "Đóng")} ×
            </button>
          </div>
          <div
            ref={scroll}
            className="cvViewport"
            data-zoom={scale > 1}
            tabIndex={0}
            role="region"
            aria-label={read}
          >
            <div
              style={{ width: scale * 100 + "%" }}
              onPointerDown={(e) => {
                if (
                  e.pointerType !== "mouse" ||
                  scale <= 1 ||
                  e.button !== 0 ||
                  e.target instanceof HTMLAnchorElement
                )
                  return;
                const pane = scroll.current!;
                drag.current = {
                  x: e.clientX + pane.scrollLeft,
                  y: e.clientY + pane.scrollTop,
                };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (
                  e.pointerType !== "mouse" ||
                  !e.currentTarget.hasPointerCapture(e.pointerId)
                )
                  return;
                const pane = scroll.current!;
                pane.scrollLeft = drag.current.x - e.clientX;
                pane.scrollTop = drag.current.y - e.clientY;
              }}
            >
              <img
                src={page}
                draggable={false}
                width="1836"
                height="2376"
                alt={t(
                  "Lê Công Anh Khoa’s CV in English. A text summary is available in Profile.",
                  "CV tiếng Anh của Lê Công Anh Khoa. Bản tóm tắt bằng chữ nằm trong phần Hồ sơ.",
                )}
              />
              {highlight > 0 && (
                <span
                  aria-hidden="true"
                  className="cvMark"
                  style={{ top: ((highlight - 2) / 792) * 100 + "%" }}
                />
              )}
              {hotspots.map(([label, url, x, y, width]) => (
                <a
                  key={label}
                  aria-label={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    left: (x / 612) * 100 + "%",
                    top: (y / 792) * 100 + "%",
                    width: (width / 612) * 100 + "%",
                    height: "1.76%",
                  }}
                />
              ))}
            </div>
          </div>
        </dialog>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<CV />);
