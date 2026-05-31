import { useState } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, TrendingUp, Award, Clock, Target, Zap, ChevronRight } from "lucide-react";
import { useNavigation } from "../context/Navigation";
import { useBooking }    from "../components/BookingModal";

/* ─── Types ─── */
interface Question { id: string; text: string; options: { label: string; value: string; icon?: string }[]; }
interface Answers  { [id: string]: string }

interface CourseMatch {
  id: string; title: string; icon: string; color: string; bg: string;
  match: number; reason: string; timeline: string; salary: string; nextStep: string;
}

/* ─── Questions ─── */
const QUESTIONS: Question[] = [
  {
    id: "goal",
    text: "What's your primary career goal right now?",
    options: [
      { label: "Get my first IT job",            value: "firstjob",  icon: "🎯" },
      { label: "Switch from another field to IT", value: "switch",    icon: "🔄" },
      { label: "Upskill at my current job",       value: "upskill",   icon: "📈" },
      { label: "Start my own tech startup",       value: "startup",   icon: "🚀" },
    ],
  },
  {
    id: "experience",
    text: "How would you describe your current programming experience?",
    options: [
      { label: "Complete beginner — no coding yet",    value: "none",         icon: "🌱" },
      { label: "I know basic concepts (HTML/SQL/etc.)", value: "basic",        icon: "📚" },
      { label: "I can write simple programs",           value: "intermediate", icon: "💻" },
      { label: "I'm already a working developer",       value: "advanced",     icon: "⚡" },
    ],
  },
  {
    id: "interest",
    text: "Which area excites you the most?",
    options: [
      { label: "Building web applications",       value: "web",     icon: "🌐" },
      { label: "Mobile apps (Android/iOS)",       value: "mobile",  icon: "📱" },
      { label: "Data Science & AI/ML",            value: "data",    icon: "🤖" },
      { label: "Cloud & DevOps engineering",      value: "devops",  icon: "☁️" },
    ],
  },
  {
    id: "time",
    text: "How much time can you dedicate to learning each week?",
    options: [
      { label: "2–4 hours (weekend only)",   value: "weekend",  icon: "📅" },
      { label: "6–8 hours (evenings)",        value: "evening",  icon: "🌙" },
      { label: "10–15 hours (intensive)",     value: "fulltime", icon: "⚡" },
      { label: "Flexible — I'll adjust",     value: "flexible", icon: "🎯" },
    ],
  },
  {
    id: "stack",
    text: "Is there a technology you specifically want to master?",
    options: [
      { label: ".NET / C# / Enterprise stack", value: "dotnet",  icon: "⚡" },
      { label: "Python / Django / Data",       value: "python",  icon: "🐍" },
      { label: "Java / Spring Boot",           value: "java",    icon: "☕" },
      { label: "No preference — recommend me", value: "any",     icon: "💡" },
    ],
  },
  {
    id: "salary",
    text: "What salary range are you targeting after training?",
    options: [
      { label: "₹3–5 LPA (entry level)",     value: "entry",  icon: "🎓" },
      { label: "₹5–8 LPA (mid level)",       value: "mid",    icon: "💼" },
      { label: "₹8–12 LPA (senior level)",   value: "senior", icon: "🏆" },
      { label: "I want to freelance/startup", value: "free",   icon: "🚀" },
    ],
  },
];

/* ─── AI Recommendation Engine ─── */
function getRecommendations(answers: Answers): CourseMatch[] {
  const courses: CourseMatch[] = [
    {
      id:"dotnet", title:".NET Full Stack Development", icon:"⚡", color:"#1A3C6E", bg:"#EFF6FF",
      match:0, reason:"", timeline:"3 months", salary:"₹3.5–7 LPA", nextStep:"Book your free .NET demo class",
    },
    {
      id:"python", title:"Python Full Stack & Data Science", icon:"🐍", color:"#B45309", bg:"#FFF7ED",
      match:0, reason:"", timeline:"3 months", salary:"₹3–7 LPA", nextStep:"Book your free Python demo class",
    },
    {
      id:"java", title:"Java Full Stack Development", icon:"☕", color:"#166534", bg:"#F0FDF4",
      match:0, reason:"", timeline:"3 months", salary:"₹4–8 LPA", nextStep:"Book your free Java demo class",
    },
    {
      id:"devops", title:"DevOps & Cloud Engineering", icon:"🚀", color:"#6D28D9", bg:"#F5F3FF",
      match:0, reason:"", timeline:"2 months", salary:"₹5–10 LPA", nextStep:"Book your free DevOps demo class",
    },
    {
      id:"data", title:"Data Science & Machine Learning", icon:"🤖", color:"#0EA5E9", bg:"#F0F9FF",
      match:0, reason:"", timeline:"3 months", salary:"₹4–9 LPA", nextStep:"Book your free Data Science demo class",
    },
  ];

  // Scoring logic
  courses.forEach(c => {
    let score = 60; // base
    const reasons: string[] = [];

    if (c.id === "dotnet") {
      if (answers.stack === "dotnet") { score += 30; reasons.push("matches your .NET preference"); }
      if (answers.interest === "web") { score += 15; reasons.push("strong for web development"); }
      if (answers.salary === "mid" || answers.salary === "senior") { score += 10; reasons.push("high enterprise demand"); }
      if (answers.goal === "firstjob" || answers.goal === "switch") { score += 10; reasons.push("job-ready in 3 months"); }
    }
    if (c.id === "python") {
      if (answers.stack === "python") { score += 30; reasons.push("matches your Python preference"); }
      if (answers.interest === "data") { score += 20; reasons.push("perfect for data science path"); }
      if (answers.goal === "startup") { score += 10; reasons.push("great for startups and automation"); }
    }
    if (c.id === "java") {
      if (answers.stack === "java") { score += 30; reasons.push("matches your Java preference"); }
      if (answers.salary === "senior" || answers.salary === "mid") { score += 15; reasons.push("highest enterprise salaries"); }
      if (answers.experience === "basic" || answers.experience === "intermediate") { score += 10; }
    }
    if (c.id === "devops") {
      if (answers.interest === "devops") { score += 35; reasons.push("directly matches your cloud interest"); }
      if (answers.experience === "intermediate" || answers.experience === "advanced") { score += 15; reasons.push("best for existing developers"); }
      if (answers.salary === "senior") { score += 20; reasons.push("highest salary growth path"); }
    }
    if (c.id === "data") {
      if (answers.interest === "data") { score += 35; reasons.push("perfect match for your AI/ML interest"); }
      if (answers.stack === "python") { score += 15; reasons.push("Python is the standard for data science"); }
      if (answers.goal === "startup") { score += 10; reasons.push("AI is the biggest startup opportunity"); }
    }

    // Stack preference boost
    if (answers.stack === "any") score += 5;

    // Normalize
    c.match = Math.min(98, score);
    c.reason = reasons.length > 0 ? `This recommendation is based on the fact that it ${reasons.slice(0,2).join(" and ")}.` : "Strong match for your profile and career goals.";
  });

  return courses.sort((a,b) => b.match - a.match).slice(0, 3);
}

function getPlacementScore(answers: Answers): number {
  let score = 40;
  if (answers.experience === "intermediate") score += 15;
  if (answers.experience === "advanced") score += 20;
  if (answers.time === "fulltime") score += 15;
  if (answers.time === "evening") score += 10;
  if (answers.goal === "firstjob") score += 10;
  if (answers.stack !== "any") score += 10;
  return Math.min(92, score);
}

/* ─── Main Component ─── */
export function SkillAssessment() {
  const { navigate } = useNavigation();
  const { open }     = useBooking();
  const [step, setStep]     = useState<"intro"|"quiz"|"results">("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const q = QUESTIONS[current];
  const progress = ((current) / QUESTIONS.length) * 100;
  const recommendations = step === "results" ? getRecommendations(answers) : [];
  const readiness = step === "results" ? getPlacementScore(answers) : 0;

  const answer = (value: string) => {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    if (current < QUESTIONS.length - 1) {
      setTimeout(() => setCurrent(c => c + 1), 250);
    } else {
      setTimeout(() => setStep("results"), 300);
    }
  };

  if (step === "intro") return (
    <div className="sa-page">
      <div className="sa-intro">
        <div className="sa-intro-badge"><Zap size={14}/> AI-Powered · Free · 2 minutes</div>
        <h1 className="sa-intro-title">Find Your Perfect Tech Career Path</h1>
        <p className="sa-intro-sub">Answer 6 quick questions. Our AI analyses your profile and recommends the ideal course, your placement readiness score, and the fastest path to your salary goal.</p>
        <div className="sa-intro-cards">
          {[
            [<Target size={20}/>, "#4F46E5", "Personalised Course", "Matched to your experience and goals"],
            [<TrendingUp size={20}/>, "#059669", "Placement Score",    "Your readiness for IT placement"],
            [<Award size={20}/>,    "#F97316", "Salary Forecast",    "Expected earnings after training"],
          ].map(([icon, color, title, sub]) => (
            <div key={String(title)} className="sa-intro-card">
              <div className="sa-ic-icon" style={{ background:`${color}15`, color:String(color) }}>{icon as React.ReactNode}</div>
              <div className="sa-ic-title">{String(title)}</div>
              <div className="sa-ic-sub">{String(sub)}</div>
            </div>
          ))}
        </div>
        <button className="sa-start-btn" onClick={() => setStep("quiz")}>
          Start Free Assessment <ArrowRight size={16}/>
        </button>
        <p className="sa-intro-note">No signup required · 100% free · Results in 2 minutes</p>
      </div>
    </div>
  );

  if (step === "quiz") return (
    <div className="sa-page">
      <div className="sa-quiz">
        {/* Progress */}
        <div className="sa-progress-wrap">
          <div className="sa-progress-bar"><div className="sa-progress-fill" style={{ width:`${progress}%` }}/></div>
          <span className="sa-progress-label">{current + 1} of {QUESTIONS.length}</span>
        </div>

        <div className="sa-question-wrap">
          <div className="sa-q-num">Question {current + 1}</div>
          <h2 className="sa-q-text">{q.text}</h2>
          <div className="sa-options">
            {q.options.map(opt => (
              <button key={opt.value} className={`sa-option${answers[q.id]===opt.value?" selected":""}`} onClick={() => answer(opt.value)}>
                {opt.icon && <span className="sa-opt-icon">{opt.icon}</span>}
                <span className="sa-opt-label">{opt.label}</span>
                <ChevronRight size={16} className="sa-opt-arrow"/>
              </button>
            ))}
          </div>
          {current > 0 && (
            <button className="sa-back-btn" onClick={() => setCurrent(c => c-1)}>
              <ArrowLeft size={14}/> Back
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // Results
  const top = recommendations[0];
  return (
    <div className="sa-page">
      <div className="sa-results">
        {/* Header */}
        <div className="sa-results-header">
          <div className="sa-results-badge"><CheckCircle2 size={14}/> Assessment Complete</div>
          <h2 className="sa-results-title">Your personalised career analysis is ready.</h2>
          <p className="sa-results-sub">Based on your answers, here's what our AI recommends for your profile.</p>
        </div>

        {/* Readiness Score */}
        <div className="sa-score-card">
          <div className="sa-score-left">
            <div className="sa-score-label">Placement Readiness Score</div>
            <div className="sa-score-num" style={{ color: readiness >= 70 ? "#059669" : readiness >= 50 ? "#F97316" : "#EF4444" }}>{readiness}<span>%</span></div>
            <div className="sa-score-desc">
              {readiness >= 70 ? "You have a strong base — training will take you to job-ready quickly." :
               readiness >= 50 ? "Good foundation. Structured training will close the gap fast." :
               "Starting from scratch is fine — our trainers specialise in beginners."}
            </div>
          </div>
          <div className="sa-score-ring">
            <svg viewBox="0 0 100 100" width="120" height="120">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#E2E8F0" strokeWidth="8"/>
              <circle cx="50" cy="50" r="40" fill="none"
                stroke={readiness >= 70 ? "#059669" : readiness >= 50 ? "#F97316" : "#EF4444"}
                strokeWidth="8"
                strokeDasharray={`${readiness * 2.51} 251`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
              <text x="50" y="55" textAnchor="middle" fontSize="20" fontWeight="800" fill="currentColor">{readiness}%</text>
            </svg>
          </div>
        </div>

        {/* Recommendations */}
        <h3 className="sa-recs-title">Top Course Recommendations</h3>
        <div className="sa-recs-grid">
          {recommendations.map((r, i) => (
            <div key={r.id} className={`sa-rec-card${i===0?" top-pick":""}`} style={{ borderTopColor: r.color }}>
              {i===0 && <div className="sa-rec-top-badge" style={{ background:r.color }}>🎯 Best Match</div>}
              <div className="sa-rec-header">
                <div className="sa-rec-icon" style={{ background:r.bg, color:r.color }}>{r.icon}</div>
                <div>
                  <div className="sa-rec-title">{r.title}</div>
                  <div className="sa-rec-meta"><Clock size={11}/> {r.timeline} · {r.salary}</div>
                </div>
                <div className="sa-rec-match" style={{ color:r.color }}>{r.match}% match</div>
              </div>
              <div className="sa-rec-reason">{r.reason}</div>
              <button className="sa-rec-cta" style={{ background: i===0 ? r.color : "transparent", color: i===0 ? "#fff" : r.color, border: `1.5px solid ${r.color}` }} onClick={() => open("demo", r.title)}>
                {r.nextStep} <ArrowRight size={13}/>
              </button>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="sa-results-actions">
          <button className="hero2-btn-primary" onClick={() => open("demo", top.title)}>
            Book Free Demo for {top.title} <ArrowRight size={15}/>
          </button>
          <button className="lp-btn-ghost-dark" onClick={() => { setStep("intro"); setCurrent(0); setAnswers({}); }}>
            Retake Assessment
          </button>
          <button className="lp-btn-ghost-dark" onClick={() => navigate("page-students")}>
            View All Courses
          </button>
        </div>
      </div>
    </div>
  );
}
