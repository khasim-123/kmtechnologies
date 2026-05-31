import { useState, useEffect } from "react";
import { trainerApi, type TrainerDashboard as TDash } from "../../lib/api";
import { COURSES } from "../../student/data/courses";
import { TESTS } from "../../student/data/tests";

export function TrainerDashboard() {
  const [data, setData]   = useState<TDash | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    trainerApi.dashboard()
      .then(setData)
      .catch(() => setError("Start the backend and log in to see live analytics."));
  }, []);

  if (error) return (
    <div className="sp-page">
      <div className="sp-page-header"><div><h1 className="sp-page-title">Trainer Dashboard</h1></div></div>
      <div className="sp-auth-offline"><span>⚡</span><span>{error}</span></div>
      <MockDashboard />
    </div>
  );

  if (!data) return <div className="sp-page"><div style={{ padding:40, color:"var(--muted)" }}>Loading analytics…</div></div>;

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Trainer Dashboard</h1>
          <p className="sp-page-sub">Real-time data from Supabase</p>
        </div>
      </div>

      <div className="trainer-stats-grid">
        {[
          { label:"Total Students",    value: data.totalStudents,    icon:"👥", color:"#1A3C6E" },
          { label:"Total Enrollments", value: data.totalEnrollments, icon:"📚", color:"#059669" },
          { label:"Lessons Completed", value: data.totalLessons,     icon:"✅", color:"#7C3AED" },
          { label:"Tests Taken",       value: data.totalTests,       icon:"📝", color:"#B45309" },
          { label:"Certificates",      value: data.totalCerts,       icon:"🎓", color:"#EF4444" },
          { label:"Pending Grades",    value: data.pendingGrades,    icon:"⏳", color:"#F59E0B" },
          { label:"Avg Test Score",    value: `${data.avgScore}%`,   icon:"🏆", color:"#0EA5E9" },
          { label:"Total Courses",     value: COURSES.length,        icon:"🗂️",  color:"#166534" },
        ].map(s => (
          <div key={s.label} className="sp-stat-card">
            <div className="sp-stat-icon" style={{ background:`${s.color}15` }}>{s.icon}</div>
            <div className="sp-stat-value" style={{ color:s.color }}>{s.value}</div>
            <div className="sp-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="sp-dash-row">
        {/* Top enrolled courses */}
        <div className="sp-dash-panel">
          <div className="sp-panel-header"><h2>Top Enrolled Courses</h2></div>
          {data.perCourse.length === 0
            ? <div style={{ color:"var(--muted)", fontSize:13 }}>No enrollments yet.</div>
            : data.perCourse.map(({ courseId, count }) => {
                const c = COURSES.find(x => x.id === courseId);
                const max = Math.max(...data.perCourse.map(x => x.count));
                return (
                  <div key={courseId} style={{ marginBottom:12 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, fontWeight:600, color:"var(--text)", marginBottom:4 }}>
                      <span>{c?.icon} {c?.title ?? courseId}</span>
                      <span style={{ color:"var(--primary)" }}>{count} students</span>
                    </div>
                    <div className="sp-cp-bar">
                      <div className="sp-cp-bar-fill" style={{ width:`${(count/max)*100}%`, background: c?.color ?? "var(--primary)" }} />
                    </div>
                  </div>
                );
              })
          }
        </div>

        {/* Recent test activity */}
        <div className="sp-dash-panel">
          <div className="sp-panel-header"><h2>Recent Test Activity</h2></div>
          {data.recentTests.length === 0
            ? <div style={{ color:"var(--muted)", fontSize:13 }}>No tests taken yet.</div>
            : data.recentTests.map((t, i) => {
                const test = TESTS.find(x => x.id === t.testId);
                const pct  = t.total > 0 ? Math.round((t.score / t.total) * 100) : 0;
                return (
                  <div key={i} className="sp-test-history-item">
                    <span style={{ fontSize:11 }}>{test?.icon} {test?.title ?? t.testId}</span>
                    <span className={`sp-test-score ${pct>=70?"pass":"fail"}`}>{pct}%</span>
                    <span className="sp-test-date">{t.studentName}</span>
                    <span className="sp-test-date">{new Date(t.createdAt).toLocaleDateString()}</span>
                  </div>
                );
              })
          }
        </div>
      </div>
    </div>
  );
}

function MockDashboard() {
  return (
    <div>
      <div className="trainer-stats-grid" style={{ opacity:.55 }}>
        {[
          { label:"Total Students",    value:"—", icon:"👥", color:"#1A3C6E" },
          { label:"Total Enrollments", value:"—", icon:"📚", color:"#059669" },
          { label:"Lessons Completed", value:"—", icon:"✅", color:"#7C3AED" },
          { label:"Tests Taken",       value:"—", icon:"📝", color:"#B45309" },
          { label:"Certificates",      value:"—", icon:"🎓", color:"#EF4444" },
          { label:"Pending Grades",    value:"—", icon:"⏳", color:"#F59E0B" },
          { label:"Avg Test Score",    value:"—", icon:"🏆", color:"#0EA5E9" },
          { label:"Total Courses",     value: COURSES.length, icon:"🗂️", color:"#166534" },
        ].map(s => (
          <div key={s.label} className="sp-stat-card">
            <div className="sp-stat-icon" style={{ background:`${s.color}15` }}>{s.icon}</div>
            <div className="sp-stat-value" style={{ color:s.color }}>{s.value}</div>
            <div className="sp-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <p style={{ color:"var(--muted)", fontSize:13, marginTop:12 }}>Run <code>dotnet run</code> in the <code>api/</code> folder to see live data.</p>
    </div>
  );
}
