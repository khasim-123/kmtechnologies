import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useNavigation } from "../../context/Navigation";
import { SplitWords } from "../../components/fx/SplitWords";
import comsImage from "../../assets/visuals/concept-coms.webp";
import hospitalImage from "../../assets/visuals/concept-hospital-opd.webp";
import chatbotImage from "../../assets/visuals/concept-ai-rag-chatbot.webp";

const PROJECTS = [
  { title:"COMS", type:"Legal technology", image:comsImage, alt:"Concept demo of a case management dashboard", problem:"A document-heavy client intake process.", solution:"A digital workflow for intake and document operations.", stack:["ASP.NET Core","React","Azure"] },
  { title:"Hospital OPD System", type:"Healthcare operations", image:hospitalImage, alt:"Concept demo of a hospital outpatient management dashboard", problem:"Manual appointment and token handling.", solution:"A structured OPD workflow for appointments and patient flow.", stack:["ASP.NET Core","React","SQL Server"] },
  { title:"AI / RAG Chatbot", type:"AI solutions", image:chatbotImage, alt:"Concept demo of an AI knowledge assistant interface", problem:"Knowledge was difficult to find across documents.", solution:"A conversational assistant concept grounded in approved knowledge sources.", stack:["AI / LLM","RAG","API Integration"] },
];

export function FeaturedWork() {
  const { navigate } = useNavigation();
  return (
    <section className="xsec" id="portfolio" aria-labelledby="work-title">
      <div className="xwrap">
        <header className="xhead xhead-row">
          <div>
            <span className="xeyebrow" data-reveal>Selected work</span>
            <SplitWords id="work-title" className="xtitle" parts={["Case studies built around", { br: true }, { text: "real operating problems.", className: "xgrad-text" }]}/>
                      </div>
          <button className="xbtn xbtn-ghost" data-magnetic data-reveal onClick={() => navigate("page-portfolio")}>View all projects<ArrowRight size={16}/></button>
        </header>

        <div className="xwork-grid" data-stagger>
          {PROJECTS.map((p, i) => (
            <article key={p.title} className={`xcard xwork${i === 0 ? " xwork-feature" : ""}`} data-tilt="4" data-reveal="up">
              <button className="xwork-hit" onClick={() => navigate("page-portfolio")} aria-label={`View case study: ${p.title}`}/>
              <div className="xwork-media">
                <img src={p.image} alt={p.alt} width="1200" height="675" loading="lazy"/>
                <span className="xwork-badge">Concept demo</span>
                <span className="xwork-open" aria-hidden="true"><ArrowUpRight size={18}/></span>
              </div>
              <div className="xwork-body">
                <span className="xwork-type">{p.type}</span>
                <h3>{p.title}</h3>
                <p className="xwork-problem"><strong>Problem:</strong> {p.problem}</p>
                <p className="xwork-solution">{p.solution}</p>
                <div className="xtags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
