import { useState, useEffect, useRef } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WA_NUMBER } from "../data";
import { PHONE_RE, normalisePhone } from "../utils";
import { useToast } from "./Toast";

const CONTACT_ITEMS: { icon: string; label: string; val: string; copyVal?: string; href: string | null }[] = [
  { icon:"📞", label:"Phone / WhatsApp", val:"+91 9346819082",                      copyVal:"+919346819082",                          href:"tel:+919346819082"                                     },
  { icon:"📧", label:"Email",            val:"kmtechnologies.business@outlook.com", copyVal:"kmtechnologies.business@outlook.com",    href:"mailto:kmtechnologies.business@outlook.com"            },
  { icon:"📍", label:"Location",         val:"Hyderabad, Telangana — 500032",       href:null                                                                                                       },
  { icon:"🔗", label:"LinkedIn",         val:"Khasim Meeravali Dudekula",           href:"https://www.linkedin.com/in/khasim-meeravali-dudekula" },
];

export function Contact() {
  const [form, setForm] = useState({ name:"", phone:"", email:"", type:"business", msg:"" });
  const [errors, setErrors] = useState({ name:"", phone:"" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toast = useToast();

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch { /* clipboard not available */ }
  };

  const submit = () => {
    const next = { name:"", phone:"" };
    if (!form.name.trim()) next.name = "Please enter your name.";
    const digits = normalisePhone(form.phone);
    if (!digits) next.phone = "Please enter your phone number.";
    else if (!PHONE_RE.test(digits)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (next.name || next.phone) { setErrors(next); return; }

    setErrors({ name:"", phone:"" });
    setSubmitting(true);

    const text = ["Hi,","",`Name: ${encodeURIComponent(form.name)}`,`Phone: ${encodeURIComponent(form.phone)}`,`Email: ${encodeURIComponent(form.email)}`,`Type: ${encodeURIComponent(form.type)}`,`Message: ${encodeURIComponent(form.msg)}`].join("%0A");
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");

    setSent(true);
    toast("Message sent! We'll reply within 24 hours.");
    setForm({ name:"", phone:"", email:"", type:"business", msg:"" });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { setSent(false); setSubmitting(false); }, 6000);
  };

  return (
    <section id="contact">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">Get in touch</div>
          <h2 className="sec-title">Let's build something together</h2>
          <p className="sec-sub">Whether you need a web app, mobile app, training or a college workshop — reach out and we'll get back to you within 24 hours.</p>
        </div>
        <div className="contact-grid">
          <div className="fade-in">
            <h3 style={{ fontSize:22, fontWeight:700, color:"var(--primary)", marginBottom:12 }}>Talk to us directly</h3>
            <p style={{ fontSize:14, color:"var(--muted)", lineHeight:1.8, marginBottom:26 }}>Based in Hyderabad. Working with clients and students across India. Reach out anytime by WhatsApp or email for fast support and project guidance.</p>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {CONTACT_ITEMS.map(({ icon, label, val, copyVal, href }) => (
                <div key={label} style={{ display:"flex", alignItems:"center", gap:13 }}>
                  <div className="ci-icon" aria-hidden="true">{icon}</div>
                  <div style={{ flex:1 }}>
                    <div className="ci-label">{label}</div>
                    {href
                      ? <a href={href} className="ci-value" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>{val}</a>
                      : <div className="ci-value">{val}</div>
                    }
                  </div>
                  {copyVal && (
                    <button className={`copy-btn${copied === label ? " copied" : ""}`} onClick={() => copyText(copyVal, label)} aria-label={`Copy ${label}`}>
                      {copied === label ? "✓" : "⎘"}
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div style={{ marginTop:24 }}>
              <a href={`https://wa.me/${WA_NUMBER}?text=Hi, I need help with a project`} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <WhatsAppIcon size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="fade-in">
            <div className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="c-name">Your Name</label>
                  <input id="c-name" name="name" type="text" value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="Enter your name" aria-describedby={errors.name?"c-name-err":undefined} />
                  {errors.name && <div id="c-name-err" className="form-error" role="alert">{errors.name}</div>}
                </div>
                <div className="form-group">
                  <label htmlFor="c-phone">Phone / WhatsApp</label>
                  <input id="c-phone" name="phone" type="tel" value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} placeholder="98765 43210 or +91…" aria-describedby={errors.phone?"c-phone-err":undefined} />
                  {errors.phone && <div id="c-phone-err" className="form-error" role="alert">{errors.phone}</div>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="c-email">Email</label>
                <input id="c-email" name="email" type="email" value={form.email} onChange={e => setForm({...form,email:e.target.value})} placeholder="your@email.com" />
              </div>
              <div className="form-group">
                <label htmlFor="c-type">I am a</label>
                <select id="c-type" name="type" value={form.type} onChange={e => setForm({...form,type:e.target.value})}>
                  <option value="business">Business / Startup — need a web or mobile app</option>
                  <option value="student">Student — looking for training</option>
                  <option value="college">College — looking for workshops</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="c-msg">Tell us what you need</label>
                <textarea id="c-msg" name="message" value={form.msg} onChange={e => setForm({...form,msg:e.target.value})} placeholder="Describe your requirement briefly..." />
              </div>
              <button className="form-submit" onClick={submit} disabled={submitting}>
                {submitting ? "Opening WhatsApp…" : "Send Message ↗"}
              </button>
              {sent && <div className="form-success" role="status">✓ Thank you! We will contact you within 24 hours.</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
