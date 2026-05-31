import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigation } from "../context/Navigation";

interface Props {
  badge: string;
  title: string;
  subtitle: string;
  gradient: string;
  eyebrow: string;
  children: ReactNode;
}

export function PageLayout({ badge, title, subtitle, gradient, eyebrow, children }: Props) {
  const { navigate } = useNavigation();

  return (
    <div className="pg-root">
      {/* Breadcrumb */}
      <div className="pg-breadcrumb">
        <button className="pg-back-btn" onClick={() => navigate("home")}>
          <ArrowLeft size={16}/> Back to Home
        </button>
        <span className="pg-crumb-sep">/</span>
        <span className="pg-crumb-current">{eyebrow}</span>
      </div>

      {/* Hero */}
      <div className="pg-hero" style={{ background: gradient }}>
        <div className="pg-hero-inner">
          <div className="pg-hero-badge">{badge}</div>
          <h1 className="pg-hero-title">{title}</h1>
          <p className="pg-hero-sub">{subtitle}</p>
        </div>
      </div>

      {/* Content */}
      <div className="pg-body">
        {children}
      </div>
    </div>
  );
}
