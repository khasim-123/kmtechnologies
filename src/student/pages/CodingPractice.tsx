import { useState } from "react";
import { PROBLEMS } from "../data/problems";
import type { StudentState } from "../StudentPortal";
import { useToast } from "../../components/Toast";

interface Props {
  state: StudentState;
  onSolve: (id: string) => void;
  onCodeChange: (id: string, code: string) => void;
}

const DIFFICULTY_COLOR: Record<string, string> = { Easy:"#166534", Medium:"#B45309", Hard:"#991B1B" };
const DIFFICULTY_BG:    Record<string, string> = { Easy:"#F0FDF4", Medium:"#FFFBEB", Hard:"#FEF2F2" };
const LANGS = ["Python", "JavaScript", "Java", "C#", "Go"];

export function CodingPractice({ state, onSolve, onCodeChange }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const [filter, setFilter] = useState<"All" | "Easy" | "Medium" | "Hard">("All");
  const [lang, setLang] = useState("Python");
  const [output, setOutput] = useState<string | null>(null);
  const toast = useToast();

  const problem = PROBLEMS.find(p => p.id === active);

  const filtered = filter === "All" ? PROBLEMS : PROBLEMS.filter(p => p.difficulty === filter);

  const run = () => {
    setOutput("✓ Code executed successfully!\n\nYour output will appear here once backend is connected.\nRuntime: 0.032s  Memory: 14.2 MB");
    toast("Code submitted! Full execution requires backend.", "info");
  };

  const markSolved = () => {
    if (active) {
      onSolve(active);
      toast("🎉 Problem marked as solved!");
    }
  };

  if (active && problem) {
    return (
      <div className="sp-coding">
        <div className="sp-coding-header">
          <button className="sp-back" onClick={() => { setActive(null); setOutput(null); }}>← Problem List</button>
          <h2 className="sp-coding-title">{problem.title}</h2>
          <span className="sp-diff-badge" style={{ background: DIFFICULTY_BG[problem.difficulty], color: DIFFICULTY_COLOR[problem.difficulty] }}>{problem.difficulty}</span>
          <span style={{ fontSize:12, background:"#F3F4F6", padding:"3px 10px", borderRadius:6, color:"var(--muted)" }}>{problem.tag}</span>
          {state.solved.includes(problem.id) && <span style={{ background:"#F0FDF4", color:"#166534", fontSize:12, padding:"3px 10px", borderRadius:6, fontWeight:700 }}>✓ Solved</span>}
        </div>

        <div className="sp-coding-body">
          {/* Problem description */}
          <div className="sp-problem-panel">
            <h3 style={{ marginBottom:12, color:"var(--primary)" }}>Description</h3>
            <p style={{ fontSize:14, lineHeight:1.75, color:"var(--text)", marginBottom:20 }}>{problem.description}</p>
            <h4 style={{ marginBottom:10, color:"var(--primary)" }}>Examples</h4>
            {problem.examples.map((ex, i) => (
              <div key={i} className="sp-example">
                <div className="sp-ex-row"><span className="sp-ex-label">Input:</span> <code>{ex.input}</code></div>
                <div className="sp-ex-row"><span className="sp-ex-label">Output:</span> <code>{ex.output}</code></div>
              </div>
            ))}
          </div>

          {/* Editor */}
          <div className="sp-editor-panel">
            <div className="sp-editor-toolbar">
              <div className="sp-lang-tabs">
                {LANGS.map(l => <button key={l} className={`sp-lang-tab${lang===l?" active":""}`} onClick={() => setLang(l)}>{l}</button>)}
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button className="sp-run-btn" onClick={run}>▶ Run</button>
                <button className="btn-primary" style={{ fontSize:12, padding:"6px 14px" }} onClick={markSolved}>✓ Mark Solved</button>
              </div>
            </div>
            <textarea
              className="sp-code-editor"
              value={active ? (state.codeMap[active] ?? problem.starterCode) : ""}
              onChange={e => active && onCodeChange(active, e.target.value)}
              spellCheck={false}
            />
            {output && (
              <div className="sp-output">
                <div className="sp-output-label">Output</div>
                <pre className="sp-output-text">{output}</pre>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sp-page">
      <div className="sp-page-header">
        <div>
          <h1 className="sp-page-title">Coding Practice</h1>
          <p className="sp-page-sub">{state.solved.length} of {PROBLEMS.length} problems solved</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {(["All","Easy","Medium","Hard"] as const).map(d => (
            <button key={d} className={`sp-filter-tab${filter===d?" active":""}`} onClick={() => setFilter(d)}>{d}</button>
          ))}
        </div>
      </div>

      <div className="sp-problems-table">
        <div className="sp-problems-header">
          <span>#</span><span>Title</span><span>Tag</span><span>Difficulty</span><span>Status</span>
        </div>
        {filtered.map((p, i) => (
          <div key={p.id} className="sp-problem-row" onClick={() => setActive(p.id)}>
            <span className="sp-prob-num">{i + 1}</span>
            <span className="sp-prob-title">{p.title}</span>
            <span className="sp-prob-tag">{p.tag}</span>
            <span className="sp-diff-badge" style={{ background: DIFFICULTY_BG[p.difficulty], color: DIFFICULTY_COLOR[p.difficulty] }}>{p.difficulty}</span>
            <span>{state.solved.includes(p.id) ? <span style={{ color:"var(--success)", fontWeight:700 }}>✓ Solved</span> : <span style={{ color:"var(--muted)" }}>—</span>}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
