import { useEffect } from "react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·+";

/** Decodes an element's text from random glyphs, left to right. Only touches single-text-node elements. */
function scramble(el: HTMLElement) {
  const node = el.childNodes.length === 1 && el.firstChild?.nodeType === Node.TEXT_NODE ? el.firstChild as Text : null;
  if (!node || el.dataset.scrambled) return;
  el.dataset.scrambled = "1";
  const final = node.data;
  const start = performance.now();
  const duration = Math.min(900, 320 + final.length * 22);
  const frame = (now: number) => {
    const p = Math.min((now - start) / duration, 1);
    const shown = Math.floor(p * final.length);
    let out = final.slice(0, shown);
    for (let i = shown; i < final.length; i++) {
      out += final[i] === " " ? " " : SCRAMBLE_CHARS[(Math.random() * SCRAMBLE_CHARS.length) | 0];
    }
    node.data = out;
    if (p < 1) requestAnimationFrame(frame); else node.data = final;
  };
  requestAnimationFrame(frame);
}

/**
 * Scroll-linked motion, driven by one rAF loop:
 *  - `[data-scroll]` elements get `--p` (0 → 1 as they travel through the viewport)
 *  - `.xhero` gets `--hp` (0 → 1 as the hero scrolls away)
 *  - `<html>` gets `--x-vel` (smoothed scroll velocity, -1 … 1) for skew effects
 *  - `.xeyebrow` labels decode with a text-scramble when they first appear
 * CSS (motion.css) only uses these when `<html>` has `.x-motion`, so reduced-motion users get static layouts.
 */
export function useScrollMotion(page: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("x-motion");

    let raf = 0, lastY = window.scrollY, vel = 0, settling = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY, vh = window.innerHeight;
      vel += ((y - lastY) - vel) * 0.18;
      lastY = y;
      root.style.setProperty("--x-vel", Math.max(-1, Math.min(1, vel / 60)).toFixed(3));

      const hero = document.querySelector<HTMLElement>(".xhero");
      if (hero) hero.style.setProperty("--hp", Math.min(1, y / Math.max(1, hero.offsetHeight)).toFixed(3));

      document.querySelectorAll<HTMLElement>("[data-scroll]").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const p = (vh - r.top) / (vh + r.height);
        el.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(4));
      });

      // Keep easing velocity back to zero after scrolling stops.
      if (Math.abs(vel) > 0.05 && settling++ < 90) raf = requestAnimationFrame(update);
      else { settling = 0; if (Math.abs(vel) <= 0.05) { vel = 0; root.style.setProperty("--x-vel", "0"); } }
    };
    const onScroll = () => { settling = 0; if (!raf) raf = requestAnimationFrame(update); };

    // Eyebrow scramble on first appearance.
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { io.unobserve(e.target); scramble(e.target as HTMLElement); }
    }), { threshold: 0.8 });
    const watch = () => {
      document.querySelectorAll<HTMLElement>(".pg-visual-banner, .pg-service-visual, .about-visual-banner").forEach(el => el.setAttribute("data-scroll", ""));
      watchLabels();
    };
    const watchLabels = () => document.querySelectorAll<HTMLElement>(".xeyebrow:not([data-scrambled]), .xph-eyebrow:not([data-scrambled])").forEach(el => io.observe(el));

    watch();
    const late = window.setTimeout(() => { watch(); onScroll(); }, 600);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf); window.clearTimeout(late); io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [page]);
}
