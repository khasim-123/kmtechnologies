import { useRef, useEffect, useState } from "react";
import logoImage from "../assets/logo.png";
import { useParticleCanvas } from "../hooks/useParticleCanvas";
import { useTypewriter } from "../hooks/useTypewriter";
import { scrollToSection } from "../utils";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WA_NUMBER } from "../data";

const TECH_PHRASES = [".NET Full Stack", "Python Full Stack", "Java Full Stack", "Go Applications", "Mobile Apps", "Cloud Systems"];

function AnimatedStat({ num, suffix, label }: { num: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const elRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setCount(num); return; }
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started.current) return;
      started.current = true;
      obs.disconnect();
      const start = performance.now();
      const duration = 1300;
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        setCount(Math.round((1 - Math.pow(1 - t, 3)) * num));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [num]);

  return (
    <div ref={elRef}>
      <div className="stat-num">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useParticleCanvas(canvasRef);
  const { text, isTyping } = useTypewriter(TECH_PHRASES);

  useEffect(() => {
    const t = setTimeout(() => {
      document.querySelectorAll<HTMLDivElement>(".mini-bar-fill").forEach(b => {
        if (b.dataset.w) b.style.width = b.dataset.w;
      });
    }, 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-glow-a" /><div className="hero-glow-b" />
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-content fade-in">
          <div className="hero-badge"><span className="pulse-dot" aria-hidden="true" />&nbsp;Your trusted digital partner · Markapur</div>
          <h1 className="hero-h1">Launch fast. Train confident.<br />Grow with KM <em>Technologies.</em></h1>
          <div className="hero-typewriter" aria-live="polite" aria-atomic="true">
            We build <span className="typewriter-text">{text}</span><span className={`typewriter-cursor${isTyping ? "" : " blink"}`}>|</span>
          </div>
          <p className="hero-sub">We design premium web apps, mobile apps and technical training that helps businesses scale and teams succeed. Clear delivery, strong support and polished digital experiences.</p>
          <div className="hero-btns">
            <a href="#contact" className="btn-primary" onClick={e => { e.preventDefault(); scrollToSection("#contact"); }}>Start a Project ↗</a>
            <a href={`https://wa.me/${WA_NUMBER}?text=Hi, I need help with a project`} className="btn-wa" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> WhatsApp Now
            </a>
          </div>
          <div className="hero-stats">
            <AnimatedStat num={10}  suffix="+" label="Years Combined Exp."    />
            <AnimatedStat num={15}  suffix="+" label="Developers & Testers"   />
            <AnimatedStat num={4}   suffix="+" label="Tech Stacks"             />
            <AnimatedStat num={500} suffix="+" label="Students Trained"        />
          </div>
        </div>
        <div className="hero-visual fade-in" aria-hidden="true">
          <div className="ft ft1"><div className="ft-dot" style={{ background:"var(--success)" }} /> Project Live ✓</div>
          <div className="ft ft2"><div className="ft-dot" style={{ background:"var(--accent)" }} /> Certificate Issued ✓</div>
          <div className="hero-card">
            <div className="hero-card-brand">
              <div style={{ width:58, height:58, borderRadius:12, overflow:"hidden", flexShrink:0, boxShadow:"0 4px 14px rgba(0,0,0,0.12)" }}>
                <img src={logoImage} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
              </div>
              <div>
                <div className="hcb-name">KM Technologies</div>
                <div className="hcb-sub">Full Stack Dev &amp; Training · Markapur</div>
                <div className="hcb-badge">✓ Top Performer 2025</div>
              </div>
            </div>
            <div className="pills-wrap">
              {["Web Apps","Mobile Apps",".NET Training","Python","Java","Go"].map((p,i) => (
                <span key={p} className={`pill ${["pill-blue","pill-orange","pill-green","pill-purple","pill-blue","pill-orange"][i]}`}>{p}</span>
              ))}
            </div>
            <div style={{ fontSize:11, color:"var(--muted)", marginBottom:8, fontWeight:500 }}>Expertise level</div>
            {[["Web Development","95%"],["Mobile Development","88%"],["Training & Mentoring","92%"]].map(([l,w]) => (
              <div key={l}>
                <div style={{ fontSize:11, color:"var(--muted)", marginBottom:3 }}>{l}</div>
                <div className="mini-bar"><div className="mini-bar-fill" data-w={w} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
