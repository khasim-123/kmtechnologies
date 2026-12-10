import { MessagesSquare, ClipboardList, Code2, Rocket, ShieldCheck, Users, BadgeCheck, LifeBuoy } from "lucide-react";
import { SplitWords } from "../../components/fx/SplitWords";

const STEPS = [
  { icon: MessagesSquare, title: "Free consultation", text: "Tell us what you need. No jargon, no pressure." },
  { icon: ClipboardList, title: "Plan & estimate", text: "Clear scope, timeline and price within 48 hours." },
  { icon: Code2, title: "Build with weekly demos", text: "See real progress every week, not promises." },
  { icon: Rocket, title: "Launch & support", text: "Cloud deployment and 3 months of free support." },
];
const PROMISES = [
  { icon: ShieldCheck, text: "NDA on every project" },
  { icon: Users, text: "Senior developers only" },
  { icon: BadgeCheck, text: "Dedicated QA tester" },
  { icon: LifeBuoy, text: "3 months free support" },
];

export function HowWeWork() {
  return (
    <section className="xsec" aria-labelledby="process-title">
      <div className="xwrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>How we work</span>
          <SplitWords id="process-title" className="xtitle" parts={["From first call to launch", { text: "in four clear steps.", className: "xgrad-text" }]}/>
        </header>

        <ol className="xprocess" data-reveal="up">
          <span className="xprocess-line" aria-hidden="true"><i/></span>
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ "--si": i } as React.CSSProperties}>
              <span className="xprocess-dot"><Icon size={20}/><b>{i + 1}</b></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <ul className="xpromises" data-stagger aria-label="Included in every project">
          {PROMISES.map(({ icon: Icon, text }) => <li key={text} data-reveal="up"><Icon size={16}/>{text}</li>)}
        </ul>
      </div>
    </section>
  );
}
