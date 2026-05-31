import { ArrowRight, GraduationCap, Building2, Briefcase, Check } from "lucide-react";
import { useNavigation } from "../../context/Navigation";
import { useBooking }    from "../../components/BookingModal";

const CARDS = [
  {
    id: "students",
    audience: "For Students",
    icon: <GraduationCap size={28} strokeWidth={1.6}/>,
    gradient: "linear-gradient(135deg,#4F46E5,#7C3AED)",
    lightBg: "linear-gradient(135deg,#EEF2FF,#F5F3FF)",
    color: "#4F46E5",
    headline: "Get Job-Ready in 3 Months",
    sub: "Project-based training in .NET, Python, Java and Go taught by senior developers who build enterprise systems daily.",
    outcomes: [
      "Build a real app — not toy projects",
      "Certificate on official letterhead",
      "Placement until you land your first job",
      "EMI from ₹2,500/month · 0% interest",
    ],
    result: "500+ students placed · ₹3–8 LPA avg.",
    primaryCta: "Explore Courses",
    primaryAction: "page-training" as const,
    secondaryCta: "Book Free Demo",
    secondaryAction: "demo" as const,
  },
  {
    id: "colleges",
    audience: "For Colleges",
    icon: <Building2 size={28} strokeWidth={1.6}/>,
    gradient: "linear-gradient(135deg,#0EA5E9,#059669)",
    lightBg: "linear-gradient(135deg,#F0F9FF,#F0FDF4)",
    color: "#0EA5E9",
    headline: "Prepare Your Students for Industry",
    sub: "Hands-on workshops, campus placement drives, CRT training and internship programmes — all delivered by practitioners.",
    outcomes: [
      "On-campus workshops build real products",
      "Placement drive end-to-end support",
      "Hackathons & guest lectures included",
      "MOU partnership for long-term impact",
    ],
    result: "20+ college partners · 8+ hackathons organised",
    primaryCta: "View Programs",
    primaryAction: "page-college" as const,
    secondaryCta: "Request Proposal",
    secondaryAction: "meeting" as const,
  },
  {
    id: "clients",
    audience: "For Businesses",
    icon: <Briefcase size={28} strokeWidth={1.6}/>,
    gradient: "linear-gradient(135deg,#F97316,#EF4444)",
    lightBg: "linear-gradient(135deg,#FFF7ED,#FEF2F2)",
    color: "#F97316",
    headline: "Ship Enterprise Software Fast",
    sub: "Dedicated senior developer + QA tester per project. .NET Core, React, Azure. NDA included. 3 months free support after delivery.",
    outcomes: [
      "Senior developers — no junior interns",
      "Weekly demos with live preview links",
      "Azure cloud deployment built in",
      "Post-delivery support included",
    ],
    result: "7 enterprise projects live · 3+ domains",
    primaryCta: "See Our Work",
    primaryAction: "page-portfolio" as const,
    secondaryCta: "Get a Quote",
    secondaryAction: "quote" as const,
  },
];

export function AudienceCards() {
  const { navigate } = useNavigation();
  const { open }     = useBooking();

  return (
    <section className="aud-section">
      <div className="aud-inner">
        <div className="aud-head">
          <div className="aud-eyebrow">Who We Serve</div>
          <h2 className="aud-title">One company. Three audiences.<br/>All results-driven.</h2>
          <p className="aud-sub">Whether you're a student launching a career, a college building campus talent, or a business shipping software — we have a proven path for you.</p>
        </div>

        <div className="aud-grid">
          {CARDS.map(c => (
            <div key={c.id} className="aud-card" style={{ "--aud-color": c.color } as React.CSSProperties}>
              <div className="aud-card-top" style={{ background: c.lightBg }}>
                <div className="aud-icon" style={{ background: c.gradient, color:"#fff" }}>{c.icon}</div>
                <span className="aud-audience" style={{ color: c.color }}>{c.audience}</span>
              </div>
              <div className="aud-card-body">
                <h3 className="aud-headline">{c.headline}</h3>
                <p className="aud-card-sub">{c.sub}</p>
                <ul className="aud-outcomes">
                  {c.outcomes.map(o => (
                    <li key={o}><Check size={14} strokeWidth={2.5} style={{ color: c.color, flexShrink:0 }}/>{o}</li>
                  ))}
                </ul>
                <div className="aud-result" style={{ color: c.color }}>↑ {c.result}</div>
              </div>
              <div className="aud-card-footer">
                <button className="aud-primary-btn" style={{ background: c.gradient }} onClick={() => navigate(c.primaryAction)}>
                  {c.primaryCta} <ArrowRight size={14}/>
                </button>
                <button className="aud-ghost-btn" style={{ color: c.color, borderColor: c.color }} onClick={() => open(c.secondaryAction)}>
                  {c.secondaryCta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
