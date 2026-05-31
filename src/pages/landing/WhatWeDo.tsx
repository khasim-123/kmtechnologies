import { GraduationCap, Building2, ArrowRight, Code2, Briefcase } from "lucide-react";
import { useNavigation } from "../../context/Navigation";
import type { Page } from "../../context/Navigation";

interface Card {
  icon: React.ReactNode;
  color: string;
  bg: string;
  gradient: string;
  title: string;
  tagline: string;
  points: string[];
  cta: string;
  page: Page;
}

const CARDS: Card[] = [
  {
    icon: <Code2 size={28} strokeWidth={1.8}/>,
    color: "#1A3C6E", bg: "#EFF6FF",
    gradient: "linear-gradient(135deg,#1A3C6E,#0EA5E9)",
    title: "Web & Mobile Development",
    tagline: "Enterprise-grade applications built to scale",
    points: ["Custom web apps on .NET Core + React", "iOS & Android (React Native)", "Azure cloud deployment & CI/CD", "Post-delivery support included"],
    cta: "View Services", page: "page-services",
  },
  {
    icon: <GraduationCap size={28} strokeWidth={1.8}/>,
    color: "#6D28D9", bg: "#F5F3FF",
    gradient: "linear-gradient(135deg,#6D28D9,#8B5CF6)",
    title: "Technical Training",
    tagline: "Get job-ready in 2–3 months",
    points: [".NET · Python · Java · Go full stack", "Project-based learning — build real apps", "Certificate on official letterhead", "Placement mentorship until you're hired"],
    cta: "Explore Courses", page: "page-training",
  },
  {
    icon: <Building2 size={28} strokeWidth={1.8}/>,
    color: "#059669", bg: "#F0FDF4",
    gradient: "linear-gradient(135deg,#059669,#0EA5E9)",
    title: "College Partnerships",
    tagline: "Workshops, drives & internship programs",
    points: ["On-campus workshops & hackathons", "Campus placement drive support", "Internship programmes with certificates", "Industry expert guest lectures"],
    cta: "Learn More", page: "page-college",
  },
  {
    icon: <Briefcase size={28} strokeWidth={1.8}/>,
    color: "#B45309", bg: "#FFF7ED",
    gradient: "linear-gradient(135deg,#B45309,#F97316)",
    title: "Client Projects & Consulting",
    tagline: "Full lifecycle delivery for businesses",
    points: ["Dedicated developer + QA tester", "Agile sprints with weekly demos", "3-month free post-delivery support", "NDA & IP protection on every project"],
    cta: "See Portfolio", page: "page-portfolio",
  },
];

export function WhatWeDo() {
  const { navigate } = useNavigation();

  return (
    <section className="lp-what">
      <div className="lp-sec-inner">
        <div className="lp-sec-head">
          <div className="lp-sec-eyebrow">What We Do</div>
          <h2 className="lp-sec-title">Four ways KM Technologies<br/>adds value to your work.</h2>
          <p className="lp-sec-sub">Click any card to explore the full details — service descriptions, technology stack, process and real examples.</p>
        </div>

        <div className="lp-what-grid">
          {CARDS.map(card => (
            <div key={card.title} className="lp-what-card" onClick={() => navigate(card.page)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && navigate(card.page)} aria-label={`Learn more about ${card.title}`}>
              <div className="lp-wc-icon-wrap" style={{ background: card.bg, color: card.color }}>
                {card.icon}
              </div>
              <h3 className="lp-wc-title">{card.title}</h3>
              <p className="lp-wc-tagline">{card.tagline}</p>
              <ul className="lp-wc-points">
                {card.points.map(p => <li key={p}>{p}</li>)}
              </ul>
              <div className="lp-wc-cta" style={{ color: card.color }}>
                {card.cta} <ArrowRight size={15} strokeWidth={2.5}/>
              </div>
              <div className="lp-wc-gradient-bar" style={{ background: card.gradient }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
