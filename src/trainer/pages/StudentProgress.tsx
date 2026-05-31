import { useState, useEffect } from "react";
import { trainerApi } from "../../lib/api";
import { COURSES } from "../../student/data/courses";

type Student = { id: string; name: string; email: string; college: string; branch: string; enrolled: number; tests: number; solved: number; joinedAt: string; };

export function StudentProgress() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selected, setSelected] = useState<Record<string, unknown> | null>(null);
  const [search, setSearch]     = useState("");
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  useEffect(() => {
    trainerApi.students()
      .then(setStudents)
      .catch(() => setError("Start the backend to view student data."))
      .finally(() => setLoading(false));
  }, []);

  const openStudent = async (id: string) => {
    try {
      const data = await trainerApi.studentProgress(id) as Record<string, unknown>;
      setSelected(data);
    } catch {}
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.college?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="sp-page"><div style={{ padding:40, color:"var(--muted)" }}>Loading students…</div></div>;

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Student Analytics</h1>
          <p className="sp-page-sub">{students.length} students registered</p>
        </div>
      </div>

      {error && <div className="sp-auth-offline" style={{ marginBottom:20 }}><span>⚡</span><span>{error}</span></div>}

      <input className="sp-search" type="search" placeholder="Search by name, email or college…"
        value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom:20 }} />

      {selected !== null && <StudentDetail data={selected} onClose={() => setSelected(null)} />}

      <div className="sp-problems-table">
        <div className="trainer-students-header">
          <span>Name</span><span>Email</span><span>College / Branch</span>
          <span>Enrolled</span><span>Tests</span><span>Solved</span><span>Joined</span>
        </div>
        {filtered.length === 0
          ? <div style={{ padding:"20px 16px", color:"var(--muted)", fontSize:13 }}>No students found.</div>
          : filtered.map(s => (
            <div key={s.id} className="trainer-student-row" onClick={() => openStudent(s.id)}>
              <span className="sp-prob-title">{s.name}</span>
              <span style={{ fontSize:12, color:"var(--muted)" }}>{s.email}</span>
              <span style={{ fontSize:12 }}>{s.college || "—"} {s.branch ? `· ${s.branch}` : ""}</span>
              <span className="sp-prob-tag">{s.enrolled}</span>
              <span className="sp-prob-tag">{s.tests}</span>
              <span className="sp-prob-tag">{s.solved}</span>
              <span style={{ fontSize:11, color:"var(--muted)" }}>{new Date(s.joinedAt).toLocaleDateString()}</span>
            </div>
          ))
        }
      </div>
    </div>
  );
}

function StudentDetail({ data, onClose }: { data: any; onClose: () => void }) {
  return (
    <div className="cert-modal-overlay" onClick={onClose}>
      <div className="cert-modal" onClick={e => e.stopPropagation()} style={{ maxWidth:600 }}>
        <button className="cert-modal-close" onClick={onClose}>✕</button>
        <h2 style={{ color:"var(--primary)", marginBottom:4 }}>{data.name}</h2>
        <p style={{ color:"var(--muted)", fontSize:13, marginBottom:16 }}>{data.email} · {data.college} · {data.branch} · {data.year}</p>
        <h3 style={{ fontSize:14, marginBottom:8 }}>Course Progress</h3>
        {(data.enrollments ?? []).length === 0 ? <p style={{ color:"var(--muted)", fontSize:13 }}>No enrollments.</p> :
          (data.enrollments as any[]).map((e: any) => {
            const c = COURSES.find(x => x.id === e.courseId);
            const total = c ? c.chapters.reduce((a, ch) => a + ch.lessons.length, 0) : 0;
            const pct = total ? Math.round((e.lessonsCompleted / total) * 100) : 0;
            return (
              <div key={e.courseId} style={{ marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12 }}>
                  <span>{c?.icon} {c?.title ?? e.courseId}</span>
                  <span style={{ color:"var(--primary)", fontWeight:700 }}>{e.lessonsCompleted}/{total} ({pct}%)</span>
                </div>
                <div className="sp-cp-bar"><div className="sp-cp-bar-fill" style={{ width:`${pct}%`, background: c?.color ?? "var(--primary)" }} /></div>
              </div>
            );
          })
        }
        <h3 style={{ fontSize:14, marginTop:16, marginBottom:8 }}>Test History</h3>
        {(data.tests ?? []).length === 0 ? <p style={{ color:"var(--muted)", fontSize:13 }}>No tests taken.</p> :
          (data.tests as any[]).map((t: any, i: number) => (
            <div key={i} className="sp-test-history-item">
              <span>{t.testId}</span>
              <span className={`sp-test-score ${t.pct>=70?"pass":"fail"}`}>{t.pct}%</span>
              <span className="sp-test-date">{new Date(t.createdAt).toLocaleDateString()}</span>
            </div>
          ))
        }
        {(data.certificates ?? []).length > 0 && (
          <>
            <h3 style={{ fontSize:14, marginTop:16, marginBottom:8 }}>Certificates</h3>
            {(data.certificates as any[]).map((c: any) => (
              <div key={c.certificateNumber} className="sp-test-history-item">
                <span>🎓 {c.courseTitle}</span>
                <span style={{ fontSize:11, color:"var(--muted)" }}>{c.certificateNumber}</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
