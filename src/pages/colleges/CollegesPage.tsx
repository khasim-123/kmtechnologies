import { useState } from "react";
import { ArrowRight, CheckCircle2, Users, Calendar, Award, BookOpen, Trophy, Handshake, ChevronRight } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { useBooking }  from "../../components/BookingModal";

const PROGRAMS = [
  {
    icon:<BookOpen size={22}/>,   color:"#4F46E5", bg:"linear-gradient(135deg,#EEF2FF,#E0E7FF)",
    title:"Technical Workshops",
    badge:"Most Popular",
    desc:"Full-day hands-on workshops where students build real working projects. Topics tailored to your curriculum — .NET, Python, Java, DevOps, Data Science and more.",
    details:["Customised to your college syllabus","Students build and submit a real project","Workshop certificates for all participants","50–500 student capacity"],
    duration:"1 day / 2 days",
  },
  {
    icon:<Trophy size={22}/>,     color:"#059669", bg:"linear-gradient(135deg,#ECFDF5,#D1FAE5)",
    title:"CRT & Placement Training",
    badge:"High Impact",
    desc:"Campus Recruitment Training covering aptitude, reasoning, technical rounds and HR interviews — tailored to your students' target companies.",
    details:["Aptitude + reasoning + verbal training","Technical interview prep per stack","Mock GD and HR round practice","Company-specific coaching available"],
    duration:"2–4 weeks",
  },
  {
    icon:<Calendar size={22}/>,   color:"#0EA5E9", bg:"linear-gradient(135deg,#F0F9FF,#E0F2FE)",
    title:"Campus Placement Drives",
    badge:"End-to-End",
    desc:"Full campus placement drive management — JD creation, shortlisting, test platform, scheduling and offer tracking.",
    details:["JD creation and student shortlisting","Aptitude test platform included","Interview scheduling coordination","Placement analytics dashboard"],
    duration:"1–3 days per drive",
  },
  {
    icon:<Users size={22}/>,      color:"#F97316", bg:"linear-gradient(135deg,#FFF7ED,#FFEDD5)",
    title:"Internship Programmes",
    badge:"Certificate Included",
    desc:"Students work on live KM Technologies client projects and earn a professional internship certificate signed on company letterhead.",
    details:["Mentored by senior developers","Work on real client deliverables","Professional certificate on letterhead","6–12 week structured programme"],
    duration:"6–12 weeks",
  },
  {
    icon:<Award size={22}/>,      color:"#7C3AED", bg:"linear-gradient(135deg,#F5F3FF,#EDE9FE)",
    title:"Hackathons & Events",
    badge:"Student Engagement",
    desc:"Industry-led hackathons where students solve real business problems. Expert panel evaluation, prizes and internship opportunities.",
    details:["Real problem statements from companies","Industry expert mentors throughout","Prizes and internship fast-tracks","College branding and visibility"],
    duration:"1–2 days",
  },
  {
    icon:<Handshake size={22}/>,  color:"#EF4444", bg:"linear-gradient(135deg,#FEF2F2,#FEE2E2)",
    title:"MOU Partnership",
    badge:"Long-Term",
    desc:"Annual college partnership for ongoing training programmes, placement support and faculty development. Priority access to all KM Technologies resources.",
    details:["Formal MOU with your institution","Discounted rates on all programmes","Dedicated relationship manager","Quarterly review and planning meetings"],
    duration:"Annual MOU",
  },
];

const STATS = [
  { num:"20+",  label:"College Partners",    color:"#4F46E5" },
  { num:"500+", label:"Students Placed",      color:"#059669" },
  { num:"10+",  label:"Hackathons Organised", color:"#F97316" },
  { num:"₹3–8 LPA", label:"Avg. Package",    color:"#7C3AED" },
];

const FAQS = [
  ["How quickly can we schedule a workshop?","We can schedule within 2–4 weeks of signing the agreement. For large events, 4–6 weeks notice is preferred."],
  ["What is the minimum batch size?","Workshops can accommodate 30 to 500+ students. We customise content and delivery method based on batch size."],
  ["Do you provide the materials?","Yes — all study materials, project resources and workshop kits are provided at no additional charge."],
  ["Is there a college-specific pricing?","Yes. We offer special institutional rates for colleges. Contact us for a custom proposal tailored to your programme."],
  ["Can we get a demo before committing?","Absolutely. We conduct a free 1-hour demo lecture at your campus before any financial commitment."],
];

export function CollegesPage() {
  const { open } = useBooking();
  const [selected, setSelected] = useState<number|null>(null);
  const [openFaq, setOpenFaq] = useState<number|null>(null);

  return (
    <PageLayout badge="For Colleges" title="Prepare your students for industry." subtitle="End-to-end campus training programmes delivered by practitioners who build enterprise software daily. From CRT to placement drives, we handle everything." gradient="linear-gradient(135deg,#064E3B 0%,#0EA5E9 50%,#1A3C6E 100%)" eyebrow="Colleges">

      {/* Stats */}
      <div className="sp2-outcomes" style={{ marginBottom:48 }}>
        {STATS.map(s => (
          <div key={s.label} className="sp2-outcome">
            <div className="sp2-outcome-num" style={{ color:s.color, fontSize:32 }}>{s.num}</div>
            <div className="sp2-outcome-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Programs */}
      <div className="sp2-section">
        <h2 className="sp2-section-title">Our College Programmes</h2>
        <p className="sp2-section-sub">Click any programme to see full details.</p>
        <div className="col2-programs-grid">
          {PROGRAMS.map((p,i) => (
            <div key={p.title} className="col2-program-card" style={{ borderTopColor: p.color }} onClick={() => setSelected(selected===i?null:i)}>
              <div className="col2-pc-header">
                <div className="col2-pc-icon" style={{ background: p.bg, color: p.color }}>{p.icon}</div>
                <div>
                  <div className="col2-pc-title">{p.title}</div>
                  <div className="col2-pc-badge" style={{ color:p.color, background:`${p.color}15` }}>{p.badge} · {p.duration}</div>
                </div>
                <ChevronRight size={18} style={{ color:"var(--muted)", marginLeft:"auto", transform: selected===i?"rotate(90deg)":"none", transition:"transform .2s" }}/>
              </div>
              <p className="col2-pc-desc">{p.desc}</p>
              {selected===i && (
                <div className="col2-pc-expanded">
                  <ul className="col2-pc-details">
                    {p.details.map(d => (
                      <li key={d}><CheckCircle2 size={13} strokeWidth={2.5} style={{ color:p.color, flexShrink:0 }}/>{d}</li>
                    ))}
                  </ul>
                  <button className="sp2-rm-cta" style={{ color:p.color, borderColor:p.color }} onClick={e=>{e.stopPropagation();open("meeting");}}>
                    Request Proposal for {p.title} <ArrowRight size={13}/>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div className="sp2-section">
        <h2 className="sp2-section-title">How It Works</h2>
        <div className="col2-process">
          {[
            { step:"01", color:"#4F46E5", title:"Share Your Requirements",  desc:"Tell us the programme you need, batch size, dates and any specific topics." },
            { step:"02", color:"#0EA5E9", title:"We Send a Custom Proposal", desc:"Tailored curriculum, timeline, pricing and trainer profiles — within 48 hours." },
            { step:"03", color:"#059669", title:"Free Demo Lecture",         desc:"We conduct a free 1-hour demo at your campus before any financial commitment." },
            { step:"04", color:"#F97316", title:"Programme Delivery",        desc:"On-site or online delivery. Real projects, certificates, full placement support." },
          ].map(s => (
            <div key={s.step} className="col2-process-step">
              <div className="col2-ps-num" style={{ background:s.color, color:"#fff" }}>{s.step}</div>
              <div className="col2-ps-title">{s.title}</div>
              <div className="col2-ps-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="sp2-section">
        <h2 className="sp2-section-title">Common Questions</h2>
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

      {/* CTA */}
      <div className="sp2-cta-strip" style={{ background:"linear-gradient(135deg,#064E3B,#0EA5E9)" }}>
        <div>
          <h3 className="sp2-cta-title" style={{ color:"#fff" }}>Ready to partner with us?</h3>
          <p style={{ color:"rgba(255,255,255,0.7)", fontSize:14 }}>Let's schedule a free 30-minute consultation to understand your college's needs.</p>
        </div>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          <button className="hero2-btn-primary" style={{ background:"rgba(255,255,255,0.15)", border:"1.5px solid rgba(255,255,255,0.3)", backdropFilter:"blur(8px)" }} onClick={()=>open("meeting")}>
            Schedule Meeting <ArrowRight size={15}/>
          </button>
          <button className="hero2-btn-primary" onClick={()=>open("quote")}>
            Request Proposal
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
