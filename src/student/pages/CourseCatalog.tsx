import { useState } from "react";
import { COURSES } from "../data/courses";
import type { StudentState } from "../StudentPortal";

interface Props {
  state: StudentState;
  onEnroll: (id: string) => void;
  onOpenCourse: (id: string) => void;
}

const FILTERS = ["All", ".NET", "Python", "Java", "Go"];

export function CourseCatalog({ state, onEnroll, onOpenCourse }: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = COURSES.filter(c => {
    const matchTech  = filter === "All" || c.tech === filter;
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.tech.toLowerCase().includes(search.toLowerCase());
    return matchTech && matchSearch;
  });

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Course Catalog</h1>
          <p className="sp-page-sub">Enrol in any course and start learning today.</p>
        </div>
      </div>

      <div className="sp-catalog-controls">
        <input className="sp-search" type="search" placeholder="Search courses…" value={search} onChange={e => setSearch(e.target.value)} />
        <div className="sp-filter-tabs">
          {FILTERS.map(f => (
            <button key={f} className={`sp-filter-tab${filter===f?" active":""}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      <div className="sp-courses-grid">
        {filtered.map(c => {
          const enrolled  = state.enrolled.includes(c.id);
          const total     = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
          const done      = Object.values(state.progress[c.id] ?? {}).filter(Boolean).length;
          const pct       = enrolled && total ? Math.round((done / total) * 100) : 0;

          return (
            <div key={c.id} className="sp-course-card">
              <div className="sp-cc-thumb" style={{ background: c.bg }}>
                <span style={{ fontSize:42 }}>{c.icon}</span>
                <span className="sp-cc-level" style={{ background: c.color }}>{c.level}</span>
              </div>
              <div className="sp-cc-body">
                <div className="sp-cc-tech" style={{ color: c.color }}>{c.tech}</div>
                <h3 className="sp-cc-title">{c.title}</h3>
                <p className="sp-cc-desc">{c.description}</p>
                <div className="sp-cc-meta">
                  <span>⏱ {c.duration}</span>
                  <span>👨‍🏫 {c.instructor}</span>
                  <span>⭐ {c.rating}</span>
                  <span>👥 {c.enrolled}</span>
                </div>
                <div className="sp-cc-chapters">
                  {c.chapters.length} chapters · {total} lessons
                </div>
                {enrolled && (
                  <div className="sp-cc-progress">
                    <div className="sp-cp-bar" style={{ marginBottom:4 }}>
                      <div className="sp-cp-bar-fill" style={{ width:`${pct}%`, background:c.color }} />
                    </div>
                    <span className="sp-cp-pct">{pct}% complete</span>
                  </div>
                )}
                <div className="sp-cc-actions">
                  {enrolled ? (
                    <button className="btn-primary" style={{ fontSize:13, flex:1 }} onClick={() => onOpenCourse(c.id)}>
                      {pct > 0 ? "Continue →" : "Start Course →"}
                    </button>
                  ) : (
                    <button className="btn-primary" style={{ fontSize:13, flex:1 }} onClick={() => onEnroll(c.id)}>Enrol Free →</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
