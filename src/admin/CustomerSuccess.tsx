import { useState } from "react";
import { Heart, TrendingUp, AlertTriangle, CheckCircle2, Star, MessageSquare,
         GraduationCap, Building2, Briefcase } from "lucide-react";

const STUDENTS_AT_RISK = [
  { name:"Rahul Kumar",    course:".NET Full Stack",   attendance:62, progress:45, lastLogin:"5 days ago", risk:"high"   },
  { name:"Vikram S.",      course:"Java Full Stack",   attendance:71, progress:58, lastLogin:"3 days ago", risk:"medium" },
  { name:"Ananya K.",      course:"Python Full Stack", attendance:85, progress:78, lastLogin:"Today",      risk:"low"    },
  { name:"Deepa Thomas",   course:".NET Full Stack",   attendance:91, progress:92, lastLogin:"Today",      risk:"none"   },
  { name:"Sanjay N.",      course:"DevOps & CI/CD",    attendance:55, progress:32, lastLogin:"8 days ago", risk:"high"   },
];

const NPS_DATA = [
  { score:9,  name:"Priya S.",   comment:"Excellent training! Got placed at TCS within 2 months.",     type:"student" },
  { score:10, name:"Dr. Suresh", comment:"Our placement rate went from 45% to 71%. Excellent team.",   type:"college" },
  { score:8,  name:"Ananya K.",  comment:"Great content, could have more coding exercises.",            type:"student" },
  { score:9,  name:"TechStart",  comment:"Delivered exactly as promised. Will hire again.",            type:"client"  },
  { score:7,  name:"Rahul M.",   comment:"Good course but the portal could be faster.",               type:"student" },
  { score:10, name:"Vasavi CDC", comment:"Best placement partner we've worked with in 5 years.",       type:"college" },
];

const RISK_COLOR = { high:"#EF4444", medium:"#F97316", low:"#059669", none:"#4F46E5" };
const RISK_BG    = { high:"#FEF2F2", medium:"#FFF7ED", low:"#F0FDF4", none:"#EEF2FF" };

const promoters  = NPS_DATA.filter(n=>n.score>=9).length;
const passives   = NPS_DATA.filter(n=>n.score>=7&&n.score<9).length;
const detractors = NPS_DATA.filter(n=>n.score<7).length;
const npsScore   = Math.round(((promoters-detractors)/NPS_DATA.length)*100);

export function CustomerSuccess() {
  const [view, setView] = useState<"health"|"nps"|"milestones">("health");

  return (
    <div className="crm-page">
      <div className="crm-header">
        <div>
          <h1 className="sp-page-title">Customer Success</h1>
          <p className="sp-page-sub">Student health · NPS · Retention · Milestones</p>
        </div>
      </div>

      {/* NPS Banner */}
      <div className="cs-nps-banner">
        <div className="cs-nps-score">
          <div className="cs-nps-num" style={{ color: npsScore>=50?"#059669":npsScore>=0?"#F97316":"#EF4444" }}>{npsScore}</div>
          <div className="cs-nps-label">Net Promoter Score</div>
        </div>
        <div className="cs-nps-breakdown">
          <div className="cs-nps-segment" style={{ background:"#F0FDF4" }}>
            <div style={{ color:"#059669", fontFamily:"var(--font-display)", fontSize:24, fontWeight:800 }}>{promoters}</div>
            <div style={{ fontSize:10, fontWeight:700, color:"#166534", textTransform:"uppercase" }}>Promoters (9–10)</div>
          </div>
          <div className="cs-nps-segment" style={{ background:"#FFFBEB" }}>
            <div style={{ color:"#F97316", fontFamily:"var(--font-display)", fontSize:24, fontWeight:800 }}>{passives}</div>
            <div style={{ fontSize:10, fontWeight:700, color:"#92400E", textTransform:"uppercase" }}>Passives (7–8)</div>
          </div>
          <div className="cs-nps-segment" style={{ background:"#FEF2F2" }}>
            <div style={{ color:"#EF4444", fontFamily:"var(--font-display)", fontSize:24, fontWeight:800 }}>{detractors}</div>
            <div style={{ fontSize:10, fontWeight:700, color:"#991B1B", textTransform:"uppercase" }}>Detractors (0–6)</div>
          </div>
        </div>
        <div className="cs-nps-action">
          <div style={{ fontSize:13, fontWeight:700, color:"var(--primary)", marginBottom:6 }}>
            {npsScore>=50 ? "World-class NPS. Focus on referrals." : "Good NPS. Address detractors first."}
          </div>
          <button className="lp-btn-ghost-dark" style={{ fontSize:12 }}>
            <MessageSquare size={13}/> Send NPS Survey
          </button>
        </div>
      </div>

      {/* Sub-nav */}
      <div className="sp-filter-tabs" style={{ marginBottom:24 }}>
        <button className={`sp-filter-tab${view==="health"?" active":""}`} onClick={()=>setView("health")}><Heart size={13}/> Student Health</button>
        <button className={`sp-filter-tab${view==="nps"?" active":""}`} onClick={()=>setView("nps")}><Star size={13}/> NPS Feedback</button>
        <button className={`sp-filter-tab${view==="milestones"?" active":""}`} onClick={()=>setView("milestones")}><TrendingUp size={13}/> Success Milestones</button>
      </div>

      {/* HEALTH */}
      {view==="health" && (
        <div>
          <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
            {[
              { label:"At Risk",    count:STUDENTS_AT_RISK.filter(s=>s.risk==="high").length,   color:"#EF4444" },
              { label:"Watch",      count:STUDENTS_AT_RISK.filter(s=>s.risk==="medium").length, color:"#F97316" },
              { label:"On Track",   count:STUDENTS_AT_RISK.filter(s=>s.risk==="low").length,    color:"#059669" },
              { label:"Excellent",  count:STUDENTS_AT_RISK.filter(s=>s.risk==="none").length,   color:"#4F46E5" },
            ].map(s=>(
              <div key={s.label} style={{ background:`${s.color}10`, border:`1px solid ${s.color}30`, borderRadius:10, padding:"10px 16px", display:"flex", gap:10, alignItems:"center" }}>
                <div style={{ fontFamily:"var(--font-display)", fontSize:22, fontWeight:800, color:s.color }}>{s.count}</div>
                <div style={{ fontSize:12, fontWeight:700, color:s.color }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {STUDENTS_AT_RISK.map(s=>(
              <div key={s.name} className="cs-student-row">
                <div className="cs-st-avatar" style={{ background:`${(RISK_COLOR as any)[s.risk]}20`, color:(RISK_COLOR as any)[s.risk] }}>
                  {s.name.charAt(0)}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:"var(--text)" }}>{s.name}</div>
                  <div style={{ fontSize:11, color:"var(--muted)" }}>{s.course} · Last active: {s.lastLogin}</div>
                </div>
                <div className="cs-health-metrics">
                  <div className="cs-metric">
                    <div style={{ fontSize:10, color:"var(--muted)", fontWeight:600 }}>Attendance</div>
                    <div style={{ fontWeight:800, fontSize:13, color: s.attendance<70?"#EF4444":s.attendance<80?"#F97316":"#059669" }}>{s.attendance}%</div>
                  </div>
                  <div className="cs-metric">
                    <div style={{ fontSize:10, color:"var(--muted)", fontWeight:600 }}>Progress</div>
                    <div style={{ fontWeight:800, fontSize:13, color: s.progress<50?"#EF4444":s.progress<75?"#F97316":"#059669" }}>{s.progress}%</div>
                  </div>
                </div>
                <span className="ops-status-chip" style={{ background:(RISK_BG as any)[s.risk], color:(RISK_COLOR as any)[s.risk] }}>
                  {s.risk==="high"?<><AlertTriangle size={11}/> At Risk</>:
                   s.risk==="medium"?<><AlertTriangle size={11}/> Watch</>:
                   s.risk==="low"?<><CheckCircle2 size={11}/> On Track</>:
                   <><Star size={11}/> Excellent</>}
                </span>
                {(s.risk==="high"||s.risk==="medium") && (
                  <button className="crm-action-btn" title="Send WhatsApp check-in">
                    <MessageSquare size={13}/>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NPS FEEDBACK */}
      {view==="nps" && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
          {NPS_DATA.map((n,i)=>{
            const typeIcon = n.type==="student"?<GraduationCap size={12}/>:n.type==="college"?<Building2 size={12}/>:<Briefcase size={12}/>;
            const scoreColor = n.score>=9?"#059669":n.score>=7?"#F97316":"#EF4444";
            return (
              <div key={i} className="cs-nps-card">
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:6, fontWeight:700, fontSize:13, color:"var(--text)" }}>
                    {typeIcon} {n.name}
                  </div>
                  <div style={{ display:"flex", gap:2 }}>
                    {[...Array(n.score)].map((_,j)=><Star key={j} size={12} fill={scoreColor} color={scoreColor}/>)}
                  </div>
                </div>
                <p style={{ fontSize:13, color:"var(--text)", lineHeight:1.65, fontStyle:"italic" }}>"{n.comment}"</p>
                <div style={{ fontSize:10, color:"var(--muted)", marginTop:8, fontWeight:600, textTransform:"uppercase" }}>
                  {n.type} · Score: {n.score}/10
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MILESTONES */}
      {view==="milestones" && (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {[
            { icon:"🎓", milestone:"500 students trained",        achieved:true,  progress:100, target:"500",  current:"513"   },
            { icon:"💼", milestone:"100 students placed in 2026", achieved:false, progress:78,  target:"100",  current:"78"    },
            { icon:"🏫", milestone:"25 college partnerships",    achieved:false, progress:80,  target:"25",   current:"20"    },
            { icon:"⚡", milestone:"₹10L monthly revenue",        achieved:false, progress:45,  target:"₹10L", current:"₹4.5L" },
            { icon:"🌟", milestone:"50 Google Reviews",           achieved:false, progress:36,  target:"50",   current:"18"    },
            { icon:"🏆", milestone:"NPS score ≥ 70",              achieved:false, progress:npsScore,target:"70",current:`${npsScore}` },
          ].map(m=>(
            <div key={m.milestone} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:12, padding:"16px 18px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, fontSize:14, fontWeight:700, color:"var(--text)" }}>
                  <span style={{ fontSize:22 }}>{m.icon}</span> {m.milestone}
                </div>
                {m.achieved ? (
                  <CheckCircle2 size={18} style={{ color:"var(--success)" }}/>
                ) : (
                  <span style={{ fontSize:13, fontWeight:800, color:"var(--primary)" }}>{m.current} / {m.target}</span>
                )}
              </div>
              <div className="sp-cp-bar">
                <div className="sp-cp-bar-fill" style={{ width:`${m.progress}%`, background:m.achieved?"var(--success)":m.progress>=75?"#4F46E5":m.progress>=50?"#F97316":"#EF4444" }}/>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
