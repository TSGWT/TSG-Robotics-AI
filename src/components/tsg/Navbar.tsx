import { useEffect, useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Categories", href: "#categories" },
  { label: "RFQ", href: "#rfq" },
  { label: "Global Reach", href: "#global" },
  { label: "Why TSG", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container">
        <nav
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
            scrolled ? "glass-strong shadow-card" : "bg-transparent"
          }`}
        >
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center font-display font-bold text-primary-foreground shadow-glow">
                T
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-primary blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-base tracking-tight">TSG Marketplace</div>
              <div className="text-[10px] text-silver-muted tracking-widest uppercase">trade-square.store</div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm text-silver hover:text-foreground transition-colors relative group"
              >
                {l.label}
                <span className="absolute bottom-1 left-4 right-4 h-px bg-gradient-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button className="flex items-center gap-1.5 text-xs text-silver-muted hover:text-foreground transition-colors">
              <Globe className="w-4 h-4" />
              EN
            </button>
            <Button variant="hero" size="sm" asChild>
              <a href="#rfq">Submit RFQ</a>
            </Button>
          </div>

          <button
            className="lg:hidden text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {open && (
          <div className="lg:hidden glass-strong rounded-2xl mt-3 p-4 animate-fade-in">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-silver hover:text-foreground rounded-lg hover:bg-navy-light transition-colors"
              >
                {l.label}
              </a>
            ))}
            <Button variant="hero" className="w-full mt-3" asChild>
              <a href="#rfq" onClick={() => setOpen(false)}>Submit RFQ</a>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};
