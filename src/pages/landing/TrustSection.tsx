import { SplitWords } from "../../components/fx/SplitWords";

const STATS = [
  { text:"Free", label:"First consultation", sub:"Talk through your idea, no obligation" },
  { text:"Written", label:"Quote before payment", sub:"Features, timeline and price agreed upfront" },
  { text:"Yours", label:"Code & data", sub:"You own everything we build for you" },
  { text:"Web + Mobile", label:"One partner", sub:"Web apps, Android and iOS" },
];
export function TrustSection() {
  return (
    <section className="xsec xsec-tint" aria-labelledby="trust-title">
      <div className="xsec-aurora xsec-aurora-alt" aria-hidden="true"/>
      <div className="xwrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Our promise</span>
          <SplitWords id="trust-title" className="xtitle" parts={["What you can", { text: "count on.", className: "xgrad-text" }]}/>
        </header>

        <div className="xstats" data-stagger>
          {STATS.map(s => (
            <div key={s.label} className="xstat" data-spot data-reveal="up">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xstat-num">{s.text}</div>
              <div className="xstat-label">{s.label}</div>
              <div className="xstat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
