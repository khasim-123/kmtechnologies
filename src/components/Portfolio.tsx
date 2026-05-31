export function Portfolio() {
  const projects = [
    { bg: "#EFF6FF", icon: "⚖️", badge: "Legal Tech",  badgeBg: "#EFF6FF", badgeColor: "#1D4ED8", title: "COMS Legal Application",    desc: "Comprehensive legal management system automating client intake, document generation, e-signature workflows and Azure cloud storage.", stack: ["ASP.NET Core 8", "React.js", "Azure", "SQL Server", "CI/CD"],     result: "↑ 90% intake automated — 40% faster document generation" },
    { bg: "#F0FDF4", icon: "👥", badge: "HR Tech",     badgeBg: "#F0FDF4", badgeColor: "#166534", title: "Employee Management System", desc: "Enterprise HR platform for employee records, attendance, payroll processing with React dashboards and role-based access.",         stack: ["ASP.NET Core MVC", "React.js", "SQL Server", "Azure"],           result: "↑ 30% API performance improvement through query optimization" },
    { bg: "#FFF7ED", icon: "🌾", badge: "AgriTech",    badgeBg: "#FFF7ED", badgeColor: "#C2410C", title: "AgriFarmer Marketplace",     desc: "B2B agri-commerce platform connecting farmers to buyers, eliminating middlemen with quality verification and audit workflows.",   stack: ["ASP.NET Core API", "Angular", "Docker", "JWT Auth"],              result: "↑ Direct farmer-to-buyer transactions with full audit trail" },
  ];
  return (
    <section id="portfolio">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">Our Work</div>
          <h2 className="sec-title">Real projects. Real results.</h2>
          <p className="sec-sub">Every project solves a real business problem. Here are some of the applications we have delivered.</p>
        </div>
        <div className="portfolio-grid">
          {projects.map(p => (
            <div key={p.title} className="proj-card fade-in">
              <div className="proj-thumb" style={{ background: p.bg }} aria-hidden="true">{p.icon}</div>
              <div className="proj-body">
                <span className="proj-badge" style={{ background: p.badgeBg, color: p.badgeColor }}>{p.badge}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="proj-stack">{p.stack.map(s => <span key={s} className="pstack">{s}</span>)}</div>
                <div className="proj-result">{p.result}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
