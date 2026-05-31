import { useState, useEffect } from "react";
import { trainerApi } from "../../lib/api";

type CertRow = { certificateNumber: string; courseTitle: string; issuedAt: string; studentName: string; studentEmail: string; };

export function CertificateManager() {
  const [certs, setCerts]   = useState<CertRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState("");

  useEffect(() => {
    trainerApi.certificates()
      .then(setCerts)
      .catch(() => setError("Start the backend to view certificate records."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = certs.filter(c =>
    c.studentName.toLowerCase().includes(search.toLowerCase()) ||
    c.certificateNumber.toLowerCase().includes(search.toLowerCase()) ||
    c.courseTitle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Certificate Manager</h1>
          <p className="sp-page-sub">{certs.length} certificates issued</p>
        </div>
      </div>

      {error && <div className="sp-auth-offline" style={{ marginBottom:20 }}><span>⚡</span><span>{error}</span></div>}

      <input className="sp-search" type="search" placeholder="Search by student name, cert number or course…"
        value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom:20 }} />

      {loading ? (
        <div style={{ color:"var(--muted)", fontSize:13 }}>Loading certificates…</div>
      ) : filtered.length === 0 ? (
        <div className="sp-empty" style={{ paddingTop:40 }}>
          <div style={{ fontSize:48, marginBottom:12 }}>🎓</div>
          <div style={{ fontWeight:700, color:"var(--primary)", marginBottom:6 }}>No certificates issued yet</div>
          <div style={{ fontSize:13, color:"var(--muted)" }}>Certificates are issued when students complete all lessons in a course.</div>
        </div>
      ) : (
        <div className="sp-problems-table">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1.5fr 140px", gap:12, padding:"12px 16px", background:"var(--bg)", borderBottom:"1px solid var(--border)", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:".06em", color:"var(--muted)" }}>
            <span>Student</span><span>Certificate #</span><span>Course</span><span>Issued</span>
          </div>
          {filtered.map((c, i) => (
            <div key={i} style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1.5fr 140px", gap:12, padding:"13px 16px", borderBottom:"1px solid var(--border)", alignItems:"center", fontSize:13 }}>
              <div>
                <div style={{ fontWeight:600, color:"var(--text)" }}>{c.studentName}</div>
                <div style={{ fontSize:11, color:"var(--muted)" }}>{c.studentEmail}</div>
              </div>
              <div style={{ fontFamily:"monospace", fontSize:12, color:"var(--primary)", fontWeight:700 }}>{c.certificateNumber}</div>
              <div style={{ fontSize:12, color:"var(--text)" }}>🎓 {c.courseTitle}</div>
              <div style={{ fontSize:11, color:"var(--muted)" }}>{new Date(c.issuedAt).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
