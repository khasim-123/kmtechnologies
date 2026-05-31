import { useState } from "react";
import { Mail, ArrowRight, X, Gift, BookOpen, TrendingUp } from "lucide-react";

interface Props { onClose?: () => void; context?: "student" | "college" | "client" | "general"; }

const LEAD_MAGNETS = {
  student: { title:"Free Career Roadmap PDF", sub:"The exact 6-month path from zero to ₹5 LPA IT job", icon:<BookOpen size={20}/>, color:"#4F46E5", bg:"#EEF2FF" },
  college: { title:"Placement Impact Report", sub:"How 5 colleges improved placement by 20–35% in one year", icon:<TrendingUp size={20}/>, color:"#0EA5E9", bg:"#F0F9FF" },
  client:  { title:"Free Project Checklist", sub:"12 things to define before starting a software project", icon:<Gift size={20}/>, color:"#F97316", bg:"#FFF7ED" },
  general: { title:"Free Resource Pack",     sub:"Courses guide, placement stats, and project portfolio PDF", icon:<Mail size={20}/>, color:"#1A3C6E", bg:"#EFF6FF" },
};

export function EmailCapture({ onClose, context = "general" }: Props) {
  const [email, setEmail] = useState("");
  const [name,  setName]  = useState("");
  const [sent,  setSent]  = useState(false);

  const lm = LEAD_MAGNETS[context];

  const submit = () => {
    if (!email.trim() || !name.trim()) return;
    setSent(true);
  };

  return (
    <div className="ec-card">
      {onClose && <button className="ec-close" onClick={onClose} aria-label="Close"><X size={16}/></button>}

      {sent ? (
        <div className="ec-success">
          <div className="ec-success-icon">🎉</div>
          <h3>Thank you, {name}!</h3>
          <p>We'll send the {lm.title} to <strong>{email}</strong> shortly. Also expect a WhatsApp message from our team.</p>
        </div>
      ) : (
        <>
          <div className="ec-lm-icon" style={{ background: lm.bg, color: lm.color }}>{lm.icon}</div>
          <div className="ec-lm-free">Free Download</div>
          <h3 className="ec-lm-title">{lm.title}</h3>
          <p className="ec-lm-sub">{lm.sub}</p>
          <div className="ec-form">
            <input type="text"  className="ec-input" placeholder="Your name"      value={name}  onChange={e=>setName(e.target.value)} />
            <input type="email" className="ec-input" placeholder="Email address"  value={email} onChange={e=>setEmail(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&submit()} />
            <button className="ec-submit" style={{ background: lm.color }} onClick={submit} disabled={!email.trim()||!name.trim()}>
              Send Me the PDF <ArrowRight size={14}/>
            </button>
          </div>
          <p className="ec-note">No spam. Unsubscribe anytime. We also send weekly career tips.</p>
        </>
      )}
    </div>
  );
}

export function EmailCaptureInline({ context = "student" as Props["context"] }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="ec-inline-wrap">
      <EmailCapture context={context} onClose={() => setVisible(false)} />
    </div>
  );
}
