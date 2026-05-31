import { Award, Users, Clock, Globe, CheckCircle2, ArrowRight, Heart, Lightbulb, Shield, Zap } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { scrollToSection } from "../../utils";
import logoImage from "../../assets/logo.png";
import { TEAM_IMGS } from "../../data";

const STATS = [
  { icon:<Clock size={20}/>,  num:"10+", label:"Years Combined Experience", color:"#1A3C6E", bg:"#EFF6FF" },
  { icon:<Users size={20}/>,  num:"15+", label:"Developers & Testers",       color:"#059669", bg:"#F0FDF4" },
  { icon:<Award size={20}/>,  num:"500+",label:"Students Placed",            color:"#6D28D9", bg:"#F5F3FF" },
  { icon:<Globe size={20}/>,  num:"3+",  label:"Enterprise Domains",          color:"#B45309", bg:"#FFF7ED" },
];

const VALUES = [
  { icon:<Award size={20}/>,     color:"#1A3C6E", title:"Quality over speed",       desc:"We'd rather miss a deadline than ship something we're not proud of. Every line of code is reviewed." },
  { icon:<Shield size={20}/>,    color:"#059669", title:"Transparency always",       desc:"Weekly demos, honest timelines, clear pricing. No surprises — you always know where your project stands." },
  { icon:<Heart size={20}/>,     color:"#EF4444", title:"Long-term relationships",   desc:"Our best clients are the ones who come back. We measure success by your success, not just by deliveries." },
  { icon:<Lightbulb size={20}/>, color:"#B45309", title:"Practical knowledge",       desc:"We train what we use. Every course is taught by developers who are actively building enterprise systems." },
  { icon:<Zap size={20}/>,       color:"#6D28D9", title:"Speed with craft",          desc:"Fast delivery doesn't mean cutting corners. We use modern toolchains that let us move fast and stay clean." },
  { icon:<Users size={20}/>,     color:"#0EA5E9", title:"Invest in people",          desc:"500+ students placed is not just a statistic. It's families who got better jobs because we cared enough to teach well." },
];

const ACHIEVEMENTS = [
  "Recognized as Top Performer of the Year 2025",
  "Microsoft Certified: Azure Fundamentals (AZ-900)",
  "Automated 90% of client intake workflows in production",
  "Led enterprise systems across Legal Tech, HR Tech and AgriTech domains",
  "Active mentor to 15+ junior developers placed in IT companies",
  "Conducted 20+ workshops across engineering colleges in Hyderabad",
];

export function AboutPage() {
  return (
    <PageLayout
      badge="About Us"
      title="Built from enterprise. Driven by purpose."
      subtitle="KM Technologies is not a classroom project or a side hustle. It's a team of experienced developers, testers and trainers who have shipped real production systems — and want to help others do the same."
      gradient="linear-gradient(135deg,#1A3C6E 0%,#7C3AED 50%,#DB2777 100%)"
      eyebrow="Our Story"
    >
      {/* Stats */}
      <div className="pg-outcomes-grid">
        {STATS.map(s => (
          <div key={s.label} className="pg-outcome-card">
            <div className="pg-outcome-icon" style={{ background:s.bg, color:s.color }}>{s.icon}</div>
            <div className="pg-outcome-num" style={{ color:s.color }}>{s.num}</div>
            <div className="pg-outcome-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Team photo */}
      <div style={{ borderRadius:16, overflow:"hidden", position:"relative", height:260, marginBottom:56, boxShadow:"0 12px 40px rgba(0,0,0,0.1)" }}>
        <img src={TEAM_IMGS.team} alt="KM Technologies team" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 30%" }}/>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,rgba(26,60,110,0.8) 0%,rgba(26,60,110,0.3) 60%,transparent 100%)" }}/>
        <div style={{ position:"absolute", top:"50%", left:40, transform:"translateY(-50%)" }}>
          <div style={{ color:"rgba(255,255,255,0.7)", fontSize:11, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>Our Team</div>
          <div style={{ color:"#fff", fontSize:24, fontWeight:800, fontFamily:"'Fraunces',serif", lineHeight:1.2 }}>Developers · Testers · Trainers</div>
        </div>
      </div>

      {/* Founder section */}
      <div className="pg-founder-row">
        <div className="pg-founder-card-wrap">
          <div className="pg-founder-card">
            <div style={{ position:"absolute", top:-30, right:-30, width:180, height:180, borderRadius:"50%", background:"rgba(249,115,22,0.1)", pointerEvents:"none" }}/>
            <div style={{ position:"absolute", bottom:-40, left:-20, width:140, height:140, borderRadius:"50%", background:"rgba(14,165,233,0.08)", pointerEvents:"none" }}/>
            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:20 }}>
              <div style={{ width:64, height:64, borderRadius:16, overflow:"hidden", border:"3px solid rgba(255,255,255,0.2)", flexShrink:0 }}>
                <img src={logoImage} alt="KM Technologies" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
              </div>
              <div>
                <div style={{ color:"#fff", fontSize:19, fontWeight:800, fontFamily:"'Fraunces',serif" }}>Khasim Meeravali</div>
                <div style={{ color:"rgba(255,255,255,0.55)", fontSize:11, fontWeight:600, letterSpacing:"0.08em", textTransform:"uppercase", marginTop:3 }}>Founder & Lead Developer</div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:20 }}>
              {[["10+","Years Exp."],["500+","Students"],["15+","Team"],["3+","Domains"]].map(([n,l]) => (
                <div key={l} style={{ background:"rgba(255,255,255,0.08)", borderRadius:10, padding:"11px 12px", backdropFilter:"blur(6px)" }}>
                  <div style={{ color:"var(--accent)", fontSize:20, fontWeight:800, fontFamily:"'Fraunces',serif", lineHeight:1 }}>{n}</div>
                  <div style={{ color:"rgba(255,255,255,0.5)", fontSize:9, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.07em", marginTop:3 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
              {[["🏆","Top Performer 2025","var(--accent)"],["☁️","AZ-900","rgba(255,255,255,0.12)"]].map(([icon,text,bg]) => (
                <span key={String(text)} style={{ display:"inline-flex", alignItems:"center", gap:5, background:String(bg), color:"#fff", fontSize:10, fontWeight:700, padding:"5px 10px", borderRadius:8 }}>{icon} {text}</span>
              ))}
            </div>
            <div style={{ position:"absolute", bottom:-12, right:-12, background:"var(--surface)", borderRadius:10, padding:"8px 12px", boxShadow:"0 6px 20px rgba(0,0,0,0.12)", display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:7, height:7, borderRadius:"50%", background:"var(--success)", animation:"pulseDot 2s infinite" }}/>
              <span style={{ fontSize:11, fontWeight:700, color:"var(--primary)" }}>Available for projects</span>
            </div>
          </div>
        </div>
        <div className="pg-founder-content">
          <div className="pg-sec-eyebrow" style={{ marginBottom:12 }}>Meet the Founder</div>
          <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:28, fontWeight:800, color:"var(--primary)", marginBottom:14 }}>Enterprise experience that gets you real results</h2>
          <p style={{ color:"var(--muted)", lineHeight:1.8, marginBottom:14 }}>KM Technologies is led by Khasim Meeravali — a Full Stack .NET Developer with hands-on enterprise experience building legal tech platforms, agri-commerce marketplaces and HR systems for real businesses.</p>
          <p style={{ color:"var(--muted)", lineHeight:1.8, marginBottom:20 }}>Unlike agencies that assign junior interns, every client gets direct access to senior developers and testers who have solved these problems in production environments.</p>
          {ACHIEVEMENTS.map(a => (
            <div key={a} style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:10 }}>
              <CheckCircle2 size={15} strokeWidth={2.5} style={{ color:"var(--success)", flexShrink:0, marginTop:2 }}/>
              <span style={{ fontSize:14, color:"var(--text)" }}>{a}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="pg-section">
        <h2 className="pg-section-title" style={{ textAlign:"center" }}>What we believe in</h2>
        <div className="pg-values-grid">
          {VALUES.map(v => (
            <div key={v.title} className="pg-value-card">
              <div className="pg-value-icon" style={{ background:`${v.color}15`, color:v.color }}>{v.icon}</div>
              <div className="pg-value-title">{v.title}</div>
              <div className="pg-value-desc">{v.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pg-section" style={{ textAlign:"center" }}>
        <h2 className="pg-section-title">Work with us</h2>
        <p style={{ color:"var(--muted)", marginBottom:24 }}>Whether you need a product built or a team trained — let's talk.</p>
        <button className="lp-btn-primary" style={{ margin:"0 auto" }} onClick={() => scrollToSection("#contact")}>
          Get in Touch <ArrowRight size={16}/>
        </button>
      </div>
    </PageLayout>
  );
}
