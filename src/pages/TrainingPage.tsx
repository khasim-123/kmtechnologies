import { ModuleLayout, type FeatureGroup } from "../components/ModuleLayout";

const GROUPS: FeatureGroup[] = [
  {
    icon: "📝", title: "Course Creation & Publishing", color: "#1A3C6E",
    features: ["Drag-and-drop course builder","Chapter & lesson structuring","Video upload & streaming","PDF & document attachments","Assignment creation","Auto-publish scheduler","Course preview & approval","Versioning & updates"],
  },
  {
    icon: "📊", title: "Assessment Engine", color: "#F97316",
    features: ["MCQ exam builder","Coding test with auto-judge","Descriptive answer evaluation","Timed & proctored exams","Random question bank selection","Auto grading & scoring","Manual review mode","Marks analysis reports"],
  },
  {
    icon: "📈", title: "Analytics & Tracking", color: "#22C55E",
    features: ["Course completion tracking","Per-lesson watch time","Skill level progression","Weak area identification","Learning path recommendations","Batch-wise performance comparison","Trainer performance reports","Certificate auto-generation"],
  },
  {
    icon: "💻", title: "CSE / IT Subjects", color: "#0EA5E9",
    features: ["C Programming fundamentals","C++ with OOP","Core Java & advanced Java","Python programming","JavaScript & Node.js","Data Structures & Algorithms","DBMS & SQL","Operating Systems","Computer Networks","Web Technologies"],
  },
  {
    icon: "⚡", title: "ECE / EEE / Mechanical / Civil", color: "#8B5CF6",
    features: ["Digital Electronics & Logic Design","Microprocessors & Embedded Systems","VLSI Design","Power Systems Engineering","Electrical Machines","Control Systems","CAD / CAM","Thermodynamics & Fluid Mechanics","Structural Analysis","Surveying & Construction Planning"],
  },
  {
    icon: "🚀", title: "Advanced IT Skills", color: "#EF4444",
    features: ["Frontend Development (React, Angular)","Backend & Full Stack (.NET, Node, Spring)","Mobile App Development (React Native)","Cloud Computing (Azure, AWS, GCP)","AI & Machine Learning","Data Science & Analytics","Generative AI & LLMs","Cyber Security","DevOps & CI/CD","Blockchain & IoT"],
  },
];

export function TrainingPage() {
  return (
    <ModuleLayout
      badge="Learning Management System"
      title="A Complete LMS — From Engineering Basics to Cutting-Edge Tech"
      subtitle="Build and deliver courses for any engineering discipline or IT skill. Full video LMS, assessment engine, coding platform and learning analytics — all in one system."
      heroGradient="linear-gradient(135deg,#059669 0%,#0EA5E9 60%,#1A3C6E 100%)"
      stats={[
        { num: "50+",  label: "Subject areas" },
        { num: "6",    label: "Engineering streams" },
        { num: "10+",  label: "IT specialisations" },
        { num: "100%", label: "Auto-graded" },
      ]}
      groups={GROUPS}
      ctaText="Build your training curriculum today"
    />
  );
}
