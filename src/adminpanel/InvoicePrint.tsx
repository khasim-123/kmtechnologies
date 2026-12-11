import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Printer, X } from "lucide-react";
import { api, type Row } from "./api";
import { amountInWords, date, money, num } from "./format";
import { ErrorNote } from "./ui";

type Settings = Record<string, string>;

export function InvoicePrint({ id, onClose }: { id: string; onClose: () => void }) {
  const [inv, setInv] = useState<Row | null>(null);
  const [co, setCo] = useState<Settings>({});
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api<Row>(`/admin/invoices/${id}`), api<Settings>("/admin/settings")])
      .then(([i, s]) => { setInv(i); setCo(s); })
      .catch(e => setError(e.message));
  }, [id]);

  useEffect(() => {
    document.body.classList.add("kma-printing");
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("kma-printing");
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const items = (inv?.items as Row[] | undefined) ?? [];
  const rate = num(inv?.gst_rate);
  const tax = num(inv?.tax);
  const half = Math.round((tax / 2) * 100) / 100;
  const companyName = co.company_name || "KM Technologies";

  return createPortal(
    <div className="kma-print-wrap">
      <div className="kma-print-bar">
        <span>Invoice preview. Use "Save as PDF" in the print dialog to get a PDF.</span>
        <button className="kma-btn primary" onClick={() => window.print()} disabled={!inv}><Printer size={16} /> Print / Save PDF</button>
        <button className="kma-btn ghost" onClick={onClose}><X size={16} /> Close</button>
      </div>
      <ErrorNote message={error} />
      {inv && (
        <article className="kma-invoice">
          <header className="inv-head">
            <div>
              <h1>{companyName}</h1>
              {co.address && <p className="pre">{co.address}</p>}
              <p>{[co.phone, co.email, co.website].filter(Boolean).join(" · ")}</p>
              {co.gstin && <p>GSTIN: {co.gstin}{co.state ? ` · State: ${co.state}` : ""}</p>}
              {co.pan && <p>PAN: {co.pan}</p>}
            </div>
            <div className="inv-meta">
              <h2>{rate > 0 ? "TAX INVOICE" : "INVOICE"}</h2>
              <dl>
                <dt>Invoice no.</dt><dd>{String(inv.number)}</dd>
                <dt>Date</dt><dd>{date(inv.issue_date)}</dd>
                {!!inv.due_date && <><dt>Due date</dt><dd>{date(inv.due_date)}</dd></>}
              </dl>
            </div>
          </header>

          <section className="inv-bill">
            <h3>Bill to</h3>
            <strong>{String(inv.bill_name)}</strong>
            {!!inv.bill_address && <p className="pre">{String(inv.bill_address)}</p>}
            <p>{[inv.bill_phone, inv.bill_email].filter(Boolean).map(String).join(" · ")}</p>
            {!!inv.bill_gstin && <p>GSTIN: {String(inv.bill_gstin)}</p>}
          </section>

          <table className="inv-items">
            <thead>
              <tr><th>#</th><th>Description</th><th className="num">Qty</th><th className="num">Rate</th><th className="num">Amount</th></tr>
            </thead>
            <tbody>
              {items.map((it, i) => (
                <tr key={it.id ?? i}>
                  <td>{i + 1}</td>
                  <td>{String(it.description ?? "")}</td>
                  <td className="num">{num(it.qty)}</td>
                  <td className="num">{money(it.rate)}</td>
                  <td className="num">{money(Math.round(num(it.qty) * num(it.rate) * 100) / 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="inv-sum">
            <div className="inv-words">
              <span>Amount in words</span>
              <strong>{amountInWords(num(inv.total))}</strong>
            </div>
            <dl>
              <dt>Subtotal</dt><dd>{money(inv.subtotal)}</dd>
              {rate > 0 && (inv.inter_state
                ? <><dt>IGST @ {rate}%</dt><dd>{money(tax)}</dd></>
                : <><dt>CGST @ {rate / 2}%</dt><dd>{money(half)}</dd><dt>SGST @ {rate / 2}%</dt><dd>{money(tax - half)}</dd></>)}
              <dt className="grand">Total</dt><dd className="grand">{money(inv.total)}</dd>
              {num(inv.paid) > 0 && <><dt>Paid</dt><dd>{money(inv.paid)}</dd><dt>Balance due</dt><dd>{money(inv.balance)}</dd></>}
            </dl>
          </div>

          {(co.bank_name || co.account_no || co.upi_id) && (
            <section className="inv-pay">
              <h3>Payment details</h3>
              {co.account_name && <p>Account name: {co.account_name}</p>}
              {co.bank_name && <p>Bank: {co.bank_name}</p>}
              {co.account_no && <p>Account no.: {co.account_no}{co.ifsc ? ` · IFSC: ${co.ifsc}` : ""}</p>}
              {co.upi_id && <p>UPI: {co.upi_id}</p>}
            </section>
          )}

          {(!!inv.notes || co.invoice_terms) && (
            <section className="inv-notes">
              {!!inv.notes && <p className="pre">{String(inv.notes)}</p>}
              {co.invoice_terms && <p className="pre muted">{co.invoice_terms}</p>}
            </section>
          )}

          <footer className="inv-foot">
            <p>Thank you for your business.</p>
            <div className="inv-sign">For {companyName}<br /><br /><br />Authorised signatory</div>
          </footer>
        </article>
      )}
    </div>,
    document.body,
  );
}
