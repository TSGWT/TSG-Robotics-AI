import { MapPin } from "lucide-react";

const offices = [
  { city: "New York", country: "USA", flag: "🇺🇸", x: "22%", y: "38%", time: "EST", desc: "Americas HQ" },
  { city: "London", country: "UK", flag: "🇬🇧", x: "47%", y: "32%", time: "GMT", desc: "Europe operations" },
  { city: "Dubai", country: "UAE", flag: "🇦🇪", x: "60%", y: "48%", time: "GST", desc: "MENA & Asia hub" },
];

export const GlobalPresence = () => {
  return (
    <section id="global" className="relative py-24 md:py-32 overflow-hidden">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full glass mb-4 text-xs tracking-widest uppercase text-primary-glow">
            Global Presence
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-5 text-gradient">
            Three continents. One marketplace.
          </h2>
          <p className="text-lg text-silver-muted">
            With trade desks across the Americas, Europe, and MENA, we operate
            around the clock to keep your supply chain moving.
          </p>
        </div>

        <div className="relative aspect-[16/9] max-w-5xl mx-auto glass-strong rounded-3xl p-6 md:p-10 overflow-hidden shine-border">
          {/* Stylized world map (SVG dotted) */}
          <div className="absolute inset-0 opacity-30">
            <svg viewBox="0 0 100 56" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <pattern id="dots" width="1.2" height="1.2" patternUnits="userSpaceOnUse">
                  <circle cx="0.6" cy="0.6" r="0.18" fill="hsl(var(--primary-glow))" />
                </pattern>
                <mask id="worldMask">
                  {/* Rough continent shapes */}
                  <rect width="100" height="56" fill="black" />
                  <ellipse cx="22" cy="22" rx="12" ry="10" fill="white" />
                  <ellipse cx="28" cy="38" rx="6" ry="10" fill="white" />
                  <ellipse cx="50" cy="20" rx="9" ry="7" fill="white" />
                  <ellipse cx="55" cy="35" rx="8" ry="11" fill="white" />
                  <ellipse cx="72" cy="24" rx="14" ry="10" fill="white" />
                  <ellipse cx="80" cy="42" rx="6" ry="5" fill="white" />
                </mask>
              </defs>
              <rect width="100" height="56" fill="url(#dots)" mask="url(#worldMask)" />
            </svg>
          </div>

          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGrad" x1="0" x2="1">
                <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
                <stop offset="0.5" stopColor="hsl(var(--primary-glow))" stopOpacity="0.8" />
                <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path d="M 22% 38% Q 35% 20%, 47% 32%" stroke="url(#lineGrad)" strokeWidth="1.5" fill="none" />
            <path d="M 47% 32% Q 53% 35%, 60% 48%" stroke="url(#lineGrad)" strokeWidth="1.5" fill="none" />
            <path d="M 22% 38% Q 40% 60%, 60% 48%" stroke="url(#lineGrad)" strokeWidth="1.5" fill="none" strokeDasharray="3 4" />
          </svg>

          {/* Office pins */}
          {offices.map((o) => (
            <div
              key={o.city}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: o.x, top: o.y }}
            >
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-primary/60 animate-ping-slow" />
                <div className="relative w-4 h-4 rounded-full bg-gradient-primary shadow-glow ring-4 ring-background" />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 mt-3 w-44 glass-strong rounded-xl p-3 opacity-100 transition-all">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">{o.flag}</span>
                  <span className="font-semibold text-sm">{o.city}</span>
                  <span className="ml-auto text-[10px] text-silver-muted">{o.time}</span>
                </div>
                <div className="text-xs text-silver-muted">{o.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-4 max-w-5xl mx-auto mt-8">
          {offices.map((o) => (
            <div key={o.city} className="glass rounded-2xl p-5 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary-glow mt-0.5 shrink-0" />
              <div>
                <div className="text-xs text-silver-muted uppercase tracking-wider">{o.country}</div>
                <div className="font-display font-semibold text-lg">{o.city}</div>
                <div className="text-sm text-silver-muted">{o.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
