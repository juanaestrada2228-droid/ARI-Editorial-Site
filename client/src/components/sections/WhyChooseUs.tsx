import { motion } from "framer-motion";
import { Calendar, Scale, Shield, MessageSquare } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const features = [
  {
    id: "experience",
    icon: Calendar,
    titleEn: "25+ Years of Local Expertise.",
    titleEs: "25+ Años de Experiencia Local.",
    descEn: "Trusted since day one, we have guided families through generations with deep local insight.",
    descEs: "Confiados desde el primer día, hemos guiado a familias a través de generaciones con profundo conocimiento local.",
    variant: "large",
  },
  {
    id: "independent",
    icon: Scale,
    titleEn: "Independent Choice.",
    titleEs: "Elección Independiente.",
    descEn: "Working with multiple top-rated carriers to find your perfect balance of coverage and value.",
    descEs: "Trabajamos con múltiples aseguradoras de primera para encontrar el equilibrio perfecto entre cobertura y valor.",
    variant: "standard",
  },
  {
    id: "language",
    icon: Shield,
    titleEn: "Clear Language.",
    titleEs: "Lenguaje Claro.",
    descEn: "We provide simple explanations for complex protection. No confusing jargon or stress.",
    descEs: "Proporcionamos explicaciones simples para protección compleja. Sin jerga confusa ni estrés.",
    variant: "standard",
  },
  {
    id: "personal",
    icon: MessageSquare,
    titleEn: "Personal Connection.",
    titleEs: "Conexión Personal.",
    descEn: "You are not just a policy number; you work directly with Jorge Urrutia and a team that takes your safety seriously.",
    descEs: "No eres solo un número de póliza; trabajas directamente con Jorge Urrutia y un equipo que se toma tu seguridad en serio.",
    variant: "standard",
  },
];

export function WhyChooseUs() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="py-24 lg:py-32 bg-[#4A5568]">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 data-testid="text-why-choose-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {isEn ? "Why Choose ARI Insurance Services?" : "¿Por Qué Elegir ARI Insurance Services?"}
          </h2>
          <p data-testid="text-why-choose-subtitle" className="text-lg text-white/70 max-w-xl">
            {isEn ? "Experience the difference of a truly dedicated partner." : "Experimente la diferencia de un socio verdaderamente dedicado."}
          </p>
        </motion.div>

        {/* Bento Grid - Asymmetrical Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isLarge = feature.variant === "large";
            const isNavy = index === 0 || index === 2;
            
            return (
              <motion.div
                key={feature.id}
                data-testid={`card-feature-${feature.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer ${
                  isNavy 
                    ? "bg-[#1D428A] text-white" 
                    : "bg-white text-[#1D428A]"
                }`}
              >
                {/* Red accent border at bottom for navy cards */}
                {isNavy && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#C82333]" />
                )}

                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1">
                    <h3 
                      data-testid={`text-feature-title-${feature.id}`} 
                      className={`text-xl md:text-2xl font-bold mb-3 ${isNavy ? "text-white" : "text-[#1D428A]"}`}
                    >
                      {isEn ? feature.titleEn : feature.titleEs}
                    </h3>

                    <p 
                      data-testid={`text-feature-desc-${feature.id}`} 
                      className={`text-base leading-relaxed ${isNavy ? "text-white/80" : "text-gray-600"}`}
                    >
                      {isEn ? feature.descEn : feature.descEs}
                    </p>
                  </div>

                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ml-4 ${
                    isNavy ? "bg-white/10" : "bg-[#1D428A]/10"
                  }`}>
                    <Icon className={`w-6 h-6 ${isNavy ? "text-white" : "text-[#1D428A]"}`} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
