import { ArrowRight, ExternalLink } from "lucide-react";
import { useNavigation } from "../../context/Navigation";

const PROJECTS = [
  {
    icon: "⚖️", bg: "#EFF6FF", badge: "Legal Tech", badgeColor: "#1D4ED8", badgeBg: "#DBEAFE",
    title: "COMS Legal Application",
    desc: "Automated client intake, document generation and e-signature workflows for a Hyderabad legal firm.",
    stack: ["ASP.NET Core 8", "React.js", "Azure SQL", "CI/CD"],
    result: "90% intake automated · 40% faster document generation",
    resultColor: "#166534",
  },
  {
    icon: "👥", bg: "#F0FDF4", badge: "HR Tech", badgeColor: "#166534", badgeBg: "#DCFCE7",
    title: "Employee Management System",
    desc: "Enterprise HR platform with attendance, payroll, role-based access and React dashboards.",
    stack: ["ASP.NET Core MVC", "React.js", "SQL Server", "Azure"],
    result: "30% API performance improvement through optimization",
    resultColor: "#1D4ED8",
  },
  {
    icon: "🌾", bg: "#FFF7ED", badge: "AgriTech", badgeColor: "#C2410C", badgeBg: "#FFEDD5",
    title: "AgriFarmer Marketplace",
    desc: "B2B agri-commerce connecting farmers directly to buyers with quality verification and audit trails.",
    stack: ["ASP.NET Core API", "Angular", "Docker", "JWT Auth"],
    result: "Direct farmer-to-buyer transactions with full audit trail",
    resultColor: "#B45309",
  },
  {
    icon: "🏥", bg: "#EFF6FF", badge: "Enterprise", badgeColor: "#1D4ED8", badgeBg: "#DBEAFE",
    title: "Hospital OPD Management",
    desc: "Online appointment booking, QR token system and digital billing for a multi-specialty hospital handling 400+ daily patients.",
    stack: ["ASP.NET Core 8", "React.js", "SQL Server", "Twilio SMS"],
    result: "OPD wait time cut from 2.5 hours to 40 minutes",
    resultColor: "#059669",
  },
  {
    icon: "🍽️", bg: "#F0FDF4", badge: "Enterprise", badgeColor: "#166534", badgeBg: "#DCFCE7",
    title: "Restaurant Chain POS",
    desc: "Multi-branch POS, kitchen display, inventory and loyalty programme for an 8-outlet restaurant chain.",
    stack: ["Go (Golang)", "React.js", "PostgreSQL", "Docker"],
    result: "Kitchen order time reduced 35% · 2,000 loyalty members in month 1",
    resultColor: "#6D28D9",
  },
];

export function FeaturedWork() {
  const { navigate } = useNavigation();

  return (
    <section className="lp-work">
      <div className="lp-sec-inner">
        <div className="lp-sec-head lp-sec-head-row">
          <div>
            <div className="lp-sec-eyebrow">Our Work</div>
            <h2 className="lp-sec-title" style={{ marginBottom:0 }}>Real projects.<br/>Measurable results.</h2>
          </div>
          <button className="lp-view-all" onClick={() => navigate("page-portfolio")}>
            View All Projects <ArrowRight size={16}/>
          </button>
        </div>

        <div className="lp-work-grid">
          {PROJECTS.map(p => (
            <div key={p.title} className="lp-proj-card" onClick={() => navigate("page-portfolio")} role="button" tabIndex={0} onKeyDown={e => e.key==="Enter" && navigate("page-portfolio")}>
              <div className="lp-proj-thumb" style={{ background: p.bg }}>
                <span className="lp-proj-icon">{p.icon}</span>
                <ExternalLink size={16} className="lp-proj-ext"/>
              </div>
              <div className="lp-proj-body">
                <span className="lp-proj-badge" style={{ color: p.badgeColor, background: p.badgeBg }}>{p.badge}</span>
                <h3 className="lp-proj-title">{p.title}</h3>
                <p className="lp-proj-desc">{p.desc}</p>
                <div className="lp-proj-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
                <div className="lp-proj-result" style={{ color: p.resultColor }}>↑ {p.result}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
