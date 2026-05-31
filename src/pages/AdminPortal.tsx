import { useState } from "react";
import { useNavigation } from "../context/Navigation";
import { ROLE_LABELS, type UserRole } from "../lib/auth";
import { AutomationCenter } from "../admin/AutomationCenter";
import { OperationsCenter } from "../admin/OperationsCenter";
import { RevenueCenter }    from "../admin/RevenueCenter";
import { CustomerSuccess }  from "../admin/CustomerSuccess";
import { PlatformHealth }   from "../admin/PlatformHealth";
import {
  LayoutDashboard, Zap, Calendar, IndianRupee, Heart,
  Activity, Users, ArrowLeft, BarChart3,
} from "lucide-react";

type AdminView = "overview" | "automation" | "operations" | "revenue" | "success" | "health" | "users" | "crm";

const NAV: { view: AdminView; icon: React.ReactNode; label: string; sub: string }[] = [
  { view:"overview",   icon:<LayoutDashboard size={15}/>, label:"Overview",           sub:"Platform at a glance" },
  { view:"revenue",    icon:<IndianRupee size={15}/>,     label:"Revenue Center",      sub:"Growth & upsells" },
  { view:"automation", icon:<Zap size={15}/>,             label:"Automation",          sub:"WhatsApp & email" },
  { view:"operations", icon:<Calendar size={15}/>,        label:"Operations",          sub:"Batches & certs" },
  { view:"success",    icon:<Heart size={15}/>,           label:"Customer Success",    sub:"NPS & health" },
  { view:"health",     icon:<Activity size={15}/>,        label:"Platform Health",     sub:"Audit & roadmap" },
  { view:"crm",        icon:<BarChart3 size={15}/>,       label:"CRM & Analytics",     sub:"Lead pipeline" },
  { view:"users",      icon:<Users size={15}/>,           label:"User Management",     sub:"Roles & access" },
];

export function AdminPortal() {
  const { navigate } = useNavigation();
  const [view, setView] = useState<AdminView>("overview");

  const renderContent = () => {
    switch (view) {
      case "automation":  return <AutomationCenter/>;
      case "operations":  return <OperationsCenter/>;
      case "revenue":     return <RevenueCenter/>;
      case "success":     return <CustomerSuccess/>;
      case "health":      return <PlatformHealth/>;
      case "crm":         return <div style={{ textAlign:"center", padding:"40px", color:"var(--muted)" }}><BarChart3 size={40} strokeWidth={1} style={{ marginBottom:12 }}/><div>Click "CRM & Analytics" in the sidebar or <button className="sp-link" onClick={()=>navigate("page-crm")}>Open Full CRM →</button></div></div>;
      case "users":       return <UserManagement/>;
      default:            return <AdminOverview setView={setView}/>;
    }
  };

  return (
    <div className="sp-shell">
      <aside className="sp-sidebar">
        <div className="sp-brand" role="button" tabIndex={0} onClick={()=>navigate("home")} onKeyDown={e=>e.key==="Enter"&&navigate("home")}>
          <span className="sp-brand-icon">⚙️</span>
          <div>
            <div className="sp-brand-name">Admin Portal</div>
            <div className="sp-brand-sub" style={{ color:"#F97316" }}>KM Technologies</div>
          </div>
        </div>
        <nav className="sp-nav">
          {NAV.map(n=>(
            <button key={n.view} className={`sp-nav-item${view===n.view?" active":""}`} onClick={()=>setView(n.view)}>
              <span className="sp-nav-icon">{n.icon}</span>
              <div style={{ textAlign:"left" }}>
                <div style={{ fontSize:12, fontWeight:700 }}>{n.label}</div>
                <div style={{ fontSize:10, opacity:.6, fontWeight:400 }}>{n.sub}</div>
              </div>
            </button>
          ))}
        </nav>
        <button className="sp-back-home" onClick={()=>navigate("home")}>
          <ArrowLeft size={14}/> Back to Website
        </button>
      </aside>
      <div className="sp-main">
        <div className="sp-content">{renderContent()}</div>
      </div>
    </div>
  );
}

function AdminOverview({ setView }: { setView: (v: AdminView) => void }) {
  const CARDS = [
    { view:"revenue"    as AdminView, icon:"💰", color:"#4F46E5", bg:"#EEF2FF",  title:"Revenue Center",   desc:"₹4.5L this month · 3 upsell opportunities",      cta:"View Revenue"     },
    { view:"automation" as AdminView, icon:"⚡", color:"#059669", bg:"#F0FDF4",  title:"Automation",       desc:"6 workflows · 641 WhatsApp sent · 34 converted",   cta:"Manage Workflows" },
    { view:"operations" as AdminView, icon:"📅", color:"#F97316", bg:"#FFF7ED",  title:"Operations",       desc:"4 active batches · 3 certs pending issuance",      cta:"View Batches"     },
    { view:"success"    as AdminView, icon:"❤️", color:"#EF4444", bg:"#FEF2F2",  title:"Customer Success", desc:"NPS 67 · 2 students at risk · 78 placed in 2026",  cta:"Review Health"    },
    { view:"health"     as AdminView, icon:"🏥", color:"#7C3AED", bg:"#F5F3FF",  title:"Platform Health",  desc:"62% complete · Payment & email still missing",     cta:"View Audit"       },
    { view:"crm"        as AdminView, icon:"📊", color:"#0EA5E9", bg:"#F0F9FF",  title:"CRM",              desc:"23 active leads · 7 demos scheduled this week",    cta:"Open CRM"         },
  ];
  return (
    <div className="crm-page">
      <div className="crm-header">
        <div><h1 className="sp-page-title">Admin Overview</h1><p className="sp-page-sub">KM Technologies platform command centre</p></div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
        {CARDS.map(c=>(
          <div key={c.view} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderTop:`3px solid ${c.color}`, borderRadius:14, padding:"20px", cursor:"pointer", transition:"all .25s" }}
            onClick={()=>setView(c.view)}
            onMouseEnter={e=>(e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.08)")}
            onMouseLeave={e=>(e.currentTarget.style.boxShadow="")}>
            <div style={{ fontSize:28, marginBottom:10 }}>{c.icon}</div>
            <div style={{ fontSize:14, fontWeight:800, color:"var(--primary)", marginBottom:5 }}>{c.title}</div>
            <div style={{ fontSize:12, color:"var(--muted)", lineHeight:1.6, marginBottom:12 }}>{c.desc}</div>
            <div style={{ fontSize:12, fontWeight:700, color:c.color }}>→ {c.cta}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UserManagement() {
  const [editingId, setEditingId] = useState<string|null>(null);
  const [newRole, setNewRole]     = useState("Student");

  const MOCK_USERS = [
    { id:"1", name:"Khasim Meeravali", email:"khasim@kmtech.com", role:"Admin", createdAt:"2026-01-01" },
    { id:"2", name:"KM Trainer",       email:"trainer@kmtech.com",role:"Faculty",createdAt:"2026-01-02" },
    { id:"3", name:"Test Student",     email:"test@km.com",       role:"Student",createdAt:"2026-05-31" },
  ];

  return (
    <div className="crm-page">
      <div className="crm-header">
        <div><h1 className="sp-page-title">User Management</h1><p className="sp-page-sub">{MOCK_USERS.length} registered accounts</p></div>
      </div>
      <div className="sp-problems-table">
        <div className="admin-users-header"><span>Name</span><span>Email</span><span>Role</span><span>Joined</span><span>Actions</span></div>
        {MOCK_USERS.map(u=>{
          const roleInfo = ROLE_LABELS[u.role as UserRole];
          return (
            <div key={u.id} className="admin-user-row">
              <div style={{ fontWeight:600, fontSize:13 }}>{u.name}</div>
              <div style={{ fontSize:12, color:"var(--muted)" }}>{u.email}</div>
              <div>
                {editingId===u.id ? (
                  <div style={{ display:"flex", gap:6 }}>
                    <select className="sp-re-input" style={{ padding:"4px 8px", fontSize:12, width:"auto" }} value={newRole} onChange={e=>setNewRole(e.target.value)}>
                      {(["Student","Faculty","CollegeAdmin","Admin"] as UserRole[]).map(r=>(
                        <option key={r} value={r}>{ROLE_LABELS[r].label}</option>
                      ))}
                    </select>
                    <button className="btn-primary" style={{ fontSize:11, padding:"4px 10px" }} onClick={()=>setEditingId(null)}>Save</button>
                  </div>
                ) : (
                  <span className="role-chip" style={{ background:roleInfo?.bg, color:roleInfo?.color }}>{roleInfo?.label ?? u.role}</span>
                )}
              </div>
              <div style={{ fontSize:11, color:"var(--muted)" }}>{u.createdAt}</div>
              <div>
                <button className="sp-link" style={{ fontSize:12 }} onClick={()=>{ setEditingId(u.id); setNewRole(u.role); }}>Edit Role</button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="admin-default-accounts">
        <h3>Default Seeded Accounts</h3>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead><tr style={{ background:"var(--bg)" }}>{["Email","Password","Role"].map(h=><th key={h} style={{ textAlign:"left", padding:"8px 12px", fontWeight:700, fontSize:11, textTransform:"uppercase", letterSpacing:".05em", color:"var(--muted)", borderBottom:"1px solid var(--border)" }}>{h}</th>)}</tr></thead>
          <tbody>
            {[["admin@kmtech.com","Admin@KMTech2026","Admin"],["trainer@kmtech.com","Trainer@KMTech2026","Trainer (Faculty)"]].map(([e,p,r])=>(
              <tr key={e} style={{ borderBottom:"1px solid var(--border)" }}>
                <td style={{ padding:"8px 12px", fontFamily:"monospace", color:"var(--primary)" }}>{e}</td>
                <td style={{ padding:"8px 12px", fontFamily:"monospace", color:"var(--muted)" }}>{p}</td>
                <td style={{ padding:"8px 12px" }}>{r}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ fontSize:12, color:"var(--muted)", marginTop:10 }}>⚠️ Change these passwords immediately in production.</p>
      </div>
    </div>
  );
}
