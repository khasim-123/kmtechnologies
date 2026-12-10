import { Sparkle } from "lucide-react";

const ROW_A = ["Web apps", "Android", "iOS", "Admin panels", "APIs"];
const ROW_B = ["Final year projects", "1:1 mentoring", "Group classes", "Coaching"];

function Row({ words, dir, alt }: { words: string[]; dir: 1 | -1; alt?: boolean }) {
  const items = [...words, ...words, ...words];
  return (
    <div className={`xband-row ${alt ? "xband-row-alt" : ""}`} data-scroll style={{ "--dir": dir } as React.CSSProperties}>
      {items.map((w, i) => (
        <span key={i} className="xband-item">
          <span className={i % 2 ? "xband-outline" : "xband-fill"}>{w}</span>
          <Sparkle className="xband-star" size={34} strokeWidth={1.5}/>
        </span>
      ))}
    </div>
  );
}

/** Oversized type that slides sideways as the page scrolls — rows move in opposite directions. */
export function ScrollBand() {
  return (
    <section className="xband" aria-label="Apps, Android, iOS, final year projects, mentoring and classes">
      <Row words={ROW_A} dir={-1}/>
      <Row words={ROW_B} dir={1} alt/>
    </section>
  );
}
