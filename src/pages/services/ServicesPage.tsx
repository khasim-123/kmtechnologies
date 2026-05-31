import { useState } from "react";
import { Globe, Smartphone, Server, CheckCircle2, ArrowRight, Layers, ShieldCheck, Clock, Zap, Cloud, Database, Code2 } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { scrollToSection } from "../../utils";

const TABS = [
  { id:"web",    icon: <Globe size={18}/>,       label: "Web Applications" },
  { id:"mobile", icon: <Smartphone size={18}/>,  label: "Mobile Apps" },
  { id:"enterprise", icon: <Server size={18}/>,  label: "Enterprise" },
];

const TAB_CONTENT: Record<string, {
  headline: string; desc: string;
  features: { icon: React.ReactNode; title: string; desc: string }[];
  stack: { icon: string; name: string; cat: string }[];
  example: { title: string; result: string; icon: string };
}> = {
  web: {
    headline: "Custom web applications — from MVP to enterprise",
    desc: "We design and build production-ready web applications using modern technology stacks. Every project gets a senior developer, a QA tester and a clear timeline.",
    features: [
      { icon: <Layers size={20}/>,      title: "Full Stack Architecture",   desc: "ASP.NET Core backend, React frontend, SQL Server or PostgreSQL, hosted on Azure App Service." },
      { icon: <ShieldCheck size={20}/>, title: "Authentication & Roles",    desc: "JWT-based auth with role-based access control. Multi-tenant support for large teams." },
      { icon: <Cloud size={20}/>,       title: "Azure Cloud Deployment",    desc: "CI/CD pipelines, auto-scaling, 99.9% uptime SLA, SSL certificates and custom domains." },
      { icon: <Database size={20}/>,    title: "Data & Integration",        desc: "REST APIs, third-party integrations (payment gateways, SMS, email), data export/reporting." },
      { icon: <Zap size={20}/>,         title: "Performance Optimised",     desc: "Query optimisation, caching, CDN, lazy loading. Built to handle real production load." },
      { icon: <Code2 size={20}/>,       title: "Code Quality Standards",    desc: "Code reviews, unit tests, Swagger documentation. Clean code you can maintain long-term." },
    ],
    stack: [
      { icon:"⚡", name:"ASP.NET Core 8", cat:"Backend" },
      { icon:"⚛️", name:"React.js",        cat:"Frontend" },
      { icon:"🗄️", name:"SQL Server",      cat:"Database" },
      { icon:"☁️", name:"Azure",           cat:"Cloud" },
      { icon:"🐳", name:"Docker",          cat:"DevOps" },
      { icon:"🔑", name:"JWT Auth",        cat:"Security" },
    ],
    example: { icon:"⚖️", title:"COMS Legal — 90% intake automated", result:"Document generation time reduced by 40%. All client intake now handled digitally." },
  },
  mobile: {
    headline: "Android & iOS apps — one codebase, two platforms",
    desc: "We build cross-platform mobile applications using React Native, delivered to both Google Play and the App Store. Full backend API included.",
    features: [
      { icon: <Smartphone size={20}/>,  title: "React Native Cross-Platform", desc: "One codebase for iOS and Android. Native performance with faster development cycles." },
      { icon: <Server size={20}/>,      title: "Backend API Included",         desc: "Every mobile app comes with a complete REST API — no need to hire a separate backend team." },
      { icon: <Zap size={20}/>,         title: "Push Notifications",           desc: "Real-time push notifications via Firebase Cloud Messaging for both platforms." },
      { icon: <ShieldCheck size={20}/>, title: "App Store Submission",         desc: "We handle the full submission process for both Google Play and Apple App Store." },
      { icon: <Cloud size={20}/>,       title: "Offline Support",              desc: "Local data sync, offline-first architecture for users with poor connectivity." },
      { icon: <Code2 size={20}/>,       title: "Deep Linking & Analytics",    desc: "Universal links, Firebase Analytics, Crashlytics for production monitoring." },
    ],
    stack: [
      { icon:"📱", name:"React Native",  cat:"Mobile" },
      { icon:"⚡", name:"ASP.NET Core", cat:"Backend API" },
      { icon:"🔥", name:"Firebase",      cat:"Notifications" },
      { icon:"☁️", name:"Azure",         cat:"Cloud" },
      { icon:"🗄️", name:"SQL Server",   cat:"Database" },
      { icon:"🔑", name:"JWT Auth",      cat:"Security" },
    ],
    example: { icon:"📱", title:"Logistics Tracking App", result:"Real-time driver tracking with offline sync. Deployed to 200+ users on day one." },
  },
  enterprise: {
    headline: "Enterprise-scale systems built for real workloads",
    desc: "For businesses that need more than a website — complex workflows, multi-role systems, data-heavy operations and cloud-native infrastructure.",
    features: [
      { icon: <Layers size={20}/>,      title: "Microservices Architecture",  desc: "Decoupled services, API gateways, Docker containers and Kubernetes for large-scale systems." },
      { icon: <ShieldCheck size={20}/>, title: "Enterprise Security",         desc: "OWASP compliance, data encryption, audit logs, role-based access at the row level." },
      { icon: <Database size={20}/>,    title: "Data Engineering",            desc: "Complex reporting, data warehousing, scheduled jobs and business intelligence dashboards." },
      { icon: <Zap size={20}/>,         title: "High Availability",           desc: "Load balancing, auto-scaling, disaster recovery, 99.99% uptime SLA available." },
      { icon: <Cloud size={20}/>,       title: "Azure Enterprise Services",   desc: "Azure Service Bus, Event Hub, Blob Storage, Key Vault, Active Directory integration." },
      { icon: <Clock size={20}/>,       title: "Dedicated Support Team",      desc: "Named account manager, SLA-backed support, quarterly architecture reviews." },
    ],
    stack: [
      { icon:"⚡", name:"ASP.NET Core",   cat:"Backend" },
      { icon:"🐳", name:"Docker / K8s",   cat:"Containers" },
      { icon:"☁️", name:"Azure Enterprise",cat:"Cloud" },
      { icon:"🗄️", name:"SQL Server",     cat:"Database" },
      { icon:"⚙️", name:"gRPC",           cat:"Services" },
      { icon:"🔧", name:"Azure DevOps",   cat:"CI/CD" },
    ],
    example: { icon:"👥", title:"HR Management System — 30% performance gain", result:"Query optimisation and caching reduced API response time by 30% under production load." },
  },
};

const PROCESS = [
  { icon:<MessageSquare/>, step:"01", title:"Free Consultation", desc:"Tell us what you need. No jargon, no pressure — just a straightforward conversation about your goals." },
  { icon:<ClipboardList/>,  step:"02", title:"Scope & Estimate",  desc:"Clear project plan, technology recommendation, timeline and pricing. Sent within 48 hours." },
  { icon:<Code2/>,          step:"03", title:"Build & Review",    desc:"Weekly progress demos. You see the product being built, not just hear about it." },
  { icon:<RocketIcon/>,     step:"04", title:"Launch & Support",  desc:"Azure deployment, documentation handover and 3 months of free post-delivery support." },
];

import { MessageSquare, ClipboardList, Rocket as RocketIcon } from "lucide-react";

export function ServicesPage() {
  const [tab, setTab] = useState("web");
  const content = TAB_CONTENT[tab];

  return (
    <PageLayout
      badge="Development Services"
      title="We build products that scale."
      subtitle="From a simple business website to a complex enterprise platform — KM Technologies handles the full stack: design, development, testing, deployment and support."
      gradient="linear-gradient(135deg,#1A3C6E 0%,#0a2347 55%,#0f2a52 100%)"
      eyebrow="Services"
    >
      {/* Tabs */}
      <div className="pg-tabs-wrap">
        <div className="pg-tabs">
          {TABS.map(t => (
            <button key={t.id} className={`pg-tab${tab===t.id?" active":""}`} onClick={() => setTab(t.id)}>
              {t.icon}{t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="pg-tab-content">
        <div className="pg-tab-left">
          <h2 className="pg-tab-headline">{content.headline}</h2>
          <p className="pg-tab-desc">{content.desc}</p>
          <div className="pg-features-grid">
            {content.features.map(f => (
              <div key={f.title} className="pg-feature-card">
                <div className="pg-feat-icon">{f.icon}</div>
                <div>
                  <div className="pg-feat-title">{f.title}</div>
                  <div className="pg-feat-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="pg-tab-right">
          <div className="pg-stack-card">
            <div className="pg-stack-label">Technology Stack</div>
            <div className="pg-stack-grid">
              {content.stack.map(s => (
                <div key={s.name} className="pg-stack-item">
                  <span className="pg-stack-icon">{s.icon}</span>
                  <div className="pg-stack-name">{s.name}</div>
                  <div className="pg-stack-cat">{s.cat}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="pg-example-card">
            <div className="pg-example-icon">{content.example.icon}</div>
            <div>
              <div className="pg-example-title">{content.example.title}</div>
              <div className="pg-example-result">{content.example.result}</div>
            </div>
          </div>
          <button className="lp-btn-primary" style={{ width:"100%", justifyContent:"center" }} onClick={() => scrollToSection("#contact")}>
            Discuss Your Project <ArrowRight size={16}/>
          </button>
        </div>
      </div>

      {/* Process */}
      <div className="pg-section">
        <h2 className="pg-section-title">How we work</h2>
        <div className="pg-process-grid">
          {PROCESS.map(s => (
            <div key={s.step} className="pg-process-step">
              <div className="pg-ps-num">{s.step}</div>
              <div className="pg-ps-icon">{s.icon}</div>
              <div className="pg-ps-title">{s.title}</div>
              <div className="pg-ps-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Guarantees */}
      <div className="pg-section">
        <h2 className="pg-section-title">What's always included</h2>
        <div className="pg-guarantees-grid">
          {[
            ["🔒", "NDA signed before we discuss your project"],
            ["✅", "Dedicated QA tester on every engagement"],
            ["📋", "Weekly progress demo with live preview link"],
            ["☁️", "Azure cloud deployment handled by us"],
            ["🛠", "3 months free post-delivery support"],
            ["📄", "Full source code and documentation handover"],
          ].map(([_icon, text]) => (
            <div key={String(text)} className="pg-guarantee-item">
              <CheckCircle2 size={16} strokeWidth={2.5} style={{ color:"var(--success)", flexShrink:0 }}/>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
