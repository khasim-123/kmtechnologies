import { useEffect, useRef, useState } from "react";
import type { HeroPalette, HeroVariant } from "../../three/heroScene";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/** Lazily loads three.js and mounts the hero scene; shows a CSS orb until ready or if WebGL is unavailable. */
export function Hero3D({ variant = "core", palette = "brand", className = "" }: { variant?: HeroVariant; palette?: HeroPalette; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current, canvas = canvasRef.current;
    if (!host || !canvas || !hasWebGL()) return;
    let disposed = false;
    let handle: { dispose: () => void } | undefined;
    import("../../three/heroScene").then(({ createHeroScene }) => {
      if (disposed) return;
      handle = createHeroScene(canvas, host, variant, palette);
      requestAnimationFrame(() => !disposed && setReady(true));
    }).catch(() => { /* keep CSS fallback */ });
    return () => { disposed = true; handle?.dispose(); };
  }, [variant, palette]);

  return (
    <div ref={hostRef} className={`x3d x3d-${variant}${ready ? " is-ready" : ""} ${className}`} aria-hidden="true">
      <div className="x3d-halo"/>
      <div className="x3d-fallback"><span/></div>
      <canvas ref={canvasRef} className="x3d-canvas"/>
    </div>
  );
}
