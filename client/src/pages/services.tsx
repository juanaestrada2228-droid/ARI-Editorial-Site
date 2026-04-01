import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Car, Home, Users, CheckCircle2 } from "lucide-react";
import { AppointmentModal } from "@/components/AppointmentModal";

import pexels_borta_2790256_30832649 from "@assets/pexels-borta-2790256-30832649.jpg";
import pexels_binyaminmellish_186077 from "@assets/pexels-binyaminmellish-186077.jpg";
import pexels_artbovich_6077368 from "@assets/pexels-artbovich-6077368.jpg";

export default function Services() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 400);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="relative min-h-[55vh] md:min-h-[65vh] md:min-h-[500px] overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545194445-dddb8f4487c6?w=1920')] bg-cover bg-bottom md:bg-[center_10%]" />
        <div className="absolute inset-0 bg-[#1D428A]/80" />
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 pt-44 md:pt-32 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 data-testid="text-services-title" className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4 sm:mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {isEn ? "Our Insurance Solutions" : "Nuestras Soluciones de Seguros"}
            </h1>
            <p className="text-base sm:text-2xl text-white/80 mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              {isEn ? "Protection Made Simple." : "Protecci\u00F3n Simplificada."}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-xl mx-auto">
              <a href="/life-insurance" data-testid="button-nav-life" className="h-12 md:h-14 flex items-center justify-center bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-sm md:text-base transition-all hover:scale-105 shadow-lg shadow-black/20">
                {isEn ? "Life" : "Vida"}
              </a>
              <a href="#home-card" data-testid="button-nav-home" className="h-12 md:h-14 flex items-center justify-center bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-sm md:text-base transition-all hover:scale-105 shadow-lg shadow-black/20">
                {isEn ? "Home" : "Hogar"}
              </a>
              <a href="#auto-card" data-testid="button-nav-auto" className="h-12 md:h-14 flex items-center justify-center bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-sm md:text-base transition-all hover:scale-105 shadow-lg shadow-black/20">
                {isEn ? "Auto" : "Auto"}
              </a>
              <a href="#renters-card" data-testid="button-nav-renters" className="h-12 md:h-14 flex items-center justify-center bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-sm md:text-base transition-all hover:scale-105 shadow-lg shadow-black/20">
                {isEn ? "Renters" : "Inquilinos"}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      <section id="auto-card" className="py-20 scroll-mt-32 bg-[#dcdee3]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 data-testid="text-auto-title" className="text-2xl sm:text-3xl md:text-[35px] font-bold text-[#1D428A] leading-tight mb-4">
                {isEn ? "Auto Insurance" : "Seguro de Auto"}
              </h2>
              <p className="text-lg text-[#C82333] font-semibold mb-4">
                {isEn ? "Coverage That Keeps You Moving" : "Cobertura Que Te Mantiene en Movimiento"}
              </p>
              <p className="text-gray-600 mb-6">
                {isEn
                  ? "We help protect you on the road with auto insurance options designed for your driving needs."
                  : "Le ayudamos a protegerse en la carretera con opciones de seguro de auto dise\u00F1adas para sus necesidades."}
              </p>
              <ul className="space-y-4 mb-6">
                {(isEn
                  ? ["Liability, comprehensive, and collision coverage", "Competitive rates through multiple carriers", "Options for multi-vehicle and bundled policies"]
                  : ["Cobertura de responsabilidad, integral y colisi\u00F3n", "Tarifas competitivas a trav\u00E9s de m\u00FAltiples aseguradoras", "Opciones para m\u00FAltiples veh\u00EDculos y p\u00F3lizas combinadas"]
                ).map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C82333] mt-1 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 italic mb-8">
                {isEn
                  ? "Whether you drive daily or occasionally, we'll help you stay protected."
                  : "Ya sea que conduzca a diario u ocasionalmente, le ayudaremos a mantenerse protegido."}
              </p>
              <Button
                onClick={openModal}
                data-testid="button-auto-appointment"
                className="h-14 px-8 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-lg"
              >
                {isEn ? "Make an Appointment" : "Hacer una Cita"}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 lg:p-16 flex items-center justify-center bg-white rounded-[3rem] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{ boxShadow: "0 10px 15px -3px rgba(29,66,138,0.15), 0 25px 50px -12px rgba(29,66,138,0.12), 0 0 0 1px rgba(29,66,138,0.05)" }}
            >
              <img src={pexels_borta_2790256_30832649} alt="Auto Insurance" className="w-full h-[300px] object-cover rounded-[2rem]" />
            </motion.div>
          </div>
        </div>
      </section>
      <section id="home-card" className="py-20 bg-white scroll-mt-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 lg:p-16 flex items-center justify-center bg-white rounded-[3rem] overflow-hidden order-2 lg:order-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{ boxShadow: "0 10px 15px -3px rgba(29,66,138,0.15), 0 25px 50px -12px rgba(29,66,138,0.12), 0 0 0 1px rgba(29,66,138,0.05)" }}
            >
              <img src={pexels_binyaminmellish_186077} alt="Home Insurance" className="w-full h-[300px] object-cover rounded-[2rem]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 data-testid="text-home-title" className="text-2xl sm:text-3xl md:text-[35px] font-bold text-[#1D428A] leading-tight mb-4">
                {isEn ? "Home Insurance" : "Seguro de Hogar"}
              </h2>
              <p className="text-lg text-[#C82333] font-semibold mb-4">
                {isEn ? "Protecting What You've Worked Hard to Build" : "Protegiendo Lo Que Has Trabajado Duro Para Construir"}
              </p>
              <p className="text-gray-600 mb-6">
                {isEn
                  ? "Your home is one of your biggest investments. We help safeguard it with coverage you can trust."
                  : "Su hogar es una de sus mayores inversiones. Le ayudamos a protegerlo con cobertura en la que puede confiar."}
              </p>
              <ul className="space-y-4 mb-6">
                {(isEn
                  ? ["Protection for your home and personal belongings", "Coverage for storms, fire, theft, and liability", "Options tailored to your home and location"]
                  : ["Protecci\u00F3n para su hogar y pertenencias personales", "Cobertura contra tormentas, fuego, robo y responsabilidad", "Opciones adaptadas a su hogar y ubicaci\u00F3n"]
                ).map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C82333] mt-1 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 italic mb-8">
                {isEn
                  ? "We make sure you understand what's covered\u2014and what matters most."
                  : "Nos aseguramos de que entienda qu\u00E9 est\u00E1 cubierto y lo que m\u00E1s importa."}
              </p>
              <Button
                onClick={openModal}
                data-testid="button-home-appointment"
                className="h-14 px-8 bg-[#1D428A] hover:bg-[#152d5e] text-white font-bold rounded-full text-lg"
              >
                {isEn ? "Make an Appointment" : "Hacer una Cita"}
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
      <section id="renters-card" className="py-20 scroll-mt-32 bg-[#0d1e3f]">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            style={{ boxShadow: "0 10px 15px -3px rgba(29,66,138,0.15), 0 25px 50px -12px rgba(29,66,138,0.12), 0 0 0 1px rgba(29,66,138,0.05)" }}
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-10 lg:p-16">
                <img src={pexels_artbovich_6077368} alt="Renters Insurance" className="w-full h-[300px] object-cover rounded-[2rem]" />
              </div>
              <div className="p-10 lg:p-16 flex flex-col justify-center">
                <h2 data-testid="text-renters-title" className="text-2xl sm:text-3xl md:text-[35px] font-bold text-[#1D428A] leading-tight mb-4">
                  {isEn ? "Renters Insurance" : "Seguro para Inquilinos"}
                </h2>
                <p className="text-lg text-[#C82333] font-semibold mb-4">
                  {isEn ? "Simple, Affordable Protection for Renters" : "Protecci\u00F3n Simple y Asequible para Inquilinos"}
                </p>
                <p className="text-gray-600 mb-6">
                  {isEn
                    ? "Renting doesn't mean you should go without protection."
                    : "Alquilar no significa que deba quedarse sin protecci\u00F3n."}
                </p>
                <ul className="space-y-4 mb-6">
                  {(isEn
                    ? ["Covers personal belongings", "Liability protection", "Affordable monthly premiums", "Easy to bundle with auto insurance"]
                    : ["Cubre pertenencias personales", "Protecci\u00F3n de responsabilidad", "Primas mensuales asequibles", "F\u00E1cil de combinar con seguro de auto"]
                  ).map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C82333] mt-1 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-gray-600 italic mb-8">
                  {isEn
                    ? "A smart way to protect what you own, even if you don't own the home."
                    : "Una forma inteligente de proteger lo que posee, incluso si no es due\u00F1o de la vivienda."}
                </p>
                <Button
                  onClick={openModal}
                  data-testid="button-renters-appointment"
                  className="h-14 px-8 bg-[#C82333] hover:bg-[#a91d2a] text-white font-bold rounded-full text-lg w-fit"
                >
                  {isEn ? "Make an Appointment" : "Hacer una Cita"}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
      <AppointmentModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
