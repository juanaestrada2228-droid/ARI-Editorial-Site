import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, Lightbulb, Shield, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import founderImg from "@assets/generated_images/professional_portrait_of_insurance_founder.png";

export default function About() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Hero Section - Our Story */}
      <section className="relative pt-32 pb-48 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/80" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 data-testid="text-about-title" className="text-5xl md:text-6xl font-bold text-[#1D428A] leading-tight mb-4 italic">
              {isEn ? "Our Story." : "Nuestra Historia."}
            </h1>
            <p className="text-3xl md:text-4xl text-[#1D428A]/80 font-light">
              {isEn ? "Guided by Experience." : "Guiada por la Experiencia."}
            </p>
          </motion.div>
        </div>
      </section>
      {/* Founder Profile Card - Overlapping */}
      <section className="relative -mt-32 pb-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 bg-[#e8f4fc]"
          >
            {/* Profile Picture */}
            <div className="shrink-0">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-[#1D428A] overflow-hidden shadow-lg">
                <img 
                  src={founderImg} 
                  alt="Jorge Urrutia" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center mt-4">
                <p data-testid="text-founder-name" className="font-bold text-[#1D428A] text-lg">Jorge Urrutia</p>
                <p className="text-[#C82333] font-medium text-sm">Founder & CEO</p>
              </div>
            </div>
            
            {/* Bio */}
            <div className="flex-1">
              <h2 data-testid="text-founder-headline" className="text-2xl md:text-3xl font-bold text-[#1D428A] mb-4">
                {isEn ? "A Trusted Professional with 25+" : "Un Profesional de Confianza con 25+"}
              </h2>
              <p data-testid="text-founder-bio" className="text-gray-600 text-lg leading-relaxed">
                {isEn 
                  ? "ARI Insurance Services is an independent agency owned and operated by Jorge, a trusted professional with over 25 years of experience in the insurance industry."
                  : "ARI Insurance Services es una agencia independiente propiedad y operada por Jorge, un profesional de confianza con más de 25 años de experiencia en la industria de seguros."}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Core Philosophy Section - Listen, Explain, Recommend */}
      <section className="py-20 bg-[#4a5568]">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              {/* Text Side */}
              <div className="p-10 md:p-16">
                <p className="text-[#1D428A] font-semibold uppercase tracking-wider text-sm mb-4">
                  {isEn ? "Vision" : "Visión"}
                </p>
                <h2 data-testid="text-approach-title" className="text-3xl md:text-4xl font-bold text-[#1D428A] mb-6 leading-tight">
                  {isEn ? "Our Simple Approach:" : "Nuestro Enfoque Simple:"}<br />
                  <span className="text-[#c82333]">{isEn ? "Listen, Explain, Recommend" : "Escuchar, Explicar, Recomendar"}</span>
                </h2>
                <p data-testid="text-approach-desc" className="text-gray-600 text-lg leading-relaxed mb-8">
                  {isEn 
                    ? "For more than two decades, Jorge has helped families protect what matters most. His approach is simple: listen first, explain clearly, and recommend coverage that truly fits."
                    : "Durante más de dos décadas, Jorge ha ayudado a las familias a proteger lo que más importa. Su enfoque es simple: escuchar primero, explicar claramente y recomendar la cobertura que realmente se ajusta."}
                </p>
                
                {/* Icons */}
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#1D428A]/10 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-[#1D428A]" />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#1D428A]/10 flex items-center justify-center">
                    <Lightbulb className="w-6 h-6 text-[#1D428A]" />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#1D428A]/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-[#1D428A]" />
                  </div>
                </div>
              </div>
              
              {/* Visual Side - Shield Infographic */}
              <div className="bg-[#F8FAFC] p-10 md:p-16 flex items-center justify-center">
                <div className="relative">
                  {/* Central Shield */}
                  <div className="w-32 h-32 bg-gradient-to-br from-[#1D428A] to-[#0f2850] rounded-3xl flex items-center justify-center shadow-xl">
                    <Shield className="w-16 h-16 text-white" />
                  </div>
                  
                  {/* Orbiting Elements */}
                  <div className="absolute -top-8 -right-8 bg-white rounded-2xl p-3 shadow-lg border border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-[#1D428A] rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-[#1D428A]">{isEn ? "Listen" : "Escuchar"}</span>
                    </div>
                  </div>
                  
                  <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-3 shadow-lg border border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-[#1D428A] rounded-full flex items-center justify-center">
                        <Lightbulb className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-[#1D428A]">{isEn ? "Explain" : "Explicar"}</span>
                    </div>
                  </div>
                  
                  <div className="absolute -bottom-8 right-0 bg-white rounded-2xl p-3 shadow-lg border border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-[#C82333] rounded-full flex items-center justify-center">
                        <Shield className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-[#1D428A]">{isEn ? "Protect" : "Proteger"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* The Independent Edge Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              {/* Text Side */}
              <div className="p-10 md:p-16 bg-[#f7c8cf]">
                <p className="text-[#C82333] font-semibold uppercase tracking-wider text-sm mb-4">
                  {isEn ? "Servicios en Español" : "Servicios en Español"}
                </p>
                <h2 data-testid="text-independent-title" className="text-3xl md:text-4xl font-bold text-[#1D428A] mb-6 leading-tight">
                  {isEn ? "Independent &" : "Independiente y"}<br />
                  <span>{isEn ? "Unbiased Advice" : "Consejo Imparcial"}</span>
                </h2>
                <p data-testid="text-independent-desc" className="text-gray-600 text-lg leading-relaxed mb-8">
                  {isEn 
                    ? "As an independent agency, we work with multiple top-rated carriers. This allows us to find the best balance of coverage and value without being tied to a single company."
                    : "Como agencia independiente, trabajamos con múltiples aseguradoras de primera categoría. Esto nos permite encontrar el mejor equilibrio entre cobertura y valor sin estar atados a una sola compañía."}
                </p>
                
                <Button 
                  data-testid="button-connect"
                  className="bg-[#C82333] hover:bg-[#a91d2a] text-white rounded-full px-8 h-14 text-lg font-bold transition-transform hover:scale-105"
                >
                  {isEn ? "Connect With Us" : "Conéctese con Nosotros"}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              
              {/* Visual Side - Shield Network */}
              <div className="bg-[#F8FAFC] p-10 md:p-16 flex items-center justify-center">
                <div className="relative">
                  {/* Central Shield */}
                  <div className="w-28 h-28 bg-gradient-to-br from-[#1D428A]/20 to-[#1D428A]/10 rounded-2xl flex items-center justify-center border-2 border-[#1D428A]/20">
                    <Shield className="w-12 h-12 text-[#1D428A]" />
                  </div>
                  
                  {/* Network Nodes */}
                  {[
                    { label: isEn ? "FamilySecure" : "FamiliaSegura", top: "-60px", left: "50%", transform: "translateX(-50%)" },
                    { label: isEn ? "HomeShield" : "EscudoHogar", top: "0", right: "-80px" },
                    { label: isEn ? "AutoProtect" : "AutoProteger", bottom: "0", right: "-80px" },
                    { label: isEn ? "LifeCare" : "VidaCuidado", bottom: "-60px", left: "50%", transform: "translateX(-50%)" },
                    { label: isEn ? "RenterSafe" : "InquilinoSeguro", bottom: "0", left: "-80px" },
                    { label: isEn ? "CrisisHelp" : "AyudaCrisis", top: "0", left: "-80px" },
                  ].map((node, i) => (
                    <div 
                      key={i}
                      className="absolute bg-white rounded-xl px-3 py-2 shadow-md border border-gray-100"
                      style={{ 
                        top: node.top, 
                        left: node.left, 
                        right: node.right, 
                        bottom: node.bottom,
                        transform: node.transform 
                      }}
                    >
                      <span className="text-xs font-semibold text-[#1D428A]">{node.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
