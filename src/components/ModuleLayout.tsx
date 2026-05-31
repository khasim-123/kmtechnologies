import { useNavigation } from "../context/Navigation";
import { scrollToSection } from "../utils";
import { WA_NUMBER } from "../data";

interface FeatureGroup {
  icon: string;
  title: string;
  color: string;
  features: string[];
}

interface ModuleLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  heroGradient: string;
  stats: { num: string; label: string }[];
  groups: FeatureGroup[];
  ctaText: string;
}

export function ModuleLayout({ badge, title, subtitle, heroGradient, stats, groups, ctaText }: ModuleLayoutProps) {
  const { navigate } = useNavigation();

  return (
    <div className="module-page">
      {/* ── MODULE NAV ── */}
      <div className="module-topbar">
        <button className="module-back-btn" onClick={() => navigate("home")}>
          ← Back to Home
        </button>
        <div className="module-breadcrumb">
          <span onClick={() => navigate("home")} style={{ cursor:"pointer", opacity:.6 }}>KM Technologies</span>
          <span> / </span>
          <span>{badge}</span>
        </div>
        <a
          href={`https://wa.me/${WA_NUMBER}?text=Hi, I'm interested in ${badge}`}
          className="module-cta-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Started →
        </a>
      </div>

      {/* ── HERO ── */}
      <div className="module-hero" style={{ background: heroGradient }}>
        <div className="module-hero-inner">
          <div className="module-hero-badge">{badge}</div>
          <h1 className="module-hero-title">{title}</h1>
          <p className="module-hero-sub">{subtitle}</p>
          <div className="module-hero-stats">
            {stats.map(s => (
              <div key={s.label} className="module-stat">
                <div className="module-stat-num">{s.num}</div>
                <div className="module-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FEATURE GROUPS ── */}
      <div className="module-body">
        <div className="module-feature-count">
          {groups.reduce((a, g) => a + g.features.length, 0)} features across {groups.length} categories
        </div>
        <div className="module-groups-grid">
          {groups.map(g => (
            <div key={g.title} className="feature-group-card" style={{ borderTopColor: g.color }}>
              <div className="feature-group-header">
                <span className="feature-group-icon" style={{ background: `${g.color}18` }}>{g.icon}</span>
                <span className="feature-group-title">{g.title}</span>
              </div>
              <ul className="feature-list">
                {g.features.map(f => (
                  <li key={f} className="feature-item">
                    <span className="feature-check" aria-hidden="true">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA STRIP ── */}
      <div className="module-cta-strip">
        <div className="module-cta-inner">
          <h2>{ctaText}</h2>
          <p>Talk to our team and get a demo tailored to your needs. No commitment required.</p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap", justifyContent:"center" }}>
            <button className="btn-primary" onClick={() => { navigate("home"); setTimeout(() => scrollToSection("#contact"), 400); }}>
              Contact Us →
            </button>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=Hi, I want to learn more about ${badge}`}
              className="btn-wa"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export type { FeatureGroup };
