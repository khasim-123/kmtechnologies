import { useEffect, useRef } from "react";

/** Counts up from 0 when scrolled into view (static for reduced motion). */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = `0${suffix}`;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const started = performance.now();
      const frame = (now: number) => {
        const progress = Math.min((now - started) / 1400, 1);
        el.textContent = `${Math.round(value * (1 - Math.pow(1 - progress, 4)))}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }, { threshold:.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [suffix, value]);
  return <span ref={ref}>{value}{suffix}</span>;
}
