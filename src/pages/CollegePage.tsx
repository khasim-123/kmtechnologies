import { ModuleLayout, type FeatureGroup } from "../components/ModuleLayout";

const GROUPS: FeatureGroup[] = [
  {
    icon: "🏫", title: "College Setup & Onboarding", color: "#1A3C6E",
    features: ["College registration & verification","College profile & branding","Department creation & management","Branch / division management","Academic year configuration","Semester & batch setup","Admin account provisioning","Multi-campus support"],
  },
  {
    icon: "👥", title: "People Management", color: "#0EA5E9",
    features: ["Student database (bulk import/export)","Faculty database","Staff profiles","Role-based access per person","Academic record storage","Biometric / ID card integration","Parent contact management","Alumni tracking"],
  },
  {
    icon: "📊", title: "Multi-Role Dashboards", color: "#8B5CF6",
    features: ["Principal dashboard — overview & reports","HOD dashboard — department view","Placement officer dashboard","Training coordinator dashboard","Faculty dashboard — class & attendance","Student self-service dashboard","Parent login & progress view","Guest / recruiter access"],
  },
  {
    icon: "🎓", title: "Workshop Management", color: "#F97316",
    features: ["Workshop scheduling & calendar","Online/offline registration","QR code attendance tracking","Resource & material sharing","Workshop recordings library","Post-workshop certificate generation","Feedback & rating collection","Detailed workshop analytics reports"],
  },
  {
    icon: "📚", title: "Training Programs", color: "#22C55E",
    features: ["CRT (Campus Recruitment Training)","Technical domain training","Aptitude & reasoning training","Soft skills & communication","Group discussion sessions","Mock interview rounds","Coding challenge platform","Industry expert guest sessions"],
  },
  {
    icon: "🎯", title: "Placement Readiness", color: "#EF4444",
    features: ["Individual readiness score tracking","Company-specific preparation modules","Mock drive simulation","Resume screening & feedback","Placement eligibility filter","Drive calendar & notifications","Offer letter tracking","Alumni placement database"],
  },
];

export function CollegePage() {
  return (
    <ModuleLayout
      badge="College Management"
      title="Complete College & University Management Platform"
      subtitle="End-to-end digital infrastructure for engineering colleges — from student onboarding to placement. One platform for all your academic and training needs."
      heroGradient="linear-gradient(135deg,#1A3C6E 0%,#0a2347 60%,#0f2a52 100%)"
      stats={[
        { num: "500+", label: "Students per college" },
        { num: "25+",  label: "Management features" },
        { num: "8",    label: "Dashboard roles" },
        { num: "100%", label: "Digital process" },
      ]}
      groups={GROUPS}
      ctaText="Ready to digitise your college?"
    />
  );
}
