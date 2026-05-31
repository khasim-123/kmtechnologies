import logoImage from "../assets/logo.png";
import { scrollToSection } from "../utils";

export function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="fb-logo">
              <div className="fb-logo-box">
                <img src={logoImage} alt="KM Technologies logo" style={{ width: 52, height: 52, objectFit: "cover", borderRadius: 50 }} />
              </div>
              <div>
                <div className="fb-name">KM Technologies</div>
                <div className="fb-tagline">Build · Train · Deliver</div>
              </div>
            </div>
            <p>Building web apps, mobile apps and training developers in Hyderabad, India.</p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <a href="#services"  onClick={e => { e.preventDefault(); scrollToSection("#services");  }}>Web Development</a>
            <a href="#services"  onClick={e => { e.preventDefault(); scrollToSection("#services");  }}>Mobile Apps</a>
            <a href="#training"  onClick={e => { e.preventDefault(); scrollToSection("#training");  }}>Training</a>
            <a href="#college"   onClick={e => { e.preventDefault(); scrollToSection("#college");   }}>College Workshops</a>
          </div>
          <div className="footer-col">
            <h4>Training</h4>
            <a href="#training" onClick={e => { e.preventDefault(); scrollToSection("#training"); }}>.NET Full Stack</a>
            <a href="#training" onClick={e => { e.preventDefault(); scrollToSection("#training"); }}>Python Full Stack</a>
            <a href="#training" onClick={e => { e.preventDefault(); scrollToSection("#training"); }}>Java Full Stack</a>
            <a href="#training" onClick={e => { e.preventDefault(); scrollToSection("#training"); }}>Go Programming</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href="tel:+919346819082">+91 9346819082</a>
            <a href="mailto:kmtechnologies.business@outlook.com">kmtechnologies.business@outlook.com</a>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Hyderabad, Telangana</span>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2026 KM Technologies, Hyderabad. All rights reserved.</div>
          <div className="footer-bottom-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
