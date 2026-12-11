import { useLayoutEffect, useRef, useState } from "react";
import { CoursePreview } from "../../components/CoursePreview";
import { Clock, Users, Award, ArrowRight, BookOpen, Trophy, Briefcase, TrendingUp, UserRound, Presentation, GraduationCap, Search, Star, PlayCircle, Check, CalendarCheck, Code2, MessagesSquare, Rocket, X } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { HERO_MEDIA } from "../heroMedia";
import { COURSES as ALL_COURSES } from "../../student/data/courses";
import { useBooking } from "../../components/BookingModal";
import { useNavigation } from "../../context/Navigation";
import { SplitWords } from "../../components/fx/SplitWords";
import { CountUp } from "../../components/fx/CountUp";
import { ImageBanner } from "../../components/fx/ImageBanner";
import learnPhoto from "../../assets/photos/mentor-guiding-students.webp";

const OUTCOMES = [
  { icon: <TrendingUp size={20}/>, value: 500, suffix: "+", label: "Students placed", tone: "blue" },
  { icon: <Trophy size={20}/>, text: "₹3–8 LPA", label: "Avg. starting salary", tone: "violet" },
  { icon: <Clock size={20}/>, text: "2–3 mo", label: "Avg. time to first job", tone: "cyan" },
  { icon: <Award size={20}/>, text: "4.9★", label: "Student rating", tone: "blue" },
];

// Software-development courses only (the shared catalogue also holds non-software subjects).
const SOFTWARE_IDS = ["dotnet", "python", "java", "go", "javascript", "c-prog", "cpp-prog", "ds-algo", "dbms"];
const COURSES = ALL_COURSES.filter(c => SOFTWARE_IDS.includes(c.id));
const CATEGORY_LABEL: Record<string, string> = { All: "All courses", "Full Stack": "Full Stack", CSE: "Programming & CS" };
const COURSE_CATEGORIES = ["All", ...Array.from(new Set(COURSES.map(c => c.category)))];

const FORMATS = [
  { icon: <UserRound size={22}/>, tone: "blue", tag: "Personal", title: "1:1 Mentorship", desc: "A senior developer works with you alone — personal plan, live screen-share sessions and code reviews." },
  { icon: <Users size={22}/>, tone: "violet", tag: "Small batches", title: "Group Classes", desc: "Weekday, weekend and online batches with hands-on projects in every module." },
  { icon: <Presentation size={22}/>, tone: "cyan", tag: "Career", title: "Software Coaching", desc: "Interview & DSA prep, resume and GitHub review, and mock interviews with honest feedback." },
  { icon: <GraduationCap size={22}/>, tone: "blue", tag: "Final year", title: "Final Year Projects", desc: "Guided project building, report & PPT support and viva preparation for final year students." },
];

const JOURNEY = [
  { icon: CalendarCheck, title: "Free demo session", text: "Meet your mentor, see the teaching style and pick the right course." },
  { icon: Code2, title: "Learn by building", text: "Every module ends with something real you built yourself." },
  { icon: MessagesSquare, title: "Reviews & doubts", text: "Code reviews and 1:1 doubt clearing whenever you get stuck." },
  { icon: Rocket, title: "Interview-ready", text: "Resume, GitHub, mock interviews and placement support." },
];

const WHYS = [
  { icon: <Users size={18}/>, title: "Mentors with 10+ years of real experience", desc: "Working developers — not retired professors. You learn what's actually used in production." },
  { icon: <BookOpen size={18}/>, title: "Project-based curriculum", desc: "Every course ends with a real application you built from scratch, not just theory exercises." },
  { icon: <Award size={18}/>, title: "Certificate on official letterhead", desc: "Issued by KM Technologies with your name, technology and duration." },
  { icon: <Briefcase size={18}/>, title: "Placement mentorship until you're hired", desc: "Resume reviews, mock interviews and company-specific prep. We stay with you until you land the job." },
];

export function TrainingLandingPage() {
  const [catFilter, setCatFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const { navigate } = useNavigation();
  const { open } = useBooking();

  // Sliding indicator under the active filter tab.
  const tabsRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  useLayoutEffect(() => {
    const place = () => {
      const el = tabsRef.current?.querySelector<HTMLElement>(".is-active");
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [catFilter]);

  const filtered = COURSES.filter(c =>
    (catFilter === "All" || c.category === catFilter) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout theme="mentor" {...HERO_MEDIA.courses}
      badge="Courses · Mentoring · Classes"
      title="Learn software. Get hired."
      subtitle="Software development courses through 1:1 mentorship, small group classes and career coaching — taught by developers who build real apps every day."
      eyebrow="Courses"
    >
      {/* Outcomes */}
      <div className="xab-stats xc-block" data-stagger>
        {OUTCOMES.map(s => (
          <div key={s.label} className={`xab-stat xtone-${s.tone}`} data-reveal="up" data-spot>
            <div className="xcard-spot" aria-hidden="true"/>
            <span className="xab-stat-ico">{s.icon}</span>
            <b>{typeof s.value === "number" ? <CountUp value={s.value} suffix={s.suffix}/> : s.text}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <ImageBanner src={learnPhoto} position="70% 25%" kicker="Live classes · Real projects" title={<>Courses taught by people <em>who ship software.</em></>}/>

      {/* Ways to learn */}
      <div className="xc-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Ways to learn</span>
          <SplitWords className="xtitle" parts={["Learn the way", { text: "that suits you.", className: "xgrad-text" }]}/>
        </header>
        <div className="xc-formats" data-stagger>
          {FORMATS.map(f => (
            <article key={f.title} className={`xcard xc-format xtone-${f.tone}`} data-reveal="up" data-tilt="6">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xmentor-top">
                <span className="xc-format-ico">{f.icon}</span>
                <span className="xmentor-tag">{f.tag}</span>
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <button className="xlink xpillar-link" onClick={() => open("demo")}>Book a free demo<ArrowRight size={15}/></button>
            </article>
          ))}
        </div>
      </div>

      {/* Course catalogue */}
      <div className="xc-block xc-catalog">
        <div className="xc-catalog-head">
          <div>
            <span className="xeyebrow" data-reveal>Course catalogue</span>
            <SplitWords className="xtitle" parts={[`${COURSES.length} software courses,`, { text: "1:1 or in a group.", className: "xgrad-text" }]}/>
          </div>
        </div>

        <div className="xc-toolbar" data-reveal>
          <div className="xc-tabs" ref={tabsRef} role="tablist" aria-label="Course categories">
            <span className="xc-tabs-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true"/>
            {COURSE_CATEGORIES.map(c => {
              const count = c === "All" ? COURSES.length : COURSES.filter(x => x.category === c).length;
              return (
                <button key={c} role="tab" aria-selected={catFilter === c} className={catFilter === c ? "is-active" : ""} onClick={() => setCatFilter(c)}>
                  {CATEGORY_LABEL[c] ?? c}<small>{count}</small>
                </button>
              );
            })}
          </div>
          <label className="xc-search">
            <Search size={17}/>
            <input type="search" placeholder="Search courses…" value={search} onChange={e => setSearch(e.target.value)} aria-label="Search courses"/>
            {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search"><X size={14}/></button>}
          </label>
        </div>

        <div className="xc-grid" key={catFilter + search}>
          {filtered.map((c, i) => {
            const totalLessons = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
            return (
              <article key={c.id} className="xc-card" data-tilt="4" style={{ "--cc": c.color, "--cbg": c.bg, "--ci": i } as React.CSSProperties}>
                <div className="xc-card-top">
                  <span className="xc-card-ico" aria-hidden="true">{c.icon}</span>
                  <div className="xc-card-tags">
                    <span>{CATEGORY_LABEL[c.category] ?? c.category}</span>
                    <span className="xc-level">{c.level}</span>
                  </div>
                  <span className="xc-rating"><Star size={12} fill="currentColor"/>{c.rating.toFixed(1)}</span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <ul className="xc-meta">
                  <li><Clock size={13}/>{c.duration}</li>
                  <li><BookOpen size={13}/>{c.chapters.length} chapters · {totalLessons} lessons</li>
                  <li><Users size={13}/>{c.enrolled} enrolled</li>
                </ul>
                <div className="xc-card-foot">
                  <span className="xc-cert"><Check size={13} strokeWidth={3}/>Certificate</span>
                  <div>
                    <button className="xc-btn-ghost" onClick={() => setPreviewId(c.id)}><PlayCircle size={14}/>Preview</button>
                    <button className="xc-btn" onClick={() => open("demo")}>Book demo<ArrowRight size={14}/></button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {filtered.length === 0 && (
          <div className="xc-empty">
            <Search size={22}/>
            <b>No courses match “{search}”.</b>
            <button className="xlink" onClick={() => { setSearch(""); setCatFilter("All"); }}>Show all courses</button>
          </div>
        )}
      </div>

      {previewId && <CoursePreview courseId={previewId} onClose={() => setPreviewId(null)}/>}

      {/* Journey */}
      <div className="xc-block">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Your journey</span>
          <SplitWords className="xtitle" parts={["From first class", { text: "to first job.", className: "xgrad-text" }]}/>
        </header>
        <ol className="xprocess" data-reveal="up" data-scroll>
          <span className="xprocess-line" aria-hidden="true"><i/></span>
          {JOURNEY.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ "--si": i } as React.CSSProperties}>
              <span className="xprocess-dot"><Icon size={20}/><b>{i + 1}</b></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Why us */}
      <div className="xc-block xc-why" data-reveal="up" data-spot>
        <div className="xcard-spot" aria-hidden="true"/>
        <div className="xc-why-head">
          <span className="xfooter-kicker"><span className="xchip-dot"/>Why learn with us</span>
          <h2>Taught by people who <span className="xgrad-text">ship real software.</span></h2>
        </div>
        <div className="xc-why-grid">
          {WHYS.map(w => (
            <div key={w.title} className="xc-why-item">
              <span>{w.icon}</span>
              <div><b>{w.title}</b><p>{w.desc}</p></div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="xab-cta" data-reveal="scale" data-spot>
        <div className="xcard-spot" aria-hidden="true"/>
        <div>
          <span className="xfooter-kicker"><span className="xchip-dot"/>No payment · no pressure</span>
          <h2>Not sure which course fits? <span className="xgrad-text">Try a free demo.</span></h2>
        </div>
        <div className="xfooter-cta-actions">
          <button className="xbtn xbtn-primary xbtn-lg" data-magnetic onClick={() => open("demo")}>Book a Free Demo<ArrowRight size={17}/></button>
          <button className="xbtn xbtn-lg xfooter-wa" data-magnetic onClick={() => navigate("student-portal")}>Open Student Portal</button>
        </div>
      </div>
    </PageLayout>
  );
}
