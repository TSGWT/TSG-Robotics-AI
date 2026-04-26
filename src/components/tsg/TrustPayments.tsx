import { ShieldCheck, Wallet, Clock, BadgeCheck } from "lucide-react";

const paymentMethods = [
  { name: "Tamara", tag: "Buy Now, Pay Later", featured: true },
  { name: "Visa", tag: "Credit & Debit" },
  { name: "Mastercard", tag: "Credit & Debit" },
  { name: "Amex", tag: "Corporate cards" },
  { name: "Apple Pay", tag: "1-tap checkout" },
  { name: "Google Pay", tag: "1-tap checkout" },
  { name: "Bank Transfer", tag: "SWIFT / IBAN" },
  { name: "Stripe", tag: "Secure gateway" },
];

const trustBadges = [
  { icon: ShieldCheck, title: "Escrow protected", sub: "Funds released on delivery" },
  { icon: BadgeCheck, title: "Verified suppliers", sub: "KYC + trade-license checked" },
  { icon: Clock, title: "Flexible terms", sub: "Split payments up to 4 months" },
  { icon: Wallet, title: "Multi-currency", sub: "AED · USD · EUR · GBP" },
];

export const TrustPayments = () => {
  return (
    <section id="trust" className="relative py-24 md:py-32">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/30 mb-5 text-xs tracking-widest uppercase text-primary-glow">
            Trust & Payments
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-5 text-gradient leading-tight">
            Trade with confidence. Pay your way.
          </h2>
          <p className="text-lg text-silver-muted">
            Secure escrow, verified suppliers, and flexible payment terms — including
            <span className="text-primary-glow font-semibold"> Tamara Buy Now, Pay Later</span> for eligible orders.
          </p>
        </div>

        {/* Featured: Tamara */}
        <div className="relative rounded-3xl overflow-hidden glass-strong shine-border p-8 md:p-12 mb-10">
          <div className="absolute inset-0 bg-mesh opacity-25" />
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20 mb-4">
                <span className="w-2 h-2 rounded-full bg-primary-glow animate-pulse" />
                <span className="text-xs tracking-widest uppercase text-foreground/80">Official partner</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="px-4 py-2 rounded-xl bg-foreground text-background font-display font-bold text-2xl tracking-tight">
                  tamara.
                </div>
                <span className="text-silver-muted text-sm">Buy Now, Pay Later</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Split B2B orders into 4 interest-free payments
              </h3>
              <p className="text-silver-muted mb-6">
                Approved buyers in the GCC can pay 25% upfront and the rest over 3 months.
                Suppliers get paid in full upfront — Tamara takes the credit risk.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { k: "0%", v: "Interest" },
                  { k: "4×", v: "Equal payments" },
                  { k: "60s", v: "Approval" },
                  { k: "GCC", v: "Coverage" },
                ].map((s) => (
                  <div key={s.v} className="p-4 rounded-xl glass">
                    <div className="text-2xl font-display font-bold text-gradient-primary">{s.k}</div>
                    <div className="text-xs text-silver-muted uppercase tracking-wider">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment schedule mock */}
            <div className="relative">
              <div className="p-6 rounded-2xl glass space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-silver-muted">Order total</span>
                  <span className="font-display text-2xl font-bold">AED 12,000</span>
                </div>
                <div className="h-px bg-border/60" />
                {[
                  { label: "Today", amount: "3,000", state: "Paid" },
                  { label: "Month 1", amount: "3,000", state: "Scheduled" },
                  { label: "Month 2", amount: "3,000", state: "Scheduled" },
                  { label: "Month 3", amount: "3,000", state: "Scheduled" },
                ].map((p, i) => (
                  <div key={p.label} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-gradient-primary text-primary-foreground shadow-glow" : "glass text-silver-muted"}`}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{p.label}</div>
                      <div className="text-xs text-silver-muted">{p.state}</div>
                    </div>
                    <div className="font-display font-semibold">AED {p.amount}</div>
                  </div>
                ))}
                <div className="pt-2 text-xs text-silver-muted text-center">
                  0% interest · No hidden fees · Sharia-compliant
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {trustBadges.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="p-5 rounded-2xl glass hover:bg-navy-light/50 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center mb-3 shadow-glow">
                  <Icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="font-semibold text-sm">{b.title}</div>
                <div className="text-xs text-silver-muted mt-1">{b.sub}</div>
              </div>
            );
          })}
        </div>

        {/* Payment methods grid */}
        <div className="rounded-3xl glass p-6 md:p-8">
          <div className="text-xs uppercase tracking-widest text-silver-muted mb-5 text-center">
            Accepted payment methods
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {paymentMethods.map((m) => (
              <div
                key={m.name}
                className={`relative p-4 rounded-xl border transition-all hover:-translate-y-0.5 ${
                  m.featured
                    ? "bg-gradient-primary/10 border-primary/40 shadow-glow"
                    : "glass border-border/50 hover:border-primary/30"
                }`}
              >
                {m.featured && (
                  <div className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-gradient-primary text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                    BNPL
                  </div>
                )}
                <div className="font-display font-bold text-base">{m.name}</div>
                <div className="text-[11px] text-silver-muted mt-0.5">{m.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
