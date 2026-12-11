import { ArrowRight, UserRound, Users, Presentation, Check } from "lucide-react";
import { useBooking } from "../../components/BookingModal";
import { useNavigation } from "../../context/Navigation";
import { SplitWords } from "../../components/fx/SplitWords";
import { ImageBanner } from "../../components/fx/ImageBanner";
import learnPhoto from "../../assets/photos/mentor-guiding-students.webp";

const OFFERS = [
  { icon: UserRound, tone: "blue", title: "1:1 Mentorship", tag: "Personal",
    text: "A senior developer works with you alone, at your pace, on exactly what you need.",
    points: ["Personal learning plan", "Live screen-share sessions", "Code reviews & doubt clearing"] },
  { icon: Users, tone: "violet", title: "Group Classes", tag: "Small batches",
    text: "Learn with a small batch through live, hands-on classes and real projects.",
    points: ["Weekday, weekend & online batches", "Hands-on projects every module", "Recordings & notes included"] },
  { icon: Presentation, tone: "cyan", title: "Software Coaching", tag: "Career-focused",
    text: "Targeted coaching to clear interviews, switch careers or level up at work.",
    points: ["Interview & DSA preparation", "Resume and GitHub review", "Mock interviews with feedback"] },
];
const TOPICS = ["Web development", "Android & iOS", "React & React Native", ".NET / C#", "Java", "Python", "SQL & databases", "Git & GitHub", "DSA"];

export function Mentoring() {
  const { open } = useBooking();
  const { navigate } = useNavigation();
  return (
    <section className="xsec xsec-themed theme-mentor" id="mentoring" aria-labelledby="mentoring-title">
      <div className="xsec-aurora xsec-aurora-alt" aria-hidden="true"/>
      <div className="xwrap">
        <header className="xhead xhead-center">
          <span className="xeyebrow" data-reveal>Mentoring &amp; classes</span>
          <SplitWords id="mentoring-title" className="xtitle" parts={["Learn from developers", { text: "who build every day.", className: "xgrad-text" }]}/>
          <p className="xlead" data-reveal style={{ "--rd": ".2s" } as React.CSSProperties}>
            Choose how you learn — one-on-one, in a small group, or with focused coaching for your next job.
          </p>
        </header>

        <ImageBanner src={learnPhoto} position="70% 25%" kicker="Live, hands-on learning" title={<>Learn side by side with <em>senior developers.</em></>}/>

        <div className="xai-grid" data-stagger>
          {OFFERS.map(({ icon: Icon, tone, title, tag, text, points }) => (
            <article key={title} className={`xcard xai-card xmentor xtone-${tone}`} data-tilt="5" data-reveal="up">
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xmentor-top">
                <span className="xai-icon"><Icon size={22}/></span>
                <span className="xmentor-tag">{tag}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul className="xchecks">
                {points.map(pt => <li key={pt}><span className="xcheck"><Check size={12} strokeWidth={3}/></span>{pt}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="xtopics" data-reveal="up">
          <span className="xtopics-lead">Topics we teach</span>
          <ul>{TOPICS.map(t => <li key={t}>{t}</li>)}</ul>
        </div>

        <div className="xactions xactions-center" data-reveal>
          <button className="xbtn xbtn-primary" data-magnetic onClick={() => open("demo")}>Book a Free Demo Session<ArrowRight size={16}/></button>
          <button className="xbtn xbtn-ghost" data-magnetic onClick={() => navigate("page-mentoring")}>Explore Mentoring<ArrowRight size={16}/></button>
        </div>
      </div>
    </section>
  );
}
