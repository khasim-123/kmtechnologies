import { ArrowRight, Smartphone, GraduationCap, Users, Check } from "lucide-react";
import { useNavigation, type Page } from "../../context/Navigation";
import { SplitWords } from "../../components/fx/SplitWords";

type Pillar = {
  tone: string; icon: React.ReactNode; label: string; title: string; text: string; points: string[];
  cta: string; go: Page; anchor?: string;
};

const PILLARS: Pillar[] = [
  { tone: "blue", icon: <Smartphone size={24} strokeWidth={1.8}/>, label: "For businesses & startups", title: "Web & Mobile Apps",
    text: "Websites, web apps and Android & iOS apps — designed, built, launched and supported.",
    points: ["Android & iOS apps (one codebase)", "Web apps, portals & dashboards", "Play Store & App Store publishing"],
    cta: "See app development", go: "home", anchor: "app-development" },
  { tone: "students", icon: <GraduationCap size={24} strokeWidth={1.8}/>, label: "For final year students", title: "Final Year Projects",
    text: "Real, working projects you understand end to end — with guidance until your viva.",
    points: ["Web, mobile, Java, .NET & Python projects", "Source code, report & PPT support", "Code walkthrough & viva preparation"],
    cta: "Get project support", go: "page-projects" },
  { tone: "mentor", icon: <Users size={24} strokeWidth={1.8}/>, label: "For students & professionals", title: "Mentoring & Classes",
    text: "Learn software development from working developers — one-on-one or in small groups.",
    points: ["1:1 mentorship sessions", "Small-batch group classes", "Software coaching & interview prep"],
    cta: "Explore mentoring", go: "page-mentoring" },
];

export function ServicesOverview() {
  const { navigate } = useNavigation();
  const go = (p: Pillar) => p.anchor ? document.getElementById(p.anchor)?.scrollIntoView({ behavior: "smooth" }) : navigate(p.go);

  return (
    <section className="xsec" id="services" aria-labelledby="services-title">
      <div className="xwrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>What we do</span>
          <SplitWords id="services-title" className="xtitle" parts={["Apps, projects and", { text: "mentoring that works.", className: "xgrad-text" }]}/>
        </header>

        <div className="xaud-grid" data-stagger>
          {PILLARS.map((p, i) => (
            <article key={p.title} className={`xcard xaud xpillar xtone-${p.tone}`} data-tilt="6" data-reveal="up">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xaud-top">
                <div className="xtile" aria-hidden="true"><span className="xtile-back"/><span className="xtile-front">{p.icon}</span></div>
                <span className="xaud-num" aria-hidden="true">0{i + 1}</span>
              </div>
              <span className="xaud-label">{p.label}</span>
              <h3 className="xaud-title">{p.title}</h3>
              <p className="xaud-sub">{p.text}</p>
              <ul className="xchecks">
                {p.points.map(pt => <li key={pt}><span className="xcheck"><Check size={12} strokeWidth={3}/></span>{pt}</li>)}
              </ul>
              <button className="xlink xpillar-link" onClick={() => go(p)}>{p.cta}<ArrowRight size={15}/></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
