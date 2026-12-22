import { ArrowUpRight, ArrowUp, ArrowRight, Phone, Mail, MapPin, Smartphone, GraduationCap, Building } from "lucide-react";
import logoImage from "../assets/logo.png";
import { useNavigation, type Page } from "../context/Navigation";
import { linkProps } from "../data/routes";
import { useBooking } from "./BookingModal";
import { WA_NUMBER, PHONE_DISPLAY, PHONE_TEL } from "../data";
import { WhatsAppIcon } from "./WhatsAppIcon";

const EMAIL = "kmtechnologies.business@outlook.com";

const GROUPS: { title: string; icon: React.ReactNode; links: { label: string; page?: Page; anchor?: string }[] }[] = [
  { title:"App Development", icon:<Smartphone size={14}/>, links:[{label:"Web applications",page:"page-services"},{label:"Android apps",page:"page-services"},{label:"iOS apps",page:"page-services"},{label:"Get an app quote",page:"page-contact"}] },
  { title:"Students", icon:<GraduationCap size={14}/>, links:[{label:"Final year projects",page:"page-projects"},{label:"1:1 mentorship",page:"page-mentoring"},{label:"Group classes",page:"page-mentoring"},{label:"Software coaching",page:"page-mentoring"},{label:"Courses",page:"page-training"}] },
  { title:"Company", icon:<Building size={14}/>, links:[{label:"About us",page:"page-about"},{label:"Contact",page:"page-contact"},{label:"Free consultation",page:"page-contact"}] },
];

export function Footer() {
  const { navigate } = useNavigation();
  const { open } = useBooking();
  const go = (page?: Page, anchor?: string) => {
    if (page) navigate(page);
    if (anchor) window.setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior:"smooth" }), 80);
  };

  return (
    <footer className="xfooter">
      <div className="xfooter-bg" aria-hidden="true"><i/><i/><i/></div>
      <div className="xfooter-line" aria-hidden="true"/>
      <div className="xwrap">

        {/* Closing call to action */}
        <div className="xfooter-cta" data-reveal="up" data-spot>
          <div className="xcard-spot" aria-hidden="true"/>
          <div>
            <span className="xfooter-kicker"><span className="xchip-dot"/>Free consultation · reply on WhatsApp</span>
            <h2>Got an app idea or a <span className="xgrad-text">project deadline?</span></h2>
          </div>
          <div className="xfooter-cta-actions">
            <button className="xbtn xbtn-primary xbtn-lg" data-magnetic onClick={() => open("meeting")}>Book a Free Call<ArrowRight size={17}/></button>
            <a className="xbtn xbtn-lg xfooter-wa" data-magnetic href={`https://wa.me/${WA_NUMBER}?text=Hi, I'd like to know more about KM Technologies`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={17}/>WhatsApp Us
            </a>
          </div>
        </div>

        <div className="xfooter-top">
          <div className="xfooter-brand" data-reveal="up">
            <div className="xfooter-logo">
              <img src={logoImage} alt="KM Technologies logo"/>
              <div><b>KM Technologies</b><span>Build · Mentor · Deliver</span></div>
            </div>
            <p>Web and mobile apps for businesses — plus final year project support, 1:1 mentoring and group classes for students.</p>
            <div className="xfooter-contact">
              <a href={`tel:${PHONE_TEL}`} data-magnetic><span className="xfooter-ico"><Phone size={15}/></span><span><small>Call</small>{PHONE_DISPLAY}</span></a>
              <a href={`mailto:${EMAIL}`} data-magnetic><span className="xfooter-ico"><Mail size={15}/></span><span><small>Email</small>{EMAIL}</span></a>
              <div><span className="xfooter-ico"><MapPin size={15}/></span><span><small>Based in</small>Markapur, Andhra Pradesh</span></div>
            </div>
          </div>

          <nav className="xfooter-cols" aria-label="Footer" data-stagger>
            {GROUPS.map(group => (
              <div className="xfooter-col" key={group.title} data-reveal="up">
                <h4><span>{group.icon}</span>{group.title}</h4>
                {group.links.map(link => (
                  link.page
                    ? <a key={link.label} {...linkProps(link.page, () => go(link.page, link.anchor))}><i aria-hidden="true"/>{link.label}</a>
                    : <button key={link.label} onClick={() => go(link.page, link.anchor)}><i aria-hidden="true"/>{link.label}</button>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="xfooter-word" data-reveal="chars" data-scroll aria-hidden="true">
          {"Build · Mentor · Deliver".split("").map((ch, i) => <span key={i} className="xchar" style={{ "--ci": i } as React.CSSProperties}>{ch === " " ? " " : ch}</span>)}
        </div>

        <div className="xfooter-bottom">
          <span>© {new Date().getFullYear()} KM Technologies. Made with care in Markapur.</span>
          <div>
            <span>Privacy Policy</span><span>Terms of Service</span>
            <a href="https://www.linkedin.com/in/khasim-meeravali-dudekula" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13}/></a>
            <button className="xfooter-up" onClick={() => window.scrollTo({ top:0, behavior:"smooth" })} aria-label="Back to top">
              Back to top<span><ArrowUp size={14}/></span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
