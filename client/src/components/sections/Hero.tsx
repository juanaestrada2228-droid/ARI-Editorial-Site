import { useState, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Link } from "wouter";
import { AppointmentModal } from "@/components/AppointmentModal";
import heroBg from "@assets/pexels-savya-kapudasi-3245617-31338555_1768875824432.jpg";

export function Hero() {
  const { t, language } = useLanguage();
  const isEn = language === "en";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["40px", "-80px"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden">
      {/* Full-bleed background image with parallax */}
      <motion.div 
        className="absolute inset-0"
        style={{ y: imageY, scale: imageScale }}
        transition={{ ease: "easeOut" }}
      >
        <img 
          src={heroBg} 
          alt="Dallas Texas Downtown Skyline" 
          className="w-full h-[120%] object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[#1D428A]/55" />
      {/* Content centered on top of image */}
      <div className="relative z-20 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center justify-center text-center px-6 max-w-3xl"
        >
          <h1 data-testid="text-hero-title" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight">
            {t("hero_title_1")} <br />
            <span className="text-white/90">{t("hero_title_2")}</span>
          </h1>
          
          <div data-testid="text-hero-subtitle" className="max-w-4xl mb-10">
            <p className="text-lg md:text-xl text-white/80 font-bold leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
              {t("hero_subtitle")}
            </p>
            <p className="text-lg md:text-xl text-white/80 font-bold leading-relaxed mt-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
              {t("dedicated_peace")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/services">
              <Button data-testid="button-view-plans" className="h-14 px-10 rounded-full bg-[#C82333] hover:bg-[#a91d2a] text-white text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-black/30 w-full">
                {isEn ? "View Plans" : "Ver Planes"}
              </Button>
            </Link>
            <Button 
              data-testid="button-hero-appointment"
              onClick={() => setIsModalOpen(true)}
              className="h-14 px-10 rounded-full bg-[#C82333] hover:bg-[#a91d2a] text-white text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-black/30"
            >
              {isEn ? "Make an Appointment" : "Hacer una Cita"} <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
