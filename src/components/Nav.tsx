import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, ArrowRight, Smartphone, GraduationCap, UserRound, BookOpen, Home, Info, Mail } from "lucide-react";
import logoImage     from "../assets/logo.png";
import { WA_NUMBER } from "../data";
import { useNavigation, type Page } from "../context/Navigation";
import { linkProps } from "../data/routes";
import { useBooking } from "./BookingModal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const LINKS: { label: string; page: Page; icon: React.ReactNode; sub: string; target?: string; desktop?: boolean }[] = [
  { label:"Home", page:"home", icon:<Home size={18}/>, sub:"KM Technologies", desktop:false },
  { label:"App Development", page:"page-services", icon:<Smartphone size={18}/>, sub:"Web, Android & iOS apps" },
  { label:"Final Year Projects", page:"page-projects", icon:<GraduationCap size={18}/>, sub:"Idea to viva, with guidance" },
  { label:"Mentoring", page:"page-mentoring", icon:<UserRound size={18}/>, sub:"1:1, group classes & coaching" },
  { label:"Courses", page:"page-training", icon:<BookOpen size={18}/>, sub:"Software development courses" },
  { label:"About", page:"page-about", icon:<Info size={18}/>, sub:"Our team and approach" },
  { label:"Contact", page:"page-contact", icon:<Mail size={18}/>, sub:"Start a conversation" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const menuRef  = useRef<HTMLDivElement>(null);
  const btnRef   = useRef<HTMLButtonElement>(null);
  const listRef  = useRef<HTMLUListElement>(null);
  const pillRef  = useRef<HTMLSpanElement>(null);
  const { page, navigate } = useNavigation();
  const { open: openModal } = useBooking();

  // Compact style once the page is scrolled; the bar always stays visible.
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    h();
    window.addEventListener("scroll", h, { passive:true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("x-menu-open", open);
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const k = (e: KeyboardEvent) => { if (e.key==="Escape") { setOpen(false); btnRef.current?.focus(); } };
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.documentElement.classList.remove("x-menu-open"); };
  }, [open]);

  // Sliding hover indicator
  const movePill = useCallback((el: HTMLElement | null) => {
    const pill = pillRef.current, list = listRef.current;
    if (!pill || !list) return;
    if (!el) { pill.style.opacity = "0"; return; }
    const r = el.getBoundingClientRect(), lr = list.getBoundingClientRect();
    pill.style.opacity = "1";
    pill.style.width = `${r.width}px`;
    pill.style.transform = `translateX(${r.left - lr.left}px)`;
  }, []);
  const toActive = useCallback(() => movePill(listRef.current?.querySelector<HTMLElement>(".xnav-link.is-active") ?? null), [movePill]);
  useEffect(() => { const id = requestAnimationFrame(toActive); window.addEventListener("resize", toActive); return () => { cancelAnimationFrame(id); window.removeEventListener("resize", toActive); }; }, [page, toActive]);

  const go = (p: Page, target?: string) => {
    setOpen(false); navigate(p);
    if (target) window.setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior:"smooth", block:"start" }), 80);
  };
  const isActive = (l: typeof LINKS[number]) => page === l.page && !l.target && l.page !== "home";

  return (
    <>
      <header className={`xnav${scrolled ? " is-scrolled" : ""}`}>
        <nav className="xnav-bar" aria-label="Main navigation">
          <a className="xnav-logo" {...linkProps("home", () => { go("home"); window.scrollTo({ top:0 }); })} aria-label="KM Technologies — home">
            <span className="xnav-logo-mark"><img src={logoImage} alt=""/></span>
            <span className="xnav-logo-text">
              <span className="xnav-logo-name">KM Technologies</span>
              <span className="xnav-logo-tag">Build · Mentor · Deliver</span>
            </span>
          </a>

          <ul className="xnav-links" ref={listRef} onMouseLeave={toActive}>
            <span className="xnav-pill" ref={pillRef} aria-hidden="true"/>
            {LINKS.filter(l => l.desktop !== false).map(l => (
              <li key={l.label}>
                <a className={`xnav-link${isActive(l) ? " is-active" : ""}`} aria-current={isActive(l) ? "page" : undefined}
                   onMouseEnter={e => movePill(e.currentTarget)} onFocus={e => movePill(e.currentTarget)} {...linkProps(l.page, () => go(l.page, l.target))}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="xnav-right">
            <button className="xbtn xbtn-primary xbtn-sm xnav-cta" data-magnetic onClick={() => openModal("meeting")}>
              <span>Free Consultation</span><ArrowRight size={14}/>
            </button>
            <button ref={btnRef} className={`xnav-burger${open ? " is-open" : ""}`} onClick={() => setOpen(o => !o)}
                    aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="xnav-menu">
              {open ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </nav>
      </header>

      <div id="xnav-menu" ref={menuRef} className={`xnav-menu${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="xnav-menu-glow" aria-hidden="true"/>
        <div className="xnav-menu-list">
          {LINKS.map((l, i) => (
            <a key={l.label} style={{ "--i": i } as React.CSSProperties}
               className={`xnav-mlink${isActive(l) ? " is-active" : ""}`} {...linkProps(l.page, () => go(l.page, l.target))}>
              <span className="xnav-mlink-icon">{l.icon}</span>
              <span className="xnav-mlink-text"><span className="xnav-mlink-label">{l.label}</span><span className="xnav-mlink-sub">{l.sub}</span></span>
              <ArrowRight size={16} className="xnav-mlink-arrow"/>
            </a>
          ))}
        </div>
        <div className="xnav-menu-ctas" style={{ "--i": LINKS.length } as React.CSSProperties}>
          <button className="xbtn xbtn-primary" onClick={() => { openModal("meeting"); setOpen(false); }}>Get a Free Consultation <ArrowRight size={16}/></button>
          <a className="xbtn xbtn-ghost" href={`https://wa.me/${WA_NUMBER}?text=Hi`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16}/> Chat on WhatsApp</a>
        </div>
      </div>
    </>
  );
}
