import { Fragment, useState, useLayoutEffect, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  content,
  profile,
  ids,
  gallery,
  fieldLinks,
  type Chapter,
  type Lang,
} from "./content/portfolio";
import { Curve, Graphic } from "./Graphics";
import { connectMotion, capturePosition } from "./motion";
import "./style.css";
import "./director.css";
import { Journal } from "./Studies";
import { director } from "./content/director";
import { Signature } from "./Print";
import { blank, trace, palette } from "./journey";

function Arrow({ angle = 0 }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M3 10h14m-6-6 6 6-6 6"
        transform={"rotate(" + angle + " 10 10)"}
      />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="#top">
      <img width="41" height="41" alt="" src="/mark.svg" />
      {profile.name}
    </a>
  );
}
function Header({
  lang,
  change,
  reader,
  toggle,
}: {
  reader: boolean;
  toggle: () => void;
  lang: Lang;
  change: (l: Lang) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null),
    button = useRef<HTMLButtonElement>(null);
  const t = content[lang];
  const modes = director[lang];
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("click", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header
      ref={ref}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <Brand />
      <button
        ref={button}
        className="menu control"
        aria-label={t.menu}
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg aria-hidden="true">
          <path d={open ? "M3 3l14 14M17 3L3 17" : "M1 7h18M1 13h18"} />
        </svg>
      </button>
      <nav
        className={"links " + (open ? "open" : "")}
        id="nav"
        aria-label={t.menu}
      >
        <a href="#research">{t.research}</a>
        <a href="#fieldmate">FieldMate</a>
        <a href="#sciread">SciRead</a>
        <button
          className="reader reader-mobile"
          aria-pressed={reader}
          onClick={toggle}
        >
          {modes.intro}
          <span className="reader-state" aria-hidden="true">
            {reader ? modes.readerOn : modes.readerOff}
          </span>
        </button>
      </nav>
      <div className="tools">
        <button
          className="reader reader-desktop"
          aria-label={modes.intro}
          title={modes.intro}
          aria-pressed={reader}
          onClick={() => {
            setOpen(false);
            toggle();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {reader ? (
              <>
                <circle cx="12" cy="12" r="9" />
                <path d="M16 8l-2 6-6 2 2-6Z" />
              </>
            ) : (
              <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
            )}
          </svg>
          <span>{reader ? modes.explore : modes.reader}</span>
        </button>
        <div className="lang" role="group" aria-label={t.language}>
          {(["en", "vi"] as const).map((code) => (
            <button
              key={code}
              lang={code}
              aria-label={code === "en" ? "English" : "Tiếng Việt"}
              aria-pressed={lang === code}
              onClick={() => {
                setOpen(false);
                change(code);
              }}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <a className="outline" href="#contact">
          {t.contact}
          <Arrow angle={-45} />
        </a>
      </div>
    </header>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const t = content[lang];
  const [mode, select] = useState(0);
  function setMode(next: number) {
    trace.curve = next;
    select(next);
  }
  return (
    <section className="hero">
      <div className="intro">
        <h1>{profile.name}</h1>
        <div className="role" lang="en">
          {t.role}
        </div>
        <p>{t.intro}</p>
        <div id="topics">
          {t.topics.map((title, i) => (
            <a key={ids[i]} href={"#" + ids[i]}>
              {title}
            </a>
          ))}
        </div>
        <a className="primary" href="#research">
          {t.explore}
          <Arrow angle={90} />
        </a>
        <a className="research-finding" href="#nco">
          <span>{director[lang].researchFinding}</span>
          <Arrow angle={-45} />
        </a>
      </div>
      <Curve mode={mode} label={t.curves[mode]} />
      <div className="bottom">
        <a className="jump" href="#research">
          <Arrow angle={90} />
          {t.scroll}
        </a>
        <div className="plates">
          <span className="caption" aria-live="polite">
            <b>
              {t.figure} 0{mode + 1}
            </b>{" "}
            &nbsp; {t.curves[mode]}
          </span>
          <button
            className="control"
            aria-label={t.prev}
            onClick={() => setMode((mode + 2) % 3)}
          >
            <Arrow angle={180} />
          </button>
          <button
            className="control"
            aria-label={t.next}
            onClick={() => setMode((mode + 1) % 3)}
          >
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}

function Gallery({ lang, id }: { lang: Lang; id: keyof typeof gallery }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const t = content[lang],
    labels = t.photos[id],
    pictures = gallery[id];
  function move(step: number) {
    selectImage((index + step + pictures.length) % pictures.length);
  }
  function selectImage(i: number) {
    if (!trace.photos.includes(pictures[i])) trace.photos.push(pictures[i]);
    setIndex(i);
  }
  return (
    <>
      <div className="thumbs">
        {pictures.map((file, i) => (
          <button
            key={file}
            aria-label={t.view + " · " + labels[i]}
            onClick={() => {
              selectImage(i);
              ref.current?.showModal();
            }}
          >
            <img src={"/images/" + file} alt={labels[i]} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog
        ref={ref}
        aria-label={t.chapters[id].title}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="viewer">
          <button
            className="control close"
            aria-label={t.close}
            onClick={() => ref.current?.close()}
          >
            <svg aria-hidden="true">
              <path d="M3 3l14 14M17 3L3 17" />
            </svg>
          </button>
          <img
            src={"/images/" + pictures[index]}
            alt={labels[index]}
            loading="lazy"
          />
          <div>
            <button
              className="control"
              aria-label={t.prev}
              onClick={() => move(-1)}
            >
              <Arrow angle={180} />
            </button>
            <p aria-live="polite">
              {index + 1} / {pictures.length} · {labels[index]}{" "}
              {id === "sciread" && t.hidden}
            </p>
            <button
              className="control"
              aria-label={t.next}
              onClick={() => move(1)}
            >
              <Arrow />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

function Story({ lang, id }: { lang: Lang; id: Chapter }) {
  const t = content[lang],
    chapter = t.chapters[id];
  const project = id === "fieldmate" || id === "sciread";
  const Title = project ? "h2" : "h3";
  return (
    <article className="scene" aria-labelledby={id + "-title"}>
      <div
        className="story"
        id={id}
        style={{ "--accent": palette[ids.indexOf(id)] } as React.CSSProperties}
      >
        <span className="folio" aria-hidden="true">
          0{ids.indexOf(id) + 1}
          <svg viewBox="0 0 190 54" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => {
              const k = i / 13,
                phase = ids.indexOf(id) * 1.3;
              const wave = Array.from({ length: 96 }, (_, j) => {
                const t = j / 95;
                const y =
                  27 +
                  23 *
                    Math.sin(Math.PI * t) ** 2 *
                    Math.sin(t * (10 + phase) + k * 4 + phase);
                return j * 2 + "," + y.toFixed(2);
              });
              return (
                <polyline
                  key={i}
                  points={wave.join(" ")}
                  pathLength="1"
                  opacity={i % 5 ? 0.46 : 0.92}
                />
              );
            })}
          </svg>
        </span>
        <Title id={id + "-title"}>
          {chapter.title.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 ? " " : null}
              <span style={{ "--beat": i } as React.CSSProperties}>{word}</span>
            </Fragment>
          ))}
        </Title>
        <span className="index">{chapter.tag}</span>
        <p className="question">{chapter.question}</p>
        <p>{chapter.body}</p>
        {chapter.finding && (
          <p className="result">
            {chapter.finding
              .split("**")
              .map((v, i) => (i % 2 ? <strong key={i}>{v}</strong> : v))}
          </p>
        )}
        {project && <Gallery id={id} lang={lang} />}
        {id === "fieldmate" && (
          <div className="links">
            {fieldLinks.map((link, i) => (
              <a key={link} href={link}>
                {t.projectLinks[i]} <Arrow angle={-45} />
              </a>
            ))}
          </div>
        )}
        <Journal lang={lang} id={id} />
      </div>
      <Graphic id={id} lang={lang} />
    </article>
  );
}
function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [reader, read] = useState(false);
  const [edition, reset] = useState(0);
  function restart() {
    Object.assign(trace, blank());
    window.history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: "instant" });
    reset((e) => e + 1);
  }
  const restore = useRef<null | (() => void)>(null);
  const t = content[lang];
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("reading", reader);
    const disconnect = connectMotion(reader);
    if (edition > 0 && scrollY === 0)
      document
        .querySelector<HTMLElement>("header .brand")
        ?.focus({ preventScroll: true });
    restore.current?.();
    restore.current = null;
    return disconnect;
  }, [lang, reader, edition]);
  function change(next: Lang) {
    if (next === lang) return;
    restore.current = capturePosition();
    setLang(next);
  }
  return (
    <>
      <a className="skip" href="#research">
        {t.jump}
      </a>
      <div className="progress" />
      <Header
        lang={lang}
        change={change}
        reader={reader}
        toggle={() => {
          restore.current = capturePosition();
          read(!reader);
        }}
      />
      <canvas className="thread" aria-hidden="true" />
      <main id="top" key={edition}>
        <Hero lang={lang} />
        <section id="research" className="research">
          <h2>{t.heading}</h2>
          <p>{t.subheading}</p>
        </section>
        <div className="journey">
          {ids.map((id) => (
            <Story key={id} lang={lang} id={id} />
          ))}
        </div>
        <section id="contact" className="contact">
          <div>
            <h2>
              {t.invite[0]}
              <em>{t.invite[1]}</em>
            </h2>
            <p>{t.message}</p>
            <a className="email" href={"mailto:" + profile.email}>
              {profile.email}
              <Arrow angle={-45} />
            </a>
            <div className="links">
              <a href={profile.github}>
                GitHub <Arrow angle={-45} />
              </a>
              <a href={profile.linkedin}>
                LinkedIn <Arrow angle={-45} />
              </a>
            </div>
          </div>
          <Signature lang={lang} restart={restart} />
        </section>
      </main>
      <footer>
        <Brand />
        <a href="#top">
          {t.back} <Arrow angle={-90} />
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
