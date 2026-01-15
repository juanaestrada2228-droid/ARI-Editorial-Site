import { motion } from "framer-motion";
import { Clock, Users, MessageSquare, Shield } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const features = [
  {
    id: "experience",
    icon: Clock,
    titleEn: "25+ Years Experience",
    titleEs: "25+ Años de Experiencia",
    descEn: "Trusted local expertise since day one.",
    descEs: "Experiencia local confiable desde el primer día.",
    size: "large",
  },
  {
    id: "independent",
    icon: Shield,
    titleEn: "Independent Choice",
    titleEs: "Elección Independiente",
    descEn: "Multiple top-rated carriers, one clear choice.",
    descEs: "Múltiples aseguradoras de primera, una elección clara.",
    size: "small",
  },
  {
    id: "personal",
    icon: Users,
    titleEn: "Personal Connection",
    titleEs: "Conexión Personal",
    descEn: "You're not just a policy number; you work directly with Jorge Urrutia.",
    descEs: "No eres solo un número de póliza; trabajas directamente con Jorge Urrutia.",
    size: "small",
  },
  {
    id: "language",
    icon: MessageSquare,
    titleEn: "Clear Language",
    titleEs: "Lenguaje Claro",
    descEn: "Complex protection explained in simple terms.",
    descEs: "Protección compleja explicada en términos simples.",
    size: "large",
  },
];

export function WhyChooseUs() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 data-testid="text-why-choose-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1D428A] mb-4">
            {isEn ? "Why Choose ARI Insurance" : "Por Qué Elegir ARI Insurance"}
          </h2>
          <p data-testid="text-why-choose-subtitle" className="text-lg text-gray-500 max-w-xl mx-auto">
            {isEn ? "Because peace of mind should be simple." : "Porque la tranquilidad debe ser simple."}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isLarge = feature.size === "large";
            
            return (
              <motion.div
                key={feature.id}
                data-testid={`card-feature-${feature.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-[32px] p-8 transition-all duration-300 hover:shadow-xl cursor-pointer ${
                  isLarge ? "lg:col-span-2 bg-gradient-to-br from-[#1D428A] to-[#0f2850] text-white" : "bg-[#F8F9FA] hover:bg-white border border-gray-100"
                }`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  isLarge ? "bg-white/10" : "bg-[#1D428A]/10"
                }`}>
                  <Icon className={`w-7 h-7 ${isLarge ? "text-white" : "text-[#1D428A]"}`} />
                </div>

                <h3 data-testid={`text-feature-title-${feature.id}`} className={`text-xl font-bold mb-3 ${isLarge ? "text-white" : "text-[#1D428A]"}`}>
                  {isEn ? feature.titleEn : feature.titleEs}
                </h3>

                <p data-testid={`text-feature-desc-${feature.id}`} className={`text-base leading-relaxed ${isLarge ? "text-white/70" : "text-gray-500"}`}>
                  {isEn ? feature.descEn : feature.descEs}
                </p>

                {/* Hover effect */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100 ${
                  isLarge ? "bg-[#C82333]/30" : "bg-[#1D428A]/10"
                }`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
