import { createThread } from "./thread";
import { remember, palette } from "./journey";
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const all = (s: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(s));

// Anchor the line being read, even when the translation changes the section height.
export function capturePosition() {
  const line = innerHeight * 0.43;
  const anchors = all(
    ".hero, .research, .story h2, .story h3, .story p, .visual, .contact, footer",
  );
  const nearest = anchors
    .filter((el) => !el.matches(".stage-on .visual"))
    .map((el) => ({ el, top: el.getBoundingClientRect().top }))
    .sort((a, b) => Math.abs(a.top - line) - Math.abs(b.top - line))[0];
  const start = scrollY < 80;
  const article = nearest.el.closest(".scene")?.querySelector(".story");
  const delta = article?.getBoundingClientRect().top;
  return () => {
    if (start) return;
    window.scrollBy({
      top:
        nearest.el.matches(".stage-on .visual") &&
        article &&
        delta !== undefined
          ? article.getBoundingClientRect().top -
            Math.max(90, Math.min(line, delta))
          : nearest.el.getBoundingClientRect().top - nearest.top,
      behavior: "instant",
    });
  };
}

export function connectMotion(reader: boolean) {
  const thread = createThread();
  const fine = matchMedia("(pointer:fine)");
  const art = all(".art")[0];
  let quiet = false,
    active = -1,
    pending = 0;
  function point(e: PointerEvent) {
    if (quiet || !fine.matches) return;
    const x = e.clientX / innerWidth - 0.64,
      y = e.clientY / height - 0.5;
    art.style.translate = x * 28 + "px " + y * 24 + "px";
    art.style.rotate = x * 6 + "deg";
  }
  function leave() {
    art.style.translate = "none";
    art.style.rotate = "none";
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const panels = all(".story"),
    figs = all(".visual");
  const journey = all(".journey")[0],
    hero = all(".hero")[0],
    canvas = all(".art canvas")[0],
    progress = all(".progress")[0];
  let chapters: number[] = [],
    last = 0;
  let stops: number[] = [],
    sticky = false,
    height = 0,
    heroHeight = 0,
    total = 1,
    frame = 0,
    focusLine = 0;
  const phases: number[] = [],
    offsets: number[] = [];
  function measure() {
    const header = all("header")[0].offsetHeight;
    height = innerHeight;
    focusLine = (height + header) / 2;
    heroHeight = hero.offsetHeight;
    quiet = reduced.matches || reader;
    if (quiet) leave();
    sticky =
      innerWidth > 900 &&
      !quiet &&
      figs.every((el) => el.offsetHeight < height - header - 16);
    journey.classList.toggle("stage-on", sticky);
    panels.forEach((el, i) => el.style.setProperty("--row", String(i + 1)));
    const tops = figs.map((el) => focusLine - el.offsetHeight / 2);
    figs.forEach((el, i) => el.style.setProperty("--top", tops[i] + "px"));
    chapters = panels.map((el) => el.getBoundingClientRect().top + scrollY);
    last =
      chapters.at(-1)! + panels[panels.length - 1].offsetHeight + height * 0.35;
    stops = (sticky ? panels : figs).map((el) => {
      const box = el.getBoundingClientRect();
      return scrollY + box.top + box.height / 2;
    });
    thread.resize(quiet);
    total = Math.max(1, document.documentElement.scrollHeight - height);
    phases.length = offsets.length = 0;
    update();
  }
  function update() {
    const y = scrollY,
      mid = y + focusLine;
    progress.style.transform = "scaleX(" + clamp(y / total) + ")";
    if (y < heroHeight + height || quiet) {
      const h = quiet ? 0 : clamp(y / heroHeight);
      canvas.style.transform =
        "translate3d(0," +
        h * 12 +
        "%,0) rotate(" +
        h * 28 +
        "deg) scale(" +
        (1 - h * 0.14) +
        ")";
    }
    let start = 0;
    while (start < stops.length - 1 && mid > stops[start + 1]) start++;
    const percent = clamp(
      (mid - stops[start]) / ((stops[start + 1] ?? Infinity) - stops[start]),
    );
    const blend = clamp((percent - 0.17) / 0.66);
    const position = start + blend * blend * (3 - 2 * blend);
    const next =
      mid < chapters[0] || mid > last
        ? -1
        : chapters.reduce((found, top, i) => (mid >= top ? i : found), -1);
    if (next !== active) {
      active = next;
      clearTimeout(pending);
      if (next >= 0) pending = window.setTimeout(() => remember(next), 200);
      progress.style.background = palette[next] ?? "var(--rose)";
    }
    const first = clamp(
      1 - Math.abs(y + height * 0.32 - heroHeight) / (0.47 * height),
    );
    thread.paint(
      y,
      focusLine,
      position,
      sticky ? Math.sin(Math.PI * blend) ** 2 : 0,
      first * first,
    );
    figs.forEach((el, i) => {
      const offset = sticky ? Math.max(-1, Math.min(1, i - position)) : 0;
      const visibility = clamp((0.49 - Math.abs(offset)) / 0.37);
      if (offset !== offsets[i]) {
        el.style.opacity = String(visibility);
        el.style.setProperty("--arrival", String(visibility));
        el.style.transform =
          offset && visibility
            ? "translate3d(0," +
              offset * 38 +
              "%,0) scale(" +
              (1 - offset * offset * 0.57) +
              ")"
            : "none";
        offsets[i] = offset;
      }
      const phase = quiet ? 1 : clamp(1 + (mid - stops[i]) / (height * 0.6));
      if (phases[i] !== phase) {
        el.style.setProperty("--phase", String(phase));
        phases[i] = phase;
      }
    });
  }
  function schedule() {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
  }
  const observer = new ResizeObserver(measure);
  hero.addEventListener("pointermove", point);
  hero.addEventListener("pointerleave", leave);
  observer.observe(document.body);
  observer.observe(hero);
  observer.observe(all(".contact")[0]);
  panels.forEach((p) => observer.observe(p));
  figs.forEach((p) => observer.observe(p));
  measure();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", measure);
  reduced.addEventListener("change", measure);
  return () => {
    observer.disconnect();
    clearTimeout(pending);
    hero.removeEventListener("pointermove", point);
    hero.removeEventListener("pointerleave", leave);
    leave();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", measure);
    reduced.removeEventListener("change", measure);
  };
}
