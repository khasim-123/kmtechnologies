import { useState, useEffect, useRef } from "react";
import { TESTS } from "../data/tests";
import type { StudentState } from "../StudentPortal";

interface Props {
  state: StudentState;
  activeTestId: string | null;
  onStart: (id: string) => void;
  onFinish: (result: { score: number; total: number }) => void;
  onBack: () => void;
}

function TestList({ state, onStart }: { state: StudentState; onStart: (id: string) => void }) {
  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Tests & Quizzes</h1>
          <p className="sp-page-sub">Practice with timed mock tests to prepare for placement.</p>
        </div>
      </div>
      <div className="sp-tests-grid">
        {TESTS.map(t => {
          const attempts = state.testHistory.filter(h => h.testId === t.id);
          const best = attempts.length ? Math.max(...attempts.map(a => Math.round((a.score / a.total) * 100))) : null;
          return (
            <div key={t.id} className="sp-test-card">
              <div className="sp-tc-icon" style={{ background:`${t.color}15`, color:t.color }}>{t.icon}</div>
              <h3 className="sp-tc-title">{t.title}</h3>
              <div className="sp-tc-meta">
                <span>⏱ {t.duration} min</span>
                <span>❓ {t.questions.length} questions</span>
              </div>
              {best !== null && (
                <div className={`sp-tc-best ${best >= 70 ? "pass" : "fail"}`}>Best: {best}%</div>
              )}
              {attempts.length > 0 && (
                <div className="sp-tc-attempts">{attempts.length} attempt{attempts.length > 1 ? "s" : ""}</div>
              )}
              <button className="btn-primary" style={{ width:"100%", fontSize:13, marginTop:12 }} onClick={() => onStart(t.id)}>
                {attempts.length > 0 ? "Retake Test →" : "Start Test →"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ActiveTest({ test, onFinish, onBack }: { test: typeof TESTS[0]; onFinish: (r: { score: number; total: number }) => void; onBack: () => void }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(test.duration * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current!); handleSubmit(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const handleSubmit = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    const s = test.questions.reduce((a, q) => a + (answers[q.id] === q.correct ? 1 : 0), 0);
    setScore(s);
    setSubmitted(true);
  };

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const ss = String(timeLeft % 60).padStart(2, "0");

  if (submitted) {
    const pct = Math.round((score / test.questions.length) * 100);
    return (
      <div className="sp-test-result">
        <div className="sp-tr-circle" style={{ borderColor: pct >= 70 ? "var(--success)" : "#EF4444" }}>
          <div className="sp-tr-pct" style={{ color: pct >= 70 ? "var(--success)" : "#EF4444" }}>{pct}%</div>
          <div className="sp-tr-label">Score</div>
        </div>
        <h2 className="sp-tr-title">{pct >= 70 ? "🎉 Good job!" : "📚 Keep practising!"}</h2>
        <p className="sp-tr-sub">{score} out of {test.questions.length} correct</p>
        <div className="sp-tr-breakdown">
          {test.questions.map((q, i) => {
            const correct = answers[q.id] === q.correct;
            return (
              <div key={q.id} className={`sp-tr-q ${correct ? "correct" : "wrong"}`}>
                <div className="sp-tr-q-header">
                  <span className="sp-tr-q-num">Q{i + 1}</span>
                  <span>{correct ? "✓ Correct" : "✗ Wrong"}</span>
                </div>
                <div className="sp-tr-q-text">{q.text}</div>
                {!correct && (
                  <>
                    <div className="sp-tr-q-your">Your answer: {q.options[answers[q.id]] ?? "Not answered"}</div>
                    <div className="sp-tr-q-correct">Correct answer: {q.options[q.correct]}</div>
                    <div className="sp-tr-q-exp">💡 {q.explanation}</div>
                  </>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ display:"flex", gap:12 }}>
          <button className="btn-primary" style={{ fontSize:13 }} onClick={() => onFinish({ score, total: test.questions.length })}>Save & Continue</button>
          <button className="sp-back" onClick={onBack}>← Back to Tests</button>
        </div>
      </div>
    );
  }

  const q = test.questions[current];
  const answered = Object.keys(answers).length;

  return (
    <div className="sp-test-runner">
      <div className="sp-test-header">
        <div>
          <h2 className="sp-test-name">{test.icon} {test.title}</h2>
          <div className="sp-test-meta-row">Q {current + 1} of {test.questions.length} · {answered} answered</div>
        </div>
        <div className={`sp-timer ${timeLeft < 60 ? "urgent" : ""}`}>⏱ {mm}:{ss}</div>
      </div>
      <div className="sp-test-body">
        {/* Question navigator */}
        <div className="sp-q-navigator">
          {test.questions.map((_, i) => (
            <button key={i} className={`sp-q-dot${i === current ? " cur" : ""}${answers[test.questions[i].id] !== undefined ? " ans" : ""}`} onClick={() => setCurrent(i)}>{i + 1}</button>
          ))}
        </div>
        {/* Question */}
        <div className="sp-question-panel">
          <div className="sp-q-text">{q.text}</div>
          <div className="sp-q-options">
            {q.options.map((opt, oi) => (
              <button
                key={oi}
                className={`sp-q-option${answers[q.id] === oi ? " selected" : ""}`}
                onClick={() => setAnswers(a => ({ ...a, [q.id]: oi }))}
              >
                <span className="sp-q-opt-label">{["A","B","C","D"][oi]}</span>
                {opt}
              </button>
            ))}
          </div>
          <div className="sp-q-nav-btns">
            <button className="sp-back" onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}>← Prev</button>
            {current < test.questions.length - 1
              ? <button className="btn-primary" style={{ fontSize:13 }} onClick={() => setCurrent(current + 1)}>Next →</button>
              : <button className="btn-primary" style={{ fontSize:13, background:"var(--success)" }} onClick={handleSubmit}>Submit Test ✓</button>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestEngine({ state, activeTestId, onStart, onFinish, onBack }: Props) {
  const test = TESTS.find(t => t.id === activeTestId);
  if (activeTestId && test) {
    return <ActiveTest key={activeTestId} test={test} onFinish={onFinish} onBack={onBack} />;
  }
  return <TestList state={state} onStart={onStart} />;
}
