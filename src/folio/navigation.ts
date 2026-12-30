import { useLayoutEffect, useState } from "react";

export function useChapters() {
  const [active, setActive] = useState("");
  useLayoutEffect(() => {
    const header = document.querySelector("header")!;
    const main = document.querySelector("main")!;
    const markers = Array.from(
      header.querySelectorAll('nav a[href^="#"]'),
      (a) => {
        const id = (a as HTMLAnchorElement).hash.slice(1);
        return {
          id,
          start:
            document.getElementById(id === "process" ? "how" : "to-" + id) ??
            document.getElementById(id)!,
        };
      },
    ).reverse();
    let frame = 0;
    function update() {
      frame = 0;
      const top = header.offsetHeight;
      const line = top + (innerHeight - top) * 0.32;
      setActive(
        markers.find(({ start }) => start.getBoundingClientRect().top <= line)
          ?.id ?? "",
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function keyboard(event: KeyboardEvent) {
      if (event.key === "Tab" || event.key === "Enter")
        document.documentElement.setAttribute("data-keys", "");
    }
    function pointer() {
      document.documentElement.removeAttribute("data-keys");
    }
    // Keep covered scenes in reading order. Reveal them on keyboard entry.
    function reveal(event: FocusEvent) {
      const node = event.target;
      if (
        !(node instanceof HTMLElement) ||
        !main.contains(node) ||
        !(
          document.documentElement.hasAttribute("data-keys") ||
          node.matches(":focus-visible")
        )
      )
        return;
      const covered = node.closest("[data-covered]");
      const place = node.closest(".farewell")
        ? "contact"
        : covered && node.closest(".arrival")
          ? "research"
          : covered && node.closest(".fixed")
            ? "process"
            : null;
      if (place)
        document.getElementById(place)?.scrollIntoView({ behavior: "instant" });
      else {
        const rect = node.getBoundingClientRect();
        if (
          rect.height < innerHeight - header.offsetHeight &&
          (rect.top < header.offsetHeight + 4 || rect.bottom > innerHeight - 4)
        )
          if (node.closest(".subjects"))
            document
              .getElementById("research")
              ?.scrollIntoView({ behavior: "instant" });
          else node.scrollIntoView({ behavior: "instant", block: "center" });
      }
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(main);
    // Both pages render client-side, so the fragment may precede its target.
    const initial = document.getElementById(location.hash.slice(1));
    if (initial && scrollY === 0)
      initial.scrollIntoView({ behavior: "instant" });
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("focusin", reveal);
    document.addEventListener("keydown", keyboard, true);
    document.addEventListener("pointerdown", pointer, true);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("focusin", reveal);
      document.removeEventListener("keydown", keyboard, true);
      document.removeEventListener("pointerdown", pointer, true);
      pointer();
    };
  }, []);
  return active;
}
