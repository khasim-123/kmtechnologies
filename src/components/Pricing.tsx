import { scrollToSection } from "../utils";

export function Pricing() {
  const cards = [
    { icon: "🌐", name: "Business Website",  quote: "Custom quote", feat: ["5–10 page responsive website", "Mobile friendly design", "Contact form integration", "WhatsApp button", "1 month free support"],                                                                featured: false },
    { icon: "⚡", name: "Web Application",   quote: "Custom quote", feat: ["Full stack development", "User authentication & roles", "Admin dashboard", "Azure cloud deployment", "API integration", "3 months free support"],                                              featured: true  },
    { icon: "📱", name: "Mobile Application",quote: "Custom quote", feat: ["Android + iOS (React Native)", "Backend API included", "Push notifications", "App store submission", "3 months free support"],                                                                   featured: false },
  ];
  return (
    <section id="pricing">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">Transparent Pricing</div>
          <h2 className="sec-title">Simple, honest pricing</h2>
          <p className="sec-sub">No hidden fees. No surprises. Get a custom quote after a free consultation call.</p>
        </div>
        <div className="pricing-grid">
          {cards.map(c => (
            <div key={c.name} className={`price-card fade-in${c.featured ? " featured" : ""}`}>
              <div className="pc-icon" aria-hidden="true">{c.icon}</div>
              <div className="pc-name">{c.name}</div>
              <div className="pc-price">{c.quote}</div>
              <ul className="pc-features">{c.feat.map(f => <li key={f}>{f}</li>)}</ul>
              <a href="#contact" className={`pc-btn ${c.featured ? "pc-btn-primary" : "pc-btn-outline"}`} onClick={e => { e.preventDefault(); scrollToSection("#contact"); }}>Get Quote</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
