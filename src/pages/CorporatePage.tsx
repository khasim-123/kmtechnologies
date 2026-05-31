import { ModuleLayout, type FeatureGroup } from "../components/ModuleLayout";

const GROUPS: FeatureGroup[] = [
  {
    icon: "🤝", title: "Client Onboarding & Portal", color: "#1A3C6E",
    features: ["Client registration & verification","Dedicated client portal login","Project brief & requirement upload","NDA & contract management","Milestone approval workflow","Progress reports with visuals","Invoice tracking & payment history","Client satisfaction surveys"],
  },
  {
    icon: "📋", title: "Project Management", color: "#F97316",
    features: ["Project creation with scope definition","Requirement gathering templates","Project roadmap & timeline builder","Milestone & deliverable tracking","Risk register","Document version control","Change request management","Project health dashboard"],
  },
  {
    icon: "⚡", title: "Agile & Sprint Management", color: "#8B5CF6",
    features: ["Scrum sprint planning board","Kanban board with drag-and-drop","Story point estimation","Daily standup tracker","Velocity charts","Backlog grooming","Bug & issue tracker","Release management & tagging"],
  },
  {
    icon: "👥", title: "Team & Resource Management", color: "#0EA5E9",
    features: ["Team assignment per project","Developer & tester allocation","Resource utilisation reports","Skill-based team matching","Capacity planning","Leave & availability tracking","Performance metrics per developer","Knowledge base per project"],
  },
  {
    icon: "🛒", title: "Service Marketplace", color: "#22C55E",
    features: ["Post project requirements","Request competitive quotations","Compare service provider profiles","Bid acceptance & negotiation","Milestone-based payments","Portfolio showcase per provider","Client ratings & reviews","Re-hire & favourite providers"],
  },
  {
    icon: "💳", title: "Finance & Invoicing", color: "#EF4444",
    features: ["Auto-generated project invoices","Milestone-linked billing","GST-compliant invoice format","Razorpay / Stripe / UPI payment","Payment reminder automation","Revenue dashboard","Client ledger statements","Export to accounting software"],
  },
];

export function CorporatePage() {
  return (
    <ModuleLayout
      badge="Corporate & Client Projects"
      title="Full Project Lifecycle Management for Businesses & Startups"
      subtitle="From initial brief to final delivery — manage client projects, teams, sprints and invoices in one place. Built for agencies, freelancers and enterprise delivery teams."
      heroGradient="linear-gradient(135deg,#B45309 0%,#F97316 50%,#FBBF24 100%)"
      stats={[
        { num: "3+",   label: "Enterprise projects delivered" },
        { num: "6",    label: "Management modules" },
        { num: "NDA",  label: "On every project" },
        { num: "3mo",  label: "Free post-delivery support" },
      ]}
      groups={GROUPS}
      ctaText="Start your project with us"
    />
  );
}
