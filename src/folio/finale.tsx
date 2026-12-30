import { useLayoutEffect, useRef, type ReactNode } from "react";
import { clamp, signature } from "./flight";
import { ramp } from "./valley";
import "./edition.css";

export function Finale({
  children,
  title,
  heading,
  caption,
  stop,
  hover,
}: {
  children: ReactNode;
  title: string;
  heading: string;
  caption: string;
  stop: boolean;
  hover: number;
}) {
  const section = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const wrap = section.current!,
      panel = wrap.querySelector<HTMLElement>(".farewell")!,
      c = wrap.querySelector("canvas")!.getContext("2d")!;
    const links = wrap.querySelector<HTMLElement>(".out>div")!;
    const note = wrap.querySelector<HTMLElement>(".letter")!;
    const label = panel.querySelector("h2")!;
    let id = 0,
      visible = false,
      lastInk = -1;
    function measure() {
      const style = getComputedStyle(label);
      const y = label.offsetTop + label.offsetHeight / 2;
      panel.style.setProperty("--labelSize", style.fontSize);
      panel.style.setProperty("--labelHeight", style.lineHeight);
      panel.style.setProperty("--ty", y + "px");
    }
    function paint() {
      id = 0;
      const r = wrap.getBoundingClientRect(),
        h = panel.offsetHeight,
        head = parseFloat(getComputedStyle(panel).top);
      const p =
        stop || h + head > innerHeight + 2
          ? 1
          : clamp((head - r.top) / (r.height - h));
      if (r.top > innerHeight && !stop) return;
      const reveal =
        p === 1
          ? 1
          : ramp(
              (head - r.top + h * 0.47) / (h * 0.47 + (r.height - h) * 0.44),
              0,
              1,
            );
      panel.style.setProperty("--disc", String(reveal));
      panel.style.setProperty(
        "--display",
        String(
          0.68 + 0.74 * ramp(reveal, 0.03, 0.64) - 0.32 * ramp(reveal, 0.64, 1),
        ),
      );
      const a = ramp(p, 0.43, 0.64),
        b = ramp(p, 0.51, 0.77),
        d = ramp(p, 0.68, 0.94);
      panel.style.setProperty("--title", String(a));
      panel.style.setProperty(
        "--caption",
        String(ramp(reveal, 0.39, 0.9) * (1 - ramp(p, 0.37, 0.51))),
      );
      panel.style.setProperty("--note", String(b));
      panel.style.setProperty("--links", String(d));
      note.toggleAttribute("data-covered", b < 0.7);
      links.toggleAttribute("data-covered", d < 0.65);
      const ink = 0.54 * ramp(reveal, 0.18, 0.97) + 0.46 * ramp(p, 0.58, 0.89);
      if (lastInk !== ink) {
        signature(c, ink, hover);
        lastInk = ink;
      }
    }
    const wake = () => {
      if (visible && !id) id = requestAnimationFrame(paint);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { rootMargin: "120px" },
    );
    observer.observe(wrap);
    const size = new ResizeObserver(() => {
      measure();
      wake();
    });
    size.observe(panel);
    size.observe(label);
    size.observe(note);
    measure();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    paint();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
      size.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [stop, hover]);
  return (
    <section ref={section} id="to-contact">
      <div id="contact" aria-hidden="true" />
      <div className="contact farewell">
        <div className="replyInk" aria-hidden="true" />
        <h2>
          <span className="replyTitle" aria-hidden="true">
            {title}
          </span>
          <span>{heading}</span>
        </h2>
        <div className="replyFront" aria-hidden="true">
          <span>{title}</span>
        </div>
        <div className="replyCaption" aria-hidden="true">
          {caption}
        </div>
        {children}
      </div>
    </section>
  );
}
