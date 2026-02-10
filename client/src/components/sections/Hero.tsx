import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Link } from "wouter";
import heroBg from "@assets/pexels-savya-kapudasi-3245617-31338555_1768875824432.jpg";

export function Hero() {
  const { t, language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="relative min-h-screen flex overflow-hidden bg-gradient-to-br from-[#1D428A] via-[#1D428A] to-[#0f2850]">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#C82333]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-20 flex items-center">
        <div className="grid lg:grid-cols-2 gap-0 items-center w-full">
          {/* Left Content - Centered */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center justify-center text-center py-32 lg:py-0"
          >
            <h1 data-testid="text-hero-title" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight">
              {t("hero_title_1")} <br />
              <span className="text-white/90">{t("hero_title_2")}</span>
            </h1>
            
            <p data-testid="text-hero-subtitle" className="text-lg md:text-xl text-white/70 mb-10 max-w-lg font-light leading-relaxed">
              {t("hero_subtitle")}
            </p>

            <Link href="/services">
              <Button data-testid="button-view-plans" variant="outline" className="h-14 px-10 rounded-full bg-transparent border-2 border-white/30 text-white text-lg font-semibold hover:bg-white/10 transition-all">
                {isEn ? "View Plans" : "Ver Planes"}
              </Button>
            </Link>
          </motion.div>

          {/* Right - Full Height Image with Blue Overlay */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block h-screen -mr-6"
          >
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src={heroBg} 
                alt="Dallas Texas Downtown Skyline" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#1D428A]/40" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
