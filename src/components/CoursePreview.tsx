import { useState } from "react";
import { Play, Lock, X, ArrowRight, CheckCircle2, Clock, Users } from "lucide-react";
import { COURSES } from "../student/data/courses";
import { useBooking } from "./BookingModal";

interface Props { courseId: string; onClose: () => void; }

export function CoursePreview({ courseId, onClose }: Props) {
  const course = COURSES.find(c => c.id === courseId);
  const { open } = useBooking();
  const [activeLesson, setActiveLesson] = useState(0);

  if (!course) return null;

  const allLessons = course.chapters.flatMap(ch => ch.lessons);
  const freeCount  = 2; // first 2 lessons are always free
  const lesson     = allLessons[activeLesson];
  const isFree     = activeLesson < freeCount;

  return (
    <div className="cp-overlay" onClick={onClose}>
      <div className="cp-modal" onClick={e => e.stopPropagation()}>
        <div className="cp-header">
          <div>
            <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:".08em", color:course.color, marginBottom:4 }}>{course.tech} · Free Preview</div>
            <h2 className="cp-title">{course.title}</h2>
            <div style={{ display:"flex", gap:14, fontSize:12, color:"var(--muted)", marginTop:4 }}>
              <span><Clock size={12}/> {course.duration}</span>
              <span><Users size={12}/> {course.enrolled} enrolled</span>
              <span style={{ color:"#F59E0B" }}>★ {course.rating}</span>
            </div>
          </div>
          <button className="bm-close" onClick={onClose}><X size={18}/></button>
        </div>

        <div className="cp-body">
          {/* Video area */}
          <div className="cp-video-area">
            {isFree ? (
              <div className="cp-video-player">
                <div className="cp-video-placeholder">
                  <div className="cp-play-circle" style={{ background:`${course.color}CC` }}>
                    <Play size={28} fill="#fff" color="#fff"/>
                  </div>
                  <div className="cp-video-title">{lesson?.title}</div>
                  <div className="cp-video-sub">⏱ {lesson?.duration} · Free Preview</div>
                </div>
                <div className="cp-free-badge">
                  <CheckCircle2 size={13}/> Free lesson — no signup needed
                </div>
              </div>
            ) : (
              <div className="cp-locked-area">
                <div className="cp-locked-icon"><Lock size={36} strokeWidth={1.5}/></div>
                <h3 className="cp-locked-title">This lesson is locked</h3>
                <p className="cp-locked-sub">Enroll to access all {allLessons.length} lessons, assignments and your certificate.</p>
                <button className="hero2-btn-primary" onClick={() => { onClose(); open("demo", course.title); }}>
                  Book Free Demo to Enroll <ArrowRight size={15}/>
                </button>
              </div>
            )}
          </div>

          {/* Lesson list */}
          <div className="cp-lessons">
            <div className="cp-lessons-header">Course Content · {allLessons.length} lessons</div>
            <div className="cp-lessons-list">
              {allLessons.map((l, i) => (
                <button key={l.id} className={`cp-lesson-item${i===activeLesson?" active":""}${i>=freeCount?" locked":""}`}
                  onClick={() => setActiveLesson(i)}>
                  <div className="cp-li-icon" style={{ color: i < freeCount ? course.color : "var(--muted)" }}>
                    {i < freeCount ? <Play size={12} fill="currentColor"/> : <Lock size={11}/>}
                  </div>
                  <div className="cp-li-title">{l.title}</div>
                  <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                    <span style={{ fontSize:10, color:"var(--muted)" }}>{l.duration}</span>
                    {i < freeCount && <span style={{ fontSize:9, fontWeight:700, color:course.color, background:`${course.color}15`, padding:"2px 7px", borderRadius:5 }}>FREE</span>}
                  </div>
                </button>
              ))}
            </div>
            <div className="cp-enroll-cta" style={{ borderTopColor: course.color }}>
              <div>
                <div style={{ fontSize:13, fontWeight:800, color:course.color }}>Want full access?</div>
                <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>Book a free demo class first — no payment needed.</div>
              </div>
              <button className="hero2-btn-primary" style={{ background:`linear-gradient(135deg,${course.color},${course.color}CC)`, fontSize:12, padding:"9px 16px" }}
                onClick={() => { onClose(); open("demo", course.title); }}>
                Book Demo <ArrowRight size={13}/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
