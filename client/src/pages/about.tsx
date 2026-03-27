import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, Lightbulb, Shield, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AppointmentModal } from "@/components/AppointmentModal";
import founderImg from "@assets/generated_images/professional_portrait_of_insurance_founder.png";
import carrierLogos from "@assets/Untitled_(1920_x_800_px)_(4)_1772052921619.png";

import Untitled__1920_x_800_px___5_ from "@assets/Untitled (1920 x 800 px) (5).png";
import carrierLogosMobile from "@assets/Untitled__1920_x_800_px___9_-removebg-preview_1774649841306.png";
import carrierLogosDesktop from "@assets/Untitled__1920_x_800_px___8_-removebg-preview_1774649841305.png";

import WhatsApp_Image_2026_02_27_at_4_51_17_PM from "@assets/WhatsApp Image 2026-02-27 at 4.51.17 PM.jpeg";

import Untitled__1920_x_800_px___6__removebg_preview from "@assets/Untitled__1920_x_800_px___6_-removebg-preview.png";

export default function About() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Hero Section - Our Story */}
      <section className="relative min-h-[55vh] md:min-h-[65vh] md:min-h-[500px] overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-bottom md:bg-[center_10%]" />
        <div className="absolute inset-0 bg-[#1D428A]/60" />
        
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 pt-44 md:pt-32 pb-40 sm:pb-48">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 data-testid="text-about-title" className="text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4 italic drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {isEn ? "Our Story." : "Nuestra Historia."}
            </h1>
            <p className="text-base sm:text-3xl md:text-4xl text-white/90 font-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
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
            className="rounded-3xl shadow-xl p-8 md:p-12 flex flex-col gap-8 bg-[#e8f4fc]"
          >
            <div className="flex flex-col md:flex-row items-center gap-8 text-[18px]">
              <div className="shrink-0 flex flex-col items-center">
                <div className="w-40 h-40 md:w-[200px] md:h-[200px] rounded-full border-4 border-[#1D428A] overflow-hidden shadow-lg">
                  <img 
                    src={WhatsApp_Image_2026_02_27_at_4_51_17_PM} 
                    alt="Jorge Urrutia" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center mt-4">
                  <p data-testid="text-founder-name" className="font-bold text-[#1D428A] text-lg">Jorge Urrutia</p>
                  <p className="text-[#C82333] font-medium text-sm">Founder & Insurance Advisor</p>
                </div>
              </div>
              
              <div className="flex-1">
                <h2 data-testid="text-founder-headline" className="text-2xl md:text-3xl font-bold text-[#1D428A] mb-4">
                  {isEn ? "A Trusted Professional with 25+ Years of Experience" : "Un Profesional de Confianza con 25+ Años de Experiencia"}
                </h2>
                <p data-testid="text-founder-bio" className="text-gray-600 text-lg leading-relaxed">
                  {isEn 
                    ? "ARI Insurance Services is an independent insurance agency owned and operated by Jorge Urrutia, a trusted insurance professional with over 25 years of experience in the insurance industry. For more than two decades, Jorge has helped individuals and families protect what matters most through carefully selected Life, Auto, and Home insurance solutions."
                    : "ARI Insurance Services es una agencia de seguros independiente propiedad y operada por Jorge Urrutia, un profesional de seguros de confianza con más de 25 años de experiencia en la industria de seguros. Durante más de dos décadas, Jorge ha ayudado a individuos y familias a proteger lo que más importa a través de soluciones de seguros de Vida, Auto y Hogar cuidadosamente seleccionadas."}
                </p>
              </div>
            </div>
            <div className="flex w-full justify-center">
              <Button
                onClick={() => setIsModalOpen(true)}
                data-testid="button-expert-advice"
                className="h-14 px-10 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-[3rem] text-lg transition-transform hover:scale-105"
              >
                {isEn ? "Get Expert Advice Today" : "Obtenga Asesor\u00EDa Experta Hoy"}
              </Button>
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
                className="flex flex-col items-center z-10 md:flex-1"
              >
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-[#a8d4f0] flex items-center justify-center shadow-lg border-4 border-white">
                  <MessageSquare className="w-10 h-10 text-[#1D428A]" />
                </div>
                <h3 className="font-bold text-[#1D428A] text-lg mt-4">{isEn ? "Listen First" : "Escuchar Primero"}</h3>
                <p className="text-gray-500 text-sm text-center max-w-[180px] mt-2">
                  {isEn ? "We take time to truly understand your needs and goals." : "Tomamos tiempo para entender sus necesidades y metas."}
                </p>
              </motion.div>

              {/* Circle 2 - Explain Clearly (Navy Blue - Larger) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center z-10 md:flex-1"
              >
                <div className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-[#1D428A] flex items-center justify-center shadow-xl border-4 border-white">
                  <Lightbulb className="w-14 h-14 text-white" />
                </div>
                <h3 className="font-bold text-[#1D428A] text-lg mt-4">{isEn ? "Explain Clearly" : "Explicar Claramente"}</h3>
                <p className="text-gray-500 text-sm text-center max-w-[180px] mt-2">
                  {isEn ? "Break down complex policies into simple language." : "Desglosamos pólizas complejas en lenguaje simple."}
                </p>
              </motion.div>

              {/* Circle 3 - Recommend Wisely (Light Pink) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center z-10 md:flex-1"
              >
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-[#f8c8d4] flex items-center justify-center shadow-lg border-4 border-white">
                  <CheckCircle2 className="w-10 h-10 text-[#C82333]" />
                </div>
                <h3 className="font-bold text-[#1D428A] text-lg mt-4">{isEn ? "Recommend Wisely" : "Recomendar Sabiamente"}</h3>
                <p className="text-gray-500 text-sm text-center max-w-[180px] mt-2">
                  {isEn ? "Provide tailored solutions that fit your budget." : "Brindamos soluciones a medida que se ajustan a su presupuesto."}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <div className="grid md:grid-cols-2">
              {/* Text Side */}
              <div className="bg-[#1D428A] p-10 md:p-16 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {isEn ? "Independent Advantage" : "Ventaja Independiente"}
                </h2>
                <p className="text-white/80 text-lg mb-8">
                  {isEn 
                    ? "As an independent agency, ARI Insurance Services works with multiple top-rated insurance carriers, allowing us to compare options and find the best balance of coverage and value—without being tied to just one company."
                    : "Como agencia independiente, ARI Insurance Services trabaja con múltiples aseguradoras de primer nivel, lo que nos permite comparar opciones y encontrar el mejor equilibrio entre cobertura y valor, sin estar atados a una sola compañía."}
                </p>
                <Button 
                  onClick={() => setIsModalOpen(true)}
                  data-testid="button-connect"
                  className="bg-[#C82333] hover:bg-[#a91d2a] text-white rounded-full px-8 h-14 text-lg font-bold transition-transform hover:scale-105"
                >
                  {isEn ? "Connect With Us" : "Conéctese con Nosotros"}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              
              <div className="bg-[#F8FAFC] p-10 md:p-16 flex items-center justify-center">
                <blockquote className="text-center max-w-md">
                  <p className="text-2xl md:text-3xl font-serif italic text-[#1D428A] leading-relaxed">
                    {isEn
                      ? "\u201CAt ARI Insurance Services, you\u2019re working directly with someone who takes your protection seriously.\u201D"
                      : "\u201CEn ARI Insurance Services, usted trabaja directamente con alguien que se toma su protecci\u00F3n en serio.\u201D"}
                  </p>
                  <div className="mt-6 w-16 h-1 bg-[#C82333] mx-auto rounded-full" />
                  <p className="mt-4 text-sm font-semibold text-[#1D428A] uppercase tracking-wider">— Jorge Urrutia</p>
                </blockquote>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-[#deeeff] ml-[0px] mr-[0px] pl-[0px] pr-[0px] pt-[40px] pb-[40px] mt-[-7px] mb-[-7px]">
        <div className="container mx-auto px-2 sm:px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 data-testid="text-partners-title" className="text-3xl md:text-4xl font-bold text-[#1D428A] mb-4">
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
              src={carrierLogosMobile}
              alt={isEn ? "Our Trusted Insurance Partners" : "Nuestros Socios de Seguros de Confianza"}
              data-testid="img-carrier-logos-mobile"
              className="w-full h-auto object-contain min-h-[180px] sm:hidden"
            />
            <img
              src={carrierLogosDesktop}
              alt={isEn ? "Our Trusted Insurance Partners" : "Nuestros Socios de Seguros de Confianza"}
              data-testid="img-carrier-logos-desktop"
              className="w-full h-auto object-contain min-h-[250px] hidden sm:block"
            />
          </motion.div>
        </div>
      </section>
      <Footer />
      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
