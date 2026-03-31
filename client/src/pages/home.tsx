import { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TrustedPartners } from "@/components/sections/TrustedPartners";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        setTimeout(() => {
          const elDelayed = document.getElementById(hash);
          if (elDelayed) elDelayed.scrollIntoView({ behavior: "smooth" });
        }, 400);
      }
    }
  }, []);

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
