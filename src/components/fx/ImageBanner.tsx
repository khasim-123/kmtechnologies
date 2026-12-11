import type { ReactNode } from "react";

/** Full-width image banner: wipes in on scroll, then drifts slowly (Ken Burns) with scroll parallax. */
export function ImageBanner({ src, kicker, title, children, position = "center", note }: {
  src: string; kicker: string; title: ReactNode; children?: ReactNode; position?: string; note?: string;
}) {
  return (
    <figure className="xib" data-reveal data-scroll>
      <div className="xib-media"><img src={src} alt="" loading="lazy" style={{ objectPosition: position }}/></div>
      <div className="xib-shade" aria-hidden="true"/>
      <figcaption className="xib-cap">
        <span className="xib-kicker"><span className="xchip-dot"/>{kicker}</span>
        <b className="xib-title">{title}</b>
        {children && <div className="xib-extra">{children}</div>}
      </figcaption>
      {note && <span className="xib-note">{note}</span>}
    </figure>
  );
}
