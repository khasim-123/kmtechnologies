import { useState } from "react";
import { CheckCircle2, ArrowRight, Zap, Shield, Clock, Users } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { HERO_MEDIA } from "../heroMedia";
import { scrollToSection } from "../../utils";
import { useNavigation } from "../../context/Navigation";
import { useBooking } from "../../components/BookingModal";

type Mode = "services" | "training";

const DEV_PLANS = [
  {
    icon:"🌐", name:"Business Website", sub:"Perfect for small businesses",
    price:"Starting from ₹15,000",
    features:["5–10 page responsive design","Mobile-friendly layout","Contact form & WhatsApp button","Basic SEO setup","1 month free support"],
    highlight: false,
  },
  {
    icon:"⚡", name:"Web Application", sub:"For businesses that need real software",
    price:"Custom Quote",
    features:["Full stack .NET Core + React","User authentication & roles","Admin dashboard & reporting","Azure cloud deployment","REST API development","3 months free support","Dedicated QA tester"],
    highlight: true,
  },
  {
    icon:"📱", name:"Mobile Application", sub:"Android + iOS from one codebase",
    price:"Custom Quote",
    features:["React Native cross-platform","Backend API included","Push notifications","App store submission handled","3 months free support","Dedicated QA tester"],
    highlight: false,
  },
];

const TRAINING_PLANS = [
  {
    icon:"💻", name:".NET Full Stack",  duration:"3 Months", color:"#1A3C6E", bg:"#EFF6FF",
    features:["C#, ASP.NET Core 8, EF Core","React.js frontend","SQL Server & Azure","Certificate on completion","Placement mentorship"],
  },
  {
    icon:"🐍", name:"Python Full Stack", duration:"3 Months", color:"#B45309", bg:"#FFF7ED",
    features:["Python, Django/Flask","REST API development","PostgreSQL & React","Certificate on completion","Placement mentorship"],
  },
  {
    icon:"☕", name:"Java Full Stack",   duration:"3 Months", color:"#166534", bg:"#F0FDF4",
    features:["Core Java, Spring Boot","Hibernate, MySQL","Angular frontend","Certificate on completion","Placement mentorship"],
  },
  {
    icon:"🔵", name:"Go Programming",   duration:"2 Months", color:"#6D28D9", bg:"#F5F3FF",
    features:["Go fundamentals to APIs","Goroutines & concurrency","Docker & deployment","Certificate on completion","Intermediate level"],
  },
];

const FAQS = [
  ["How do you determine the project price?", "Every project is different in scope and complexity. After a free 30-minute consultation, we send a detailed written estimate with timeline and cost breakdown. No hidden charges."],
  ["How is final year project support priced?", "It depends on the project domain and how much guidance you need. Share your branch, idea and deadline on WhatsApp and we will send a clear quote — no hidden charges."],
  ["Is 1:1 mentorship priced differently from group classes?", "Yes. 1:1 mentorship is planned around your goals and schedule, so it is quoted per plan. Group classes have fixed per-course fees with EMI available."],
  ["Can I pay in instalments?", "Yes — for training courses we offer EMI from ₹2,500/month at 0% interest. For development projects, we work on milestone-based payment structures."],
  ["What if I'm not happy with the project?", "We do weekly demos so you see progress at every step. If something doesn't meet the agreed spec, we fix it free of charge within the support period."],
  ["Do you offer a free demo session?", "Yes — 100% free, no conditions. Attend, ask questions, decide if it's right for you. No payment until you enrol."],
];

export function PricingPage() {
  const [mode, setMode] = useState<Mode>("services");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { navigate } = useNavigation();
  const { open } = useBooking();

  return (
    <PageLayout {...HERO_MEDIA.pricing}
      badge="Pricing"
      title="Simple, honest pricing."
      subtitle="No hidden fees. No retainer traps. Development projects get a custom quote after a free consultation. Courses and group classes have clear fees with EMI available."
      gradient="linear-gradient(135deg,#1A3C6E 0%,#0a2347 55%,#0f2a52 100%)"
      eyebrow="Pricing"
    >
      {/* Toggle */}
      <div className="pg-pricing-toggle">
        <button className={`pg-toggle-btn${mode==="services"?" active":""}`} onClick={() => setMode("services")}>App Development</button>
        <button className={`pg-toggle-btn${mode==="training"?" active":""}`} onClick={() => setMode("training")}>Courses & Mentoring</button>
      </div>

      {mode === "services" && (
        <>
          <div className="pg-pricing-grid">
            {DEV_PLANS.map(plan => (
              <div key={plan.name} className={`pg-price-card${plan.highlight?" featured":""}`}>
                {plan.highlight && <div className="pg-price-popular">Most Requested</div>}
                <div className="pg-price-icon">{plan.icon}</div>
                <div className="pg-price-name">{plan.name}</div>
                <div className="pg-price-sub">{plan.sub}</div>
                <div className="pg-price-amount">{plan.price}</div>
                <ul className="pg-price-features">
                  {plan.features.map(f => (
                    <li key={f}><CheckCircle2 size={14} strokeWidth={2.5} style={{ color:"var(--success)", flexShrink:0 }}/>{f}</li>
                  ))}
                </ul>
                <button className={`pg-price-btn${plan.highlight?" primary":" outline"}`} onClick={() => scrollToSection("#contact")}>
                  Get a Free Quote <ArrowRight size={14}/>
                </button>
              </div>
            ))}
          </div>
          <div className="pg-included-strip">
            {[
              [<Shield size={16}/>, "NDA on every project"],
              [<Users size={16}/>, "Dedicated QA tester"],
              [<Clock size={16}/>, "Weekly progress demos"],
              [<Zap size={16}/>,   "Store publishing & hosting"],
            ].map(([icon, text]) => (
              <div key={String(text)} className="pg-included-item">{icon}<span>{text}</span></div>
            ))}
          </div>
        </>
      )}

      {mode === "training" && (
        <>
          <div className="pg-training-pricing-grid">
            {TRAINING_PLANS.map(p => (
              <div key={p.name} className="pg-tp-card" style={{ borderTopColor: p.color }}>
                <div className="pg-tp-top" style={{ background: p.bg }}>
                  <span style={{ fontSize:28 }}>{p.icon}</span>
                  <div>
                    <div style={{ fontSize:14, fontWeight:800, color:p.color }}>{p.name}</div>
                    <div style={{ fontSize:11, color:"var(--muted)" }}>⏱ {p.duration}</div>
                  </div>
                </div>
                <ul className="pg-price-features" style={{ padding:"16px 16px 0" }}>
                  {p.features.map(f => (
                    <li key={f}><CheckCircle2 size={13} strokeWidth={2.5} style={{ color:"var(--success)", flexShrink:0 }}/>{f}</li>
                  ))}
                </ul>
                <div style={{ padding:"12px 16px 16px" }}>
                  <div className="pg-emi-note">💳 EMI from ₹2,500/month · 0% interest</div>
                  <button className="lp-btn-primary" style={{ width:"100%", justifyContent:"center", fontSize:13, marginTop:10 }} onClick={() => navigate("student-portal")}>
                    Enrol Free Demo <ArrowRight size={14}/>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:28 }}>
            <div className="pg-demo-strip" style={{ maxWidth:600, margin:"0 auto" }}>
              <div>
                <div className="pg-demo-title">Attend one free demo class first.</div>
                <div className="pg-demo-sub">No payment required. Experience the teaching quality before you commit.</div>
              </div>
              <button className="lp-btn-primary" onClick={() => open("demo")}>
                Book Free Demo <ArrowRight size={14}/>
              </button>
            </div>
          </div>
        </>
      )}

      {/* FAQ */}
      <div className="pg-section">
        <h2 className="pg-section-title">Pricing FAQ</h2>
        <div className="faq-list">
          {FAQS.map(([q, a], i) => (
            <div key={q} className="faq-item">
              <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                {q}<span className={`faq-icon${openFaq===i?" open":""}`}>+</span>
              </button>
              {openFaq === i && <div className="faq-a">{a}</div>}
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
