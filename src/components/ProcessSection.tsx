import { STEPS } from "../data";

export function ProcessSection() {
  return (
    <section id="process">
      <div className="sec-inner">
        <div className="sec-head fade-in" style={{ textAlign: "center" }}>
          <div className="sec-label" style={{ textAlign: "center" }}>How We Work</div>
          <h2 className="sec-title" style={{ maxWidth: 580, margin: "0 auto 14px" }}>From first call to launch — a clear process</h2>
          <p className="sec-sub" style={{ margin: "0 auto", textAlign: "center" }}>No guesswork. No long silences. Every step is transparent so you always know what's happening with your project.</p>
        </div>
        <div className="process-steps">
          {STEPS.map(s => (
            <div key={s.label} className="ps-item fade-in">
              <div className="ps-num"><span aria-hidden="true">{s.emoji}</span></div>
              <div className="ps-step-label">{s.label}</div>
              <div className="ps-title">{s.title}</div>
              <div className="ps-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
