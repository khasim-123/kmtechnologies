import { useState } from "react";
import { Calendar, Users, Award, Clock, CheckCircle2, Plus, Download,
         GraduationCap, BookOpen, AlertCircle } from "lucide-react";

/* ─── Batch data ─── */
const BATCHES = [
  { id:"b1", course:".NET Full Stack",    tech:"⚡", start:"2026-06-10", end:"2026-09-10", time:"7 PM weekday", trainer:"Khasim Meeravali", enrolled:12, capacity:15, status:"upcoming",  color:"#1A3C6E" },
  { id:"b2", course:"Python Full Stack",  tech:"🐍", start:"2026-06-08", end:"2026-09-08", time:"10 AM weekend",trainer:"Khasim Meeravali", enrolled:9,  capacity:12, status:"upcoming",  color:"#B45309" },
  { id:"b3", course:".NET Full Stack",    tech:"⚡", start:"2026-04-01", end:"2026-07-01", time:"7 AM weekday", trainer:"Khasim Meeravali", enrolled:14, capacity:15, status:"active",    color:"#1A3C6E" },
  { id:"b4", course:"Java Full Stack",    tech:"☕", start:"2026-03-10", end:"2026-06-10", time:"9 AM weekend", trainer:"Khasim Meeravali", enrolled:11, capacity:12, status:"active",    color:"#166534" },
  { id:"b5", course:"DevOps & CI/CD",     tech:"🚀", start:"2026-01-15", end:"2026-03-15", time:"7 PM weekday", trainer:"Khasim Meeravali", enrolled:8,  capacity:10, status:"completed", color:"#6D28D9" },
];

const CERTS_PENDING = [
  { name:"Sai Priya Reddy",  course:".NET Full Stack",   progress:100, certNo:null },
  { name:"Rahul Kumar",      course:"Python Full Stack", progress:100, certNo:null },
  { name:"Ananya Singh",     course:"Java Full Stack",   progress:98,  certNo:null },
  { name:"Vikram Rao",       course:".NET Full Stack",   progress:100, certNo:"KMT-2026-000045" },
  { name:"Deepa Thomas",     course:"DevOps & CI/CD",    progress:100, certNo:"KMT-2026-000044" },
];

const STATUS_COLOR  = { upcoming:"#F97316", active:"#059669", completed:"#1A3C6E" };
const STATUS_BG     = { upcoming:"#FFF7ED", active:"#F0FDF4", completed:"#EFF6FF" };

export function OperationsCenter() {
  const [view, setView] = useState<"batches"|"attendance"|"certificates">("batches");
  const [issuingId, setIssuingId] = useState<string|null>(null);

  const issueCert = (name: string) => {
    setIssuingId(name);
    setTimeout(() => setIssuingId(null), 1500);
  };

  return (
    <div className="crm-page">
      <div className="crm-header">
        <div>
          <h1 className="sp-page-title">Operations Center</h1>
          <p className="sp-page-sub">Batch management · Attendance · Certificate automation</p>
        </div>
        <button className="hero2-btn-primary" style={{ fontSize:13 }}>
          <Plus size={15}/> New Batch
        </button>
      </div>

      {/* Sub-nav */}
      <div className="sp-filter-tabs" style={{ marginBottom:24 }}>
        <button className={`sp-filter-tab${view==="batches"?" active":""}`} onClick={()=>setView("batches")}><Calendar size={13}/> Batches ({BATCHES.length})</button>
        <button className={`sp-filter-tab${view==="attendance"?" active":""}`} onClick={()=>setView("attendance")}><Users size={13}/> Attendance</button>
        <button className={`sp-filter-tab${view==="certificates"?" active":""}`} onClick={()=>setView("certificates")}><Award size={13}/> Certificates</button>
      </div>

      {/* BATCHES */}
      {view === "batches" && (
        <>
          <div className="ops-batch-stats">
            {[
              ["Active Batches", BATCHES.filter(b=>b.status==="active").length, "#059669"],
              ["Upcoming",       BATCHES.filter(b=>b.status==="upcoming").length, "#F97316"],
              ["Total Students", BATCHES.reduce((s,b)=>s+b.enrolled,0), "#4F46E5"],
              ["Capacity Used",  Math.round(BATCHES.reduce((s,b)=>s+b.enrolled,0)/BATCHES.reduce((s,b)=>s+b.capacity,0)*100)+"%", "#B45309"],
            ].map(([label,val,color]) => (
              <div key={String(label)} className="ops-bs-card">
                <div className="ops-bs-num" style={{ color:String(color) }}>{val}</div>
                <div className="ops-bs-label">{label}</div>
              </div>
            ))}
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {BATCHES.map(b => {
              const pct = Math.round(b.enrolled/b.capacity*100);
              return (
                <div key={b.id} className="ops-batch-card" style={{ borderLeftColor:b.color }}>
                  <div className="ops-bc-left">
                    <div className="ops-bc-icon" style={{ background:`${b.color}15` }}>{b.tech}</div>
                    <div>
                      <div className="ops-bc-title">{b.course}</div>
                      <div className="ops-bc-meta">
                        <span><Clock size={11}/> {b.time}</span>
                        <span><GraduationCap size={11}/> {b.trainer}</span>
                        <span><BookOpen size={11}/> {b.start} → {b.end}</span>
                      </div>
                    </div>
                  </div>
                  <div className="ops-bc-right">
                    <span className="ops-status-chip" style={{ background:(STATUS_BG as any)[b.status], color:(STATUS_COLOR as any)[b.status] }}>
                      {b.status.charAt(0).toUpperCase()+b.status.slice(1)}
                    </span>
                    <div className="ops-bc-capacity">
                      <div className="ops-cap-label">{b.enrolled}/{b.capacity} seats</div>
                      <div className="ops-cap-bar">
                        <div className="ops-cap-fill" style={{ width:`${pct}%`, background:pct>=90?"#EF4444":b.color }}/>
                      </div>
                      {pct>=90 && <span className="ops-nearly-full"><AlertCircle size={11}/> Nearly full</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* ATTENDANCE */}
      {view === "attendance" && (
        <div>
          <div className="ops-att-header">
            <h3>Batch: .NET Full Stack · Active Batch (April 2026)</h3>
            <button className="lp-btn-ghost-dark" style={{ fontSize:12 }}><Download size={13}/> Export CSV</button>
          </div>
          <div className="ops-att-table">
            <div className="ops-att-thead">
              <span>Student</span>
              {["Jun 3","Jun 5","Jun 7","Jun 10","Jun 12","Jun 14","Jun 17","Jun 19"].map(d=><span key={d}>{d}</span>)}
              <span>%</span>
            </div>
            {[
              { name:"Priya S.",   att:[1,1,1,1,0,1,1,1] },
              { name:"Rahul M.",   att:[1,1,0,1,1,1,1,0] },
              { name:"Ananya K.",  att:[1,1,1,1,1,1,1,1] },
              { name:"Vikram R.",  att:[0,1,1,0,1,1,0,1] },
              { name:"Deepa T.",   att:[1,1,1,1,1,0,1,1] },
            ].map(s=>{
              const pct=Math.round(s.att.filter(Boolean).length/s.att.length*100);
              return (
                <div key={s.name} className="ops-att-row">
                  <span className="ops-att-name">{s.name}</span>
                  {s.att.map((a,i)=>(
                    <span key={i} className={`ops-att-cell${a?" present":" absent"}`}>{a?"✓":"✗"}</span>
                  ))}
                  <span className={`ops-att-pct${pct<75?" ops-att-low":""}`}>{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CERTIFICATES */}
      {view === "certificates" && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <div>
              <h3 style={{ color:"var(--primary)", marginBottom:4 }}>Certificate Queue</h3>
              <p style={{ fontSize:13, color:"var(--muted)" }}>{CERTS_PENDING.filter(c=>c.progress===100&&!c.certNo).length} pending issuance</p>
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {CERTS_PENDING.map(c => (
              <div key={c.name} className="ops-cert-row">
                <div className="ops-cert-avatar">{c.name.charAt(0)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:"var(--text)" }}>{c.name}</div>
                  <div style={{ fontSize:11, color:"var(--muted)" }}>{c.course}</div>
                </div>
                <div className="ops-cert-progress">
                  <div className="sp-cp-bar" style={{ width:80 }}>
                    <div className="sp-cp-bar-fill" style={{ width:`${c.progress}%`, background: c.progress===100?"var(--success)":"#F97316" }}/>
                  </div>
                  <span style={{ fontSize:11, color:c.progress===100?"var(--success)":"#F97316", fontWeight:700 }}>{c.progress}%</span>
                </div>
                {c.certNo ? (
                  <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"var(--success)", fontWeight:700 }}>
                    <CheckCircle2 size={14}/> {c.certNo}
                  </div>
                ) : c.progress===100 ? (
                  <button className="hero2-btn-primary" style={{ fontSize:11, padding:"7px 14px" }}
                    disabled={issuingId===c.name}
                    onClick={()=>issueCert(c.name)}>
                    {issuingId===c.name ? "Generating…" : <><Award size={12}/> Issue Certificate</>}
                  </button>
                ) : (
                  <span style={{ fontSize:11, color:"var(--muted)" }}>In progress</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
