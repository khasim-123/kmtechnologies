import { ArrowRight, Apple, Globe, Play } from "lucide-react";
import { LIVE_APPS, type LiveApp } from "../../data/liveApps";
import { useNavigation } from "../../context/Navigation";
import { SplitWords } from "./SplitWords";

/** Every image dropped into src/assets/apps/, keyed by file name. */
const APP_FILES = import.meta.glob<string>("../../assets/apps/*.{png,jpg,jpeg,webp,svg}", { eager: true, query: "?url", import: "default" });
const file = (name?: string) => (name ? APP_FILES[`../../assets/apps/${name}`] : undefined);

/** Sample placeholders are never shown; the section appears once a real app is added. */
const VISIBLE_APPS = LIVE_APPS.filter(a => !a.sample);

function StoreLink({ href, sample, icon, small, label }: { href: string; sample?: boolean; icon: React.ReactNode; small: string; label: string }) {
  const inner = <>{icon}<span><small>{small}</small><b>{label}</b></span></>;
  return sample
    ? <span className="xla-store" aria-disabled="true">{inner}</span>
    : <a className="xla-store" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>{inner}</a>;
}

function AppCard({ app, i }: { app: LiveApp; i: number }) {
  const icon = file(app.icon);
  const shot = file(app.screenshot);
  const initials = app.name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <article className="xla-card" data-reveal="up" data-tilt style={{ "--app": app.color ?? "var(--x-blue-2)", "--i": i } as React.CSSProperties}>
      {app.sample && <span className="xla-sample">Sample · local preview only</span>}
      <div className="xla-media" aria-hidden="true">
        <div className="xla-phone">
          <div className="xla-notch"/>
          {shot ? <img src={shot} alt="" loading="lazy"/> : (
            <div className="xla-mock">
              <div className="xla-mock-top">{icon ? <img src={icon} alt=""/> : <i>{initials}</i>}<b>{app.name}</b></div>
              <div className="xla-mock-hero"/>
              <div className="xla-mock-row"/><div className="xla-mock-row"/><div className="xla-mock-row short"/>
              <div className="xla-mock-nav"><i className="on"/><i/><i/><i/></div>
            </div>
          )}
        </div>
      </div>
      <div className="xla-body">
        <div className="xla-id">
          <span className="xla-icon">{icon ? <img src={icon} alt=""/> : initials}</span>
          <span><h3>{app.name}</h3><small>{app.category}</small></span>
        </div>
        <p>{app.description}</p>
        {app.client && <p className="xla-client">Built for <b>{app.client}</b></p>}
        {app.tags && <ul className="xla-tags">{app.tags.slice(0, 3).map(t => <li key={t}>{t}</li>)}</ul>}
        <div className="xla-stores">
          {app.playStore && <StoreLink href={app.playStore} sample={app.sample} icon={<Play size={16}/>} small="Available on" label="Google Play"/>}
          {app.appStore && <StoreLink href={app.appStore} sample={app.sample} icon={<Apple size={16}/>} small="Download on" label="App Store"/>}
          {app.website && <StoreLink href={app.website} sample={app.sample} icon={<Globe size={16}/>} small="Open" label="Website"/>}
        </div>
      </div>
    </article>
  );
}

/**
 * "Live on the stores": published apps from src/data/liveApps.ts.
 * Renders nothing when there are no apps to show, so the live site never shows an empty section.
 */
export function LiveApps({ limit, showAllLink = false, className = "" }: { limit?: number; showAllLink?: boolean; className?: string }) {
  const { navigate } = useNavigation();
  if (VISIBLE_APPS.length === 0) return null;
  const apps = limit ? VISIBLE_APPS.slice(0, limit) : VISIBLE_APPS;
  return (
    <div className={`xla ${className}`} id="live-apps">
      <header className="xhead xhead-center xla-head">
        <span className="xeyebrow" data-reveal>Live on the stores</span>
        <SplitWords className="xtitle" parts={["Apps we've built,", { text: "live on the stores.", className: "xgrad-text" }]}/>
        <p className="xlead" data-reveal>Real apps we designed, built and published for our clients. Open any one in the store to try it yourself.</p>
      </header>
      <div className="xla-grid" data-stagger>
        {apps.map((a, i) => <AppCard key={`${a.name}-${i}`} app={a} i={i}/>)}
      </div>
      {showAllLink && VISIBLE_APPS.length > apps.length && (
        <div className="xla-more" data-reveal>
          <button className="xbtn xbtn-ghost" data-magnetic onClick={() => navigate("page-services")}>See all our apps<ArrowRight size={16}/></button>
        </div>
      )}
    </div>
  );
}
