import { useState } from "react";
import { ExternalLink, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { scrollToSection } from "../../utils";

type Tag = "All" | "Legal Tech" | "HR Tech" | "AgriTech" | "Enterprise" | "EdTech" | "Retail";

const PROJECTS = [
  {
    icon:"⚖️", bg:"#EFF6FF", color:"#1A3C6E",
    badge:"Legal Tech" as Tag, badgeBg:"#DBEAFE", badgeColor:"#1D4ED8",
    title:"COMS Legal Application",
    desc:"Comprehensive legal management system for a Hyderabad law firm. Handles client intake, document generation, e-signature workflows and Azure cloud storage.",
    challenge:"The firm was managing all client intake via spreadsheets and physical documents. Processing a new client took 2–3 hours per case.",
    solution:"We built a .NET Core 8 Web API + React frontend that automates intake forms, generates templated documents and handles digital signatures.",
    stack:["ASP.NET Core 8","React.js","Azure SQL","Azure Blob","CI/CD Pipeline","JWT Auth"],
    results:["90% of client intake automated","Document generation time reduced by 40%","Zero manual data entry for standard cases","99.9% uptime on Azure App Service"],
  },
  {
    icon:"👥", bg:"#F0FDF4", color:"#166534",
    badge:"HR Tech" as Tag, badgeBg:"#DCFCE7", badgeColor:"#166534",
    title:"Employee Management System",
    desc:"Enterprise HR platform for employee records, attendance tracking, payroll processing with React dashboards and role-based access for HR, managers and employees.",
    challenge:"A 500-employee company was using three separate systems for HR that didn't talk to each other, causing data inconsistencies and manual reconciliation.",
    solution:"Built a unified ASP.NET Core MVC platform with SQL Server, role-based dashboards and automated payroll calculation with leave management.",
    stack:["ASP.NET Core MVC","React.js","SQL Server","Azure App Service","EF Core","Role-Based Auth"],
    results:["30% API performance improvement via query optimisation","Single source of truth for all employee data","Payroll processing time reduced from 2 days to 2 hours","Self-service portal for 500+ employees"],
  },
  {
    icon:"🌾", bg:"#FFF7ED", color:"#B45309",
    badge:"AgriTech" as Tag, badgeBg:"#FFEDD5", badgeColor:"#C2410C",
    title:"AgriFarmer Marketplace",
    desc:"B2B agri-commerce platform connecting farmers directly to buyers, eliminating middlemen. Includes quality verification workflows, bid management and audit trails.",
    challenge:"Farmers in Telangana were selling through middlemen at 30–40% lower prices. Buyers had no visibility into quality or supply chain.",
    solution:"Built a Docker-containerised platform with Angular frontend and .NET Core API. JWT-secured bid management, quality verification and full audit trail.",
    stack:["ASP.NET Core API","Angular","Docker","PostgreSQL","JWT Auth","Azure DevOps"],
    results:["Direct farmer-to-buyer price improvement of 25–35%","Full quality audit trail for every transaction","100% transparent pricing for all parties","Deployed and live within 6 weeks"],
  },
  {
    icon:"🎓", bg:"#F5F3FF", color:"#6D28D9",
    badge:"EdTech" as Tag, badgeBg:"#EDE9FE", badgeColor:"#6D28D9",
    title:"Student Enrollment & LMS Portal",
    desc:"End-to-end student management system for an engineering college — admissions, fee management, attendance, course scheduling and a built-in LMS for online classes.",
    challenge:"The college was using manual registers for attendance, paper-based fee receipts and had no digital system for course scheduling or student progress tracking.",
    solution:"Built a multi-role .NET Core platform (Admin, Faculty, Student) with SQL Server. Integrated an LMS module for video lectures, assignments and online exams.",
    stack:["ASP.NET Core 8","React.js","SQL Server","Azure Blob Storage","SignalR","EF Core"],
    results:["100% digital admission-to-graduation workflow","Attendance SMS alerts sent to parents automatically","Online exam module handling 300+ concurrent students","Fee arrears reduced by 60% with automated reminders"],
  },
  {
    icon:"🏪", bg:"#FFF7ED", color:"#B45309",
    badge:"Retail" as Tag, badgeBg:"#FFEDD5", badgeColor:"#C2410C",
    title:"Retail Inventory & POS System",
    desc:"Point-of-sale and inventory management system for a multi-branch retail chain. Real-time stock tracking, barcode scanning, supplier management and GST billing.",
    challenge:"A 5-branch retail chain had no visibility into inter-branch stock levels. Managers were calling each other manually to check availability, leading to stockouts and overstock.",
    solution:"Built a centralised .NET API with a React POS frontend. Barcode scanner integration, automated reorder alerts and GST-compliant invoice generation.",
    stack:["ASP.NET Core API","React.js","SQL Server","Barcode Integration","Azure","GST Module"],
    results:["Real-time stock sync across all 5 branches","Stockout incidents reduced by 70% via reorder alerts","Invoice generation time cut from 5 minutes to 15 seconds","Full GST compliance with audit-ready reports"],
  },
  {
    icon:"🍽️", bg:"#F0FDF4", color:"#059669",
    badge:"Enterprise" as Tag, badgeBg:"#DCFCE7", badgeColor:"#166534",
    title:"Restaurant Chain Management System",
    desc:"Multi-branch restaurant management platform — table bookings, kitchen order management, inventory, staff scheduling, customer loyalty and revenue analytics.",
    challenge:"A restaurant chain with 8 outlets had no unified system. Each branch used a different POS, making revenue reporting and inventory planning impossible at the chain level.",
    solution:"Built a centralised Go API + React frontend with real-time kitchen display, table management, loyalty point engine and a chain-level analytics dashboard.",
    stack:["Go (Golang)","React.js","PostgreSQL","Docker","WebSockets","Redis"],
    results:["Chain-level revenue dashboard live across all 8 outlets","Kitchen order time reduced by 35% via digital KDS","Customer loyalty programme — 2,000 members in first month","Food wastage reduced 20% via real-time inventory alerts"],
  },
  {
    icon:"🏥", bg:"#EFF6FF", color:"#1A3C6E",
    badge:"Enterprise" as Tag, badgeBg:"#DBEAFE", badgeColor:"#1D4ED8",
    title:"Hospital Appointment & OPD System",
    desc:"Digital patient management for a multi-specialty hospital — online appointment booking, doctor scheduling, OPD queue management, prescriptions and billing.",
    challenge:"Patients were waiting 2–3 hours in OPD queues due to manual token systems. There was no online booking and doctor availability was managed via phone calls.",
    solution:"Built an ASP.NET Core Web API with a React patient portal and admin dashboard. QR-based token system, SMS reminders and auto-billing on discharge.",
    stack:["ASP.NET Core 8","React.js","SQL Server","Twilio SMS","Azure","JWT Auth"],
    results:["Online booking handling 400+ appointments/day","OPD wait time reduced from 2.5 hours to 40 minutes","Zero paper prescriptions — all digital and searchable","Billing errors reduced by 85% with automated calculations"],
  },
];

export function PortfolioPage() {
  const [filter, setFilter] = useState<Tag>("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const shown = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.badge === filter);

  return (
    <PageLayout
      badge="Portfolio"
      title="Real projects. Measurable results."
      subtitle="We've built production systems that handle real workloads for real businesses. Every project below is live and in use today."
      gradient="linear-gradient(135deg,#B45309 0%,#F97316 50%,#FBBF24 100%)"
      eyebrow="Our Work"
    >
      {/* Filter */}
      <div className="sp-filter-tabs" style={{ marginBottom:32 }}>
        {(["All","Legal Tech","HR Tech","AgriTech","Enterprise","EdTech","Retail"] as Tag[]).map(f => (
          <button key={f} className={`sp-filter-tab${filter===f?" active":""}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {/* Projects */}
      <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
        {shown.map(p => (
          <div key={p.title} className="pg-proj-full-card">
            <div className="pg-pf-left" style={{ background: p.bg }}>
              <div className="pg-pf-icon">{p.icon}</div>
              <span className="pg-pf-badge" style={{ background: p.badgeBg, color: p.badgeColor }}>{p.badge}</span>
            </div>
            <div className="pg-pf-right">
              <h3 className="pg-pf-title">{p.title}</h3>
              <p className="pg-pf-desc">{p.desc}</p>
              <div className="pg-pf-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
              <div className="pg-pf-results">
                {p.results.map(r => (
                  <div key={r} className="pg-pf-result-item">
                    <CheckCircle2 size={14} strokeWidth={2.5} style={{ color:"var(--success)", flexShrink:0 }}/>
                    <span>{r}</span>
                  </div>
                ))}
              </div>
              {expanded === p.title ? (
                <div className="pg-pf-expanded">
                  <div className="pg-pf-section"><strong>Challenge:</strong> {p.challenge}</div>
                  <div className="pg-pf-section"><strong>Solution:</strong> {p.solution}</div>
                  <button className="pg-text-btn" onClick={() => setExpanded(null)}>Show less ↑</button>
                </div>
              ) : (
                <button className="pg-text-btn" onClick={() => setExpanded(p.title)}>
                  Read case study <ExternalLink size={13}/>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pg-section" style={{ textAlign:"center", marginTop:48 }}>
        <h2 className="pg-section-title">Have a project in mind?</h2>
        <p style={{ color:"var(--muted)", marginBottom:24, fontSize:15 }}>We'd love to hear about it. Start with a free consultation — no commitment required.</p>
        <button className="lp-btn-primary" style={{ margin:"0 auto" }} onClick={() => scrollToSection("#contact")}>
          Start a Conversation <ArrowRight size={16}/>
        </button>
      </div>
    </PageLayout>
  );
}
