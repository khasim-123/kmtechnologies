import type { ElementType, ReactNode } from "react";

type Part = string | { text: string; className?: string } | { br: true };

/**
 * Renders a heading as masked words that rise into place, staggered.
 * `instant` animates on mount (hero); otherwise it waits for the reveal observer.
 */
export function SplitWords({ as: Tag = "h2", parts, className = "", instant = false, id, delay = 0 }: {
  as?: ElementType; parts: Part[]; className?: string; instant?: boolean; id?: string; delay?: number;
}) {
  let i = 0;
  const nodes: ReactNode[] = [];
  const label: string[] = [];
  parts.forEach((part, pi) => {
    if (typeof part !== "string" && "br" in part) { nodes.push(<br key={`br${pi}`}/>); return; }
    const text = typeof part === "string" ? part : part.text;
    const cls = typeof part === "string" ? "" : part.className ?? "";
    label.push(text);
    text.split(/\s+/).filter(Boolean).forEach((word, wi) => {
      const idx = i++;
      nodes.push(
        <span key={`${pi}-${wi}`} className="xw" aria-hidden="true">
          <span className={`xw-in ${cls}`} style={{ "--i": idx } as React.CSSProperties}>{word}</span>
        </span>,
        " ",
      );
    });
  });
  return (
    <Tag id={id} className={`xsplit ${instant ? "is-instant" : ""} ${className}`} data-reveal={instant ? undefined : "words"}
         aria-label={label.join(" ")} style={{ "--d": `${delay}s` } as React.CSSProperties}>
      {nodes}
    </Tag>
  );
}
