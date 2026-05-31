import type { StudentState, StudentView } from "../StudentPortal";
import { COURSES } from "../data/courses";
import { TESTS }   from "../data/tests";

interface Props {
  state: StudentState;
  onOpenCourse: (id: string) => void;
  onOpenTest: (id: string) => void;
  onNavigate: (v: StudentView) => void;
}

export function Dashboard({ state, onOpenCourse, onOpenTest, onNavigate }: Props) {
  const completedLessons = Object.values(state.progress).reduce((a, c) => a + Object.values(c).filter(Boolean).length, 0);
  const avgScore = state.testHistory.length
    ? Math.round(state.testHistory.reduce((a, t) => a + (t.score / t.total) * 100, 0) / state.testHistory.length)
    : 0;

  const enrolled = COURSES.filter(c => state.enrolled.includes(c.id));

  return (
    <div className="sp-dashboard">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Welcome back! 👋</h1>
          <p className="sp-page-sub">Track your learning progress and continue where you left off.</p>
        </div>
        <button className="btn-primary" onClick={() => onNavigate("courses")} style={{ fontSize:13 }}>Browse Courses →</button>
      </div>

      {/* Stats */}
      <div className="sp-stats-grid">
        {[
          { label:"Courses Enrolled", value: state.enrolled.length, icon:"📚", color:"#1A3C6E" },
          { label:"Lessons Completed", value: completedLessons, icon:"✅", color:"#059669" },
          { label:"Tests Taken", value: state.testHistory.length, icon:"📝", color:"#7C3AED" },
          { label:"Avg. Test Score", value: avgScore ? `${avgScore}%` : "—", icon:"🏆", color:"#B45309" },
          { label:"Problems Solved", value: state.solved.length, icon:"💻", color:"#0EA5E9" },
          { label:"Resume Score", value: "72%", icon:"📄", color:"#EF4444" },
        ].map(s => (
          <div key={s.label} className="sp-stat-card">
            <div className="sp-stat-icon" style={{ background:`${s.color}15` }}>{s.icon}</div>
            <div className="sp-stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="sp-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="sp-dash-row">
        {/* My Courses */}
        <div className="sp-dash-panel">
          <div className="sp-panel-header">
            <h2>My Courses</h2>
            <button className="sp-link" onClick={() => onNavigate("courses")}>View All →</button>
          </div>
          {enrolled.length === 0 ? (
            <div className="sp-empty">
              <div style={{ fontSize:40, marginBottom:12 }}>📚</div>
              <div style={{ fontWeight:600, color:"var(--primary)", marginBottom:6 }}>No courses yet</div>
              <div style={{ fontSize:13, color:"var(--muted)", marginBottom:16 }}>Enrol in a course to start learning.</div>
              <button className="btn-primary" style={{ fontSize:13 }} onClick={() => onNavigate("courses")}>Browse Courses</button>
            </div>
          ) : (
            <div className="sp-course-progress-list">
              {enrolled.map(c => {
                const total = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
                const done  = Object.values(state.progress[c.id] ?? {}).filter(Boolean).length;
                const pct   = total ? Math.round((done / total) * 100) : 0;
                return (
                  <div key={c.id} className="sp-cp-item" onClick={() => onOpenCourse(c.id)}>
                    <div className="sp-cp-icon" style={{ background: c.bg, color: c.color }}>{c.icon}</div>
                    <div style={{ flex:1 }}>
                      <div className="sp-cp-title">{c.title}</div>
                      <div className="sp-cp-bar-wrap">
                        <div className="sp-cp-bar"><div className="sp-cp-bar-fill" style={{ width:`${pct}%`, background:c.color }} /></div>
                        <span className="sp-cp-pct">{pct}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Actions + Recent Tests */}
        <div className="sp-dash-panel">
          <div className="sp-panel-header"><h2>Quick Actions</h2></div>
          <div className="sp-quick-actions">
            {[
              { icon:"📝", label:"Take a Test", sub:"Practice with mock tests", view:"tests" as StudentView },
              { icon:"💻", label:"Coding Practice", sub:"Solve programming problems", view:"coding" as StudentView },
              { icon:"📄", label:"Build Resume", sub:"Update your resume", view:"resume" as StudentView },
            ].map(a => (
              <button key={a.label} className="sp-quick-action" onClick={() => onNavigate(a.view)}>
                <span className="sp-qa-icon">{a.icon}</span>
                <div><div className="sp-qa-label">{a.label}</div><div className="sp-qa-sub">{a.sub}</div></div>
              </button>
            ))}
          </div>

          {state.testHistory.length > 0 && (
            <>
              <div className="sp-panel-header" style={{ marginTop:20 }}><h2>Recent Tests</h2></div>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {state.testHistory.slice(-3).reverse().map((t, i) => {
                  const test = TESTS.find(x => x.id === t.testId);
                  const pct  = Math.round((t.score / t.total) * 100);
                  return (
                    <div key={i} className="sp-test-history-item">
                      <span>{test?.icon} {test?.title}</span>
                      <span className={`sp-test-score ${pct>=70?"pass":"fail"}`}>{pct}%</span>
                      <span className="sp-test-date">{t.date}</span>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <div className="sp-panel-header" style={{ marginTop:20 }}><h2>Recommended Tests</h2></div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {TESTS.slice(0,3).map(t => (
              <div key={t.id} className="sp-test-history-item" style={{ cursor:"pointer" }} onClick={() => onOpenTest(t.id)}>
                <span>{t.icon} {t.title}</span>
                <span className="sp-test-date">{t.duration} min · {t.questions.length} Qs</span>
                <button className="sp-link">Start →</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
