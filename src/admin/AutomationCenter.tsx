import { useState } from "react";
import { Zap, MessageSquare, Mail, CheckCircle2, Play, Pause, Edit3, Plus,
         ArrowRight, Clock, Users, GraduationCap, Briefcase } from "lucide-react";

interface Workflow {
  id: string; name: string; description: string; trigger: string; triggerIcon: React.ReactNode;
  steps: { icon: React.ReactNode; action: string; detail: string; delay?: string }[];
  active: boolean; runs: number; lastRun: string; category: "student" | "college" | "client";
}

const WORKFLOWS: Workflow[] = [
  {
    id:"w1", name:"Demo Booked — Instant Confirmation",
    description:"Fires immediately when anyone books a demo through the website.",
    trigger:"Demo Booking Submitted", triggerIcon:<GraduationCap size={14}/>,
    active:true, runs:247, lastRun:"2 min ago", category:"student",
    steps:[
      { icon:<MessageSquare size={14}/>, action:"WhatsApp Message", detail:"Send confirmation with meeting details + Zoom link", delay:"Instant" },
      { icon:<Mail size={14}/>, action:"Email Confirmation", detail:"Send branded email with course details + prep guide", delay:"Instant" },
      { icon:<Clock size={14}/>, action:"CRM: Create Lead", detail:"Auto-create lead in pipeline at 'Demo Scheduled' stage", delay:"Instant" },
      { icon:<MessageSquare size={14}/>, action:"WhatsApp Reminder", detail:"Send reminder 1 hour before demo time", delay:"1hr before" },
    ],
  },
  {
    id:"w2", name:"Demo No-Show — Recovery Sequence",
    description:"Triggers when a demo is missed with no response.",
    trigger:"Demo Scheduled (not attended)", triggerIcon:<Clock size={14}/>,
    active:true, runs:38, lastRun:"Yesterday", category:"student",
    steps:[
      { icon:<MessageSquare size={14}/>, action:"WhatsApp Message", detail:"Hey {name}, we missed you! Want to reschedule?", delay:"2hr after" },
      { icon:<MessageSquare size={14}/>, action:"WhatsApp Follow-up", detail:"Share a testimonial + re-booking link", delay:"Day 2" },
      { icon:<Mail size={14}/>, action:"Email: Last Attempt", detail:"Personal note from trainer with free resource", delay:"Day 4" },
      { icon:<Clock size={14}/>, action:"CRM: Move to 'Cold'", detail:"Tag lead as cold if no response after Day 4", delay:"Day 5" },
    ],
  },
  {
    id:"w3", name:"Enrollment Completed — Onboarding",
    description:"Fires when a student pays and confirms enrollment.",
    trigger:"Payment Confirmed", triggerIcon:<CheckCircle2 size={14}/>,
    active:true, runs:186, lastRun:"3 hours ago", category:"student",
    steps:[
      { icon:<MessageSquare size={14}/>, action:"WhatsApp Welcome", detail:"Welcome to the batch! Here's your schedule + trainer contact.", delay:"Instant" },
      { icon:<Mail size={14}/>, action:"Email: Onboarding Kit", detail:"Course syllabus, resources, first-day instructions", delay:"Instant" },
      { icon:<Clock size={14}/>, action:"Portal Access", detail:"Auto-create student portal account and enroll in course", delay:"Instant" },
      { icon:<MessageSquare size={14}/>, action:"Day-1 Reminder", detail:"See you tomorrow at 7 PM! Link: {join_link}", delay:"Day before" },
    ],
  },
  {
    id:"w4", name:"College Proposal — Follow-up Sequence",
    description:"Automated follow-up after a proposal PDF is sent to a college.",
    trigger:"Proposal Sent", triggerIcon:<Briefcase size={14}/>,
    active:true, runs:22, lastRun:"2 days ago", category:"college",
    steps:[
      { icon:<MessageSquare size={14}/>, action:"WhatsApp", detail:"Hi {name}, just sent the proposal. Happy to walk you through it on a call.", delay:"Instant" },
      { icon:<MessageSquare size={14}/>, action:"WhatsApp Day 3", detail:"Following up — any questions on our CRT programme?", delay:"Day 3" },
      { icon:<Mail size={14}/>, action:"Email: Case Study", detail:"Share JNTU success story PDF — 45% to 71% placement", delay:"Day 5" },
      { icon:<MessageSquare size={14}/>, action:"Final WhatsApp", detail:"Our June batch fills up fast — shall we block a slot for your college?", delay:"Day 8" },
    ],
  },
  {
    id:"w5", name:"Client Quote — Conversion Sequence",
    description:"Fires when a client receives a software project quote.",
    trigger:"Quote Sent", triggerIcon:<Briefcase size={14}/>,
    active:false, runs:14, lastRun:"5 days ago", category:"client",
    steps:[
      { icon:<MessageSquare size={14}/>, action:"WhatsApp", detail:"Quote sent! I can jump on a 15-min call to walk you through it.", delay:"Instant" },
      { icon:<Mail size={14}/>, action:"Email: Portfolio", detail:"Here are 3 similar projects we've delivered", delay:"Day 2" },
      { icon:<MessageSquare size={14}/>, action:"WhatsApp Check-in", detail:"Any questions on the tech stack or timeline?", delay:"Day 4" },
      { icon:<Clock size={14}/>, action:"CRM: Priority Flag", detail:"Mark high-value leads for personal call from founder", delay:"Day 6" },
    ],
  },
  {
    id:"w6", name:"Course Completion — Certificate + Referral",
    description:"Auto-issue certificate and ask for referral when student completes course.",
    trigger:"Course 100% Complete", triggerIcon:<GraduationCap size={14}/>,
    active:true, runs:134, lastRun:"Today", category:"student",
    steps:[
      { icon:<CheckCircle2 size={14}/>, action:"Generate Certificate", detail:"Auto-generate PDF certificate with student name + course", delay:"Instant" },
      { icon:<Mail size={14}/>, action:"Email Certificate", detail:"Congratulations! Your certificate is attached.", delay:"Instant" },
      { icon:<MessageSquare size={14}/>, action:"WhatsApp: Referral Ask", detail:"Know someone who'd benefit? Share your referral link and earn ₹500 credit.", delay:"Day 2" },
      { icon:<MessageSquare size={14}/>, action:"WhatsApp: Review Ask", detail:"Could you leave us a Google Review? It takes 30 seconds.", delay:"Day 7" },
    ],
  },
];

const CATEGORY_COLOR = { student:"#4F46E5", college:"#0EA5E9", client:"#F97316" };
const CATEGORY_LABEL = { student:"Student", college:"College", client:"Client" };

export function AutomationCenter() {
  const [workflows, setWorkflows] = useState(WORKFLOWS);
  const [filter, setFilter] = useState<"all"|"student"|"college"|"client">("all");

  const toggle = (id: string) =>
    setWorkflows(ws => ws.map(w => w.id===id ? {...w, active:!w.active} : w));

  const shown = filter==="all" ? workflows : workflows.filter(w=>w.category===filter);
  const active = workflows.filter(w=>w.active).length;

  return (
    <div className="crm-page">
      <div className="crm-header">
        <div>
          <h1 className="sp-page-title">Automation Center</h1>
          <p className="sp-page-sub">{active} of {workflows.length} workflows active · {workflows.reduce((s,w)=>s+w.runs,0)} total runs</p>
        </div>
        <button className="hero2-btn-primary" style={{ fontSize:13 }}>
          <Plus size={15}/> New Workflow
        </button>
      </div>

      {/* Stats */}
      <div className="auto-stats">
        {[
          { label:"Total Runs",      value: workflows.reduce((s,w)=>s+w.runs,0).toString(), icon:<Zap size={16}/>,            color:"#4F46E5" },
          { label:"Active",          value: String(active),                                 icon:<Play size={16}/>,            color:"#059669" },
          { label:"WhatsApp Msgs",   value: "641",                                          icon:<MessageSquare size={16}/>,   color:"#25D366" },
          { label:"Emails Sent",     value: "389",                                          icon:<Mail size={16}/>,            color:"#0EA5E9" },
          { label:"Leads Nurtured",  value: "83",                                           icon:<Users size={16}/>,           color:"#F97316" },
          { label:"Converted",       value: "34",                                           icon:<CheckCircle2 size={16}/>,    color:"#B45309" },
        ].map(s => (
          <div key={s.label} className="auto-stat">
            <div style={{ color:s.color }}>{s.icon}</div>
            <div className="auto-stat-val" style={{ color:s.color }}>{s.value}</div>
            <div className="auto-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="sp-filter-tabs" style={{ marginBottom:20 }}>
        {(["all","student","college","client"] as const).map(f => (
          <button key={f} className={`sp-filter-tab${filter===f?" active":""}`} onClick={()=>setFilter(f)}>
            {f.charAt(0).toUpperCase()+f.slice(1)} {f==="all"?`(${workflows.length})`:(`(${workflows.filter(w=>w.category===f).length})`)}
          </button>
        ))}
      </div>

      {/* Workflows */}
      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {shown.map(w => (
          <div key={w.id} className={`auto-workflow${w.active?" auto-workflow-active":""}`}>
            <div className="auto-wf-header">
              <div className="auto-wf-left">
                <div className="auto-wf-trigger">
                  <span className="auto-trigger-chip" style={{ background:`${CATEGORY_COLOR[w.category]}15`, color:CATEGORY_COLOR[w.category] }}>
                    {w.triggerIcon} {w.trigger}
                  </span>
                </div>
                <h3 className="auto-wf-name">{w.name}</h3>
                <p className="auto-wf-desc">{w.description}</p>
              </div>
              <div className="auto-wf-right">
                <div className="auto-wf-meta">
                  <span className="auto-category-badge" style={{ background:`${CATEGORY_COLOR[w.category]}15`, color:CATEGORY_COLOR[w.category] }}>{CATEGORY_LABEL[w.category]}</span>
                  <span style={{ fontSize:11, color:"var(--muted)" }}>{w.runs} runs · Last: {w.lastRun}</span>
                </div>
                <div style={{ display:"flex", gap:8, marginTop:8 }}>
                  <button className="crm-action-btn" title="Edit"><Edit3 size={13}/></button>
                  <button
                    className={`auto-toggle${w.active?" auto-toggle-on":""}`}
                    onClick={()=>toggle(w.id)}
                    title={w.active?"Pause":"Activate"}
                  >
                    {w.active ? <><Pause size={12}/> Active</> : <><Play size={12}/> Paused</>}
                  </button>
                </div>
              </div>
            </div>

            {/* Flow steps */}
            <div className="auto-flow">
              {w.steps.map((s,i) => (
                <div key={i} className="auto-flow-step">
                  {i>0 && <div className="auto-flow-arrow"><ArrowRight size={12}/></div>}
                  <div className={`auto-step-card${w.active?" auto-step-active":""}`}>
                    <div className="auto-step-icon">{s.icon}</div>
                    <div>
                      <div className="auto-step-action">{s.action}</div>
                      <div className="auto-step-detail">{s.detail}</div>
                      {s.delay && <div className="auto-step-delay">⏱ {s.delay}</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
