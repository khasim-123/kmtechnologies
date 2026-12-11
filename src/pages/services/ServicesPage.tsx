import { useState } from "react";
import { Globe, Smartphone, Server, ArrowRight, Layers, ShieldCheck, Clock, Zap, Cloud, Database, Code2, LayoutDashboard, CreditCard,
  MessageSquare, ClipboardList, Rocket, Lock, BadgeCheck, MonitorPlay, Store, Wrench, FileCode2, Calculator, TrendingUp, Check } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { HERO_MEDIA } from "../heroMedia";
import { useBooking } from "../../components/BookingModal";
import { useNavigation } from "../../context/Navigation";
import { SplitWords } from "../../components/fx/SplitWords";
import servicesVisual from "../../assets/photos/developers-code-review.webp";
import { AppShowcase } from "../../components/fx/AppShowcase";
import { LiveApps } from "../../components/fx/LiveApps";

const TABS = [
  { id:"web",     icon: <Globe size={22}/>,           label: "Web Applications",    short: "Websites, portals & dashboards",   tone: "blue" },
  { id:"mobile",  icon: <Smartphone size={22}/>,      label: "Android & iOS Apps",  short: "One codebase, both app stores",    tone: "violet" },
  { id:"backend", icon: <LayoutDashboard size={22}/>, label: "Admin Panels & APIs", short: "Admin, APIs, payments & hosting",  tone: "cyan" },
];

const TAB_CONTENT: Record<string, {
  headline: string; desc: string;
  features: { icon: React.ReactNode; title: string; desc: string }[];
  stack: { icon: string; name: string; cat: string }[];
  example: { title: string; result: string; icon: string };
}> = {
  web: {
    headline: "Custom websites & web apps — from first version to full product",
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
  backend: {
    headline: "Admin panels, APIs & backends that power your app",
    desc: "Every app needs a reliable backend and a simple way to manage it. We build the admin panel, APIs and database behind your web and mobile apps — and host them for you.",
    features: [
      { icon: <LayoutDashboard size={20}/>, title: "Admin Dashboards",         desc: "Manage users, orders, content and reports from one clean, role-based admin panel." },
      { icon: <Server size={20}/>,          title: "REST APIs",                desc: "Secure, documented APIs shared by your Android, iOS and web apps." },
      { icon: <ShieldCheck size={20}/>,     title: "Login & User Roles",       desc: "OTP, email and social login with role-based access for admins, staff and customers." },
      { icon: <CreditCard size={20}/>,      title: "Payments & Integrations",  desc: "Razorpay / UPI payments, SMS, email, WhatsApp and maps integrations." },
      { icon: <Cloud size={20}/>,           title: "Hosting & Deployment",     desc: "Cloud hosting, SSL, custom domain and automated deployments handled by us." },
      { icon: <Clock size={20}/>,           title: "Maintenance & Support",    desc: "Bug fixes, updates and new features after launch — 3 months of support included." },
    ],
    stack: [
      { icon:"⚡", name:"ASP.NET Core",  cat:"Backend" },
      { icon:"💳", name:"Razorpay",      cat:"Payments" },
      { icon:"🗄️", name:"SQL Server",   cat:"Database" },
      { icon:"🐘", name:"PostgreSQL",    cat:"Database" },
      { icon:"🔥", name:"Firebase",      cat:"Realtime" },
      { icon:"☁️", name:"Azure",         cat:"Cloud" },
    ],
    example: { icon:"👥", title:"HR Management System — 30% faster", result:"Query optimisation and caching reduced API response time by 30% under production load." },
  },
};

const PROCESS = [
  { icon: MessageSquare, title: "Free consultation", text: "Tell us what you need. No jargon, no pressure — just a clear conversation about your goals." },
  { icon: ClipboardList, title: "Scope & estimate", text: "Project plan, technology choice, timeline and price — sent within 48 hours." },
  { icon: Code2, title: "Build & review", text: "Weekly demos with a live preview link. You see the product being built." },
  { icon: Rocket, title: "Launch & support", text: "Store publishing or cloud deployment, handover and 3 months of free support." },
];

const INCLUDED = [
  { icon: <Lock size={18}/>, text: "NDA signed before we discuss your project" },
  { icon: <BadgeCheck size={18}/>, text: "Dedicated QA tester on every project" },
  { icon: <MonitorPlay size={18}/>, text: "Weekly progress demo with a live preview link" },
  { icon: <Store size={18}/>, text: "Play Store & App Store publishing handled by us" },
  { icon: <Wrench size={18}/>, text: "3 months of free post-delivery support" },
  { icon: <FileCode2 size={18}/>, text: "Full source code and documentation handover" },
];

export function ServicesPage() {
  const [tab, setTab] = useState("web");
  const content = TAB_CONTENT[tab];
  const active = TABS.find(t => t.id === tab) ?? TABS[0];
  const { open } = useBooking();
  const { navigate } = useNavigation();

  return (
    <PageLayout theme="apps" {...HERO_MEDIA.apps}
      badge="Web & Mobile App Development"
      title="We build web & mobile apps."
      subtitle="Websites, web apps and Android & iOS apps — with the admin panel and backend behind them. Design, development, testing, store publishing and support, all in one team."
      eyebrow="App Development"
    >
      {/* Service selector */}
      <div className="xs-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>What we build</span>
          <SplitWords className="xtitle" parts={["Pick what you need —", { text: "we build all of it.", className: "xgrad-text" }]}/>
        </header>
        <div className="xs-picker" role="tablist" aria-label="Services" data-stagger>
          {TABS.map((t, i) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={`xs-pick xtone-${t.tone}${tab === t.id ? " is-active" : ""}`}
                    onClick={() => setTab(t.id)} data-reveal="up" data-spot>
              <span className="xs-pick-ico">{t.icon}</span>
              <span className="xs-pick-text"><b>{t.label}</b><small>{t.short}</small></span>
              <span className="xs-pick-num" aria-hidden="true">0{i + 1}</span>
              <span className="xs-pick-bar" aria-hidden="true"/>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <div className={`xs-panel xtone-${active.tone}`} key={tab} role="tabpanel">
          <div className="xs-panel-main">
            <span className="xs-panel-tag">{active.icon}{active.label}</span>
            <h2>{content.headline}</h2>
            <p className="xlead">{content.desc}</p>
            <div className="xs-features">
              {content.features.map((f, i) => (
                <div key={f.title} className="xs-feature" style={{ "--fi": i } as React.CSSProperties}>
                  <span className="xs-feature-ico">{f.icon}</span>
                  <div><b>{f.title}</b><p>{f.desc}</p></div>
                </div>
              ))}
            </div>
          </div>

          <aside className="xs-panel-side">
            <figure className="xs-visual" data-scroll>
              <img src={servicesVisual} alt="Developers reviewing code together at a workstation" width="1200" height="675" loading="lazy"/>
            </figure>
            <div className="xs-stack">
              <span className="xs-side-label">Technology stack</span>
              <div className="xs-stack-grid">
                {content.stack.map((t, i) => (
                  <div key={t.name} className="xs-stack-item" style={{ "--fi": i } as React.CSSProperties}>
                    <span aria-hidden="true">{t.icon}</span><b>{t.name}</b><small>{t.cat}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="xs-case">
              <span className="xs-case-ico" aria-hidden="true">{content.example.icon}</span>
              <div>
                <span className="xs-side-label"><TrendingUp size={13}/>From our projects</span>
                <b>{content.example.title}</b>
                <p>{content.example.result}</p>
              </div>
            </div>
            <button className="xbtn xbtn-primary xbtn-lg xs-cta" data-magnetic onClick={() => open("quote")}>Get a free quote<ArrowRight size={17}/></button>
          </aside>
        </div>
      </div>

      {/* Published apps (src/data/liveApps.ts) */}
      <LiveApps className="xs-block"/>

      {/* App showcase */}
      <div className="xs-block xsec-dark xdark-panel">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>What we can build</span>
          <SplitWords className="xtitle" parts={["Real business apps,", { text: "built to scale.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal>Dashboards, point-of-sale, healthcare and document systems. If your business runs on it, we can build it.</p>
        </header>
        <AppShowcase/>
      </div>

      {/* Process */}
      <div className="xs-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>How we work</span>
          <SplitWords className="xtitle" parts={["From first call to launch", { text: "in four clear steps.", className: "xgrad-text" }]}/>
        </header>
        <ol className="xprocess" data-reveal="up" data-scroll>
          <span className="xprocess-line" aria-hidden="true"><i/></span>
          {PROCESS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ "--si": i } as React.CSSProperties}>
              <span className="xprocess-dot"><Icon size={20}/><b>{i + 1}</b></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Included */}
      <div className="xs-block xs-included" data-reveal="up">
        <div className="xs-included-head">
          <span className="xeyebrow">Always included</span>
          <h2>Every project comes with <span className="xgrad-text">peace of mind.</span></h2>
        </div>
        <ul className="xs-included-grid" data-stagger>
          {INCLUDED.map(it => (
            <li key={it.text} data-reveal="up">
              <span className="xs-inc-ico">{it.icon}</span>{it.text}<Check size={16} strokeWidth={3} className="xs-inc-check"/>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="xab-cta" data-reveal="scale" data-spot>
        <div className="xcard-spot" aria-hidden="true"/>
        <div>
          <span className="xfooter-kicker"><span className="xchip-dot"/>Free quote within 48 hours</span>
          <h2>Tell us about your app. <span className="xgrad-text">We&apos;ll plan the rest.</span></h2>
        </div>
        <div className="xfooter-cta-actions">
          <button className="xbtn xbtn-primary xbtn-lg" data-magnetic onClick={() => open("quote")}>Get a Free Quote<ArrowRight size={17}/></button>
          <button className="xbtn xbtn-lg xfooter-wa" data-magnetic onClick={() => navigate("page-estimator")}><Calculator size={17}/>Estimate the cost</button>
        </div>
      </div>
    </PageLayout>
  );
}
