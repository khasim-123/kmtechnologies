import { Star, Quote } from "lucide-react";

const STATS = [
  { num:"500+", label:"Students Placed", sub:"Across top IT companies" },
  { num:"₹3–8 LPA", label:"Avg. Starting Package", sub:"After completing training" },
  { num:"20+", label:"College Partners", sub:"Engineering colleges served" },
  { num:"7", label:"Live Enterprise Projects", sub:"Legal, HR, Agri, Retail & more" },
  { num:"10+", label:"Years Experience", sub:"Combined developer expertise" },
  { num:"4.9★", label:"Student Rating", sub:"From 200+ verified reviews" },
];

const TESTIMONIALS = [
  {
    quote:"KM Technologies' .NET training was the turning point in my career. I went from a non-IT background to a software developer at TCS in 4 months. The trainer explained complex concepts with real enterprise examples.",
    name:"Sai Priya Reddy", role:"Software Developer · TCS", course:".NET Full Stack", rating:5,
  },
  {
    quote:"We partnered with KM Technologies for our campus placement training. The results were outstanding — our placement rate jumped from 45% to 71% in one academic year. Highly professional team.",
    name:"Dr. K. Suresh", role:"Placement Officer · JNTU Hyderabad", course:"College Partnership", rating:5,
  },
  {
    quote:"We needed a complete legal document management system. KM Technologies delivered it on time, with excellent code quality and on-time Azure deployment. The post-delivery support was exceptional.",
    name:"Ramesh Advocate", role:"Senior Partner · AdvocateFirm LLP", course:"COMS Legal System", rating:5,
  },
  {
    quote:"I took the Java Full Stack course after working for 2 years in a non-tech role. Within 3 months of completing, I got placed at Wipro with a 40% salary hike. The project we built in class was exactly like real enterprise work.",
    name:"Kiran Bhaskar", role:"Java Developer · Wipro", course:"Java Full Stack", rating:5,
  },
];

export function TrustSection() {
  return (
    <section className="trust2-section">
      {/* Stats grid */}
      <div className="trust2-inner">
        <div className="trust2-head">
          <div className="trust2-eyebrow">Results That Speak</div>
          <h2 className="trust2-title">Numbers that matter to our students, colleges, and clients.</h2>
        </div>
        <div className="trust2-stats">
          {STATS.map(s => (
            <div key={s.label} className="trust2-stat-card">
              <div className="trust2-stat-num">{s.num}</div>
              <div className="trust2-stat-label">{s.label}</div>
              <div className="trust2-stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="trust2-testimonials">
        <div className="trust2-inner">
          <div className="trust2-head" style={{ textAlign:"center" }}>
            <div className="trust2-eyebrow" style={{ textAlign:"center" }}>What People Say</div>
            <h2 className="trust2-title" style={{ maxWidth:560, margin:"0 auto 12px" }}>Trusted by students, colleges & businesses.</h2>
          </div>
          <div className="trust2-t-grid">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="trust2-t-card">
                <Quote size={20} className="trust2-quote-icon"/>
                <div className="trust2-t-stars">
                  {[...Array(t.rating)].map((_,i) => <Star key={i} size={12} fill="#F97316" color="#F97316"/>)}
                </div>
                <p className="trust2-t-text">"{t.quote}"</p>
                <div className="trust2-t-author">
                  <div className="trust2-t-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <div className="trust2-t-name">{t.name}</div>
                    <div className="trust2-t-role">{t.role}</div>
                    <div className="trust2-t-course">{t.course}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
