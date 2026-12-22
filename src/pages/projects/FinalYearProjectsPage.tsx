import { useState } from "react";
import {
  ArrowRight, Lightbulb, ClipboardList, Code2, FileText, Mic, Globe, Smartphone, Coffee, Layers, FileCode2, Atom,
  GraduationCap, Users, Star, Check, X, Plus, FolderOpen, FileCode, Presentation, Workflow, MessageSquareText, ShieldCheck,
  Video, Clock, BookOpenCheck,
} from "lucide-react";
import { PageLayout } from "../PageLayout";
import { HERO_MEDIA } from "../heroMedia";
import { useBooking } from "../../components/BookingModal";
import { SplitWords } from "../../components/fx/SplitWords";
import { CountUp } from "../../components/fx/CountUp";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";
import { WA_NUMBER } from "../../data";
import { ImageBanner } from "../../components/fx/ImageBanner";
import projectVisual from "../../assets/photos/student-coding-laptop.webp";

const WA_LINK = `https://wa.me/${WA_NUMBER}?text=Hi, I need help with my final year project`;

const STATS = [
  { icon: <GraduationCap size={20}/>, text: "Report + PPT", label: "Included with every project", tone: "blue" },
  { icon: <Layers size={20}/>, value: 7, suffix: "", label: "Technology stacks", tone: "violet" },
  { icon: <Clock size={20}/>, value: 5, suffix: "", label: "Clear stages, idea to viva", tone: "cyan" },
  { icon: <Star size={20}/>, text: "Mock viva", label: "Practice before the real one", tone: "blue" },
];

const DEGREES = ["B.Tech", "M.Tech", "MCA", "BCA", "B.Sc / M.Sc", "Diploma"];

const KIT = [
  { icon: FolderOpen, name: "source-code/", note: "Clean, commented code" },
  { icon: FileText, name: "project-report.docx", note: "Formatted to your college guidelines" },
  { icon: Workflow, name: "diagrams/", note: "UML, ER, DFD & architecture" },
  { icon: Presentation, name: "final-review.pptx", note: "Slides for every review" },
  { icon: MessageSquareText, name: "viva-prep.md", note: "Likely questions, with answers" },
];

const JOURNEY = [
  { icon: Lightbulb, when: "Week 1", title: "Pick the right idea", text: "We shortlist titles that fit your branch, your skills and your college guidelines, then you choose the one you can defend." },
  { icon: ClipboardList, when: "Week 2", title: "Abstract & plan", text: "Abstract, requirements, modules and the tech stack, written down before any code so your first review goes smoothly." },
  { icon: Code2, when: "Weeks 3–8", title: "Build it with a mentor", text: "Weekly guided sessions. You write and understand the code with a senior developer beside you, not just receive a zip file." },
  { icon: FileText, when: "Weeks 8–9", title: "Report, diagrams & PPT", text: "Documentation, UML and ER diagrams, report formatting and presentation slides for each review." },
  { icon: Mic, when: "Final week", title: "Viva ready", text: "Full code walkthrough plus mock viva questions, so you can explain every module with confidence." },
];

type Domain = { id: string; label: string; icon: typeof Globe; tone: string; stack: string; ideas: [string, string][] };
const DOMAINS: Domain[] = [
  { id: "web", label: "Web apps", icon: Globe, tone: "blue", stack: "HTML · CSS · JavaScript · PHP / Node · MySQL",
    ideas: [["Online examination portal", "Timed tests, auto-grading and result analytics"], ["Hospital appointment system", "Doctor slots, patient records and reminders"], ["College event manager", "Registrations, QR passes and attendance"], ["E-commerce store", "Cart, payments and an order dashboard"]] },
  { id: "android", label: "Android apps", icon: Smartphone, tone: "violet", stack: "Kotlin / Java · Firebase · REST APIs",
    ideas: [["Campus bus tracker", "Live bus location and arrival alerts"], ["Expense splitter", "Shared groups, balances and settle-up"], ["Blood donor finder", "Nearby donors with request notifications"], ["Smart attendance app", "QR or location based attendance"]] },
  { id: "java", label: "Java", icon: Coffee, tone: "cyan", stack: "Core Java · Spring Boot · Hibernate · MySQL",
    ideas: [["Library management system", "Issue, return, fines and search"], ["Online banking simulator", "Accounts, transfers and statements"], ["Hostel management system", "Rooms, fees and complaints"], ["Job portal", "Listings, applications and recruiter panel"]] },
  { id: "dotnet", label: ".NET / C#", icon: Layers, tone: "blue", stack: "C# · ASP.NET Core · Entity Framework · SQL Server",
    ideas: [["Inventory & billing system", "Stock, invoices and GST reports"], ["Online complaint portal", "Ticket tracking with admin workflow"], ["Clinic management system", "Patients, prescriptions and billing"], ["Employee leave tracker", "Requests, approvals and balances"]] },
  { id: "python", label: "Python", icon: FileCode2, tone: "violet", stack: "Python · Django / Flask · PostgreSQL",
    ideas: [["Student result analyser", "Upload marks, get charts and insights"], ["Fake news detector", "Text classification with a simple web UI"], ["Resume screening tool", "Rank resumes against a job description"], ["Crop price predictor", "Trends and forecasts from market data"]] },
  { id: "react", label: "React & Node.js", icon: Atom, tone: "cyan", stack: "React · Node.js · Express · MongoDB",
    ideas: [["Real-time chat app", "Rooms, typing indicators and media"], ["Project collaboration board", "Kanban tasks with team roles"], ["Food delivery platform", "Restaurants, orders and live status"], ["Online learning portal", "Courses, videos and progress tracking"]] },
];

const INCLUDED = [
  { icon: Video, tone: "blue", title: "Weekly 1:1 sessions", text: "Live sessions with a senior developer, on Zoom or in person in Markapur." },
  { icon: FileCode, tone: "violet", title: "Code you understand", text: "Every module explained. You can change it, run it and answer questions about it." },
  { icon: BookOpenCheck, tone: "cyan", title: "Report & documentation", text: "Abstract, SRS, diagrams and a full report formatted to your college template." },
  { icon: Presentation, tone: "blue", title: "Review-ready slides", text: "Presentation decks for the first, second and final reviews." },
  { icon: Mic, tone: "violet", title: "Mock viva", text: "We play the examiner and ask the questions your panel is likely to ask." },
  { icon: ShieldCheck, tone: "cyan", title: "Support until results", text: "Help with any last-minute changes your guide asks for, right up to submission." },
];

const COMPARE: [string, string][] = [
  ["A copied project handed over as a zip file", "A project you build with a mentor, step by step"],
  ["No idea how the code works on viva day", "Full code walkthrough and mock viva questions"],
  ["Generic report that ignores your college format", "Report and slides formatted to your guidelines"],
  ["Support disappears once you have paid", "Help with changes until your final submission"],
];

const FAQS: [string, string][] = [
  ["Will I actually understand the project?", "Yes. That is the whole point. You build it with a mentor in weekly sessions, and before the viva we walk through every module and ask you mock questions until you can explain it yourself."],
  ["Can I bring my own project idea?", "Of course. Share your idea and we will check that it is achievable in your timeline, suggest improvements and help you plan the modules."],
  ["Which branches and degrees do you support?", "B.Tech (CSE, IT, ECE and related branches), M.Tech, MCA, BCA, B.Sc and M.Sc computer science, and diploma students."],
  ["Are sessions online or offline?", "Both. Attend in person in Markapur, or join online over Zoom from anywhere in India."],
  ["Can a team of students join together?", "Yes. Teams of two to four are common. Sessions are planned so every member understands and can present their part."],
  ["How soon should I start?", "Ideally at the start of your final year, but we also help students who are close to their review dates. Message us with your deadline and we will tell you honestly what is possible."],
];

export function FinalYearProjectsPage() {
  const { open } = useBooking();
  const [domain, setDomain] = useState(DOMAINS[0].id);
  const [faq, setFaq] = useState<number | null>(0);
  const active = DOMAINS.find(d => d.id === domain) ?? DOMAINS[0];
  const ActiveIcon = active.icon;

  return (
    <PageLayout theme="students" {...HERO_MEDIA.projects}
      badge="Final year projects"
      title="A project you can build, explain and defend."
      subtitle="Real, working final year projects for B.Tech, M.Tech, MCA and BCA students, guided by senior developers from your first idea to your final viva."
      eyebrow="Final Year Projects"
    >
      {/* Stats */}
      <div className="xab-stats" data-stagger>
        {STATS.map(s => (
          <div key={s.label} className={`xab-stat xtone-${s.tone}`} data-reveal="up" data-spot>
            <div className="xcard-spot" aria-hidden="true"/>
            <span className="xab-stat-ico">{s.icon}</span>
            <b>{typeof s.value === "number" ? <CountUp value={s.value} suffix={s.suffix}/> : s.text}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <ImageBanner src={projectVisual} position="55% 40%" kicker="Idea · Build · Report · Viva" title={<>From your first idea <em>to a confident viva.</em></>}/>

      {/* Intro + project kit */}
      <div className="xfp-intro">
        <div className="xfp-intro-copy">
          <span className="xeyebrow" data-reveal>Why it matters</span>
          <SplitWords className="xtitle" parts={["Not just a project.", { text: "Your project.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal>
            Examiners can tell in two questions whether you built your project or bought it. We make sure you built it: real code, real understanding and the confidence to explain every screen and every table.
          </p>
          <ul className="xfp-degrees" data-stagger aria-label="Degrees we support">
            {DEGREES.map(d => <li key={d} data-reveal><Check size={13} strokeWidth={3}/>{d}</li>)}
          </ul>
          <div className="xactions" data-reveal>
            <a className="xbtn xbtn-primary" data-magnetic href={WA_LINK} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16}/>Get Project Help</a>
            <button className="xbtn xbtn-ghost" data-magnetic onClick={() => open("meeting", "Final Year Project")}>Book a Free Call<ArrowRight size={16}/></button>
          </div>
        </div>

        <div className="xfp-kit" data-reveal="scale" data-spot data-tilt="4">
          <div className="xcard-spot" aria-hidden="true"/>
          <div className="xfp-kit-bar" aria-hidden="true"><i/><i/><i/><span>your-final-year-project</span></div>
          <ul className="xfp-kit-files">
            {KIT.map(({ icon: Icon, name, note }, i) => (
              <li key={name} style={{ "--k": i } as React.CSSProperties}>
                <span className="xfp-kit-ico"><Icon size={16}/></span>
                <div><b>{name}</b><small>{note}</small></div>
                <span className="xfp-kit-ok"><Check size={12} strokeWidth={3}/></span>
              </li>
            ))}
          </ul>
          <div className="xfp-kit-progress">
            <div><span>Viva readiness</span><b>100%</b></div>
            <span className="xfp-kit-track"><i/></span>
          </div>
          <span className="xfp-kit-badge"><Mic size={14}/>Viva ready</span>
        </div>
      </div>

      {/* Journey */}
      <div className="xfp-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>How it works</span>
          <SplitWords className="xtitle" parts={["From first idea", { text: "to final viva.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal>A clear plan with weekly milestones, so you are never guessing what comes next.</p>
        </header>
        <ol className="xfp-journey" data-scroll>
          <span className="xfp-journey-line" aria-hidden="true"><i/></span>
          {JOURNEY.map(({ icon: Icon, when, title, text }, i) => (
            <li key={title} className={i % 2 ? "is-right" : "is-left"} data-reveal="up">
              <span className="xfp-journey-dot"><Icon size={20}/></span>
              <article className="xfp-journey-card" data-spot>
                <div className="xcard-spot" aria-hidden="true"/>
                <span className="xfp-journey-when">{when}</span>
                <h3><em>0{i + 1}</em>{title}</h3>
                <p>{text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>

      {/* Domains + ideas */}
      <div className="xfp-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Project ideas</span>
          <SplitWords className="xtitle" parts={["Pick your stack.", { text: "We'll help with the idea.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal>A few example ideas to get you started. Bring your own idea, or we'll shortlist titles that suit you.</p>
        </header>
        <div className="xfp-tabs" role="tablist" aria-label="Project domains" data-reveal>
          {DOMAINS.map(({ id, label, icon: Icon, tone }) => (
            <button key={id} role="tab" aria-selected={domain === id} className={`xfp-tab xtone-${tone}${domain === id ? " is-active" : ""}`} onClick={() => setDomain(id)}>
              <Icon size={16}/>{label}
            </button>
          ))}
        </div>
        <div key={active.id} className={`xfp-ideas xtone-${active.tone}`} role="tabpanel">
          <div className="xfp-ideas-head">
            <span className="xfp-ideas-ico"><ActiveIcon size={22}/></span>
            <div><b>{active.label} projects</b><small>{active.stack}</small></div>
          </div>
          <div className="xfp-ideas-grid">
            {active.ideas.map(([t, d], i) => (
              <article key={t} className="xfp-idea" style={{ "--k": i } as React.CSSProperties}>
                <span className="xfp-idea-n">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <a className="xfp-idea-link" href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi, I'm interested in a final year project: ${t} (${active.label})`)}`} target="_blank" rel="noopener noreferrer">
                  Ask about this<ArrowRight size={14}/>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* What's included */}
      <div className="xfp-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>What you get</span>
          <SplitWords className="xtitle" parts={["Everything you need", { text: "to submit with confidence.", className: "xgrad-text" }]}/>
        </header>
        <div className="xai-grid" data-stagger>
          {INCLUDED.map(({ icon: Icon, tone, title, text }, i) => (
            <article key={title} className={`xcard xai-card xab-value xtone-${tone}`} data-reveal="up" data-tilt="5">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xmentor-top">
                <span className="xai-icon"><Icon size={20}/></span>
                <span className="xab-value-n">0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Comparison */}
      <div className="xfp-compare" data-reveal="scale" data-spot>
        <div className="xcard-spot" aria-hidden="true"/>
        <div className="xfp-compare-head">
          <span className="xfooter-kicker"><span className="xchip-dot"/>The difference</span>
          <h2>Why students choose us over <span className="xgrad-text">project shops.</span></h2>
        </div>
        <div className="xfp-compare-cols">
          <div className="xfp-col xfp-col-bad">
            <h3><Users size={16}/>Typical project centres</h3>
            <ul>{COMPARE.map(([bad]) => <li key={bad}><span><X size={12} strokeWidth={3}/></span>{bad}</li>)}</ul>
          </div>
          <div className="xfp-col xfp-col-good">
            <h3><GraduationCap size={16}/>KM Technologies</h3>
            <ul>{COMPARE.map(([, good]) => <li key={good}><span><Check size={12} strokeWidth={3}/></span>{good}</li>)}</ul>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="xfp-block xfp-faq-wrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Questions</span>
          <SplitWords className="xtitle" parts={["Asked by students", { text: "like you.", className: "xgrad-text" }]}/>
        </header>
        <div className="xfp-faq" data-stagger>
          {FAQS.map(([q, a], i) => (
            <div key={q} className={`xfp-faq-item${faq === i ? " is-open" : ""}`} data-reveal="up">
              <button className="xfp-faq-q" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                <span>{q}</span><i><Plus size={16}/></i>
              </button>
              <div className="xfp-faq-a"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="xab-cta" data-reveal="scale" data-spot>
        <div className="xcard-spot" aria-hidden="true"/>
        <div>
          <span className="xfooter-kicker"><span className="xchip-dot"/>Free first consultation</span>
          <h2>Tell us your deadline. <span className="xgrad-text">We'll plan the rest.</span></h2>
        </div>
        <div className="xfooter-cta-actions">
          <a className="xbtn xbtn-primary xbtn-lg" data-magnetic href={WA_LINK} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={17}/>Chat on WhatsApp</a>
          <a className="xbtn xbtn-lg xfooter-wa" data-magnetic href="tel:+917815855787">Call 78158 55787</a>
        </div>
      </div>
    </PageLayout>
  );
}
