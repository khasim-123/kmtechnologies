import { useState, useEffect } from "react";
import { scrollToSection } from "../utils";
import { NEXT_BATCH_DATE, SEATS_LEFT } from "../data";

export function UrgencyBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("banner-visible", visible);
    return () => document.body.classList.remove("banner-visible");
  }, [visible]);

  if (!visible) return null;
  return (
    <div className="urg-banner">
      <span className="ub-pill">🎓 New Batch</span>
      <span>
        <span className="urg-pulse" aria-hidden="true" />{" "}
        .NET Full Stack batch starting <strong>{NEXT_BATCH_DATE}</strong> · Only{" "}
        <strong style={{ color: "var(--warning-yellow)" }}>{SEATS_LEFT} seats left</strong>
      </span>
      <a
        href="#demo"
        className="ub-cta"
        onClick={e => { e.preventDefault(); setVisible(false); setTimeout(() => scrollToSection("#demo"), 100); }}
      >
        Book Free Demo →
      </a>
      <button className="ub-close" onClick={() => setVisible(false)} aria-label="Close banner">×</button>
    </div>
  );
}
