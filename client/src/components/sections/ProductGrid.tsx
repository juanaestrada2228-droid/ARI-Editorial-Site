import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import rentersImg from "@assets/generated_images/modern_apartment_interior.png";
import lifeImg from "@assets/generated_images/family_outdoors.png";
import autoImg from "@assets/pexels-borta-2790256-30832649_1768445632244.jpg";
import homeImg from "@assets/generated_images/modern_suburban_house.png";

const categories = [
  {
    id: "life",
    titleEn: "Life Insurance",
    titleEs: "Seguro de Vida",
    descEn: "Protect your loved ones' future with comprehensive life coverage.",
    descEs: "Proteja el futuro de sus seres queridos con cobertura de vida integral.",
    image: lifeImg,
  },
  {
    id: "auto",
    titleEn: "Auto Insurance",
    titleEs: "Seguro de Auto",
    descEn: "Drive with confidence knowing you're fully covered on the road.",
    descEs: "Conduzca con confianza sabiendo que está completamente cubierto.",
    image: autoImg,
  },
  {
    id: "home",
    titleEn: "Home Insurance",
    titleEs: "Seguro de Hogar",
    descEn: "Protect your sanctuary with coverage designed for modern living.",
    descEs: "Proteja su hogar con cobertura diseñada para la vida moderna.",
    image: homeImg,
  },
  {
    id: "renters",
    titleEn: "Renters Insurance",
    titleEs: "Seguro de Inquilinos",
    descEn: "Safeguard your belongings and lifestyle in your leased space.",
    descEs: "Proteja sus pertenencias y estilo de vida en su espacio alquilado.",
    image: rentersImg,
  },
];

export function ProductGrid() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section id="services" className="py-24 lg:py-32 bg-[#F8F9FA]">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 data-testid="text-products-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1D428A] mb-4">
            {isEn ? "Our Insurance Solutions" : "Nuestras Soluciones de Seguros"}
          </h2>
          <p data-testid="text-products-subtitle" className="text-lg text-gray-500 max-w-xl mx-auto">
            {isEn ? "Tailored coverage for every stage of life." : "Cobertura personalizada para cada etapa de la vida."}
          </p>
        </motion.div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              data-testid={`card-product-${category.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-[32px] overflow-hidden aspect-[3/4] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              {/* Background Image */}
              <img 
                src={category.image} 
                alt={isEn ? category.titleEn : category.titleEs}
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Frosted Glass Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-white/10 backdrop-blur-md border-t border-white/20">
                <h3 data-testid={`text-product-title-${category.id}`} className="text-xl font-bold text-white mb-2">
                  {isEn ? category.titleEn : category.titleEs}
                </h3>
                <p data-testid={`text-product-desc-${category.id}`} className="text-white/70 text-sm mb-4 line-clamp-2">
                  {isEn ? category.descEn : category.descEs}
                </p>
                <div data-testid={`link-quote-${category.id}`} className="flex items-center text-[#C82333] font-semibold text-sm group-hover:translate-x-2 transition-transform">
                  {isEn ? "Get a Quote" : "Obtener Cotización"} <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
