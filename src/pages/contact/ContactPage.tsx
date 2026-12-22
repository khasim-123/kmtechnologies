import { useState } from "react";
import {
  ArrowRight, Smartphone, GraduationCap, UserRound, Send, PhoneCall, FileCheck2, MapPin, Globe2, Wifi, Plus, Phone, Mail, ShieldCheck,
} from "lucide-react";
import { PageLayout } from "../PageLayout";
import { HERO_MEDIA } from "../heroMedia";
import { Contact } from "../../components/Contact";
import { useBooking } from "../../components/BookingModal";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";
import { SplitWords } from "../../components/fx/SplitWords";
import { WA_NUMBER, PHONE_DISPLAY, PHONE_TEL } from "../../data";

const wa = (t: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;

const ROUTES = [
  { icon: Smartphone, tone: "blue", kicker: "For businesses", title: "Build an app", text: "Web, Android or iOS. Tell us the idea and get a clear plan and quote.", cta: "Get a free quote", action: "quote" as const },
  { icon: GraduationCap, tone: "violet", kicker: "For final year students", title: "Project support", text: "Share your branch, stack and deadline. We'll suggest the right project.", cta: "Chat on WhatsApp", href: wa("Hi, I need help with my final year project") },
  { icon: UserRound, tone: "cyan", kicker: "For learners", title: "Mentoring & classes", text: "1:1 mentorship, group classes or coaching. Start with a free demo.", cta: "Book a free demo", action: "demo" as const },
];

const NEXT = [
  { icon: Send, title: "You send your requirement", text: "Use the form, WhatsApp, a call or email, whichever is easiest." },
  { icon: PhoneCall, title: "A free call with a developer", text: "We ask a few questions to understand exactly what you need." },
  { icon: FileCheck2, title: "A clear plan & quote", text: "Scope, timeline and cost in writing, usually within 48 hours." },
];

const FAQS: [string, string][] = [
  ["Is the first consultation really free?", "Yes. The first call is free, with no commitment. You get honest advice and a clear next step, even if you decide not to work with us."],
  ["I'm not sure exactly what I need. Can I still reach out?", "Absolutely. Most people start with a rough idea. We'll ask the right questions and help you shape it."],
  ["Will my idea stay confidential?", "Yes. Your details are never shared, and for app projects we're happy to sign an NDA before you share anything sensitive."],
  ["Do you work with people outside Markapur?", "Yes. We're based in Markapur, Andhra Pradesh, and work online with clients and students across India and beyond."],
];

export function ContactPage() {
  const { open } = useBooking();
  const [faq, setFaq] = useState<number | null>(0);

  return (
    <>
      <PageLayout {...HERO_MEDIA.contact}
        badge="Contact"
        title="Let's talk about what you need."
        subtitle="An app to build, a final year project to finish or a skill to learn. Tell us, and a senior developer will get back to you with honest advice."
        eyebrow="Contact"
      >
        {/* Quick routes */}
        <div className="xct-routes" data-stagger>
          {ROUTES.map(({ icon: Icon, tone, kicker, title, text, cta, action, href }, i) => {
            const inner = (
              <>
                <div className="xcard-spot" aria-hidden="true"/>
                <span className="xct-route-num" aria-hidden="true">0{i + 1}</span>
                <span className="xct-route-ico"><Icon size={24}/></span>
                <small>{kicker}</small>
                <h2>{title}</h2>
                <p>{text}</p>
                <span className="xct-route-cta">{href && <WhatsAppIcon size={15}/>}{cta}<ArrowRight size={15}/></span>
              </>
            );
            return href ? (
              <a key={title} className={`xct-route xtone-${tone}`} href={href} target="_blank" rel="noopener noreferrer" data-reveal="up" data-tilt="5" data-spot>{inner}</a>
            ) : (
              <button key={title} type="button" className={`xct-route xtone-${tone}`} onClick={() => open(action!)} data-reveal="up" data-tilt="5" data-spot>{inner}</button>
            );
          })}
        </div>

        <div className="xct-divider" data-reveal>
          <span>or send us the details below</span>
        </div>
      </PageLayout>

      <Contact heading={false}/>

      <div className="pg-root">
        <div className="pg-body xct-after">
          {/* What happens next */}
          <div className="xct-block">
            <header className="xhead xhead-center">
              <span className="xeyebrow" data-reveal>What happens next</span>
              <SplitWords className="xtitle" parts={["Simple, quick", { text: "and no pressure.", className: "xgrad-text" }]}/>
            </header>
            <ol className="xct-next" data-reveal="up">
              {NEXT.map(({ icon: Icon, title, text }, i) => (
                <li key={title} style={{ "--k": i } as React.CSSProperties}>
                  <span className="xct-next-ico"><Icon size={22}/><b>{i + 1}</b></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Location + FAQ */}
          <div className="xct-duo xct-block">
            <div className="xct-map" data-reveal="scale" data-spot>
              <div className="xcard-spot" aria-hidden="true"/>
              <div className="xct-map-grid" aria-hidden="true"/>
              <svg className="xct-map-roads" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
                <path d="M-10 210 C 80 190, 140 120, 230 140 S 360 90, 420 60"/>
                <path d="M60 -10 C 90 80, 150 140, 170 310"/>
                <path d="M-10 90 C 120 110, 260 200, 420 230"/>
              </svg>
              <div className="xct-pin" aria-hidden="true"><span/><i/><i/></div>
              <div className="xct-map-card">
                <span className="xct-map-ico"><MapPin size={18}/></span>
                <div><small>Based in</small><b>Markapur, Andhra Pradesh</b></div>
              </div>
              <ul className="xct-map-tags">
                <li><Globe2 size={14}/>Clients across India</li>
                <li><Wifi size={14}/>Online sessions anywhere</li>
              </ul>
              <div className="xct-map-actions">
                <a href={`tel:${PHONE_TEL}`} className="xct-map-btn"><Phone size={15}/>{PHONE_DISPLAY}</a>
                <a href="mailto:kmtechnologies.business@outlook.com" className="xct-map-btn"><Mail size={15}/>Email us</a>
              </div>
            </div>

            <div className="xct-faq">
              <span className="xeyebrow" data-reveal>Before you write</span>
              <h2 className="xct-faq-title" data-reveal>Quick answers</h2>
              <div className="xfp-faq" data-stagger>
                {FAQS.map(([q, a], i) => (
                  <div key={q} className={`xfp-faq-item${faq === i ? " is-open" : ""}`} data-reveal="up">
                    <button className="xfp-faq-q" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                      <span>{q}</span><i><Plus size={16}/></i>
                    </button>
                    <div className="xfp-faq-a"><div><p>{a}</p></div></div>
                  </div>
                ))}
              </div>
              <p className="xct-privacy" data-reveal><ShieldCheck size={15}/>We never share your details or send spam.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
