import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useNavigation, type Page } from "../../context/Navigation";
import type { HeroPalette, HeroVariant } from "../../three/heroScene";
import { Hero3D } from "./Hero3D";
import { SplitWords } from "./SplitWords";

/** A small glass card that floats over the hero photo. */
export interface HeroFloat { icon: LucideIcon; title: string; sub: string }

/** "Real projects. Measurable results." → gradient on the last sentence; otherwise on the last two words. */
function titleParts(title: string) {
  const cut = title.trimEnd().slice(0, -1).lastIndexOf(". ");
  if (cut > 0) return [title.slice(0, cut + 1), { text: title.slice(cut + 2), className: "xgrad-text" }];
  const words = title.split(" ");
  if (words.length < 3) return [{ text: title, className: "xgrad-text" }];
  return [words.slice(0, -2).join(" "), { text: words.slice(-2).join(" "), className: "xgrad-text" }];
}

/**
 * Dark, cinematic page hero, matching the home-page slider.
 * With `image` it shows a framed photo that wipes in and slowly zooms,
 * with optional floating glass cards; without one it shows the 3D centrepiece.
 */
export function PageHero({ badge, title, subtitle, crumb, back = "home", backLabel = "Home", variant = "knot", palette = "brand",
  image, imagePosition = "center", imageAlt = "", floats = [], children }: {
  badge?: string; title: string; subtitle: string; crumb: string; back?: Page; backLabel?: string; variant?: HeroVariant; palette?: HeroPalette;
  image?: string; imagePosition?: string; imageAlt?: string; floats?: HeroFloat[]; children?: ReactNode;
}) {
  const { navigate } = useNavigation();
  return (
    <section className={`xph xph-dark${image ? " xph-has-photo" : ""}`} aria-labelledby="page-title">
      <div className="xph-bg" aria-hidden="true">
        <div className="xhs-grid"/>
        <div className="xhs-noise"/>
      </div>
      <div className="xph-inner">
        <div className="xph-copy">
          <nav className="xcrumb xhero-in" aria-label="Breadcrumb" style={{ "--d": "0s" } as React.CSSProperties}>
            <button onClick={() => navigate(back)}><ArrowLeft size={14}/>{backLabel}</button>
            <ChevronRight size={13} aria-hidden="true"/>
            <span aria-current="page">{crumb}</span>
          </nav>
          {badge && <span className="xeyebrow xhero-in" style={{ "--d": ".08s" } as React.CSSProperties}>{badge}</span>}
          <SplitWords as="h1" id="page-title" className="xph-title" instant delay={0.15} parts={titleParts(title)}/>
          <p className="xph-sub xhero-in" style={{ "--d": ".5s" } as React.CSSProperties}>{subtitle}</p>
          {children && <div className="xph-extra xhero-in" style={{ "--d": ".62s" } as React.CSSProperties}>{children}</div>}
        </div>
        {image ? (
          <div className="xph-visual">
            <figure className="xph-frame">
              <div className="xph-img"><img src={image} alt={imageAlt} style={{ objectPosition: imagePosition }} fetchPriority="high"/></div>
            </figure>
            {floats.map(({ icon: Icon, title: t, sub }, k) => (
              <div key={t} className={`xph-float xph-float-${k}`} style={{ "--k": k } as React.CSSProperties}>
                <span className="xph-float-ico"><Icon size={16}/></span>
                <span><b>{t}</b><small>{sub}</small></span>
              </div>
            ))}
          </div>
        ) : (
          <div className="xph-stage"><Hero3D variant={variant} palette={palette}/></div>
        )}
      </div>
    </section>
  );
}
