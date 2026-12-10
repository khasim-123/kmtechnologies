import type { ReactNode } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useNavigation, type Page } from "../../context/Navigation";
import type { HeroVariant } from "../../three/heroScene";
import { Hero3D } from "./Hero3D";
import { SplitWords } from "./SplitWords";

/** "Real projects. Measurable results." → gradient on the last sentence; otherwise on the last two words. */
function titleParts(title: string) {
  const cut = title.trimEnd().slice(0, -1).lastIndexOf(". ");
  if (cut > 0) return [title.slice(0, cut + 1), { text: title.slice(cut + 2), className: "xgrad-text" }];
  const words = title.split(" ");
  if (words.length < 3) return [{ text: title, className: "xgrad-text" }];
  return [words.slice(0, -2).join(" "), { text: words.slice(-2).join(" "), className: "xgrad-text" }];
}

export function PageHero({ badge, title, subtitle, crumb, back = "home", backLabel = "Home", variant = "knot", children }: {
  badge?: string; title: string; subtitle: string; crumb: string; back?: Page; backLabel?: string; variant?: HeroVariant; children?: ReactNode;
}) {
  const { navigate } = useNavigation();
  return (
    <section className="xph" aria-labelledby="page-title">
      <div className="xhero-bg" aria-hidden="true">
        <div className="xhero-grid"/>
        <div className="xblob xblob-a"/><div className="xblob xblob-b"/>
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
        <div className="xph-stage"><Hero3D variant={variant}/></div>
      </div>
    </section>
  );
}
