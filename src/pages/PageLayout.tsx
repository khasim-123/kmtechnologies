import type { ReactNode } from "react";
import { PageHero, type HeroFloat } from "../components/fx/PageHero";
import type { HeroPalette, HeroVariant } from "../three/heroScene";

/** Audience theme: changes colours across the whole page (see .theme-* in themes.css). */
export type Theme = "brand" | "apps" | "students" | "mentor";

interface Props {
  badge: string;
  title: string;
  subtitle: string;
  /** Legacy prop from the previous hero; kept for compatibility, no longer rendered. */
  gradient?: string;
  eyebrow: string;
  variant?: HeroVariant;
  theme?: Theme;
  /** Photo shown in the hero; without one the 3D centrepiece is shown. */
  image?: string;
  imagePosition?: string;
  imageAlt?: string;
  floats?: HeroFloat[];
  children: ReactNode;
}

/** Each section of the site gets its own 3D centrepiece. */
const VARIANTS: Record<string, HeroVariant> = {
  Services: "knot", "App Development": "knot", "Our Work": "knot", Courses: "ring",
  Training: "ring", Students: "ring", "Final Year Projects": "ring", Mentoring: "core", Contact: "pill",
  Colleges: "pill", Pricing: "pill",
  "Our Story": "core",
};

export function PageLayout({ badge, title, subtitle, eyebrow, variant, theme = "brand", image, imagePosition, imageAlt, floats, children }: Props) {
  return (
    <div className={`pg-root theme-${theme}`}>
      <PageHero badge={badge} title={title} subtitle={subtitle} crumb={eyebrow} variant={variant ?? VARIANTS[eyebrow] ?? "knot"} palette={theme as HeroPalette}
        image={image} imagePosition={imagePosition} imageAlt={imageAlt} floats={floats}/>
      <div className="pg-body">
        {children}
      </div>
    </div>
  );
}
