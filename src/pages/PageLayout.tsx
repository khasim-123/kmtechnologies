import type { ReactNode } from "react";
import { PageHero } from "../components/fx/PageHero";
import type { HeroVariant } from "../three/heroScene";

interface Props {
  badge: string;
  title: string;
  subtitle: string;
  /** Legacy prop from the previous hero; kept for compatibility, no longer rendered. */
  gradient?: string;
  eyebrow: string;
  variant?: HeroVariant;
  children: ReactNode;
}

/** Each section of the site gets its own 3D centrepiece. */
const VARIANTS: Record<string, HeroVariant> = {
  Services: "knot", "App Development": "knot", "Our Work": "knot", Courses: "ring",
  Training: "ring", Students: "ring", "Final Year Projects": "ring", Mentoring: "core", Contact: "pill",
  Colleges: "pill", Pricing: "pill",
  "Our Story": "core",
};

export function PageLayout({ badge, title, subtitle, eyebrow, variant, children }: Props) {
  return (
    <div className="pg-root">
      <PageHero badge={badge} title={title} subtitle={subtitle} crumb={eyebrow} variant={variant ?? VARIANTS[eyebrow] ?? "knot"}/>
      <div className="pg-body">
        {children}
      </div>
    </div>
  );
}
