import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { Ear, MessageSquare, Shield } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function About() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Hero Section - Split Layout with Dallas Skyline */}
      <section className="relative pt-24 min-h-[70vh] overflow-hidden">
        {/* Background Image with Navy Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[#1D428A]/60" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Hero Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 data-testid="text-about-hero" className="text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
                <span className="italic">{isEn ? "Our Story." : "Nuestra Historia."}</span><br />
                <span>{isEn ? "Guided by Experience." : "Guiada por la Experiencia."}</span>
              </h1>
              <p className="text-[#C82333] font-semibold text-xl mt-6">
                {isEn ? "Se Habla Español" : "Se Habla Español"}
              </p>
            </motion.div>
            
            {/* Right: Founder Bento Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-[3rem] shadow-2xl p-8 hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <div className="flex items-start gap-6">
                {/* Jorge's Initials Badge */}
                <div className="shrink-0">
                  <div className="w-20 h-20 rounded-full bg-[#1D428A] border-4 border-[#C82333] flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-2xl">JU</span>
                  </div>
                </div>
                
                {/* Info */}
                <div className="flex-1">
                  <h2 data-testid="text-founder-name" className="text-2xl font-bold text-[#1D428A]">
                    Jorge Urrutia –
                  </h2>
                  <p className="text-gray-600 font-medium">Founder & CEO</p>
                  <p className="text-[#1D428A] font-semibold mt-1">
                    {isEn ? "25+ Years of Industry Leadership" : "25+ Años de Liderazgo en la Industria"}
                  </p>
                </div>
              </div>
              
              <p data-testid="text-founder-bio" className="text-gray-600 mt-6 leading-relaxed">
                {isEn 
                  ? "Jorge has helped individuals and families protect what matters most through carefully selected Life, Auto, and Home solutions."
                  : "Jorge ha ayudado a individuos y familias a proteger lo que más importa a través de soluciones de Vida, Auto y Hogar cuidadosamente seleccionadas."}
              </p>
              
              <p className="text-gray-400 text-sm mt-4 text-right italic">rounded-[3xl]</p>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Three Pillars - Our Simple Approach */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-testid="text-approach-title"
            className="text-3xl md:text-4xl font-bold text-[#1D428A] text-center mb-16 italic"
          >
            {isEn ? "Our Simple Approach" : "Nuestro Enfoque Simple"}
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Listen First */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl p-8 shadow-slate-200 shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-center bg-[#e8f4fc]"
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-[#c82333] text-[#000000]">
                <Ear className="w-8 h-8 text-[#1D428A]" />
              </div>
              <h3 data-testid="text-pillar-listen" className="text-xl font-bold text-[#1D428A] mb-4">
                {isEn ? "Listen First" : "Escuchar Primero"}
              </h3>
              <p className="text-gray-600">
                {isEn 
                  ? "We take the time to understand your unique family situation before talking numbers."
                  : "Nos tomamos el tiempo para entender la situación única de su familia antes de hablar de números."}
              </p>
            </motion.div>
            
            {/* Explain Clearly */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl p-8 shadow-slate-200 shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-center bg-[#e8f4fc]"
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#f8fafc] bg-[#669cd1]">
                <MessageSquare className="w-8 h-8 text-[#1D428A]" />
              </div>
              <h3 data-testid="text-pillar-explain" className="text-xl font-bold text-[#1D428A] mb-4">
                {isEn ? "Explain Clearly" : "Explicar Claramente"}
              </h3>
              <p className="text-gray-600">
                {isEn 
                  ? "No jargon. We ensure you understand exactly what your policy covers."
                  : "Sin tecnicismos. Nos aseguramos de que entienda exactamente qué cubre su póliza."}
              </p>
            </motion.div>
            
            {/* Recommend Honestly */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-3xl p-8 shadow-slate-200 shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-center bg-[#e8f4fc]"
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-[#669cd1]">
                <Shield className="w-8 h-8 text-[#1D428A]" />
              </div>
              <h3 data-testid="text-pillar-recommend" className="text-xl font-bold text-[#1D428A] mb-4">
                {isEn ? "Recommend" : "Recomendar"}
              </h3>
              <p className="text-gray-600">
                {isEn 
                  ? "We only suggest coverage that truly fits your needs and budget."
                  : "Solo sugerimos cobertura que realmente se adapte a sus necesidades y presupuesto."}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      {/* The Independent Advantage CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] p-12 md:p-16 text-center shadow-lg bg-[#ff9999]"
          >
            <h2 data-testid="text-independent-title" className="text-3xl md:text-4xl font-bold text-[#1D428A] mb-6">
              {isEn ? "The Independent Advantage" : "La Ventaja Independiente"}
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
              {isEn 
                ? "As an independent agency, we work with multiple top-rated carriers to find the best balance of coverage and value for your family—without being tied to just one company."
                : "Como agencia independiente, trabajamos con múltiples aseguradoras de primera para encontrar el mejor equilibrio entre cobertura y valor para su familia, sin estar atados a una sola compañía."}
            </p>
            
            <Button 
              data-testid="button-find-policy"
              className="bg-[#C82333] hover:bg-[#a91d2a] text-white rounded-full px-12 h-14 text-lg font-bold transition-transform hover:scale-105 shadow-lg"
            >
              {isEn ? "Find Your Perfect Policy" : "Encuentre Su Póliza Perfecta"}
            </Button>
            
            <p className="text-[#1D428A] font-medium mt-6">
              {isEn ? "Se Habla Español" : "Se Habla Español"}
            </p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
