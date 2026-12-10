import logoImage from "../assets/logo.png";
import { TEAM_IMGS } from "../data";

function FounderCard() {
  return (
    <div style={{ position: "relative", maxWidth: 380, margin: "0 auto" }}>
      <div style={{
        borderRadius: 24,
        background: "linear-gradient(145deg,var(--primary) 0%,#0a2347 55%,var(--primary-dark) 100%)",
        padding: "44px 32px 36px",
        boxShadow: "0 28px 72px rgba(26,60,110,0.38)",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position:"absolute", top:-50, right:-50, width:220, height:220, borderRadius:"50%", background:"rgba(249,115,22,0.11)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-60, left:-30, width:180, height:180, borderRadius:"50%", background:"rgba(14,165,233,0.09)", pointerEvents:"none" }} />

        <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:24 }}>
          <div style={{ width:70, height:70, borderRadius:18, overflow:"hidden", border:"3px solid rgba(255,255,255,0.18)", flexShrink:0, boxShadow:"0 8px 24px rgba(0,0,0,0.3)" }}>
            <img src={logoImage} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
          </div>
          <div>
            <div style={{ color:"#fff", fontSize:20, fontWeight:800, fontFamily:"var(--font-display)", lineHeight:1.2 }}>Khasim Meeravali</div>
            <div style={{ color:"rgba(255,255,255,0.55)", fontSize:11, fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", marginTop:3 }}>Founder & Lead Developer</div>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:22 }}>
          {[["10+","Years Exp."],["500+","Students"],["15+","Team Size"],["3+","Domains"]].map(([n,l]) => (
            <div key={l} style={{ background:"rgba(255,255,255,0.08)", borderRadius:12, padding:"13px 14px", backdropFilter:"blur(6px)" }}>
              <div style={{ color:"var(--accent)", fontSize:22, fontWeight:800, fontFamily:"var(--font-display)", lineHeight:1 }}>{n}</div>
              <div style={{ color:"rgba(255,255,255,0.5)", fontSize:9, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.07em", marginTop:3 }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:18 }}>
          {[["🏆","Top Performer 2025","var(--accent)"],["☁️","AZ-900 Certified","rgba(255,255,255,0.12)"],["✅","Enterprise Grade","rgba(255,255,255,0.12)"]].map(([icon,text,bg]) => (
            <div key={text} style={{ display:"inline-flex", alignItems:"center", gap:5, background:bg, color:"#fff", fontSize:10, fontWeight:700, padding:"5px 10px", borderRadius:8 }}>
              <span>{icon}</span>{text}
            </div>
          ))}
        </div>

        <div style={{ borderTop:"1px solid rgba(255,255,255,0.1)", paddingTop:14 }}>
          <div style={{ color:"rgba(255,255,255,0.35)", fontSize:9, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:8 }}>Specialised in</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
            {[".NET Core","React","Azure","SQL Server","Docker","CI/CD"].map(t => (
              <span key={t} style={{ background:"rgba(14,165,233,0.18)", color:"#7dd3fc", fontSize:10, fontWeight:600, padding:"3px 9px", borderRadius:6 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position:"absolute", bottom:-14, right:-14, background:"var(--surface)", borderRadius:12, padding:"9px 14px", boxShadow:"0 8px 28px rgba(0,0,0,0.13)", display:"flex", alignItems:"center", gap:7 }}>
        <div style={{ width:8, height:8, borderRadius:"50%", background:"var(--success)", animation:"pulseDot 2s infinite" }} aria-hidden="true" />
        <span style={{ fontSize:11, fontWeight:700, color:"var(--primary)" }}>Available for projects</span>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about">
      <div className="sec-inner">
        <div className="sec-head fade-in" style={{ textAlign:"center", marginBottom:40 }}>
          <div className="sec-label" style={{ textAlign:"center" }}>About Us</div>
          <h2 className="sec-title" style={{ maxWidth:640, margin:"0 auto 14px" }}>A team built from real enterprise experience</h2>
          <p className="sec-sub" style={{ margin:"0 auto", textAlign:"center", maxWidth:580 }}>Not a classroom project. Not a side hustle. KM Technologies is a team of seasoned developers, testers and trainers who have shipped production systems for real businesses across legal tech, agritech and enterprise HR.</p>
        </div>

        <div className="about-team-stats fade-in">
          {[["10+","Years","Combined developer experience"],["15+","Experts","Full-stack devs, QA & cloud engineers"],["5+","Trainers","Industry veterans, real enterprise systems"],["500+","Students","Placed in top IT companies"]].map(([num,unit,label]) => (
            <div key={unit} className="ats-item">
              <div className="ats-num">{num} <span className="ats-accent" style={{ fontSize:22 }}>{unit}</span></div>
              <div className="ats-label">{label}</div>
              <div className="ats-bar" />
            </div>
          ))}
        </div>

        <div className="fade-in" style={{ marginBottom:52 }}>
          <div style={{ borderRadius:16, overflow:"hidden", position:"relative", height:220, boxShadow:"0 12px 40px rgba(0,0,0,0.1)" }}>
            <img src={TEAM_IMGS.team} alt="KM Technologies team at work" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 30%" }} />
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,rgba(26,60,110,0.75) 0%,rgba(26,60,110,0.2) 60%,transparent 100%)" }} aria-hidden="true" />
            <div style={{ position:"absolute", top:"50%", left:36, transform:"translateY(-50%)" }}>
              <div style={{ color:"rgba(255,255,255,0.7)", fontSize:11, fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:6 }}>Our Team</div>
              <div style={{ color:"#fff", fontSize:22, fontWeight:800, fontFamily:"var(--font-display)", lineHeight:1.2, marginBottom:10 }}>Developers · Testers · Trainers</div>
              <div style={{ display:"flex", gap:8 }} aria-hidden="true">
                {[TEAM_IMGS.dev1,TEAM_IMGS.dev2,TEAM_IMGS.dev3].map((src,i) => (
                  <img key={src} src={src} alt="" loading="lazy" style={{ width:40, height:40, borderRadius:"50%", objectFit:"cover", border:"2px solid rgba(255,255,255,0.8)", marginLeft:i===0?0:-10 }} />
                ))}
                <div style={{ width:40, height:40, borderRadius:"50%", background:"var(--accent)", border:"2px solid rgba(255,255,255,0.8)", marginLeft:-10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#fff" }}>15+</div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-audience fade-in">
          {[
            { cls:"aa-biz", src:TEAM_IMGS.business, title:"For Businesses & Startups",   overlay:"rgba(26,60,110,0.7)",  check:{bg:"#EFF6FF",color:"#1D4ED8"}, desc:"You get a battle-tested team — not a solo freelancer. Our developers and testers have shipped enterprise-grade systems with proper QA, code reviews and Azure deployment.", points:["Dedicated developer + QA tester per project","Azure cloud deployment with CI/CD pipelines","Post-delivery support up to 3 months","NDA and IP protection on every engagement"] },
            { cls:"aa-stu", src:TEAM_IMGS.students, title:"For Students & Job Seekers",  overlay:"rgba(194,65,12,0.7)",   check:{bg:"#FFF7ED",color:"#C2410C"}, desc:"Learn from developers active in production codebases — not outdated tutorials. Our trainers have 10+ years of real industry experience across .NET, Java, Python and Go.", points:["Trainers with 10+ years enterprise experience","Build real projects — not toy apps","Certificate issued on official letterhead","Placement mentorship until you land your first job"] },
            { cls:"aa-col", src:TEAM_IMGS.college,  title:"For Colleges & Institutions", overlay:"rgba(109,40,217,0.7)", check:{bg:"#F5F3FF",color:"#6D28D9"}, desc:"Partner with a team that understands both academia and industry. We've mentored 500+ students and conducted workshops across engineering colleges in Hyderabad.", points:["Workshops by industry practitioners, not lecturers","Live project deliverables during the session","College MOU partnerships with long-term programmes","Guest lectures, hackathons and internship support"] },
          ].map(c => (
            <div key={c.title} className={`aa-card ${c.cls}`}>
              <div style={{ height:140, borderRadius:10, overflow:"hidden", marginBottom:18, position:"relative" }}>
                <img src={c.src} alt="" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                <div style={{ position:"absolute", inset:0, background:`linear-gradient(180deg,transparent 40%,${c.overlay} 100%)` }} aria-hidden="true" />
                <div style={{ position:"absolute", bottom:10, left:12, color:"#fff", fontSize:13, fontWeight:700 }}>{c.title}</div>
              </div>
              <p style={{ fontSize:13, color:"var(--muted)", lineHeight:1.75, marginBottom:14 }}>{c.desc}</p>
              <div className="aa-points">
                {c.points.map(pt => (
                  <div key={pt} className="aa-point">
                    <div className="aa-check" style={{ background:c.check.bg, color:c.check.color }} aria-hidden="true">✓</div>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="about-team-row fade-in">
          <FounderCard />
          <div className="atr-content">
            <div className="sec-label">Meet the founder</div>
            <h3>Enterprise experience that gets you real results</h3>
            <p>KM Technologies is led by Khasim Meeravali — a Full Stack .NET Developer with hands-on enterprise experience building legal tech platforms, agri-commerce marketplaces and HR systems for real businesses.</p>
            <p>Unlike agencies that assign junior interns, every client gets direct access to senior developers and testers who have solved these problems in production environments.</p>
            {[
              "Recognized as Top Performer of the Year 2025",
              "Microsoft Certified: Azure Fundamentals (AZ-900)",
              "Automated 90% of client intake workflows in production",
              "Led a team delivering enterprise-grade systems across 3+ domains",
              "Active mentor to 15+ junior developers placed in IT companies",
            ].map(pt => (
              <div key={pt} className="ah-item"><span className="ah-dot" aria-hidden="true" />{pt}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
