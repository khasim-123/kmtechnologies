// One place for every page's URL and search-engine details.
// Used by the app (navigation, <title>, meta tags) and by the build
// (pre-rendered HTML per page + sitemap.xml) — see vite.config.ts.

export const SITE_URL = "https://kmtechnologies.dpdns.org";
export const SITE_NAME = "KM Technologies";

export type Page =
  | "home"
  | "page-services"  | "page-training"  | "page-portfolio"
  | "page-about"     | "page-pricing"
  | "page-students"  | "page-clients"   | "page-projects" | "page-mentoring" | "page-contact"
  | "page-skill-test"| "page-estimator" | "page-crm"
  | "student" | "training" | "corporate" | "placement" | "admin"
  | "student-portal" | "trainer-portal" | "admin-portal";

export interface RouteInfo {
  path: string;
  title: string;
  description: string;
  /** Listed in sitemap.xml and pre-rendered as its own HTML file.
   *  A new one also needs a matching rewrite in vercel.json. */
  sitemap?: boolean;
  priority?: number;
  /** Ask search engines not to index (portals, demos, hidden pages). */
  noindex?: boolean;
  /** Canonical path when this page duplicates another. */
  canonical?: string;
}

const DEFAULT_DESC =
  "KM Technologies builds web apps and Android & iOS apps from Markapur, Andhra Pradesh, and helps students with final year projects, 1:1 mentorship, group classes and software coaching.";

export const ROUTES: Record<Page, RouteInfo> = {
  "home": {
    path: "/", sitemap: true, priority: 1.0,
    title: "KM Technologies | App Development, Final Year Projects & Mentoring in Markapur",
    description: DEFAULT_DESC,
  },
  "page-services": {
    path: "/app-development", sitemap: true, priority: 0.9,
    title: "App Development Company in Markapur, Andhra Pradesh | Web, Android & iOS Apps | KM Technologies",
    description: "KM Technologies designs and builds web applications and Android & iOS apps for businesses across India from Markapur, tested before launch and published to the Play Store and App Store.",
  },
  "page-projects": {
    path: "/final-year-projects", sitemap: true, priority: 0.9,
    title: "Final Year Projects in Markapur & Online | B.Tech, M.Tech, MCA, BCA | KM Technologies",
    description: "Final year project support for B.Tech, M.Tech, MCA and BCA students in Markapur and online across India: from idea to working project, with report, PPT and mock viva guidance.",
  },
  "page-mentoring": {
    path: "/mentoring", sitemap: true, priority: 0.8,
    title: "1:1 Software Mentoring & Group Classes in Markapur & Online | KM Technologies",
    description: "Live 1:1 mentoring, group classes and software coaching with real code reviews from working developers at KM Technologies, Markapur.",
  },
  "page-training": {
    path: "/courses", sitemap: true, priority: 0.8,
    title: "Software Development Courses in Markapur & Online | KM Technologies",
    description: "Project-based software development courses in small batches, with career coaching, from KM Technologies in Markapur.",
  },
  "page-about": {
    path: "/about", sitemap: true, priority: 0.6,
    title: "About KM Technologies | Software Company in Markapur",
    description: "KM Technologies is a software company in Markapur, Andhra Pradesh, that builds apps for businesses and mentors students. Build · Mentor · Deliver.",
  },
  "page-contact": {
    path: "/contact", sitemap: true, priority: 0.7,
    title: "Contact KM Technologies | Call or WhatsApp +91 78158 55787",
    description: "Get a free consultation for your app or final year project. Call or WhatsApp KM Technologies, Markapur, on +91 78158 55787.",
  },
  "page-pricing":    { path: "/pricing",        title: "Pricing | KM Technologies",       description: DEFAULT_DESC },
  "page-students":   { path: "/students",       title: "For Students | KM Technologies",  description: DEFAULT_DESC },
  "page-skill-test": { path: "/career-assessment", title: "Career Assessment | KM Technologies", description: DEFAULT_DESC },
  "page-estimator":  { path: "/cost-estimator", title: "Software Cost Estimator | KM Technologies", description: DEFAULT_DESC },
  "page-clients":    { path: "/clients",        title: "App Development | KM Technologies", description: DEFAULT_DESC, canonical: "/app-development" },
  "page-portfolio":  { path: "/portfolio",      title: "Portfolio | KM Technologies",     description: DEFAULT_DESC, noindex: true },
  "page-crm":        { path: "/crm",            title: "CRM | KM Technologies",           description: DEFAULT_DESC, noindex: true },
  "student-portal":  { path: "/student-portal", title: "Student Portal | KM Technologies", description: DEFAULT_DESC, noindex: true },
  "trainer-portal":  { path: "/trainer-portal", title: "Trainer Portal | KM Technologies", description: DEFAULT_DESC, noindex: true },
  "admin-portal":    { path: "/admin-portal",   title: "Admin | KM Technologies",         description: DEFAULT_DESC, noindex: true },
  "student":   { path: "/demo/student",   title: "Demo | KM Technologies", description: DEFAULT_DESC, noindex: true },
  "training":  { path: "/demo/training",  title: "Demo | KM Technologies", description: DEFAULT_DESC, noindex: true },
  "corporate": { path: "/demo/corporate", title: "Demo | KM Technologies", description: DEFAULT_DESC, noindex: true },
  "placement": { path: "/demo/placement", title: "Demo | KM Technologies", description: DEFAULT_DESC, noindex: true },
  "admin":     { path: "/demo/admin",     title: "Demo | KM Technologies", description: DEFAULT_DESC, noindex: true },
};

export const pathFor = (page: Page) => ROUTES[page].path;

const norm = (p: string) => (p.replace(/\/+$/, "").replace(/\.html$/, "") || "/").toLowerCase();

export function pageFromPath(pathname: string): Page {
  const p = norm(pathname);
  for (const [page, info] of Object.entries(ROUTES) as [Page, RouteInfo][]) {
    if (info.path === p) return page;
  }
  return "home";
}

export const canonicalUrl = (page: Page) => SITE_URL + (ROUTES[page].canonical ?? ROUTES[page].path);

/**
 * Props for a real <a href> that still navigates in-app on a plain click,
 * so search engines can follow the link and ctrl/middle-click opens a new tab.
 */
export function linkProps(to: Page, onGo: () => void) {
  return {
    href: pathFor(to),
    onClick: (e: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; preventDefault(): void }) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      onGo();
    },
  };
}
