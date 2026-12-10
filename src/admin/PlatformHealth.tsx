import { CheckCircle2, AlertTriangle } from "lucide-react";

const CHECKLIST = [
  { category:"Revenue",      items:[
    { label:"Online payment gateway (Razorpay/Stripe)", done:false, impact:"Critical — blocking all digital revenue" },
    { label:"Course enrollment with payment",           done:false, impact:"Critical — students can't self-enroll" },
    { label:"Invoice generation",                       done:false, impact:"High — needed for GST compliance" },
    { label:"Subscription tier billing",                done:false, impact:"High — recurring revenue model" },
    { label:"Referral program with credit system",      done:false, impact:"Medium — viral growth" },
  ]},
  { category:"Product",      items:[
    { label:"Free course preview (first 2 lessons)",   done:false, impact:"High — reduces demo friction" },
    { label:"Email newsletter / lead nurturing",        done:false, impact:"High — retains 97% of visitors" },
    { label:"Google Reviews integration",               done:false, impact:"Medium — trust signal" },
    { label:"Live batch availability calendar",         done:true,  impact:"High — done" },
    { label:"Certificate auto-generation",              done:true,  impact:"High — done" },
  ]},
  { category:"Operations",   items:[
    { label:"Automated WhatsApp sequences",            done:true,  impact:"High — done (UI)" },
    { label:"Batch management & scheduling",           done:true,  impact:"High — done" },
    { label:"Attendance tracking",                     done:true,  impact:"Medium — done" },
    { label:"Proposal auto-generator for colleges",    done:false, impact:"High — needed for scale" },
    { label:"Client portal with project tracking",     done:false, impact:"High — needed for clients" },
  ]},
  { category:"Security",     items:[
    { label:"HTTPS / SSL certificate",                 done:true,  impact:"Critical" },
    { label:"JWT authentication",                      done:true,  impact:"Critical" },
    { label:"Role-based access control (RBAC)",        done:true,  impact:"Critical" },
    { label:"Input validation & SQL injection prevention",done:true, impact:"Critical" },
    { label:"Rate limiting on API",                    done:false, impact:"High — needed before launch" },
    { label:"Audit logging for admin actions",         done:false, impact:"Medium — compliance" },
  ]},
  { category:"Scale",        items:[
    { label:"Database indexes on heavy queries",       done:false, impact:"High — performance at scale" },
    { label:"Image/asset CDN (Cloudflare/Azure CDN)", done:false, impact:"High — page speed" },
    { label:"API response caching (Redis)",            done:false, impact:"High — 10x throughput" },
    { label:"Background job queue",                    done:false, impact:"Medium — async operations" },
    { label:"Multi-tenant data isolation",             done:false, impact:"Medium — V2 feature" },
  ]},
];

const ROADMAP = [
  {
    phase:"Month 1–3 (Now)", color:"#EF4444", icon:"🔴",
    title:"Revenue Unblocking Sprint",
    items:[
      "Integrate Razorpay for course enrollment payments",
      "Set up email capture with 5-part nurture sequence",
      "Launch referral program (₹500 credit per referral)",
      "Convert 3 pending college MOU renewals",
      "Add free first-lesson preview on all 24 courses",
      "Rate limit backend API endpoints",
      "Enable Google Analytics 4 + conversion tracking",
    ],
    impact:"Projected: +₹2L/month, +40% lead conversion",
  },
  {
    phase:"Month 4–6", color:"#F97316", icon:"🟠",
    title:"Growth Acceleration",
    items:[
      "Launch Pro subscription tier (₹4,999/mo)",
      "Build auto-proposal generator for college leads",
      "Launch client project portal (milestone tracking)",
      "Integrate job board (20 partner companies)",
      "Launch alumni referral network",
      "Add maintenance retainer product for existing clients",
      "Deploy CDN for images and static assets",
    ],
    impact:"Projected: +₹3.5L/month, first ₹10L revenue month",
  },
  {
    phase:"Month 7–12", color:"#4F46E5", icon:"🔵",
    title:"Platform Maturity & Investment Readiness",
    items:[
      "React Native mobile app (iOS + Android)",
      "AI placement predictor (using historical data)",
      "Multi-tenant college portal (self-onboarding)",
      "Enterprise dashboard with white-label options",
      "SOC 2 Type 1 compliance groundwork",
      "API documentation + developer integrations",
      "Raise pre-seed if MRR > ₹10L and NPS > 60",
    ],
    impact:"Projected: ₹20L+ MRR, investor-ready metrics",
  },
];

const MOATS = [
  { icon:"📊", title:"Placement Data Moat",    desc:"Every student placed is a data point. Over 500 placements = proprietary market intelligence no competitor can replicate." },
  { icon:"🤝", title:"College Network Effect", desc:"Each college partnership brings student leads. More colleges = more placement drives = more companies = better outcomes for students." },
  { icon:"👨‍💻", title:"Practitioner Trainers",  desc:"Enterprise developers teaching real production code. Impossible to fake. Creates genuine employment outcomes that LMS platforms can't match." },
  { icon:"🔄", title:"Flywheel: Graduates → Referrals → Enrollments", desc:"Graduates from one batch refer future students. Each batch seeds the next. This compounds over time." },
  { icon:"⚡", title:"Full Lifecycle: Lead → Learn → Place → Client", desc:"Unique combination — train students AND build enterprise software for businesses. Students become placement testimonials AND client referrals." },
];

export function PlatformHealth() {
  const totalItems = CHECKLIST.reduce((s,c)=>s+c.items.length,0);
  const doneItems  = CHECKLIST.reduce((s,c)=>s+c.items.filter(i=>i.done).length,0);
  const score      = Math.round(doneItems/totalItems*100);

  return (
    <div className="crm-page">
      <div className="crm-header">
        <div>
          <h1 className="sp-page-title">Platform Health & Roadmap</h1>
          <p className="sp-page-sub">Audit · Scaling plan · Competitive moats · Investor readiness</p>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ fontFamily:"var(--font-display)", fontSize:28, fontWeight:800, color:score>=70?"#059669":score>=50?"#F97316":"#EF4444" }}>{score}%</div>
          <div style={{ fontSize:11, color:"var(--muted)", fontWeight:600 }}>Platform Score<br/>{doneItems}/{totalItems} complete</div>
        </div>
      </div>

      {/* Checklist */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16, marginBottom:32 }}>
        {CHECKLIST.map(cat=>(
          <div key={cat.category} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:14, padding:"20px" }}>
            <div style={{ fontSize:12, fontWeight:800, textTransform:"uppercase", letterSpacing:".08em", color:"var(--primary)", marginBottom:14 }}>
              {cat.category}
            </div>
            {cat.items.map(item=>(
              <div key={item.label} style={{ display:"flex", alignItems:"flex-start", gap:9, marginBottom:10 }}>
                {item.done
                  ? <CheckCircle2 size={14} style={{ color:"var(--success)", flexShrink:0, marginTop:2 }}/>
                  : <AlertTriangle size={14} style={{ color:"#F97316", flexShrink:0, marginTop:2 }}/>
                }
                <div>
                  <div style={{ fontSize:12, fontWeight:600, color:"var(--text)" }}>{item.label}</div>
                  <div style={{ fontSize:10, color:item.done?"var(--success)":"#F97316", marginTop:1 }}>{item.impact}</div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 12-Month Roadmap */}
      <h2 style={{ fontFamily:"var(--font-display)", fontSize:24, fontWeight:800, color:"var(--primary)", marginBottom:20 }}>
        12-Month Roadmap
      </h2>
      <div style={{ display:"flex", flexDirection:"column", gap:16, marginBottom:32 }}>
        {ROADMAP.map(r=>(
          <div key={r.phase} style={{ background:"var(--surface)", border:`2px solid ${r.color}30`, borderLeft:`4px solid ${r.color}`, borderRadius:14, padding:"22px 24px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10, marginBottom:14 }}>
              <div>
                <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:".08em", color:r.color, marginBottom:4 }}>
                  {r.icon} {r.phase}
                </div>
                <h3 style={{ fontSize:17, fontWeight:800, color:"var(--primary)" }}>{r.title}</h3>
              </div>
              <div style={{ background:`${r.color}15`, color:r.color, fontSize:12, fontWeight:700, padding:"6px 14px", borderRadius:8 }}>{r.impact}</div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:6 }}>
              {r.items.map(item=>(
                <div key={item} style={{ display:"flex", alignItems:"flex-start", gap:7, fontSize:12, color:"var(--text)" }}>
                  <span style={{ color:r.color, flexShrink:0, marginTop:2 }}>→</span>{item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Competitive Moats */}
      <h2 style={{ fontFamily:"var(--font-display)", fontSize:24, fontWeight:800, color:"var(--primary)", marginBottom:16 }}>
        Competitive Moats
      </h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14, marginBottom:28 }}>
        {MOATS.map(m=>(
          <div key={m.title} style={{ background:"linear-gradient(135deg,#050E1D,#1A3C6E)", borderRadius:14, padding:"20px" }}>
            <div style={{ fontSize:24, marginBottom:8 }}>{m.icon}</div>
            <div style={{ fontSize:14, fontWeight:800, color:"#fff", marginBottom:6 }}>{m.title}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.65)", lineHeight:1.7 }}>{m.desc}</div>
          </div>
        ))}
      </div>

      {/* ROI Rankings */}
      <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:14, padding:"22px 24px" }}>
        <h3 style={{ color:"var(--primary)", marginBottom:16, fontSize:16, fontWeight:800 }}>ROI Ranking: Where to Invest Next</h3>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {[
            { priority:"🔴 Highest ROI", features:["Razorpay payment integration","Email lead nurturing","Referral program","Rate API limiting"], timeline:"Month 1" },
            { priority:"🟠 High ROI",    features:["Pro subscription tier","Auto-proposal generator","Retainer product for clients","Free course preview"], timeline:"Month 2–3" },
            { priority:"🟡 Medium ROI",  features:["Job board","College self-service portal","Alumni network","Mobile PWA"], timeline:"Month 4–6" },
            { priority:"🟢 Low ROI",     features:["Native mobile app","Blockchain certificates","Multi-language","Community forum"], timeline:"Month 7–12" },
          ].map(r=>(
            <div key={r.priority} style={{ display:"flex", alignItems:"flex-start", gap:14, padding:"10px 14px", background:"var(--bg)", borderRadius:9 }}>
              <div style={{ fontWeight:800, fontSize:13, minWidth:120 }}>{r.priority}</div>
              <div style={{ flex:1, fontSize:12, color:"var(--text)" }}>{r.features.join(" · ")}</div>
              <div style={{ fontSize:11, color:"var(--muted)", whiteSpace:"nowrap", fontWeight:600 }}>{r.timeline}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
