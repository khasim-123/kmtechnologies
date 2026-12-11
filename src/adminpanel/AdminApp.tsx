import { useEffect, useState, type ReactNode } from "react";
import {
  LayoutDashboard, Inbox, Briefcase, FolderKanban, GraduationCap, FileText,
  IndianRupee, Receipt, Settings, LogOut, ExternalLink,
} from "lucide-react";
import "./admin.css";
import { api, API_BASE, LOGOUT_EVENT, session } from "./api";
import { Dashboard } from "./Dashboard";
import { ClientsPage, ExpensesPage, InvoicesPage, LeadsPage, PaymentsPage, ProjectsPage, StudentsPage } from "./pages";
import { SettingsPage } from "./Settings";
import { ErrorNote } from "./ui";

export type View = "dashboard" | "leads" | "clients" | "projects" | "students" | "invoices" | "payments" | "expenses" | "settings";

const NAV: { view: View; label: string; icon: ReactNode }[] = [
  { view: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={17} /> },
  { view: "leads", label: "Leads", icon: <Inbox size={17} /> },
  { view: "clients", label: "Clients", icon: <Briefcase size={17} /> },
  { view: "projects", label: "Projects", icon: <FolderKanban size={17} /> },
  { view: "students", label: "Students", icon: <GraduationCap size={17} /> },
  { view: "invoices", label: "Invoices", icon: <FileText size={17} /> },
  { view: "payments", label: "Payments", icon: <IndianRupee size={17} /> },
  { view: "expenses", label: "Expenses", icon: <Receipt size={17} /> },
  { view: "settings", label: "Settings", icon: <Settings size={17} /> },
];

const VIEWS = new Set<string>(NAV.map(n => n.view));
const viewFromHash = (): View => {
  const h = window.location.hash.replace(/^#/, "");
  return (VIEWS.has(h) ? h : "dashboard") as View;
};

export default function AdminApp() {
  const [authed, setAuthed] = useState(() => !!session.token);
  const [view, setView] = useState<View>(viewFromHash);

  useEffect(() => {
    const out = () => setAuthed(false);
    const onHash = () => setView(viewFromHash());
    window.addEventListener(LOGOUT_EVENT, out);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener(LOGOUT_EVENT, out);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  useEffect(() => {
    const prev = document.title;
    document.title = "Admin | KM Technologies";
    return () => { document.title = prev; };
  }, []);

  const go = (v: View) => {
    window.history.pushState(null, "", `#${v}`);
    setView(v);
    document.querySelector(".kma-main")?.scrollTo(0, 0);
  };

  if (!authed) return <Login onDone={() => setAuthed(true)} />;

  const logout = () => {
    session.clear();
    setAuthed(false);
  };

  return (
    <div className="kma">
      <aside className="kma-side">
        <div className="kma-brand">
          <span className="kma-logo">KM</span>
          <div><strong>KM Technologies</strong><span>Admin</span></div>
        </div>
        <nav aria-label="Admin sections">
          {NAV.map(n => (
            <button key={n.view} className={view === n.view ? "active" : ""} aria-current={view === n.view ? "page" : undefined} onClick={() => go(n.view)}>
              {n.icon}<span>{n.label}</span>
            </button>
          ))}
        </nav>
        <div className="kma-side-foot">
          <a href="/" target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> <span>View website</span></a>
          <button onClick={logout}><LogOut size={15} /> <span>Sign out</span></button>
        </div>
      </aside>
      <main className="kma-main">
        {view === "dashboard" && <Dashboard go={go} />}
        {view === "leads" && <LeadsPage />}
        {view === "clients" && <ClientsPage />}
        {view === "projects" && <ProjectsPage />}
        {view === "students" && <StudentsPage />}
        {view === "invoices" && <InvoicesPage />}
        {view === "payments" && <PaymentsPage />}
        {view === "expenses" && <ExpensesPage />}
        {view === "settings" && <SettingsPage />}
      </main>
    </div>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await api<{ token: string }>("/auth/login", { method: "POST", body: { email, password } });
      session.set(res.token);
      onDone();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="kma kma-login">
      <form className="kma-login-card" onSubmit={submit}>
        <span className="kma-logo big">KM</span>
        <h1>KM Technologies Admin</h1>
        <p className="kma-muted">Sign in to manage leads, projects, students and invoices.</p>
        <div className="kma-field">
          <label htmlFor="km-email">Email</label>
          <input id="km-email" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="kma-field">
          <label htmlFor="km-pass">Password</label>
          <input id="km-pass" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <ErrorNote message={error} />
        <button className="kma-btn primary block" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        {import.meta.env.DEV && <small className="kma-muted">API: {API_BASE}</small>}
      </form>
    </div>
  );
}
