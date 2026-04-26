import {
  Car, Smartphone, Package, ShoppingBasket, Monitor, Baby,
  Lightbulb, Gamepad2, Factory, Scissors, Gauge, ArrowUpRight,
} from "lucide-react";

const categories = [
  { icon: Car, name: "Automotive", desc: "OEM parts, accessories & spares", count: "5,200+ SKUs" },
  { icon: Smartphone, name: "Mobile & Gadgets", desc: "Smartphones, accessories, wearables", count: "3,800+ SKUs" },
  { icon: Package, name: "Packaging", desc: "Industrial & retail packaging", count: "12,400+ SKUs" },
  { icon: ShoppingBasket, name: "FMCG", desc: "Fast-moving consumer goods", count: "6,100+ SKUs" },
  { icon: Monitor, name: "Computers", desc: "Hardware, peripherals, networking", count: "2,900+ SKUs" },
  { icon: Baby, name: "Mother & Baby", desc: "Care, nutrition, equipment", count: "1,750+ SKUs" },
  { icon: Lightbulb, name: "Smart Solutions", desc: "IoT, automation, smart home", count: "980+ SKUs" },
  { icon: Gamepad2, name: "Gaming", desc: "Consoles, accessories, gear", count: "1,200+ SKUs" },
  { icon: Factory, name: "Industrial Machinery", desc: "Heavy equipment & tooling", count: "3,400+ SKUs" },
  { icon: Scissors, name: "Slitter Blades", desc: "Precision industrial blades", count: "640+ SKUs" },
  { icon: Gauge, name: "Testing Equipment", desc: "Lab, calibration, QA tools", count: "1,100+ SKUs" },
];

export const Categories = () => {
  return (
    <section id="categories" className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <div className="inline-block px-3 py-1 rounded-full glass mb-4 text-xs tracking-widest uppercase text-primary-glow">
            11 Verticals
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-5 text-gradient">
            Categories built for global trade
          </h2>
          <p className="text-lg text-silver-muted">
            Every category is curated with verified suppliers, transparent MOQs, and
            quality-checked SKUs ready for cross-border procurement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            const isFeatured = i === 0 || i === 5;
            return (
              <a
                href="#rfq"
                key={cat.name}
                className={`group relative rounded-2xl p-6 glass shine-border overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated ${
                  isFeatured ? "lg:row-span-1" : ""
                }`}
              >
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-card border border-primary/20 flex items-center justify-center group-hover:border-primary/60 group-hover:shadow-glow transition-all duration-500">
                    <Icon className="w-6 h-6 text-primary-glow" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-silver-muted group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>

                <h3 className="font-display text-xl font-semibold mb-1.5">{cat.name}</h3>
                <p className="text-sm text-silver-muted mb-4 min-h-[2.5rem]">{cat.desc}</p>
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <span className="text-xs font-medium text-primary-glow tracking-wide">
                    {cat.count}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-silver-muted">
                    View RFQ
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
