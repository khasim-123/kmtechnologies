import { ArrowUpRight, Brain, Calculator } from "lucide-react";
import { useNavigation } from "../../context/Navigation";

const TOOLS = [
  { icon: <Calculator size={18}/>, tone: "blue", title: "App Cost Estimator", meta: "Businesses · 2 min", page: "page-estimator" as const },
  { icon: <Brain size={18}/>, tone: "violet", title: "Career Skill Assessment", meta: "Students · 2 min", page: "page-skill-test" as const },
];

/** Slim lead-capture band for visitors who aren't ready to talk yet. */
export function ToolsSection() {
  const { navigate } = useNavigation();
  return (
    <div className="xtoolsband" data-reveal="up">
      <p className="xtoolsband-lead"><b>Not ready to talk yet?</b> Try a free tool — no signup needed.</p>
      <div className="xtoolsband-list">
        {TOOLS.map(t => (
          <button key={t.title} className={`xtoolchip xtone-${t.tone}`} data-spot onClick={() => navigate(t.page)}>
            <span className="xtoolchip-ico">{t.icon}</span>
            <span className="xtoolchip-text"><b>{t.title}</b><small>{t.meta}</small></span>
            <ArrowUpRight size={16} className="xtoolchip-arrow"/>
          </button>
        ))}
      </div>
    </div>
  );
}
