import { useState } from "react";
import { useToast } from "../../components/Toast";

interface ResumeData {
  name: string; role: string; phone: string; email: string; location: string; linkedin: string;
  objective: string;
  skills: string[];
  education: { degree: string; college: string; year: string; cgpa: string }[];
  experience: { role: string; company: string; duration: string; points: string[] }[];
  projects: { name: string; tech: string; description: string }[];
  certifications: string[];
}

const INIT: ResumeData = {
  name: "Your Name", role: ".NET Full Stack Developer",
  phone: "+91 XXXXX XXXXX", email: "your@email.com", location: "Hyderabad, Telangana", linkedin: "linkedin.com/in/yourname",
  objective: "Motivated Full Stack Developer with hands-on experience in .NET Core, React and Azure. Seeking opportunities to build enterprise-grade solutions.",
  skills: ["C#", "ASP.NET Core", "React.js", "SQL Server", "Azure", "Docker", "Git", "REST APIs"],
  education: [{ degree: "B.Tech Computer Science", college: "XYZ Engineering College", year: "2024", cgpa: "8.2 CGPA" }],
  experience: [],
  projects: [
    { name: "Legal Management System", tech: "ASP.NET Core 8, React, Azure SQL", description: "Automated client intake, document generation and e-signature workflows. Reduced manual effort by 90%." },
  ],
  certifications: ["Microsoft Azure Fundamentals (AZ-900)", "KM Technologies .NET Full Stack Certificate"],
};

export function ResumeBuilder() {
  const [data, setData] = useState<ResumeData>(() => {
    try { return { ...INIT, ...JSON.parse(localStorage.getItem("km-resume") ?? "{}") }; } catch { return INIT; }
  });
  const [newSkill, setNewSkill] = useState("");
  const toast = useToast();

  const save = (d: ResumeData) => {
    setData(d);
    try { localStorage.setItem("km-resume", JSON.stringify(d)); } catch {}
  };
  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Resume Builder</h1>
          <p className="sp-page-sub">Click any section to edit. Your resume updates live.</p>
        </div>
        <button className="btn-primary" style={{ fontSize:13 }} onClick={() => toast("PDF export requires backend integration. Coming soon!", "info")}>
          Download PDF ↓
        </button>
      </div>

      <div className="sp-resume-layout">
        {/* PREVIEW */}
        <div className="sp-resume-preview">
          <div className="resume-doc">
            {/* Header */}
            <div className="resume-header">
              <div className="resume-name">{data.name}</div>
              <div className="resume-role">{data.role}</div>
              <div className="resume-contact">
                <span>📞 {data.phone}</span>
                <span>✉️ {data.email}</span>
                <span>📍 {data.location}</span>
                <span>🔗 {data.linkedin}</span>
              </div>
            </div>
            {/* Objective */}
            <div className="resume-section"><div className="resume-section-title">Objective</div><p className="resume-text">{data.objective}</p></div>
            {/* Skills */}
            <div className="resume-section">
              <div className="resume-section-title">Technical Skills</div>
              <div className="resume-skills">{data.skills.map(s => <span key={s} className="resume-skill-chip">{s}</span>)}</div>
            </div>
            {/* Education */}
            <div className="resume-section">
              <div className="resume-section-title">Education</div>
              {data.education.map((e, i) => (
                <div key={i} className="resume-edu-item">
                  <div className="resume-edu-degree">{e.degree}</div>
                  <div className="resume-edu-meta">{e.college} | {e.year} | {e.cgpa}</div>
                </div>
              ))}
            </div>
            {/* Projects */}
            {data.projects.length > 0 && (
              <div className="resume-section">
                <div className="resume-section-title">Projects</div>
                {data.projects.map((p, i) => (
                  <div key={i} className="resume-proj-item">
                    <div className="resume-proj-name">{p.name} <span className="resume-proj-tech">({p.tech})</span></div>
                    <p className="resume-text">{p.description}</p>
                  </div>
                ))}
              </div>
            )}
            {/* Certifications */}
            {data.certifications.length > 0 && (
              <div className="resume-section">
                <div className="resume-section-title">Certifications</div>
                {data.certifications.map((c, i) => <div key={i} className="resume-cert">✓ {c}</div>)}
              </div>
            )}
          </div>
        </div>

        {/* EDITOR */}
        <div className="sp-resume-editor">
          <div className="sp-re-section">
            <div className="sp-re-label">Personal Info</div>
            {(["name","role","phone","email","location","linkedin"] as (keyof ResumeData)[]).map(k => (
              <div key={k} className="sp-re-field">
                <label className="sp-re-field-label">{k.charAt(0).toUpperCase() + k.slice(1)}</label>
                <input className="sp-re-input" value={data[k] as string} onChange={e => save({ ...data, [k]: e.target.value })} />
              </div>
            ))}
          </div>
          <div className="sp-re-section">
            <div className="sp-re-label">Objective</div>
            <textarea className="sp-re-input" rows={4} value={data.objective} onChange={e => save({ ...data, objective: e.target.value })} />
          </div>
          <div className="sp-re-section">
            <div className="sp-re-label">Skills</div>
            <div className="sp-re-chips">
              {data.skills.map(s => (
                <div key={s} className="sp-re-chip">
                  {s}
                  <button onClick={() => save({ ...data, skills: data.skills.filter(x => x !== s) })} aria-label={`Remove ${s}`}>×</button>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:8, marginTop:8 }}>
              <input className="sp-re-input" placeholder="Add skill…" value={newSkill} onChange={e => setNewSkill(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && newSkill.trim()) { save({ ...data, skills: [...data.skills, newSkill.trim()] }); setNewSkill(""); } }} style={{ flex:1 }} />
              <button className="btn-primary" style={{ fontSize:12, padding:"8px 14px" }} onClick={() => { if (newSkill.trim()) { save({ ...data, skills: [...data.skills, newSkill.trim()] }); setNewSkill(""); } }}>Add</button>
            </div>
          </div>
          <div className="sp-re-section">
            <div className="sp-re-label">Education</div>
            {data.education.map((edu, i) => (
              <div key={i} className="sp-re-group">
                {(["degree","college","year","cgpa"] as (keyof typeof edu)[]).map(k => (
                  <input key={k} className="sp-re-input" placeholder={k} value={edu[k]} style={{ marginBottom:6 }} onChange={e => { const ed = [...data.education]; ed[i] = { ...ed[i], [k]: e.target.value }; save({ ...data, education: ed }); }} />
                ))}
              </div>
            ))}
          </div>
          <div className="sp-re-section">
            <div className="sp-re-label">Projects</div>
            {data.projects.map((proj, i) => (
              <div key={i} className="sp-re-group">
                <input className="sp-re-input" placeholder="Project name" value={proj.name} style={{ marginBottom:6 }} onChange={e => { const pr = [...data.projects]; pr[i] = { ...pr[i], name: e.target.value }; save({ ...data, projects: pr }); }} />
                <input className="sp-re-input" placeholder="Technologies" value={proj.tech} style={{ marginBottom:6 }} onChange={e => { const pr = [...data.projects]; pr[i] = { ...pr[i], tech: e.target.value }; save({ ...data, projects: pr }); }} />
                <textarea className="sp-re-input" rows={2} placeholder="Description" value={proj.description} onChange={e => { const pr = [...data.projects]; pr[i] = { ...pr[i], description: e.target.value }; save({ ...data, projects: pr }); }} />
              </div>
            ))}
            <button className="sp-link" style={{ marginTop:8, fontSize:13 }} onClick={() => save({ ...data, projects: [...data.projects, { name:"", tech:"", description:"" }] })}>+ Add Project</button>
          </div>
          <div className="sp-re-section">
            <div className="sp-re-label">Certifications</div>
            {data.certifications.map((c, i) => (
              <div key={i} style={{ display:"flex", gap:8, marginBottom:6 }}>
                <input className="sp-re-input" value={c} style={{ flex:1 }} onChange={e => { const certs = [...data.certifications]; certs[i] = e.target.value; save({ ...data, certifications: certs }); }} />
                <button onClick={() => save({ ...data, certifications: data.certifications.filter((_, j) => j !== i) })} style={{ background:"none", border:"none", cursor:"pointer", color:"#EF4444" }}>✕</button>
              </div>
            ))}
            <button className="sp-link" style={{ marginTop:4, fontSize:13 }} onClick={() => save({ ...data, certifications: [...data.certifications, ""] })}>+ Add Certification</button>
          </div>
        </div>
      </div>
    </div>
  );
}

