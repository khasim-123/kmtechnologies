import { useEffect } from "react";

/**
 * Scroll reveal + legacy-page enhancement.
 *
 * - `[data-reveal]` elements get `data-visible` when they enter the viewport (redesign.css animates them).
 *   An attribute is used rather than a class so React re-rendering `className` (e.g. active tabs) can't undo it.
 * - Legacy dedicated-page markup is tagged automatically (ENHANCE) so it shares the redesign's
 *   staggered reveals, cursor spotlight, 3D tilt and magnetic buttons without rewriting every page.
 * - A MutationObserver handles content added later (tab switches, filters, expanding cards).
 * - Children of `[data-stagger]` receive `--si` for staggered delays.
 */
const ENHANCE: [selector: string, attrs: Record<string, string>][] = [
  // Grids whose children stagger in
  [[
    ".pg-outcomes-grid", ".sp2-outcomes", ".pg-features-grid", ".pg-stack-grid", ".pg-process-grid", ".pg-guarantees-grid",
    ".pg-values-grid", ".pg-college-grid", ".pg-courses-grid", ".pg-why-training-grid", ".pg-pricing-grid", ".pg-training-pricing-grid",
    ".pg-included-strip", ".sp2-roadmaps", ".sp2-placements-grid", ".sp2-courses-grid", ".col2-programs-grid", ".col2-process",
    ".faq-list", ".pg-section:has(> .pg-proj-full-card)", ".sp-courses-grid", ".sp-stats-grid",
  ].join(","), { "data-stagger": "" }],
  // Cards: reveal + spotlight
  [[
    ".pg-outcome-card", ".sp2-outcome", ".pg-feature-card", ".pg-stack-card", ".pg-process-step", ".pg-guarantee-item",
    ".pg-college-card", ".pg-why-training-card", ".pg-included-item", ".sp2-placement-card", ".col2-process-step",
    ".faq-item", ".pg-example-card", ".pg-proj-full-card", ".pg-founder-card", ".pg-pf-section",
  ].join(","), { "data-reveal": "up", "data-spot": "" }],
  // Feature cards: reveal + spotlight + 3D tilt
  [[".pg-course-card", ".sp2-course-card", ".pg-price-card", ".pg-tp-card", ".pg-value-card", ".sp2-roadmap", ".col2-program-card"].join(","),
    { "data-reveal": "up", "data-spot": "", "data-tilt": "4" }],
  // Headings and banners
  [".pg-section-title, .sp2-section-title, .sp2-section-sub, .pg-sec-eyebrow, .pg-tabs-wrap, .sp-filter-tabs, .pg-pricing-toggle", { "data-reveal": "" }],
  [".pg-demo-strip, .sp2-cta-strip, .pg-visual-banner, .about-visual-banner, .pg-service-visual, .pg-tab-content", { "data-reveal": "scale" }],
  // Primary buttons drift toward the pointer
  [".pg-body .lp-btn-primary, .pg-body .hero2-btn-primary, .pg-body .lp-btn-ghost-dark, .sp2-cc-btn, .pg-cc-enroll", { "data-magnetic": "" }],
];

function enhance(root: ParentNode) {
  if (!root.querySelector?.(".pg-root, .tool-page-root") && !(root as Element).closest?.(".pg-root, .tool-page-root")) return;
  for (const [selector, attrs] of ENHANCE) {
    let nodes: Element[];
    try { nodes = Array.from(root.querySelectorAll(selector)); } catch { continue; } // :has() unsupported → skip
    if (root instanceof Element && root.matches(selector)) nodes.push(root);
    for (const el of nodes) {
      if (el.closest(".xph")) continue;
      for (const [k, v] of Object.entries(attrs)) if (!el.hasAttribute(k)) el.setAttribute(k, v);
      el.classList.add("x-enhanced");
    }
  }
}

function indexStagger(root: ParentNode) {
  root.querySelectorAll<HTMLElement>("[data-stagger]").forEach(parent => {
    Array.from(parent.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--si", String(Math.min(i, 8))));
  });
}

export function useScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = (el: Element) => el.setAttribute("data-visible", "");

    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { show(e.target); obs.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    const watch = (root: ParentNode) => {
      root.querySelectorAll("[data-reveal]:not([data-visible])").forEach(el => (reduce ? show(el) : obs.observe(el)));
      if (root instanceof Element && root.matches("[data-reveal]:not([data-visible])")) {
        if (reduce) show(root); else obs.observe(root);
      }
    };

    enhance(document);
    indexStagger(document);
    watch(document);

    // Legacy landing/contact markup keeps its class-based fade.
    const legacy = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); legacy.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    if (!reduce) document.querySelectorAll(".fade-in, .contact-grid > div, .sec-head").forEach(el => {
      if (el.hasAttribute("data-reveal")) return;
      if (!el.classList.contains("fade-in")) el.classList.add("motion-reveal");
      legacy.observe(el);
    });

    // Content rendered later: tab panels, filtered lists, expanded cards.
    let pending: Element[] = [];
    let raf = 0;
    const mo = new MutationObserver(records => {
      for (const r of records) r.addedNodes.forEach(n => { if (n instanceof Element) pending.push(n); });
      if (!raf && pending.length) raf = requestAnimationFrame(() => {
        raf = 0;
        const batch = pending; pending = [];
        for (const el of batch) {
          if (!el.isConnected) continue;
          enhance(el);
          if (el.parentElement) indexStagger(el.parentElement);
          watch(el);
        }
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => { obs.disconnect(); legacy.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); };
  }, []);
}
