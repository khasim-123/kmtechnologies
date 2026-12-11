import { useEffect, useRef, useState } from "react";
import { LayoutDashboard, Store, Stethoscope, Scale } from "lucide-react";
import hrScreen from "../../assets/photos/analytics-dashboard.webp";
import posScreen from "../../assets/photos/pos-terminal.webp";
import opdScreen from "../../assets/photos/doctors-tablet.webp";
import caseScreen from "../../assets/photos/office-documents.webp";

const APPS = [
  { icon: LayoutDashboard, title: "Business dashboards & HR", text: "Employees, attendance, leave and reports in one place.", tags: ["Web app", "Admin panel"], img: hrScreen },
  { icon: Store, title: "Restaurant & retail POS", text: "Orders, tables, billing and kitchen screens that stay fast at rush hour.", tags: ["Tablet", "Android"], img: posScreen },
  { icon: Stethoscope, title: "Hospital & clinic apps", text: "Appointments, patient queues, records and digital billing.", tags: ["Web + mobile"], img: opdScreen },
  { icon: Scale, title: "Case & document management", text: "Secure documents, workflows and role-based access for teams.", tags: ["Web app", "Cloud"], img: caseScreen },
];
const DURATION = 5200;

/** "What we can build" slider: tabbed app types with a wiping, slowly zooming screen. */
export function AppShowcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => setI(n => (n + 1) % APPS.length), DURATION);
    return () => window.clearTimeout(id);
  }, [i, paused, reduce]);

  // On phones the list is a swipe row: keep the active app in view (horizontal scroll only).
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth + 2) return;
    const item = list.children[i] as HTMLElement | undefined;
    if (item) list.scrollTo({ left: item.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
  }, [i, reduce]);

  return (
    <div className="xsc" data-reveal="up" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div ref={listRef} className="xsc-list" role="tablist" aria-label="Types of apps we build">
        {APPS.map((a, k) => {
          const Icon = a.icon;
          return (
            <button key={a.title} role="tab" aria-selected={k === i} className={`xsc-item${k === i ? " is-on" : ""}`} onClick={() => setI(k)}>
              <span className="xsc-ico"><Icon size={18}/></span>
              <span className="xsc-text">
                <b>{a.title}</b>
                <small>{a.text}</small>
                <span className="xsc-tags">{a.tags.map(t => <em key={t}>{t}</em>)}</span>
              </span>
              <span className="xsc-bar"><i key={i} className={paused || reduce ? "is-paused" : ""} style={{ animationDuration: `${DURATION}ms` }}/></span>
            </button>
          );
        })}
      </div>
      <div className="xsc-stage" aria-hidden="true">
        <div className="xsc-device">
          <div className="xsc-bar-top"><i/><i/><i/><span>{APPS[i].title}</span></div>
          <div className="xsc-screens">
            {APPS.map((a, k) => (
              <div key={a.title} className={`xsc-screen${k === i ? " is-on" : ""}`}><img src={a.img} alt="" loading="lazy"/></div>
            ))}
          </div>
        </div>
        <span className="xsc-note">The kind of apps we build</span>
      </div>
    </div>
  );
}
