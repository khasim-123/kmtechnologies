import { createContext, useContext, useState, type ReactNode } from "react";

export type Page =
  | "home"
  | "page-services"  | "page-training"  | "page-portfolio"
  | "page-about"     | "page-pricing"   | "page-college"
  | "page-students"  | "page-colleges"  | "page-clients"
  | "page-skill-test"| "page-estimator" | "page-roi"    | "page-crm"
  | "college" | "student" | "training" | "corporate" | "placement" | "admin"
  | "student-portal" | "trainer-portal" | "admin-portal";

interface NavCtx { page: Page; navigate: (to: Page) => void; }

const NavContext = createContext<NavCtx>({ page: "home", navigate: () => {} });

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>("home");
  const navigate = (to: Page) => { setPage(to); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <NavContext.Provider value={{ page, navigate }}>{children}</NavContext.Provider>;
}

export const useNavigation = () => useContext(NavContext);
