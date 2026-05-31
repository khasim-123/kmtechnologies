import { GraduationCap, Users, Trophy, CheckCircle2, ArrowRight, Calendar, BookOpen, Handshake } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { scrollToSection } from "../../utils";
import { TEAM_IMGS } from "../../data";

const PROGRAMS = [
  {
    icon:<BookOpen size={22}/>,   color:"#1A3C6E", bg:"#EFF6FF",
    title:"On-Campus Workshops",
    desc:"Full-day, hands-on workshops where students build real projects during the session. Topics: .NET, Python, Java, DevOps, Data Science and more.",
    highlights:["Customised to your college curriculum","Students build real deliverables","Workshop certificates for all participants","Can accommodate 50–500 students"],
  },
  {
    icon:<Calendar size={22}/>,   color:"#059669", bg:"#F0FDF4",
    title:"Campus Placement Drives",
    desc:"We support placement cells with end-to-end campus recruitment — from JD creation to offer letters. Companies can post openings through our portal.",
    highlights:["JD creation and shortlisting support","Aptitude + technical test platform","Interview scheduling coordination","Offer tracking and placement analytics"],
  },
  {
    icon:<GraduationCap size={22}/>, color:"#6D28D9", bg:"#F5F3FF",
    title:"Internship Programmes",
    desc:"Students work on live KM Technologies client projects and receive a professional internship certificate signed on company letterhead.",
    highlights:["Work on real enterprise projects","Hands-on under senior developer mentorship","Certificate issued on official letterhead","6–12 week structured programme"],
  },
  {
    icon:<Trophy size={22}/>,     color:"#B45309", bg:"#FFF7ED",
    title:"Hackathons & Guest Lectures",
    desc:"We organise and mentor college hackathons where students solve real business problems. Industry expert guest lectures on latest technologies.",
    highlights:["Problem statements from real companies","Prizes and internship opportunities","Expert panel for evaluation","Covered by industry mentors throughout"],
  },
  {
    icon:<Users size={22}/>,      color:"#0EA5E9", bg:"#F0F9FF",
    title:"Placement Preparation CRT",
    desc:"Intensive Campus Recruitment Training covering aptitude, reasoning, technical rounds and HR interviews — customised for your students' target companies.",
    highlights:["Aptitude & reasoning practice","Technical interview preparation","Mock GD and HR rounds","Company-specific coaching available"],
  },
  {
    icon:<Handshake size={22}/>,  color:"#EF4444", bg:"#FEF2F2",
    title:"College MOU Partnership",
    desc:"Long-term partnership for regular training programmes, placement support and student development. Includes priority access to all KM Technologies resources.",
    highlights:["Annual MOU with your institution","Discounted rates for all programmes","Dedicated relationship manager","Quarterly review meetings"],
  },
];

const STATS = [
  { num:"20+", label:"Engineering colleges served",   color:"#1A3C6E" },
  { num:"500+",label:"Students trained & placed",       color:"#059669" },
  { num:"10+", label:"Hackathons organised",            color:"#6D28D9" },
  { num:"₹3–8 LPA",label:"Avg. starting package",       color:"#B45309" },
];

export function CollegeLandingPage() {
  return (
    <PageLayout
      badge="College Partnerships"
      title="Bridging the gap between campus and career."
      subtitle="We partner with engineering colleges across Hyderabad to deliver workshops, placement drives, hackathons and internship programmes that genuinely prepare students for IT careers."
      gradient="linear-gradient(135deg,#059669 0%,#0EA5E9 55%,#1A3C6E 100%)"
      eyebrow="Colleges"
    >
      {/* Stats */}
      <div className="pg-outcomes-grid">
        {STATS.map(s => (
          <div key={s.label} className="pg-outcome-card">
            <div className="pg-outcome-num" style={{ color:s.color, fontSize:30 }}>{s.num}</div>
            <div className="pg-outcome-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Team photo */}
      <div style={{ borderRadius:16, overflow:"hidden", position:"relative", height:220, marginBottom:48, boxShadow:"0 12px 40px rgba(0,0,0,0.1)" }}>
        <img src={TEAM_IMGS.college} alt="College workshop" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,rgba(5,150,105,0.8) 0%,rgba(5,150,105,0.3) 60%,transparent 100%)" }}/>
        <div style={{ position:"absolute", top:"50%", left:40, transform:"translateY(-50%)" }}>
          <div style={{ color:"rgba(255,255,255,0.7)", fontSize:11, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>Our Campus Programmes</div>
          <div style={{ color:"#fff", fontSize:22, fontWeight:800, fontFamily:"'Fraunces',serif" }}>Practical · Industry-led · Results-driven</div>
        </div>
      </div>

      {/* Programs grid */}
      <h2 className="pg-section-title">What we offer colleges</h2>
      <div className="pg-college-grid">
        {PROGRAMS.map(p => (
          <div key={p.title} className="pg-college-card" style={{ borderTopColor: p.color }}>
            <div className="pg-cc2-icon" style={{ background:p.bg, color:p.color }}>{p.icon}</div>
            <h3 className="pg-cc2-title">{p.title}</h3>
            <p className="pg-cc2-desc">{p.desc}</p>
            <ul className="pg-cc2-list">
              {p.highlights.map(h => (
                <li key={h}><CheckCircle2 size={13} strokeWidth={2.5} style={{ color:"var(--success)", flexShrink:0 }}/>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="pg-demo-strip" style={{ marginTop:48 }}>
        <div>
          <div className="pg-demo-title">Interested in a college partnership?</div>
          <div className="pg-demo-sub">Contact us for a custom proposal. We'll prepare a programme plan and pricing tailored to your institution.</div>
        </div>
        <button className="lp-btn-primary" onClick={() => scrollToSection("#contact")}>
          Request a Proposal <ArrowRight size={16}/>
        </button>
      </div>
    </PageLayout>
  );
}
