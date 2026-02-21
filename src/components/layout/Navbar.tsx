import { useState } from "react";
import CTAButton from "../shared/CTAButton";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Technology", href: "#technology" },
  { label: "Architecture", href: "#architecture" },
  { label: "Solutions", href: "#solutions" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container-max flex items-center justify-between h-16">
        <a href="#" className="font-display font-bold text-lg text-foreground tracking-tight">
          100Code<span className="text-primary">Tech</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-[240ms]"
            >
              {item.label}
            </a>
          ))}
          <CTAButton>Get Started</CTAButton>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container-max py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-[240ms]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <CTAButton className="w-full">Get Started</CTAButton>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
