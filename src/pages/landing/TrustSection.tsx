import { SplitWords } from "../../components/fx/SplitWords";
import { CountUp } from "../../components/fx/CountUp";

const STATS = [
  { value:500, suffix:"+", label:"Students Placed", sub:"Across top IT companies" },
  { value:10, suffix:"+", label:"Years Experience", sub:"Senior developers & mentors" },
  { value:7, label:"Live Client Apps", sub:"Web & mobile, in production" },
  { text:"4.9★", label:"Student Rating", sub:"From 200+ verified reviews" },
];
export function TrustSection() {
  return (
    <section className="xsec xsec-tint" aria-labelledby="trust-title">
      <div className="xsec-aurora xsec-aurora-alt" aria-hidden="true"/>
      <div className="xwrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Results that speak</span>
          <SplitWords id="trust-title" className="xtitle" parts={["Results that", { text: "speak for themselves.", className: "xgrad-text" }]}/>
        </header>

        <div className="xstats" data-stagger>
          {STATS.map(s => (
            <div key={s.label} className="xstat" data-spot data-reveal="up">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xstat-num">{typeof s.value === "number" ? <CountUp value={s.value} suffix={s.suffix}/> : s.text}</div>
              <div className="xstat-label">{s.label}</div>
              <div className="xstat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
