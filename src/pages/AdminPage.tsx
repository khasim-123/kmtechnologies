import { ModuleLayout, type FeatureGroup } from "../components/ModuleLayout";

const GROUPS: FeatureGroup[] = [
  {
    icon: "🔐", title: "Access Control & Users", color: "#1A3C6E",
    features: ["Role creation & permission matrix","Granular feature-level access","Multi-tenant user management","User invite & onboarding flow","Account suspension & reactivation","Two-factor authentication","Session management","IP whitelist & security policy"],
  },
  {
    icon: "📊", title: "Analytics Dashboards", color: "#0EA5E9",
    features: ["Revenue analytics with charts","Student growth & activity metrics","Workshop attendance analytics","Placement success rate tracking","Client project pipeline view","Course completion rates","Daily / weekly / monthly reports","Custom date range filters"],
  },
  {
    icon: "🔔", title: "Operations & Notifications", color: "#8B5CF6",
    features: ["Email notification templates","WhatsApp message automation","Push notification management","In-app notification centre","Scheduled announcements","Bulk messaging to groups","Notification delivery reports","Opt-in / opt-out management"],
  },
  {
    icon: "💳", title: "Finance & Billing", color: "#F97316",
    features: ["Course fee collection","Workshop registration fees","Subscription plan management","Client project invoicing","Razorpay gateway integration","Stripe payment integration","UPI & net banking support","Automated payment receipts","GST calculation & reports","Refund management"],
  },
  {
    icon: "🤖", title: "AI-Powered Features", color: "#22C55E",
    features: ["AI mentor — subject & career Q&A","AI resume generator & analyser","AI mock interviewer with feedback","Student performance predictor","Placement probability score","Personalised learning paths","Content recommendation engine","Chatbot for student support","AI-generated quiz questions","Weak area detection & alerts"],
  },
  {
    icon: "🗂️", title: "System Administration", color: "#EF4444",
    features: ["Complete audit log trail","Data export (CSV / Excel / PDF)","Automated database backups","Platform health monitoring","API usage & rate limit dashboard","Support ticket management","System configuration panel","Multi-language & region settings","GDPR / data privacy controls","SLA & uptime monitoring"],
  },
];

export function AdminPage() {
  return (
    <ModuleLayout
      badge="Admin Dashboard"
      title="Master Control Centre — Manage the Entire Platform from One Place"
      subtitle="A powerful admin suite giving you full visibility and control over colleges, students, clients, finances, AI features and system health. Built for scale."
      heroGradient="linear-gradient(135deg,#1A3C6E 0%,#7C3AED 50%,#DB2777 100%)"
      stats={[
        { num: "60+",  label: "Admin features" },
        { num: "5",    label: "Analytics dashboards" },
        { num: "AI",   label: "Powered insights" },
        { num: "100%", label: "Audit logged" },
      ]}
      groups={GROUPS}
      ctaText="Get complete platform control"
    />
  );
}
