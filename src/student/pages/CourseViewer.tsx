import { useState } from "react";
import { COURSES } from "../data/courses";
import type { StudentState } from "../StudentPortal";

interface Props {
  courseId: string;
  state: StudentState;
  onProgress: (courseId: string, lessonId: string) => void;
  onBack: () => void;
}

export function CourseViewer({ courseId, state, onProgress, onBack }: Props) {
  const course = COURSES.find(c => c.id === courseId);
  if (!course) return null;

  const allLessons = course.chapters.flatMap(ch => ch.lessons.map(l => ({ ...l, chapterId: ch.id })));
  const firstLesson = allLessons[0];
  const [activeLesson, setActiveLesson] = useState(firstLesson?.id ?? "");

  const lesson = allLessons.find(l => l.id === activeLesson);
  const progress = state.progress[courseId] ?? {};
  const total    = allLessons.length;
  const done     = Object.values(progress).filter(Boolean).length;
  const pct      = total ? Math.round((done / total) * 100) : 0;

  const markComplete = () => {
    if (lesson && !progress[lesson.id]) {
      onProgress(courseId, lesson.id);
    }
    const idx = allLessons.findIndex(l => l.id === activeLesson);
    if (idx < allLessons.length - 1) setActiveLesson(allLessons[idx + 1].id);
  };

  const typeIcon = (type: string) => type === "video" ? "▶" : type === "quiz" ? "📝" : "📄";

  return (
    <div className="sp-viewer">
      {/* Header */}
      <div className="sp-viewer-header">
        <button className="sp-back" onClick={onBack}>← My Courses</button>
        <div style={{ flex:1 }}>
          <h1 className="sp-viewer-title">{course.title}</h1>
          <div className="sp-viewer-progress">
            <div className="sp-cp-bar" style={{ flex:1, maxWidth:240 }}>
              <div className="sp-cp-bar-fill" style={{ width:`${pct}%`, background: course.color }} />
            </div>
            <span className="sp-cp-pct">{done}/{total} lessons · {pct}%</span>
          </div>
        </div>
      </div>

      <div className="sp-viewer-body">
        {/* Sidebar: chapters & lessons */}
        <div className="sp-viewer-sidebar">
          {course.chapters.map((ch, ci) => (
            <div key={ch.id}>
              <div className="sp-chapter-header">Chapter {ci + 1}: {ch.title}</div>
              {ch.lessons.map(l => (
                <button
                  key={l.id}
                  className={`sp-lesson-item${activeLesson === l.id ? " active" : ""}${progress[l.id] ? " done" : ""}`}
                  onClick={() => setActiveLesson(l.id)}
                >
                  <span className="sp-lesson-type">{typeIcon(l.type)}</span>
                  <span className="sp-lesson-title">{l.title}</span>
                  {progress[l.id] && <span className="sp-lesson-done">✓</span>}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Main lesson area */}
        <div className="sp-viewer-main">
          {lesson && (
            <>
              {lesson.type === "video" && (
                <div className="sp-video-player">
                  <div className="sp-video-placeholder">
                    <div className="sp-play-btn">▶</div>
                    <div className="sp-video-title">{lesson.title}</div>
                    <div className="sp-video-duration">⏱ {lesson.duration}</div>
                  </div>
                </div>
              )}
              {lesson.type === "quiz" && (
                <div className="sp-lesson-content-box" style={{ textAlign:"center", padding:"40px 24px" }}>
                  <div style={{ fontSize:48, marginBottom:16 }}>📝</div>
                  <h3 style={{ color:"var(--primary)", marginBottom:8 }}>{lesson.title}</h3>
                  <p style={{ color:"var(--muted)", marginBottom:20 }}>Duration: {lesson.duration}</p>
                  <button className="btn-primary">Start Quiz →</button>
                </div>
              )}
              {lesson.type === "reading" && (
                <div className="sp-lesson-content-box" style={{ textAlign:"center", padding:"40px 24px" }}>
                  <div style={{ fontSize:48, marginBottom:16 }}>📄</div>
                  <h3 style={{ color:"var(--primary)", marginBottom:8 }}>{lesson.title}</h3>
                  <p style={{ color:"var(--muted)", marginBottom:20 }}>Reading material · {lesson.duration}</p>
                  <button className="btn-primary">Open Material →</button>
                </div>
              )}
              <div className="sp-lesson-info">
                <h2 className="sp-lesson-info-title">{lesson.title}</h2>
                <p className="sp-lesson-info-desc">{lesson.description}</p>
                <div style={{ display:"flex", gap:12, marginTop:20 }}>
                  <button
                    className="btn-primary"
                    onClick={markComplete}
                    style={{ fontSize:13 }}
                  >
                    {progress[lesson.id] ? "✓ Completed — Next Lesson →" : "Mark Complete & Next →"}
                  </button>
                  {progress[lesson.id] && <span className="sp-completed-badge">✓ Completed</span>}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
