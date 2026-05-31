import { useState, useEffect } from "react";

export function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const s = localStorage.getItem("km-theme");
      if (s) return s === "dark";
    } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("km-theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  return { dark, toggle: () => setDark(d => !d) };
}
