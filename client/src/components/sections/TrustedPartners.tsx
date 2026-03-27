import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import desktopImg from "@assets/Untitled__1920_x_800_px___8_-removebg-preview_1774649841305.png";
import mobileImg from "@assets/Untitled__1920_x_800_px___9_-removebg-preview_1774649841306.png";

export function TrustedPartners() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1D428A] mb-4">
            {isEn ? "Our Trusted Partners" : "Nuestros Socios de Confianza"}
          </h2>
          <div className="w-20 h-1 bg-[#C82333] mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="w-full"
        >
          <img
            src={mobileImg}
            alt={isEn ? "Our Trusted Insurance Partners" : "Nuestros Socios de Seguros de Confianza"}
            className="w-full h-auto object-contain sm:hidden"
          />
          <img
            src={desktopImg}
            alt={isEn ? "Our Trusted Insurance Partners" : "Nuestros Socios de Seguros de Confianza"}
            className="w-full h-auto object-contain hidden sm:block"
          />
        </motion.div>
      </div>
    </section>
  );
}
