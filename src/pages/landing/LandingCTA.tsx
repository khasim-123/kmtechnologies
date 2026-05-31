import { MessageSquare } from "lucide-react";
import { useNavigation } from "../../context/Navigation";
import { scrollToSection } from "../../utils";
import { WA_NUMBER } from "../../data";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";

export function LandingCTA() {
  const { navigate } = useNavigation();
  return (
    <section className="lp-cta">
      <div className="lp-cta-inner">
        <div className="lp-cta-eyebrow">Get Started Today</div>
        <h2 className="lp-cta-title">Ready to build something <span className="lp-cta-accent">great?</span></h2>
        <p className="lp-cta-sub">Whether you need a web app, mobile app, technical training or a college workshop — we're ready to help. No commitment needed to start the conversation.</p>
        <div className="lp-cta-btns">
          <button className="lp-btn-primary lp-btn-lg" onClick={() => { scrollToSection("#contact"); }}>
            <MessageSquare size={18}/> Start a Conversation
          </button>
          <a href={`https://wa.me/${WA_NUMBER}?text=Hi, I'd like to know more about KM Technologies`} className="lp-btn-wa lp-btn-lg" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18}/> Chat on WhatsApp
          </a>
        </div>
        <div className="lp-cta-links">
          <button onClick={() => navigate("page-services")}>Web & Mobile Development →</button>
          <button onClick={() => navigate("page-training")}>Training Programs →</button>
          <button onClick={() => navigate("page-portfolio")}>View Our Work →</button>
          <button onClick={() => navigate("page-about")}>About Us →</button>
        </div>
      </div>
    </section>
  );
}
