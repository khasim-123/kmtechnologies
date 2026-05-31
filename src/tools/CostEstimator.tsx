import { useState } from "react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2, Globe, Smartphone, Server } from "lucide-react";
import { useBooking } from "../components/BookingModal";

type Step = 1|2|3|4|5;

interface Feature { id: string; label: string; price: number; icon: string; category: string; }
const FEATURES: Feature[] = [
  { id:"auth",         label:"User Authentication & Roles",     price:15000, icon:"🔐", category:"Core" },
  { id:"admin",        label:"Admin Dashboard",                  price:20000, icon:"📊", category:"Core" },
  { id:"payments",     label:"Payment Gateway (Razorpay/Stripe)",price:25000, icon:"💳", category:"Core" },
  { id:"api",          label:"REST API / Backend",               price:30000, icon:"🔌", category:"Core" },
  { id:"notifications",label:"Email & SMS Notifications",        price:12000, icon:"🔔", category:"Advanced" },
  { id:"chat",         label:"Real-time Chat / Messaging",       price:20000, icon:"💬", category:"Advanced" },
  { id:"reports",      label:"Analytics & Reporting",           price:18000, icon:"📈", category:"Advanced" },
  { id:"search",       label:"Advanced Search & Filters",       price:10000, icon:"🔍", category:"Advanced" },
  { id:"upload",       label:"File Upload & Document Storage",  price:15000, icon:"📁", category:"Advanced" },
  { id:"maps",         label:"Maps & Location Features",         price:12000, icon:"📍", category:"Advanced" },
  { id:"ai",           label:"AI / ML Integration",             price:40000, icon:"🤖", category:"AI" },
  { id:"mobile",       label:"Mobile App (React Native)",        price:50000, icon:"📱", category:"Platforms" },
  { id:"pwa",          label:"Progressive Web App (PWA)",        price:15000, icon:"⚡", category:"Platforms" },
  { id:"azure",        label:"Azure Cloud Deployment + CI/CD",  price:20000, icon:"☁️", category:"Deployment" },
];

const PROJECT_TYPES = [
  { id:"web",        label:"Web Application",       icon:<Globe size={24}/>,      base:40000, desc:"Full-stack web app with backend API" },
  { id:"mobile",     label:"Mobile App",            icon:<Smartphone size={24}/>, base:80000, desc:"Android + iOS with React Native" },
  { id:"enterprise", label:"Enterprise System",     icon:<Server size={24}/>,     base:100000,desc:"Complex multi-role business platform" },
];

const TIMELINES = [
  { id:"asap",  label:"ASAP (1 month)",   mult:1.3, desc:"Priority build, dedicated team" },
  { id:"1to3",  label:"1–3 Months",       mult:1.0, desc:"Standard delivery timeline" },
  { id:"3to6",  label:"3–6 Months",       mult:0.9, desc:"Phased build, cost-effective" },
  { id:"flex",  label:"Flexible",         mult:0.85,desc:"Best value, milestone-based" },
];

export function CostEstimator() {
  const { open }  = useBooking();
  const [step, setStep]         = useState<Step>(1);
  const [projectType, setType]  = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [timeline, setTimeline] = useState("");

  const toggleFeature = (id: string) =>
    setFeatures(f => f.includes(id) ? f.filter(x=>x!==id) : [...f, id]);

  const base    = PROJECT_TYPES.find(t=>t.id===projectType)?.base ?? 0;
  const featCost = features.reduce((s,id) => s + (FEATURES.find(f=>f.id===id)?.price ?? 0), 0);
  const timeMult = TIMELINES.find(t=>t.id===timeline)?.mult ?? 1;
  const subtotal = (base + featCost) * timeMult;
  const low  = Math.round(subtotal * 0.85 / 1000) * 1000;
  const high = Math.round(subtotal * 1.15 / 1000) * 1000;

  const fmt = (n: number) => n >= 100000 ? `₹${(n/100000).toFixed(1)}L` : `₹${(n/1000).toFixed(0)}K`;

  return (
    <div className="ce-page">
      {/* Sidebar summary */}
      <div className="ce-layout">
        <div className="ce-main">
          {/* Step 1: Project type */}
          {step === 1 && (
            <div className="ce-step">
              <div className="ce-step-badge">Step 1 of 4</div>
              <h2 className="ce-step-title">What are you building?</h2>
              <p className="ce-step-sub">Select the type of software you need. This determines the base development scope.</p>
              <div className="ce-type-grid">
                {PROJECT_TYPES.map(t => (
                  <button key={t.id} className={`ce-type-card${projectType===t.id?" selected":""}`} onClick={() => setType(t.id)}>
                    <div className="ce-tc-icon">{t.icon}</div>
                    <div className="ce-tc-label">{t.label}</div>
                    <div className="ce-tc-desc">{t.desc}</div>
                    <div className="ce-tc-base">From {fmt(t.base)}</div>
                    {projectType===t.id && <CheckCircle2 size={18} className="ce-tc-check" style={{ color:"#4F46E5" }}/>}
                  </button>
                ))}
              </div>
              <button className="ce-next-btn" disabled={!projectType} onClick={()=>setStep(2)}>
                Continue — Select Features <ArrowRight size={15}/>
              </button>
            </div>
          )}

          {/* Step 2: Features */}
          {step === 2 && (
            <div className="ce-step">
              <div className="ce-step-badge">Step 2 of 4</div>
              <h2 className="ce-step-title">Which features do you need?</h2>
              <p className="ce-step-sub">Select all features you need. Prices are one-time development costs.</p>
              {["Core","Advanced","AI","Platforms","Deployment"].map(cat => (
                <div key={cat} className="ce-feat-group">
                  <div className="ce-feat-cat">{cat}</div>
                  <div className="ce-feat-grid">
                    {FEATURES.filter(f=>f.category===cat).map(f => (
                      <button key={f.id} className={`ce-feat-card${features.includes(f.id)?" selected":""}`} onClick={()=>toggleFeature(f.id)}>
                        <span className="ce-fc-icon">{f.icon}</span>
                        <div className="ce-fc-label">{f.label}</div>
                        <div className="ce-fc-price">+{fmt(f.price)}</div>
                        {features.includes(f.id) && <Check size={14} className="ce-fc-check" style={{ color:"#4F46E5" }}/>}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div className="ce-nav-row">
                <button className="sa-back-btn" onClick={()=>setStep(1)}><ArrowLeft size={14}/> Back</button>
                <button className="ce-next-btn" onClick={()=>setStep(3)}>Continue <ArrowRight size={15}/></button>
              </div>
            </div>
          )}

          {/* Step 3: Timeline */}
          {step === 3 && (
            <div className="ce-step">
              <div className="ce-step-badge">Step 3 of 4</div>
              <h2 className="ce-step-title">What's your timeline?</h2>
              <p className="ce-step-sub">Timeline affects pricing and team allocation.</p>
              <div className="ce-timeline-grid">
                {TIMELINES.map(t => (
                  <button key={t.id} className={`ce-timeline-card${timeline===t.id?" selected":""}`} onClick={()=>setTimeline(t.id)}>
                    <div className="ce-tl-label">{t.label}</div>
                    <div className="ce-tl-desc">{t.desc}</div>
                    <div className="ce-tl-mult">{t.mult < 1 ? `Save ${Math.round((1-t.mult)*100)}%` : t.mult > 1 ? `+${Math.round((t.mult-1)*100)}% rush` : "Standard pricing"}</div>
                    {timeline===t.id && <Check size={16} style={{ color:"#4F46E5", marginTop:4 }}/>}
                  </button>
                ))}
              </div>
              <div className="ce-nav-row">
                <button className="sa-back-btn" onClick={()=>setStep(2)}><ArrowLeft size={14}/> Back</button>
                <button className="ce-next-btn" disabled={!timeline} onClick={()=>setStep(4)}>See Estimate <ArrowRight size={15}/></button>
              </div>
            </div>
          )}

          {/* Step 4: Results */}
          {step === 4 && (
            <div className="ce-step">
              <div className="ce-step-badge">Your Estimate</div>
              <h2 className="ce-step-title">Here's your instant project estimate.</h2>
              <p className="ce-step-sub">This is an indicative range based on your selections. Exact pricing follows a free consultation.</p>

              <div className="ce-estimate-card">
                <div className="ce-est-range">
                  <div className="ce-est-label">Estimated Project Cost</div>
                  <div className="ce-est-amount">{fmt(low)} – {fmt(high)}</div>
                  <div className="ce-est-sub">One-time development cost · Includes QA testing</div>
                </div>
                <div className="ce-est-breakdown">
                  <div className="ce-eb-row"><span>Base ({PROJECT_TYPES.find(t=>t.id===projectType)?.label})</span><span>{fmt(base)}</span></div>
                  {features.length > 0 && features.map(fid => {
                    const f = FEATURES.find(x=>x.id===fid)!;
                    return <div key={fid} className="ce-eb-row"><span>{f.icon} {f.label}</span><span>+{fmt(f.price)}</span></div>;
                  })}
                  {timeline && timeMult !== 1 && (
                    <div className="ce-eb-row ce-eb-mult">
                      <span>{timeMult > 1 ? "Rush premium" : "Timeline discount"}</span>
                      <span>{timeMult > 1 ? "+" : "-"}{Math.round(Math.abs(timeMult-1)*100)}%</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="ce-includes">
                <div className="ce-inc-title">Always included</div>
                <div className="ce-inc-grid">
                  {["Dedicated senior developer","QA tester","Weekly demos","Azure deployment","3mo free support","NDA + full source code"].map(i => (
                    <div key={i} className="ce-inc-item"><Check size={13} style={{ color:"var(--success)", flexShrink:0 }}/>{i}</div>
                  ))}
                </div>
              </div>

              <div className="ce-ctas">
                <button className="hero2-btn-primary" onClick={()=>open("quote")}>
                  Book Free Consultation to Confirm Quote <ArrowRight size={15}/>
                </button>
                <button className="lp-btn-ghost-dark" onClick={()=>setStep(1)}>
                  Recalculate
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Live sidebar */}
        {(step === 2 || step === 3) && (
          <div className="ce-sidebar">
            <div className="ce-sb-title">Running Estimate</div>
            <div className="ce-sb-amount">{fmt(low)} – {fmt(high)}</div>
            <div className="ce-sb-items">
              <div className="ce-sb-row"><span>Base</span><span>{fmt(base)}</span></div>
              {features.map(fid => {
                const f = FEATURES.find(x=>x.id===fid)!;
                return <div key={fid} className="ce-sb-row small"><span>{f.label}</span><span>+{fmt(f.price)}</span></div>;
              })}
            </div>
            <div className="ce-sb-note">Exact quote after a free 30-min call</div>
          </div>
        )}
      </div>
    </div>
  );
}
