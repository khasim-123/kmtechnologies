import { useEffect, useState } from "react";
import { AlertTriangle, CalendarClock, MessageCircle } from "lucide-react";
import { api } from "./api";
import { compactMoney, date, isPast, money, num, phoneDigits } from "./format";
import { Badge, Empty, ErrorNote } from "./ui";
import type { View } from "./AdminApp";

interface Month { month: string; income: number; expense: number }
interface DashboardData {
  leads_open: number; leads_new_week: number; leads_by_status: Record<string, number>;
  followups: { id: string; name: string; phone: string; service: string; status: string; follow_up: string }[];
  projects_active: number;
  projects_due: { id: string; title: string; client_name: string | null; due_date: string; status: string }[];
  students_active: number; student_fees_due: number;
  outstanding: number; overdue_invoices: number;
  income_month: number; expense_month: number;
  income_total: number; expense_total: number; income_fy: number; payments_count: number;
  monthly: Month[];
}

export function Dashboard({ go }: { go: (v: View) => void }) {
  const [d, setD] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<DashboardData>("/admin/dashboard").then(setD).catch(e => setError(e.message));
  }, []);

  if (error) return <section className="kma-page"><ErrorNote message={error} /></section>;
  if (!d) return <section className="kma-page"><p className="kma-muted">Loading…</p></section>;

  const net = num(d.income_month) - num(d.expense_month);
  const tiles: { label: string; value: string; sub: string; view: View; alert?: boolean }[] = [
    { label: "Received this month", value: money(d.income_month), sub: `Net ${money(net)} after expenses`, view: "payments" },
    { label: "Spent this month", value: money(d.expense_month), sub: "Hosting, tools, marketing…", view: "expenses" },
    { label: "Unpaid invoices", value: money(d.outstanding), sub: d.overdue_invoices ? `${d.overdue_invoices} overdue` : "None overdue", view: "invoices", alert: d.overdue_invoices > 0 },
    { label: "Student fees due", value: money(d.student_fees_due), sub: `${d.students_active} active students`, view: "students" },
    { label: "Open leads", value: String(d.leads_open), sub: `${d.leads_new_week} new this week`, view: "leads" },
    { label: "Active projects", value: String(d.projects_active), sub: `${d.projects_due.length} due in the next 2 weeks`, view: "projects" },
  ];

  return (
    <section className="kma-page">
      <header className="kma-page-head">
        <div>
          <h1>Dashboard</h1>
          <p>{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
      </header>

      <button className="kma-hero" onClick={() => go("payments")}>
        <div className="kma-hero-main">
          <span className="kma-tile-label">Total revenue (all time)</span>
          <span className="kma-hero-value">{money(d.income_total)}</span>
          <span className="kma-tile-sub">From {d.payments_count} {d.payments_count === 1 ? "payment" : "payments"}</span>
        </div>
        <dl className="kma-hero-stats">
          <div><dt>This financial year</dt><dd>{money(d.income_fy)}</dd></div>
          <div><dt>Total expenses</dt><dd>{money(d.expense_total)}</dd></div>
          <div><dt>Net profit (all time)</dt><dd className={num(d.income_total) - num(d.expense_total) < 0 ? "neg" : ""}>{money(num(d.income_total) - num(d.expense_total))}</dd></div>
        </dl>
      </button>

      <div className="kma-tiles">
        {tiles.map(t => (
          <button key={t.label} className="kma-tile" onClick={() => go(t.view)}>
            <span className="kma-tile-label">{t.label}</span>
            <span className="kma-tile-value">{t.value}</span>
            <span className={`kma-tile-sub${t.alert ? " alert" : ""}`}>{t.alert && <AlertTriangle size={13} aria-hidden />} {t.sub}</span>
          </button>
        ))}
      </div>

      <div className="kma-grid2">
        <div className="kma-card">
          <h2><CalendarClock size={16} aria-hidden /> Follow-ups due</h2>
          {d.followups.length === 0 ? <Empty>No follow-ups due today.</Empty> : (
            <ul className="kma-list">
              {d.followups.map(f => (
                <li key={f.id}>
                  <div>
                    <strong>{f.name}</strong>
                    <span className="kma-sub">{[f.service, f.phone].filter(Boolean).join(" · ")}</span>
                  </div>
                  <span className={isPast(f.follow_up) ? "kma-late" : ""}>{date(f.follow_up)}</span>
                  {phoneDigits(f.phone) && (
                    <a className="kma-icon-btn wa" href={`https://wa.me/${phoneDigits(f.phone)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${f.name}`}><MessageCircle size={15} /></a>
                  )}
                </li>
              ))}
            </ul>
          )}
          <button className="kma-link" onClick={() => go("leads")}>All leads →</button>
        </div>

        <div className="kma-card">
          <h2><CalendarClock size={16} aria-hidden /> Project deadlines (next 2 weeks)</h2>
          {d.projects_due.length === 0 ? <Empty>Nothing due in the next two weeks.</Empty> : (
            <ul className="kma-list">
              {d.projects_due.map(p => (
                <li key={p.id}>
                  <div>
                    <strong>{p.title}</strong>
                    <span className="kma-sub">{p.client_name ?? ""}</span>
                  </div>
                  <Badge value={p.status} />
                  <span className={isPast(p.due_date) ? "kma-late" : ""}>{date(p.due_date)}</span>
                </li>
              ))}
            </ul>
          )}
          <button className="kma-link" onClick={() => go("projects")}>All projects →</button>
        </div>
      </div>

      <div className="kma-card">
        <h2>Money in and out, last 12 months</h2>
        <MoneyChart months={d.monthly} />
      </div>
    </section>
  );
}

const W = 720, H = 240, PAD_L = 52, PAD_B = 28, PAD_T = 12;

function niceMax(v: number): number {
  if (v <= 0) return 1000;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const steps = [1, 2, 2.5, 5, 10];
  return (steps.find(s => s * p >= v) ?? 10) * p;
}

function MoneyChart({ months }: { months: Month[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [asTable, setAsTable] = useState(false);
  const max = niceMax(Math.max(...months.map(m => Math.max(num(m.income), num(m.expense)))));
  const plotW = W - PAD_L - 8, plotH = H - PAD_T - PAD_B;
  const slot = plotW / months.length;
  const barW = Math.min(16, (slot - 10) / 2);
  const y = (v: number) => PAD_T + plotH - (num(v) / max) * plotH;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(f => f * max);
  const label = (m: string) => new Date(Number(m.slice(0, 4)), Number(m.slice(5, 7)) - 1, 1).toLocaleDateString("en-IN", { month: "short" });
  const hasData = months.some(m => num(m.income) || num(m.expense));

  return (
    <div className="kma-chart">
      <div className="kma-chart-top">
        <div className="kma-legend">
          <span><i className="sw income" /> Received</span>
          <span><i className="sw expense" /> Spent</span>
        </div>
        <button className="kma-link" onClick={() => setAsTable(t => !t)}>{asTable ? "Show chart" : "Show as table"}</button>
      </div>
      {!hasData && !asTable && <p className="kma-muted">Record payments and expenses to see the chart.</p>}
      {asTable ? (
        <div className="kma-table-wrap">
          <table className="kma-table">
            <thead><tr><th>Month</th><th className="num">Received</th><th className="num">Spent</th><th className="num">Net</th></tr></thead>
            <tbody>
              {months.map(m => (
                <tr key={m.month}>
                  <td>{label(m.month)} {m.month.slice(0, 4)}</td>
                  <td className="num">{money(m.income)}</td>
                  <td className="num">{money(m.expense)}</td>
                  <td className="num">{money(num(m.income) - num(m.expense))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : hasData && (
        <div className="kma-chart-box">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Bar chart of money received and spent per month for the last 12 months">
            {ticks.map(t => (
              <g key={t}>
                <line x1={PAD_L} x2={W - 8} y1={y(t)} y2={y(t)} className="grid" />
                <text x={PAD_L - 8} y={y(t) + 4} className="axis" textAnchor="end">{compactMoney(t)}</text>
              </g>
            ))}
            {months.map((m, i) => {
              const x0 = PAD_L + i * slot + (slot - (barW * 2 + 2)) / 2;
              const bar = (v: number, x: number, cls: string) => {
                const h = Math.max(0, PAD_T + plotH - y(v));
                if (h <= 0) return null;
                const r = Math.min(4, h, barW / 2);
                const top = PAD_T + plotH - h;
                // Rounded top, square base on the axis.
                return <path className={cls} d={`M${x},${top + h} V${top + r} Q${x},${top} ${x + r},${top} H${x + barW - r} Q${x + barW},${top} ${x + barW},${top + r} V${top + h} Z`} />;
              };
              return (
                <g key={m.month} className={hover === i ? "hover" : ""}>
                  {bar(num(m.income), x0, "bar income")}
                  {bar(num(m.expense), x0 + barW + 2, "bar expense")}
                  <text x={PAD_L + i * slot + slot / 2} y={H - 8} className="axis" textAnchor="middle">{label(m.month)}</text>
                  <rect x={PAD_L + i * slot} y={PAD_T} width={slot} height={plotH} className="hit"
                    onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} />
                </g>
              );
            })}
          </svg>
          {hover !== null && (
            <div className="kma-tip" style={{ left: `${((PAD_L + hover * slot + slot / 2) / W) * 100}%` }}>
              <strong>{label(months[hover].month)} {months[hover].month.slice(0, 4)}</strong>
              <span><i className="sw income" /> Received {money(months[hover].income)}</span>
              <span><i className="sw expense" /> Spent {money(months[hover].expense)}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
