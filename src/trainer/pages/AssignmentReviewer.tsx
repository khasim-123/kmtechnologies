import { useState, useEffect } from "react";
import { COURSES } from "../../student/data/courses";
import { STATIC_ASSIGNMENTS } from "../../student/data/assignments";
import { assignmentsApi } from "../../lib/api";

type Submission = { id: string; title: string; content: string; gitUrl?: string; grade?: number; feedback?: string; submittedAt: string; studentName: string; studentEmail: string; };

export function AssignmentReviewer() {
  const [courseId, setCourseId] = useState(COURSES[0].id);
  const [subs, setSubs]         = useState<Submission[]>([]);
  const [grading, setGrading]   = useState<string | null>(null);
  const [gradeForm, setGradeForm] = useState<Record<string, { grade: string; feedback: string }>>({});
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [creating, setCreating] = useState(false);
  const [newAsn, setNewAsn]     = useState({ title:"", description:"", type:"project" });

  const loadSubs = async (cid: string) => {
    setLoading(true); setError("");
    try {
      const data = await assignmentsApi.trainerGetByCourse(cid);
      setSubs(data);
    } catch { setError("Start the backend to view submissions."); }
    setLoading(false);
  };

  useEffect(() => { loadSubs(courseId); }, [courseId]);

  const submitGrade = async (subId: string) => {
    const f = gradeForm[subId];
    if (!f?.grade) return;
    try {
      await assignmentsApi.grade(subId, parseInt(f.grade), f.feedback ?? "");
      setSubs(prev => prev.map(s => s.id === subId ? { ...s, grade: parseInt(f.grade), feedback: f.feedback } : s));
      setGrading(null);
    } catch {}
  };

  const createAssignment = async () => {
    if (!newAsn.title.trim()) return;
    try {
      await assignmentsApi.createAssignment(courseId, newAsn.title, newAsn.description, newAsn.type);
      setCreating(false);
      setNewAsn({ title:"", description:"", type:"project" });
    } catch {}
  };

  const pending = subs.filter(s => s.grade === null || s.grade === undefined);
  const graded  = subs.filter(s => s.grade !== null && s.grade !== undefined);

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Assignment Reviewer</h1>
          <p className="sp-page-sub">{pending.length} pending · {graded.length} graded</p>
        </div>
        <button className="btn-primary" style={{ fontSize:13 }} onClick={() => setCreating(true)}>+ Create Assignment</button>
      </div>

      {/* Course selector */}
      <div className="sp-filter-tabs" style={{ marginBottom:20 }}>
        {COURSES.map(c => (
          <button key={c.id} className={`sp-filter-tab${courseId===c.id?" active":""}`} onClick={() => setCourseId(c.id)}>{c.tech}</button>
        ))}
      </div>

      {/* Static assignments for this course */}
      <div style={{ marginBottom:16 }}>
        <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:".06em", color:"var(--muted)", marginBottom:8 }}>Defined Assignments</div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {STATIC_ASSIGNMENTS.filter(a => a.courseId === courseId).map(a => (
            <div key={a.id} className="sp-prob-tag">{a.title} · {a.points}pts</div>
          ))}
          {STATIC_ASSIGNMENTS.filter(a => a.courseId === courseId).length === 0 &&
            <span style={{ color:"var(--muted)", fontSize:13 }}>No assignments defined for this course yet.</span>}
        </div>
      </div>

      {error && <div className="sp-auth-offline" style={{ marginBottom:16 }}><span>⚡</span><span>{error}</span></div>}

      {loading ? <div style={{ color:"var(--muted)", fontSize:13 }}>Loading submissions…</div> : (
        <>
          {pending.length > 0 && (
            <>
              <h3 style={{ fontSize:14, fontWeight:700, color:"var(--primary)", marginBottom:12 }}>⏳ Pending Grading ({pending.length})</h3>
              <div style={{ display:"flex", flexDirection:"column", gap:14, marginBottom:24 }}>
                {pending.map(s => (
                  <div key={s.id} className="assignment-card" style={{ borderLeftColor:"#F59E0B" }}>
                    <div className="asn-header">
                      <div><div className="asn-course">{s.studentName} · {s.studentEmail}</div><div className="asn-title">{s.title}</div></div>
                      <span className="asn-status pending">⏳ Needs grading</span>
                    </div>
                    <p className="asn-desc">{s.content}</p>
                    {s.gitUrl && <a href={s.gitUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize:12, color:"var(--primary)" }}>🔗 {s.gitUrl}</a>}
                    <div style={{ fontSize:11, color:"var(--muted)", marginBottom:12 }}>Submitted {new Date(s.submittedAt).toLocaleDateString()}</div>
                    {grading === s.id ? (
                      <div className="asn-submit-form">
                        <div style={{ display:"flex", gap:10 }}>
                          <input type="number" min={0} max={100} className="sp-re-input" style={{ width:80 }} placeholder="Grade /100"
                            value={gradeForm[s.id]?.grade ?? ""} onChange={e => setGradeForm(prev => ({ ...prev, [s.id]: { ...prev[s.id], grade: e.target.value } }))} />
                          <input className="sp-re-input" style={{ flex:1 }} placeholder="Feedback for student…"
                            value={gradeForm[s.id]?.feedback ?? ""} onChange={e => setGradeForm(prev => ({ ...prev, [s.id]: { ...prev[s.id], feedback: e.target.value } }))} />
                        </div>
                        <div style={{ display:"flex", gap:8, marginTop:8 }}>
                          <button className="btn-primary" style={{ fontSize:12 }} onClick={() => submitGrade(s.id)}>Save Grade</button>
                          <button className="sp-back" onClick={() => setGrading(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <button className="btn-primary" style={{ fontSize:12 }} onClick={() => setGrading(s.id)}>Grade This →</button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
          {graded.length > 0 && (
            <>
              <h3 style={{ fontSize:14, fontWeight:700, color:"var(--primary)", marginBottom:12 }}>✓ Graded ({graded.length})</h3>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {graded.map(s => (
                  <div key={s.id} className="assignment-card" style={{ borderLeftColor:"var(--success)" }}>
                    <div className="asn-header">
                      <div><div className="asn-course">{s.studentName}</div><div className="asn-title">{s.title}</div></div>
                      <span className="asn-status submitted">✓ {s.grade}/100</span>
                    </div>
                    {s.feedback && <p className="asn-desc" style={{ fontSize:12 }}>Feedback: {s.feedback}</p>}
                  </div>
                ))}
              </div>
            </>
          )}
          {subs.length === 0 && !error && <div style={{ color:"var(--muted)", fontSize:13, padding:"20px 0" }}>No submissions yet for this course.</div>}
        </>
      )}

      {/* Create assignment modal */}
      {creating && (
        <div className="cert-modal-overlay" onClick={() => setCreating(false)}>
          <div className="cert-modal" style={{ maxWidth:480 }} onClick={e => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setCreating(false)}>✕</button>
            <h2 style={{ color:"var(--primary)", marginBottom:16 }}>Create Assignment</h2>
            <div className="form-group">
              <label className="sp-auth-label">Title</label>
              <input className="sp-auth-input" value={newAsn.title} onChange={e => setNewAsn(p => ({ ...p, title: e.target.value }))} placeholder="Assignment title" />
            </div>
            <div className="form-group" style={{ marginTop:12 }}>
              <label className="sp-auth-label">Description</label>
              <textarea className="sp-re-input" rows={4} value={newAsn.description} onChange={e => setNewAsn(p => ({ ...p, description: e.target.value }))} placeholder="What should students build?" />
            </div>
            <div className="form-group" style={{ marginTop:12 }}>
              <label className="sp-auth-label">Type</label>
              <select className="sp-auth-input" value={newAsn.type} onChange={e => setNewAsn(p => ({ ...p, type: e.target.value }))}>
                <option value="project">Project</option>
                <option value="practical">Practical</option>
                <option value="research">Research</option>
              </select>
            </div>
            <button className="btn-primary" style={{ width:"100%", marginTop:16, fontSize:13 }} onClick={createAssignment}>Create Assignment →</button>
          </div>
        </div>
      )}
    </div>
  );
}
