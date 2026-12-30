import { Engineering } from "./engineering";
import "./engineering.css";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { content, fieldLinks } from "../content/portfolio";
import { Panorama, Field } from "./labs";
import "./book.css";
import "./edition.css";
import "./chapters.css";
import "./access.css";
import "./products.css";
import { useChapters } from "./navigation";
import { products } from "./catalog";
import "./catalog.css";
import { CaseStory, DemoPlayer, Placement, caseHref } from "./story";
import "./story.css";
const caseId = new URLSearchParams(location.search).get("case");
const selected = products.find((x) => x.id === caseId);
const fieldCase = selected?.id === "fieldmate";
const next =
  selected && products[(products.indexOf(selected) + 1) % products.length];
function Catalog({ vi }: { vi: boolean }) {
  const i = Number(vi);
  const t = (en: string, vn: string) => (vi ? vn : en);
  return (
    <>
      <section className="collection" id="collection">
        <div className="albumTitle">
          <h1>{t("Products", "Sản phẩm")}</h1>
          <p>
            {t(
              "In Trà Cú, too little rain can change what a farmer plants. In Singapore, a downpour can change a day’s itinerary. Those are two of the five problems my teammates and I took on.",
              "Ở Trà Cú, ít mưa khiến người trồng lúa phải tính lại mùa vụ. Ở Singapore, một cơn mưa có thể đổi cả lịch trình. Đó là hai trong năm bài toán mình cùng đồng đội tìm cách giải.",
            )}
          </p>
        </div>
        <div
          className="stamps"
          role="navigation"
          aria-label={t("Choose a product", "Chọn sản phẩm")}
        >
          {products.map((product) => (
            <a
              key={product.id}
              href={caseHref(product.id, vi)}
              aria-label={product.name + " · " + product.question[i]}
            >
              <img
                src={"/images/products/" + product.id + ".svg"}
                alt=""
                width="500"
                height="588"
              />
            </a>
          ))}
        </div>
        <div className="albumRule">
          <span>
            {t(
              "Select a stamp to read the story",
              "Chọn một con tem để đọc câu chuyện",
            )}
          </span>
          <span>01 – 05</span>
        </div>
      </section>
      {products.map((product, n) => {
        return (
          <article
            className="entry"
            key={product.id}
            id={product.id}
            aria-labelledby={product.id + "-name"}
          >
            <div className="entryTitle">
              <h2 id={product.id + "-name"}>{product.name}</h2>
              <p>{product.question[i]}</p>
              <div className="entryLinks">
                <a className="solid" href={caseHref(product.id, vi)}>
                  {t("Read the story", "Xem câu chuyện")} →
                </a>
                <a
                  href={"https://github.com/" + product.repo}
                  aria-label={product.name + " · GitHub"}
                >
                  GitHub ↗
                </a>
              </div>
            </div>
            <div className="entryCopy">
              <p>{product.need[i]}</p>
              <h3>{t("Product decision", "Quyết định thiết kế")}</h3>
              <p>{product.choice[i]}</p>
              <h3>{t("How it works", "Công nghệ áp dụng")}</h3>
              <p>{product.engineering[i]}</p>
              <h3>{t("My contribution", "Phần mình thực hiện")}</h3>
              <p>{product.role[i]}</p>
              <a
                className="entryNext"
                href={
                  n + 1 < products.length
                    ? "#" + products[n + 1].id
                    : "#collection"
                }
              >
                {n + 1 < products.length
                  ? t("Next · ", "Tiếp theo · ") + products[n + 1].name + " ↓"
                  : t("All products", "Tất cả sản phẩm") + " ↑"}
              </a>
            </div>
          </article>
        );
      })}
    </>
  );
}

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function Products() {
  const active = useChapters();
  const [vi, setVi] = useState(
    new URLSearchParams(location.search).get("lang") === "vi",
  );
  const [paused, pause] = useState(false);
  const [minimal, reduce] = useState(reduced.matches);
  const stop = minimal || paused;
  const lang = vi ? "vi" : "en";
  const t = (en: string, vn: string) => (vi ? vn : en);
  const home = "/" + (vi ? "?lang=vi" : "") + "#products";
  const story = content[lang].chapters.fieldmate;
  const app = "https://field-mate-71055.web.app/?lang=" + lang;
  useEffect(() => {
    const sync = () => reduce(reduced.matches);
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      (selected ? selected.name + " · " : "") +
      (vi ? "Sản phẩm" : "Products") +
      " · Anh Khoa";
    const url = new URL(location.href);
    if (vi) url.searchParams.set("lang", "vi");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }, [vi, lang]);
  return (
    <>
      <header className="caseHeader">
        <a
          className="brand"
          aria-label={t("Anh Khoa · Home", "Anh Khoa · Trang chủ")}
          href={home}
        >
          Anh Khoa
        </a>
        <nav aria-label={t("Case study", "Câu chuyện dự án")}>
          {selected ? (
            <>
              <a
                href={"/products/" + (vi ? "?lang=vi" : "") + "#" + selected.id}
              >
                ← {t("Products", "Sản phẩm")}
              </a>
              <a
                aria-current={active === "decision" ? "location" : undefined}
                href="#decision"
              >
                {t("Problem", "Bài toán")}
              </a>
              <a
                aria-current={
                  active === (fieldCase ? "season" : "solution")
                    ? "location"
                    : undefined
                }
                href={fieldCase ? "#season" : "#solution"}
              >
                {fieldCase
                  ? t("Simulation", "Mô phỏng")
                  : t("Solution", "Giải pháp")}
              </a>
              <a
                href="#engineering"
                aria-current={active === "engineering" ? "location" : undefined}
              >
                {t("Engineering", "Kỹ thuật")}
              </a>
              <a
                aria-current={active === "team" ? "location" : undefined}
                href="#team"
              >
                {t("My role", "Vai trò")}
              </a>
            </>
          ) : (
            products.map((product) => (
              <a
                key={product.id}
                aria-current={active === product.id ? "location" : undefined}
                href={"#" + product.id}
              >
                {product.id === "griductive" ? "Griductive" : product.name}
              </a>
            ))
          )}
        </nav>
        <div className="prefs">
          {!minimal && (
            <button className="pause" onClick={() => pause(!paused)}>
              {paused
                ? t("Resume motion", "Tiếp tục")
                : t("Pause motion", "Dừng hiệu ứng")}
            </button>
          )}
          <button
            onClick={() => {
              const section = document.getElementById(active);
              const y = section?.getBoundingClientRect().top ?? 0;
              setVi(!vi);
              if (section)
                requestAnimationFrame(() =>
                  scrollBy({
                    top: section.getBoundingClientRect().top - y,
                    behavior: "instant",
                  }),
                );
            }}
            aria-label={t("Switch to Vietnamese", "Đổi sang tiếng Anh")}
          >
            <span className={!vi ? "active" : ""}>EN</span> /{" "}
            <span className={vi ? "active" : ""}>VI</span>
          </button>
        </div>
      </header>
      <main className={"productStory" + (stop ? " still" : "")}>
        {!selected ? (
          <Catalog vi={vi} />
        ) : !fieldCase ? (
          <CaseStory key={selected.id} product={selected} vi={vi} />
        ) : (
          <>
            <section className="fieldCover">
              <div className="fieldIntro">
                <div>
                  <h1>FieldMate</h1>
                  <Placement vi={vi} />
                  <div className="proofLinks">
                    <a href={app}>{t("Open FieldMate", "Mở FieldMate")} ↗</a>
                    <a href={fieldLinks[2]}>GitHub ↗</a>
                    <DemoPlayer
                      vi={vi}
                      productName="FieldMate"
                      url={fieldLinks[0]}
                    />
                    <a href={fieldLinks[1]}>
                      {t("Competition submission", "Hồ sơ dự thi")} ↗
                    </a>
                  </div>
                </div>
                <div>
                  <p>{t("What should I plant next?", "Vụ tới trồng gì?")}</p>
                  <p>
                    {t(
                      "Our team built FieldMate to help farmers compare crop rotations using satellite data and observations from their own fields.",
                      "Nhóm mình xây dựng FieldMate để nông dân so sánh các phương án luân canh dựa trên dữ liệu vệ tinh và quan trắc tại ruộng.",
                    )}
                  </p>
                  <a
                    aria-current={active === "season" ? "location" : undefined}
                    href="#season"
                  >
                    {t("Try a growing season", "Thử lên kế hoạch mùa vụ")} ↓
                  </a>
                </div>
              </div>
              <Panorama vi={vi} stop={stop} />
            </section>
            <section className="decision" id="decision">
              <h2>
                <span>{t("One field.", "Một thửa ruộng,")}</span>{" "}
                <span>{t("Three choices.", "ba lựa chọn.")}</span>
              </h2>
              <div>
                <p>
                  {t(
                    "Imagine you’ve grown rice for nine seasons. Your seed is ready, but the rain has slowed. Do you plant rice again, switch to mung beans or let the field rest?",
                    "Bạn vừa trồng chín vụ lúa liên tiếp. Giống đã sẵn, nhưng mưa lại ít. Bạn sẽ tiếp tục trồng lúa, chuyển sang đậu xanh hay cho đất nghỉ?",
                  )}
                </p>
                <p>
                  {t(
                    "Resting the field saves water but leaves you without a harvest to sell. Mung beans could bring in income, but how well can your plot drain when the fields next door are flooded?",
                    "Cho đất nghỉ thì tiết kiệm nước, nhưng vụ này bạn sẽ không có gì để bán. Trồng đậu có thể mang lại thu nhập, nhưng ruộng sẽ thoát nước thế nào khi những thửa bên cạnh vẫn đang ngập?",
                  )}
                </p>
              </div>
            </section>
            <section className="season" id="season">
              <h2>
                {t(
                  "What matters most this season?",
                  "Vụ này, bạn ưu tiên điều gì?",
                )}
              </h2>
              <p>
                {t(
                  "Change the priority to see how the three plans rank. The scores illustrate the trade-offs in a simulated season.",
                  "Đổi ưu tiên để xem thứ hạng của ba phương án thay đổi ra sao. Điểm số minh họa những đánh đổi trong một mùa vụ giả lập.",
                )}
              </p>
              <Field vi={vi} stop={stop} expanded />
            </section>
            <Engineering vi={vi} product={selected} />
            <section className="teamStory" id="team">
              <div className="decision">
                <h2>{t("My part in FieldMate", "Phần mình đảm nhận")}</h2>
                <div>
                  <p>{story.body}</p>
                  <p>{story.finding}</p>
                </div>
              </div>
              <div className="eventPhotos">
                <figure>
                  <img
                    loading="lazy"
                    src="/images/pitch.jpg"
                    alt={t(
                      "A team member presenting the FieldMate prototype",
                      "Thành viên nhóm thuyết trình về nguyên mẫu FieldMate",
                    )}
                  />
                  <figcaption>
                    {t("Pitching the idea", "Trình bày ý tưởng")}
                  </figcaption>
                </figure>
                <figure>
                  <img
                    loading="lazy"
                    src="/images/team.jpg"
                    alt={t(
                      "The FieldMate team at the local round in Ho Chi Minh City",
                      "Nhóm FieldMate tại vòng thi ở TP.HCM",
                    )}
                  />
                  <figcaption>
                    {t("Our team in Ho Chi Minh City", "Nhóm mình tại TP.HCM")}
                  </figcaption>
                </figure>
                <figure className="screenFive">
                  <a
                    href="/images/fieldmate.png"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      loading="lazy"
                      src="/images/fieldmate.png"
                      alt={story.description}
                    />
                  </a>
                  <figcaption>{story.caption}</figcaption>
                </figure>
              </div>
            </section>
          </>
        )}
        <footer>
          {selected ? (
            <a href={"/products/" + (vi ? "?lang=vi" : "") + "#" + selected.id}>
              ← {t("All products", "Tất cả sản phẩm")}
            </a>
          ) : (
            <a href={home}>← {t("Back to Home", "Về trang chủ")}</a>
          )}
          <a href="#root">{t("Back to top", "Về đầu trang")} ↑</a>
          {next && (
            <a href={caseHref(next.id, vi)}>
              {t("Next", "Tiếp theo")} · {next.name} →
            </a>
          )}
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Products />);
