import { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, ArrowRight, GraduationCap, Building2, Briefcase, Code2, BookOpen } from "lucide-react";
import logoImage     from "../assets/logo.png";
import { WA_NUMBER } from "../data";
import { useTheme }  from "../hooks/useTheme";
import { useNavigation, type Page } from "../context/Navigation";
import { useBooking } from "./BookingModal";

const LINKS: { label: string; page: Page; icon: React.ReactNode; sub: string }[] = [
  { label:"Students",  page:"page-students", icon:<GraduationCap size={16}/>, sub:"Courses & career paths" },
  { label:"Colleges",  page:"page-colleges", icon:<Building2 size={16}/>,     sub:"Workshops & placement drives" },
  { label:"Services",  page:"page-services", icon:<Code2 size={16}/>,         sub:"Web, mobile & enterprise" },
  { label:"Portfolio", page:"page-portfolio",icon:<Briefcase size={16}/>,     sub:"Projects & case studies" },
  { label:"Training",  page:"page-training", icon:<BookOpen size={16}/>,      sub:"All 24 courses" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef  = useRef<HTMLButtonElement>(null);
  const { dark, toggle } = useTheme();
  const { page, navigate } = useNavigation();
  const { open: openModal } = useBooking();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", h, { passive:true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("button")?.focus();
    const k = (e: KeyboardEvent) => { if (e.key==="Escape") { setOpen(false); btnRef.current?.focus(); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const go = (p: Page) => { setOpen(false); navigate(p); window.scrollTo({top:0}); };

  return (
    <>
      <nav className={`nav3${scrolled?" nav3-scrolled":""}`} aria-label="Main navigation">
        <div className="nav3-inner">
          {/* Logo */}
          <button className="nav3-logo" onClick={() => { navigate("home"); window.scrollTo({top:0}); }} aria-label="Home">
            <div className="nav3-logo-mark"><img src={logoImage} alt="KM Technologies" style={{ width:"100%",height:"100%",objectFit:"cover" }}/></div>
            <div>
              <div className="nav3-logo-name">KM Technologies</div>
              <div className="nav3-logo-tag">Build · Train · Deliver</div>
            </div>
          </button>

          {/* Desktop links */}
          <ul className="nav3-links">
            {LINKS.map(l => (
              <li key={l.label}>
                <button className={`nav3-link${page===l.page?" nav3-link-active":""}`} onClick={() => go(l.page)}>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right — theme toggle + single CTA */}
          <div className="nav3-right">
            <button className="nav3-theme" onClick={toggle} aria-label={dark?"Light mode":"Dark mode"}>
              {dark ? <Sun size={16}/> : <Moon size={16}/>}
            </button>
            <button className="nav3-cta" onClick={() => openModal("demo")}>
              Book Free Demo <ArrowRight size={14}/>
            </button>
          </div>

          {/* Mobile */}
          <div className="nav3-mobile-right">
            <button className="nav3-theme" onClick={toggle} aria-label="Toggle theme">{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
            <button ref={btnRef} className="nav3-hamburger" onClick={()=>setOpen(o=>!o)} aria-label="Menu" aria-expanded={open} aria-controls="nav3-menu">
              {open ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div id="nav3-menu" ref={menuRef} className={`nav3-mobile-menu${open?" open":""}`} aria-hidden={!open}>
        {LINKS.map(l => (
          <button key={l.label} className={`nav3-mobile-link${page===l.page?" active":""}`} tabIndex={open?0:-1} onClick={()=>go(l.page)}>
            <div className="nav3-ml-icon">{l.icon}</div>
            <div>
              <div className="nav3-ml-label">{l.label}</div>
              <div className="nav3-ml-sub">{l.sub}</div>
            </div>
            <ArrowRight size={14} style={{ marginLeft:"auto", color:"var(--muted)" }}/>
          </button>
        ))}
        <div className="nav3-mobile-ctas">
          <button className="nav3-cta" style={{ flex:1, justifyContent:"center" }} onClick={()=>{openModal("demo");setOpen(false);}}>
            Book Free Demo
          </button>
        </div>
        <a href={`https://wa.me/${WA_NUMBER}?text=Hi`} target="_blank" rel="noopener noreferrer" className="nav3-wa-link">
          💬 Chat on WhatsApp
        </a>
      </div>
    </>
  );
}
