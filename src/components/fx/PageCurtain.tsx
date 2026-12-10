import { useEffect, useState } from "react";

const LABELS: Record<string, string> = {
  home: "Home", "page-services": "App Development", "page-training": "Courses", "page-about": "About",
  "page-pricing": "Pricing", "page-students": "Students", "page-projects": "Final Year Projects", "page-mentoring": "Mentoring", "page-contact": "Contact", "page-portfolio": "Our Work",
  "page-skill-test": "Skill Assessment", "page-estimator": "Cost Estimator",
};

/** Two-layer wipe that sweeps away whenever the page changes (not on first load). */
export function PageCurtain({ page }: { page: string }) {
  const [prev, setPrev] = useState(page);
  const [run, setRun] = useState(0);

  // Derive "page changed" during render instead of in an effect.
  if (page !== prev) {
    setPrev(page);
    setRun(n => n + 1);
  }

  useEffect(() => {
    if (!run) return;
    const t = window.setTimeout(() => setRun(0), 1000);
    return () => window.clearTimeout(t);
  }, [run]);

  if (!run) return null;
  return (
    <div className="xcurtain" key={run} aria-hidden="true">
      <div className="xcurtain-a"/>
      <div className="xcurtain-b"><span>{LABELS[page] ?? "KM Technologies"}</span></div>
    </div>
  );
}
