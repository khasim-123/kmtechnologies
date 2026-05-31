import { useState } from "react";
import { CoursePreview } from "../../components/CoursePreview";
import { Clock, Users, Award, CheckCircle2, ArrowRight, BookOpen, Trophy, Briefcase, TrendingUp } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { COURSES, COURSE_CATEGORIES } from "../../student/data/courses";
import { useNavigation } from "../../context/Navigation";

const OUTCOMES = [
  { icon:<TrendingUp size={20}/>, color:"#059669", bg:"#F0FDF4", num:"500+", label:"Students Placed" },
  { icon:<Trophy size={20}/>,     color:"#B45309", bg:"#FFF7ED", num:"₹3–8 LPA", label:"Avg. Starting Salary" },
  { icon:<Clock size={20}/>,      color:"#1A3C6E", bg:"#EFF6FF", num:"2–3 Months", label:"Avg. Time to First Job" },
  { icon:<Award size={20}/>,      color:"#6D28D9", bg:"#F5F3FF", num:"4.9 ★", label:"Student Rating" },
];

const WHYS = [
  { icon:<Users size={18}/>,       title:"Trainers with 10+ years enterprise exp.",  desc:"Active .NET developers — not retired professors. You learn what's actually used in production." },
  { icon:<BookOpen size={18}/>,    title:"Project-based curriculum",                 desc:"Every course ends with a real application you built from scratch. Not just theory exercises." },
  { icon:<Award size={18}/>,       title:"Certificate on official letterhead",       desc:"Issued by KM Technologies with your name, technology and duration. Valued by IT companies." },
  { icon:<Briefcase size={18}/>,   title:"Placement mentorship until you're hired",  desc:"Resume reviews, mock interviews and company-specific prep. We stay with you until you land the job." },
];

export function TrainingLandingPage() {
  const [catFilter, setCatFilter] = useState("All");
  const [search, setSearch]       = useState("");
  const [previewId, setPreviewId] = useState<string|null>(null);
  const { navigate } = useNavigation();

  const filtered = COURSES.filter(c =>
    (catFilter === "All" || c.category === catFilter) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout
      badge="Training Programs"
      title="Master tech. Get hired."
      subtitle="Hands-on, project-based training in the most in-demand technologies. Learn from developers who have shipped enterprise systems — not from outdated tutorials."
      gradient="linear-gradient(135deg,#6D28D9 0%,#4F46E5 50%,#1A3C6E 100%)"
      eyebrow="Training"
    >
      {/* Outcomes */}
      <div className="pg-outcomes-grid">
        {OUTCOMES.map(o => (
          <div key={o.label} className="pg-outcome-card">
            <div className="pg-outcome-icon" style={{ background:o.bg, color:o.color }}>{o.icon}</div>
            <div className="pg-outcome-num" style={{ color:o.color }}>{o.num}</div>
            <div className="pg-outcome-label">{o.label}</div>
          </div>
        ))}
      </div>

      {/* Course catalog */}
      <div className="pg-section">
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:14, marginBottom:24 }}>
          <h2 className="pg-section-title" style={{ marginBottom:0 }}>{COURSES.length} courses across {COURSE_CATEGORIES.length - 1} categories</h2>
          <input className="sp-search" style={{ maxWidth:280, fontSize:13 }} type="search" placeholder="Search courses…" value={search} onChange={e => setSearch(e.target.value)}/>
        </div>
        <div className="sp-filter-tabs" style={{ marginBottom:24, flexWrap:"wrap" }}>
          {COURSE_CATEGORIES.map(c => (
            <button key={c} className={`sp-filter-tab${catFilter===c?" active":""}`} onClick={() => setCatFilter(c)}>{c}</button>
          ))}
        </div>
        <div className="pg-courses-grid">
          {filtered.map(c => {
            const totalLessons = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
            return (
              <div key={c.id} className="pg-course-card" style={{ borderTopColor: c.color }}>
                <div className="pg-cc-top" style={{ background: c.bg }}>
                  <div className="pg-cc-icon" style={{ color: c.color }}>{c.icon}</div>
                  <div>
                    <div className="pg-cc-cat" style={{ color: c.color }}>{c.category}</div>
                    <div className="pg-cc-level">{c.level}</div>
                  </div>
                </div>
                <div className="pg-cc-body">
                  <h3 className="pg-cc-title">{c.title}</h3>
                  <p className="pg-cc-desc">{c.description}</p>
                  <div className="pg-cc-meta">
                    <span><Clock size={12}/> {c.duration}</span>
                    <span><BookOpen size={12}/> {c.chapters.length} chapters · {totalLessons} lessons</span>
                    <span><Users size={12}/> {c.enrolled} enrolled</span>
                  </div>
                  <div className="pg-cc-actions">
                    <div className="pg-cc-cert"><CheckCircle2 size={12}/> Certificate</div>
                    <div style={{ display:"flex", gap:6 }}>
                      <button className="pg-cc-enroll" style={{ color:"var(--muted)", borderColor:"var(--border)", fontSize:11 }} onClick={() => setPreviewId(c.id)}>
                        Preview
                      </button>
                      <button className="pg-cc-enroll" style={{ color: c.color, borderColor: c.color }}
                        onClick={() => { navigate("home"); setTimeout(() => scrollToSection("#demo"), 450); }}>
                        Book Demo <ArrowRight size={12}/>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {filtered.length === 0 && <div style={{ color:"var(--muted)", textAlign:"center", padding:"40px 0" }}>No courses match your search.</div>}
      </div>

      {previewId && <CoursePreview courseId={previewId} onClose={() => setPreviewId(null)} />}

      {/* Why train with us */}
      <div className="pg-section pg-section-alt">
        <h2 className="pg-section-title" style={{ textAlign:"center" }}>Why learn with KM Technologies?</h2>
        <div className="pg-why-training-grid">
          {WHYS.map(w => (
            <div key={w.title} className="pg-why-training-card">
              <div className="pg-wt-icon">{w.icon}</div>
              <div>
                <div className="pg-wt-title">{w.title}</div>
                <div className="pg-wt-desc">{w.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EMI + Free Demo CTA */}
      <div className="pg-demo-strip">
        <div>
          <div className="pg-demo-title">Not sure which course is right for you?</div>
          <div className="pg-demo-sub">Join one <strong>free demo class</strong> — no payment, no pressure. Experience the teaching style before you enrol.</div>
        </div>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          <button className="lp-btn-primary" onClick={() => { navigate("home"); setTimeout(() => scrollToSection("#demo"), 400); }}>
            Book Free Demo Class <ArrowRight size={16}/>
          </button>
          <button className="lp-btn-ghost-dark" onClick={() => navigate("student-portal")}>
            Open Student Portal
          </button>
        </div>
      </div>
    </PageLayout>
  );
}

function scrollToSection(id: string) { document.querySelector(id)?.scrollIntoView({ behavior:"smooth" }); }
