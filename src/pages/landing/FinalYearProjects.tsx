import { ArrowRight, Lightbulb, Code2, FileText, Mic, Globe, Smartphone, Coffee, Layers, FileCode2, Database, Atom } from "lucide-react";
import { useNavigation } from "../../context/Navigation";
import { SplitWords } from "../../components/fx/SplitWords";
import { WA_NUMBER } from "../../data";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";

const STEPS = [
  { icon: Lightbulb, title: "Pick the right idea", text: "Choose a title that fits your branch, skills and college guidelines." },
  { icon: Code2, title: "Build it with a mentor", text: "Weekly guided sessions — you write and understand the code, not just receive it." },
  { icon: FileText, title: "Report & presentation", text: "Help with documentation, diagrams, report formatting and the final PPT." },
  { icon: Mic, title: "Ready for your viva", text: "Full code walkthrough and mock viva questions so you can explain every part." },
];
const DOMAINS = [
  { icon: Globe, label: "Web applications" },
  { icon: Smartphone, label: "Android apps" },
  { icon: Coffee, label: "Java" },
  { icon: Layers, label: ".NET / C#" },
  { icon: FileCode2, label: "Python" },
  { icon: Atom, label: "React & Node.js" },
  { icon: Database, label: "Database projects" },
];

export function FinalYearProjects() {
  const { navigate } = useNavigation();
  return (
    <section className="xsec xsec-themed theme-students" id="final-year-projects" aria-labelledby="fyp-title">
      <div className="xwrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Final year project support</span>
          <SplitWords id="fyp-title" className="xtitle" parts={["A project you can", { text: "build, explain and defend.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal style={{ "--rd": ".2s" } as React.CSSProperties}>
            For B.Tech, M.Tech, MCA, BCA and degree students. We guide you from idea to viva with a real, working project — and make sure you understand it.
          </p>
        </header>

        <ol className="xprocess" data-reveal="up" data-scroll>
          <span className="xprocess-line" aria-hidden="true"><i/></span>
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ "--si": i } as React.CSSProperties}>
              <span className="xprocess-dot"><Icon size={20}/><b>{i + 1}</b></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <ul className="xcaps xcaps-center" data-stagger aria-label="Project domains">
          {DOMAINS.map(({ icon: Icon, label }) => <li key={label} data-reveal><Icon size={15}/>{label}</li>)}
        </ul>

        <div className="xactions xactions-center" data-reveal>
          <a className="xbtn xbtn-primary" data-magnetic href={`https://wa.me/${WA_NUMBER}?text=Hi, I need help with my final year project`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={16}/>Get Project Help on WhatsApp
          </a>
          <button className="xbtn xbtn-ghost" data-magnetic onClick={() => navigate("page-projects")}>See How It Works<ArrowRight size={16}/></button>
        </div>
      </div>
    </section>
  );
}
