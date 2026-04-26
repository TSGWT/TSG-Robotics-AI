import { MessageCircle, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ContactCTA = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container">
        <div className="relative rounded-3xl overflow-hidden glass-strong shine-border p-10 md:p-16">
          <div className="absolute inset-0 bg-mesh opacity-30" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/30 mb-5 text-xs tracking-widest uppercase text-primary-glow">
                Let's talk trade
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-5 text-gradient leading-tight">
                Ready to source smarter?
              </h2>
              <p className="text-lg text-silver-muted mb-8">
                Connect with our trade desk via WhatsApp or email. Quotes within hours,
                not weeks. No commitment, no hidden fees.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="hero" size="lg" asChild>
                  <a href="https://wa.me/971566629268" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-1 w-5 h-5" />
                    WhatsApp us
                  </a>
                </Button>
                <Button variant="glass" size="lg" asChild>
                  <a href="mailto:Business@trade-square.store">
                    <Mail className="mr-1 w-5 h-5" />
                    Email trade desk
                  </a>
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { icon: MessageCircle, label: "WhatsApp", value: "+971 56 662 9268", sub: "24/7 trade support · USA · UK · UAE", href: "https://wa.me/971566629268" },
                { icon: Mail, label: "Email", value: "Business@trade-square.store", sub: "Average reply: 2 hours", href: "mailto:Business@trade-square.store" },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    className="group flex items-center gap-4 p-5 rounded-2xl glass hover:bg-navy-light/50 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0 shadow-glow">
                      <Icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-silver-muted uppercase tracking-wider">{c.label}</div>
                      <div className="font-semibold truncate">{c.value}</div>
                      <div className="text-xs text-silver-muted">{c.sub}</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-silver-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/971566629268"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-primary shadow-glow-strong flex items-center justify-center hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping-slow" />
        <MessageCircle className="relative w-6 h-6 text-primary-foreground" />
      </a>
    </section>
  );
};
