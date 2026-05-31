import { ModuleLayout, type FeatureGroup } from "../components/ModuleLayout";

const GROUPS: FeatureGroup[] = [
  {
    icon: "👤", title: "Profile & Portfolio", color: "#1A3C6E",
    features: ["Student profile with photo & bio","AI-powered resume builder","Portfolio website builder","Skills tracker with proficiency levels","Academic records & grades","Certifications display","Project showcase","LinkedIn-style public profile"],
  },
  {
    icon: "📺", title: "Learning Portal", color: "#0EA5E9",
    features: ["Video course library","Live class sessions (Zoom integrated)","Recorded session replay","Chapter-wise notes & PDFs","Assignment submission","Doubt forum & Q&A","Notes sharing between students","Progress percentage per course"],
  },
  {
    icon: "💻", title: "Coding & Practice", color: "#8B5CF6",
    features: ["In-browser code editor (multi-language)","Daily coding challenges","Topic-wise coding practice","Data structures problems","Algorithm visualizer","Solution discussion","Leaderboard & badges","Company-specific problem sets"],
  },
  {
    icon: "📝", title: "Assessments & Tests", color: "#F97316",
    features: ["Mock aptitude tests","Reasoning practice sets","Verbal ability tests","Technical MCQ exams","Full-length mock placement tests","Timed quiz engine","Instant auto-scoring","Detailed performance report"],
  },
  {
    icon: "🚀", title: "Career Development", color: "#22C55E",
    features: ["AI career path guidance","Resume review by experts","HR question practice bank","Technical interview prep","Company-specific guidance","Internship recommendations","Job match score","Salary benchmarking"],
  },
  {
    icon: "💼", title: "Placement Preparation", color: "#EF4444",
    features: ["Group discussion practice","Personal interview simulation","Body language tips","Dress code & etiquette guide","Company research templates","Application tracker","Interview scheduling","Offer comparison tool"],
  },
];

export function StudentPage() {
  return (
    <ModuleLayout
      badge="Student Portal"
      title="Everything a Student Needs — from Learning to Landing a Job"
      subtitle="A personalised learning, practice and placement platform built for engineering students. Learn, practise, build and get hired — all from one dashboard."
      heroGradient="linear-gradient(135deg,#7C3AED 0%,#4F46E5 50%,#1A3C6E 100%)"
      stats={[
        { num: "500+", label: "Students placed" },
        { num: "30+",  label: "Student features" },
        { num: "4",    label: "Tech stacks" },
        { num: "100%", label: "Project-based" },
      ]}
      groups={GROUPS}
      ctaText="Help your students get job-ready"
    />
  );
}
