import { ArrowRight, Smartphone, Apple, Globe, Server, Store, LayoutDashboard, ShieldCheck, BadgeCheck, LifeBuoy, Users, Bell, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useBooking } from "../../components/BookingModal";
import { useNavigation } from "../../context/Navigation";
import { SplitWords } from "../../components/fx/SplitWords";
import { AppShowcase } from "../../components/fx/AppShowcase";
import { LiveApps } from "../../components/fx/LiveApps";

const CAPABILITIES = [
  { icon: Smartphone, label: "Android apps" },
  { icon: Apple, label: "iOS apps" },
  { icon: Globe, label: "Websites & web apps" },
  { icon: LayoutDashboard, label: "Admin panels & dashboards" },
  { icon: Server, label: "Backend & APIs" },
  { icon: Store, label: "Play Store & App Store publishing" },
];
const PROMISES = [
  { icon: ShieldCheck, text: "NDA on every project" },
  { icon: Users, text: "Senior developers only" },
  { icon: BadgeCheck, text: "Dedicated QA testing" },
  { icon: LifeBuoy, text: "3 months free support" },
];

export function AppDevelopment() {
  const { open } = useBooking();
  const { navigate } = useNavigation();
  return (
    <section className="xsec xsec-dark theme-apps" id="app-development" aria-labelledby="app-title">
      <div className="xsec-aurora" aria-hidden="true"/>
      <div className="xwrap">
        <div className="xai-top">
          <header className="xhead">
            <span className="xeyebrow" data-reveal>Web &amp; mobile app development</span>
            <SplitWords id="app-title" className="xtitle" parts={["One codebase,", { text: "Android & iOS.", className: "xgrad-text" }]}/>
            <p className="xlead" data-reveal style={{ "--rd": ".2s" } as React.CSSProperties}>
              We design and build fast, reliable apps for your business — the mobile app, the web app and the admin panel behind them — then publish to the stores and keep supporting you after launch.
            </p>
            <ul className="xcaps" data-stagger aria-label="What we build">
              {CAPABILITIES.map(({ icon: Icon, label }) => <li key={label} data-reveal><Icon size={15}/>{label}</li>)}
            </ul>
            <div className="xactions" data-reveal style={{ "--rd": ".3s" } as React.CSSProperties}>
              <button className="xbtn xbtn-primary" data-magnetic onClick={() => open("quote")}>Get a Free App Quote<ArrowRight size={16}/></button>
              <button className="xbtn xbtn-ghost" data-magnetic onClick={() => navigate("page-services")}>How we build apps</button>
            </div>
          </header>

          <div className="xdevices" data-reveal="scale" role="img" aria-label="Illustration of a mobile app and its web dashboard">
            <div className="xbrowser" data-scroll aria-hidden="true">
              <div className="xchat-bar"><i/><i/><i/><span>admin.yourapp.com</span></div>
              <div className="xbrowser-body">
                <div className="xbrowser-side"><b/><i/><i/><i/><i/></div>
                <div className="xbrowser-main">
                  <div className="xbrowser-kpis"><span><small>Orders</small>1,284</span><span><small>Users</small>8.2k</span><span><small>Rating</small>4.8★</span></div>
                  <div className="xbrowser-chart">{[38, 52, 44, 66, 58, 74, 88].map((h, i) => <i key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties}/>)}</div>
                </div>
              </div>
            </div>

            <div className="xphone" data-scroll aria-hidden="true">
              <div className="xphone-notch"/>
              <div className="xphone-screen">
                <div className="xphone-top"><span>Hi, Priya 👋</span><Bell size={14}/></div>
                <div className="xphone-hero"><small>Today's orders</small><b>₹ 24,580</b><span className="xphone-up">+18%</span></div>
                <ul className="xphone-list">
                  {["Order #2048 placed", "Payment received", "Out for delivery"].map((t, i) => (
                    <li key={t} style={{ "--i": i } as React.CSSProperties}><span className="xphone-ico">{i === 2 ? <ShoppingBag size={12}/> : <CheckCircle2 size={12}/>}</span>{t}</li>
                  ))}
                </ul>
                <div className="xphone-nav"><i className="on"/><i/><i/><i/></div>
              </div>
            </div>
            <span className="xstore xstore-a" aria-hidden="true"><Smartphone size={13}/>Google Play</span>
            <span className="xstore xstore-b" aria-hidden="true"><Apple size={13}/>App Store</span>
          </div>
        </div>

        <header className="xhead xhead-center xsc-head">
          <span className="xeyebrow" data-reveal>What we can build</span>
          <SplitWords className="xtitle" parts={["Real business apps,", { text: "built to scale.", className: "xgrad-text" }]}/>
        </header>
        <AppShowcase/>

        <LiveApps limit={3} showAllLink/>

        <ul className="xpromises" data-stagger aria-label="Included in every project">
          {PROMISES.map(({ icon: Icon, text }) => <li key={text} data-reveal="up"><Icon size={16}/>{text}</li>)}
        </ul>
      </div>
    </section>
  );
}
