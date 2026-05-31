import { useState } from "react";
import { authApi } from "../../lib/api";
import { saveAuth } from "../../lib/auth";

interface Props { onAuth: () => void; }

export function AuthPage({ onAuth }: Props) {
  const [mode, setMode]       = useState<"login" | "register">("login");
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPass]   = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError(""); setLoading(true);
    try {
      const res = mode === "login"
        ? await authApi.login(email, password)
        : await authApi.register(name, email, password);
      saveAuth(res);
      onAuth();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sp-auth-wrap">
      <div className="sp-auth-card">
        <div className="sp-auth-logo">🎓</div>
        <h1 className="sp-auth-title">KM Student Portal</h1>
        <p className="sp-auth-sub">{mode === "login" ? "Sign in to continue learning" : "Create your free account"}</p>

        <div className="sp-auth-tabs">
          <button className={`sp-auth-tab${mode==="login"?" active":""}`} onClick={() => { setMode("login"); setError(""); }}>Login</button>
          <button className={`sp-auth-tab${mode==="register"?" active":""}`} onClick={() => { setMode("register"); setError(""); }}>Register</button>
        </div>

        <div className="sp-auth-form">
          {mode === "register" && (
            <div className="form-group">
              <label className="sp-auth-label" htmlFor="auth-name">Full Name</label>
              <input id="auth-name" className="sp-auth-input" type="text" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
            </div>
          )}
          <div className="form-group">
            <label className="sp-auth-label" htmlFor="auth-email">Email</label>
            <input id="auth-email" className="sp-auth-input" type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="sp-auth-label" htmlFor="auth-pass">Password</label>
            <input id="auth-pass" className="sp-auth-input" type="password" placeholder="••••••••" value={password} onChange={e => setPass(e.target.value)}
              onKeyDown={e => e.key === "Enter" && submit()} />
          </div>
          {error && <div className="sp-auth-error" role="alert">{error}</div>}
          <button className="form-submit" onClick={submit} disabled={loading} style={{ marginTop:8 }}>
            {loading ? "Please wait…" : mode === "login" ? "Sign In →" : "Create Account →"}
          </button>
        </div>

        <div className="sp-auth-offline">
          <span>⚡</span>
          <span>No backend running? <button className="sp-link" onClick={() => { saveAuth({ token:"offline", id:"local", name:"Demo Student", email:"demo@km.com", role:"Student" }); onAuth(); }}>Continue offline →</button></span>
        </div>
      </div>
    </div>
  );
}
