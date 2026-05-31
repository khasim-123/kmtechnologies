import "./App.css";
import { useScrollReveal }    from "./hooks/useScrollReveal";
import { NavigationProvider, useNavigation } from "./context/Navigation";
import { ToastProvider }      from "./components/Toast";
import { BookingProvider }    from "./components/BookingModal";
import { ScrollProgress }     from "./components/ScrollProgress";
import { BackToTop }          from "./components/BackToTop";
import { RoleGuard }          from "./components/RoleGuard";
import { Nav }                from "./components/Nav";
import { Footer }             from "./components/Footer";
import { WhatsAppIcon }       from "./components/WhatsAppIcon";
import { Contact }            from "./components/Contact";
import { WA_NUMBER }          from "./data";
import { LandingHero }        from "./pages/landing/LandingHero";
import { AudienceCards }      from "./pages/landing/AudienceCards";
import { FeaturedWork }       from "./pages/landing/FeaturedWork";
import { WhyUs }              from "./pages/landing/WhyUs";
import { LandingCTA }         from "./pages/landing/LandingCTA";
import { EmailCaptureInline } from "./components/EmailCapture";
import { StudentsPage }       from "./pages/students/StudentsPage";
import { CollegesPage }       from "./pages/colleges/CollegesPage";
import { ServicesPage }       from "./pages/services/ServicesPage";
import { TrainingLandingPage }from "./pages/training/TrainingLandingPage";
import { PortfolioPage }      from "./pages/portfolio/PortfolioPage";
import { AboutPage }          from "./pages/about/AboutPage";
import { PricingPage }        from "./pages/pricing/PricingPage";
import { CollegeLandingPage } from "./pages/college/CollegeLandingPage";
import { CollegePage }        from "./pages/CollegePage";
import { StudentPage }        from "./pages/StudentPage";
import { TrainingPage }       from "./pages/TrainingPage";
import { CorporatePage }      from "./pages/CorporatePage";
import { PlacementPage }      from "./pages/PlacementPage";
import { AdminPage }          from "./pages/AdminPage";
import { StudentPortal }      from "./student/StudentPortal";
import { TrainerPortal }      from "./trainer/TrainerPortal";
import { AdminPortal }        from "./pages/AdminPortal";
import { TrustSection }       from "./pages/landing/TrustSection";
import { ToolsSection }       from "./pages/landing/ToolsSection";
import { SkillAssessment }    from "./tools/SkillAssessment";
import { CostEstimator }      from "./tools/CostEstimator";
import { RoiCalculator }      from "./tools/RoiCalculator";
import { CRMPortal }          from "./crm/CRMPortal";
import { ToolPage }           from "./pages/tools/ToolPage";

const WA_FLOAT = (
  <a href={`https://wa.me/${WA_NUMBER}?text=Hi!`} className="wa-btn" target="_blank"
     rel="noopener noreferrer" aria-label="Chat on WhatsApp">
    <WhatsAppIcon size={24}/><span className="wa-tooltip">Chat on WhatsApp</span>
  </a>
);

function LandingPage() {
  useScrollReveal();
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <ScrollProgress/><Nav/>
      <main id="main-content" aria-label="Page content">
        <LandingHero/>
        <AudienceCards/>
        <ToolsSection/>
        <FeaturedWork/>
        <TrustSection/>
        <WhyUs/>
        <section style={{ padding:"56px 0", background:"var(--bg)", width:"100vw", left:"50%", marginLeft:"-50vw", position:"relative", boxSizing:"border-box" }}>
          <div style={{ padding:"0 5%", display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
            <EmailCaptureInline context="student"/>
            <EmailCaptureInline context="college"/>
            <EmailCaptureInline context="client"/>
          </div>
        </section>
        <LandingCTA/>
        <Contact/>
      </main>
      <Footer/>{WA_FLOAT}<BackToTop/>
    </>
  );
}

function DedicatedPage({ children }: { children: React.ReactNode }) {
  useScrollReveal();
  return (
    <>
      <ScrollProgress/><Nav/>{children}<Contact/><Footer/><BackToTop/>{WA_FLOAT}
    </>
  );
}

function AppRouter() {
  const { page } = useNavigation();

  if (page === "student-portal") return <StudentPortal/>;
  if (page === "trainer-portal") return <RoleGuard roles={["Faculty","Admin","CollegeAdmin"]}><TrainerPortal/></RoleGuard>;
  if (page === "admin-portal")   return <RoleGuard roles={["Admin"]}><AdminPortal/></RoleGuard>;

  if (page === "page-students")  return <DedicatedPage><StudentsPage/></DedicatedPage>;
  if (page === "page-colleges")  return <DedicatedPage><CollegesPage/></DedicatedPage>;
  if (page === "page-clients")   return <DedicatedPage><ServicesPage/></DedicatedPage>;
  if (page === "page-services")  return <DedicatedPage><ServicesPage/></DedicatedPage>;
  if (page === "page-training")  return <DedicatedPage><TrainingLandingPage/></DedicatedPage>;
  if (page === "page-portfolio") return <DedicatedPage><PortfolioPage/></DedicatedPage>;
  if (page === "page-about")     return <DedicatedPage><AboutPage/></DedicatedPage>;
  if (page === "page-pricing")   return <DedicatedPage><PricingPage/></DedicatedPage>;
  if (page === "page-college")    return <DedicatedPage><CollegeLandingPage/></DedicatedPage>;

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
  if (page === "page-roi")        return (
    <DedicatedPage>
      <ToolPage title="Placement ROI Calculator" sub="See the projected impact of KM Technologies training on your college's placement outcomes." back="page-colleges">
        <RoiCalculator/>
      </ToolPage>
    </DedicatedPage>
  );
  if (page === "page-crm")        return <RoleGuard roles={["Faculty","Admin","CollegeAdmin"]}><CRMPortal/></RoleGuard>;

  const SHOWCASE: Partial<Record<typeof page, React.ReactNode>> = {
    college: <CollegePage/>, student: <StudentPage/>, training: <TrainingPage/>,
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
