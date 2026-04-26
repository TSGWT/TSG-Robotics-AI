import { Navbar } from "@/components/tsg/Navbar";
import { Hero } from "@/components/tsg/Hero";
import { Marquee } from "@/components/tsg/Marquee";
import { Categories } from "@/components/tsg/Categories";
import { RFQSection } from "@/components/tsg/RFQSection";
import { GlobalPresence } from "@/components/tsg/GlobalPresence";
import { WhyTSG } from "@/components/tsg/WhyTSG";
import { TrustPayments } from "@/components/tsg/TrustPayments";
import { ContactCTA } from "@/components/tsg/ContactCTA";
import { Footer } from "@/components/tsg/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marquee />
      <Categories />
      <RFQSection />
      <GlobalPresence />
      <WhyTSG />
      <TrustPayments />
      <ContactCTA />
      <Footer />
    </main>
  );
};

export default Index;
