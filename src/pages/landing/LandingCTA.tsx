import { ArrowRight, Globe, Smartphone, Apple, GraduationCap, UserRound, Users, Phone } from "lucide-react";
import { useBooking } from "../../components/BookingModal";
import { WA_NUMBER, PHONE_DISPLAY, PHONE_TEL } from "../../data";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";
import { SplitWords } from "../../components/fx/SplitWords";
import { ToolsSection } from "./ToolsSection";

const FACES = [
  { cls: "front", icon: <Smartphone size={30}/>, label: "Android" },
  { cls: "back", icon: <Apple size={30}/>, label: "iOS" },
  { cls: "right", icon: <Globe size={30}/>, label: "Web" },
  { cls: "left", icon: <GraduationCap size={30}/>, label: "Projects" },
  { cls: "top", icon: <UserRound size={30}/>, label: "Mentor" },
  { cls: "bottom", icon: <Users size={30}/>, label: "Classes" },
];

export function LandingCTA() {
  const { open } = useBooking();
  return (
    <section className="xsec xcta-sec" aria-labelledby="cta-title">
      <div className="xwrap">
        <div className="xcta" data-reveal="scale">
          <div className="xcta-aurora" aria-hidden="true"><i/><i/><i/></div>
          <div className="xcta-grid" aria-hidden="true"/>
          <div className="xcta-copy">
            <span className="xeyebrow">Free consultation · Free demo session</span>
            <SplitWords id="cta-title" className="xtitle xcta-title" parts={["Have an app idea or a", { text: "project to finish?", className: "xgrad-text" }]}/>
            <p className="xlead">Tell us about your app, your final year project or what you want to learn. You'll get honest advice and a clear next step — no commitment.</p>
            <div className="xactions">
              <button className="xbtn xbtn-primary xbtn-lg" data-magnetic onClick={() => open("meeting")}>Book a Free Call<ArrowRight size={17}/></button>
              <a href={`https://wa.me/${WA_NUMBER}?text=Hi, I'd like to know more about KM Technologies`} className="xbtn xbtn-wa xbtn-lg" data-magnetic target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={17}/>WhatsApp Us</a>
            </div>
            <a className="xcta-phone" href={`tel:${PHONE_TEL}`}><span><Phone size={15}/></span>Or call us directly: <b>{PHONE_DISPLAY}</b></a>
          </div>
          <div className="xcube-scene" data-scroll aria-hidden="true">
            <div className="xcube-shadow"/>
            <div className="xcube">
              {FACES.map(f => <div key={f.cls} className={`xcube-face xcube-${f.cls}`}>{f.icon}<span>{f.label}</span></div>)}
            </div>
            <div className="xorbit xorbit-1"><span/></div>
            <div className="xorbit xorbit-2"><span/></div>
          </div>
        </div>
        <ToolsSection/>
      </div>
    </section>
  );
}
