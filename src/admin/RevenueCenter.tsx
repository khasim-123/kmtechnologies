import { useState } from "react";
import { TrendingUp, IndianRupee, GraduationCap, Briefcase, Building2,
         ArrowUp, Target, Zap, Star } from "lucide-react";

const MONTHLY_REV = [
  { month:"Jan", training:45000,  services:120000, workshops:15000 },
  { month:"Feb", training:60000,  services:85000,  workshops:25000 },
  { month:"Mar", training:72000,  services:150000, workshops:30000 },
  { month:"Apr", training:90000,  services:200000, workshops:20000 },
  { month:"May", training:108000, services:175000, workshops:35000 },
  { month:"Jun", training:125000, services:280000, workshops:45000 },
];

const maxRev = Math.max(...MONTHLY_REV.map(m=>m.training+m.services+m.workshops));

const UPSELLS = [
  {
    id:"u1", title:"Placement Guarantee Add-On",
    desc:"Students who didn't place within 6 months — offer 1 free extra month of training.",
    revenue:"₹8,000/student", opportunity:"23 eligible students", priority:"high",
    action:"Send WhatsApp to 23 students", roi:"High",
  },
  {
    id:"u2", title:"Corporate Batch (Bulk Enrollment)",
    desc:"Offer 10% discount when a company enrolls 5+ employees in any course.",
    revenue:"₹40,000+/batch", opportunity:"3 corporate leads in pipeline", priority:"high",
    action:"Send bulk enrollment proposal", roi:"High",
  },
  {
    id:"u3", title:"Resume + LinkedIn Makeover",
    desc:"Upsell a ₹2,500 premium service to students who just completed a course.",
    revenue:"₹2,500/student", opportunity:"134 graduates eligible", priority:"medium",
    action:"Auto-WhatsApp post-completion", roi:"Medium",
  },
  {
    id:"u4", title:"Annual College MOU Renewal",
    desc:"3 colleges' MOUs expiring in 90 days — offer renewal with 5% early-bird discount.",
    revenue:"₹45,000/college", opportunity:"3 colleges", priority:"high",
    action:"Schedule renewal calls", roi:"High",
  },
  {
    id:"u5", title:"3-Month Maintenance Retainer",
    desc:"Offer post-delivery maintenance retainer to 4 clients who've gone live.",
    revenue:"₹15,000/month", opportunity:"4 live clients", priority:"medium",
    action:"Send retainer proposal", roi:"Medium",
  },
];

const SUBSCRIPTIONS = [
  {
    name:"Starter",     price:"₹2,999/mo",  color:"#4F46E5", bg:"#EEF2FF",
    features:["1 course access","Basic assessments","Certificate","WhatsApp support"],
    students:0, highlight:false,
  },
  {
    name:"Pro",         price:"₹4,999/mo",  color:"#F97316", bg:"#FFF7ED",
    features:["All courses access","AI career guidance","Priority support","Job referrals","Resume review"],
    students:0, highlight:true,
  },
  {
    name:"College Pack",price:"₹49,999/yr", color:"#0EA5E9", bg:"#F0F9FF",
    features:["Unlimited student accounts","Placement drive support","Analytics dashboard","MOU certificate"],
    students:0, highlight:false,
  },
];

const PRIORITY_COLOR = { high:"#EF4444", medium:"#F97316", low:"#6B7280" };
const PRIORITY_BG    = { high:"#FEF2F2", medium:"#FFF7ED", low:"#F9FAFB" };

export function RevenueCenter() {
  const [view, setView] = useState<"overview"|"upsells"|"subscriptions">("overview");

  const totalRev = MONTHLY_REV.reduce((s,m)=>s+m.training+m.services+m.workshops, 0);
  const lastMonth = MONTHLY_REV[MONTHLY_REV.length-1];
  const prevMonth = MONTHLY_REV[MONTHLY_REV.length-2];
  const lastTotal = lastMonth.training+lastMonth.services+lastMonth.workshops;
  const prevTotal = prevMonth.training+prevMonth.services+prevMonth.workshops;
  const growth = Math.round((lastTotal-prevTotal)/prevTotal*100);

  const fmt = (n:number) => n>=100000?`₹${(n/100000).toFixed(1)}L`:`₹${(n/1000).toFixed(0)}K`;

  return (
    <div className="crm-page">
      <div className="crm-header">
        <div>
          <h1 className="sp-page-title">Revenue Center</h1>
          <p className="sp-page-sub">Growth · Upsells · Subscriptions · Opportunities</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <span style={{ background:"#F0FDF4", color:"#166534", fontSize:12, fontWeight:700, padding:"6px 14px", borderRadius:8, display:"flex", alignItems:"center", gap:5 }}>
            <ArrowUp size={12}/> {growth}% vs last month
          </span>
        </div>
      </div>

      {/* Sub-nav */}
      <div className="sp-filter-tabs" style={{ marginBottom:24 }}>
        <button className={`sp-filter-tab${view==="overview"?" active":""}`} onClick={()=>setView("overview")}><TrendingUp size={13}/> Overview</button>
        <button className={`sp-filter-tab${view==="upsells"?" active":""}`} onClick={()=>setView("upsells")}><Zap size={13}/> Upsell Opportunities ({UPSELLS.filter(u=>u.priority==="high").length} high)</button>
        <button className={`sp-filter-tab${view==="subscriptions"?" active":""}`} onClick={()=>setView("subscriptions")}><Star size={13}/> Subscription Tiers</button>
      </div>

      {/* OVERVIEW */}
      {view==="overview" && (
        <>
          <div className="rev-kpi-grid">
            {[
              { icon:<IndianRupee size={20}/>, color:"#4F46E5", bg:"#EEF2FF", label:"Total Revenue (6mo)", value:fmt(totalRev) },
              { icon:<TrendingUp size={20}/>,  color:"#059669", bg:"#F0FDF4", label:"This Month",          value:fmt(lastTotal) },
              { icon:<GraduationCap size={20}/>,color:"#F97316",bg:"#FFF7ED", label:"Training Revenue",   value:fmt(MONTHLY_REV.reduce((s,m)=>s+m.training,0)) },
              { icon:<Briefcase size={20}/>,   color:"#1A3C6E", bg:"#EFF6FF", label:"Services Revenue",   value:fmt(MONTHLY_REV.reduce((s,m)=>s+m.services,0)) },
              { icon:<Building2 size={20}/>,   color:"#0EA5E9", bg:"#F0F9FF", label:"Workshop Revenue",   value:fmt(MONTHLY_REV.reduce((s,m)=>s+m.workshops,0)) },
              { icon:<Target size={20}/>,      color:"#B45309", bg:"#FFF7ED", label:"Monthly Target",     value:"₹5L" },
            ].map(k=>(
              <div key={k.label} className="rev-kpi-card">
                <div className="rev-kpi-icon" style={{ background:k.bg, color:k.color }}>{k.icon}</div>
                <div className="rev-kpi-val">{k.value}</div>
                <div className="rev-kpi-label">{k.label}</div>
              </div>
            ))}
          </div>

          <div className="ana-chart-card">
            <div className="ana-chart-title">Revenue by Stream — Monthly (₹)</div>
            <div className="ana-chart" style={{ height:200 }}>
              {MONTHLY_REV.map(m=>{
                const total=m.training+m.services+m.workshops;
                return (
                  <div key={m.month} className="ana-bar-group">
                    <div className="ana-bars" style={{ height:180 }}>
                      <div className="ana-bar" style={{ height:`${(m.training/maxRev)*170}px`, background:"#4F46E5", width:16 }} title={`Training: ${fmt(m.training)}`}/>
                      <div className="ana-bar" style={{ height:`${(m.services/maxRev)*170}px`, background:"#F97316", width:16 }} title={`Services: ${fmt(m.services)}`}/>
                      <div className="ana-bar" style={{ height:`${(m.workshops/maxRev)*170}px`, background:"#0EA5E9", width:10 }} title={`Workshops: ${fmt(m.workshops)}`}/>
                    </div>
                    <div className="ana-bar-label">{m.month}</div>
                    <div style={{ fontSize:9, color:"var(--muted)", textAlign:"center" }}>{fmt(total)}</div>
                  </div>
                );
              })}
            </div>
            <div className="ana-legend">
              {[["#4F46E5","Training"],["#F97316","Services"],["#0EA5E9","Workshops"]].map(([c,l])=>(
                <div key={l} className="ana-leg-item"><div style={{ width:10,height:10,borderRadius:2,background:c }}/>{l}</div>
              ))}
            </div>
          </div>

          <div className="rev-growth-card">
            <h3 style={{ color:"var(--primary)", marginBottom:16 }}>Scaling Revenue: 3-Month Action Plan</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {[
                { icon:"💳", action:"Enable Razorpay online payment", impact:"₹50K+/mo uplift", priority:"Immediate" },
                { icon:"📧", action:"Launch weekly email newsletter to 500+ leads", impact:"15% reactivation rate", priority:"This week" },
                { icon:"🎁", action:"Launch referral program: ₹500 credit per referral", impact:"30% of new students from referrals", priority:"Month 1" },
                { icon:"🏢", action:"Convert 3 college MOU renewals (due in 90 days)", impact:"₹1.35L one-time", priority:"Month 1" },
                { icon:"📦", action:"Launch Pro subscription tier at ₹4,999/mo", impact:"₹50K/mo if 10 subscribers", priority:"Month 2" },
                { icon:"🤝", action:"Offer maintenance retainer to 4 live clients", impact:"₹60K/mo recurring", priority:"Month 2" },
              ].map(item=>(
                <div key={item.action} style={{ display:"flex", alignItems:"center", gap:14, padding:"12px 16px", background:"var(--surface)", border:"1px solid var(--border)", borderRadius:10 }}>
                  <span style={{ fontSize:20 }}>{item.icon}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:"var(--text)" }}>{item.action}</div>
                    <div style={{ fontSize:11, color:"var(--success)", fontWeight:600, marginTop:2 }}>{item.impact}</div>
                  </div>
                  <span style={{ fontSize:10, fontWeight:700, padding:"3px 9px", borderRadius:6, background:"#EFF6FF", color:"#1A3C6E", whiteSpace:"nowrap" }}>{item.priority}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* UPSELLS */}
      {view==="upsells" && (
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {UPSELLS.map(u=>(
            <div key={u.id} className="rev-upsell-card" style={{ borderLeftColor:(PRIORITY_COLOR as any)[u.priority] }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10, marginBottom:8 }}>
                <div>
                  <span className="ops-status-chip" style={{ background:(PRIORITY_BG as any)[u.priority], color:(PRIORITY_COLOR as any)[u.priority], marginBottom:6, display:"inline-block" }}>
                    {u.priority.toUpperCase()} PRIORITY
                  </span>
                  <h3 style={{ fontSize:15, fontWeight:800, color:"var(--primary)" }}>{u.title}</h3>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontFamily:"var(--font-display)", fontSize:20, fontWeight:800, color:"#059669" }}>{u.revenue}</div>
                  <div style={{ fontSize:11, color:"var(--muted)" }}>{u.opportunity}</div>
                </div>
              </div>
              <p style={{ fontSize:13, color:"var(--muted)", marginBottom:12, lineHeight:1.7 }}>{u.desc}</p>
              <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                <button className="hero2-btn-primary" style={{ fontSize:12, padding:"8px 16px" }}>{u.action}</button>
                <span style={{ fontSize:11, fontWeight:700, color:"#059669" }}>ROI: {u.roi}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBSCRIPTIONS */}
      {view==="subscriptions" && (
        <div>
          <div style={{ marginBottom:24 }}>
            <h3 style={{ color:"var(--primary)", marginBottom:6 }}>Subscription Tier Strategy</h3>
            <p style={{ fontSize:13, color:"var(--muted)", lineHeight:1.75 }}>Converting one-time course fees into recurring revenue. Target: 50 Pro subscribers = ₹2.5L/month recurring.</p>
          </div>
          <div className="rev-sub-grid">
            {SUBSCRIPTIONS.map(s=>(
              <div key={s.name} className="rev-sub-card" style={{ borderTopColor:s.color, background:s.highlight?`linear-gradient(135deg,${s.bg},#fff)`:"var(--surface)" }}>
                {s.highlight && <div className="rev-sub-popular" style={{ background:s.color }}>Most Revenue</div>}
                <div className="rev-sub-name" style={{ color:s.color }}>{s.name}</div>
                <div className="rev-sub-price">{s.price}</div>
                <div className="rev-sub-features">
                  {s.features.map(f=>(
                    <div key={f} style={{ display:"flex", gap:8, fontSize:12, color:"var(--text)", marginBottom:6 }}>
                      <span style={{ color:s.color, flexShrink:0 }}>✓</span>{f}
                    </div>
                  ))}
                </div>
                <div className="rev-sub-metrics">
                  <div style={{ fontSize:11, color:"var(--muted)" }}>0 active subscribers</div>
                  <div style={{ fontSize:11, fontWeight:700, color:s.color }}>
                    {s.name==="Pro" ? "Target: 50/mo = ₹2.5L MRR" :
                     s.name==="Starter" ? "Entry point to funnel" : "Target: 5 colleges = ₹2.5L ARR"}
                  </div>
                </div>
                <button className="lp-btn-ghost-dark" style={{ width:"100%", justifyContent:"center", fontSize:12, marginTop:12 }}>Activate Tier</button>
              </div>
            ))}
          </div>
          <div style={{ background:"#FFFBEB", border:"1px solid #FDE68A", borderRadius:12, padding:"16px 20px", marginTop:20 }}>
            <div style={{ fontWeight:700, color:"#92400E", marginBottom:4 }}>💡 Subscription Launch Strategy</div>
            <div style={{ fontSize:13, color:"#92400E", lineHeight:1.75 }}>
              Start by offering the Pro tier to your top 20 current students as a "founding member" price (₹3,999/mo for life).
              Use their testimonials to sell to new students. Target ₹2L MRR in 6 months.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
