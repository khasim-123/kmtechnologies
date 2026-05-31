import { ShieldCheck, Clock, Users, HeartHandshake, Award, TrendingUp, Code2, Cloud } from "lucide-react";

const REASONS = [
  {
    icon: <Award size={22} strokeWidth={1.8}/>,
    color: "#1A3C6E", bg: "#EFF6FF",
    title: "Enterprise Experience",
    desc: "We've built real production systems — not side projects. Legal tech, HR platforms, agri-marketplaces and more.",
  },
  {
    icon: <Users size={22} strokeWidth={1.8}/>,
    color: "#6D28D9", bg: "#F5F3FF",
    title: "Senior Team Only",
    desc: "Every project gets a senior developer and a dedicated QA tester. No interns, no outsourcing.",
  },
  {
    icon: <ShieldCheck size={22} strokeWidth={1.8}/>,
    color: "#059669", bg: "#F0FDF4",
    title: "NDA & IP Protection",
    desc: "Non-disclosure agreement on every engagement. Your idea, code and business logic stay yours.",
  },
  {
    icon: <HeartHandshake size={22} strokeWidth={1.8}/>,
    color: "#B45309", bg: "#FFF7ED",
    title: "We Stay After Go-Live",
    desc: "Up to 3 months of free post-delivery support included. We don't disappear after we ship.",
  },
  {
    icon: <TrendingUp size={22} strokeWidth={1.8}/>,
    color: "#0EA5E9", bg: "#F0F9FF",
    title: "Placement-Focused Training",
    desc: "500+ students placed. Trainers who are active enterprise developers — not retired professors.",
  },
  {
    icon: <Cloud size={22} strokeWidth={1.8}/>,
    color: "#EF4444", bg: "#FEF2F2",
    title: "Azure-Certified Delivery",
    desc: "Microsoft AZ-900 certified. Cloud deployment, CI/CD pipelines and DevOps best practices built in.",
  },
  {
    icon: <Code2 size={22} strokeWidth={1.8}/>,
    color: "#166534", bg: "#F0FDF4",
    title: "Full Stack Capability",
    desc: "Frontend, backend, mobile, database, cloud — all under one roof. No need to hire multiple vendors.",
  },
  {
    icon: <Clock size={22} strokeWidth={1.8}/>,
    color: "#7C3AED", bg: "#F5F3FF",
    title: "Clear Timelines",
    desc: "Honest project estimates upfront. Weekly progress demos. No silent gaps, no deadline surprises.",
  },
];

export function WhyUs() {
  return (
    <section className="lp-why">
      <div className="lp-sec-inner">
        <div className="lp-sec-head" style={{ textAlign:"center" }}>
          <div className="lp-sec-eyebrow">Why KM Technologies</div>
          <h2 className="lp-sec-title" style={{ maxWidth:560, margin:"0 auto 12px" }}>Eight reasons clients and students choose us.</h2>
          <p className="lp-sec-sub" style={{ margin:"0 auto" }}>We've been doing this long enough to know what actually matters.</p>
        </div>
        <div className="lp-why-grid">
          {REASONS.map(r => (
            <div key={r.title} className="lp-why-card">
              <div className="lp-why-icon" style={{ background: r.bg, color: r.color }}>{r.icon}</div>
              <h3 className="lp-why-title">{r.title}</h3>
              <p className="lp-why-desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
