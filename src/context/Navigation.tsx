import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ROUTES, canonicalUrl, pageFromPath, pathFor, type Page } from "../data/routes";

export type { Page };

interface NavCtx { page: Page; navigate: (to: Page) => void; }

const NavContext = createContext<NavCtx>({ page: "home", navigate: () => {} });

function setMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keep <title>, description, canonical and social tags in step with the page. */
function applySeo(page: Page) {
  const r = ROUTES[page];
  const url = canonicalUrl(page);
  document.title = r.title;
  setMeta('meta[name="description"]', "content", r.description);
  setMeta('link[rel="canonical"]', "href", url);
  setMeta('meta[property="og:url"]', "content", url);
  setMeta('meta[property="og:title"]', "content", r.title);
  setMeta('meta[property="og:description"]', "content", r.description);
  setMeta('meta[name="twitter:title"]', "content", r.title);
  setMeta('meta[name="twitter:description"]', "content", r.description);
  let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (r.noindex) {
    if (!robots) { robots = document.createElement("meta"); robots.name = "robots"; document.head.appendChild(robots); }
    robots.content = "noindex, nofollow";
  } else robots?.remove();
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>(() => pageFromPath(window.location.pathname));

  // Browser back / forward buttons.
  useEffect(() => {
    const onPop = () => setPage(pageFromPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => { applySeo(page); }, [page]);

  const navigate = (to: Page) => {
    const path = pathFor(to);
    if (window.location.pathname !== path) window.history.pushState(null, "", path);
    setPage(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return <NavContext.Provider value={{ page, navigate }}>{children}</NavContext.Provider>;
}

export const useNavigation = () => useContext(NavContext);

