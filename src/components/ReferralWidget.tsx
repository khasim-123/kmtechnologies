import { useState } from "react";
import { Gift, Copy, Check, Share2, Users, IndianRupee, ArrowRight } from "lucide-react";
import { getUser } from "../lib/auth";

function generateReferralCode(name: string): string {
  const clean = name.replace(/\s+/g,"").toUpperCase().slice(0,4);
  const num   = Math.floor(1000+Math.random()*9000);
  return `KM${clean}${num}`;
}

export function ReferralWidget() {
  const user = getUser();
  const [code]     = useState(() => user ? generateReferralCode(user.name) : "KMREF2026");
  const [copied,   setCopied]  = useState(false);
  const [tab, setTab] = useState<"share"|"track">("share");

  const link = `https://kmtechnologies.in/?ref=${code}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(link).catch(()=>{});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWA = () => {
    const msg = `Hey! I'm training at KM Technologies and it's been amazing. Use my referral link to get ₹500 off your course fee: ${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  const MOCK_REFERRALS = [
    { name:"Priya S.",  date:"May 28", status:"Enrolled",  earned:"₹500" },
    { name:"Rahul M.",  date:"May 15", status:"Demo Done", earned:"Pending" },
    { name:"Ananya K.", date:"Apr 30", status:"Enrolled",  earned:"₹500" },
  ];

  return (
    <div className="ref-widget">
      <div className="ref-header">
        <div className="ref-icon"><Gift size={20}/></div>
        <div>
          <div className="ref-title">Earn ₹500 per referral</div>
          <div className="ref-sub">Share your link. Friend enrolls. You both get ₹500 credit.</div>
        </div>
      </div>

      <div className="ref-tabs">
        <button className={`ref-tab${tab==="share"?" active":""}`} onClick={()=>setTab("share")}>
          <Share2 size={13}/> Share
        </button>
        <button className={`ref-tab${tab==="track"?" active":""}`} onClick={()=>setTab("track")}>
          <Users size={13}/> My Referrals
        </button>
      </div>

      {tab === "share" && (
        <>
          <div className="ref-link-box">
            <span className="ref-link-text">{link}</span>
            <button className="ref-copy-btn" onClick={copyLink}>
              {copied ? <><Check size={13}/> Copied!</> : <><Copy size={13}/> Copy</>}
            </button>
          </div>
          <div className="ref-actions">
            <button className="ref-wa-btn" onClick={shareWA}>
              💬 Share on WhatsApp <ArrowRight size={13}/>
            </button>
            <button className="ref-copy-btn2" onClick={copyLink}>
              <Copy size={13}/> Copy Link
            </button>
          </div>
          <div className="ref-how">
            <div className="ref-step"><span className="ref-step-num">1</span>Share your unique link</div>
            <div className="ref-step"><span className="ref-step-num">2</span>Friend books a demo</div>
            <div className="ref-step"><span className="ref-step-num">3</span>They enroll → you both earn ₹500</div>
          </div>
        </>
      )}

      {tab === "track" && (
        <>
          <div className="ref-summary">
            <div className="ref-sum-card">
              <div className="ref-sum-num">3</div>
              <div className="ref-sum-label">Referrals</div>
            </div>
            <div className="ref-sum-card">
              <div className="ref-sum-num" style={{ color:"#059669" }}>₹1,000</div>
              <div className="ref-sum-label">Earned</div>
            </div>
            <div className="ref-sum-card">
              <div className="ref-sum-num" style={{ color:"#F97316" }}>₹500</div>
              <div className="ref-sum-label">Pending</div>
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {MOCK_REFERRALS.map(r => (
              <div key={r.name} className="ref-row">
                <div className="ref-row-avatar">{r.name.charAt(0)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600, color:"var(--text)" }}>{r.name}</div>
                  <div style={{ fontSize:11, color:"var(--muted)" }}>Referred {r.date}</div>
                </div>
                <div style={{ fontSize:11, color:r.status==="Enrolled"?"#059669":"#F97316", fontWeight:700 }}>{r.status}</div>
                <div className="ref-earned" style={{ color:r.earned==="Pending"?"#F97316":"#059669" }}>
                  <IndianRupee size={10}/>{r.earned.replace("₹","")}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
