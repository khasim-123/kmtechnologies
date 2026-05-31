import { useState, useMemo } from "react";

const FAQS: [string, string][] = [
  ["How long does it take to build a web application?",     "A simple business website takes 5–7 days. A web application with backend and database typically takes 3–6 weeks depending on complexity. We give you a clear timeline estimate before starting."],
  ["Do you provide support after the project is delivered?","Yes — all projects include free post-delivery support. Business websites get 1 month, web applications and mobile apps get 3 months of free support and bug fixes."],
  ["What is included in the training certificate?",         "The KM Technologies training certificate includes your name, the technology you trained in, duration, and is issued on official letterhead. Valued by IT companies for its practical project-based experience."],
  ["Can you build both the web app and mobile app?",        "Absolutely. We build complete solutions — web application, mobile app (Android + iOS) and the backend API — all in one project. This is our most common engagement for businesses."],
  ["How do we start?",                                      "We begin with a short briefing, then share a clear project plan, timeline and custom quote. No sticker shock, just a practical path to launch."],
  ["Do you work with clients outside Hyderabad?",           "Yes — we work with clients across India and internationally. All communication and delivery happens online via WhatsApp, Google Meet and email. Location is never a barrier."],
  ["Is the demo class really free?",                        "100% free — no payment, no conditions, no pressure. You attend the demo, experience our teaching style, ask questions, and then decide if you want to enrol. No obligation whatsoever."],
  ["Are there EMI options for training courses?",           "Yes. We offer flexible payment plans starting from ₹2,500/month with 0% interest. You can discuss your preferred payment structure after attending the free demo class."],
  ["What technologies do you specialise in?",               "We specialise in .NET Core, React, Python, Java, Go, React Native for mobile, SQL Server, PostgreSQL and Azure cloud. We cover the full stack from frontend to DevOps."],
  ["Do you sign NDAs for client projects?",                 "Yes. Every client engagement includes a Non-Disclosure Agreement. Your idea, code and business logic are fully protected. We take confidentiality seriously."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => FAQS.map((faq, i) => ({ faq, i })).filter(({ faq: [q] }) => q.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <section id="faq">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">FAQ</div>
          <h2 className="sec-title">Frequently asked questions</h2>
        </div>
        <div className="faq-search fade-in">
          <input
            type="search"
            className="faq-search-input"
            placeholder="Search questions…"
            value={query}
            onChange={e => { setQuery(e.target.value); setOpen(null); }}
            aria-label="Search frequently asked questions"
          />
          {query && <div className="faq-search-count">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</div>}
        </div>
        <div className="faq-list fade-in">
          {filtered.length === 0 && (
            <div style={{ padding: "24px 22px", color: "var(--muted)", fontSize: 14 }}>No questions match "{query}"</div>
          )}
          {filtered.map(({ faq: [q, a], i }) => (
            <div key={i} className="faq-item">
              <button className="faq-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                {q}<span className={`faq-icon${open === i ? " open" : ""}`} aria-hidden="true">+</span>
              </button>
              {open === i && <div className="faq-a">{a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
