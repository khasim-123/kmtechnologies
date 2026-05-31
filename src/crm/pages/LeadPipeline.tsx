import { useState } from "react";
import { Phone, Mail, MessageSquare, Plus, Search, ChevronRight, GraduationCap, Building2, Briefcase } from "lucide-react";

interface Lead {
  id: string; name: string; phone: string; email: string;
  type: "student" | "college" | "client"; interest: string;
  stage: string; score: number; assignedTo: string;
  lastActivity: string; notes: string; createdAt: string;
}

const STAGES = ["New Lead","Contacted","Demo Scheduled","Demo Done","Proposal Sent","Negotiation","Won","Lost"];

const MOCK_LEADS: Lead[] = [
  { id:"1",  name:"Priya Sharma",      phone:"+91 98765 43210", email:"priya@example.com",  type:"student", interest:".NET Full Stack",      stage:"New Lead",       score:85, assignedTo:"Khasim", lastActivity:"Just now",   notes:"Interested in weekend batch", createdAt:"2026-05-31" },
  { id:"2",  name:"Rahul Verma",       phone:"+91 87654 32109", email:"rahul@example.com",  type:"student", interest:"Python Full Stack",    stage:"Demo Scheduled", score:72, assignedTo:"Khasim", lastActivity:"2h ago",     notes:"Booked for June 5 demo",     createdAt:"2026-05-30" },
  { id:"3",  name:"JNTU Hyderabad",    phone:"+91 76543 21098", email:"principal@jntu.ac",  type:"college", interest:"CRT Training",         stage:"Contacted",      score:90, assignedTo:"Khasim", lastActivity:"Yesterday",  notes:"200 students, June batch",   createdAt:"2026-05-29" },
  { id:"4",  name:"TechStart Pvt Ltd", phone:"+91 65432 10987", email:"cto@techstart.com",  type:"client",  interest:"Web Application",      stage:"Proposal Sent",  score:95, assignedTo:"Khasim", lastActivity:"3d ago",     notes:"₹3L estimate sent, awaiting",createdAt:"2026-05-28" },
  { id:"5",  name:"Ananya Kumar",      phone:"+91 54321 09876", email:"ananya@example.com", type:"student", interest:"Java Full Stack",       stage:"Demo Done",      score:68, assignedTo:"Khasim", lastActivity:"4h ago",     notes:"Needs EMI option",           createdAt:"2026-05-27" },
  { id:"6",  name:"Vasavi College",    phone:"+91 43210 98765", email:"hod@vasavi.edu",     type:"college", interest:"Placement Drive",       stage:"Demo Scheduled", score:80, assignedTo:"Khasim", lastActivity:"5h ago",     notes:"300 students target",        createdAt:"2026-05-26" },
  { id:"7",  name:"RetailCo Systems",  phone:"+91 32109 87654", email:"pm@retailco.in",     type:"client",  interest:"Mobile App",           stage:"Negotiation",    score:88, assignedTo:"Khasim", lastActivity:"1d ago",     notes:"React Native, ₹5L budget",   createdAt:"2026-05-25" },
  { id:"8",  name:"Deepak Singh",      phone:"+91 21098 76543", email:"deepak@example.com", type:"student", interest:"DevOps & CI/CD",        stage:"Contacted",      score:60, assignedTo:"Khasim", lastActivity:"6h ago",     notes:"Working professional",       createdAt:"2026-05-24" },
  { id:"9",  name:"MedTech Startup",   phone:"+91 10987 65432", email:"founder@medtech.io", type:"client",  interest:"Enterprise System",    stage:"New Lead",       score:77, assignedTo:"Khasim", lastActivity:"30m ago",    notes:"Hospital management system", createdAt:"2026-05-31" },
  { id:"10", name:"Vignan University", phone:"+91 99876 54321", email:"cdc@vignan.ac.in",   type:"college", interest:"Technical Workshops",  stage:"New Lead",       score:82, assignedTo:"Khasim", lastActivity:"1h ago",     notes:"500 students, all branches", createdAt:"2026-05-31" },
  { id:"11", name:"Sai Priya",         phone:"+91 88765 43210", email:"sai@example.com",    type:"student", interest:".NET Full Stack",       stage:"Won",            score:95, assignedTo:"Khasim", lastActivity:"Last week",  notes:"Enrolled, batch starts Jun", createdAt:"2026-05-20" },
  { id:"12", name:"LegalTech Co",      phone:"+91 77654 32109", email:"md@legaltech.in",    type:"client",  interest:"Web Application",      stage:"Won",            score:98, assignedTo:"Khasim", lastActivity:"Last month", notes:"COMS system delivered",      createdAt:"2026-04-15" },
];

const TYPE_ICON: Record<string,React.ReactNode> = {
  student: <GraduationCap size={13}/>,
  college: <Building2 size={13}/>,
  client:  <Briefcase size={13}/>,
};
const TYPE_COLOR: Record<string,string> = { student:"#4F46E5", college:"#0EA5E9", client:"#F97316" };
const SCORE_COLOR = (s:number) => s>=80 ? "#059669" : s>=60 ? "#F97316" : "#EF4444";
const STAGE_COLOR: Record<string,string> = {
  "New Lead":"#64748B", "Contacted":"#0EA5E9", "Demo Scheduled":"#7C3AED",
  "Demo Done":"#F97316", "Proposal Sent":"#1A3C6E", "Negotiation":"#B45309",
  "Won":"#059669", "Lost":"#EF4444",
};

export function LeadPipeline({ filter }: { filter: string }) {
  const [search, setSearch] = useState("");
  const [activeStage, setActiveStage] = useState<string|null>(null);
  const [selected, setSelected] = useState<Lead|null>(null);

  const leads = MOCK_LEADS.filter(l => {
    if (filter !== "all" && l.type !== filter.replace("s","")) return false;
    if (activeStage && l.stage !== activeStage) return false;
    if (search && !l.name.toLowerCase().includes(search.toLowerCase()) && !l.interest.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stageCounts = STAGES.reduce<Record<string,number>>((acc, s) => {
    acc[s] = MOCK_LEADS.filter(l => l.stage===s && (filter==="all"||l.type===filter.replace("s",""))).length;
    return acc;
  }, {});

  return (
    <div className="crm-page">
      <div className="crm-header">
        <div>
          <h1 className="sp-page-title">Lead Pipeline</h1>
          <p className="sp-page-sub">{leads.length} leads · {MOCK_LEADS.filter(l=>l.stage==="Won").length} won · {MOCK_LEADS.filter(l=>l.stage==="New Lead").length} new</p>
        </div>
        <button className="hero2-btn-primary" style={{ fontSize:13 }}>
          <Plus size={15}/> Add Lead
        </button>
      </div>

      {/* Stage filter tabs */}
      <div className="crm-stages">
        <button className={`crm-stage-tab${!activeStage?" active":""}`} onClick={()=>setActiveStage(null)}>All ({MOCK_LEADS.filter(l=>filter==="all"||l.type===filter.replace("s","")).length})</button>
        {STAGES.map(s => (
          <button key={s} className={`crm-stage-tab${activeStage===s?" active":""}`} onClick={()=>setActiveStage(activeStage===s?null:s)}
            style={{ ["--sc" as string]: STAGE_COLOR[s] }}>
            <span className="crm-stage-dot" style={{ background:STAGE_COLOR[s] }}/>
            {s} ({stageCounts[s]||0})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="crm-search-wrap">
        <Search size={14} className="crm-search-icon"/>
        <input className="crm-search" type="search" placeholder="Search leads by name or interest…" value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>

      {/* Lead cards */}
      <div className="crm-leads-list">
        {leads.map(lead => (
          <div key={lead.id} className="crm-lead-card" onClick={()=>setSelected(lead)}>
            <div className="crm-lc-avatar" style={{ background:`${TYPE_COLOR[lead.type]}20`, color:TYPE_COLOR[lead.type] }}>
              {lead.name.charAt(0)}
            </div>
            <div className="crm-lc-body">
              <div className="crm-lc-name">{lead.name}</div>
              <div className="crm-lc-interest">{TYPE_ICON[lead.type]} {lead.interest}</div>
            </div>
            <div className="crm-lc-stage">
              <span className="crm-stage-chip" style={{ background:`${STAGE_COLOR[lead.stage]}20`, color:STAGE_COLOR[lead.stage] }}>{lead.stage}</span>
            </div>
            <div className="crm-lc-score">
              <div className="crm-score-dots">
                {[1,2,3,4,5].map(i=>(
                  <div key={i} className="crm-dot" style={{ background: i <= Math.round(lead.score/20) ? SCORE_COLOR(lead.score) : "#E2E8F0" }}/>
                ))}
              </div>
              <span style={{ fontSize:10, color:SCORE_COLOR(lead.score), fontWeight:700 }}>{lead.score}</span>
            </div>
            <div className="crm-lc-time">{lead.lastActivity}</div>
            <div className="crm-lc-actions">
              <button className="crm-action-btn" title="Call" onClick={e=>{e.stopPropagation();window.open(`tel:${lead.phone}`)}}><Phone size={13}/></button>
              <button className="crm-action-btn" title="WhatsApp" onClick={e=>{e.stopPropagation();window.open(`https://wa.me/${lead.phone.replace(/\s/g,"").replace("+","")}`,"_blank","noopener")}}><MessageSquare size={13}/></button>
              <button className="crm-action-btn" title="Email" onClick={e=>{e.stopPropagation();window.open(`mailto:${lead.email}`)}}><Mail size={13}/></button>
            </div>
            <ChevronRight size={14} style={{ color:"var(--muted)" }}/>
          </div>
        ))}
        {leads.length === 0 && (
          <div style={{ textAlign:"center", padding:"40px", color:"var(--muted)" }}>No leads match your filter.</div>
        )}
      </div>

      {/* Lead detail slide-over */}
      {selected && (
        <div className="crm-detail-overlay" onClick={()=>setSelected(null)}>
          <div className="crm-detail-panel" onClick={e=>e.stopPropagation()}>
            <button className="bm-close" onClick={()=>setSelected(null)}>✕</button>
            <div className="crm-detail-header">
              <div className="crm-detail-avatar" style={{ background:`${TYPE_COLOR[selected.type]}20`, color:TYPE_COLOR[selected.type] }}>
                {selected.name.charAt(0)}
              </div>
              <div>
                <h3 className="crm-detail-name">{selected.name}</h3>
                <div className="crm-detail-type">{TYPE_ICON[selected.type]} {selected.type.charAt(0).toUpperCase()+selected.type.slice(1)} Lead</div>
              </div>
              <span className="crm-stage-chip" style={{ marginLeft:"auto", background:`${STAGE_COLOR[selected.stage]}20`, color:STAGE_COLOR[selected.stage] }}>{selected.stage}</span>
            </div>
            <div className="crm-detail-grid">
              <div><label>Interest</label><div>{selected.interest}</div></div>
              <div><label>Score</label><div style={{ color:SCORE_COLOR(selected.score), fontWeight:700 }}>{selected.score}/100</div></div>
              <div><label>Phone</label><a href={`tel:${selected.phone}`}>{selected.phone}</a></div>
              <div><label>Email</label><a href={`mailto:${selected.email}`}>{selected.email}</a></div>
              <div><label>Assigned To</label><div>{selected.assignedTo}</div></div>
              <div><label>Created</label><div>{selected.createdAt}</div></div>
            </div>
            <div className="crm-detail-notes">
              <label>Notes</label>
              <div className="crm-notes-text">{selected.notes}</div>
            </div>
            <div className="crm-detail-stage-change">
              <label>Move to Stage</label>
              <div className="crm-stage-buttons">
                {STAGES.map(s => (
                  <button key={s} className="crm-stage-move-btn" style={{ borderColor:STAGE_COLOR[s], color:STAGE_COLOR[s], background: selected.stage===s ? `${STAGE_COLOR[s]}15` : "" }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display:"flex", gap:10, marginTop:20 }}>
              <button className="hero2-btn-primary" style={{ flex:1, justifyContent:"center", fontSize:13 }} onClick={()=>window.open(`https://wa.me/${selected.phone.replace(/\s/g,"").replace("+","")}?text=Hi ${selected.name}`, "_blank","noopener")}>
                <MessageSquare size={14}/> WhatsApp
              </button>
              <button className="lp-btn-ghost-dark" style={{ flex:1, justifyContent:"center" }}>
                <Phone size={14}/> Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
