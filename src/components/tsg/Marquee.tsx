const items = [
  "Automotive", "Mobile & Gadgets", "Packaging", "FMCG",
  "Computers", "Mother & Baby", "Smart Solutions", "Gaming",
  "Industrial Machinery", "Slitter Blades", "Testing Equipment",
];

export const Marquee = () => {
  return (
    <section className="relative py-8 border-y border-border/50 overflow-hidden bg-navy-deep/50">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
      <div className="flex animate-marquee whitespace-nowrap gap-12">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-4 text-silver-muted">
            <span className="font-display text-xl md:text-2xl font-medium tracking-tight">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
          </div>
        ))}
      </div>
    </section>
  );
};
