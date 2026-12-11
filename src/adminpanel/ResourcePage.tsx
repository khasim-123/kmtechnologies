import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Plus, Pencil, Search, Trash2 } from "lucide-react";
import { api, type Row } from "./api";
import { Empty, ErrorNote, Modal } from "./ui";

export type RefKind = "clients" | "projects" | "students" | "invoices";

export interface FieldDef {
  key: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "date" | "textarea" | "select" | "ref" | "checkbox" | "range";
  options?: readonly string[];
  ref?: RefKind;
  required?: boolean;
  wide?: boolean;
  placeholder?: string;
  hint?: string;
}

export interface ColumnDef {
  key: string;
  label: string;
  render?: (row: Row) => ReactNode;
  align?: "right";
  hideOnMobile?: boolean;
}

export interface ChildDef {
  key: string;
  label: string;
  addLabel: string;
  fields: FieldDef[];
  blank: () => Record<string, unknown>;
}

export type Form = Record<string, unknown>;
export type RefOptions = Partial<Record<RefKind, Row[]>>;

export interface ResourceDef {
  path: string;
  title: string;
  singular: string;
  intro?: string;
  columns: ColumnDef[];
  fields: FieldDef[];
  filters?: { key: string; label: string; options: readonly string[] }[];
  defaults?: () => Form;
  children?: ChildDef;
  /** Lets a page adjust the form when a field changes, e.g. copy a client's details into an invoice. */
  onFieldChange?: (key: string, form: Form, refs: RefOptions) => Form;
}

function refLabel(kind: RefKind, r: Row): string {
  switch (kind) {
    case "clients": return r.company ? `${r.name} (${r.company})` : String(r.name);
    case "projects": return r.client_name ? `${r.title} · ${r.client_name}` : String(r.title);
    case "students": return r.college ? `${r.name} · ${r.college}` : String(r.name);
    case "invoices": return `${r.number} · ${r.bill_name}`;
  }
}

function useDebounced<T>(value: T, ms: number): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

export function ResourcePage({ def, rowActions, formExtra, reloadKey = 0 }: {
  def: ResourceDef;
  rowActions?: (row: Row, reload: () => void) => ReactNode;
  formExtra?: (form: Form) => ReactNode;
  reloadKey?: number;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<Form | null>(null);
  const [refs, setRefs] = useState<RefOptions>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [tick, setTick] = useState(0);
  const query = useDebounced(q, 250);

  const reload = useCallback(() => setTick(t => t + 1), []);

  useEffect(() => {
    let live = true;
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    for (const [k, v] of Object.entries(filters)) if (v) params.set(k, v);
    api<Row[]>(`/admin/${def.path}?${params}`)
      .then(r => { if (live) { setRows(r); setError(""); } })
      .catch(e => { if (live) setError(e.message); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [def.path, query, filters, tick, reloadKey]);

  const refKinds = useMemo(() => {
    const all = [...def.fields, ...(def.children?.fields ?? [])];
    return [...new Set(all.filter(f => f.type === "ref" && f.ref).map(f => f.ref as RefKind))];
  }, [def]);

  const open = (form: Form) => {
    setFormError("");
    setEditing(form);
    if (refKinds.length) {
      Promise.all(refKinds.map(k => api<Row[]>(`/admin/${k}`).then(list => [k, list] as const)))
        .then(pairs => setRefs(Object.fromEntries(pairs)))
        .catch(e => setFormError(e.message));
    }
  };

  const close = useCallback(() => setEditing(null), []);

  const setField = (key: string, value: unknown) => {
    setEditing(f => {
      if (!f) return f;
      const next = { ...f, [key]: value };
      return def.onFieldChange ? def.onFieldChange(key, next, refs) : next;
    });
  };

  const save = async () => {
    if (!editing) return;
    for (const f of def.fields) {
      if (f.required && !String(editing[f.key] ?? "").trim()) {
        setFormError(`${f.label} is required.`);
        return;
      }
    }
    const body: Form = {};
    for (const f of def.fields) if (f.key in editing) body[f.key] = editing[f.key];
    if (def.children) body[def.children.key] = editing[def.children.key] ?? [];
    setSaving(true);
    setFormError("");
    try {
      if (editing.id) await api(`/admin/${def.path}/${editing.id}`, { method: "PUT", body });
      else await api(`/admin/${def.path}`, { method: "POST", body });
      setEditing(null);
      reload();
    } catch (e) {
      setFormError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (row: Row) => {
    if (!window.confirm(`Delete this ${def.singular.toLowerCase()}? This can't be undone.`)) return;
    try {
      await api(`/admin/${def.path}/${row.id}`, { method: "DELETE" });
      setEditing(null);
      reload();
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const hasFilters = !!query.trim() || Object.values(filters).some(Boolean);

  return (
    <section className="kma-page">
      <header className="kma-page-head">
        <div>
          <h1>{def.title}</h1>
          {def.intro && <p>{def.intro}</p>}
        </div>
        <button className="kma-btn primary" onClick={() => open(def.defaults?.() ?? {})}>
          <Plus size={16} /> Add {def.singular.toLowerCase()}
        </button>
      </header>

      <div className="kma-toolbar">
        <label className="kma-search">
          <Search size={16} aria-hidden />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={`Search ${def.title.toLowerCase()}`} aria-label="Search" />
        </label>
        {def.filters?.map(f => (
          <select key={f.key} value={filters[f.key] ?? ""} aria-label={f.label}
            onChange={e => setFilters(p => ({ ...p, [f.key]: e.target.value }))}>
            <option value="">All {f.label.toLowerCase()}</option>
            {f.options.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        ))}
        <span className="kma-count">{loading ? "Loading…" : `${rows.length} ${rows.length === 1 ? def.singular.toLowerCase() : def.title.toLowerCase()}`}</span>
      </div>

      <ErrorNote message={error} />

      {!loading && rows.length === 0 && !error ? (
        <Empty>{hasFilters ? "Nothing matches your search." : `No ${def.title.toLowerCase()} yet. Add your first one.`}</Empty>
      ) : (
        <div className="kma-table-wrap">
          <table className="kma-table">
            <thead>
              <tr>
                {def.columns.map(c => (
                  <th key={c.key} className={`${c.align === "right" ? "num" : ""}${c.hideOnMobile ? " hide-sm" : ""}`}>{c.label}</th>
                ))}
                <th className="actions"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.id} onDoubleClick={() => open({ ...row })}>
                  {def.columns.map(c => (
                    <td key={c.key} className={`${c.align === "right" ? "num" : ""}${c.hideOnMobile ? " hide-sm" : ""}`}>
                      {c.render ? c.render(row) : String(row[c.key] ?? "")}
                    </td>
                  ))}
                  <td className="actions">
                    {rowActions?.(row, reload)}
                    <button className="kma-icon-btn" onClick={() => open({ ...row })} aria-label="Edit" title="Edit"><Pencil size={15} /></button>
                    <button className="kma-icon-btn danger" onClick={() => remove(row)} aria-label="Delete" title="Delete"><Trash2 size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <Modal
          title={editing.id ? `Edit ${def.singular.toLowerCase()}` : `New ${def.singular.toLowerCase()}`}
          onClose={close}
          wide={!!def.children}
          footer={<>
            {!!editing.id && <button className="kma-btn ghost danger" onClick={() => remove(editing as Row)}>Delete</button>}
            <span style={{ flex: 1 }} />
            <button className="kma-btn ghost" onClick={close}>Cancel</button>
            <button className="kma-btn primary" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</button>
          </>}
        >
          <form className="kma-form" onSubmit={e => { e.preventDefault(); save(); }}>
            {def.fields.map(f => (
              <FieldInput key={f.key} field={f} value={editing[f.key]} refs={refs} onChange={v => setField(f.key, v)} />
            ))}
            {def.children && (
              <ChildEditor def={def.children} refs={refs}
                rows={(editing[def.children.key] as Form[] | undefined) ?? []}
                onChange={list => setField(def.children!.key, list)} />
            )}
            {formExtra?.(editing)}
            <button type="submit" hidden />
          </form>
          <ErrorNote message={formError} />
        </Modal>
      )}
    </section>
  );
}

export function FieldInput({ field: f, value, onChange, refs, compact }: {
  field: FieldDef; value: unknown; onChange: (v: unknown) => void; refs: RefOptions; compact?: boolean;
}) {
  const id = compact ? undefined : `f-${f.key}`;
  const a11y = compact ? { "aria-label": f.label } : {};
  const str = value === null || value === undefined ? "" : String(value);
  let input: ReactNode;
  switch (f.type) {
    case "textarea":
      input = <textarea id={id} {...a11y} rows={3} value={str} placeholder={f.placeholder} onChange={e => onChange(e.target.value)} />;
      break;
    case "select":
      input = (
        <select id={id} {...a11y} value={str} onChange={e => onChange(e.target.value)}>
          {!f.required && <option value="">—</option>}
          {f.options?.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      );
      break;
    case "ref": {
      const list = refs[f.ref!] ?? [];
      input = (
        <select id={id} {...a11y} value={str} onChange={e => onChange(e.target.value || null)}>
          <option value="">— None —</option>
          {list.map(r => <option key={r.id} value={r.id}>{refLabel(f.ref!, r)}</option>)}
          {str && !list.some(r => r.id === str) && <option value={str}>Loading…</option>}
        </select>
      );
      break;
    }
    case "checkbox":
      return (
        <label className={`kma-check${f.wide ? " wide" : ""}`}>
          <input type="checkbox" checked={value === true} onChange={e => onChange(e.target.checked)} />
          {f.label}
        </label>
      );
    case "range":
      input = (
        <div className="kma-range">
          <input id={id} {...a11y} type="range" min={0} max={100} step={5} value={str || "0"} onChange={e => onChange(Number(e.target.value))} />
          <output>{str || 0}%</output>
        </div>
      );
      break;
    default:
      input = (
        <input id={id} {...a11y} type={f.type ?? "text"} value={str} placeholder={f.placeholder}
          inputMode={f.type === "number" ? "decimal" : undefined} step={f.type === "number" ? "any" : undefined}
          onChange={e => onChange(e.target.value)} />
      );
  }
  if (compact) return <div className="kma-cell">{input}</div>;
  return (
    <div className={`kma-field${f.wide ? " wide" : ""}`}>
      <label htmlFor={id}>{f.label}{f.required && <span aria-hidden> *</span>}</label>
      {input}
      {f.hint && <small>{f.hint}</small>}
    </div>
  );
}

function ChildEditor({ def, rows, onChange, refs }: {
  def: ChildDef; rows: Form[]; onChange: (rows: Form[]) => void; refs: RefOptions;
}) {
  const update = (i: number, key: string, v: unknown) => onChange(rows.map((r, j) => (j === i ? { ...r, [key]: v } : r)));
  const box = useRef<HTMLDivElement>(null);
  const [added, setAdded] = useState(0);
  useEffect(() => {
    // After "Add line", put the cursor in the new row so typing goes there.
    if (added) box.current?.querySelector<HTMLElement>("tbody tr:last-child input, tbody tr:last-child select")?.focus();
  }, [added]);
  return (
    <div className="kma-children wide" ref={box}>
      <div className="kma-children-head">{def.label}</div>
      {rows.length > 0 && (
        <table className="kma-child-table">
          <thead>
            <tr>{def.fields.map(f => <th key={f.key}>{f.label}</th>)}<th /></tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={(r.id as string) ?? `new-${i}`}>
                {def.fields.map(f => (
                  <td key={f.key} data-label={f.label} className={f.type === "checkbox" ? "check" : ""}>
                    {f.type === "checkbox"
                      ? <input type="checkbox" aria-label={f.label} checked={r[f.key] === true} onChange={e => update(i, f.key, e.target.checked)} />
                      : <FieldInput compact field={f} value={r[f.key]} refs={refs} onChange={v => update(i, f.key, v)} />}
                  </td>
                ))}
                <td>
                  <button type="button" className="kma-icon-btn danger" aria-label="Remove row"
                    onClick={() => onChange(rows.filter((_, j) => j !== i))}><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button type="button" className="kma-btn ghost small" onClick={() => { onChange([...rows, def.blank()]); setAdded(n => n + 1); }}>
        <Plus size={14} /> {def.addLabel}
      </button>
    </div>
  );
}
