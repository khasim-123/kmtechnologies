import "./App.css";
import "./styles/redesign.css";
import "./styles/motion.css";
import "./styles/themes.css";
import "./styles/premium.css";
import "./styles/mobile.css";
import { useScrollMotion }    from "./hooks/useScrollMotion";
import { Cursor }             from "./components/fx/Cursor";
import { Preloader }          from "./components/fx/Preloader";
import { PageCurtain }        from "./components/fx/PageCurtain";
import { ScrollBand }         from "./pages/landing/ScrollBand";
import { useInteractions }    from "./hooks/useInteractions";
import { useScrollReveal }    from "./hooks/useScrollReveal";
import { NavigationProvider, useNavigation } from "./context/Navigation";
import { ToastProvider }      from "./components/Toast";
import { BookingProvider }    from "./components/BookingModal";
import { ScrollProgress }     from "./components/ScrollProgress";
import { BackToTop }          from "./components/BackToTop";
import { MobileBar }          from "./components/MobileBar";
import { RoleGuard }          from "./components/RoleGuard";
import { Nav }                from "./components/Nav";
import { Footer }             from "./components/Footer";
import { WhatsAppIcon }       from "./components/WhatsAppIcon";
import { Contact }            from "./components/Contact";
import { WA_NUMBER }          from "./data";
import { HeroSlider }         from "./pages/landing/HeroSlider";
import { ServicesOverview }   from "./pages/landing/ServicesOverview";
import { FinalYearProjects }  from "./pages/landing/FinalYearProjects";
import { Mentoring }          from "./pages/landing/Mentoring";
import { LandingCTA }         from "./pages/landing/LandingCTA";
import { StudentsPage }       from "./pages/students/StudentsPage";
import { FinalYearProjectsPage } from "./pages/projects/FinalYearProjectsPage";
import { MentoringPage }      from "./pages/mentoring/MentoringPage";
import { ContactPage }        from "./pages/contact/ContactPage";
import { ServicesPage }       from "./pages/services/ServicesPage";
import { TrainingLandingPage }from "./pages/training/TrainingLandingPage";
import { PortfolioPage }      from "./pages/portfolio/PortfolioPage";
import { AboutPage }          from "./pages/about/AboutPage";
import { PricingPage }        from "./pages/pricing/PricingPage";
import { StudentPage }        from "./pages/StudentPage";
import { TrainingPage }       from "./pages/TrainingPage";
import { CorporatePage }      from "./pages/CorporatePage";
import { PlacementPage }      from "./pages/PlacementPage";
import { AdminPage }          from "./pages/AdminPage";
import { StudentPortal }      from "./student/StudentPortal";
import { TrainerPortal }      from "./trainer/TrainerPortal";
import { TrustSection }       from "./pages/landing/TrustSection";
import { AppDevelopment }     from "./pages/landing/AppDevelopment";
import { SkillAssessment }    from "./tools/SkillAssessment";
import { CostEstimator }      from "./tools/CostEstimator";
import { CRMPortal }          from "./crm/CRMPortal";
import { ToolPage }           from "./pages/tools/ToolPage";
import { lazy, Suspense }     from "react";

// The admin panel loads only when someone opens /admin-portal, so the public site stays light.
const AdminApp = lazy(() => import("./adminpanel/AdminApp"));

const WA_FLOAT = (
  <>
    <a href={`https://wa.me/${WA_NUMBER}?text=Hi!`} className="wa-btn" target="_blank"
       rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <WhatsAppIcon size={24}/><span className="wa-tooltip">Chat on WhatsApp</span>
    </a>
    <MobileBar/>
  </>
);

function LandingPage() {
  useScrollReveal();
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <ScrollProgress/><Nav/>
      <main id="main-content" aria-label="Page content">
        <HeroSlider/>
        <ServicesOverview/>
        <ScrollBand/>
        <AppDevelopment/>
        <FinalYearProjects/>
        <Mentoring/>
        <TrustSection/>
        <LandingCTA/>
        <Contact/>
      </main>
      <Footer/>{WA_FLOAT}<BackToTop/>
    </>
  );
}

function DedicatedPage({ children, contact = true }: { children: React.ReactNode; contact?: boolean }) {
  useScrollReveal();
  return (
    <>
      <ScrollProgress/><Nav/>{children}{contact && <Contact/>}<Footer/><BackToTop/>{WA_FLOAT}
    </>
  );
}

function AppRouter() {
  const { page } = useNavigation();
  useInteractions();
  useScrollMotion(page);
  const marketing = !page.endsWith("-portal") && page !== "page-crm";
  return (
    <>
      <div className="xpage" key={page}><Routes page={page}/></div>
      {marketing && <><Cursor/><PageCurtain page={page}/><Preloader/></>}
    </>
  );
}

function Routes({ page }: { page: ReturnType<typeof useNavigation>["page"] }) {

  if (page === "student-portal") return <StudentPortal/>;
  if (page === "trainer-portal") return <RoleGuard roles={["Faculty","Admin","CollegeAdmin"]}><TrainerPortal/></RoleGuard>;
  if (page === "admin-portal")   return <Suspense fallback={null}><AdminApp/></Suspense>;

  if (page === "page-contact")   return <DedicatedPage contact={false}><ContactPage/></DedicatedPage>;
  if (page === "page-mentoring") return <DedicatedPage><MentoringPage/></DedicatedPage>;
  if (page === "page-projects")  return <DedicatedPage><FinalYearProjectsPage/></DedicatedPage>;
  if (page === "page-students")  return <DedicatedPage><StudentsPage/></DedicatedPage>;
  if (page === "page-clients")   return <DedicatedPage><ServicesPage/></DedicatedPage>;
  if (page === "page-services")  return <DedicatedPage><ServicesPage/></DedicatedPage>;
  if (page === "page-training")  return <DedicatedPage><TrainingLandingPage/></DedicatedPage>;
  if (page === "page-portfolio") return <DedicatedPage><PortfolioPage/></DedicatedPage>;
  if (page === "page-about")     return <DedicatedPage><AboutPage/></DedicatedPage>;
  if (page === "page-pricing")   return <DedicatedPage><PricingPage/></DedicatedPage>;

  if (page === "page-skill-test") return (
    <DedicatedPage>
      <ToolPage title="AI Career Assessment" sub="Answer 6 questions and get a personalised course recommendation with your placement readiness score.">
        <SkillAssessment/>
      </ToolPage>
    </DedicatedPage>
  );
  if (page === "page-estimator")  return (
    <DedicatedPage>
      <ToolPage title="Software Cost Estimator" sub="Select your project type and features for an instant cost estimate — no calls needed.">
        <CostEstimator/>
      </ToolPage>
    </DedicatedPage>
  );
  if (page === "page-crm")        return <RoleGuard roles={["Faculty","Admin","CollegeAdmin"]}><CRMPortal/></RoleGuard>;

  const SHOWCASE: Partial<Record<typeof page, React.ReactNode>> = {
    student: <StudentPage/>, training: <TrainingPage/>,
    corporate: <CorporatePage/>, placement: <PlacementPage/>, admin: <AdminPage/>,
  };
  if (page !== "home" && SHOWCASE[page]) {
    return (<><ScrollProgress/><Nav/>{SHOWCASE[page]}<BackToTop/></>);
  }

  return <LandingPage/>;
}

export default function App() {
  return (
    <NavigationProvider>
      <BookingProvider>
        <ToastProvider>
          <AppRouter/>
        </ToastProvider>
      </BookingProvider>
    </NavigationProvider>
  );
}
