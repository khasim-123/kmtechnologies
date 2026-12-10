import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { useBooking } from "./BookingModal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WA_NUMBER, PHONE_TEL } from "../data";

/** Sticky call / WhatsApp / consultation bar, shown on phones once the visitor scrolls past the hero. */
export function MobileBar() {
  const { open } = useBooking();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`xmbar${show ? " is-on" : ""}`} aria-hidden={!show} inert={!show}>
      <a className="xmbar-btn" href={`tel:${PHONE_TEL}`} aria-label="Call us">
        <Phone size={18}/><span>Call</span>
      </a>
      <a className="xmbar-btn xmbar-wa" href={`https://wa.me/${WA_NUMBER}?text=Hi, I'd like to know more about KM Technologies`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={18}/><span>WhatsApp</span>
      </a>
      <button className="xmbar-cta" type="button" onClick={() => open("meeting")}>
        Free Consultation<ArrowRight size={16}/>
      </button>
    </div>
  );
}
