import { useState, useEffect, useCallback } from "react";
import { useNavigation }  from "../context/Navigation";
import { isLoggedIn, getUser, clearAuth, isTrainer, isAdmin, ROLE_LABELS, type UserRole } from "../lib/auth";
import { coursesApi, testsApi, studentApi, healthCheck } from "../lib/api";
import { AuthPage }        from "./pages/AuthPage";
import { Dashboard }       from "./pages/Dashboard";
import { CourseCatalog }   from "./pages/CourseCatalog";
import { CourseViewer }    from "./pages/CourseViewer";
import { TestEngine }      from "./pages/TestEngine";
import { ResumeBuilder }   from "./pages/ResumeBuilder";
import { CodingPractice }  from "./pages/CodingPractice";
import { Certificates }    from "./pages/Certificates";
import { Assignments }     from "./pages/Assignments";
import { COURSES }         from "./data/courses";
import { ReferralWidget }  from "../components/ReferralWidget";

export type StudentView =
  | "dashboard" | "courses" | "course-viewer"
  | "tests" | "test-runner" | "resume" | "coding"
  | "certificates" | "assignments" | "referral";

export interface StudentState {
  enrolled:    string[];
  progress:    Record<string, Record<string, boolean>>;
  testHistory: { testId: string; score: number; total: number; date: string }[];
  solved:      string[];
  codeMap:     Record<string, string>;
}

const INIT_STATE: StudentState = { enrolled:[], progress:{}, testHistory:[], solved:[], codeMap:{} };

function loadLocal(): StudentState {
  try { return { ...INIT_STATE, ...JSON.parse(localStorage.getItem("km-student") ?? "{}") }; } catch { return INIT_STATE; }
}
function saveLocal(s: StudentState) {
  try { localStorage.setItem("km-student", JSON.stringify(s)); } catch {}
}

const NAV_ITEMS: { view: StudentView; icon: string; label: string }[] = [
  { view:"dashboard",    icon:"🏠", label:"Dashboard"      },
  { view:"courses",      icon:"📚", label:"My Courses"     },
  { view:"tests",        icon:"📝", label:"Tests & Quizzes"},
  { view:"coding",       icon:"💻", label:"Coding Practice"},
  { view:"assignments",  icon:"📋", label:"Assignments"    },
  { view:"certificates", icon:"🎓", label:"Certificates"   },
  { view:"resume",       icon:"📄", label:"Resume Builder" },
  { view:"referral",     icon:"🎁", label:"Earn ₹500"       },
];

export function StudentPortal() {
  const { navigate } = useNavigation();
  const [authed, setAuthed]         = useState(isLoggedIn());
  const [apiOnline, setApiOnline]   = useState(false);
  const [view, setView]             = useState<StudentView>("dashboard");
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeTestId,   setActiveTestId]   = useState<string | null>(null);
  const [state, setState]           = useState<StudentState>(loadLocal);

  // Check API connectivity
  useEffect(() => { healthCheck().then(setApiOnline); }, []);

  // Sync from API on login
  const syncFromApi = useCallback(async () => {
    if (!apiOnline || !isLoggedIn() || localStorage.getItem("km-token") === "offline") return;
    try {
      const [enrolled, testHistory, solved, stats] = await Promise.all([
        coursesApi.getEnrolled(),
        testsApi.history(),
        studentApi.getSolved(),
        studentApi.getStats(),
      ]);

      // Build progress map from API
      const progress: Record<string, Record<string, boolean>> = {};
      await Promise.all(enrolled.map(async courseId => {
        const c = COURSES.find(x => x.id === courseId);
        const total = c ? c.chapters.reduce((a, ch) => a + ch.lessons.length, 0) : 0;
        if (total === 0) return;
        const prog = await coursesApi.getProgress(courseId, total);
        progress[courseId] = {};
        prog.completedLessons.forEach(lid => { progress[courseId][lid] = true; });
      }));

      const mappedHistory = testHistory.map(h => ({
        testId: h.testId,
        score:  h.score,
        total:  h.total,
        date:   new Date(h.createdAt).toLocaleDateString(),
      }));

      void stats; // available for future use

      setState(prev => {
        const next = { ...prev, enrolled, progress, testHistory: mappedHistory, solved: solved.map(s => s.problemId) };
        saveLocal(next);
        return next;
      });
    } catch { /* API unavailable, keep local state */ }
  }, [apiOnline]);

  useEffect(() => { if (authed) syncFromApi(); }, [authed, syncFromApi]);

  useEffect(() => { saveLocal(state); }, [state]);

  const update = useCallback((patch: Partial<StudentState>) =>
    setState(prev => ({ ...prev, ...patch })), []);

  const openCourse = (id: string) => { setActiveCourseId(id); setView("course-viewer"); };
  const openTest   = (id: string) => { setActiveTestId(id);   setView("test-runner"); };

  const handleEnroll = async (id: string) => {
    update({ enrolled: [...new Set([...state.enrolled, id])] });
    if (apiOnline && localStorage.getItem("km-token") !== "offline") {
      await coursesApi.enroll(id).catch(() => {});
    }
  };

  const handleProgress = async (courseId: string, lessonId: string) => {
    update({ progress: { ...state.progress, [courseId]: { ...(state.progress[courseId] ?? {}), [lessonId]: true } } });
    if (apiOnline && localStorage.getItem("km-token") !== "offline") {
      await coursesApi.completeLesson(courseId, lessonId).catch(() => {});
    }
  };

  const handleSolve = async (id: string) => {
    update({ solved: [...new Set([...state.solved, id])] });
    if (apiOnline && localStorage.getItem("km-token") !== "offline") {
      await studentApi.solve(id, state.codeMap[id] ?? "").catch(() => {});
    }
  };

  const handleTestFinish = async (result: { score: number; total: number }) => {
    const entry = { testId: activeTestId!, ...result, date: new Date().toLocaleDateString() };
    update({ testHistory: [...state.testHistory, entry] });
    if (apiOnline && localStorage.getItem("km-token") !== "offline") {
      await testsApi.submit(activeTestId!, { _score: result.score, _total: result.total }).catch(() => {});
    }
    setView("tests");
  };

  if (!authed) {
    return <AuthPage onAuth={() => { setAuthed(true); }} />;
  }

  const user = getUser();
  const activeView = ["course-viewer","test-runner"].includes(view)
    ? (view === "course-viewer" ? "courses" : "tests")
    : view;

  const renderContent = () => {
    switch (view) {
      case "dashboard":
        return <Dashboard state={state} onOpenCourse={openCourse} onOpenTest={openTest} onNavigate={setView} />;
      case "courses":
        return <CourseCatalog state={state} onEnroll={handleEnroll} onOpenCourse={openCourse} />;
      case "course-viewer":
        return activeCourseId
          ? <CourseViewer courseId={activeCourseId} state={state} onProgress={handleProgress} onBack={() => setView("courses")} />
          : null;
      case "tests":
        return <TestEngine state={state} onStart={openTest} activeTestId={null} onFinish={() => {}} onBack={() => {}} />;
      case "test-runner":
        return activeTestId
          ? <TestEngine state={state} activeTestId={activeTestId} onStart={openTest} onFinish={handleTestFinish} onBack={() => setView("tests")} />
          : null;
      case "resume":       return <ResumeBuilder />;
      case "coding":       return <CodingPractice state={state} onSolve={handleSolve} onCodeChange={(id, code) => update({ codeMap: { ...state.codeMap, [id]: code } })} />;
      case "certificates": return <Certificates state={state} apiOnline={apiOnline} />;
      case "assignments":  return <Assignments   state={state} apiOnline={apiOnline} />;
      case "referral":     return <div className="sp-page"><div className="sp-page-header"><div><h1 className="sp-page-title">Referral Program</h1><p className="sp-page-sub">Earn ₹500 for every friend who enrolls</p></div></div><div style={{ maxWidth:420 }}><ReferralWidget/></div></div>;
      default:             return null;
    }
  };

  return (
    <div className="sp-shell">
      <aside className="sp-sidebar">
        <div className="sp-brand" onClick={() => navigate("home")} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && navigate("home")}>
          <span className="sp-brand-icon">🎓</span>
          <div>
            <div className="sp-brand-name">KM Student Portal</div>
            <div className="sp-brand-sub">Learning Platform</div>
          </div>
        </div>

        {user && (() => {
          const roleInfo = ROLE_LABELS[user.role as UserRole];
          return (
            <div className="sp-user-chip">
              <div className="sp-user-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div style={{ flex:1 }}>
                <div className="sp-user-name">{user.name}</div>
                <div style={{ display:"flex", gap:5, alignItems:"center", flexWrap:"wrap", marginTop:2 }}>
                  <span className="role-chip" style={{ background: roleInfo?.bg, color: roleInfo?.color, fontSize:9 }}>
                    {roleInfo?.label ?? user.role}
                  </span>
                  <span className="sp-user-badge">{apiOnline ? "🟢" : "🟡"}</span>
                </div>
              </div>
            </div>
          );
        })()}

        <nav className="sp-nav" aria-label="Student portal navigation">
          {NAV_ITEMS.map(n => (
            <button key={n.view} className={`sp-nav-item${activeView===n.view?" active":""}`} onClick={() => setView(n.view)}>
              <span className="sp-nav-icon">{n.icon}</span>
              <span>{n.label}</span>
            </button>
          ))}
        </nav>

        <div style={{ padding:"0 8px 8px", display:"flex", flexDirection:"column", gap:6 }}>
          {isTrainer() && (
            <button className="sp-back-home" style={{ color:"#166534", borderColor:"#166534" }} onClick={() => navigate("trainer-portal")}>
              🏫 Trainer Portal →
            </button>
          )}
          {isAdmin() && (
            <button className="sp-back-home" style={{ color:"#6D28D9", borderColor:"#6D28D9" }} onClick={() => navigate("admin-portal")}>
              ⚙️ Admin Panel →
            </button>
          )}
          <button className="sp-back-home" onClick={() => navigate("home")}>← Back to Website</button>
          <button className="sp-back-home" style={{ color:"#EF4444", borderColor:"#EF4444" }}
            onClick={() => { clearAuth(); setAuthed(false); setView("dashboard"); setState(INIT_STATE); }}>
            Sign Out
          </button>
        </div>
      </aside>

      <div className="sp-main">
        <div className="sp-content">{renderContent()}</div>
      </div>
    </div>
  );
}
