import { useRef, useEffect } from "react";
import { ArrowRight, Star, ShieldCheck, Award, Zap } from "lucide-react";
import { useParticleCanvas } from "../../hooks/useParticleCanvas";
import { useTypewriter }     from "../../hooks/useTypewriter";
import { useNavigation }     from "../../context/Navigation";
import { useBooking }        from "../../components/BookingModal";

const PHRASES = ["Web Applications","Mobile Apps","Training Programs","Enterprise Systems","AI Solutions"];

function Counter({ to, suffix="", dur=1300 }: { to:number; suffix?:string; dur?:number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) { el.textContent=to+suffix; return; }
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; obs.disconnect();
      const s=performance.now();
      const t=(n:number)=>{ const p=Math.min((n-s)/dur,1); el.textContent=Math.round((1-Math.pow(1-p,3))*to)+suffix; if(p<1)requestAnimationFrame(t); };
      requestAnimationFrame(t);
    },{threshold:.5});
    obs.observe(el); return()=>obs.disconnect();
  },[to,suffix,dur]);
  return <span ref={ref}>0{suffix}</span>;
}

export function LandingHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useParticleCanvas(canvasRef);
  const { text } = useTypewriter(PHRASES, 72, 2200);
  const { navigate } = useNavigation();
  const { open } = useBooking();

  return (
    <section className="hero2">
      <canvas ref={canvasRef} className="hero2-canvas" aria-hidden="true"/>
      <div className="hero2-mesh" aria-hidden="true">
        <div className="hero2-orb hero2-orb-a"/><div className="hero2-orb hero2-orb-b"/><div className="hero2-orb hero2-orb-c"/>
        <div className="hero2-grid"/>
      </div>

      <div className="hero2-inner">
        <button className="hero2-chip" onClick={() => open("demo")}>
          <span className="hero2-chip-dot"/>
          New batch starting June 10 · Only 6 seats left
          <ArrowRight size={13} strokeWidth={2.5}/>
        </button>

        <h1 className="hero2-h1">
          We build{" "}<span className="hero2-gradient">{text}<span className="hero2-cursor">|</span></span>
          <br/>that power your growth.
        </h1>

        <p className="hero2-sub">
          KM Technologies delivers enterprise-grade software and professional tech training
          from Hyderabad — trusted by 500+ students and businesses across India.
        </p>

        <div className="hero2-ctas">
          <button className="hero2-btn-primary" onClick={() => open("demo")}>
            Book Free Demo <ArrowRight size={16}/>
          </button>
          <button className="hero2-btn-ghost" onClick={() => navigate("page-services")}>
            View Our Work
          </button>
          <button className="hero2-btn-outline" onClick={() => open("quote")}>
            Get a Quote
          </button>
        </div>

        <div className="hero2-proof">
          <div className="hero2-stars">
            {[0,1,2,3,4].map(i => <Star key={i} size={13} fill="#F97316" color="#F97316"/>)}
            <span>4.9/5 · 200+ reviews</span>
          </div>
          <span className="hero2-proof-div"/>
          {[
            [<ShieldCheck size={12}/>, "NDA on every project"],
            [<Award size={12}/>, "Top Performer 2025"],
            [<Zap size={12}/>, "AZ-900 Certified"],
          ].map(([icon, text]) => (
            <span key={String(text)} className="hero2-badge">{icon as React.ReactNode}<span>{text as string}</span></span>
          ))}
        </div>
      </div>

      <div className="hero2-stats">
        {[
          [<Counter to={500} suffix="+"/>, "Students Placed"],
          [<Counter to={10}  suffix="+"/>, "Years Experience"],
          [<Counter to={15}  suffix="+"/>, "Team Members"],
          [<Counter to={20}  suffix="+"/>, "College Partners"],
          [<Counter to={3}   suffix="+"/>, "Enterprise Domains"],
        ].map(([num, label], i) => (
          <div key={i} className="hero2-stat">
            {i>0 && <span className="hero2-stat-div"/>}
            <span className="hero2-stat-num">{num}</span>
            <span className="hero2-stat-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
