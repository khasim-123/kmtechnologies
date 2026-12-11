import { useState } from "react";
import {
  ArrowRight, UserRound, Users, Presentation, Check, Star, Clock, Award, Globe, Smartphone, Atom, Layers, Coffee, FileCode2,
  Database, GitBranch, Binary, ClipboardCheck, Map, Code2, Rocket, Sun, CalendarDays, Video, Mic, MicOff, Plus,
} from "lucide-react";
import { PageLayout } from "../PageLayout";
import { HERO_MEDIA } from "../heroMedia";
import { useBooking } from "../../components/BookingModal";
import { SplitWords } from "../../components/fx/SplitWords";
import { CountUp } from "../../components/fx/CountUp";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";
import { WA_NUMBER } from "../../data";
import { ImageBanner } from "../../components/fx/ImageBanner";
import learnPhoto from "../../assets/photos/developers-coding.webp";

const STATS = [
  { icon: <Award size={20}/>, value: 500, suffix: "+", label: "Learners mentored", tone: "blue" },
  { icon: <Clock size={20}/>, value: 10, suffix: "+", label: "Years building software", tone: "violet" },
  { icon: <Users size={20}/>, value: 3, suffix: "", label: "Ways to learn", tone: "cyan" },
  { icon: <Star size={20}/>, text: "4.9★", label: "Average student rating", tone: "blue" },
];

type Format = {
  id: string; icon: typeof UserRound; tone: string; title: string; short: string; tag: string; lead: string;
  forWho: string; facts: [string, string][]; points: string[]; demo: string;
};
const FORMATS: Format[] = [
  { id: "one", icon: UserRound, tone: "blue", title: "1:1 Mentorship", short: "Just you and a senior developer", tag: "Personal",
    lead: "A senior developer works with you alone, at your pace, on exactly what you need, whether that's a stuck project, a new stack or a career switch.",
    forWho: "Students and professionals who want fast, focused progress.",
    facts: [["Format", "Live screen-share"], ["Pace", "Set by you"], ["Mode", "Online or in person"]],
    points: ["Personal learning plan after a skill check", "Live coding on your own projects", "Code reviews and doubt clearing", "Chat support between sessions"],
    demo: "1:1 Mentorship" },
  { id: "group", icon: Users, tone: "violet", title: "Group Classes", short: "Small batches, live and hands-on", tag: "Small batches",
    lead: "Learn alongside a small batch through live, hands-on classes. Every module ends with a project you build yourself.",
    forWho: "Beginners and graduates who learn best with structure and peers.",
    facts: [["Format", "Live classes"], ["Batches", "Weekday & weekend"], ["Mode", "Online or in person"]],
    points: ["Structured syllabus, module by module", "Hands-on project in every module", "Recordings and notes included", "Doubt sessions every week"],
    demo: "Group Classes" },
  { id: "coach", icon: Presentation, tone: "cyan", title: "Software Coaching", short: "Interviews, careers and growth", tag: "Career-focused",
    lead: "Targeted coaching to clear interviews, switch into software or level up at work, with honest feedback from people who hire developers.",
    forWho: "Job seekers, career switchers and working developers.",
    facts: [["Format", "Coaching sessions"], ["Focus", "Your next role"], ["Mode", "Online or in person"]],
    points: ["Interview and DSA preparation", "Resume, LinkedIn and GitHub review", "Mock interviews with written feedback", "System design basics for experienced devs"],
    demo: "Software Coaching" },
];

const SESSION = [
  { min: 10, title: "Recap & doubts", text: "What you tried since last time, and anything that blocked you.", tone: "blue" },
  { min: 30, title: "Live coding", text: "A new concept, built together on screen, step by step.", tone: "violet" },
  { min: 15, title: "Your turn", text: "You write the code while your mentor reviews and nudges.", tone: "cyan" },
  { min: 5, title: "Next steps", text: "A small task to practise before the next session.", tone: "blue" },
];

const TOPICS = [
  { icon: Globe, label: "Web development", sub: "HTML, CSS, JavaScript" },
  { icon: Smartphone, label: "Android & iOS", sub: "Mobile apps end to end" },
  { icon: Atom, label: "React & React Native", sub: "Modern front-ends" },
  { icon: Layers, label: ".NET / C#", sub: "ASP.NET Core APIs" },
  { icon: Coffee, label: "Java", sub: "Core Java to Spring Boot" },
  { icon: FileCode2, label: "Python", sub: "Django, Flask & scripting" },
  { icon: Database, label: "SQL & databases", sub: "Design, queries, tuning" },
  { icon: GitBranch, label: "Git & GitHub", sub: "Real team workflows" },
  { icon: Binary, label: "DSA", sub: "Problem solving for interviews" },
];

const PATH = [
  { icon: ClipboardCheck, title: "Free demo & skill check", text: "Meet your mentor and find out exactly where you stand." },
  { icon: Map, title: "Your learning plan", text: "Clear goals and a week-by-week plan built around your time." },
  { icon: Code2, title: "Learn by building", text: "Live sessions and real projects, with code reviews along the way." },
  { icon: Rocket, title: "Ready for what's next", text: "A portfolio, interview practice and the confidence to apply." },
];

const BATCHES = [
  { icon: CalendarDays, title: "Weekday", when: "Mon – Fri", times: ["7:00 AM", "7:00 PM"] },
  { icon: Sun, title: "Weekend", when: "Sat – Sun", times: ["9:00 AM", "2:00 PM"] },
  { icon: Video, title: "Online", when: "Zoom", times: ["Flexible timing"] },
];

const FAQS: [string, string][] = [
  ["Do I need any experience to start?", "No. We start with a skill check and build your plan from where you are today, whether that's your first line of code or your fifth year as a developer."],
  ["What's the difference between 1:1 and group classes?", "1:1 mentorship is fully personal: your pace, your topics, often your own projects. Group classes follow a structured syllabus with a small batch, which suits learners who like routine and peers."],
  ["Who are the mentors?", "Senior developers who build production software every day, not full-time trainers. You learn the way real teams work."],
  ["Can I attend online?", "Yes. Every format is available online over Zoom, as well as in person at our Hyderabad office."],
  ["What happens in the free demo?", "A real session with a mentor. You try the teaching style, ask questions and get an honest recommendation on which format suits you. No payment and no pressure."],
];

export function MentoringPage() {
  const { open } = useBooking();
  const [fmt, setFmt] = useState(FORMATS[0].id);
  const [faq, setFaq] = useState<number | null>(0);
  const f = FORMATS.find(x => x.id === fmt) ?? FORMATS[0];
  const FIcon = f.icon;
  const total = SESSION.reduce((a, s) => a + s.min, 0);

  return (
    <PageLayout theme="mentor" {...HERO_MEDIA.mentoring}
      badge="Mentoring & classes"
      title="Learn from developers who build every day."
      subtitle="1:1 mentorship, small group classes and software coaching from senior developers in Hyderabad, online or in person."
      eyebrow="Mentoring"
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

      <ImageBanner src={learnPhoto} position="60% 50%" kicker="1:1 · Small groups · Coaching" title={<>Real developers. Real code. <em>Real progress.</em></>}/>

      {/* Format chooser */}
      <div className="xm-block xm-first">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Choose how you learn</span>
          <SplitWords className="xtitle" parts={["Three formats.", { text: "One senior team.", className: "xgrad-text" }]}/>
        </header>

        <div className="xs-picker" role="tablist" aria-label="Mentoring formats" data-stagger>
          {FORMATS.map((x, i) => {
            const Icon = x.icon;
            return (
              <button key={x.id} role="tab" aria-selected={fmt === x.id} className={`xs-pick xtone-${x.tone}${fmt === x.id ? " is-active" : ""}`} onClick={() => setFmt(x.id)} data-reveal="up">
                <span className="xs-pick-ico"><Icon size={22}/></span>
                <span className="xs-pick-text"><b>{x.title}</b><small>{x.short}</small></span>
                <span className="xs-pick-num">0{i + 1}</span>
                <span className="xs-pick-bar" aria-hidden="true"/>
              </button>
            );
          })}
        </div>

        <div key={f.id} className={`xm-panel xtone-${f.tone}`} role="tabpanel">
          <div className="xm-panel-main">
            <span className="xs-panel-tag"><FIcon/>{f.tag}</span>
            <h2>{f.title}</h2>
            <p className="xlead">{f.lead}</p>
            <div className="xm-for"><b>Best for</b>{f.forWho}</div>
            <ul className="xm-points">
              {f.points.map((p, i) => <li key={p} style={{ "--k": i } as React.CSSProperties}><span className="xcheck"><Check size={12} strokeWidth={3}/></span>{p}</li>)}
            </ul>
            <div className="xm-facts">
              {f.facts.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}
            </div>
            <div className="xactions">
              <button className="xbtn xbtn-primary" data-magnetic onClick={() => open("demo", f.demo)}>Book a Free Demo<ArrowRight size={16}/></button>
              <a className="xbtn xbtn-ghost" data-magnetic href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi, I'd like to know more about ${f.title}`)}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16}/>Ask on WhatsApp</a>
            </div>
          </div>

          {/* Mock live session */}
          <div className={`xm-call xm-call-${f.id}`} aria-hidden="true">
            <div className="xm-call-bar">
              <span className="xm-live"><i/>Live</span>
              <span>{f.title}</span>
              <span className="xm-call-time">00:24:16</span>
            </div>
            <div className="xm-call-stage">
              {f.id === "group" ? (
                <div className="xm-tiles xm-tiles-group">
                  <div className="xm-tile xm-tile-host"><span>M</span><small>Mentor</small></div>
                  {["A", "R", "S", "You"].map((n, i) => (
                    <div key={n} className="xm-tile" style={{ "--k": i } as React.CSSProperties}><span>{n === "You" ? "Y" : n}</span><small>{n}</small>{i % 2 ? <MicOff size={11}/> : <Mic size={11}/>}</div>
                  ))}
                </div>
              ) : (
                <div className="xm-tiles">
                  <div className="xm-tile xm-tile-host xm-speaking"><span>M</span><small>Mentor</small><Mic size={11}/></div>
                  <div className="xm-tile"><span>Y</span><small>You</small><Mic size={11}/></div>
                </div>
              )}
              {f.id === "coach" ? (
                <div className="xm-score">
                  <b>Mock interview feedback</b>
                  {[["Problem solving", 86], ["Communication", 78], ["Code quality", 92]].map(([k, v], i) => (
                    <div key={k} className="xm-score-row" style={{ "--v": `${v}%`, "--k": i } as React.CSSProperties}>
                      <span>{k}</span><i><em/></i><small>{v}</small>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="xm-code">
                  <div><em>1</em><span className="t-k">function</span> <span className="t-f">reviewCode</span>(pr) {"{"}</div>
                  <div><em>2</em>&nbsp;&nbsp;<span className="t-k">const</span> issues = <span className="t-f">lint</span>(pr.files);</div>
                  <div className="xm-code-hl"><em>3</em>&nbsp;&nbsp;<span className="t-c">// mentor: try a map() here</span></div>
                  <div><em>4</em>&nbsp;&nbsp;<span className="t-k">return</span> issues.length === <span className="t-n">0</span>;</div>
                  <div><em>5</em>{"}"}<span className="xm-caret"/></div>
                </div>
              )}
            </div>
            <div className="xm-call-dock"><i/><i/><i className="xm-end"/><i/></div>
          </div>
        </div>
      </div>

      {/* A session, minute by minute */}
      <div className="xm-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Inside a session</span>
          <SplitWords className="xtitle" parts={["Sixty minutes,", { text: "zero wasted.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal>Every session follows the same rhythm, so you always leave with working code and a clear next step.</p>
        </header>
        <div className="xm-session" data-reveal="up">
          <div className="xm-session-bar">
            {SESSION.map((s, i) => (
              <span key={s.title} className={`xtone-${s.tone}`} style={{ "--w": s.min / total, "--k": i } as React.CSSProperties}><b>{s.min} min</b></span>
            ))}
          </div>
          <div className="xm-session-cards">
            {SESSION.map((s, i) => (
              <article key={s.title} className={`xm-seg xtone-${s.tone}`} style={{ "--k": i } as React.CSSProperties}>
                <span className="xm-seg-min">{s.min}<small>min</small></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Topics */}
      <div className="xm-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>What you can learn</span>
          <SplitWords className="xtitle" parts={["Topics taught by people", { text: "who use them daily.", className: "xgrad-text" }]}/>
        </header>
        <div className="xm-topics" data-stagger>
          {TOPICS.map(({ icon: Icon, label, sub }, i) => (
            <div key={label} className={`xm-topic xtone-${["blue", "violet", "cyan"][i % 3]}`} data-reveal="up" data-tilt="6" data-spot>
              <div className="xcard-spot" aria-hidden="true"/>
              <span className="xm-topic-ico"><Icon size={20}/></span>
              <div><b>{label}</b><small>{sub}</small></div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning path */}
      <div className="xm-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Your path</span>
          <SplitWords className="xtitle" parts={["From first session", { text: "to first offer.", className: "xgrad-text" }]}/>
        </header>
        <ol className="xprocess" data-reveal="up" data-scroll>
          <span className="xprocess-line" aria-hidden="true"><i/></span>
          {PATH.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ "--si": i } as React.CSSProperties}>
              <span className="xprocess-dot"><Icon size={20}/><b>{i + 1}</b></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Batches */}
      <div className="xm-block">
        <div className="xm-batches" data-reveal="up">
          <span className="xeyebrow">Batch timings</span>
          <h2>Learn around your college or job.</h2>
          <div className="xm-batch-list">
            {BATCHES.map(({ icon: Icon, title, when, times }) => (
              <div key={title} className="xm-batch">
                <span className="xm-batch-ico"><Icon size={18}/></span>
                <div><b>{title}</b><small>{when}</small></div>
                <div className="xm-batch-times">{times.map(t => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
          <p className="xm-note">1:1 mentorship and coaching are scheduled at a time that suits you.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="xm-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Questions</span>
          <SplitWords className="xtitle" parts={["Good to know", { text: "before you start.", className: "xgrad-text" }]}/>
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
          <span className="xfooter-kicker"><span className="xchip-dot"/>First session is free</span>
          <h2>Try a real session. <span className="xgrad-text">Then decide.</span></h2>
        </div>
        <div className="xfooter-cta-actions">
          <button className="xbtn xbtn-primary xbtn-lg" data-magnetic onClick={() => open("demo")}>Book a Free Demo<ArrowRight size={17}/></button>
          <a className="xbtn xbtn-lg xfooter-wa" data-magnetic href={`https://wa.me/${WA_NUMBER}?text=Hi, I'm interested in mentoring and classes`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={17}/>WhatsApp Us
          </a>
        </div>
      </div>
    </PageLayout>
  );
}
