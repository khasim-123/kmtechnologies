import type { ReactNode } from "react";
import { PageHero } from "../../components/fx/PageHero";
import type { Page } from "../../context/Navigation";

interface Props { title: string; sub: string; children: ReactNode; back?: Page; }

export function ToolPage({ title, sub, children, back = "home" }: Props) {
  return (
    <div className="tool-page-root">
      <PageHero badge="Free interactive tool" title={title} subtitle={sub} crumb={title} back={back}
                backLabel={back === "home" ? "Home" : "Back"} variant="ring"/>
      <div className="tool-page-body">
        <div className="xtool-shell" data-reveal="up">{children}</div>
      </div>
    </div>
  );
}
