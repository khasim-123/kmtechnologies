import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight, ChevronLeft, ChevronRight, Smartphone, GraduationCap, UserRound, CheckCircle2, Star, Video, ShieldCheck, FileText, Mic, Phone,
} from "lucide-react";
import { useNavigation, type Page } from "../../context/Navigation";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";
import { WA_NUMBER, PHONE_DISPLAY, PHONE_TEL } from "../../data";
import hrDashboard from "../../assets/photos/analytics-dashboard.webp";
import posScreen from "../../assets/photos/pos-terminal.webp";
import laptopVisual from "../../assets/photos/students-prototype-demo.webp";
import learnPhoto from "../../assets/photos/mentor-guiding-students.webp";

type Slide = {
  id: "apps" | "students" | "mentor";
  icon: typeof Smartphone; tab: string; audience: string;
  lines: [string, string]; accent: string; sub: string;
  primary: { label: string; page: Page }; wa: string;
  proof: [string, string][];
};

const SLIDES: Slide[] = [
  { id: "apps", icon: Smartphone, tab: "App Development", audience: "For businesses & startups",
    lines: ["Apps that look premium", "and work flawlessly."], accent: "work flawlessly.",
    sub: "Android, iOS and web apps designed, built, launched and supported by one senior team: from the first screen to the App Store.",
    primary: { label: "Explore App Development", page: "page-services" }, wa: "Hi, I'd like a quote for an app",
    proof: [["Android + iOS", "one codebase"], ["NDA", "on every project"], ["3 months", "free support"]] },
  { id: "students", icon: GraduationCap, tab: "Final Year Projects", audience: "For final-year students",
    lines: ["A final year project", "you can truly defend."], accent: "truly defend.",
    sub: "Real, working projects built with a senior mentor, with report, PPT and mock viva included, so you understand every line.",
    primary: { label: "See Project Support", page: "page-projects" }, wa: "Hi, I need help with my final year project",
    proof: [["500+", "students guided"], ["7", "tech stacks"], ["Mock viva", "prep included"]] },
  { id: "mentor", icon: UserRound, tab: "Mentoring & Classes", audience: "For learners & professionals",
    lines: ["Learn from developers", "who build every day."], accent: "build every day.",
    sub: "1:1 mentorship, small group classes and career coaching, taught live by engineers who ship production software.",
    primary: { label: "Explore Mentoring", page: "page-mentoring" }, wa: "Hi, I'm interested in mentoring and classes",
    proof: [["1:1", "personal plan"], ["4.9★", "student rating"], ["Free", "first demo"]] },
];

const DURATION = 7000;

export function HeroSlider() {
  const { navigate } = useNavigation();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const touch = useRef<number | null>(null);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const go = useCallback((n: number) => { setIndex((n + SLIDES.length) % SLIDES.length); setCycle(c => c + 1); }, []);

  // Auto-advance (restarts whenever the slide changes; pauses on hover, focus or a hidden tab).
  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => go(index + 1), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce, go, cycle]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Pointer parallax for the visuals (CSS reads --px / --py in -1…1).
  useEffect(() => {
    const el = rootRef.current;
    if (!el || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => { el.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, [reduce]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  const slide = SLIDES[index];

  return (
    <section ref={rootRef} className={`xhs theme-${slide.id}`} aria-roledescription="carousel" aria-label="What we do"
             onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
             onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onKeyDown={onKey}
             onTouchStart={e => { touch.current = e.touches[0].clientX; }}
             onTouchEnd={e => {
               if (touch.current == null) return;
               const dx = e.changedTouches[0].clientX - touch.current;
               if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
               touch.current = null;
             }}>
      {/* Backgrounds: one per slide, cross-faded */}
      <div className="xhs-bgs" aria-hidden="true">
        {SLIDES.map((s, i) => <div key={s.id} className={`xhs-bg xhs-bg-${s.id}${i === index ? " is-on" : ""}`}/>)}
        <div className="xhs-grid"/>
        <div className="xhs-noise"/>
      </div>

      <div className="xhs-inner">
        {SLIDES.map((s, i) => {
          const on = i === index;
          const Icon = s.icon;
          const [l1, l2] = s.lines;
          const plain = l2.slice(0, l2.length - s.accent.length);
          return (
            <article key={s.id} className={`xhs-slide xhs-${s.id}${on ? " is-on" : ""}`} aria-roledescription="slide"
                     aria-label={`${i + 1} of ${SLIDES.length}: ${s.tab}`} aria-hidden={!on} inert={!on}>
              <div className="xhs-copy">
                <span className="xhs-chip xhs-in" style={{ "--d": 0 } as React.CSSProperties}><span className="xhs-chip-ico"><Icon size={14}/></span>{s.audience}</span>
                {i === 0
                  ? <h1 className="xhs-title"><Lines l1={l1} plain={plain} accent={s.accent}/></h1>
                  : <h2 className="xhs-title"><Lines l1={l1} plain={plain} accent={s.accent}/></h2>}
                <p className="xhs-sub xhs-in" style={{ "--d": 3 } as React.CSSProperties}>{s.sub}</p>
                <div className="xhs-ctas xhs-in" style={{ "--d": 4 } as React.CSSProperties}>
                  <button className="xhs-btn xhs-btn-primary" onClick={() => navigate(s.primary.page)}>{s.primary.label}<ArrowRight size={17}/></button>
                  <a className="xhs-btn xhs-btn-glass" href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(s.wa)}`} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={17}/>WhatsApp Us
                  </a>
                </div>
                <dl className="xhs-proof xhs-in" style={{ "--d": 5 } as React.CSSProperties}>
                  {s.proof.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}
                </dl>
              </div>

              <div className="xhs-visual" aria-hidden="true">
                {s.id === "apps" && (
                  <div className="xhs-stage xhs-stage-apps">
                    <figure className="xhs-frame xhs-frame-browser">
                      <div className="xhs-frame-bar"><i/><i/><i/><span>dashboard.yourapp.com</span></div>
                      <div className="xhs-img"><img src={hrDashboard} alt="" loading="eager"/></div>
                    </figure>
                    <figure className="xhs-frame xhs-frame-tablet">
                      <div className="xhs-img"><img src={posScreen} alt="" loading="eager"/></div>
                    </figure>
                    <span className="xhs-float xhs-float-1"><span className="xhs-float-ico ok"><CheckCircle2 size={15}/></span><span><b>App Store · Play Store</b><small>Release approved</small></span></span>
                    <span className="xhs-float xhs-float-2"><span className="xhs-float-ico"><ShieldCheck size={15}/></span><span><b>QA passed</b><small>148 tests · 0 issues</small></span></span>
                  </div>
                )}
                {s.id === "students" && (
                  <div className="xhs-stage xhs-stage-students">
                    <figure className="xhs-frame xhs-frame-hero"><div className="xhs-img"><img src={laptopVisual} alt="" loading="lazy"/></div></figure>
                    <div className="xhs-checklist">
                      <b>Project progress</b>
                      {[[FileText, "Abstract & SRS"], [CheckCircle2, "Working source code"], [FileText, "Report & PPT"], [Mic, "Mock viva done"]].map(([I, t], k) => {
                        const C = I as typeof FileText;
                        return <span key={t as string} style={{ "--k": k } as React.CSSProperties}><C size={14}/>{t as string}<i/></span>;
                      })}
                      <div className="xhs-progress"><span>Viva readiness</span><em><i/></em></div>
                    </div>
                  </div>
                )}
                {s.id === "mentor" && (
                  <div className="xhs-stage xhs-stage-mentor">
                    <figure className="xhs-frame xhs-frame-photo"><div className="xhs-img"><img src={learnPhoto} alt="" loading="lazy"/></div></figure>
                    <span className="xhs-float xhs-float-live"><span className="xhs-live"><i/>Live</span><span><b>1:1 session</b><small>React · code review</small></span><Video size={15}/></span>
                    <span className="xhs-float xhs-float-rating"><span className="xhs-stars">{[0, 1, 2, 3, 4].map(k => <Star key={k} size={12}/>)}</span><span><b>4.9 / 5</b><small>from 200+ students</small></span></span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Controls */}
      <div className="xhs-controls">
        <div className="xhs-tabs" role="tablist" aria-label="Choose a slide">
          {SLIDES.map((s, i) => {
            const Icon = s.icon;
            return (
              <button key={s.id} role="tab" aria-selected={i === index} className={`xhs-tab xhs-tab-${s.id}${i === index ? " is-on" : ""}`} onClick={() => go(i)}>
                <span className="xhs-tab-num">0{i + 1}</span>
                <span className="xhs-tab-label"><Icon size={15}/>{s.tab}</span>
                <span className="xhs-tab-bar"><i key={`${index}-${cycle}`} className={paused || reduce ? "is-paused" : ""} style={{ animationDuration: `${DURATION}ms` }}/></span>
              </button>
            );
          })}
        </div>
        <div className="xhs-side">
          <a className="xhs-call" href={`tel:${PHONE_TEL}`}><Phone size={15}/>{PHONE_DISPLAY}</a>
          <button className="xhs-arrow" onClick={() => go(index - 1)} aria-label="Previous slide"><ChevronLeft size={18}/></button>
          <button className="xhs-arrow" onClick={() => go(index + 1)} aria-label="Next slide"><ChevronRight size={18}/></button>
        </div>
      </div>
    </section>
  );
}

function Lines({ l1, plain, accent }: { l1: string; plain: string; accent: string }) {
  return (
    <>
      <span className="xhs-line"><span style={{ "--d": 1 } as React.CSSProperties}>{l1}</span></span>
      <span className="xhs-line"><span style={{ "--d": 2 } as React.CSSProperties}>{plain}<em>{accent}</em></span></span>
    </>
  );
}
