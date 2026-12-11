import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({ title, onClose, children, footer, wide }: {
  title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>(".kma-modal-body input, .kma-modal-body select, .kma-modal-body textarea")?.focus();
  }, []);
  return (
    <div className="kma-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`kma-modal${wide ? " wide" : ""}`} role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <header className="kma-modal-head">
          <h2>{title}</h2>
          <button className="kma-icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </header>
        <div className="kma-modal-body">{children}</div>
        {footer && <footer className="kma-modal-foot">{footer}</footer>}
      </div>
    </div>
  );
}

const TONES: Record<string, string> = {
  New: "blue", Contacted: "violet", "Proposal Sent": "amber", Won: "green", Lost: "gray",
  Planned: "blue", "In Progress": "violet", "On Hold": "amber", Completed: "green", Cancelled: "gray",
  Enquiry: "blue", Active: "violet", Dropped: "gray",
  Draft: "gray", Sent: "blue", Partial: "amber", Paid: "green", Overdue: "red",
};

export function Badge({ value }: { value: unknown }) {
  const v = String(value ?? "");
  if (!v) return null;
  return <span className={`kma-badge ${TONES[v] ?? "gray"}`}>{v}</span>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="kma-empty">{children}</div>;
}

export function ErrorNote({ message }: { message: string }) {
  if (!message) return null;
  return <div className="kma-error" role="alert">{message}</div>;
}
