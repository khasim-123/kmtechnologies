import { useState } from "react";
import { MessageCircle, Phone, Printer, UserPlus } from "lucide-react";
import { api, type Row } from "./api";
import { ResourcePage, type Form, type ResourceDef } from "./ResourcePage";
import { Badge } from "./ui";
import { date, isPast, money, num, phoneDigits, today } from "./format";
import { InvoicePrint } from "./InvoicePrint";

const LEAD_STATUS = ["New", "Contacted", "Proposal Sent", "Won", "Lost"] as const;
const LEAD_SOURCES = ["Website", "WhatsApp", "Phone call", "Referral", "Google Business", "Freelancer.com",
  "Upwork", "Guru", "Truelancer", "PeoplePerHour", "Fiverr", "Other"] as const;
const SERVICES = ["Mobile app", "Website", "Web application", "Software", "Final year project", "Mentoring", "Course", "Other"] as const;
const PROJECT_STATUS = ["Planned", "In Progress", "On Hold", "Completed", "Cancelled"] as const;
const PROJECT_KINDS = ["Mobile App", "Website", "Web App", "Software", "Maintenance", "Other"] as const;
const STUDENT_STATUS = ["Enquiry", "Active", "Completed", "Dropped"] as const;
const PROGRAMS = ["Final Year Project", "Mentoring", "Course", "Internship"] as const;
const DEGREES = ["B.Tech", "M.Tech", "MCA", "BCA", "B.Sc", "M.Sc", "Diploma", "Other"] as const;
const INVOICE_STATUS = ["Draft", "Sent", "Cancelled"] as const;
const INVOICE_STATES = ["Draft", "Sent", "Partial", "Paid", "Overdue", "Cancelled"] as const;
const GST_RATES = ["0", "18"] as const;
const PAY_METHODS = ["UPI", "Bank transfer", "Cash", "Card", "Cheque", "Freelance platform"] as const;
const EXPENSE_CATS = ["Hosting & domains", "Software & tools", "Marketing", "Freelance platform fees", "Hardware",
  "Internet & phone", "Travel", "Office", "Salaries", "Taxes & fees", "Other"] as const;

const str = (v: unknown) => String(v ?? "");

function ContactLinks({ phone }: { phone: unknown }) {
  const d = phoneDigits(phone);
  if (!d) return null;
  return <>
    <a className="kma-icon-btn wa" href={`https://wa.me/${d}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><MessageCircle size={15} /></a>
    <a className="kma-icon-btn" href={`tel:+${d}`} aria-label="Call" title="Call"><Phone size={15} /></a>
  </>;
}

function Who({ row, sub }: { row: Row; sub?: string }) {
  return (
    <div className="kma-who">
      <strong>{str(row.name ?? row.title)}</strong>
      {sub && <span>{sub}</span>}
    </div>
  );
}

/* ── Leads ─────────────────────────────────────────── */

const leadsDef: ResourceDef = {
  path: "leads", title: "Leads", singular: "Lead",
  intro: "Enquiries from the website, WhatsApp, referrals and freelance sites. Website form submissions arrive here automatically.",
  columns: [
    { key: "name", label: "Name", render: r => <Who row={r} sub={[str(r.phone), str(r.email)].filter(Boolean).join(" · ")} /> },
    { key: "service", label: "Service", hideOnMobile: true },
    { key: "source", label: "Source", hideOnMobile: true },
    { key: "status", label: "Status", render: r => <Badge value={r.status} /> },
    { key: "follow_up", label: "Follow up", render: r => r.follow_up
        ? <span className={isPast(r.follow_up) && !["Won", "Lost"].includes(str(r.status)) ? "kma-late" : ""}>{date(r.follow_up)}</span> : "" },
    { key: "value", label: "Value", align: "right", hideOnMobile: true, render: r => r.value != null ? money(r.value) : "" },
  ],
  fields: [
    { key: "name", label: "Name", required: true },
    { key: "phone", label: "Phone", type: "tel" },
    { key: "email", label: "Email", type: "email" },
    { key: "source", label: "Source", type: "select", options: LEAD_SOURCES },
    { key: "service", label: "Service", type: "select", options: SERVICES },
    { key: "status", label: "Status", type: "select", options: LEAD_STATUS, required: true },
    { key: "value", label: "Expected value (₹)", type: "number" },
    { key: "follow_up", label: "Follow up on", type: "date" },
    { key: "message", label: "Their message", type: "textarea", wide: true },
    { key: "notes", label: "Your notes", type: "textarea", wide: true },
  ],
  filters: [{ key: "status", label: "Statuses", options: LEAD_STATUS }, { key: "source", label: "Sources", options: LEAD_SOURCES }],
  defaults: () => ({ status: "New", source: "WhatsApp" }),
};

export function LeadsPage() {
  const makeClient = async (row: Row, reload: () => void) => {
    if (!window.confirm(`Add ${str(row.name)} as a client?`)) return;
    try {
      await api("/admin/clients", { method: "POST", body: { name: row.name, phone: row.phone, email: row.email, notes: `From lead: ${str(row.service)}` } });
      await api(`/admin/leads/${row.id}`, { method: "PUT", body: { status: "Won" } });
      reload();
      window.alert(`${str(row.name)} was added to Clients.`);
    } catch (e) {
      window.alert((e as Error).message);
    }
  };
  return (
    <ResourcePage def={leadsDef} rowActions={(row, reload) => <>
      <ContactLinks phone={row.phone} />
      <button className="kma-icon-btn" onClick={() => makeClient(row, reload)} aria-label="Make client" title="Add as client"><UserPlus size={15} /></button>
    </>} />
  );
}

/* ── Clients ───────────────────────────────────────── */

const clientsDef: ResourceDef = {
  path: "clients", title: "Clients", singular: "Client",
  intro: "People and companies you build apps, websites and software for.",
  columns: [
    { key: "name", label: "Client", render: r => <Who row={r} sub={str(r.company)} /> },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email", hideOnMobile: true },
    { key: "city", label: "City", hideOnMobile: true },
  ],
  fields: [
    { key: "name", label: "Contact name", required: true },
    { key: "company", label: "Company" },
    { key: "phone", label: "Phone", type: "tel" },
    { key: "email", label: "Email", type: "email" },
    { key: "city", label: "City" },
    { key: "gstin", label: "GSTIN", placeholder: "Optional" },
    { key: "address", label: "Billing address", type: "textarea", wide: true },
    { key: "notes", label: "Notes", type: "textarea", wide: true },
  ],
};

export function ClientsPage() {
  return <ResourcePage def={clientsDef} rowActions={row => <ContactLinks phone={row.phone} />} />;
}

/* ── Projects ──────────────────────────────────────── */

const projectsDef: ResourceDef = {
  path: "projects", title: "Projects", singular: "Project",
  intro: "Client work with milestones, deadlines and money received.",
  columns: [
    { key: "title", label: "Project", render: r => <Who row={r} sub={[str(r.client_name), str(r.kind)].filter(Boolean).join(" · ")} /> },
    { key: "status", label: "Status", render: r => <Badge value={r.status} /> },
    { key: "due_date", label: "Due", render: r => r.due_date
        ? <span className={isPast(r.due_date) && !["Completed", "Cancelled"].includes(str(r.status)) ? "kma-late" : ""}>{date(r.due_date)}</span> : "" },
    { key: "progress", label: "Milestones", hideOnMobile: true, render: r => {
        const ms = (r.milestones as Row[] | undefined) ?? [];
        return ms.length ? `${ms.filter(m => m.done).length} / ${ms.length} done` : "";
      } },
    { key: "quoted", label: "Quoted", align: "right", hideOnMobile: true, render: r => r.quoted != null ? money(r.quoted) : "" },
    { key: "received", label: "Received", align: "right", render: r => money(r.received) },
  ],
  fields: [
    { key: "title", label: "Project title", required: true, wide: true },
    { key: "client_id", label: "Client", type: "ref", ref: "clients" },
    { key: "kind", label: "Type", type: "select", options: PROJECT_KINDS, required: true },
    { key: "status", label: "Status", type: "select", options: PROJECT_STATUS, required: true },
    { key: "quoted", label: "Quoted amount (₹)", type: "number" },
    { key: "start_date", label: "Start date", type: "date" },
    { key: "due_date", label: "Due date", type: "date" },
    { key: "description", label: "Scope", type: "textarea", wide: true },
    { key: "notes", label: "Notes", type: "textarea", wide: true },
  ],
  filters: [{ key: "status", label: "Statuses", options: PROJECT_STATUS }, { key: "kind", label: "Types", options: PROJECT_KINDS }],
  defaults: () => ({ kind: "Website", status: "Planned", start_date: today(), milestones: [] }),
  children: {
    key: "milestones", label: "Milestones", addLabel: "Add milestone",
    fields: [
      { key: "title", label: "Milestone" },
      { key: "due_date", label: "Due", type: "date" },
      { key: "amount", label: "Amount (₹)", type: "number" },
      { key: "done", label: "Done", type: "checkbox" },
    ],
    blank: () => ({ title: "", done: false }),
  },
};

export function ProjectsPage() {
  return <ResourcePage def={projectsDef} />;
}

/* ── Students ──────────────────────────────────────── */

const studentsDef: ResourceDef = {
  path: "students", title: "Students", singular: "Student",
  intro: "Final year project students, mentoring clients and course learners.",
  columns: [
    { key: "name", label: "Student", render: r => <Who row={r} sub={[str(r.degree), str(r.college)].filter(Boolean).join(" · ")} /> },
    { key: "program", label: "Program", hideOnMobile: true, render: r => <>{str(r.program)}{r.project_title ? <div className="kma-sub">{str(r.project_title)}</div> : null}</> },
    { key: "status", label: "Status", render: r => <Badge value={r.status} /> },
    { key: "progress", label: "Progress", hideOnMobile: true, render: r => (
        <div className="kma-progress" title={`${num(r.progress)}%`}><span style={{ width: `${num(r.progress)}%` }} /></div>) },
    { key: "fee", label: "Fee", align: "right", hideOnMobile: true, render: r => r.fee != null ? money(r.fee) : "" },
    { key: "balance", label: "Due", align: "right", render: r => num(r.balance) > 0 ? <span className="kma-late">{money(r.balance)}</span> : "Paid" },
  ],
  fields: [
    { key: "name", label: "Name", required: true },
    { key: "phone", label: "Phone", type: "tel" },
    { key: "email", label: "Email", type: "email" },
    { key: "college", label: "College" },
    { key: "degree", label: "Degree", type: "select", options: DEGREES },
    { key: "branch", label: "Branch", placeholder: "e.g. CSE" },
    { key: "year", label: "Year", placeholder: "e.g. 4th year" },
    { key: "program", label: "Program", type: "select", options: PROGRAMS, required: true },
    { key: "project_title", label: "Project / topic", wide: true },
    { key: "batch", label: "Batch", placeholder: "e.g. 2026-27" },
    { key: "status", label: "Status", type: "select", options: STUDENT_STATUS, required: true },
    { key: "fee", label: "Total fee (₹)", type: "number" },
    { key: "start_date", label: "Start date", type: "date" },
    { key: "progress", label: "Progress", type: "range", wide: true },
    { key: "notes", label: "Notes", type: "textarea", wide: true },
  ],
  filters: [{ key: "status", label: "Statuses", options: STUDENT_STATUS }, { key: "program", label: "Programs", options: PROGRAMS }],
  defaults: () => ({ program: "Final Year Project", status: "Enquiry", degree: "B.Tech", progress: 0 }),
};

export function StudentsPage() {
  return <ResourcePage def={studentsDef} rowActions={row => <ContactLinks phone={row.phone} />} />;
}

/* ── Invoices ──────────────────────────────────────── */

function invoiceTotals(form: Form) {
  const items = (form.items as Form[] | undefined) ?? [];
  const subtotal = items.reduce((s, it) => s + Math.round(num(it.qty) * num(it.rate) * 100) / 100, 0);
  const tax = Math.round(subtotal * num(form.gst_rate)) / 100;
  return { subtotal, tax, total: subtotal + tax };
}

const invoicesDef: ResourceDef = {
  path: "invoices", title: "Invoices", singular: "Invoice",
  intro: "Numbered by financial year. Print or save as PDF from the printer icon.",
  columns: [
    { key: "number", label: "Invoice", render: r => <div className="kma-who"><strong>{str(r.number)}</strong><span>{date(r.issue_date)}</span></div> },
    { key: "bill_name", label: "Billed to" },
    { key: "total", label: "Total", align: "right", render: r => money(r.total) },
    { key: "balance", label: "Balance", align: "right", hideOnMobile: true, render: r => num(r.balance) > 0 && r.state !== "Cancelled" ? money(r.balance) : "" },
    { key: "due_date", label: "Due", hideOnMobile: true, render: r => date(r.due_date) },
    { key: "state", label: "Status", render: r => <Badge value={r.state} /> },
  ],
  fields: [
    { key: "client_id", label: "Client", type: "ref", ref: "clients" },
    { key: "student_id", label: "Student", type: "ref", ref: "students" },
    { key: "project_id", label: "Project", type: "ref", ref: "projects" },
    { key: "number", label: "Invoice number", placeholder: "Leave empty to auto-number" },
    { key: "bill_name", label: "Bill to (name)", required: true },
    { key: "bill_phone", label: "Phone", type: "tel" },
    { key: "bill_email", label: "Email", type: "email" },
    { key: "bill_gstin", label: "Their GSTIN" },
    { key: "bill_address", label: "Billing address", type: "textarea", wide: true },
    { key: "issue_date", label: "Invoice date", type: "date", required: true },
    { key: "due_date", label: "Due date", type: "date" },
    { key: "gst_rate", label: "GST %", type: "select", options: GST_RATES, required: true, hint: "Use 0 if you're not GST registered." },
    { key: "status", label: "Status", type: "select", options: INVOICE_STATUS, required: true, hint: "Paid / Partial / Overdue are worked out from payments." },
    { key: "inter_state", label: "Client is outside Telangana (IGST instead of CGST + SGST)", type: "checkbox", wide: true },
    { key: "notes", label: "Notes on invoice", type: "textarea", wide: true },
  ],
  filters: [{ key: "state", label: "Statuses", options: INVOICE_STATES }],
  defaults: () => ({ issue_date: today(), gst_rate: "0", status: "Draft", inter_state: false, items: [{ description: "", qty: "1", rate: "" }] }),
  children: {
    key: "items", label: "Line items", addLabel: "Add line",
    fields: [
      { key: "description", label: "Description" },
      { key: "qty", label: "Qty", type: "number" },
      { key: "rate", label: "Rate (₹)", type: "number" },
    ],
    blank: () => ({ description: "", qty: "1", rate: "" }),
  },
  onFieldChange: (key, form, refs) => {
    // Picking a client or student copies their details into the bill-to fields.
    if (key === "client_id" && form.client_id) {
      const c = refs.clients?.find(r => r.id === form.client_id);
      if (c) return { ...form, bill_name: c.company || c.name, bill_phone: c.phone, bill_email: c.email, bill_gstin: c.gstin, bill_address: c.address };
    }
    if (key === "student_id" && form.student_id) {
      const s = refs.students?.find(r => r.id === form.student_id);
      if (s) return { ...form, bill_name: s.name, bill_phone: s.phone, bill_email: s.email, bill_address: s.college, bill_gstin: "" };
    }
    if (key === "project_id" && form.project_id && !form.client_id) {
      const p = refs.projects?.find(r => r.id === form.project_id);
      const c = p?.client_id ? refs.clients?.find(r => r.id === p.client_id) : undefined;
      if (c) return { ...form, client_id: c.id, bill_name: c.company || c.name, bill_phone: c.phone, bill_email: c.email, bill_gstin: c.gstin, bill_address: c.address };
    }
    return form;
  },
};

export function InvoicesPage() {
  const [printing, setPrinting] = useState<string | null>(null);
  return <>
    <ResourcePage def={invoicesDef}
      rowActions={row => <button className="kma-icon-btn" onClick={() => setPrinting(row.id)} aria-label="Print or save as PDF" title="Print / PDF"><Printer size={15} /></button>}
      formExtra={form => {
        const t = invoiceTotals(form);
        return (
          <div className="kma-totals wide">
            <span>Subtotal <b>{money(t.subtotal)}</b></span>
            <span>GST <b>{money(t.tax)}</b></span>
            <span className="grand">Total <b>{money(t.total)}</b></span>
          </div>
        );
      }} />
    {printing && <InvoicePrint id={printing} onClose={() => setPrinting(null)} />}
  </>;
}

/* ── Payments ──────────────────────────────────────── */

const paymentsDef: ResourceDef = {
  path: "payments", title: "Payments received", singular: "Payment",
  intro: "Money in. Link a payment to an invoice, project or student and their balances update.",
  columns: [
    { key: "date", label: "Date", render: r => date(r.date) },
    { key: "payer", label: "From", render: r => <Who row={{ ...r, name: r.payer || r.student_name || r.project_title || "—" }}
        sub={[r.invoice_number, r.project_title, r.student_name].filter(Boolean).map(str).join(" · ")} /> },
    { key: "method", label: "Method", hideOnMobile: true },
    { key: "reference", label: "Reference", hideOnMobile: true },
    { key: "amount", label: "Amount", align: "right", render: r => <b>{money(r.amount)}</b> },
  ],
  fields: [
    { key: "amount", label: "Amount (₹)", type: "number", required: true },
    { key: "date", label: "Date", type: "date", required: true },
    { key: "payer", label: "Received from" },
    { key: "method", label: "Method", type: "select", options: PAY_METHODS, required: true },
    { key: "invoice_id", label: "Invoice", type: "ref", ref: "invoices" },
    { key: "project_id", label: "Project", type: "ref", ref: "projects" },
    { key: "student_id", label: "Student", type: "ref", ref: "students" },
    { key: "reference", label: "Reference / UTR" },
    { key: "notes", label: "Notes", type: "textarea", wide: true },
  ],
  filters: [{ key: "method", label: "Methods", options: PAY_METHODS }],
  defaults: () => ({ date: today(), method: "UPI" }),
  onFieldChange: (key, form, refs) => {
    if (key === "invoice_id" && form.invoice_id) {
      const inv = refs.invoices?.find(r => r.id === form.invoice_id);
      if (inv) return {
        ...form,
        payer: form.payer || inv.bill_name,
        project_id: form.project_id || inv.project_id || null,
        student_id: form.student_id || inv.student_id || null,
        amount: form.amount || (num(inv.balance) > 0 ? String(inv.balance) : ""),
      };
    }
    if (key === "student_id" && form.student_id && !form.payer) {
      const s = refs.students?.find(r => r.id === form.student_id);
      if (s) return { ...form, payer: s.name };
    }
    return form;
  },
};

export function PaymentsPage() {
  return <ResourcePage def={paymentsDef} />;
}

/* ── Expenses ──────────────────────────────────────── */

const expensesDef: ResourceDef = {
  path: "expenses", title: "Expenses", singular: "Expense",
  intro: "Money out: hosting, tools, marketing, platform fees.",
  columns: [
    { key: "date", label: "Date", render: r => date(r.date) },
    { key: "category", label: "Category" },
    { key: "description", label: "Description", hideOnMobile: true },
    { key: "amount", label: "Amount", align: "right", render: r => <b>{money(r.amount)}</b> },
  ],
  fields: [
    { key: "amount", label: "Amount (₹)", type: "number", required: true },
    { key: "date", label: "Date", type: "date", required: true },
    { key: "category", label: "Category", type: "select", options: EXPENSE_CATS, required: true },
    { key: "description", label: "Description", type: "textarea", wide: true },
  ],
  filters: [{ key: "category", label: "Categories", options: EXPENSE_CATS }],
  defaults: () => ({ date: today(), category: "Hosting & domains" }),
};

export function ExpensesPage() {
  return <ResourcePage def={expensesDef} />;
}
