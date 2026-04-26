import { Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative border-t border-border/50 py-16 mt-12">
      <div className="container">
        <div className="grid lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center font-display font-bold text-primary-foreground shadow-glow">
                T
              </div>
              <div>
                <div className="font-display font-bold text-base">TSG Marketplace</div>
                <div className="text-[10px] text-silver-muted tracking-widest uppercase">trade-square.store</div>
              </div>
            </div>
            <p className="text-sm text-silver-muted max-w-xs">
              Premium B2B trading platform connecting verified buyers and suppliers
              across 11 industries worldwide.
            </p>
            <div className="flex gap-2 mt-5">
              {[Linkedin, Twitter, Facebook, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:text-primary-glow hover:shadow-glow transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-semibold mb-4 text-sm">Categories</div>
            <ul className="space-y-2.5 text-sm text-silver-muted">
              {["Automotive", "Mobile & Gadgets", "Packaging", "FMCG", "Computers", "Industrial Machinery"].map((l) => (
                <li key={l}><a href="#categories" className="hover:text-foreground transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-semibold mb-4 text-sm">Solutions</div>
            <ul className="space-y-2.5 text-sm text-silver-muted">
              {["Submit RFQ", "Become a supplier", "Logistics", "Quality assurance", "Trade financing", "API access"].map((l) => (
                <li key={l}><a href="#rfq" className="hover:text-foreground transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-semibold mb-4 text-sm">Global offices</div>
            <ul className="space-y-3 text-sm text-silver-muted">
              <li><span className="text-foreground font-medium">🇺🇸 USA</span><br/>New York · Americas HQ</li>
              <li><span className="text-foreground font-medium">🇬🇧 UK</span><br/>London · Europe ops</li>
              <li><span className="text-foreground font-medium">🇦🇪 UAE</span><br/>Dubai · MENA & Asia hub</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between gap-4 text-xs text-silver-muted">
          <div>© {new Date().getFullYear()} TSG Marketplace · trade-square.store. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
