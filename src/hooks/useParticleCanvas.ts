import { useEffect, type RefObject } from "react";

type Particle = {
  x: number; y: number; r: number; c: string; a: number; vx: number; vy: number;
};

export function useParticleCanvas(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, particles: Particle[] = [], raf = 0, running = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const COLORS = ["rgba(26,79,145,"];

    const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    const mkP = (): Particle => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2 + 1,
      c: COLORS[Math.floor(Math.random() * 3)],
      a: Math.random() * 0.4 + 0.1,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    });
    const init = () => { particles = Array.from({ length: window.innerWidth < 700 ? 20 : 38 }, mkP); };

    const loop = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c + p.a + ")";
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(26,79,145,${0.07 * (1 - d / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };

    const startLoop = () => { if (running) return; running = true; raf = requestAnimationFrame(loop); };
    const stopLoop = () => { running = false; cancelAnimationFrame(raf); raf = 0; };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) startLoop();
      else stopLoop();
    });
    io.observe(canvas);

    resize(); init(); startLoop();

    const handleResize = () => { resize(); init(); };
    window.addEventListener("resize", handleResize);

    return () => {
      stopLoop();
      window.removeEventListener("resize", handleResize);
      io.disconnect();
    };
  }, [canvasRef]);
}
