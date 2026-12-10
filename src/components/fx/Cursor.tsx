import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], [data-magnetic], label, select, summary";
const TEXT = "input, textarea, [contenteditable='true']";

/** A soft trailing ring that reacts to links, buttons and cards. Desktop (fine pointer) only. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current, r = ring.current;
    if (!d || !r) return;
    document.documentElement.classList.add("x-has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, visible = false;
    const tick = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const setState = (target: Element | null) => {
      const isText = !!target?.closest(TEXT);
      const isLink = !isText && !!target?.closest(INTERACTIVE);
      const isCard = !isText && !isLink && !!target?.closest("[data-tilt], .xcard, .xdeck-card");
      r.classList.toggle("is-link", isLink);
      r.classList.toggle("is-card", isCard);
      r.classList.toggle("is-text", isText);
      d.classList.toggle("is-text", isText);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!visible) { visible = true; rx = x; ry = y; d.classList.add("is-on"); r.classList.add("is-on"); }
      setState(e.target as Element);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => { visible = false; d.classList.remove("is-on"); r.classList.remove("is-on"); };
    const onDown = () => r.classList.add("is-down");
    const onUp = () => r.classList.remove("is-down");

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("x-has-cursor");
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="xcur-ring" aria-hidden="true"/>
      <div ref={dot} className="xcur-dot" aria-hidden="true"/>
    </>
  );
}
