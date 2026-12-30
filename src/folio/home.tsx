import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Art } from "./art";
import { Lab, Field, Reader, FlipStudy } from "./labs";
import { profile, content, fieldLinks, results } from "../content/portfolio";
import { en, vn, words } from "./copy";
import { Thinking } from "./thinking";
import "./book.css";
import "./crossing.css";
import { Passage } from "./passages";
import { Finale } from "./finale";
import { FirstLetter, TopicIntro } from "./chapters";
import { useChapters } from "./navigation";
import "./access.css";
const topics = ["nco", "xai", "mec"];
// Old bookmarks pointed at a selected tab. Each study now has its own anchor.
const bookmark = new URL(location.href);
const requested = bookmark.searchParams.get("topic");
if (requested && topics.includes(requested)) {
  bookmark.searchParams.delete("topic");
  if (bookmark.hash === "#research") bookmark.hash = requested;
  history.replaceState(history.state, "", bookmark);
}
function App() {
  const active = useChapters();
  const [vi, toggle] = useState(
      () => new URLSearchParams(location.search).get("lang") === "vi",
    ),
    [reduced, reduce] = useState(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const [pause, hold] = useState(false),
    [hover, focus] = useState(-1);
  const cv = "/cv/" + (vi ? "?lang=vi" : "");
  const stop = reduced || pause,
    lang = vi ? "vi" : "en",
    txt = vi ? vn : en,
    dict = content[lang].chapters;
  const props = { vi, stop };
  const journal = "/research/" + (vi ? "?lang=vi" : "");

  const t = (a: string, b: string) => (vi ? b : a);
  const chapters = [
    ["process", t("Approach", "Tư duy")],
    ["research", t("Research", "Nghiên cứu")],
    ["products", t("Products", "Sản phẩm")],
    ["side", t("Side projects", "Dự án riêng")],
    ["contact", t("Contact", "Liên hệ")],
  ];
  useEffect(() => {
    document.documentElement.lang = lang;
    const url = new URL(location.href);
    if (lang === "vi") url.searchParams.set("lang", "vi");
    else url.searchParams.delete("lang");
    history.replaceState(history.state, "", url);
  }, [lang]);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)"),
      update = () => reduce(m.matches);
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      if (menu.current && !menu.current.contains(event.target as Node))
        menu.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  function swap(change: () => void) {
    const section = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main>section, main>.interlude, .studyChapter, .researchLead, .flip, .lab, .mecDiagram, .findings, .comparison, .planner, .reader",
      ),
    )
      .reverse()
      .find(
        (el) =>
          el.getBoundingClientRect().top <=
          document.querySelector("header")!.offsetHeight + 12,
      );
    const y = section?.getBoundingClientRect().top || 0;
    change();
    requestAnimationFrame(() => {
      if (section)
        scrollBy({
          top: section.getBoundingClientRect().top - y,
          behavior: "instant",
        });
    });
  }
  const entries = [
    ["Email", "mailto:" + profile.email],
    ["LinkedIn", profile.linkedin],
    ["GitHub", profile.github],
    ["CV", cv],
  ];
  return (
    <>
      <header className="homeBar">
        <a className="brand" href="#intro">
          Anh Khoa
        </a>
        <nav aria-label={t("Main navigation", "Điều hướng chính")}>
          <details
            className="jumpMenu"
            ref={menu}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary>
              <span className="menuLong">
                {t("On this page", "Trên trang này")}
              </span>
              <span className="menuShort">{t("Index", "Mục lục")}</span>
              <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                <path
                  d="M1 1l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </summary>
            <div className="jumpLinks">
              {chapters.map(([id, name]) => (
                <a
                  key={id}
                  href={"#" + id}
                  onClick={() => {
                    if (menu.current) menu.current.open = false;
                  }}
                  aria-current={active === id ? "location" : undefined}
                >
                  {name}
                </a>
              ))}
            </div>
          </details>
          <a href={journal}>
            {chapters[1][1]} <span aria-hidden="true">↗</span>
          </a>
          <a href={"/products/" + (vi ? "?lang=vi" : "")}>
            {chapters[2][1]} <span aria-hidden="true">↗</span>
          </a>
          <a href={"/side-projects/" + (vi ? "?lang=vi" : "")}>
            {chapters[3][1]} <span aria-hidden="true">↗</span>
          </a>
          <a href={cv} aria-label={t("CV & Contact", "CV & Liên hệ")}>
            CV <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="prefs">
          {!reduced && (
            <button
              className="pause"
              onClick={() => swap(() => hold(!pause))}
              aria-label={
                pause
                  ? t("Resume motion", "Tiếp tục chuyển động")
                  : t("Pause motion", "Dừng chuyển động")
              }
            >
              {pause
                ? t("▷ Resume motion", "▷ Tiếp tục")
                : t("Ⅱ Pause motion", "Ⅱ Dừng hiệu ứng")}
            </button>
          )}
          <button
            onClick={() => swap(() => toggle(!vi))}
            aria-label={t("Switch to Vietnamese", "Đổi sang tiếng Anh")}
          >
            <span className={vi ? "" : "active"}>EN</span> /{" "}
            <span className={vi ? "active" : ""}>VI</span>
          </button>
        </div>
      </header>
      <main className={stop ? "still" : ""}>
        <section className="hero" id="intro">
          <Art kind="cover" stop={stop} />
          <div className="title">
            <h1>
              <span>Lê Công</span> <strong>Anh</strong> <strong>Khoa</strong>
            </h1>
            <div className="roles" lang="en">
              Aspiring Researcher <i /> Problem Solver <i /> Software Developer
            </div>
            <p>
              {words.university[+vi]}
              <br />
              {words.degree[+vi]}
            </p>
          </div>
          <div className="heroLinks">
            <a className="scroll" href="#how">
              {t("How I think", "Cách mình tư duy")} ↓
            </a>
            <a className="scroll" href="#gnn">
              {t("GNN-TSP results", "Kết quả GNN-TSP")} ↓
            </a>
          </div>
        </section>
        <FirstLetter {...props} />
        <Thinking {...props} />
        <section id="research" className="chapter">
          {topics.map((topic, review) => {
            const study = [dict.nco, dict.xai, dict.nlp][review];
            return (
              <section
                key={topic}
                className="studyChapter"
                id={topic}
                aria-labelledby={topic + "-name"}
              >
                <div className={review === 0 ? "arrival" : undefined}>
                  {review === 0 && (
                    <div className="cap">
                      <span>01 / {txt[5][0]}</span>
                      <a className="journalLink" href={journal}>
                        {t("Explore research", "Xem sổ tay nghiên cứu")} →
                      </a>
                    </div>
                  )}
                  <TopicIntro vi={vi} index={review} stop={stop} />
                  {review === 1 && <FlipStudy vi={vi} />}
                  {review === 0 && (
                    <div className="researchHead">
                      <div className="essay">
                        <h2>
                          {t("A shorter route?", "Có đường nào ngắn hơn?")}
                        </h2>
                        <p>
                          {t(
                            "Can a neural network learn which stops to connect? I compared its choices with a simple rule that favors short edges, then used 2-opt to refine both routes.",
                            "Mạng nơ-ron có học được cách chọn những điểm nên nối với nhau? Mình so sánh với quy tắc ưu tiên cạnh ngắn rồi dùng 2-opt để cải thiện cả hai lộ trình.",
                          )}
                        </p>
                        <small>
                          {t(
                            "A letter for every stop · 2-opt",
                            "Mỗi điểm một lá thư · 2-opt",
                          )}
                        </small>
                        <h3>
                          {t(
                            "Can you outsmart the algorithm?",
                            "Bạn có thể vượt qua thuật toán?",
                          )}
                        </h3>
                        <p>
                          {t(
                            "Trust your intuition. Connect every point, return to the start, and see whether 2-opt can improve your route.",
                            "Tin vào trực giác của mình. Nối tất cả các điểm, quay về điểm xuất phát và xem 2-opt có thể làm tốt hơn không.",
                          )}
                        </p>
                        <p>
                          {t(
                            "2-opt replaces two connections whenever doing so makes the route shorter.",
                            "2-opt thay đổi hai cạnh mỗi khi cách nối mới giúp rút ngắn đường đi.",
                          )}
                        </p>
                        <small>
                          {t(
                            "10 stops here. In my study, 100 routes with 20 stops each.",
                            "Thử với 10 điểm. Trong nghiên cứu, mình dùng 100 bài toán, mỗi bài 20 điểm.",
                          )}
                        </small>
                        <a className="evidence" href="#gnn">
                          {t("Compare my results", "So sánh kết quả")} ↓
                        </a>
                      </div>
                      <Lab {...props} />
                    </div>
                  )}
                </div>
                <div
                  className="findings"
                  id={review === 0 ? "gnn" : undefined}
                  tabIndex={-1}
                >
                  <article>
                    <div>
                      <small>{study.tag}</small>
                      <h3>{study.question}</h3>
                      <details>
                        <summary>
                          {t("Terms in this study", "Giải thích thuật ngữ")}
                        </summary>
                        <p>
                          {
                            [
                              t(
                                "The traveling salesman problem (TSP) asks for a short round trip through every stop. A graph neural network (GNN) uses connections between stops to rank possible edges. GCN is the kind of GNN I tested. LKH-3 gives a reference route, which may not be the shortest possible.",
                                "Bài toán người du lịch (TSP) tìm đường ngắn qua mọi điểm rồi quay về nơi xuất phát. Mạng nơ-ron đồ thị (GNN) dùng liên kết giữa các điểm để xếp hạng các cạnh. GCN là loại GNN mình thử. LKH-3 cho đường đi tham chiếu, chưa chắc ngắn nhất.",
                              ),
                              t(
                                "Explainable AI (XAI) studies why a model makes a prediction. In Colored MNIST, a digit has a shape and a color. My image classifier (a CNN) learned by minimizing average training error (ERM). Swapping ink colors helps reveal which clue it used.",
                                "AI có thể giải thích (XAI) tìm hiểu vì sao mô hình đưa ra dự đoán. Với Colored MNIST, mỗi chữ số có hình dạng và màu mực. Mạng nhận dạng ảnh (CNN) học bằng cách giảm sai số trung bình trên tập huấn luyện (ERM). Đổi màu mực giúp kiểm tra mô hình dựa vào dấu hiệu nào.",
                              ),
                              t(
                                "VTM-MEC explores collaboration among AI specialists in Vietnamese traditional medicine. Retrieval-augmented generation (RAG) looks up relevant passages before drafting an answer.",
                                "VTM-MEC nghiên cứu cách các mô hình AI phối hợp trong lĩnh vực y học cổ truyền Việt Nam. Với RAG, hệ thống tìm đoạn tài liệu liên quan trước khi soạn câu trả lời.",
                              ),
                            ][review]
                          }
                        </p>
                      </details>
                    </div>
                    <div>
                      {review === 0 && (
                        <div className="comparison">
                          <small>
                            {t(
                              "Average gap to LKH-3 after 2-opt · lower is better",
                              "Độ lệch trung bình so với LKH-3 sau 2-opt · thấp hơn là tốt hơn",
                            )}
                          </small>
                          {results.nco.map((v, i) => (
                            <div key={i}>
                              <span>
                                {i ? "GCN" : t("Distance", "Khoảng cách")}
                              </span>
                              <meter min={0} max={4} value={v} />
                              <b>
                                {v.toLocaleString(lang, {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                                %
                              </b>
                            </div>
                          ))}
                        </div>
                      )}
                      <p>{study.body}</p>
                      <p>
                        {study.finding
                          ?.split("**")
                          .map((s, i) => (i % 2 ? <b key={i}>{s}</b> : s))}
                      </p>
                    </div>
                  </article>
                  <a className="journalLink" href={journal + "#" + topic}>
                    {t("Read my notes on", "Đọc ghi chú về")}{" "}
                    {topic.toUpperCase()} →
                  </a>
                </div>
              </section>
            );
          })}
        </section>
        <Passage
          kind="products"
          title={chapters[2][1]}
          stop={stop}
          caption={t(
            "What if the choice were a crop?",
            "Nếu điều cần chọn là một mùa vụ?",
          )}
        />
        <section className="chapter products" id="products">
          <div className="cap">
            <span>02 / {txt[6][0]}</span>
            <span>
              {t(
                "NASA Space Apps · Local top 12 · HCMC",
                "NASA Space Apps · Top 12 vòng TP.HCM",
              )}
            </span>
          </div>
          <div className="banner">
            <h2>FieldMate</h2>
            <h3>{txt[6][1]}</h3>
            <p>
              {dict.fieldmate.body} {dict.fieldmate.finding}
            </p>
          </div>
          <div className="caseLink">
            <a href={"/products/?case=fieldmate" + (vi ? "&lang=vi" : "")}>
              {t("Explore FieldMate", "Khám phá FieldMate")} →
            </a>
            <a className="solid" href={"/products/" + (vi ? "?lang=vi" : "")}>
              {t("Explore all products", "Xem tất cả sản phẩm")} →
            </a>
          </div>
          <Field {...props} />
          <div className="links">
            <a
              className="solid"
              href={"https://field-mate-71055.web.app/?lang=" + lang}
              target="_blank"
              rel="noreferrer"
            >
              {t("Open FieldMate", "Mở FieldMate")} ↗
            </a>
            <a href={fieldLinks[2]}>GitHub ↗</a>
            <a href={fieldLinks[0]}>Video demo ↗</a>
            <a href={fieldLinks[1]}>{t("Submission", "Hồ sơ dự thi")} ↗</a>
          </div>
        </section>
        <Passage
          kind="side"
          title={chapters[3][1]}
          stop={stop}
          caption={t("Back at my desk.", "Trở về góc làm việc.")}
        />
        <section className="chapter side" id="side">
          <div className="cap">
            <span>03 / {txt[7][0]}</span>
            <span>{t("Personal tools", "Công cụ cá nhân")}</span>
          </div>
          <div className="sideTitle">
            <h2>{txt[7][1]}</h2>
            <div>
              <p>{txt[7][2]}</p>
              <a
                className="openDesk"
                href={"/side-projects/" + (vi ? "?lang=vi" : "")}
              >
                {t("Explore SciRead", "Khám phá SciRead")} →
              </a>
            </div>
          </div>
          <Reader vi={vi} />
          <article>
            <h3>
              {t(
                "I just wanted to finish reading one paper.",
                "Ban đầu, mình chỉ muốn đọc xong một bài báo.",
              )}
            </h3>
            <div>
              <p>
                {t(
                  "A PDF, a translator, a chatbot, and far too many browser tabs. Eventually, I decided to bring them a little closer together.",
                  "Một tệp PDF, một công cụ dịch, một chatbot và quá nhiều tab trình duyệt. Cuối cùng, mình quyết định đưa chúng về gần nhau hơn.",
                )}
              </p>
              <p>{dict.sciread.finding}</p>
            </div>
          </article>
        </section>
        <Finale
          caption={t("A letter back.", "Một lời hồi âm.")}
          stop={stop}
          title={chapters[4][1]}
          heading={words.contact[+vi]}
          hover={hover}
        >
          <div className="letter">
            <p className="purpose">
              {t(
                "I’m looking to join an AI research group or lab as a student researcher.",
                "Mình đang tìm cơ hội tham gia nhóm nghiên cứu hoặc phòng lab về AI với tư cách sinh viên nghiên cứu.",
              )}
            </p>
            <p>{words.invite[+vi]}</p>
            <a className="solid" href={"mailto:" + profile.email}>
              {words.connect[+vi]} ↗
            </a>
          </div>
          <div className="out">
            <canvas
              width="1200"
              height="270"
              className="signature art"
              aria-hidden="true"
            />
            <div>
              {entries.map(([l, url], i) => (
                <a
                  key={l}
                  href={url}
                  onMouseEnter={() => focus(i)}
                  onMouseLeave={() => focus(-1)}
                  onFocus={() => focus(i)}
                  onBlur={() => focus(-1)}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </Finale>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
