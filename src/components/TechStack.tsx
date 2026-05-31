import { useState } from "react";
import { TECHS } from "../data";

const CATS = ["All", "Frontend", "Backend", "Mobile", "Database", "Cloud", "DevOps", "Security", "Integration", "ORM", "AI"];

export function TechStack() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? TECHS : TECHS.filter(t => t.cat === cat);

  return (
    <section id="techstack">
      <div className="sec-inner">
        <div className="sec-head fade-in" style={{ textAlign:"center" }}>
          <div className="sec-label" style={{ textAlign:"center" }}>Technologies</div>
          <h2 className="sec-title" style={{ maxWidth:540, margin:"0 auto 14px" }}>The full stack — from database to deployment</h2>
          <p className="sec-sub" style={{ margin:"0 auto", textAlign:"center" }}>We work across the complete modern tech stack so you never need to hire multiple vendors.</p>
        </div>
        <div className="tech-filter-tabs fade-in" role="tablist" aria-label="Filter technologies by category">
          {CATS.map(c => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              className={`tech-filter-tab${cat === c ? " active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="tech-grid fade-in">
          {filtered.map(t => (
            <div key={t.name} className="tech-item">
              <div className="tech-icon" aria-hidden="true">{t.icon}</div>
              <div className="tech-name">{t.name}</div>
              <div className="tech-cat">{t.cat}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
