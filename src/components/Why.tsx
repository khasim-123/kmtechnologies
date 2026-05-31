export function Why() {
  return (
    <section id="why">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">Why KM Technologies</div>
          <h2 className="sec-title">Real experience. Real delivery.</h2>
          <p className="sec-sub">You work directly with a seasoned team — no middlemen, no delays, no surprises.</p>
        </div>
        <div className="why-grid">
          {[
            ["10+",  "Years Experience",      "Combined developer experience across our team"],
            ["15+",  "Expert Team",           "Senior developers and QA testers who've shipped enterprise systems"],
            ["500+", "Students Trained",      "Placed in top IT companies through hands-on training"],
            ["∞",    "Post-Delivery Support", "We don't disappear after go-live. Ongoing support included"],
          ].map(([n, t, d]) => (
            <div key={t} className="why-card fade-in">
              <div className="wc-num">{n}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
