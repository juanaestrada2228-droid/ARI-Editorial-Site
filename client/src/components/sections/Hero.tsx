import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Link } from "wouter";
import heroBg from "@assets/pexels-savya-kapudasi-3245617-31338555_1768875824432.jpg";

export function Hero() {
  const { t, language } = useLanguage();
  const isEn = language === "en";
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["40px", "-80px"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);

  return (
    <section ref={sectionRef} className="relative min-h-[95vh] md:h-screen overflow-hidden">
      <motion.div 
        className="absolute inset-[-10%] bg-[length:180%] md:bg-[length:130%] bg-[center_25%]"
        style={{ y: imageY, scale: imageScale, backgroundImage: `url(${heroBg})` }}
        transition={{ ease: "easeOut" }}
        role="img"
        aria-label="Dallas Texas Downtown Skyline"
      />
      <div className="absolute inset-0 bg-[#1D428A]/55" />
      <div className="relative z-20 min-h-[95vh] md:h-screen flex flex-col items-center justify-center pt-40 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-4xl"
        >
          <h1 data-testid="text-hero-title" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 md:mb-8 tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
            {t("hero_title_1")} <br />
            <span className="text-white/90">{t("hero_title_2")}</span>
          </h1>
          
          <div data-testid="text-hero-subtitle" className="max-w-4xl mb-8 md:mb-10">
            <p className="text-base sm:text-lg md:text-xl text-white/80 font-bold leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {t("hero_subtitle")}
            </p>
            <p className="text-base sm:text-lg md:text-xl text-white/80 font-bold leading-relaxed mt-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {t("dedicated_peace")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto max-w-[300px] sm:max-w-none mx-auto">
            <Link href="/services">
              <Button data-testid="button-view-plans" className="h-12 sm:h-14 px-8 sm:px-10 rounded-full bg-[#C82333] hover:bg-[#a91d2a] text-white text-base sm:text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-black/30 w-full">
                {isEn ? "View Plans" : "Ver Planes"}
              </Button>
            </Link>
            <a href="/#contact" className="w-full sm:w-auto">
              <Button 
                data-testid="button-hero-contact"
                className="h-12 sm:h-14 px-8 sm:px-10 rounded-full bg-[#C82333] hover:bg-[#a91d2a] text-white text-base sm:text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-black/30 w-full"
              >
                {isEn ? "Contact Us" : "Contáctenos"} <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
