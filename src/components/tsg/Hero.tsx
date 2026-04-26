import { ArrowRight, Sparkles, ShieldCheck, Truck, Factory, Cpu, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroNetwork from "@/assets/hero-network.jpg";

const floatingCards = [
  { icon: Cpu, label: "Computers", meta: "MOQ 50 units", className: "top-[8%] left-[2%] animate-float", delay: "0s" },
  { icon: Package, label: "Packaging", meta: "12,400 SKUs", className: "top-[18%] right-[4%] animate-float-slow", delay: "1s" },
  { icon: Truck, label: "Automotive", meta: "Verified suppliers", className: "bottom-[18%] left-[4%] animate-float-slow", delay: "0.5s" },
  { icon: Factory, label: "Industrial", meta: "Bulk RFQ", className: "bottom-[10%] right-[6%] animate-float", delay: "1.5s" },
];

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div
        className="absolute inset-0 opacity-50 mix-blend-screen"
        style={{
          backgroundImage: `url(${heroNetwork})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mesh rounded-full blur-3xl opacity-40 animate-spin-slow" />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-xs font-medium tracking-wider text-silver">
              GLOBAL B2B TRADING PLATFORM · USA · UK · UAE
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="text-gradient">Source the world.</span>
            <br />
            <span className="text-gradient-primary">Trade with trust.</span>
          </h1>

          <p className="text-lg md:text-xl text-silver-muted max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
            TSG Marketplace connects verified buyers and suppliers across 11 industries —
            from automotive parts to industrial machinery — with instant RFQ, MOQ
            transparency, and end-to-end logistics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="xl" asChild>
              <a href="#rfq" className="group">
                Submit your RFQ
                <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="glass" size="xl" asChild>
              <a href="#categories">
                <Sparkles className="mr-1" />
                Explore categories
              </a>
            </Button>
          </div>

          {/* Trust strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
            {[
              { value: "11", label: "Industries" },
              { value: "40K+", label: "SKUs listed" },
              { value: "120+", label: "Countries served" },
              { value: "24/7", label: "RFQ support" },
            ].map((s) => (
              <div key={s.label} className="glass rounded-xl p-4 shine-border">
                <div className="font-display text-2xl md:text-3xl font-bold text-gradient-primary">
                  {s.value}
                </div>
                <div className="text-xs text-silver-muted mt-1 tracking-wide uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating product cards */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          {floatingCards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.label}
                className={`absolute ${c.className} glass-strong rounded-2xl p-4 w-52 shadow-elevated`}
                style={{ animationDelay: c.delay }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary/10 border border-primary/30 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary-glow" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{c.label}</div>
                    <div className="text-xs text-silver-muted">{c.meta}</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                  <span className="text-[10px] text-silver-muted uppercase tracking-wider">
                    Verified supplier
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
