import { useState, useEffect } from "react";

export function useTypewriter(phrases: string[], speed = 80, pause = 2200) {
  const [text, setText] = useState(phrases[0] ?? "");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(phrases[idx]);
      return;
    }
    const target = phrases[idx];
    let timer: ReturnType<typeof setTimeout>;
    if (!deleting && text === target) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIdx(i => (i + 1) % phrases.length);
    } else {
      timer = setTimeout(
        () => setText(deleting ? text.slice(0, -1) : target.slice(0, text.length + 1)),
        deleting ? Math.floor(speed * 0.55) : speed
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, idx, phrases, speed, pause]);

  return { text, isTyping: !deleting && text !== phrases[idx] };
}
