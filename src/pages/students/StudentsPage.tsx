import { ArrowRight, CheckCircle2, TrendingUp, Award, Clock, BookOpen, Users, Star, ChevronRight } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { useBooking }  from "../../components/BookingModal";
import { useNavigation } from "../../context/Navigation";
import { COURSES, COURSE_CATEGORIES } from "../../student/data/courses";
import { useState } from "react";

const ROADMAPS = [
  { icon:"⚡", color:"#4F46E5", title:".NET Full Stack", time:"3 months", salary:"₹3.5–7 LPA", steps:["C# & OOP Mastery","ASP.NET Core 8 API","Entity Framework + SQL Server","React.js Frontend","Azure Deployment","Final Enterprise Project"] },
  { icon:"🐍", color:"#F97316", title:"Python Full Stack", time:"3 months", salary:"₹3–6 LPA", steps:["Python Fundamentals","Django REST Framework","PostgreSQL","React Frontend","Cloud Deployment","Data-Driven Project"] },
  { icon:"☕", color:"#059669", title:"Java Full Stack", time:"3 months", salary:"₹4–8 LPA", steps:["Core Java + OOP","Spring Boot API","Hibernate + MySQL","Angular Frontend","Microservices Basics","Enterprise Project"] },
  { icon:"🔵", color:"#7C3AED", title:"DevOps Path",  time:"2 months", salary:"₹4–9 LPA", steps:["Linux & Shell","Docker & Containers","GitHub Actions CI/CD","Kubernetes Basics","Azure DevOps","Live Deployment Pipeline"] },
];

const PLACEMENTS = [
  { name:"Priya S.",    role:"SDE 1 · Infosys",       course:".NET Full Stack",  salary:"₹4.5 LPA", month:"Aug 2025" },
  { name:"Rahul M.",    role:"Python Dev · TCS",       course:"Python Full Stack", salary:"₹3.8 LPA", month:"Sep 2025" },
  { name:"Ananya K.",   role:"Java Dev · Wipro",       course:"Java Full Stack",  salary:"₹4.2 LPA", month:"Oct 2025" },
  { name:"Vikram R.",   role:"DevOps Eng. · HCL",      course:"DevOps & CI/CD",   salary:"₹5.5 LPA", month:"Nov 2025" },
  { name:"Deepa T.",    role:"Full Stack · Startup",    course:".NET Full Stack",  salary:"₹5.0 LPA", month:"Dec 2025" },
  { name:"Sanjay N.",   role:"Software Eng. · Cognizant",course:"Python Full Stack",salary:"₹3.6 LPA",month:"Jan 2026" },
];

const FAQS = [
  ["Who are the trainers?","Senior developers with 10+ years of enterprise experience. They actively build production systems — not retired instructors."],
  ["Is the certificate valid?","Yes. Issued on official KM Technologies letterhead with your name, technology and duration. Recognised by IT companies."],
  ["How long to get a job after training?","Average is 2–3 months. We provide placement support until you land your first job — unlimited mock interviews and resume reviews."],
  ["Is there EMI available?","Yes — from ₹2,500/month at 0% interest. Discuss your preferred plan after attending the free demo class."],
  ["Can I attend online?","Yes. We offer weekday, weekend and online batch options via Zoom with flexible timings."],
  ["What is the free demo class?","A live, full-length class — no recording, no sales pitch. You attend, judge the teaching quality, then decide. 100% free."],
];

export function StudentsPage() {
  const { open } = useBooking();
  const { navigate } = useNavigation();
  const [catFilter, setCatFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState<number|null>(null);

  const filtered = COURSES.filter(c => catFilter==="All" || c.category===catFilter);

  return (
    <PageLayout badge="For Students" title="Master tech. Get hired." subtitle="Project-based training by senior developers. Build real apps, earn a certificate, and land your first IT job in 2–3 months." gradient="linear-gradient(135deg,#1E1B4B 0%,#4F46E5 50%,#7C3AED 100%)" eyebrow="Students">

      {/* Outcomes bar */}
      <div className="sp2-outcomes">
        {[
          [<TrendingUp size={18}/>, "500+",      "#4F46E5", "Students Placed"],
          [<Award size={18}/>,      "₹3–8 LPA",  "#059669", "Avg. Starting Salary"],
          [<Clock size={18}/>,      "2–3 Months","#F97316",  "Avg. Time to Hire"],
          [<Star size={18}/>,       "4.9 ★",     "#EF4444", "Student Rating"],
        ].map(([icon, num, color, label]) => (
          <div key={String(label)} className="sp2-outcome">
            <div className="sp2-outcome-icon" style={{ background:`${color}15`, color:String(color) }}>{icon as React.ReactNode}</div>
            <div className="sp2-outcome-num" style={{ color:String(color) }}>{String(num)}</div>
            <div className="sp2-outcome-label">{String(label)}</div>
          </div>
        ))}
      </div>

      {/* Career roadmaps */}
      <div className="sp2-section">
        <h2 className="sp2-section-title">Career Roadmaps</h2>
        <p className="sp2-section-sub">Clear, step-by-step paths from zero to job-ready in your chosen technology.</p>
        <div className="sp2-roadmaps">
          {ROADMAPS.map(r => (
            <div key={r.title} className="sp2-roadmap" style={{ "--rm-color": r.color } as React.CSSProperties}>
              <div className="sp2-rm-top">
                <span className="sp2-rm-icon">{r.icon}</span>
                <div>
                  <div className="sp2-rm-title" style={{ color: r.color }}>{r.title}</div>
                  <div className="sp2-rm-meta">⏱ {r.time} · {r.salary}</div>
                </div>
              </div>
              <div className="sp2-rm-steps">
                {r.steps.map((s,i) => (
                  <div key={s} className="sp2-rm-step">
                    <div className="sp2-rm-step-num" style={{ background:r.color, color:"#fff" }}>{i+1}</div>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
              <button className="sp2-rm-cta" style={{ color: r.color, borderColor: r.color }} onClick={() => open("demo", r.title)}>
                Book Demo for {r.title} <ChevronRight size={14}/>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Course catalog */}
      <div className="sp2-section">
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12, marginBottom:20 }}>
          <h2 className="sp2-section-title" style={{ marginBottom:0 }}>All Courses ({COURSES.length})</h2>
          <button className="lp-btn-primary" style={{ fontSize:13 }} onClick={() => navigate("student-portal")}>
            Open Learning Portal <ArrowRight size={14}/>
          </button>
        </div>
        <div className="sp-filter-tabs" style={{ marginBottom:20, flexWrap:"wrap" }}>
          {COURSE_CATEGORIES.map(c => (
            <button key={c} className={`sp-filter-tab${catFilter===c?" active":""}`} onClick={() => setCatFilter(c)}>{c}</button>
          ))}
        </div>
        <div className="sp2-courses-grid">
          {filtered.map(c => {
            const total = c.chapters.reduce((a,ch)=>a+ch.lessons.length,0);
            return (
              <div key={c.id} className="sp2-course-card" style={{ borderTopColor: c.color }}>
                <div className="sp2-cc-head" style={{ background:c.bg }}>
                  <span style={{ fontSize:26 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:".06em", color:c.color }}>{c.category}</div>
                    <div style={{ fontSize:11, color:"var(--muted)" }}>{c.level}</div>
                  </div>
                </div>
                <div className="sp2-cc-body">
                  <div className="sp2-cc-title">{c.title}</div>
                  <div className="sp2-cc-desc">{c.description}</div>
                  <div className="sp2-cc-meta">
                    <span><Clock size={11}/> {c.duration}</span>
                    <span><BookOpen size={11}/> {total} lessons</span>
                    <span><Users size={11}/> {c.enrolled}</span>
                  </div>
                  <div className="sp2-cc-footer">
                    <span className="sp2-cc-cert"><CheckCircle2 size={11}/> Certificate</span>
                    <button className="sp2-cc-btn" style={{ color:c.color, borderColor:c.color }} onClick={()=>open("demo",c.title)}>
                      Book Demo <ArrowRight size={12}/>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Placement results */}
      <div className="sp2-section sp2-placements-section">
        <h2 className="sp2-section-title">Recent Placements</h2>
        <div className="sp2-placements-grid">
          {PLACEMENTS.map(p => (
            <div key={p.name} className="sp2-placement-card">
              <div className="sp2-pc-avatar">{p.name.charAt(0)}</div>
              <div>
                <div className="sp2-pc-name">{p.name}</div>
                <div className="sp2-pc-role">{p.role}</div>
                <div className="sp2-pc-course">{p.course}</div>
              </div>
              <div className="sp2-pc-salary">{p.salary}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="sp2-section">
        <h2 className="sp2-section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {FAQS.map(([q,a],i) => (
            <div key={q} className="faq-item">
              <button className="faq-q" onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}>
                {q}<span className={`faq-icon${openFaq===i?" open":""}`}>+</span>
              </button>
              {openFaq===i && <div className="faq-a">{a}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="sp2-cta-strip">
        <div>
          <h3 className="sp2-cta-title">Not sure which course is right?</h3>
          <p className="sp2-cta-sub">Attend one free demo class. No payment, no pressure. Then decide.</p>
        </div>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          <button className="hero2-btn-primary" onClick={()=>open("demo")}>Book Free Demo <ArrowRight size={15}/></button>
          <button className="lp-btn-ghost-dark" onClick={()=>navigate("student-portal")}>Open Learning Portal</button>
        </div>
      </div>
    </PageLayout>
  );
}
