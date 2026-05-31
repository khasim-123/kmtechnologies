import { useState } from "react";
import { COURSES, COURSE_CATEGORIES } from "../../student/data/courses";

export function CourseManager() {
  const [cat, setCat]       = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<(typeof COURSES)[0] | null>(null);

  const filtered = COURSES.filter(c =>
    (cat === "All" || c.category === cat) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Course Manager</h1>
          <p className="sp-page-sub">{COURSES.length} courses across {COURSE_CATEGORIES.length - 1} categories</p>
        </div>
      </div>

      <div className="sp-catalog-controls">
        <input className="sp-search" type="search" placeholder="Search courses…" value={search} onChange={e => setSearch(e.target.value)} />
        <div className="sp-filter-tabs">
          {COURSE_CATEGORIES.map(c => (
            <button key={c} className={`sp-filter-tab${cat===c?" active":""}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>

      <div className="trainer-courses-grid">
        {filtered.map(c => {
          const totalLessons = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
          return (
            <div key={c.id} className="trainer-course-card" onClick={() => setSelected(c)} style={{ borderTopColor: c.color }}>
              <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:12 }}>
                <div style={{ width:44, height:44, borderRadius:12, background:c.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{c.icon}</div>
                <div>
                  <div style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:".06em", color:c.color }}>{c.category} · {c.tech}</div>
                  <div style={{ fontSize:14, fontWeight:800, color:"var(--primary)", lineHeight:1.3 }}>{c.title}</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:10, fontSize:11, color:"var(--muted)", flexWrap:"wrap", marginBottom:10 }}>
                <span>⏱ {c.duration}</span>
                <span>📖 {c.chapters.length} chapters</span>
                <span>📄 {totalLessons} lessons</span>
                <span>⭐ {c.rating}</span>
                <span>👥 {c.enrolled}</span>
              </div>
              <div style={{ fontSize:12, color:"var(--muted)", lineHeight:1.6 }}>{c.description}</div>
              <div style={{ marginTop:10, display:"flex", gap:6 }}>
                <span style={{ background:"#F0FDF4", color:"#166534", fontSize:10, fontWeight:700, padding:"3px 9px", borderRadius:6 }}>✓ Published</span>
                <span style={{ background:"#EFF6FF", color:"#1D4ED8", fontSize:10, fontWeight:600, padding:"3px 9px", borderRadius:6 }}>{c.level}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Course detail modal */}
      {selected && (
        <div className="cert-modal-overlay" onClick={() => setSelected(null)}>
          <div className="cert-modal" style={{ maxWidth:640 }} onClick={e => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelected(null)}>✕</button>
            <div style={{ display:"flex", gap:14, alignItems:"center", marginBottom:16 }}>
              <div style={{ width:52, height:52, borderRadius:14, background:selected.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28 }}>{selected.icon}</div>
              <div>
                <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", color:selected.color, marginBottom:2 }}>{selected.category} · {selected.tech}</div>
                <h2 style={{ color:"var(--primary)", fontSize:18 }}>{selected.title}</h2>
              </div>
            </div>
            <p style={{ color:"var(--muted)", fontSize:14, marginBottom:20 }}>{selected.description}</p>
            <div style={{ display:"flex", gap:14, marginBottom:20, flexWrap:"wrap" }}>
              {[["⏱",selected.duration],["📊",selected.level],["👨‍🏫",selected.instructor],["⭐",String(selected.rating)],["👥",`${selected.enrolled} enrolled`]].map(([icon,val]) => (
                <div key={val} style={{ fontSize:12, color:"var(--muted)" }}>{icon} {val}</div>
              ))}
            </div>
            {selected.chapters.map((ch, ci) => (
              <div key={ch.id} style={{ marginBottom:14 }}>
                <div style={{ fontSize:13, fontWeight:700, color:"var(--primary)", marginBottom:6 }}>Chapter {ci+1}: {ch.title}</div>
                {ch.lessons.map(l => (
                  <div key={l.id} style={{ display:"flex", alignItems:"center", gap:8, padding:"5px 0", borderBottom:"1px solid var(--border)", fontSize:12 }}>
                    <span style={{ fontSize:11, color:"var(--muted)" }}>{l.type==="video"?"▶":l.type==="quiz"?"📝":"📄"}</span>
                    <span style={{ flex:1 }}>{l.title}</span>
                    <span style={{ color:"var(--muted)", fontSize:11 }}>{l.duration}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
