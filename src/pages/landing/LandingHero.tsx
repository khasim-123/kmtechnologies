import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, GraduationCap, Phone, Video, Star } from "lucide-react";
import { useBooking } from "../../components/BookingModal";
import { Hero3D } from "../../components/fx/Hero3D";
import { WA_NUMBER, PHONE_DISPLAY, PHONE_TEL } from "../../data";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";

const STACK = ["Android", "iOS", "React Native", "React", "Next.js", "Node.js", "ASP.NET Core", "Java", "Python", "Firebase", "SQL Server", "PostgreSQL", "REST APIs", "Play Store", "App Store", "Git & GitHub"];
const PROOF = [{ n: "500+", l: "students trained & placed" }, { n: "10+", l: "years building software" }];
const ROTATE = ["web apps", "Android apps", "iOS apps"];
const AVATARS = [{ t: "S", c: "#2E8FE6" }, { t: "K", c: "#6B61FF" }, { t: "R", c: "#0B8FD0" }];

/** Headline word that cycles with a masked slide + blur. */
function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI(n => (n + 1) % ROTATE.length), 2600);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="xrot">
      {ROTATE.map((w, k) => (
        <span key={w} className={`xrot-w${k === i ? " is-on" : ""}${k === (i - 1 + ROTATE.length) % ROTATE.length ? " is-out" : ""}`}>
          <span className="xgrad-text">{w}</span>
          <svg className="xrot-swoosh" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14 C 60 4, 140 3, 297 9"/></svg>
        </span>
      ))}
    </span>
  );
}

export function LandingHero() {
  const { open } = useBooking();
  const heroRef = useRef<HTMLElement>(null);

  // Pointer parallax for the floating glass cards (CSS reads --px / --py in -1…1).
  useEffect(() => {
    const el = heroRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      el.style.setProperty("--px", cx.toFixed(3)); el.style.setProperty("--py", cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1; ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <section className="xhero" ref={heroRef} aria-labelledby="hero-title">
      <div className="xhero-bg" aria-hidden="true">
        <div className="xhero-grid"/>
        <div className="xhero-spot"/>
        <div className="xblob xblob-a"/><div className="xblob xblob-b"/><div className="xblob xblob-c"/>
      </div>

      <div className="xhero-inner">
        <div className="xhero-copy">
          <button className="xchip xhero-in" style={{ "--d": ".05s" } as React.CSSProperties} onClick={() => open("meeting")}>
            <span className="xchip-dot"/>Apps · Final year projects · 1:1 mentoring<ArrowRight size={13}/>
          </button>
          <h1 id="hero-title" className="xsplit is-instant xhero-title" aria-label="We build web, Android and iOS apps and mentor developers." style={{ "--d": ".12s" } as React.CSSProperties}>
            <span className="xw" aria-hidden="true"><span className="xw-in" style={{ "--i": 0 } as React.CSSProperties}>We build</span></span>{" "}
            <span className="xw xw-rot" aria-hidden="true"><span className="xw-in" style={{ "--i": 1 } as React.CSSProperties}><RotatingWord/></span></span>
            <br/>
            <span className="xw" aria-hidden="true"><span className="xw-in" style={{ "--i": 2 } as React.CSSProperties}>and mentor</span></span>{" "}
            <span className="xw" aria-hidden="true"><span className="xw-in" style={{ "--i": 3 } as React.CSSProperties}>developers.</span></span>
          </h1>
          <p className="xhero-sub xhero-in" style={{ "--d": ".55s" } as React.CSSProperties}>
            Android, iOS and web apps for businesses. Final year project support, 1:1 mentoring and group classes for students — from one senior team in Hyderabad.
          </p>
          <div className="xhero-ctas xhero-in" style={{ "--d": ".7s" } as React.CSSProperties}>
            <button className="xbtn xbtn-primary xbtn-lg" data-magnetic onClick={() => open("meeting")}>
              <span>Get a Free Consultation</span><ArrowRight size={17}/>
            </button>
            <a className="xbtn xbtn-ghost xbtn-lg xhero-wa" data-magnetic href={`https://wa.me/${WA_NUMBER}?text=Hi, I%27d%20like%20to%20know%20more%20about%20KM%20Technologies`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={17}/>WhatsApp Us
            </a>
          </div>
          <a className="xhero-call xhero-in" href={`tel:${PHONE_TEL}`} style={{ "--d": ".8s" } as React.CSSProperties}>
            <span className="xhero-call-ico"><Phone size={14}/></span>Or call us directly: <b>{PHONE_DISPLAY}</b>
          </a>
          <div className="xhero-proofrow xhero-in" style={{ "--d": ".92s" } as React.CSSProperties}>
            <div className="xhero-rating">
              <span className="xavatars" aria-hidden="true">
                {AVATARS.map(a => <span key={a.t} style={{ background: a.c }}>{a.t}</span>)}
                <span className="xavatars-more">+</span>
              </span>
              <span>
                <span className="xstars" aria-label="Rated 4.9 out of 5">{[0, 1, 2, 3, 4].map(k => <Star key={k} size={13} fill="currentColor"/>)}<b>4.9</b></span>
                <small>from 200+ student reviews</small>
              </span>
            </div>
            <dl className="xhero-stats">
              {PROOF.map(p => <div key={p.l}><dt>{p.n}</dt><dd>{p.l}</dd></div>)}
            </dl>
          </div>
        </div>

        <div className="xhero-stage">
          <div className="xhero-rays" aria-hidden="true"/>
          <Hero3D/>
          <div className="xfloat xfloat-d xcode" aria-hidden="true">
            <div className="xcode-bar"><i/><i/><i/><span>App.tsx</span></div>
            <code>
              <span className="xcode-line" style={{ "--n": 0, "--w": "19ch" } as React.CSSProperties}><em>const</em> app = <u>build</u>{"({"}</span>
              <span className="xcode-line" style={{ "--n": 1, "--w": "32ch" } as React.CSSProperties}>{"  "}platforms: [<s>"android"</s>, <s>"ios"</s>],</span>
              <span className="xcode-line" style={{ "--n": 2, "--w": "15ch" } as React.CSSProperties}>{"  "}mentor: <em>true</em>,</span>
              <span className="xcode-line xcode-last" style={{ "--n": 3, "--w": "3ch" } as React.CSSProperties}>{"});"}</span>
            </code>
          </div>
          <div className="xfloat xfloat-a" aria-hidden="true">
            <div className="xfloat-head"><span className="xfloat-ico"><Video size={14}/></span>1:1 Mentor session<span className="xlive">live</span></div>
            <div className="xfloat-msg">How should I structure my app’s API?</div>
            <div className="xfloat-reply"><span className="xtyping"><i/><i/><i/></span><span className="xfloat-ans">Mentor is <b>sharing screen</b></span></div>
          </div>
          <div className="xfloat xfloat-b" aria-hidden="true">
            <div className="xfloat-head"><span className="xfloat-ico xok"><CheckCircle2 size={14}/></span>Play Store · App Store</div>
            <div className="xbar"><span/></div>
            <div className="xfloat-meta"><span>Release approved</span><span>v1.0.0</span></div>
          </div>
          <div className="xfloat xfloat-c" aria-hidden="true">
            <svg viewBox="0 0 44 44" className="xring"><circle cx="22" cy="22" r="18"/><circle cx="22" cy="22" r="18" className="xring-val"/></svg>
            <div><div className="xfloat-big">Project ready</div><div className="xfloat-meta"><GraduationCap size={12}/> Code · report · viva prep</div></div>
          </div>
        </div>
      </div>


      <div className="xmarquee" aria-label="Technologies we work with">
        <div className="xmarquee-track">
          {[0, 1].map(dup => (
            <ul key={dup} aria-hidden={dup === 1 ? true : undefined}>
              {STACK.map(s => <li key={s}>{s}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
