import { useNavigation, type Page } from "../context/Navigation";
import type { MouseEvent } from "react";

const MODULES: {
  page: Page;
  icon: string;
  title: string;
  tagline: string;
  color: string;
  gradient: string;
  features: string[];
  featureCount: number;
}[] = [
  {
    page: "college",
    icon: "🏫",
    title: "College Management",
    tagline: "For Colleges & Universities",
    color: "#1A3C6E",
    gradient: "linear-gradient(135deg,#EFF6FF,#DBEAFE)",
    features: ["College onboarding & department mgmt","Principal, HOD & Placement dashboards","Workshop scheduling & QR attendance","CRT, Aptitude & Technical training","Placement readiness tracking"],
    featureCount: 48,
  },
  {
    page: "student",
    icon: "🎓",
    title: "Student Portal",
    tagline: "For Students & Job Seekers",
    color: "#7C3AED",
    gradient: "linear-gradient(135deg,#F5F3FF,#EDE9FE)",
    features: ["AI resume builder & portfolio","Video courses, live & recorded classes","Coding practice with in-browser IDE","Mock aptitude, reasoning & technical tests","AI career guidance & job matching"],
    featureCount: 52,
  },
  {
    page: "training",
    icon: "📚",
    title: "Learning Management System",
    tagline: "For Trainers & Educators",
    color: "#059669",
    gradient: "linear-gradient(135deg,#F0FDF4,#DCFCE7)",
    features: ["Course builder with video & PDFs","MCQ, coding & descriptive exams","CSE, ECE, EEE, Mech & Civil subjects","AI/ML, DevOps, Blockchain, IoT courses","Auto grading & learning analytics"],
    featureCount: 60,
  },
  {
    page: "corporate",
    icon: "💼",
    title: "Corporate Projects",
    tagline: "For Businesses & Startups",
    color: "#B45309",
    gradient: "linear-gradient(135deg,#FFFBEB,#FEF3C7)",
    features: ["Client portal with NDA & contracts","Agile board — Scrum & Kanban","Sprint, milestone & bug tracking","Freelance project marketplace","GST invoicing & Razorpay payments"],
    featureCount: 44,
  },
  {
    page: "placement",
    icon: "🏆",
    title: "Placement Portal",
    tagline: "For Placement Cells & Recruiters",
    color: "#166534",
    gradient: "linear-gradient(135deg,#F0FDF4,#DCFCE7)",
    features: ["Company registration & job posting","Campus drive scheduling & coordination","Student application & status tracking","AI placement likelihood predictor","Branch-wise placement analytics"],
    featureCount: 36,
  },
  {
    page: "admin",
    icon: "⚙️",
    title: "Admin Dashboard",
    tagline: "For Platform Administrators",
    color: "#6D28D9",
    gradient: "linear-gradient(135deg,#F5F3FF,#EDE9FE)",
    features: ["Role & permission management","Revenue, student & placement analytics","AI mentor, interviewer & resume tools","Razorpay, Stripe & UPI payments","Audit logs & system monitoring"],
    featureCount: 62,
  },
];

export function PlatformModules() {
  const { navigate } = useNavigation();

  return (
    <section id="platform" style={{ background:"var(--bg)" }}>
      <div className="sec-inner">
        <div className="sec-head fade-in" style={{ textAlign:"center" }}>
          <div className="sec-label" style={{ textAlign:"center" }}>Complete Platform</div>
          <h2 className="sec-title" style={{ maxWidth:660, margin:"0 auto 14px" }}>
            One ecosystem. Colleges · Students · Corporate · Placement.
          </h2>
          <p className="sec-sub" style={{ margin:"0 auto", textAlign:"center", maxWidth:580 }}>
            KM Technologies is building a complete digital platform. Click any module below to explore every feature it includes.
          </p>
        </div>

        <div className="platform-modules-grid">
          {MODULES.map(m => (
            <div
              key={m.page}
              className="platform-module-card fade-in"
              style={{ background: m.gradient, borderTopColor: m.color }}
              onClick={() => navigate(m.page)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === "Enter" && navigate(m.page)}
              aria-label={`Explore ${m.title} features`}
            >
              <div className="pmc-header">
                <div className="pmc-icon" style={{ background: `${m.color}18` }}>{m.icon}</div>
                <div className="pmc-badge" style={{ background: m.color }}>{m.featureCount}+ features</div>
              </div>
              <div className="pmc-title" style={{ color: m.color }}>{m.title}</div>
              <div className="pmc-tagline">{m.tagline}</div>
              <ul className="pmc-features">
                {m.features.map(f => (
                  <li key={f}>
                    <span aria-hidden="true">✓</span> {f}
                  </li>
                ))}
              </ul>
              <div className="pmc-footer">
                <span className="pmc-cta" style={{ color: m.color }}>Explore all features →</span>
                {m.page === "student" && (
                  <button className="pmc-launch-btn" style={{ background: m.color }}
                    onClick={(e: MouseEvent) => { e.stopPropagation(); navigate("student-portal"); }}>
                    Student Portal ↗
                  </button>
                )}
                {m.page === "training" && (
                  <button className="pmc-launch-btn" style={{ background: m.color }}
                    onClick={(e: MouseEvent) => { e.stopPropagation(); navigate("trainer-portal"); }}>
                    Trainer Portal ↗
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="platform-total-strip fade-in">
          <div className="pts-item"><span className="pts-num">6</span><span className="pts-label">Modules</span></div>
          <div className="pts-div" />
          <div className="pts-item"><span className="pts-num">300+</span><span className="pts-label">Features</span></div>
          <div className="pts-div" />
          <div className="pts-item"><span className="pts-num">3</span><span className="pts-label">User types</span></div>
          <div className="pts-div" />
          <div className="pts-item"><span className="pts-num">AI</span><span className="pts-label">Powered</span></div>
        </div>
      </div>
    </section>
  );
}
