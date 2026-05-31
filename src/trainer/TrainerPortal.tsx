import { useState } from "react";
import { useNavigation } from "../context/Navigation";
import { getUser, isAdmin, ROLE_LABELS, type UserRole } from "../lib/auth";
import { TrainerDashboard }    from "./pages/TrainerDashboard";
import { StudentProgress }     from "./pages/StudentProgress";
import { AssignmentReviewer }  from "./pages/AssignmentReviewer";
import { CourseManager }       from "./pages/CourseManager";
import { CertificateManager }  from "./pages/CertificateManager";

type TrainerView = "dashboard" | "students" | "assignments" | "courses" | "certificates";

const NAV: { view: TrainerView; icon: string; label: string }[] = [
  { view:"dashboard",    icon:"📊", label:"Dashboard"        },
  { view:"students",     icon:"👥", label:"Student Analytics" },
  { view:"assignments",  icon:"📋", label:"Assignments"       },
  { view:"courses",      icon:"📚", label:"Course Manager"    },
  { view:"certificates", icon:"🎓", label:"Certificates"      },
];

export function TrainerPortal() {
  const { navigate } = useNavigation();
  const [view, setView] = useState<TrainerView>("dashboard");
  const user = getUser();

  const renderContent = () => {
    switch (view) {
      case "dashboard":    return <TrainerDashboard />;
      case "students":     return <StudentProgress />;
      case "assignments":  return <AssignmentReviewer />;
      case "courses":      return <CourseManager />;
      case "certificates": return <CertificateManager />;
    }
  };

  return (
    <div className="sp-shell">
      <aside className="sp-sidebar">
        <div className="sp-brand" onClick={() => navigate("home")} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && navigate("home")}>
          <span className="sp-brand-icon">🏫</span>
          <div>
            <div className="sp-brand-name">Trainer Portal</div>
            <div className="sp-brand-sub">KM Technologies</div>
          </div>
        </div>
        <nav className="sp-nav" aria-label="Trainer portal navigation">
          {NAV.map(n => (
            <button key={n.view} className={`sp-nav-item${view === n.view ? " active" : ""}`} onClick={() => setView(n.view)}>
              <span className="sp-nav-icon">{n.icon}</span>
              <span>{n.label}</span>
            </button>
          ))}
        </nav>
        {user && (() => {
          const r = ROLE_LABELS[user.role as UserRole];
          return <div style={{ padding:"8px 16px 4px" }}><span className="role-chip" style={{ background:r?.bg, color:r?.color }}>{r?.label ?? user.role}</span><span style={{ fontSize:11, color:"var(--muted)", marginLeft:6 }}>{user.name}</span></div>;
        })()}
        {isAdmin() && (
          <button className="sp-back-home" style={{ color:"#6D28D9", borderColor:"#6D28D9", margin:"0 8px 4px" }} onClick={() => navigate("admin-portal")}>
            ⚙️ Admin Panel →
          </button>
        )}
        <button className="sp-back-home" onClick={() => navigate("home")}>← Back to Website</button>
      </aside>
      <div className="sp-main">
        <div className="sp-content">{renderContent()}</div>
      </div>
    </div>
  );
}
