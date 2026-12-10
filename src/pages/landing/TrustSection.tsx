import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SplitWords } from "../../components/fx/SplitWords";
import { CountUp } from "../../components/fx/CountUp";

const STATS = [
  { value:500, suffix:"+", label:"Students Placed", sub:"Across top IT companies" },
  { value:10, suffix:"+", label:"Years Experience", sub:"Senior developers & mentors" },
  { value:7, label:"Live Client Apps", sub:"Web & mobile, in production" },
  { text:"4.9★", label:"Student Rating", sub:"From 200+ verified reviews" },
];
const TESTIMONIALS = [
  { quote:"KM Technologies' .NET training was the turning point in my career. I went from a non-IT background to a software developer at TCS in 4 months. The trainer explained complex concepts with real enterprise examples.", name:"Sai Priya Reddy", role:"Software Developer · TCS", course:".NET Full Stack", rating:5 },
  { quote:"We needed a complete legal document management system. KM Technologies delivered it on time, with excellent code quality and on-time Azure deployment. The post-delivery support was exceptional.", name:"Ramesh Advocate", role:"Senior Partner · AdvocateFirm LLP", course:"COMS Legal System", rating:5 },
  { quote:"I took the Java Full Stack course after working for 2 years in a non-tech role. Within 3 months of completing, I got placed at Wipro with a 40% salary hike. The project we built in class was exactly like real enterprise work.", name:"Kiran Bhaskar", role:"Java Developer · Wipro", course:"Java Full Stack", rating:5 },
];

export function TrustSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive(i => (i + 1) % TESTIMONIALS.length), 7000);
    return () => window.clearInterval(id);
  }, [paused]);
  const move = (d: number) => setActive(i => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  const n = TESTIMONIALS.length;

  return (
    <section className="xsec xsec-tint" aria-labelledby="trust-title">
      <div className="xsec-aurora xsec-aurora-alt" aria-hidden="true"/>
      <div className="xwrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Results that speak</span>
          <SplitWords id="trust-title" className="xtitle" parts={["Results that", { text: "speak for themselves.", className: "xgrad-text" }]}/>
        </header>

        <div className="xstats" data-stagger>
          {STATS.map(s => (
            <div key={s.label} className="xstat" data-spot data-reveal="up">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xstat-num">{typeof s.value === "number" ? <CountUp value={s.value} suffix={s.suffix}/> : s.text}</div>
              <div className="xstat-label">{s.label}</div>
              <div className="xstat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="xtesti" data-reveal="up" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <div className="xtesti-head">
            <span className="xeyebrow">What people say</span>
            <h3 className="xtesti-title">Trusted by students &amp; businesses.</h3>
            <div className="xtesti-controls">
              <button className="xround" onClick={() => move(-1)} aria-label="Previous testimonial"><ChevronLeft size={18}/></button>
              <span className="xtesti-count"><b>{String(active + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</span>
              <button className="xround" onClick={() => move(1)} aria-label="Next testimonial"><ChevronRight size={18}/></button>
            </div>
            <div className="xtesti-dots">
              {TESTIMONIALS.map((t, i) => (
                <button key={t.name} className={i === active ? "is-active" : ""} onClick={() => setActive(i)} aria-label={`Show testimonial ${i + 1}`}>
                  {i === active && !paused && <span key={active} className="xtesti-timer"/>}
                </button>
              ))}
            </div>
          </div>

          <div className="xdeck" aria-live="polite">
            {TESTIMONIALS.map((t, i) => {
              const offset = (i - active + n) % n;
              return (
                <article key={t.name} className="xdeck-card" data-pos={offset} aria-hidden={offset !== 0}>
                  <Quote size={28} className="xdeck-quote"/>
                  <div className="xdeck-stars">{Array.from({ length: t.rating }, (_, k) => <Star key={k} size={14} fill="currentColor"/>)}</div>
                  <p className="xdeck-text">“{t.quote}”</p>
                  <div className="xdeck-author">
                    <span className="xavatar">{t.name.charAt(0)}</span>
                    <span><b>{t.name}</b><small>{t.role}</small></span>
                    <span className="xdeck-course">{t.course}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
