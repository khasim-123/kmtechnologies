import { useState, useEffect } from "react";
import { COURSES } from "../data/courses";
import { STATIC_ASSIGNMENTS } from "../data/assignments";
import { assignmentsApi, type AssignmentDef } from "../../lib/api";
import type { StudentState } from "../StudentPortal";

interface Props { state: StudentState; apiOnline: boolean; }

export function Assignments({ state, apiOnline }: Props) {
  const [courseId, setCourseId] = useState<string>("all");
  const [apiAssignments, setApiAssignments] = useState<Record<string, AssignmentDef[]>>({});
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, { content: string; gitUrl: string }>>({});
  const [localSubmitted, setLocalSubmitted] = useState<Record<string, boolean>>({});

  const enrolledCourses = COURSES.filter(c => state.enrolled.includes(c.id));

  useEffect(() => {
    if (!apiOnline) return;
    enrolledCourses.forEach(async c => {
      try {
        const a = await assignmentsApi.getByCourse(c.id);
        setApiAssignments(prev => ({ ...prev, [c.id]: a }));
      } catch {}
    });
  }, [apiOnline, state.enrolled.join(",")]);

  const getAssignments = (cid: string) => {
    const apiDefs = apiAssignments[cid] ?? [];
    const staticDefs = STATIC_ASSIGNMENTS.filter(a => a.courseId === cid);
    // Merge: prefer API data (has submission status), fall back to static
    if (apiDefs.length > 0) return apiDefs;
    return staticDefs.map(a => ({ ...a, createdAt: "", submission: null }));
  };

  const displayAssignments = courseId === "all"
    ? enrolledCourses.flatMap(c => getAssignments(c.id).map(a => ({ ...a, courseId: c.id, courseTitle: c.title, courseColor: c.color })))
    : getAssignments(courseId).map(a => {
        const c = COURSES.find(x => x.id === courseId)!;
        return { ...a, courseId, courseTitle: c.title, courseColor: c.color };
      });

  const submitAssignment = async (assignmentId: string) => {
    const f = form[assignmentId];
    if (!f?.content.trim()) return;
    setSubmitting(assignmentId);
    try {
      if (apiOnline) {
        await assignmentsApi.submit(assignmentId, f.content, f.gitUrl || undefined);
        // Refresh
        const cid = displayAssignments.find(a => a.id === assignmentId)?.courseId ?? "";
        const updated = await assignmentsApi.getByCourse(cid);
        setApiAssignments(prev => ({ ...prev, [cid]: updated }));
      } else {
        setLocalSubmitted(prev => ({ ...prev, [assignmentId]: true }));
      }
    } catch {}
    setSubmitting(null);
  };

  const typeColor: Record<string, string> = { project:"#1D4ED8", practical:"#166534", research:"#6D28D9" };
  const typeBg:    Record<string, string> = { project:"#EFF6FF", practical:"#F0FDF4", research:"#F5F3FF" };

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Assignments</h1>
          <p className="sp-page-sub">Submit your project work and track grading feedback</p>
        </div>
      </div>

      {/* Course filter */}
      <div className="sp-filter-tabs" style={{ marginBottom:24 }}>
        <button className={`sp-filter-tab${courseId==="all"?" active":""}`} onClick={() => setCourseId("all")}>All Courses</button>
        {enrolledCourses.map(c => (
          <button key={c.id} className={`sp-filter-tab${courseId===c.id?" active":""}`} onClick={() => setCourseId(c.id)}>{c.tech}</button>
        ))}
      </div>

      {enrolledCourses.length === 0 && (
        <div className="sp-empty"><div style={{ fontSize:48, marginBottom:12 }}>📋</div>
          <div style={{ fontWeight:700, color:"var(--primary)", marginBottom:6 }}>No assignments yet</div>
          <div style={{ fontSize:13, color:"var(--muted)" }}>Enrol in a course to see your assignments.</div>
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
        {displayAssignments.map(a => {
          const submitted = a.submission !== null || localSubmitted[a.id];
          const grade     = a.submission?.grade;
          const f         = form[a.id] ?? { content: "", gitUrl: "" };

          return (
            <div key={a.id} className="assignment-card" style={{ borderLeftColor: (a as any).courseColor ?? "var(--primary)" }}>
              <div className="asn-header">
                <div>
                  <div className="asn-course">{(a as any).courseTitle}</div>
                  <div className="asn-title">{a.title}</div>
                </div>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <span className="asn-type-badge" style={{ background: typeBg[a.type] ?? "#F3F4F6", color: typeColor[a.type] ?? "var(--muted)" }}>{a.type}</span>
                  {submitted
                    ? <span className="asn-status submitted">{grade !== null && grade !== undefined ? `✓ Graded: ${grade}/100` : "✓ Submitted"}</span>
                    : <span className="asn-status pending">⏳ Pending</span>
                  }
                </div>
              </div>
              <p className="asn-desc">{a.description}</p>

              {a.submission?.feedback && (
                <div className="asn-feedback">
                  <strong>Trainer Feedback:</strong> {a.submission.feedback}
                </div>
              )}

              {!submitted && (
                <div className="asn-submit-form">
                  <div className="form-group">
                    <label className="sp-auth-label">Your Work / Description</label>
                    <textarea className="sp-re-input" rows={4}
                      placeholder="Describe what you built, your approach, challenges faced…"
                      value={f.content} onChange={e => setForm(prev => ({ ...prev, [a.id]: { ...f, content: e.target.value } }))} />
                  </div>
                  <div className="form-group">
                    <label className="sp-auth-label">GitHub / Project URL (optional)</label>
                    <input type="url" className="sp-re-input" placeholder="https://github.com/you/project"
                      value={f.gitUrl} onChange={e => setForm(prev => ({ ...prev, [a.id]: { ...f, gitUrl: e.target.value } }))} />
                  </div>
                  <button className="btn-primary" style={{ fontSize:13 }} disabled={!f.content.trim() || submitting === a.id}
                    onClick={() => submitAssignment(a.id)}>
                    {submitting === a.id ? "Submitting…" : "Submit Assignment ↗"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
