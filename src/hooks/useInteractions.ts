import { useEffect } from "react";

/**
 * One delegated pointer listener drives every hover effect on the page:
 *  - [data-tilt]      3D tilt toward the pointer (+ spotlight vars)
 *  - [data-spot]      spotlight only: sets --mx / --my in px
 *  - [data-magnetic]  element drifts toward the pointer
 * Only active for fine pointers without reduced motion; styles live in redesign.css.
 */
export function useInteractions() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let tiltEl: HTMLElement | null = null;
    let magEl: HTMLElement | null = null;
    let raf = 0;
    let last: PointerEvent | null = null;

    const reset = (el: HTMLElement | null, kind: "tilt" | "mag") => {
      if (!el) return;
      if (kind === "tilt") { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); el.classList.remove("is-hover"); }
      else { el.style.setProperty("--tx", "0px"); el.style.setProperty("--ty", "0px"); }
    };

    const apply = () => {
      raf = 0;
      const e = last; if (!e) return;
      const target = e.target as Element | null;
      const t = target?.closest?.<HTMLElement>("[data-tilt],[data-spot]") ?? null;
      if (t !== tiltEl) { reset(tiltEl, "tilt"); tiltEl = t; }
      if (t) {
        const r = t.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        t.style.setProperty("--mx", `${x}px`);
        t.style.setProperty("--my", `${y}px`);
        t.classList.add("is-hover");
        if (t.hasAttribute("data-tilt")) {
          const strength = Number(t.dataset.tilt) || 7;
          t.style.setProperty("--ry", `${((x / r.width) - 0.5) * strength}deg`);
          t.style.setProperty("--rx", `${(0.5 - (y / r.height)) * strength}deg`);
        }
      }
      const m = target?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magEl) { reset(magEl, "mag"); magEl = m; }
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.setProperty("--tx", `${(e.clientX - (r.left + r.width / 2)) * 0.22}px`);
        m.style.setProperty("--ty", `${(e.clientY - (r.top + r.height / 2)) * 0.3}px`);
      }
    };

    const onMove = (e: PointerEvent) => { last = e; if (!raf) raf = requestAnimationFrame(apply); };
    const onLeave = () => { reset(tiltEl, "tilt"); reset(magEl, "mag"); tiltEl = magEl = null; };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
}
