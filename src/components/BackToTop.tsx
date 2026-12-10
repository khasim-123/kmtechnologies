import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Back-to-top button with a ring that fills as the page scrolls. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const p = total > 0 ? window.scrollY / total : 0;
      setVisible(window.scrollY > 440);
      ringRef.current?.style.setProperty("stroke-dashoffset", String(100 - p * 100));
    };
    const h = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", h, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", h); };
  }, []);

  return (
    <button className={`xtop${visible ? " is-visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" tabIndex={visible ? 0 : -1}>
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" pathLength={100}/><circle ref={ringRef} cx="20" cy="20" r="17" pathLength={100} className="xtop-val"/></svg>
      <ArrowUp size={16}/>
    </button>
  );
}
