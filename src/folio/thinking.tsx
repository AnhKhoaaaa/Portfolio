import { useLayoutEffect, useRef, useState } from "react";
import { en, vn, words, captions } from "./copy";
import { clamp } from "./flight";
import { paint, ramp, type Scene } from "./valley";

export function Thinking({ vi, stop }: { vi: boolean; stop: boolean }) {
  const list = (vi ? vn : en).slice(1, 5);
  const area = useRef<HTMLElement>(null);
  const [step, set] = useState(0);
  const clock = useRef(0);
  const distance = useRef(0);
  const reduced = useRef(stop);
  useLayoutEffect(() => {
    reduced.current = stop;
  }, [stop]);
  useLayoutEffect(() => {
    const el = area.current!;
    const root = el.parentElement!;
    const pane = el.querySelector<HTMLElement>(".fixed")!;
    const progressBar = pane.querySelector<HTMLElement>(".progressline")!;
    const canvas = el.querySelector("canvas")!;
    const g = canvas.getContext("2d")!;
    const first = el.querySelector<HTMLElement>(".flight")!;
    const destination = root.querySelector<HTMLElement>(".arrival")!;
    const graph = destination.querySelector<HTMLElement>(".chart")!;

    let scene: Scene,
      frame = 0,
      last = 0,
      visible = true,
      dirty = true,
      y = 0,
      span = 0,
      bridge = 0;
    let currentStep = 0,
      previous = -1,
      previousStop = false,
      needsResize = true;
    const minimal = matchMedia("(prefers-reduced-motion: reduce)");
    let pausedAt: number | undefined;
    const measure = () => {
      const panel = pane.getBoundingClientRect(),
        from = first.getBoundingClientRect();
      const to = graph.getBoundingClientRect(),
        end = destination.getBoundingClientRect();
      const head = el.offsetTop;
      const w = panel.width,
        h = panel.height;
      const inset = parseFloat(getComputedStyle(pane).top);
      y = head - inset;
      span = el.offsetHeight - h;
      distance.current = span * 0.59;
      bridge = span - distance.current;
      scene = {
        w,
        h,
        frame: {
          x: from.x - panel.x,
          y: from.y - panel.y,
          w: from.width,
          h: from.height,
        },
        chart: {
          x: to.width ? to.x - panel.x : w * 0.36,
          y: to.width ? to.y - end.y : h * 0.24,
          w: to.width || w * 0.28,
          h: to.height || h * 0.2,
        },
        radius: graph.querySelector("button")!.offsetWidth / 2,
      };
      const density = Math.min(devicePixelRatio, 2, 2350 / w);
      const width = Math.round(w * density),
        height = Math.round(h * density);
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      g.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
      needsResize = false;
    };
    function render(now: number) {
      frame = 0;
      if (needsResize) measure();
      const still = reduced.current;
      const position = scrollY - y;
      if (
        !dirty &&
        !visible &&
        (position < -innerHeight || position > span + innerHeight) &&
        Math.sign(previous) === Math.sign(position)
      )
        return;
      // No pixels change while the research panel has already landed.
      if (
        !dirty &&
        previousStop === still &&
        position >= span &&
        previous >= span
      )
        return;
      const progress = clamp(position / distance.current);
      const part = progress * 4;
      const raw = clamp((position - distance.current) / bridge);
      if (still && !previousStop && !minimal.matches) pausedAt = position;
      if (!still || position !== pausedAt) pausedAt = undefined;
      const skip = still && pausedAt === undefined;
      const p = skip ? (raw >= 0.78 ? 1 : 0) : raw;
      const current = Math.min(3, Math.floor(part));
      const stage = skip
        ? current
        : [1, 2, 3].reduce((s, i) => s + ramp(part, i - 0.23, i + 0.23), 0);
      const playing = visible && !still && p < 0.8 && !document.hidden;
      if (playing && last) clock.current += Math.min(48, now - last) / 1000;
      last = playing ? now : 0;
      if (previous !== position || dirty || previousStop !== still) {
        previous = position;
        previousStop = still;
        dirty = false;
        const arrival = ramp(p, 0.72, 0.965);
        const hide = ramp(p, 0, 0.235);
        const prop = (name: string, value: number | string) =>
          pane.style.setProperty("--" + name, String(value));
        destination.style.setProperty("--landing", String(arrival));
        destination.style.setProperty("--graph", String(ramp(p, 0.89, 0.96)));
        progressBar.style.setProperty("--pct", String(progress));
        prop(
          "wordScale",
          0.6 + 0.4 * ramp(p, 0.18, 0.42) - 0.77 * ramp(p, 0.51, 0.77),
        );
        prop("wordShow", ramp(p, 0.17, 0.31) * (1 - ramp(p, 0.7, 0.8)));
        prop("fade", 1 - hide);
        prop("open", ramp(p, 0.13, 0.75));

        prop(
          "canvasFade",
          1 - (scene.radius ? ramp(p, 0.9, 0.995) : ramp(p, 0.59, 0.76)),
        );
        prop("line", ramp(p, 0.2, 0.39) * (1 - ramp(p, 0.56, 0.73)));
        prop(
          "rise",
          (1 - ramp(p, 0.15, 0.41) - ramp(p, 0.55, 0.74)) * 24 + "px",
        );
        // Hold the destination in register for the last part of the dissolve.
        destination.style.setProperty(
          "--align",
          raw > 0.69 && !skip ? Math.min(0, position - span) + "px" : "0px",
        );
        const ready = p >= 0.96;
        destination.toggleAttribute("data-covered", !ready);

        pane.toggleAttribute("data-covered", p > 0.28);
        if (currentStep !== current) {
          prop("enter", current > currentStep ? "14px" : "-14px");
          currentStep = current;
          set(current);
        }
      }
      if (visible)
        paint(
          g,
          scene,
          skip ? 4.9 : clock.current,
          stage,
          p,
          graph.dataset.route,
        );
      if (playing) wake();
    }
    function wake() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function refresh() {
      needsResize = true;
      dirty = true;
      wake();
    }
    const viewport = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        last = 0;
        dirty = true;
        wake();
      },
      { rootMargin: "120px" },
    );
    viewport.observe(pane);
    const sizes = new ResizeObserver(refresh);
    [el, pane, first, graph, destination, el.previousElementSibling!].forEach(
      (e) => sizes.observe(e),
    );
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", refresh);
    document.addEventListener("visibilitychange", wake);
    const mode = new MutationObserver(() => {
      dirty = true;
      wake();
    });
    mode.observe(root, { attributes: true, attributeFilter: ["class"] });
    render(performance.now());
    return () => {
      cancelAnimationFrame(frame);
      viewport.disconnect();
      sizes.disconnect();
      mode.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", refresh);
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);
  const seek = (i: number) => {
    const top =
      area.current!.offsetTop - document.querySelector("header")!.offsetHeight;
    window.scrollTo({
      top: top + ((i + 0.42) * distance.current) / 4,
      behavior:
        stop || document.documentElement.hasAttribute("data-keys")
          ? "instant"
          : "smooth",
    });
  };
  return (
    <section className="process" id="process" ref={area}>
      <div id="crossing" aria-hidden="true" />
      <div className="fixed">
        <canvas className="valley" aria-hidden="true" />
        <div className="progressline" aria-hidden="true" />
        <div className="cap">
          <span>{vi ? "Cách mình tư duy" : "How I think"}</span>
          <button
            onClick={() => {
              document.getElementById("research")?.scrollIntoView();
              document
                .querySelector<HTMLButtonElement>(".subjects button")
                ?.focus({ preventScroll: true });
            }}
          >
            {vi ? "Đến nghiên cứu" : "Skip to research"} ↓
          </button>
        </div>
        <div className="spread">
          <div className="leaves">
            {list.map(([name, heading, body], i) => (
              <div key={i} className="thinking" aria-hidden={i !== step}>
                <div className="folio">
                  <b>0{i + 1}</b>
                  {name}
                </div>
                <h2>{heading}</h2>
                <p>{body}</p>
                {i === 3 && <small>{words.cycle[+vi]}</small>}
              </div>
            ))}
          </div>
          <figure>
            <div className="flight" />
            <div className="leaves">
              {captions.map((pair, i) => (
                <figcaption key={i} aria-hidden={i !== step}>
                  {pair[+vi]}
                </figcaption>
              ))}
            </div>
          </figure>
        </div>
        <div className="tabs">
          {list.map(([label], i) => (
            <button
              key={i}
              onClick={() => seek(i)}
              aria-current={i === step ? "step" : undefined}
            >
              <small>0{i + 1}</small> {label}
            </button>
          ))}
        </div>
        <div className="researchWord" aria-hidden="true">
          {vi ? "Nghiên cứu" : "Research"}
        </div>
        <div className="crossTitle" aria-hidden="true">
          <span>{vi ? "Từ một lá thư" : "From one letter"}</span>{" "}
          <em>{vi ? "đến mười điểm dừng." : "to ten stops."}</em>
        </div>
      </div>
    </section>
  );
}
