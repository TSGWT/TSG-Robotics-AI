import { ShieldCheck, Zap, Globe2, Headphones, BadgeCheck, TrendingUp } from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Verified suppliers", desc: "Every partner is KYC-checked, audited, and rated by real buyers." },
  { icon: Zap, title: "Instant RFQs", desc: "Submit once. Receive multiple competitive quotes within 24 hours." },
  { icon: Globe2, title: "Global logistics", desc: "End-to-end shipping, customs, and warehousing across 120+ countries." },
  { icon: Headphones, title: "Dedicated trade desk", desc: "Human experts on call for sourcing, negotiation, and dispute support." },
  { icon: BadgeCheck, title: "Quality assurance", desc: "Pre-shipment inspection and lab testing on demand for every order." },
  { icon: TrendingUp, title: "Volume pricing", desc: "Unlock tiered discounts and custom MOQs as you scale your orders." },
];

export const WhyTSG = () => {
  return (
    <section id="why" className="relative py-24 md:py-32">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full glass mb-4 text-xs tracking-widest uppercase text-primary-glow">
            Why TSG
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-5 text-gradient">
            B2B trade, re-engineered.
          </h2>
          <p className="text-lg text-silver-muted">
            We've rebuilt the wholesale experience for modern procurement teams —
            transparent, fast, and enterprise-ready.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="glass rounded-2xl p-7 shine-border group hover:-translate-y-1 transition-all duration-500"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary/10 border border-primary/30 flex items-center justify-center mb-5 group-hover:shadow-glow transition-all">
                  <Icon className="w-6 h-6 text-primary-glow" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-silver-muted leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
