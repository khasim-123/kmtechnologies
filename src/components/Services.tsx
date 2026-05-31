export function Services() {
  const cards = [
    { cls: "sc-web",   bg: "#EFF6FF", icon: "🌐", title: "Web Application Development",    desc: "Powerful, scalable web applications for any business — from simple websites to complex enterprise platforms with full backend and cloud integration.", tags: ["Business Websites", "Web Apps", "E-commerce", "Portals", "REST APIs", "Azure Cloud"] },
    { cls: "sc-mob",   bg: "#FFF7ED", icon: "📱", title: "Mobile Application Development", desc: "End-to-end mobile apps for Android and iOS — from customer-facing apps to internal business tools. We handle design, development and app store submission.", tags: ["Android", "iOS", "React Native", "Cross Platform", "App Store"] },
    { cls: "sc-train", bg: "#F5F3FF", icon: "🎓", title: "Developer Training & Certificates", desc: "Hands-on, project-based full stack training in .NET, Python, Java and Go. Learn by building real applications and receive a professional certificate.", tags: [".NET Full Stack", "Python", "Java", "Go", "Certificate"] },
  ];
  return (
    <section id="services">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">What we do</div>
          <h2 className="sec-title">Everything your business needs — built end to end</h2>
          <p className="sec-sub">From a simple business website to a complex enterprise application — we handle it completely.</p>
        </div>
        <div className="services-grid">
          {cards.map(c => (
            <div key={c.title} className={`service-card ${c.cls} fade-in`}>
              <div className="svc-icon" style={{ background: c.bg }}>{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <div className="stags">{c.tags.map(t => <span key={t} className="stag">{t}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
