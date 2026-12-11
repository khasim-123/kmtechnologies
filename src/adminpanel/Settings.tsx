import { useEffect, useState } from "react";
import { api } from "./api";
import { ErrorNote } from "./ui";

const GROUPS: { title: string; note?: string; fields: { key: string; label: string; textarea?: boolean; placeholder?: string }[] }[] = [
  {
    title: "Company details (printed on invoices)",
    fields: [
      { key: "company_name", label: "Company name", placeholder: "KM Technologies" },
      { key: "phone", label: "Phone" },
      { key: "email", label: "Email" },
      { key: "website", label: "Website", placeholder: "kmtechnologies.dpdns.org" },
      { key: "address", label: "Address", textarea: true },
      { key: "state", label: "State", placeholder: "Telangana" },
      { key: "gstin", label: "GSTIN", placeholder: "Leave empty if not registered" },
      { key: "pan", label: "PAN" },
    ],
  },
  {
    title: "Payment details (printed on invoices)",
    note: "Only fill in what you want clients to see.",
    fields: [
      { key: "account_name", label: "Account name" },
      { key: "bank_name", label: "Bank" },
      { key: "account_no", label: "Account number" },
      { key: "ifsc", label: "IFSC" },
      { key: "upi_id", label: "UPI ID" },
    ],
  },
  {
    title: "Invoices",
    fields: [
      { key: "invoice_prefix", label: "Invoice number prefix", placeholder: "KMT  →  KMT/2026-27/001" },
      { key: "invoice_terms", label: "Terms at the bottom of every invoice", textarea: true, placeholder: "e.g. Payment due within 7 days. 50% advance before work starts." },
    ],
  },
];

export function SettingsPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api<Record<string, string>>("/admin/settings")
      .then(s => { setForm(s); setLoaded(true); })
      .catch(e => setError(e.message));
  }, []);

  const save = async () => {
    setSaving(true); setError(""); setSaved(false);
    try {
      setForm(await api<Record<string, string>>("/admin/settings", { method: "PUT", body: form }));
      setSaved(true);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="kma-page">
      <header className="kma-page-head">
        <div><h1>Settings</h1><p>Your business details for invoices.</p></div>
        <button className="kma-btn primary" onClick={save} disabled={!loaded || saving}>{saving ? "Saving…" : "Save settings"}</button>
      </header>
      <ErrorNote message={error} />
      {saved && <div className="kma-ok" role="status">Saved.</div>}
      {GROUPS.map(g => (
        <div className="kma-card" key={g.title}>
          <h2>{g.title}</h2>
          {g.note && <p className="kma-muted">{g.note}</p>}
          <div className="kma-form">
            {g.fields.map(f => (
              <div key={f.key} className={`kma-field${f.textarea ? " wide" : ""}`}>
                <label htmlFor={`s-${f.key}`}>{f.label}</label>
                {f.textarea
                  ? <textarea id={`s-${f.key}`} rows={3} value={form[f.key] ?? ""} placeholder={f.placeholder} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                  : <input id={`s-${f.key}`} value={form[f.key] ?? ""} placeholder={f.placeholder} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
