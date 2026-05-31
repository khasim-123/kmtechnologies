import { COMPARE_ROWS } from "../data";
import { scrollToSection } from "../utils";

function CmpVal({ val }: { val: boolean | string }) {
  if (val === true)  return <span className="cmp-yes">✓</span>;
  if (val === false) return <span className="cmp-no">✗</span>;
  return <span className="cmp-partial">Partial</span>;
}

export function ComparisonTable() {
  return (
    <section id="compare">
      <div className="sec-inner">
        <div className="sec-head fade-in" style={{ textAlign: "center" }}>
          <div className="sec-label" style={{ textAlign: "center" }}>Why KM Technologies</div>
          <h2 className="sec-title" style={{ maxWidth: 560, margin: "0 auto 14px" }}>How we compare to the alternatives</h2>
          <p className="sec-sub" style={{ margin: "0 auto", textAlign: "center" }}>See exactly what you get with KM Technologies versus a typical Hyderabad training institute or a solo freelance trainer.</p>
        </div>
        <div className="fade-in" style={{ overflowX: "auto" }}>
          <table className="compare-table">
            <thead>
              <tr>
                <th style={{ background: "var(--bg)", textAlign: "left", color: "var(--muted)" }}>Feature</th>
                <th className="col-km">🏆 KM Technologies</th>
                <th style={{ background: "#fff", color: "var(--muted)" }}>Big Institute</th>
                <th style={{ background: "#fff", color: "var(--muted)" }}>Solo Freelancer</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row, i) => (
                <tr key={row.feature} className={i % 2 === 1 ? "highlight-row" : ""}>
                  <td>{row.feature}</td>
                  <td className="col-km"><CmpVal val={row.km} /></td>
                  <td><CmpVal val={row.institute} /></td>
                  <td><CmpVal val={row.freelancer} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <a href="#demo" className="btn-primary" onClick={e => { e.preventDefault(); scrollToSection("#demo"); }}>Book Your Free Demo Class →</a>
        </div>
      </div>
    </section>
  );
}
