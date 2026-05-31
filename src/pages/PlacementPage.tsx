import { ModuleLayout, type FeatureGroup } from "../components/ModuleLayout";

const GROUPS: FeatureGroup[] = [
  {
    icon: "🏢", title: "Company Portal", color: "#1A3C6E",
    features: ["Company registration & profile","Verified recruiter accounts","Job posting with JD templates","Internship posting & management","Eligibility criteria builder","Package & CTC configuration","Application review dashboard","Shortlist & reject pipeline"],
  },
  {
    icon: "🎓", title: "Campus Drive Management", color: "#0EA5E9",
    features: ["Campus drive scheduling & calendar","Multi-college coordination","Pre-placement talk management","Aptitude test round integration","Technical interview scheduling","HR interview scheduling","Offer letter upload & tracking","Post-drive analytics report"],
  },
  {
    icon: "👨‍🎓", title: "Student Application Features", color: "#8B5CF6",
    features: ["Browse & filter job listings","One-click apply with profile","Application status tracking","Interview slot booking","Round-wise result notifications","Offer acceptance / rejection","Document submission portal","Placed status update"],
  },
  {
    icon: "📊", title: "Placement Analytics", color: "#22C55E",
    features: ["Overall placement percentage","Branch-wise placement report","Package-wise distribution chart","Company-wise hiring data","Semester-wise trend analysis","Year-over-year comparison","Top recruiters ranking","Student readiness heatmap"],
  },
  {
    icon: "🤝", title: "Placement Cell Operations", color: "#F97316",
    features: ["Placement officer admin panel","Coordinator communication tools","Bulk student shortlisting","Resume bank for companies","Training-to-placement mapping","Industry partnership tracking","Alumni engagement module","Placement policy enforcement"],
  },
  {
    icon: "🤖", title: "AI Placement Features", color: "#EF4444",
    features: ["AI placement likelihood predictor","Resume-JD match score","Skill gap analysis","Company recommendation engine","Mock interview AI feedback","Personalised preparation plan","Soft skill assessment AI","Readiness score dashboard"],
  },
];

export function PlacementPage() {
  return (
    <ModuleLayout
      badge="Placement Portal"
      title="End-to-End Campus Placement Management — Students to Offers"
      subtitle="A dedicated placement ecosystem connecting colleges, students and recruiters. Manage drives, track applications and measure outcomes with rich analytics."
      heroGradient="linear-gradient(135deg,#166534 0%,#22C55E 50%,#0EA5E9 100%)"
      stats={[
        { num: "500+", label: "Students placed" },
        { num: "₹3–8 LPA", label: "Avg. starting package" },
        { num: "2–3mo", label: "Avg. time to offer" },
        { num: "4.9⭐", label: "Student rating" },
      ]}
      groups={GROUPS}
      ctaText="Maximise your campus placement rate"
    />
  );
}
