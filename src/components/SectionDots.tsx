import { useActiveSection } from "../hooks/useActiveSection";
import { scrollToSection } from "../utils";

const DOTS = [
  { id: "hero",         label: "Top"       },
  { id: "about",        label: "About"     },
  { id: "services",     label: "Services"  },
  { id: "portfolio",    label: "Portfolio" },
  { id: "techstack",    label: "Tech"      },
  { id: "training",     label: "Training"  },
  { id: "demo",         label: "Demo"      },
  { id: "pricing",      label: "Pricing"   },
  { id: "testimonials", label: "Reviews"   },
  { id: "faq",          label: "FAQ"       },
  { id: "contact",      label: "Contact"   },
];

export function SectionDots() {
  const active = useActiveSection(DOTS.map(d => d.id));

  return (
    <nav className="section-dots" aria-label="Page sections">
      {DOTS.map(({ id, label }) => (
        <button
          key={id}
          className={`section-dot${active === id ? " active" : ""}`}
          onClick={() => scrollToSection(`#${id}`)}
          aria-label={`Go to ${label}`}
          title={label}
        />
      ))}
    </nav>
  );
}
