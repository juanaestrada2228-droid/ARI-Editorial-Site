import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import desktopImg from "@assets/Untitled_design_(43)_1774657914821.png";
import mobileImg from "@assets/Untitled_design_(44)_1774657914820.png";

export function TrustedPartners() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="py-12 bg-[#f3f4f6]">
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
          className="w-full flex justify-center"
        >
          <img
            src={mobileImg}
            alt={isEn ? "Our Trusted Insurance Partners" : "Nuestros Socios de Seguros de Confianza"}
            className="w-full h-auto object-contain block md:hidden"
          />
          <img
            src={desktopImg}
            alt={isEn ? "Our Trusted Insurance Partners" : "Nuestros Socios de Seguros de Confianza"}
            className="w-full h-auto object-contain hidden md:block"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center text-[#1D428A] font-sans text-lg max-w-2xl mx-auto mt-10"
        >
          {isEn
            ? "As an independent agency, we work with multiple top-rated insurance carriers to compare options and find the best rate for you."
            : "Como agencia independiente, trabajamos con múltiples aseguradoras de primera categoría para comparar opciones y encontrar la mejor tarifa para usted."}
        </motion.p>
      </div>
    </section>
  );
}
