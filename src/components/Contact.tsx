import { useState, useEffect, useRef } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WA_NUMBER, PHONE_DISPLAY, PHONE_TEL } from "../data";
import { PHONE_RE, normalisePhone } from "../utils";
import { useToast } from "./Toast";
import { SplitWords } from "./fx/SplitWords";
import { saveLead } from "../lib/leads";
import { Mail, MapPin, Phone, Globe, Smartphone, GraduationCap, UserRound, Users, Presentation, MoreHorizontal, ArrowUpRight, Check, ShieldCheck, Sparkles, Clock3 } from "lucide-react";

const EMAIL = "kmtechnologies.business@outlook.com";

const CHANNELS = [
  { icon: <Phone size={18}/>, label: "Call us", val: PHONE_DISPLAY, href: `tel:${PHONE_TEL}`, tone: "blue" },
  { icon: <WhatsAppIcon size={18}/>, label: "WhatsApp", val: "Chat with us", href: `https://wa.me/${WA_NUMBER}?text=Hi, I'd like to know more about KM Technologies`, tone: "green", external: true },
  { icon: <Mail size={18}/>, label: "Email", val: EMAIL, href: `mailto:${EMAIL}`, tone: "violet" },
];

const SERVICES = [
  { icon: <Globe size={15}/>, label: "Web app development" },
  { icon: <Smartphone size={15}/>, label: "Android / iOS app development" },
  { icon: <GraduationCap size={15}/>, label: "Final year project support" },
  { icon: <UserRound size={15}/>, label: "1:1 mentorship" },
  { icon: <Users size={15}/>, label: "Group classes" },
  { icon: <Presentation size={15}/>, label: "Software coaching" },
  { icon: <MoreHorizontal size={15}/>, label: "Other" },
];
const SHORT: Record<string, string> = { "Web app development": "Web app", "Android / iOS app development": "Android / iOS app", "Final year project support": "Final year project" };
const APP_SERVICES = ["Web app development", "Android / iOS app development"];

type Errors = Record<"name" | "phone" | "email" | "service" | "msg", string>;
const emptyErrors: Errors = { name: "", phone: "", email: "", service: "", msg: "" };
const emptyForm = { name: "", phone: "", email: "", company: "", service: "", budget: "", msg: "" };

export function Contact({ heading = true }: { heading?: boolean }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Errors>(emptyErrors);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toast = useToast();
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const set = (key: keyof typeof form, value: string) => {
    setForm(f => ({ ...f, [key]: value }));
    if (key in errors && errors[key as keyof Errors]) setErrors(e => ({ ...e, [key]: "" }));
  };
  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(key, e.target.value);

  const submit = () => {
    const next = { ...emptyErrors }; const digits = normalisePhone(form.phone);
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email address."; else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!digits) next.phone = "Please enter your phone number."; else if (!PHONE_RE.test(digits)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!form.service) next.service = "Please choose what you need help with.";
    if (!form.msg.trim()) next.msg = "Please tell us a little about your requirement.";
    if (Object.values(next).some(Boolean)) { setErrors(next); return; }
    setErrors(emptyErrors); setSubmitting(true);
    const lines = ["Hi,", "", `Name: ${form.name}`, `Phone: ${form.phone}`, `Email: ${form.email}`, `Company / College: ${form.company || "Not specified"}`, `Service: ${form.service}`, `Budget: ${form.budget || "Not specified"}`, `Message: ${form.msg}`];
    saveLead({ name: form.name, phone: form.phone, email: form.email, service: form.service,
      message: [form.msg, form.company && `Company / college: ${form.company}`, form.budget && `Budget: ${form.budget}`].filter(Boolean).join("\n") });
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
    setSent(true); toast("Your request is ready to send on WhatsApp."); setForm(emptyForm);
    timerRef.current = setTimeout(() => { setSent(false); setSubmitting(false); }, 6000);
  };

  const isApp = APP_SERVICES.includes(form.service);

  return (
    <section id="contact" className={`xsec xcontact${heading ? "" : " xcontact-bare"}`} aria-labelledby="contact-title">
      <div className="xcontact-bg" aria-hidden="true"><i/><i/><i/></div>
      <div className="xwrap">
        {heading && <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Let's talk</span>
          <SplitWords id="contact-title" className="xtitle" parts={["Tell us what you need.", { br: true }, { text: "We'll take it from there.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal style={{ "--rd": ".2s" } as React.CSSProperties}>
            A free consultation for your app, your final year project or your learning plan — honest advice and a clear next step, no commitment.
          </p>
        </header>}

        <div className="xcontact-grid">
          {/* Direct channels */}
          <aside className="xcontact-card" data-reveal="up" data-spot>
            <div className="xcard-spot" aria-hidden="true"/>
            <div className="xcontact-card-grid" aria-hidden="true"/>
            <div className="xcontact-orbit" aria-hidden="true"><span/><span/></div>
            <span className="xcontact-badge"><span className="xchip-dot"/>Talk to a real developer</span>
            <h3>Prefer a quick chat?</h3>
            <p>Call, WhatsApp or email us directly — whichever is easiest for you.</p>

            <div className="xchannels">
              {CHANNELS.map(c => (
                <a key={c.label} href={c.href} className={`xchannel xchannel-${c.tone}`} data-magnetic
                   {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="xchannel-ico">{c.icon}</span>
                  <span className="xchannel-text"><small>{c.label}</small><b>{c.val}</b></span>
                  <ArrowUpRight size={16} className="xchannel-arrow"/>
                </a>
              ))}
            </div>

            <ul className="xcontact-perks">
              <li><Sparkles size={14}/>Free first consultation</li>
              <li><ShieldCheck size={14}/>Your details stay private</li>
              <li><Clock3 size={14}/>Clear quote, no hidden costs</li>
            </ul>
            <div className="xcontact-loc"><MapPin size={14}/>Markapur, Andhra Pradesh · working with clients everywhere</div>
          </aside>

          {/* Form */}
          <form className={`xform ${sent ? "is-sent" : ""}`} data-reveal="up" style={{ "--rd": ".12s" } as React.CSSProperties}
                onSubmit={e => { e.preventDefault(); submit(); }} noValidate>
            <div className="xform-head">
              <h3>Send us your requirement</h3>
              <span>Takes under a minute</span>
            </div>

            <fieldset className="xform-services" aria-describedby={errors.service ? "c-service-err" : undefined}>
              <legend>What do you need help with?</legend>
              <div className="xform-chips">
                {SERVICES.map(s => (
                  <label key={s.label} className={`xform-chip ${form.service === s.label ? "is-on" : ""}`}>
                    <input type="radio" name="service" value={s.label} checked={form.service === s.label} onChange={update("service")}/>
                    {s.icon}<span>{SHORT[s.label] ?? s.label}</span>
                  </label>
                ))}
              </div>
              {errors.service && <div className="xform-err" id="c-service-err" role="alert">{errors.service}</div>}
            </fieldset>

            <div className="xform-row">
              <Field id="c-name" label="Your name" error={errors.name}>
                <input id="c-name" value={form.name} onChange={update("name")} placeholder=" " autoComplete="name"/>
              </Field>
              <Field id="c-phone" label="Phone number" error={errors.phone}>
                <input id="c-phone" type="tel" value={form.phone} onChange={update("phone")} placeholder=" " autoComplete="tel"/>
              </Field>
            </div>
            <div className="xform-row">
              <Field id="c-email" label="Email address" error={errors.email}>
                <input id="c-email" type="email" value={form.email} onChange={update("email")} placeholder=" " autoComplete="email"/>
              </Field>
              <Field id="c-company" label="Company or college (optional)">
                <input id="c-company" value={form.company} onChange={update("company")} placeholder=" " autoComplete="organization"/>
              </Field>
            </div>
            {isApp && (
              <Field id="c-budget" label="Budget (optional)" select>
                <select id="c-budget" value={form.budget} onChange={update("budget")}>
                  <option value="">Not sure yet</option><option>Under ₹50,000</option><option>₹50,000–₹2 lakh</option>
                  <option>₹2–₹5 lakh</option><option>Above ₹5 lakh</option>
                </select>
              </Field>
            )}
            <Field id="c-msg" label="Tell us briefly what you need" error={errors.msg}>
              <textarea id="c-msg" value={form.msg} onChange={update("msg")} placeholder=" " rows={4}/>
            </Field>

            <button className="xbtn xbtn-primary xbtn-lg xform-submit" type="submit" disabled={submitting} data-magnetic>
              <WhatsAppIcon size={18}/><span>{submitting ? "Opening WhatsApp…" : "Send on WhatsApp"}</span>
            </button>
            <p className="xform-note">Opens WhatsApp with your details filled in — just press send.</p>

            <div className="xform-done" role="status" aria-live="polite">
              {sent && <>
                <span className="xform-done-ico"><Check size={30} strokeWidth={3}/></span>
                <b>Almost done!</b>
                <span>Press send in WhatsApp and we'll get back to you soon.</span>
              </>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, error, select, children }: { id: string; label: string; error?: string; select?: boolean; children: React.ReactNode }) {
  return (
    <div className={`xfield ${select ? "xfield-select" : ""} ${error ? "has-error" : ""}`}>
      {children}
      <label htmlFor={id}>{label}</label>
      {error && <div className="xform-err" role="alert">{error}</div>}
    </div>
  );
}
