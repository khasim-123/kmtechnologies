import { useState, useEffect, createContext, useContext, useRef, type ReactNode } from "react";
import { X, Calendar, MessageSquare, Phone, User, Mail, ChevronDown, CheckCircle } from "lucide-react";
import { WA_NUMBER } from "../data";
import { saveLead } from "../lib/leads";
import { PHONE_RE, normalisePhone } from "../utils";

type ModalType = "demo" | "meeting" | "quote" | null;

interface BookingCtx { open: (type: ModalType, courseHint?: string) => void; }
const Ctx = createContext<BookingCtx>({ open: () => {} });

export function useBooking() { return useContext(Ctx); }

const COURSES = [".NET Full Stack","Python Full Stack","Java Full Stack","Go Programming","JavaScript & Node.js","C / C++ Programming","Data Structures & Algorithms","DBMS & SQL","1:1 Mentorship","Software Coaching","Other"];
const SERVICES = ["Web Application","Android App","iOS App","Android + iOS App","Final Year Project","1:1 Mentorship","Group Classes","Software Coaching","Other"];
const BATCHES = ["Weekday — Mon–Fri · 7 AM or 7 PM","Weekend — Sat–Sun · 9 AM or 2 PM","Online — Zoom · Flexible timing"];

export function BookingProvider({ children }: { children: ReactNode }) {
  const [type, setType]       = useState<ModalType>(null);
  const [_hint, setHint]      = useState("");
  const [step, setStep]       = useState<"form"|"success">("form");
  const [form, setForm]       = useState({ name:"", email:"", phone:"", interest:"", message:"", batch:"0" });
  const [errors, setErrors]   = useState({ name:"", phone:"" });
  const overlayRef            = useRef<HTMLDivElement>(null);

  const open = (t: ModalType, courseHint = "") => {
    setType(t); setHint(courseHint); setStep("form");
    setForm({ name:"", email:"", phone:"", interest: courseHint, message:"", batch:"0" });
    setErrors({ name:"", phone:"" });
  };
  const close = () => setType(null);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const submit = () => {
    const next = { name:"", phone:"" };
    if (!form.name.trim())       next.name  = "Please enter your name.";
    const d = normalisePhone(form.phone);
    if (!d)                      next.phone = "Please enter your phone number.";
    else if (!PHONE_RE.test(d))  next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (next.name || next.phone) { setErrors(next); return; }

    const label = type === "demo"    ? "FREE DEMO CLASS"
                : type === "meeting" ? "MEETING / CONSULTATION"
                :                     "PROJECT QUOTE";
    const interest = form.interest || (type === "quote" ? "Software Development" : "Course");
    const batch    = BATCHES[parseInt(form.batch)];
    const batchInfo = type === "demo" ? `%0ABatch: ${batch}` : "";
    const text = `Hi, I want to book a ${label}.%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AEmail: ${encodeURIComponent(form.email)}%0AInterest: ${encodeURIComponent(interest)}${batchInfo}${form.message ? `%0AMessage: ${encodeURIComponent(form.message)}` : ""}`;

    saveLead({ name: form.name, phone: form.phone, email: form.email, service: `${label}: ${interest}`,
      message: [form.message, type === "demo" ? `Batch: ${batch}` : ""].filter(Boolean).join("\n") });
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");

    setStep("success");
  };

  const config = {
    demo:    { icon:<Calendar size={20}/>,    color:"#1A3C6E", bg:"#EFF6FF", title:"Book Your Free Demo Class", sub:"Experience our teaching quality before you commit. No payment, no pressure — just a live class.", options: COURSES },
    meeting: { icon:<MessageSquare size={20}/>,color:"#7C3AED", bg:"#F5F3FF", title:"Schedule a Free Consultation", sub:"A free call to discuss your app, your final year project or what you want to learn.", options: SERVICES },
    quote:   { icon:<Phone size={20}/>,       color:"#B45309", bg:"#FFF7ED", title:"Request a Project Quote",   sub:"Tell us what you're building and we'll send a detailed estimate within 24 hours.", options: SERVICES },
  };
  const cfg = type ? config[type] : null;

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {type && cfg && (
        <div className="bm-overlay" ref={overlayRef} onClick={e => { if (e.target === overlayRef.current) close(); }} role="dialog" aria-modal="true" aria-label={cfg.title}>
          <div className="bm-card">
            <button className="bm-close" onClick={close} aria-label="Close"><X size={18}/></button>

            {step === "success" ? (
              <div className="bm-success">
                <div className="bm-success-icon"><CheckCircle size={44} strokeWidth={1.5}/></div>
                <h2>Request Sent!</h2>
                <p>We'll confirm your booking within 2 hours on WhatsApp. Check your messages.</p>
                <button className="bm-submit" onClick={close}>Done</button>
              </div>
            ) : (
              <>
                <div className="bm-header">
                  <div className="bm-header-icon" style={{ background: cfg.bg, color: cfg.color }}>{cfg.icon}</div>
                  <div>
                    <h2 className="bm-title">{cfg.title}</h2>
                    <p className="bm-sub">{cfg.sub}</p>
                  </div>
                </div>

                <div className="bm-form">
                  <div className="bm-row">
                    <div className="bm-field">
                      <label><User size={13}/> Full Name *</label>
                      <input type="text" placeholder="Your name" value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))} />
                      {errors.name && <span className="bm-error">{errors.name}</span>}
                    </div>
                    <div className="bm-field">
                      <label><Phone size={13}/> WhatsApp Number *</label>
                      <input type="tel" placeholder="98765 43210" value={form.phone} onChange={e => setForm(p=>({...p,phone:e.target.value}))} />
                      {errors.phone && <span className="bm-error">{errors.phone}</span>}
                    </div>
                  </div>
                  <div className="bm-field">
                    <label><Mail size={13}/> Email Address</label>
                    <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} />
                  </div>
                  <div className="bm-field">
                    <label><ChevronDown size={13}/> {type === "quote" ? "Service Required" : "Course / Interest"}</label>
                    <select value={form.interest} onChange={e => setForm(p=>({...p,interest:e.target.value}))}>
                      <option value="">Select…</option>
                      {cfg.options.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                  {type === "demo" && (
                    <div className="bm-field">
                      <label><Calendar size={13}/> Preferred Batch</label>
                      <select value={form.batch} onChange={e => setForm(p=>({...p,batch:e.target.value}))}>
                        {BATCHES.map((b,i) => <option key={i} value={String(i)}>{b}</option>)}
                      </select>
                    </div>
                  )}
                  <div className="bm-field">
                    <label>Message (optional)</label>
                    <textarea rows={3} placeholder="Anything you'd like us to know…" value={form.message} onChange={e => setForm(p=>({...p,message:e.target.value}))} />
                  </div>
                  <button className="bm-submit" style={{ background: cfg.color }} onClick={submit}>
                    {type === "demo" ? "📲 Book on WhatsApp →" : type === "meeting" ? "📅 Schedule Meeting →" : "💬 Request Quote →"}
                  </button>
                  <p className="bm-disclaimer">We'll confirm on WhatsApp within 2 hours. No spam, ever.</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
