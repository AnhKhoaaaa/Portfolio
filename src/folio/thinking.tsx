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
    const lens = { x: 0, y: 0, weight: 0 };
    let aimX = 0,
      aimY = 0,
      inspectUntil = 0;
    const release = () => {
      inspectUntil = 0;
    };
    function leaveMap(event: PointerEvent) {
      // A tap ends with pointerleave. Keep the inspected detail in view briefly.
      if (event.pointerType !== "touch") release();
    }
    function inspect(event: PointerEvent) {
      if (stage >= 1.5 || reduced.current || !event.isPrimary) return;
      // The canvas is fixed to the viewport, the hit area to the figure.
      const { w, h } = scene.frame;
      const scale = Math.min(w / 800, h / 504);
      const x = (event.offsetX - w / 2) / scale,
        y = (event.offsetY - h / 2) / scale - 8;
      aimX = 400 + x * Math.cos(0.05) - y * Math.sin(0.05);
      aimY = 260 + y * Math.cos(0.05) + x * Math.sin(0.05);
      if (lens.weight < 0.01) {
        lens.x = aimX;
        lens.y = aimY;
      }
      inspectUntil = clock.current + 1.8;
    }

    let scene: Scene,
      frame = 0,
      last = 0,
      visible = true,
      dirty = true,
      y = 0,
      span = 0,
      bridge = 0;
    let stage = 0,
      trial = 0;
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
      const playing = visible && !still && p < 0.8 && !document.hidden;
      const dt = last && playing ? Math.min(48, now - last) : 0;
      clock.current += dt / 1000;
      last = playing ? now : 0;
      // Smooth only the illustration. Wheel, touch and anchor navigation stay native.
      const target =
        ramp(part, 0.69, 1.31) +
        ramp(part, 1.69, 2.31) +
        ramp(part, 2.69, 3.31);
      if (skip) stage = current;
      else if (!still) {
        const delta = target - stage;
        stage =
          !dt || p > 0 || Math.abs(delta) > 0.95 || Math.abs(delta) < 0.001
            ? target
            : stage - delta * Math.expm1(-dt / 44);
      }
      if (previous !== position || !visible || still) release();
      if (skip) lens.weight = 0;
      const follow = -Math.expm1(-dt / 75);
      lens.x += (aimX - lens.x) * follow;
      lens.y += (aimY - lens.y) * follow;
      lens.weight +=
        ((clock.current < inspectUntil ? 1 : 0) - lens.weight) *
        -Math.expm1(-dt / 115);
      // Hold the letters at the postmark until the reader enters the trial.
      if (stage <= 1) trial = 0;
      else if (current >= 2 || trial > 0) trial += dt / 1000;
      if (previous !== position || dirty || previousStop !== still) {
        const bridgeChanged =
          dirty ||
          raw > 0 ||
          previous > distance.current ||
          previousStop !== still;
        previous = position;
        previousStop = still;
        dirty = false;

        const prop = (name: string, value: number | string) =>
          pane.style.setProperty("--" + name, String(value));
        progressBar.style.setProperty("--pct", String(progress));
        if (bridgeChanged) {
          const arrival = ramp(p, 0.72, 0.965);
          const hide = ramp(p, 0, 0.235);
          destination.style.setProperty("--landing", String(arrival));
          destination.style.setProperty("--graph", String(ramp(p, 0.89, 0.96)));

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
        }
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
          skip ? 4.9 : trial,
          stage,
          p,
          lens,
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
    first.addEventListener("pointermove", inspect, { passive: true });
    first.addEventListener("pointerdown", inspect, { passive: true });
    first.addEventListener("pointerleave", leaveMap);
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
      first.removeEventListener("pointermove", inspect);
      first.removeEventListener("pointerdown", inspect);
      first.removeEventListener("pointerleave", leaveMap);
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
                .querySelector<HTMLAnchorElement>("#research .journalLink")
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
