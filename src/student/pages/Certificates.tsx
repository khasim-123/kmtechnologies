import { useState, useEffect, useRef } from "react";
import { COURSES } from "../data/courses";
import { certificatesApi, type CertificateInfo } from "../../lib/api";
import { getUser } from "../../lib/auth";
import type { StudentState } from "../StudentPortal";

interface Props { state: StudentState; apiOnline: boolean; }

export function Certificates({ state, apiOnline }: Props) {
  const [certs, setCerts]     = useState<CertificateInfo[]>([]);
  const [selected, setSelected] = useState<CertificateInfo | null>(null);
  const [generating, setGenerating] = useState<string | null>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const user = getUser();

  useEffect(() => {
    if (apiOnline) {
      certificatesApi.getMy().then(setCerts).catch(() => {});
    }
  }, [apiOnline]);

  const completedCourses = COURSES.filter(c => {
    if (!state.enrolled.includes(c.id)) return false;
    const total = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
    const done  = Object.values(state.progress[c.id] ?? {}).filter(Boolean).length;
    return total > 0 && done >= total;
  });

  const issuedIds = certs.map(c => c.courseId);
  const eligible  = completedCourses.filter(c => !issuedIds.includes(c.id));

  const generate = async (course: (typeof COURSES)[0]) => {
    if (!apiOnline) return;
    setGenerating(course.id);
    try {
      const cert = await certificatesApi.generate(course.id, course.title);
      setCerts(prev => [...prev, cert]);
    } catch {}
    setGenerating(null);
  };

  const printCert = () => window.print();

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">My Certificates</h1>
          <p className="sp-page-sub">{certs.length} issued · {eligible.length} eligible to claim</p>
        </div>
      </div>

      {/* Eligible to claim */}
      {eligible.length > 0 && (
        <div className="cert-eligible-banner">
          <div className="cert-eligible-icon">🎓</div>
          <div>
            <div className="cert-eligible-title">You have {eligible.length} certificate{eligible.length > 1 ? "s" : ""} to claim!</div>
            <div className="cert-eligible-sub">You completed all lessons in these courses. Click to generate your certificate.</div>
          </div>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            {eligible.map(c => (
              <button key={c.id} className="btn-primary" style={{ fontSize:12 }}
                onClick={() => generate(c)} disabled={generating === c.id || !apiOnline}>
                {generating === c.id ? "Generating…" : `Claim: ${c.tech} ↗`}
              </button>
            ))}
          </div>
        </div>
      )}

      {!apiOnline && (
        <div className="sp-auth-offline" style={{ marginBottom:20 }}>
          <span>⚡</span>
          <span>Start the backend to claim and view certificates.</span>
        </div>
      )}

      {/* Issued certificates */}
      {certs.length > 0 ? (
        <div className="certs-grid">
          {certs.map(cert => {
            const course = COURSES.find(c => c.id === cert.courseId);
            return (
              <div key={cert.id} className="cert-card" style={{ borderTopColor: course?.color ?? "var(--primary)" }}>
                <div className="cert-card-icon" style={{ background: course?.bg ?? "#EFF6FF" }}>
                  <span style={{ fontSize:32 }}>{course?.icon ?? "🎓"}</span>
                </div>
                <div className="cert-card-body">
                  <div className="cert-card-title">{cert.courseTitle}</div>
                  <div className="cert-card-no">{cert.certificateNumber}</div>
                  <div className="cert-card-date">Issued {new Date(cert.issuedAt).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric" })}</div>
                </div>
                <button className="cert-view-btn" onClick={() => setSelected(cert)}>View ↗</button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="sp-empty" style={{ paddingTop:40 }}>
          <div style={{ fontSize:56, marginBottom:16 }}>🎓</div>
          <div style={{ fontWeight:700, color:"var(--primary)", fontSize:18, marginBottom:8 }}>No certificates yet</div>
          <div style={{ color:"var(--muted)", fontSize:14 }}>Complete all lessons in a course to earn your certificate.</div>
        </div>
      )}

      {/* Certificate modal / print view */}
      {selected && (
        <div className="cert-modal-overlay" onClick={() => setSelected(null)}>
          <div className="cert-modal" onClick={e => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelected(null)}>✕</button>
            <div ref={printRef} className="certificate-doc" id="cert-print">
              <div className="cert-border-outer">
                <div className="cert-border-inner">
                  <div className="cert-header-logo">🎓 KM Technologies</div>
                  <div className="cert-header-sub">Build · Train · Deliver · Hyderabad</div>
                  <div className="cert-award">Certificate of Completion</div>
                  <div className="cert-presented">This is to certify that</div>
                  <div className="cert-student-name">{user?.name ?? "Student"}</div>
                  <div className="cert-completed-text">has successfully completed the course</div>
                  <div className="cert-course-title">{selected.courseTitle}</div>
                  <div className="cert-desc">with hands-on project-based training and demonstrated proficiency<br/>in the above technology through practical assessments.</div>
                  <div className="cert-footer">
                    <div className="cert-footer-col">
                      <div className="cert-sig-line" />
                      <div className="cert-sig-name">Khasim Meeravali</div>
                      <div className="cert-sig-role">Founder & Lead Trainer<br/>KM Technologies</div>
                    </div>
                    <div className="cert-footer-mid">
                      <div className="cert-seal">🏆</div>
                      <div className="cert-no-label">Certificate No.</div>
                      <div className="cert-no-val">{selected.certificateNumber}</div>
                      <div className="cert-date">{new Date(selected.issuedAt).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric" })}</div>
                    </div>
                    <div className="cert-footer-col cert-footer-right">
                      <div className="cert-sig-line" />
                      <div className="cert-sig-name">Microsoft Azure</div>
                      <div className="cert-sig-role">AZ-900 Certified Partner<br/>Cloud Deployment</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display:"flex", gap:12, justifyContent:"center", marginTop:16 }}>
              <button className="btn-primary" style={{ fontSize:13 }} onClick={printCert}>🖨 Print / Save as PDF</button>
              <button className="sp-back" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
