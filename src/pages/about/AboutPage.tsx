import { Award, Users, Clock, Star, ArrowRight, Heart, Lightbulb, Shield, Zap, Check, Smartphone, GraduationCap, UserRound, Quote } from "lucide-react";
import { PageLayout } from "../PageLayout";
import { HERO_MEDIA } from "../heroMedia";
import { useBooking } from "../../components/BookingModal";
import { SplitWords } from "../../components/fx/SplitWords";
import { CountUp } from "../../components/fx/CountUp";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";
import { WA_NUMBER } from "../../data";
import aboutVisual from "../../assets/photos/developers-office.webp";

const STATS = [
  { icon: <Clock size={20}/>, value: 10, suffix: "+", label: "Years of experience", tone: "blue" },
  { icon: <Users size={20}/>, value: 15, suffix: "+", label: "Developers & testers", tone: "violet" },
  { icon: <Award size={20}/>, value: 500, suffix: "+", label: "Students trained & placed", tone: "cyan" },
  { icon: <Star size={20}/>, text: "4.9★", label: "Average student rating", tone: "blue" },
];

const WHAT_WE_DO = [
  { icon: <Smartphone size={20}/>, tone: "blue", title: "Web & mobile apps", text: "Android, iOS and web apps for businesses — built, launched and supported." },
  { icon: <GraduationCap size={20}/>, tone: "violet", title: "Final year projects", text: "Real projects students can build, understand and defend in their viva." },
  { icon: <UserRound size={20}/>, tone: "cyan", title: "Mentoring & classes", text: "1:1 mentorship, small group classes and career-focused software coaching." },
];

const VALUES = [
  { icon: <Award size={20}/>, tone: "blue", title: "Quality over speed", desc: "We'd rather miss a deadline than ship something we're not proud of. Every line of code is reviewed." },
  { icon: <Shield size={20}/>, tone: "cyan", title: "Transparency always", desc: "Weekly demos, honest timelines, clear pricing. You always know where your project stands." },
  { icon: <Heart size={20}/>, tone: "violet", title: "Long-term relationships", desc: "Our best clients and students come back. We measure success by yours, not just by deliveries." },
  { icon: <Lightbulb size={20}/>, tone: "blue", title: "Practical knowledge", desc: "We teach what we use. Every class is led by developers who are actively building real systems." },
  { icon: <Zap size={20}/>, tone: "cyan", title: "Speed with craft", desc: "Fast delivery doesn't mean cutting corners. Modern tooling lets us move fast and stay clean." },
  { icon: <Users size={20}/>, tone: "violet", title: "Invest in people", desc: "500+ students placed is not just a statistic — it's families who got better jobs because we taught well." },
];

const ACHIEVEMENTS = [
  "Recognized as Top Performer of the Year 2025",
  "Microsoft Certified: Azure Fundamentals (AZ-900)",
  "Automated 90% of client intake workflows in production",
  "Led enterprise systems across Legal Tech, HR Tech and AgriTech domains",
  "Active mentor to 15+ junior developers placed in IT companies",
];

export function AboutPage() {
  const { open } = useBooking();
  return (
    <PageLayout {...HERO_MEDIA.about}
      badge="About us"
      title="We build apps. We grow developers."
      subtitle="KM Technologies is a team of senior developers, testers and mentors based in Markapur. We ship real apps for businesses — and help students and professionals learn to do the same."
      eyebrow="Our Story"
    >
      {/* Stats */}
      <div className="xab-stats" data-stagger>
        {STATS.map(s => (
          <div key={s.label} className={`xab-stat xtone-${s.tone}`} data-reveal="up" data-spot>
            <div className="xcard-spot" aria-hidden="true"/>
            <span className="xab-stat-ico">{s.icon}</span>
            <b>{typeof s.value === "number" ? <CountUp value={s.value} suffix={s.suffix}/> : s.text}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="xab-story">
        <div className="xab-story-copy">
          <span className="xeyebrow" data-reveal>Our story</span>
          <SplitWords className="xtitle" parts={["Real experience,", { text: "shared generously.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal>
            We started as developers building production systems for legal, HR and agriculture businesses. Along the way, we kept mentoring the juniors around us — and saw how much faster people grow when they learn from someone who builds every day.
          </p>
          <p className="xlead" data-reveal>
            Today we do both: we build apps for businesses, and we guide students through final year projects, 1:1 mentoring and small group classes. The same senior team does both — no interns, no outsourcing.
          </p>
        </div>
        <div className="xab-stack" data-stagger>
          {WHAT_WE_DO.map((w, i) => (
            <article key={w.title} className={`xab-do xtone-${w.tone}`} data-reveal="up" data-tilt="5" style={{ "--k": i } as React.CSSProperties}>
              <span className="xab-do-ico">{w.icon}</span>
              <div><h3>{w.title}</h3><p>{w.text}</p></div>
              <span className="xab-do-num" aria-hidden="true">0{i + 1}</span>
            </article>
          ))}
        </div>
      </div>

      {/* Founder */}
      <div className="xab-founder">
        <div className="xab-founder-copy">
          <span className="xeyebrow" data-reveal>Meet the founder</span>
          <SplitWords className="xtitle" parts={["Enterprise experience,", { text: "real results.", className: "xgrad-text" }]}/>
          <blockquote className="xab-quote" data-reveal>
            <Quote size={22}/>
            Every client gets direct access to senior developers and testers — and every student learns from people who have solved these problems in production.
          </blockquote>
          <p className="xlead" data-reveal>
            KM Technologies is led by Khasim Meeravali, a Full Stack .NET developer with hands-on experience building legal tech platforms, agri-commerce marketplaces and HR systems for real businesses.
          </p>
        </div>
        <ul className="xab-achieve xab-achieve-card" data-stagger aria-label="Highlights">
          {ACHIEVEMENTS.map(a => <li key={a} data-reveal><span className="xcheck"><Check size={12} strokeWidth={3}/></span>{a}</li>)}
        </ul>
      </div>

      {/* Visual banner */}
      <figure className="xab-banner" data-scroll data-reveal="scale">
        <img src={aboutVisual} alt="A software team working at their desks" loading="lazy" width="1200" height="675"/>
        <figcaption>
          <span>Our approach</span>
          <b>Build · Mentor · Deliver</b>
        </figcaption>
      </figure>

      {/* Values */}
      <div className="xab-values">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>What we believe in</span>
          <SplitWords className="xtitle" parts={["Six promises", { text: "we keep.", className: "xgrad-text" }]}/>
        </header>
        <div className="xai-grid" data-stagger>
          {VALUES.map((v, i) => (
            <article key={v.title} className={`xcard xai-card xab-value xtone-${v.tone}`} data-reveal="up" data-tilt="5">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xmentor-top">
                <span className="xai-icon">{v.icon}</span>
                <span className="xab-value-n">0{i + 1}</span>
              </div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </article>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="xab-cta" data-reveal="scale" data-spot>
        <div className="xcard-spot" aria-hidden="true"/>
        <div>
          <span className="xfooter-kicker"><span className="xchip-dot"/>Let's work together</span>
          <h2>Have an app to build or <span className="xgrad-text">something to learn?</span></h2>
        </div>
        <div className="xfooter-cta-actions">
          <button className="xbtn xbtn-primary xbtn-lg" data-magnetic onClick={() => open("meeting")}>Book a Free Call<ArrowRight size={17}/></button>
          <a className="xbtn xbtn-lg xfooter-wa" data-magnetic href={`https://wa.me/${WA_NUMBER}?text=Hi, I'd like to know more about KM Technologies`} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={17}/>WhatsApp Us
          </a>
        </div>
      </div>
    </PageLayout>
  );
}
