import { useState, useEffect, useRef } from "react";

const TCARDS = [
  { quote: "KM Technologies built our legal document management system exactly as we needed. Delivered on time and fully automated our client intake process. Highly recommended.", name: "Ramesh K.",   role: "Legal Firm Owner, Hyderabad",           photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80" },
  { quote: "The .NET Full Stack training was hands-on and practical. I learned by building a real project and got placed in an IT company within 2 months of completing the course.",  name: "Sai Priya",   role: "Student, Now working as .NET Developer",  photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { quote: "We got our farmer marketplace app built by KM Technologies. It works flawlessly and has helped us connect directly with buyers. Great communication throughout.",           name: "Mohammed R.", role: "AgriTech Startup Founder",                photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
  { quote: "The Python training was excellent. The trainer explained complex concepts with real examples. I cracked two interviews within a month of completing the course.",            name: "Divya K.",    role: "Student, Now working as Python Developer", photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
  { quote: "KM Technologies delivered our HR management system on schedule. The code quality is excellent and the Azure deployment was seamless. Will hire again.",                     name: "Suresh P.",   role: "HR Software Startup, Hyderabad",          photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) { if (timerRef.current) clearInterval(timerRef.current); return; }
    timerRef.current = setInterval(() => setCurrent(c => (c + 1) % TCARDS.length), 5500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused]);

  const prev = () => setCurrent(c => (c - 1 + TCARDS.length) % TCARDS.length);
  const next = () => setCurrent(c => (c + 1) % TCARDS.length);

  return (
    <section id="testimonials">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">What people say</div>
          <h2 className="sec-title">Trusted by clients &amp; students</h2>
        </div>
        <div className="carousel fade-in" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
            {TCARDS.map((t, i) => (
              <div key={t.name} className="carousel-slide" aria-hidden={i !== current}>
                <div className="tcard">
                  <div className="tcard-stars" aria-label="5 stars">★★★★★</div>
                  <p>"{t.quote}"</p>
                  <div className="tcard-author">
                    <img src={t.photo} alt="" aria-hidden="true" loading="lazy" style={{ width:48, height:48, borderRadius:"50%", objectFit:"cover", border:"3px solid var(--border)", flexShrink:0 }} />
                    <div><div className="tcard-name">{t.name}</div><div className="tcard-role">{t.role}</div></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={prev} aria-label="Previous testimonial">‹</button>
            <div className="carousel-dots">
              {TCARDS.map((_, i) => (
                <button key={i} className={`carousel-dot${i === current ? " active" : ""}`} onClick={() => setCurrent(i)} aria-label={`Go to testimonial ${i + 1}`} aria-current={i === current} />
              ))}
            </div>
            <button className="carousel-btn" onClick={next} aria-label="Next testimonial">›</button>
          </div>
        </div>
      </div>
    </section>
  );
}
