import { ShieldCheck, Clock, Users, HeartHandshake, Award, TrendingUp, Code2, Cloud } from "lucide-react";
import { SplitWords } from "../../components/fx/SplitWords";

const REASONS = [
  { icon: Award, title: "Enterprise Experience", desc: "We've built real production systems — not side projects. Legal tech, HR platforms, agri-marketplaces and more." },
  { icon: Users, title: "Senior Team Only", desc: "Every project gets a senior developer and a dedicated QA tester. No interns, no outsourcing." },
  { icon: ShieldCheck, title: "NDA & IP Protection", desc: "Non-disclosure agreement on every engagement. Your idea, code and business logic stay yours." },
  { icon: HeartHandshake, title: "We Stay After Go-Live", desc: "Up to 3 months of free post-delivery support included. We don't disappear after we ship." },
  { icon: TrendingUp, title: "Placement-Focused Training", desc: "500+ students placed. Trainers who are active enterprise developers — not retired professors." },
  { icon: Cloud, title: "Azure-Certified Delivery", desc: "Microsoft AZ-900 certified. Cloud deployment, CI/CD pipelines and DevOps best practices built in." },
  { icon: Code2, title: "Full Stack Capability", desc: "Frontend, backend, mobile, database, cloud — all under one roof. No need to hire multiple vendors." },
  { icon: Clock, title: "Clear Timelines", desc: "Honest project estimates upfront. Weekly progress demos. No silent gaps, no deadline surprises." },
];

export function WhyUs() {
  return (
    <section className="xsec" aria-labelledby="why-title">
      <div className="xwrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Why KM Technologies</span>
          <SplitWords id="why-title" className="xtitle" parts={["Eight reasons clients and", { text: "students choose us.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal style={{ "--rd": ".2s" } as React.CSSProperties}>We've been doing this long enough to know what actually matters.</p>
        </header>
        <div className="xwhy-grid" data-stagger>
          {REASONS.map(({ icon: Icon, title, desc }, i) => (
            <article key={title} className="xcard xwhy" data-spot data-reveal="up">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xwhy-top">
                <span className="xwhy-icon"><Icon size={20} strokeWidth={1.9}/></span>
                <span className="xwhy-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
