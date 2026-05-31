import { useState, useEffect, useRef } from "react";

const PROOFS = [
  { name: "Priya S.",    city: "Hyderabad", course: ".NET Full Stack",   min: 2  },
  { name: "Rahul M.",    city: "Bangalore", course: "Python Full Stack", min: 7  },
  { name: "Ananya K.",   city: "Chennai",   course: "Java Full Stack",   min: 11 },
  { name: "Vikram R.",   city: "Pune",      course: "Go Programming",    min: 14 },
  { name: "Deepa T.",    city: "Mumbai",    course: ".NET Full Stack",   min: 18 },
  { name: "Sanjay N.",   city: "Hyderabad", course: "Python Full Stack", min: 22 },
  { name: "Meera V.",    city: "Delhi",     course: "Java Full Stack",   min: 26 },
  { name: "Arun P.",     city: "Kochi",     course: ".NET Full Stack",   min: 31 },
];

export function SocialProof() {
  const [current, setCurrent] = useState<typeof PROOFS[number] | null>(null);
  const [visible, setVisible] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    const show = () => {
      setCurrent(PROOFS[idx.current % PROOFS.length]);
      idx.current++;
      setVisible(true);
      setTimeout(() => setVisible(false), 4500);
    };

    const timer = setTimeout(show, 8000);
    const interval = setInterval(show, 35000);
    return () => { clearTimeout(timer); clearInterval(interval); };
  }, []);

  if (!current) return null;

  return (
    <div className={`social-proof${visible ? " visible" : ""}`} role="status" aria-live="polite">
      <div className="sp-icon">👋</div>
      <div>
        <div className="sp-name"><strong>{current.name}</strong> from {current.city}</div>
        <div className="sp-detail">enrolled in <strong>{current.course}</strong> · {current.min} min ago</div>
      </div>
    </div>
  );
}
