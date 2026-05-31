export function College() {
  const items: [string, string, string][] = [
    ["🏫", "On-Campus Workshops",       "Full day hands-on workshops where students build real projects during the session itself under expert guidance."],
    ["🎤", "Guest Lectures",            "Industry expert sessions on latest technologies, career guidance and real world software development practices."],
    ["💡", "Hackathons",                "We organise and mentor college hackathons where students build solutions for real business problems."],
    ["📋", "Internship Programmes",     "Students work on live projects at KM Technologies and receive a professional internship certificate."],
    ["🚀", "Placement Preparation",     "Interview prep, resume building and mock technical interviews to help students crack their first IT job."],
    ["🤝", "College Partnership (MOU)", "Long-term partnership for regular training programmes and student development. Contact us for college pricing."],
  ];
  return (
    <section id="college">
      <div className="sec-inner">
        <div className="sec-head fade-in">
          <div className="sec-label">For Colleges &amp; Universities</div>
          <h2 className="sec-title">Workshops &amp; campus programmes</h2>
          <p className="sec-sub">We partner with colleges to run hands-on technical workshops, guest lectures and internship programmes that prepare students for real IT careers.</p>
        </div>
        <div className="college-grid">
          {items.map(([icon, title, desc]) => (
            <div key={title} className="col-card fade-in">
              <div className="col-icon" aria-hidden="true">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
