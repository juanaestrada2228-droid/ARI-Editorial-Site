import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TrustedPartners } from "@/components/sections/TrustedPartners";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ProductGrid />
        <WhyChooseUs />
        <TrustedPartners />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
