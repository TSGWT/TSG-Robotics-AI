import { useState } from "react";
import { FileText, Send, CheckCircle2, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const widgets = [
  { icon: FileText, label: "Avg MOQ", value: "100", suffix: "units" },
  { icon: Users, label: "Verified Suppliers", value: "2,400", suffix: "+" },
  { icon: Clock, label: "RFQ Response", value: "< 24", suffix: "hrs" },
  { icon: CheckCircle2, label: "Active SKUs", value: "40K", suffix: "+" },
];

export const RFQSection = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);

    const payload = {
      full_name: String(fd.get("full_name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      company: String(fd.get("company") || "").trim(),
      country: String(fd.get("country") || "").trim(),
      category: String(fd.get("category") || "").trim(),
      quantity: String(fd.get("quantity") || "").trim(),
      target_price: String(fd.get("target_price") || "").trim() || null,
      message: String(fd.get("message") || "").trim(),
    };

    setSubmitting(true);
    const { error } = await supabase.from("rfq_leads").insert(payload);
    setSubmitting(false);

    if (error) {
      console.error("RFQ insert failed:", error);
      toast.error("Could not submit RFQ. Please try again or WhatsApp us.");
      return;
    }

    toast.success("RFQ submitted — our trade team will reach out within 24 hours.");
    form.reset();
  };

  return (
    <section id="rfq" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy + widgets */}
          <div>
            <div className="inline-block px-3 py-1 rounded-full glass mb-4 text-xs tracking-widest uppercase text-primary-glow">
              Request For Quotation
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-5 text-gradient">
              One RFQ. Multiple verified quotes.
            </h2>
            <p className="text-lg text-silver-muted mb-10">
              Tell us what you need and how much. We match you with pre-vetted suppliers,
              negotiate MOQs, and handle compliance — so you focus on growth.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {widgets.map((w) => {
                const Icon = w.icon;
                return (
                  <div key={w.label} className="glass rounded-2xl p-5 shine-border">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-4 h-4 text-primary-glow" />
                      <span className="text-xs uppercase tracking-wider text-silver-muted">
                        {w.label}
                      </span>
                    </div>
                    <div className="font-display text-3xl md:text-4xl font-bold text-gradient-primary">
                      {w.value}
                      <span className="text-base text-silver-muted ml-1 font-normal">
                        {w.suffix}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: form */}
          <div className="glass-strong rounded-3xl p-6 md:p-8 shadow-elevated shine-border">
            <h3 className="font-display text-2xl font-semibold mb-1">Submit your RFQ</h3>
            <p className="text-sm text-silver-muted mb-6">
              Fast response. Verified suppliers. No commitment.
            </p>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input name="full_name" required placeholder="Full name" maxLength={100} className="bg-navy-deep/50 border-border h-12" />
                <Input name="email" required type="email" placeholder="Business email" maxLength={255} className="bg-navy-deep/50 border-border h-12" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input name="company" required placeholder="Company" maxLength={150} className="bg-navy-deep/50 border-border h-12" />
                <Input name="country" required placeholder="Country" maxLength={80} className="bg-navy-deep/50 border-border h-12" />
              </div>
              <select name="category" required className="w-full h-12 rounded-md bg-navy-deep/50 border border-border px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">Select category…</option>
                {[
                  "Automotive","Mobile & Gadgets","Packaging","FMCG","Computers",
                  "Mother & Baby","Smart Solutions","Gaming","Industrial Machinery",
                  "Slitter Blades","Testing Equipment",
                ].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input name="quantity" required placeholder="Quantity / MOQ" maxLength={80} className="bg-navy-deep/50 border-border h-12" />
                <Input name="target_price" placeholder="Target price (optional)" maxLength={80} className="bg-navy-deep/50 border-border h-12" />
              </div>
              <Textarea name="message" required placeholder="Describe your product specifications…" rows={4} maxLength={2000} className="bg-navy-deep/50 border-border" />
              <Button type="submit" variant="hero" size="lg" className="w-full" disabled={submitting}>
                {submitting ? "Submitting…" : <>Send RFQ <Send className="ml-1 w-4 h-4" /></>}
              </Button>
              <p className="text-[11px] text-silver-muted text-center">
                By submitting, you agree to be contacted by our trade desk. No spam.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
