export function Training() {
  const courses = [
    { bg: "#EFF6FF", icon: "⚡", title: ".NET Full Stack Development",  dur: "2–3 Months", lvl: "Beginner to Job-ready", desc: "Master C#, ASP.NET Core, Entity Framework, SQL Server, React and Azure. Build enterprise-grade web applications from scratch.", tags: [["C# & .NET Core","pill-blue"],["ASP.NET Core API","pill-blue"],["React.js","pill-blue"],["SQL Server","pill-blue"],["Azure","pill-blue"],["Docker","pill-blue"]] as [string, string][] },
    { bg: "#FFF7ED", icon: "🐍", title: "Python Full Stack Development", dur: "2–3 Months", lvl: "Beginner to Job-ready", desc: "Learn Python, Django/Flask, REST APIs, PostgreSQL and React. Build data-driven web applications and automation tools.", tags: [["Python","pill-orange"],["Django/Flask","pill-orange"],["REST APIs","pill-orange"],["PostgreSQL","pill-orange"],["React.js","pill-orange"]] as [string, string][] },
    { bg: "#F0FDF4", icon: "☕", title: "Java Full Stack Development",   dur: "2–3 Months", lvl: "Beginner to Job-ready", desc: "Master Core Java, Spring Boot, Hibernate, MySQL, Angular and microservices architecture. Most in-demand stack in India.", tags: [["Core Java","pill-green"],["Spring Boot","pill-green"],["Hibernate","pill-green"],["MySQL","pill-green"],["Angular","pill-green"]] as [string, string][] },
    { bg: "#F5F3FF", icon: "🔵", title: "Go (Golang) Programming",       dur: "1–2 Months", lvl: "Intermediate level",    desc: "Learn Go from fundamentals to building high-performance REST APIs, microservices and cloud-native applications.", tags: [["Go Fundamentals","pill-purple"],["REST APIs","pill-purple"],["Microservices","pill-purple"],["gRPC","pill-purple"],["Docker","pill-purple"]] as [string, string][] },
  ];
  return (
    <section id="training">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">For Students</div>
          <h2 className="sec-title">Learn any technology. Get certified.</h2>
          <p className="sec-sub">Hands-on, project-based training by industry veterans. By the end you'll have built a real application and a certificate to prove it.</p>
        </div>
        <div className="training-grid">
          {courses.map(c => (
            <div key={c.title} className="tr-card fade-in">
              <div className="tr-icon" style={{ background: c.bg }} aria-hidden="true">{c.icon}</div>
              <div className="tr-body">
                <h3>{c.title}</h3>
                <div className="tr-meta"><span>⏱ {c.dur}</span><span>👨‍💻 {c.lvl}</span></div>
                <p>{c.desc}</p>
                <div className="tr-topics">
                  {c.tags.map(([t, cls]) => <span key={t} className={`pill ${cls}`} style={{ marginRight: 4, marginBottom: 4, display: "inline-block" }}>{t}</span>)}
                </div>
                <div className="cert-badge">✓ Certificate Included</div>
                <div className="pricing-note">Training plans designed for your team. Contact us for a custom proposal.</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
