import { useState, useEffect, useRef } from "react";
import { BATCHES, DEMO_COURSES, NEXT_BATCH_DATE, SEATS_LEFT, WA_NUMBER } from "../data";
import { PHONE_RE, normalisePhone } from "../utils";
import { useToast } from "./Toast";

export function DemoClassSection() {
  const [selectedBatch, setSelectedBatch] = useState(0);
  const [form, setForm] = useState({ name:"", phone:"", course:".NET Full Stack" });
  const [errors, setErrors] = useState({ name:"", phone:"" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toast = useToast();

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const submit = () => {
    const next = { name:"", phone:"" };
    if (!form.name.trim()) next.name = "Please enter your name.";
    const digits = normalisePhone(form.phone);
    if (!digits) next.phone = "Please enter your phone number.";
    else if (!PHONE_RE.test(digits)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (next.name || next.phone) { setErrors(next); return; }

    setErrors({ name:"", phone:"" });
    setSubmitting(true);
    const batch = BATCHES[selectedBatch];
    const text = ["Hi, I want to book a FREE DEMO class.",`Name: ${encodeURIComponent(form.name)}`,`Phone: ${encodeURIComponent(form.phone)}`,`Course: ${encodeURIComponent(form.course)}`,`Batch: ${encodeURIComponent(batch.label)} (${encodeURIComponent(batch.time)})`].join("%0A");
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
    toast("Demo class booked! We'll confirm your slot within 2 hours. 🎓");
    setForm({ name:"", phone:"", course:".NET Full Stack" });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { setSent(false); setSubmitting(false); }, 6000);
  };

  return (
    <section id="demo">
      <div className="demo-inner">
        <div className="fade-in">
          <div className="demo-badge-row">
            <span className="demo-badge" style={{ background:"#F0FDF4", color:"#166534" }}>✅ 100% Free — No obligations</span>
            <span className="demo-badge" style={{ background:"#EFF6FF", color:"#1D4ED8" }}>🎓 By Industry Experts</span>
          </div>
          <div className="sec-label">Free Demo Class</div>
          <h2 className="sec-title" style={{ fontSize:34, marginBottom:14 }}>Try before you pay.<br />Book a free demo class.</h2>
          <p style={{ fontSize:15, color:"var(--muted)", lineHeight:1.8, marginBottom:28 }}>Not sure if this is the right course for you? Join one free demo class — no payment, no pressure. Experience our teaching style and ask any questions before you enrol.</p>
          <div className="demo-stats-grid">
            {[["500+","Students placed in IT companies"],["₹3–8 LPA","Average starting salary after training"],["10+","Years of combined trainer experience"],["4 Stacks",".NET · Python · Java · Go"]].map(([num,label]) => (
              <div key={label} className="demo-stat-card">
                <div className="demo-stat-num">{num}</div>
                <div className="demo-stat-label">{label}</div>
              </div>
            ))}
          </div>
          <div className="emi-callout">💳 Easy EMI available — start your course from as low as <strong>₹2,500/month</strong>. No interest, no hidden charges.</div>
        </div>
        <div className="fade-in">
          <div className="demo-form-wrap">
            <h3>Book Your Free Demo</h3>
            <p>Select your preferred batch time and course — we'll confirm within 2 hours on WhatsApp.</p>
            <div className="seats-badge">🔥 <span>Next batch: <strong>{NEXT_BATCH_DATE}</strong> · Only <strong>{SEATS_LEFT} seats</strong> remaining</span></div>
            <div style={{ fontSize:11, fontWeight:700, color:"var(--primary)", letterSpacing:".05em", textTransform:"uppercase", marginBottom:8 }}>Preferred Batch</div>
            <div className="batch-grid">
              {BATCHES.map((b,i) => (
                <button key={b.label} type="button" className={`batch-opt${selectedBatch===i?" selected":""}`} onClick={() => setSelectedBatch(i)}>
                  <div className="batch-opt-label">{b.label}</div>
                  <div className="batch-opt-time">{b.time}</div>
                </button>
              ))}
            </div>
            <div className="form-group">
              <label htmlFor="demo-course">Course</label>
              <select id="demo-course" name="course" value={form.course} onChange={e => setForm({...form,course:e.target.value})}>
                {DEMO_COURSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="demo-name">Your Name</label>
                <input id="demo-name" name="name" type="text" value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="Full name" aria-describedby={errors.name?"demo-name-err":undefined} />
                {errors.name && <div id="demo-name-err" className="form-error" role="alert">{errors.name}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="demo-phone">WhatsApp Number</label>
                <input id="demo-phone" name="phone" type="tel" value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} placeholder="98765 43210 or +91…" aria-describedby={errors.phone?"demo-phone-err":undefined} />
                {errors.phone && <div id="demo-phone-err" className="form-error" role="alert">{errors.phone}</div>}
              </div>
            </div>
            <div className="emi-note">💳 EMI from ₹2,500/month · 0% interest · Pay after demo</div>
            <button className="form-submit" onClick={submit} disabled={submitting}>
              📲 {submitting ? "Opening WhatsApp…" : "Book Free Demo on WhatsApp"}
            </button>
            {sent && <div className="form-success" role="status">✓ Request sent! We'll confirm your demo slot within 2 hours.</div>}
            <p style={{ fontSize:11, color:"var(--muted)", textAlign:"center", marginTop:12 }}>No spam. No calls without permission. Just a class.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
