import { ArrowRight, Brain, Calculator, TrendingUp } from "lucide-react";
import { useNavigation } from "../../context/Navigation";

const TOOLS = [
  {
    icon: <Brain size={26} strokeWidth={1.6}/>,
    gradient:"linear-gradient(135deg,#4F46E5,#7C3AED)",
    bg:"linear-gradient(135deg,#EEF2FF,#F5F3FF)",
    color:"#4F46E5",
    tag:"For Students",
    title:"AI Career Assessment",
    sub:"6 quick questions → personalised course recommendation + placement readiness score + salary forecast.",
    cta:"Start Free Assessment",
    page:"page-skill-test" as const,
    time:"2 min · Free · No signup",
  },
  {
    icon: <Calculator size={26} strokeWidth={1.6}/>,
    gradient:"linear-gradient(135deg,#F97316,#EF4444)",
    bg:"linear-gradient(135deg,#FFF7ED,#FEF2F2)",
    color:"#F97316",
    tag:"For Businesses",
    title:"Software Cost Estimator",
    sub:"Select your project type and features. Get an instant cost estimate in under 2 minutes — no calls required.",
    cta:"Get Instant Estimate",
    page:"page-estimator" as const,
    time:"2 min · Instant · Free",
  },
  {
    icon: <TrendingUp size={26} strokeWidth={1.6}/>,
    gradient:"linear-gradient(135deg,#059669,#0EA5E9)",
    bg:"linear-gradient(135deg,#ECFDF5,#F0F9FF)",
    color:"#059669",
    tag:"For Colleges",
    title:"Placement ROI Calculator",
    sub:"Enter your current placement stats. See the projected impact of KM Technologies training on your students.",
    cta:"Calculate ROI",
    page:"page-roi" as const,
    time:"1 min · Live results",
  },
];

export function ToolsSection() {
  const { navigate } = useNavigation();

  return (
    <section className="tools-section">
      <div className="tools-inner">
        <div className="tools-head">
          <div className="tools-eyebrow">Interactive Tools</div>
          <h2 className="tools-title">Get answers instantly.<br/>No salesperson, no waiting.</h2>
          <p className="tools-sub">Use our free tools to explore your options, calculate ROI, and get personalised recommendations — in minutes.</p>
        </div>
        <div className="tools-grid">
          {TOOLS.map(t => (
            <div key={t.title} className="tool-card" style={{ "--tc": t.color } as React.CSSProperties}>
              <div className="tool-card-top" style={{ background: t.bg }}>
                <div className="tool-icon" style={{ background: t.gradient, color:"#fff" }}>{t.icon}</div>
                <span className="tool-tag" style={{ color: t.color, background:`${t.color}15` }}>{t.tag}</span>
              </div>
              <div className="tool-body">
                <h3 className="tool-title">{t.title}</h3>
                <p className="tool-sub">{t.sub}</p>
                <div className="tool-time">{t.time}</div>
              </div>
              <button className="tool-cta" style={{ background: t.gradient }} onClick={() => navigate(t.page)}>
                {t.cta} <ArrowRight size={14}/>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
