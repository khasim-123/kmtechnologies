import { useEffect, useRef, useState } from "react";
import logoImage from "../../assets/logo.png";

const KEY = "x-intro-seen";
const WORDS = ["Web apps", "Android", "iOS", "Final year projects", "Mentoring"];

/**
 * First-visit intro (once per browser session): counter + rotating focus words, then the
 * panel lifts away with a curved edge. While it runs, `<html>.x-intro` pauses the hero's
 * entrance animations so they play as the curtain opens.
 */
export function Preloader() {
  const [state, setState] = useState<"off" | "run" | "exit">(() => {
    try {
      if (sessionStorage.getItem(KEY) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "off";
    } catch { return "off"; }
    return "run";
  });
  const countRef = useRef<HTMLSpanElement>(null);
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (state !== "run") return;
    const root = document.documentElement;
    root.classList.add("x-intro");
    try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode */ }

    const total = 1500, started = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const p = Math.min((now - started) / total, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (countRef.current) countRef.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      setWord(Math.min(WORDS.length - 1, Math.floor(p * WORDS.length)));
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const exitTimer = window.setTimeout(() => { setState("exit"); root.classList.remove("x-intro"); }, total + 150);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(exitTimer); root.classList.remove("x-intro"); };
  }, [state]);

  useEffect(() => {
    if (state !== "exit") return;
    const t = window.setTimeout(() => setState("off"), 1100);
    return () => window.clearTimeout(t);
  }, [state]);

  if (state === "off") return null;
  return (
    <div className={`xintro ${state === "exit" ? "is-exit" : ""}`} aria-hidden="true">
      <div className="xintro-inner">
        <div className="xintro-brand">
          <img src={logoImage} alt=""/>
          <span>KM Technologies</span>
        </div>
        <div className="xintro-word"><span key={word}>{WORDS[word]}</span></div>
        <div className="xintro-foot">
          <span className="xintro-tag">Build · Mentor · Deliver</span>
          <span className="xintro-count"><span ref={countRef}>000</span><small>%</small></span>
        </div>
        <div className="xintro-bar"><i/></div>
      </div>
    </div>
  );
}
