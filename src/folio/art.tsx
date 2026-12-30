import { useEffect, useRef } from "react";
import { cover, passage, fields, signature, clamp } from "./flight";
import { drawTerraces } from "./terraces";
export function Art({
  kind,
  index = 0,
  stop,
}: {
  kind: "cover" | "passage" | "signature" | "field";
  index?: number;
  stop: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const backdrop = useRef<HTMLCanvasElement>(null);
  const clock = useRef({ time: 0, progress: 0 });
  useEffect(() => {
    const canvas = ref.current!,
      g = canvas.getContext("2d")!;
    let w = 0,
      h = 0,
      id = 0,
      visible = false,
      last = 0,
      nextDraw = 0;
    const render = (ts: number) => {
      id = 0;
      if (!visible) return;
      if (ts < nextDraw - 1 && !stop) {
        id = requestAnimationFrame(render);
        return;
      }
      if (!stop && last) clock.current.time += Math.min(55, ts - last) / 1000;
      nextDraw = (ts - nextDraw > 1000 / 60 ? ts : nextDraw) + 1000 / 60;
      last = ts;
      const time = clock.current.time;
      if (kind !== "field" && (!stop || !time)) {
        const box = canvas.getBoundingClientRect();
        clock.current.progress = stop
          ? kind === "cover"
            ? 0
            : 1
          : kind === "cover"
            ? clamp(
                (document.querySelector("header")!.clientHeight - box.top) /
                  box.height,
              )
            : clamp(
                (innerHeight - box.top) /
                  (kind === "signature"
                    ? box.height * 1.55
                    : innerHeight * 0.83),
              );
      }
      const p = clock.current.progress;
      g.clearRect(0, 0, w, h);
      if (kind === "cover") cover(g, w, h, time, p);
      if (kind === "passage") passage(g, w, h, p);
      if (kind === "field") fields(g, w, h, time);
      if (kind === "signature") {
        g.save();
        signature(g, p, index);
        g.restore();
      }
      if (!stop && kind !== "passage" && kind !== "signature")
        id = requestAnimationFrame(render);
    };
    function wake() {
      if (visible && !id) id = requestAnimationFrame(render);
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      last = nextDraw = 0;
      wake();
    });
    const terrain = backdrop.current;
    function prepareField() {
      if (terrain && !terrain.hasAttribute("data-painted")) {
        if (innerWidth < 760) {
          terrain.width = 1200;
          terrain.height = 490;
        }
        drawTerraces(terrain.getContext("2d")!, terrain.width, terrain.height);
        terrain.setAttribute("data-painted", "");
      }
    }
    const idle =
      terrain && window.requestIdleCallback
        ? window.requestIdleCallback(prepareField)
        : undefined;
    const prepare = terrain
      ? new IntersectionObserver(
          ([entry], observer) => {
            if (!entry.isIntersecting) return;
            prepareField();
            observer.disconnect();
          },
          { rootMargin: "900px" },
        )
      : null;
    if (terrain) prepare?.observe(terrain);
    const size = new ResizeObserver(() => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio, 2, 2000 / w);
      const width = kind === "signature" ? 1200 : Math.round(w * scale);
      const height = kind === "signature" ? 270 : Math.round(h * scale);
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      g.setTransform(scale, 0, 0, scale, 0, 0);
      wake();
    });
    size.observe(canvas);
    observer.observe(canvas);
    // Animated canvases already own a frame loop while visible.
    if (!stop && (kind === "signature" || kind === "passage"))
      window.addEventListener("scroll", wake, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
      size.disconnect();
      if (idle !== undefined) window.cancelIdleCallback(idle);
      prepare?.disconnect();
      window.removeEventListener("scroll", wake);
    };
  }, [kind, index, stop]);
  return (
    <>
      {kind === "field" && (
        <canvas
          className="art field"
          width={2400}
          height={980}
          ref={backdrop}
          aria-hidden="true"
        />
      )}
      <canvas className={"art " + kind} ref={ref} aria-hidden="true" />
    </>
  );
}
