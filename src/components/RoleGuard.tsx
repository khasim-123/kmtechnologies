import type { ReactNode } from "react";
import { useNavigation } from "../context/Navigation";
import { getUser, isLoggedIn, ROLE_LABELS, type UserRole } from "../lib/auth";

interface Props {
  roles: UserRole[];
  children: ReactNode;
}

export function RoleGuard({ roles, children }: Props) {
  const { navigate } = useNavigation();
  const user = getUser();

  if (!isLoggedIn() || !user) {
    return (
      <div className="role-guard-wrap">
        <div className="role-guard-card">
          <div className="role-guard-icon">🔐</div>
          <h2 className="role-guard-title">Sign in required</h2>
          <p className="role-guard-sub">You need to be logged in to access this section.</p>
          <button className="btn-primary" style={{ fontSize:13 }} onClick={() => navigate("home")}>← Back to Home</button>
        </div>
      </div>
    );
  }

  if (!roles.includes(user.role as UserRole)) {
    const required = roles.map(r => ROLE_LABELS[r]?.label ?? r).join(" or ");
    const current  = ROLE_LABELS[user.role as UserRole];
    return (
      <div className="role-guard-wrap">
        <div className="role-guard-card">
          <div className="role-guard-icon">🚫</div>
          <h2 className="role-guard-title">Access Denied</h2>
          <p className="role-guard-sub">
            This section requires the <strong>{required}</strong> role.<br />
            Your account is: <span className="role-chip" style={{ background: current?.bg, color: current?.color }}>{current?.label ?? user.role}</span>
          </p>
          <p className="role-guard-contact">Contact your administrator to request a role upgrade.</p>
          <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="btn-primary" style={{ fontSize:13 }} onClick={() => navigate("home")}>← Back to Home</button>
            <button className="sp-back" onClick={() => navigate("student-portal")}>Student Portal</button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
