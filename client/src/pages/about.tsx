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
        <div className="absolute inset-0 bg-[#1D428A]/60" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 data-testid="text-about-title" className="text-5xl md:text-6xl font-bold text-white leading-tight mb-4 italic">
              {isEn ? "Our Story." : "Nuestra Historia."}
            </h1>
            <p className="text-3xl md:text-4xl text-white/90 font-light">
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
                {isEn ? "A Trusted Professional with 25+ Years of Experience" : "Un Profesional de Confianza con 25+ Años de Experiencia"}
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
      {/* Core Philosophy Section - Horizontal Timeline */}
      <section className="py-24 bg-[#0d1e3f]">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2rem] shadow-2xl p-10 md:p-16"
          >
            {/* Header */}
            <div className="mb-12">
              <p className="text-gray-500 font-medium uppercase tracking-wider text-xs mb-3">
                {isEn ? "VISION" : "VISIÓN"}
              </p>
              <h2 data-testid="text-approach-title" className="text-2xl md:text-3xl font-bold text-[#1D428A] leading-tight">
                {isEn ? "Our Simple Approach:" : "Nuestro Enfoque Simple:"}<br />
                <span className="text-[#C82333]">{isEn ? "Listen, Explain, Recommend" : "Escuchar, Explicar, Recomendar"}</span>
              </h2>
            </div>

            {/* Horizontal Timeline */}
            <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
              {/* Connecting Line - Behind circles */}
              <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-2 bg-[#1D428A] -translate-y-1/2 z-0 rounded-full" />

              {/* Circle 1 - Listen First (Light Blue) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex flex-col items-center z-10 group md:flex-1"
              >
                <div className="w-36 h-36 md:w-40 md:h-40 rounded-full bg-[#E0F2FE] border-4 border-[#A1C4FD] flex flex-col items-center justify-center text-center p-4 shadow-lg transition-all duration-300 group-hover:-translate-y-4 group-hover:shadow-2xl cursor-pointer">
                  <MessageSquare className="w-8 h-8 text-[#1D428A] mb-2" />
                  <p className="text-[#1D428A] font-bold text-sm">{isEn ? "Listen First" : "Escuchar Primero"}</p>
                </div>
                <p className="text-gray-600 text-center mt-4 text-sm max-w-[160px]">
                  {isEn ? "We take the time to understand your unique needs." : "Nos tomamos el tiempo para entender sus necesidades únicas."}
                </p>
              </motion.div>

              {/* Circle 2 - Explain Clearly (Navy Blue - Center, Larger) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center z-20 group md:flex-1"
              >
                <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-[#1D428A] flex flex-col items-center justify-center text-center p-6 shadow-xl transition-all duration-300 group-hover:-translate-y-4 group-hover:shadow-2xl cursor-pointer border-4 border-[#0f2850]">
                  <Lightbulb className="w-10 h-10 text-white mb-3" />
                  <p className="text-white font-bold text-base">{isEn ? "Explain Clearly" : "Explicar Claramente"}</p>
                </div>
                <p className="text-gray-600 text-center mt-4 text-sm max-w-[180px]">
                  {isEn ? "No jargon. We ensure you understand your policy." : "Sin tecnicismos. Nos aseguramos de que entienda su póliza."}
                </p>
              </motion.div>

              {/* Circle 3 - Recommend Honestly (Light Pink) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center z-10 group md:flex-1"
              >
                <div className="w-36 h-36 md:w-40 md:h-40 rounded-full bg-[#FDE8EC] border-4 border-[#F8B4C0] flex flex-col items-center justify-center text-center p-4 shadow-lg transition-all duration-300 group-hover:-translate-y-4 group-hover:shadow-2xl cursor-pointer">
                  <Shield className="w-8 h-8 text-[#C82333] mb-2" />
                  <p className="text-[#1D428A] font-bold text-sm">{isEn ? "Recommend Honestly" : "Recomendar Honestamente"}</p>
                </div>
                <p className="text-gray-600 text-center mt-4 text-sm max-w-[160px]">
                  {isEn ? "Only suggest coverage that truly fits you." : "Solo sugerimos cobertura que realmente le conviene."}
                </p>
              </motion.div>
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
                  {isEn ? "The Independent Choice" : "La Elección Independiente"}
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
