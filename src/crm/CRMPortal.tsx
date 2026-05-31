import { useState } from "react";
import { useNavigation } from "../context/Navigation";
import { LeadPipeline }  from "./pages/LeadPipeline";
import { CRMAnalytics }  from "./pages/CRMAnalytics";
import {
  LayoutDashboard, BarChart3, Calendar,
  GraduationCap, Building2, Briefcase, ArrowLeft,
} from "lucide-react";

type CRMView = "pipeline" | "students" | "colleges" | "clients" | "analytics" | "calendar";

const NAV: { view: CRMView; icon: React.ReactNode; label: string; badge?: string }[] = [
  { view:"pipeline",  icon:<LayoutDashboard size={16}/>, label:"Lead Pipeline" },
  { view:"students",  icon:<GraduationCap size={16}/>,   label:"Student Leads",  badge:"12" },
  { view:"colleges",  icon:<Building2 size={16}/>,       label:"College Leads",  badge:"4" },
  { view:"clients",   icon:<Briefcase size={16}/>,       label:"Client Leads",   badge:"7" },
  { view:"analytics", icon:<BarChart3 size={16}/>,       label:"Analytics" },
  { view:"calendar",  icon:<Calendar size={16}/>,        label:"Meetings" },
];

export function CRMPortal() {
  const { navigate } = useNavigation();
  const [view, setView] = useState<CRMView>("pipeline");

  const renderContent = () => {
    if (view === "analytics") return <CRMAnalytics />;
    if (view === "pipeline" || view === "students" || view === "colleges" || view === "clients") {
      return <LeadPipeline filter={view === "pipeline" ? "all" : view} />;
    }
    return (
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:400, color:"var(--muted)", flexDirection:"column", gap:12 }}>
        <Calendar size={48} strokeWidth={1}/>
        <div style={{ fontWeight:700, fontSize:16 }}>Coming Soon</div>
        <div style={{ fontSize:13 }}>This section is under development</div>
      </div>
    );
  };

  return (
    <div className="sp-shell">
      <aside className="sp-sidebar">
        <div className="sp-brand" onClick={() => navigate("admin-portal")} role="button" tabIndex={0} onKeyDown={e=>e.key==="Enter"&&navigate("admin-portal")}>
          <span className="sp-brand-icon">📊</span>
          <div>
            <div className="sp-brand-name">KM CRM</div>
            <div className="sp-brand-sub" style={{ color:"#F97316" }}>Lead Management</div>
          </div>
        </div>
        <nav className="sp-nav">
          {NAV.map(n => (
            <button key={n.view} className={`sp-nav-item${view===n.view?" active":""}`} onClick={()=>setView(n.view)}>
              <span className="sp-nav-icon">{n.icon}</span>
              <span style={{ flex:1 }}>{n.label}</span>
              {n.badge && <span className="crm-badge">{n.badge}</span>}
            </button>
          ))}
        </nav>
        <button className="sp-back-home" onClick={()=>navigate("admin-portal")}>
          <ArrowLeft size={14}/> Back to Admin
        </button>
      </aside>
      <div className="sp-main">
        <div className="sp-content">{renderContent()}</div>
      </div>
    </div>
  );
}
